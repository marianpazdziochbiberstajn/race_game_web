var yf=Object.defineProperty;var Mf=(s,t,e)=>t in s?yf(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var C=(s,t,e)=>Mf(s,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const o of i)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(i){const o={};return i.integrity&&(o.integrity=i.integrity),i.referrerPolicy&&(o.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?o.credentials="include":i.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(i){if(i.ep)return;i.ep=!0;const o=e(i);fetch(i.href,o)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const sl="170",_f=0,Kl=1,wf=2,cd=1,ld=2,jn=3,xi=0,He=1,Nt=2,Qn=0,Wi=1,Ve=2,Jl=3,Ql=4,Sf=5,ki=100,bf=101,Tf=102,Ef=103,Af=104,Cf=200,Rf=201,Pf=202,If=203,oc=204,rc=205,Lf=206,Df=207,zf=208,Nf=209,Uf=210,Ff=211,Of=212,Bf=213,kf=214,ac=0,cc=1,lc=2,Ps=3,hc=4,uc=5,dc=6,fc=7,ol=0,Gf=1,Vf=2,mi=0,rl=1,al=2,cl=3,Or=4,Hf=5,ll=6,hl=7,hd=300,Is=301,Ls=302,pc=303,mc=304,Zr=306,fe=1e3,Vi=1001,gc=1002,cn=1003,Wf=1004,Co=1005,an=1006,oa=1007,Hi=1008,On=1009,ud=1010,dd=1011,vo=1012,ul=1013,qi=1014,Ln=1015,gn=1016,dl=1017,fl=1018,Ds=1020,fd=35902,pd=1021,md=1022,mn=1023,gd=1024,vd=1025,bs=1026,zs=1027,pl=1028,ml=1029,xd=1030,gl=1031,vl=1033,Cr=33776,Rr=33777,Pr=33778,Ir=33779,vc=35840,xc=35841,yc=35842,Mc=35843,_c=36196,wc=37492,Sc=37496,bc=37808,Tc=37809,Ec=37810,Ac=37811,Cc=37812,Rc=37813,Pc=37814,Ic=37815,Lc=37816,Dc=37817,zc=37818,Nc=37819,Uc=37820,Fc=37821,Lr=36492,Oc=36494,Bc=36495,yd=36283,kc=36284,Gc=36285,Vc=36286,Xf=3200,qf=3201,xl=0,Yf=1,pi="",qt="srgb",Fs="srgb-linear",Kr="linear",he="srgb",Ki=7680,th=519,jf=512,$f=513,Zf=514,Md=515,Kf=516,Jf=517,Qf=518,tp=519,Hc=35044,pn=35048,eh="300 es",Kn=2e3,Br=2001;class Os{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const o=i.indexOf(e);o!==-1&&i.splice(o,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let o=0,r=i.length;o<r;o++)i[o].call(this,t);t.target=null}}}const Be=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let nh=1234567;const Ts=Math.PI/180,xo=180/Math.PI;function zn(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Be[s&255]+Be[s>>8&255]+Be[s>>16&255]+Be[s>>24&255]+"-"+Be[t&255]+Be[t>>8&255]+"-"+Be[t>>16&15|64]+Be[t>>24&255]+"-"+Be[e&63|128]+Be[e>>8&255]+"-"+Be[e>>16&255]+Be[e>>24&255]+Be[n&255]+Be[n>>8&255]+Be[n>>16&255]+Be[n>>24&255]).toLowerCase()}function Ie(s,t,e){return Math.max(t,Math.min(e,s))}function yl(s,t){return(s%t+t)%t}function ep(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function np(s,t,e){return s!==t?(e-s)/(t-s):0}function uo(s,t,e){return(1-e)*s+e*t}function ip(s,t,e,n){return uo(s,t,1-Math.exp(-e*n))}function sp(s,t=1){return t-Math.abs(yl(s,t*2)-t)}function op(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function rp(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function ap(s,t){return s+Math.floor(Math.random()*(t-s+1))}function cp(s,t){return s+Math.random()*(t-s)}function lp(s){return s*(.5-Math.random())}function hp(s){s!==void 0&&(nh=s);let t=nh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function up(s){return s*Ts}function dp(s){return s*xo}function fp(s){return(s&s-1)===0&&s!==0}function pp(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function mp(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function gp(s,t,e,n,i){const o=Math.cos,r=Math.sin,a=o(e/2),c=r(e/2),l=o((t+n)/2),h=r((t+n)/2),u=o((t-n)/2),f=r((t-n)/2),d=o((n-t)/2),p=r((n-t)/2);switch(i){case"XYX":s.set(a*h,c*u,c*f,a*l);break;case"YZY":s.set(c*f,a*h,c*u,a*l);break;case"ZXZ":s.set(c*u,c*f,a*h,a*l);break;case"XZX":s.set(a*h,c*p,c*d,a*l);break;case"YXY":s.set(c*d,a*h,c*p,a*l);break;case"ZYZ":s.set(c*p,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function bn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function de(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const bt={DEG2RAD:Ts,RAD2DEG:xo,generateUUID:zn,clamp:Ie,euclideanModulo:yl,mapLinear:ep,inverseLerp:np,lerp:uo,damp:ip,pingpong:sp,smoothstep:op,smootherstep:rp,randInt:ap,randFloat:cp,randFloatSpread:lp,seededRandom:hp,degToRad:up,radToDeg:dp,isPowerOfTwo:fp,ceilPowerOfTwo:pp,floorPowerOfTwo:mp,setQuaternionFromProperEuler:gp,normalize:de,denormalize:bn};class at{constructor(t=0,e=0){at.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*i+t.x,this.y=o*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Kt{constructor(t,e,n,i,o,r,a,c,l){Kt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,o,r,a,c,l)}set(t,e,n,i,o,r,a,c,l){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=o,h[5]=c,h[6]=n,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,o=this.elements,r=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],v=i[0],g=i[3],m=i[6],y=i[1],x=i[4],M=i[7],E=i[2],S=i[5],_=i[8];return o[0]=r*v+a*y+c*E,o[3]=r*g+a*x+c*S,o[6]=r*m+a*M+c*_,o[1]=l*v+h*y+u*E,o[4]=l*g+h*x+u*S,o[7]=l*m+h*M+u*_,o[2]=f*v+d*y+p*E,o[5]=f*g+d*x+p*S,o[8]=f*m+d*M+p*_,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*r*h-e*a*l-n*o*h+n*a*c+i*o*l-i*r*c}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*r-a*l,f=a*c-h*o,d=l*o-r*c,p=e*u+n*f+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return t[0]=u*v,t[1]=(i*l-h*n)*v,t[2]=(a*n-i*r)*v,t[3]=f*v,t[4]=(h*e-i*c)*v,t[5]=(i*o-a*e)*v,t[6]=d*v,t[7]=(n*c-l*e)*v,t[8]=(r*e-n*o)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,o,r,a){const c=Math.cos(o),l=Math.sin(o);return this.set(n*c,n*l,-n*(c*r+l*a)+r+t,-i*l,i*c,-i*(-l*r+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ra.makeScale(t,e)),this}rotate(t){return this.premultiply(ra.makeRotation(-t)),this}translate(t,e){return this.premultiply(ra.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ra=new Kt;function _d(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function kr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function vp(){const s=kr("canvas");return s.style.display="block",s}const ih={};function ao(s){s in ih||(ih[s]=!0,console.warn(s))}function xp(s,t,e){return new Promise(function(n,i){function o(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function yp(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Mp(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const se={enabled:!0,workingColorSpace:Fs,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===he&&(s.r=ti(s.r),s.g=ti(s.g),s.b=ti(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===he&&(s.r=Es(s.r),s.g=Es(s.g),s.b=Es(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===pi?Kr:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function ti(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Es(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const sh=[.64,.33,.3,.6,.15,.06],oh=[.2126,.7152,.0722],rh=[.3127,.329],ah=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ch=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);se.define({[Fs]:{primaries:sh,whitePoint:rh,transfer:Kr,toXYZ:ah,fromXYZ:ch,luminanceCoefficients:oh,workingColorSpaceConfig:{unpackColorSpace:qt},outputColorSpaceConfig:{drawingBufferColorSpace:qt}},[qt]:{primaries:sh,whitePoint:rh,transfer:he,toXYZ:ah,fromXYZ:ch,luminanceCoefficients:oh,outputColorSpaceConfig:{drawingBufferColorSpace:qt}}});let Ji;class _p{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ji===void 0&&(Ji=kr("canvas")),Ji.width=t.width,Ji.height=t.height;const n=Ji.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ji}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=kr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),o=i.data;for(let r=0;r<o.length;r++)o[r]=ti(o[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ti(e[n]/255)*255):e[n]=ti(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let wp=0;class wd{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=zn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let o;if(Array.isArray(i)){o=[];for(let r=0,a=i.length;r<a;r++)i[r].isDataTexture?o.push(aa(i[r].image)):o.push(aa(i[r]))}else o=aa(i);n.url=o}return e||(t.images[this.uuid]=n),n}}function aa(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?_p.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Sp=0;class Le extends Os{constructor(t=Le.DEFAULT_IMAGE,e=Le.DEFAULT_MAPPING,n=Vi,i=Vi,o=an,r=Hi,a=mn,c=On,l=Le.DEFAULT_ANISOTROPY,h=pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=zn(),this.name="",this.source=new wd(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=o,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==hd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case fe:t.x=t.x-Math.floor(t.x);break;case Vi:t.x=t.x<0?0:1;break;case gc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case fe:t.y=t.y-Math.floor(t.y);break;case Vi:t.y=t.y<0?0:1;break;case gc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Le.DEFAULT_IMAGE=null;Le.DEFAULT_MAPPING=hd;Le.DEFAULT_ANISOTROPY=1;class pe{constructor(t=0,e=0,n=0,i=1){pe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,o;const c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],p=c[9],v=c[2],g=c[6],m=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(p+g)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(l+1)/2,M=(d+1)/2,E=(m+1)/2,S=(h+f)/4,_=(u+v)/4,T=(p+g)/4;return x>M&&x>E?x<.01?(n=0,i=.707106781,o=.707106781):(n=Math.sqrt(x),i=S/n,o=_/n):M>E?M<.01?(n=.707106781,i=0,o=.707106781):(i=Math.sqrt(M),n=S/i,o=T/i):E<.01?(n=.707106781,i=.707106781,o=0):(o=Math.sqrt(E),n=_/o,i=T/o),this.set(n,i,o,e),this}let y=Math.sqrt((g-p)*(g-p)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(u-v)/y,this.z=(f-h)/y,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class bp extends Os{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new pe(0,0,t,e),this.scissorTest=!1,this.viewport=new pe(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:an,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new Le(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,o=this.textures.length;i<o;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new wd(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ze extends bp{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Sd extends Le{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=cn,this.minFilter=cn,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Tp extends Le{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=cn,this.minFilter=cn,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Fe{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,o,r,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3];const f=o[r+0],d=o[r+1],p=o[r+2],v=o[r+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=p,t[e+3]=v;return}if(u!==v||c!==f||l!==d||h!==p){let g=1-a;const m=c*f+l*d+h*p+u*v,y=m>=0?1:-1,x=1-m*m;if(x>Number.EPSILON){const E=Math.sqrt(x),S=Math.atan2(E,m*y);g=Math.sin(g*S)/E,a=Math.sin(a*S)/E}const M=a*y;if(c=c*g+f*M,l=l*g+d*M,h=h*g+p*M,u=u*g+v*M,g===1-a){const E=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=E,l*=E,h*=E,u*=E}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,o,r){const a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=o[r],f=o[r+1],d=o[r+2],p=o[r+3];return t[e]=a*p+h*u+c*d-l*f,t[e+1]=c*p+h*f+l*u-a*d,t[e+2]=l*p+h*d+a*f-c*u,t[e+3]=h*p-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,o=t._z,r=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(o/2),f=c(n/2),d=c(i/2),p=c(o/2);switch(r){case"XYZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"YZX":this._x=f*h*u+l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u-f*d*p;break;case"XZY":this._x=f*h*u-l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],o=e[8],r=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(o-l)*d,this._z=(r-i)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(i+r)/d,this._z=(o+l)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(o-l)/d,this._x=(i+r)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(r-i)/d,this._x=(o+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ie(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,o=t._z,r=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+r*a+i*l-o*c,this._y=i*h+r*c+o*a-n*l,this._z=o*h+r*l+n*c-i*a,this._w=r*h-n*a-i*c-o*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,o=this._z,r=this._w;let a=r*t._w+n*t._x+i*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=i,this._z=o,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-e;return this._w=d*r+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*o+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=r*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=o*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class A{constructor(t=0,e=0,n=0){A.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(lh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(lh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*i,this.y=o[1]*e+o[4]*n+o[7]*i,this.z=o[2]*e+o[5]*n+o[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*i+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*i+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*i+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*i+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,o=t.x,r=t.y,a=t.z,c=t.w,l=2*(r*i-a*n),h=2*(a*e-o*i),u=2*(o*n-r*e);return this.x=e+c*l+r*u-a*h,this.y=n+c*h+a*l-o*u,this.z=i+c*u+o*h-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i,this.y=o[1]*e+o[5]*n+o[9]*i,this.z=o[2]*e+o[6]*n+o[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,o=t.z,r=e.x,a=e.y,c=e.z;return this.x=i*c-o*a,this.y=o*r-n*c,this.z=n*a-i*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ca.copy(this).projectOnVector(t),this.sub(ca)}reflect(t){return this.sub(ca.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ca=new A,lh=new Fe;class $i{constructor(t=new A(1/0,1/0,1/0),e=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Mn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Mn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Mn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,Mn):Mn.fromBufferAttribute(o,r),Mn.applyMatrix4(t.matrixWorld),this.expandByPoint(Mn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ro.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ro.copy(n.boundingBox)),Ro.applyMatrix4(t.matrixWorld),this.union(Ro)}const i=t.children;for(let o=0,r=i.length;o<r;o++)this.expandByObject(i[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Mn),Mn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ws),Po.subVectors(this.max,Ws),Qi.subVectors(t.a,Ws),ts.subVectors(t.b,Ws),es.subVectors(t.c,Ws),oi.subVectors(ts,Qi),ri.subVectors(es,ts),bi.subVectors(Qi,es);let e=[0,-oi.z,oi.y,0,-ri.z,ri.y,0,-bi.z,bi.y,oi.z,0,-oi.x,ri.z,0,-ri.x,bi.z,0,-bi.x,-oi.y,oi.x,0,-ri.y,ri.x,0,-bi.y,bi.x,0];return!la(e,Qi,ts,es,Po)||(e=[1,0,0,0,1,0,0,0,1],!la(e,Qi,ts,es,Po))?!1:(Io.crossVectors(oi,ri),e=[Io.x,Io.y,Io.z],la(e,Qi,ts,es,Po))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Mn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Mn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Hn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Hn=[new A,new A,new A,new A,new A,new A,new A,new A],Mn=new A,Ro=new $i,Qi=new A,ts=new A,es=new A,oi=new A,ri=new A,bi=new A,Ws=new A,Po=new A,Io=new A,Ti=new A;function la(s,t,e,n,i){for(let o=0,r=s.length-3;o<=r;o+=3){Ti.fromArray(s,o);const a=i.x*Math.abs(Ti.x)+i.y*Math.abs(Ti.y)+i.z*Math.abs(Ti.z),c=t.dot(Ti),l=e.dot(Ti),h=n.dot(Ti);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const Ep=new $i,Xs=new A,ha=new A;class _i{constructor(t=new A,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Ep.setFromPoints(t).getCenter(n);let i=0;for(let o=0,r=t.length;o<r;o++)i=Math.max(i,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Xs.subVectors(t,this.center);const e=Xs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Xs,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ha.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Xs.copy(t.center).add(ha)),this.expandByPoint(Xs.copy(t.center).sub(ha))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Wn=new A,ua=new A,Lo=new A,ai=new A,da=new A,Do=new A,fa=new A;class Ml{constructor(t=new A,e=new A(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Wn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Wn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Wn.copy(this.origin).addScaledVector(this.direction,e),Wn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){ua.copy(t).add(e).multiplyScalar(.5),Lo.copy(e).sub(t).normalize(),ai.copy(this.origin).sub(ua);const o=t.distanceTo(e)*.5,r=-this.direction.dot(Lo),a=ai.dot(this.direction),c=-ai.dot(Lo),l=ai.lengthSq(),h=Math.abs(1-r*r);let u,f,d,p;if(h>0)if(u=r*c-a,f=r*a-c,p=o*h,u>=0)if(f>=-p)if(f<=p){const v=1/h;u*=v,f*=v,d=u*(u+r*f+2*a)+f*(r*u+f+2*c)+l}else f=o,u=Math.max(0,-(r*f+a)),d=-u*u+f*(f+2*c)+l;else f=-o,u=Math.max(0,-(r*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-p?(u=Math.max(0,-(-r*o+a)),f=u>0?-o:Math.min(Math.max(-o,-c),o),d=-u*u+f*(f+2*c)+l):f<=p?(u=0,f=Math.min(Math.max(-o,-c),o),d=f*(f+2*c)+l):(u=Math.max(0,-(r*o+a)),f=u>0?o:Math.min(Math.max(-o,-c),o),d=-u*u+f*(f+2*c)+l);else f=r>0?-o:o,u=Math.max(0,-(r*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(ua).addScaledVector(Lo,f),d}intersectSphere(t,e){Wn.subVectors(t.center,this.origin);const n=Wn.dot(this.direction),i=Wn.dot(Wn)-n*n,o=t.radius*t.radius;if(i>o)return null;const r=Math.sqrt(o-i),a=n-r,c=n+r;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,o,r,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,i=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,i=(t.min.x-f.x)*l),h>=0?(o=(t.min.y-f.y)*h,r=(t.max.y-f.y)*h):(o=(t.max.y-f.y)*h,r=(t.min.y-f.y)*h),n>r||o>i||((o>n||isNaN(n))&&(n=o),(r<i||isNaN(i))&&(i=r),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Wn)!==null}intersectTriangle(t,e,n,i,o){da.subVectors(e,t),Do.subVectors(n,t),fa.crossVectors(da,Do);let r=this.direction.dot(fa),a;if(r>0){if(i)return null;a=1}else if(r<0)a=-1,r=-r;else return null;ai.subVectors(this.origin,t);const c=a*this.direction.dot(Do.crossVectors(ai,Do));if(c<0)return null;const l=a*this.direction.dot(da.cross(ai));if(l<0||c+l>r)return null;const h=-a*ai.dot(fa);return h<0?null:this.at(h/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class re{constructor(t,e,n,i,o,r,a,c,l,h,u,f,d,p,v,g){re.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,o,r,a,c,l,h,u,f,d,p,v,g)}set(t,e,n,i,o,r,a,c,l,h,u,f,d,p,v,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=o,m[5]=r,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new re().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/ns.setFromMatrixColumn(t,0).length(),o=1/ns.setFromMatrixColumn(t,1).length(),r=1/ns.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(o),u=Math.sin(o);if(t.order==="XYZ"){const f=r*h,d=r*u,p=a*h,v=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+p*l,e[5]=f-v*l,e[9]=-a*c,e[2]=v-f*l,e[6]=p+d*l,e[10]=r*c}else if(t.order==="YXZ"){const f=c*h,d=c*u,p=l*h,v=l*u;e[0]=f+v*a,e[4]=p*a-d,e[8]=r*l,e[1]=r*u,e[5]=r*h,e[9]=-a,e[2]=d*a-p,e[6]=v+f*a,e[10]=r*c}else if(t.order==="ZXY"){const f=c*h,d=c*u,p=l*h,v=l*u;e[0]=f-v*a,e[4]=-r*u,e[8]=p+d*a,e[1]=d+p*a,e[5]=r*h,e[9]=v-f*a,e[2]=-r*l,e[6]=a,e[10]=r*c}else if(t.order==="ZYX"){const f=r*h,d=r*u,p=a*h,v=a*u;e[0]=c*h,e[4]=p*l-d,e[8]=f*l+v,e[1]=c*u,e[5]=v*l+f,e[9]=d*l-p,e[2]=-l,e[6]=a*c,e[10]=r*c}else if(t.order==="YZX"){const f=r*c,d=r*l,p=a*c,v=a*l;e[0]=c*h,e[4]=v-f*u,e[8]=p*u+d,e[1]=u,e[5]=r*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+p,e[10]=f-v*u}else if(t.order==="XZY"){const f=r*c,d=r*l,p=a*c,v=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+v,e[5]=r*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=a*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ap,t,Cp)}lookAt(t,e,n){const i=this.elements;return Je.subVectors(t,e),Je.lengthSq()===0&&(Je.z=1),Je.normalize(),ci.crossVectors(n,Je),ci.lengthSq()===0&&(Math.abs(n.z)===1?Je.x+=1e-4:Je.z+=1e-4,Je.normalize(),ci.crossVectors(n,Je)),ci.normalize(),zo.crossVectors(Je,ci),i[0]=ci.x,i[4]=zo.x,i[8]=Je.x,i[1]=ci.y,i[5]=zo.y,i[9]=Je.y,i[2]=ci.z,i[6]=zo.z,i[10]=Je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,o=this.elements,r=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],v=n[6],g=n[10],m=n[14],y=n[3],x=n[7],M=n[11],E=n[15],S=i[0],_=i[4],T=i[8],b=i[12],w=i[1],R=i[5],L=i[9],D=i[13],N=i[2],k=i[6],G=i[10],$=i[14],X=i[3],it=i[7],et=i[11],ut=i[15];return o[0]=r*S+a*w+c*N+l*X,o[4]=r*_+a*R+c*k+l*it,o[8]=r*T+a*L+c*G+l*et,o[12]=r*b+a*D+c*$+l*ut,o[1]=h*S+u*w+f*N+d*X,o[5]=h*_+u*R+f*k+d*it,o[9]=h*T+u*L+f*G+d*et,o[13]=h*b+u*D+f*$+d*ut,o[2]=p*S+v*w+g*N+m*X,o[6]=p*_+v*R+g*k+m*it,o[10]=p*T+v*L+g*G+m*et,o[14]=p*b+v*D+g*$+m*ut,o[3]=y*S+x*w+M*N+E*X,o[7]=y*_+x*R+M*k+E*it,o[11]=y*T+x*L+M*G+E*et,o[15]=y*b+x*D+M*$+E*ut,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],o=t[12],r=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],v=t[7],g=t[11],m=t[15];return p*(+o*c*u-i*l*u-o*a*f+n*l*f+i*a*d-n*c*d)+v*(+e*c*d-e*l*f+o*r*f-i*r*d+i*l*h-o*c*h)+g*(+e*l*u-e*a*d-o*r*u+n*r*d+o*a*h-n*l*h)+m*(-i*a*h-e*c*u+e*a*f+i*r*u-n*r*f+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],v=t[13],g=t[14],m=t[15],y=u*g*l-v*f*l+v*c*d-a*g*d-u*c*m+a*f*m,x=p*f*l-h*g*l-p*c*d+r*g*d+h*c*m-r*f*m,M=h*v*l-p*u*l+p*a*d-r*v*d-h*a*m+r*u*m,E=p*u*c-h*v*c-p*a*f+r*v*f+h*a*g-r*u*g,S=e*y+n*x+i*M+o*E;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const _=1/S;return t[0]=y*_,t[1]=(v*f*o-u*g*o-v*i*d+n*g*d+u*i*m-n*f*m)*_,t[2]=(a*g*o-v*c*o+v*i*l-n*g*l-a*i*m+n*c*m)*_,t[3]=(u*c*o-a*f*o-u*i*l+n*f*l+a*i*d-n*c*d)*_,t[4]=x*_,t[5]=(h*g*o-p*f*o+p*i*d-e*g*d-h*i*m+e*f*m)*_,t[6]=(p*c*o-r*g*o-p*i*l+e*g*l+r*i*m-e*c*m)*_,t[7]=(r*f*o-h*c*o+h*i*l-e*f*l-r*i*d+e*c*d)*_,t[8]=M*_,t[9]=(p*u*o-h*v*o-p*n*d+e*v*d+h*n*m-e*u*m)*_,t[10]=(r*v*o-p*a*o+p*n*l-e*v*l-r*n*m+e*a*m)*_,t[11]=(h*a*o-r*u*o-h*n*l+e*u*l+r*n*d-e*a*d)*_,t[12]=E*_,t[13]=(h*v*i-p*u*i+p*n*f-e*v*f-h*n*g+e*u*g)*_,t[14]=(p*a*i-r*v*i-p*n*c+e*v*c+r*n*g-e*a*g)*_,t[15]=(r*u*i-h*a*i+h*n*c-e*u*c-r*n*f+e*a*f)*_,this}scale(t){const e=this.elements,n=t.x,i=t.y,o=t.z;return e[0]*=n,e[4]*=i,e[8]*=o,e[1]*=n,e[5]*=i,e[9]*=o,e[2]*=n,e[6]*=i,e[10]*=o,e[3]*=n,e[7]*=i,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),o=1-n,r=t.x,a=t.y,c=t.z,l=o*r,h=o*a;return this.set(l*r+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*r,0,l*c-i*a,h*c+i*r,o*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,o,r){return this.set(1,n,o,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,o=e._x,r=e._y,a=e._z,c=e._w,l=o+o,h=r+r,u=a+a,f=o*l,d=o*h,p=o*u,v=r*h,g=r*u,m=a*u,y=c*l,x=c*h,M=c*u,E=n.x,S=n.y,_=n.z;return i[0]=(1-(v+m))*E,i[1]=(d+M)*E,i[2]=(p-x)*E,i[3]=0,i[4]=(d-M)*S,i[5]=(1-(f+m))*S,i[6]=(g+y)*S,i[7]=0,i[8]=(p+x)*_,i[9]=(g-y)*_,i[10]=(1-(f+v))*_,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let o=ns.set(i[0],i[1],i[2]).length();const r=ns.set(i[4],i[5],i[6]).length(),a=ns.set(i[8],i[9],i[10]).length();this.determinant()<0&&(o=-o),t.x=i[12],t.y=i[13],t.z=i[14],_n.copy(this);const l=1/o,h=1/r,u=1/a;return _n.elements[0]*=l,_n.elements[1]*=l,_n.elements[2]*=l,_n.elements[4]*=h,_n.elements[5]*=h,_n.elements[6]*=h,_n.elements[8]*=u,_n.elements[9]*=u,_n.elements[10]*=u,e.setFromRotationMatrix(_n),n.x=o,n.y=r,n.z=a,this}makePerspective(t,e,n,i,o,r,a=Kn){const c=this.elements,l=2*o/(e-t),h=2*o/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i);let d,p;if(a===Kn)d=-(r+o)/(r-o),p=-2*r*o/(r-o);else if(a===Br)d=-r/(r-o),p=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,o,r,a=Kn){const c=this.elements,l=1/(e-t),h=1/(n-i),u=1/(r-o),f=(e+t)*l,d=(n+i)*h;let p,v;if(a===Kn)p=(r+o)*u,v=-2*u;else if(a===Br)p=o*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=v,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ns=new A,_n=new re,Ap=new A(0,0,0),Cp=new A(1,1,1),ci=new A,zo=new A,Je=new A,hh=new re,uh=new Fe;class vn{constructor(t=0,e=0,n=0,i=vn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,o=i[0],r=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(Ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,o),this._z=0);break;case"ZXY":this._x=Math.asin(Ie(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-Ie(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(Ie(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,o)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ie(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return hh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(hh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return uh.setFromEuler(this),this.setFromQuaternion(uh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}vn.DEFAULT_ORDER="XYZ";class bd{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Rp=0;const dh=new A,is=new Fe,Xn=new re,No=new A,qs=new A,Pp=new A,Ip=new Fe,fh=new A(1,0,0),ph=new A(0,1,0),mh=new A(0,0,1),gh={type:"added"},Lp={type:"removed"},ss={type:"childadded",child:null},pa={type:"childremoved",child:null};class me extends Os{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=zn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=me.DEFAULT_UP.clone();const t=new A,e=new vn,n=new Fe,i=new A(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new re},normalMatrix:{value:new Kt}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=me.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new bd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return is.setFromAxisAngle(t,e),this.quaternion.multiply(is),this}rotateOnWorldAxis(t,e){return is.setFromAxisAngle(t,e),this.quaternion.premultiply(is),this}rotateX(t){return this.rotateOnAxis(fh,t)}rotateY(t){return this.rotateOnAxis(ph,t)}rotateZ(t){return this.rotateOnAxis(mh,t)}translateOnAxis(t,e){return dh.copy(t).applyQuaternion(this.quaternion),this.position.add(dh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(fh,t)}translateY(t){return this.translateOnAxis(ph,t)}translateZ(t){return this.translateOnAxis(mh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Xn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?No.copy(t):No.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xn.lookAt(qs,No,this.up):Xn.lookAt(No,qs,this.up),this.quaternion.setFromRotationMatrix(Xn),i&&(Xn.extractRotation(i.matrixWorld),is.setFromRotationMatrix(Xn),this.quaternion.premultiply(is.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(gh),ss.child=t,this.dispatchEvent(ss),ss.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Lp),pa.child=t,this.dispatchEvent(pa),pa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Xn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Xn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Xn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(gh),ss.child=t,this.dispatchEvent(ss),ss.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let o=0,r=i.length;o<r;o++)i[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,t,Pp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,Ip,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let o=0,r=i.length;o<r;o++)i[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];o(t.shapes,u)}else o(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(o(t.materials,this.material[c]));i.material=a}else i.material=o(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(o(t.animations,c))}}if(e){const a=r(t.geometries),c=r(t.materials),l=r(t.textures),h=r(t.images),u=r(t.shapes),f=r(t.skeletons),d=r(t.animations),p=r(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function r(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}me.DEFAULT_UP=new A(0,1,0);me.DEFAULT_MATRIX_AUTO_UPDATE=!0;me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const wn=new A,qn=new A,ma=new A,Yn=new A,os=new A,rs=new A,vh=new A,ga=new A,va=new A,xa=new A,ya=new pe,Ma=new pe,_a=new pe;class rn{constructor(t=new A,e=new A,n=new A){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),wn.subVectors(t,e),i.cross(wn);const o=i.lengthSq();return o>0?i.multiplyScalar(1/Math.sqrt(o)):i.set(0,0,0)}static getBarycoord(t,e,n,i,o){wn.subVectors(i,e),qn.subVectors(n,e),ma.subVectors(t,e);const r=wn.dot(wn),a=wn.dot(qn),c=wn.dot(ma),l=qn.dot(qn),h=qn.dot(ma),u=r*l-a*a;if(u===0)return o.set(0,0,0),null;const f=1/u,d=(l*c-a*h)*f,p=(r*h-a*c)*f;return o.set(1-d-p,p,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Yn)===null?!1:Yn.x>=0&&Yn.y>=0&&Yn.x+Yn.y<=1}static getInterpolation(t,e,n,i,o,r,a,c){return this.getBarycoord(t,e,n,i,Yn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,Yn.x),c.addScaledVector(r,Yn.y),c.addScaledVector(a,Yn.z),c)}static getInterpolatedAttribute(t,e,n,i,o,r){return ya.setScalar(0),Ma.setScalar(0),_a.setScalar(0),ya.fromBufferAttribute(t,e),Ma.fromBufferAttribute(t,n),_a.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(ya,o.x),r.addScaledVector(Ma,o.y),r.addScaledVector(_a,o.z),r}static isFrontFacing(t,e,n,i){return wn.subVectors(n,e),qn.subVectors(t,e),wn.cross(qn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return wn.subVectors(this.c,this.b),qn.subVectors(this.a,this.b),wn.cross(qn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return rn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return rn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,o){return rn.getInterpolation(t,this.a,this.b,this.c,e,n,i,o)}containsPoint(t){return rn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return rn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,o=this.c;let r,a;os.subVectors(i,n),rs.subVectors(o,n),ga.subVectors(t,n);const c=os.dot(ga),l=rs.dot(ga);if(c<=0&&l<=0)return e.copy(n);va.subVectors(t,i);const h=os.dot(va),u=rs.dot(va);if(h>=0&&u<=h)return e.copy(i);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return r=c/(c-h),e.copy(n).addScaledVector(os,r);xa.subVectors(t,o);const d=os.dot(xa),p=rs.dot(xa);if(p>=0&&d<=p)return e.copy(o);const v=d*l-c*p;if(v<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(n).addScaledVector(rs,a);const g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return vh.subVectors(o,i),a=(u-h)/(u-h+(d-p)),e.copy(i).addScaledVector(vh,a);const m=1/(g+v+f);return r=v*m,a=f*m,e.copy(n).addScaledVector(os,r).addScaledVector(rs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Td={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},li={h:0,s:0,l:0},Uo={h:0,s:0,l:0};function wa(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class xt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=qt){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=se.workingColorSpace){return this.r=t,this.g=e,this.b=n,se.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=se.workingColorSpace){if(t=yl(t,1),e=Ie(e,0,1),n=Ie(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=wa(r,o,t+1/3),this.g=wa(r,o,t),this.b=wa(r,o,t-1/3)}return se.toWorkingColorSpace(this,i),this}setStyle(t,e=qt){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=i[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=qt){const n=Td[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ti(t.r),this.g=ti(t.g),this.b=ti(t.b),this}copyLinearToSRGB(t){return this.r=Es(t.r),this.g=Es(t.g),this.b=Es(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=qt){return se.fromWorkingColorSpace(ke.copy(this),t),Math.round(Ie(ke.r*255,0,255))*65536+Math.round(Ie(ke.g*255,0,255))*256+Math.round(Ie(ke.b*255,0,255))}getHexString(t=qt){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.fromWorkingColorSpace(ke.copy(this),e);const n=ke.r,i=ke.g,o=ke.b,r=Math.max(n,i,o),a=Math.min(n,i,o);let c,l;const h=(a+r)/2;if(a===r)c=0,l=0;else{const u=r-a;switch(l=h<=.5?u/(r+a):u/(2-r-a),r){case n:c=(i-o)/u+(i<o?6:0);break;case i:c=(o-n)/u+2;break;case o:c=(n-i)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=se.workingColorSpace){return se.fromWorkingColorSpace(ke.copy(this),e),t.r=ke.r,t.g=ke.g,t.b=ke.b,t}getStyle(t=qt){se.fromWorkingColorSpace(ke.copy(this),t);const e=ke.r,n=ke.g,i=ke.b;return t!==qt?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(li),this.setHSL(li.h+t,li.s+e,li.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(li),t.getHSL(Uo);const n=uo(li.h,Uo.h,e),i=uo(li.s,Uo.s,e),o=uo(li.l,Uo.l,e);return this.setHSL(n,i,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*i,this.g=o[1]*e+o[4]*n+o[7]*i,this.b=o[2]*e+o[5]*n+o[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ke=new xt;xt.NAMES=Td;let Dp=0;class ni extends Os{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=zn(),this.name="",this.blending=Wi,this.side=xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oc,this.blendDst=rc,this.blendEquation=ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xt(0,0,0),this.blendAlpha=0,this.depthFunc=Ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=th,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ki,this.stencilZFail=Ki,this.stencilZPass=Ki,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Wi&&(n.blending=this.blending),this.side!==xi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==oc&&(n.blendSrc=this.blendSrc),this.blendDst!==rc&&(n.blendDst=this.blendDst),this.blendEquation!==ki&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ps&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==th&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ki&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ki&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ki&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(o){const r=[];for(const a in o){const c=o[a];delete c.metadata,r.push(c)}return r}if(e){const o=i(t.textures),r=i(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let o=0;o!==i;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ae extends ni{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=ol,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Re=new A,Fo=new at;class Ee{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Hc,this.updateRanges=[],this.gpuType=Ln,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,o=this.itemSize;i<o;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Fo.fromBufferAttribute(this,e),Fo.applyMatrix3(t),this.setXY(e,Fo.x,Fo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix3(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix4(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyNormalMatrix(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.transformDirection(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=bn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=de(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=bn(e,this.array)),e}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=bn(e,this.array)),e}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=bn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=bn(e,this.array)),e}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),i=de(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,o){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),i=de(i,this.array),o=de(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Hc&&(t.usage=this.usage),t}}class Ed extends Ee{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Ad extends Ee{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ct extends Ee{constructor(t,e,n){super(new Float32Array(t),e,n)}}let zp=0;const hn=new re,Sa=new me,as=new A,Qe=new $i,Ys=new $i,Ne=new A;class Wt extends Os{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=zn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(_d(t)?Ad:Ed)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new Kt().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return hn.makeRotationFromQuaternion(t),this.applyMatrix4(hn),this}rotateX(t){return hn.makeRotationX(t),this.applyMatrix4(hn),this}rotateY(t){return hn.makeRotationY(t),this.applyMatrix4(hn),this}rotateZ(t){return hn.makeRotationZ(t),this.applyMatrix4(hn),this}translate(t,e,n){return hn.makeTranslation(t,e,n),this.applyMatrix4(hn),this}scale(t,e,n){return hn.makeScale(t,e,n),this.applyMatrix4(hn),this}lookAt(t){return Sa.lookAt(t),Sa.updateMatrix(),this.applyMatrix4(Sa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(as).negate(),this.translate(as.x,as.y,as.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,o=t.length;i<o;i++){const r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ct(n,3))}else{for(let n=0,i=e.count;n<i;n++){const o=t[n];e.setXYZ(n,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $i);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const o=e[n];Qe.setFromBufferAttribute(o),this.morphTargetsRelative?(Ne.addVectors(this.boundingBox.min,Qe.min),this.boundingBox.expandByPoint(Ne),Ne.addVectors(this.boundingBox.max,Qe.max),this.boundingBox.expandByPoint(Ne)):(this.boundingBox.expandByPoint(Qe.min),this.boundingBox.expandByPoint(Qe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _i);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(t){const n=this.boundingSphere.center;if(Qe.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];Ys.setFromBufferAttribute(a),this.morphTargetsRelative?(Ne.addVectors(Qe.min,Ys.min),Qe.expandByPoint(Ne),Ne.addVectors(Qe.max,Ys.max),Qe.expandByPoint(Ne)):(Qe.expandByPoint(Ys.min),Qe.expandByPoint(Ys.max))}Qe.getCenter(n);let i=0;for(let o=0,r=t.count;o<r;o++)Ne.fromBufferAttribute(t,o),i=Math.max(i,n.distanceToSquared(Ne));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ne.fromBufferAttribute(a,l),c&&(as.fromBufferAttribute(t,l),Ne.add(as)),i=Math.max(i,n.distanceToSquared(Ne))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ee(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],c=[];for(let T=0;T<n.count;T++)a[T]=new A,c[T]=new A;const l=new A,h=new A,u=new A,f=new at,d=new at,p=new at,v=new A,g=new A;function m(T,b,w){l.fromBufferAttribute(n,T),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,w),f.fromBufferAttribute(o,T),d.fromBufferAttribute(o,b),p.fromBufferAttribute(o,w),h.sub(l),u.sub(l),d.sub(f),p.sub(f);const R=1/(d.x*p.y-p.x*d.y);isFinite(R)&&(v.copy(h).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(R),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(R),a[T].add(v),a[b].add(v),a[w].add(v),c[T].add(g),c[b].add(g),c[w].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let T=0,b=y.length;T<b;++T){const w=y[T],R=w.start,L=w.count;for(let D=R,N=R+L;D<N;D+=3)m(t.getX(D+0),t.getX(D+1),t.getX(D+2))}const x=new A,M=new A,E=new A,S=new A;function _(T){E.fromBufferAttribute(i,T),S.copy(E);const b=a[T];x.copy(b),x.sub(E.multiplyScalar(E.dot(b))).normalize(),M.crossVectors(S,b);const R=M.dot(c[T])<0?-1:1;r.setXYZW(T,x.x,x.y,x.z,R)}for(let T=0,b=y.length;T<b;++T){const w=y[T],R=w.start,L=w.count;for(let D=R,N=R+L;D<N;D+=3)_(t.getX(D+0)),_(t.getX(D+1)),_(t.getX(D+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ee(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const i=new A,o=new A,r=new A,a=new A,c=new A,l=new A,h=new A,u=new A;if(t)for(let f=0,d=t.count;f<d;f+=3){const p=t.getX(f+0),v=t.getX(f+1),g=t.getX(f+2);i.fromBufferAttribute(e,p),o.fromBufferAttribute(e,v),r.fromBufferAttribute(e,g),h.subVectors(r,o),u.subVectors(i,o),h.cross(u),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),o.fromBufferAttribute(e,f+1),r.fromBufferAttribute(e,f+2),h.subVectors(r,o),u.subVectors(i,o),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ne.fromBufferAttribute(t,e),Ne.normalize(),t.setXYZ(e,Ne.x,Ne.y,Ne.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h);let d=0,p=0;for(let v=0,g=c.length;v<g;v++){a.isInterleavedBufferAttribute?d=c[v]*a.data.stride+a.offset:d=c[v]*h;for(let m=0;m<h;m++)f[p++]=l[d++]}return new Ee(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Wt,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=t(c,n);e.setAttribute(a,l)}const o=this.morphAttributes;for(const a in o){const c=[],l=o[a];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,c=r.length;a<c;a++){const l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const i={};let o=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(i[c]=h,o=!0)}o&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(e))}const o=t.morphAttributes;for(const l in o){const h=[],u=o[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,h=r.length;l<h;l++){const u=r[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const xh=new re,Ei=new Ml,Oo=new _i,yh=new A,Bo=new A,ko=new A,Go=new A,ba=new A,Vo=new A,Mh=new A,Ho=new A;class lt extends me{constructor(t=new Wt,e=new Ae){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=i.length;o<r;o++){const a=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(o&&a){Vo.set(0,0,0);for(let c=0,l=o.length;c<l;c++){const h=a[c],u=o[c];h!==0&&(ba.fromBufferAttribute(u,t),r?Vo.addScaledVector(ba,h):Vo.addScaledVector(ba.sub(e),h))}e.add(Vo)}return e}raycast(t,e){const n=this.geometry,i=this.material,o=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Oo.copy(n.boundingSphere),Oo.applyMatrix4(o),Ei.copy(t.ray).recast(t.near),!(Oo.containsPoint(Ei.origin)===!1&&(Ei.intersectSphere(Oo,yh)===null||Ei.origin.distanceToSquared(yh)>(t.far-t.near)**2))&&(xh.copy(o).invert(),Ei.copy(t.ray).applyMatrix4(xh),!(n.boundingBox!==null&&Ei.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ei)))}_computeIntersections(t,e,n){let i;const o=this.geometry,r=this.material,a=o.index,c=o.attributes.position,l=o.attributes.uv,h=o.attributes.uv1,u=o.attributes.normal,f=o.groups,d=o.drawRange;if(a!==null)if(Array.isArray(r))for(let p=0,v=f.length;p<v;p++){const g=f[p],m=r[g.materialIndex],y=Math.max(g.start,d.start),x=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let M=y,E=x;M<E;M+=3){const S=a.getX(M),_=a.getX(M+1),T=a.getX(M+2);i=Wo(this,m,t,n,l,h,u,S,_,T),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const p=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){const y=a.getX(g),x=a.getX(g+1),M=a.getX(g+2);i=Wo(this,r,t,n,l,h,u,y,x,M),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(r))for(let p=0,v=f.length;p<v;p++){const g=f[p],m=r[g.materialIndex],y=Math.max(g.start,d.start),x=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let M=y,E=x;M<E;M+=3){const S=M,_=M+1,T=M+2;i=Wo(this,m,t,n,l,h,u,S,_,T),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const p=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){const y=g,x=g+1,M=g+2;i=Wo(this,r,t,n,l,h,u,y,x,M),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}}function Np(s,t,e,n,i,o,r,a){let c;if(t.side===He?c=n.intersectTriangle(r,o,i,!0,a):c=n.intersectTriangle(i,o,r,t.side===xi,a),c===null)return null;Ho.copy(a),Ho.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(Ho);return l<e.near||l>e.far?null:{distance:l,point:Ho.clone(),object:s}}function Wo(s,t,e,n,i,o,r,a,c,l){s.getVertexPosition(a,Bo),s.getVertexPosition(c,ko),s.getVertexPosition(l,Go);const h=Np(s,t,e,n,Bo,ko,Go,Mh);if(h){const u=new A;rn.getBarycoord(Mh,Bo,ko,Go,u),i&&(h.uv=rn.getInterpolatedAttribute(i,a,c,l,u,new at)),o&&(h.uv1=rn.getInterpolatedAttribute(o,a,c,l,u,new at)),r&&(h.normal=rn.getInterpolatedAttribute(r,a,c,l,u,new A),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new A,materialIndex:0};rn.getNormal(Bo,ko,Go,f.normal),h.face=f,h.barycoord=u}return h}class te extends Wt{constructor(t=1,e=1,n=1,i=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:o,depthSegments:r};const a=this;i=Math.floor(i),o=Math.floor(o),r=Math.floor(r);const c=[],l=[],h=[],u=[];let f=0,d=0;p("z","y","x",-1,-1,n,e,t,r,o,0),p("z","y","x",1,-1,n,e,-t,r,o,1),p("x","z","y",1,1,t,n,e,i,r,2),p("x","z","y",1,-1,t,n,-e,i,r,3),p("x","y","z",1,-1,t,e,n,i,o,4),p("x","y","z",-1,-1,t,e,-n,i,o,5),this.setIndex(c),this.setAttribute("position",new ct(l,3)),this.setAttribute("normal",new ct(h,3)),this.setAttribute("uv",new ct(u,2));function p(v,g,m,y,x,M,E,S,_,T,b){const w=M/_,R=E/T,L=M/2,D=E/2,N=S/2,k=_+1,G=T+1;let $=0,X=0;const it=new A;for(let et=0;et<G;et++){const ut=et*R-D;for(let q=0;q<k;q++){const nt=q*w-L;it[v]=nt*y,it[g]=ut*x,it[m]=N,l.push(it.x,it.y,it.z),it[v]=0,it[g]=0,it[m]=S>0?1:-1,h.push(it.x,it.y,it.z),u.push(q/_),u.push(1-et/T),$+=1}}for(let et=0;et<T;et++)for(let ut=0;ut<_;ut++){const q=f+ut+k*et,nt=f+ut+k*(et+1),B=f+(ut+1)+k*(et+1),Y=f+(ut+1)+k*et;c.push(q,nt,Y),c.push(nt,B,Y),X+=6}a.addGroup(d,X,b),d+=X,f+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new te(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ns(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function qe(s){const t={};for(let e=0;e<s.length;e++){const n=Ns(s[e]);for(const i in n)t[i]=n[i]}return t}function Up(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Cd(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}const yo={clone:Ns,merge:qe};var Fp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Op=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class be extends ni{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fp,this.fragmentShader=Op,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ns(t.uniforms),this.uniformsGroups=Up(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const r=this.uniforms[i].value;r&&r.isTexture?e.uniforms[i]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[i]={type:"m4",value:r.toArray()}:e.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Rd extends me{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=Kn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const hi=new A,_h=new at,wh=new at;class on extends Rd{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=xo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ts*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return xo*2*Math.atan(Math.tan(Ts*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(hi.x,hi.y).multiplyScalar(-t/hi.z),hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hi.x,hi.y).multiplyScalar(-t/hi.z)}getViewSize(t,e){return this.getViewBounds(t,_h,wh),e.subVectors(wh,_h)}setViewOffset(t,e,n,i,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ts*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,o=-.5*i;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;o+=r.offsetX*i/c,e-=r.offsetY*n/l,i*=r.width/c,n*=r.height/l}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const cs=-90,ls=1;class Pd extends me{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new on(cs,ls,t,e);i.layers=this.layers,this.add(i);const o=new on(cs,ls,t,e);o.layers=this.layers,this.add(o);const r=new on(cs,ls,t,e);r.layers=this.layers,this.add(r);const a=new on(cs,ls,t,e);a.layers=this.layers,this.add(a);const c=new on(cs,ls,t,e);c.layers=this.layers,this.add(c);const l=new on(cs,ls,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,o,r,a,c]=e;for(const l of e)this.remove(l);if(t===Kn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Br)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,o),t.setRenderTarget(n,1,i),t.render(e,r),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Id extends Le{constructor(t,e,n,i,o,r,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Is,super(t,e,n,i,o,r,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Ld extends Ze{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Id(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:an}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new te(5,5,5),o=new be({name:"CubemapFromEquirect",uniforms:Ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:He,blending:Qn});o.uniforms.tEquirect.value=e;const r=new lt(i,o),a=e.minFilter;return e.minFilter===Hi&&(e.minFilter=an),new Pd(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,i){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(o)}}const Ta=new A,Bp=new A,kp=new Kt;class Ni{constructor(t=new A(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Ta.subVectors(n,e).cross(Bp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Ta),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/i;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||kp.getNormalMatrix(t),i=this.coplanarPoint(Ta).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ai=new _i,Xo=new A;class _l{constructor(t=new Ni,e=new Ni,n=new Ni,i=new Ni,o=new Ni,r=new Ni){this.planes=[t,e,n,i,o,r]}set(t,e,n,i,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Kn){const n=this.planes,i=t.elements,o=i[0],r=i[1],a=i[2],c=i[3],l=i[4],h=i[5],u=i[6],f=i[7],d=i[8],p=i[9],v=i[10],g=i[11],m=i[12],y=i[13],x=i[14],M=i[15];if(n[0].setComponents(c-o,f-l,g-d,M-m).normalize(),n[1].setComponents(c+o,f+l,g+d,M+m).normalize(),n[2].setComponents(c+r,f+h,g+p,M+y).normalize(),n[3].setComponents(c-r,f-h,g-p,M-y).normalize(),n[4].setComponents(c-a,f-u,g-v,M-x).normalize(),e===Kn)n[5].setComponents(c+a,f+u,g+v,M+x).normalize();else if(e===Br)n[5].setComponents(a,u,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ai.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ai.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ai)}intersectsSprite(t){return Ai.center.set(0,0,0),Ai.radius=.7071067811865476,Ai.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ai)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Xo.x=i.normal.x>0?t.max.x:t.min.x,Xo.y=i.normal.y>0?t.max.y:t.min.y,Xo.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Xo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Dd(){let s=null,t=!1,e=null,n=null;function i(o,r){e(o,r),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){s=o}}}function Gp(s){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,u=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=s.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=s.SHORT;else if(l instanceof Uint32Array)d=s.UNSIGNED_INT;else if(l instanceof Int32Array)d=s.INT;else if(l instanceof Int8Array)d=s.BYTE;else if(l instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(s.bindBuffer(l,a),u.length===0)s.bufferSubData(l,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){const p=u[f],v=u[d];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){const v=u[d];s.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(s.deleteBuffer(c.buffer),t.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:o,update:r}}class _e extends Wt{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const o=t/2,r=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=t/a,f=e/c,d=[],p=[],v=[],g=[];for(let m=0;m<h;m++){const y=m*f-r;for(let x=0;x<l;x++){const M=x*u-o;p.push(M,-y,0),v.push(0,0,1),g.push(x/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<a;y++){const x=y+l*m,M=y+l*(m+1),E=y+1+l*(m+1),S=y+1+l*m;d.push(x,M,S),d.push(M,E,S)}this.setIndex(d),this.setAttribute("position",new ct(p,3)),this.setAttribute("normal",new ct(v,3)),this.setAttribute("uv",new ct(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _e(t.width,t.height,t.widthSegments,t.heightSegments)}}var Vp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hp=`#ifdef USE_ALPHAHASH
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
#endif`,Wp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jp=`#ifdef USE_AOMAP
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
#endif`,$p=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zp=`#ifdef USE_BATCHING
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
#endif`,Kp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,t0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,e0=`#ifdef USE_IRIDESCENCE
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
#endif`,n0=`#ifdef USE_BUMPMAP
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
#endif`,i0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,s0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,o0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,r0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,a0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,c0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,l0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,h0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,u0=`#define PI 3.141592653589793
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
} // validated`,d0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,f0=`vec3 transformedNormal = objectNormal;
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
#endif`,p0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,m0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,g0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,v0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,x0="gl_FragColor = linearToOutputTexel( gl_FragColor );",y0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,M0=`#ifdef USE_ENVMAP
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
#endif`,_0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,w0=`#ifdef USE_ENVMAP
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
#endif`,S0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,b0=`#ifdef USE_ENVMAP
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
#endif`,T0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,E0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,A0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,C0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,R0=`#ifdef USE_GRADIENTMAP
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
}`,P0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,I0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,L0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,D0=`uniform bool receiveShadow;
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
#endif`,z0=`#ifdef USE_ENVMAP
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
#endif`,N0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,U0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,F0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,O0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,B0=`PhysicalMaterial material;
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
#endif`,k0=`struct PhysicalMaterial {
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
}`,G0=`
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
#endif`,V0=`#if defined( RE_IndirectDiffuse )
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
#endif`,H0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,W0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,X0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,q0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Y0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,j0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Z0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,K0=`#if defined( USE_POINTS_UV )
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
#endif`,J0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Q0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,em=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,nm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,im=`#ifdef USE_MORPHTARGETS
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
#endif`,sm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,om=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,rm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,am=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,hm=`#ifdef USE_NORMALMAP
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
#endif`,um=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,pm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,vm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ym=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_m=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Em=`float getShadowMask() {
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
}`,Am=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cm=`#ifdef USE_SKINNING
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
#endif`,Rm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Pm=`#ifdef USE_SKINNING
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
#endif`,Im=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Nm=`#ifdef USE_TRANSMISSION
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
#endif`,Um=`#ifdef USE_TRANSMISSION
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
#endif`,Fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,km=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Gm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vm=`uniform sampler2D t2D;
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
}`,Hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ym=`#include <common>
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
}`,jm=`#if DEPTH_PACKING == 3200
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
}`,$m=`#define DISTANCE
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
}`,Zm=`#define DISTANCE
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
}`,Km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qm=`uniform float scale;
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
}`,tg=`uniform vec3 diffuse;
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
}`,eg=`#include <common>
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
}`,ng=`uniform vec3 diffuse;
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
}`,ig=`#define LAMBERT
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
}`,sg=`#define LAMBERT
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
}`,og=`#define MATCAP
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
}`,rg=`#define MATCAP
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
}`,ag=`#define NORMAL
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
}`,cg=`#define NORMAL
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
}`,lg=`#define PHONG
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
}`,hg=`#define PHONG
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
}`,ug=`#define STANDARD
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
}`,dg=`#define STANDARD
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
}`,fg=`#define TOON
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
}`,pg=`#define TOON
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
}`,mg=`uniform float size;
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
}`,gg=`uniform vec3 diffuse;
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
}`,vg=`#include <common>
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
}`,xg=`uniform vec3 color;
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
}`,yg=`uniform float rotation;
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
}`,Mg=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:Vp,alphahash_pars_fragment:Hp,alphamap_fragment:Wp,alphamap_pars_fragment:Xp,alphatest_fragment:qp,alphatest_pars_fragment:Yp,aomap_fragment:jp,aomap_pars_fragment:$p,batching_pars_vertex:Zp,batching_vertex:Kp,begin_vertex:Jp,beginnormal_vertex:Qp,bsdfs:t0,iridescence_fragment:e0,bumpmap_pars_fragment:n0,clipping_planes_fragment:i0,clipping_planes_pars_fragment:s0,clipping_planes_pars_vertex:o0,clipping_planes_vertex:r0,color_fragment:a0,color_pars_fragment:c0,color_pars_vertex:l0,color_vertex:h0,common:u0,cube_uv_reflection_fragment:d0,defaultnormal_vertex:f0,displacementmap_pars_vertex:p0,displacementmap_vertex:m0,emissivemap_fragment:g0,emissivemap_pars_fragment:v0,colorspace_fragment:x0,colorspace_pars_fragment:y0,envmap_fragment:M0,envmap_common_pars_fragment:_0,envmap_pars_fragment:w0,envmap_pars_vertex:S0,envmap_physical_pars_fragment:z0,envmap_vertex:b0,fog_vertex:T0,fog_pars_vertex:E0,fog_fragment:A0,fog_pars_fragment:C0,gradientmap_pars_fragment:R0,lightmap_pars_fragment:P0,lights_lambert_fragment:I0,lights_lambert_pars_fragment:L0,lights_pars_begin:D0,lights_toon_fragment:N0,lights_toon_pars_fragment:U0,lights_phong_fragment:F0,lights_phong_pars_fragment:O0,lights_physical_fragment:B0,lights_physical_pars_fragment:k0,lights_fragment_begin:G0,lights_fragment_maps:V0,lights_fragment_end:H0,logdepthbuf_fragment:W0,logdepthbuf_pars_fragment:X0,logdepthbuf_pars_vertex:q0,logdepthbuf_vertex:Y0,map_fragment:j0,map_pars_fragment:$0,map_particle_fragment:Z0,map_particle_pars_fragment:K0,metalnessmap_fragment:J0,metalnessmap_pars_fragment:Q0,morphinstance_vertex:tm,morphcolor_vertex:em,morphnormal_vertex:nm,morphtarget_pars_vertex:im,morphtarget_vertex:sm,normal_fragment_begin:om,normal_fragment_maps:rm,normal_pars_fragment:am,normal_pars_vertex:cm,normal_vertex:lm,normalmap_pars_fragment:hm,clearcoat_normal_fragment_begin:um,clearcoat_normal_fragment_maps:dm,clearcoat_pars_fragment:fm,iridescence_pars_fragment:pm,opaque_fragment:mm,packing:gm,premultiplied_alpha_fragment:vm,project_vertex:xm,dithering_fragment:ym,dithering_pars_fragment:Mm,roughnessmap_fragment:_m,roughnessmap_pars_fragment:wm,shadowmap_pars_fragment:Sm,shadowmap_pars_vertex:bm,shadowmap_vertex:Tm,shadowmask_pars_fragment:Em,skinbase_vertex:Am,skinning_pars_vertex:Cm,skinning_vertex:Rm,skinnormal_vertex:Pm,specularmap_fragment:Im,specularmap_pars_fragment:Lm,tonemapping_fragment:Dm,tonemapping_pars_fragment:zm,transmission_fragment:Nm,transmission_pars_fragment:Um,uv_pars_fragment:Fm,uv_pars_vertex:Om,uv_vertex:Bm,worldpos_vertex:km,background_vert:Gm,background_frag:Vm,backgroundCube_vert:Hm,backgroundCube_frag:Wm,cube_vert:Xm,cube_frag:qm,depth_vert:Ym,depth_frag:jm,distanceRGBA_vert:$m,distanceRGBA_frag:Zm,equirect_vert:Km,equirect_frag:Jm,linedashed_vert:Qm,linedashed_frag:tg,meshbasic_vert:eg,meshbasic_frag:ng,meshlambert_vert:ig,meshlambert_frag:sg,meshmatcap_vert:og,meshmatcap_frag:rg,meshnormal_vert:ag,meshnormal_frag:cg,meshphong_vert:lg,meshphong_frag:hg,meshphysical_vert:ug,meshphysical_frag:dg,meshtoon_vert:fg,meshtoon_frag:pg,points_vert:mg,points_frag:gg,shadow_vert:vg,shadow_frag:xg,sprite_vert:yg,sprite_frag:Mg},Mt={common:{diffuse:{value:new xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new xt(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},An={basic:{uniforms:qe([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:qe([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new xt(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:qe([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new xt(0)},specular:{value:new xt(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:qe([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:qe([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new xt(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:qe([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:qe([Mt.points,Mt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:qe([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:qe([Mt.common,Mt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:qe([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:qe([Mt.sprite,Mt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:qe([Mt.common,Mt.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:qe([Mt.lights,Mt.fog,{color:{value:new xt(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};An.physical={uniforms:qe([An.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new xt(0)},specularColor:{value:new xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};const qo={r:0,b:0,g:0},Ci=new vn,_g=new re;function wg(s,t,e,n,i,o,r){const a=new xt(0);let c=o===!0?0:1,l,h,u=null,f=0,d=null;function p(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?e:t).get(x)),x}function v(y){let x=!1;const M=p(y);M===null?m(a,c):M&&M.isColor&&(m(M,1),x=!0);const E=s.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(s.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(y,x){const M=p(x);M&&(M.isCubeTexture||M.mapping===Zr)?(h===void 0&&(h=new lt(new te(1,1,1),new be({name:"BackgroundCubeMaterial",uniforms:Ns(An.backgroundCube.uniforms),vertexShader:An.backgroundCube.vertexShader,fragmentShader:An.backgroundCube.fragmentShader,side:He,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,S,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Ci.copy(x.backgroundRotation),Ci.x*=-1,Ci.y*=-1,Ci.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ci.y*=-1,Ci.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(_g.makeRotationFromEuler(Ci)),h.material.toneMapped=se.getTransfer(M.colorSpace)!==he,(u!==M||f!==M.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=M,f=M.version,d=s.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new lt(new _e(2,2),new be({name:"BackgroundMaterial",uniforms:Ns(An.background.uniforms),vertexShader:An.background.vertexShader,fragmentShader:An.background.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=se.getTransfer(M.colorSpace)!==he,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||f!==M.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,u=M,f=M.version,d=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,x){y.getRGB(qo,Cd(s)),n.buffers.color.setClear(qo.r,qo.g,qo.b,x,r)}return{getClearColor:function(){return a},setClearColor:function(y,x=1){a.set(y),c=x,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,m(a,c)},render:v,addToRenderList:g}}function Sg(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let o=i,r=!1;function a(w,R,L,D,N){let k=!1;const G=u(D,L,R);o!==G&&(o=G,l(o.object)),k=d(w,D,L,N),k&&p(w,D,L,N),N!==null&&t.update(N,s.ELEMENT_ARRAY_BUFFER),(k||r)&&(r=!1,M(w,R,L,D),N!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function c(){return s.createVertexArray()}function l(w){return s.bindVertexArray(w)}function h(w){return s.deleteVertexArray(w)}function u(w,R,L){const D=L.wireframe===!0;let N=n[w.id];N===void 0&&(N={},n[w.id]=N);let k=N[R.id];k===void 0&&(k={},N[R.id]=k);let G=k[D];return G===void 0&&(G=f(c()),k[D]=G),G}function f(w){const R=[],L=[],D=[];for(let N=0;N<e;N++)R[N]=0,L[N]=0,D[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:L,attributeDivisors:D,object:w,attributes:{},index:null}}function d(w,R,L,D){const N=o.attributes,k=R.attributes;let G=0;const $=L.getAttributes();for(const X in $)if($[X].location>=0){const et=N[X];let ut=k[X];if(ut===void 0&&(X==="instanceMatrix"&&w.instanceMatrix&&(ut=w.instanceMatrix),X==="instanceColor"&&w.instanceColor&&(ut=w.instanceColor)),et===void 0||et.attribute!==ut||ut&&et.data!==ut.data)return!0;G++}return o.attributesNum!==G||o.index!==D}function p(w,R,L,D){const N={},k=R.attributes;let G=0;const $=L.getAttributes();for(const X in $)if($[X].location>=0){let et=k[X];et===void 0&&(X==="instanceMatrix"&&w.instanceMatrix&&(et=w.instanceMatrix),X==="instanceColor"&&w.instanceColor&&(et=w.instanceColor));const ut={};ut.attribute=et,et&&et.data&&(ut.data=et.data),N[X]=ut,G++}o.attributes=N,o.attributesNum=G,o.index=D}function v(){const w=o.newAttributes;for(let R=0,L=w.length;R<L;R++)w[R]=0}function g(w){m(w,0)}function m(w,R){const L=o.newAttributes,D=o.enabledAttributes,N=o.attributeDivisors;L[w]=1,D[w]===0&&(s.enableVertexAttribArray(w),D[w]=1),N[w]!==R&&(s.vertexAttribDivisor(w,R),N[w]=R)}function y(){const w=o.newAttributes,R=o.enabledAttributes;for(let L=0,D=R.length;L<D;L++)R[L]!==w[L]&&(s.disableVertexAttribArray(L),R[L]=0)}function x(w,R,L,D,N,k,G){G===!0?s.vertexAttribIPointer(w,R,L,N,k):s.vertexAttribPointer(w,R,L,D,N,k)}function M(w,R,L,D){v();const N=D.attributes,k=L.getAttributes(),G=R.defaultAttributeValues;for(const $ in k){const X=k[$];if(X.location>=0){let it=N[$];if(it===void 0&&($==="instanceMatrix"&&w.instanceMatrix&&(it=w.instanceMatrix),$==="instanceColor"&&w.instanceColor&&(it=w.instanceColor)),it!==void 0){const et=it.normalized,ut=it.itemSize,q=t.get(it);if(q===void 0)continue;const nt=q.buffer,B=q.type,Y=q.bytesPerElement,U=B===s.INT||B===s.UNSIGNED_INT||it.gpuType===ul;if(it.isInterleavedBufferAttribute){const O=it.data,j=O.stride,ot=it.offset;if(O.isInstancedInterleavedBuffer){for(let gt=0;gt<X.locationSize;gt++)m(X.location+gt,O.meshPerAttribute);w.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let gt=0;gt<X.locationSize;gt++)g(X.location+gt);s.bindBuffer(s.ARRAY_BUFFER,nt);for(let gt=0;gt<X.locationSize;gt++)x(X.location+gt,ut/X.locationSize,B,et,j*Y,(ot+ut/X.locationSize*gt)*Y,U)}else{if(it.isInstancedBufferAttribute){for(let O=0;O<X.locationSize;O++)m(X.location+O,it.meshPerAttribute);w.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let O=0;O<X.locationSize;O++)g(X.location+O);s.bindBuffer(s.ARRAY_BUFFER,nt);for(let O=0;O<X.locationSize;O++)x(X.location+O,ut/X.locationSize,B,et,ut*Y,ut/X.locationSize*O*Y,U)}}else if(G!==void 0){const et=G[$];if(et!==void 0)switch(et.length){case 2:s.vertexAttrib2fv(X.location,et);break;case 3:s.vertexAttrib3fv(X.location,et);break;case 4:s.vertexAttrib4fv(X.location,et);break;default:s.vertexAttrib1fv(X.location,et)}}}}y()}function E(){T();for(const w in n){const R=n[w];for(const L in R){const D=R[L];for(const N in D)h(D[N].object),delete D[N];delete R[L]}delete n[w]}}function S(w){if(n[w.id]===void 0)return;const R=n[w.id];for(const L in R){const D=R[L];for(const N in D)h(D[N].object),delete D[N];delete R[L]}delete n[w.id]}function _(w){for(const R in n){const L=n[R];if(L[w.id]===void 0)continue;const D=L[w.id];for(const N in D)h(D[N].object),delete D[N];delete L[w.id]}}function T(){b(),r=!0,o!==i&&(o=i,l(o.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:T,resetDefaultState:b,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:g,disableUnusedAttributes:y}}function bg(s,t,e){let n;function i(l){n=l}function o(l,h){s.drawArrays(n,l,h),e.update(h,n,1)}function r(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let p=0;p<u;p++)d+=h[p];e.update(d,n,1)}function c(l,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<l.length;p++)r(l[p],h[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let p=0;for(let v=0;v<u;v++)p+=h[v]*f[v];e.update(p,n,1)}}this.setMode=i,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Tg(s,t,e,n){let i;function o(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const _=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(_){return!(_!==mn&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){const T=_===gn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==On&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&_!==Ln&&!T)}function c(_){if(_==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),x=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=p>0,S=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:M,vertexTextures:E,maxSamples:S}}function Eg(s){const t=this;let e=null,n=0,i=!1,o=!1;const r=new Ni,a=new Kt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const p=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,m=s.get(u);if(!i||p===null||p.length===0||o&&!g)o?h(null):l();else{const y=o?0:n,x=y*4;let M=m.clippingState||null;c.value=M,M=h(p,f,x,d);for(let E=0;E!==x;++E)M[E]=e[E];m.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,p){const v=u!==null?u.length:0;let g=null;if(v!==0){if(g=c.value,p!==!0||g===null){const m=d+v*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let x=0,M=d;x!==v;++x,M+=4)r.copy(u[x]).applyMatrix4(y,a),r.normal.toArray(g,M),g[M+3]=r.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function Ag(s){let t=new WeakMap;function e(r,a){return a===pc?r.mapping=Is:a===mc&&(r.mapping=Ls),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===pc||a===mc)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new Ld(c.height);return l.fromEquirectangularTexture(s,r),t.set(r,l),r.addEventListener("dispose",i),e(l.texture,r.mapping)}else return null}}return r}function i(r){const a=r.target;a.removeEventListener("dispose",i);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}class So extends Rd{constructor(t=-1,e=1,n=1,i=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let o=n-t,r=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,r=o+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const _s=4,Sh=[.125,.215,.35,.446,.526,.582],Gi=20,Ea=new So,bh=new xt;let Aa=null,Ca=0,Ra=0,Pa=!1;const Ui=(1+Math.sqrt(5))/2,hs=1/Ui,Th=[new A(-Ui,hs,0),new A(Ui,hs,0),new A(-hs,0,Ui),new A(hs,0,Ui),new A(0,Ui,-hs),new A(0,Ui,hs),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)];class Gr{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Aa=this._renderer.getRenderTarget(),Ca=this._renderer.getActiveCubeFace(),Ra=this._renderer.getActiveMipmapLevel(),Pa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(t,n,i,o),e>0&&this._blur(o,0,0,e),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ch(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ah(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Aa,Ca,Ra),this._renderer.xr.enabled=Pa,t.scissorTest=!1,Yo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Is||t.mapping===Ls?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Aa=this._renderer.getRenderTarget(),Ca=this._renderer.getActiveCubeFace(),Ra=this._renderer.getActiveMipmapLevel(),Pa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:an,minFilter:an,generateMipmaps:!1,type:gn,format:mn,colorSpace:Fs,depthBuffer:!1},i=Eh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Eh(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Cg(o)),this._blurMaterial=Rg(o,t,e)}return i}_compileMaterial(t){const e=new lt(this._lodPlanes[0],t);this._renderer.compile(e,Ea)}_sceneToCubeUV(t,e,n,i){const a=new on(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(bh),h.toneMapping=mi,h.autoClear=!1;const d=new Ae({name:"PMREM.Background",side:He,depthWrite:!1,depthTest:!1}),p=new lt(new te,d);let v=!1;const g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,v=!0):(d.color.copy(bh),v=!0);for(let m=0;m<6;m++){const y=m%3;y===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):y===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));const x=this._cubeSize;Yo(i,y*x,m>2?x:0,x,x),h.setRenderTarget(i),v&&h.render(p,a),h.render(t,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Is||t.mapping===Ls;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ch()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ah());const o=i?this._cubemapMaterial:this._equirectMaterial,r=new lt(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const c=this._cubeSize;Yo(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(r,Ea)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let o=1;o<i;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=Th[(i-o-1)%Th.length];this._blur(t,o-1,o,r,a)}e.autoClear=n}_blur(t,e,n,i,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,i,"latitudinal",o),this._halfBlur(r,t,n,n,i,"longitudinal",o)}_halfBlur(t,e,n,i,o,r,a){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new lt(this._lodPlanes[i],l),f=l.uniforms,d=this._sizeLods[n]-1,p=isFinite(o)?Math.PI/(2*d):2*Math.PI/(2*Gi-1),v=o/p,g=isFinite(o)?1+Math.floor(h*v):Gi;g>Gi&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Gi}`);const m=[];let y=0;for(let _=0;_<Gi;++_){const T=_/v,b=Math.exp(-T*T/2);m.push(b),_===0?y+=b:_<g&&(y+=2*b)}for(let _=0;_<m.length;_++)m[_]=m[_]/y;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=r==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:x}=this;f.dTheta.value=p,f.mipInt.value=x-n;const M=this._sizeLods[i],E=3*M*(i>x-_s?i-x+_s:0),S=4*(this._cubeSize-M);Yo(e,E,S,3*M,2*M),c.setRenderTarget(e),c.render(u,Ea)}}function Cg(s){const t=[],e=[],n=[];let i=s;const o=s-_s+1+Sh.length;for(let r=0;r<o;r++){const a=Math.pow(2,i);e.push(a);let c=1/a;r>s-_s?c=Sh[r-s+_s-1]:r===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,p=6,v=3,g=2,m=1,y=new Float32Array(v*p*d),x=new Float32Array(g*p*d),M=new Float32Array(m*p*d);for(let S=0;S<d;S++){const _=S%3*2/3-1,T=S>2?0:-1,b=[_,T,0,_+2/3,T,0,_+2/3,T+1,0,_,T,0,_+2/3,T+1,0,_,T+1,0];y.set(b,v*p*S),x.set(f,g*p*S);const w=[S,S,S,S,S,S];M.set(w,m*p*S)}const E=new Wt;E.setAttribute("position",new Ee(y,v)),E.setAttribute("uv",new Ee(x,g)),E.setAttribute("faceIndex",new Ee(M,m)),t.push(E),i>_s&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Eh(s,t,e){const n=new Ze(s,t,e);return n.texture.mapping=Zr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Yo(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Rg(s,t,e){const n=new Float32Array(Gi),i=new A(0,1,0);return new be({name:"SphericalGaussianBlur",defines:{n:Gi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:wl(),fragmentShader:`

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
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function Ah(){return new be({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wl(),fragmentShader:`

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
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function Ch(){return new be({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function wl(){return`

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
	`}function Pg(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===pc||c===mc,h=c===Is||c===Ls;if(l||h){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Gr(s)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return l&&d&&d.height>0||h&&d&&i(d)?(e===null&&(e=new Gr(s)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",o),u.texture):null}}}return a}function i(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function o(a){const c=a.target;c.removeEventListener("dispose",o);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function Ig(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&ao("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Lg(s,t,e,n){const i={},o=new WeakMap;function r(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const p in f.attributes)t.remove(f.attributes[p]);for(const p in f.morphAttributes){const v=f.morphAttributes[p];for(let g=0,m=v.length;g<m;g++)t.remove(v[g])}f.removeEventListener("dispose",r),delete i[f.id];const d=o.get(f);d&&(t.remove(d),o.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",r),i[f.id]=!0,e.memory.geometries++),f}function c(u){const f=u.attributes;for(const p in f)t.update(f[p],s.ARRAY_BUFFER);const d=u.morphAttributes;for(const p in d){const v=d[p];for(let g=0,m=v.length;g<m;g++)t.update(v[g],s.ARRAY_BUFFER)}}function l(u){const f=[],d=u.index,p=u.attributes.position;let v=0;if(d!==null){const y=d.array;v=d.version;for(let x=0,M=y.length;x<M;x+=3){const E=y[x+0],S=y[x+1],_=y[x+2];f.push(E,S,S,_,_,E)}}else if(p!==void 0){const y=p.array;v=p.version;for(let x=0,M=y.length/3-1;x<M;x+=3){const E=x+0,S=x+1,_=x+2;f.push(E,S,S,_,_,E)}}else return;const g=new(_d(f)?Ad:Ed)(f,1);g.version=v;const m=o.get(u);m&&t.remove(m),o.set(u,g)}function h(u){const f=o.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return o.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Dg(s,t,e){let n;function i(f){n=f}let o,r;function a(f){o=f.type,r=f.bytesPerElement}function c(f,d){s.drawElements(n,d,o,f*r),e.update(d,n,1)}function l(f,d,p){p!==0&&(s.drawElementsInstanced(n,d,o,f*r,p),e.update(d,n,p))}function h(f,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,o,f,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];e.update(g,n,1)}function u(f,d,p,v){if(p===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<f.length;m++)l(f[m]/r,d[m],v[m]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,o,f,0,v,0,p);let m=0;for(let y=0;y<p;y++)m+=d[y]*v[y];e.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function zg(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case s.TRIANGLES:e.triangles+=a*(o/3);break;case s.LINES:e.lines+=a*(o/2);break;case s.LINE_STRIP:e.lines+=a*(o-1);break;case s.LINE_LOOP:e.lines+=a*o;break;case s.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Ng(s,t,e){const n=new WeakMap,i=new pe;function o(r,a,c){const l=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let w=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",w)};var d=w;f!==void 0&&f.texture.dispose();const p=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let M=0;p===!0&&(M=1),v===!0&&(M=2),g===!0&&(M=3);let E=a.attributes.position.count*M,S=1;E>t.maxTextureSize&&(S=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);const _=new Float32Array(E*S*4*u),T=new Sd(_,E,S,u);T.type=Ln,T.needsUpdate=!0;const b=M*4;for(let R=0;R<u;R++){const L=m[R],D=y[R],N=x[R],k=E*S*4*R;for(let G=0;G<L.count;G++){const $=G*b;p===!0&&(i.fromBufferAttribute(L,G),_[k+$+0]=i.x,_[k+$+1]=i.y,_[k+$+2]=i.z,_[k+$+3]=0),v===!0&&(i.fromBufferAttribute(D,G),_[k+$+4]=i.x,_[k+$+5]=i.y,_[k+$+6]=i.z,_[k+$+7]=0),g===!0&&(i.fromBufferAttribute(N,G),_[k+$+8]=i.x,_[k+$+9]=i.y,_[k+$+10]=i.z,_[k+$+11]=N.itemSize===4?i.w:1)}}f={count:u,texture:T,size:new at(E,S)},n.set(a,f),a.addEventListener("dispose",w)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",r.morphTexture,e);else{let p=0;for(let g=0;g<l.length;g++)p+=l[g];const v=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(s,"morphTargetBaseInfluence",v),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:o}}function Ug(s,t,e,n){let i=new WeakMap;function o(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(i.get(u)!==l&&(t.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return u}function r(){i=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:o,dispose:r}}class zd extends Le{constructor(t,e,n,i,o,r,a,c,l,h=bs){if(h!==bs&&h!==zs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===bs&&(n=qi),n===void 0&&h===zs&&(n=Ds),super(null,i,o,r,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:cn,this.minFilter=c!==void 0?c:cn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Nd=new Le,Rh=new zd(1,1),Ud=new Sd,Fd=new Tp,Od=new Id,Ph=[],Ih=[],Lh=new Float32Array(16),Dh=new Float32Array(9),zh=new Float32Array(4);function Bs(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let o=Ph[i];if(o===void 0&&(o=new Float32Array(i),Ph[i]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,s[r].toArray(o,a)}return o}function De(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function ze(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Jr(s,t){let e=Ih[t];e===void 0&&(e=new Int32Array(t),Ih[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Fg(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Og(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;s.uniform2fv(this.addr,t),ze(e,t)}}function Bg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(De(e,t))return;s.uniform3fv(this.addr,t),ze(e,t)}}function kg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;s.uniform4fv(this.addr,t),ze(e,t)}}function Gg(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),ze(e,t)}else{if(De(e,n))return;zh.set(n),s.uniformMatrix2fv(this.addr,!1,zh),ze(e,n)}}function Vg(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),ze(e,t)}else{if(De(e,n))return;Dh.set(n),s.uniformMatrix3fv(this.addr,!1,Dh),ze(e,n)}}function Hg(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),ze(e,t)}else{if(De(e,n))return;Lh.set(n),s.uniformMatrix4fv(this.addr,!1,Lh),ze(e,n)}}function Wg(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Xg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;s.uniform2iv(this.addr,t),ze(e,t)}}function qg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;s.uniform3iv(this.addr,t),ze(e,t)}}function Yg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;s.uniform4iv(this.addr,t),ze(e,t)}}function jg(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function $g(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;s.uniform2uiv(this.addr,t),ze(e,t)}}function Zg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;s.uniform3uiv(this.addr,t),ze(e,t)}}function Kg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;s.uniform4uiv(this.addr,t),ze(e,t)}}function Jg(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let o;this.type===s.SAMPLER_2D_SHADOW?(Rh.compareFunction=Md,o=Rh):o=Nd,e.setTexture2D(t||o,i)}function Qg(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Fd,i)}function t1(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Od,i)}function e1(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Ud,i)}function n1(s){switch(s){case 5126:return Fg;case 35664:return Og;case 35665:return Bg;case 35666:return kg;case 35674:return Gg;case 35675:return Vg;case 35676:return Hg;case 5124:case 35670:return Wg;case 35667:case 35671:return Xg;case 35668:case 35672:return qg;case 35669:case 35673:return Yg;case 5125:return jg;case 36294:return $g;case 36295:return Zg;case 36296:return Kg;case 35678:case 36198:case 36298:case 36306:case 35682:return Jg;case 35679:case 36299:case 36307:return Qg;case 35680:case 36300:case 36308:case 36293:return t1;case 36289:case 36303:case 36311:case 36292:return e1}}function i1(s,t){s.uniform1fv(this.addr,t)}function s1(s,t){const e=Bs(t,this.size,2);s.uniform2fv(this.addr,e)}function o1(s,t){const e=Bs(t,this.size,3);s.uniform3fv(this.addr,e)}function r1(s,t){const e=Bs(t,this.size,4);s.uniform4fv(this.addr,e)}function a1(s,t){const e=Bs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function c1(s,t){const e=Bs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function l1(s,t){const e=Bs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function h1(s,t){s.uniform1iv(this.addr,t)}function u1(s,t){s.uniform2iv(this.addr,t)}function d1(s,t){s.uniform3iv(this.addr,t)}function f1(s,t){s.uniform4iv(this.addr,t)}function p1(s,t){s.uniform1uiv(this.addr,t)}function m1(s,t){s.uniform2uiv(this.addr,t)}function g1(s,t){s.uniform3uiv(this.addr,t)}function v1(s,t){s.uniform4uiv(this.addr,t)}function x1(s,t,e){const n=this.cache,i=t.length,o=Jr(e,i);De(n,o)||(s.uniform1iv(this.addr,o),ze(n,o));for(let r=0;r!==i;++r)e.setTexture2D(t[r]||Nd,o[r])}function y1(s,t,e){const n=this.cache,i=t.length,o=Jr(e,i);De(n,o)||(s.uniform1iv(this.addr,o),ze(n,o));for(let r=0;r!==i;++r)e.setTexture3D(t[r]||Fd,o[r])}function M1(s,t,e){const n=this.cache,i=t.length,o=Jr(e,i);De(n,o)||(s.uniform1iv(this.addr,o),ze(n,o));for(let r=0;r!==i;++r)e.setTextureCube(t[r]||Od,o[r])}function _1(s,t,e){const n=this.cache,i=t.length,o=Jr(e,i);De(n,o)||(s.uniform1iv(this.addr,o),ze(n,o));for(let r=0;r!==i;++r)e.setTexture2DArray(t[r]||Ud,o[r])}function w1(s){switch(s){case 5126:return i1;case 35664:return s1;case 35665:return o1;case 35666:return r1;case 35674:return a1;case 35675:return c1;case 35676:return l1;case 5124:case 35670:return h1;case 35667:case 35671:return u1;case 35668:case 35672:return d1;case 35669:case 35673:return f1;case 5125:return p1;case 36294:return m1;case 36295:return g1;case 36296:return v1;case 35678:case 36198:case 36298:case 36306:case 35682:return x1;case 35679:case 36299:case 36307:return y1;case 35680:case 36300:case 36308:case 36293:return M1;case 36289:case 36303:case 36311:case 36292:return _1}}class S1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=n1(e.type)}}class b1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=w1(e.type)}}class T1{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let o=0,r=i.length;o!==r;++o){const a=i[o];a.setValue(t,e[a.id],n)}}}const Ia=/(\w+)(\])?(\[|\.)?/g;function Nh(s,t){s.seq.push(t),s.map[t.id]=t}function E1(s,t,e){const n=s.name,i=n.length;for(Ia.lastIndex=0;;){const o=Ia.exec(n),r=Ia.lastIndex;let a=o[1];const c=o[2]==="]",l=o[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===i){Nh(e,l===void 0?new S1(a,s,t):new b1(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new T1(a),Nh(e,u)),e=u}}}class Dr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const o=t.getActiveUniform(e,i),r=t.getUniformLocation(e,o.name);E1(o,r,this)}}setValue(t,e,n,i){const o=this.map[e];o!==void 0&&o.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let o=0,r=e.length;o!==r;++o){const a=e[o],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,o=t.length;i!==o;++i){const r=t[i];r.id in e&&n.push(r)}return n}}function Uh(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const A1=37297;let C1=0;function R1(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=i;r<o;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const Fh=new Kt;function P1(s){se._getMatrix(Fh,se.workingColorSpace,s);const t=`mat3( ${Fh.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(s)){case Kr:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Oh(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const o=/ERROR: 0:(\d+)/.exec(i);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+i+`

`+R1(s.getShaderSource(t),r)}else return i}function I1(s,t){const e=P1(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function L1(s,t){let e;switch(t){case rl:e="Linear";break;case al:e="Reinhard";break;case cl:e="Cineon";break;case Or:e="ACESFilmic";break;case ll:e="AgX";break;case hl:e="Neutral";break;case Hf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const jo=new A;function D1(){se.getLuminanceCoefficients(jo);const s=jo.x.toFixed(4),t=jo.y.toFixed(4),e=jo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function z1(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(co).join(`
`)}function N1(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function U1(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const o=s.getActiveAttrib(t,i),r=o.name;let a=1;o.type===s.FLOAT_MAT2&&(a=2),o.type===s.FLOAT_MAT3&&(a=3),o.type===s.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:s.getAttribLocation(t,r),locationSize:a}}return e}function co(s){return s!==""}function Bh(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function kh(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const F1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wc(s){return s.replace(F1,B1)}const O1=new Map;function B1(s,t){let e=Qt[t];if(e===void 0){const n=O1.get(t);if(n!==void 0)e=Qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Wc(e)}const k1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gh(s){return s.replace(k1,G1)}function G1(s,t,e,n){let i="";for(let o=parseInt(t);o<parseInt(e);o++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return i}function Vh(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function V1(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===cd?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===ld?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===jn&&(t="SHADOWMAP_TYPE_VSM"),t}function H1(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Is:case Ls:t="ENVMAP_TYPE_CUBE";break;case Zr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function W1(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Ls:t="ENVMAP_MODE_REFRACTION";break}return t}function X1(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case ol:t="ENVMAP_BLENDING_MULTIPLY";break;case Gf:t="ENVMAP_BLENDING_MIX";break;case Vf:t="ENVMAP_BLENDING_ADD";break}return t}function q1(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Y1(s,t,e,n){const i=s.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const c=V1(e),l=H1(e),h=W1(e),u=X1(e),f=q1(e),d=z1(e),p=N1(o),v=i.createProgram();let g,m,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(co).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(co).join(`
`),m.length>0&&(m+=`
`)):(g=[Vh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(co).join(`
`),m=[Vh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==mi?"#define TONE_MAPPING":"",e.toneMapping!==mi?Qt.tonemapping_pars_fragment:"",e.toneMapping!==mi?L1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,I1("linearToOutputTexel",e.outputColorSpace),D1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(co).join(`
`)),r=Wc(r),r=Bh(r,e),r=kh(r,e),a=Wc(a),a=Bh(a,e),a=kh(a,e),r=Gh(r),a=Gh(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===eh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===eh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const x=y+g+r,M=y+m+a,E=Uh(i,i.VERTEX_SHADER,x),S=Uh(i,i.FRAGMENT_SHADER,M);i.attachShader(v,E),i.attachShader(v,S),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function _(R){if(s.debug.checkShaderErrors){const L=i.getProgramInfoLog(v).trim(),D=i.getShaderInfoLog(E).trim(),N=i.getShaderInfoLog(S).trim();let k=!0,G=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(k=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,E,S);else{const $=Oh(i,E,"vertex"),X=Oh(i,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+L+`
`+$+`
`+X)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(D===""||N==="")&&(G=!1);G&&(R.diagnostics={runnable:k,programLog:L,vertexShader:{log:D,prefix:g},fragmentShader:{log:N,prefix:m}})}i.deleteShader(E),i.deleteShader(S),T=new Dr(i,v),b=U1(i,v)}let T;this.getUniforms=function(){return T===void 0&&_(this),T};let b;this.getAttributes=function(){return b===void 0&&_(this),b};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=i.getProgramParameter(v,A1)),w},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=C1++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=E,this.fragmentShader=S,this}let j1=0;class $1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Z1(t),e.set(t,n)),n}}class Z1{constructor(t){this.id=j1++,this.code=t,this.usedTimes=0}}function K1(s,t,e,n,i,o,r){const a=new bd,c=new $1,l=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures;let d=i.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return l.add(b),b===0?"uv":`uv${b}`}function g(b,w,R,L,D){const N=L.fog,k=D.geometry,G=b.isMeshStandardMaterial?L.environment:null,$=(b.isMeshStandardMaterial?e:t).get(b.envMap||G),X=$&&$.mapping===Zr?$.image.height:null,it=p[b.type];b.precision!==null&&(d=i.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));const et=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ut=et!==void 0?et.length:0;let q=0;k.morphAttributes.position!==void 0&&(q=1),k.morphAttributes.normal!==void 0&&(q=2),k.morphAttributes.color!==void 0&&(q=3);let nt,B,Y,U;if(it){const ue=An[it];nt=ue.vertexShader,B=ue.fragmentShader}else nt=b.vertexShader,B=b.fragmentShader,c.update(b),Y=c.getVertexShaderID(b),U=c.getFragmentShaderID(b);const O=s.getRenderTarget(),j=s.state.buffers.depth.getReversed(),ot=D.isInstancedMesh===!0,gt=D.isBatchedMesh===!0,kt=!!b.map,tt=!!b.matcap,pt=!!$,F=!!b.aoMap,It=!!b.lightMap,ft=!!b.bumpMap,Rt=!!b.normalMap,yt=!!b.displacementMap,Ht=!!b.emissiveMap,Tt=!!b.metalnessMap,z=!!b.roughnessMap,P=b.anisotropy>0,Z=b.clearcoat>0,st=b.dispersion>0,dt=b.iridescence>0,rt=b.sheen>0,zt=b.transmission>0,_t=P&&!!b.anisotropyMap,Pt=Z&&!!b.clearcoatMap,ee=Z&&!!b.clearcoatNormalMap,mt=Z&&!!b.clearcoatRoughnessMap,Lt=dt&&!!b.iridescenceMap,Xt=dt&&!!b.iridescenceThicknessMap,Yt=rt&&!!b.sheenColorMap,Dt=rt&&!!b.sheenRoughnessMap,oe=!!b.specularMap,Jt=!!b.specularColorMap,ge=!!b.specularIntensityMap,V=zt&&!!b.transmissionMap,wt=zt&&!!b.thicknessMap,Q=!!b.gradientMap,ht=!!b.alphaMap,Ct=b.alphaTest>0,Et=!!b.alphaHash,$t=!!b.extensions;let Te=mi;b.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(Te=s.toneMapping);const Oe={shaderID:it,shaderType:b.type,shaderName:b.name,vertexShader:nt,fragmentShader:B,defines:b.defines,customVertexShaderID:Y,customFragmentShaderID:U,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:gt,batchingColor:gt&&D._colorsTexture!==null,instancing:ot,instancingColor:ot&&D.instanceColor!==null,instancingMorph:ot&&D.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:O===null?s.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:Fs,alphaToCoverage:!!b.alphaToCoverage,map:kt,matcap:tt,envMap:pt,envMapMode:pt&&$.mapping,envMapCubeUVHeight:X,aoMap:F,lightMap:It,bumpMap:ft,normalMap:Rt,displacementMap:f&&yt,emissiveMap:Ht,normalMapObjectSpace:Rt&&b.normalMapType===Yf,normalMapTangentSpace:Rt&&b.normalMapType===xl,metalnessMap:Tt,roughnessMap:z,anisotropy:P,anisotropyMap:_t,clearcoat:Z,clearcoatMap:Pt,clearcoatNormalMap:ee,clearcoatRoughnessMap:mt,dispersion:st,iridescence:dt,iridescenceMap:Lt,iridescenceThicknessMap:Xt,sheen:rt,sheenColorMap:Yt,sheenRoughnessMap:Dt,specularMap:oe,specularColorMap:Jt,specularIntensityMap:ge,transmission:zt,transmissionMap:V,thicknessMap:wt,gradientMap:Q,opaque:b.transparent===!1&&b.blending===Wi&&b.alphaToCoverage===!1,alphaMap:ht,alphaTest:Ct,alphaHash:Et,combine:b.combine,mapUv:kt&&v(b.map.channel),aoMapUv:F&&v(b.aoMap.channel),lightMapUv:It&&v(b.lightMap.channel),bumpMapUv:ft&&v(b.bumpMap.channel),normalMapUv:Rt&&v(b.normalMap.channel),displacementMapUv:yt&&v(b.displacementMap.channel),emissiveMapUv:Ht&&v(b.emissiveMap.channel),metalnessMapUv:Tt&&v(b.metalnessMap.channel),roughnessMapUv:z&&v(b.roughnessMap.channel),anisotropyMapUv:_t&&v(b.anisotropyMap.channel),clearcoatMapUv:Pt&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:ee&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:mt&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Lt&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:Xt&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:Yt&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:Dt&&v(b.sheenRoughnessMap.channel),specularMapUv:oe&&v(b.specularMap.channel),specularColorMapUv:Jt&&v(b.specularColorMap.channel),specularIntensityMapUv:ge&&v(b.specularIntensityMap.channel),transmissionMapUv:V&&v(b.transmissionMap.channel),thicknessMapUv:wt&&v(b.thicknessMap.channel),alphaMapUv:ht&&v(b.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Rt||P),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!k.attributes.uv&&(kt||ht),fog:!!N,useFog:b.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:j,skinning:D.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:q,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:Te,decodeVideoTexture:kt&&b.map.isVideoTexture===!0&&se.getTransfer(b.map.colorSpace)===he,decodeVideoTextureEmissive:Ht&&b.emissiveMap.isVideoTexture===!0&&se.getTransfer(b.emissiveMap.colorSpace)===he,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Nt,flipSided:b.side===He,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:$t&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&b.extensions.multiDraw===!0||gt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Oe.vertexUv1s=l.has(1),Oe.vertexUv2s=l.has(2),Oe.vertexUv3s=l.has(3),l.clear(),Oe}function m(b){const w=[];if(b.shaderID?w.push(b.shaderID):(w.push(b.customVertexShaderID),w.push(b.customFragmentShaderID)),b.defines!==void 0)for(const R in b.defines)w.push(R),w.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(y(w,b),x(w,b),w.push(s.outputColorSpace)),w.push(b.customProgramCacheKey),w.join()}function y(b,w){b.push(w.precision),b.push(w.outputColorSpace),b.push(w.envMapMode),b.push(w.envMapCubeUVHeight),b.push(w.mapUv),b.push(w.alphaMapUv),b.push(w.lightMapUv),b.push(w.aoMapUv),b.push(w.bumpMapUv),b.push(w.normalMapUv),b.push(w.displacementMapUv),b.push(w.emissiveMapUv),b.push(w.metalnessMapUv),b.push(w.roughnessMapUv),b.push(w.anisotropyMapUv),b.push(w.clearcoatMapUv),b.push(w.clearcoatNormalMapUv),b.push(w.clearcoatRoughnessMapUv),b.push(w.iridescenceMapUv),b.push(w.iridescenceThicknessMapUv),b.push(w.sheenColorMapUv),b.push(w.sheenRoughnessMapUv),b.push(w.specularMapUv),b.push(w.specularColorMapUv),b.push(w.specularIntensityMapUv),b.push(w.transmissionMapUv),b.push(w.thicknessMapUv),b.push(w.combine),b.push(w.fogExp2),b.push(w.sizeAttenuation),b.push(w.morphTargetsCount),b.push(w.morphAttributeCount),b.push(w.numDirLights),b.push(w.numPointLights),b.push(w.numSpotLights),b.push(w.numSpotLightMaps),b.push(w.numHemiLights),b.push(w.numRectAreaLights),b.push(w.numDirLightShadows),b.push(w.numPointLightShadows),b.push(w.numSpotLightShadows),b.push(w.numSpotLightShadowsWithMaps),b.push(w.numLightProbes),b.push(w.shadowMapType),b.push(w.toneMapping),b.push(w.numClippingPlanes),b.push(w.numClipIntersection),b.push(w.depthPacking)}function x(b,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),b.push(a.mask)}function M(b){const w=p[b.type];let R;if(w){const L=An[w];R=yo.clone(L.uniforms)}else R=b.uniforms;return R}function E(b,w){let R;for(let L=0,D=h.length;L<D;L++){const N=h[L];if(N.cacheKey===w){R=N,++R.usedTimes;break}}return R===void 0&&(R=new Y1(s,w,b,o),h.push(R)),R}function S(b){if(--b.usedTimes===0){const w=h.indexOf(b);h[w]=h[h.length-1],h.pop(),b.destroy()}}function _(b){c.remove(b)}function T(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:M,acquireProgram:E,releaseProgram:S,releaseShaderCache:_,programs:h,dispose:T}}function J1(){let s=new WeakMap;function t(r){return s.has(r)}function e(r){let a=s.get(r);return a===void 0&&(a={},s.set(r,a)),a}function n(r){s.delete(r)}function i(r,a,c){s.get(r)[a]=c}function o(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:o}}function Q1(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Hh(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Wh(){const s=[];let t=0;const e=[],n=[],i=[];function o(){t=0,e.length=0,n.length=0,i.length=0}function r(u,f,d,p,v,g){let m=s[t];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:p,renderOrder:u.renderOrder,z:v,group:g},s[t]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=v,m.group=g),t++,m}function a(u,f,d,p,v,g){const m=r(u,f,d,p,v,g);d.transmission>0?n.push(m):d.transparent===!0?i.push(m):e.push(m)}function c(u,f,d,p,v,g){const m=r(u,f,d,p,v,g);d.transmission>0?n.unshift(m):d.transparent===!0?i.unshift(m):e.unshift(m)}function l(u,f){e.length>1&&e.sort(u||Q1),n.length>1&&n.sort(f||Hh),i.length>1&&i.sort(f||Hh)}function h(){for(let u=t,f=s.length;u<f;u++){const d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:o,push:a,unshift:c,finish:h,sort:l}}function tv(){let s=new WeakMap;function t(n,i){const o=s.get(n);let r;return o===void 0?(r=new Wh,s.set(n,[r])):i>=o.length?(r=new Wh,o.push(r)):r=o[i],r}function e(){s=new WeakMap}return{get:t,dispose:e}}function ev(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new A,color:new xt};break;case"SpotLight":e={position:new A,direction:new A,color:new xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new A,color:new xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new A,skyColor:new xt,groundColor:new xt};break;case"RectAreaLight":e={color:new xt,position:new A,halfWidth:new A,halfHeight:new A};break}return s[t.id]=e,e}}}function nv(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let iv=0;function sv(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function ov(s){const t=new ev,e=nv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new A);const i=new A,o=new re,r=new re;function a(l){let h=0,u=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,p=0,v=0,g=0,m=0,y=0,x=0,M=0,E=0,S=0,_=0;l.sort(sv);for(let b=0,w=l.length;b<w;b++){const R=l[b],L=R.color,D=R.intensity,N=R.distance,k=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=L.r*D,u+=L.g*D,f+=L.b*D;else if(R.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(R.sh.coefficients[G],D);_++}else if(R.isDirectionalLight){const G=t.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const $=R.shadow,X=e.get(R);X.shadowIntensity=$.intensity,X.shadowBias=$.bias,X.shadowNormalBias=$.normalBias,X.shadowRadius=$.radius,X.shadowMapSize=$.mapSize,n.directionalShadow[d]=X,n.directionalShadowMap[d]=k,n.directionalShadowMatrix[d]=R.shadow.matrix,y++}n.directional[d]=G,d++}else if(R.isSpotLight){const G=t.get(R);G.position.setFromMatrixPosition(R.matrixWorld),G.color.copy(L).multiplyScalar(D),G.distance=N,G.coneCos=Math.cos(R.angle),G.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),G.decay=R.decay,n.spot[v]=G;const $=R.shadow;if(R.map&&(n.spotLightMap[E]=R.map,E++,$.updateMatrices(R),R.castShadow&&S++),n.spotLightMatrix[v]=$.matrix,R.castShadow){const X=e.get(R);X.shadowIntensity=$.intensity,X.shadowBias=$.bias,X.shadowNormalBias=$.normalBias,X.shadowRadius=$.radius,X.shadowMapSize=$.mapSize,n.spotShadow[v]=X,n.spotShadowMap[v]=k,M++}v++}else if(R.isRectAreaLight){const G=t.get(R);G.color.copy(L).multiplyScalar(D),G.halfWidth.set(R.width*.5,0,0),G.halfHeight.set(0,R.height*.5,0),n.rectArea[g]=G,g++}else if(R.isPointLight){const G=t.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),G.distance=R.distance,G.decay=R.decay,R.castShadow){const $=R.shadow,X=e.get(R);X.shadowIntensity=$.intensity,X.shadowBias=$.bias,X.shadowNormalBias=$.normalBias,X.shadowRadius=$.radius,X.shadowMapSize=$.mapSize,X.shadowCameraNear=$.camera.near,X.shadowCameraFar=$.camera.far,n.pointShadow[p]=X,n.pointShadowMap[p]=k,n.pointShadowMatrix[p]=R.shadow.matrix,x++}n.point[p]=G,p++}else if(R.isHemisphereLight){const G=t.get(R);G.skyColor.copy(R.color).multiplyScalar(D),G.groundColor.copy(R.groundColor).multiplyScalar(D),n.hemi[m]=G,m++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Mt.LTC_FLOAT_1,n.rectAreaLTC2=Mt.LTC_FLOAT_2):(n.rectAreaLTC1=Mt.LTC_HALF_1,n.rectAreaLTC2=Mt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const T=n.hash;(T.directionalLength!==d||T.pointLength!==p||T.spotLength!==v||T.rectAreaLength!==g||T.hemiLength!==m||T.numDirectionalShadows!==y||T.numPointShadows!==x||T.numSpotShadows!==M||T.numSpotMaps!==E||T.numLightProbes!==_)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=M+E-S,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=_,T.directionalLength=d,T.pointLength=p,T.spotLength=v,T.rectAreaLength=g,T.hemiLength=m,T.numDirectionalShadows=y,T.numPointShadows=x,T.numSpotShadows=M,T.numSpotMaps=E,T.numLightProbes=_,n.version=iv++)}function c(l,h){let u=0,f=0,d=0,p=0,v=0;const g=h.matrixWorldInverse;for(let m=0,y=l.length;m<y;m++){const x=l[m];if(x.isDirectionalLight){const M=n.directional[u];M.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(g),u++}else if(x.isSpotLight){const M=n.spot[d];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(g),d++}else if(x.isRectAreaLight){const M=n.rectArea[p];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(g),r.identity(),o.copy(x.matrixWorld),o.premultiply(g),r.extractRotation(o),M.halfWidth.set(x.width*.5,0,0),M.halfHeight.set(0,x.height*.5,0),M.halfWidth.applyMatrix4(r),M.halfHeight.applyMatrix4(r),p++}else if(x.isPointLight){const M=n.point[f];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(g),f++}else if(x.isHemisphereLight){const M=n.hemi[v];M.direction.setFromMatrixPosition(x.matrixWorld),M.direction.transformDirection(g),v++}}}return{setup:a,setupView:c,state:n}}function Xh(s){const t=new ov(s),e=[],n=[];function i(h){l.camera=h,e.length=0,n.length=0}function o(h){e.push(h)}function r(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:r}}function rv(s){let t=new WeakMap;function e(i,o=0){const r=t.get(i);let a;return r===void 0?(a=new Xh(s),t.set(i,[a])):o>=r.length?(a=new Xh(s),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class av extends ni{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Xf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class cv extends ni{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const lv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hv=`uniform sampler2D shadow_pass;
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
}`;function uv(s,t,e){let n=new _l;const i=new at,o=new at,r=new pe,a=new av({depthPacking:qf}),c=new cv,l={},h=e.maxTextureSize,u={[xi]:He,[He]:xi,[Nt]:Nt},f=new be({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:lv,fragmentShader:hv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const p=new Wt;p.setAttribute("position",new Ee(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new lt(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cd;let m=this.type;this.render=function(S,_,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;const b=s.getRenderTarget(),w=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),L=s.state;L.setBlending(Qn),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const D=m!==jn&&this.type===jn,N=m===jn&&this.type!==jn;for(let k=0,G=S.length;k<G;k++){const $=S[k],X=$.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;i.copy(X.mapSize);const it=X.getFrameExtents();if(i.multiply(it),o.copy(X.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(o.x=Math.floor(h/it.x),i.x=o.x*it.x,X.mapSize.x=o.x),i.y>h&&(o.y=Math.floor(h/it.y),i.y=o.y*it.y,X.mapSize.y=o.y)),X.map===null||D===!0||N===!0){const ut=this.type!==jn?{minFilter:cn,magFilter:cn}:{};X.map!==null&&X.map.dispose(),X.map=new Ze(i.x,i.y,ut),X.map.texture.name=$.name+".shadowMap",X.camera.updateProjectionMatrix()}s.setRenderTarget(X.map),s.clear();const et=X.getViewportCount();for(let ut=0;ut<et;ut++){const q=X.getViewport(ut);r.set(o.x*q.x,o.y*q.y,o.x*q.z,o.y*q.w),L.viewport(r),X.updateMatrices($,ut),n=X.getFrustum(),M(_,T,X.camera,$,this.type)}X.isPointLightShadow!==!0&&this.type===jn&&y(X,T),X.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(b,w,R)};function y(S,_){const T=t.update(v);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Ze(i.x,i.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(_,null,T,f,v,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(_,null,T,d,v,null)}function x(S,_,T,b){let w=null;const R=T.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(R!==void 0)w=R;else if(w=T.isPointLight===!0?c:a,s.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0){const L=w.uuid,D=_.uuid;let N=l[L];N===void 0&&(N={},l[L]=N);let k=N[D];k===void 0&&(k=w.clone(),N[D]=k,_.addEventListener("dispose",E)),w=k}if(w.visible=_.visible,w.wireframe=_.wireframe,b===jn?w.side=_.shadowSide!==null?_.shadowSide:_.side:w.side=_.shadowSide!==null?_.shadowSide:u[_.side],w.alphaMap=_.alphaMap,w.alphaTest=_.alphaTest,w.map=_.map,w.clipShadows=_.clipShadows,w.clippingPlanes=_.clippingPlanes,w.clipIntersection=_.clipIntersection,w.displacementMap=_.displacementMap,w.displacementScale=_.displacementScale,w.displacementBias=_.displacementBias,w.wireframeLinewidth=_.wireframeLinewidth,w.linewidth=_.linewidth,T.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const L=s.properties.get(w);L.light=T}return w}function M(S,_,T,b,w){if(S.visible===!1)return;if(S.layers.test(_.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&w===jn)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,S.matrixWorld);const D=t.update(S),N=S.material;if(Array.isArray(N)){const k=D.groups;for(let G=0,$=k.length;G<$;G++){const X=k[G],it=N[X.materialIndex];if(it&&it.visible){const et=x(S,it,b,w);S.onBeforeShadow(s,S,_,T,D,et,X),s.renderBufferDirect(T,null,D,et,S,X),S.onAfterShadow(s,S,_,T,D,et,X)}}}else if(N.visible){const k=x(S,N,b,w);S.onBeforeShadow(s,S,_,T,D,k,null),s.renderBufferDirect(T,null,D,k,S,null),S.onAfterShadow(s,S,_,T,D,k,null)}}const L=S.children;for(let D=0,N=L.length;D<N;D++)M(L[D],_,T,b,w)}function E(S){S.target.removeEventListener("dispose",E);for(const T in l){const b=l[T],w=S.target.uuid;w in b&&(b[w].dispose(),delete b[w])}}}const dv={[ac]:cc,[lc]:dc,[hc]:fc,[Ps]:uc,[cc]:ac,[dc]:lc,[fc]:hc,[uc]:Ps};function fv(s,t){function e(){let V=!1;const wt=new pe;let Q=null;const ht=new pe(0,0,0,0);return{setMask:function(Ct){Q!==Ct&&!V&&(s.colorMask(Ct,Ct,Ct,Ct),Q=Ct)},setLocked:function(Ct){V=Ct},setClear:function(Ct,Et,$t,Te,Oe){Oe===!0&&(Ct*=Te,Et*=Te,$t*=Te),wt.set(Ct,Et,$t,Te),ht.equals(wt)===!1&&(s.clearColor(Ct,Et,$t,Te),ht.copy(wt))},reset:function(){V=!1,Q=null,ht.set(-1,0,0,0)}}}function n(){let V=!1,wt=!1,Q=null,ht=null,Ct=null;return{setReversed:function(Et){if(wt!==Et){const $t=t.get("EXT_clip_control");wt?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT);const Te=Ct;Ct=null,this.setClear(Te)}wt=Et},getReversed:function(){return wt},setTest:function(Et){Et?O(s.DEPTH_TEST):j(s.DEPTH_TEST)},setMask:function(Et){Q!==Et&&!V&&(s.depthMask(Et),Q=Et)},setFunc:function(Et){if(wt&&(Et=dv[Et]),ht!==Et){switch(Et){case ac:s.depthFunc(s.NEVER);break;case cc:s.depthFunc(s.ALWAYS);break;case lc:s.depthFunc(s.LESS);break;case Ps:s.depthFunc(s.LEQUAL);break;case hc:s.depthFunc(s.EQUAL);break;case uc:s.depthFunc(s.GEQUAL);break;case dc:s.depthFunc(s.GREATER);break;case fc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ht=Et}},setLocked:function(Et){V=Et},setClear:function(Et){Ct!==Et&&(wt&&(Et=1-Et),s.clearDepth(Et),Ct=Et)},reset:function(){V=!1,Q=null,ht=null,Ct=null,wt=!1}}}function i(){let V=!1,wt=null,Q=null,ht=null,Ct=null,Et=null,$t=null,Te=null,Oe=null;return{setTest:function(ue){V||(ue?O(s.STENCIL_TEST):j(s.STENCIL_TEST))},setMask:function(ue){wt!==ue&&!V&&(s.stencilMask(ue),wt=ue)},setFunc:function(ue,xn,Gn){(Q!==ue||ht!==xn||Ct!==Gn)&&(s.stencilFunc(ue,xn,Gn),Q=ue,ht=xn,Ct=Gn)},setOp:function(ue,xn,Gn){(Et!==ue||$t!==xn||Te!==Gn)&&(s.stencilOp(ue,xn,Gn),Et=ue,$t=xn,Te=Gn)},setLocked:function(ue){V=ue},setClear:function(ue){Oe!==ue&&(s.clearStencil(ue),Oe=ue)},reset:function(){V=!1,wt=null,Q=null,ht=null,Ct=null,Et=null,$t=null,Te=null,Oe=null}}}const o=new e,r=new n,a=new i,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,d=[],p=null,v=!1,g=null,m=null,y=null,x=null,M=null,E=null,S=null,_=new xt(0,0,0),T=0,b=!1,w=null,R=null,L=null,D=null,N=null;const k=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,$=0;const X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(X)[1]),G=$>=1):X.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),G=$>=2);let it=null,et={};const ut=s.getParameter(s.SCISSOR_BOX),q=s.getParameter(s.VIEWPORT),nt=new pe().fromArray(ut),B=new pe().fromArray(q);function Y(V,wt,Q,ht){const Ct=new Uint8Array(4),Et=s.createTexture();s.bindTexture(V,Et),s.texParameteri(V,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(V,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let $t=0;$t<Q;$t++)V===s.TEXTURE_3D||V===s.TEXTURE_2D_ARRAY?s.texImage3D(wt,0,s.RGBA,1,1,ht,0,s.RGBA,s.UNSIGNED_BYTE,Ct):s.texImage2D(wt+$t,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ct);return Et}const U={};U[s.TEXTURE_2D]=Y(s.TEXTURE_2D,s.TEXTURE_2D,1),U[s.TEXTURE_CUBE_MAP]=Y(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),U[s.TEXTURE_2D_ARRAY]=Y(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),U[s.TEXTURE_3D]=Y(s.TEXTURE_3D,s.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),O(s.DEPTH_TEST),r.setFunc(Ps),ft(!1),Rt(Kl),O(s.CULL_FACE),F(Qn);function O(V){h[V]!==!0&&(s.enable(V),h[V]=!0)}function j(V){h[V]!==!1&&(s.disable(V),h[V]=!1)}function ot(V,wt){return u[V]!==wt?(s.bindFramebuffer(V,wt),u[V]=wt,V===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=wt),V===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=wt),!0):!1}function gt(V,wt){let Q=d,ht=!1;if(V){Q=f.get(wt),Q===void 0&&(Q=[],f.set(wt,Q));const Ct=V.textures;if(Q.length!==Ct.length||Q[0]!==s.COLOR_ATTACHMENT0){for(let Et=0,$t=Ct.length;Et<$t;Et++)Q[Et]=s.COLOR_ATTACHMENT0+Et;Q.length=Ct.length,ht=!0}}else Q[0]!==s.BACK&&(Q[0]=s.BACK,ht=!0);ht&&s.drawBuffers(Q)}function kt(V){return p!==V?(s.useProgram(V),p=V,!0):!1}const tt={[ki]:s.FUNC_ADD,[bf]:s.FUNC_SUBTRACT,[Tf]:s.FUNC_REVERSE_SUBTRACT};tt[Ef]=s.MIN,tt[Af]=s.MAX;const pt={[Cf]:s.ZERO,[Rf]:s.ONE,[Pf]:s.SRC_COLOR,[oc]:s.SRC_ALPHA,[Uf]:s.SRC_ALPHA_SATURATE,[zf]:s.DST_COLOR,[Lf]:s.DST_ALPHA,[If]:s.ONE_MINUS_SRC_COLOR,[rc]:s.ONE_MINUS_SRC_ALPHA,[Nf]:s.ONE_MINUS_DST_COLOR,[Df]:s.ONE_MINUS_DST_ALPHA,[Ff]:s.CONSTANT_COLOR,[Of]:s.ONE_MINUS_CONSTANT_COLOR,[Bf]:s.CONSTANT_ALPHA,[kf]:s.ONE_MINUS_CONSTANT_ALPHA};function F(V,wt,Q,ht,Ct,Et,$t,Te,Oe,ue){if(V===Qn){v===!0&&(j(s.BLEND),v=!1);return}if(v===!1&&(O(s.BLEND),v=!0),V!==Sf){if(V!==g||ue!==b){if((m!==ki||M!==ki)&&(s.blendEquation(s.FUNC_ADD),m=ki,M=ki),ue)switch(V){case Wi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ve:s.blendFunc(s.ONE,s.ONE);break;case Jl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ql:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case Wi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ve:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Jl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ql:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}y=null,x=null,E=null,S=null,_.set(0,0,0),T=0,g=V,b=ue}return}Ct=Ct||wt,Et=Et||Q,$t=$t||ht,(wt!==m||Ct!==M)&&(s.blendEquationSeparate(tt[wt],tt[Ct]),m=wt,M=Ct),(Q!==y||ht!==x||Et!==E||$t!==S)&&(s.blendFuncSeparate(pt[Q],pt[ht],pt[Et],pt[$t]),y=Q,x=ht,E=Et,S=$t),(Te.equals(_)===!1||Oe!==T)&&(s.blendColor(Te.r,Te.g,Te.b,Oe),_.copy(Te),T=Oe),g=V,b=!1}function It(V,wt){V.side===Nt?j(s.CULL_FACE):O(s.CULL_FACE);let Q=V.side===He;wt&&(Q=!Q),ft(Q),V.blending===Wi&&V.transparent===!1?F(Qn):F(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),r.setFunc(V.depthFunc),r.setTest(V.depthTest),r.setMask(V.depthWrite),o.setMask(V.colorWrite);const ht=V.stencilWrite;a.setTest(ht),ht&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Ht(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?O(s.SAMPLE_ALPHA_TO_COVERAGE):j(s.SAMPLE_ALPHA_TO_COVERAGE)}function ft(V){w!==V&&(V?s.frontFace(s.CW):s.frontFace(s.CCW),w=V)}function Rt(V){V!==_f?(O(s.CULL_FACE),V!==R&&(V===Kl?s.cullFace(s.BACK):V===wf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):j(s.CULL_FACE),R=V}function yt(V){V!==L&&(G&&s.lineWidth(V),L=V)}function Ht(V,wt,Q){V?(O(s.POLYGON_OFFSET_FILL),(D!==wt||N!==Q)&&(s.polygonOffset(wt,Q),D=wt,N=Q)):j(s.POLYGON_OFFSET_FILL)}function Tt(V){V?O(s.SCISSOR_TEST):j(s.SCISSOR_TEST)}function z(V){V===void 0&&(V=s.TEXTURE0+k-1),it!==V&&(s.activeTexture(V),it=V)}function P(V,wt,Q){Q===void 0&&(it===null?Q=s.TEXTURE0+k-1:Q=it);let ht=et[Q];ht===void 0&&(ht={type:void 0,texture:void 0},et[Q]=ht),(ht.type!==V||ht.texture!==wt)&&(it!==Q&&(s.activeTexture(Q),it=Q),s.bindTexture(V,wt||U[V]),ht.type=V,ht.texture=wt)}function Z(){const V=et[it];V!==void 0&&V.type!==void 0&&(s.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function st(){try{s.compressedTexImage2D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function dt(){try{s.compressedTexImage3D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function rt(){try{s.texSubImage2D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function zt(){try{s.texSubImage3D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function _t(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Pt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ee(){try{s.texStorage2D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function mt(){try{s.texStorage3D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Lt(){try{s.texImage2D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Xt(){try{s.texImage3D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Yt(V){nt.equals(V)===!1&&(s.scissor(V.x,V.y,V.z,V.w),nt.copy(V))}function Dt(V){B.equals(V)===!1&&(s.viewport(V.x,V.y,V.z,V.w),B.copy(V))}function oe(V,wt){let Q=l.get(wt);Q===void 0&&(Q=new WeakMap,l.set(wt,Q));let ht=Q.get(V);ht===void 0&&(ht=s.getUniformBlockIndex(wt,V.name),Q.set(V,ht))}function Jt(V,wt){const ht=l.get(wt).get(V);c.get(wt)!==ht&&(s.uniformBlockBinding(wt,ht,V.__bindingPointIndex),c.set(wt,ht))}function ge(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),r.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},it=null,et={},u={},f=new WeakMap,d=[],p=null,v=!1,g=null,m=null,y=null,x=null,M=null,E=null,S=null,_=new xt(0,0,0),T=0,b=!1,w=null,R=null,L=null,D=null,N=null,nt.set(0,0,s.canvas.width,s.canvas.height),B.set(0,0,s.canvas.width,s.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:O,disable:j,bindFramebuffer:ot,drawBuffers:gt,useProgram:kt,setBlending:F,setMaterial:It,setFlipSided:ft,setCullFace:Rt,setLineWidth:yt,setPolygonOffset:Ht,setScissorTest:Tt,activeTexture:z,bindTexture:P,unbindTexture:Z,compressedTexImage2D:st,compressedTexImage3D:dt,texImage2D:Lt,texImage3D:Xt,updateUBOMapping:oe,uniformBlockBinding:Jt,texStorage2D:ee,texStorage3D:mt,texSubImage2D:rt,texSubImage3D:zt,compressedTexSubImage2D:_t,compressedTexSubImage3D:Pt,scissor:Yt,viewport:Dt,reset:ge}}function qh(s,t,e,n){const i=pv(n);switch(e){case pd:return s*t;case gd:return s*t;case vd:return s*t*2;case pl:return s*t/i.components*i.byteLength;case ml:return s*t/i.components*i.byteLength;case xd:return s*t*2/i.components*i.byteLength;case gl:return s*t*2/i.components*i.byteLength;case md:return s*t*3/i.components*i.byteLength;case mn:return s*t*4/i.components*i.byteLength;case vl:return s*t*4/i.components*i.byteLength;case Cr:case Rr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Pr:case Ir:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case xc:case Mc:return Math.max(s,16)*Math.max(t,8)/4;case vc:case yc:return Math.max(s,8)*Math.max(t,8)/2;case _c:case wc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Sc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case bc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Tc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Ec:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Ac:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Cc:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Rc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Pc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Ic:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Lc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Dc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case zc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Nc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Uc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Fc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Lr:case Oc:case Bc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case yd:case kc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Gc:case Vc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function pv(s){switch(s){case On:case ud:return{byteLength:1,components:1};case vo:case dd:case gn:return{byteLength:2,components:1};case dl:case fl:return{byteLength:2,components:4};case qi:case ul:case Ln:return{byteLength:4,components:1};case fd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function mv(s,t,e,n,i,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new at,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(z,P){return d?new OffscreenCanvas(z,P):kr("canvas")}function v(z,P,Z){let st=1;const dt=Tt(z);if((dt.width>Z||dt.height>Z)&&(st=Z/Math.max(dt.width,dt.height)),st<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){const rt=Math.floor(st*dt.width),zt=Math.floor(st*dt.height);u===void 0&&(u=p(rt,zt));const _t=P?p(rt,zt):u;return _t.width=rt,_t.height=zt,_t.getContext("2d").drawImage(z,0,0,rt,zt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+rt+"x"+zt+")."),_t}else return"data"in z&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),z;return z}function g(z){return z.generateMipmaps}function m(z){s.generateMipmap(z)}function y(z){return z.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?s.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function x(z,P,Z,st,dt=!1){if(z!==null){if(s[z]!==void 0)return s[z];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let rt=P;if(P===s.RED&&(Z===s.FLOAT&&(rt=s.R32F),Z===s.HALF_FLOAT&&(rt=s.R16F),Z===s.UNSIGNED_BYTE&&(rt=s.R8)),P===s.RED_INTEGER&&(Z===s.UNSIGNED_BYTE&&(rt=s.R8UI),Z===s.UNSIGNED_SHORT&&(rt=s.R16UI),Z===s.UNSIGNED_INT&&(rt=s.R32UI),Z===s.BYTE&&(rt=s.R8I),Z===s.SHORT&&(rt=s.R16I),Z===s.INT&&(rt=s.R32I)),P===s.RG&&(Z===s.FLOAT&&(rt=s.RG32F),Z===s.HALF_FLOAT&&(rt=s.RG16F),Z===s.UNSIGNED_BYTE&&(rt=s.RG8)),P===s.RG_INTEGER&&(Z===s.UNSIGNED_BYTE&&(rt=s.RG8UI),Z===s.UNSIGNED_SHORT&&(rt=s.RG16UI),Z===s.UNSIGNED_INT&&(rt=s.RG32UI),Z===s.BYTE&&(rt=s.RG8I),Z===s.SHORT&&(rt=s.RG16I),Z===s.INT&&(rt=s.RG32I)),P===s.RGB_INTEGER&&(Z===s.UNSIGNED_BYTE&&(rt=s.RGB8UI),Z===s.UNSIGNED_SHORT&&(rt=s.RGB16UI),Z===s.UNSIGNED_INT&&(rt=s.RGB32UI),Z===s.BYTE&&(rt=s.RGB8I),Z===s.SHORT&&(rt=s.RGB16I),Z===s.INT&&(rt=s.RGB32I)),P===s.RGBA_INTEGER&&(Z===s.UNSIGNED_BYTE&&(rt=s.RGBA8UI),Z===s.UNSIGNED_SHORT&&(rt=s.RGBA16UI),Z===s.UNSIGNED_INT&&(rt=s.RGBA32UI),Z===s.BYTE&&(rt=s.RGBA8I),Z===s.SHORT&&(rt=s.RGBA16I),Z===s.INT&&(rt=s.RGBA32I)),P===s.RGB&&Z===s.UNSIGNED_INT_5_9_9_9_REV&&(rt=s.RGB9_E5),P===s.RGBA){const zt=dt?Kr:se.getTransfer(st);Z===s.FLOAT&&(rt=s.RGBA32F),Z===s.HALF_FLOAT&&(rt=s.RGBA16F),Z===s.UNSIGNED_BYTE&&(rt=zt===he?s.SRGB8_ALPHA8:s.RGBA8),Z===s.UNSIGNED_SHORT_4_4_4_4&&(rt=s.RGBA4),Z===s.UNSIGNED_SHORT_5_5_5_1&&(rt=s.RGB5_A1)}return(rt===s.R16F||rt===s.R32F||rt===s.RG16F||rt===s.RG32F||rt===s.RGBA16F||rt===s.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function M(z,P){let Z;return z?P===null||P===qi||P===Ds?Z=s.DEPTH24_STENCIL8:P===Ln?Z=s.DEPTH32F_STENCIL8:P===vo&&(Z=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===qi||P===Ds?Z=s.DEPTH_COMPONENT24:P===Ln?Z=s.DEPTH_COMPONENT32F:P===vo&&(Z=s.DEPTH_COMPONENT16),Z}function E(z,P){return g(z)===!0||z.isFramebufferTexture&&z.minFilter!==cn&&z.minFilter!==an?Math.log2(Math.max(P.width,P.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?P.mipmaps.length:1}function S(z){const P=z.target;P.removeEventListener("dispose",S),T(P),P.isVideoTexture&&h.delete(P)}function _(z){const P=z.target;P.removeEventListener("dispose",_),w(P)}function T(z){const P=n.get(z);if(P.__webglInit===void 0)return;const Z=z.source,st=f.get(Z);if(st){const dt=st[P.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&b(z),Object.keys(st).length===0&&f.delete(Z)}n.remove(z)}function b(z){const P=n.get(z);s.deleteTexture(P.__webglTexture);const Z=z.source,st=f.get(Z);delete st[P.__cacheKey],r.memory.textures--}function w(z){const P=n.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),n.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(P.__webglFramebuffer[st]))for(let dt=0;dt<P.__webglFramebuffer[st].length;dt++)s.deleteFramebuffer(P.__webglFramebuffer[st][dt]);else s.deleteFramebuffer(P.__webglFramebuffer[st]);P.__webglDepthbuffer&&s.deleteRenderbuffer(P.__webglDepthbuffer[st])}else{if(Array.isArray(P.__webglFramebuffer))for(let st=0;st<P.__webglFramebuffer.length;st++)s.deleteFramebuffer(P.__webglFramebuffer[st]);else s.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&s.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&s.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let st=0;st<P.__webglColorRenderbuffer.length;st++)P.__webglColorRenderbuffer[st]&&s.deleteRenderbuffer(P.__webglColorRenderbuffer[st]);P.__webglDepthRenderbuffer&&s.deleteRenderbuffer(P.__webglDepthRenderbuffer)}const Z=z.textures;for(let st=0,dt=Z.length;st<dt;st++){const rt=n.get(Z[st]);rt.__webglTexture&&(s.deleteTexture(rt.__webglTexture),r.memory.textures--),n.remove(Z[st])}n.remove(z)}let R=0;function L(){R=0}function D(){const z=R;return z>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+z+" texture units while this GPU supports only "+i.maxTextures),R+=1,z}function N(z){const P=[];return P.push(z.wrapS),P.push(z.wrapT),P.push(z.wrapR||0),P.push(z.magFilter),P.push(z.minFilter),P.push(z.anisotropy),P.push(z.internalFormat),P.push(z.format),P.push(z.type),P.push(z.generateMipmaps),P.push(z.premultiplyAlpha),P.push(z.flipY),P.push(z.unpackAlignment),P.push(z.colorSpace),P.join()}function k(z,P){const Z=n.get(z);if(z.isVideoTexture&&yt(z),z.isRenderTargetTexture===!1&&z.version>0&&Z.__version!==z.version){const st=z.image;if(st===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{B(Z,z,P);return}}e.bindTexture(s.TEXTURE_2D,Z.__webglTexture,s.TEXTURE0+P)}function G(z,P){const Z=n.get(z);if(z.version>0&&Z.__version!==z.version){B(Z,z,P);return}e.bindTexture(s.TEXTURE_2D_ARRAY,Z.__webglTexture,s.TEXTURE0+P)}function $(z,P){const Z=n.get(z);if(z.version>0&&Z.__version!==z.version){B(Z,z,P);return}e.bindTexture(s.TEXTURE_3D,Z.__webglTexture,s.TEXTURE0+P)}function X(z,P){const Z=n.get(z);if(z.version>0&&Z.__version!==z.version){Y(Z,z,P);return}e.bindTexture(s.TEXTURE_CUBE_MAP,Z.__webglTexture,s.TEXTURE0+P)}const it={[fe]:s.REPEAT,[Vi]:s.CLAMP_TO_EDGE,[gc]:s.MIRRORED_REPEAT},et={[cn]:s.NEAREST,[Wf]:s.NEAREST_MIPMAP_NEAREST,[Co]:s.NEAREST_MIPMAP_LINEAR,[an]:s.LINEAR,[oa]:s.LINEAR_MIPMAP_NEAREST,[Hi]:s.LINEAR_MIPMAP_LINEAR},ut={[jf]:s.NEVER,[tp]:s.ALWAYS,[$f]:s.LESS,[Md]:s.LEQUAL,[Zf]:s.EQUAL,[Qf]:s.GEQUAL,[Kf]:s.GREATER,[Jf]:s.NOTEQUAL};function q(z,P){if(P.type===Ln&&t.has("OES_texture_float_linear")===!1&&(P.magFilter===an||P.magFilter===oa||P.magFilter===Co||P.magFilter===Hi||P.minFilter===an||P.minFilter===oa||P.minFilter===Co||P.minFilter===Hi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(z,s.TEXTURE_WRAP_S,it[P.wrapS]),s.texParameteri(z,s.TEXTURE_WRAP_T,it[P.wrapT]),(z===s.TEXTURE_3D||z===s.TEXTURE_2D_ARRAY)&&s.texParameteri(z,s.TEXTURE_WRAP_R,it[P.wrapR]),s.texParameteri(z,s.TEXTURE_MAG_FILTER,et[P.magFilter]),s.texParameteri(z,s.TEXTURE_MIN_FILTER,et[P.minFilter]),P.compareFunction&&(s.texParameteri(z,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(z,s.TEXTURE_COMPARE_FUNC,ut[P.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===cn||P.minFilter!==Co&&P.minFilter!==Hi||P.type===Ln&&t.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||n.get(P).__currentAnisotropy){const Z=t.get("EXT_texture_filter_anisotropic");s.texParameterf(z,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,i.getMaxAnisotropy())),n.get(P).__currentAnisotropy=P.anisotropy}}}function nt(z,P){let Z=!1;z.__webglInit===void 0&&(z.__webglInit=!0,P.addEventListener("dispose",S));const st=P.source;let dt=f.get(st);dt===void 0&&(dt={},f.set(st,dt));const rt=N(P);if(rt!==z.__cacheKey){dt[rt]===void 0&&(dt[rt]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,Z=!0),dt[rt].usedTimes++;const zt=dt[z.__cacheKey];zt!==void 0&&(dt[z.__cacheKey].usedTimes--,zt.usedTimes===0&&b(P)),z.__cacheKey=rt,z.__webglTexture=dt[rt].texture}return Z}function B(z,P,Z){let st=s.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(st=s.TEXTURE_2D_ARRAY),P.isData3DTexture&&(st=s.TEXTURE_3D);const dt=nt(z,P),rt=P.source;e.bindTexture(st,z.__webglTexture,s.TEXTURE0+Z);const zt=n.get(rt);if(rt.version!==zt.__version||dt===!0){e.activeTexture(s.TEXTURE0+Z);const _t=se.getPrimaries(se.workingColorSpace),Pt=P.colorSpace===pi?null:se.getPrimaries(P.colorSpace),ee=P.colorSpace===pi||_t===Pt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,P.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,P.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let mt=v(P.image,!1,i.maxTextureSize);mt=Ht(P,mt);const Lt=o.convert(P.format,P.colorSpace),Xt=o.convert(P.type);let Yt=x(P.internalFormat,Lt,Xt,P.colorSpace,P.isVideoTexture);q(st,P);let Dt;const oe=P.mipmaps,Jt=P.isVideoTexture!==!0,ge=zt.__version===void 0||dt===!0,V=rt.dataReady,wt=E(P,mt);if(P.isDepthTexture)Yt=M(P.format===zs,P.type),ge&&(Jt?e.texStorage2D(s.TEXTURE_2D,1,Yt,mt.width,mt.height):e.texImage2D(s.TEXTURE_2D,0,Yt,mt.width,mt.height,0,Lt,Xt,null));else if(P.isDataTexture)if(oe.length>0){Jt&&ge&&e.texStorage2D(s.TEXTURE_2D,wt,Yt,oe[0].width,oe[0].height);for(let Q=0,ht=oe.length;Q<ht;Q++)Dt=oe[Q],Jt?V&&e.texSubImage2D(s.TEXTURE_2D,Q,0,0,Dt.width,Dt.height,Lt,Xt,Dt.data):e.texImage2D(s.TEXTURE_2D,Q,Yt,Dt.width,Dt.height,0,Lt,Xt,Dt.data);P.generateMipmaps=!1}else Jt?(ge&&e.texStorage2D(s.TEXTURE_2D,wt,Yt,mt.width,mt.height),V&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,mt.width,mt.height,Lt,Xt,mt.data)):e.texImage2D(s.TEXTURE_2D,0,Yt,mt.width,mt.height,0,Lt,Xt,mt.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){Jt&&ge&&e.texStorage3D(s.TEXTURE_2D_ARRAY,wt,Yt,oe[0].width,oe[0].height,mt.depth);for(let Q=0,ht=oe.length;Q<ht;Q++)if(Dt=oe[Q],P.format!==mn)if(Lt!==null)if(Jt){if(V)if(P.layerUpdates.size>0){const Ct=qh(Dt.width,Dt.height,P.format,P.type);for(const Et of P.layerUpdates){const $t=Dt.data.subarray(Et*Ct/Dt.data.BYTES_PER_ELEMENT,(Et+1)*Ct/Dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,Et,Dt.width,Dt.height,1,Lt,$t)}P.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,0,Dt.width,Dt.height,mt.depth,Lt,Dt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Q,Yt,Dt.width,Dt.height,mt.depth,0,Dt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Jt?V&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,0,Dt.width,Dt.height,mt.depth,Lt,Xt,Dt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,Q,Yt,Dt.width,Dt.height,mt.depth,0,Lt,Xt,Dt.data)}else{Jt&&ge&&e.texStorage2D(s.TEXTURE_2D,wt,Yt,oe[0].width,oe[0].height);for(let Q=0,ht=oe.length;Q<ht;Q++)Dt=oe[Q],P.format!==mn?Lt!==null?Jt?V&&e.compressedTexSubImage2D(s.TEXTURE_2D,Q,0,0,Dt.width,Dt.height,Lt,Dt.data):e.compressedTexImage2D(s.TEXTURE_2D,Q,Yt,Dt.width,Dt.height,0,Dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Jt?V&&e.texSubImage2D(s.TEXTURE_2D,Q,0,0,Dt.width,Dt.height,Lt,Xt,Dt.data):e.texImage2D(s.TEXTURE_2D,Q,Yt,Dt.width,Dt.height,0,Lt,Xt,Dt.data)}else if(P.isDataArrayTexture)if(Jt){if(ge&&e.texStorage3D(s.TEXTURE_2D_ARRAY,wt,Yt,mt.width,mt.height,mt.depth),V)if(P.layerUpdates.size>0){const Q=qh(mt.width,mt.height,P.format,P.type);for(const ht of P.layerUpdates){const Ct=mt.data.subarray(ht*Q/mt.data.BYTES_PER_ELEMENT,(ht+1)*Q/mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ht,mt.width,mt.height,1,Lt,Xt,Ct)}P.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,Lt,Xt,mt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Yt,mt.width,mt.height,mt.depth,0,Lt,Xt,mt.data);else if(P.isData3DTexture)Jt?(ge&&e.texStorage3D(s.TEXTURE_3D,wt,Yt,mt.width,mt.height,mt.depth),V&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,Lt,Xt,mt.data)):e.texImage3D(s.TEXTURE_3D,0,Yt,mt.width,mt.height,mt.depth,0,Lt,Xt,mt.data);else if(P.isFramebufferTexture){if(ge)if(Jt)e.texStorage2D(s.TEXTURE_2D,wt,Yt,mt.width,mt.height);else{let Q=mt.width,ht=mt.height;for(let Ct=0;Ct<wt;Ct++)e.texImage2D(s.TEXTURE_2D,Ct,Yt,Q,ht,0,Lt,Xt,null),Q>>=1,ht>>=1}}else if(oe.length>0){if(Jt&&ge){const Q=Tt(oe[0]);e.texStorage2D(s.TEXTURE_2D,wt,Yt,Q.width,Q.height)}for(let Q=0,ht=oe.length;Q<ht;Q++)Dt=oe[Q],Jt?V&&e.texSubImage2D(s.TEXTURE_2D,Q,0,0,Lt,Xt,Dt):e.texImage2D(s.TEXTURE_2D,Q,Yt,Lt,Xt,Dt);P.generateMipmaps=!1}else if(Jt){if(ge){const Q=Tt(mt);e.texStorage2D(s.TEXTURE_2D,wt,Yt,Q.width,Q.height)}V&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Lt,Xt,mt)}else e.texImage2D(s.TEXTURE_2D,0,Yt,Lt,Xt,mt);g(P)&&m(st),zt.__version=rt.version,P.onUpdate&&P.onUpdate(P)}z.__version=P.version}function Y(z,P,Z){if(P.image.length!==6)return;const st=nt(z,P),dt=P.source;e.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture,s.TEXTURE0+Z);const rt=n.get(dt);if(dt.version!==rt.__version||st===!0){e.activeTexture(s.TEXTURE0+Z);const zt=se.getPrimaries(se.workingColorSpace),_t=P.colorSpace===pi?null:se.getPrimaries(P.colorSpace),Pt=P.colorSpace===pi||zt===_t?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,P.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,P.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);const ee=P.isCompressedTexture||P.image[0].isCompressedTexture,mt=P.image[0]&&P.image[0].isDataTexture,Lt=[];for(let ht=0;ht<6;ht++)!ee&&!mt?Lt[ht]=v(P.image[ht],!0,i.maxCubemapSize):Lt[ht]=mt?P.image[ht].image:P.image[ht],Lt[ht]=Ht(P,Lt[ht]);const Xt=Lt[0],Yt=o.convert(P.format,P.colorSpace),Dt=o.convert(P.type),oe=x(P.internalFormat,Yt,Dt,P.colorSpace),Jt=P.isVideoTexture!==!0,ge=rt.__version===void 0||st===!0,V=dt.dataReady;let wt=E(P,Xt);q(s.TEXTURE_CUBE_MAP,P);let Q;if(ee){Jt&&ge&&e.texStorage2D(s.TEXTURE_CUBE_MAP,wt,oe,Xt.width,Xt.height);for(let ht=0;ht<6;ht++){Q=Lt[ht].mipmaps;for(let Ct=0;Ct<Q.length;Ct++){const Et=Q[Ct];P.format!==mn?Yt!==null?Jt?V&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ct,0,0,Et.width,Et.height,Yt,Et.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ct,oe,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Jt?V&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ct,0,0,Et.width,Et.height,Yt,Dt,Et.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ct,oe,Et.width,Et.height,0,Yt,Dt,Et.data)}}}else{if(Q=P.mipmaps,Jt&&ge){Q.length>0&&wt++;const ht=Tt(Lt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,wt,oe,ht.width,ht.height)}for(let ht=0;ht<6;ht++)if(mt){Jt?V&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,Lt[ht].width,Lt[ht].height,Yt,Dt,Lt[ht].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,oe,Lt[ht].width,Lt[ht].height,0,Yt,Dt,Lt[ht].data);for(let Ct=0;Ct<Q.length;Ct++){const $t=Q[Ct].image[ht].image;Jt?V&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ct+1,0,0,$t.width,$t.height,Yt,Dt,$t.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ct+1,oe,$t.width,$t.height,0,Yt,Dt,$t.data)}}else{Jt?V&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,Yt,Dt,Lt[ht]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,oe,Yt,Dt,Lt[ht]);for(let Ct=0;Ct<Q.length;Ct++){const Et=Q[Ct];Jt?V&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ct+1,0,0,Yt,Dt,Et.image[ht]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ct+1,oe,Yt,Dt,Et.image[ht])}}}g(P)&&m(s.TEXTURE_CUBE_MAP),rt.__version=dt.version,P.onUpdate&&P.onUpdate(P)}z.__version=P.version}function U(z,P,Z,st,dt,rt){const zt=o.convert(Z.format,Z.colorSpace),_t=o.convert(Z.type),Pt=x(Z.internalFormat,zt,_t,Z.colorSpace),ee=n.get(P),mt=n.get(Z);if(mt.__renderTarget=P,!ee.__hasExternalTextures){const Lt=Math.max(1,P.width>>rt),Xt=Math.max(1,P.height>>rt);dt===s.TEXTURE_3D||dt===s.TEXTURE_2D_ARRAY?e.texImage3D(dt,rt,Pt,Lt,Xt,P.depth,0,zt,_t,null):e.texImage2D(dt,rt,Pt,Lt,Xt,0,zt,_t,null)}e.bindFramebuffer(s.FRAMEBUFFER,z),Rt(P)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,st,dt,mt.__webglTexture,0,ft(P)):(dt===s.TEXTURE_2D||dt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,st,dt,mt.__webglTexture,rt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function O(z,P,Z){if(s.bindRenderbuffer(s.RENDERBUFFER,z),P.depthBuffer){const st=P.depthTexture,dt=st&&st.isDepthTexture?st.type:null,rt=M(P.stencilBuffer,dt),zt=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_t=ft(P);Rt(P)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,_t,rt,P.width,P.height):Z?s.renderbufferStorageMultisample(s.RENDERBUFFER,_t,rt,P.width,P.height):s.renderbufferStorage(s.RENDERBUFFER,rt,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,zt,s.RENDERBUFFER,z)}else{const st=P.textures;for(let dt=0;dt<st.length;dt++){const rt=st[dt],zt=o.convert(rt.format,rt.colorSpace),_t=o.convert(rt.type),Pt=x(rt.internalFormat,zt,_t,rt.colorSpace),ee=ft(P);Z&&Rt(P)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ee,Pt,P.width,P.height):Rt(P)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ee,Pt,P.width,P.height):s.renderbufferStorage(s.RENDERBUFFER,Pt,P.width,P.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function j(z,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,z),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const st=n.get(P.depthTexture);st.__renderTarget=P,(!st.__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)&&(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),k(P.depthTexture,0);const dt=st.__webglTexture,rt=ft(P);if(P.depthTexture.format===bs)Rt(P)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,dt,0,rt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,dt,0);else if(P.depthTexture.format===zs)Rt(P)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,dt,0,rt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,dt,0);else throw new Error("Unknown depthTexture format")}function ot(z){const P=n.get(z),Z=z.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==z.depthTexture){const st=z.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),st){const dt=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,st.removeEventListener("dispose",dt)};st.addEventListener("dispose",dt),P.__depthDisposeCallback=dt}P.__boundDepthTexture=st}if(z.depthTexture&&!P.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");j(P.__webglFramebuffer,z)}else if(Z){P.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(s.FRAMEBUFFER,P.__webglFramebuffer[st]),P.__webglDepthbuffer[st]===void 0)P.__webglDepthbuffer[st]=s.createRenderbuffer(),O(P.__webglDepthbuffer[st],z,!1);else{const dt=z.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,rt=P.__webglDepthbuffer[st];s.bindRenderbuffer(s.RENDERBUFFER,rt),s.framebufferRenderbuffer(s.FRAMEBUFFER,dt,s.RENDERBUFFER,rt)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=s.createRenderbuffer(),O(P.__webglDepthbuffer,z,!1);else{const st=z.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,dt=P.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,dt),s.framebufferRenderbuffer(s.FRAMEBUFFER,st,s.RENDERBUFFER,dt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function gt(z,P,Z){const st=n.get(z);P!==void 0&&U(st.__webglFramebuffer,z,z.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Z!==void 0&&ot(z)}function kt(z){const P=z.texture,Z=n.get(z),st=n.get(P);z.addEventListener("dispose",_);const dt=z.textures,rt=z.isWebGLCubeRenderTarget===!0,zt=dt.length>1;if(zt||(st.__webglTexture===void 0&&(st.__webglTexture=s.createTexture()),st.__version=P.version,r.memory.textures++),rt){Z.__webglFramebuffer=[];for(let _t=0;_t<6;_t++)if(P.mipmaps&&P.mipmaps.length>0){Z.__webglFramebuffer[_t]=[];for(let Pt=0;Pt<P.mipmaps.length;Pt++)Z.__webglFramebuffer[_t][Pt]=s.createFramebuffer()}else Z.__webglFramebuffer[_t]=s.createFramebuffer()}else{if(P.mipmaps&&P.mipmaps.length>0){Z.__webglFramebuffer=[];for(let _t=0;_t<P.mipmaps.length;_t++)Z.__webglFramebuffer[_t]=s.createFramebuffer()}else Z.__webglFramebuffer=s.createFramebuffer();if(zt)for(let _t=0,Pt=dt.length;_t<Pt;_t++){const ee=n.get(dt[_t]);ee.__webglTexture===void 0&&(ee.__webglTexture=s.createTexture(),r.memory.textures++)}if(z.samples>0&&Rt(z)===!1){Z.__webglMultisampledFramebuffer=s.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let _t=0;_t<dt.length;_t++){const Pt=dt[_t];Z.__webglColorRenderbuffer[_t]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Z.__webglColorRenderbuffer[_t]);const ee=o.convert(Pt.format,Pt.colorSpace),mt=o.convert(Pt.type),Lt=x(Pt.internalFormat,ee,mt,Pt.colorSpace,z.isXRRenderTarget===!0),Xt=ft(z);s.renderbufferStorageMultisample(s.RENDERBUFFER,Xt,Lt,z.width,z.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.RENDERBUFFER,Z.__webglColorRenderbuffer[_t])}s.bindRenderbuffer(s.RENDERBUFFER,null),z.depthBuffer&&(Z.__webglDepthRenderbuffer=s.createRenderbuffer(),O(Z.__webglDepthRenderbuffer,z,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(rt){e.bindTexture(s.TEXTURE_CUBE_MAP,st.__webglTexture),q(s.TEXTURE_CUBE_MAP,P);for(let _t=0;_t<6;_t++)if(P.mipmaps&&P.mipmaps.length>0)for(let Pt=0;Pt<P.mipmaps.length;Pt++)U(Z.__webglFramebuffer[_t][Pt],z,P,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Pt);else U(Z.__webglFramebuffer[_t],z,P,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0);g(P)&&m(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(zt){for(let _t=0,Pt=dt.length;_t<Pt;_t++){const ee=dt[_t],mt=n.get(ee);e.bindTexture(s.TEXTURE_2D,mt.__webglTexture),q(s.TEXTURE_2D,ee),U(Z.__webglFramebuffer,z,ee,s.COLOR_ATTACHMENT0+_t,s.TEXTURE_2D,0),g(ee)&&m(s.TEXTURE_2D)}e.unbindTexture()}else{let _t=s.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(_t=z.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(_t,st.__webglTexture),q(_t,P),P.mipmaps&&P.mipmaps.length>0)for(let Pt=0;Pt<P.mipmaps.length;Pt++)U(Z.__webglFramebuffer[Pt],z,P,s.COLOR_ATTACHMENT0,_t,Pt);else U(Z.__webglFramebuffer,z,P,s.COLOR_ATTACHMENT0,_t,0);g(P)&&m(_t),e.unbindTexture()}z.depthBuffer&&ot(z)}function tt(z){const P=z.textures;for(let Z=0,st=P.length;Z<st;Z++){const dt=P[Z];if(g(dt)){const rt=y(z),zt=n.get(dt).__webglTexture;e.bindTexture(rt,zt),m(rt),e.unbindTexture()}}}const pt=[],F=[];function It(z){if(z.samples>0){if(Rt(z)===!1){const P=z.textures,Z=z.width,st=z.height;let dt=s.COLOR_BUFFER_BIT;const rt=z.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,zt=n.get(z),_t=P.length>1;if(_t)for(let Pt=0;Pt<P.length;Pt++)e.bindFramebuffer(s.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,zt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,zt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let Pt=0;Pt<P.length;Pt++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(dt|=s.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(dt|=s.STENCIL_BUFFER_BIT)),_t){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,zt.__webglColorRenderbuffer[Pt]);const ee=n.get(P[Pt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ee,0)}s.blitFramebuffer(0,0,Z,st,0,0,Z,st,dt,s.NEAREST),c===!0&&(pt.length=0,F.length=0,pt.push(s.COLOR_ATTACHMENT0+Pt),z.depthBuffer&&z.resolveDepthBuffer===!1&&(pt.push(rt),F.push(rt),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,F)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,pt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),_t)for(let Pt=0;Pt<P.length;Pt++){e.bindFramebuffer(s.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pt,s.RENDERBUFFER,zt.__webglColorRenderbuffer[Pt]);const ee=n.get(P[Pt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,zt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pt,s.TEXTURE_2D,ee,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,zt.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.resolveDepthBuffer===!1&&c){const P=z.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[P])}}}function ft(z){return Math.min(i.maxSamples,z.samples)}function Rt(z){const P=n.get(z);return z.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function yt(z){const P=r.render.frame;h.get(z)!==P&&(h.set(z,P),z.update())}function Ht(z,P){const Z=z.colorSpace,st=z.format,dt=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||Z!==Fs&&Z!==pi&&(se.getTransfer(Z)===he?(st!==mn||dt!==On)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),P}function Tt(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(l.width=z.naturalWidth||z.width,l.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(l.width=z.displayWidth,l.height=z.displayHeight):(l.width=z.width,l.height=z.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=L,this.setTexture2D=k,this.setTexture2DArray=G,this.setTexture3D=$,this.setTextureCube=X,this.rebindTextures=gt,this.setupRenderTarget=kt,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=It,this.setupDepthRenderbuffer=ot,this.setupFrameBufferTexture=U,this.useMultisampledRTT=Rt}function gv(s,t){function e(n,i=pi){let o;const r=se.getTransfer(i);if(n===On)return s.UNSIGNED_BYTE;if(n===dl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===fl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===fd)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===ud)return s.BYTE;if(n===dd)return s.SHORT;if(n===vo)return s.UNSIGNED_SHORT;if(n===ul)return s.INT;if(n===qi)return s.UNSIGNED_INT;if(n===Ln)return s.FLOAT;if(n===gn)return s.HALF_FLOAT;if(n===pd)return s.ALPHA;if(n===md)return s.RGB;if(n===mn)return s.RGBA;if(n===gd)return s.LUMINANCE;if(n===vd)return s.LUMINANCE_ALPHA;if(n===bs)return s.DEPTH_COMPONENT;if(n===zs)return s.DEPTH_STENCIL;if(n===pl)return s.RED;if(n===ml)return s.RED_INTEGER;if(n===xd)return s.RG;if(n===gl)return s.RG_INTEGER;if(n===vl)return s.RGBA_INTEGER;if(n===Cr||n===Rr||n===Pr||n===Ir)if(r===he)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===Cr)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Rr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Pr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ir)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===Cr)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Rr)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Pr)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ir)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===vc||n===xc||n===yc||n===Mc)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===vc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Mc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_c||n===wc||n===Sc)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===_c||n===wc)return r===he?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===Sc)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===bc||n===Tc||n===Ec||n===Ac||n===Cc||n===Rc||n===Pc||n===Ic||n===Lc||n===Dc||n===zc||n===Nc||n===Uc||n===Fc)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===bc)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Tc)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ec)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ac)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Cc)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Rc)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Pc)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ic)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Lc)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Dc)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===zc)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Nc)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Uc)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fc)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Lr||n===Oc||n===Bc)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===Lr)return r===he?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Oc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Bc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===yd||n===kc||n===Gc||n===Vc)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===Lr)return o.COMPRESSED_RED_RGTC1_EXT;if(n===kc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Gc)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Vc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ds?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}class vv extends on{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Pe extends me{constructor(){super(),this.isGroup=!0,this.type="Group"}}const xv={type:"move"};class La{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,o=null,r=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,n),m=this._getHandJoint(l,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;l.inputState.pinching&&f>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&o!==null&&(i=o),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(xv)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Pe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const yv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Mv=`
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

}`;class _v{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Le,o=t.properties.get(i);o.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new be({vertexShader:yv,fragmentShader:Mv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new lt(new _e(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class wv extends Os{constructor(t,e){super();const n=this;let i=null,o=1,r=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,p=null;const v=new _v,g=e.getContextAttributes();let m=null,y=null;const x=[],M=[],E=new at;let S=null;const _=new on;_.viewport=new pe;const T=new on;T.viewport=new pe;const b=[_,T],w=new vv;let R=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let Y=x[B];return Y===void 0&&(Y=new La,x[B]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(B){let Y=x[B];return Y===void 0&&(Y=new La,x[B]=Y),Y.getGripSpace()},this.getHand=function(B){let Y=x[B];return Y===void 0&&(Y=new La,x[B]=Y),Y.getHandSpace()};function D(B){const Y=M.indexOf(B.inputSource);if(Y===-1)return;const U=x[Y];U!==void 0&&(U.update(B.inputSource,B.frame,l||r),U.dispatchEvent({type:B.type,data:B.inputSource}))}function N(){i.removeEventListener("select",D),i.removeEventListener("selectstart",D),i.removeEventListener("selectend",D),i.removeEventListener("squeeze",D),i.removeEventListener("squeezestart",D),i.removeEventListener("squeezeend",D),i.removeEventListener("end",N),i.removeEventListener("inputsourceschange",k);for(let B=0;B<x.length;B++){const Y=M[B];Y!==null&&(M[B]=null,x[B].disconnect(Y))}R=null,L=null,v.reset(),t.setRenderTarget(m),d=null,f=null,u=null,i=null,y=null,nt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){o=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(B){l=B},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(B){if(i=B,i!==null){if(m=t.getRenderTarget(),i.addEventListener("select",D),i.addEventListener("selectstart",D),i.addEventListener("selectend",D),i.addEventListener("squeeze",D),i.addEventListener("squeezestart",D),i.addEventListener("squeezeend",D),i.addEventListener("end",N),i.addEventListener("inputsourceschange",k),g.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(E),i.renderState.layers===void 0){const Y={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:o};d=new XRWebGLLayer(i,e,Y),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Ze(d.framebufferWidth,d.framebufferHeight,{format:mn,type:On,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let Y=null,U=null,O=null;g.depth&&(O=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Y=g.stencil?zs:bs,U=g.stencil?Ds:qi);const j={colorFormat:e.RGBA8,depthFormat:O,scaleFactor:o};u=new XRWebGLBinding(i,e),f=u.createProjectionLayer(j),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new Ze(f.textureWidth,f.textureHeight,{format:mn,type:On,depthTexture:new zd(f.textureWidth,f.textureHeight,U,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await i.requestReferenceSpace(a),nt.setContext(i),nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function k(B){for(let Y=0;Y<B.removed.length;Y++){const U=B.removed[Y],O=M.indexOf(U);O>=0&&(M[O]=null,x[O].disconnect(U))}for(let Y=0;Y<B.added.length;Y++){const U=B.added[Y];let O=M.indexOf(U);if(O===-1){for(let ot=0;ot<x.length;ot++)if(ot>=M.length){M.push(U),O=ot;break}else if(M[ot]===null){M[ot]=U,O=ot;break}if(O===-1)break}const j=x[O];j&&j.connect(U)}}const G=new A,$=new A;function X(B,Y,U){G.setFromMatrixPosition(Y.matrixWorld),$.setFromMatrixPosition(U.matrixWorld);const O=G.distanceTo($),j=Y.projectionMatrix.elements,ot=U.projectionMatrix.elements,gt=j[14]/(j[10]-1),kt=j[14]/(j[10]+1),tt=(j[9]+1)/j[5],pt=(j[9]-1)/j[5],F=(j[8]-1)/j[0],It=(ot[8]+1)/ot[0],ft=gt*F,Rt=gt*It,yt=O/(-F+It),Ht=yt*-F;if(Y.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(Ht),B.translateZ(yt),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert(),j[10]===-1)B.projectionMatrix.copy(Y.projectionMatrix),B.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{const Tt=gt+yt,z=kt+yt,P=ft-Ht,Z=Rt+(O-Ht),st=tt*kt/z*Tt,dt=pt*kt/z*Tt;B.projectionMatrix.makePerspective(P,Z,st,dt,Tt,z),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}}function it(B,Y){Y===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(Y.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(i===null)return;let Y=B.near,U=B.far;v.texture!==null&&(v.depthNear>0&&(Y=v.depthNear),v.depthFar>0&&(U=v.depthFar)),w.near=T.near=_.near=Y,w.far=T.far=_.far=U,(R!==w.near||L!==w.far)&&(i.updateRenderState({depthNear:w.near,depthFar:w.far}),R=w.near,L=w.far),_.layers.mask=B.layers.mask|2,T.layers.mask=B.layers.mask|4,w.layers.mask=_.layers.mask|T.layers.mask;const O=B.parent,j=w.cameras;it(w,O);for(let ot=0;ot<j.length;ot++)it(j[ot],O);j.length===2?X(w,_,T):w.projectionMatrix.copy(_.projectionMatrix),et(B,w,O)};function et(B,Y,U){U===null?B.matrix.copy(Y.matrixWorld):(B.matrix.copy(U.matrixWorld),B.matrix.invert(),B.matrix.multiply(Y.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(Y.projectionMatrix),B.projectionMatrixInverse.copy(Y.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=xo*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(B){c=B,f!==null&&(f.fixedFoveation=B),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=B)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(w)};let ut=null;function q(B,Y){if(h=Y.getViewerPose(l||r),p=Y,h!==null){const U=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let O=!1;U.length!==w.cameras.length&&(w.cameras.length=0,O=!0);for(let ot=0;ot<U.length;ot++){const gt=U[ot];let kt=null;if(d!==null)kt=d.getViewport(gt);else{const pt=u.getViewSubImage(f,gt);kt=pt.viewport,ot===0&&(t.setRenderTargetTextures(y,pt.colorTexture,f.ignoreDepthValues?void 0:pt.depthStencilTexture),t.setRenderTarget(y))}let tt=b[ot];tt===void 0&&(tt=new on,tt.layers.enable(ot),tt.viewport=new pe,b[ot]=tt),tt.matrix.fromArray(gt.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(gt.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(kt.x,kt.y,kt.width,kt.height),ot===0&&(w.matrix.copy(tt.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),O===!0&&w.cameras.push(tt)}const j=i.enabledFeatures;if(j&&j.includes("depth-sensing")){const ot=u.getDepthInformation(U[0]);ot&&ot.isValid&&ot.texture&&v.init(t,ot,i.renderState)}}for(let U=0;U<x.length;U++){const O=M[U],j=x[U];O!==null&&j!==void 0&&j.update(O,Y,l||r)}ut&&ut(B,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),p=null}const nt=new Dd;nt.setAnimationLoop(q),this.setAnimationLoop=function(B){ut=B},this.dispose=function(){}}}const Ri=new vn,Sv=new re;function bv(s,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Cd(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,y,x,M){m.isMeshBasicMaterial||m.isMeshLambertMaterial?o(g,m):m.isMeshToonMaterial?(o(g,m),u(g,m)):m.isMeshPhongMaterial?(o(g,m),h(g,m)):m.isMeshStandardMaterial?(o(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,M)):m.isMeshMatcapMaterial?(o(g,m),p(g,m)):m.isMeshDepthMaterial?o(g,m):m.isMeshDistanceMaterial?(o(g,m),v(g,m)):m.isMeshNormalMaterial?o(g,m):m.isLineBasicMaterial?(r(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,y,x):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function o(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===He&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===He&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const y=t.get(m),x=y.envMap,M=y.envMapRotation;x&&(g.envMap.value=x,Ri.copy(M),Ri.x*=-1,Ri.y*=-1,Ri.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ri.y*=-1,Ri.z*=-1),g.envMapRotation.value.setFromMatrix4(Sv.makeRotationFromEuler(Ri)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function r(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,y,x){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=x*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,y){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===He&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){const y=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Tv(s,t,e,n){let i={},o={},r=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,x){const M=x.program;n.uniformBlockBinding(y,M)}function l(y,x){let M=i[y.id];M===void 0&&(p(y),M=h(y),i[y.id]=M,y.addEventListener("dispose",g));const E=x.program;n.updateUBOMapping(y,E);const S=t.render.frame;o[y.id]!==S&&(f(y),o[y.id]=S)}function h(y){const x=u();y.__bindingPointIndex=x;const M=s.createBuffer(),E=y.__size,S=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,E,S),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,M),M}function u(){for(let y=0;y<a;y++)if(r.indexOf(y)===-1)return r.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){const x=i[y.id],M=y.uniforms,E=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let S=0,_=M.length;S<_;S++){const T=Array.isArray(M[S])?M[S]:[M[S]];for(let b=0,w=T.length;b<w;b++){const R=T[b];if(d(R,S,b,E)===!0){const L=R.__offset,D=Array.isArray(R.value)?R.value:[R.value];let N=0;for(let k=0;k<D.length;k++){const G=D[k],$=v(G);typeof G=="number"||typeof G=="boolean"?(R.__data[0]=G,s.bufferSubData(s.UNIFORM_BUFFER,L+N,R.__data)):G.isMatrix3?(R.__data[0]=G.elements[0],R.__data[1]=G.elements[1],R.__data[2]=G.elements[2],R.__data[3]=0,R.__data[4]=G.elements[3],R.__data[5]=G.elements[4],R.__data[6]=G.elements[5],R.__data[7]=0,R.__data[8]=G.elements[6],R.__data[9]=G.elements[7],R.__data[10]=G.elements[8],R.__data[11]=0):(G.toArray(R.__data,N),N+=$.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,L,R.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(y,x,M,E){const S=y.value,_=x+"_"+M;if(E[_]===void 0)return typeof S=="number"||typeof S=="boolean"?E[_]=S:E[_]=S.clone(),!0;{const T=E[_];if(typeof S=="number"||typeof S=="boolean"){if(T!==S)return E[_]=S,!0}else if(T.equals(S)===!1)return T.copy(S),!0}return!1}function p(y){const x=y.uniforms;let M=0;const E=16;for(let _=0,T=x.length;_<T;_++){const b=Array.isArray(x[_])?x[_]:[x[_]];for(let w=0,R=b.length;w<R;w++){const L=b[w],D=Array.isArray(L.value)?L.value:[L.value];for(let N=0,k=D.length;N<k;N++){const G=D[N],$=v(G),X=M%E,it=X%$.boundary,et=X+it;M+=it,et!==0&&E-et<$.storage&&(M+=E-et),L.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=M,M+=$.storage}}}const S=M%E;return S>0&&(M+=E-S),y.__size=M,y.__cache={},this}function v(y){const x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function g(y){const x=y.target;x.removeEventListener("dispose",g);const M=r.indexOf(x.__bindingPointIndex);r.splice(M,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete o[x.id]}function m(){for(const y in i)s.deleteBuffer(i[y]);r=[],i={},o={}}return{bind:c,update:l,dispose:m}}class Ev{constructor(t={}){const{canvas:e=vp(),context:n=null,depth:i=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=r;const p=new Uint32Array(4),v=new Int32Array(4);let g=null,m=null;const y=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=qt,this.toneMapping=mi,this.toneMappingExposure=1;const M=this;let E=!1,S=0,_=0,T=null,b=-1,w=null;const R=new pe,L=new pe;let D=null;const N=new xt(0);let k=0,G=e.width,$=e.height,X=1,it=null,et=null;const ut=new pe(0,0,G,$),q=new pe(0,0,G,$);let nt=!1;const B=new _l;let Y=!1,U=!1;const O=new re,j=new re,ot=new A,gt=new pe,kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let tt=!1;function pt(){return T===null?X:1}let F=n;function It(I,H){return e.getContext(I,H)}try{const I={alpha:!0,depth:i,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${sl}`),e.addEventListener("webglcontextlost",ht,!1),e.addEventListener("webglcontextrestored",Ct,!1),e.addEventListener("webglcontextcreationerror",Et,!1),F===null){const H="webgl2";if(F=It(H,I),F===null)throw It(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let ft,Rt,yt,Ht,Tt,z,P,Z,st,dt,rt,zt,_t,Pt,ee,mt,Lt,Xt,Yt,Dt,oe,Jt,ge,V;function wt(){ft=new Ig(F),ft.init(),Jt=new gv(F,ft),Rt=new Tg(F,ft,t,Jt),yt=new fv(F,ft),Rt.reverseDepthBuffer&&f&&yt.buffers.depth.setReversed(!0),Ht=new zg(F),Tt=new J1,z=new mv(F,ft,yt,Tt,Rt,Jt,Ht),P=new Ag(M),Z=new Pg(M),st=new Gp(F),ge=new Sg(F,st),dt=new Lg(F,st,Ht,ge),rt=new Ug(F,dt,st,Ht),Yt=new Ng(F,Rt,z),mt=new Eg(Tt),zt=new K1(M,P,Z,ft,Rt,ge,mt),_t=new bv(M,Tt),Pt=new tv,ee=new rv(ft),Xt=new wg(M,P,Z,yt,rt,d,c),Lt=new uv(M,rt,Rt),V=new Tv(F,Ht,Rt,yt),Dt=new bg(F,ft,Ht),oe=new Dg(F,ft,Ht),Ht.programs=zt.programs,M.capabilities=Rt,M.extensions=ft,M.properties=Tt,M.renderLists=Pt,M.shadowMap=Lt,M.state=yt,M.info=Ht}wt();const Q=new wv(M,F);this.xr=Q,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const I=ft.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){const I=ft.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(I){I!==void 0&&(X=I,this.setSize(G,$,!1))},this.getSize=function(I){return I.set(G,$)},this.setSize=function(I,H,K=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=I,$=H,e.width=Math.floor(I*X),e.height=Math.floor(H*X),K===!0&&(e.style.width=I+"px",e.style.height=H+"px"),this.setViewport(0,0,I,H)},this.getDrawingBufferSize=function(I){return I.set(G*X,$*X).floor()},this.setDrawingBufferSize=function(I,H,K){G=I,$=H,X=K,e.width=Math.floor(I*K),e.height=Math.floor(H*K),this.setViewport(0,0,I,H)},this.getCurrentViewport=function(I){return I.copy(R)},this.getViewport=function(I){return I.copy(ut)},this.setViewport=function(I,H,K,J){I.isVector4?ut.set(I.x,I.y,I.z,I.w):ut.set(I,H,K,J),yt.viewport(R.copy(ut).multiplyScalar(X).round())},this.getScissor=function(I){return I.copy(q)},this.setScissor=function(I,H,K,J){I.isVector4?q.set(I.x,I.y,I.z,I.w):q.set(I,H,K,J),yt.scissor(L.copy(q).multiplyScalar(X).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(I){yt.setScissorTest(nt=I)},this.setOpaqueSort=function(I){it=I},this.setTransparentSort=function(I){et=I},this.getClearColor=function(I){return I.copy(Xt.getClearColor())},this.setClearColor=function(){Xt.setClearColor.apply(Xt,arguments)},this.getClearAlpha=function(){return Xt.getClearAlpha()},this.setClearAlpha=function(){Xt.setClearAlpha.apply(Xt,arguments)},this.clear=function(I=!0,H=!0,K=!0){let J=0;if(I){let W=!1;if(T!==null){const vt=T.texture.format;W=vt===vl||vt===gl||vt===ml}if(W){const vt=T.texture.type,At=vt===On||vt===qi||vt===vo||vt===Ds||vt===dl||vt===fl,Ut=Xt.getClearColor(),Ft=Xt.getClearAlpha(),jt=Ut.r,Zt=Ut.g,Ot=Ut.b;At?(p[0]=jt,p[1]=Zt,p[2]=Ot,p[3]=Ft,F.clearBufferuiv(F.COLOR,0,p)):(v[0]=jt,v[1]=Zt,v[2]=Ot,v[3]=Ft,F.clearBufferiv(F.COLOR,0,v))}else J|=F.COLOR_BUFFER_BIT}H&&(J|=F.DEPTH_BUFFER_BIT),K&&(J|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ht,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),Pt.dispose(),ee.dispose(),Tt.dispose(),P.dispose(),Z.dispose(),rt.dispose(),ge.dispose(),V.dispose(),zt.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",Hl),Q.removeEventListener("sessionend",Wl),Si.stop()};function ht(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Ct(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const I=Ht.autoReset,H=Lt.enabled,K=Lt.autoUpdate,J=Lt.needsUpdate,W=Lt.type;wt(),Ht.autoReset=I,Lt.enabled=H,Lt.autoUpdate=K,Lt.needsUpdate=J,Lt.type=W}function Et(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function $t(I){const H=I.target;H.removeEventListener("dispose",$t),Te(H)}function Te(I){Oe(I),Tt.remove(I)}function Oe(I){const H=Tt.get(I).programs;H!==void 0&&(H.forEach(function(K){zt.releaseProgram(K)}),I.isShaderMaterial&&zt.releaseShaderCache(I))}this.renderBufferDirect=function(I,H,K,J,W,vt){H===null&&(H=kt);const At=W.isMesh&&W.matrixWorld.determinant()<0,Ut=gf(I,H,K,J,W);yt.setMaterial(J,At);let Ft=K.index,jt=1;if(J.wireframe===!0){if(Ft=dt.getWireframeAttribute(K),Ft===void 0)return;jt=2}const Zt=K.drawRange,Ot=K.attributes.position;let ae=Zt.start*jt,ve=(Zt.start+Zt.count)*jt;vt!==null&&(ae=Math.max(ae,vt.start*jt),ve=Math.min(ve,(vt.start+vt.count)*jt)),Ft!==null?(ae=Math.max(ae,0),ve=Math.min(ve,Ft.count)):Ot!=null&&(ae=Math.max(ae,0),ve=Math.min(ve,Ot.count));const xe=ve-ae;if(xe<0||xe===1/0)return;ge.setup(W,J,Ut,K,Ft);let Ye,ce=Dt;if(Ft!==null&&(Ye=st.get(Ft),ce=oe,ce.setIndex(Ye)),W.isMesh)J.wireframe===!0?(yt.setLineWidth(J.wireframeLinewidth*pt()),ce.setMode(F.LINES)):ce.setMode(F.TRIANGLES);else if(W.isLine){let Gt=J.linewidth;Gt===void 0&&(Gt=1),yt.setLineWidth(Gt*pt()),W.isLineSegments?ce.setMode(F.LINES):W.isLineLoop?ce.setMode(F.LINE_LOOP):ce.setMode(F.LINE_STRIP)}else W.isPoints?ce.setMode(F.POINTS):W.isSprite&&ce.setMode(F.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)ce.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(ft.get("WEBGL_multi_draw"))ce.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const Gt=W._multiDrawStarts,Vn=W._multiDrawCounts,le=W._multiDrawCount,yn=Ft?st.get(Ft).bytesPerElement:1,Zi=Tt.get(J).currentProgram.getUniforms();for(let Ke=0;Ke<le;Ke++)Zi.setValue(F,"_gl_DrawID",Ke),ce.render(Gt[Ke]/yn,Vn[Ke])}else if(W.isInstancedMesh)ce.renderInstances(ae,xe,W.count);else if(K.isInstancedBufferGeometry){const Gt=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Vn=Math.min(K.instanceCount,Gt);ce.renderInstances(ae,xe,Vn)}else ce.render(ae,xe)};function ue(I,H,K){I.transparent===!0&&I.side===Nt&&I.forceSinglePass===!1?(I.side=He,I.needsUpdate=!0,Ao(I,H,K),I.side=xi,I.needsUpdate=!0,Ao(I,H,K),I.side=Nt):Ao(I,H,K)}this.compile=function(I,H,K=null){K===null&&(K=I),m=ee.get(K),m.init(H),x.push(m),K.traverseVisible(function(W){W.isLight&&W.layers.test(H.layers)&&(m.pushLight(W),W.castShadow&&m.pushShadow(W))}),I!==K&&I.traverseVisible(function(W){W.isLight&&W.layers.test(H.layers)&&(m.pushLight(W),W.castShadow&&m.pushShadow(W))}),m.setupLights();const J=new Set;return I.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const vt=W.material;if(vt)if(Array.isArray(vt))for(let At=0;At<vt.length;At++){const Ut=vt[At];ue(Ut,K,W),J.add(Ut)}else ue(vt,K,W),J.add(vt)}),x.pop(),m=null,J},this.compileAsync=function(I,H,K=null){const J=this.compile(I,H,K);return new Promise(W=>{function vt(){if(J.forEach(function(At){Tt.get(At).currentProgram.isReady()&&J.delete(At)}),J.size===0){W(I);return}setTimeout(vt,10)}ft.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let xn=null;function Gn(I){xn&&xn(I)}function Hl(){Si.stop()}function Wl(){Si.start()}const Si=new Dd;Si.setAnimationLoop(Gn),typeof self<"u"&&Si.setContext(self),this.setAnimationLoop=function(I){xn=I,Q.setAnimationLoop(I),I===null?Si.stop():Si.start()},Q.addEventListener("sessionstart",Hl),Q.addEventListener("sessionend",Wl),this.render=function(I,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(H),H=Q.getCamera()),I.isScene===!0&&I.onBeforeRender(M,I,H,T),m=ee.get(I,x.length),m.init(H),x.push(m),j.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),B.setFromProjectionMatrix(j),U=this.localClippingEnabled,Y=mt.init(this.clippingPlanes,U),g=Pt.get(I,y.length),g.init(),y.push(g),Q.enabled===!0&&Q.isPresenting===!0){const vt=M.xr.getDepthSensingMesh();vt!==null&&sa(vt,H,-1/0,M.sortObjects)}sa(I,H,0,M.sortObjects),g.finish(),M.sortObjects===!0&&g.sort(it,et),tt=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,tt&&Xt.addToRenderList(g,I),this.info.render.frame++,Y===!0&&mt.beginShadows();const K=m.state.shadowsArray;Lt.render(K,I,H),Y===!0&&mt.endShadows(),this.info.autoReset===!0&&this.info.reset();const J=g.opaque,W=g.transmissive;if(m.setupLights(),H.isArrayCamera){const vt=H.cameras;if(W.length>0)for(let At=0,Ut=vt.length;At<Ut;At++){const Ft=vt[At];ql(J,W,I,Ft)}tt&&Xt.render(I);for(let At=0,Ut=vt.length;At<Ut;At++){const Ft=vt[At];Xl(g,I,Ft,Ft.viewport)}}else W.length>0&&ql(J,W,I,H),tt&&Xt.render(I),Xl(g,I,H);T!==null&&(z.updateMultisampleRenderTarget(T),z.updateRenderTargetMipmap(T)),I.isScene===!0&&I.onAfterRender(M,I,H),ge.resetDefaultState(),b=-1,w=null,x.pop(),x.length>0?(m=x[x.length-1],Y===!0&&mt.setGlobalState(M.clippingPlanes,m.state.camera)):m=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function sa(I,H,K,J){if(I.visible===!1)return;if(I.layers.test(H.layers)){if(I.isGroup)K=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(H);else if(I.isLight)m.pushLight(I),I.castShadow&&m.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||B.intersectsSprite(I)){J&&gt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(j);const At=rt.update(I),Ut=I.material;Ut.visible&&g.push(I,At,Ut,K,gt.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||B.intersectsObject(I))){const At=rt.update(I),Ut=I.material;if(J&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),gt.copy(I.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),gt.copy(At.boundingSphere.center)),gt.applyMatrix4(I.matrixWorld).applyMatrix4(j)),Array.isArray(Ut)){const Ft=At.groups;for(let jt=0,Zt=Ft.length;jt<Zt;jt++){const Ot=Ft[jt],ae=Ut[Ot.materialIndex];ae&&ae.visible&&g.push(I,At,ae,K,gt.z,Ot)}}else Ut.visible&&g.push(I,At,Ut,K,gt.z,null)}}const vt=I.children;for(let At=0,Ut=vt.length;At<Ut;At++)sa(vt[At],H,K,J)}function Xl(I,H,K,J){const W=I.opaque,vt=I.transmissive,At=I.transparent;m.setupLightsView(K),Y===!0&&mt.setGlobalState(M.clippingPlanes,K),J&&yt.viewport(R.copy(J)),W.length>0&&Eo(W,H,K),vt.length>0&&Eo(vt,H,K),At.length>0&&Eo(At,H,K),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function ql(I,H,K,J){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[J.id]===void 0&&(m.state.transmissionRenderTarget[J.id]=new Ze(1,1,{generateMipmaps:!0,type:ft.has("EXT_color_buffer_half_float")||ft.has("EXT_color_buffer_float")?gn:On,minFilter:Hi,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:se.workingColorSpace}));const vt=m.state.transmissionRenderTarget[J.id],At=J.viewport||R;vt.setSize(At.z,At.w);const Ut=M.getRenderTarget();M.setRenderTarget(vt),M.getClearColor(N),k=M.getClearAlpha(),k<1&&M.setClearColor(16777215,.5),M.clear(),tt&&Xt.render(K);const Ft=M.toneMapping;M.toneMapping=mi;const jt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),m.setupLightsView(J),Y===!0&&mt.setGlobalState(M.clippingPlanes,J),Eo(I,K,J),z.updateMultisampleRenderTarget(vt),z.updateRenderTargetMipmap(vt),ft.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let Ot=0,ae=H.length;Ot<ae;Ot++){const ve=H[Ot],xe=ve.object,Ye=ve.geometry,ce=ve.material,Gt=ve.group;if(ce.side===Nt&&xe.layers.test(J.layers)){const Vn=ce.side;ce.side=He,ce.needsUpdate=!0,Yl(xe,K,J,Ye,ce,Gt),ce.side=Vn,ce.needsUpdate=!0,Zt=!0}}Zt===!0&&(z.updateMultisampleRenderTarget(vt),z.updateRenderTargetMipmap(vt))}M.setRenderTarget(Ut),M.setClearColor(N,k),jt!==void 0&&(J.viewport=jt),M.toneMapping=Ft}function Eo(I,H,K){const J=H.isScene===!0?H.overrideMaterial:null;for(let W=0,vt=I.length;W<vt;W++){const At=I[W],Ut=At.object,Ft=At.geometry,jt=J===null?At.material:J,Zt=At.group;Ut.layers.test(K.layers)&&Yl(Ut,H,K,Ft,jt,Zt)}}function Yl(I,H,K,J,W,vt){I.onBeforeRender(M,H,K,J,W,vt),I.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),W.onBeforeRender(M,H,K,J,I,vt),W.transparent===!0&&W.side===Nt&&W.forceSinglePass===!1?(W.side=He,W.needsUpdate=!0,M.renderBufferDirect(K,H,J,W,I,vt),W.side=xi,W.needsUpdate=!0,M.renderBufferDirect(K,H,J,W,I,vt),W.side=Nt):M.renderBufferDirect(K,H,J,W,I,vt),I.onAfterRender(M,H,K,J,W,vt)}function Ao(I,H,K){H.isScene!==!0&&(H=kt);const J=Tt.get(I),W=m.state.lights,vt=m.state.shadowsArray,At=W.state.version,Ut=zt.getParameters(I,W.state,vt,H,K),Ft=zt.getProgramCacheKey(Ut);let jt=J.programs;J.environment=I.isMeshStandardMaterial?H.environment:null,J.fog=H.fog,J.envMap=(I.isMeshStandardMaterial?Z:P).get(I.envMap||J.environment),J.envMapRotation=J.environment!==null&&I.envMap===null?H.environmentRotation:I.envMapRotation,jt===void 0&&(I.addEventListener("dispose",$t),jt=new Map,J.programs=jt);let Zt=jt.get(Ft);if(Zt!==void 0){if(J.currentProgram===Zt&&J.lightsStateVersion===At)return $l(I,Ut),Zt}else Ut.uniforms=zt.getUniforms(I),I.onBeforeCompile(Ut,M),Zt=zt.acquireProgram(Ut,Ft),jt.set(Ft,Zt),J.uniforms=Ut.uniforms;const Ot=J.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Ot.clippingPlanes=mt.uniform),$l(I,Ut),J.needsLights=xf(I),J.lightsStateVersion=At,J.needsLights&&(Ot.ambientLightColor.value=W.state.ambient,Ot.lightProbe.value=W.state.probe,Ot.directionalLights.value=W.state.directional,Ot.directionalLightShadows.value=W.state.directionalShadow,Ot.spotLights.value=W.state.spot,Ot.spotLightShadows.value=W.state.spotShadow,Ot.rectAreaLights.value=W.state.rectArea,Ot.ltc_1.value=W.state.rectAreaLTC1,Ot.ltc_2.value=W.state.rectAreaLTC2,Ot.pointLights.value=W.state.point,Ot.pointLightShadows.value=W.state.pointShadow,Ot.hemisphereLights.value=W.state.hemi,Ot.directionalShadowMap.value=W.state.directionalShadowMap,Ot.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ot.spotShadowMap.value=W.state.spotShadowMap,Ot.spotLightMatrix.value=W.state.spotLightMatrix,Ot.spotLightMap.value=W.state.spotLightMap,Ot.pointShadowMap.value=W.state.pointShadowMap,Ot.pointShadowMatrix.value=W.state.pointShadowMatrix),J.currentProgram=Zt,J.uniformsList=null,Zt}function jl(I){if(I.uniformsList===null){const H=I.currentProgram.getUniforms();I.uniformsList=Dr.seqWithValue(H.seq,I.uniforms)}return I.uniformsList}function $l(I,H){const K=Tt.get(I);K.outputColorSpace=H.outputColorSpace,K.batching=H.batching,K.batchingColor=H.batchingColor,K.instancing=H.instancing,K.instancingColor=H.instancingColor,K.instancingMorph=H.instancingMorph,K.skinning=H.skinning,K.morphTargets=H.morphTargets,K.morphNormals=H.morphNormals,K.morphColors=H.morphColors,K.morphTargetsCount=H.morphTargetsCount,K.numClippingPlanes=H.numClippingPlanes,K.numIntersection=H.numClipIntersection,K.vertexAlphas=H.vertexAlphas,K.vertexTangents=H.vertexTangents,K.toneMapping=H.toneMapping}function gf(I,H,K,J,W){H.isScene!==!0&&(H=kt),z.resetTextureUnits();const vt=H.fog,At=J.isMeshStandardMaterial?H.environment:null,Ut=T===null?M.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Fs,Ft=(J.isMeshStandardMaterial?Z:P).get(J.envMap||At),jt=J.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Zt=!!K.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Ot=!!K.morphAttributes.position,ae=!!K.morphAttributes.normal,ve=!!K.morphAttributes.color;let xe=mi;J.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(xe=M.toneMapping);const Ye=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,ce=Ye!==void 0?Ye.length:0,Gt=Tt.get(J),Vn=m.state.lights;if(Y===!0&&(U===!0||I!==w)){const ln=I===w&&J.id===b;mt.setState(J,I,ln)}let le=!1;J.version===Gt.__version?(Gt.needsLights&&Gt.lightsStateVersion!==Vn.state.version||Gt.outputColorSpace!==Ut||W.isBatchedMesh&&Gt.batching===!1||!W.isBatchedMesh&&Gt.batching===!0||W.isBatchedMesh&&Gt.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Gt.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Gt.instancing===!1||!W.isInstancedMesh&&Gt.instancing===!0||W.isSkinnedMesh&&Gt.skinning===!1||!W.isSkinnedMesh&&Gt.skinning===!0||W.isInstancedMesh&&Gt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Gt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Gt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Gt.instancingMorph===!1&&W.morphTexture!==null||Gt.envMap!==Ft||J.fog===!0&&Gt.fog!==vt||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==mt.numPlanes||Gt.numIntersection!==mt.numIntersection)||Gt.vertexAlphas!==jt||Gt.vertexTangents!==Zt||Gt.morphTargets!==Ot||Gt.morphNormals!==ae||Gt.morphColors!==ve||Gt.toneMapping!==xe||Gt.morphTargetsCount!==ce)&&(le=!0):(le=!0,Gt.__version=J.version);let yn=Gt.currentProgram;le===!0&&(yn=Ao(J,H,W));let Zi=!1,Ke=!1,Vs=!1;const ye=yn.getUniforms(),En=Gt.uniforms;if(yt.useProgram(yn.program)&&(Zi=!0,Ke=!0,Vs=!0),J.id!==b&&(b=J.id,Ke=!0),Zi||w!==I){yt.buffers.depth.getReversed()?(O.copy(I.projectionMatrix),yp(O),Mp(O),ye.setValue(F,"projectionMatrix",O)):ye.setValue(F,"projectionMatrix",I.projectionMatrix),ye.setValue(F,"viewMatrix",I.matrixWorldInverse);const ii=ye.map.cameraPosition;ii!==void 0&&ii.setValue(F,ot.setFromMatrixPosition(I.matrixWorld)),Rt.logarithmicDepthBuffer&&ye.setValue(F,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&ye.setValue(F,"isOrthographic",I.isOrthographicCamera===!0),w!==I&&(w=I,Ke=!0,Vs=!0)}if(W.isSkinnedMesh){ye.setOptional(F,W,"bindMatrix"),ye.setOptional(F,W,"bindMatrixInverse");const ln=W.skeleton;ln&&(ln.boneTexture===null&&ln.computeBoneTexture(),ye.setValue(F,"boneTexture",ln.boneTexture,z))}W.isBatchedMesh&&(ye.setOptional(F,W,"batchingTexture"),ye.setValue(F,"batchingTexture",W._matricesTexture,z),ye.setOptional(F,W,"batchingIdTexture"),ye.setValue(F,"batchingIdTexture",W._indirectTexture,z),ye.setOptional(F,W,"batchingColorTexture"),W._colorsTexture!==null&&ye.setValue(F,"batchingColorTexture",W._colorsTexture,z));const Hs=K.morphAttributes;if((Hs.position!==void 0||Hs.normal!==void 0||Hs.color!==void 0)&&Yt.update(W,K,yn),(Ke||Gt.receiveShadow!==W.receiveShadow)&&(Gt.receiveShadow=W.receiveShadow,ye.setValue(F,"receiveShadow",W.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(En.envMap.value=Ft,En.flipEnvMap.value=Ft.isCubeTexture&&Ft.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&H.environment!==null&&(En.envMapIntensity.value=H.environmentIntensity),Ke&&(ye.setValue(F,"toneMappingExposure",M.toneMappingExposure),Gt.needsLights&&vf(En,Vs),vt&&J.fog===!0&&_t.refreshFogUniforms(En,vt),_t.refreshMaterialUniforms(En,J,X,$,m.state.transmissionRenderTarget[I.id]),Dr.upload(F,jl(Gt),En,z)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Dr.upload(F,jl(Gt),En,z),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&ye.setValue(F,"center",W.center),ye.setValue(F,"modelViewMatrix",W.modelViewMatrix),ye.setValue(F,"normalMatrix",W.normalMatrix),ye.setValue(F,"modelMatrix",W.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){const ln=J.uniformsGroups;for(let ii=0,si=ln.length;ii<si;ii++){const Zl=ln[ii];V.update(Zl,yn),V.bind(Zl,yn)}}return yn}function vf(I,H){I.ambientLightColor.needsUpdate=H,I.lightProbe.needsUpdate=H,I.directionalLights.needsUpdate=H,I.directionalLightShadows.needsUpdate=H,I.pointLights.needsUpdate=H,I.pointLightShadows.needsUpdate=H,I.spotLights.needsUpdate=H,I.spotLightShadows.needsUpdate=H,I.rectAreaLights.needsUpdate=H,I.hemisphereLights.needsUpdate=H}function xf(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return _},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(I,H,K){Tt.get(I.texture).__webglTexture=H,Tt.get(I.depthTexture).__webglTexture=K;const J=Tt.get(I);J.__hasExternalTextures=!0,J.__autoAllocateDepthBuffer=K===void 0,J.__autoAllocateDepthBuffer||ft.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),J.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(I,H){const K=Tt.get(I);K.__webglFramebuffer=H,K.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(I,H=0,K=0){T=I,S=H,_=K;let J=!0,W=null,vt=!1,At=!1;if(I){const Ft=Tt.get(I);if(Ft.__useDefaultFramebuffer!==void 0)yt.bindFramebuffer(F.FRAMEBUFFER,null),J=!1;else if(Ft.__webglFramebuffer===void 0)z.setupRenderTarget(I);else if(Ft.__hasExternalTextures)z.rebindTextures(I,Tt.get(I.texture).__webglTexture,Tt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){const Ot=I.depthTexture;if(Ft.__boundDepthTexture!==Ot){if(Ot!==null&&Tt.has(Ot)&&(I.width!==Ot.image.width||I.height!==Ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");z.setupDepthRenderbuffer(I)}}const jt=I.texture;(jt.isData3DTexture||jt.isDataArrayTexture||jt.isCompressedArrayTexture)&&(At=!0);const Zt=Tt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Zt[H])?W=Zt[H][K]:W=Zt[H],vt=!0):I.samples>0&&z.useMultisampledRTT(I)===!1?W=Tt.get(I).__webglMultisampledFramebuffer:Array.isArray(Zt)?W=Zt[K]:W=Zt,R.copy(I.viewport),L.copy(I.scissor),D=I.scissorTest}else R.copy(ut).multiplyScalar(X).floor(),L.copy(q).multiplyScalar(X).floor(),D=nt;if(yt.bindFramebuffer(F.FRAMEBUFFER,W)&&J&&yt.drawBuffers(I,W),yt.viewport(R),yt.scissor(L),yt.setScissorTest(D),vt){const Ft=Tt.get(I.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ft.__webglTexture,K)}else if(At){const Ft=Tt.get(I.texture),jt=H||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ft.__webglTexture,K||0,jt)}b=-1},this.readRenderTargetPixels=function(I,H,K,J,W,vt,At){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=Tt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&At!==void 0&&(Ut=Ut[At]),Ut){yt.bindFramebuffer(F.FRAMEBUFFER,Ut);try{const Ft=I.texture,jt=Ft.format,Zt=Ft.type;if(!Rt.textureFormatReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Rt.textureTypeReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=I.width-J&&K>=0&&K<=I.height-W&&F.readPixels(H,K,J,W,Jt.convert(jt),Jt.convert(Zt),vt)}finally{const Ft=T!==null?Tt.get(T).__webglFramebuffer:null;yt.bindFramebuffer(F.FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(I,H,K,J,W,vt,At){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=Tt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&At!==void 0&&(Ut=Ut[At]),Ut){const Ft=I.texture,jt=Ft.format,Zt=Ft.type;if(!Rt.textureFormatReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Rt.textureTypeReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=I.width-J&&K>=0&&K<=I.height-W){yt.bindFramebuffer(F.FRAMEBUFFER,Ut);const Ot=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Ot),F.bufferData(F.PIXEL_PACK_BUFFER,vt.byteLength,F.STREAM_READ),F.readPixels(H,K,J,W,Jt.convert(jt),Jt.convert(Zt),0);const ae=T!==null?Tt.get(T).__webglFramebuffer:null;yt.bindFramebuffer(F.FRAMEBUFFER,ae);const ve=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await xp(F,ve,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Ot),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,vt),F.deleteBuffer(Ot),F.deleteSync(ve),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,H=null,K=0){I.isTexture!==!0&&(ao("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,I=arguments[1]);const J=Math.pow(2,-K),W=Math.floor(I.image.width*J),vt=Math.floor(I.image.height*J),At=H!==null?H.x:0,Ut=H!==null?H.y:0;z.setTexture2D(I,0),F.copyTexSubImage2D(F.TEXTURE_2D,K,0,0,At,Ut,W,vt),yt.unbindTexture()},this.copyTextureToTexture=function(I,H,K=null,J=null,W=0){I.isTexture!==!0&&(ao("WebGLRenderer: copyTextureToTexture function signature has changed."),J=arguments[0]||null,I=arguments[1],H=arguments[2],W=arguments[3]||0,K=null);let vt,At,Ut,Ft,jt,Zt,Ot,ae,ve;const xe=I.isCompressedTexture?I.mipmaps[W]:I.image;K!==null?(vt=K.max.x-K.min.x,At=K.max.y-K.min.y,Ut=K.isBox3?K.max.z-K.min.z:1,Ft=K.min.x,jt=K.min.y,Zt=K.isBox3?K.min.z:0):(vt=xe.width,At=xe.height,Ut=xe.depth||1,Ft=0,jt=0,Zt=0),J!==null?(Ot=J.x,ae=J.y,ve=J.z):(Ot=0,ae=0,ve=0);const Ye=Jt.convert(H.format),ce=Jt.convert(H.type);let Gt;H.isData3DTexture?(z.setTexture3D(H,0),Gt=F.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(z.setTexture2DArray(H,0),Gt=F.TEXTURE_2D_ARRAY):(z.setTexture2D(H,0),Gt=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,H.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,H.unpackAlignment);const Vn=F.getParameter(F.UNPACK_ROW_LENGTH),le=F.getParameter(F.UNPACK_IMAGE_HEIGHT),yn=F.getParameter(F.UNPACK_SKIP_PIXELS),Zi=F.getParameter(F.UNPACK_SKIP_ROWS),Ke=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,xe.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,xe.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Ft),F.pixelStorei(F.UNPACK_SKIP_ROWS,jt),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Zt);const Vs=I.isDataArrayTexture||I.isData3DTexture,ye=H.isDataArrayTexture||H.isData3DTexture;if(I.isRenderTargetTexture||I.isDepthTexture){const En=Tt.get(I),Hs=Tt.get(H),ln=Tt.get(En.__renderTarget),ii=Tt.get(Hs.__renderTarget);yt.bindFramebuffer(F.READ_FRAMEBUFFER,ln.__webglFramebuffer),yt.bindFramebuffer(F.DRAW_FRAMEBUFFER,ii.__webglFramebuffer);for(let si=0;si<Ut;si++)Vs&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Tt.get(I).__webglTexture,W,Zt+si),I.isDepthTexture?(ye&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Tt.get(H).__webglTexture,W,ve+si),F.blitFramebuffer(Ft,jt,vt,At,Ot,ae,vt,At,F.DEPTH_BUFFER_BIT,F.NEAREST)):ye?F.copyTexSubImage3D(Gt,W,Ot,ae,ve+si,Ft,jt,vt,At):F.copyTexSubImage2D(Gt,W,Ot,ae,ve+si,Ft,jt,vt,At);yt.bindFramebuffer(F.READ_FRAMEBUFFER,null),yt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ye?I.isDataTexture||I.isData3DTexture?F.texSubImage3D(Gt,W,Ot,ae,ve,vt,At,Ut,Ye,ce,xe.data):H.isCompressedArrayTexture?F.compressedTexSubImage3D(Gt,W,Ot,ae,ve,vt,At,Ut,Ye,xe.data):F.texSubImage3D(Gt,W,Ot,ae,ve,vt,At,Ut,Ye,ce,xe):I.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,W,Ot,ae,vt,At,Ye,ce,xe.data):I.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,W,Ot,ae,xe.width,xe.height,Ye,xe.data):F.texSubImage2D(F.TEXTURE_2D,W,Ot,ae,vt,At,Ye,ce,xe);F.pixelStorei(F.UNPACK_ROW_LENGTH,Vn),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,le),F.pixelStorei(F.UNPACK_SKIP_PIXELS,yn),F.pixelStorei(F.UNPACK_SKIP_ROWS,Zi),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Ke),W===0&&H.generateMipmaps&&F.generateMipmap(Gt),yt.unbindTexture()},this.copyTextureToTexture3D=function(I,H,K=null,J=null,W=0){return I.isTexture!==!0&&(ao("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,J=arguments[1]||null,I=arguments[2],H=arguments[3],W=arguments[4]||0),ao('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(I,H,K,J,W)},this.initRenderTarget=function(I){Tt.get(I).__webglFramebuffer===void 0&&z.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?z.setTextureCube(I,0):I.isData3DTexture?z.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?z.setTexture2DArray(I,0):z.setTexture2D(I,0),yt.unbindTexture()},this.resetState=function(){S=0,_=0,T=null,yt.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}}class Sl{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new xt(t),this.near=e,this.far=n}clone(){return new Sl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class bl extends me{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Av{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Hc,this.updateRanges=[],this.version=0,this.uuid=zn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,o=this.stride;i<o;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const We=new A;class Vr{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=bn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=de(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=bn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=bn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=bn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=bn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array),i=de(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array),i=de(i,this.array),o=de(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[i+o])}return new Ee(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Vr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[i+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Jn extends ni{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new xt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let us;const js=new A,ds=new A,fs=new A,ps=new at,$s=new at,Bd=new re,$o=new A,Zs=new A,Zo=new A,Yh=new at,Da=new at,jh=new at;class Dn extends me{constructor(t=new Jn){if(super(),this.isSprite=!0,this.type="Sprite",us===void 0){us=new Wt;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Av(e,5);us.setIndex([0,1,2,0,2,3]),us.setAttribute("position",new Vr(n,3,0,!1)),us.setAttribute("uv",new Vr(n,2,3,!1))}this.geometry=us,this.material=t,this.center=new at(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ds.setFromMatrixScale(this.matrixWorld),Bd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),fs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ds.multiplyScalar(-fs.z);const n=this.material.rotation;let i,o;n!==0&&(o=Math.cos(n),i=Math.sin(n));const r=this.center;Ko($o.set(-.5,-.5,0),fs,r,ds,i,o),Ko(Zs.set(.5,-.5,0),fs,r,ds,i,o),Ko(Zo.set(.5,.5,0),fs,r,ds,i,o),Yh.set(0,0),Da.set(1,0),jh.set(1,1);let a=t.ray.intersectTriangle($o,Zs,Zo,!1,js);if(a===null&&(Ko(Zs.set(-.5,.5,0),fs,r,ds,i,o),Da.set(0,1),a=t.ray.intersectTriangle($o,Zo,Zs,!1,js),a===null))return;const c=t.ray.origin.distanceTo(js);c<t.near||c>t.far||e.push({distance:c,point:js.clone(),uv:rn.getInterpolation(js,$o,Zs,Zo,Yh,Da,jh,new at),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Ko(s,t,e,n,i,o){ps.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?($s.x=o*ps.x-i*ps.y,$s.y=i*ps.x+o*ps.y):$s.copy(ps),s.copy(t),s.x+=$s.x,s.y+=$s.y,s.applyMatrix4(Bd)}class Cv extends Le{constructor(t=null,e=1,n=1,i,o,r,a,c,l=cn,h=cn,u,f){super(null,r,a,c,l,h,i,o,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class $h extends Ee{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ms=new re,Zh=new re,Jo=[],Kh=new $i,Rv=new re,Ks=new lt,Js=new _i;class Nn extends lt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new $h(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Rv)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new $i),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ms),Kh.copy(t.boundingBox).applyMatrix4(ms),this.boundingBox.union(Kh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new _i),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ms),Js.copy(t.boundingSphere).applyMatrix4(ms),this.boundingSphere.union(Js)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,o=n.length+1,r=t*o+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(Ks.geometry=this.geometry,Ks.material=this.material,Ks.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Js.copy(this.boundingSphere),Js.applyMatrix4(n),t.ray.intersectsSphere(Js)!==!1))for(let o=0;o<i;o++){this.getMatrixAt(o,ms),Zh.multiplyMatrices(n,ms),Ks.matrixWorld=Zh,Ks.raycast(t,Jo);for(let r=0,a=Jo.length;r<a;r++){const c=Jo[r];c.instanceId=o,c.object=this,e.push(c)}Jo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new $h(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Cv(new Float32Array(i*this.count),i,this.count,pl,Ln));const o=this.morphTexture.source.data.data;let r=0;for(let l=0;l<n.length;l++)r+=n[l];const a=this.geometry.morphTargetsRelative?1:1-r,c=i*t;o[c]=a,o.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Xc extends ni{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new xt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Hr=new A,Wr=new A,Jh=new re,Qs=new Ml,Qo=new _i,za=new A,Qh=new A;class Pv extends me{constructor(t=new Wt,e=new Xc){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,o=e.count;i<o;i++)Hr.fromBufferAttribute(e,i-1),Wr.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Hr.distanceTo(Wr);t.setAttribute("lineDistance",new ct(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,o=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qo.copy(n.boundingSphere),Qo.applyMatrix4(i),Qo.radius+=o,t.ray.intersectsSphere(Qo)===!1)return;Jh.copy(i).invert(),Qs.copy(t.ray).applyMatrix4(Jh);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,r.start),p=Math.min(h.count,r.start+r.count);for(let v=d,g=p-1;v<g;v+=l){const m=h.getX(v),y=h.getX(v+1),x=tr(this,t,Qs,c,m,y);x&&e.push(x)}if(this.isLineLoop){const v=h.getX(p-1),g=h.getX(d),m=tr(this,t,Qs,c,v,g);m&&e.push(m)}}else{const d=Math.max(0,r.start),p=Math.min(f.count,r.start+r.count);for(let v=d,g=p-1;v<g;v+=l){const m=tr(this,t,Qs,c,v,v+1);m&&e.push(m)}if(this.isLineLoop){const v=tr(this,t,Qs,c,p-1,d);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=i.length;o<r;o++){const a=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function tr(s,t,e,n,i,o){const r=s.geometry.attributes.position;if(Hr.fromBufferAttribute(r,i),Wr.fromBufferAttribute(r,o),e.distanceSqToSegment(Hr,Wr,za,Qh)>n)return;za.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(za);if(!(c<t.near||c>t.far))return{distance:c,point:Qh.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const tu=new A,eu=new A;class Na extends Pv{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,o=e.count;i<o;i+=2)tu.fromBufferAttribute(e,i),eu.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+tu.distanceTo(eu);t.setAttribute("lineDistance",new ct(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Iv extends ni{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new xt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const nu=new re,qc=new Ml,er=new _i,nr=new A;class Xr extends me{constructor(t=new Wt,e=new Iv){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,o=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),er.copy(n.boundingSphere),er.applyMatrix4(i),er.radius+=o,t.ray.intersectsSphere(er)===!1)return;nu.copy(i).invert(),qc.copy(t.ray).applyMatrix4(nu);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){const f=Math.max(0,r.start),d=Math.min(l.count,r.start+r.count);for(let p=f,v=d;p<v;p++){const g=l.getX(p);nr.fromBufferAttribute(u,g),iu(nr,g,c,i,t,e,this)}}else{const f=Math.max(0,r.start),d=Math.min(u.count,r.start+r.count);for(let p=f,v=d;p<v;p++)nr.fromBufferAttribute(u,p),iu(nr,p,c,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=i.length;o<r;o++){const a=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function iu(s,t,e,n,i,o,r){const a=qc.distanceSqToPoint(s);if(a<e){const c=new A;qc.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;o.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class ne extends Le{constructor(t,e,n,i,o,r,a,c,l){super(t,e,n,i,o,r,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class kn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),o+=n.distanceTo(i),e.push(o),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const o=n.length;let r;e?r=e:r=t*n[o-1];let a=0,c=o-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-r,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===r)return i/(o-1);const h=n[i],f=n[i+1]-h,d=(r-h)/f;return(i+d)/(o-1)}getTangent(t,e){let i=t-1e-4,o=t+1e-4;i<0&&(i=0),o>1&&(o=1);const r=this.getPoint(i),a=this.getPoint(o),c=e||(r.isVector2?new at:new A);return c.copy(a).sub(r).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new A,i=[],o=[],r=[],a=new A,c=new re;for(let d=0;d<=t;d++){const p=d/t;i[d]=this.getTangentAt(p,new A)}o[0]=new A,r[0]=new A;let l=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),o[0].crossVectors(i[0],a),r[0].crossVectors(i[0],o[0]);for(let d=1;d<=t;d++){if(o[d]=o[d-1].clone(),r[d]=r[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(Ie(i[d-1].dot(i[d]),-1,1));o[d].applyMatrix4(c.makeRotationAxis(a,p))}r[d].crossVectors(i[d],o[d])}if(e===!0){let d=Math.acos(Ie(o[0].dot(o[t]),-1,1));d/=t,i[0].dot(a.crossVectors(o[0],o[t]))>0&&(d=-d);for(let p=1;p<=t;p++)o[p].applyMatrix4(c.makeRotationAxis(i[p],d*p)),r[p].crossVectors(i[p],o[p])}return{tangents:i,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Tl extends kn{constructor(t=0,e=0,n=1,i=1,o=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new at){const n=e,i=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=i;for(;o>i;)o-=i;o<Number.EPSILON&&(r?o=0:o=i),this.aClockwise===!0&&!r&&(o===i?o=-i:o=o-i);const a=this.aStartAngle+t*o;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Lv extends Tl{constructor(t,e,n,i,o,r){super(t,e,n,n,i,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function El(){let s=0,t=0,e=0,n=0;function i(o,r,a,c){s=o,t=a,e=-3*o+3*r-2*a-c,n=2*o-2*r+a+c}return{initCatmullRom:function(o,r,a,c,l){i(r,a,l*(a-o),l*(c-r))},initNonuniformCatmullRom:function(o,r,a,c,l,h,u){let f=(r-o)/l-(a-o)/(l+h)+(a-r)/h,d=(a-r)/h-(c-r)/(h+u)+(c-a)/u;f*=h,d*=h,i(r,a,f,d)},calc:function(o){const r=o*o,a=r*o;return s+t*o+e*r+n*a}}}const ir=new A,Ua=new El,Fa=new El,Oa=new El;class Qr extends kn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new A){const n=e,i=this.points,o=i.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:c===0&&a===o-1&&(a=o-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%o]:(ir.subVectors(i[0],i[1]).add(i[0]),l=ir);const u=i[a%o],f=i[(a+1)%o];if(this.closed||a+2<o?h=i[(a+2)%o]:(ir.subVectors(i[o-1],i[o-2]).add(i[o-1]),h=ir),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(l.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),Ua.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,p,v,g),Fa.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,p,v,g),Oa.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,p,v,g)}else this.curveType==="catmullrom"&&(Ua.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Fa.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Oa.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(Ua.calc(c),Fa.calc(c),Oa.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new A().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function su(s,t,e,n,i){const o=(n-t)*.5,r=(i-e)*.5,a=s*s,c=s*a;return(2*e-2*n+o+r)*c+(-3*e+3*n-2*o-r)*a+o*s+e}function Dv(s,t){const e=1-s;return e*e*t}function zv(s,t){return 2*(1-s)*s*t}function Nv(s,t){return s*s*t}function fo(s,t,e,n){return Dv(s,t)+zv(s,e)+Nv(s,n)}function Uv(s,t){const e=1-s;return e*e*e*t}function Fv(s,t){const e=1-s;return 3*e*e*s*t}function Ov(s,t){return 3*(1-s)*s*s*t}function Bv(s,t){return s*s*s*t}function po(s,t,e,n,i){return Uv(s,t)+Fv(s,e)+Ov(s,n)+Bv(s,i)}class kd extends kn{constructor(t=new at,e=new at,n=new at,i=new at){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new at){const n=e,i=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(po(t,i.x,o.x,r.x,a.x),po(t,i.y,o.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class kv extends kn{constructor(t=new A,e=new A,n=new A,i=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new A){const n=e,i=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(po(t,i.x,o.x,r.x,a.x),po(t,i.y,o.y,r.y,a.y),po(t,i.z,o.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Gd extends kn{constructor(t=new at,e=new at){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new at){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new at){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Gv extends kn{constructor(t=new A,e=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new A){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new A){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Vd extends kn{constructor(t=new at,e=new at,n=new at){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new at){const n=e,i=this.v0,o=this.v1,r=this.v2;return n.set(fo(t,i.x,o.x,r.x),fo(t,i.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Hd extends kn{constructor(t=new A,e=new A,n=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new A){const n=e,i=this.v0,o=this.v1,r=this.v2;return n.set(fo(t,i.x,o.x,r.x),fo(t,i.y,o.y,r.y),fo(t,i.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Wd extends kn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new at){const n=e,i=this.points,o=(i.length-1)*t,r=Math.floor(o),a=o-r,c=i[r===0?r:r-1],l=i[r],h=i[r>i.length-2?i.length-1:r+1],u=i[r>i.length-3?i.length-1:r+2];return n.set(su(a,c.x,l.x,h.x,u.x),su(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new at().fromArray(i))}return this}}var qr=Object.freeze({__proto__:null,ArcCurve:Lv,CatmullRomCurve3:Qr,CubicBezierCurve:kd,CubicBezierCurve3:kv,EllipseCurve:Tl,LineCurve:Gd,LineCurve3:Gv,QuadraticBezierCurve:Vd,QuadraticBezierCurve3:Hd,SplineCurve:Wd});class Vv extends kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new qr[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let o=0;for(;o<i.length;){if(i[o]>=n){const r=i[o]-n,a=this.curves[o],c=a.getLength(),l=c===0?0:1-r/c;return a.getPointAt(l,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,o=this.curves;i<o.length;i++){const r=o[i],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,c=r.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new qr[i.type]().fromJSON(i))}return this}}class Yc extends Vv{constructor(t){super(),this.type="Path",this.currentPoint=new at,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Gd(this.currentPoint.clone(),new at(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const o=new Vd(this.currentPoint.clone(),new at(t,e),new at(n,i));return this.curves.push(o),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,o,r){const a=new kd(this.currentPoint.clone(),new at(t,e),new at(n,i),new at(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Wd(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,o,r){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,i,o,r),this}absarc(t,e,n,i,o,r){return this.absellipse(t,e,n,n,i,o,r),this}ellipse(t,e,n,i,o,r,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,i,o,r,a,c),this}absellipse(t,e,n,i,o,r,a,c){const l=new Tl(t,e,n,i,o,r,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ta extends Wt{constructor(t=[new at(0,-.5),new at(.5,0),new at(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Ie(i,0,Math.PI*2);const o=[],r=[],a=[],c=[],l=[],h=1/e,u=new A,f=new at,d=new A,p=new A,v=new A;let g=0,m=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:g=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,d.x=m*1,d.y=-g,d.z=m*0,v.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:g=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),c.push(d.x,d.y,d.z),v.copy(p)}for(let y=0;y<=e;y++){const x=n+y*h*i,M=Math.sin(x),E=Math.cos(x);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*M,u.y=t[S].y,u.z=t[S].x*E,r.push(u.x,u.y,u.z),f.x=y/e,f.y=S/(t.length-1),a.push(f.x,f.y);const _=c[3*S+0]*M,T=c[3*S+1],b=c[3*S+0]*E;l.push(_,T,b)}}for(let y=0;y<e;y++)for(let x=0;x<t.length-1;x++){const M=x+y*t.length,E=M,S=M+t.length,_=M+t.length+1,T=M+1;o.push(E,S,T),o.push(_,T,S)}this.setIndex(o),this.setAttribute("position",new ct(r,3)),this.setAttribute("uv",new ct(a,2)),this.setAttribute("normal",new ct(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ta(t.points,t.segments,t.phiStart,t.phiLength)}}class Al extends ta{constructor(t=1,e=1,n=4,i=8){const o=new Yc;o.absarc(0,-e/2,t,Math.PI*1.5,0),o.absarc(0,e/2,t,0,Math.PI*.5),super(o.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:i}}static fromJSON(t){return new Al(t.radius,t.length,t.capSegments,t.radialSegments)}}class Yi extends Wt{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const o=[],r=[],a=[],c=[],l=new A,h=new at;r.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*i;l.x=t*Math.cos(d),l.y=t*Math.sin(d),r.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(r[f]/t+1)/2,h.y=(r[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)o.push(u,u+1,0);this.setIndex(o),this.setAttribute("position",new ct(r,3)),this.setAttribute("normal",new ct(a,3)),this.setAttribute("uv",new ct(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yi(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class we extends Wt{constructor(t=1,e=1,n=1,i=32,o=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:c};const l=this;i=Math.floor(i),o=Math.floor(o);const h=[],u=[],f=[],d=[];let p=0;const v=[],g=n/2;let m=0;y(),r===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new ct(u,3)),this.setAttribute("normal",new ct(f,3)),this.setAttribute("uv",new ct(d,2));function y(){const M=new A,E=new A;let S=0;const _=(e-t)/n;for(let T=0;T<=o;T++){const b=[],w=T/o,R=w*(e-t)+t;for(let L=0;L<=i;L++){const D=L/i,N=D*c+a,k=Math.sin(N),G=Math.cos(N);E.x=R*k,E.y=-w*n+g,E.z=R*G,u.push(E.x,E.y,E.z),M.set(k,_,G).normalize(),f.push(M.x,M.y,M.z),d.push(D,1-w),b.push(p++)}v.push(b)}for(let T=0;T<i;T++)for(let b=0;b<o;b++){const w=v[b][T],R=v[b+1][T],L=v[b+1][T+1],D=v[b][T+1];(t>0||b!==0)&&(h.push(w,R,D),S+=3),(e>0||b!==o-1)&&(h.push(R,L,D),S+=3)}l.addGroup(m,S,0),m+=S}function x(M){const E=p,S=new at,_=new A;let T=0;const b=M===!0?t:e,w=M===!0?1:-1;for(let L=1;L<=i;L++)u.push(0,g*w,0),f.push(0,w,0),d.push(.5,.5),p++;const R=p;for(let L=0;L<=i;L++){const N=L/i*c+a,k=Math.cos(N),G=Math.sin(N);_.x=b*G,_.y=g*w,_.z=b*k,u.push(_.x,_.y,_.z),f.push(0,w,0),S.x=k*.5+.5,S.y=G*.5*w+.5,d.push(S.x,S.y),p++}for(let L=0;L<i;L++){const D=E+L,N=R+L;M===!0?h.push(N,N+1,D):h.push(N+1,N,D),T+=3}l.addGroup(m,T,M===!0?1:2),m+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new we(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Cl extends Wt{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const o=[],r=[];a(i),l(n),h(),this.setAttribute("position",new ct(o,3)),this.setAttribute("normal",new ct(o.slice(),3)),this.setAttribute("uv",new ct(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const x=new A,M=new A,E=new A;for(let S=0;S<e.length;S+=3)d(e[S+0],x),d(e[S+1],M),d(e[S+2],E),c(x,M,E,y)}function c(y,x,M,E){const S=E+1,_=[];for(let T=0;T<=S;T++){_[T]=[];const b=y.clone().lerp(M,T/S),w=x.clone().lerp(M,T/S),R=S-T;for(let L=0;L<=R;L++)L===0&&T===S?_[T][L]=b:_[T][L]=b.clone().lerp(w,L/R)}for(let T=0;T<S;T++)for(let b=0;b<2*(S-T)-1;b++){const w=Math.floor(b/2);b%2===0?(f(_[T][w+1]),f(_[T+1][w]),f(_[T][w])):(f(_[T][w+1]),f(_[T+1][w+1]),f(_[T+1][w]))}}function l(y){const x=new A;for(let M=0;M<o.length;M+=3)x.x=o[M+0],x.y=o[M+1],x.z=o[M+2],x.normalize().multiplyScalar(y),o[M+0]=x.x,o[M+1]=x.y,o[M+2]=x.z}function h(){const y=new A;for(let x=0;x<o.length;x+=3){y.x=o[x+0],y.y=o[x+1],y.z=o[x+2];const M=g(y)/2/Math.PI+.5,E=m(y)/Math.PI+.5;r.push(M,1-E)}p(),u()}function u(){for(let y=0;y<r.length;y+=6){const x=r[y+0],M=r[y+2],E=r[y+4],S=Math.max(x,M,E),_=Math.min(x,M,E);S>.9&&_<.1&&(x<.2&&(r[y+0]+=1),M<.2&&(r[y+2]+=1),E<.2&&(r[y+4]+=1))}}function f(y){o.push(y.x,y.y,y.z)}function d(y,x){const M=y*3;x.x=t[M+0],x.y=t[M+1],x.z=t[M+2]}function p(){const y=new A,x=new A,M=new A,E=new A,S=new at,_=new at,T=new at;for(let b=0,w=0;b<o.length;b+=9,w+=6){y.set(o[b+0],o[b+1],o[b+2]),x.set(o[b+3],o[b+4],o[b+5]),M.set(o[b+6],o[b+7],o[b+8]),S.set(r[w+0],r[w+1]),_.set(r[w+2],r[w+3]),T.set(r[w+4],r[w+5]),E.copy(y).add(x).add(M).divideScalar(3);const R=g(E);v(S,w+0,y,R),v(_,w+2,x,R),v(T,w+4,M,R)}}function v(y,x,M,E){E<0&&y.x===1&&(r[x]=y.x-1),M.x===0&&M.z===0&&(r[x]=E/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cl(t.vertices,t.indices,t.radius,t.details)}}const sr=new A,or=new A,Ba=new A,rr=new rn;class Hv extends Wt{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const i=Math.pow(10,4),o=Math.cos(Ts*e),r=t.getIndex(),a=t.getAttribute("position"),c=r?r.count:a.count,l=[0,0,0],h=["a","b","c"],u=new Array(3),f={},d=[];for(let p=0;p<c;p+=3){r?(l[0]=r.getX(p),l[1]=r.getX(p+1),l[2]=r.getX(p+2)):(l[0]=p,l[1]=p+1,l[2]=p+2);const{a:v,b:g,c:m}=rr;if(v.fromBufferAttribute(a,l[0]),g.fromBufferAttribute(a,l[1]),m.fromBufferAttribute(a,l[2]),rr.getNormal(Ba),u[0]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,u[1]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,u[2]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let y=0;y<3;y++){const x=(y+1)%3,M=u[y],E=u[x],S=rr[h[y]],_=rr[h[x]],T=`${M}_${E}`,b=`${E}_${M}`;b in f&&f[b]?(Ba.dot(f[b].normal)<=o&&(d.push(S.x,S.y,S.z),d.push(_.x,_.y,_.z)),f[b]=null):T in f||(f[T]={index0:l[y],index1:l[x],normal:Ba.clone()})}}for(const p in f)if(f[p]){const{index0:v,index1:g}=f[p];sr.fromBufferAttribute(a,v),or.fromBufferAttribute(a,g),d.push(sr.x,sr.y,sr.z),d.push(or.x,or.y,or.z)}this.setAttribute("position",new ct(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class bo extends Yc{constructor(t){super(t),this.uuid=zn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new Yc().fromJSON(i))}return this}}const Wv={triangulate:function(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let o=Xd(s,0,i,e,!0);const r=[];if(!o||o.next===o.prev)return r;let a,c,l,h,u,f,d;if(n&&(o=$v(s,t,o,e)),s.length>80*e){a=l=s[0],c=h=s[1];for(let p=e;p<i;p+=e)u=s[p],f=s[p+1],u<a&&(a=u),f<c&&(c=f),u>l&&(l=u),f>h&&(h=f);d=Math.max(l-a,h-c),d=d!==0?32767/d:0}return Mo(o,r,e,a,c,d,0),r}};function Xd(s,t,e,n,i){let o,r;if(i===rx(s,t,e,n)>0)for(o=t;o<e;o+=n)r=ou(o,s[o],s[o+1],r);else for(o=e-n;o>=t;o-=n)r=ou(o,s[o],s[o+1],r);return r&&ea(r,r.next)&&(wo(r),r=r.next),r}function ji(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(ea(e,e.next)||Se(e.prev,e,e.next)===0)){if(wo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Mo(s,t,e,n,i,o,r){if(!s)return;!r&&o&&tx(s,n,i,o);let a=s,c,l;for(;s.prev!==s.next;){if(c=s.prev,l=s.next,o?qv(s,n,i,o):Xv(s)){t.push(c.i/e|0),t.push(s.i/e|0),t.push(l.i/e|0),wo(s),s=l.next,a=l.next;continue}if(s=l,s===a){r?r===1?(s=Yv(ji(s),t,e),Mo(s,t,e,n,i,o,2)):r===2&&jv(s,t,e,n,i,o):Mo(ji(s),t,e,n,i,o,1);break}}}function Xv(s){const t=s.prev,e=s,n=s.next;if(Se(t,e,n)>=0)return!1;const i=t.x,o=e.x,r=n.x,a=t.y,c=e.y,l=n.y,h=i<o?i<r?i:r:o<r?o:r,u=a<c?a<l?a:l:c<l?c:l,f=i>o?i>r?i:r:o>r?o:r,d=a>c?a>l?a:l:c>l?c:l;let p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&ws(i,a,o,c,r,l,p.x,p.y)&&Se(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function qv(s,t,e,n){const i=s.prev,o=s,r=s.next;if(Se(i,o,r)>=0)return!1;const a=i.x,c=o.x,l=r.x,h=i.y,u=o.y,f=r.y,d=a<c?a<l?a:l:c<l?c:l,p=h<u?h<f?h:f:u<f?u:f,v=a>c?a>l?a:l:c>l?c:l,g=h>u?h>f?h:f:u>f?u:f,m=jc(d,p,t,e,n),y=jc(v,g,t,e,n);let x=s.prevZ,M=s.nextZ;for(;x&&x.z>=m&&M&&M.z<=y;){if(x.x>=d&&x.x<=v&&x.y>=p&&x.y<=g&&x!==i&&x!==r&&ws(a,h,c,u,l,f,x.x,x.y)&&Se(x.prev,x,x.next)>=0||(x=x.prevZ,M.x>=d&&M.x<=v&&M.y>=p&&M.y<=g&&M!==i&&M!==r&&ws(a,h,c,u,l,f,M.x,M.y)&&Se(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;x&&x.z>=m;){if(x.x>=d&&x.x<=v&&x.y>=p&&x.y<=g&&x!==i&&x!==r&&ws(a,h,c,u,l,f,x.x,x.y)&&Se(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;M&&M.z<=y;){if(M.x>=d&&M.x<=v&&M.y>=p&&M.y<=g&&M!==i&&M!==r&&ws(a,h,c,u,l,f,M.x,M.y)&&Se(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Yv(s,t,e){let n=s;do{const i=n.prev,o=n.next.next;!ea(i,o)&&qd(i,n,n.next,o)&&_o(i,o)&&_o(o,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(o.i/e|0),wo(n),wo(n.next),n=s=o),n=n.next}while(n!==s);return ji(n)}function jv(s,t,e,n,i,o){let r=s;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&ix(r,a)){let c=Yd(r,a);r=ji(r,r.next),c=ji(c,c.next),Mo(r,t,e,n,i,o,0),Mo(c,t,e,n,i,o,0);return}a=a.next}r=r.next}while(r!==s)}function $v(s,t,e,n){const i=[];let o,r,a,c,l;for(o=0,r=t.length;o<r;o++)a=t[o]*n,c=o<r-1?t[o+1]*n:s.length,l=Xd(s,a,c,n,!1),l===l.next&&(l.steiner=!0),i.push(nx(l));for(i.sort(Zv),o=0;o<i.length;o++)e=Kv(i[o],e);return e}function Zv(s,t){return s.x-t.x}function Kv(s,t){const e=Jv(s,t);if(!e)return t;const n=Yd(e,s);return ji(n,n.next),ji(e,e.next)}function Jv(s,t){let e=t,n=-1/0,i;const o=s.x,r=s.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const f=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=o&&f>n&&(n=f,i=e.x<e.next.x?e:e.next,f===o))return i}e=e.next}while(e!==t);if(!i)return null;const a=i,c=i.x,l=i.y;let h=1/0,u;e=i;do o>=e.x&&e.x>=c&&o!==e.x&&ws(r<l?o:n,r,c,l,r<l?n:o,r,e.x,e.y)&&(u=Math.abs(r-e.y)/(o-e.x),_o(e,s)&&(u<h||u===h&&(e.x>i.x||e.x===i.x&&Qv(i,e)))&&(i=e,h=u)),e=e.next;while(e!==a);return i}function Qv(s,t){return Se(s.prev,s,t.prev)<0&&Se(t.next,s,s.next)<0}function tx(s,t,e,n){let i=s;do i.z===0&&(i.z=jc(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,ex(i)}function ex(s){let t,e,n,i,o,r,a,c,l=1;do{for(e=s,s=null,o=null,r=0;e;){for(r++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,c--),o?o.nextZ=i:s=i,i.prevZ=o,o=i;e=n}o.nextZ=null,l*=2}while(r>1);return s}function jc(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function nx(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function ws(s,t,e,n,i,o,r,a){return(i-r)*(t-a)>=(s-r)*(o-a)&&(s-r)*(n-a)>=(e-r)*(t-a)&&(e-r)*(o-a)>=(i-r)*(n-a)}function ix(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!sx(s,t)&&(_o(s,t)&&_o(t,s)&&ox(s,t)&&(Se(s.prev,s,t.prev)||Se(s,t.prev,t))||ea(s,t)&&Se(s.prev,s,s.next)>0&&Se(t.prev,t,t.next)>0)}function Se(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function ea(s,t){return s.x===t.x&&s.y===t.y}function qd(s,t,e,n){const i=cr(Se(s,t,e)),o=cr(Se(s,t,n)),r=cr(Se(e,n,s)),a=cr(Se(e,n,t));return!!(i!==o&&r!==a||i===0&&ar(s,e,t)||o===0&&ar(s,n,t)||r===0&&ar(e,s,n)||a===0&&ar(e,t,n))}function ar(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function cr(s){return s>0?1:s<0?-1:0}function sx(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&qd(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function _o(s,t){return Se(s.prev,s,s.next)<0?Se(s,t,s.next)>=0&&Se(s,s.prev,t)>=0:Se(s,t,s.prev)<0||Se(s,s.next,t)<0}function ox(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,o=(s.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&i<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Yd(s,t){const e=new $c(s.i,s.x,s.y),n=new $c(t.i,t.x,t.y),i=s.next,o=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,o.next=n,n.prev=o,n}function ou(s,t,e,n){const i=new $c(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function wo(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function $c(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function rx(s,t,e,n){let i=0;for(let o=t,r=e-n;o<e;o+=n)i+=(s[r]-s[o])*(s[o+1]+s[r+1]),r=o;return i}class mo{static area(t){const e=t.length;let n=0;for(let i=e-1,o=0;o<e;i=o++)n+=t[i].x*t[o].y-t[o].x*t[i].y;return n*.5}static isClockWise(t){return mo.area(t)<0}static triangulateShape(t,e){const n=[],i=[],o=[];ru(t),au(n,t);let r=t.length;e.forEach(ru);for(let c=0;c<e.length;c++)i.push(r),r+=e[c].length,au(n,e[c]);const a=Wv.triangulate(n,i);for(let c=0;c<a.length;c+=3)o.push(a.slice(c,c+3));return o}}function ru(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function au(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class ks extends Wt{constructor(t=new bo([new at(.5,.5),new at(-.5,.5),new at(-.5,-.5),new at(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],o=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];r(l)}this.setAttribute("position",new ct(i,3)),this.setAttribute("uv",new ct(o,2)),this.computeVertexNormals();function r(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:ax;let x,M=!1,E,S,_,T;m&&(x=m.getSpacedPoints(h),M=!0,f=!1,E=m.computeFrenetFrames(h,!1),S=new A,_=new A,T=new A),f||(g=0,d=0,p=0,v=0);const b=a.extractPoints(l);let w=b.shape;const R=b.holes;if(!mo.isClockWise(w)){w=w.reverse();for(let tt=0,pt=R.length;tt<pt;tt++){const F=R[tt];mo.isClockWise(F)&&(R[tt]=F.reverse())}}const D=mo.triangulateShape(w,R),N=w;for(let tt=0,pt=R.length;tt<pt;tt++){const F=R[tt];w=w.concat(F)}function k(tt,pt,F){return pt||console.error("THREE.ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(pt,F)}const G=w.length,$=D.length;function X(tt,pt,F){let It,ft,Rt;const yt=tt.x-pt.x,Ht=tt.y-pt.y,Tt=F.x-tt.x,z=F.y-tt.y,P=yt*yt+Ht*Ht,Z=yt*z-Ht*Tt;if(Math.abs(Z)>Number.EPSILON){const st=Math.sqrt(P),dt=Math.sqrt(Tt*Tt+z*z),rt=pt.x-Ht/st,zt=pt.y+yt/st,_t=F.x-z/dt,Pt=F.y+Tt/dt,ee=((_t-rt)*z-(Pt-zt)*Tt)/(yt*z-Ht*Tt);It=rt+yt*ee-tt.x,ft=zt+Ht*ee-tt.y;const mt=It*It+ft*ft;if(mt<=2)return new at(It,ft);Rt=Math.sqrt(mt/2)}else{let st=!1;yt>Number.EPSILON?Tt>Number.EPSILON&&(st=!0):yt<-Number.EPSILON?Tt<-Number.EPSILON&&(st=!0):Math.sign(Ht)===Math.sign(z)&&(st=!0),st?(It=-Ht,ft=yt,Rt=Math.sqrt(P)):(It=yt,ft=Ht,Rt=Math.sqrt(P/2))}return new at(It/Rt,ft/Rt)}const it=[];for(let tt=0,pt=N.length,F=pt-1,It=tt+1;tt<pt;tt++,F++,It++)F===pt&&(F=0),It===pt&&(It=0),it[tt]=X(N[tt],N[F],N[It]);const et=[];let ut,q=it.concat();for(let tt=0,pt=R.length;tt<pt;tt++){const F=R[tt];ut=[];for(let It=0,ft=F.length,Rt=ft-1,yt=It+1;It<ft;It++,Rt++,yt++)Rt===ft&&(Rt=0),yt===ft&&(yt=0),ut[It]=X(F[It],F[Rt],F[yt]);et.push(ut),q=q.concat(ut)}for(let tt=0;tt<g;tt++){const pt=tt/g,F=d*Math.cos(pt*Math.PI/2),It=p*Math.sin(pt*Math.PI/2)+v;for(let ft=0,Rt=N.length;ft<Rt;ft++){const yt=k(N[ft],it[ft],It);O(yt.x,yt.y,-F)}for(let ft=0,Rt=R.length;ft<Rt;ft++){const yt=R[ft];ut=et[ft];for(let Ht=0,Tt=yt.length;Ht<Tt;Ht++){const z=k(yt[Ht],ut[Ht],It);O(z.x,z.y,-F)}}}const nt=p+v;for(let tt=0;tt<G;tt++){const pt=f?k(w[tt],q[tt],nt):w[tt];M?(_.copy(E.normals[0]).multiplyScalar(pt.x),S.copy(E.binormals[0]).multiplyScalar(pt.y),T.copy(x[0]).add(_).add(S),O(T.x,T.y,T.z)):O(pt.x,pt.y,0)}for(let tt=1;tt<=h;tt++)for(let pt=0;pt<G;pt++){const F=f?k(w[pt],q[pt],nt):w[pt];M?(_.copy(E.normals[tt]).multiplyScalar(F.x),S.copy(E.binormals[tt]).multiplyScalar(F.y),T.copy(x[tt]).add(_).add(S),O(T.x,T.y,T.z)):O(F.x,F.y,u/h*tt)}for(let tt=g-1;tt>=0;tt--){const pt=tt/g,F=d*Math.cos(pt*Math.PI/2),It=p*Math.sin(pt*Math.PI/2)+v;for(let ft=0,Rt=N.length;ft<Rt;ft++){const yt=k(N[ft],it[ft],It);O(yt.x,yt.y,u+F)}for(let ft=0,Rt=R.length;ft<Rt;ft++){const yt=R[ft];ut=et[ft];for(let Ht=0,Tt=yt.length;Ht<Tt;Ht++){const z=k(yt[Ht],ut[Ht],It);M?O(z.x,z.y+x[h-1].y,x[h-1].x+F):O(z.x,z.y,u+F)}}}B(),Y();function B(){const tt=i.length/3;if(f){let pt=0,F=G*pt;for(let It=0;It<$;It++){const ft=D[It];j(ft[2]+F,ft[1]+F,ft[0]+F)}pt=h+g*2,F=G*pt;for(let It=0;It<$;It++){const ft=D[It];j(ft[0]+F,ft[1]+F,ft[2]+F)}}else{for(let pt=0;pt<$;pt++){const F=D[pt];j(F[2],F[1],F[0])}for(let pt=0;pt<$;pt++){const F=D[pt];j(F[0]+G*h,F[1]+G*h,F[2]+G*h)}}n.addGroup(tt,i.length/3-tt,0)}function Y(){const tt=i.length/3;let pt=0;U(N,pt),pt+=N.length;for(let F=0,It=R.length;F<It;F++){const ft=R[F];U(ft,pt),pt+=ft.length}n.addGroup(tt,i.length/3-tt,1)}function U(tt,pt){let F=tt.length;for(;--F>=0;){const It=F;let ft=F-1;ft<0&&(ft=tt.length-1);for(let Rt=0,yt=h+g*2;Rt<yt;Rt++){const Ht=G*Rt,Tt=G*(Rt+1),z=pt+It+Ht,P=pt+ft+Ht,Z=pt+ft+Tt,st=pt+It+Tt;ot(z,P,Z,st)}}}function O(tt,pt,F){c.push(tt),c.push(pt),c.push(F)}function j(tt,pt,F){gt(tt),gt(pt),gt(F);const It=i.length/3,ft=y.generateTopUV(n,i,It-3,It-2,It-1);kt(ft[0]),kt(ft[1]),kt(ft[2])}function ot(tt,pt,F,It){gt(tt),gt(pt),gt(It),gt(pt),gt(F),gt(It);const ft=i.length/3,Rt=y.generateSideWallUV(n,i,ft-6,ft-3,ft-2,ft-1);kt(Rt[0]),kt(Rt[1]),kt(Rt[3]),kt(Rt[1]),kt(Rt[2]),kt(Rt[3])}function gt(tt){i.push(c[tt*3+0]),i.push(c[tt*3+1]),i.push(c[tt*3+2])}function kt(tt){o.push(tt.x),o.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return cx(e,n,t)}static fromJSON(t,e){const n=[];for(let o=0,r=t.shapes.length;o<r;o++){const a=e[t.shapes[o]];n.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new qr[i.type]().fromJSON(i)),new ks(n,t.options)}}const ax={generateTopUV:function(s,t,e,n,i){const o=t[e*3],r=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[i*3],h=t[i*3+1];return[new at(o,r),new at(a,c),new at(l,h)]},generateSideWallUV:function(s,t,e,n,i,o){const r=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[i*3],d=t[i*3+1],p=t[i*3+2],v=t[o*3],g=t[o*3+1],m=t[o*3+2];return Math.abs(a-h)<Math.abs(r-l)?[new at(r,1-c),new at(l,1-u),new at(f,1-p),new at(v,1-m)]:[new at(a,1-c),new at(h,1-u),new at(d,1-p),new at(g,1-m)]}};function cx(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const o=s[n];e.shapes.push(o.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Rl extends Cl{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Rl(t.radius,t.detail)}}class Pl extends Wt{constructor(t=.5,e=1,n=32,i=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:o,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);const a=[],c=[],l=[],h=[];let u=t;const f=(e-t)/i,d=new A,p=new at;for(let v=0;v<=i;v++){for(let g=0;g<=n;g++){const m=o+g/n*r;d.x=u*Math.cos(m),d.y=u*Math.sin(m),c.push(d.x,d.y,d.z),l.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}u+=f}for(let v=0;v<i;v++){const g=v*(n+1);for(let m=0;m<n;m++){const y=m+g,x=y,M=y+n+1,E=y+n+2,S=y+1;a.push(x,M,S),a.push(M,E,S)}}this.setIndex(a),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(l,3)),this.setAttribute("uv",new ct(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pl(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class $e extends Wt{constructor(t=1,e=32,n=16,i=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(r+a,Math.PI);let l=0;const h=[],u=new A,f=new A,d=[],p=[],v=[],g=[];for(let m=0;m<=n;m++){const y=[],x=m/n;let M=0;m===0&&r===0?M=.5/e:m===n&&c===Math.PI&&(M=-.5/e);for(let E=0;E<=e;E++){const S=E/e;u.x=-t*Math.cos(i+S*o)*Math.sin(r+x*a),u.y=t*Math.cos(r+x*a),u.z=t*Math.sin(i+S*o)*Math.sin(r+x*a),p.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),g.push(S+M,1-x),y.push(l++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){const x=h[m][y+1],M=h[m][y],E=h[m+1][y],S=h[m+1][y+1];(m!==0||r>0)&&d.push(x,M,S),(m!==n-1||c<Math.PI)&&d.push(M,E,S)}this.setIndex(d),this.setAttribute("position",new ct(p,3)),this.setAttribute("normal",new ct(v,3)),this.setAttribute("uv",new ct(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Tn extends Wt{constructor(t=1,e=.4,n=12,i=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:o},n=Math.floor(n),i=Math.floor(i);const r=[],a=[],c=[],l=[],h=new A,u=new A,f=new A;for(let d=0;d<=n;d++)for(let p=0;p<=i;p++){const v=p/i*o,g=d/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(v),u.y=(t+e*Math.cos(g))*Math.sin(v),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(p/i),l.push(d/n)}for(let d=1;d<=n;d++)for(let p=1;p<=i;p++){const v=(i+1)*d+p-1,g=(i+1)*(d-1)+p-1,m=(i+1)*(d-1)+p,y=(i+1)*d+p;r.push(v,g,y),r.push(g,m,y)}this.setIndex(r),this.setAttribute("position",new ct(a,3)),this.setAttribute("normal",new ct(c,3)),this.setAttribute("uv",new ct(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Tn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Il extends Wt{constructor(t=new Hd(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),e=64,n=1,i=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:o};const r=t.computeFrenetFrames(e,o);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const a=new A,c=new A,l=new at;let h=new A;const u=[],f=[],d=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new ct(u,3)),this.setAttribute("normal",new ct(f,3)),this.setAttribute("uv",new ct(d,2));function v(){for(let x=0;x<e;x++)g(x);g(o===!1?e:0),y(),m()}function g(x){h=t.getPointAt(x/e,h);const M=r.normals[x],E=r.binormals[x];for(let S=0;S<=i;S++){const _=S/i*Math.PI*2,T=Math.sin(_),b=-Math.cos(_);c.x=b*M.x+T*E.x,c.y=b*M.y+T*E.y,c.z=b*M.z+T*E.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function m(){for(let x=1;x<=e;x++)for(let M=1;M<=i;M++){const E=(i+1)*(x-1)+(M-1),S=(i+1)*x+(M-1),_=(i+1)*x+M,T=(i+1)*(x-1)+M;p.push(E,S,T),p.push(S,_,T)}}function y(){for(let x=0;x<=e;x++)for(let M=0;M<=i;M++)l.x=x/e,l.y=M/i,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Il(new qr[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class lx extends be{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class St extends ni{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xl,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Zn extends St{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new at(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ie(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new xt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new xt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new xt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Zc extends ni{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xl,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=ol,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class To extends me{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new xt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class jd extends To{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(me.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ka=new re,cu=new A,lu=new A;class $d{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _l,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;cu.setFromMatrixPosition(t.matrixWorld),e.position.copy(cu),lu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(lu),e.updateMatrixWorld(),ka.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ka),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ka)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const hu=new re,to=new A,Ga=new A;class hx extends $d{constructor(){super(new on(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new at(4,2),this._viewportCount=6,this._viewports=[new pe(2,1,1,1),new pe(0,1,1,1),new pe(3,1,1,1),new pe(1,1,1,1),new pe(3,0,1,1),new pe(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),to.setFromMatrixPosition(t.matrixWorld),n.position.copy(to),Ga.copy(n.position),Ga.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ga),n.updateMatrixWorld(),i.makeTranslation(-to.x,-to.y,-to.z),hu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hu)}}class ux extends To{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new hx}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class dx extends $d{constructor(){super(new So(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Zd extends To{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(me.DEFAULT_UP),this.updateMatrix(),this.target=new me,this.shadow=new dx}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Kd extends To{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class fx{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=uu(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=uu();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function uu(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:sl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=sl);const Jd={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Gs{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const px=new So(-1,1,1,-1,0,1);class mx extends Wt{constructor(){super(),this.setAttribute("position",new ct([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ct([0,2,0,0,2,0],2))}}const gx=new mx;class Ll{constructor(t){this._mesh=new lt(gx,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,px)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class vx extends Gs{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof be?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=yo.clone(t.uniforms),this.material=new be({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Ll(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class du extends Gs{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),o=t.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),o.buffers.stencil.setFunc(i.ALWAYS,r,4294967295),o.buffers.stencil.setClear(a),o.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(i.EQUAL,1,4294967295),o.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),o.buffers.stencil.setLocked(!0)}}class xx extends Gs{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class yx{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new at);this._width=n.width,this._height=n.height,e=new Ze(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:gn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new vx(Jd),this.copyPass.material.blending=Qn,this.clock=new fx}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,o=this.passes.length;i<o;i++){const r=this.passes[i];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),r.needsSwap){if(n){const a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}du!==void 0&&(r instanceof du?n=!0:r instanceof xx&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new at);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Mx extends Gs{constructor(t,e,n=null,i=null,o=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new xt}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let o,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(o=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=i}}const _x={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new xt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class gi extends Gs{constructor(t,e,n,i){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new at(t.x,t.y):new at(256,256),this.clearColor=new xt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Ze(o,r,{type:gn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const f=new Ze(o,r,{type:gn});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const d=new Ze(o,r,{type:gn});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),o=Math.round(o/2),r=Math.round(r/2)}const a=_x;this.highPassUniforms=yo.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new be({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new at(1/o,1/r),o=Math.round(o/2),r=Math.round(r/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=Jd;this.copyUniforms=yo.clone(h.uniforms),this.blendMaterial=new be({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Ve,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new xt,this.oldClearAlpha=1,this.basic=new Ae,this.fsQuad=new Ll(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(n,i),this.renderTargetsVertical[o].setSize(n,i),this.separableBlurMaterials[o].uniforms.invSize.value=new at(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,o){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),o&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=gi.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=gi.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=r}getSeperableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new be({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new at(.5,.5)},direction:{value:new at(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new be({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}gi.BlurDirectionX=new at(1,0);gi.BlurDirectionY=new at(0,1);const wx={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class fu extends Gs{constructor(){super();const t=wx;this.uniforms=yo.clone(t.uniforms),this.material=new lx({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Ll(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},se.getTransfer(this._outputColorSpace)===he&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===rl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===al?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===cl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Or?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ll?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===hl&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}function wi(s,t=!1){const e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),o={},r={},a=s[0].morphTargetsRelative,c=new Wt;let l=0;for(let h=0;h<s.length;++h){const u=s[h];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0;const u=[];for(let f=0;f<s.length;++f){const d=s[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=s[f].attributes.position.count}c.setIndex(u)}for(const h in o){const u=pu(o[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in r){const u=r[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let v=0;v<r[h].length;++v)d.push(r[h][v][f]);const p=pu(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}return c}function pu(s){let t,e,n,i=-1,o=0;for(let l=0;l<s.length;++l){const h=s[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=h.count*e}const r=new t(o),a=new Ee(r,e,n);let c=0;for(let l=0;l<s.length;++l){const h=s[l];if(h.isInterleavedBufferAttribute){const u=c/e;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<e;p++){const v=h.getComponent(f,p);a.setComponent(f+u,p,v)}}else r.set(h.array,c);c+=h.count*e}return i!==void 0&&(a.gpuType=i),a}function Sx(s,t=1e-4){t=Math.max(t,Number.EPSILON);const e={},n=s.getIndex(),i=s.getAttribute("position"),o=n?n.count:i.count;let r=0;const a=Object.keys(s.attributes),c={},l={},h=[],u=["getX","getY","getZ","getW"],f=["setX","setY","setZ","setW"];for(let y=0,x=a.length;y<x;y++){const M=a[y],E=s.attributes[M];c[M]=new E.constructor(new E.array.constructor(E.count*E.itemSize),E.itemSize,E.normalized);const S=s.morphAttributes[M];S&&(l[M]||(l[M]=[]),S.forEach((_,T)=>{const b=new _.array.constructor(_.count*_.itemSize);l[M][T]=new _.constructor(b,_.itemSize,_.normalized)}))}const d=t*.5,p=Math.log10(1/t),v=Math.pow(10,p),g=d*v;for(let y=0;y<o;y++){const x=n?n.getX(y):y;let M="";for(let E=0,S=a.length;E<S;E++){const _=a[E],T=s.getAttribute(_),b=T.itemSize;for(let w=0;w<b;w++)M+=`${~~(T[u[w]](x)*v+g)},`}if(M in e)h.push(e[M]);else{for(let E=0,S=a.length;E<S;E++){const _=a[E],T=s.getAttribute(_),b=s.morphAttributes[_],w=T.itemSize,R=c[_],L=l[_];for(let D=0;D<w;D++){const N=u[D],k=f[D];if(R[k](r,T[N](x)),b)for(let G=0,$=b.length;G<$;G++)L[G][k](r,b[G][N](x))}}e[M]=r,h.push(r),r++}}const m=s.clone();for(const y in s.attributes){const x=c[y];if(m.setAttribute(y,new x.constructor(x.array.slice(0,r*x.itemSize),x.itemSize,x.normalized)),y in l)for(let M=0;M<l[y].length;M++){const E=l[y][M];m.morphAttributes[y][M]=new E.constructor(E.array.slice(0,r*E.itemSize),E.itemSize,E.normalized)}}return m.setIndex(h),m}const Kc=.9,bx=new A(1.2,1,1.85),Va=8;function Tx(s,t,e,n){let i=0,o=1;const r=["x","y","z"];for(const a of r){const c=s[a]-(a==="y"?e:0),l=t[a]-s[a],h=-n[a],u=n[a];if(Math.abs(l)<1e-9){if(c<h||c>u)return!1;continue}let f=(h-c)/l,d=(u-c)/l;if(f>d&&([f,d]=[d,f]),i=Math.max(i,f),o=Math.min(o,d),i>o)return!1}return!0}function mu(s,t,e,n){const i=n.getCollisionPosition(!0,new A),o=n.getCollisionPosition(!1,new A),r=n.getCollisionQuaternion(!0,new Fe),a=n.getCollisionQuaternion(!1,new Fe),c=bx.clone().addScalar(e);for(let l=0;l<Va;l+=1){const h=l/Va,u=(l+1)/Va,f=s.clone().lerp(t,h),d=s.clone().lerp(t,u),p=i.clone().lerp(o,h),v=i.clone().lerp(o,u),g=r.clone().slerp(a,h),m=r.clone().slerp(a,u),y=g.clone().slerp(m,.5).invert(),x=f.sub(p).applyQuaternion(y),M=d.sub(v).applyQuaternion(y);if(Tx(x,M,Kc,c))return!0}return!1}const lr=2.38/2,hr=4.79/2,Ex=1,gu=8;function Us(s,t){const e=s.getCollisionPosition(!0,new A).lerp(s.getCollisionPosition(!1,new A),t),n=s.getCollisionQuaternion(!0,new Fe).slerp(s.getCollisionQuaternion(!1,new Fe),t),i=new A(1,0,0).applyQuaternion(n),o=new A(0,0,1).applyQuaternion(n);return i.y=0,o.y=0,i.lengthSq()<1e-8&&i.set(1,0,0),o.lengthSq()<1e-8&&o.set(0,0,1),i.normalize(),o.normalize(),{position:e,quaternion:n,right:i,forward:o}}function Dl(s,t,e){if(Math.abs(s.position.y-t.position.y)>=Ex*2)return null;const n=t.position.clone().sub(s.position);if(n.y=0,e){const l=e.clone();if(l.y=0,l.lengthSq()<1e-8)return null;l.normalize();let h=Number.POSITIVE_INFINITY;const u=[l,s.right,s.forward,t.right,t.forward];for(const d of u){const p=d.clone().normalize(),v=lr*Math.abs(p.dot(s.right))+hr*Math.abs(p.dot(s.forward)),g=lr*Math.abs(p.dot(t.right))+hr*Math.abs(p.dot(t.forward)),m=v+g-Math.abs(n.dot(p));if(m<-.015)return null;d===l&&(h=m)}const f=s.position.clone().lerp(t.position,.5);return f.y=(s.position.y+t.position.y)*.5+Kc,{normal:l,depth:Math.max(0,h),point:f}}const i=[s.right,s.forward,t.right,t.forward];let o=Number.POSITIVE_INFINITY,r=null;for(const l of i){const h=l.clone().normalize(),u=lr*Math.abs(h.dot(s.right))+hr*Math.abs(h.dot(s.forward)),f=lr*Math.abs(h.dot(t.right))+hr*Math.abs(h.dot(t.forward)),d=n.dot(h),p=u+f-Math.abs(d);if(p<-.015)return null;p<o&&(o=p,r=h)}if(!r)return null;const a=r;n.dot(a)<0&&a.negate(),a.lengthSq()<1e-8&&a.set(1,0,0),a.y=0,a.normalize();const c=s.position.clone().lerp(t.position,.5);return c.y=(s.position.y+t.position.y)*.5+Kc,{normal:a,depth:Math.max(0,o),point:c}}function Ax(s,t){return Dl(Us(s,1),Us(t,1))}function Cx(s,t){let e=null;for(let n=0;n<=gu;n+=1){const i=n/gu,o=Dl(Us(s,i),Us(t,i));o&&(!e||o.depth>e.depth)&&(e=o)}return e}function Rx(s,t,e){return Dl(Us(s,1),Us(t,1),e)}function Qd(s,t){return t!=null&&t.skySunset?Ix(s,t):Px(s)}function Px(s){const t=new be({side:He,depthWrite:!1,depthTest:!1,fog:!1,toneMapped:!1,uniforms:{sunDirection:{value:s.clone().normalize()},zenithColor:{value:new xt(3111093)},horizonColor:{value:new xt(11127263)}},vertexShader:`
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
    `}),e=new lt(new $e(1,48,24),t);return e.scale.setScalar(4e3),e.frustumCulled=!1,e.renderOrder=-1e3,e.userData.isSky=!0,e}function Ix(s,t){const e=new be({side:He,depthWrite:!1,depthTest:!1,fog:!1,toneMapped:!1,uniforms:{sunDirection:{value:s.clone().normalize()},zenithColor:{value:new xt(t.skyZenith??2574735)},horizonColor:{value:new xt(t.skyHorizon??15247480)},zachod:{value:1}},vertexShader:`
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
      uniform float zachod;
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
        vec3 color = mix(horizonColor, zenithColor, pow(height, mix(0.42, 0.58, zachod)));
        vec3 sd = normalize(sunDirection);
        float ku = max(dot(normalize(vec2(direction.x, direction.z) + 1e-5), normalize(sd.xz)), 0.0);
        color = mix(color, vec3(0.98, 0.50, 0.22), zachod * pow(ku, 3.0) * exp(-height * 6.0) * 0.75);
        color = mix(color, vec3(0.56, 0.44, 0.60), zachod * (1.0 - ku) * exp(-height * 7.0) * 0.40);
        vec2 cloudPlane = direction.xz / max(direction.y + 0.22, 0.08);
        float cloudNoise = fbm21(cloudPlane * 1.4 + vec2(3.7, 8.2));
        float clouds = smoothstep(0.48, 0.72, cloudNoise);
        float cloudMask = smoothstep(0.015, 0.12, direction.y) * (1.0 - smoothstep(0.55, 0.9, direction.y));
        color = mix(color, mix(vec3(0.92, 0.95, 0.97), mix(vec3(0.80, 0.50, 0.50), vec3(1.0, 0.66, 0.36), ku), zachod), clouds * cloudMask * mix(0.10, 0.50, zachod));
        float sun = pow(max(dot(direction, normalize(sunDirection)), 0.0), 850.0);
        color += vec3(1.0, 0.72, 0.34) * sun * 1.4;
        float dd = max(dot(direction, sd), 0.0);
        color += zachod * (vec3(1.0, 0.86, 0.60) * smoothstep(0.99925, 0.99955, dd) * 1.2 + vec3(1.0, 0.55, 0.22) * pow(dd, 60.0) * 0.45);
        gl_FragColor = vec4(color, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),n=new lt(new $e(1,48,24),e);return n.scale.setScalar(4e3),n.frustumCulled=!1,n.renderOrder=-1e3,n.userData.isSky=!0,n}function tf(s,t=new A(-90,52,38),e){const n=new bl,i=Qd(t,e);n.add(i);const o=new Gr(s),r=o.fromScene(n,0,.1,5e3);return i.geometry.dispose(),i.material.dispose(),o.dispose(),r.texture}function Lx(){const s=document.createElement("canvas");s.width=256,s.height=128;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć chmur");t.clearRect(0,0,256,128);const e=[[52,76,42,25],[91,57,48,34],[137,69,55,30],[181,78,43,22],[116,88,70,20]];for(const[i,o,r,a]of e){const c=t.createRadialGradient(i,o,2,i,o,r);c.addColorStop(0,"rgba(255,255,252,0.72)"),c.addColorStop(.55,"rgba(244,247,245,0.38)"),c.addColorStop(1,"rgba(235,241,241,0)"),t.fillStyle=c,t.save(),t.translate(i,o),t.scale(1,a/r),t.translate(-i,-o),t.beginPath(),t.arc(i,o,r,0,Math.PI*2),t.fill(),t.restore()}const n=new ne(s);return n.colorSpace=qt,n}function yi(s){return()=>{s|=0,s=s+1831565813|0;let t=Math.imul(s^s>>>15,1|s);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function go(s){const t=new A(s()*2-1,s()*2-1,s()*2-1);return t.lengthSq()<1e-4&&t.set(0,1,0),t.normalize()}function vu(s,t=0,e=new A(1,1,1)){const n=new me;return n.position.copy(s),n.rotation.y=t,n.scale.copy(e),n.updateMatrix(),n.matrix.clone()}function xu(s,t,e){const n=t.clone().sub(s),i=n.length(),o=new me;return o.position.copy(s).add(t).multiplyScalar(.5),o.quaternion.setFromUnitVectors(new A(0,1,0),n.normalize()),o.scale.set(e,i,e),o.updateMatrix(),o.matrix.clone()}function ef(s){const t=document.createElement("canvas");t.width=512,t.height=512;const e=t.getContext("2d");if(!e)throw new Error("Nie można utworzyć tekstury liści");e.clearRect(0,0,512,512);const n=yi(7100+s*97),i=[["#355f32","#477239","#5b8542","#739b4e","#8eaa5c"],["#3c6235","#4e7a3d","#638e47","#7da253","#99b66a"],["#456b35","#5b8240","#729b49","#8cab55","#a8bd6b"]],o=i[s%i.length];e.lineCap="round";for(let a=0;a<6;a+=1){const c=-Math.PI*.88+a*(Math.PI*1.76/5)+(n()-.5)*.22,l=256+(n()-.5)*34,h=430+(n()-.5)*24,u=245+n()*90,f=l+Math.cos(c)*u,d=h+Math.sin(c)*u;e.strokeStyle="rgba(70, 82, 42, 0.72)",e.lineWidth=2,e.beginPath(),e.moveTo(l,h),e.quadraticCurveTo((l+f)*.5+8,(h+d)*.5,f,d),e.stroke();const p=Math.atan2(d-h,f-l);for(let v=0;v<13;v+=1){const g=.1+v*.068+n()*.018,m=l+(f-l)*g,y=h+(d-h)*g,x=v%2===0?-1:1,M=p+x*(.62+n()*.48),E=25+n()*27,S=11+n()*10;e.save(),e.translate(m,y),e.rotate(M),e.fillStyle=o[Math.floor(n()*o.length)],e.beginPath(),e.moveTo(0,0);for(let _=1;_<=7;_+=1){const T=E*_/7,b=Math.sin(_/7*Math.PI)*S*.52*(_%2===0?.82:1);e.lineTo(T,-b)}for(let _=6;_>=0;_-=1){const T=E*_/7,b=Math.sin(_/7*Math.PI)*S*.52*(_%2===0?.82:1);e.lineTo(T,b)}e.closePath(),e.fill(),e.strokeStyle="rgba(210, 222, 151, 0.30)",e.lineWidth=.65,e.beginPath(),e.moveTo(1,0),e.lineTo(E*.9,0),e.stroke(),e.strokeStyle="rgba(215, 225, 165, 0.16)",e.lineWidth=.45;for(let _=1;_<5;_+=1){const T=E*_/5,b=Math.sin(_/5*Math.PI)*S*.38;e.beginPath(),e.moveTo(T,0),e.lineTo(T+E*.1,-b),e.moveTo(T,0),e.lineTo(T+E*.1,b),e.stroke()}e.restore()}}const r=new ne(t);return r.colorSpace=qt,r.anisotropy=8,r}function Dx(s){const t=document.createElement("canvas");t.width=512,t.height=512;const e=t.getContext("2d");if(!e)throw new Error("Nie można utworzyć tekstury igieł");e.clearRect(0,0,512,512);const n=yi(8100+s*113),i=[["#3b6542","#4f7d49","#668f53","#7fa363","#96b174"],["#416b43","#58834c","#709653","#8cab63","#a4bb76"]],o=i[s%i.length];e.lineCap="round";const r=[{startX:28,startY:256,endX:484,endY:250,bend:-7},{startX:66,startY:256,endX:408,endY:142,bend:-18},{startX:66,startY:256,endX:408,endY:370,bend:18},{startX:116,startY:256,endX:350,endY:198,bend:-10},{startX:116,startY:256,endX:350,endY:314,bend:10}];for(const c of r){const l=(c.startX+c.endX)*.5,h=(c.startY+c.endY)*.5+c.bend;e.strokeStyle="rgba(74, 60, 40, 0.72)",e.lineWidth=1,e.beginPath(),e.moveTo(c.startX,c.startY),e.quadraticCurveTo(l,h,c.endX,c.endY),e.stroke();for(let u=0;u<72;u+=1){const f=.045+u/72*.93+n()*.008,d=1-f,p=d*d*c.startX+2*d*f*l+f*f*c.endX,v=d*d*c.startY+2*d*f*h+f*f*c.endY,g=Math.atan2(c.endY-c.startY,c.endX-c.startX),m=n()<.5?-1:1,y=g+m*(.4+n()*.72),x=1-f*.42,M=(18+n()*34)*x;e.strokeStyle=o[Math.floor(n()*o.length)],e.lineWidth=.8+n()*1.5,e.beginPath(),e.moveTo(p,v),e.lineTo(p+Math.cos(y)*M,v+Math.sin(y)*M),e.stroke()}}const a=new ne(t);return a.colorSpace=qt,a.anisotropy=8,a}function zx(){const s=document.createElement("canvas");s.width=256,s.height=256;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć tekstury kory");t.fillStyle="#9a7956",t.fillRect(0,0,256,256);const e=yi(991);for(let i=0;i<9e3;i+=1){const o=Math.floor(60+e()*75);t.fillStyle=`rgba(${o+18}, ${o}, ${Math.max(25,o-22)}, ${.12+e()*.25})`,t.fillRect(e()*256,e()*256,1+e()*3,2+e()*9)}t.strokeStyle="rgba(40, 31, 22, 0.35)";for(let i=0;i<55;i+=1){const o=e()*256;t.lineWidth=1+e()*2,t.beginPath(),t.moveTo(o,0),t.bezierCurveTo(o+8,70,o-9,160,o+4,256),t.stroke()}const n=new ne(s);return n.wrapS=fe,n.wrapT=fe,n.colorSpace=qt,n.anisotropy=8,n}function zl(s,t=!1){const e=[],n=[],i=[],o=[],r=[],a=[];for(const l of s)if(a.push(l),t&&l.axisA&&l.axisB){const h=l.axisA.clone().normalize(),u=l.axisB.clone().normalize(),f=h.clone().applyAxisAngle(u,Math.PI/2).normalize();a.push({...l,axisA:f,axisB:u.clone()})}else if(t){const h=l.normal.clone().normalize(),u=Math.abs(h.y)>.92?new A(1,0,0):new A(0,1,0),f=new A().crossVectors(u,h).normalize(),d=new A().crossVectors(h,f).normalize(),p=f.clone().multiplyScalar(Math.cos(l.rotation)).addScaledVector(d,Math.sin(l.rotation)),v=h.clone().applyAxisAngle(p,Math.PI/2).normalize();a.push({...l,normal:v,rotation:l.rotation+Math.PI/2})}for(const l of a){let h,u,f;if(l.axisA&&l.axisB)u=l.axisA.clone().normalize(),f=l.axisB.clone(),f.addScaledVector(u,-f.dot(u)),f.lengthSq()<1e-4&&f.set(0,1,0).addScaledVector(u,-u.y),f.normalize(),h=new A().crossVectors(u,f).normalize();else{h=l.normal.clone().normalize();const m=Math.abs(h.y)>.92?new A(1,0,0):new A(0,1,0),y=new A().crossVectors(m,h).normalize(),x=new A().crossVectors(h,y).normalize();u=y.clone().multiplyScalar(Math.cos(l.rotation)).addScaledVector(x,Math.sin(l.rotation)),f=x.clone().multiplyScalar(Math.cos(l.rotation)).addScaledVector(y,-Math.sin(l.rotation))}const d=h.clone();d.y=Math.abs(d.y)*.72+.62,d.normalize();const p=l.size*.5,v=[l.center.clone().addScaledVector(u,-p).addScaledVector(f,-p),l.center.clone().addScaledVector(u,p).addScaledVector(f,-p),l.center.clone().addScaledVector(u,p).addScaledVector(f,p),l.center.clone().addScaledVector(u,-p).addScaledVector(f,p)],g=e.length/3;v.forEach((m,y)=>{e.push(m.x,m.y,m.z),n.push(d.x,d.y,d.z),i.push(y===0||y===3?0:1,y<2?0:1);const x=Math.sqrt(l.center.x*l.center.x+l.center.z*l.center.z),M=Math.max(0,l.center.y-3),E=Math.min(1.08,.76+Math.min(1,x/3)*.22+Math.min(1,M/4)*.1),S=Math.sin(l.center.x*12.7+l.center.y*8.3+l.center.z*10.1)*.5+.5;o.push(l.tint*E*(.9+S*.16),l.tint*E,l.tint*E*(.82+(1-S)*.18))}),r.push(g,g+1,g+2,g,g+2,g+3)}const c=new Wt;return c.setAttribute("position",new ct(e,3)),c.setAttribute("normal",new ct(n,3)),c.setAttribute("uv",new ct(i,2)),c.setAttribute("color",new ct(o,3)),c.setIndex(r),c}function Nl(s,t,e,n=!0){const i=[],o=[new A(0,0,0),new A(.035,t*.36,-.025),new A(-.025,t*.72,.025),new A(.02,t,0)];for(let a=0;a<3;a+=1){const c=e*(1-a*.18),l=e*(1-(a+1)*.18),h=new we(l/c,1,1,7,1,!1);h.applyMatrix4(xu(o[a],o[a+1],c)),i.push(h)}for(const a of n?s:[]){const c=new we(.28,1,1,5,1,!0);c.applyMatrix4(xu(a.from,a.to,a.radius)),i.push(c)}const r=wi(i,!1);if(i.forEach(a=>a.dispose()),!r)throw new Error("Nie udało się scalić gałęzi");return r}function Nx(s,t){const e=yi(12e3+s*177),n=[],i=[],o=3.1+s*.22,r=new A(0,1,0),a=(d,p,v,g,m)=>{const y=p.clone().sub(d).normalize(),x=new A().crossVectors(r,y);x.lengthSq()<.001&&x.set(1,0,0).cross(y),x.normalize();for(let M=0;M<v;M+=1){const E=.18+e()*.82,S=d.clone().lerp(p,E),_=x.clone().applyAxisAngle(y,e()*Math.PI*2);S.addScaledVector(_,(e()-.5)*m),S.y+=(e()-.5)*m*.45;const T=g+e()*.3,b=.78+e()*.34;if(e()<.38){const w=y.clone().addScaledVector(_,(e()-.5)*.65).normalize(),R=new A().crossVectors(w,_).normalize();n.push({center:S,normal:new A().crossVectors(w,R).normalize(),size:T,rotation:0,tint:b,axisA:w,axisB:R})}else{const w=go(e).multiplyScalar(.82).addScaledVector(r,.42).normalize();n.push({center:S,normal:w,size:T,rotation:e()*Math.PI*2,tint:b})}}},c=(d,p,v,g)=>{const m=p.clone().sub(d).normalize(),y=v===3?.034:v===2?.02:v===1?.011:.006;if(i.push({from:d,to:p,radius:y+e()*.004}),(v<=1||e()<.3)&&a(d,p,v===0?34:v===1?15:7,v===0?.52:.48,v===0?.34:.24),v===0){a(p,p.clone().addScaledVector(m,.2+e()*.2),12,.46,.26);return}const x=v===3?2:e()<.22?3:2;for(let M=0;M<x;M+=1){const E=d.clone().lerp(p,.28+e()*.48),S=go(e);S.y*=.35,S.normalize();const _=m.clone().applyAxisAngle(S,(M%2===0?-1:1)*(.28+e()*.48));_.y=Math.max(.08,_.y+.08);const T=new A(p.x,0,p.z);T.lengthSq()<.001&&T.set(1,0,0),_.addScaledVector(T.normalize(),.1).normalize();const b=g*(.5+e()*.2),w=E.clone().addScaledVector(_,b);w.y=Math.max(o*.62,w.y),c(E,w,v-1,b)}},l=6+s%2;for(let d=0;d<l;d+=1){const p=d/l*Math.PI*2+(e()-.5)*.55,v=new A(Math.cos(p),0,Math.sin(p)),g=new A((e()-.5)*.12,o*(.7+e()*.27),(e()-.5)*.12),m=v.clone().multiplyScalar(.78).addScaledVector(r,.46+e()*.34).normalize(),y=1.45+e()*.85,x=g.clone().addScaledVector(m,y);c(g,x,3,y)}for(let d=0;d<2;d+=1){const p=new A(0,o*.82,0),v=new A((e()-.5)*.45,1,(e()-.5)*.45).normalize(),g=1.35+e()*.55;c(p,p.clone().addScaledVector(v,g),2,g)}const h=ef(s),u=new St({color:16777215,map:h,alphaTest:.14,side:Nt,roughness:.94,metalness:0,vertexColors:!0,envMapIntensity:.7,emissive:2176282,emissiveIntensity:.3});u.shadowSide=Nt;const f=new St({color:16777215,map:t,roughness:1});return{kind:"broadleaf",leafGeometry:zl(n),branchGeometry:Nl(i,o,.14+s*.01),leafMaterial:u,branchMaterial:f,lodTexture:null,lodTarget:null,width:5.8+s*.35,height:o+3.65+s*.2}}function Ux(s,t){const e=yi(15e3+s*191),n=[],i=[],o=6.4+s*.6,r=s===0?15:12,a=s===0?.94:1.12,c=new A(0,1,0),l=(d,p,v,g,m)=>{const y=p.clone().normalize();let x=new A().crossVectors(y,v);x.lengthSq()<1e-4&&(x=new A().crossVectors(y,c)),x.lengthSq()<1e-4&&x.set(1,0,0),x.normalize();const M=new A().crossVectors(y,x).normalize();n.push({center:d,normal:M,size:g,rotation:0,tint:m,axisA:y,axisB:x})};for(let d=0;d<r;d+=1){const p=d/(r-1),v=.85+p*(o-1.05),g=2.15*a*Math.pow(1-p,.82)*(.68+e()*.52)+.04,m=7+(d%3===0?1:0);for(let y=0;y<m;y+=1){if(e()<.11)continue;const x=y/m*Math.PI*2+d*.37+(e()-.5)*.52,M=v+(e()-.5)*.3,E=new A(0,M,0),S=new A(Math.cos(x)*g,Math.max(.48,M-.18-e()*.38-g*.055),Math.sin(x)*g),_=E.clone().lerp(S,.55);_.y+=.07,i.push({from:E,to:_,radius:.012}),i.push({from:_,to:S,radius:.006});const T=S.clone().sub(E).normalize();let b=new A().crossVectors(c,T);b.lengthSq()<.001&&(b=new A(1,0,0).cross(T)),b.normalize();for(let w=0;w<28;w+=1){const R=.08+w%5*.18+e()*.07,L=E.clone().lerp(S,R),D=w%5*(Math.PI*2/5)+e()*.48,N=b.clone().applyAxisAngle(T,D);L.addScaledVector(N,(e()-.5)*.22),L.y+=(e()-.5)*.12,L.y=Math.max(.42,L.y);const k=T.clone().addScaledVector(N,(e()-.5)*.28).normalize();l(L,k,N,.54+e()*.38,.82+e()*.26)}for(let w=0;w<8;w+=1){const R=S.clone().add(new A((e()-.5)*.22,(e()-.5)*.16,(e()-.5)*.22)),L=b.clone().applyAxisAngle(T,e()*Math.PI*2);l(R,T,L,.4+e()*.26,.8+e()*.25)}if(e()<.72){const w=E.clone().lerp(S,.42+e()*.28),R=T.clone().applyAxisAngle(b,(e()-.5)*1.1).addScaledVector(c,.1).normalize(),L=w.clone().addScaledVector(R,.35+e()*.52);i.push({from:w,to:L,radius:.005});for(let D=0;D<10;D+=1){const N=w.clone().lerp(L,.12+e()*.88),k=b.clone().applyAxisAngle(R,e()*Math.PI*2);l(N,R,k,.38+e()*.24,.82+e()*.22)}}}}for(let d=0;d<240;d+=1){const p=e(),v=e()*Math.PI*2,g=new A(Math.cos(v),0,Math.sin(v)),m=.05+(1-p)*.42,y=new A(g.x*m,.7+p*(o-.75),g.z*m),x=g.clone().addScaledVector(c,.12+e()*.38).normalize();l(y,x,g,.24+(1-p)*.42+e()*.12,.84+e()*.22)}for(let d=0;d<100;d+=1){const p=e(),v=e()*Math.PI*2,g=new A(Math.cos(v),0,Math.sin(v)),m=.025+(1-p)*.28,y=new A(g.x*m,o-.85+p*.85,g.z*m),x=g.clone().addScaledVector(c,.38).normalize();l(y,x,g,.16+(1-p)*.24+e()*.08,.86+e()*.18)}const h=Dx(s),u=new St({color:16777215,map:h,alphaTest:.09,side:Nt,roughness:.96,metalness:0,vertexColors:!0,envMapIntensity:.75,emissive:2176282,emissiveIntensity:.34});u.shadowSide=Nt;const f=new St({color:16777215,map:t,roughness:1});return{kind:"conifer",leafGeometry:zl(n),branchGeometry:Nl(i,o-.35,.1+s*.008),leafMaterial:u,branchMaterial:f,lodTexture:null,lodTarget:null,width:4.8+s*.35,height:o+.2}}function Fx(s,t){const e=yi(18e3+s*211),n=[],i=[],o=9+s*2;for(let c=0;c<o;c+=1){const l=c/o*Math.PI*2+e()*.4,h=.45+e()*.55,u=new A(0,.06,0),f=new A(Math.cos(l)*h,.45+e()*.55,Math.sin(l)*h);i.push({from:u,to:f,radius:.008});for(let d=0;d<45;d+=1){const p=u.clone().lerp(f,.25+e()*.75);p.add(new A((e()-.5)*.34,(e()-.5)*.26,(e()-.5)*.34)),p.y=Math.max(.2,p.y);const v=p.clone().sub(new A(0,.6,0));v.lengthSq()<.01&&v.set(0,1,0);const g=go(e).multiplyScalar(.85).add(v.normalize().multiplyScalar(.2)).normalize();n.push({center:p,normal:g,size:.32+e()*.24,rotation:e()*Math.PI*2,tint:.84+e()*.26})}}for(let c=0;c<160;c+=1){const l=go(e),h=Math.cbrt(e()),u=new A(l.x*.78*h,.66+l.y*.5*h,l.z*.78*h);u.y=Math.max(.2,u.y);const f=go(e).multiplyScalar(.85).add(l.clone().multiplyScalar(.2)).normalize();n.push({center:u,normal:f,size:.3+e()*.24,rotation:e()*Math.PI*2,tint:.84+e()*.26})}const r=ef(s+1),a=new St({color:16777215,map:r,alphaTest:.18,side:Nt,roughness:.9,metalness:0,vertexColors:!0,envMapIntensity:.3,emissive:1319695,emissiveIntensity:.28});return a.shadowSide=Nt,{kind:"shrub",leafGeometry:zl(n),branchGeometry:Nl(i,.25,.025),leafMaterial:a,branchMaterial:new St({color:16777215,map:t,roughness:1}),lodTexture:null,lodTarget:null,width:2+s*.25,height:1.45+s*.15}}function Ox(s,t,e){const n=new Ze(256,256,{format:mn,type:On,minFilter:an,magFilter:an,generateMipmaps:!1,depthBuffer:!0}),i=new bl;i.environment=e,i.environmentIntensity=.62,i.add(new jd(12900584,4937272,.62));const o=new Zd(16766886,2.7);o.position.set(-65,220,45),i.add(o),i.add(o.target),i.add(new Kd(16777215,.05));const r=new lt(t.leafGeometry,t.leafMaterial),a=new lt(t.branchGeometry,t.branchMaterial);r.frustumCulled=!1,a.frustumCulled=!1,i.add(r,a);const c=t.height*.62,l=t.width*.66,h=new So(-l,l,c,-c,.1,100);h.position.set(t.width*1.5,t.height*.82,t.width*2.1),h.lookAt(0,t.height*.46,0);const u=s.getRenderTarget(),f=s.getClearColor(new xt),d=s.getClearAlpha(),p=s.shadowMap.enabled;s.shadowMap.enabled=!1,s.setClearColor(0,0),s.setRenderTarget(n),s.render(i,h),s.setRenderTarget(u),s.setClearColor(f,d),s.shadowMap.enabled=p,t.lodTarget=n,t.lodTexture=n.texture}function Bx(){const s=[];for(const e of[0,Math.PI/2]){const n=new _e(1,1);n.translate(0,.5,0),n.applyMatrix4(new re().makeRotationY(e)),s.push(n)}const t=wi(s,!1);if(s.forEach(e=>e.dispose()),!t)throw new Error("Nie udało się utworzyć billboardów");return t}function kx(s){const t=zx(),e=[],n=[];for(let o=0;o<3;o+=1)e.push(Nx(o,t));for(let o=0;o<2;o+=1)e.push(Ux(o,t));for(let o=0;o<2;o+=1)n.push(Fx(o,t));const i=tf(s);return[...e,...n].forEach(o=>Ox(s,o,i)),{trees:e,shrubs:n}}class Gx{constructor(t,e,n,i){C(this,"group",new Pe);C(this,"variants",[]);C(this,"shrubVariants",[]);C(this,"placements",[]);C(this,"shrubPlacements",[]);C(this,"meshSets",[]);C(this,"shrubMeshSets",[]);C(this,"crossedPlanes",Bx());C(this,"lastCamera",new A(Number.POSITIVE_INFINITY,0,0));C(this,"lastElapsed",Number.NEGATIVE_INFINITY);C(this,"built",!1);this.renderer=t,this.track=e,this.isExcluded=n,this.options=i}get treeCount(){return this.placements.length}get shrubCount(){return this.shrubPlacements.length}buildTreesAndShrubs(){if(this.built)return;this.built=!0;const t=kx(this.renderer);this.variants.push(...t.trees),this.shrubVariants.push(...t.shrubs),this.createPlacements(),this.createMeshSets(),this.group.name="procedural-vegetation",this.update(new A(0,0,0),0,!0)}createPlacements(){var i;if((i=this.options)!=null&&i.grouped){this.createGroupedPlacements();return}const t=yi(42042),e=[];for(let o=0;o<36;o+=1)if(o<22){const r=t(),a=this.track.curve.getPointAt(r),c=this.track.tangentAt(r),l=new A(-c.z,0,c.x).normalize(),h=t()<.5?-1:1,u=30+t()*88;e.push({x:a.x+l.x*h*u,z:a.z+l.z*h*u,spread:11+t()*24})}else{const r=t()*Math.PI*2,a=150+t()*570;e.push({x:Math.cos(r)*a,z:Math.sin(r)*a,spread:16+t()*30})}let n=0;for(;this.placements.length<2400&&n<5e4;){n+=1;let o=0,r=0;if(this.placements.length<1700){const u=e[Math.floor(t()*e.length)];o=u.x+(t()+t()+t()-1.5)*u.spread*1.5,r=u.z+(t()+t()+t()-1.5)*u.spread*1.5}else{const u=t()*Math.PI*2,f=130+t()*610;o=Math.cos(u)*f,r=Math.sin(u)*f}if(this.track.distanceToTrack(o,r)<16||this.isExcluded(o,r))continue;const a=this.track.groundHeightAt(o,r),c=.72+t()*.82,l=t()*Math.PI*2,h=t()<.43?3+Math.floor(t()*2):Math.floor(t()*3);this.placements.push(this.makePlacement(o,r,a,c,l,h,this.variants[h]))}for(n=0;this.shrubPlacements.length<650&&n<18e3;){n+=1;let o=0,r=0;if(t()<.62){const u=t(),f=this.track.curve.getPointAt(u),d=this.track.tangentAt(u),p=new A(-d.z,0,d.x).normalize(),v=t()<.5?-1:1,g=13+t()*65;o=f.x+p.x*v*g+(t()-.5)*8,r=f.z+p.z*v*g+(t()-.5)*8}else{const u=t()*Math.PI*2,f=80+t()*650;o=Math.cos(u)*f,r=Math.sin(u)*f}if(this.track.distanceToTrack(o,r)<13||this.isExcluded(o,r))continue;const a=this.track.groundHeightAt(o,r),c=.55+t()*.85,l=t()*Math.PI*2,h=Math.floor(t()*this.shrubVariants.length);this.shrubPlacements.push(this.makePlacement(o,r,a,c,l,h,this.shrubVariants[h]))}}createGroupedPlacements(){const t=yi(9137),e=this.options,n=e.minRoadDistance??13,i=e.maxSlope??35,o=(f,d)=>{const v=(this.track.groundHeightAt(f+2,d)-this.track.groundHeightAt(f-2,d))/4,g=(this.track.groundHeightAt(f,d+2)-this.track.groundHeightAt(f,d-2))/4;return Math.hypot(v,g)},r=(f,d,p=n)=>{var v,g;return!(this.track.distanceToTrack(f,d)<p||this.isExcluded(f,d)||o(f,d)>=Math.tan(i*Math.PI/180)||((g=(v=this.track).waterHeightAt)==null?void 0:g.call(v,f,d))!=null)},a=e.groups??14,[c,l]=e.groupSize??[12,18];for(let f=0;f<a;f+=1){let d=0,p=0,v=!1;for(let m=0;m<100;m+=1){let y,x;if(f%2===0){const M=t(),E=this.track.curve.getPointAt(M),S=this.track.tangentAt(M),_=new A(-S.z,0,S.x).normalize(),T=t()<.5?-1:1,b=25+t()*65;y=E.x+_.x*T*b,x=E.z+_.z*T*b}else{const M=t()*Math.PI*2,E=140+t()*480;y=Math.cos(M)*E,x=Math.sin(M)*E}if(r(y,x,n+3)){d=y,p=x,v=!0;break}}if(!v)continue;const g=c+Math.floor(t()*(l-c+1));for(let m=0;m<g;m+=1)for(let y=0;y<40;y+=1){const x=t()*Math.PI*2,M=Math.sqrt(t())*(8+t()*8),E=d+Math.cos(x)*M,S=p+Math.sin(x)*M;if(!r(E,S))continue;const _=this.track.groundHeightAt(E,S),T=.72+t()*.72,b=t()*Math.PI*2,w=e.conifersOnly?3+Math.floor(t()*2):Math.floor(t()*this.variants.length);this.placements.push(this.makePlacement(E,S,_,T,b,w,this.variants[w]));break}}const h=e.shrubs??120;let u=0;for(;this.shrubPlacements.length<h&&u<h*80;){u+=1;let f,d;if(t()<.72){const y=t(),x=this.track.curve.getPointAt(y),M=this.track.tangentAt(y),E=new A(-M.z,0,M.x).normalize(),S=t()<.5?-1:1,_=n+2+t()*55;f=x.x+E.x*S*_+(t()-.5)*8,d=x.z+E.z*S*_+(t()-.5)*8}else{const y=t()*Math.PI*2,x=80+t()*610;f=Math.cos(y)*x,d=Math.sin(y)*x}if(!r(f,d))continue;const p=this.track.groundHeightAt(f,d),v=.55+t()*.85,g=t()*Math.PI*2,m=Math.floor(t()*this.shrubVariants.length);this.shrubPlacements.push(this.makePlacement(f,d,p,v,g,m,this.shrubVariants[m]))}}makePlacement(t,e,n,i,o,r,a){const c=new A(t,n,e);return{x:t,z:e,ground:n,scale:i,rotation:o,variant:r,nearMatrix:vu(c,o,new A(i,i,i)),farMatrix:vu(c,o,new A(a.width*i,a.height*i,a.width*i))}}createMeshSets(){const t=Math.max(1,this.placements.length),e=Math.max(1,this.shrubPlacements.length);for(const n of this.variants)this.meshSets.push(this.createMeshSet(n,t));for(const n of this.shrubVariants)this.shrubMeshSets.push(this.createMeshSet(n,e))}createMeshSet(t,e){const n=new Nn(t.leafGeometry,t.leafMaterial,e),i=new Nn(t.branchGeometry,t.branchMaterial,e),o=new Ae({map:t.lodTexture,alphaTest:.22,transparent:!1,depthWrite:!0,side:Nt,fog:!0}),r=new Nn(this.crossedPlanes,o,e);for(const a of[n,i,r])a.count=0,a.frustumCulled=!1,a.instanceMatrix.setUsage(pn),this.group.add(a);return n.castShadow=!0,n.receiveShadow=!1,i.castShadow=!0,i.receiveShadow=!0,r.castShadow=!1,r.receiveShadow=!1,{nearLeaves:n,nearBranches:i,far:r}}update(t,e,n=!1){this.built&&(!n&&this.lastCamera.distanceToSquared(t)<16&&e-this.lastElapsed<.25||(this.updateSet(this.placements,this.variants,this.meshSets,t,90),this.updateSet(this.shrubPlacements,this.shrubVariants,this.shrubMeshSets,t,58),this.lastCamera.copy(t),this.lastElapsed=e))}updateSet(t,e,n,i,o){const r=e.map(()=>[]),a=e.map(()=>[]),c=o*o;for(const l of t){const h=l.x-i.x,u=l.z-i.z;h*h+u*u<c?r[l.variant].push(l.nearMatrix):a[l.variant].push(l.farMatrix)}n.forEach((l,h)=>{this.writeInstances(l.nearLeaves,r[h]),this.writeInstances(l.nearBranches,r[h]),this.writeInstances(l.far,a[h])})}writeInstances(t,e){t.count=e.length,e.forEach((n,i)=>t.setMatrixAt(i,n)),t.instanceMatrix.needsUpdate=!0}}function Ul(s){return()=>{s|=0,s=s+1831565813|0;let t=Math.imul(s^s>>>15,1|s);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Vx(s,t,e){const n=new me;return n.position.copy(s),n.rotation.y=t,n.scale.copy(e),n.updateMatrix(),n.matrix.clone()}function Hx(){const s=document.createElement("canvas");s.width=64,s.height=256;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć tekstury pojedynczego źdźbła");const e=t.createLinearGradient(0,0,64,0);e.addColorStop(0,"#aebc96"),e.addColorStop(.42,"#e2e8cd"),e.addColorStop(.58,"#e2e8cd"),e.addColorStop(1,"#aebc96"),t.fillStyle=e,t.fillRect(0,0,64,256);const n=Ul(7721);for(let o=0;o<90;o+=1){const r=n()*64;t.strokeStyle=n()<.5?"rgba(70,88,48,0.10)":"rgba(245,248,218,0.12)",t.lineWidth=.35+n()*.55,t.beginPath(),t.moveTo(r,0),t.lineTo(r+(n()-.5)*2,256),t.stroke()}t.strokeStyle="rgba(70, 88, 48, 0.28)",t.lineWidth=1.2,t.beginPath(),t.moveTo(32,256),t.lineTo(32,0),t.stroke();const i=new ne(s);return i.colorSpace=qt,i.anisotropy=8,i}function Ha(s,t,e){const n=Ul(e),i=[],o=[],r=[],a=[],c=[],l=[],h=[],u=[],f=[],d=[],p=[],v=[],g=new xt(3233578),m=new xt(10863722),y=new xt(9072709),x=new xt(2044441),M=new xt;for(let S=0;S<s;S+=1){const _=n()*Math.PI*2,T=Math.sqrt(n())*.24,b=Math.cos(_)*T,w=Math.sin(_)*T,R=n()*Math.PI*2;let D=n()<.025?.32+n()*.18:.07+Math.pow(n(),1.35)*.25,N=.002+n()*.004;n()<.1&&(N*=1.25);let k=.05+n()*.16,G=.08+n()*.25;S%4===0&&(D=.025+n()*.055,N=.003+n()*.005,k=.025+n()*.07,G=.05+n()*.18);const X=n()<.08,it=.78+n()*.3,et=n(),ut=n()*2-1,q=(n()-.5)*2.2,nt=(n()-.5)*.12,B=i.length/3;for(let Y=0;Y<=t;Y+=1){const U=Y/t;M.copy(g).lerp(m,et*.45+U*.48),M.lerp(x,(1-U)*.2),X&&M.lerp(y,.42*U),M.multiplyScalar(it);for(const O of[-1,0,1])i.push(O*.5,U,0),o.push(0,1,0),c.push(b,-.035,w),l.push(Math.cos(R)*k,-D*G,Math.sin(R)*k),h.push(D),u.push(N),f.push(ut),d.push(q),p.push(nt),r.push(M.r,M.g,M.b),a.push(O<0?0:O>0?1:.5,U)}for(let Y=0;Y<t;Y+=1){const U=B+Y*3,O=U+3;v.push(U,U+1,O+1,U,O+1,O),v.push(U+1,U+2,O+2,U+1,O+2,O+1)}}const E=new Wt;return E.setAttribute("position",new ct(i,3)),E.setAttribute("normal",new ct(o,3)),E.setAttribute("aGrassColor",new ct(r,3)),E.setAttribute("uv",new ct(a,2)),E.setAttribute("aRoot",new ct(c,3)),E.setAttribute("aLean",new ct(l,3)),E.setAttribute("aHeight",new ct(h,1)),E.setAttribute("aWidth",new ct(u,1)),E.setAttribute("aFacing",new ct(f,1)),E.setAttribute("aTwist",new ct(d,1)),E.setAttribute("aCurve",new ct(p,1)),E.setIndex(v),E.boundingSphere=new _i(new A(0,.2,0),2),E}function Wx(){const s=new Zc({color:16777215,map:Hx(),alphaTest:0,depthWrite:!0,transparent:!1,vertexColors:!1,side:Nt,emissive:new xt(1515535),emissiveIntensity:.03});return s.onBeforeCompile=t=>{t.uniforms.uTime={value:0},t.vertexShader=`attribute vec3 aRoot;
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
#endif`),s.userData.shader=t},s.customProgramCacheKey=()=>"procedural-grass-player-billboard-v15-lambert",s}class Xx{constructor(t,e){C(this,"group",new Pe);C(this,"material",Wx());C(this,"nearGeometry",Ha(40,2,9101));C(this,"midGeometry",Ha(32,1,9151));C(this,"farGeometry",Ha(8,1,9201));C(this,"chunks",[]);C(this,"built",!1);C(this,"lastCamera",new A(Number.POSITIVE_INFINITY,0,0));C(this,"lastElapsed",Number.NEGATIVE_INFINITY);C(this,"clumps",0);this.track=t,this.isExcluded=e}get clumpCount(){return this.clumps}build(){if(this.built)return;this.built=!0;const t=Ul(77123),e=32;for(let n=0;n<e;n+=1){const i=[],o=2800+Math.floor(t()*400),r=(d,p,v,g)=>{var w,R,L;const m=this.track.curve.getPointAt(d),y=this.track.curve.getTangentAt(d).normalize(),x=new A(-y.z,0,y.x).normalize(),M=m.x+x.x*p*v+y.x*g,E=m.z+x.z*p*v+y.z*g,S=this.track.distanceToTrack(M,E),_=((w=this.track.map)==null?void 0:w.id)==="gory";if(S<8.9||(v>11||_)&&this.isExcluded(M,E))return;const T=((L=(R=this.track).sceneryGroundHeightAt)==null?void 0:L.call(R,M,E))??this.track.groundHeightAt(M,E),b=.9+t()*.9;i.push(Vx(new A(M,T+.015,E),t()*Math.PI*2,new A(b*(.9+t()*.3),b*(.95+t()*.45),b*(.9+t()*.3))))},a=Math.floor(o*.68);for(let d=0;d<a;d+=1){const p=(n+(d+.5)/a)/e,v=d%2===0?-1:1,g=9.15+t()*5.4,m=(t()-.5)*(this.track.length/e/a)*.65;r(p,v,g,m)}let c=0;for(;i.length<o&&c<o*12;){c+=1;const d=(n+t())/e,p=t()<.5?-1:1,v=t()<.45?9+t()*7:11+Math.pow(t(),2.8)*40,g=(t()-.5)*(this.track.length/e)*.92;r(d,p,v,g)}this.clumps+=i.length;const l=new Nn(this.nearGeometry,this.material,Math.max(1,i.length)),h=new Nn(this.midGeometry,this.material,Math.max(1,i.length)),u=new Nn(this.farGeometry,this.material,Math.max(1,i.length));for(const d of[l,h,u])d.count=i.length,d.frustumCulled=!1,d.receiveShadow=!0,d.castShadow=!1,i.forEach((p,v)=>d.setMatrixAt(v,p)),d.instanceMatrix.needsUpdate=!0,d.visible=!1,this.group.add(d);const f=this.track.curve.getPointAt((n+.5)/e);this.chunks.push({center:f,radius:this.track.length/e*.65+35,matrices:i,near:l,mid:h,far:u})}this.group.name="procedural-grass"}update(t,e,n=!1){var o;if(!this.built)return;const i=this.material.userData.shader;if((o=i==null?void 0:i.uniforms)!=null&&o.uTime&&(i.uniforms.uTime.value=e),!(!n&&this.lastCamera.distanceToSquared(t)<16&&e-this.lastElapsed<.2)){for(const r of this.chunks){const a=r.center.x-t.x,c=r.center.z-t.z,l=Math.hypot(a,c),h=l<40,u=!h&&l<68,f=!h&&!u&&l<245;if(r.near.visible=h,r.mid.visible=u,r.far.visible=f,u){const d=bt.clamp(1-(l-40)/28*.5,.5,1);r.mid.count=Math.max(1,Math.floor(r.matrices.length*d))}if(f){const d=bt.clamp(1-(l-68)/177*.68,.3,1);r.far.count=Math.max(1,Math.floor(r.matrices.length*d))}}this.lastCamera.copy(t),this.lastElapsed=e}}}const Ge=[151,160,137,91,90,15,131,13,201,95,96,53,194,233,7,225,140,36,103,30,69,142,8,99,37,240,21,10,23,190,6,148,247,120,234,75,0,26,197,62,94,252,219,203,117,35,11,32,57,177,33,88,237,149,56,87,174,20,125,136,171,168,68,175,74,165,71,134,139,48,27,166,77,146,158,231,83,111,229,122,60,211,133,230,220,105,92,41,55,46,245,40,244,102,143,54,65,25,63,161,1,216,80,73,209,76,132,187,208,89,18,169,200,196,135,130,116,188,159,86,164,100,109,198,173,186,3,64,52,217,226,250,124,123,5,202,38,147,118,126,255,82,85,212,207,206,59,227,47,16,58,17,182,189,28,42,223,183,170,213,119,248,152,2,44,154,163,70,221,153,101,155,167,43,172,9,129,22,39,253,19,98,108,110,79,113,224,232,178,185,112,104,218,246,97,228,251,34,242,193,238,210,144,12,191,179,162,241,81,51,145,235,249,14,239,107,49,192,214,31,181,199,106,157,184,84,204,176,115,121,50,45,127,4,150,254,138,236,205,93,222,114,67,29,24,72,243,141,128,195,78,66,215,61,156,180];for(let s=0;s<256;s++)Ge[256+s]=Ge[s];function Wa(s){return s*s*s*(s*(s*6-15)+10)}function Pi(s,t,e){return t+s*(e-t)}function ui(s,t,e,n){const i=s&15,o=i<8?t:e,r=i<4?e:i==12||i==14?t:n;return((i&1)==0?o:-o)+((i&2)==0?r:-r)}class qx{noise(t,e,n){const i=Math.floor(t),o=Math.floor(e),r=Math.floor(n),a=i&255,c=o&255,l=r&255;t-=i,e-=o,n-=r;const h=t-1,u=e-1,f=n-1,d=Wa(t),p=Wa(e),v=Wa(n),g=Ge[a]+c,m=Ge[g]+l,y=Ge[g+1]+l,x=Ge[a+1]+c,M=Ge[x]+l,E=Ge[x+1]+l;return Pi(v,Pi(p,Pi(d,ui(Ge[m],t,e,n),ui(Ge[M],h,e,n)),Pi(d,ui(Ge[y],t,u,n),ui(Ge[E],h,u,n))),Pi(p,Pi(d,ui(Ge[m+1],t,e,f),ui(Ge[M+1],h,e,f)),Pi(d,ui(Ge[y+1],t,u,f),ui(Ge[E+1],h,u,f))))}}const Rn="Góry i horyzont…",Pn=60;function Un(s){return Math.max(0,Math.min(1,s))}function ys(s,t,e){const n=Un((s-t)/(e-t));return n*n*(3-2*n)}const Yx=new qx;function Fl(s,t,e){return Un(Yx.noise(s,t,e)*.5+.5)}function Ss(s,t,e,n=5){let i=0,o=.5,r=1,a=0;for(let c=0;c<n;c+=1)i+=Fl(s*r,t*r,e+c*19)*o,a+=o,o*=.5,r*=2.03;return i/a}function yu(s,t,e,n=6){let i=0,o=.56,r=1,a=1,c=0;for(let l=0;l<n;l+=1){const h=Fl(s*r,t*r,e+l*37),u=1-Math.abs(h*2-1);i+=u*u*o*a,c+=o,a=Un(.25+u*1.15),o*=.5,r*=2.07}return Un(i/c)}function jx(){const s=new St({vertexColors:!0,roughness:.94,metalness:0,side:Nt});return s.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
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
      `)},s.customProgramCacheKey=()=>"procedural-mountain-detail-v2",s}function $x(s,t,e,n,i,o,r){const a=Un(n/Math.max(1,o.base+o.peak)),c=Ss(t*.025,e*.025,o.seed+80,3),l=Ss(t*.11,e*.11,o.seed+91,2),h=new xt(5203269).lerp(new xt(7897187),c),u=new xt(2901557).lerp(new xt(4610883),c*.65),f=new xt(5265502).lerp(new xt(8225672),c*.72+l*.16),d=new xt(15660280);a<.2?s.copy(h).lerp(u,ys(a,.08,.2)*.65):a<.52?s.copy(u).lerp(f,ys(i,.18,.62)*.82):s.copy(f);const p=ys(i,.24,.62);s.lerp(f,p*(a>.2?.72:.16));const v=.5+.5*Math.sin(n*.32+c*5);s.lerp(new xt(3490638),p*v*.2);const g=.58+c*.12,m=o.snow*ys(a,g,g+.18)*(1-ys(i,.18,.5));s.lerp(d,m*.98),s.lerp(new xt(8557992),Un(o.haze+r*.075))}function Zx(s,t,e){const n=Math.hypot(t,e),i=Un((n-s.inner)/Math.max(1,s.outer-s.inner)),o=Math.pow(Math.max(0,Math.sin(Math.PI*i)),.68),r=t+(Ss(t*.003,e*.003,s.seed+4,3)-.5)*150,a=e+(Ss(t*.003,e*.003,s.seed+9,3)-.5)*150,c=Ss(r*.0018,a*.0018,s.seed,4),l=yu(r*.0032,a*.0032,s.seed+17,6),h=yu(r*.009,a*.009,s.seed+23,4),u=Ss(r*.025,a*.025,s.seed+29,3),f=.78+.22*Fl(Math.atan2(e,t)*3.2+s.seed,s.seed,s.seed+44),d=.3+c*1.1,p=Math.max(0,.035+Math.pow(l,1.35)*d+h*.075*(.35+c)+u*.025);return o*f*(s.base+s.peak*p)}function Kx(s,t,e,n){return Zx(s,t,e)}function Jx(){const s=document.createElement("canvas");s.width=128,s.height=256;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć tekstury lasu");t.clearRect(0,0,128,256);let e=991;const n=()=>(e=e*1664525+1013904223>>>0,e/4294967296);t.strokeStyle="#3b3028",t.lineWidth=5,t.beginPath(),t.moveTo(64,255),t.lineTo(64,25),t.stroke();for(let o=0;o<17;o+=1){const r=35+o*12,a=12+o*3.1;for(const c of[-1,1]){t.strokeStyle=o%3===0?"#355239":"#2d4934",t.lineWidth=3+n()*3,t.beginPath(),t.moveTo(64,r+12),t.lineTo(64+c*a,r),t.stroke();for(let l=0;l<9;l+=1){const h=l/8,u=64+c*a*h,f=r+12-12*h;t.strokeStyle=n()>.5?"#42603e":"#294632",t.lineWidth=1.2,t.beginPath(),t.moveTo(u,f),t.lineTo(u+c*(4+n()*7),f-5-n()*7),t.stroke()}}}const i=new ne(s);return i.colorSpace=qt,i.anisotropy=4,i.generateMipmaps=!1,i.minFilter=an,i}function Qx(){const s=[],t=[],e=[],n=[];for(const o of[0,Math.PI/2]){const r=Math.cos(o),a=Math.sin(o),c=s.length/3;for(const[l,h,u,f]of[[-.5,0,0,0],[.5,0,1,0],[-.5,1,0,1],[.5,1,1,1]])s.push(l*r,h,l*a),t.push(0,1,0),e.push(u,f);n.push(c,c+1,c+2,c+1,c+3,c+2)}const i=new Wt;return i.setAttribute("position",new ct(s,3)),i.setAttribute("normal",new ct(t,3)),i.setAttribute("uv",new ct(e,2)),i.setIndex(n),i}async function ty(s,t,e,n,i,o,r,a){let c=r>>>0;const l=()=>(c=c*1664525+1013904223>>>0,c/4294967296),h=[],u=[],f=new me;let d=performance.now();for(let v=0;v<3e4&&h.length<4e3;v+=1){v%128===0&&performance.now()-d>=Pn&&(await a(Rn),d=performance.now());const g=l()*Math.PI*2,m=.08+l()*.66,y=bt.lerp(t.inner,t.outer,m),x=Math.cos(g)*y,M=Math.sin(g)*y,E=n(x,M,m),S=E/Math.max(1,t.base+t.peak),_=Math.abs(n(x+12,M,m)-E)/12,T=Math.abs(n(x,M+12,m)-E)/12;if(S<.07||S>.43||Math.hypot(_,T)>.72)continue;const b=e.groundHeightAt(x,M),w=7+l()*12;f.position.set(x,b-.5+E,M),f.rotation.set(0,l()*Math.PI*2,0),f.scale.set(w*(.45+l()*.3),w,w*(.45+l()*.3)),f.updateMatrix(),h.push(f.matrix.clone()),u.push(new xt(10466720).lerp(new xt(12636376),t.haze*.5+l()*.05))}if(h.length===0)return;const p=new Nn(o,i,h.length);h.forEach((v,g)=>{p.setMatrixAt(g,v),p.setColorAt(g,u[g])}),p.instanceMatrix.needsUpdate=!0,p.instanceColor&&(p.instanceColor.needsUpdate=!0),p.frustumCulled=!1,p.castShadow=!1,p.receiveShadow=!1,s.add(p)}function zr(s,t,e,n,i){const o=t-1,r=Math.max(0,Math.min(o-1,Math.floor(e))),a=Math.max(0,Math.min(o-1,Math.floor(n))),c=bt.clamp(e-r,0,1),l=bt.clamp(n-a,0,1),h=t+1,u=s[a*h+r],f=s[a*h+r+1],d=s[(a+1)*h+r],p=s[(a+1)*h+r+1],v=bt.lerp(bt.lerp(u,f,c),bt.lerp(d,p,c),l),g=((f-u)*(1-l)+(p-d)*l)/i,m=((d-u)*(1-c)+(p-f)*c)/i;return{height:v,gradientX:g,gradientZ:m}}function ey(s,t,e,n,i){const o=t-1,r=Math.max(0,Math.min(o-1,Math.floor(e))),a=Math.max(0,Math.min(o-1,Math.floor(n))),c=bt.clamp(e-r,0,1),l=bt.clamp(n-a,0,1),h=t+1;s[a*h+r]+=i*(1-c)*(1-l),s[a*h+r+1]+=i*c*(1-l),s[(a+1)*h+r]+=i*(1-c)*l,s[(a+1)*h+r+1]+=i*c*l}function*ny(s,t,e,n,i,o=0,r=3){let a=i>>>0;const c=()=>(a=a*1664525+1013904223>>>0,a/4294967296),l=r,h=[];let u=0;for(let p=-l;p<=l;p+=1)for(let v=-l;v<=l;v+=1){const g=Math.hypot(v,p);if(g>l)continue;const m=1-g/l;h.push({x:v,z:p,weight:m}),u+=m}h.forEach(p=>{p.weight/=u});const f=t-2;let d=performance.now();for(let p=0;p<n;p+=1){let v=2+c()*(f-4),g=2+c()*(f-4);for(let S=0;S<24;S+=1){const _=2+c()*(f-4),T=2+c()*(f-4);if(v=_,g=T,zr(s,t,v,g,e).height>=o)break}let m=c()*2-1,y=c()*2-1,x=1,M=1,E=0;for(let S=0;S<32;S+=1){const _=zr(s,t,v,g,e);m=m*.08-_.gradientX*.92,y=y*.08-_.gradientZ*.92;const T=Math.hypot(m,y);if(T<1e-5)break;m/=T,y/=T;const b=v+m,w=g+y;if(b<1||b>f-1||w<1||w>f-1)break;const L=zr(s,t,b,w,e).height-_.height,D=Math.max(-L,e*.012)*x*M*5;if(E>D||L>0){const N=L>0?Math.min(L,E):(E-D)*.28;E-=N,ey(s,t,v,g,N)}else{const N=Math.min((D-E)*.32,Math.max(0,-L)*.5);let k=N;for(const G of h){const $=Math.round(v)+G.x,X=Math.round(g)+G.z;if($<0||$>t||X<0||X>t)continue;const it=X*(t+1)+$,et=Math.min(s[it],N*G.weight);s[it]-=et,k-=et,E+=et}k>0&&(E+=k*.15)}if(x=Math.sqrt(Math.max(.01,x*x+L*3.5)),M*=.985,v=b,g=w,M<.01)break}p%128===127&&performance.now()-d>=Pn&&(yield,d=performance.now())}for(let p=0;p<s.length;p+=1)s[p]=Math.max(0,s[p]),p%4096===4095&&performance.now()-d>=Pn&&(yield,d=performance.now())}async function iy(s,t,e,n,i,o,r,a){const c=ny(s,t,e,n,i,o,r);let l=c.next();for(;!l.done;)await a(Rn),l=c.next()}async function sy(s,t){const e=s.getAttribute("position"),n=s.getIndex();if(!n){s.computeVertexNormals();return}const i=new Ee(new Float32Array(e.count*3),3);s.setAttribute("normal",i);const o=new A,r=new A,a=new A,c=new A,l=new A,h=new A,u=new A,f=new A;let d=performance.now();for(let v=0;v<n.count;v+=3){const g=n.getX(v),m=n.getX(v+1),y=n.getX(v+2);o.fromBufferAttribute(e,g),r.fromBufferAttribute(e,m),a.fromBufferAttribute(e,y),u.subVectors(a,r),f.subVectors(o,r),u.cross(f),c.fromBufferAttribute(i,g),l.fromBufferAttribute(i,m),h.fromBufferAttribute(i,y),c.add(u),l.add(u),h.add(u),i.setXYZ(g,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z),i.setXYZ(y,h.x,h.y,h.z),v%6144===6141&&performance.now()-d>=Pn&&(await t(Rn),d=performance.now())}const p=new A;for(let v=0;v<i.count;v+=1)p.fromBufferAttribute(i,v),p.normalize(),i.setXYZ(v,p.x,p.y,p.z),v%2048===2047&&performance.now()-d>=Pn&&(await t(Rn),d=performance.now());i.needsUpdate=!0}async function oy(s,t){const e=[{inner:780,outer:1120,base:4,peak:48,seed:2.2,snow:0,haze:.04},{inner:1050,outer:1700,base:25,peak:310,seed:5.7,snow:.62,haze:.1},{inner:1600,outer:2300,base:35,peak:390,seed:9.1,snow:.92,haze:.2}],n=512,i=5200,o=i/n,r=n+1,a=new Float32Array(r*r);let c=performance.now();for(let S=0;S<=n;S+=1){const _=(S/n-.5)*i;for(let T=0;T<=n;T+=1){const b=(T/n-.5)*i,w=Math.hypot(b,_);let R=0;for(const L of e){const D=(w-L.inner)/(L.outer-L.inner);D<=0||D>=1||(R=Math.max(R,Kx(L,b,_)))}a[S*r+T]=R}S%4===3&&performance.now()-c>=Pn&&(await t(Rn),c=performance.now())}await iy(a,n,o,8e4,1201,8,2,t),c=performance.now();for(let S=0;S<=n;S+=1){const _=(S/n-.5)*i;for(let T=0;T<=n;T+=1){const b=(T/n-.5)*i,w=S*r+T,R=Math.hypot(b,_),L=i/2-Math.max(Math.abs(b),Math.abs(_));a[w]=R<760?0:a[w]*ys(L,0,250)}S%4===3&&performance.now()-c>=Pn&&(await t(Rn),c=performance.now())}const l=(S,_)=>zr(a,n,(S/i+.5)*n,(_/i+.5)*n,o).height,h=[],u=[],f=[],d=[];c=performance.now();for(let S=0;S<=n;S+=1){const _=(S/n-.5)*i;for(let T=0;T<=n;T+=1){const b=(T/n-.5)*i,w=a[S*r+T];h.push(b,s.groundHeightAt(b,_)-.8+w,_),d.push(w),u.push(b/90,_/90)}S%4===3&&performance.now()-c>=Pn&&(await t(Rn),c=performance.now())}c=performance.now();for(let S=0;S<n;S+=1){const _=(S/n-.5)*i;for(let T=0;T<n;T+=1){const b=(T/n-.5)*i;if(Math.hypot(b+o*.5,_+o*.5)<760)continue;const w=S*r+T,R=w+1,L=w+r,D=L+1;f.push(w,L,R,R,L,D)}S%8===7&&performance.now()-c>=Pn&&(await t(Rn),c=performance.now())}const p=new Wt;p.setAttribute("position",new ct(h,3)),p.setAttribute("uv",new ct(u,2)),p.setIndex(f),await sy(p,t);const v=p.getAttribute("normal"),g=[],m=[],y=[],x=[],M=new xt;c=performance.now();for(let S=0;S<h.length/3;S+=1){const _=h[S*3],T=h[S*3+2],b=Math.hypot(_,T);let w=e[0];for(const N of e)b>=N.inner&&(w=N);const R=Un((b-w.inner)/(w.outer-w.inner)),L=1-Un(v.getY(S)),D=Un(d[S]/Math.max(1,w.base+w.peak));$x(M,_,T,d[S],L,w,R),g.push(M.r,M.g,M.b),m.push(D),y.push(L),x.push(w.snow),S%1024===1023&&performance.now()-c>=Pn&&(await t(Rn),c=performance.now())}p.setAttribute("color",new ct(g,3)),p.setAttribute("mountainElevation",new ct(m,1)),p.setAttribute("mountainSlope",new ct(y,1)),p.setAttribute("mountainSnow",new ct(x,1)),p.computeBoundingSphere();const E=new lt(p,jx());return E.receiveShadow=!1,E.frustumCulled=!1,E.name="procedural-eroded-mountain-terrain",{mesh:E,heightAt:l,ranges:e}}class ry{constructor(t){C(this,"group",new Pe);this.ground=t}async build(t){if(this.group.children.length>0)return;await t(Rn);const e=await oy(this.ground,t);this.group.add(e.mesh);const n=new Ae({map:Jx(),alphaTest:.08,side:Nt,color:16777215,fog:!0}),i=Qx();for(const[o,r]of e.ranges.entries())await ty(this.group,r,this.ground,(a,c)=>e.heightAt(a,c),n,i,4100+o*97,t);this.group.name="procedural-mountains"}}const nf=[{from:.215,to:.262,side:-1},{from:.36,to:.4,side:1},{from:.515,to:.56,side:-1},{from:.6,to:.632,side:-1},{from:.668,to:.704,side:1},{from:.77,to:.812,side:-1},{from:.925,to:.965,side:-1}],$n=[.872,.9],sf=(s,t,e)=>Math.max(t,Math.min(e,s)),nn=(s,t,e)=>{const n=sf((s-t)/(e-t),0,1);return n*n*(3-2*n)},ur=(s,t,e)=>s+(t-s)*e;function Nr(s,t,e=nf){let n=0;for(const i of e)i.side===t&&(n=Math.max(n,nn(s,i.from-.004,i.from+.004)*(1-nn(s,i.to-.004,i.to+.004))));return n}function ay(s){const t=s.length,e=s[Math.round(($n[0]+$n[1])/2*t)],n={x:e.nz,z:-e.nx},i=64,o=new Map;for(let a=0;a<t;a+=1){const c=s[a],l=`${Math.floor(c.x/i)},${Math.floor(c.z/i)}`,h=o.get(l);h?h.push(a):o.set(l,[a])}const r=(a,c)=>{const l=Math.floor(a/i),h=Math.floor(c/i);let u=Number.POSITIVE_INFINITY,f=0;const d=4;let p=0;for(;p<d;p+=1){for(let v=-p;v<=p;v+=1)for(let g=-p;g<=p;g+=1){if(p>0&&Math.max(Math.abs(v),Math.abs(g))!==p)continue;const m=o.get(`${l+v},${h+g}`);if(m)for(const y of m){const x=s[y],M=(x.x-a)**2+(x.z-c)**2;M<u&&(u=M,f=y)}}if(u<Number.POSITIVE_INFINITY&&Math.sqrt(u)<=p*i)break}if(u===Number.POSITIVE_INFINITY||p>=d)for(let v=0;v<t;v+=1){const g=s[v],m=(g.x-a)**2+(g.z-c)**2;m<u&&(u=m,f=v)}return{index:f,distanceSquared:u}};return(a,c,l=0)=>{const h=r(a,c),u=s[h.index],f=h.distanceSquared;let d=0,p=0;for(let R=0;R<t;R+=4){const L=s[R],D=(L.x-a)**2+(L.z-c)**2,N=1/Math.max(D,16)**1.6;d+=N,p+=N*L.y}const v=Math.sqrt(f),g=(a-u.x)*u.nx+(c-u.z)*u.nz>=0?1:-1,m=ur(u.y-.2,p/d,nn(v,12,30)),y=Nr(u.u,g)*(1-nn(v,24,52))*nn(v,9.6,14)*13;let x=!1;for(let R=0,L=t-4;R<t;L=R,R+=4){const D=s[R],N=s[L];D.z>c!=N.z>c&&a<(N.x-D.x)*(c-D.z)/(N.z-D.z)+D.x&&(x=!x)}const M=(R,L)=>Math.sin(R*.083+L*.061)*1+Math.sin(R*.19-L*.23)*.6+Math.cos(R*.031-L*.047)*2.2+Math.cos(R*.41+L*.37)*.25;let E;if(x){const R=1/(1+Math.exp((a+.25*c+14)/9)),L=m+sf(v-12.5,0,45)*.8+M(a,c)*nn(v,13,28),D=Math.max(m-Math.max(0,v-12)*1.7-y,-19+M(a,c)*.5);E=ur(L,D,R)}else{const R=ur(-38,l,nn(v,170,420))+M(a,c)*nn(v,30,60)*.8;E=Math.max(m-Math.max(0,v-12)*1.5-y,R)}const S=1-Math.abs(Math.sin(a*.115+Math.sin(c*.071)*1.7)*Math.cos(c*.097+Math.sin(a*.053)*1.9)),_=1-Math.abs(Math.sin(a*.31-c*.12+2.1)*Math.cos(c*.29+a*.17));E-=nn(v,13,24)*(1-nn(v,48,85))*nn(Math.abs(E-m),3,14)*((1-S*S)*6.5+(1-_)*2.4);const T=(a-e.x)*n.x+(c-e.z)*n.z,b=(a-e.x)*e.nx+(c-e.z)*e.nz,w=(1-nn(Math.abs(T),15,32))*(1-nn(Math.abs(b),55,85));return Math.min(E,ur(E,-12,w))}}const cy=[[305.15,95.57],[302.76,20.25],[302.4,-64.8],[302.4,-151.2],[226.8,-226.8],[118.8,-183.6],[0,0],[-54,75.6],[-111.93,139.9],[-180.14,143.77],[-241.53,167.96],[-313.2,118.8],[-324,32.4],[-280.8,-43.2],[-313.2,-129.6],[-226.8,-183.6],[-151.2,-97.2],[-69.13,-110.03],[0,0],[64.8,97.2],[140.4,172.8],[211.53,148.67],[267.92,171.21],[309.05,134.32]],ly=cy.map(([s,t],e)=>{let n=.22+.12*Math.sin(e*1.7);return e===6&&(n=.22),e===18&&(n=9.5),(e===17||e===19)&&(n=5.4),(e===16||e===20)&&(n=.65),[s,t,n]}),hy=[[-214.7,-194.36,20],[-113,-201.14,20],[-22.6,-203.4,21],[54.24,-178.54,24],[117.52,-194.36,28],[178.54,-144.64,32],[187.58,-74.58,36],[133.34,-36.16,40],[56.5,-51.98,43],[-20.34,-36.16,46],[-67.8,-4.52,49],[-51.98,42.94,51],[9.04,51.98,53],[74.58,29.38,55],[142.38,42.94,58],[195.49,81.36,60],[187.58,135.6,62],[126.56,151.42,63],[56.5,122.04,63],[-22.6,149.16,62],[-94.92,115.26,60],[-167.24,142.38,57],[-244.08,113,53],[-264.42,47.46,48],[-212.44,0,43],[-219.22,-56.5,38],[-296.06,-79.1,32],[-332.22,-140.12,26],[-291.54,-189.84,22]],uy=[{u:.055,lane:-4,kind:"ERS"},{u:.055,lane:4,kind:"ERS"},{u:.12,lane:0,kind:"ERS"},{u:.2,lane:-3,kind:"ERS"},{u:.2,lane:3,kind:"ERS"},{u:.33,lane:0,kind:"ERS"},{u:.44,lane:-4,kind:"ERS"},{u:.44,lane:4,kind:"ERS"},{u:.5,lane:0,kind:"ERS"},{u:.585,lane:0,kind:"ERS"},{u:.645,lane:-3,kind:"ERS"},{u:.645,lane:3,kind:"ERS"},{u:.74,lane:0,kind:"ERS"},{u:.825,lane:0,kind:"ERS"},{u:.91,lane:-3,kind:"ERS"},{u:.91,lane:3,kind:"ERS"},{u:.98,lane:0,kind:"ERS"},{u:.03,lane:0,kind:"TURBO"},{u:.29,lane:0,kind:"TURBO"},{u:.455,lane:0,kind:"TURBO"}],As={tor:{id:"tor",name:"Tor",points:ly,tireBarriers:!0,buildings:{pitLane:!0,pitBuilding:!0,grandstand:!0,hut:!0},look:{programKey:"procedural-ground-detail-v1",ambientColor:9284041,ambientIntensity:.12}},gory:{id:"gory",name:"Górska droga",points:hy,terrain:ay,terrainGrid:{minX:-460,maxX:320,minZ:-330,maxZ:270,step:3},openEdges:nf,bridge:$n,tireBarriers:!1,buildings:{pitLane:!1,pitBuilding:!1,grandstand:!1,hut:!1},itemBoxes:uy,look:{programKey:"procedural-ground-detail-v2-rock",groundRock:!0,sunOffset:[-96,27,34],sunColor:16756330,sunIntensity:4.8,hemisphereSky:10727134,hemisphereGround:6968388,hemisphereIntensity:1.1,ambientColor:9284041,ambientIntensity:.3,fogColor:13212812,fogNear:320,fogFar:3e3,skySunset:!0,skyZenith:2574735,skyHorizon:15247480,background:13212812,cloudColor:15771532,water:{level:-13.4,color:1455164,roughness:.16,envMapIntensity:1.6},stoneBridge:!0,vegetation:{grouped:!0,conifersOnly:!1,groups:14,groupSize:[12,18],minRoadDistance:13,maxSlope:35,shrubs:120,boulders:28}}}},dy=[As.tor,As.gory],of="turbo-race-map-v1";function Ol(){try{return window.localStorage.getItem(of)==="gory"?As.gory:As.tor}catch{return As.tor}}function fy(s){try{window.localStorage.setItem(of,s)}catch{}}const Vt=16,Cn=.03,fn=.04,di=1440,Mu=1600,tn=520,dr=2400,py=1;function Ii(s){return(s%1+1)%1}function my(s){return Math.atan2(Math.sin(s),Math.cos(s))}function Bn(s){return()=>{s|=0,s=s+1831565813|0;let t=Math.imul(s^s>>>15,1|s);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function fi(s,t=0,e=new A(1,1,1),n=0,i=0){const o=new me;return o.position.copy(s),o.rotation.order="YXZ",o.rotation.y=t,o.rotation.x=n,o.rotation.z=i,o.scale.copy(e),o.updateMatrix(),o.matrix.clone()}function gy(s,t,e){const n=t.clone().sub(s),i=n.length(),o=new me;return o.position.copy(s).add(t).multiplyScalar(.5),o.quaternion.setFromUnitVectors(new A(0,1,0),n.normalize()),o.scale.set(e,i,e),o.updateMatrix(),o.matrix.clone()}function gs(s,t,e=0,n=0,i=new A(1,1,1)){const o=new A(-t.z,0,t.x).normalize(),r=s.clone().addScaledVector(o,e);return r.y+=n,fi(r,Math.atan2(t.x,t.z),i,-Math.asin(bt.clamp(t.y,-1,1)))}function Xa(){const s=document.createElement("canvas");s.width=256,s.height=256;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć tekstury betonu");t.fillStyle="#a2a7a8",t.fillRect(0,0,256,256);const e=Bn(377);for(let i=0;i<12e3;i+=1){const o=Math.floor(125+e()*75);t.fillStyle=`rgba(${o}, ${o+2}, ${o+3}, ${.08+e()*.18})`,t.fillRect(Math.floor(e()*256),Math.floor(e()*256),1+(i%7===0?1:0),1)}for(let i=0;i<24;i+=1)t.fillStyle=`rgba(120, 120, 120, ${.025+e()*.04})`,t.beginPath(),t.ellipse(e()*256,e()*256,5+e()*25,3+e()*14,e()*Math.PI,0,Math.PI*2),t.fill();const n=new ne(s);return n.wrapS=fe,n.wrapT=fe,n.anisotropy=4,n.colorSpace=qt,n}function vy(){const s=document.createElement("canvas");s.width=256,s.height=256;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć tekstury skał");const e=Bn(614);t.fillStyle="#817e76",t.fillRect(0,0,256,256);for(let i=0;i<24e3;i+=1){const o=Math.floor(72+e()*92),r=Math.floor(e()*9);t.fillStyle=`rgba(${o+r}, ${o+r-2}, ${o-5}, ${.12+e()*.3})`;const a=e()>.97?3:e()>.8?2:1;t.fillRect(Math.floor(e()*256),Math.floor(e()*256),a,a)}t.lineCap="round";for(let i=0;i<34;i+=1){let o=e()*256,r=e()*256;const a=Math.floor(42+e()*20);t.strokeStyle=`rgba(${a}, ${a+1}, ${a}, 0.20)`,t.lineWidth=.5+e()*1.4,t.beginPath(),t.moveTo(o,r);for(let c=0;c<4;c+=1)o+=(e()-.5)*24,r+=5+e()*15,t.lineTo(o,r);t.stroke()}const n=new ne(s);return n.wrapS=fe,n.wrapT=fe,n.repeat.set(2,2),n.anisotropy=4,n.colorSpace=qt,n}function xy(){const s=document.createElement("canvas");s.width=1024,s.height=1024;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć tekstury kamiennego mostu");const e=Bn(923),n=4,i=3.2,o=s.width/n,r=s.height/i,a=.02;t.fillStyle="rgb(108,102,96)",t.fillRect(0,0,s.width,s.height);const c=.4,l=Math.round(i/c);for(let u=0;u<l;u+=1){let f=u%2===0?0:-.4;for(;f<n;){const d=.5+e()*.6,p=e(),v=()=>(e()-.5)*5,g=Math.round(bt.clamp(140+42*p+v(),140,182)),m=Math.round(bt.clamp(133+40*p+v(),133,173)),y=Math.round(bt.clamp(126+36*p+v(),126,162));t.fillStyle=`rgb(${g},${m},${y})`;const x=u*c;for(const M of[-n,0,n])t.fillRect((f+M)*o+a*o*.5,x*r+a*r*.5,Math.max(1,(d-a)*o),Math.max(1,(c-a)*r));for(let M=0;M<7;M+=1){const E=e()>.5?215:75;t.fillStyle=`rgba(${E},${E-5},${E-10},${.025+e()*.055})`,t.fillRect((f+e()*d)*o,(x+e()*c)*r,1+e()*5,1+e()*4)}f+=d}}for(let u=0;u<42;u+=1){const f=e()*s.width,d=2+e()*9,p=s.height*(.18+e()*.48),v=t.createLinearGradient(0,0,0,p);v.addColorStop(0,"rgba(60,55,50,0.12)"),v.addColorStop(.45,"rgba(60,55,50,0.035)"),v.addColorStop(1,"rgba(60,55,50,0)"),t.fillStyle=v,t.fillRect(f,0,d,p)}const h=new ne(s);return h.wrapS=fe,h.wrapT=fe,h.repeat.set(1/n,1/i),h.anisotropy=4,h.colorSpace=qt,h}function yy(){const s=Sx(new Rl(1,2)),t=s.getAttribute("position"),e=new A;for(let n=0;n<t.count;n+=1){e.fromBufferAttribute(t,n);const i=e.x,o=e.y,r=e.z,a=.82+Math.sin(i*7.3+o*4.1)*.13+Math.sin(o*11.7+r*6.2)*.1+Math.cos(r*15.1-i*5.4)*.07;e.multiplyScalar(a),e.y*=.88,t.setXYZ(n,e.x,e.y,e.z)}return s.computeVertexNormals(),s.computeBoundingSphere(),s}function My(s,t){const e=s.getAttribute("position").count,n=new Float32Array(e*3);for(let i=0;i<e;i+=1)n[i*3]=t.r,n[i*3+1]=t.g,n[i*3+2]=t.b;return s.setAttribute("color",new Ee(n,3)),s}function _y(){const s=new we(.009,.014,.34,5);s.translate(0,.17,0);const t=[],e=[],n=[],i=[],o=new xt(5592405),r=new xt(16777215),a=.34;for(let u=0;u<5;u+=1){const f=u/5*Math.PI*2,d=Math.cos(f),p=Math.sin(f),v=-Math.sin(f),g=Math.cos(f),m=(M,E,S)=>new A(d*M+v*E,a+S,p*M+g*E),y=[{point:m(.025,0,0),color:o},{point:m(.045,.012,.004),color:o.clone().lerp(r,.25)},{point:m(.1,.024,.016),color:r},{point:m(.13,0,.025),color:r},{point:m(.1,-.024,.016),color:r},{point:m(.045,-.012,.004),color:o.clone().lerp(r,.25)}],x=t.length/3;for(const M of y)t.push(M.point.x,M.point.y,M.point.z),e.push(M.color.r,M.color.g,M.color.b),n.push(0,0);i.push(x,x+1,x+2,x,x+2,x+3,x,x+3,x+4,x,x+4,x+5)}const c=new Wt;c.setAttribute("position",new ct(t,3)),c.setAttribute("color",new ct(e,3)),c.setAttribute("uv",new ct(n,2)),c.setIndex(i),c.computeVertexNormals();const l=new Yi(.032,8);l.rotateX(-Math.PI/2),l.translate(0,.37,0),My(l,new xt(16761415));const h=wi([c,l],!1);if(c.dispose(),l.dispose(),!h)throw new Error("Nie można zbudować płatków kwiatów");return{stem:s,petals:h}}function wy(){const s=document.createElement("canvas");s.width=512,s.height=512;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć tekstury asfaltu");t.fillStyle="#55585c",t.fillRect(0,0,512,512);const e=Bn(917);t.fillStyle="rgba(35, 38, 40, 0.075)",t.fillRect(92,0,62,512),t.fillRect(350,0,62,512),t.fillStyle="rgba(135, 139, 141, 0.045)",t.fillRect(170,0,18,512),t.fillRect(320,0,18,512);for(let i=0;i<42;i+=1){const o=e()>.52;t.fillStyle=o?`rgba(155, 158, 158, ${.025+e()*.055})`:`rgba(42, 44, 46, ${.025+e()*.055})`,t.beginPath(),t.ellipse(e()*512,e()*512,12+e()*75,8+e()*45,e()*Math.PI,0,Math.PI*2),t.fill()}for(let i=0;i<24e3;i+=1){const o=Math.floor(52+e()*82);t.fillStyle=`rgba(${o}, ${o}, ${o+2}, ${.24+e()*.32})`;const r=e()>.965?2:1;t.fillRect(Math.floor(e()*512),Math.floor(e()*512),r,r)}t.strokeStyle="rgba(35, 38, 42, 0.07)",t.lineWidth=1;for(let i=0;i<22;i+=1){const o=e()*512,r=e()*512;t.beginPath(),t.moveTo(o,r),t.lineTo(o+(e()-.5)*24,r+(e()-.5)*24),t.stroke()}const n=new ne(s);return n.wrapS=fe,n.wrapT=fe,n.anisotropy=8,n.repeat.set(1,1),n.colorSpace=qt,n}function _u(){const s=document.createElement("canvas");s.width=256,s.height=256;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć tekstury zużycia asfaltu");t.clearRect(0,0,256,256);const e=Bn(451);for(let i=0;i<38;i+=1)t.fillStyle=`rgba(24, 27, 29, ${.08+e()*.18})`,t.beginPath(),t.ellipse(e()*256,e()*256,5+e()*35,3+e()*18,e()*Math.PI,0,Math.PI*2),t.fill();t.lineCap="round";for(let i=0;i<100;i+=1){const o=e()*256,r=e()*256;t.strokeStyle=`rgba(18, 21, 23, ${.08+e()*.2})`,t.lineWidth=.5+e()*2.2,t.beginPath(),t.moveTo(o,r),t.lineTo(o+(e()-.5)*8,r+12+e()*65),t.stroke()}const n=new ne(s);return n.wrapS=fe,n.wrapT=fe,n.colorSpace=qt,n}function Sy(){const s=document.createElement("canvas");s.width=512,s.height=512;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć tekstury terenu");t.fillStyle="#71805c",t.fillRect(0,0,512,512);const e=Bn(1729);for(let i=0;i<52e3;i+=1){const o=Math.floor(82+e()*92),r=o-10+Math.floor(e()*12),a=o+Math.floor(e()*12),c=o-22+Math.floor(e()*8);t.fillStyle=`rgba(${r}, ${a}, ${c}, ${.15+e()*.25})`;const l=e()>.95?2:1;t.fillRect(Math.floor(e()*512),Math.floor(e()*512),l,l+1)}for(let i=0;i<180;i+=1){const o=e()>.68;t.fillStyle=o?`rgba(145, 128, 86, ${.035+e()*.075})`:`rgba(${48+Math.floor(e()*24)}, 91, ${39+Math.floor(e()*20)}, ${.035+e()*.065})`,t.beginPath(),t.ellipse(e()*512,e()*512,8+e()*54,4+e()*30,e()*Math.PI,0,Math.PI*2),t.fill()}t.lineCap="round";for(let i=0;i<12e3;i+=1){const o=e()*512,r=e()*512;t.strokeStyle=`rgba(${54+Math.floor(e()*42)}, ${91+Math.floor(e()*38)}, ${38+Math.floor(e()*28)}, ${.25+e()*.3})`,t.lineWidth=.6+e()*.8,t.beginPath(),t.moveTo(o,r),t.lineTo(o+(e()-.5)*4,r-2-e()*5),t.stroke()}const n=new ne(s);return n.wrapS=fe,n.wrapT=fe,n.anisotropy=16,n.colorSpace=qt,n}function by(){const s=document.createElement("canvas");s.width=256,s.height=256;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć tekstury żwiru");t.fillStyle="#a79f8e",t.fillRect(0,0,256,256);const e=Bn(611);for(let i=0;i<6500;i+=1){const o=Math.floor(105+e()*105);t.fillStyle=`rgba(${o}, ${o-5}, ${o-14}, ${.25+e()*.35})`;const r=1+(i%4===0?1:0);t.fillRect(Math.floor(e()*256),Math.floor(e()*256),r,r)}const n=new ne(s);return n.wrapS=fe,n.wrapT=fe,n.colorSpace=qt,n}function Ty(){const s=document.createElement("canvas");s.width=1024,s.height=128;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć banera startowego");t.fillStyle="#172554",t.fillRect(0,0,1024,128),t.strokeStyle="#f59e0b",t.lineWidth=10,t.strokeRect(5,5,1014,118),t.fillStyle="#f8fafc",t.font="bold 72px sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText("START  •  META",512,67);const e=new ne(s);return e.colorSpace=qt,e}function Ey(){const s=document.createElement("canvas");s.width=1024,s.height=128;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć tablicy pit lane");t.fillStyle="#162b46",t.fillRect(0,0,1024,128),t.fillStyle="#f4b942",t.fillRect(0,0,1024,10),t.fillRect(0,118,1024,10),t.fillStyle="#f8fafc";const e="PIT LANE  •  RACE CONTROL",n=s.width-48;t.font="bold 58px sans-serif";const i=t.measureText(e).width;i>n&&(t.font=`bold ${Math.floor(58*n/i)}px sans-serif`),t.textAlign="center",t.textBaseline="middle",t.fillText(e,s.width/2,66,n);const o=new ne(s);return o.colorSpace=qt,o}function Ay(){const s=document.createElement("canvas");s.width=256,s.height=128;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć znaku zakrętu");t.fillStyle="#075985",t.fillRect(0,0,256,128),t.strokeStyle="#f8fafc",t.lineWidth=18,t.lineCap="round";for(const n of[58,128,198])t.beginPath(),t.moveTo(n-22,25),t.lineTo(n+12,64),t.lineTo(n-22,103),t.stroke();const e=new ne(s);return e.colorSpace=qt,e}function fr(s,t,e){const n=Math.sin(s*127.1+t*311.7+e*17.17)*43758.5453123;return n-Math.floor(n)}function rf(s,t,e){const n=Math.floor(s),i=Math.floor(t),o=s-n,r=t-i,a=o*o*(3-2*o),c=r*r*(3-2*r),l=fr(n,i,e),h=fr(n+1,i,e),u=fr(n,i+1,e),f=fr(n+1,i+1,e);return bt.lerp(bt.lerp(l,h,a),bt.lerp(u,f,a),c)}function qa(s,t,e){let n=0,i=.5,o=1,r=0;for(let a=0;a<5;a+=1)n+=rf(s*o,t*o,e+a*13)*i,r+=i,i*=.5,o*=2.03;return n/r}function Cy(){const s=document.createElement("canvas");s.width=512,s.height=512;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć tekstury skały");t.fillStyle="#dedede",t.fillRect(0,0,512,512);const e=Bn(733);for(let i=0;i<18e3;i+=1){const o=Math.floor(145+e()*95);t.fillStyle=`rgba(${o}, ${o}, ${o}, ${.08+e()*.18})`;const r=e()>.94?3:1;t.fillRect(Math.floor(e()*512),Math.floor(e()*512),r,r+1)}t.lineCap="round";for(let i=0;i<90;i+=1){const o=e()*512,r=e()*512;t.strokeStyle=`rgba(70, 70, 70, ${.04+e()*.08})`,t.lineWidth=.5+e()*1.5,t.beginPath(),t.moveTo(o,r),t.lineTo(o+(e()-.5)*35,r+10+e()*45),t.stroke()}const n=new ne(s);return n.wrapS=fe,n.wrapT=fe,n.anisotropy=8,n.colorSpace=qt,n}class Ry{constructor(t,e,n=As.tor){C(this,"curve");C(this,"length");C(this,"group",new Pe);C(this,"overpass",{highU:0,lowU:0,verticalClearance:0});C(this,"railingRings",[]);C(this,"tireBarriers",[]);C(this,"samples",[]);C(this,"distanceGrid",new Map);C(this,"distanceCellSize",64);C(this,"lowSamples",[]);C(this,"elevatedSamples",[]);C(this,"exclusionZones",[]);C(this,"cornerSigns",[]);C(this,"vegetation",null);C(this,"grass",null);C(this,"innerGroundGeometry",null);C(this,"groundCoordinates",null);C(this,"mountainTerrain");C(this,"waterTimeUniform",{value:0});C(this,"waterCells",[]);C(this,"waterMesh",null);C(this,"stoneBridgeMesh",null);var r;this.scene=t,this.renderer=e,this.map=n;const i=n.points.map(([a,c,l])=>new A(a,l,c));this.curve=new Qr(i,!0,"centripetal"),this.curve.arcLengthDivisions=6e3,this.length=this.curve.getLength();const o=[];for(let a=0;a<Mu;a+=1){const c=a/Mu,l=this.curve.getPointAt(c);this.samples.push(l),l.y<py?this.lowSamples.push(l):this.elevatedSamples.push(l);const h=this.curve.getTangentAt(c).normalize(),u=new A(-h.z,0,h.x).normalize();o.push({x:l.x,y:l.y,z:l.z,nx:u.x,nz:u.z,u:c})}this.mountainTerrain=((r=n.terrain)==null?void 0:r.call(n,o))??null;for(const a of this.samples){const c=`${Math.floor(a.x/this.distanceCellSize)},${Math.floor(a.z/this.distanceCellSize)}`,l=this.distanceGrid.get(c);l?l.push(a):this.distanceGrid.set(c,[a])}this.findOverpass(),n.id==="gory"&&(this.overpass.highU=$n[0],this.overpass.lowU=$n[1],this.overpass.verticalClearance=0)}async build(t){await t("Teren i podłoże…"),await this.buildGround(t),await t("Nawierzchnia asfaltu…"),this.buildRoad(),await t("Krawężniki i pobocza…"),this.buildRoadSides(),await t("Szczegóły toru…"),this.buildTrackDetails(),await t("Zabudowa i znaki…"),this.buildLandmarks(),await t("Podpory mostu…"),this.buildBridgeSupports(),await this.buildScenery(t),this.scene.add(this.group)}positionAt(t,e=0,n=0){const i=Ii(t),o=this.curve.getPointAt(i),r=this.curve.getTangentAt(i).normalize(),a=new A(-r.z,0,r.x).normalize();return o.addScaledVector(a,e),o.y+=n,o}tangentAt(t){return this.curve.getTangentAt(Ii(t)).normalize()}railingAt(t,e){const n=di,i=Math.round(Ii(t)*n)%n;for(const o of[i,(i-1+n)%n,(i+1)%n]){const r=this.railingRings[o],a=e===-1?0:1;if(!(r!=null&&r.sideActive[a]))continue;const c=this.railingRings[(o-1+n)%n],l=this.railingRings[(o+1)%n];if(!(!(c!=null&&c.sideActive[a])&&!(l!=null&&l.sideActive[a])))return r}return null}groundHeightAt(t,e){return this.innerGroundGeometry&&this.groundCoordinates?this.sceneryGridHeight(t,e):this.terrainHeightAt(t,e)}sceneryGroundHeightAt(t,e){if(this.groundCoordinates)return this.sceneryGridHeight(t,e);const n=this.innerGroundGeometry;if(!n)return this.terrainHeightAt(t,e);const i=n.getAttribute("position"),o=220,r=1600,a=bt.clamp((t/r+.5)*o,0,o-1e-5),c=bt.clamp((e/r+.5)*o,0,o-1e-5),l=Math.floor(a),h=Math.floor(c),u=a-l,f=c-h,d=o+1,p=h*d+l,v=p+1,g=p+d,m=g+1,y=i.getY(p),x=i.getY(v),M=i.getY(g),E=i.getY(m);return u+f<=1?y+u*(x-y)+f*(M-y):(1-f)*x+(1-u)*M+(u+f-1)*E}sceneryGridHeight(t,e){const n=this.groundCoordinates,o=this.innerGroundGeometry.getAttribute("position"),r=(S,_)=>{let T=0,b=S.length-1;for(;b-T>1;){const w=T+b>>1;S[w]<=_?T=w:b=w}return T},a=r(n.x,bt.clamp(t,n.x[0],n.x.at(-1))),c=r(n.z,bt.clamp(e,n.z[0],n.z.at(-1))),l=Math.min(a+1,n.x.length-1),h=Math.min(c+1,n.z.length-1),u=l===a?0:(t-n.x[a])/(n.x[l]-n.x[a]),f=h===c?0:(e-n.z[c])/(n.z[h]-n.z[c]),d=n.x.length,p=c*d+a,v=c*d+l,g=h*d+a,m=h*d+l,y=o.getY(p),x=o.getY(v),M=o.getY(g),E=o.getY(m);return u+f<=1?y+u*(x-y)+f*(M-y):(1-f)*x+(1-u)*M+(u+f-1)*E}roadSurfaceHeightAt(t,e,n=Number.POSITIVE_INFINITY){let i=Number.POSITIVE_INFINITY,o=null;for(const r of this.samples){if(r.y>n+.35)continue;const a=r.x-t,c=r.z-e,l=a*a+c*c;l<i&&l<=(Vt/2)**2&&(i=l,o=r.y+Cn)}return o}deltaU(t,e){let n=t-e;return n>.5&&(n-=1),n<-.5&&(n+=1),n}updateVegetation(t,e){var n,i;this.waterTimeUniform.value=e,(n=this.vegetation)==null||n.update(t,e),(i=this.grass)==null||i.update(t,e)}createWarmupGroup(){const t=new Pe;if(!this.map.look.groundRock&&!this.waterMesh&&!this.stoneBridgeMesh)return t;const e=[];this.group.traverse(n=>{n instanceof lt&&(n===this.waterMesh||n===this.stoneBridgeMesh||n.geometry===this.innerGroundGeometry)&&e.push(n)});for(const n of e){const i=new lt(n.geometry,n.material);i.frustumCulled=!1,t.add(i)}return t}waterHeightAt(t,e){var o;const n=(o=this.map.look.water)==null?void 0:o.level;return n===void 0||this.waterCells.length===0||!this.waterCells.find(([r,a,c,l])=>t>=r&&t<=a&&e>=c&&e<=l)||!this.isInsideTrackLoop(t,e)||this.groundHeightAt(t,e)>=n?null:n}updateSignOcclusion(t,e){const n=new A().subVectors(e,t),i=n.lengthSq();if(i<.001)return;const o=new A,r=new A;for(const a of this.cornerSigns){o.subVectors(a.center,t);const c=o.dot(n)/i;if(c<=0||c>=1){a.group.visible=!0;continue}r.copy(t).addScaledVector(n,c),a.group.visible=r.distanceTo(a.center)>1.8}}findOverpass(){const t=this.samples.map((r,a)=>({point:r,u:a/this.samples.length})).filter(({point:r})=>Math.hypot(r.x,r.z)<15);let e=Number.POSITIVE_INFINITY,n=0,i=0,o=0;for(let r=0;r<t.length;r+=1)for(let a=r+1;a<t.length;a+=1){const c=t[r],l=t[a];if(Math.abs(this.deltaU(c.u,l.u))<.1)continue;const h=Math.abs(c.point.y-l.point.y);if(h<4)continue;const u=Math.hypot(c.point.x-l.point.x,c.point.z-l.point.z);u<e&&(e=u,n=c.point.y>l.point.y?c.u:l.u,i=c.point.y>l.point.y?l.u:c.u,o=h)}o>0&&(this.overpass.highU=n,this.overpass.lowU=i,this.overpass.verticalClearance=o)}naturalTerrainHeightAt(t,e){const n=Math.sin(t*.011+e*.007)*3.6+Math.cos(e*.017-t*.005)*2.1+Math.sin((t+e)*.027)*.72,i=Math.sin(t*.0032+e*.0021)*5.4+Math.cos(e*.0027-t*.0018)*3.2,o=Math.sin(t*.21+e*.17)*.28+Math.cos(t*.31-e*.27)*.16+Math.sin(t*.083+e*.061)*.1;return-.32+n+i+o}terrainHeightAt(t,e){if(this.mountainTerrain)return this.mountainTerrain(t,e,this.naturalTerrainHeightAt(t,e));const n=this.naturalTerrainHeightAt(t,e);let i=Number.POSITIVE_INFINITY,o=0;for(const f of this.lowSamples){const d=f.x-t,p=f.z-e,v=d*d+p*p;v<i&&(i=v,o=f.y)}const r=Math.sqrt(i),a=Vt/2+3;let c=n;if(r<=a+45){const f=bt.clamp((r-a)/45,0,1);c=bt.lerp(o-.2,n,f)}let l=Number.POSITIVE_INFINITY,h=0;for(const f of this.elevatedSamples){const d=f.x-t,p=f.z-e,v=d*d+p*p;v<l&&(l=v,h=f.y)}const u=Math.sqrt(l);if(u<=a+45){const f=bt.clamp((u-a)/45,0,1),d=h-2.8;c=Math.min(c,bt.lerp(d,n,f))}return c}distanceToTrack(t,e){const n=Math.floor(t/this.distanceCellSize),i=Math.floor(e/this.distanceCellSize);let o=Number.POSITIVE_INFINITY;for(let r=-1;r<=1;r+=1)for(let a=-1;a<=1;a+=1){const c=this.distanceGrid.get(`${n+r},${i+a}`);if(c)for(const l of c){const h=l.x-t,u=l.z-e;o=Math.min(o,h*h+u*u)}}if(o<this.distanceCellSize*this.distanceCellSize)return Math.sqrt(o);for(const r of this.samples){const a=r.x-t,c=r.z-e;o=Math.min(o,a*a+c*c)}return Math.sqrt(o)}curvatureAt(t){const e=this.tangentAt(t-.002),n=this.tangentAt(t+.002),i=Math.atan2(e.x,e.z),o=Math.atan2(n.x,n.z);return Math.abs(my(o-i))}async buildGround(t){const e=Sy(),n=new Zc({vertexColors:!0,map:e,bumpMap:e,bumpScale:.16,side:Nt}),i=this.map.look.groundRock===!0;n.onBeforeCompile=_=>{_.vertexShader=`${i?`varying vec3 vGroundNormal;
`:""}varying vec3 vGroundWorld;
${_.vertexShader}`,_.vertexShader=_.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        vGroundWorld = (modelMatrix * vec4(position, 1.0)).xyz;
        ${i?"vGroundNormal = normalize(mat3(modelMatrix) * normal);":""}`),_.fragmentShader=`varying vec3 vGroundWorld;
      ${i?"varying vec3 vGroundNormal;":""}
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
      ${i?`
      float skSzum3(vec3 p) {
        vec2 a = vec2(p.x + p.y * 0.37, p.z - p.y * 0.53);
        return groundNoise(a);
      }
      vec3 skalaKolor(vec3 w, vec3 n, float fade) {
        float fal = groundNoise(w.xz * 0.045) * 7.0 + groundNoise(w.xz * 0.21) * 1.6;
        float y = w.y + fal;
        float war = groundNoise(vec2(y * 0.55, 3.7)) * 0.6 + groundNoise(vec2(y * 1.9, 9.1)) * 0.4;
        vec2 q = abs(n.x) > abs(n.z) ? w.zy : w.xy;
        float pion = groundNoise(vec2(q.x * 0.42, q.y * 0.07));
        float szcz = smoothstep(0.0, 0.16, abs(groundNoise(vec2(q.x * 0.9, q.y * 0.22)) - 0.5));
        float drob = (groundNoise(q * 2.7) - 0.5) * 0.34 + (groundNoise(q * 11.0) - 0.5) * 0.26 * fade;
        vec3 c = mix(vec3(0.21, 0.185, 0.17), vec3(0.47, 0.415, 0.36), war);
        c = mix(c, vec3(0.40, 0.36, 0.345), pion * 0.55);
        return c * (0.80 + 0.20 * szcz) * (1.0 + drob);
      }`:""}
${_.fragmentShader}`,_.fragmentShader=_.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        float groundDistance = distance(cameraPosition, vGroundWorld);
        float groundDetailFade = 1.0 - smoothstep(35.0, 180.0, groundDistance);
        float groundBroad = groundNoise(vGroundWorld.xz * 0.32) - 0.5;
        float groundMedium = groundNoise(vGroundWorld.xz * 3.1) - 0.5;
        float groundFine = groundNoise(vGroundWorld.xz * 31.0) - 0.5;
        float groundMicro = groundNoise(vGroundWorld.xz * 117.0) - 0.5;
        float groundDetail = groundBroad * 0.20 + (groundMedium * 0.16 + groundFine * 0.13 + groundMicro * 0.07) * groundDetailFade;
        diffuseColor.rgb *= 1.0 + groundDetail;
        float dryPatch = smoothstep(0.57, 0.78, groundNoise(vGroundWorld.xz * 0.19));
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.10, 1.02, 0.80), dryPatch * 0.22);
        ${i?`
        vec3 skN = normalize(vGroundNormal);
        float skStrom = 1.0 - skN.y + (groundNoise(vGroundWorld.xz * 0.16) - 0.5) * 0.16 + (groundNoise(vGroundWorld.xz * 0.9) - 0.5) * 0.10;
        float skMaska = smoothstep(0.17, 0.27, skStrom);
        diffuseColor.rgb = mix(diffuseColor.rgb * vec3(1.06, 0.95, 0.74), skalaKolor(vGroundWorld, skN, groundDetailFade), skMaska);`:""}`)},n.customProgramCacheKey=()=>this.map.look.programKey??"procedural-ground-detail-v1";const o=new xt,r=(_,T,b)=>{const w=Math.sin(T*.031)+Math.cos(b*.043)+Math.sin((T+b)*.017),R=Math.sin(T*.11+b*.07)*Math.cos(b*.09-T*.04),L=Math.sin(T*.37+b*.29)*Math.cos(b*.41-T*.23),D=Math.sin(T*1.17+b*.83)*Math.cos(b*1.31-T*.97),N=.88+w*.045+R*.035+L*.025+D*.012;o.setRGB(bt.clamp(N*(.96+R*.04),.65,1),bt.clamp(N*(1.02-R*.03),.65,1),bt.clamp(N*(.9-R*.02),.65,1)),_.push(o.r,o.g,o.b)};if(this.map.terrain){await this.buildMountainGround(n,r,t),this.buildLake();return}const a=220,c=1600,l=[],h=[],u=[],f=[];for(let _=0;_<=a;_+=1){const T=(_/a-.5)*c;for(let b=0;b<=a;b+=1){const w=(b/a-.5)*c;l.push(w,this.terrainHeightAt(w,T),T),h.push(w/5,T/5),r(u,w,T)}}for(let _=0;_<a;_+=1)for(let T=0;T<a;T+=1){const b=_*(a+1)+T,w=b+1,R=b+a+1,L=R+1;f.push(b,R,w,w,R,L)}const d=new Wt;d.setAttribute("position",new ct(l,3)),d.setAttribute("uv",new ct(h,2)),d.setAttribute("color",new ct(u,3)),d.setIndex(f),d.computeVertexNormals(),this.innerGroundGeometry=d;const p=new lt(d,n);p.receiveShadow=!0,this.group.add(p);const v=48,g=192,m=[],y=[],x=[],M=[];for(let _=0;_<=v;_+=1){const T=760+_/v*(dr-760);for(let b=0;b<g;b+=1){const w=b/g*Math.PI*2,R=Math.cos(w)*T,L=Math.sin(w)*T;m.push(R,this.terrainHeightAt(R,L)-.04,L),y.push(R/5,L/5),r(x,R,L)}}for(let _=0;_<v;_+=1)for(let T=0;T<g;T+=1){const b=(T+1)%g,w=_*g+T,R=_*g+b,L=(_+1)*g+T,D=(_+1)*g+b;M.push(w,R,L,R,D,L)}const E=new Wt;E.setAttribute("position",new ct(m,3)),E.setAttribute("uv",new ct(y,2)),E.setAttribute("color",new ct(x,3)),E.setIndex(M),E.computeVertexNormals();const S=new lt(E,n);S.receiveShadow=!0,this.group.add(S)}async buildMountainGround(t,e,n){const i=this.map.terrainGrid,o=(v,g)=>{const m=[];for(let x=-dr;x<v;x+=40)m.push(x);const y=Math.round((g-v)/i.step);for(let x=0;x<=y;x+=1)m.push(v+(g-v)*x/y);for(let x=g+40;x<dr;x+=40)m.push(x);return m.push(dr),m},r=o(i.minX,i.maxX),a=o(i.minZ,i.maxZ),c=[],l=[],h=[],u=[];let f=performance.now();for(let v=0;v<a.length;v+=1){const g=a[v];for(let m=0;m<r.length;m+=1){const y=r[m];c.push(y,this.terrainHeightAt(y,g),g),l.push(y/5,g/5),e(h,y,g)}performance.now()-f>=100&&(f=performance.now(),await n("Teren górski…"))}for(let v=0;v<a.length-1;v+=1)for(let g=0;g<r.length-1;g+=1){const m=v*r.length+g,y=m+1,x=m+r.length,M=x+1;u.push(m,x,y,y,x,M)}const d=new Wt;d.setAttribute("position",new ct(c,3)),d.setAttribute("uv",new ct(l,2)),d.setAttribute("color",new ct(h,3)),d.setIndex(u),d.computeVertexNormals(),this.groundCoordinates={x:r,z:a},this.innerGroundGeometry=d;const p=new lt(d,t);p.receiveShadow=!0,this.group.add(p)}isInsideTrackLoop(t,e){let n=!1;for(let i=0,o=this.samples.length-4;i<this.samples.length;o=i,i+=4){const r=this.samples[i],a=this.samples[o];r.z>e!=a.z>e&&t<(a.x-r.x)*(e-r.z)/(a.z-r.z)+r.x&&(n=!n)}return n}buildLake(){const t=this.map.look.water,e=this.groundCoordinates;if(!t||!e)return;const n=t.level,i=[],o=[],r=[];for(let h=0;h<e.z.length-1;h+=1){const u=e.z[h],f=e.z[h+1];for(let d=0;d<e.x.length-1;d+=1){const p=e.x[d],v=e.x[d+1],g=(p+v)*.5,m=(u+f)*.5;if(!this.isInsideTrackLoop(g,m))continue;const y=[[p,u],[v,u],[p,f],[v,f]];if(!y.every(([E,S])=>this.isInsideTrackLoop(E,S)))continue;const x=this.groundHeightAt(g,m)<n||y.some(([E,S])=>this.groundHeightAt(E,S)<n),M=i.length/3;for(const[E,S]of y)i.push(E,n,S),o.push(E/10,S/10);r.push(M,M+2,M+1,M+1,M+2,M+3),x&&this.waterCells.push([p,v,u,f])}}if(r.length===0)return;const a=new Wt;a.setAttribute("position",new ct(i,3)),a.setAttribute("uv",new ct(o,2)),a.setIndex(r),a.computeVertexNormals();const c=new St({color:t.color??1455164,roughness:t.roughness??.16,envMapIntensity:t.envMapIntensity??1.6,side:Nt});c.onBeforeCompile=h=>{h.uniforms.uTime=this.waterTimeUniform,h.vertexShader=`varying vec3 vWaterWorld;
${h.vertexShader}`,h.vertexShader=h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        vWaterWorld = (modelMatrix * vec4(position, 1.0)).xyz;`),h.fragmentShader=`uniform float uTime;
      varying vec3 vWaterWorld;
      float waterHash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
      }
      float waterNoise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(mix(waterHash(i), waterHash(i + vec2(1.0, 0.0)), f.x),
                   mix(waterHash(i + vec2(0.0, 1.0)), waterHash(i + vec2(1.0, 1.0)), f.x), f.y);
      }
${h.fragmentShader}`,h.fragmentShader=h.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        float waterFade = 1.0 - smoothstep(60.0, 250.0, distance(cameraPosition, vWaterWorld));
        vec2 waterP = vWaterWorld.xz;
        float waterT = uTime * 0.18;
        float waterH = waterNoise(waterP * 0.32 + vec2(waterT, waterT * 0.37));
        float waterX = waterNoise((waterP + vec2(0.35, 0.0)) * 0.32 + vec2(waterT, waterT * 0.37));
        float waterZ = waterNoise((waterP + vec2(0.0, 0.35)) * 0.32 + vec2(waterT, waterT * 0.37));
        vec3 waterNormal = normalize(vec3((waterH - waterX) * 0.42 * waterFade, 1.0, (waterH - waterZ) * 0.42 * waterFade));
        vec3 waterViewNormal = normalize((viewMatrix * vec4(waterNormal, 0.0)).xyz);
        normal = normalize(mix(normal, waterViewNormal, 0.52 * waterFade));`)},c.customProgramCacheKey=()=>"mountain-water-v2";const l=new lt(a,c);l.receiveShadow=!0,l.castShadow=!1,this.waterMesh=l,this.group.add(l)}buildRibbon(t,e,n,i,o=!1){const r=[],a=[],c=[];for(let u=0;u<=di;u+=1){const f=u/di,d=this.curve.getPointAt(f),p=this.curve.getTangentAt(f).normalize(),v=new A(-p.z,0,p.x).normalize(),g=d.clone().addScaledVector(v,t),m=g.clone().addScaledVector(v,e/2),y=g.clone().addScaledVector(v,-e/2);r.push(m.x,m.y+n,m.z,y.x,y.y+n,y.z);const x=f*this.length/7;if(a.push(0,x,1,x),u<di){const M=u*2,E=M+1,S=M+2,_=M+3;c.push(M,S,E,E,S,_)}}const l=new Wt;l.setAttribute("position",new ct(r,3)),l.setAttribute("uv",new ct(a,2)),l.setIndex(c),l.computeVertexNormals();const h=new lt(l,i);return h.receiveShadow=!0,h.castShadow=o,this.group.add(h),h}buildRibbonPatch(t,e,n,i,o,r){const c=[],l=[],h=[];for(let d=0;d<=18;d+=1){const p=bt.lerp(t,e,d/18),v=this.curve.getPointAt(Ii(p)),g=this.tangentAt(p),m=new A(-g.z,0,g.x).normalize(),y=v.clone().addScaledVector(m,n),x=y.clone().addScaledVector(m,i/2),M=y.clone().addScaledVector(m,-i/2);if(c.push(x.x,x.y+o,x.z,M.x,M.y+o,M.z),l.push(0,d/18*3,1,d/18*3),d<18){const E=d*2;h.push(E,E+2,E+1,E+1,E+2,E+3)}}const u=new Wt;u.setAttribute("position",new ct(c,3)),u.setAttribute("uv",new ct(l,2)),u.setIndex(h),u.computeVertexNormals();const f=new lt(u,r);f.receiveShadow=!0,this.group.add(f)}buildRoad(){const t=wy(),e=new St({color:13158600,map:t,bumpMap:t,bumpScale:.018,roughness:.88,metalness:.02});this.buildRibbon(0,Vt,Cn,e,!0);const n=new St({color:15265264,roughness:.72});this.buildRibbon(Vt/2-.28,.16,.055,n),this.buildRibbon(-Vt/2+.28,.16,.055,n);const i=Xa(),o=new St({color:10134184,map:i,bumpMap:i,bumpScale:.025,emissive:4936796,emissiveIntensity:.32,roughness:.92,side:Nt});this.buildRibbon(0,Vt+.5,-.42,o,!0);const r=new St({color:9147031,map:i,bumpMap:i,bumpScale:.02,roughness:.9,side:Nt});this.buildRibbon(-4,.35,-.5,r,!0),this.buildRibbon(4,.35,-.5,r,!0)}buildRoadSides(){const t=new St({color:5857642,roughness:.9,side:Nt});for(const e of[-1,1]){const n=[],i=[];for(let a=0;a<=di;a+=1){const c=a/di,l=this.curve.getPointAt(c),h=this.curve.getTangentAt(c).normalize(),u=new A(-h.z,0,h.x).normalize(),f=l.clone().addScaledVector(u,e*(Vt/2+.05)),d=this.terrainHeightAt(f.x,f.z),v=l.y-d>1.1?f.y-.58:Math.min(f.y-.08,d+.02);if(n.push(f.x,f.y+.02,f.z,f.x,v,f.z),a<di){const g=a*2;i.push(g,g+1,g+2,g+1,g+3,g+2)}}const o=new Wt;o.setAttribute("position",new ct(n,3)),o.setIndex(i),o.computeVertexNormals();const r=new lt(o,t);r.receiveShadow=!0,r.castShadow=!0,this.group.add(r)}this.buildBridgeRailings()}addInstanced(t,e,n,i=!0,o){if(n.length===0)return;const r=new Nn(t,e,n.length);n.forEach((a,c)=>r.setMatrixAt(c,a)),o&&o.forEach((a,c)=>r.setColorAt(c,a)),r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),r.castShadow=i,r.receiveShadow=!0,r.computeBoundingSphere(),this.group.add(r)}buildRunoff(){const t=new St({map:by(),roughness:1,side:Nt}),e=new St({color:8750721,roughness:.95,side:Nt});[.07,.16,.31,.43,.57,.68,.82,.93].forEach((i,o)=>{if(this.curvatureAt(i)<.025||this.curve.getPointAt(i).y>1)return;this.tangentAt(i);const a=this.tangentAt(i-.003),c=this.tangentAt(i+.003),h=a.x*c.z-a.z*c.x>0?1:-1,u=13/this.length;this.buildRunoffPatch(i-u,i+u,h,o%3===0?e:t)})}buildTrackDetails(){this.buildCurbs(),this.buildRoadWear(),this.buildRunoff(),this.buildStartLine(),this.buildStartGate(),this.buildCornerSigns()}buildRunoffPatch(t,e,n,i){const a=[],c=[],l=[];for(let f=0;f<=28;f+=1){const d=f/28,p=bt.lerp(t,e,d),v=this.curve.getPointAt(Ii(p)),g=this.tangentAt(p),m=new A(-g.z,0,g.x).normalize(),y=Math.pow(Math.sin(Math.PI*d),.55),x=rf(d*8,n*3.7,81)-.5,M=n*(Vt/2+.16),E=n*(Vt/2+.16+y*(5.2+x*2.4));for(let S=0;S<=4;S+=1){const _=S/4,T=bt.lerp(M,E,_),b=v.x+m.x*T,w=v.z+m.z*T,R=this.terrainHeightAt(b,w),L=bt.lerp(v.y+.012,R+.025,_*y);a.push(b,L,w),c.push(_,d*3)}if(f<28){const S=f*5,_=S+4+1;for(let T=0;T<4;T+=1)l.push(S+T,_+T,S+T+1,S+T+1,_+T,_+T+1)}}const h=new Wt;h.setAttribute("position",new ct(a,3)),h.setAttribute("uv",new ct(c,2)),h.setIndex(l),h.computeVertexNormals();const u=new lt(h,i);u.receiveShadow=!0,this.group.add(u)}buildRoadWear(){const t=new Ae({map:_u(),transparent:!0,opacity:.48,depthWrite:!1,side:Nt});[.055,.145,.275,.395,.515,.635,.765,.885].forEach((i,o)=>{const r=(5+o%3*5)/this.length;this.buildRibbonPatch(i-r,i+r,0,Vt-1.1,Cn+.009,t)});const n=new Ae({map:_u(),transparent:!0,opacity:.32,depthWrite:!1,side:Nt});for(const i of[.075,.29,.55,.79])for(let o=0;o<3;o+=1){const r=i+o*.0012;this.buildRibbonPatch(r-35e-5,r+35e-5,0,Vt-1.4,Cn+.012,n)}}buildCurbs(){const t=[],e=[],n=[],i=Array.from({length:tn},(u,f)=>this.curvatureAt((f+.5)/tn)>=.018),o=new Array(tn+1).fill(0),r=i.findIndex(u=>!u);if(r<0)o.fill(1);else{const u=Array.from({length:tn},(p,v)=>(r+1+v)%tn),f=u.map(p=>i[p]);let d=0;for(;d<tn;){for(;d<tn&&!f[d];)d+=1;if(d>=tn)break;const p=d;for(;d<tn&&f[d];)d+=1;const g=d-1-p+1;if(g===1){o[u[p]]=1,o[u[p+1]]=1;continue}const m=Math.min(3,Math.max(1,Math.floor(g/2)));for(let y=0;y<=g;y+=1){const x=Math.min(y,g-y),M=bt.clamp(x/m,0,1);o[u[p+y]]=M*M*(3-2*M)}}}o[tn]=o[0];for(const u of[-1,1]){const f=t.length/3;for(let d=0;d<=tn;d+=1){const p=d/tn,v=this.curve.getPointAt(p),g=this.tangentAt(p),m=new A(-g.z,0,g.x).normalize(),y=o[d],x=u*(Vt/2-.03),M=u*(Vt/2+.82),E=v.clone().addScaledVector(m,x),S=v.clone().addScaledVector(m,M),_=v.clone().addScaledVector(m,x);_.y=v.y+Cn;const T=this.terrainHeightAt(E.x,E.z),b=this.terrainHeightAt(S.x,S.z),w=v.y-this.terrainHeightAt(v.x,v.z)>1.1,R=v.y+.075,L=w?v.y-.32:Math.min(v.y-.02,T+.01),D=w?v.y-.32:Math.min(v.y-.02,b+.01),N=_.clone().lerp(E,y),k=_.clone().lerp(S,y),G=bt.lerp(_.y,R,y),$=bt.lerp(_.y,this.map.terrain?Math.max(v.y-.45,L):L,y),X=bt.lerp(_.y,this.map.terrain?Math.max(v.y-.45,D):D,y);t.push(N.x,G,N.z,k.x,G,k.z,k.x,X,k.z,N.x,$,N.z)}for(let d=0;d<tn;d+=1){if(!i[d])continue;const p=f+d*4,v=p+4,g=d%2===0?e:n;g.push(p,p+1,v,p+1,v+1,v),g.push(p+1,p+2,v+1,p+2,v+2,v+1),g.push(p+3,p,v+3,p,v,v+3)}}const a=new Wt;a.setAttribute("position",new ct(t,3)),a.setIndex([...e,...n]),a.addGroup(0,e.length,0),a.addGroup(e.length,n.length,1),a.computeVertexNormals();const c=new St({color:13184821,roughness:.82,side:Nt}),l=new St({color:15856365,roughness:.82,side:Nt}),h=new lt(a,[c,l]);h.receiveShadow=!0,this.group.add(h)}buildStartLine(){const t=this.curve.getPointAt(0),e=this.tangentAt(0),n=new A(-e.z,0,e.x).normalize(),i=10,o=Vt/i,r=[],a=[];for(let l=0;l<2;l+=1)for(let h=0;h<i;h+=1){const u=(h-(i-1)/2)*o,f=(l-.5)*.42,d=t.clone().addScaledVector(n,u).addScaledVector(e,f),p=gs(d,e,0,.065,new A(o,.035,.42));((l+h)%2===0?a:r).push(p)}const c=new te(1,1,1);this.addInstanced(c,new St({color:15856365,roughness:.8}),a,!1),this.addInstanced(c,new St({color:1513757,roughness:.8}),r,!1)}buildStartGate(){const t=this.curve.getPointAt(0),e=this.tangentAt(0);new A(-e.z,0,e.x).normalize();const n=new St({color:2438731,roughness:.58,metalness:.25}),i=new St({color:15047203,roughness:.5,metalness:.15}),o=[];for(const c of[-1,1])o.push(gs(t,e,c*(Vt/2+1.4),3,new A(.65,6,.65)));const r=new te(1,1,1);this.addInstanced(r,n,o),this.addInstanced(r,n,[gs(t,e,0,6.2,new A(Vt+4,.55,.65))]),this.addInstanced(r,i,[gs(t,e,0,5.55,new A(Vt+2,1.35,.28))]);const a=new Ae({map:Ty(),side:Nt});for(const c of[-1,1]){const l=new lt(new _e(Vt+1.6,1.15),a);l.position.copy(t).addScaledVector(e,c*.16),l.position.y=t.y+5.55,l.rotation.y=Math.atan2(e.x,e.z)+(c<0?Math.PI:0),this.group.add(l)}}buildCornerSigns(){const t=[];for(let a=0;a<160;a+=1){const c=a/160;t.push({u:c,value:this.curvatureAt(c)})}t.sort((a,c)=>c.value-a.value);const e=[];for(const a of t)if(a.value<.035||(e.every(c=>Math.abs(this.deltaU(c,a.u))>.045)&&e.push(a.u),e.length>=9))break;const n=new te(.18,2.7,.18),i=new te(2.5,1.15,.18),o=new St({color:3359061,roughness:.8}),r=new St({map:Ay(),roughness:.65,side:Nt});for(const a of e){const c=this.curve.getPointAt(a),l=this.tangentAt(a),h=new A(-l.z,0,l.x).normalize(),u=this.tangentAt(a-.003),f=this.tangentAt(a+.003),p=u.x*f.z-u.z*f.x>0?-1:1;if(this.map.id==="gory"&&Nr(a,p,this.map.openEdges)>.5)continue;const v=c.clone().addScaledVector(h,p*(Vt/2+3.2));v.y=this.map.id==="gory"?this.sceneryGroundHeightAt(v.x,v.z):c.y;const g=new Pe;g.position.copy(v),g.rotation.order="YXZ",g.rotation.y=Math.atan2(l.x,l.z),g.rotation.x=-Math.asin(bt.clamp(l.y,-1,1));const m=new lt(n,o);m.position.y=1.35;const y=new lt(i,r);y.position.y=2.75;for(const x of[m,y])x.castShadow=!0,x.receiveShadow=!0,g.add(x);this.group.add(g),this.cornerSigns.push({group:g,center:v.clone().add(new A(0,2.2,0))})}}buildPitLane(){const n=[],i=[],o=[];for(let l=0;l<=36;l+=1){const h=l/36,u=h*.06,f=this.curve.getPointAt(u),d=this.tangentAt(u),p=new A(-d.z,0,d.x).normalize();for(let v=0;v<=4;v+=1){const g=v/4,m=15+(g-.5)*8,y=f.x+p.x*m,x=f.z+p.z*m;n.push(y,this.terrainHeightAt(y,x)+.035,x),i.push(g*2,h*8)}if(l<36){const v=l*5,g=v+4+1;for(let m=0;m<4;m+=1)o.push(v+m,g+m,v+m+1,v+m+1,g+m,g+m+1)}}const r=new Wt;r.setAttribute("position",new ct(n,3)),r.setAttribute("uv",new ct(i,2)),r.setIndex(o),r.computeVertexNormals();const a=new St({color:10921632,map:Xa(),roughness:.96,side:Nt}),c=new lt(r,a);c.receiveShadow=!0,this.group.add(c)}buildLandmarks(){if(this.map.id==="gory"){this.buildFlags();return}this.buildPitLane();const t=new te(1,1,1),e=new St({color:10988976,roughness:.9}),n=new St({color:3359053,roughness:.72,metalness:.15}),i=new St({color:9422296,roughness:.22,metalness:.35}),o=new St({color:14251782,roughness:.65}),r=[12138038,15198692,14256936].map(_=>new St({color:_,roughness:.8})),a=[],c=[],l=[],h=[],u=[[],[],[]],f=[],d=(_,T,b,w,R,L,D,N,k=0)=>{const G=fi(new A(b,w,R),0,new A(L,D,N),0,k);T.push(_.matrixWorld.clone().multiply(G))},p=(_,T)=>{const b=[];for(let w=_;w<T;w+=2)b.push(w);return b.push(T),b},v=(_,T,b)=>{const w=new A(T,0,b).applyMatrix4(_.matrixWorld);return this.sceneryGroundHeightAt(w.x,w.z)},g=(_,T,b,w,R)=>{const L=T-w/2,D=T+w/2,N=b-R/2,k=b+R/2;let G=-Number.POSITIVE_INFINITY,$=Number.POSITIVE_INFINITY;for(const it of p(L,D))for(const et of p(N,k)){const ut=v(_,it,et);G=Math.max(G,ut),$=Math.min($,ut)}_.position.y=G+.05,_.updateMatrixWorld(!0);const X=$-.4-_.position.y;d(_,a,T,X/2,b,w+.3,-X,R+.3)},m=(_,T,b,w,R,L,D,N)=>{const k=w+D/2;let G=Number.POSITIVE_INFINITY;for(const X of[-L/2,0,L/2])for(const it of[-N/2,0,N/2])G=Math.min(G,v(_,b+X,R+it));const $=G-.05-_.position.y;d(_,T,b,(k+$)/2,R,L,Math.max(.1,k-$),N)},y=(_,T,b)=>{const w=this.curve.getPointAt(_),R=this.tangentAt(_),L=new A(-R.z,0,R.x).normalize(),D=new Pe;return D.position.copy(w).addScaledVector(L,T*b),D.position.y=this.groundHeightAt(D.position.x,D.position.z),D.rotation.y=Math.atan2(R.x,R.z),D.updateMatrixWorld(!0),this.exclusionZones.push({x:D.position.x,z:D.position.z,radius:b+22}),D},x=y(.02,1,25);g(x,0,0,13.4,45),d(x,a,0,.25,0,12,.5,44),d(x,a,0,2.5,0,12,4.5,42),d(x,c,0,5,0,13,.35,44);for(const _ of[-1,1]){d(x,h,_*6.15,4.35,0,.12,.35,42);for(let T=0;T<6;T+=1){const b=(T-2.5)*6.5;d(x,c,_*6.08,1.65,b,.14,2.7,5.2),d(x,l,_*6.16,3.85,b,.12,1,5.2)}}d(x,a,0,5.28,0,13.4,.28,45),d(x,h,0,5.48,0,13.7,.12,45);for(const _ of[-1,1])for(let T=0;T<6;T+=1){const b=(T-2.5)*6.5;d(x,a,_*6.28,1.55,b-2.65,.22,3.1,.22),d(x,a,_*6.28,1.55,b+2.65,.22,3.1,.22),d(x,l,_*6.24,2,b,.14,2.1,4.8),d(x,c,_*6.34,.55,b,.16,.75,5),d(x,h,_*6.36,3.15,b,.18,.14,5.25)}d(x,a,-7.1,3.45,0,2,.18,44),d(x,c,-7.8,1.7,0,.14,3.4,44);for(let _=-20;_<=20;_+=4)m(x,c,-10,1.1,_,.12,2.2,.12),d(x,c,-10,1.85,_+2,.1,.1,4);for(const _ of[-18,18])m(x,c,-8.5,4,_,.18,8,.18),d(x,l,-8.5,8.05,_,.65,.3,.65);const M=new lt(new _e(10,1.25),new Ae({map:Ey(),side:Nt}));M.position.set(6.38,4.3,0),M.rotation.y=Math.PI/2,x.add(M),this.group.add(x);const E=y(.88,-1,21);g(E,1.67,0,10.56,27);for(let _=0;_<4;_+=1){d(E,a,_*1.45,(.48+_*.42)/2,0,2.1,.48+_*.42,25);for(let T=0;T<12;T+=1)d(E,u[(_+T)%3],_*1.45,.62+_*.42,(T-5.5)*1.8,1.25,.18,.7),(_+T)%3!==0&&d(E,f,_*1.45,1.18+_*.42,(T-5.5)*1.8,.45,.8,.35)}d(E,c,2.2,5.1,0,9.5,.35,27,-.08);for(const _ of[-11,11])for(const T of[-3.5,4.5])m(E,c,T,2.55,_,.22,5.1,.22);const S=y(.47,1,17);g(S,0,0,5.2,6.2),d(S,a,0,1.4,0,4.5,2.8,5.5),d(S,l,-2.28,1.8,0,.12,1,3.8),d(S,c,0,2.95,0,5.2,.3,6.2),this.addInstanced(t,e,a),this.addInstanced(t,n,c),this.addInstanced(t,i,l),this.addInstanced(t,o,h),r.forEach((_,T)=>this.addInstanced(t,_,u[T])),this.addInstanced(t,new St({color:8145466,roughness:.9}),f),this.buildTireBarriers(),this.buildFlags()}buildTireBarriers(){this.tireBarriers.length=0;const t=new Tn(.58,.2,8,18);t.rotateX(Math.PI/2);const e=[new St({color:2106410,roughness:.95}),new St({color:11087410,roughness:.88}),new St({color:15264228,roughness:.88})],n=[[],[],[]];[.07,.16,.31,.43,.57,.68,.82,.93].forEach((o,r)=>{if(this.curvatureAt(o)<.02)return;const a=this.curve.getPointAt(o),c=this.tangentAt(o),l=new A(-c.z,0,c.x).normalize();for(const h of[-1,1]){const u=a.clone().addScaledVector(l,h*(Vt/2+2.6)),f=this.groundHeightAt(u.x,u.z);this.tireBarriers.push({u:o,side:h,lane:h*(Vt/2+2.6),point:u.clone(),ground:f,radius:.78,top:f+1.16});for(let d=0;d<3;d+=1){const p=new me;p.position.set(u.x,f+.2+d*.38,u.z),p.rotation.y=Math.atan2(c.x,c.z),p.updateMatrix(),n[(r+d)%3].push(p.matrix.clone())}}}),e.forEach((o,r)=>this.addInstanced(t,o,n[r]))}buildFlags(){const t=new St({color:13358561,metalness:.65,roughness:.3}),e=[12138038,15856365,14256936].map(r=>new St({color:r,side:Nt,roughness:.75})),n=this.curve.getPointAt(0),i=this.tangentAt(0),o=new A(-i.z,0,i.x).normalize();for(const r of[-1,1]){if(this.map.id==="gory"&&Nr(0,r,this.map.openEdges)>.5)continue;const a=new lt(new we(.07,.09,3.2,8),t);a.position.copy(n).addScaledVector(o,r*(Vt/2+1.4)),a.position.y=this.map.id==="gory"?this.sceneryGroundHeightAt(a.position.x,a.position.z)+1.6:n.y+7.4,this.group.add(a);const c=new lt(new _e(1.5,.85),e[r<0?0:2]);c.position.copy(a.position).addScaledVector(i,.78),c.position.y+=1.05,c.rotation.y=Math.atan2(i.x,i.z)+Math.PI/2,this.group.add(c)}}isStoneBridgeAt(t){const e=this.map.bridge;return this.map.look.stoneBridge===!0&&e!==void 0&&t>=e[0]&&t<=e[1]}buildBridgeRailings(){const t=di,e=Vt/2+1.25,n=.82,i=.12,o=.14;this.railingRings.length=0;const r=this.railingRings,a=this.map.look.stoneBridge===!0?this.map.bridge:null,c=a?Math.ceil(a[0]*t):-1,l=a?Math.floor(a[1]*t):-1,h=S=>S===c||S===l,u=this.map.id==="gory";for(let S=0;S<=t;S+=1){const _=S/t,T=this.curve.getPointAt(_),b=this.tangentAt(_),w=new A(-b.z,0,b.x).normalize(),R=u?T.y:this.terrainHeightAt(T.x,T.z),L=[-1,1].map(it=>{if(u)return T.y;const et=T.clone().addScaledVector(w,it*e);return this.terrainHeightAt(et.x,et.z)}),D=u?0:bt.smoothstep(T.y-R,.15,1.5),N=u?1:bt.smoothstep(_,.673,.681)*(1-bt.smoothstep(_,.9,.908)),k=Math.max(D,N),G=T.clone().addScaledVector(w,e);G.y=u?T.y+n:bt.lerp(R,T.y,k)+n;const $=[-1,1].map(it=>{const et=T.clone().addScaledVector(w,it*e);return et.y=u?T.y+n:Math.max(G.y,L[it===-1?0:1]+n),et}),X=u?[-1,1].map(it=>Nr(_,it,this.map.openEdges)<.5):[N>.001||D>.08,N>.001||D>.08];r.push({u:_,point:T,tangent:b,normal:w,center:G,ground:R,sideGround:L,active:X[0]||X[1],sideActive:X,sideCenters:$,railYs:[$[0].y,$[1].y]})}const f=(S,_)=>S.railYs[_===-1?0:1],d=[],p=new te(1,1,1),v=new Set,g=(S,_)=>{const T=r[_];if(this.isStoneBridgeAt(T.u)||!T.sideActive[S===-1?0:1])return;const b=`${S}:${_%t}`;if(v.has(b))return;v.add(b);const w=T.point.clone().addScaledVector(T.normal,S*e),R=T.sideGround[S===-1?0:1],L=T.point.y-T.ground>.6,D=L?T.point.y-.35:R-.05,N=f(T,S)-o/2+.025,k=Math.max(.18,N-D),G=fi(new A(w.x,D+k/2,w.z),Math.atan2(T.tangent.x,T.tangent.z),new A(.12,k,.12)),$=p.clone();if($.applyMatrix4(G),d.push($),L){const X=Vt/2+.25,it=T.point.y-.36,et=T.point.clone().addScaledVector(T.normal,S*X);et.y=it;const ut=w.clone();ut.y=it;const q=p.clone();q.applyMatrix4(gy(et,ut,.12)),d.push(q)}},m=S=>{const _=[],T=[],b=[],w=new Array(t+1).fill(-1);for(let L=0;L<=t;L+=1){const D=r[L];if(this.isStoneBridgeAt(D.u)&&!h(L)||!D.sideActive[S===-1?0:1])continue;const N=D.normal.clone().multiplyScalar(S),k=D.point.clone().addScaledVector(N,e);k.y=f(D,S),w[L]=_.length/3;for(let G=0;G<4;G+=1){const $=(G===1||G===2?1:-1)*i/2,X=(G<2?1:-1)*o/2;_.push(k.x+N.x*$,k.y+X,k.z+N.z*$),T.push(L/t*24,G/4)}}for(let L=0;L<t;L+=1){const D=L+1;if(this.isStoneBridgeAt(r[L].u)&&this.isStoneBridgeAt(r[D].u)||!r[L].sideActive[S===-1?0:1]||!r[D].sideActive[S===-1?0:1])continue;const N=w[L],k=w[D];for(let G=0;G<4;G+=1){const $=(G+1)%4;b.push(N+G,k+G,N+$),b.push(N+$,k+G,k+$)}}for(let L=0;L<t;L+=1){const D=L+1;if(r[L].sideActive[S===-1?0:1]&&!r[D].sideActive[S===-1?0:1]&&w[L]>=0){const N=w[L];b.push(N,N+1,N+2,N,N+2,N+3),g(S,L)}else if(!r[L].sideActive[S===-1?0:1]&&r[D].sideActive[S===-1?0:1]&&w[D]>=0){const N=w[D];b.push(N,N+1,N+2,N,N+2,N+3),g(S,D)}r[L].sideActive[S===-1?0:1]&&L%2===0&&g(S,L)}const R=new Wt;R.setAttribute("position",new ct(_,3)),R.setAttribute("uv",new ct(T,2)),R.setIndex(b),R.computeVertexNormals(),d.push(R)};m(1),m(-1),p.dispose();const y=new St({color:12107973,roughness:.65,metalness:.35,side:Nt}),x=d.map(S=>S.index?S.toNonIndexed():S),M=wi(x,!1);for(const S of x)S.dispose();for(const S of d)S.dispose();if(!M)return;M.computeBoundingSphere();const E=new lt(M,y);E.castShadow=!0,E.receiveShadow=!0,this.group.add(E)}buildStoneBridge(){const t=this.map.bridge;if(!this.map.look.stoneBridge||!t)return;const[e,n]=t,i=(e+n)*.5,o=(n-e)*this.length*.5,r=7.5,a=[-18,0,18],c=Vt/2+1.45,l=Vt/2+1.34,h=.2,u=h+.08,f=[1,1,1],d=[1.25,1.22,1.18],p=[],v=[],g=[],m=[],y=(q,nt,B,Y=f)=>{const U=p.length/3;return p.push(q.x,q.y,q.z),v.push(nt,B),g.push(Y[0],Y[1],Y[2]),U},x=(q,nt,B,Y)=>{m.push(q,nt,B,nt,Y,B)},M=q=>{const nt=i+q/this.length,B=this.curve.getPointAt(Ii(nt)),Y=this.tangentAt(nt),U=new A(-Y.z,0,Y.x).normalize();return{s:q,point:B,tangent:Y,normal:U,deck:B.y+Cn}},E=a.map(q=>M(q).deck-1.3-r),S=Array.from({length:9},(q,nt)=>-c+2*c*nt/8),_=(q,nt,B)=>{const Y=M(q);let U=Y.deck-.08;if(nt==="arch"){const O=a[B];U=E[B]+Math.sqrt(Math.max(0,r*r-(q-O)**2))}else{let O=Number.POSITIVE_INFINITY;for(const j of S){const ot=Y.point.clone().addScaledVector(Y.normal,j);O=Math.min(O,this.sceneryGroundHeightAt(ot.x,ot.z))}U=O-1}return U=Math.min(U,Y.deck-.08),{...Y,bottom:U,kind:nt,archIndex:B}},T=[-o,o];for(const q of a)for(const nt of[q-r,q+r])nt>-o&&nt<o&&T.push(nt);T.sort((q,nt)=>q-nt);const b=T.filter((q,nt)=>nt===0||Math.abs(q-T[nt-1])>1e-6),w=[];for(let q=0;q<b.length-1;q+=1){const nt=b[q],B=b[q+1];if(B-nt<1e-6)continue;const Y=(nt+B)*.5,U=a.findIndex(O=>Y>O-r&&Y<O+r);w.push({from:nt,to:B,kind:U>=0?"arch":"terrain",archIndex:U})}const R=w.map(q=>{const nt=[q.from,q.to],B=Math.max(2,Math.round(120*(q.to-q.from)/(o*2)));for(let U=1;U<B;U+=1)nt.push(bt.lerp(q.from,q.to,U/B));if(q.kind==="arch")for(const U of[.12,.35,.8,1.4]){const O=q.from+U,j=q.to-U;O<q.to&&nt.push(O),j>q.from&&nt.push(j)}return nt.sort((U,O)=>U-O),nt.filter((U,O)=>O===0||Math.abs(U-nt[O-1])>1e-5).map(U=>_(U,q.kind,q.archIndex))}),L=q=>{for(const B of[-1,1]){const Y=[];for(const U of q){const O=U.point.clone().addScaledVector(U.normal,B*c),j=O.clone();j.y=U.bottom;const ot=O.clone();ot.y=U.deck,Y.push(y(j,U.s,U.bottom),y(ot,U.s,U.deck))}for(let U=0;U<q.length-1;U+=1){const O=Y[U*2],j=O+1,ot=Y[(U+1)*2],gt=ot+1;x(O,j,ot,gt)}}const nt=[];for(const B of q){const Y=B.point.clone().addScaledVector(B.normal,-c);Y.y=B.bottom;const U=B.point.clone().addScaledVector(B.normal,c);U.y=B.bottom,nt.push(y(Y,B.s,-c),y(U,B.s,c))}for(let B=0;B<q.length-1;B+=1){const Y=nt[B*2],U=Y+1,O=nt[(B+1)*2],j=O+1;x(Y,U,O,j)}for(const B of[-1,1]){const Y=[];for(const U of q){const O=U.point.clone().addScaledVector(U.normal,B*c);O.y=U.deck-.02;const j=U.point.clone().addScaledVector(U.normal,B*Vt/2);j.y=U.deck-.02,Y.push(y(O,U.s,B*c),y(j,U.s,B*Vt/2))}for(let U=0;U<q.length-1;U+=1){const O=Y[U*2],j=O+1,ot=Y[(U+1)*2],gt=ot+1;x(O,j,ot,gt)}}};R.forEach(L);const D=(q,nt,B)=>{const Y=q.point.clone().addScaledVector(q.normal,-c);Y.y=nt;const U=q.point.clone().addScaledVector(q.normal,c);U.y=nt;const O=q.point.clone().addScaledVector(q.normal,-c);O.y=B;const j=q.point.clone().addScaledVector(q.normal,c);j.y=B;const ot=y(Y,-c,nt),gt=y(U,c,nt),kt=y(O,-c,B),tt=y(j,c,B);x(ot,gt,kt,tt)};for(let q=0;q<R.length;q+=1){const nt=R[q],B=nt[0],Y=nt[nt.length-1];if(q===0&&D(B,B.bottom,B.deck),q===R.length-1&&D(Y,Y.bottom,Y.deck),q<R.length-1){const U=R[q+1][0],O=Math.min(Y.bottom,U.bottom),j=Math.max(Y.bottom,U.bottom);j-O>1e-4&&D(Y,O,j)}}const N=[];for(const q of R)for(const nt of q)N.push(M(nt.s));N.sort((q,nt)=>q.s-nt.s);const k=N.filter((q,nt,B)=>nt===0||Math.abs(q.s-B[nt-1].s)>1e-5),G=(q,nt,B,Y,U)=>{const O=[];for(const j of k){const ot=j.point.clone().addScaledVector(j.normal,q*nt),gt=ot.clone();gt.y=j.deck+B;const kt=ot.clone();kt.y=j.deck+Y,O.push(y(gt,j.s,gt.y,U),y(kt,j.s,kt.y,U))}for(let j=0;j<k.length-1;j+=1){const ot=O[j*2],gt=ot+1,kt=O[(j+1)*2],tt=kt+1;x(ot,gt,kt,tt)}},$=(q,nt,B,Y,U,O,j)=>{const ot=q.point.clone().addScaledVector(q.normal,nt*B);ot.y=q.deck+U;const gt=q.point.clone().addScaledVector(q.normal,nt*Y);gt.y=q.deck+U;const kt=q.point.clone().addScaledVector(q.normal,nt*B);kt.y=q.deck+O;const tt=q.point.clone().addScaledVector(q.normal,nt*Y);tt.y=q.deck+O;const pt=y(ot,nt*B,ot.y,j),F=y(gt,nt*Y,gt.y,j),It=y(kt,nt*B,kt.y,j),ft=y(tt,nt*Y,tt.y,j);x(pt,F,It,ft)};for(const q of[-1,1]){for(const B of[-1,1])G(q,l+B*h,0,.95,f),G(q,l+B*u,.95,1.07,d);const nt=[];for(const B of k){const Y=B.point.clone().addScaledVector(B.normal,q*(l+u));Y.y=B.deck+1.07;const U=B.point.clone().addScaledVector(B.normal,q*(l-u));U.y=B.deck+1.07,nt.push(y(Y,B.s,q*(l+u),d),y(U,B.s,q*(l-u),d))}for(let B=0;B<k.length-1;B+=1){const Y=nt[B*2],U=Y+1,O=nt[(B+1)*2],j=O+1;x(Y,U,O,j)}for(const B of[k[0],k[k.length-1]])$(B,q,l-h,l+h,0,.95,f),$(B,q,l-u,l+u,.95,1.07,d)}for(let q=0;q<a.length;q+=1){const nt=a[q],B=36;for(const Y of[-1,1]){const U=[];for(let O=0;O<=B;O+=1){const j=nt-r+2*r*O/B,ot=M(j),gt=Math.min(E[q]+Math.sqrt(Math.max(0,r*r-(j-nt)**2)),ot.deck-.08),kt=j-nt,tt=gt-E[q],pt=Math.hypot(kt,tt)||1,F=kt/pt,It=tt/pt,ft=[];for(const Rt of[c,c+.12])for(const yt of[-.35,.35]){const Ht=M(j+F*yt),Tt=Ht.point.clone().addScaledVector(Ht.normal,Y*Rt);Tt.y=gt+It*yt,ft.push(y(Tt,j,Tt.y,d))}U.push(ft)}for(let O=0;O<B;O+=1){const j=U[O],ot=U[O+1];x(j[2],j[3],ot[2],ot[3]),x(j[0],j[2],ot[0],ot[2]),x(j[1],j[3],ot[1],ot[3])}for(const O of[U[0],U[U.length-1]])x(O[0],O[2],O[1],O[3])}}const X=xy(),it=new St({color:16777215,map:X,bumpMap:X,bumpScale:.025,roughness:.93,metalness:0,side:Nt,vertexColors:!0}),et=new Wt;et.setAttribute("position",new ct(p,3)),et.setAttribute("uv",new ct(v,2)),et.setAttribute("color",new ct(g,3)),et.setIndex(m),et.computeVertexNormals(),et.computeBoundingSphere();const ut=new lt(et,it);ut.castShadow=!0,ut.receiveShadow=!0,this.stoneBridgeMesh=ut,this.group.add(ut)}buildBridgeSupports(){if(this.map.look.stoneBridge){this.buildStoneBridge();return}const t=[],e=[],n=[],i=this.samples.map((c,l)=>({u:l/this.samples.length,point:c})).filter((c,l)=>l%4===0);for(let c=0;c<64;c+=1){const l=c/64;if(this.map.id==="gory"&&(l<$n[0]||l>$n[1]))continue;const h=this.curve.getPointAt(l),u=this.tangentAt(l),f=this.terrainHeightAt(h.x,h.z);if(h.y-f<2)continue;const d=new A(-u.z,0,u.x).normalize();for(const p of[-1,1]){const v=h.clone().addScaledVector(d,p*(Vt/2+1.5));if(i.some(({u:M,point:E})=>{if(Math.abs(this.deltaU(l,M))<.012)return!1;const S=v.x-E.x,_=v.z-E.z,T=S*S+_*_;return E.y<h.y-1.2?T<(Vt/2+3)**2:T<(Vt/2+1)**2&&Math.abs(E.y-h.y)<2}))continue;const m=this.terrainHeightAt(v.x,v.z),x=h.y-.48-m;x<.5||(t.push(fi(new A(v.x,m+x/2,v.z),0,new A(1.1,x,1.1))),e.push(fi(new A(v.x,m+.15,v.z),0,new A(1.8,.3,1.8))))}n.push(gs(h,u,0,-.42,new A(Vt+2,.35,.55)))}for(let c=0;c<180;c+=1){const l=c/180;if(this.map.id==="gory"&&(l<$n[0]||l>$n[1]))continue;const h=this.curve.getPointAt(l),u=this.tangentAt(l);h.y-this.terrainHeightAt(h.x,h.z)<1.5||n.push(gs(h,u,0,-.52,new A(Vt+1,.22,.28)))}const o=new te(1,1,1),r=Xa(),a=new St({color:8358030,map:r,bumpMap:r,bumpScale:.025,roughness:.92});this.addInstanced(o,a,t),this.addInstanced(o,a,e),this.addInstanced(o,a,n)}async buildScenery(t){var m;const e=Bn(42),n=(y,x)=>{if(this.map.id==="gory"){if(this.distanceToTrack(y,x)<Vt/2+1.5)return!0;const M=2,E=(this.sceneryGroundHeightAt(y+M,x)-this.sceneryGroundHeightAt(y-M,x))/(2*M),S=(this.sceneryGroundHeightAt(y,x+M)-this.sceneryGroundHeightAt(y,x-M))/(2*M);if(Math.hypot(E,S)>=Math.tan(35*Math.PI/180))return!0}return this.exclusionZones.some(M=>Math.hypot(y-M.x,x-M.z)<M.radius)};await t("Drzewa i krzewy…"),this.vegetation=new Gx(this.renderer,this,n,this.map.look.vegetation),this.vegetation.buildTreesAndShrubs(),this.group.add(this.vegetation.group),await t("Trawa i roślinność…"),this.grass=new Xx(this,n),this.grass.build(),this.group.add(this.grass.group),await t("Kamienie i kwiaty…");const i=yy(),o=vy(),r=new St({color:14210252,map:o,bumpMap:o,bumpScale:.085,roughness:1}),a=[];for(let y=0;y<140;y+=1){let x=0,M=0,E=!1;for(let R=0;R<100;R+=1){const L=e()*Math.PI*2,D=80+e()*650;if(x=Math.cos(L)*D,M=Math.sin(L)*D,this.distanceToTrack(x,M)>Vt/2+6&&!n(x,M)){E=!0;break}}if(!E)continue;const S=this.map.id==="gory"?this.sceneryGroundHeightAt(x,M):this.terrainHeightAt(x,M),_=.28+e()*e()*2.6,T=_*(.75+e()*.65),b=_*(.65+e()*.65),w=_*(.75+e()*.65);a.push(fi(new A(x,S+b*.18,M),e()*Math.PI*2,new A(T,b,w),(e()-.5)*.35,(e()-.5)*.35))}const c=((m=this.map.look.vegetation)==null?void 0:m.boulders)??0;for(let y=0;y<c;y+=1)for(let x=0;x<180;x+=1){const M=e(),E=this.curve.getPointAt(M),S=this.tangentAt(M),_=new A(-S.z,0,S.x).normalize(),T=e()<.5?-1:1,b=18+e()*75,w=E.x+_.x*T*b,R=E.z+_.z*T*b;if(this.distanceToTrack(w,R)<13||n(w,R)||this.waterHeightAt(w,R)!==null)continue;const L=this.sceneryGroundHeightAt(w,R);let D=!1;for(let X=0;X<8;X+=1){const it=X*Math.PI/4,et=w+Math.cos(it)*4,ut=R+Math.sin(it)*4;if(this.sceneryGroundHeightAt(et,ut)>L+1.2){D=!0;break}}if(!D)continue;const N=2+e()*2.2,k=N*(.85+e()*.3),G=N*(.75+e()*.35),$=N*(.85+e()*.3);a.push(fi(new A(w,L+G*.18,R),e()*Math.PI*2,new A(k,G,$),(e()-.5)*.35,(e()-.5)*.35));break}this.addInstanced(i,r,a);const l=_y(),h=new St({color:4160821,roughness:.9,side:Nt}),u=new St({color:16777215,vertexColors:!0,roughness:.82,side:Nt}),f=[15911244,11037633,16052712].map(y=>new xt(y)),d=[],p=[],v=60+Math.floor(e()*31);let g=0;for(let y=0;y<v*30&&g<v;y+=1){const x=Ii((y%v+e()*.8)/v),M=this.curve.getPointAt(x),E=this.tangentAt(x),S=new A(-E.z,0,E.x).normalize(),_=e()<.5?-1:1,T=Vt/2+2+e()*8,b=M.x+S.x*_*T,w=M.z+S.z*_*T;if(this.distanceToTrack(b,w)<Vt/2+1.5||n(b,w))continue;const R=.5+e()*.7,L=f[Math.floor(e()*f.length)],D=7+Math.floor(e()*10),N=[];let k=!0;for(let G=0;G<D;G+=1){let $=!1;for(let X=0;X<12;X+=1){const it=e()*Math.PI*2,et=Math.sqrt(e())*R,ut=b+Math.cos(it)*et,q=w+Math.sin(it)*et;if(this.distanceToTrack(ut,q)<Vt/2+1.5||n(ut,q))continue;const nt=this.map.id==="gory"?this.sceneryGroundHeightAt(ut,q):this.terrainHeightAt(ut,q),B=.9+e()*.15,Y=.8+e()*.45;N.push(fi(new A(ut,nt,q),e()*Math.PI*2,new A(B,Y,B),(e()-.5)*.18,(e()-.5)*.18)),$=!0;break}if(!$){k=!1;break}}if(k){d.push(...N);for(let G=0;G<D;G+=1)p.push(L);g+=1}}this.addInstanced(l.stem,h,d,!1),this.addInstanced(l.petals,u,d,!1,p),await this.buildMountainSystem(t),await t("Chmury…"),this.buildClouds()}async buildMountainSystem(t){const e=new ry(this);await e.build(t),this.group.add(e.group)}buildMountainsLegacy(){const t=[{inner:780,outer:1120,base:4,peak:25,seed:2.2,snow:0,haze:.06},{inner:1050,outer:1700,base:30,peak:220,seed:5.7,snow:.58,haze:.08},{inner:1600,outer:2300,base:40,peak:280,seed:9.1,snow:.85,haze:.16}],e=new xt(12109006);t.forEach((n,i)=>{const a=[],c=[],l=[],h=[],u=new xt,f=new xt,d=new xt(14541794);for(let m=0;m<=24;m+=1){const y=m/24,x=bt.lerp(n.inner,n.outer,y);for(let M=0;M<=320;M+=1){const E=M/320*Math.PI*2,S=Math.cos(E)*x,_=Math.sin(E)*x,T=qa(Math.cos(E)*2.4+n.seed,Math.sin(E)*2.4+n.seed,n.seed+i*3),b=qa(S*.035,_*.035,n.seed+4),w=qa(Math.cos(E)*8+n.seed,Math.sin(E)*8+n.seed,n.seed+8),R=1-Math.abs(T*2-1),L=Math.pow(bt.clamp(T*1.35,0,1),1.6),N=Math.pow(Math.sin(Math.PI*y),.72)*(n.base+n.peak*(.06+L*.78+R*.12+b*.1+w*.08))*(.55+T*.75);a.push(S,this.naturalTerrainHeightAt(S,_)-.8+N,_),l.push(M/320*8,y*3);const k=bt.clamp(N/(n.base+n.peak),0,1);f.setHSL(.56+b*.035,.09,.27+k*.22),u.copy(f),k<.22&&u.lerp(new xt(5465163),(1-k/.22)*.65);const G=bt.smoothstep(k,.48,.8)*n.snow;u.lerp(d,G),u.lerp(e,n.haze+y*.05),c.push(u.r,u.g,u.b)}}for(let m=0;m<24;m+=1)for(let y=0;y<320;y+=1){const x=m*321+y,M=x+1,E=x+320+1,S=E+1;h.push(x,M,E,M,S,E)}const p=new Wt;p.setAttribute("position",new ct(a,3)),p.setAttribute("color",new ct(c,3)),p.setAttribute("uv",new ct(l,2)),p.setIndex(h),p.computeVertexNormals();const v=new Zc({vertexColors:!0,map:Cy(),side:Nt}),g=new lt(p,v);g.receiveShadow=!1,this.group.add(g)})}buildClouds(){const t=Bn(731),e=new Jn({map:Lx(),color:this.map.look.cloudColor??16777215,transparent:!0,opacity:.38,depthWrite:!1,fog:!1});for(let n=0;n<14;n+=1){const i=n/14*Math.PI*2+t()*.25,o=450+t()*750,r=new Dn(e);r.position.set(Math.cos(i)*o,135+t()*85,Math.sin(i)*o),r.scale.set(120+t()*90,48+t()*32,1),this.group.add(r)}}}function Xi(s){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d");if(!e)throw new Error("Nie można utworzyć tekstury efektu");if(e.clearRect(0,0,128,128),s==="smoke"){const i=[[64,66,54,.48],[43,70,35,.28],[86,78,38,.24]];for(const[o,r,a,c]of i){const l=e.createRadialGradient(o,r,2,o,r,a);l.addColorStop(0,`rgba(176, 184, 194, ${c})`),l.addColorStop(.45,`rgba(128, 138, 150, ${c*.65})`),l.addColorStop(1,"rgba(80, 90, 102, 0)"),e.fillStyle=l,e.fillRect(0,0,128,128)}}else if(s==="ring"){const i=e.createRadialGradient(64,64,34,64,64,62);i.addColorStop(0,"rgba(255,255,255,0)"),i.addColorStop(.55,"rgba(255,255,255,0)"),i.addColorStop(.72,"rgba(255,255,255,0.85)"),i.addColorStop(.82,"rgba(255,255,255,0.28)"),i.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=i,e.fillRect(0,0,128,128)}else{const i=e.createRadialGradient(64,64,1,64,64,62);i.addColorStop(0,"rgba(255,255,255,0.98)"),i.addColorStop(.18,"rgba(255,244,190,0.82)"),i.addColorStop(.48,"rgba(255,190,70,0.30)"),i.addColorStop(1,"rgba(255,150,40,0)"),e.fillStyle=i,e.fillRect(0,0,128,128)}const n=new ne(t);return n.colorSpace=qt,n}function Py(){const s=document.createElement("canvas");s.width=128,s.height=128;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć efektu TURBO");t.clearRect(0,0,128,128);const e=t.createRadialGradient(64,64,2,64,64,62);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.18,"rgba(224,248,255,0.98)"),e.addColorStop(.48,"rgba(96,181,255,0.65)"),e.addColorStop(1,"rgba(37,99,235,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);const n=new ne(s);return n.colorSpace=qt,n}function Iy(){const s=new _e(.28,1.15,4,1);s.rotateX(Math.PI/2);const t=s.clone();t.rotateZ(Math.PI/2);for(const n of[s,t]){const i=n.getAttribute("uv"),o=new Float32Array(n.getAttribute("position").count*3);for(let r=0;r<i.count;r+=1){const a=i.getY(r),c=Math.sin(Math.PI*i.getX(r)),l=a*c;o[r*3]=l*.72,o[r*3+1]=l*.9,o[r*3+2]=l}n.setAttribute("color",new Ee(o,3))}const e=wi([s,t],!1);if(s.dispose(),t.dispose(),!e)throw new Error("Nie można połączyć smugi TURBO");return e}function Ly(){const s=[[2.65,.035,.46],[1.9,.62,.66],[1.1,.98,.86],[.3,1.24,1.12],[-.45,1.3,1.48],[-1.25,1.08,1.22],[-2.05,.62,.86],[-3,.025,.52]],t=32,e=48,n=[],i=[],o=[],r=c=>{const l=c*(s.length-1),h=Math.min(s.length-2,Math.floor(l)),u=l-h,f=u*u*(3-2*u),d=s[h],p=s[h+1];return[bt.lerp(d[0],p[0],f),bt.lerp(d[1],p[1],f),bt.lerp(d[2],p[2],f)]};for(let c=0;c<=t;c+=1){const l=c/t,[h,u,f]=r(l),d=.065,p=(f+d)*.5,v=Math.max(.015,(f-d)*.5);for(let g=0;g<=e;g+=1){const m=g/e*Math.PI*2;n.push(Math.cos(m)*u,p+Math.sin(m)*v,h),i.push(g/e,l)}}for(let c=0;c<t;c+=1)for(let l=0;l<e;l+=1){const h=c*(e+1)+l,u=h+e+1;o.push(h,u,h+1,u,u+1,h+1)}const a=new Wt;return a.setAttribute("position",new ct(n,3)),a.setAttribute("uv",new ct(i,2)),a.setIndex(o),a.computeVertexNormals(),a.computeBoundingSphere(),a}function Dy(){return new be({uniforms:{uTime:{value:0},uOpacity:{value:.34},uReveal:{value:1},uColor:{value:new xt(12186623)}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:Nt,blending:Ve})}function zy(){return new be({uniforms:{uOpacity:{value:.72}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,depthTest:!0,side:Nt,blending:Ve})}function Ny(){const s=document.createElement("canvas");s.width=128,s.height=128;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć tekstury wylotu");t.clearRect(0,0,128,128);const e=t.createLinearGradient(0,92,0,2);e.addColorStop(0,"rgba(255,248,210,0.72)"),e.addColorStop(.45,"rgba(103,232,249,0.24)"),e.addColorStop(1,"rgba(103,232,249,0)"),t.fillStyle=e,t.beginPath(),t.moveTo(48,88),t.lineTo(80,88),t.lineTo(108,4),t.lineTo(20,4),t.closePath(),t.fill();const n=t.createRadialGradient(64,88,2,64,88,54);n.addColorStop(0,"rgba(255,255,240,0.95)"),n.addColorStop(.28,"rgba(255,238,170,0.58)"),n.addColorStop(1,"rgba(255,190,70,0)"),t.fillStyle=n,t.fillRect(0,0,128,128);const i=new ne(s);return i.colorSpace=qt,i}const Uy=75,Fy=32,Oy=275,By=.55,Ya=.8,ja=1.2,eo=432,wu=4,Su=2,ky=.9,bu=.18,Tu=.35,Gy=5,Vy=1,Eu=Cn+.025;function Ms(s){return(s%1+1)%1}function Jc(s,t,e){return Math.max(t,Math.min(e,s))}function Bl(s){return()=>{s|=0,s=s+1831565813|0;let t=Math.imul(s^s>>>15,1|s);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Au(s="ERS"){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");if(!e)throw new Error("Nie można utworzyć tekstury skrzynki");const n=s==="TURBO",i=e.createLinearGradient(0,0,256,256);i.addColorStop(0,n?"#bfdbfe":"#fde68a"),i.addColorStop(.45,n?"#60a5fa":"#fbbf24"),i.addColorStop(1,n?"#1d4ed8":"#d97706"),e.fillStyle=i,e.fillRect(0,0,256,256),e.fillStyle=n?"#172554":"#3f3a32";for(const[a,c]of[[0,0],[204,0],[0,204],[204,204]])e.fillRect(a,c,52,52),e.fillStyle="#f8fafc",e.fillRect(a+8,c+8,36,5),e.fillStyle=n?"#172554":"#3f3a32";if(e.fillStyle=n?"#eff6ff":"#422006",e.font="bold 54px sans-serif",e.textAlign="center",e.fillText(s,128,n?82:112),!n)e.font="bold 20px sans-serif",e.fillText("PIT / 07",128,148);else{e.strokeStyle="#ffffff",e.lineWidth=12,e.lineCap="round",e.lineJoin="round";for(const a of[154,184])e.beginPath(),e.moveTo(88,a+20),e.lineTo(128,a),e.lineTo(168,a+20),e.stroke();e.lineCap="butt"}if(!n){e.fillStyle="#fef3c7";for(let a=54;a<202;a+=24)e.fillRect(a,166,12,7)}const o=Bl(7107);e.strokeStyle=n?"rgba(23, 37, 84, 0.28)":"rgba(66, 32, 6, 0.28)",e.lineWidth=1;for(let a=0;a<24;a+=1){const c=o()*256,l=o()*256;e.beginPath(),e.moveTo(c,l),e.lineTo(c+o()*18-9,l+o()*5),e.stroke()}const r=new ne(t);return r.colorSpace=qt,r}function Hy(){const o=new bo;o.moveTo(-.725+.16,-.725),o.lineTo(-.725+1.45-.16,-.725),o.quadraticCurveTo(-.725+1.45,-.725,-.725+1.45,-.725+.16),o.lineTo(-.725+1.45,-.725+1.45-.16),o.quadraticCurveTo(-.725+1.45,-.725+1.45,-.725+1.45-.16,-.725+1.45),o.lineTo(-.725+.16,-.725+1.45),o.quadraticCurveTo(-.725,-.725+1.45,-.725,-.725+1.45-.16),o.lineTo(-.725,-.725+.16),o.quadraticCurveTo(-.725,-.725,-.725+.16,-.725);const r=new ks(o,{depth:1.35,steps:1,bevelEnabled:!0,bevelThickness:.1,bevelSize:.1,bevelSegments:2,curveSegments:3});r.center(),r.computeBoundingBox();const a=r.boundingBox;if(!a)throw new Error("Nie można zmierzyć skrzynki");const c=r.getAttribute("position"),l=r.getAttribute("uv"),h=new A,u=new A,f=new A,d=new A,p=new A,v=new A,g=a.max.x-a.min.x,m=a.max.y-a.min.y,y=a.max.z-a.min.z;for(let x=0;x<c.count;x+=3){h.fromBufferAttribute(c,x),u.fromBufferAttribute(c,x+1),f.fromBufferAttribute(c,x+2),d.subVectors(u,h),p.subVectors(f,h),v.crossVectors(d,p).normalize();const M=Math.abs(v.z)>.5;for(let E=0;E<3;E+=1){const S=x+E,_=c.getX(S),T=c.getY(S),b=c.getZ(S);let w=M||Math.abs(v.x)>Math.abs(v.y)?(_-a.min.x)/g:(T-a.min.y)/m;const R=M?(T-a.min.y)/m:(b-a.min.z)/y;M&&v.z<0&&(w=1-w),l.setXY(S,w,R)}}return l.needsUpdate=!0,r}function Wy(){const s=[],t=(n,i)=>{const o=new te(...n);o.translate(...i),s.push(o)};for(const n of[-.7,.7])for(const i of[-.7,.7])for(const o of[-.7,.7])t([.18,.18,.18],[n,i,o]);for(const n of[-.38,.38])t([.28,.12,.09],[n,0,.79]),t([.28,.12,.09],[n,0,-.79]);t([1.25,.09,.1],[0,.73,0]),t([1.25,.09,.1],[0,-.73,0]);const e=wi(s,!1);for(const n of s)n.dispose();if(!e)throw new Error("Nie można połączyć okuć skrzynki");return e}function Cu(s="ERS"){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d");if(!e)throw new Error("Nie można utworzyć poświaty skrzynki");const n=s==="TURBO",i=e.createRadialGradient(64,64,4,64,64,62);return i.addColorStop(0,n?"rgba(191, 219, 254, 0.78)":"rgba(253, 230, 138, 0.72)"),i.addColorStop(.35,n?"rgba(59, 130, 246, 0.34)":"rgba(251, 191, 36, 0.30)"),i.addColorStop(1,n?"rgba(37, 99, 235, 0)":"rgba(251, 191, 36, 0)"),e.fillStyle=i,e.fillRect(0,0,128,128),new ne(t)}function Xy(){const s=[[1.41,.04],[.93,.22],[.29,.36],[-.56,.32],[-.99,.18]],t=16,e=[],n=[],i=[];for(let l=0;l<s.length;l+=1){const[h,u]=s[l];for(let f=0;f<=t;f+=1){const d=f/t*Math.PI*2;e.push(Math.cos(d)*u,Math.sin(d)*u,h),n.push(f/t,l/(s.length-1))}}for(let l=0;l<s.length-1;l+=1)for(let h=0;h<t;h+=1){const u=l*(t+1)+h,f=u+t+1;i.push(u,f,u+1,f,f+1,u+1)}const o=new Wt;o.setAttribute("position",new ct(e,3)),o.setAttribute("uv",new ct(n,2)),o.setIndex(i),o.computeVertexNormals();const r=[o];for(const[l,h]of[[-1,0],[1,0],[0,-1],[0,1]]){const u=new te(l!==0?.1:.42,l!==0?.42:.1,.85);u.translate(l*.5,h*.5,-.45),r.push(u)}const a=new Yi(.42,16);a.rotateY(Math.PI),a.translate(0,0,-1),r.push(a);const c=wi(r,!1);for(const l of r)l.dispose();if(!c)throw new Error("Nie można połączyć geometry pocisku");return c}function qy(){const s=new Tn(.36,.045,6,20);return s.translate(0,0,.13),s}function Yy(){const e=[],n=[],i=[];for(let r=0;r<=14;r+=1){const a=r/14,c=-.88-a*9,l=.22*(1-a)+.003;for(let h=0;h<=12;h+=1){const u=h/12*Math.PI*2;e.push(Math.cos(u)*l,Math.sin(u)*l,c),n.push(h/12,a)}}for(let r=0;r<14;r+=1)for(let a=0;a<12;a+=1){const c=r*13+a,l=c+12+1;i.push(c,l,c+1,l,l+1,c+1)}const o=new Wt;return o.setAttribute("position",new ct(e,3)),o.setAttribute("uv",new ct(n,2)),o.setIndex(i),o.computeVertexNormals(),o}function pr(s,t,e){return(t.x-s.x)*(e.y-s.y)-(t.y-s.y)*(e.x-s.x)}function mr(s,t,e){return e.x>=Math.min(s.x,t.x)-1e-8&&e.x<=Math.max(s.x,t.x)+1e-8&&e.y>=Math.min(s.y,t.y)-1e-8&&e.y<=Math.max(s.y,t.y)+1e-8}function jy(s,t,e,n){const i=pr(s,t,e),o=pr(s,t,n),r=pr(e,n,s),a=pr(e,n,t);return!!((i>0&&o<0||i<0&&o>0)&&(r>0&&a<0||r<0&&a>0)||Math.abs(i)<1e-8&&mr(s,t,e)||Math.abs(o)<1e-8&&mr(s,t,n)||Math.abs(r)<1e-8&&mr(e,n,s)||Math.abs(a)<1e-8&&mr(e,n,t))}function gr(s,t,e){const n=e.x-t.x,i=e.y-t.y,o=n*n+i*i;if(o<1e-12)return Math.hypot(s.x-t.x,s.y-t.y);const r=Jc(((s.x-t.x)*n+(s.y-t.y)*i)/o,0,1);return Math.hypot(s.x-(t.x+n*r),s.y-(t.y+i*r))}function $y(s,t,e,n){return jy(s,t,e,n)?0:Math.min(gr(s,e,n),gr(t,e,n),gr(e,s,t),gr(n,s,t))}function Ru(s,t){let e=!1;for(let n=0,i=t.length-1;n<t.length;i=n,n+=1){const o=t[i],r=t[n];if(o.y>s.y!=r.y>s.y){const a=(r.x-o.x)*(s.y-o.y)/(r.y-o.y)+o.x;s.x<a&&(e=!e)}}return e}function Zy(s,t,e,n){if(Ru(s,n)||Ru(t,n))return!0;for(let i=0,o=n.length-1;i<n.length;o=i,i+=1)if($y(s,t,n[o],n[i])<=e)return!0;return!1}function Ky(){const s=document.createElement("canvas");s.width=256,s.height=256;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć tekstury oleju");t.clearRect(0,0,256,256);const e=t.createRadialGradient(112,104,8,128,128,126);e.addColorStop(0,"rgba(55, 65, 78, 0.98)"),e.addColorStop(.55,"rgba(40, 50, 62, 0.96)"),e.addColorStop(1,"rgba(28, 36, 46, 0.90)"),t.fillStyle=e,t.fillRect(0,0,256,256);const n=Bl(90210);for(let o=0;o<34;o+=1){const r=n()*256,a=n()*256;t.strokeStyle=`rgba(145, 177, 195, ${.025+n()*.075})`,t.lineWidth=1+n()*4,t.beginPath(),t.ellipse(r,a,8+n()*40,1+n()*5,n()*Math.PI,0,Math.PI*2),t.stroke()}const i=new ne(s);return i.colorSpace=qt,i}function Pu(s,t,e,n){const o=[.42,.74,1],r=s.positionAt(t,e,Eu),a=s.tangentAt(t);a.y=0,a.normalize();const c=new A(-a.z,0,a.x).normalize(),l=[0,0,0],h=[.5,.5],u=[],f=[],p=Bl(n)()*Math.PI*2,v=3.5,g=2.05,m=(x,M)=>{const E=1+.17*Math.sin(x*3+p)+.1*Math.sin(x*7-p*.7)+.055*Math.cos(x*11+p*1.4);return{x:Math.cos(x)*v*E*M+.22*M,y:Math.sin(x)*g*(1+.1*Math.cos(x*5+p))*M}};for(let x=0;x<o.length;x+=1){const M=o[x];for(let E=0;E<64;E+=1){const S=E/64*Math.PI*2,_=m(S,M),T=s.positionAt(Ms(t+_.x/s.length),e+_.y,Eu),b=new A(r.x+a.x*_.x+c.x*_.y,T.y,r.z+a.z*_.x+c.z*_.y);l.push(b.x-r.x,b.y-r.y,b.z-r.z),h.push(.5+.5*Math.cos(S)*M,.5+.5*Math.sin(S)*M),x===o.length-1&&f.push(_)}}for(let x=0;x<64;x+=1){const M=(x+1)%64;u.push(0,1+M,1+x)}for(let x=0;x<o.length-1;x+=1){const M=1+x*64,E=M+64;for(let S=0;S<64;S+=1){const _=(S+1)%64;u.push(M+S,M+_,E+S),u.push(M+_,E+_,E+S)}}const y=new Wt;return y.setAttribute("position",new ct(l,3)),y.setAttribute("uv",new ct(h,2)),y.setIndex(u),y.computeVertexNormals(),y.computeBoundingSphere(),{geometry:y,outline:f,center:r}}class Jy{constructor(t,e,n,i,o=()=>{},r){C(this,"boxes",[]);C(this,"projectiles",[]);C(this,"hazards",[]);C(this,"transformStates",new Map);C(this,"projectileForward",new A);C(this,"projectileDelta",new A);C(this,"oilTexture",Ky());C(this,"boxGeometry",Hy());C(this,"boxHardwareGeometry",Wy());C(this,"boxEdgeGeometry",new Hv(this.boxGeometry,25));C(this,"boxMaterial",new St({map:Au(),color:16777215,emissive:9584654,emissiveIntensity:.35,metalness:.3,roughness:.3,transparent:!0,opacity:.74}));C(this,"boxHardwareMaterial",new St({color:3621201,metalness:.82,roughness:.24}));C(this,"boxEdgeMaterial",new Xc({color:16708551,transparent:!0,opacity:.68}));C(this,"boxGlowGeometry",new _e(1,1));C(this,"boxGlowMaterial",new Ae({map:Cu(),transparent:!0,opacity:.34,depthWrite:!1,blending:Ve,side:Nt}));C(this,"turboBoxMaterial",new St({map:Au("TURBO"),color:16777215,emissive:1920728,emissiveIntensity:.48,metalness:.3,roughness:.3,transparent:!0,opacity:.82}));C(this,"turboBoxEdgeMaterial",new Xc({color:12573694,transparent:!0,opacity:.9}));C(this,"turboBoxGlowMaterial",new Ae({map:Cu("TURBO"),transparent:!0,opacity:.48,depthWrite:!1,blending:Ve,side:Nt}));C(this,"projectileGeometry",Xy());C(this,"projectileMaterial",new St({color:16753722,emissive:16738816,emissiveIntensity:1.15,metalness:.25,roughness:.3,side:Nt}));C(this,"projectileRingGeometry",qy());C(this,"projectileRingMaterial",new St({color:16775144,emissive:16777215,emissiveIntensity:.65,metalness:.35,roughness:.24}));C(this,"projectileTrailGeometry",Yy());C(this,"projectileTrailMaterial",zy());C(this,"projectileGlowTexture",Xi("flash"));C(this,"projectileExhaustMaterial",new Jn({map:this.projectileGlowTexture,color:16765594,transparent:!0,opacity:.9,depthWrite:!1,blending:Ve}));C(this,"projectileSmokeMaterial",new be({uniforms:{uMap:{value:Xi("smoke")},uScale:{value:600}},vertexShader:`
      attribute float aSize;
      attribute float aAlpha;
      attribute vec3 aDirection;
      uniform float uScale;
      varying float vAlpha;
      varying float vSize;
      varying vec2 vDirection;
      void main() {
        vAlpha = aAlpha;
        vSize = aSize;
        vec4 directionView = modelViewMatrix * vec4(aDirection, 0.0);
        vDirection = length(directionView.xy) > 0.001 ? normalize(directionView.xy) : vec2(1.0, 0.0);
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        // The square sprite is a capsule: its length overlaps adjacent puffs,
        // while its width still grows exactly from 0.5 m to 1.4 m.
        gl_PointSize = max(aSize, 1.5) * uScale / max(0.1, -mvPosition.z);
      }
    `,fragmentShader:`
      uniform sampler2D uMap;
      varying float vAlpha;
      varying float vSize;
      varying vec2 vDirection;
      void main() {
        vec2 direction = normalize(vDirection);
        vec2 perpendicular = vec2(-direction.y, direction.x);
        vec2 centered = gl_PointCoord - 0.5;
        float pointSize = max(vSize, 1.5);
        float halfLength = 0.5 * 1.5 / pointSize;
        float halfWidth = 0.5 * vSize / pointSize;
        float along = dot(centered, direction);
        float across = dot(centered, perpendicular);
        vec2 capsule = vec2(along / halfLength, across / halfWidth);
        float radius = length(capsule);
        if (radius > 1.0) discard;
        vec2 uv = vec2(across / (2.0 * halfWidth) + 0.5, along / (2.0 * halfLength) + 0.5);
        vec4 texel = texture2D(uMap, uv);
        float alpha = texel.a * vAlpha * (1.0 - smoothstep(0.72, 1.0, radius));
        if (alpha < 0.008) discard;
        gl_FragColor = vec4(texel.rgb, alpha);
      }
    `,transparent:!0,depthWrite:!1,depthTest:!0,blending:Wi}));C(this,"projectileSmokeGeometry",new Wt);C(this,"projectileSmokePoints");C(this,"projectileSmoke",[]);C(this,"smokeRenderSize",new at);C(this,"muzzleFlashGeometry",new _e(1.35,1.35).rotateX(Math.PI/2));C(this,"muzzleFlashMaterial",new Ae({map:Ny(),color:16777215,transparent:!0,opacity:.65,depthWrite:!1,blending:Ve,side:Nt}));C(this,"muzzleFlashes",[]);C(this,"projectileLights",[]);C(this,"projectileLightUsers",new Map);C(this,"hazardMaterial",new Ae({color:16777215,map:this.oilTexture,transparent:!1,opacity:1,depthWrite:!0,side:Nt,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));C(this,"hazardGlossMaterial",new Zn({color:1120295,roughness:.08,metalness:.1,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:1.5,transparent:!0,opacity:.28,depthWrite:!1,side:Nt,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}));this.scene=t,this.track=e,this.karts=n,this.onHit=i,this.onEvent=o,this.map=r,this.createBoxes();for(let u=0;u<wu;u+=1){const f=new ux(6809849,0,8);f.visible=!0,this.scene.add(f),this.projectileLights.push(f)}const a=new Float32Array(eo*3),c=new Float32Array(eo*3),l=new Float32Array(eo),h=new Float32Array(eo);this.projectileSmokeGeometry.setAttribute("position",new ct(a,3).setUsage(pn)),this.projectileSmokeGeometry.setAttribute("aDirection",new ct(c,3).setUsage(pn)),this.projectileSmokeGeometry.setAttribute("aSize",new ct(l,1).setUsage(pn)),this.projectileSmokeGeometry.setAttribute("aAlpha",new ct(h,1).setUsage(pn)),this.projectileSmokePoints=new Xr(this.projectileSmokeGeometry,this.projectileSmokeMaterial),this.projectileSmokePoints.frustumCulled=!1,this.projectileSmokePoints.renderOrder=5,this.projectileSmokePoints.onBeforeRender=(u,f,d)=>{const p=u.getDrawingBufferSize(this.smokeRenderSize).y;this.projectileSmokeMaterial.uniforms.uScale.value=p*d.projectionMatrix.elements[5]*.5},this.scene.add(this.projectileSmokePoints);for(let u=0;u<eo;u+=1)this.projectileSmoke.push({position:new A,direction:new A(0,0,1),life:0});for(let u=0;u<wu;u+=1){const f=new lt(this.muzzleFlashGeometry,this.muzzleFlashMaterial);f.visible=!1,f.castShadow=!1,f.receiveShadow=!1,f.frustumCulled=!1,this.scene.add(f),this.muzzleFlashes.push({mesh:f,life:0,maxLife:.08})}}createProjectileMesh(){const t=new lt(this.projectileGeometry,this.projectileMaterial),e=new lt(this.projectileRingGeometry,this.projectileRingMaterial);e.castShadow=!1,e.receiveShadow=!1,t.add(e);const n=new Dn(this.projectileExhaustMaterial);n.position.set(0,0,-1.15),n.scale.set(1.2,1.2,1),t.add(n);const i=new lt(this.projectileTrailGeometry,this.projectileTrailMaterial);return i.name="projectileTrail",i.castShadow=!1,i.receiveShadow=!1,i.renderOrder=4,t.add(i),t}createWarmupGroup(){const t=new Pe,e=this.createProjectileMesh();e.castShadow=!1,t.add(e);const n=new Xr(this.projectileSmokeGeometry,this.projectileSmokeMaterial);n.position.set(0,-20,0),t.add(n);const i=new lt(this.muzzleFlashGeometry,this.muzzleFlashMaterial);i.position.set(-3,0,0),i.scale.set(.75,.75,1),t.add(i);const o=new lt(this.boxGeometry,this.boxMaterial);o.position.set(3,0,0),o.add(new lt(this.boxHardwareGeometry,this.boxHardwareMaterial)),o.add(new Na(this.boxEdgeGeometry,this.boxEdgeMaterial)),t.add(o);const r=new lt(this.boxGlowGeometry,this.boxGlowMaterial);r.position.set(3,-1.1,0),r.rotation.x=-Math.PI/2,r.scale.set(5.5,5.5,1),t.add(r);const a=new lt(this.boxGeometry,this.turboBoxMaterial);a.position.set(-3,0,0),a.add(new lt(this.boxHardwareGeometry,this.boxHardwareMaterial)),a.add(new Na(this.boxEdgeGeometry,this.turboBoxEdgeMaterial)),t.add(a);const c=new lt(this.boxGlowGeometry,this.turboBoxGlowMaterial);c.position.set(-3,-1.1,0),c.rotation.x=-Math.PI/2,c.scale.set(5.5,5.5,1),t.add(c);const{geometry:l,center:h}=Pu(this.track,.055,0,1),u=new lt(l,this.hazardMaterial);u.position.copy(h),u.castShadow=!1,u.receiveShadow=!0,u.renderOrder=3;const f=l.clone(),d=new lt(f,this.hazardGlossMaterial);return d.position.set(0,.003,0),d.castShadow=!1,d.receiveShadow=!0,d.renderOrder=4,u.add(d),t.add(u),{group:t,place:p=>{var v;e.position.copy(p),u.position.copy(p).sub(h),(v=this.projectileLights[0])==null||v.position.copy(p)},setLightCount:p=>{this.projectileLights.forEach((v,g)=>{v.visible=g<p,v.intensity=g===0&&p>0?Su:0})},dispose:()=>{l.dispose(),f.dispose();for(const p of this.projectileLights)p.visible=!0,p.intensity=0}}}registerTransform(t){this.transformStates.set(t,{previousPosition:t.position.clone(),currentPosition:t.position.clone(),previousQuaternion:t.quaternion.clone(),currentQuaternion:t.quaternion.clone(),currentEuler:t.rotation.clone()})}beginTransform(t){const e=this.transformStates.get(t);e&&(e.previousPosition.copy(e.currentPosition),e.previousQuaternion.copy(e.currentQuaternion),t.rotation.copy(e.currentEuler))}endTransform(t){const e=this.transformStates.get(t);e&&(e.currentPosition.copy(t.position),e.currentQuaternion.copy(t.quaternion),e.currentEuler.copy(t.rotation))}previousPosition(t,e){const n=this.transformStates.get(t);return e.copy((n==null?void 0:n.previousPosition)??t.position)}interpolate(t){const e=bt.clamp(t,0,1);for(const[n,i]of this.transformStates)n.position.lerpVectors(i.previousPosition,i.currentPosition,e),n.quaternion.slerpQuaternions(i.previousQuaternion,i.currentQuaternion,e);for(const n of this.projectiles)n.light.position.copy(n.mesh.position)}reset(){for(const t of this.muzzleFlashes)t.life=0,t.mesh.visible=!1;for(const t of this.projectileSmoke)t.life=0;this.updateProjectileSmokeGeometry();for(const t of this.projectiles)this.releaseProjectileLight(t.light),this.scene.remove(t.mesh),this.transformStates.delete(t.mesh);for(const t of this.hazards)this.scene.remove(t.mesh),this.transformStates.delete(t.mesh),this.disposeHazard(t.mesh);this.projectiles.length=0,this.hazards.length=0;for(const t of this.boxes)t.active=!0,t.respawnIn=0,t.spawnTime=0,t.pickupTime=0,t.pickupStartScale=1,t.mesh.scale.setScalar(1),t.glow.scale.set(5.5,5.5,1),t.mesh.visible=!0,t.glow.visible=!0,t.mesh.position.copy(this.track.positionAt(t.u,t.lane,1.15)),t.glow.position.copy(this.track.positionAt(t.u,t.lane,Cn+.025)),this.registerTransform(t.mesh);this.interpolate(1)}update(t,e){this.updateBoxes(t,e),this.updateProjectiles(t),this.updateHazards(t)}orientProjectile(t,e){const n=this.track.tangentAt(e);t.rotation.set(-Math.asin(Jc(n.y,-1,1)),Math.atan2(n.x,n.z),0,"YXZ")}fireMuzzleFlash(t){const e=this.muzzleFlashes.find(n=>n.life<=0)??this.muzzleFlashes[0];e&&(e.mesh.position.set(0,.85,2).applyQuaternion(t.group.quaternion).add(t.group.position),e.mesh.quaternion.copy(t.group.quaternion),e.mesh.scale.set(.75,.75,1),e.mesh.visible=!0,e.life=e.maxLife)}useItem(t){if(!t.item||t.finished||t.falling||t.fallen)return!1;const e=t.item;if(t.item=null,e==="shield")return t.activateShield(),this.onEvent(t,"shield"),!0;if(e==="turbo")return t.activateTurbo()?(this.onEvent(t,"turbo"),!0):(t.item=e,!1);if(e==="projectile"){const u=new A(0,0,1).applyQuaternion(t.group.quaternion);u.y=0,u.normalize();const f=t.getVelocity(new A).dot(u),d=Math.max(Uy,f+Fy),p=Ms(t.u+2.4/this.track.length),v=this.createProjectileMesh();v.position.copy(this.track.positionAt(p,t.lane,.85)),this.orientProjectile(v,p),v.castShadow=!1,v.visible=!0,this.registerTransform(v),this.fireMuzzleFlash(t);const g=this.acquireProjectileLight(v.position),m=v.getObjectByName("projectileTrail");if(!(m instanceof lt))throw new Error("Brak smugi pocisku");m.visible=!0,this.scene.add(v);const y={mesh:v,trail:m,light:g,u:p,lane:t.lane,owner:t,life:Oy/d,speed:d,distance:0,smokeDistance:ja};this.projectiles.push(y);for(let x=0;x<=2.4;x+=ja){const M=Ms(p-x/this.track.length);this.emitProjectileSmoke(this.track.positionAt(M,t.lane,.85),this.track.tangentAt(M))}return this.updateProjectileSmokeGeometry(),this.onEvent(t,"projectile"),!0}const n=Ms(t.u-Gy/this.track.length),i=Jc(t.lane,-Vt/2+2.5,Vt/2-2.5),o=1e3+t.id*97+this.hazards.length*31,{geometry:r,outline:a,center:c}=Pu(this.track,n,i,o),l=new lt(r,this.hazardMaterial);l.position.copy(c),l.castShadow=!1,l.receiveShadow=!0,l.renderOrder=3;const h=new lt(r.clone(),this.hazardGlossMaterial);return h.position.set(0,.003,0),h.castShadow=!1,h.receiveShadow=!0,h.renderOrder=4,l.add(h),this.registerTransform(l),this.scene.add(l),this.hazards.push({mesh:l,u:n,lane:i,owner:t,life:16,outline:a,contact:new Set}),this.onEvent(t,"hazard"),!0}createBoxes(){var e;const t=(e=this.map)!=null&&e.itemBoxes?this.map.itemBoxes.map(({u:n,lane:i,kind:o})=>[n,i,o]):[[.055,-4,"ERS"],[.055,4,"ERS"],[.14,0,"ERS"],[.22,-4,"ERS"],[.22,4,"ERS"],[.3,0,"ERS"],[.38,-4,"ERS"],[.38,4,"ERS"],[.46,0,"ERS"],[.54,-4,"ERS"],[.54,4,"ERS"],[.62,0,"ERS"],[.7,-4,"ERS"],[.7,4,"ERS"],[.78,0,"ERS"],[.86,-4,"ERS"],[.86,4,"ERS"],[.94,0,"ERS"],[.04,0,"TURBO"],[.176,-4,"TURBO"],[.238,4,"TURBO"],[.82,0,"TURBO"]];for(const[n,i,o]of t)this.addBox(n,i,o)}addBox(t,e,n){const i=n==="TURBO",o=new lt(this.boxGeometry,i?this.turboBoxMaterial:this.boxMaterial);o.position.copy(this.track.positionAt(t,e,1.15)),o.rotation.set(.2,.4,.1),o.castShadow=!0,o.receiveShadow=!0,this.registerTransform(o),o.add(new lt(this.boxHardwareGeometry,this.boxHardwareMaterial)),o.add(new Na(this.boxEdgeGeometry,i?this.turboBoxEdgeMaterial:this.boxEdgeMaterial)),this.scene.add(o);const r=new lt(this.boxGlowGeometry,i?this.turboBoxGlowMaterial:this.boxGlowMaterial);r.position.copy(this.track.positionAt(t,e,Cn+.025)),r.rotation.x=-Math.PI/2,r.scale.set(5.5,5.5,1),r.renderOrder=2,this.scene.add(r),this.boxes.push({mesh:o,glow:r,kind:n,u:t,lane:e,active:!0,respawnIn:0,phase:Math.random()*Math.PI*2,spawnTime:0,pickupTime:0,pickupStartScale:1})}updateBoxes(t,e){for(const n of this.boxes){if(this.beginTransform(n.mesh),!n.active){if(n.respawnIn-=t,n.pickupTime>0){n.pickupTime=Math.max(0,n.pickupTime-t);const r=n.pickupTime/bu;n.mesh.scale.setScalar(Math.max(.001,n.pickupStartScale*r));const a=5.5*(1+(1-r)*.9);n.glow.scale.set(a,a,1),n.mesh.rotation.y+=t*10,n.pickupTime===0&&(n.mesh.visible=!1,n.glow.visible=!1),this.endTransform(n.mesh);continue}n.respawnIn<=0&&(n.active=!0,n.spawnTime=Tu,n.mesh.visible=!0,n.glow.visible=!0,n.mesh.scale.setScalar(.2),n.glow.scale.set(3.3,3.3,1),n.mesh.position.copy(this.track.positionAt(n.u,n.lane,1.15)),this.registerTransform(n.mesh)),this.endTransform(n.mesh);continue}if(n.spawnTime>0){n.spawnTime=Math.max(0,n.spawnTime-t);const r=1-n.spawnTime/Tu,c=.2+(1-Math.pow(1-r,3))*.8;n.mesh.scale.setScalar(c);const l=5.5*(.6+c*.4);n.glow.scale.set(l,l,1)}n.mesh.rotation.y+=t*1.8,n.mesh.rotation.x=Math.sin(e*2+n.phase)*.15;const i=1.15+Math.sin(e*3+n.phase)*.18;n.mesh.position.copy(this.track.positionAt(n.u,n.lane,i));const o=this.previousPosition(n.mesh,new A);for(const r of this.karts)if(!(r.item||r.finished||r.falling||r.fallen)&&mu(o,n.mesh.position,ky,r)){r.item=n.kind==="TURBO"?"turbo":this.randomItem(),this.onEvent(r,"pickup"),r.aiItemTimer=1.5+Math.random()*3,n.active=!1,n.respawnIn=5,n.spawnTime=0,n.pickupStartScale=Math.max(.001,n.mesh.scale.x),n.pickupTime=bu,this.registerTransform(n.mesh);break}this.endTransform(n.mesh)}}updateProjectileSmokeGeometry(){const t=this.projectileSmokeGeometry.getAttribute("position"),e=this.projectileSmokeGeometry.getAttribute("aDirection"),n=this.projectileSmokeGeometry.getAttribute("aSize"),i=this.projectileSmokeGeometry.getAttribute("aAlpha");for(let o=0;o<this.projectileSmoke.length;o+=1){const r=this.projectileSmoke[o];if(t.setXYZ(o,r.position.x,r.position.y,r.position.z),e.setXYZ(o,r.direction.x,r.direction.y,r.direction.z),r.life>0){const a=1-r.life/Ya;n.setX(o,.5+a*.9),i.setX(o,.6*(r.life/Ya))}else n.setX(o,0),i.setX(o,0)}t.needsUpdate=!0,e.needsUpdate=!0,n.needsUpdate=!0,i.needsUpdate=!0}emitProjectileSmoke(t,e){const n=this.projectileSmoke.find(i=>i.life<=0);n&&(n.position.copy(t),n.position.y-=.18,e&&n.direction.copy(e),n.life=Ya)}updateProjectileSmoke(t){for(const e of this.projectileSmoke)e.life>0&&(e.life=Math.max(0,e.life-t))}updateProjectiles(t){this.updateProjectileSmoke(t);for(const e of this.muzzleFlashes){if(e.life<=0)continue;e.life=Math.max(0,e.life-t);const i=(1+(1-e.life/e.maxLife)*.35)*.75;e.mesh.scale.set(i,i,1),e.life===0&&(e.mesh.visible=!1)}for(let e=this.projectiles.length-1;e>=0;e-=1){const n=this.projectiles[e];if(this.beginTransform(n.mesh),n.life-=t,n.life<=0){this.removeProjectile(e);continue}const i=this.previousPosition(n.mesh,new A),o=n.speed*t;for(n.distance+=o,n.u=Ms(n.u+o/this.track.length),n.mesh.position.copy(this.track.positionAt(n.u,n.lane,.85)),n.light.position.copy(n.mesh.position),this.orientProjectile(n.mesh,n.u),n.mesh.visible=!0,n.trail.visible=!0,n.trail.scale.z=Math.max(.08,Math.min(1,n.distance/9)),n.smokeDistance-=o;n.smokeDistance<=0;){const a=-n.smokeDistance,c=Ms(n.u-a/this.track.length);this.emitProjectileSmoke(this.track.positionAt(c,n.lane,.85),this.track.tangentAt(c)),n.smokeDistance+=ja}let r=!1;for(const a of this.karts)if(!(a===n.owner||a.finished||a.falling||a.fallen)&&mu(i,n.mesh.position,By,a)){const c=i.clone().sub(a.group.position);c.y=0,c.lengthSq()<.001&&c.copy(i).sub(n.mesh.position),c.y=0,c.lengthSq()<.001?c.set(0,0,1):c.normalize();const l=c.clone().applyQuaternion(a.group.quaternion.clone().invert()),h=l.z,u=l.x,f=Math.min(1,Math.abs(h)),d=new A(Math.sign(u||1)*.9*(1-f),0,Math.sign(h||1)*2*f),p=a.group.position.clone().add(d.applyQuaternion(a.group.quaternion));p.y=a.group.position.y+.6,this.onHit(a,n.owner,"projectile",p),r=!0;break}r?this.removeProjectile(e):this.endTransform(n.mesh)}this.updateProjectileSmokeGeometry()}updateHazards(t){for(let e=this.hazards.length-1;e>=0;e-=1){const n=this.hazards[e];if(n.life-=t,n.life<=0){this.removeHazard(e);continue}const i=new Set;for(const o of this.karts)o===n.owner||o.finished||o.falling||o.fallen||this.isKartOverHazard(o,n)&&(i.add(o.id),!n.contact.has(o.id)&&(n.contact.add(o.id),this.onHit(o,n.owner,"hazard")));for(const o of n.contact)i.has(o)||n.contact.delete(o)}}isKartOverHazard(t,e){const n=this.track.positionAt(e.u,e.lane,0),i=this.track.tangentAt(e.u);i.y=0,i.normalize();const o=new A(-i.z,0,i.x).normalize(),r=t.getCollisionPosition(!0,new A),a=t.getCollisionPosition(!1,new A),c=t.getCollisionQuaternion(!0,new Fe),l=t.getCollisionQuaternion(!1,new Fe),h=(u,f)=>{const d=u.clone().sub(n);return d.y=0,f.x=d.dot(i),f.y=d.dot(o),f};for(const u of[-1.15,0,1.15]){const f=new A(0,0,u).applyQuaternion(c),d=new A(0,0,u).applyQuaternion(l),p=r.clone().add(f),v=a.clone().add(d);if(Math.abs((p.y+v.y)*.5-n.y)>2)continue;const g=h(p,{x:0,y:0}),m=h(v,{x:0,y:0});if(Zy(g,m,Vy,e.outline))return!0}return!1}randomItem(){const t=Math.random();return t<.45?"projectile":t<.8?"hazard":"shield"}acquireProjectileLight(t){let e=this.projectileLights.find(n=>(this.projectileLightUsers.get(n)??0)===0);return e??(e=this.projectileLights[0]),e.position.copy(t),e.intensity=Su,e.visible=!0,this.projectileLightUsers.set(e,(this.projectileLightUsers.get(e)??0)+1),e}releaseProjectileLight(t){const e=Math.max(0,(this.projectileLightUsers.get(t)??1)-1);e===0?(this.projectileLightUsers.delete(t),t.intensity=0):this.projectileLightUsers.set(t,e)}removeProjectile(t){const e=this.projectiles[t];this.releaseProjectileLight(e.light),this.scene.remove(e.mesh),this.transformStates.delete(e.mesh),this.projectiles.splice(t,1)}removeHazard(t){const e=this.hazards[t];this.scene.remove(e.mesh),this.transformStates.delete(e.mesh),this.disposeHazard(e.mesh),this.hazards.splice(t,1)}disposeHazard(t){t.traverse(e=>{e instanceof lt&&e.geometry.dispose()})}}class Qy{constructor(t){C(this,"geometry",new we(.002,.006,1,6,1,!0));C(this,"material",new be({vertexShader:`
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
    `,transparent:!0,depthWrite:!1,blending:Ve,side:Nt}));C(this,"sparkMesh");C(this,"sparks",[]);C(this,"flashes",[]);C(this,"smoke",[]);C(this,"flashTexture",Xi("flash"));C(this,"smokeTexture",Xi("smoke"));C(this,"up",new A(0,1,0));C(this,"direction",new A);C(this,"matrix",new re);C(this,"quaternion",new Fe);C(this,"scale",new A);C(this,"color",new xt);C(this,"cursor",0);C(this,"flashCursor",0);C(this,"smokeCursor",0);C(this,"seed",20903);this.sparkMesh=new Nn(this.geometry,this.material,40),this.sparkMesh.instanceMatrix.setUsage(pn),this.sparkMesh.frustumCulled=!1,this.sparkMesh.castShadow=!1,this.sparkMesh.receiveShadow=!1;for(let e=0;e<40;e+=1)this.sparks.push({position:new A,velocity:new A,life:0,maxLife:1,width:1,length:1}),this.sparkMesh.setColorAt(e,new xt(0,0,0)),this.writeSpark(e);t.add(this.sparkMesh);for(let e=0;e<2;e+=1){const n=new Jn({map:this.flashTexture,color:16774084,transparent:!0,opacity:.2,depthWrite:!1,blending:Ve}),i=new Dn(n);i.visible=!1,i.frustumCulled=!1,t.add(i),this.flashes.push({sprite:i,life:0,maxLife:1,scale:1})}for(let e=0;e<4;e+=1){const n=new Jn({map:this.smokeTexture,color:9081758,transparent:!0,opacity:.2,depthWrite:!1}),i=new Dn(n);i.visible=!1,i.frustumCulled=!1,t.add(i),this.smoke.push({sprite:i,velocity:new A,life:0,maxLife:1,scale:1})}}random(){this.seed|=0,this.seed=this.seed+1831565813|0;let t=Math.imul(this.seed^this.seed>>>15,1|this.seed);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}writeSpark(t){const e=this.sparks[t];if(e.life<=0)this.matrix.makeScale(0,0,0),this.color.setRGB(0,0,0);else{this.direction.copy(e.velocity).normalize(),this.quaternion.setFromUnitVectors(this.up,this.direction);const n=e.life/e.maxLife;this.scale.set(e.width*(.35+n*.65),e.length*(.45+n*.55),e.width*(.35+n*.65)),this.matrix.compose(e.position,this.quaternion,this.scale);const i=Math.min(1,n*1.35)*.92;this.color.setRGB(i,i*.58,i*.14)}this.sparkMesh.setMatrixAt(t,this.matrix),this.sparkMesh.setColorAt(t,this.color)}createWarmupMesh(){const t=new Nn(this.geometry,this.material,1);return t.setColorAt(0,new xt(1,1,1)),t.frustumCulled=!1,t}createWarmupFlashMesh(){const t=new Pe;for(const e of this.flashes){const n=new Dn(e.sprite.material);n.scale.set(1,1,1),t.add(n)}for(const e of this.smoke){const n=new Dn(e.sprite.material);n.scale.set(1,1,1),t.add(n)}return t}burst(t,e,n,i=1){const o=bt.clamp(n,0,1);if(o<=.01)return;const r=o>=.55?Math.min(40,28+Math.floor(o*12)):Math.min(24,8+Math.floor(o*20)),a=new A(-e.z,0,e.x).normalize();for(let c=0;c<r;c+=1){const l=this.cursor;this.cursor=(this.cursor+1)%this.sparks.length;const h=this.sparks[l],u=.22+o*.25+this.random()*.07;h.life=u,h.maxLife=u,h.width=.65+o*.35+this.random()*.18,h.length=.28+o*.48+this.random()*.2,h.position.copy(t),h.position.addScaledVector(e,(this.random()-.5)*1.1),h.position.addScaledVector(a,(this.random()-.5)*1.7),h.position.y+=(.45+this.random()*.55)*i;const f=this.random()<.5?-1:1;h.velocity.copy(e).multiplyScalar(f*(.6+o*3.2)),h.velocity.addScaledVector(a,(this.random()-.5)*(2.4+o*5)),h.velocity.y=.8+o*2.8+this.random()*1.8,this.writeSpark(l)}if(o>=.25){const c=this.flashes[this.flashCursor];this.flashCursor=(this.flashCursor+1)%this.flashes.length,c.life=.1+o*.07,c.maxLife=c.life,c.scale=.65+o*.85,c.sprite.position.copy(t).addScaledVector(e,.18),c.sprite.position.y+=.65*i,c.sprite.scale.set(c.scale,c.scale,1),c.sprite.material.opacity=.52,c.sprite.visible=!0}if(o>=.35){const c=this.smoke[this.smokeCursor];this.smokeCursor=(this.smokeCursor+1)%this.smoke.length,c.life=.8,c.maxLife=.8,c.scale=.85+o*.55,c.sprite.position.copy(t).addScaledVector(e,.15),c.sprite.position.y+=.55*i,c.velocity.copy(e).multiplyScalar(.35),c.velocity.y=.45+this.random()*.25,c.sprite.scale.set(c.scale,c.scale*.8,1),c.sprite.material.color.set(9081758),c.sprite.material.opacity=.58,c.sprite.visible=!0}this.sparkMesh.instanceMatrix.needsUpdate=!0,this.sparkMesh.instanceColor&&(this.sparkMesh.instanceColor.needsUpdate=!0)}splash(t,e=1){const n=bt.clamp(e,.2,1);for(let i=0;i<this.smoke.length;i+=1){const o=this.smoke[this.smokeCursor];this.smokeCursor=(this.smokeCursor+1)%this.smoke.length,o.life=.65+this.random()*.35,o.maxLife=o.life,o.scale=(1.25+this.random()*.85)*n,o.sprite.position.copy(t),o.sprite.position.x+=(this.random()-.5)*1.8,o.sprite.position.z+=(this.random()-.5)*1.8,o.sprite.position.y+=.12+this.random()*.25,o.velocity.set((this.random()-.5)*1.4,1+this.random()*1.3*n,(this.random()-.5)*1.4),o.sprite.scale.set(o.scale,o.scale*.72,1),o.sprite.material.color.set(15267058),o.sprite.material.opacity=.48,o.sprite.visible=!0}}update(t){for(const e of this.flashes){if(e.life<=0)continue;e.life=Math.max(0,e.life-t);const n=e.life/e.maxLife,i=e.scale*(1+(1-n)*.65);e.sprite.scale.set(i,i,1),e.sprite.material.opacity=.52*n*n,e.life===0&&(e.sprite.visible=!1)}for(const e of this.smoke){if(e.life<=0)continue;e.life=Math.max(0,e.life-t);const n=e.life/e.maxLife;e.sprite.position.addScaledVector(e.velocity,t),e.velocity.y+=.18*t;const i=e.scale*(1+(1-n)*1.35);e.sprite.scale.set(i,i*.82,1),e.sprite.material.opacity=.58*n,e.life===0&&(e.sprite.visible=!1)}for(let e=0;e<this.sparks.length;e+=1){const n=this.sparks[e];n.life<=0||(n.life=Math.max(0,n.life-t),n.velocity.y-=9*t,n.position.addScaledVector(n.velocity,t),this.writeSpark(e))}this.sparkMesh.instanceMatrix.needsUpdate=!0,this.sparkMesh.instanceColor&&(this.sparkMesh.instanceColor.needsUpdate=!0)}reset(){for(let t=0;t<this.sparks.length;t+=1)this.sparks[t].life=0,this.writeSpark(t);for(const t of this.flashes)t.life=0,t.sprite.visible=!1;for(const t of this.smoke)t.life=0,t.sprite.visible=!1;this.sparkMesh.instanceMatrix.needsUpdate=!0,this.sparkMesh.instanceColor&&(this.sparkMesh.instanceColor.needsUpdate=!0),this.cursor=0,this.flashCursor=0,this.smokeCursor=0,this.seed=20903}}const vr=2,Li=400,no=6,tM=2,eM=.4,Iu=.32,Di=72,xr=.9,nM=.35;function Lu(s,t,e){return Math.max(t,Math.min(e,s))}function vs(s,t){return t*Math.min(1,Math.max(0,s)/tM)}function iM(){const s=document.createElement("canvas");s.width=128,s.height=128;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć tekstury dymu opon");t.clearRect(0,0,128,128);const e=[[35,43,36,.68],[79,45,34,.62],[53,78,40,.66],[96,82,27,.52],[25,88,25,.48],[70,103,25,.44]];for(const[i,o,r,a]of e){const c=t.createRadialGradient(i,o,1,i,o,r);c.addColorStop(0,`rgba(255,255,255,${a})`),c.addColorStop(.42,`rgba(255,255,255,${a})`),c.addColorStop(.72,`rgba(255,255,255,${a*.32})`),c.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=c,t.fillRect(i-r,o-r,r*2,r*2)}const n=new ne(s);return n.colorSpace=qt,n}class sM{constructor(t){C(this,"ribbonPositions",new Float32Array(vr*Li*4*3));C(this,"ribbonAlphas",new Float32Array(vr*Li*4));C(this,"ribbonPositionAttribute",new Ee(this.ribbonPositions,3));C(this,"ribbonAlphaAttribute",new Ee(this.ribbonAlphas,1));C(this,"ribbonGeometry",new Wt);C(this,"ribbonMaterial",new be({vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:Nt,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));C(this,"marksMesh");C(this,"ribbonSegments",[[],[]]);C(this,"ribbonEdges",[null,null]);C(this,"ribbonCursors",[0,0]);C(this,"lastWheelPositions",[null,null]);C(this,"lastSmokePositions",[null,null]);C(this,"puffPositions",new Float32Array(Di*3));C(this,"puffSizes",new Float32Array(Di));C(this,"puffAlphas",new Float32Array(Di));C(this,"puffRotations",new Float32Array(Di));C(this,"puffPositionAttribute",new Ee(this.puffPositions,3));C(this,"puffSizeAttribute",new Ee(this.puffSizes,1));C(this,"puffAlphaAttribute",new Ee(this.puffAlphas,1));C(this,"puffRotationAttribute",new Ee(this.puffRotations,1));C(this,"puffGeometry",new Wt);C(this,"puffMaterial",new be({uniforms:{uMap:{value:iM()},uColor:{value:new xt(12172996)},uScale:{value:600}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,depthTest:!0}));C(this,"puffsMesh");C(this,"puffs",[]);C(this,"puffCursor",0);C(this,"seed",20903);this.ribbonPositionAttribute.setUsage(pn),this.ribbonAlphaAttribute.setUsage(pn),this.ribbonGeometry.setAttribute("position",this.ribbonPositionAttribute),this.ribbonGeometry.setAttribute("aAlpha",this.ribbonAlphaAttribute);const e=[];for(let n=0;n<vr;n+=1)for(let i=0;i<Li;i+=1){const o=(n*Li+i)*4;e.push(o,o+1,o+2,o+2,o+1,o+3),this.ribbonSegments[n].push({active:!1,rearLife:0,frontLife:0,rearAlpha:0,frontAlpha:0})}this.ribbonGeometry.setIndex(e),this.marksMesh=new lt(this.ribbonGeometry,this.ribbonMaterial),this.marksMesh.frustumCulled=!1,this.marksMesh.renderOrder=1,t.add(this.marksMesh),this.puffPositionAttribute.setUsage(pn),this.puffSizeAttribute.setUsage(pn),this.puffAlphaAttribute.setUsage(pn),this.puffRotationAttribute.setUsage(pn),this.puffGeometry.setAttribute("position",this.puffPositionAttribute),this.puffGeometry.setAttribute("aSize",this.puffSizeAttribute),this.puffGeometry.setAttribute("aAlpha",this.puffAlphaAttribute),this.puffGeometry.setAttribute("aRotation",this.puffRotationAttribute),this.puffsMesh=new Xr(this.puffGeometry,this.puffMaterial),this.puffsMesh.frustumCulled=!1,this.puffsMesh.renderOrder=0,t.add(this.puffsMesh);for(let n=0;n<Di;n+=1)this.puffs.push({position:new A,velocity:new A,life:0,maxLife:xr,size:1,rotation:0})}random(){return this.seed=Math.imul(this.seed,1664525)+1013904223|0,(this.seed>>>0)/4294967296}createWarmupGroup(){const t=new Pe,e=new lt(this.ribbonGeometry,this.ribbonMaterial);e.frustumCulled=!1;const n=new Xr(this.puffGeometry,this.puffMaterial);return n.frustumCulled=!1,t.add(e,n),t}reset(){for(const t of this.ribbonSegments)for(const e of t)e.active=!1,e.rearLife=0,e.frontLife=0;this.ribbonEdges[0]=null,this.ribbonEdges[1]=null,this.ribbonCursors[0]=0,this.ribbonCursors[1]=0,this.lastWheelPositions[0]=null,this.lastWheelPositions[1]=null,this.lastSmokePositions[0]=null,this.lastSmokePositions[1]=null,this.ribbonAlphas.fill(0),this.ribbonAlphaAttribute.needsUpdate=!0;for(const t of this.puffs)t.life=0;this.puffAlphas.fill(0),this.puffSizes.fill(0),this.puffAlphaAttribute.needsUpdate=!0,this.puffSizeAttribute.needsUpdate=!0,this.puffCursor=0}writeRibbonVertex(t,e,n,i,o){const r=(t*Li+e)*4+n;this.ribbonPositions[r*3]=i.x,this.ribbonPositions[r*3+1]=i.y,this.ribbonPositions[r*3+2]=i.z,this.ribbonAlphas[r]=o}addRibbonSegment(t,e,n,i){const o=this.ribbonEdges[t];if(!o)return;const r=new A(-n.z,0,n.x).normalize().multiplyScalar(Iu/2),a=e.clone().sub(r),c=e.clone().add(r),l=this.ribbonCursors[t],h=this.ribbonSegments[t][l];h.active=!0,h.rearLife=o.life,h.frontLife=no,h.rearAlpha=o.alpha,h.frontAlpha=i,this.writeRibbonVertex(t,l,0,o.left,vs(o.life,o.alpha)),this.writeRibbonVertex(t,l,1,o.right,vs(o.life,o.alpha)),this.writeRibbonVertex(t,l,2,a,vs(no,i)),this.writeRibbonVertex(t,l,3,c,vs(no,i)),o.center.copy(e),o.left.copy(a),o.right.copy(c),o.life=no,o.alpha=i,this.ribbonCursors[t]=(l+1)%Li,this.ribbonPositionAttribute.needsUpdate=!0,this.ribbonAlphaAttribute.needsUpdate=!0}startRibbonEdge(t,e,n,i){const o=n.clone().normalize().multiplyScalar(Iu/2);this.ribbonEdges[t]={center:e.clone(),left:e.clone().sub(o),right:e.clone().add(o),life:no,alpha:i}}spawnPuff(t){const e=this.puffCursor,n=this.puffs[e];this.puffCursor=(e+1)%Di;const i=this.random()*Math.PI*2,o=this.random()*.25;n.position.copy(t),n.position.x+=Math.cos(i)*o,n.position.z+=Math.sin(i)*o,n.position.y+=.12+this.random()*.08,n.velocity.set((this.random()-.5)*.12,.6,(this.random()-.5)*.12),n.life=xr,n.maxLife=xr,n.size=.85+this.random()*.3,n.rotation=this.random()*Math.PI*2,this.puffPositions[e*3]=n.position.x,this.puffPositions[e*3+1]=n.position.y,this.puffPositions[e*3+2]=n.position.z,this.puffSizes[e]=.5*n.size,this.puffAlphas[e]=0,this.puffRotations[e]=n.rotation,this.puffPositionAttribute.needsUpdate=!0,this.puffSizeAttribute.needsUpdate=!0,this.puffAlphaAttribute.needsUpdate=!0,this.puffRotationAttribute.needsUpdate=!0}update(t){for(const i of this.ribbonEdges)i&&(i.life=Math.max(0,i.life-t));for(let i=0;i<vr;i+=1){const o=this.ribbonSegments[i];for(let r=0;r<o.length;r+=1){const a=o[r];if(!a.active)continue;a.rearLife=Math.max(0,a.rearLife-t),a.frontLife=Math.max(0,a.frontLife-t);const c=vs(a.rearLife,a.rearAlpha),l=vs(a.frontLife,a.frontAlpha),h=(i*Li+r)*4;this.ribbonAlphas[h]=c,this.ribbonAlphas[h+1]=c,this.ribbonAlphas[h+2]=l,this.ribbonAlphas[h+3]=l,a.rearLife<=0&&a.frontLife<=0&&(a.active=!1)}}this.ribbonAlphaAttribute.needsUpdate=!0;const e=Math.min(typeof window>"u"?1:window.devicePixelRatio||1,2),n=typeof window>"u"?720:window.innerHeight;this.puffMaterial.uniforms.uScale.value=n*e/(2*Math.tan(Math.PI/6));for(let i=0;i<Di;i+=1){const o=this.puffs[i];if(o.life<=0){this.puffAlphas[i]=0,this.puffSizes[i]=0;continue}if(o.life=Math.max(0,o.life-t),o.life<=0){this.puffAlphas[i]=0,this.puffSizes[i]=0;continue}const r=o.life/o.maxLife,a=1-r;o.position.addScaledVector(o.velocity,t),o.velocity.y=Math.max(0,o.velocity.y-.6/xr*t),o.velocity.x*=Math.exp(-2*t),o.velocity.z*=Math.exp(-2*t);const c=(.5+1.9*a)*o.size,h=.16*Math.min(1,a/.08)*Math.pow(r,.8);this.puffPositions[i*3]=o.position.x,this.puffPositions[i*3+1]=o.position.y,this.puffPositions[i*3+2]=o.position.z,this.puffSizes[i]=c,this.puffAlphas[i]=h,this.puffRotations[i]=o.rotation}this.puffPositionAttribute.needsUpdate=!0,this.puffSizeAttribute.needsUpdate=!0,this.puffAlphaAttribute.needsUpdate=!0,this.puffRotationAttribute.needsUpdate=!0}emit(t,e){if(t.falling||t.fallen||t.finished||Math.hypot(t.speed,t.w)<3){this.ribbonEdges[0]=null,this.ribbonEdges[1]=null,this.lastWheelPositions[0]=null,this.lastWheelPositions[1]=null,this.lastSmokePositions[0]=null,this.lastSmokePositions[1]=null;return}const n=Math.abs(t.slipAngle);if(!(n>8*Math.PI/180||t.handbrake)){this.ribbonEdges[0]=null,this.ribbonEdges[1]=null,this.lastWheelPositions[0]=null,this.lastWheelPositions[1]=null,this.lastSmokePositions[0]=null,this.lastSmokePositions[1]=null;return}const o=Lu((n-8*Math.PI/180)/(32*Math.PI/180),0,1),r=Lu(.25+o*.3+(t.handbrake?.05:0),.25,.55);t.group.updateMatrixWorld(!0);const a=new A(1,0,0).transformDirection(t.group.matrixWorld);a.y=0,a.normalize();for(let c=0;c<2;c+=1){const l=c===0?-1:1,h=new A(l*1.15,.035,-1.05).applyMatrix4(t.group.matrixWorld),u=h.clone();if(u.y+=.1,!this.ribbonEdges[c])this.startRibbonEdge(c,u,a,r),this.lastWheelPositions[c]=h.clone();else{const d=this.lastWheelPositions[c];if(d&&d.distanceTo(h)>=eM){const p=h.clone().sub(d);p.y=0,p.lengthSq()>1e-6&&(p.normalize(),this.addRibbonSegment(c,u,p,r),this.lastWheelPositions[c]=h.clone())}}const f=this.lastSmokePositions[c];f?f.distanceTo(h)>=nM&&(this.spawnPuff(h),this.lastSmokePositions[c]=h.clone()):this.lastSmokePositions[c]=h.clone()}}}const io=new A;function un(s,t,e,n,i,o){const r=2*Math.PI*i/4,a=Math.max(o-2*i,0),c=Math.PI/4;io.copy(t),io[n]=0,io.normalize();const l=.5*r/(r+a),h=1-io.angleTo(s)/c;return Math.sign(io[e])===1?h*l:a/(r+a)+l+l*(1-h)}class oM extends te{constructor(t=1,e=1,n=1,i=2,o=.1){if(i=i*2+1,o=Math.min(t/2,e/2,n/2,o),super(1,1,1,i,i,i),i===1)return;const r=this.toNonIndexed();this.index=null,this.attributes.position=r.attributes.position,this.attributes.normal=r.attributes.normal,this.attributes.uv=r.attributes.uv;const a=new A,c=new A,l=new A(t,e,n).divideScalar(2).subScalar(o),h=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,d=h.length/6,p=new A,v=.5/i;for(let g=0,m=0;g<h.length;g+=3,m+=2)switch(a.fromArray(h,g),c.copy(a),c.x-=Math.sign(c.x)*v,c.y-=Math.sign(c.y)*v,c.z-=Math.sign(c.z)*v,c.normalize(),h[g+0]=l.x*Math.sign(a.x)+c.x*o,h[g+1]=l.y*Math.sign(a.y)+c.y*o,h[g+2]=l.z*Math.sign(a.z)+c.z*o,u[g+0]=c.x,u[g+1]=c.y,u[g+2]=c.z,Math.floor(g/d)){case 0:p.set(1,0,0),f[m+0]=un(p,c,"z","y",o,n),f[m+1]=1-un(p,c,"y","z",o,e);break;case 1:p.set(-1,0,0),f[m+0]=1-un(p,c,"z","y",o,n),f[m+1]=1-un(p,c,"y","z",o,e);break;case 2:p.set(0,1,0),f[m+0]=1-un(p,c,"x","z",o,t),f[m+1]=un(p,c,"z","x",o,n);break;case 3:p.set(0,-1,0),f[m+0]=1-un(p,c,"x","z",o,t),f[m+1]=1-un(p,c,"z","x",o,n);break;case 4:p.set(0,0,1),f[m+0]=1-un(p,c,"x","y",o,t),f[m+1]=1-un(p,c,"y","x",o,e);break;case 5:p.set(0,0,-1),f[m+0]=un(p,c,"x","y",o,t),f[m+1]=1-un(p,c,"y","x",o,e);break}}}class Qc{constructor(){C(this,"batches",new Map)}add(t,e,n=[0,0,0],i=[0,0,0],o=[1,1,1]){const r=new Fe().setFromEuler(new vn(i[0],i[1],i[2])),a=new re().compose(new A(...n),r,new A(...o));this.addMatrix(t,e,a)}addMatrix(t,e,n){const i=e.uuid,o=this.batches.get(i)??{material:e,parts:[]};o.parts.push({geometry:t,matrix:n.clone()}),this.batches.set(i,o)}finalize(){const t=new Pe;for(const{material:e,parts:n}of this.batches.values()){const i=n.map(({geometry:a,matrix:c})=>{const l=a.index?a.toNonIndexed():a.clone();l.applyMatrix4(c);for(const h of Object.keys(l.attributes))h!=="position"&&h!=="normal"&&h!=="uv"&&l.deleteAttribute(h);if(l.getAttribute("normal")||l.computeVertexNormals(),!l.getAttribute("uv")){const h=l.getAttribute("position").count;l.setAttribute("uv",new ct(new Float32Array(h*2),2))}return l}),o=wi(i,!1);for(const a of i)a.dispose();if(!o)continue;o.computeBoundingSphere();const r=new lt(o,e);r.castShadow=!e.transparent,r.receiveShadow=!0,t.add(r)}return t}}function Mi(s,t){return Math.sign(s)*Math.pow(Math.abs(s),t)}function Du(s,t){const e=[],n=(i,o,r)=>i+(o-i)*r;for(let i=0;i<s.length-1;i+=1){const o=s[i],r=s[i+1];for(let a=0;a<t;a+=1){const c=a/t;e.push({z:n(o.z,r.z,c),width:n(o.width,r.width,c),bottomWidth:n(o.bottomWidth??o.width,r.bottomWidth??r.width,c),bottom:n(o.bottom,r.bottom,c),top:n(o.top,r.top,c),exponent:n(o.exponent??3.2,r.exponent??3.2,c)})}}return e.push(s[s.length-1]),e}function $a(s,t=20,e,n){const i=[],o=[],r=[],a=s[0].z,c=s[s.length-1].z;for(let v=0;v<s.length;v+=1){const g=s[v],m=g.exponent??3.2,y=(g.bottom+g.top)/2,x=(g.top-g.bottom)/2;for(let M=0;M<t;M+=1){const E=M/t*Math.PI*2,S=Mi(Math.sin(E),2/m),_=g.bottomWidth??g.width,T=S<0?1-(1-_/g.width)*-S:1,b=g.width*T*Mi(Math.cos(E),2/m),w=y+x*S;i.push(b,w,g.z),o.push(M/t,(g.z-a)/(c-a))}}for(let v=0;v<s.length-1;v+=1){const g=(s[v].z+s[v+1].z)/2;for(let m=0;m<t;m+=1){const y=(m+1)%t;if(e&&g>e.startZ&&g<e.endZ){const _=(m+.5)/t*Math.PI*2-Math.PI/2;if(Math.abs(Math.atan2(Math.sin(_),Math.cos(_)))<e.halfAngle)continue}if(n&&g>n.startZ&&g<n.endZ){const _=(m+.5)/t*Math.PI*2,T=n.side>0?0:Math.PI;if(Math.abs(Math.atan2(Math.sin(_-T),Math.cos(_-T)))<n.halfAngle)continue}const x=v*t+m,M=v*t+y,E=(v+1)*t+m,S=(v+1)*t+y;r.push(x,M,E,M,S,E)}}const l=i.length/3,h=s[0];i.push(0,(h.bottom+h.top)/2,h.z),o.push(.5,.5);for(let v=0;v<t;v+=1)r.push(l,(v+1)%t,v);const u=i.length/3,f=s[s.length-1];i.push(0,(f.bottom+f.top)/2,f.z),o.push(.5,.5);const d=(s.length-1)*t;for(let v=0;v<t;v+=1)r.push(u,d+v,d+(v+1)%t);const p=new Wt;return p.setAttribute("position",new ct(i,3)),p.setAttribute("uv",new ct(o,2)),p.setIndex(r),p.computeVertexNormals(),p}function rM(s,t,e,n){const i=[],o=[],r=[],a=e/2;for(let l=0;l<s.length;l+=1){const h=s[l],u=h.exponent??3.2,f=(h.bottom+h.top)/2,d=(h.top-h.bottom)/2,p=h.bottomWidth??h.width;for(const v of[-1,1]){const g=t+v*a,m=Mi(Math.sin(g),2/u),y=m<0?1-(1-p/h.width)*-m:1,x=h.width*y*Mi(Math.cos(g),2/u),M=f+d*m;i.push(x*1.006,f+(M-f)*1.006,h.z),o.push(v<0?0:1,l/(s.length-1))}}for(let l=0;l<s.length-1;l+=1){const h=(s[l].z+s[l+1].z)/2;if(n&&h>n.startZ&&h<n.endZ&&Math.abs(Math.cos(t))>.65)continue;const u=l*2,f=u+1,d=u+2,p=u+3;r.push(u,f,d,f,p,d)}const c=new Wt;return c.setAttribute("position",new ct(i,3)),c.setAttribute("uv",new ct(o,2)),c.setIndex(r),c.computeVertexNormals(),c}function Bt(s,t,e,n=.06,i=2){return new oM(s,t,e,i,n)}function so(s,t,e){const n=new bo;n.moveTo(-t/2,0),n.quadraticCurveTo(0,e,t/2,0),n.quadraticCurveTo(0,-e*.38,-t/2,0);const i=new ks(n,{depth:s,steps:1,bevelEnabled:!1,curveSegments:8});return i.rotateY(-Math.PI/2),i.translate(s/2,0,0),i}function zu(s,t){const e=new bo;e.moveTo(s[0][0],s[0][1]);for(const i of s.slice(1))e.lineTo(i[0],i[1]);e.closePath();const n=new ks(e,{depth:t,steps:1,bevelEnabled:!0,bevelSize:.006,bevelThickness:.006,bevelSegments:2});return n.rotateY(-Math.PI/2),n.translate(t/2,0,0),n}function Nu(s){const t=[],e=[],n=[],c=(h,u)=>{const f=.86*h*Mi(Math.cos(u),.82),d=.38*h*Mi(Math.sin(u),.82),p=Math.PI/2+f,v=Math.PI/2-d,g=Math.sin(v);let m=-s*Math.cos(p)*g*.94,y=s*Math.cos(v),x=s*Math.sin(p)*g*1.04;const M=Math.max(0,x/s),E=Math.max(0,-y/s),S=M*E;return m*=1-.1*M*(1-.1*E),y-=s*.18*S,x*=1+.42*S,[m,y,x]};t.push(...c(0,0)),e.push(.5,.5);for(let h=1;h<=10;h+=1){const u=h/10;for(let f=0;f<40;f+=1){const d=f/40*Math.PI*2;t.push(...c(u,d)),e.push(.5+.5*u*Math.cos(d),.5+.5*u*Math.sin(d))}}for(let h=0;h<40;h+=1)n.push(0,1+h,1+(h+1)%40);for(let h=1;h<10;h+=1){const u=1+(h-1)*40,f=1+h*40;for(let d=0;d<40;d+=1){const p=(d+1)%40;n.push(u+d,f+d,f+p),n.push(u+d,f+p,u+p)}}const l=new Wt;return l.setAttribute("position",new ct(t,3)),l.setAttribute("uv",new ct(e,2)),l.setIndex(n),l.computeVertexNormals(),l}function aM(s){const t=[];for(let i=0;i<64;i+=1){const o=i/64*Math.PI*2,r=.86*Mi(Math.cos(o),.82),a=.38*Mi(Math.sin(o),.82),c=Math.PI/2+r,l=Math.PI/2-a,h=Math.sin(l);let u=-s*Math.cos(c)*h*.94,f=s*Math.cos(l),d=s*Math.sin(c)*h*1.04;const p=Math.max(0,d/s),v=Math.max(0,-f/s),g=p*v;u*=1-.1*p*(1-.1*v),f-=s*.18*g,d*=1+.42*g,t.push([u,f,d])}return lo(t,.005,!0,64)}function cM(s){const t=new $e(s,40,24),e=t.getAttribute("position");for(let n=0;n<e.count;n+=1){const i=e.getX(n),o=e.getY(n),r=e.getZ(n),a=Math.max(0,r/s),c=Math.max(0,-r/s),l=Math.max(0,-o/s),h=a*l;e.setXYZ(n,i*(1-.1*a)*(1-.1*l)*(1-.1*c*l),o*(1-.08*l)-s*.18*h-s*.05*c*l,r*(1+.42*h)*(1-.04*c))}return t.computeVertexNormals(),t}function Xe(s,t,e,n,i,o=8){const r=new A(...t),a=new A(...e),c=a.clone().sub(r),l=c.length(),h=new we(n,n,l,o,1,!1),u=new Fe().setFromUnitVectors(new A(0,1,0),c.normalize()),f=new re().compose(r.add(a).multiplyScalar(.5),u,new A(1,1,1));s.addMatrix(h,i,f)}function lM(s,t,e,n,i,o){const[r,a,c]=t,l=.035,h=.065;s.add(Bt(e+l*2,l,h,.01,1),i,[r,a+n/2,c]),s.add(Bt(e+l*2,l,h,.01,1),i,[r,a-n/2,c]),s.add(Bt(l,n,h,.01,1),i,[r-e/2,a,c]),s.add(Bt(l,n,h,.01,1),i,[r+e/2,a,c]),s.add(new _e(e-.025,n-.025),o,[r,a,c-.018])}function hM(s,t,e,n,i,o,r){const[a,c,l]=t,h=.032,u=a+i*.012,f=a-i*.105;s.add(new _e(e-.02,n-.02),r,[f,c,l],[0,i*Math.PI/2,0]),s.add(Bt(.105,.018,e,.005,1),r,[a-i*.05,c+n/2,l]),s.add(Bt(.105,.018,e,.005,1),r,[a-i*.05,c-n/2,l]),s.add(Bt(.105,n,.018,.005,1),r,[a-i*.05,c,l-e/2]),s.add(Bt(.105,n,.018,.005,1),r,[a-i*.05,c,l+e/2]),s.add(Bt(.04,h,e+h*2,.008,1),o,[u,c+n/2,l]),s.add(Bt(.04,h,e+h*2,.008,1),o,[u,c-n/2,l]),s.add(Bt(.04,n,h,.008,1),o,[u,c,l-e/2]),s.add(Bt(.04,n,h,.008,1),o,[u,c,l+e/2])}function uM(s,t,e,n,i,o,r){const[a,c,l]=t,h=.026,u=.035,f=l+i*u/2;s.add(new _e(e,n),r,[a,c,l+i*(u+.003)],[0,0,0]),s.add(Bt(e+h*2,h,u,.008,1),o,[a,c+n/2,f]),s.add(Bt(e+h*2,h,u,.008,1),o,[a,c-n/2,f]),s.add(Bt(h,n,u,.008,1),o,[a-e/2,c,f]),s.add(Bt(h,n,u,.008,1),o,[a+e/2,c,f])}function lo(s,t,e=!1,n=40){const i=new Qr(s.map(o=>new A(...o)),e,"centripetal");return new Il(i,n,t,6,e)}const ho=[7,11,23,42],dM=[[[1.15,.14,!1],[1.99,.14,!1],[1.32,.04,!0],[1.82,.04,!0],[.08,.1,!1]],[[1.3,.22,!1],[1.58,.06,!0],[.12,.12,!1],[2.75,.08,!0]],[[1.05,.07,!1],[1.57,.07,!1],[2.09,.07,!1],[1.31,.035,!0],[1.83,.035,!0],[.08,.14,!1]],[[1.57,.26,!1],[1.3,.045,!0],[1.84,.045,!0],[.08,.12,!1],[.28,.05,!0]]];function na(s,t){const e=[{base:t,secondary:16054267,accent:16756768,sponsor:"APEX",number:ho[0]},{base:t,secondary:16773590,accent:2106411,sponsor:"VOLT",number:ho[1]},{base:t,secondary:15267295,accent:12186730,sponsor:"NORD",number:ho[2]},{base:t,secondary:2106411,accent:16774358,sponsor:"NOVA",number:ho[3]}];return e[s]??e[0]}function vi(s){return`#${s.toString(16).padStart(6,"0")}`}function fM(s,t){const e=na(t,s),n=document.createElement("canvas");n.width=512,n.height=512;const i=n.getContext("2d");if(!i)throw new Error("Nie można utworzyć malowania pojazdu");let o=1200+t*977;const r=()=>(o=o*1664525+1013904223>>>0,o/4294967296);i.fillStyle=vi(e.base),i.fillRect(0,0,512,512);const a=[[[92,26],[164,26],[0,18],[494,18]],[[104,32],[300,28],[410,14]],[[72,14],[128,14],[184,14],[310,28]],[[120,34],[0,18],[494,18]]],c=[[[134,6],[206,6],[24,5],[483,5]],[[190,8],[370,6]],[[100,6],[156,6],[212,6],[336,6]],[[164,8],[230,8],[38,6],[466,6]]];i.fillStyle=vi(e.secondary);for(const[h,u]of a[t%4])i.fillRect(h,0,u,512);i.fillStyle=vi(e.accent);for(const[h,u]of c[t%4])i.fillRect(h,0,u,512);i.strokeStyle="rgba(10,18,25,0.16)",i.lineWidth=1.5;for(const h of[92,286,446])i.beginPath(),i.moveTo(0,h),i.lineTo(512,h),i.stroke();for(let h=24;h<512;h+=48)i.fillStyle="rgba(225,235,240,0.42)",i.beginPath(),i.arc(h,292,2.2,0,Math.PI*2),i.fill();for(let h=0;h<20;h+=1){i.strokeStyle=`rgba(235,240,235,${.015+r()*.025})`,i.lineWidth=.6+r();const u=r()*512,f=r()*512;i.beginPath(),i.moveTo(u,f),i.lineTo(u+8+r()*28,f+r()*3),i.stroke()}i.fillStyle="rgba(15,22,28,0.72)",i.font="bold 42px sans-serif",i.textAlign="center",i.fillText(e.sponsor,256,270),i.font="bold 15px sans-serif",i.fillText("PROCEDURAL RACING",256,294);const l=new ne(n);return l.colorSpace=qt,l.anisotropy=8,l}function pM(){const s=document.createElement("canvas");s.width=256,s.height=256;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć mapy nierówności");t.fillStyle="#808080",t.fillRect(0,0,256,256);let e=8128;for(let i=0;i<1800;i+=1){e=e*1664525+1013904223>>>0;const o=120+e%16;t.fillStyle=`rgb(${o},${o},${o})`,t.fillRect(e%256,(e>>>8)%256,1,1)}t.strokeStyle="#4c4c4c",t.lineWidth=2;for(const i of[52,128,204])t.beginPath(),t.moveTo(0,i),t.lineTo(256,i+3),t.stroke();t.fillStyle="#c8c8c8";for(let i=18;i<256;i+=32)for(const o of[52,128,204])t.beginPath(),t.arc(i,o,2,0,Math.PI*2),t.fill();const n=new ne(s);return n.wrapS=fe,n.wrapT=fe,n.repeat.set(2,3),n}function mM(s,t){const e=na(s,t),n=document.createElement("canvas");n.width=512,n.height=128;const i=n.getContext("2d");if(!i)throw new Error("Nie można utworzyć napisu sponsora");i.clearRect(0,0,512,128),i.fillStyle=vi(e.secondary),i.font="bold 68px sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText(e.sponsor,256,58),i.fillStyle=vi(e.accent),i.font="bold 18px sans-serif",i.fillText("RACE SYSTEMS",256,105);const o=new ne(n);return o.colorSpace=qt,o.anisotropy=8,o}function gM(){const s=document.createElement("canvas");s.width=256,s.height=128;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć tekstury brudu");t.clearRect(0,0,256,128);let e=4421;const n=()=>(e=e*1664525+1013904223>>>0,e/4294967296);for(let o=0;o<420;o+=1)t.fillStyle=`rgba(70, 52, 34, ${.025+n()*.12})`,t.beginPath(),t.ellipse(n()*256,35+n()*93,1+n()*8,1+n()*4,n()*Math.PI,0,Math.PI*2),t.fill();const i=new ne(s);return i.colorSpace=qt,i}function vM(){const s=document.createElement("canvas");s.width=256,s.height=256;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć tekstury gumy");t.fillStyle="#1b1d20",t.fillRect(0,0,256,256);let e=991;for(let i=0;i<12e3;i+=1){e=e*1664525+1013904223>>>0;const o=20+e%24;t.fillStyle=`rgb(${o},${o+1},${o+2})`,t.fillRect(e%256,(e>>>8)%256,1,1)}t.strokeStyle="rgba(5,7,9,0.65)",t.lineWidth=3;for(let i=18;i<256;i+=32)t.beginPath(),t.moveTo(0,i),t.lineTo(256,i+7),t.stroke();t.strokeStyle="rgba(105,110,112,0.16)",t.lineWidth=1;for(let i=22;i<256;i+=32)t.beginPath(),t.moveTo(0,i),t.lineTo(256,i+7),t.stroke();const n=new ne(s);return n.wrapS=fe,n.wrapT=fe,n.repeat.set(3,2),n.colorSpace=qt,n.anisotropy=8,n}function xM(){const s=document.createElement("canvas");s.width=128,s.height=128;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć tekstury kombinezonu");t.fillStyle="#a0a0a0",t.fillRect(0,0,128,128);let e=771;for(let i=0;i<5e3;i+=1){e=e*1664525+1013904223>>>0;const o=125+e%70;t.fillStyle=`rgb(${o},${o},${o})`,t.fillRect(e%128,(e>>>8)%128,1,1)}const n=new ne(s);return n.wrapS=fe,n.wrapT=fe,n.repeat.set(3,3),n}function yM(s,t){const e=na(s,t),n=document.createElement("canvas");n.width=256,n.height=256;const i=n.getContext("2d");if(!i)throw new Error("Nie można utworzyć malowania kasku");i.fillStyle=vi(e.secondary),i.fillRect(0,0,256,256),i.fillStyle=vi(e.base),i.beginPath(),i.moveTo(0,40),i.lineTo(256,0),i.lineTo(256,62),i.lineTo(0,102),i.closePath(),i.fill(),i.fillStyle=vi(e.accent),i.fillRect(0,154,256,18),i.fillStyle="rgba(20,28,36,0.75)",i.font="bold 24px sans-serif",i.textAlign="center",i.fillText(e.sponsor,128,210);const o=new ne(n);return o.colorSpace=qt,o.anisotropy=8,o}function MM(s){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");if(!e)throw new Error("Nie można utworzyć numeru pojazdu");e.clearRect(0,0,256,256),e.fillStyle="#f8fafc",e.beginPath(),e.arc(128,128,112,0,Math.PI*2),e.fill(),e.strokeStyle="#111827",e.lineWidth=10,e.stroke(),e.fillStyle="#111827",e.font="bold 154px sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(String(ho[s]??s+1),128,137);const n=new ne(t);return n.colorSpace=qt,n.anisotropy=4,n}function _M(){const s=document.createElement("canvas");s.width=128,s.height=128;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć tekstury carbon");t.fillStyle="#20262d",t.fillRect(0,0,128,128);for(let n=0;n<128;n+=8)for(let i=0;i<128;i+=8){const o=(i/8+n/8)%2===0;t.fillStyle=o?"#2b333c":"#171d24",t.fillRect(i,n,8,8),t.strokeStyle=o?"rgba(190,210,225,0.12)":"rgba(0,0,0,0.22)",t.lineWidth=1,t.beginPath(),t.moveTo(i+1,n+4),t.lineTo(i+7,n+4),t.stroke()}const e=new ne(s);return e.wrapS=fe,e.wrapT=fe,e.repeat.set(5,5),e.colorSpace=qt,e.anisotropy=4,e}function wM(){const s=document.createElement("canvas");s.width=512,s.height=512;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć etykiety opony");t.clearRect(0,0,512,512),t.translate(256,256),t.fillStyle="#d9dee3",t.font="bold 29px sans-serif",t.textAlign="center",t.textBaseline="middle";const e="RACE  •  SLICK  •  RACE  •  SLICK  •  ";for(let i=0;i<8;i+=1)t.save(),t.rotate(i/8*Math.PI*2),t.translate(0,-190),t.fillText(e.slice(i*4,i*4+4),0,0),t.restore();t.strokeStyle="rgba(220,226,230,0.55)",t.lineWidth=3,t.beginPath(),t.arc(0,0,218,0,Math.PI*2),t.stroke(),t.beginPath(),t.arc(0,0,157,0,Math.PI*2),t.stroke();const n=new ne(s);return n.colorSpace=qt,n.anisotropy=8,n}function SM(s,t,e,n){const i=new Qc,o=t/2,r=[new at(s*.58,-o),new at(s*.86,-o),new at(s*.96,-o+.025),new at(s,-o+.075),new at(s,o-.075),new at(s*.96,o-.025),new at(s*.86,o),new at(s*.58,o)],a=new ta(r,40);a.rotateZ(Math.PI/2),i.add(a,n.rubber);const c=new we(s*.58,s*.58,t*.92,32,1,!0);c.rotateZ(Math.PI/2),i.add(c,n.darkMetal);const l=e*(o+.012),h=new Tn(s*.58,.012,8,40);h.rotateY(Math.PI/2),i.add(h,n.rim,[l+e*.025,0,0]);const u=new Tn(s*.76,.009,6,40);u.rotateY(Math.PI/2),i.add(u,n.rubber,[l,0,0]);const f=new Yi(s*.84,64);f.rotateY(e*Math.PI/2),i.add(f,n.label,[l+e*.008,0,0]);for(const y of[-1,1]){const x=new Tn(s*.965,.012,6,48);x.rotateY(Math.PI/2),i.add(x,n.rubber,[y*(o-.07),0,0])}const d=new we(s*.47,s*.47,.026,32);d.rotateZ(Math.PI/2),i.add(d,n.brake,[e*.02,0,0]);for(let y=0;y<10;y+=1){const x=y/10*Math.PI*2;i.add(Bt(.018,.024,s*.43,.006,1),n.rim,[e*(o+.045),Math.sin(x)*s*.27,Math.cos(x)*s*.27],[-x,0,0])}for(let y=0;y<12;y+=1){const x=y/12*Math.PI*2,M=new we(.011,.011,.008,8);M.rotateZ(Math.PI/2),i.add(M,n.rubber,[e*.036,Math.sin(x)*s*.34,Math.cos(x)*s*.34])}i.add(Bt(.045,.1,.075,.018,2),n.caliper,[e*.075,s*.28,s*.15],[.25,0,0]);const p=new we(s*.16,s*.16,t+.035,20);p.rotateZ(Math.PI/2),i.add(p,n.darkMetal);const v=new we(s*.2,s*.2,.025,24);v.rotateZ(Math.PI/2),i.add(v,n.rim,[e*(o+.058),0,0]);const g=new we(s*.075,s*.075,.03,6);g.rotateZ(Math.PI/2),i.add(g,n.darkMetal,[e*(o+.075),0,0]);const m=i.finalize();return m.rotation.order="YXZ",m}function bM(s,t){const e=new Pe,n=new Pe;e.add(n);const i=new Qc,o=na(t,s),r=_M(),a=pM(),c=vM(),l=xM(),h=new Zn({color:16777215,map:fM(s,t),bumpMap:a,bumpScale:.0015,metalness:.22,roughness:.16,clearcoat:1,clearcoatRoughness:.035,envMapIntensity:1.8}),u=h.clone();u.map=null,u.color.set(s),u.needsUpdate=!0;const f=new Zn({color:o.secondary,metalness:.18,roughness:.18,clearcoat:.95,clearcoatRoughness:.055,envMapIntensity:1.55}),d=new Zn({color:o.accent,metalness:.2,roughness:.18,clearcoat:.95,clearcoatRoughness:.055,envMapIntensity:1.55}),p=new St({color:16777215,map:r,metalness:.35,roughness:.48}),v=new St({color:10133670,map:r,metalness:.1,roughness:.78}),g=new St({color:197894,roughness:.96,metalness:0}),m=new St({color:1120028,roughness:.86,side:Nt}),y=new St({color:5858158,metalness:.82,roughness:.24}),x=new St({color:10134701,metalness:.45,roughness:.26}),M=new St({color:7041664,metalness:.65,roughness:.38}),E=new St({color:16777215,map:c,roughness:.86,metalness:.02}),S=new Zn({color:465708,metalness:.65,roughness:.06,clearcoat:1,clearcoatRoughness:.035,transparent:!0,opacity:.94,side:Nt,envMapIntensity:2}),_=new St({color:2701127,roughness:.72,bumpMap:l,bumpScale:.008}),T=new St({color:2108214,roughness:.72}),b=new St({color:2107956,roughness:.58}),w=new Zn({color:16777215,map:yM(t,s),metalness:.24,roughness:.14,clearcoat:1,clearcoatRoughness:.035,envMapIntensity:1.85}),R=new Ae({map:gM(),transparent:!0,opacity:.16,depthWrite:!1,side:Nt}),L=new St({color:16724016,emissive:9371648,emissiveIntensity:.75,roughness:.3}),D=new St({color:16096779,metalness:.35,roughness:.32}),N=new Ae({map:MM(t),transparent:!0,side:Nt,depthWrite:!1}),k=new Ae({map:wM(),transparent:!0,side:Nt,depthWrite:!1}),G=new Ae({map:mM(t,s),transparent:!0,side:Nt,depthWrite:!1});i.add($a([{z:-2.05,width:.4,bottomWidth:.3,bottom:.25,top:.62},{z:-1.65,width:.56,bottomWidth:.42,bottom:.2,top:.78},{z:-.95,width:.6,bottomWidth:.44,bottom:.18,top:.88,exponent:4.2},{z:-.35,width:.5,bottomWidth:.36,bottom:.18,top:.98,exponent:4.8},{z:.25,width:.46,bottomWidth:.34,bottom:.18,top:.88,exponent:4.8},{z:.95,width:.3,bottomWidth:.22,bottom:.2,top:.62,exponent:4},{z:1.65,width:.18,bottomWidth:.13,bottom:.22,top:.46,exponent:3.6},{z:2.28,width:.065,bottomWidth:.05,bottom:.25,top:.32,exponent:3}],28,{startZ:-.58,endZ:.48,halfAngle:.74}),h),i.add(Bt(1.18,.09,3.25,.035),p,[0,.17,-.1]),i.add(Bt(1.32,.055,.65,.025),v,[0,.15,-1.7]);const $=new Yi(.28,32);$.rotateX(-Math.PI/2),i.add($,m,[0,.69,-.05],[0,0,0],[1,1,1.55]);const X=new we(.29,.25,.25,32,1,!0);i.add(X,m,[0,.8,-.05],[0,0,0],[1,1,1.55]);const it=[];for(let U=0;U<48;U+=1){const O=U/48*Math.PI*2;it.push([Math.cos(O)*.285,.955,-.05+Math.sin(O)*.49])}i.add(lo(it,.022,!0,64),v),i.add(Bt(.13,.025,.48,.012),d,[0,.555,1.12],[-.1,0,0]),i.add(Bt(.18,.018,.64,.008),f,[0,.535,1.12],[-.1,0,0]),i.add(Bt(.13,.025,.2,.012),d,[0,.5,1.98],[-.1,0,0]),i.add(Bt(.24,.018,.34,.008),v,[0,.505,1.92],[-.08,0,0]);for(const U of[-1,1])i.add(Bt(.014,.014,.82,.005),v,[U*.17,.43,1.35],[-.1,0,0]),i.add(Bt(.018,.018,1.2,.005),p,[U*.5,.48,-.48]);i.add(lo([[-.25,.465,1.55],[0,.505,1.55],[.25,.465,1.55]],.004,!1,16),v);for(const U of[-.09,.09])for(const O of[1.82,2.02])i.add(new $e(.01,8,6),y,[U,.515,O]);for(const U of[-1,1]){const O=Du([{z:-1.4,width:.2,bottomWidth:.12,bottom:.3,top:.52,exponent:4},{z:-1,width:.29,bottomWidth:.17,bottom:.24,top:.66,exponent:4.6},{z:-.2,width:.34,bottomWidth:.19,bottom:.19,top:.72,exponent:5},{z:.48,width:.27,bottomWidth:.15,bottom:.23,top:.6,exponent:4.6},{z:.82,width:.16,bottomWidth:.1,bottom:.28,top:.48,exponent:4}],8),j={startZ:-.04,endZ:.44,side:U,halfAngle:.24};i.add($a(O,24,void 0,j),u,[U*.6,0,0]);for(const[ot,gt,kt]of dM[t%4]){const tt=U>0?ot:Math.PI-ot;i.add(rM(O,tt,gt,j),kt?d:f,[U*.6,0,0])}lM(i,[U*.6,.47,.84],.27,.19,p,g),hM(i,[U*.925,.46,.2],.48,.18,U,p,g),i.add(Bt(.025,.055,1.05,.008),d,[U*.935,.59,-.55]),i.add(Bt(.022,.022,1.3,.006),p,[U*.94,.43,-.3]),i.add(Bt(.24,.055,1.18,.018),v,[U*.6,.175,-.25]),i.add(Bt(.18,.035,1.05,.01),g,[U*.6,.145,-.25]);for(let ot=0;ot<3;ot+=1)i.add(Bt(.17,.022,.05,.007),p,[U*.68,.665,-.65-ot*.15]);Xe(i,[U*.6,.735,.42],[U*.62,.735,-.25],.005,v,6),Xe(i,[U*.62,.735,-.25],[U*.55,.68,-.9],.005,v,6);for(let ot=0;ot<4;ot+=1){const gt=.55-ot*.36;i.add(new $e(.012,8,6),y,[U*.91,.54,gt])}i.add(Bt(.025,.14,.28,.02),p,[U*.86,.43,-1.2]);for(let ot=0;ot<3;ot+=1)i.add(Bt(.012,.012,.2,.004),y,[U*.875,.39+ot*.04,-1.2]);i.add(new _e(.82,.24),R,[U*.946,.31,-.1],[0,U*Math.PI/2,0])}i.add($a(Du([{z:-1.95,width:.1,bottomWidth:.07,bottom:.42,top:.58,exponent:3.4},{z:-1.55,width:.22,bottomWidth:.14,bottom:.35,top:.82,exponent:4},{z:-1.05,width:.29,bottomWidth:.18,bottom:.38,top:1,exponent:4.4},{z:-.9,width:.31,bottomWidth:.18,bottom:.42,top:1.3,exponent:4.2},{z:-.72,width:.3,bottomWidth:.18,bottom:.52,top:1.34,exponent:4.2},{z:-.42,width:.25,bottomWidth:.16,bottom:.52,top:1.3,exponent:4}],3),24),h),uM(i,[0,1.25,-.42],.22,.14,1,h,g),i.add(Bt(.34,.1,.4,.04),v,[0,.79,-.32],[.12,0,0]),i.add(Bt(.3,.24,.055,.025),v,[0,.91,-.48],[-.12,0,0]),i.add(Bt(.045,.022,.36,.007),d,[-.1,.845,-.25],[.12,0,0]),i.add(Bt(.045,.022,.36,.007),d,[.1,.845,-.25],[.12,0,0]),i.add(Bt(.3,.3,.25,.07),_,[0,.98,-.25],[.18,0,0]);for(const U of[-1,1])i.add(Bt(.14,.13,.2,.05),_,[U*.15,1.075,-.25],[.12,0,U*.12]),i.add(Bt(.075,.018,.12,.008),f,[U*.15,1.145,-.25],[.12,0,0]);for(const U of[-1,1])i.add(Bt(.035,.24,.018,.006),T,[U*.09,1,-.105],[.18,0,U*.15]);i.add(Bt(.2,.035,.022,.007),T,[0,1,-.09],[.18,0,0]),i.add(Bt(.065,.055,.025,.008),y,[0,1,-.085],[.18,0,0]);const et=cM(.205);i.add(et,w,[0,1.23,-.16],[0,0,0],[.82,.9,1.1]),i.add(lo([[0,1.385,-.36],[0,1.425,-.16],[0,1.385,.04]],.012,!1,16),d),i.add(Bt(.1,.02,.012,.005),v,[0,1.105,.035],[.12,0,0]),i.add(Nu(.207),g,[0,1.23,-.163],[0,0,0],[.82,.9,1.1]),i.add(Nu(.214),S,[0,1.23,-.16],[0,0,0],[.82,.9,1.1]),i.add(aM(.216),y,[0,1.23,-.153],[0,0,0],[.82,.9,1.1]),Xe(i,[-.15,1.06,-.12],[-.17,.94,.02],.04,_,10),Xe(i,[.15,1.06,-.12],[.17,.94,.02],.04,_,10);const ut=new Pe;ut.position.set(0,.96,.2),ut.rotation.x=.18;const q=new Qc;q.add(new Tn(.12,.018,10,32),p),q.add(Bt(.18,.028,.034,.008),y),q.add(Bt(.075,.042,.021,.006),S,[0,.025,.02]);for(const U of[-1,1])q.add(new $e(.052,16,10),b,[U*.105,0,.01],[0,0,0],[1,.78,1.2]),q.add(Bt(.035,.025,.06,.008),b,[U*.105,-.035,.025]),Xe(q,[U*.105,0,.01],[U*.17,-.05,-.18],.032,_,10);ut.add(q.finalize()),i.add(lo([[-.3,.98,-.34],[-.33,1.055,-.1],[-.2,1.085,.2],[0,1.075,.32],[.2,1.085,.2],[.33,1.055,-.1],[.3,.98,-.34]],.012,!1,48),p),Xe(i,[0,1.075,.32],[0,.965,.43],.012,p,8);for(const U of[-1,1])Xe(i,[U*.3,.98,-.34],[U*.32,.91,-.4],.014,p,8),Xe(i,[U*.33,1.055,-.1],[U*.49,1.05,.27],.012,p,8),i.add(Bt(.13,.075,.055,.02),h,[U*.49,1.05,.3]),i.add(Bt(.09,.045,.01,.012),S,[U*.49,1.05,.33]);i.add(so(2,.43,.035),p,[0,.22,2.16],[-.08,0,0]),i.add(so(1.9,.18,.025),h,[0,.28,2.02],[-.18,0,0]),i.add(so(1.82,.14,.022),v,[0,.33,1.91],[-.22,0,0]);for(const U of[-1,1])i.add(zu([[-.27,-.1],[.23,-.1],[.3,.02],[.18,.12],[-.2,.12],[-.29,.01]],.035),p,[U*1,.32,2.1]),i.add(Bt(.042,.025,.3,.008),h,[U*1,.435,2.1]),Xe(i,[U*.25,.28,1.8],[U*.25,.43,2.08],.022,p,8);for(const U of[-.68,-.38,.38,.68])i.add(Bt(.018,.12,.28,.005),p,[U,.18,2.04],[-.08,0,0]);i.add(so(1.72,.4,.04),h,[0,.96,-2.13],[.08,0,0]),i.add(so(1.62,.16,.025),h,[0,1.02,-2],[.14,0,0]);for(const U of[-1,1]){i.add(zu([[-.23,-.16],[.2,-.16],[.26,.1],[.12,.18],[-.18,.15],[-.25,.02]],.035),p,[U*.86,.94,-2.12]),i.add(Bt(.042,.025,.28,.008),h,[U*.86,1.09,-2.12]),i.add(new _e(.24,.24),N,[U*.886,.96,-2.12],[0,U*Math.PI/2,0]),Xe(i,[U*.3,.63,-1.73],[U*.3,.93,-2.04],.026,p,8),i.add(Bt(.22,.085,.04,.014),p,[U*.5,.48,-2.075]),i.add(Bt(.18,.055,.025,.012),L,[U*.5,.48,-2.1]);const O=new we(.065,.065,.2,16);i.add(O,y,[U*.24,.34,-2.1],[Math.PI/2,0,0]),i.add(new Yi(.045,16),p,[U*.24,.34,-2.205],[0,Math.PI,0])}i.add(Bt(1.12,.025,.012,.006),d,[0,.55,-2.115]),i.add(Bt(.055,.035,.018,.008),L,[0,.4,-2.215]),i.add(Bt(1.12,.12,.58,.025),p,[0,.18,-1.94],[-.18,0,0]);for(const U of[-.42,-.21,0,.21,.42])i.add(Bt(.025,.18,.48,.006),v,[U,.2,-1.98],[-.18,0,0]);for(const U of[1.45,-1.45])for(const O of[-1,1]){const j=[O*.91,U>0?.34:.38,U];Xe(i,[O*.43,.34,U-.28],j,.023,p,8),Xe(i,[O*.43,.66,U-.28],j,.023,p,8),Xe(i,[O*.43,.34,U+.28],j,.023,p,8),Xe(i,[O*.43,.66,U+.28],j,.023,p,8),Xe(i,[O*.48,.48,U+.18],[O*.89,.42,U+.1],.016,y,8)}i.add(new _e(.46,.46),N,[0,.515,1.72],[-Math.PI/2,0,0]),i.add(new _e(.44,.44),N,[0,1.055,-2.13],[-Math.PI/2,0,Math.PI]),i.add(new _e(.42,.105),G,[0,.555,1.25],[-Math.PI/2,0,0]);for(const U of[-1,1])i.add(new _e(.42,.42),N,[U*.955,.59,-.62],[0,U*Math.PI/2,0]),i.add(new _e(.4,.1),G,[U*.948,.47,-1.05],[0,U*Math.PI/2,0]);n.add(i.finalize()),n.add(ut);const nt=[],B=[],Y={rubber:E,rim:x,darkMetal:y,brake:M,caliper:D,label:k};for(const U of[1.45,-1.45])for(const O of[-1,1]){const j=U>0?.34:.38,ot=U>0?.28:.32,gt=SM(j,ot,O,Y);gt.position.set(O*.94,j,U),gt.userData.wheelRadius=j,e.add(gt),nt.push(gt),U>0&&B.push(gt)}return e.userData.carDimensions={length:4.78,width:2.38,height:1.44},{group:e,body:n,wheels:nt,frontWheels:B,steeringWheel:ut}}function TM(s,t){const e=new Set;s.traverse(n=>{const i=n;if(!i.isMesh)return;const o=Array.isArray(i.material)?i.material:[i.material];for(const r of o)e.add(r)});for(const n of e)n instanceof Zn&&(n.envMap=t,n.needsUpdate=!0)}const Uu=.42,dn=.05,EM=2.4,af=.4,AM=8,CM=60;function RM(s){return(s%1+1)%1}function PM(){const s=document.createElement("canvas");s.width=128,s.height=128;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć cienia kontaktowego");t.clearRect(0,0,128,128);const e=t.createRadialGradient(64,64,5,64,64,62);e.addColorStop(0,"rgba(0,0,0,0.62)"),e.addColorStop(.45,"rgba(0,0,0,0.38)"),e.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),t.fillStyle="rgba(0,0,0,0.32)";for(const i of[31,97])for(const o of[31,97])t.beginPath(),t.ellipse(i,o,10,14,0,0,Math.PI*2),t.fill();const n=new ne(s);return n.colorSpace=qt,n}function IM(s){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d");if(!e)throw new Error("Nie można utworzyć numeru pojazdu");e.fillStyle="#f8fafc",e.fillRect(0,0,128,128),e.fillStyle="#0f172a",e.font="bold 82px sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(String(s),64,69),e.strokeStyle="#94a3b8",e.lineWidth=6,e.strokeRect(3,3,122,122);const n=new ne(t);return n.colorSpace=qt,n}class Fu{constructor(t,e,n){C(this,"id");C(this,"name");C(this,"isPlayer");C(this,"color");C(this,"track");C(this,"group");C(this,"shieldMesh");C(this,"shieldGroundMesh");C(this,"shieldWaveMesh");C(this,"contactShadow");C(this,"hitFlashMesh");C(this,"hitSmokeMesh");C(this,"hitFlashMaterial");C(this,"hitSmokeMaterial");C(this,"shieldMaterial");C(this,"shieldGroundMaterial");C(this,"shieldWaveMaterial");C(this,"hitAccentMaterials",[]);C(this,"startU");C(this,"maxSpeed");C(this,"acceleration",20);C(this,"launchAcceleration",36);C(this,"brake",32);C(this,"lane");C(this,"distance",0);C(this,"highestDistance",0);C(this,"speed",0);C(this,"w",0);C(this,"tuning",{power:1,grip:1,steering:1});C(this,"gear",0);C(this,"shiftTimer",0);C(this,"slipAngle",0);C(this,"handbrake",!1);C(this,"handbrakeGrip",1);C(this,"longitudinalAcceleration",0);C(this,"surfaceGrip",1);C(this,"offroad",!1);C(this,"steer",0);C(this,"steerTarget",0);C(this,"steeringRate",0);C(this,"heading",0);C(this,"throttle",0);C(this,"reverseLocked",!1);C(this,"slowTime",0);C(this,"shieldTime",0);C(this,"shieldActivationTime",0);C(this,"shieldBlockTime",0);C(this,"turboTime",0);C(this,"item",null);C(this,"finished",!1);C(this,"finishTime",null);C(this,"falling",!1);C(this,"fallen",!1);C(this,"verticalVelocity",0);C(this,"fallY",0);C(this,"fallPosition",new A);C(this,"fallVelocity",new A);C(this,"aiTargetLane");C(this,"aiDecisionTimer",0);C(this,"aiItemTimer",2);C(this,"aiPace",1);C(this,"laneVelocity",0);C(this,"impactVelocity",new A);C(this,"velocity",new A);C(this,"headingVelocity",0);C(this,"collisionRecoveryTime",0);C(this,"collisionLaneActive",!1);C(this,"fallRecoveryTimer",0);C(this,"skidTime",0);C(this,"skidDirection",0);C(this,"hitFlashTime",0);C(this,"hitSmokeTime",0);C(this,"initialLane");C(this,"collisionDistanceOffset",0);C(this,"frontWheels",[]);C(this,"wheels",[]);C(this,"wheelSpin",0);C(this,"bodyGroup",null);C(this,"steeringWheel",null);C(this,"turboFlames",[]);C(this,"turboStreaks",[]);C(this,"turboFlameMaterial");C(this,"turboStreakMaterial");C(this,"bodyRoll",0);C(this,"bodyPitch",0);C(this,"previousGroupPosition",new A);C(this,"currentGroupPosition",new A);C(this,"previousGroupQuaternion",new Fe);C(this,"currentGroupQuaternion",new Fe);C(this,"previousBodyQuaternion",new Fe);C(this,"currentBodyQuaternion",new Fe);C(this,"previousWheelSpin",[]);C(this,"currentWheelSpin",[]);C(this,"visualSnapshotReady",!1);this.id=n.id,this.name=n.name,this.isPlayer=n.isPlayer,this.color=n.color,this.track=e,this.startU=n.startU,this.lane=n.lane,this.initialLane=n.lane,this.aiTargetLane=n.lane,this.maxSpeed=n.maxSpeed;const i=bM(n.color,n.id);this.group=i.group,this.bodyGroup=i.body,this.steeringWheel=i.steeringWheel,this.wheels.push(...i.wheels),this.frontWheels.push(...i.frontWheels);const o=new Set;i.body.traverse(a=>{if(!(a instanceof lt))return;const c=Array.isArray(a.material)?a.material:[a.material];for(const l of c)l instanceof Zn&&!l.map&&!l.transparent&&o.add(l)});for(const a of o)this.hitAccentMaterials.push({material:a,color:a.color.clone()});this.shieldMaterial=Dy(),this.shieldMesh=new lt(Ly(),this.shieldMaterial),this.shieldMesh.visible=!1,this.shieldMesh.renderOrder=6,this.group.add(this.shieldMesh),this.shieldGroundMaterial=new Ae({color:12186623,transparent:!0,opacity:.52,depthWrite:!1,blending:Ve,side:Nt}),this.shieldGroundMesh=new lt(new Pl(.97,1,64).rotateX(-Math.PI/2),this.shieldGroundMaterial),this.shieldGroundMesh.position.y=.055,this.shieldGroundMesh.scale.set(1.34,2.42,1),this.shieldGroundMesh.visible=!1,this.shieldGroundMesh.renderOrder=5,this.group.add(this.shieldGroundMesh),this.shieldWaveMaterial=new Jn({map:Xi("ring"),color:16708551,transparent:!0,opacity:0,depthWrite:!1,depthTest:!1,blending:Ve}),this.shieldWaveMesh=new Dn(this.shieldWaveMaterial),this.shieldWaveMesh.renderOrder=8,this.shieldWaveMesh.position.set(0,.9,1.4),this.shieldWaveMesh.visible=!1,this.group.add(this.shieldWaveMesh),this.contactShadow=new lt(new _e(1,1),new Ae({color:0,map:PM(),transparent:!0,opacity:.52,alphaTest:.01,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,side:Nt})),this.contactShadow.rotation.x=-Math.PI/2,this.contactShadow.position.y=.012,this.contactShadow.scale.set(3.2,4.5,1),this.contactShadow.renderOrder=2,this.group.add(this.contactShadow),this.hitFlashMaterial=new Jn({map:Xi("flash"),color:16765286,transparent:!0,opacity:0,depthWrite:!1,blending:Ve}),this.hitFlashMesh=new Dn(this.hitFlashMaterial),this.hitFlashMesh.position.set(0,.95,.25),this.hitFlashMesh.scale.set(2.8,2.1,1),this.hitFlashMesh.visible=!1,this.hitFlashMesh.renderOrder=7,this.group.add(this.hitFlashMesh),this.hitSmokeMaterial=new Jn({map:Xi("smoke"),color:13095129,transparent:!0,opacity:0,depthWrite:!1,depthTest:!1}),this.hitSmokeMesh=new Dn(this.hitSmokeMaterial),this.hitSmokeMesh.position.set(0,1.42,-.72),this.hitSmokeMesh.scale.set(1.5,1.2,1),this.hitSmokeMesh.visible=!1,this.hitSmokeMesh.renderOrder=7,this.group.add(this.hitSmokeMesh),this.turboFlameMaterial=new Jn({map:Py(),color:14743039,transparent:!0,opacity:0,depthWrite:!1,blending:Ve}),this.turboStreakMaterial=new Ae({color:14218495,vertexColors:!0,transparent:!0,opacity:0,depthWrite:!1,blending:Ve,side:Nt});const r=Iy();for(const a of[-1,1]){const c=new Dn(this.turboFlameMaterial);c.position.set(a*.24,.34,-2.24),c.scale.set(.34,.34,1),c.visible=!1,c.renderOrder=7,this.group.add(c),this.turboFlames.push(c);const l=new lt(r,this.turboStreakMaterial);l.position.set(a*.24,.34,-2.72),l.visible=!1,l.renderOrder=6,this.group.add(l),this.turboStreaks.push(l)}t.add(this.group),this.updateVisual(0)}get routePosition(){return this.startU+this.distance/this.track.length}getCollisionPosition(t,e){return e.copy(t?this.previousGroupPosition:this.currentGroupPosition)}getCollisionQuaternion(t,e){return e.copy(t?this.previousGroupQuaternion:this.currentGroupQuaternion)}applyWorldImpulse(t){if(t.lengthSq()<1e-10)return;if(!this.isPlayer){const a=this.track.tangentAt(this.u);a.y=0,a.normalize();const c=new A(-a.z,0,a.x).normalize();this.laneVelocity+=t.dot(c),this.impactVelocity.add(t.clone().addScaledVector(a,-t.dot(a)));return}const e=this.track.tangentAt(this.u);e.y=0,e.normalize();const i=Math.atan2(e.x,e.z)-this.heading,o=new A(Math.sin(i),0,Math.cos(i)),r=new A(-Math.cos(i),0,Math.sin(i));this.speed+=t.dot(o),this.w+=t.dot(r)}triggerHit(t,e){this.hitSmokeTime=Math.max(this.hitSmokeTime,t==="projectile"?1.25:1);const n=this.track.tangentAt(this.u);n.y=0,n.normalize();const i=new A(-n.z,0,n.x).normalize();t==="projectile"?(this.hitFlashTime=Uu,this.isPlayer?this.applyWorldImpulse(i.multiplyScalar(e*3)):this.laneVelocity+=e*3):(this.skidTime=.9,this.skidDirection=e,this.isPlayer?this.applyWorldImpulse(i.multiplyScalar(e*2)):this.laneVelocity+=e*2)}activateShield(){this.shieldTime=5,this.shieldActivationTime=.35,this.shieldBlockTime=0}activateTurbo(){return this.speed<=dn||this.falling||this.fallen||this.finished?!1:(this.turboTime=EM,!0)}triggerShieldBlock(t){this.shieldBlockTime=.28,t?(this.group.updateMatrixWorld(!0),this.shieldWaveMesh.position.copy(this.group.worldToLocal(t.clone()))):this.shieldWaveMesh.position.set(0,.9,1.4),this.shieldWaveMesh.visible=!0}restoreHitAccent(){for(const t of this.hitAccentMaterials)t.material.color.copy(t.color)}get u(){return RM(this.routePosition)}get completedLaps(){const t=Math.max(this.highestDistance,this.distance-this.collisionDistanceOffset);return Math.max(0,Math.floor(this.startU+t/this.track.length))}recordProgress(){this.highestDistance=Math.max(this.highestDistance,this.distance-this.collisionDistanceOffset)}applyCollisionDisplacement(t,e){this.distance+=t,this.collisionDistanceOffset+=t,this.lane+=e}getVelocity(t){if(this.falling||this.fallen||this.finished)return t.set(0,0,0);const e=this.track.tangentAt(this.u);e.y=0,e.normalize();const n=new A(-e.z,0,e.x).normalize();if(this.isPlayer){const o=Math.atan2(e.x,e.z)-this.heading,r=new A(Math.sin(o),0,Math.cos(o)),a=new A(-Math.cos(o),0,Math.sin(o));t.copy(r).multiplyScalar(this.speed),t.addScaledVector(a,this.w),t.addScaledVector(n,this.laneVelocity)}else{const i=bt.clamp(Math.abs(this.speed)/8,0,1),o=this.steer*5.5*i*(this.speed<-dn?-1:1);t.copy(e).multiplyScalar(this.speed),t.addScaledVector(n,o+this.laneVelocity)}return t.add(this.impactVelocity),t.y=0,t}reset(){this.distance=0,this.highestDistance=0,this.speed=0,this.w=0,this.gear=0,this.shiftTimer=0,this.slipAngle=0,this.handbrake=!1,this.handbrakeGrip=1,this.longitudinalAcceleration=0,this.surfaceGrip=1,this.offroad=!1,this.steer=0,this.steerTarget=0,this.steeringRate=0,this.heading=0,this.throttle=0,this.reverseLocked=!1,this.lane=this.initialLane,this.aiTargetLane=this.initialLane,this.aiDecisionTimer=0,this.aiItemTimer=2,this.laneVelocity=0,this.impactVelocity.set(0,0,0),this.velocity.set(0,0,0),this.headingVelocity=0,this.collisionRecoveryTime=0,this.collisionLaneActive=!1,this.fallRecoveryTimer=0,this.collisionDistanceOffset=0,this.skidTime=0,this.skidDirection=0,this.hitFlashTime=0,this.hitSmokeTime=0,this.hitFlashMesh.visible=!1,this.hitFlashMaterial.opacity=0,this.hitSmokeMesh.visible=!1,this.hitSmokeMaterial.opacity=0,this.restoreHitAccent(),this.slowTime=0,this.shieldTime=0,this.shieldActivationTime=0,this.shieldBlockTime=0,this.turboTime=0,this.shieldMesh.visible=!1,this.shieldGroundMesh.visible=!1,this.shieldWaveMesh.visible=!1,this.item=null,this.finished=!1,this.finishTime=null,this.falling=!1,this.fallen=!1,this.verticalVelocity=0,this.fallY=0,this.fallPosition.copy(this.track.positionAt(this.u,this.lane,fn)),this.fallVelocity.set(0,0,0),this.wheelSpin=0,this.bodyRoll=0,this.bodyPitch=0,this.updateVisual(0)}updateVisual(t,e=!1){const n=this.turboTime>0&&this.speed>dn&&this.throttle>=0&&!this.handbrake&&!this.falling&&!this.fallen&&!this.finished?Math.min(1,this.turboTime/af):0,i=1+Math.sin(performance.now()*.045+this.id*1.7)*.12;this.turboFlameMaterial.opacity=.82*n,this.turboStreakMaterial.opacity=.58*n;for(const E of this.turboFlames)E.visible=n>0,E.scale.set(.34+n*.12,.34+n*.12,1);for(const E of this.turboStreaks)E.visible=n>0,E.scale.set(1,1,(.35+n*.65)*i);this.hitFlashTime=Math.max(0,this.hitFlashTime-t),this.hitSmokeTime=Math.max(0,this.hitSmokeTime-t),this.skidTime=Math.max(0,this.skidTime-t),this.shieldActivationTime=Math.max(0,this.shieldActivationTime-t),this.shieldBlockTime=Math.max(0,this.shieldBlockTime-t);const o=t===0||!this.visualSnapshotReady;for(;this.currentWheelSpin.length<this.wheels.length;)this.currentWheelSpin.push(0),this.previousWheelSpin.push(0);if(!o){this.previousGroupPosition.copy(this.currentGroupPosition),this.previousGroupQuaternion.copy(this.currentGroupQuaternion),this.previousBodyQuaternion.copy(this.currentBodyQuaternion);for(let E=0;E<this.wheels.length;E+=1)this.previousWheelSpin[E]=this.currentWheelSpin[E]}const r=this.track.positionAt(this.u,this.lane,fn),a=Math.max(0,Math.abs(this.lane)-Vt/2),c=bt.clamp(a/8,0,1),l=this.track.groundHeightAt(r.x,r.z)+fn,u=this.isPlayer&&a>0&&r.y-l>2.2?0:c;this.falling||this.fallen?(r.copy(this.fallPosition),r.y=this.fallY):r.y=bt.lerp(r.y,l,u),this.group.position.copy(r);const f=this.track.tangentAt(this.u),d=-Math.asin(bt.clamp(f.y,-1,1));this.group.rotation.order="YXZ",this.group.rotation.y=Math.atan2(f.x,f.z)-this.heading,(this.falling||this.fallen)&&this.fallVelocity.lengthSq()>.001&&(this.group.rotation.y=Math.atan2(this.fallVelocity.x,this.fallVelocity.z)),this.group.rotation.x=bt.lerp(d,0,c),this.group.rotation.z=0;const p=Math.min(Math.hypot(this.speed,this.w)/this.maxSpeed,1),v=1-Math.exp(-8*t),g=this.skidTime>0?this.skidDirection*.09*(this.skidTime/.9):0;this.bodyRoll=bt.lerp(this.bodyRoll,-this.steer*p*.09-bt.clamp(this.w,-12,12)*.004+g,v);const m=bt.clamp(-this.longitudinalAcceleration*.007,-.075,.1);this.bodyPitch=bt.lerp(this.bodyPitch,m-this.throttle*p*.006,v),this.bodyGroup&&(this.bodyGroup.rotation.z=this.bodyRoll,this.bodyGroup.rotation.x=this.bodyPitch,this.bodyGroup.rotation.y=0);const y=bt.clamp(this.steer,-1,1)*.35;this.steeringWheel&&this.steeringWheel.rotation.set(.18,0,y,"XYZ"),this.wheelSpin+=this.speed*t/.48;for(let E=0;E<this.wheels.length;E+=1){const S=this.wheels[E],_=S.userData.wheelRadius??.48,T=this.wheelSpin*(.48/_),b=this.frontWheels.includes(S)?-y:0;S.rotation.set(T,b,0,"YXZ"),this.currentWheelSpin[E]=T}this.contactShadow.visible=!this.falling,this.contactShadow.material.opacity=this.fallen?.28:.52;const x=this.shieldTime>0||this.shieldActivationTime>0;if(this.shieldMesh.visible=x,this.shieldGroundMesh.visible=x,this.shieldWaveMesh.visible=this.shieldBlockTime>0,x){const E=this.shieldActivationTime/.35,S=this.shieldTime>0&&this.shieldTime<=1,_=.5+.5*Math.sin(performance.now()*(S?.018:.008));this.shieldMaterial.uniforms.uTime.value=performance.now()*.001,this.shieldMaterial.uniforms.uReveal.value=1-E,this.shieldMaterial.uniforms.uOpacity.value=S?.1+_*.22:.34;const T=S?.22+_*.3:.62;this.shieldGroundMaterial.opacity=T}if(this.shieldWaveMesh.visible){const E=1-this.shieldBlockTime/.28,S=1.15+E*4.5;this.shieldWaveMesh.scale.set(S,S,1),this.shieldWaveMaterial.opacity=(1-E)*.95}if(this.hitFlashMesh.visible=this.hitFlashTime>0,this.hitFlashMesh.visible){const E=this.hitFlashTime/Uu;this.hitFlashMaterial.opacity=.68*E*E;const S=1+(1-E)*.45;this.hitFlashMesh.scale.set(2.8*S,2.1*S,1)}const M=this.hitSmokeTime>0||this.skidTime>0;if(this.hitSmokeMesh.visible=M,M){const E=.5+.5*Math.sin(performance.now()*.021+this.id);this.hitSmokeMaterial.opacity=.62+E*.18;const S=1.65+E*.35;this.hitSmokeMesh.scale.set(S,S*.82,1)}else this.hitSmokeMaterial.opacity=0;if(this.hitSmokeTime>0){const S=.48+(.5+.5*Math.sin(performance.now()*.017+this.id))*.18;for(const _ of this.hitAccentMaterials)_.material.color.copy(_.color).multiplyScalar(S)}else this.restoreHitAccent();if(this.currentGroupPosition.copy(this.group.position),this.currentGroupQuaternion.copy(this.group.quaternion),this.bodyGroup&&this.currentBodyQuaternion.copy(this.bodyGroup.quaternion),o&&!e){this.previousGroupPosition.copy(this.currentGroupPosition),this.previousGroupQuaternion.copy(this.currentGroupQuaternion),this.previousBodyQuaternion.copy(this.currentBodyQuaternion);for(let E=0;E<this.wheels.length;E+=1)this.previousWheelSpin[E]=this.currentWheelSpin[E]}this.visualSnapshotReady=!0}syncAfterCollision(){this.updateVisual(0,!0)}interpolateVisual(t){if(!this.visualSnapshotReady)return;const e=bt.clamp(t,0,1);this.group.position.lerpVectors(this.previousGroupPosition,this.currentGroupPosition,e),this.group.quaternion.slerpQuaternions(this.previousGroupQuaternion,this.currentGroupQuaternion,e),this.bodyGroup&&this.bodyGroup.quaternion.slerpQuaternions(this.previousBodyQuaternion,this.currentBodyQuaternion,e);const n=bt.clamp(this.steer,-1,1)*.35;this.steeringWheel&&this.steeringWheel.rotation.set(.18,0,n,"XYZ");for(let i=0;i<this.wheels.length;i+=1){const o=bt.lerp(this.previousWheelSpin[i],this.currentWheelSpin[i],e),r=this.wheels[i],a=this.frontWheels.includes(r)?-n:0;this.wheels[i].rotation.set(o,a,0,"YXZ")}}beginFall(){if(this.falling||this.fallen)return;const t=this.track.tangentAt(this.u),e=Math.sign(this.lane)||Math.sign(this.heading)||1,n=new A(-t.z,0,t.x).normalize().multiplyScalar(e);this.fallPosition.copy(this.track.positionAt(this.u,this.lane,fn)),this.fallY=this.fallPosition.y,this.getVelocity(this.fallVelocity),this.fallRecoveryTimer=this.isPlayer?this.track.map.id==="gory"?4:0:1.2;const i=Math.max(this.track.map.look.water?10:4,Math.abs(this.speed)*.3),o=this.fallVelocity.dot(n);o<i&&this.fallVelocity.addScaledVector(n,i-o);const r=new A(t.x,0,t.z).normalize();this.verticalVelocity=t.y*this.fallVelocity.dot(r),this.falling=!0,this.turboTime=0,this.speed=0,this.w=0,this.handbrake=!1,this.slipAngle=0,this.steeringRate=0,this.throttle=0,this.steer=0,this.steerTarget=0}recoverToTrack(){this.turboTime=0,this.falling=!1,this.fallen=!1,this.verticalVelocity=0,this.lane=0,this.heading=0,this.speed=0,this.w=0,this.gear=0,this.shiftTimer=0,this.slipAngle=0,this.handbrake=!1,this.handbrakeGrip=1,this.longitudinalAcceleration=0,this.surfaceGrip=1,this.throttle=0,this.reverseLocked=!1,this.steer=0,this.steerTarget=0,this.steeringRate=0,this.laneVelocity=0,this.impactVelocity.set(0,0,0),this.velocity.set(0,0,0),this.headingVelocity=0,this.collisionRecoveryTime=0,this.collisionLaneActive=!1,this.fallRecoveryTimer=0,this.skidTime=0,this.skidDirection=0,this.hitFlashTime=0,this.hitSmokeTime=0,this.hitFlashMesh.visible=!1,this.hitFlashMaterial.opacity=0,this.hitSmokeMesh.visible=!1,this.hitSmokeMaterial.opacity=0,this.restoreHitAccent(),this.fallVelocity.set(0,0,0),this.fallPosition.copy(this.track.positionAt(this.u,0,fn)),this.fallY=this.fallPosition.y,this.bodyRoll=0,this.bodyPitch=0,this.updateVisual(0)}createModel(t,e){this.frontWheels.length=0,this.wheels.length=0;const n=new Pe,i=new Zn({color:t,roughness:.28,metalness:.35,clearcoat:.65,clearcoatRoughness:.18}),o=new xt(t).multiplyScalar(.45),r=new St({color:o,roughness:.32,metalness:.35}),a=new St({color:1976635,roughness:.7}),c=new St({color:16317180,roughness:.3,metalness:.25}),l=new St({color:9741240,roughness:.24,metalness:.8}),h=new St({color:1120295,roughness:.88}),u=new St({color:16708551,emissive:16498468,emissiveIntensity:1.1}),f=new St({color:15680580,emissive:10033947,emissiveIntensity:.8}),d=new St({color:988970,roughness:.16,metalness:.65}),p=new St({color:14870768,roughness:.6}),v=new St({color:e%2===0?16317180:16639626,roughness:.5}),g=IM(e),m=(O,j,ot,gt)=>{const kt=j.clone().sub(O),tt=new lt(new we(ot,ot,kt.length(),8),gt);tt.position.copy(O).add(j).multiplyScalar(.5),tt.quaternion.setFromUnitVectors(new A(0,1,0),kt.normalize()),n.add(tt)},y=new lt(new te(1.65,.22,3),a);y.position.y=.43,n.add(y);const x=new lt(new te(1.25,.12,2.5),l);x.position.y=.29,n.add(x);const M=new bo;M.moveTo(-.72,-1.5),M.lineTo(.72,-1.5),M.lineTo(.96,-.45),M.lineTo(.68,1.25),M.quadraticCurveTo(0,1.75,-.68,1.25),M.lineTo(-.96,-.45),M.closePath();const E=new ks(M,{depth:.38,steps:1,bevelEnabled:!0,bevelThickness:.08,bevelSize:.08,bevelSegments:3});E.rotateX(Math.PI/2),E.translate(0,1,0);const S=new lt(E,i);n.add(S);const _=new lt(new $e(.58,16,10),i);_.scale.set(1,.45,1.35),_.position.set(0,.78,1.05),n.add(_);const T=new lt(new te(.22,.04,1.25),c);T.position.set(0,1.04,.65),T.rotation.x=-.08,n.add(T);const b=new lt(new $e(.58,20,12),i);b.scale.set(.72,.28,1.35),b.position.set(0,.98,.35),n.add(b);for(const O of[-1,1]){const j=new lt(new Al(.28,.95,5,10),i);j.rotation.x=Math.PI/2,j.position.set(O*.9,.68,-.1),n.add(j);const ot=new lt(new te(.05,.1,1.1),c);ot.position.set(O*1,.87,.05),n.add(ot);const gt=new lt(new te(.08,.24,.42),a);gt.position.set(O*.91,.76,.62),gt.rotation.y=O*.18,n.add(gt)}const w=new lt(new $e(.65,18,12),a);w.scale.set(1,.45,1.15),w.position.set(0,1.08,-.35),n.add(w);const R=new lt(new Tn(.58,.055,6,20),l);R.rotation.x=Math.PI/2,R.scale.z=1.15,R.position.set(0,1.18,-.35),n.add(R);const L=new lt(new we(.24,.31,.48,10),p);L.position.set(0,1.34,-.35),n.add(L),m(new A(-.23,1.48,-.25),new A(-.27,1.18,.25),.07,p),m(new A(.23,1.48,-.25),new A(.27,1.18,.25),.07,p);const D=new lt(new Tn(.25,.045,6,16),a);D.position.set(0,1.2,.28),n.add(D);const N=new lt(new $e(.38,18,14),i);N.position.set(0,1.76,-.28),N.scale.set(1,1.05,1),n.add(N);const k=new lt(new $e(.39,20,12),d);k.scale.set(.9,.38,.32),k.position.set(0,1.79,.25),k.rotation.x=-.12,n.add(k);const G=new lt(new $e(.395,16,8),new St({color:3718648,roughness:.12,metalness:.5,transparent:!0,opacity:.32}));G.scale.set(.72,.12,.2),G.position.set(0,1.86,.35),n.add(G);const $=new lt(new te(.08,.05,.52),c);$.position.set(0,2.14,-.28),n.add($);for(const O of[-1,1]){m(new A(O*.48,1.12,.35),new A(O*.65,1.28,.42),.025,l);const j=new lt(new te(.25,.12,.18),c);j.position.set(O*.65,1.28,.42),n.add(j)}const X=new lt(new te(2.15,.1,.45),r);X.position.set(0,.52,1.62),n.add(X);const it=new lt(new te(1.8,.04,.12),c);it.position.set(0,.59,1.65),n.add(it);const et=new lt(new te(2,.055,.28),i);et.position.set(0,.61,1.43),et.rotation.x=-.18,n.add(et);for(const O of[-1.08,1.08]){const j=new lt(new te(.08,.42,.55),c);j.position.set(O,.62,1.62),n.add(j)}for(const O of[-.62,.62]){const j=new lt(new te(.1,.65,.12),a);j.position.set(O,1.18,-1.35),n.add(j)}const ut=new lt(new te(1.95,.08,.48),i);ut.position.set(0,1.42,-1.42),ut.rotation.x=-.12,n.add(ut);const q=new lt(new te(1.45,.035,.14),c);q.position.set(0,1.49,-1.42),n.add(q);const nt=new lt(new te(2.05,.055,.3),r);nt.position.set(0,1.51,-1.58),nt.rotation.x=-.2,n.add(nt);for(const O of[-.98,.98]){const j=new lt(new te(.07,.32,.5),a);j.position.set(O,1.38,-1.42),n.add(j)}const B=new lt(new te(1.3,.16,.45),a);B.position.set(0,.42,-1.55),n.add(B);for(const O of[-.45,0,.45]){const j=new lt(new te(.06,.28,.5),l);j.position.set(O,.42,-1.58),n.add(j)}for(const O of[-1,1])for(const j of[-1,1])m(new A(O*.55,.48,j*.75),new A(O*.98,.48,j),.045,l),m(new A(O*.55,.32,j*.75),new A(O*.98,.38,j),.035,a);for(const O of[-1.15,1.15])for(const j of[-1.05,1.05]){const ot=new Pe;ot.position.set(O,.48,j),ot.rotation.order="YXZ";const gt=new lt(new we(.48,.48,.38,20),h);gt.rotation.z=Math.PI/2,ot.add(gt);const kt=new lt(new Tn(.39,.075,6,20),h);kt.rotation.y=Math.PI/2,ot.add(kt);const tt=new lt(new we(.27,.27,.4,16),l);tt.rotation.z=Math.PI/2,ot.add(tt);const pt=new lt(new we(.22,.22,.41,16),a);pt.rotation.z=Math.PI/2,ot.add(pt);const F=new lt(new we(.1,.1,.44,8),c);F.rotation.z=Math.PI/2,ot.add(F);for(let It=0;It<5;It+=1){const ft=new lt(new te(.06,.42,.065),l);ft.rotation.x=It/5*Math.PI*2,ot.add(ft)}n.add(ot),this.wheels.push(ot),j>0&&this.frontWheels.push(ot)}for(const O of[-.48,.48]){const j=new lt(new te(.28,.14,.08),u);j.position.set(O,.76,1.78),n.add(j);const ot=new lt(new te(.32,.12,.07),f);ot.position.set(O,.72,-1.66),n.add(ot)}const Y=new lt(new te(.52,.26,.05),v);Y.position.set(0,.68,1.84),n.add(Y);const U=new lt(new _e(.46,.22),new Ae({map:g}));U.position.set(0,.68,1.87),n.add(U);for(const O of[-.35,.35]){const j=new lt(new we(.09,.12,.35,10),l);j.rotation.x=Math.PI/2,j.position.set(O,.48,-1.68),n.add(j)}return n.traverse(O=>{O instanceof lt&&(O.castShadow=!0,O.receiveShadow=!0)}),n}}const kl=["left","right","gas","brake","handbrake"],LM=[...kl,"item","pause","restart","recovery"],yr=12;function Ou(s){const t=document.querySelector(s);if(!t)throw new Error(`Brak elementu ${s}`);return t}function oo(s){return kl.includes(s)}function Bu(s){return s==="left"||s==="right"?"steering":"pedals"}class DM{constructor(t){C(this,"root");C(this,"rotateScreen");C(this,"capable");C(this,"buttons",new Map);C(this,"pointers",new Map);C(this,"held",new Map);C(this,"portrait",null);C(this,"garage",!1);C(this,"releaseAll",()=>{var t;for(const e of[...this.pointers.keys()])this.releasePointer(e);for(const e of kl){const n=this.held.get(e);n&&n.size>0&&(n.clear(),this.callbacks.onHoldChange(e,!1)),(t=this.buttons.get(e))==null||t.classList.remove("active")}});C(this,"onRootPointerDown",t=>{if(t.pointerType==="mouse"&&t.button!==0||t.target instanceof Element&&t.target.closest('input[type="range"]')||t.target instanceof Element&&t.target.closest("[data-audio-toggle]"))return;const e=t.target instanceof Element?t.target.closest("[data-touch-action]"):null,n=e==null?void 0:e.dataset.touchAction;if(n&&!oo(n))return;const i=n&&oo(n)?[Bu(n)]:["steering","pedals"],o=this.findHoldCandidate(t.clientX,t.clientY,i);o&&this.onPointerDown(t,o.action,o.button)});C(this,"onPointerMove",t=>{const e=this.pointers.get(t.pointerId);if(!e)return;t.preventDefault();const n=this.findHoldCandidate(t.clientX,t.clientY,[e.group]);this.setPointerAction(e,(n==null?void 0:n.action)??null,(n==null?void 0:n.button)??e.button)});C(this,"onPointerEnd",t=>{this.pointers.has(t.pointerId)&&(t.preventDefault(),this.releasePointer(t.pointerId))});C(this,"onVisibilityChange",()=>{document.hidden&&this.releaseAll()});C(this,"preventDefault",t=>{t.type==="touchmove"&&t.target instanceof Element&&t.target.closest('input[type="range"]')||t.preventDefault()});C(this,"refreshOrientation",()=>{if(!this.capable)return;const t=window.innerHeight>window.innerWidth;this.portrait!==t&&(this.portrait=t,document.documentElement.classList.toggle("touch-portrait",t),this.root.classList.toggle("hidden",!this.capable||this.garage||t),this.rotateScreen.classList.toggle("hidden",!t),t&&this.releaseAll(),this.callbacks.onPortraitChange(t))});if(this.callbacks=t,this.root=Ou("#touch-controls"),this.rotateScreen=Ou("#rotate-screen"),this.capable=navigator.maxTouchPoints>0||window.matchMedia("(pointer: coarse)").matches||window.matchMedia("(any-pointer: coarse)").matches,document.documentElement.classList.toggle("touch-capable",this.capable),this.capable){for(const e of document.querySelectorAll("[data-touch-action]")){const n=e.dataset.touchAction;LM.includes(n)&&(this.buttons.set(n,e),oo(n)&&this.held.set(n,new Set))}this.bindEvents()}this.refreshOrientation()}isHeld(t){var e;return(((e=this.held.get(t))==null?void 0:e.size)??0)>0}setRecoveryVisible(t){var e;(e=this.buttons.get("recovery"))==null||e.classList.toggle("hidden",!t)}setRaceControlsVisible(t){var e;for(const n of[".touch-steering",".touch-pedals",".touch-item"])(e=this.root.querySelector(n))==null||e.classList.toggle("hidden",!t)}setGarageMode(t){this.garage=t,this.root.classList.toggle("hidden",!this.capable||t||this.portrait===!0)}bindEvents(){var t;for(const[e,n]of this.buttons)oo(e)||n.addEventListener("pointerdown",i=>{this.onPointerDown(i,e,n)}),n.addEventListener("lostpointercapture",i=>{const o=this.pointers.get(i.pointerId);(o==null?void 0:o.captureButton)===n&&this.releasePointer(i.pointerId)});window.addEventListener("pointerdown",this.onRootPointerDown,{capture:!0}),window.addEventListener("pointermove",this.onPointerMove,{passive:!1}),window.addEventListener("pointerup",this.onPointerEnd),window.addEventListener("pointercancel",this.onPointerEnd),window.addEventListener("blur",this.releaseAll),window.addEventListener("pagehide",this.releaseAll),window.addEventListener("resize",this.refreshOrientation),window.addEventListener("orientationchange",this.refreshOrientation),(t=window.visualViewport)==null||t.addEventListener("resize",this.refreshOrientation),document.addEventListener("visibilitychange",this.onVisibilityChange),document.addEventListener("gesturestart",this.preventDefault),document.addEventListener("gesturechange",this.preventDefault),document.addEventListener("gestureend",this.preventDefault),document.addEventListener("dblclick",this.preventDefault),document.addEventListener("touchmove",this.preventDefault,{passive:!1}),document.addEventListener("contextmenu",this.preventDefault)}findHoldCandidate(t,e,n){const o=n.flatMap(a=>a==="steering"?["left","right"]:["gas","brake","handbrake"]).flatMap(a=>{const c=this.buttons.get(a);if(!c||c.classList.contains("hidden"))return[];const l=c.getBoundingClientRect();if(l.width===0||l.height===0)return[];const h={left:l.left-yr,right:l.right+yr,top:l.top-yr,bottom:l.bottom+yr};if(!(t>=h.left&&t<=h.right&&e>=h.top&&e<=h.bottom))return[];const f=t>=l.left&&t<=l.right&&e>=l.top&&e<=l.bottom,d=Math.hypot(t-(l.left+l.right)/2,e-(l.top+l.bottom)/2);return[{action:a,button:c,insideVisible:f,distance:d}]});o.sort((a,c)=>Number(c.insideVisible)-Number(a.insideVisible)||a.distance-c.distance);const r=o[0];return r?{action:r.action,button:r.button}:null}onPointerDown(t,e,n){if(t.pointerType==="mouse"&&t.button!==0)return;if(t.preventDefault(),t.stopPropagation(),!oo(e)){this.callbacks.onAction(e);return}this.releasePointer(t.pointerId);const i={id:t.pointerId,group:Bu(e),action:null,button:n,captureButton:n};this.pointers.set(t.pointerId,i),this.setPointerAction(i,e,n);try{n.setPointerCapture(t.pointerId)}catch{}}setPointerAction(t,e,n){t.action===e&&t.button===n||(t.action&&this.removeHeld(t,t.action),t.action=e,t.button=n,e&&this.addHeld(t,e,n))}addHeld(t,e,n){const i=this.held.get(e);i&&(i.size===0&&this.callbacks.onHoldChange(e,!0),i.add(t.id),n.classList.add("active"))}removeHeld(t,e){const n=this.held.get(e);n==null||n.delete(t.id),(n==null?void 0:n.size)===0&&this.callbacks.onHoldChange(e,!1),this.updateButton(t.button,e)}releasePointer(t){const e=this.pointers.get(t);if(e){this.pointers.delete(t),e.action&&this.removeHeld(e,e.action);try{e.captureButton.hasPointerCapture(t)&&e.captureButton.releasePointerCapture(t)}catch{}}}updateButton(t,e){var n;t.classList.toggle("active",(((n=this.held.get(e))==null?void 0:n.size)??0)>0)}}const cf={"Światło, niebo i odbicia…":13,"Siatka i promienie trasy…":44,"Teren i podłoże…":150,"Nawierzchnia asfaltu…":42,"Krawężniki i pobocza…":26,"Szczegóły toru…":31,"Zabudowa i znaki…":31,"Podpory mostu…":38,"Drzewa i krzewy…":85,"Trawa i roślinność…":197,"Kamienie i kwiaty…":18,"Góry i horyzont…":894,"Chmury…":22,"Światła i cienie…":34,"Odbicia otoczenia…":119,"Postprocessing i bloomy…":31,"Samochód gracza…":63,"Samochód Czerwony…":33,"Samochód Zielony…":51,"Samochód Żółty…":49,"Odbicia aut i skrzynki…":37,"Sterowanie i interfejs…":33,"Przygotowuję impulsy wydechu…":180,"Wczytuję tekstury GPU…":34,"Kompiluję shadery sceny…":60,"Efekty i światła: 1/4…":58,"Efekty i światła: 2/4…":58,"Efekty i światła: 3/4…":58,"Efekty i światła: 4/4…":58,"Rozgrzewam postprocessing i efekty…":150,"Allokuję bufory GPU…":34,"Gotowe i zniknięcie…":516},tl={"Światło, niebo i odbicia…":53,"Siatka i promienie trasy…":37,"Teren i podłoże…":798,"Nawierzchnia asfaltu…":177,"Krawężniki i pobocza…":74,"Szczegóły toru…":97,"Zabudowa i znaki…":68,"Podpory mostu…":62,"Drzewa i krzewy…":333,"Trawa i roślinność…":1161,"Kamienie i kwiaty…":24,"Góry i horyzont…":5263,"Chmury…":23,"Światła i cienie…":34,"Odbicia otoczenia…":213,"Postprocessing i bloomy…":36,"Samochód gracza…":282,"Samochód Czerwony…":199,"Samochód Zielony…":193,"Samochód Żółty…":200,"Odbicia aut i skrzynki…":26,"Sterowanie i interfejs…":53,"Przygotowuję impulsy wydechu…":300,"Wczytuję tekstury GPU…":31,"Kompiluję shadery sceny…":105,"Efekty i światła: 1/4…":125,"Efekty i światła: 2/4…":125,"Efekty i światła: 3/4…":125,"Efekty i światła: 4/4…":125,"Rozgrzewam postprocessing i efekty…":132,"Allokuję bufory GPU…":16,"Gotowe i zniknięcie…":498},ku=100,Za=.08,zM=.995;function Gu(s,t,e){return Math.max(t,Math.min(e,s))}function NM(){const s=/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent),t=window.matchMedia("(pointer: coarse)").matches;return s||t?tl:cf}function UM(){return new Promise(s=>{requestAnimationFrame(()=>requestAnimationFrame(()=>s()))})}function FM(){return window.__turboLoader??null}class OM{constructor(t){C(this,"stageTimes",NM());C(this,"loadingStartedAt",performance.now());C(this,"totalPlanned",Object.values(cf).reduce((t,e)=>t+e,0));C(this,"currentLabel",null);C(this,"stageStartedAt",0);C(this,"completedActual",0);C(this,"completedPlanned",0);C(this,"lastValue",Za);C(this,"lastLabel","");C(this,"displayLabel","");C(this,"running",!0);C(this,"frame",0);C(this,"tick",()=>{this.running&&(this.render(),this.frame=requestAnimationFrame(this.tick))});this.loader=t,this.stageTimes===tl&&(this.totalPlanned=Object.values(tl).reduce((e,n)=>e+n,0)),this.frame=requestAnimationFrame(this.tick)}planned(t){return this.stageTimes[t]??ku}render(){var f;if(!this.currentLabel)return;const t=performance.now(),e=Math.max(0,t-this.loadingStartedAt),n=Math.max(0,t-this.stageStartedAt),i=this.planned(this.currentLabel),o=Math.max(0,this.totalPlanned-this.completedPlanned),r=Math.max(0,o-i),a=this.completedPlanned>0?Gu(this.completedActual/this.completedPlanned,.25,8):1,c=Math.max(0,i*a-n),l=e+c+r*a,h=l>0?Gu(e/l,0,1):0,u=Math.min(zM,Za+(1-Za)*h);(u>this.lastValue+1e-4||this.lastLabel!==this.currentLabel)&&(this.lastValue=Math.max(this.lastValue,u),this.lastLabel=this.currentLabel,(f=this.loader)==null||f.update(this.lastValue,this.displayLabel||this.currentLabel))}async step(t,e=t){var i;const n=performance.now();t!==this.currentLabel&&(this.currentLabel&&(this.completedActual+=Math.max(0,n-this.stageStartedAt),this.completedPlanned+=this.planned(this.currentLabel)),t in this.stageTimes||(this.totalPlanned+=ku),this.currentLabel=t,this.displayLabel=e,this.stageStartedAt=n,this.lastLabel="",(i=this.loader)==null||i.update(this.lastValue,e)),this.render(),await UM()}stop(){this.running=!1,cancelAnimationFrame(this.frame)}finish(){var t;this.stop(),this.currentLabel=null,this.lastValue=1,(t=this.loader)==null||t.update(1,"Gotowe. Za chwilę start!")}}function BM(s,t){const e=new Set;t.environment instanceof Le&&e.add(t.environment),t.background instanceof Le&&e.add(t.background),t.traverse(n=>{const i="material"in n?Array.isArray(n.material)?n.material:[n.material]:[];for(const o of i)if(o)for(const r of Object.values(o))r instanceof Le&&e.add(r)});for(const n of e)s.initTexture(n)}const Cs=24e3,In=[1600,4e3,7200],Yr=[54,86.4,118.8,151.2],Ka=[1500,5e3,5700,6200,6500],Vu=16,Hu=.17,kM=["L","P","P","L","P","L","L","P"];function Ce(s,t,e){return Math.max(t,Math.min(e,s))}function ei(){var s;return((s=globalThis.performance)==null?void 0:s.now())??Date.now()}function el(){return new Promise(s=>setTimeout(s,0))}function lf(s){let t=s|0;return()=>(t=Math.imul(t,1664525)+1013904223|0,(t>>>0)/4294967296)}function hf(s){return Math.cbrt(Ce(s,.1,4))}function nl(s,t=1){const e=Math.abs(s),n=hf(t),i=Yr.findIndex(o=>e<=o*n);return i<0?Yr.length:i}function Wu(s,t,e=1){const n=Math.abs(s),i=hf(e),o=Ce(Math.round(t??nl(n,e)),0,4),r=o===0?0:Yr[o-1]*i;if(o>0&&n<r)return Ka[o]*Math.max(.3,n/r);if(o<4){const l=Yr[o]*i,h=Ce((n-r)/Math.max(1,l-r),0,1);return Ka[o]+(8400-Ka[o])*h}const a=180*i;return a<=180?6500+1500*Ce((n-r)/Math.max(1,a-r),0,1):n<=180?6500+1500*Ce((n-r)/Math.max(1,180-r),0,1):8e3+400*Ce((n-180)/Math.max(1,a-180),0,1)}async function GM(s,t){const e=Math.round(Cs*120/s),n=e*Vu,i=new Float32Array(n),o=lf(t),r=[],a=e/8;for(let d=0;d<Vu;d+=1)for(let p=0;p<8;p+=1){const v=kM[p],g=(v==="P"?.55:1)*(.94+o()*.12),m=(o()*2-1)*a*.01/Cs,y=v==="P"?.0012*Math.min(1,3e3/s):0;r.push({start:Math.round((d*8+p)*a+(y+m)*Cs),amplitude:g})}const c=Math.max(3,Math.min(60,Math.floor(a*.55))),l=ei();for(let d=0;d<r.length;d+=1){const p=r[d];for(let v=0;v<c;v+=1){const g=v/(c-1),m=Math.sin(Math.PI*Math.pow(g,.6))*(1-g),y=(p.start+v)%n;i[y]+=p.amplitude*m}d%16===15&&ei()-l>12&&await el()}let h=0;for(let d=0;d<n;d+=1)h+=i[d];h/=n;let u=0;for(let d=0;d<n;d+=1)i[d]-=h,u=Math.max(u,Math.abs(i[d]));const f=u>1e-5?.9/u:1;for(let d=0;d<n;d+=1)i[d]*=f;return await el(),i}async function VM(){const s=ei(),t=[];for(let e=0;e<In.length;e+=1)t.push(await GM(In[e],20903+e*997));return ei()-s,t}let Ja=null,Mr=null;function uf(){return Ja?Promise.resolve(Ja):(Mr||(Mr=VM().then(s=>(Ja=s,s)).catch(s=>{throw Mr=null,s})),Mr)}async function HM(s){return(await uf()).map(e=>{const n=s.createBuffer(1,e.length,Cs);return n.getChannelData(0).set(e),n})}const ia=["huk","trzask","strzal","podwojny","seria","bulgot"];ia.length*3;async function jr(s){ei()-s.started>12&&(await el(),s.started=ei())}async function zi(s,t,e,n,i,[o,r,a],c,l=.0018,h){const u=i.map(()=>c()*.6);let f=0;const d=Math.round(e*t);for(let p=0;d+p<s.length;p+=1){const v=p/t;let g=0;for(let y=0;y<i.length;y+=1)g+=i[y][1]*Math.sin(2*Math.PI*i[y][0]*v+u[y])*Math.exp(-i[y][2]*v);const m=c()*2-1;if(f+=a*(m-f),g+=o*f*Math.exp(-r*v),s[d+p]+=n*g*Math.min(1,v/l),v>.25)break;(p&2047)===2047&&await jr(h)}}async function WM(s,t,e,n={started:ei()}){const i=lf(1009*(ia.indexOf(s)+1)+7919*t),o=[.84,1,1.19][t],r={huk:.24,trzask:.07,strzal:.12,podwojny:.16,seria:.2,bulgot:.26}[s],a=new Float32Array(Math.round(r*e));let c=1.6;if(s==="huk"&&(await zi(a,e,0,1,[[72*o,1.1,20],[138*o,1.2,26],[255*o,.9,42],[520*o,.5,80],[1300*o,.35,150]],[2.4,55,.28],i,.0018,n),c=2.4),s==="trzask"&&(await zi(a,e,0,1,[[620*o,.5,170],[1500*o,.9,230],[3100*o,.8,290]],[1.6,190,.8],i,6e-4,n),c=1.8),s==="strzal"&&await zi(a,e,0,1,[[95*o,.35,45],[285*o,1,72],[470*o,.85,90],[1050*o,.62,130],[2300*o,.4,190]],[1.5,130,.35],i,.0018,n),s==="podwojny"){const u=.026+.009*t;await zi(a,e,0,.75,[[330*o,.9,95],[800*o,.8,130],[2100*o,.5,200]],[1.2,150,.5],i,.001,n),await zi(a,e,u,1,[[120*o,.7,38],[260*o,1,62],[610*o,.7,105],[1700*o,.4,170]],[1.8,100,.35],i,.0018,n)}if(s==="seria"){let u=0;const f=5+t;for(let d=0;d<f;d+=1){const p=1.15-.09*d+i()*.2;await zi(a,e,u,(.55+i()*.45)*(1-.09*d),[[240*o*p,.8,120],[560*o*p,.9,150],[1450*o*p,.6,210]],[1.3,190,.5],i,8e-4,n),u+=.013+i()*.014}}if(s==="bulgot"){let u=0;for(let f=0;f<4+t;f+=1)await zi(a,e,u,.6+i()*.4,[[88*o,1,36],[176*o,.9,46],[340*o*(.9+i()*.2),.6,75]],[.9,75,.16],i,.003,n),u+=.03+i()*.024;c=1.3}let l=0;for(let u=0;u<a.length;u+=1)a[u]=Math.tanh(c*a[u]),l=Math.max(l,Math.abs(a[u])),(u&2047)===2047&&await jr(n);const h=Math.round(.02*e);for(let u=0;u<a.length;u+=1)a[u]=a[u]/l*(u>=a.length-h?(a.length-1-u)/(h-1):1),(u&2047)===2047&&await jr(n);return a}function Xu(s,t={rodzaj:"",uklad:-1}){const e=[["huk","trzask","trzask"],["trzask","huk"],["seria","huk"],["podwojny","bulgot"],["strzal","trzask","seria"],["huk","bulgot"],["podwojny","trzask","strzal"],["seria","trzask","podwojny"],["strzal","huk","trzask","trzask"]];let n;do n=Math.floor(s()*e.length);while(n===t.uklad||e[n][0]===t.rodzaj);t.uklad=n,t.rodzaj=e[n][0];const i={huk:1,trzask:.72,strzal:.85,podwojny:.9,seria:.78,bulgot:.7};let o=.07+s()*.045;return e[n].map((r,a)=>{const c={t:o,rodzaj:r,k:Math.floor(s()*3),tempo:.86+s()*.3,g:i[r]*10**((-s()*4-(a?1.5:0))/20),pan:(s()<.5?-1:1)*(.12+s()*.28)};return o+=.03+s()*s()*.12+(r==="huk"?.03:0),c})}let Qa=null,_r=null;async function XM(){const s=ei(),t={started:s},e=[];for(const n of ia)for(let i=0;i<3;i+=1)e.push(await WM(n,i,Cs,t)),await jr(t);return ei()-s,e}function df(){return Qa?Promise.resolve(Qa):(_r||(_r=XM().then(s=>(Qa=s,s)).catch(s=>{throw _r=null,s})),_r)}async function qM(s){return(await df()).map(e=>{const n=s.createBuffer(1,e.length,Cs);return n.getChannelData(0).set(e),n})}function qu(s){if(s<=In[0])return[1,0,0];if(s>=In[2])return[0,0,1];for(let t=0;t<In.length-1;t+=1){const e=In[t],n=In[t+1];if(s<=n){const i=Ce((s-e)/(n-e),0,1),o=[0,0,0];return o[t]=Math.cos(i*Math.PI/2),o[t+1]=Math.sin(i*Math.PI/2),o}}return[0,0,1]}function Yu(s){var e;const t=s;return((e=t.createStereoPanner)==null?void 0:e.call(t))??null}function YM(){const s=new Float32Array(2048),t=Math.tanh(.25);for(let e=0;e<s.length;e+=1){const n=e/(s.length-1)*2-1;s[e]=Math.tanh(2.2*n+.25)-t}return s}const wr=new Set,Sr=new Set;class tc{constructor(t,e,n,i,o,r,a=[]){C(this,"sources",[]);C(this,"input");C(this,"driveGain");C(this,"voiceGain");C(this,"lowpass");C(this,"presence");C(this,"highshelf");C(this,"panner");C(this,"shotBus");C(this,"shotSources",new Set);C(this,"rpm",1500);C(this,"shiftUntil",-1);C(this,"revMatch",null);C(this,"shotSpatialScale",1);this.context=t,this.noiseBuffer=i,this.variant=o,this.exhaustBuffers=a;const c=t.currentTime;this.input=t.createGain(),this.input.gain.value=1,this.voiceGain=t.createGain(),this.voiceGain.gain.setValueAtTime(0,c);let l=this.input;const h=[[110,1,8],[230,1.1,3],[900,.9,5]];for(const[v,g,m]of h){const y=t.createBiquadFilter();y.type="peaking",y.frequency.value=v+o*2,y.Q.value=g,y.gain.value=m,l.connect(y),l=y}this.driveGain=t.createGain(),this.driveGain.gain.value=.35,l.connect(this.driveGain);const u=t.createWaveShaper();u.curve=YM(),u.oversample="4x",this.driveGain.connect(u),this.lowpass=t.createBiquadFilter(),this.lowpass.type="lowpass",this.lowpass.Q.value=.6,this.lowpass.frequency.value=781,u.connect(this.lowpass);const f=t.createBiquadFilter();f.type="highpass",f.frequency.value=45,f.Q.value=.7,this.lowpass.connect(f),this.presence=t.createBiquadFilter(),this.presence.type="peaking",this.presence.frequency.value=1500,this.presence.Q.value=.8,this.presence.gain.value=0,f.connect(this.presence),this.highshelf=t.createBiquadFilter(),this.highshelf.type="highshelf",this.highshelf.frequency.value=2200,this.highshelf.gain.value=0,this.presence.connect(this.highshelf);const d=t.createBiquadFilter();d.type="lowshelf",d.frequency.value=180,d.gain.value=5,this.highshelf.connect(d),d.connect(this.voiceGain),this.panner=r?Yu(t):null,this.shotBus=t.createGain(),this.shotBus.gain.value=1,this.panner?(this.voiceGain.connect(this.panner),this.shotBus.connect(this.panner),this.panner.connect(e)):(this.voiceGain.connect(e),this.shotBus.connect(e));const p=[0,.137,.271];for(let v=0;v<In.length;v+=1){const g=n[v];if(!g)continue;const m=t.createBufferSource(),y=t.createGain();m.buffer=g,m.loop=!0,m.playbackRate.value=1,y.gain.setValueAtTime(0,c),m.connect(y),y.connect(this.input),m.start(c,p[v]%g.duration),this.sources.push({source:m,gain:y,layer:v})}}loadValues(t,e=this.rpm){const n=Ce(e/8e3,0,1);return{drive:.35+3.2*t,lowpass:500+900*n+t*(2500+4e3*n),presence:9*t,highshelf:(11-4*n)*t}}applyLoad(t,e,n){const i=this.loadValues(t),o=(r,a)=>{n?(r.cancelScheduledValues(e),r.setValueAtTime(a,e)):r.setTargetAtTime(a,e,.015)};o(this.driveGain.gain,i.drive),o(this.lowpass.frequency,i.lowpass),o(this.presence.gain,i.presence),o(this.highshelf.gain,i.highshelf)}cancelParam(t,e){const n=t;n.cancelAndHoldAtTime?n.cancelAndHoldAtTime(e):(t.cancelScheduledValues(e),t.setValueAtTime(t.value,e))}cancelScheduledShots(t=this.context.currentTime){for(const e of this.shotSources){wr.delete(e),Sr.delete(e),this.cancelParam(e.gain.gain,t),e.gain.gain.linearRampToValueAtTime(0,t+.01);try{e.source.stop(t+.01)}catch{}}this.shotSources.clear()}cancelDownshiftPlan(t=this.context.currentTime){if(this.cancelScheduledShots(t),!!this.revMatch){for(const{source:e,gain:n}of this.sources)this.cancelParam(e.playbackRate,t),this.cancelParam(n.gain,t);for(const e of[this.driveGain.gain,this.lowpass.frequency,this.presence.gain,this.highshelf.gain,this.voiceGain.gain])this.cancelParam(e,t);this.revMatch=null}}cancelScheduled(){this.cancelDownshiftPlan(),this.shiftUntil=-1}revMatchRpm(t,e){const n=Math.max(0,e-t.start);if(n<.055){const i=n/.055,o=i*i*(3-2*i);return t.oldRpm+(t.newRpm*1.07-t.oldRpm)*o}if(n<.155){const i=1-(n-.055)/.1;return t.newRpm+t.newRpm*.07*i}return t.newRpm}revMatchLoad(t,e){const n=Math.max(0,t-e);return n<.03?.95*n/.03:n<.085?.95:n<.155?.95*(1-(n-.085)/.07):0}scheduleLinear(t,e,n){if(e.length!==0){this.cancelParam(t,n),t.setValueAtTime(e[0][1],n+e[0][0]);for(let i=1;i<e.length;i+=1)t.linearRampToValueAtTime(e[i][1],n+e[i][0])}}scheduleRevMatch(t){const n=Math.round((t.until-t.start)/.005),i=[],o=[],r=[];for(let f=0;f<=n;f+=1){const d=Math.min(t.until-t.start,f*.005),p=t.start+d;i.push(d),o.push(this.revMatchRpm(t,p)),r.push(this.revMatchLoad(p,t.start))}for(const{source:f,gain:d,layer:p}of this.sources){const v=[],g=[];for(let m=0;m<i.length;m+=1){const y=o[m];v.push([i[m],Ce(y*t.pitchScale/In[p],.6,1.6)]),g.push([i[m],qu(y)[p]])}this.scheduleLinear(f.playbackRate,v,t.start),this.scheduleLinear(d.gain,g,t.start)}const a=[],c=[],l=[],h=[],u=[];for(let f=0;f<i.length;f+=1){const d=o[f],p=r[f],v=this.loadValues(p,d);a.push([i[f],v.drive]),c.push([i[f],v.lowpass]),l.push([i[f],v.presence]),h.push([i[f],v.highshelf]);const g=i[f]<.2?1.22:t.braking?.82:1;u.push([i[f],t.gain*g])}this.scheduleLinear(this.driveGain.gain,a,t.start),this.scheduleLinear(this.lowpass.frequency,c,t.start),this.scheduleLinear(this.presence.gain,l,t.start),this.scheduleLinear(this.highshelf.gain,h,t.start),this.scheduleLinear(this.voiceGain.gain,u,t.start)}playShot(t,e,n,i=!1){if(this.exhaustBuffers.length===0||this.shotSpatialScale<=0||wr.size>=8||i&&Sr.size>=4)return;const o=ia.indexOf(n.rodzaj)*3+n.k,r=this.exhaustBuffers[o];if(!r)return;const a=this.context.createBufferSource(),c=this.context.createGain(),l=n.tempo;a.buffer=r,a.playbackRate.setValueAtTime(l,t),c.gain.setValueAtTime(0,this.context.currentTime),c.gain.setValueAtTime(e*.56*this.shotSpatialScale,t),a.connect(c);const h=this.panner?Yu(this.context):null;h?(h.pan.setValueAtTime(Ce(n.pan,-1,1),t),c.connect(h),h.connect(this.shotBus)):c.connect(this.shotBus);const u={source:a,gain:c,panner:h,crack:i};wr.add(u),i&&Sr.add(u),this.shotSources.add(u),a.addEventListener("ended",()=>{wr.delete(u),Sr.delete(u),this.shotSources.delete(u),h==null||h.disconnect()},{once:!0}),a.start(t),a.stop(t+r.duration/l+.01)}scheduleShots(t,e){for(const n of e)this.playShot(t+n.t,n.g,n)}downshift(t,e,n,i,o=[]){this.cancelDownshiftPlan(t),this.shiftUntil=-1;const r=Ce(i.load??(i.handbrake?i.throttle>0?.5:0:i.throttle),0,1.12),a={start:t,until:t+.2,oldRpm:Ce(e,0,8400),newRpm:Ce(n,0,8400),pitchScale:i.pitchScale,gain:i.gain*Hu*(1+this.variant*.025)*(.62+.03*r),braking:i.braking};this.revMatch=a,this.rpm=a.newRpm,this.shotSpatialScale=Ce(i.gain/.32,0,4),this.scheduleRevMatch(a),o.length>0&&this.scheduleShots(t,o)}exhaustCrack(t,e){this.playShot(t,e.g,e,!0)}currentRpm(t=this.context.currentTime){return this.revMatch&&t<this.revMatch.until?this.revMatchRpm(this.revMatch,t):this.rpm}isRevMatching(t=this.context.currentTime){return!!(this.revMatch&&t<this.revMatch.until)}setShift(t,e,n){this.cancelDownshiftPlan(t),this.rpm=Ce(n,0,8400),this.shiftUntil=t+.2;const i=(o,r)=>{o.cancelScheduledValues(t),o.setValueAtTime(r(e),t),o.linearRampToValueAtTime(r(.1),t+.08),o.linearRampToValueAtTime(r(1.12),t+.2)};i(this.driveGain.gain,o=>this.loadValues(o).drive),i(this.lowpass.frequency,o=>this.loadValues(o).lowpass),i(this.presence.gain,o=>this.loadValues(o).presence),i(this.highshelf.gain,o=>this.loadValues(o).highshelf)}setState(t,e=!1,n=this.context.currentTime){var u,f;const i=e?.001:.015,o=Ce(t.load??(t.handbrake?t.throttle>0?.5:0:t.throttle),0,1.12);if(this.shotSpatialScale=Ce(t.gain/.32,0,4),(t.throttle>=.1||t.gain<=0)&&this.cancelScheduledShots(n),e&&this.cancelDownshiftPlan(n),this.revMatch&&n<this.revMatch.until)if(t.throttle>=.1||t.gain<=0)this.cancelDownshiftPlan(n);else{this.rpm=this.revMatchRpm(this.revMatch,n),(u=this.panner)==null||u.pan.setTargetAtTime(Ce(t.pan,-1,1),n,.06);return}else this.revMatch&&(this.revMatch=null);this.rpm=Ce(t.rpm,0,8400);const r=qu(this.rpm),a=(d,p)=>{e?(d.cancelScheduledValues(n),d.setValueAtTime(p,n)):d.setTargetAtTime(p,n,i)};(e||n>=this.shiftUntil)&&this.applyLoad(o,n,e);const c=this.rpm*t.pitchScale;for(const{source:d,gain:p,layer:v}of this.sources)a(d.playbackRate,Ce(c/In[v],.6,1.6)),a(p.gain,r[v]);const l=1+this.variant*.025,h=.62+.03*o;a(this.voiceGain.gain,t.gain*Hu*l*h*(t.braking?.82:1)),(f=this.panner)==null||f.pan.setTargetAtTime(Ce(t.pan,-1,1),n,.06)}dispose(){const t=this.context.currentTime;this.cancelScheduledShots(t),this.voiceGain.gain.setTargetAtTime(0,t,.01);for(const{source:e}of this.sources)try{e.stop(t+.04)}catch{}}}const jM=1.02,$M=130,ff=60/$M/4,ZM=36,Ur=ZM*16;function Ue(s,t,e){return Math.max(t,Math.min(e,s))}function KM(s,t=1){const e=Math.max(1,Math.floor(s.sampleRate*t)),n=s.createBuffer(1,e,s.sampleRate),i=n.getChannelData(0);let o=20903;for(let r=0;r<e;r+=1)o=Math.imul(o,1664525)+1013904223|0,i[r]=(o>>>0)/4294967296*2-1;return n}function Gl(s){var e;const t=s;return((e=t.createStereoPanner)==null?void 0:e.call(t))??null}function Fi(s,t,e){const n=s.createOscillator(),i=s.createGain(),o=Math.min(e.attack??.005,e.duration*.4),r=Math.min(e.release??.06,e.duration*.6);n.type=e.type??"sine",n.frequency.setValueAtTime(Math.max(1,e.frequency),e.when),n.detune.setValueAtTime(e.detune??0,e.when),e.endFrequency&&n.frequency.exponentialRampToValueAtTime(Math.max(1,e.endFrequency),e.when+e.duration),i.gain.setValueAtTime(0,e.when),i.gain.linearRampToValueAtTime(e.gain,e.when+o),i.gain.setValueAtTime(e.gain,e.when+Math.max(o,e.duration-r)),i.gain.linearRampToValueAtTime(0,e.when+e.duration),n.connect(i);let a=i;if(e.filterFrequency){const l=s.createBiquadFilter();l.type=e.filterType??"lowpass",l.frequency.setValueAtTime(e.filterFrequency,e.when),e.filterEndFrequency&&l.frequency.exponentialRampToValueAtTime(e.filterEndFrequency,e.when+e.duration),l.Q.value=e.filterQ??.7,a.connect(l),a=l}if(e.duck){const l=s.createGain();l.gain.setValueAtTime(1,e.when),l.gain.linearRampToValueAtTime(.38,e.when+.008),l.gain.linearRampToValueAtTime(1,e.when+.19),a.connect(l),a=l}const c=e.pan===void 0?null:Gl(s);return c?(c.pan.setValueAtTime(Ue(e.pan??0,-1,1),e.when),a.connect(c),c.connect(t)):a.connect(t),n.start(e.when),n.stop(e.when+e.duration+.02),{source:n,gain:i}}function il(s,t,e,n){const i=s.createBufferSource(),o=s.createBiquadFilter(),r=s.createGain(),a=Math.min(.004,n.duration*.3),c=Math.min(.08,n.duration*.6);i.buffer=e,i.loop=!0,i.playbackRate.value=n.playbackRate??1,o.type=n.filterType??"lowpass",o.frequency.setValueAtTime(n.frequency??1e3,n.when),o.Q.value=n.q??.7,r.gain.setValueAtTime(0,n.when),r.gain.linearRampToValueAtTime(n.gain,n.when+a),r.gain.setValueAtTime(n.gain,n.when+Math.max(a,n.duration-c)),r.gain.linearRampToValueAtTime(0,n.when+n.duration),i.connect(o),o.connect(r);const l=n.pan===void 0?null:Gl(s);return l?(l.pan.setValueAtTime(Ue(n.pan??0,-1,1),n.when),r.connect(l),l.connect(t)):r.connect(t),i.start(n.when),i.stop(n.when+n.duration+.02),{source:i,gain:r}}class JM{constructor(t,e,n){C(this,"rollingGain");C(this,"rollingFilter");C(this,"squealGain");C(this,"squealFilters",[]);C(this,"sources",[]);const i=t.createBufferSource();i.buffer=n,i.loop=!0,this.rollingFilter=t.createBiquadFilter(),this.rollingFilter.type="lowpass",this.rollingFilter.frequency.value=620,this.rollingFilter.Q.value=.55,this.rollingGain=t.createGain(),this.rollingGain.gain.value=0,i.connect(this.rollingFilter),this.rollingFilter.connect(this.rollingGain),this.rollingGain.connect(e),i.start(),this.sources.push(i);const o=t.createBufferSource();o.buffer=n,o.loop=!0,this.squealGain=t.createGain(),this.squealGain.gain.value=0,this.squealGain.connect(e);for(const[c,l]of[820,1160].entries()){const h=t.createBiquadFilter();h.type="bandpass",h.frequency.value=l,h.Q.value=13+c*3;const u=t.createGain();u.gain.value=c===0?.8:.45,o.connect(h),h.connect(u),u.connect(this.squealGain),this.squealFilters.push(h)}const r=t.createOscillator(),a=t.createGain();r.frequency.value=6.2,a.gain.value=95,r.connect(a);for(const c of this.squealFilters)a.connect(c.frequency);r.start(),this.sources.push(o),o.start()}setState(t){const e=this.sources[0].context.currentTime,n=Ue(Math.abs(t.speedKmh)/100,0,1);let i=0,o=620,r=0;if(!t.falling){t.surface==="grass"?(i=n*.065*10**(-4/20),o=360):t.surface==="curb"?(i=n*.085*10**(-4/20),o=1450):i=n*.012;const a=t.slipAngle===void 0?Math.abs(t.slip??(t.skid?.3:0))*20:Math.abs(t.slipAngle)*180/Math.PI,c=Ue((a-6)/24,0,1),l=t.handbrake?.9:0,h=Math.max(c,l);r=n*h*.19,t.surface==="grass"&&(r*=.25)}this.rollingGain.gain.setTargetAtTime(Math.min(.16,i),e,.06),this.rollingFilter.frequency.setTargetAtTime(o,e,.08),this.squealGain.gain.setTargetAtTime(Math.min(.16,r),e,.045),this.squealFilters.forEach((a,c)=>{a.frequency.setTargetAtTime((c===0?820:1160)+n*170,e,.08)})}dispose(){for(const t of this.sources)try{t.stop()}catch{}}}function QM(s,t,e,n,i,o,r,a){const c=s.createGain();c.gain.setValueAtTime(Ue(r,0,1),i);const l=Gl(s);l?(l.pan.setValueAtTime(Ue(o,-1,1),i),c.connect(l),l.connect(t)):c.connect(t);const h=[],u=d=>{h.push(Fi(s,c,d))},f=d=>{h.push(il(s,c,e,d))};switch(n){case"pickup":u({when:i,duration:.16,frequency:520,endFrequency:880,gain:.12}),u({when:i+.045,duration:.13,frequency:780,endFrequency:1170,gain:.065,type:"triangle"});break;case"fire":f({when:i,duration:.18,gain:.16,filterType:"bandpass",frequency:900}),u({when:i,duration:.22,frequency:150,endFrequency:55,gain:.16,type:"sawtooth"});break;case"hit":case"collision":f({when:i,duration:.25,gain:.22,frequency:520}),u({when:i,duration:.28,frequency:95,endFrequency:40,gain:.2,type:"triangle"});break;case"oil":case"oilHit":f({when:i,duration:.34,gain:.11,frequency:350,playbackRate:.65});break;case"shield":u({when:i,duration:.36,frequency:300,endFrequency:900,gain:.1,type:"sine"}),u({when:i+.04,duration:.3,frequency:600,endFrequency:1200,gain:.045,type:"triangle"});break;case"shieldBlock":u({when:i,duration:.26,frequency:880,gain:.1,type:"sine"}),u({when:i,duration:.22,frequency:1320,gain:.055,type:"sine"}),f({when:i,duration:.12,gain:.07,filterType:"highpass",frequency:1800});break;case"fall":u({when:i,duration:.72,frequency:220,endFrequency:55,gain:.13,type:"sawtooth"}),f({when:i,duration:.55,gain:.06,frequency:600,playbackRate:.7});break;case"recover":u({when:i,duration:.22,frequency:220,endFrequency:440,gain:.08,type:"triangle"});break;case"countdown":{const d=440+Ue(a,0,3)*110;u({when:i,duration:.14,frequency:d,gain:.1,type:"square"});break}case"start":for(const[d,p]of[440,554.37,659.25].entries())u({when:i+d*.055,duration:.42,frequency:p,gain:.075,type:"triangle"});break;case"turbo":u({when:i,duration:2.4,frequency:850,endFrequency:2500,gain:.055,type:"sine",attack:.08,release:.4}),u({when:i,duration:2.4,frequency:1700,endFrequency:3700,gain:.025,type:"triangle",attack:.12,release:.4}),f({when:i,duration:2.4,gain:.025,filterType:"highpass",frequency:1400});break;case"finish":{[523.25,659.25,783.99,1046.5].forEach((p,v)=>u({when:i+v*.13,duration:.34,frequency:p,gain:.075,type:"triangle"}));break}}return{sources:h.map(d=>d.source),gains:h.map(d=>d.gain),output:c}}const ju=[[50,53,57,60],[46,50,53,57],[48,52,55,59],[55,59,62,65],[53,57,60,64],[50,53,57,60],[48,52,55,59],[55,59,62,65]],$u=[38,34,36,43,41,38,36,43],t_=[62,null,65,64,62,null,69,67,65,null,64,62,60,null,57,null],br=s=>440*2**((s-69)/12);function e_(s){return s<4?{name:"intro",gain:.75,drums:!1,melody:!1}:s<12?{name:"a",gain:.85,drums:!0,melody:!1}:s<20?{name:"b",gain:1,drums:!0,melody:!0}:s<24?{name:"breakdown",gain:.75,drums:!1,melody:!1}:s<28?{name:"build",gain:.72+(s-24)*.07,drums:!0,melody:!1}:{name:"final",gain:1,drums:!0,melody:!0}}function n_(s,t,e,n,i){const o=(n%Ur+Ur)%Ur,r=Math.floor(o/16),a=o%16,c=e_(r),l=ju[r%ju.length],h=$u[r%$u.length],u=c.gain;if(a===0)for(const[f,d]of l.entries())for(const p of[-1,1])Fi(s,t,{when:i,duration:ff*16*1.04,frequency:br(d+12),gain:.03*u,type:"sawtooth",attack:.16,release:.42,detune:p*(6+f),pan:p*.55,filterType:"lowpass",filterFrequency:900+u*300,filterEndFrequency:2800+u*1200,filterQ:.8,duck:!0});if(a%2===0&&Fi(s,t,{when:i,duration:.22,frequency:br(h),gain:.014*u,type:"sawtooth",release:.07,filterType:"lowpass",filterFrequency:700,filterEndFrequency:120,filterQ:2.2,duck:!0}),a%2===0){const f=[0,2,1,3,2,1,3,0],d=l[f[(a/2+Math.floor(r/4))%f.length]]+24;Fi(s,t,{when:i,duration:.12,frequency:br(d),gain:.045*u,type:"sawtooth",release:.045,pan:a%4===0?-.35:.35,filterType:"lowpass",filterFrequency:2200,filterEndFrequency:4e3})}if(c.melody&&a%2===0){const f=t_[a];f!==null&&Fi(s,t,{when:i,duration:.24,frequency:br(f+(c.name==="final"?12:0)),gain:.05*u,type:"triangle",attack:.018,release:.09,filterType:"lowpass",filterFrequency:3200})}c.drums&&a%4===0&&Fi(s,t,{when:i,duration:.19,frequency:150,endFrequency:43,gain:.045*u,type:"sine",release:.09}),c.drums&&(a===4||a===12)&&(il(s,t,e,{when:i,duration:.14,gain:.12*u,filterType:"bandpass",frequency:1800,q:.8}),Fi(s,t,{when:i,duration:.1,frequency:185,endFrequency:120,gain:.025*u,type:"triangle",release:.05})),c.drums&&a%2===0&&il(s,t,e,{when:i,duration:.038,gain:.035*u,filterType:"highpass",frequency:6500,pan:a%4===0?-.2:.2})}class Zu{constructor(t,e,n){C(this,"timer",null);C(this,"step",0);C(this,"nextStepTime",0);this.context=t,this.destination=e,this.buffer=n}start(){this.timer===null&&(this.nextStepTime=this.context.currentTime+.05,this.schedule(),this.timer=setInterval(()=>this.schedule(),100))}stop(){this.timer!==null&&clearInterval(this.timer),this.timer=null}schedule(){for(;this.nextStepTime<this.context.currentTime+.35;)n_(this.context,this.destination,this.buffer,this.step,this.nextStepTime),this.nextStepTime+=ff,this.step=(this.step+1)%Ur}}class i_{constructor(){C(this,"context",null);C(this,"master",null);C(this,"sfxBus",null);C(this,"musicBus",null);C(this,"buffer",null);C(this,"playerVoice",null);C(this,"opponentVoices",[]);C(this,"surfaceVoice",null);C(this,"music",null);C(this,"activeEffects",new Set);C(this,"opponentCount",3);C(this,"lastFrame",null);C(this,"paused",!1);C(this,"hidden",!1);C(this,"blurred",!1);C(this,"musicOn",this.readSetting("music",!0));C(this,"sfxOn",this.readSetting("sfx",!0));C(this,"engineBuffers",[]);C(this,"exhaustBuffers",[]);C(this,"graphReady",!1);C(this,"graphBuilding",!1);C(this,"gesturesAttached",!1);C(this,"currentGear",-1);C(this,"currentRpm",1500);C(this,"shiftStarted",-1);C(this,"shiftFromLoad",0);C(this,"currentLoad",0);C(this,"lastLoadTime",null);C(this,"musicDuck",!1);C(this,"previousThrottle",0);C(this,"throttleReleasedAt",null);C(this,"nextCrackTime",0);C(this,"playerShotPlan",{rodzaj:"",uklad:-1});C(this,"opponentShotPlans",[]);C(this,"opponentGears",[]);C(this,"opponentRpms",[]);C(this,"onVisibilityChange",()=>{var t,e;this.hidden=document.hidden,this.hidden?(this.stopEffects(),(t=this.music)==null||t.stop()):!this.paused&&!this.blurred&&(this.resumeContext(),this.musicOn&&((e=this.music)==null||e.start())),this.applyMaster()});C(this,"onBlur",()=>{var t;this.blurred=!0,this.stopEffects(),(t=this.music)==null||t.stop(),this.applyMaster()});C(this,"onFocus",()=>{var t;this.blurred=!1,!this.paused&&!this.hidden&&(this.resumeContext(),this.musicOn&&((t=this.music)==null||t.start())),this.applyMaster()});C(this,"onPageHide",()=>{var t;this.hidden=!0,this.stopEffects(),(t=this.music)==null||t.stop(),this.applyMaster()});C(this,"onPageShow",()=>{var t;this.hidden=!1,!this.paused&&!this.blurred&&(this.resumeContext(),this.musicOn&&((t=this.music)==null||t.start())),this.applyMaster()});C(this,"onContextStateChange",()=>{var t;((t=this.context)==null?void 0:t.state)==="running"?this.removeGestureListeners():(this.attachGestureListeners(),!this.paused&&!this.hidden&&!this.blurred&&this.resumeContext())});C(this,"onGesture",()=>{this.unlock(),this.resumeContext()});typeof window>"u"||(document.addEventListener("visibilitychange",this.onVisibilityChange),window.addEventListener("blur",this.onBlur),window.addEventListener("focus",this.onFocus),window.addEventListener("pagehide",this.onPageHide),window.addEventListener("pageshow",this.onPageShow),this.attachGestureListeners())}get musicEnabled(){return this.musicOn}get sfxEnabled(){return this.sfxOn}get unlocked(){return this.context!==null}async prepare(t){t&&await t("Przygotowuję impulsy wydechu…"),await Promise.all([uf(),df()])}setOpponentCount(t){if(this.opponentCount=Math.max(0,t),!(!this.context||!this.sfxBus||!this.buffer||!this.graphReady)){for(const e of this.opponentVoices)e.dispose();this.opponentVoices=Array.from({length:this.opponentCount},(e,n)=>new tc(this.context,this.sfxBus,this.engineBuffers,this.buffer,n+1,!0,this.exhaustBuffers)),this.opponentGears=Array(this.opponentCount).fill(-1),this.opponentRpms=Array(this.opponentCount).fill(1500),this.opponentShotPlans=Array.from({length:this.opponentCount},()=>({rodzaj:"",uklad:-1}))}}unlock(){if(!(typeof window>"u")){if(!this.context){if(this.paused||this.hidden||this.blurred)return;const t=window.AudioContext??window.webkitAudioContext;if(!t)return;const e=new t;this.context=e;const n=e.createDynamicsCompressor();n.threshold.value=-10,n.knee.value=8,n.ratio.value=4,n.attack.value=.003,n.release.value=.25,this.master=e.createGain(),this.master.gain.value=0;const i=e.createDynamicsCompressor();i.threshold.value=-1.5,i.knee.value=0,i.ratio.value=20,i.attack.value=.001,i.release.value=.1,n.connect(this.master),this.master.connect(i),i.connect(e.destination),this.sfxBus=e.createGain(),this.sfxBus.gain.value=this.sfxOn?.75:0,this.sfxBus.connect(n),this.musicBus=e.createGain(),this.musicBus.gain.value=this.musicOn?1.1:0,this.musicBus.connect(n),this.buffer=KM(e),e.addEventListener("statechange",this.onContextStateChange)}this.resumeContext(),this.ensureGraph(),this.applyMaster()}}ensureGraph(){const t=this.context;!t||!this.sfxBus||!this.buffer||this.graphReady||this.graphBuilding||(this.graphBuilding=!0,Promise.all([HM(t),qM(t)]).then(([e,n])=>{this.context!==t||!this.sfxBus||!this.buffer||(this.engineBuffers=e,this.exhaustBuffers=n,this.playerVoice=new tc(t,this.sfxBus,e,this.buffer,0,!1,n),this.opponentVoices=Array.from({length:this.opponentCount},(i,o)=>new tc(t,this.sfxBus,e,this.buffer,o+1,!0,n)),this.opponentGears=Array(this.opponentCount).fill(-1),this.opponentRpms=Array(this.opponentCount).fill(1500),this.opponentShotPlans=Array.from({length:this.opponentCount},()=>({rodzaj:"",uklad:-1})),this.surfaceVoice=new JM(t,this.sfxBus,this.buffer),this.graphReady=!0,this.graphBuilding=!1,this.musicOn&&!this.isSilent&&(this.music??(this.music=new Zu(t,this.musicBus,this.buffer)),this.music.start()),this.applyMaster(),this.lastFrame&&this.update(this.lastFrame))}).catch(()=>{this.graphBuilding=!1}))}resumeContext(){const t=this.context;if(!t){this.attachGestureListeners();return}if(t.state==="running"){this.removeGestureListeners();return}t.resume().then(()=>{t.state==="running"&&this.removeGestureListeners()}).catch(()=>{this.attachGestureListeners()})}setMusicEnabled(t){var e;this.musicOn=t,this.writeSetting("music",t),!(!this.context||!this.musicBus)&&(this.updateMusicGain(),t&&!this.paused&&!this.hidden&&!this.blurred?(this.music??(this.music=new Zu(this.context,this.musicBus,this.buffer)),this.music.start()):(e=this.music)==null||e.stop())}setSfxEnabled(t){this.sfxOn=t,this.writeSetting("sfx",t),this.context&&this.sfxBus&&this.sfxBus.gain.setTargetAtTime(t?.75:0,this.context.currentTime,.04),t||this.stopEffects()}setPaused(t){var e,n;this.paused=t,t?(this.stopEffects(),(e=this.music)==null||e.stop()):(this.resumeContext(),this.musicOn&&!this.hidden&&!this.blurred&&((n=this.music)==null||n.start())),this.applyMaster()}resetRace(){var t;this.stopEffects(),this.currentGear=-1,this.currentRpm=1500,this.currentLoad=0,this.lastLoadTime=((t=this.context)==null?void 0:t.currentTime)??null,this.shiftStarted=-1,this.shiftFromLoad=0,this.musicDuck=!1,this.updateMusicGain(),this.throttleReleasedAt=null,this.nextCrackTime=0,this.playerShotPlan={rodzaj:"",uklad:-1},this.opponentShotPlans=Array.from({length:this.opponentCount},()=>({rodzaj:"",uklad:-1})),this.previousThrottle=0,this.opponentGears=Array(this.opponentCount).fill(-1),this.opponentRpms=Array(this.opponentCount).fill(1500),this.context&&this.playerVoice&&this.playerVoice.setState({rpm:1500,throttle:0,load:0,braking:!1,gain:.32,pan:0,pitchScale:1},!0)}update(t){if(this.lastFrame=t,!this.context||!this.playerVoice||!this.surfaceVoice||this.isSilent)return;const e=this.context.currentTime,n=t.player,i=n.countdown??!1,o=Ue(n.countdownThrottle??0,0,1),r=n.handbrake??!1,a=n.power??1,c=Ue(n.turbo??0,0,1),l=n.gear??nl(n.speedKmh,a),h=i?1500:Wu(n.speedKmh,l,a);if((i||n.falling||n.speedKmh<=.5)&&this.playerVoice.cancelDownshiftPlan(e),this.currentGear<0)this.currentGear=l,this.currentRpm=h,this.currentLoad=0,this.lastLoadTime=e;else if(l!==this.currentGear){const y=l>this.currentGear,x=this.playerVoice.currentRpm(e);if(this.currentGear=l,!i)if(y)this.shiftStarted=e,this.shiftFromLoad=this.currentLoad,this.playerVoice.setShift(e,this.currentLoad,h);else if(this.shiftStarted=-1,this.sfxOn&&n.throttle<.1&&!n.falling&&n.speedKmh>.5){const E=Xu(Math.random,this.playerShotPlan);this.playerVoice.downshift(e,x,h,{rpm:h,throttle:n.throttle,load:this.currentLoad,handbrake:r,braking:n.braking,gain:.32,pan:0,pitchScale:1},E)}else this.playerVoice.cancelDownshiftPlan(e)}let f=h,d=0;i?o>0&&(f=5e3,d=1):r?n.throttle>0&&(f+=600,d=.5):d=Math.max(Ue(n.throttle,0,1),n.throttle>=0?c:0),i||(f*=1+Math.sin(e*.72)*.008);const p=this.lastLoadTime===null?0:Ue(e-this.lastLoadTime,0,.25);if(this.lastLoadTime=e,this.shiftStarted>=0){const y=e-this.shiftStarted;y<.08?this.currentLoad=this.shiftFromLoad+(.1-this.shiftFromLoad)*(y/.08):y<.2?this.currentLoad=.1+(1.12-.1)*((y-.08)/.12):(this.shiftStarted=-1,this.currentLoad=d)}else if(p<=0)this.currentLoad=d;else{const y=d>this.currentLoad?.04:.09,x=p/y;this.currentLoad+=Ue(d-this.currentLoad,-x,x)}this.currentRpm=f;const v=i?o:n.throttle;if(v>=.1&&(this.throttleReleasedAt=null),this.previousThrottle>.55&&v<.08&&f>4e3&&n.speedKmh>30&&!i&&!n.falling&&(this.throttleReleasedAt=e,this.nextCrackTime=e+.05+Math.random()*Math.random()*.45),v<.1&&f>4e3&&n.speedKmh>30&&this.sfxOn&&this.throttleReleasedAt!==null&&e-this.throttleReleasedAt<=1.6&&e>=this.nextCrackTime&&!i&&!n.falling&&!this.playerVoice.isRevMatching(e)){const y=["trzask","trzask","strzal","bulgot","seria"],x={t:0,rodzaj:y[Math.floor(Math.random()*y.length)],k:Math.floor(Math.random()*3),tempo:.85+Math.random()*.4,g:.14+Math.random()*Math.random()*.4,pan:(Math.random()-.5)*.6};this.playerVoice.exhaustCrack(e,x),this.nextCrackTime=e+.05+Math.random()*Math.random()*.45}this.previousThrottle=v,this.playerVoice.setState({rpm:f,throttle:v,load:this.currentLoad,handbrake:r,braking:n.braking,gain:n.falling?0:.32,pan:0,pitchScale:1},!1,e),this.surfaceVoice.setState(n);const g=this.currentLoad>.8;g!==this.musicDuck&&(this.musicDuck=g,this.updateMusicGain());const m=t.listener;t.opponents.forEach((y,x)=>{const M=this.opponentVoices[x];if(!M)return;const E=y.position.x-m.position.x,S=y.position.y-m.position.y,_=y.position.z-m.position.z,T=Math.max(.001,Math.hypot(E,S,_)),b=(E*m.right.x+S*m.right.y+_*m.right.z)/T,w=y.velocity.x-m.velocity.x,R=y.velocity.y-m.velocity.y,L=y.velocity.z-m.velocity.z,D=(E*w+S*R+_*L)/T,N=Ue(1-D/343,.82,1.18),k=Ue(y.throttle??.8,-1,1),G=y.handbrake??!1,$=!G&&k>=0?Ue(y.turbo??0,0,1):0,X=G?k>0?.5:0:Math.max(Ue(k,0,1),$),it=y.gear??nl(y.speedKmh,y.power??1),et=Wu(y.speedKmh,y.gear,y.power??1)*(1+Math.sin(e*.65+x)*.008)+(G&&k>0?600:0),ut=y.active?.13/(1+(T/12)**2):0,q=Ue(b*.85,-1,1),nt=this.opponentGears[x]??-1;if(nt<0)this.opponentGears[x]=it;else if(it!==nt){const B=M.currentRpm(e);if(this.opponentGears[x]=it,it<nt&&y.active&&k<.1&&this.sfxOn&&T<35&&y.speedKmh>.5){const Y=this.opponentShotPlans[x]??(this.opponentShotPlans[x]={rodzaj:"",uklad:-1}),U=Xu(Math.random,Y).slice(0,2);M.downshift(e,B,et,{rpm:et,throttle:k,load:X,handbrake:G,braking:!1,gain:ut,pan:q,pitchScale:N},U)}else M.cancelDownshiftPlan(e)}y.active||M.cancelDownshiftPlan(e),this.opponentRpms[x]=et,M.setState({rpm:et,throttle:k,load:X,handbrake:G,braking:!1,gain:ut,pan:q,pitchScale:N},!1,e)})}playEffect(t,e,n=0){if(!this.context||!this.sfxBus||!this.buffer||!this.sfxOn||this.isSilent)return;let i=0,o=1;if(e&&this.lastFrame){const c=this.lastFrame.listener,l=e.x-c.position.x,h=e.y-c.position.y,u=e.z-c.position.z,f=Math.max(.001,Math.hypot(l,h,u));i=(l*c.right.x+h*c.right.y+u*c.right.z)/f*.85,o=Ue(1/(1+f/18),.12,1)}const r=QM(this.context,this.sfxBus,this.buffer,t,this.context.currentTime,i,o,n);this.activeEffects.add(r);let a=r.sources.length;for(const c of r.sources)c.addEventListener("ended",()=>{a-=1,a===0&&this.activeEffects.delete(r)},{once:!0})}get isSilent(){return this.paused||this.hidden||this.blurred}updateMusicGain(){if(!this.context||!this.musicBus)return;const t=this.musicDuck?10**(-2/20):1;this.musicBus.gain.setTargetAtTime(this.musicOn?1.1*t:0,this.context.currentTime,.015)}applyMaster(){!this.context||!this.master||this.master.gain.setTargetAtTime(this.isSilent?0:jM,this.context.currentTime,.025)}stopEffects(){var e;if(!this.context)return;(e=this.playerVoice)==null||e.cancelScheduled();for(const n of this.opponentVoices)n.cancelScheduled();const t=this.context.currentTime;for(const n of this.activeEffects){n.output.gain.cancelScheduledValues(t),n.output.gain.setTargetAtTime(0,t,.01);for(const i of n.sources)try{i.stop(t+.04)}catch{}}this.activeEffects.clear()}attachGestureListeners(){if(this.gesturesAttached||typeof window>"u")return;const t=["pointerdown","pointerup","touchend","click","keydown"];for(const e of t)window.addEventListener(e,this.onGesture,{capture:!0,passive:!0});this.gesturesAttached=!0}removeGestureListeners(){if(!this.gesturesAttached||typeof window>"u")return;const t=["pointerdown","pointerup","touchend","click","keydown"];for(const e of t)window.removeEventListener(e,this.onGesture,{capture:!0});this.gesturesAttached=!1}readSetting(t,e){try{const n=localStorage.getItem(`race-game-audio-${t}`);return n===null?e:n==="1"}catch{return e}}writeSetting(t,e){try{localStorage.setItem(`race-game-audio-${t}`,e?"1":"0")}catch{}}}const sn=720,Ku=1/18,Tr=7;function s_(s){return(s%sn+sn)%sn}class o_{constructor(t,e,n){C(this,"context");C(this,"staticCanvas");C(this,"staticContext");C(this,"points",new Float32Array((sn+1)*2));C(this,"rawPoints",new Float32Array((sn+1)*2));C(this,"karts");C(this,"colors");C(this,"forwardX");C(this,"forwardZ");C(this,"rightX");C(this,"rightZ");C(this,"highU");C(this,"minX");C(this,"minY");C(this,"mapScale");C(this,"offsetX");C(this,"offsetY");C(this,"startLine",new Float32Array(4));C(this,"size",150);C(this,"pixelRatio",1);C(this,"accumulator",0);const i=t.getContext("2d"),o=document.createElement("canvas"),r=o.getContext("2d");if(!i||!r)throw new Error("Nie można utworzyć mapki");this.context=i,this.staticCanvas=o,this.staticContext=r,this.karts=n,this.colors=n.map(p=>`#${p.color.toString(16).padStart(6,"0")}`);const a=e.tangentAt(0);a.y=0,a.normalize(),this.forwardX=a.x,this.forwardZ=a.z,this.rightX=-a.z,this.rightZ=a.x,this.highU=e.overpass.highU;let c=1/0,l=-1/0,h=1/0,u=-1/0;for(let p=0;p<=sn;p+=1){const v=e.curve.getPointAt(p/sn),g=v.x*this.rightX+v.z*this.rightZ,m=-(v.x*this.forwardX+v.z*this.forwardZ);this.rawPoints[p*2]=g,this.rawPoints[p*2+1]=m,c=Math.min(c,g),l=Math.max(l,g),h=Math.min(h,m),u=Math.max(u,m)}this.minX=c,this.minY=h,this.mapScale=1/Math.max(l-c,u-h,1),this.offsetX=(1-(l-c)*this.mapScale)*.5,this.offsetY=(1-(u-h)*this.mapScale)*.5;for(let p=0;p<=sn;p+=1)this.points[p*2]=(this.rawPoints[p*2]-c)*this.mapScale+this.offsetX,this.points[p*2+1]=(this.rawPoints[p*2+1]-h)*this.mapScale+this.offsetY;const f=e.positionAt(0,-Vt/2,0),d=e.positionAt(0,Vt/2,0);this.startLine[0]=this.normalizeX(f.x*this.rightX+f.z*this.rightZ),this.startLine[1]=this.normalizeY(-(f.x*this.forwardX+f.z*this.forwardZ)),this.startLine[2]=this.normalizeX(d.x*this.rightX+d.z*this.rightZ),this.startLine[3]=this.normalizeY(-(d.x*this.forwardX+d.z*this.forwardZ)),this.resize()}normalizeX(t){return(t-this.minX)*this.mapScale+this.offsetX}normalizeY(t){return(t-this.minY)*this.mapScale+this.offsetY}screenX(t){return Tr+t*(this.size-Tr*2)}screenY(t){return Tr+t*(this.size-Tr*2)}resize(){const t=this.context.canvas.getBoundingClientRect();this.size=Math.max(1,Math.round(t.width||150)),this.pixelRatio=Math.min(window.devicePixelRatio||1,2);const e=Math.round(this.size*this.pixelRatio);this.context.canvas.width=e,this.context.canvas.height=e,this.staticCanvas.width=e,this.staticCanvas.height=e,this.context.setTransform(this.pixelRatio,0,0,this.pixelRatio,0,0),this.staticContext.setTransform(this.pixelRatio,0,0,this.pixelRatio,0,0),this.drawStatic(),this.update(0,!0)}strokeTrack(t,e,n,i,o){t.beginPath();for(let r=e;r<=n;r+=1){const a=s_(r)*2,c=this.screenX(this.points[a]),l=this.screenY(this.points[a+1]);r===e?t.moveTo(c,l):t.lineTo(c,l)}t.lineWidth=i,t.strokeStyle=o,t.stroke()}drawStatic(){const t=this.staticContext;t.clearRect(0,0,this.size,this.size),t.lineCap="round",t.lineJoin="round",this.strokeTrack(t,0,sn,9,"rgba(2, 6, 23, 0.88)"),this.strokeTrack(t,0,sn,5,"rgba(148, 163, 184, 0.82)"),this.strokeTrack(t,0,sn,1,"rgba(226, 232, 240, 0.32)");const e=Math.floor((this.highU-.035)*sn),n=Math.ceil((this.highU+.035)*sn);this.strokeTrack(t,e,n,9,"rgba(2, 6, 23, 0.96)"),this.strokeTrack(t,e,n,5,"rgba(203, 213, 225, 0.95)"),this.strokeTrack(t,e,n,1,"rgba(248, 250, 252, 0.55)"),t.beginPath(),t.moveTo(this.screenX(this.startLine[0]),this.screenY(this.startLine[1])),t.lineTo(this.screenX(this.startLine[2]),this.screenY(this.startLine[3])),t.lineWidth=4,t.strokeStyle="rgba(2, 6, 23, 0.9)",t.stroke(),t.lineWidth=2,t.strokeStyle="#f8fafc",t.stroke()}update(t,e=!1){if(this.accumulator+=t,!e&&this.accumulator<Ku)return;this.accumulator=e?0:this.accumulator%Ku;const n=this.context;n.clearRect(0,0,this.size,this.size),n.drawImage(this.staticCanvas,0,0,this.size,this.size);for(let v=0;v<this.karts.length;v+=1){const g=this.karts[v];if(g.isPlayer)continue;const m=g.group.position,y=this.screenX(this.normalizeX(m.x*this.rightX+m.z*this.rightZ)),x=this.screenY(this.normalizeY(-(m.x*this.forwardX+m.z*this.forwardZ)));n.beginPath(),n.arc(y,x,this.size<120?2.4:3,0,Math.PI*2),n.fillStyle=this.colors[v]??"#f8fafc",n.fill(),n.lineWidth=1,n.strokeStyle="rgba(2, 6, 23, 0.85)",n.stroke()}const i=this.karts[0];if(!i)return;const o=i.group.position,r=this.screenX(this.normalizeX(o.x*this.rightX+o.z*this.rightZ)),a=this.screenY(this.normalizeY(-(o.x*this.forwardX+o.z*this.forwardZ))),c=i.group.quaternion,l=2*(c.x*c.z+c.w*c.y),h=1-2*(c.x*c.x+c.y*c.y),u=l*this.rightX+h*this.rightZ,f=-(l*this.forwardX+h*this.forwardZ),d=Math.atan2(f,u),p=this.size<120?3.8:4.8;n.save(),n.translate(r,a),n.rotate(d),n.beginPath(),n.moveTo(p+5,0),n.lineTo(-2,-4),n.lineTo(-2,4),n.closePath(),n.fillStyle="#2f80ed",n.fill(),n.lineWidth=1.4,n.strokeStyle="#f8fafc",n.stroke(),n.beginPath(),n.arc(0,0,p,0,Math.PI*2),n.fillStyle="#2f80ed",n.fill(),n.lineWidth=1.5,n.strokeStyle="#ffffff",n.stroke(),n.restore()}}const pf="turbo-race-car-tuning-v1",Fr={power:100,grip:100,steering:100};function r_(s){return s<90?"Mała moc: wolniejsze przyspieszenie":s<100?"Mniejsza moc: łagodniejsze przyspieszenie":s===100?"Fabryczna moc: zbalansowane przyspieszenie":s<115?"Większa moc: szybsze przyspieszenie":s<125?"Duża moc: szybszy start i wyższa prędkość":"Maksymalna moc: najszybszy start"}function a_(s){return s<60?"Bardzo niska przyczepność: długie poślizgi, dłuższe hamowanie i wolniejszy start":s<80?"Niska przyczepność: więcej i dłuższych poślizgów":s<100?"Lekko mniejsza przyczepność: luźniejszy tył":s===100?"Fabryczna przyczepność: przewidywalna jazda":s<=110?"Większa przyczepność: pewniejsze wyjście z zakrętu":s<=120?"Wysoka przyczepność: mniej poślizgów":"Bardzo wysoka przyczepność: stabilny tył"}function c_(s){return s<80?"Niska czułość: łagodne, spokojne skręty":s<100?"Nieco niższa czułość: spokojniejsza reakcja":s===100?"Fabryczna czułość: zbalansowana reakcja kierownicy":s<=125?"Wyższa czułość: szybsza reakcja kierownicy":"Wysoka czułość: bardzo szybka reakcja kierownicy"}function en(s){const t=document.getElementById(s);if(!t)throw new Error(`Brak elementu #${s}`);return t}function ec(){return{...Fr}}function nc(s,t,e){return typeof s=="number"&&Number.isFinite(s)&&s>=t&&s<=e}function Rs(s,t,e){return Math.max(t,Math.min(e,Math.round(s/5)*5))}function l_(){try{const s=window.localStorage.getItem(pf);if(s===null)return ec();const t=JSON.parse(s);if(typeof t!="object"||t===null)return ec();const e=t;return{power:nc(e.power,80,125)?Rs(e.power,80,125):Fr.power,grip:nc(e.grip,40,130)?Rs(e.grip,40,130):Fr.grip,steering:nc(e.steering,50,150)?Rs(e.steering,50,150):Fr.steering}}catch{return ec()}}function h_(s){try{window.localStorage.setItem(pf,JSON.stringify(s))}catch{}}class u_{constructor(t,e,n){C(this,"root",en("garage-screen"));C(this,"powerSlider",en("power-slider"));C(this,"gripSlider",en("grip-slider"));C(this,"steeringSlider",en("steering-slider"));C(this,"powerValue",en("power-value"));C(this,"gripValue",en("grip-value"));C(this,"steeringValue",en("steering-value"));C(this,"powerDescription",en("power-description"));C(this,"gripDescription",en("grip-description"));C(this,"steeringDescription",en("steering-description"));C(this,"zeroHundred",en("zero-hundred"));C(this,"topSpeed",en("top-speed"));C(this,"startButton",en("garage-start-button"));C(this,"presetButtons",Array.from(document.querySelectorAll("[data-garage-preset]")));C(this,"mapButtons",Array.from(document.querySelectorAll("[data-map]")));C(this,"selectedMap",Ol());C(this,"rangePointers",new Map);C(this,"tuning",l_());this.estimate=t,this.onChange=e,this.powerSlider.addEventListener("input",()=>{this.tuning.power=Number(this.powerSlider.value),this.changed()}),this.gripSlider.addEventListener("input",()=>{this.tuning.grip=Number(this.gripSlider.value),this.changed()}),this.steeringSlider.addEventListener("input",()=>{this.tuning.steering=Number(this.steeringSlider.value),this.changed()});for(const i of this.presetButtons)i.addEventListener("click",()=>{const o=i.dataset.garagePreset,r=this.tuning.steering;o==="balanced"?this.setTuning({power:100,grip:100,steering:r}):o==="drift"?this.setTuning({power:115,grip:60,steering:r}):o==="race"&&this.setTuning({power:110,grip:120,steering:r})});for(const i of[this.powerSlider,this.gripSlider,this.steeringSlider])this.bindRangeTouch(i);for(const i of this.mapButtons)i.addEventListener("click",()=>{const o=i.dataset.map;o!==this.selectedMap.id&&(fy(o),window.location.reload())}),i.addEventListener("keydown",o=>{if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(o.key))return;o.preventDefault();const r=o.key==="ArrowLeft"||o.key==="ArrowUp"?-1:1,a=this.mapButtons.indexOf(i);this.mapButtons[(a+r+this.mapButtons.length)%this.mapButtons.length].focus()});this.startButton.addEventListener("click",n),window.addEventListener("resize",()=>this.syncMapSelector()),this.syncMapSelector(),this.sync()}syncMapSelector(){for(const t of this.mapButtons){const e=t.dataset.map===this.selectedMap.id;t.classList.toggle("selected",e),t.setAttribute("aria-pressed",String(e))}for(const t of dy){const e=document.querySelector(`[data-map-canvas="${t.id}"]`);e&&this.drawMapThumbnail(e,t)}}drawMapThumbnail(t,e){const n=t.getContext("2d");if(!n)return;const i=t.getBoundingClientRect(),o=getComputedStyle(t),r=i.width||parseFloat(o.width)||82,a=i.height||parseFloat(o.height)||44,c=window.devicePixelRatio||1,l=Math.max(1,Math.round(r*c)),h=Math.max(1,Math.round(a*c));(t.width!==l||t.height!==h)&&(t.width=l,t.height=h),n.setTransform(c,0,0,c,0,0);const f=new Qr(e.points.map(([D,N,k])=>new A(D,k,N)),!0,"centripetal").getPoints(120),d=Math.min(...f.map(D=>D.x)),p=Math.max(...f.map(D=>D.x)),v=Math.min(...f.map(D=>D.z)),g=Math.max(...f.map(D=>D.z)),m=Math.min((r-18)/Math.max(1,p-d),(a-12)/Math.max(1,g-v)),y=(r-(p-d)*m)/2,x=(a-(g-v)*m)/2,M=D=>({x:y+(D.x-d)*m,y:x+(D.z-v)*m});n.clearRect(0,0,r,a),n.fillStyle="#0f172a",n.fillRect(0,0,r,a),n.beginPath(),f.forEach((D,N)=>{const k=M(D);N===0?n.moveTo(k.x,k.y):n.lineTo(k.x,k.y)}),n.closePath(),n.strokeStyle="#f8fafc",n.lineWidth=4,n.lineJoin="round",n.lineCap="round",n.stroke();const E=M(f[0]),S=M(f[f.length-2]),_=M(f[1]),T=_.x-S.x,b=_.y-S.y,w=Math.max(.001,Math.hypot(T,b)),R=-b/w,L=T/w;n.beginPath(),n.moveTo(E.x-R*5,E.y-L*5),n.lineTo(E.x+R*5,E.y+L*5),n.strokeStyle="#fbbf24",n.lineWidth=4,n.stroke()}getTuning(){return{...this.tuning}}setTuning(t){this.tuning={power:Rs(t.power,80,125),grip:Rs(t.grip,40,130),steering:Rs(t.steering,50,150)},this.changed()}setVisible(t){this.root.classList.toggle("hidden",!t),this.root.setAttribute("aria-hidden",String(!t)),t&&this.syncMapSelector()}focusStart(){this.startButton.focus({preventScroll:!0})}bindRangeTouch(t){t.addEventListener("pointerdown",n=>{if(n.pointerType==="touch"){n.preventDefault(),n.stopPropagation(),this.rangePointers.set(n.pointerId,t),t.focus({preventScroll:!0}),this.setSliderFromClientX(t,n.clientX);try{t.setPointerCapture(n.pointerId)}catch{}}},{passive:!1}),t.addEventListener("pointermove",n=>{this.rangePointers.get(n.pointerId)===t&&(n.preventDefault(),this.setSliderFromClientX(t,n.clientX))},{passive:!1});const e=n=>{if(this.rangePointers.get(n.pointerId)===t){this.rangePointers.delete(n.pointerId);try{t.hasPointerCapture(n.pointerId)&&t.releasePointerCapture(n.pointerId)}catch{}}};t.addEventListener("pointerup",e),t.addEventListener("pointercancel",e),t.addEventListener("lostpointercapture",e)}setSliderFromClientX(t,e){const n=t.getBoundingClientRect();if(n.width<=0)return;const i=Number(t.min),o=Number(t.max),r=Number(t.step)||1,a=Math.max(0,Math.min(1,(e-n.left)/n.width)),c=i+a*(o-i),l=Math.max(i,Math.min(o,i+Math.round((c-i)/r)*r)),h=String(l);t.value!==h&&(t.value=h,this.updateRangeFill(t),t.dispatchEvent(new Event("input",{bubbles:!0})))}updateRangeFill(t){const e=Number(t.min),n=Number(t.max),i=n>e?(Number(t.value)-e)/(n-e):0;t.style.setProperty("--range-fill",`${Math.max(0,Math.min(1,i))*100}%`)}changed(){h_(this.tuning),this.sync(),this.onChange(this.getTuning())}sync(){this.powerSlider.value=String(this.tuning.power),this.gripSlider.value=String(this.tuning.grip),this.steeringSlider.value=String(this.tuning.steering),this.updateRangeFill(this.powerSlider),this.updateRangeFill(this.gripSlider),this.updateRangeFill(this.steeringSlider),this.powerValue.textContent=`${this.tuning.power} %`,this.gripValue.textContent=`${this.tuning.grip} %`,this.steeringValue.textContent=`${this.tuning.steering} %`,this.powerDescription.textContent=r_(this.tuning.power),this.gripDescription.textContent=a_(this.tuning.grip),this.steeringDescription.textContent=c_(this.tuning.steering);const t=this.estimate(this.getTuning());this.zeroHundred.textContent=`${t.zeroTo100.toFixed(2).replace(".",",")} s`,this.topSpeed.textContent=`${t.topSpeed} km/h`;for(const e of this.presetButtons){const n=e.dataset.garagePreset,i=n==="balanced"&&this.tuning.power===100&&this.tuning.grip===100||n==="drift"&&this.tuning.power===115&&this.tuning.grip===60||n==="race"&&this.tuning.power===110&&this.tuning.grip===120;e.setAttribute("aria-pressed",String(i))}}}const ro=3,Ju=Vt/2+24,xs=Vt/2-1.5,Er=.8,ic=[15,24,33,42],d_=3,f_=28,Qu=8,p_=24,td=10,ed=18,nd=43,m_=12,g_=19,id=2.2,v_=18,x_=new A(-90,52,38),sd=11127263,Oi=1/240,mf=.25,od=Math.ceil(mf/Oi),y_={projectile:"Pocisk",hazard:"Plama oleju",shield:"Tarcza",turbo:"TURBO"},M_={projectile:"Użyto pocisku!",hazard:"Użyto plamy oleju!",shield:"Użyto tarczy!",turbo:"Uruchomiono TURBO!"};function Me(s){const t=document.getElementById(s);if(!t)throw new Error(`Brak elementu #${s}`);return t}function ie(s,t,e){return Math.max(t,Math.min(e,s))}function je(s){return Math.atan2(Math.sin(s),Math.cos(s))}function Sn(s,t,e,n){return bt.lerp(s,t,1-Math.exp(-e*n))}function Bi(s,t,e){return s<t?Math.min(t,s+e):Math.max(t,s-e)}function sc(s,t){return Bi(s,0,t)}function Ar(s,t){const e=.0026*s.speed*s.speed;if(!t)return-e;const n=Math.min(1,s.tuning.grip*s.surfaceGrip),i=s.offroad?Math.max(n,.44):n;return Math.min(17*i,325*s.tuning.power/Math.max(s.speed,1))-e}function __(s,t){if(s.shiftTimer=Math.max(0,s.shiftTimer-t),s.shiftTimer>0)return;const e=Math.cbrt(s.tuning.power);s.gear<ic.length&&s.speed>ic[s.gear]*e?(s.gear+=1,s.shiftTimer=.08):s.gear>0&&s.speed<ic[s.gear-1]*e*.82&&(s.gear-=1,s.shiftTimer=.08)}function rd(s){const t=Math.floor(s/60),e=Math.floor(s%60),n=Math.floor(s%1*1e3);return`${String(t).padStart(2,"0")}:${String(e).padStart(2,"0")}.${String(n).padStart(3,"0")}`}class w_{constructor(t,e=Ol()){C(this,"renderer");C(this,"composer");C(this,"scene",new bl);C(this,"camera");C(this,"track");C(this,"karts",[]);C(this,"player");C(this,"items");C(this,"impactEffects");C(this,"tireEffects");C(this,"audio",new i_);C(this,"audioUpdateAccumulator",0);C(this,"countdownTick",3);C(this,"lastCountdownSoundTick",null);C(this,"ui",{hud:Me("hud"),lap:Me("lap-counter"),position:Me("position-counter"),time:Me("time-counter"),speed:Me("speed-counter"),itemName:Me("item-name"),itemSlot:Me("item-slot"),countdown:Me("countdown"),countdownText:Me("countdown-text"),pause:Me("pause-screen"),results:Me("results-screen"),resultsTitle:Me("results-title"),resultsList:Me("results-list"),restartButton:Me("restart-button"),pauseGarageButton:Me("pause-garage-button"),resultsGarageButton:Me("results-garage-button"),toast:Me("toast"),recovery:Me("recovery-screen"),musicToggle:Me("music-toggle"),sfxToggle:Me("sfx-toggle")});C(this,"state","garage");C(this,"countdown",3);C(this,"startFlash",0);C(this,"raceTime",0);C(this,"lastFrame",performance.now());C(this,"raceAccumulator",0);C(this,"toastTimer",null);C(this,"keys",new Set);C(this,"touchControls",null);C(this,"garagePanel",null);C(this,"minimap",null);C(this,"portraitPaused",!1);C(this,"cameraDesired",new A);C(this,"cameraLook",new A);C(this,"cameraForward",new A);C(this,"cameraCarForward",new A);C(this,"cameraVelocityForward",new A);C(this,"cameraOffset",new A);C(this,"cameraDesiredOffset",new A);C(this,"cameraPreviousOffset",new A);C(this,"cameraLookOffset",new A);C(this,"cameraDesiredLookOffset",new A);C(this,"cameraPreviousLookOffset",new A);C(this,"cameraRenderOffset",new A);C(this,"cameraRenderLookOffset",new A);C(this,"cameraTrackOutward",new A);C(this,"cameraHeading",0);C(this,"cameraDistance",11.7);C(this,"cameraSpeed",0);C(this,"cameraInitialized",!1);C(this,"garageViewOffsetSize","");C(this,"cameraFallView",!1);C(this,"cameraTurboFov",0);C(this,"kartCollisionCooldowns",new Map);C(this,"kartContactPairs",new Set);C(this,"barrierPrevious",new Map);C(this,"barrierHeading",new Map);C(this,"sun",null);C(this,"sunOffset",x_.clone());C(this,"sky",null);C(this,"carReflectionTarget",null);C(this,"sunFocus",new A);C(this,"sunLightSpace",new A);C(this,"sunSnappedFocus",new A);C(this,"onAudioGesture",()=>{this.audio.unlock(),this.state==="countdown"&&this.playCountdown(this.countdownTick)});C(this,"onKeyDown",t=>{const e=t.code==="Space"||t.code==="Enter"||t.code==="NumpadEnter",n=document.activeElement instanceof HTMLButtonElement?document.activeElement:null,i=e&&n!==null&&n.getClientRects().length>0;if(this.onAudioGesture(),!i){if(this.state==="garage"){(t.code==="Enter"||t.code==="NumpadEnter")&&!t.repeat?(t.preventDefault(),this.startFromGarage()):t.code==="Space"?t.preventDefault():!t.repeat&&t.code==="KeyM"?this.toggleMusic():!t.repeat&&t.code==="KeyF"&&this.toggleSfx();return}if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(t.code)&&t.preventDefault(),this.keys.add(t.code),!t.repeat){if(t.code==="KeyM"){this.toggleMusic();return}if(t.code==="KeyF"){this.toggleSfx();return}if(t.code==="Space"&&this.usePlayerItem(),t.code==="KeyE"&&!this.portraitPaused&&this.state==="racing"&&(this.player.falling||this.player.fallen)){this.recoverPlayer();return}t.code==="KeyR"&&this.restart(),t.code==="KeyP"&&this.togglePause(),(t.code==="Enter"||t.code==="NumpadEnter")&&this.state==="finished"&&(t.preventDefault(),this.restart())}}});C(this,"onKeyUp",t=>{this.keys.delete(t.code),(t.code==="KeyS"||t.code==="ArrowDown")&&(this.player.reverseLocked=!1)});C(this,"animate",t=>{var i;const e=ie((t-this.lastFrame)/1e3,0,mf);if(this.lastFrame=t,this.state==="garage"){for(const o of this.karts)o.updateVisual(0);this.portraitPaused||this.updateGarageCamera(t)}else if(this.portraitPaused)for(const o of this.karts)o.updateVisual(0);else if(this.state==="countdown"){this.countdown-=e;const o=Math.max(1,Math.ceil(this.countdown));o!==this.countdownTick&&(this.countdownTick=o,this.playCountdown(o)),this.countdown>0?this.ui.countdownText.textContent=String(o):(this.state="racing",this.startFlash=.8,this.ui.countdownText.textContent="START!",this.audio.playEffect("start"),this.lastCountdownSoundTick=null)}else if(this.state==="racing"){this.startFlash>0&&(this.startFlash-=e,this.startFlash<=0&&this.ui.countdown.classList.add("hidden")),this.raceAccumulator+=e;let o=0;for(;this.raceAccumulator+1e-9>=Oi&&this.state==="racing"&&o<od;)this.updateRace(Oi),this.raceAccumulator-=Oi,o+=1;(this.state!=="racing"||o===od)&&(this.raceAccumulator=0)}else for(const o of this.karts)o.updateVisual(this.state==="paused"?0:e);let n=1;if(this.state==="racing"&&!this.portraitPaused){n=ie(this.raceAccumulator/Oi,0,1);for(const o of this.karts)o.interpolateVisual(n);this.items.interpolate(n)}this.state!=="garage"&&((i=this.minimap)==null||i.update(e),this.interpolateCamera(n)),this.updateAudio(e),this.track.updateVegetation(this.camera.position,t/1e3),this.sky&&this.sky.position.copy(this.camera.position),this.renderFrame(e),requestAnimationFrame(this.animate)});this.map=e,this.renderer=new Ev({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=ld,this.renderer.outputColorSpace=qt,this.renderer.toneMapping=Or,this.renderer.toneMappingExposure=1.15,this.camera=new on(60,window.innerWidth/window.innerHeight,.1,2600),this.impactEffects=new Qy(this.scene),this.tireEffects=new sM(this.scene)}async initialize(t){await t("Światło, niebo i odbicia…"),this.sunOffset.fromArray(this.map.look.sunOffset??[-90,52,38]),this.scene.environment=tf(this.renderer,this.sunOffset,this.map.look),this.scene.environmentIntensity=.65,this.scene.background=new xt(this.map.look.background??this.map.look.skyHorizon??sd),this.scene.fog=new Sl(this.map.look.fogColor??this.map.look.skyHorizon??sd,this.map.look.fogNear??500,this.map.look.fogFar??2600),await t("Siatka i promienie trasy…"),this.track=new Ry(this.scene,this.renderer,this.map),await this.track.build(t),await t("Światła i cienie…"),this.addLights(),await t("Odbicia otoczenia…"),this.captureCarReflections(),await t("Postprocessing i bloomy…"),this.composer=this.createComposer(),await t("Samochód gracza…");const e=new Fu(this.scene,this.track,{id:0,name:"Gracz",isPlayer:!0,color:3113197,startU:.018,lane:0,maxSpeed:50});this.player=e,this.karts.push(e);const n=[{name:"Czerwony",color:15423319,startU:.002,lane:-3.5,maxSpeed:50,aiPace:.98},{name:"Zielony",color:2600544,startU:.01,lane:3.5,maxSpeed:50,aiPace:1},{name:"Żółty",color:15911244,startU:.026,lane:0,maxSpeed:50,aiPace:1.01}];for(const[i,o]of n.entries()){await t(`Samochód ${o.name}…`);const r=new Fu(this.scene,this.track,{id:i+1,...o,isPlayer:!1});r.aiPace=o.aiPace,this.karts.push(r)}if(this.audio.setOpponentCount(this.karts.length-1),await t("Odbicia aut i skrzynki…"),this.carReflectionTarget)for(const i of this.karts)TM(i.group,this.carReflectionTarget.texture);this.items=new Jy(this.scene,this.track,this.karts,(i,o,r,a)=>{this.handleHit(i,o,r,a)},(i,o)=>{const r=o==="projectile"?"fire":o==="hazard"?"oil":o;this.audio.playEffect(r,i.group.position)},this.map),this.minimap=new o_(Me("minimap"),this.track,this.karts),await t("Sterowanie i interfejs…"),this.touchControls=new DM({onAction:i=>this.handleTouchAction(i),onHoldChange:(i,o)=>{i==="brake"&&!o&&(this.player.reverseLocked=!1)},onPortraitChange:i=>this.setPortraitPaused(i)}),this.onResize(),this.bindEvents(),this.updateCamera(0,!0),this.updateUI(),this.syncAudioButtons()}async prepare(t){await this.audio.prepare(t);const e=this.items.createWarmupGroup();e.group.add(this.impactEffects.createWarmupMesh()),e.group.add(this.impactEffects.createWarmupFlashMesh()),e.group.add(this.tireEffects.createWarmupGroup()),e.group.add(this.track.createWarmupGroup());const n=new Ze(64,64,{type:gn,samples:4});this.scene.add(e.group);const i=this.karts.flatMap(d=>[d.shieldMesh,d.shieldGroundMesh,d.shieldWaveMesh,d.hitFlashMesh,d.hitSmokeMesh,...d.turboFlames,...d.turboStreaks]).filter(d=>!d.visible);i.forEach(d=>{d.visible=!0});const o=this.camera.getWorldDirection(new A);e.place(this.camera.position.clone().addScaledVector(o,8));const r=()=>{const d=this.renderer.getRenderTarget();this.renderer.setRenderTarget(n);try{this.renderer.render(this.scene,this.camera)}finally{this.renderer.setRenderTarget(d)}},a=()=>{const d=[],p=[];this.scene.traverse(m=>{m instanceof To||(d.push({object:m,visible:m.visible}),m.visible=!0,m instanceof lt&&(p.push({mesh:m,frustumCulled:m.frustumCulled}),m.frustumCulled=!1))});const v=this.scene.overrideMaterial,g=new Ae({colorWrite:!1,depthWrite:!1});this.scene.overrideMaterial=g;try{r()}finally{this.scene.overrideMaterial=v,g.dispose();for(const{object:m,visible:y}of d)m.visible=y;for(const{mesh:m,frustumCulled:y}of p)m.frustumCulled=y}},c=this.renderer.getSize(new at),l=this.renderer.getPixelRatio(),h=new at(64,64);let u=!1;const f=()=>{u||(this.renderer.setPixelRatio(l),this.renderer.setSize(c.x,c.y),this.composer.setPixelRatio(l),this.composer.setSize(c.x,c.y),u=!0)};this.renderer.setPixelRatio(1),this.renderer.setSize(h.x,h.y),this.composer.setPixelRatio(1),this.composer.setSize(h.x,h.y);try{await t("Wczytuję tekstury GPU…"),BM(this.renderer,this.scene),e.setLightCount(this.karts.length),await t("Kompiluję shadery sceny…"),a(),e.setLightCount(0),await this.compileForComposer(),r();for(let d=1;d<=this.karts.length;d+=1)await t(`Efekty i światła: ${d}/${this.karts.length}…`),e.setLightCount(d),await this.compileForComposer(),r();await t("Rozgrzewam postprocessing i efekty…"),await this.compilePostprocessing(),e.setLightCount(0),this.composer.render(0),f(),await t("Allokuję bufory GPU…"),this.allocateComposerTargets()}finally{f(),this.scene.remove(e.group),e.dispose(),n.dispose(),i.forEach(d=>{d.visible=!1})}}async compileForComposer(){const t=this.renderer.getRenderTarget();this.renderer.setRenderTarget(this.composer.renderTarget1);try{await this.renderer.compileAsync(this.scene,this.camera)}finally{this.renderer.setRenderTarget(t)}}allocateComposerTargets(){const t=[this.composer.renderTarget1,this.composer.renderTarget2];for(const n of this.composer.passes)n instanceof gi&&t.push(n.renderTargetBright,...n.renderTargetsHorizontal,...n.renderTargetsVertical);const e=this.renderer.getRenderTarget();try{for(const n of t)this.renderer.setRenderTarget(n),this.renderer.clear();this.renderer.setRenderTarget(null),this.renderer.clear()}finally{this.renderer.setRenderTarget(e)}}async compilePostprocessing(){const t=this.composer.passes.find(r=>r instanceof gi),e=this.composer.passes.find(r=>r instanceof fu),n=new _e(2,2),i=new So(-1,1,1,-1,0,1),o=async(r,a)=>{const c=new lt(n,r),l=this.renderer.getRenderTarget();this.renderer.setRenderTarget(a);try{await this.renderer.compileAsync(c,i)}finally{this.renderer.setRenderTarget(l)}};try{if(t){const r=[t.materialHighPassFilter,...t.separableBlurMaterials,t.compositeMaterial,t.blendMaterial];for(const a of r)await o(a,t.renderTargetBright)}if(e){const r=e;r._outputColorSpace=this.renderer.outputColorSpace,r._toneMapping=this.renderer.toneMapping,e.material.defines={},se.getTransfer(this.renderer.outputColorSpace)===he&&(e.material.defines.SRGB_TRANSFER=""),this.renderer.toneMapping===rl?e.material.defines.LINEAR_TONE_MAPPING="":this.renderer.toneMapping===al?e.material.defines.REINHARD_TONE_MAPPING="":this.renderer.toneMapping===cl?e.material.defines.CINEON_TONE_MAPPING="":this.renderer.toneMapping===Or?e.material.defines.ACES_FILMIC_TONE_MAPPING="":this.renderer.toneMapping===ll?e.material.defines.AGX_TONE_MAPPING="":this.renderer.toneMapping===hl&&(e.material.defines.NEUTRAL_TONE_MAPPING=""),e.material.needsUpdate=!0,await o(e.material,null)}}finally{n.dispose()}}start(){if(!this.garagePanel){this.garagePanel=new u_(e=>this.estimateStraight(e),e=>{this.player.tuning={power:e.power/100,grip:e.grip/100,steering:e.steering/100}},()=>this.startFromGarage());const t=this.garagePanel.getTuning();this.player.tuning={power:t.power/100,grip:t.grip/100,steering:t.steering/100}}this.enterGarage(),this.lastFrame=performance.now(),requestAnimationFrame(this.animate)}startFromGarage(){var e,n,i;if(this.state!=="garage")return;const t=((e=this.garagePanel)==null?void 0:e.getTuning())??{power:100,grip:100,steering:100};this.player.tuning={power:t.power/100,grip:t.grip/100,steering:t.steering/100},(n=this.garagePanel)==null||n.setVisible(!1),document.documentElement.classList.remove("garage-active"),this.ui.hud.classList.remove("hidden"),Me("minimap").classList.remove("hidden"),(i=this.touchControls)==null||i.setGarageMode(!1),this.restart()}enterGarage(){var t,e,n,i,o;this.state="garage",this.keys.clear(),this.raceAccumulator=0,this.raceTime=0,this.audio.resetRace(),this.audio.setPaused(!1);for(const r of this.karts)r.reset(),r.updateVisual(0);this.items.reset(),this.impactEffects.reset(),this.tireEffects.reset(),(t=this.touchControls)==null||t.releaseAll(),(e=this.touchControls)==null||e.setRaceControlsVisible(!1),(n=this.touchControls)==null||n.setGarageMode(!0),(i=this.garagePanel)==null||i.setVisible(!0),document.documentElement.classList.add("garage-active"),this.ui.hud.classList.add("hidden"),this.ui.countdown.classList.add("hidden"),this.ui.pause.classList.add("hidden"),this.ui.results.classList.add("hidden"),this.ui.recovery.classList.add("hidden"),Me("minimap").classList.add("hidden"),this.updateGarageCamera(performance.now()),(o=this.garagePanel)==null||o.focusStart()}updateGarageCamera(t){this.updateGarageViewOffset();const e=this.player.group.position,n=t*8e-5;this.camera.position.set(e.x+Math.sin(n)*8,e.y+3.2,e.z+Math.cos(n)*8),this.camera.lookAt(e.x,e.y+.8,e.z),this.updateSun(),this.sky&&this.sky.position.copy(this.camera.position)}updateGarageViewOffset(){const t=window.innerWidth,e=window.innerHeight,n=t>900&&e>500,i=`${t}x${e}`;if(!n){this.clearGarageViewOffset();return}this.garageViewOffsetSize!==i&&(this.camera.setViewOffset(t,e,-t*.18,0,t,e),this.garageViewOffsetSize=i)}clearGarageViewOffset(){this.garageViewOffsetSize&&(this.camera.clearViewOffset(),this.garageViewOffsetSize="")}addLights(){const t=this.map.look,e=new jd(t.hemisphereSky??11127272,t.hemisphereGround??4608570,t.hemisphereIntensity??.65);this.scene.add(e);const n=new Zd(t.sunColor??16765082,t.sunIntensity??4);n.position.copy(this.sunOffset),n.castShadow=!0,n.shadow.mapSize.set(2048,2048),n.shadow.camera.left=-55,n.shadow.camera.right=55,n.shadow.camera.top=55,n.shadow.camera.bottom=-55,n.shadow.camera.near=1,n.shadow.camera.far=300,n.shadow.bias=-12e-5,n.shadow.normalBias=.018,n.shadow.radius=1,n.target.position.set(0,0,0),this.scene.add(n.target),this.scene.add(n),this.sun=n,this.sky=Qd(this.sunOffset,t),this.scene.add(this.sky),this.scene.add(new Kd(t.ambientColor??9284041,t.ambientIntensity??.12))}captureCarReflections(){const t=new Ld(128,{type:gn}),e=new Pd(.5,2600,t);this.map.id==="gory"?e.position.copy(this.track.positionAt(.018,0,8)):e.position.set(0,8,0),this.scene.add(e),e.update(this.renderer,this.scene),this.scene.remove(e);const n=new Gr(this.renderer);this.carReflectionTarget=n.fromCubemap(t.texture),n.dispose(),t.dispose()}createComposer(){const t=this.renderer.getSize(new at),e=this.renderer.getPixelRatio(),n=new Ze(t.x*e,t.y*e,{type:gn,samples:4}),i=new yx(this.renderer,n);i.addPass(new Mx(this.scene,this.camera));const o=new gi(new at(t.x,t.y),.1,.2,1.1);return i.addPass(o),i.addPass(new fu),i}updateSun(){if(!this.sun)return;const t=this.sun,e=this.sunFocus.copy(this.player.group.position);t.target.position.copy(e),t.position.copy(e).add(this.sunOffset),t.target.updateMatrixWorld(),t.updateMatrixWorld(),t.shadow.updateMatrices(t);const n=t.shadow.camera,i=(n.right-n.left)/t.shadow.mapSize.x,o=(n.top-n.bottom)/t.shadow.mapSize.y;this.sunLightSpace.copy(e).applyMatrix4(n.matrixWorldInverse),this.sunLightSpace.x=Math.round(this.sunLightSpace.x/i)*i,this.sunLightSpace.y=Math.round(this.sunLightSpace.y/o)*o,this.sunSnappedFocus.copy(this.sunLightSpace).applyMatrix4(n.matrixWorld),this.sunSnappedFocus.sub(e),t.target.position.copy(e).add(this.sunSnappedFocus),t.position.copy(e).add(this.sunOffset).add(this.sunSnappedFocus),t.target.updateMatrixWorld(),t.updateMatrixWorld(),t.shadow.updateMatrices(t),this.sky&&this.sky.position.copy(e)}renderFrame(t){this.composer.render(t)}bindEvents(){var t;window.addEventListener("resize",()=>this.onResize()),window.addEventListener("orientationchange",()=>this.onResize()),(t=window.visualViewport)==null||t.addEventListener("resize",()=>this.onResize()),window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keyup",this.onKeyUp),window.addEventListener("blur",()=>this.keys.clear()),window.addEventListener("pointerdown",this.onAudioGesture,{capture:!0}),this.ui.restartButton.addEventListener("click",()=>this.restart()),this.ui.pauseGarageButton.addEventListener("click",()=>this.enterGarage()),this.ui.resultsGarageButton.addEventListener("click",()=>this.enterGarage()),this.ui.musicToggle.addEventListener("click",()=>this.toggleMusic()),this.ui.sfxToggle.addEventListener("click",()=>this.toggleSfx())}toggleMusic(){this.audio.unlock(),this.audio.setMusicEnabled(!this.audio.musicEnabled),this.syncAudioButtons()}toggleSfx(){this.audio.unlock(),this.audio.setSfxEnabled(!this.audio.sfxEnabled),this.syncAudioButtons()}syncAudioButtons(){const t=this.audio.musicEnabled,e=this.audio.sfxEnabled;this.ui.musicToggle.setAttribute("aria-pressed",String(t)),this.ui.sfxToggle.setAttribute("aria-pressed",String(e)),this.ui.musicToggle.setAttribute("aria-label",t?"Wyłącz muzykę (M)":"Włącz muzykę (M)"),this.ui.sfxToggle.setAttribute("aria-label",e?"Wyłącz dźwięk (F)":"Włącz dźwięk (F)")}playCountdown(t){!this.audio.unlocked||this.lastCountdownSoundTick===t||(this.audio.playEffect("countdown",void 0,ie(4-t,0,3)),this.lastCountdownSoundTick=t)}usePlayerItem(){if(this.state!=="racing"||this.portraitPaused)return;const t=this.player.item;t&&this.items.useItem(this.player)&&this.showToast(M_[t])}handleTouchAction(t){if(this.state!=="garage"){if(t==="restart"){this.restart();return}this.portraitPaused||(t==="item"?this.usePlayerItem():t==="pause"?this.togglePause():t==="recovery"&&this.state==="racing"&&(this.player.falling||this.player.fallen)&&this.recoverPlayer())}}onResize(){var i;const t=document.documentElement.classList.contains("touch-capable")?window.visualViewport:null,e=(t==null?void 0:t.width)??window.innerWidth,n=(t==null?void 0:t.height)??window.innerHeight;this.camera.aspect=e/n,this.camera.updateProjectionMatrix(),this.state==="garage"?this.updateGarageViewOffset():this.clearGarageViewOffset(),this.renderer.setSize(e,n),this.composer.setSize(e,n),(i=this.minimap)==null||i.resize()}updateAudio(t){var y,x;if(this.audioUpdateAccumulator+=t,this.audioUpdateAccumulator<.05)return;this.audioUpdateAccumulator=0;const e=this.player.falling?this.player.fallPosition:this.player.group.position,n=this.camera.getWorldDirection(new A),i=new A().crossVectors(n,new A(0,1,0)).normalize(),o=M=>({x:M.x,y:M.y,z:M.z}),r=Math.abs(this.player.lane),a=r>Vt/2+Er?"grass":r>Vt/2-.65?"curb":"road",c=this.player.falling?this.player.fallVelocity:this.player.velocity,l=Math.hypot(this.player.speed,this.player.w)*3.6,h=this.player.throttle<0&&Math.abs(this.player.speed)>1,u=this.keys.has("KeyW")||this.keys.has("ArrowUp")||(((y=this.touchControls)==null?void 0:y.isHeld("gas"))??!1),f=this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")||(((x=this.touchControls)==null?void 0:x.isHeld("handbrake"))??!1),d=ie((l-65)/47,0,1),p=Math.abs(this.player.steer)*d*ie((Math.abs(this.player.laneVelocity)+Math.abs(this.player.headingVelocity)*2)/2,0,1),v=h?ie((l-45)/50,0,1)*ie(-this.player.throttle,0,1)*.75:0,g=Math.max(Math.abs(this.player.slipAngle)/.35,this.player.handbrake?.9:0,this.player.skidTime>0?.9:0,p,v),m={player:{speedKmh:l,gear:this.player.gear,throttle:this.player.throttle,braking:h,skid:g>.18,slip:g,steer:this.player.steer,slipAngle:this.player.slipAngle,handbrake:this.state==="countdown"?f:this.player.handbrake,power:this.player.tuning.power,countdown:this.state==="countdown",countdownThrottle:this.state==="countdown"&&u?1:0,surface:a,falling:this.player.falling||this.player.fallen,turbo:this.player.turboTime>0?1:0},listener:{position:o(e),forward:o(n),right:o(i),velocity:o(c)},opponents:this.karts.filter(M=>!M.isPlayer).map(M=>({id:M.id,speedKmh:Math.abs(M.speed)*3.6,gear:M.gear,position:o(M.group.position),velocity:o(M.velocity),active:!M.finished&&!M.falling&&!M.fallen,throttle:M.throttle,handbrake:M.handbrake,power:M.tuning.power,turbo:M.turboTime>0?1:0}))};this.audio.update(m)}updateRace(t){if(this.portraitPaused)return;this.updatePlayerControls();const e=Math.max(1,Math.ceil(t/Oi-1e-7)),n=t/e;for(let i=0;i<e;i+=1){for(const o of this.karts){const r=this.barrierPrevious.get(o);this.barrierPrevious.set(o,{u:(r==null?void 0:r.u)??o.u,lane:(r==null?void 0:r.lane)??o.lane,correctionRemaining:.4})}this.raceTime+=n;for(const o of this.karts)this.updateKart(o,n);for(const o of this.karts)o.updateVisual(n);this.tireEffects.update(n),this.tireEffects.emit(this.player,n),this.resolveKartCollisions(n),this.resolveBarrierCollisions(n),this.items.update(n,this.raceTime),this.impactEffects.update(n),this.checkFinishes();for(const o of this.karts)this.barrierPrevious.set(o,{u:o.u,lane:o.lane,correctionRemaining:.4});if(this.state==="finished")break}this.updateUI(),this.updateCamera(t)}updatePlayerControls(){var r,a,c,l,h;if(this.player.falling||this.player.fallen){this.player.steer=0,this.player.steerTarget=0,this.player.throttle=0,this.player.handbrake=!1;return}const t=this.keys.has("KeyA")||this.keys.has("ArrowLeft")||(((r=this.touchControls)==null?void 0:r.isHeld("left"))??!1),e=this.keys.has("KeyD")||this.keys.has("ArrowRight")||(((a=this.touchControls)==null?void 0:a.isHeld("right"))??!1),n=this.keys.has("KeyW")||this.keys.has("ArrowUp")||(((c=this.touchControls)==null?void 0:c.isHeld("gas"))??!1),i=this.keys.has("KeyS")||this.keys.has("ArrowDown")||(((l=this.touchControls)==null?void 0:l.isHeld("brake"))??!1),o=this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")||(((h=this.touchControls)==null?void 0:h.isHeld("handbrake"))??!1);this.player.steerTarget=(e?1:0)-(t?1:0),this.player.throttle=(n?1:0)-(i?1:0),this.player.handbrake=o}updateKart(t,e){var f;if(t.slowTime=Math.max(0,t.slowTime-e),t.shieldTime=Math.max(0,t.shieldTime-e),t.collisionRecoveryTime=Math.max(0,t.collisionRecoveryTime-e),t.falling||t.fallen||t.finished?t.turboTime=0:t.turboTime=Math.max(0,t.turboTime-e),t.finished){t.throttle=0,t.steer=0,t.steerTarget=0,t.speed=Sn(t.speed,0,5,e),t.w=Sn(t.w,0,5,e),t.handbrake=!1,t.steeringRate=0,t.headingVelocity=0,t.slipAngle=0,t.velocity.set(0,0,0);return}if(t.falling||t.fallen){if(t.throttle=0,t.steer=0,t.speed=0,t.velocity.set(0,0,0),t.falling){if(t.isPlayer&&this.map.id==="gory"&&(t.fallRecoveryTimer=Math.max(0,t.fallRecoveryTimer-e),t.fallRecoveryTimer<=0)){t.falling=!1,t.fallen=!0,t.verticalVelocity=0,(f=this.touchControls)==null||f.setRecoveryVisible(!0),this.ui.recovery.classList.remove("hidden");return}this.updateFallingKart(t,e)}else t.isPlayer||(t.fallRecoveryTimer-=e,t.fallRecoveryTimer<=0&&(t.recoverToTrack(),t.aiTargetLane=0));return}const n=t.isPlayer||t.collisionLaneActive?Ju:xs;if(t.isPlayer){this.updatePlayerPhysics(t,e,n);return}const i=t.lane;this.updateAI(t,e);const o=ie(Math.abs(t.speed)/8,0,1);t.heading=Sn(t.heading+t.headingVelocity*e,t.steer*.25,9,e);const r=this.map.id==="gory"?5:5.5;t.lane+=t.steer*e*r*o*(t.speed<-dn?-1:1),t.headingVelocity*=Math.exp(-7*e),Math.abs(t.headingVelocity)<.001&&(t.headingVelocity=0),t.lane+=t.laneVelocity*e,t.laneVelocity*=Math.exp(-4*e),Math.abs(t.laneVelocity)<.001&&(t.laneVelocity=0);const a=this.track.tangentAt(t.u);a.y=0,a.normalize();const c=new A(-a.z,0,a.x).normalize(),l=t.impactVelocity.dot(a),h=t.impactVelocity.dot(c);if(t.lane+=h*e,this.map.id==="gory"&&!t.collisionLaneActive){const d=5*e;t.lane=i+ie(t.lane-i,-d,d)}t.lane=ie(t.lane,-n,n);const u=Math.abs(t.lane)>Vt/2+Er;t.offroad=u,t.surfaceGrip=(u?.55:1)*(t.slowTime>0?.45:1),this.updateOpponentLongitudinal(t,e,u),t.distance+=(t.speed+l)*e,t.impactVelocity.multiplyScalar(Math.exp(-5*e)),t.impactVelocity.lengthSq()<1e-6&&t.impactVelocity.set(0,0,0),t.lane=ie(t.lane,-n,n),t.recordProgress(),this.resolveBarrierCollisions(e,t),this.updateKartSupport(t,e),t.getVelocity(t.velocity),!t.isPlayer&&t.collisionLaneActive&&t.collisionRecoveryTime<=0&&Math.abs(t.lane)<=this.aiLaneLimitAt(t.u)&&(t.collisionLaneActive=!1)}updateLongitudinal(t,e,n=f_){const i=t.speed,o=Math.abs(i)<dn,r=Math.min(1,t.tuning.grip*t.surfaceGrip);__(t,e);let a=i;if(o)if(t.throttle>0)if(t.reverseLocked=!1,t.handbrake)a=0;else{const c=t.shiftTimer<=0;if(i<0){const l=Math.min(e,-i/24),h=e-l;a=Ar(t,c)*h}else a=i+Ar(t,c)*e}else t.throttle<0?a=t.reverseLocked?0:i-9*e:(t.reverseLocked=!1,a=0);else if(i<0&&t.throttle>0)if(t.reverseLocked=!1,t.handbrake)a=Bi(i,0,(td+Qu)*e);else{const c=Math.min(e,-i/24),l=e-c;a=l>0?Ar(t,t.shiftTimer<=0)*l:i+24*e}else if(i<-5){t.reverseLocked=!1;const c=t.throttle<0?18:td;a=Bi(i,-5,c*e)}else if(t.throttle>0){t.reverseLocked=!1;const c=!t.handbrake&&t.shiftTimer<=0;a=i+Ar(t,c)*e}else t.throttle<0?i>0?(a=sc(i,n*r*e),Math.abs(a)<dn&&(a=0,t.reverseLocked=!0)):(t.reverseLocked=!1,a=Bi(i,-5,9*e)):(t.reverseLocked=!1,a=sc(i,d_*e),Math.abs(a)<dn&&(a=0));if(t.handbrake&&i>0&&(a=sc(a,Qu*e)),t.turboTime>0&&i>dn&&a>dn&&t.throttle>=0&&!t.handbrake&&!t.falling&&!t.fallen){const c=Math.min(1,t.turboTime/af);a=Math.min(a+AM*c*e,CM)}if(t.slowTime>0){const c=t.maxSpeed*.45;a>c&&(a=Sn(a,c,3,e)),a=Math.min(a,c*1.2)}Math.abs(a)<1e-12&&(a=0),t.speed=a,t.longitudinalAcceleration=(t.speed-i)/e}estimateStraight(t){const e={speed:0,tuning:{power:t.power/100,grip:t.grip/100,steering:t.steering/100},surfaceGrip:1,offroad:!1,gear:0,shiftTimer:0,throttle:1,handbrake:!1,reverseLocked:!1,turboTime:0,slowTime:0,maxSpeed:50,falling:!1,fallen:!1,longitudinalAcceleration:0},n=1/60;let i=null;for(let o=0;o<900;o+=1)this.updateLongitudinal(e,n),i===null&&e.speed>=100/3.6&&(i=(o+1)*n);return{zeroTo100:i??15,topSpeed:Math.round(e.speed*3.6)}}updateOpponentLongitudinal(t,e,n){t.offroad=n,t.surfaceGrip=(n?.55:1)*(t.slowTime>0?.45:1),t.handbrake=!1,this.updateLongitudinal(t,e,ed)}updatePlayerPhysics(t,e,n){const i=this.track.tangentAt(t.u);i.y=0,i.normalize();const o=new A(-i.z,0,i.x).normalize(),r=Math.atan2(i.x,i.z),a=r-t.heading,c=new A(Math.sin(a),0,Math.cos(a)),l=new A(-Math.cos(a),0,Math.sin(a)),h=c.clone().multiplyScalar(t.speed).addScaledVector(l,t.w).addScaledVector(o,t.laneVelocity).add(t.impactVelocity);t.laneVelocity=0,t.impactVelocity.set(0,0,0);const u=Math.abs(t.lane)>Vt/2+Er;t.offroad=u,t.surfaceGrip=(u?.55:1)*(t.slowTime>0?.45:1);const f=t.handbrake?.38:1;t.handbrakeGrip=Bi(t.handbrakeGrip,f,(t.handbrake?8:(1-.38)/.35)*e);const d=t.tuning.steering??1,p=d<1?.6+.4*d:1+.2*(d-1),v=t.steerTarget*p,m=9*(t.steerTarget===0||t.steer!==0&&Math.sign(t.steerTarget)!==Math.sign(t.steer)?Math.max(1,d):d**2);t.steer=Bi(t.steer,v,m*e);const y=Math.hypot(t.speed,t.w),x=p_*t.tuning.grip*t.surfaceGrip,M=x*Math.min(1,t.tuning.grip)**-.8;let E;if(t.speed<-dn)E=t.steer*t.speed/6;else{const et=ie(t.speed/7,0,1);if(E=t.handbrake?2.1*t.steer:t.steer*Math.min(2.4,1.5*M/Math.max(y,7))*et,t.speed>1){const ut=Math.atan2(t.w,t.speed);E+=1.6*ut*(t.handbrake?.25:1)}}const S=this.barrierHeading.get(t),_=!!(S&&S.until>this.raceTime&&S.pressDirection!==0&&Math.sign(t.steerTarget)===S.pressDirection);S&&S.until>this.raceTime&&S.pressDirection!==0&&!_&&this.barrierHeading.delete(t),S&&_&&(E=ie(je(S.target-t.heading)*8,-2.2,2.2),t.steer=Bi(t.steer,0,18*e)),t.steeringRate=Sn(t.steeringRate,E,9,e),t.heading=je(t.heading+(t.steeringRate+t.headingVelocity)*e),t.headingVelocity*=Math.exp(-7*e),Math.abs(t.headingVelocity)<.001&&(t.headingVelocity=0);const T=r-t.heading,b=new A(Math.sin(T),0,Math.cos(T)),w=new A(-Math.cos(T),0,Math.sin(T)),R=t.speed;this.updateLongitudinal(t,e),h.addScaledVector(b,t.speed-R);const L=h.dot(w),D=Math.max(.45*x,Math.sqrt(Math.max(0,x*x-(.55*t.longitudinalAcceleration)**2)))*t.handbrakeGrip,N=ie(-12*L,-D,D);h.addScaledVector(w,N*e),t.distance+=h.dot(i)*e,t.lane+=h.dot(o)*e,t.lane=ie(t.lane,-n,n);const k=this.track.tangentAt(t.u),G=Math.atan2(k.x,k.z);S&&_?t.heading=je(t.heading+je(S.target-t.heading)*Math.min(1,e*12)):t.heading=je(t.heading+je(G-r));const $=G-t.heading,X=new A(Math.sin($),0,Math.cos($)),it=new A(-Math.cos($),0,Math.sin($));if(t.speed=h.dot(X),t.w=h.dot(it),t.slipAngle=Math.hypot(t.speed,t.w)<dn?0:t.speed<0?Math.atan2(-t.w,-t.speed):Math.atan2(t.w,t.speed),t.slowTime>0){const et=t.maxSpeed*.45;t.speed>et&&(t.speed=Math.min(Sn(t.speed,et,3,e),et*1.2))}if(u){const et=this.track.positionAt(t.u,t.lane,fn),ut=this.track.groundHeightAt(et.x,et.z)+fn;et.y-ut<=id&&(t.speed=Sn(t.speed,0,.55,e),t.w=Sn(t.w,0,.55,e))}(Math.abs(t.slipAngle)>8*Math.PI/180||t.handbrake)&&y>3&&(t.skidTime=Math.max(t.skidTime,.12),t.skidDirection=Math.sign(t.w)||Math.sign(t.steer)||1),t.recordProgress(),this.resolveBarrierCollisions(e,t),this.updateKartSupport(t,e),t.getVelocity(t.velocity)}updateKartSupport(t,e){var o,r,a,c;if(Math.abs(t.lane)<=Vt/2+Er)return;if(this.map.id==="gory"&&Math.abs(t.lane)>Vt/2+1.25&&!this.track.railingAt(t.u,Math.sign(t.lane))){t.beginFall(),this.audio.playEffect("fall",t.group.position),t.isPlayer&&((o=this.touchControls)==null||o.releaseAll(),(r=this.touchControls)==null||r.setRecoveryVisible(!0),this.ui.recovery.classList.remove("hidden")),this.updateFallingKart(t,e);return}const n=this.track.positionAt(t.u,t.lane,fn),i=this.track.groundHeightAt(n.x,n.z)+fn;n.y-i<=id||(t.beginFall(),this.audio.playEffect("fall",t.group.position),t.isPlayer&&((a=this.touchControls)==null||a.releaseAll(),(c=this.touchControls)==null||c.setRecoveryVisible(!0),this.ui.recovery.classList.remove("hidden")),this.updateFallingKart(t,e))}updateFallingKart(t,e){var u;const n=t.fallPosition.y;t.fallPosition.x+=t.fallVelocity.x*e,t.fallPosition.z+=t.fallVelocity.z*e,t.verticalVelocity-=v_*e,t.fallPosition.y+=t.verticalVelocity*e,t.fallY=t.fallPosition.y;const i=this.track.waterHeightAt(t.fallPosition.x,t.fallPosition.z);if(i!==null&&t.fallPosition.y<i){const f=Math.exp(-4.5*e);t.fallVelocity.x*=f,t.fallVelocity.z*=f,t.verticalVelocity*=Math.exp(-2.5*e)}i!==null&&t.verticalVelocity<=0&&n>=i-.08&&t.fallPosition.y<=i&&this.impactEffects.splash(new A(t.fallPosition.x,i,t.fallPosition.z),bt.clamp(.55+Math.abs(t.verticalVelocity)/14,.55,1));const o=this.track.groundHeightAt(t.fallPosition.x,t.fallPosition.z)+fn,r=this.track.roadSurfaceHeightAt(t.fallPosition.x,t.fallPosition.z,n),a=r===null?Number.NEGATIVE_INFINITY:r+fn-Cn,c=t.verticalVelocity<=0&&n>=a-.12&&t.fallPosition.y<=a,l=i===null?Number.NEGATIVE_INFINITY:i-.65,h=Math.max(o,c?a:Number.NEGATIVE_INFINITY,l);t.fallPosition.y<=h&&(t.fallPosition.y=h,t.fallY=h,t.verticalVelocity=0,i!==null&&l>o&&t.fallVelocity.set(0,0,0),t.falling=!1,t.fallen=!0,t.speed=0,t.fallRecoveryTimer=t.isPlayer?this.map.id==="gory"?t.fallRecoveryTimer:0:1.2,t.isPlayer&&((u=this.touchControls)==null||u.setRecoveryVisible(!0),this.ui.recovery.classList.remove("hidden")))}recoverPlayer(){var t,e;(t=this.touchControls)==null||t.releaseAll(),(e=this.touchControls)==null||e.setRecoveryVisible(!1),this.player.recoverToTrack(),this.audio.playEffect("recover",this.player.group.position),this.ui.recovery.classList.add("hidden"),this.updateCamera(0,!0),this.showToast("Wróciłeś na tor!")}canUseTurboOnStraight(t){for(let e=0;e<=100;e+=10){const n=t.u+e/this.track.length,i=this.track.tangentAt(n-2/this.track.length),o=this.track.tangentAt(n+2/this.track.length),r=Math.atan2(i.x,i.z),a=Math.atan2(o.x,o.z),c=Math.abs(je(a-r));if(4/Math.max(c,1e-4)<=120)return!1}return!0}aiLaneLimitAt(t){if(this.map.id!=="gory")return xs;const e=this.map.openEdges??[];for(const c of e){const l=(c.from+c.to)/2,h=(c.to-c.from)/2+8/this.track.length;if(Math.abs(this.track.deltaU(t,l))<=h)return 4}const n=this.track.tangentAt(t-2/this.track.length),i=this.track.tangentAt(t+2/this.track.length),o=Math.atan2(n.x,n.z),r=Math.atan2(i.x,i.z);return 4/Math.max(Math.abs(je(r-o)),1e-4)<40?4:xs}aiTargetLaneLimitAt(t){if(this.map.id!=="gory")return xs;let e=xs;for(let n=0;n<=45;n+=5)e=Math.min(e,this.aiLaneLimitAt(t+n/this.track.length));return e}updateAI(t,e){const n=this.aiTargetLaneLimitAt(t.u);t.aiDecisionTimer-=e,t.aiDecisionTimer<=0&&(t.aiTargetLane=ie((Math.random()-.5)*(Vt-4),-n,n),t.aiDecisionTimer=2+Math.random()*3),t.aiTargetLane=ie(t.aiTargetLane,-n,n);for(const l of this.karts){if(l===t)continue;const h=(l.routePosition-t.routePosition)*this.track.length;h>0&&h<18&&Math.abs(l.lane-t.lane)<2.5&&(t.aiTargetLane=ie(l.lane+(l.lane>0?-3:3),-n,n))}t.collisionRecoveryTime>0&&(t.aiTargetLane=0),t.steer=ie((t.aiTargetLane-t.lane)*.8,-1,1),t.steerTarget=t.steer;const i=this.player.routePosition-t.routePosition,o=this.player.finished||this.player.falling||this.player.fallen?1:ie(1+i*1.2,.97,1.03),r=t.aiPace,a=Math.min(nd,nd*r)*o;let c=a;for(const l of[0,10,20,35,55,80]){const h=t.u+l/this.track.length,u=this.track.tangentAt(h-2/this.track.length),f=this.track.tangentAt(h+2/this.track.length),d=Math.atan2(u.x,u.z),p=Math.atan2(f.x,f.z),v=Math.abs(je(p-d)),g=4/Math.max(v,1e-4),m=ie(Math.sqrt(m_*Math.max(4,g))*r,g_*r,a),y=Math.sqrt(m*m+2*ed*l);c=Math.min(c,y)}t.speed<c-.5?t.throttle=1:t.speed>c+1?t.throttle=-1:t.throttle=0,t.aiItemTimer-=e,t.item&&t.aiItemTimer<=0&&(t.item==="turbo"&&!this.canUseTurboOnStraight(t)?t.aiItemTimer=.25:(this.items.useItem(t),t.aiItemTimer=2+Math.random()*4))}isRailActiveAt(t,e){var r;const n=this.track.railingRings.length-1;if(n<=0)return!1;const i=(t%1+1)%1,o=Math.round(i*n)%n;return((r=this.track.railingRings[o])==null?void 0:r.sideActive[e===-1?0:1])??!1}nearestActiveRail(t,e){const n=this.track.railingRings.length-1;if(n<=0)return null;const i=(t%1+1)%1,o=Math.round(i*n)%n;let r=null;for(let a=0;a<=16;a+=1){const c=a===0?[o]:[(o-a+n)%n,(o+a)%n];for(const l of c){const h=this.track.railingRings[l];if(!(h!=null&&h.sideActive[e===-1?0:1]))continue;const u=Math.abs(this.track.deltaU(t,h.u)*this.track.length);(!r||u<r.distance)&&(r={ring:h,distance:u})}}return r}applyBarrierDisplacement(t,e,n,i){const o=Math.hypot(e,n);if(o<=1e-8||i.correctionRemaining<=0)return;const r=Math.min(o,i.correctionRemaining),a=r/o;t.applyCollisionDisplacement(e*a,n*a),i.correctionRemaining=Math.max(0,i.correctionRemaining-r)}applyRailImpact(t,e,n,i,o,r,a,c,l=0){var v;const u=(((v=this.barrierHeading.get(t))==null?void 0:v.until)??0)>this.raceTime||o<1.5?0:.1,f=e.clone().multiplyScalar((1+u)*o),d=Math.min(Math.abs(r),4*i);f.addScaledVector(n,-Math.sign(r)*d),this.applyKartImpulse(t,f),this.barrierHeading.set(t,{until:this.raceTime+.35,target:r>=0?0:Math.PI,pressDirection:l}),o>3&&(t.collisionRecoveryTime=Math.max(t.collisionRecoveryTime,.8),t.isPlayer||(t.collisionLaneActive=!0,t.aiTargetLane=0));const p=this.kartCollisionCooldowns.get(a)??Number.NEGATIVE_INFINITY;this.raceTime-p>=.1&&(this.impactEffects.burst(c,e,ie(o/18,.12,1)),o>3&&this.audio.playEffect("collision",c),this.kartCollisionCooldowns.set(a,this.raceTime))}resolveBarrierCollisions(t,e){for(const n of e?[e]:this.karts){if(n.falling||n.fallen||n.finished)continue;const i=this.barrierPrevious.get(n)??{u:n.u,lane:n.lane,correctionRemaining:.4};this.barrierPrevious.has(n)||this.barrierPrevious.set(n,i);const o=this.track.tangentAt(n.u);o.y=0,o.normalize();const r=new A(-o.z,0,o.x).normalize(),a=new A(1,0,0).applyQuaternion(n.group.quaternion),c=new A(0,0,1).applyQuaternion(n.group.quaternion);a.y=0,c.y=0,a.normalize(),c.normalize();const l=1.19*Math.abs(a.dot(r))+2.395*Math.abs(c.dot(r)),h=1.19*Math.abs(a.dot(o))+2.395*Math.abs(c.dot(o)),u=this.track.positionAt(n.u,n.lane).y,f=Vt/2+1.25,d=f-.06,p=f+.06;for(const g of[-1,1]){const m=this.track.railingAt(n.u,g),y=this.track.railingAt(i.u,g),x=m??y;if(!x||Math.abs(u-x.point.y)>2.5)continue;const M=this.isRailActiveAt(n.u,g),E=this.isRailActiveAt(i.u,g);if(M!==E||!M&&!E){const N=this.nearestActiveRail(M?n.u:i.u,g);if(N&&Math.abs(u-N.ring.point.y)<=2.5){const k=g*n.lane;if(Math.abs(k-f)<=l+.15){const G=this.track.deltaU(N.ring.u,i.u)*this.track.length,$=this.track.deltaU(N.ring.u,n.u)*this.track.length,X=Math.min(Math.abs(G),Math.abs($)),it=h+.07-X;if(it>0&&X<=h+.4){const et=G>=0?-1:1;this.applyBarrierDisplacement(n,et*it,0,i);const ut=o.clone().multiplyScalar(et),q=n.getVelocity(new A),nt=-q.dot(ut),B=q.dot(o);nt>.02&&this.applyRailImpact(n,ut,o,t,nt,B,`rail-end:${n.id}:${g}`,N.ring.sideCenters[g===-1?0:1]),n.syncAfterCollision();continue}}}}if(!M&&!E)continue;const S=g*i.lane>=f,_=g*n.lane,T=this.barrierHeading.get(n);n.isPlayer&&T&&T.until>this.raceTime&&Math.sign(n.steerTarget)===T.pressDirection&&Math.abs(_-f)<=l+1&&(T.until=this.raceTime+.35);let b,w;if(S){const N=p-(_-l);if(N<=0)continue;b=N,w=r.clone().multiplyScalar(g)}else{const N=_+l-(d+.05);if(N<=0)continue;b=-N,w=r.clone().multiplyScalar(-g)}this.applyBarrierDisplacement(n,0,g*b,i);const R=n.getVelocity(new A),L=-R.dot(w),D=R.dot(o);if(L>.02){const N=x.sideCenters[g===-1?0:1].clone().addScaledVector(w,.06);this.applyRailImpact(n,w,o,t,L,D,`rail:${n.id}:${g}`,N,S?-g:g)}else this.barrierHeading.set(n,{until:this.raceTime+.35,target:D>=0?0:Math.PI,pressDirection:S?-g:g});n.syncAfterCollision()}const v=this.track.positionAt(n.u,n.lane,fn);for(const g of this.track.tireBarriers){if(u+1.9<g.ground||u-.1>g.top)continue;const m=g.point.clone().sub(v);m.y=0;const y=m.dot(a),x=m.dot(c),M=Math.abs(y)<1.19&&Math.abs(x)<2.395;let E=ie(y,-1.19,1.19),S=ie(x,-2.395,2.395);if(M){const N=1.19-Math.abs(y),k=2.395-Math.abs(x);N<k?E=Math.sign(y||1)*1.19:S=Math.sign(x||1)*2.395}const _=v.clone().addScaledVector(a,E).addScaledVector(c,S);_.y=v.y;const T=_.clone().sub(g.point);T.y=0;let b=T.length();if(!M&&b>=g.radius)continue;b<1e-5?(T.copy(v).sub(g.point),T.y=0,b=T.length(),b<1e-5?T.copy(c):T.normalize()):T.normalize();const w=M?b+g.radius:g.radius-b;if(w<=0)continue;const R=T.clone().multiplyScalar(w);this.applyBarrierDisplacement(n,R.dot(o),R.dot(r),i);const D=-n.getVelocity(new A).dot(T);if(D>.02){this.applyKartImpulse(n,T.clone().multiplyScalar(1.5*D));const N=`tire:${n.id}:${g.u}:${g.side}`,k=this.kartCollisionCooldowns.get(N)??Number.NEGATIVE_INFINITY;this.raceTime-k>=.1&&(this.impactEffects.burst(_,T,ie(D/18,.12,1)),D>3&&this.audio.playEffect("collision",_),this.kartCollisionCooldowns.set(N,this.raceTime)),D>3&&(n.collisionRecoveryTime=Math.max(n.collisionRecoveryTime,.8),n.isPlayer||(n.collisionLaneActive=!0,n.aiTargetLane=0))}n.syncAfterCollision()}n.syncAfterCollision()}}resolveKartCollisions(t=Oi){const e=this.karts.filter(l=>!l.falling&&!l.fallen),n=new Set(this.kartContactPairs),i=new Set,o=new Map;for(let l=0;l<e.length;l+=1)for(let h=l+1;h<e.length;h+=1){const u=e[l],f=e[h];if(u.finished||f.finished)continue;const d=`${u.id}:${f.id}`,p=Cx(u,f);p&&o.set(d,p)}const r=new Set,a=new Map(e.map(l=>[l,.4])),c=(l,h)=>{const u=a.get(l)??0,f=h.length();if(u<=0||f<1e-8)return;const d=Math.min(u,f);h.multiplyScalar(d/f),a.set(l,u-d),this.displaceKartAfterCollision(l,h)};for(let l=0;l<6;l+=1){let h=!1;for(let u=0;u<e.length;u+=1)for(let f=u+1;f<e.length;f+=1){const d=e[u],p=e[f];if(d.finished||p.finished)continue;const v=`${d.id}:${p.id}`,g=o.get(v);let m=Ax(d,p);if(g&&(!m||m.normal.dot(g.normal)<-.25)){const S=Rx(d,p,g.normal);S&&S.depth>.15&&g.depth>.05?m=S:m||(m=null)}if(!m)continue;const y=n.has(v);if(m.depth<=.001){y&&i.add(v);continue}h=!0,i.add(v);const x=!y;r.has(v)||(r.add(v),this.applyKartCollisionResponse(d,p,m,t,v,x));const M=Math.min(m.depth+.012,1),E=m.normal.clone().multiplyScalar(M*.5);d.finished?c(p,E):p.finished?c(d,E.clone().negate()):(c(d,E.clone().negate()),c(p,E)),d.syncAfterCollision(),p.syncAfterCollision()}if(!h)break}this.kartContactPairs.clear();for(const l of i)this.kartContactPairs.add(l);for(const l of this.karts){const h=l.isPlayer||l.collisionLaneActive?Ju:xs;l.lane=ie(l.lane,-h,h)}}displaceKartAfterCollision(t,e){const n=this.track.tangentAt(t.u);n.y=0,n.normalize();const i=new A(-n.z,0,n.x).normalize();t.applyCollisionDisplacement(e.dot(n),e.dot(i))}applyKartCollisionResponse(t,e,n,i,o,r){const a=n.normal,c=t.getVelocity(new A),l=e.getVelocity(new A),h=l.clone().sub(c),u=h.dot(a),f=ie(-u/18,0,1),d=t.finished?0:.5,p=e.finished?0:.5,v=d+p;if(r&&(t.collisionRecoveryTime=Math.max(t.collisionRecoveryTime,1.4),e.collisionRecoveryTime=Math.max(e.collisionRecoveryTime,1.4)),t.isPlayer||(t.collisionLaneActive=!0,t.aiTargetLane=0),e.isPlayer||(e.collisionLaneActive=!0,e.aiTargetLane=0),u<-.15&&v>0){const y=Math.min(18,-(1.16*u)/v),x=a.clone().multiplyScalar(y),M=new A(-a.z,0,a.x).normalize(),E=h.dot(M),S=y*(.12+f*.18),_=ie(-E/v,-S,S);x.addScaledVector(M,_);const T=x.clone().multiplyScalar(-d),b=x.clone().multiplyScalar(p);if(this.applyKartImpulse(t,T),this.applyKartImpulse(e,b),r){const w=(R,L)=>{if(R.finished||L<=.5)return;const D=Math.sign(R.speed)||1,N=Math.min(Math.abs(R.speed)*.065*f,2.8);R.speed-=D*N};if(w(t,c.dot(a)),w(e,l.dot(a.clone().negate())),f>.2){const R=(L,D)=>{if(L.finished)return;const N=n.point.clone().sub(L.group.position),k=N.z*D.x-N.x*D.z;L.headingVelocity=ie(L.headingVelocity+k*.022,-1.1,1.1)};R(t,T),R(e,b)}}}const g=Math.max(f,n.depth>.08?.12:0),m=this.kartCollisionCooldowns.get(o)??Number.NEGATIVE_INFINITY;r&&g>.08&&this.raceTime-m>=.08&&(this.impactEffects.burst(n.point,a,g),this.audio.playEffect("collision",n.point),this.kartCollisionCooldowns.set(o,this.raceTime))}applyKartImpulse(t,e){if(t.finished||e.lengthSq()<1e-8)return;if(t.isPlayer){t.applyWorldImpulse(e);return}const n=this.track.tangentAt(t.u);n.y=0,n.normalize();let i=n.clone();if(t.isPlayer){const a=Math.atan2(n.x,n.z);i.set(Math.sin(a-t.heading),0,Math.cos(a-t.heading))}const o=e.dot(i)*.72;t.speed+=o;const r=e.clone().addScaledVector(i,-o);t.impactVelocity.add(r),t.impactVelocity.length()>5&&t.impactVelocity.setLength(5)}checkFinishes(){for(const t of this.karts)!t.finished&&t.completedLaps>=ro&&(t.finished=!0,t.finishTime=this.raceTime,t.speed=0,t.w=0,t.handbrake=!1,t.steeringRate=0,t.headingVelocity=0,t.slipAngle=0,t.isPlayer&&this.finishRace())}getSortedKarts(){return[...this.karts].sort((t,e)=>t.finished&&e.finished?(t.finishTime??1/0)-(e.finishTime??1/0):t.finished?-1:e.finished?1:e.routePosition-t.routePosition)}finishRace(){var n,i,o;this.audio.playEffect("finish"),this.state="finished",this.keys.clear(),(n=this.touchControls)==null||n.releaseAll(),(i=this.touchControls)==null||i.setRecoveryVisible(!1),this.ui.countdown.classList.add("hidden"),this.ui.pause.classList.add("hidden"),this.ui.results.classList.remove("hidden"),this.ui.recovery.classList.add("hidden"),(o=this.touchControls)==null||o.setRaceControlsVisible(!1);const t=this.getSortedKarts(),e=t.indexOf(this.player)+1;this.ui.resultsTitle.textContent=e===1?"Zwycięstwo!":`Meta — ${e}. miejsce`,this.ui.resultsList.innerHTML=t.map((r,a)=>{const c=r.finished&&r.finishTime!==null?rd(r.finishTime):`${Math.min(ro,r.completedLaps+1)} / ${ro} okr.`;return`<div class="result-row${r.isPlayer?" player":""}"><span class="result-position">${a+1}</span><span>${r.name}</span><span class="result-time">${c}</span></div>`}).join("")}restart(){var t,e,n,i,o,r;this.audio.resetRace(),this.audio.setPaused(!1),this.countdownTick=3,this.lastCountdownSoundTick=null;for(const a of this.karts)a.reset();this.items.reset(),this.state="countdown",this.countdown=3,this.startFlash=0,this.raceTime=0,this.raceAccumulator=0,this.kartCollisionCooldowns.clear(),this.kartContactPairs.clear(),this.barrierPrevious.clear(),this.barrierHeading.clear(),this.impactEffects.reset(),this.tireEffects.reset(),this.keys.clear(),document.activeElement instanceof HTMLElement&&document.activeElement.blur(),(t=this.touchControls)==null||t.releaseAll(),(e=this.touchControls)==null||e.setRecoveryVisible(!1),(n=this.touchControls)==null||n.setGarageMode(!1),(i=this.garagePanel)==null||i.setVisible(!1),document.documentElement.classList.remove("garage-active"),this.ui.hud.classList.remove("hidden"),Me("minimap").classList.remove("hidden"),this.ui.countdown.classList.remove("hidden"),this.ui.countdownText.textContent="3",this.ui.pause.classList.add("hidden"),this.ui.results.classList.add("hidden"),this.ui.toast.classList.add("hidden"),this.ui.recovery.classList.add("hidden"),this.clearGarageViewOffset(),this.updateCamera(0,!0),this.updateUI(),(o=this.minimap)==null||o.resize(),(r=this.minimap)==null||r.update(0,!0),this.lastFrame=performance.now(),this.playCountdown(3)}togglePause(){var t,e,n,i,o;if(this.state!=="garage")if(this.state==="racing"){this.state="paused",this.audio.setPaused(!0),this.raceAccumulator=0,(t=this.touchControls)==null||t.releaseAll(),(e=this.touchControls)==null||e.setRecoveryVisible(!1);for(const r of this.karts)r.interpolateVisual(1);this.items.interpolate(1),this.updateCamera(0),this.ui.pause.classList.remove("hidden"),(n=this.touchControls)==null||n.setRaceControlsVisible(!1)}else this.state==="paused"&&(this.state="racing",this.audio.setPaused(!1),this.raceAccumulator=0,this.ui.pause.classList.add("hidden"),(i=this.touchControls)==null||i.setRaceControlsVisible(!0),(o=this.touchControls)==null||o.setRecoveryVisible(this.player.falling||this.player.fallen),this.lastFrame=performance.now())}setPortraitPaused(t){var e;this.portraitPaused!==t&&(this.portraitPaused=t,this.audio.setPaused(this.state!=="garage"&&(t||this.state==="paused")),this.raceAccumulator=0,t?(e=this.touchControls)==null||e.releaseAll():this.lastFrame=performance.now())}handleHit(t,e,n,i){const o=e.isPlayer?"Ty":e.name;if(t.shieldTime>0){t.shieldTime=0;const c=i?i.clone().sub(t.group.position):t.group.position.clone().sub(e.group.position);c.y=0,c.lengthSq()<.001?c.set(1,0,0):c.normalize();const l=(i==null?void 0:i.clone())??t.group.position.clone();i||(l.y=t.group.position.y+(n==="projectile"?.6:.95)),t.triggerShieldBlock(l),this.impactEffects.burst(l,c,.55,n==="projectile"?0:1),this.audio.playEffect("shieldBlock",l),t.isPlayer&&this.showToast(`Tarcza obroniła przed ${o}!`);return}const r=t.lane>=e.lane?1:-1;t.slowTime=n==="projectile"?2.2:1.5;const a=n==="projectile"?.42:.62;if(t.speed*=a,t.w*=a,t.triggerHit(n,r),this.audio.playEffect(n==="projectile"?"hit":"oilHit",t.group.position),n==="projectile"){const c=i?i.clone().sub(t.group.position):t.group.position.clone().sub(e.group.position);c.y=0,c.lengthSq()<.001?c.set(1,0,0):c.normalize();const l=(i==null?void 0:i.clone())??t.group.position.clone();i||(l.y=t.group.position.y+.6),this.impactEffects.burst(l,c,.8,0)}t.isPlayer?this.showToast(n==="projectile"?`Trafiony pociskiem od ${o}!`:`Plamą oleju od ${o} — krótki poślizg!`):e.isPlayer&&this.showToast(n==="projectile"?`Trafiłeś ${t.name} pociskiem!`:`Trafiłeś ${t.name} plamą oleju!`)}updateCamera(t,e=!1){const n=this.track.tangentAt(this.player.u);if(this.player.falling||this.player.fallen){const T=this.track.tangentAt(this.player.u),b=Math.sign(this.player.lane)||1;this.cameraTrackOutward.set(-T.z,0,T.x).normalize().multiplyScalar(b),this.cameraDesiredOffset.copy(this.cameraTrackOutward).multiplyScalar(8),this.cameraDesiredOffset.y=10,this.cameraDesiredLookOffset.copy(this.cameraTrackOutward).multiplyScalar(-4),this.cameraDesiredLookOffset.y=.8,e||!this.cameraInitialized||!this.cameraFallView?(this.cameraOffset.copy(this.cameraDesiredOffset),this.cameraLookOffset.copy(this.cameraDesiredLookOffset),this.cameraPreviousOffset.copy(this.cameraOffset),this.cameraPreviousLookOffset.copy(this.cameraLookOffset)):t>0&&(this.cameraPreviousOffset.copy(this.cameraOffset),this.cameraPreviousLookOffset.copy(this.cameraLookOffset),this.cameraOffset.copy(this.cameraDesiredOffset),this.cameraLookOffset.copy(this.cameraDesiredLookOffset)),this.cameraFallView=!0,this.cameraInitialized=!0,(t===0||e)&&this.interpolateCamera(1);return}this.cameraForward.copy(n),this.cameraForward.y=0,this.cameraForward.lengthSq()<.001?this.cameraForward.set(Math.sin(this.cameraHeading),0,Math.cos(this.cameraHeading)):this.cameraForward.normalize(),this.cameraCarForward.set(0,0,1).applyQuaternion(this.player.group.quaternion),this.cameraCarForward.y=0,this.cameraCarForward.lengthSq()<.001?this.cameraCarForward.copy(this.cameraForward):this.cameraCarForward.normalize(),this.cameraVelocityForward.copy(this.player.velocity),this.cameraVelocityForward.y=0;const i=Math.atan2(this.cameraForward.x,this.cameraForward.z),o=Math.atan2(this.cameraCarForward.x,this.cameraCarForward.z),r=this.cameraVelocityForward.lengthSq()>.01?Math.atan2(this.cameraVelocityForward.x,this.cameraVelocityForward.z):o,a=o+je(r-o)*.5,c=je(a-i),l=bt.smoothstep(Math.abs(this.player.lane),5,9),h=bt.smoothstep(Math.abs(c),45*Math.PI/180,70*Math.PI/180),u=bt.smoothstep(Math.abs(this.player.slipAngle),8*Math.PI/180,24*Math.PI/180),f=Math.max(l,h,u),d=bt.lerp(35*Math.PI/180,Math.PI,f),p=je(i+ie(c,-d,d)),v=e||!this.cameraInitialized||this.cameraFallView;this.cameraFallView=!1;const g=this.player.turboTime>0&&this.player.speed>dn&&this.player.throttle>=0&&!this.player.handbrake&&!this.player.falling&&!this.player.fallen?7:0;this.cameraTurboFov=v?g:Sn(this.cameraTurboFov,g,28,t);const m=60+this.cameraTurboFov;Math.abs(this.camera.fov-m)>.001&&(this.camera.fov=m,this.camera.updateProjectionMatrix());const y=Math.hypot(this.player.speed,this.player.w),x=11.7+5.3*ie(y/this.player.maxSpeed,0,1);if(v)this.cameraHeading=p,this.cameraSpeed=y,this.cameraDistance=x;else if(t>0){this.cameraPreviousOffset.copy(this.cameraOffset),this.cameraPreviousLookOffset.copy(this.cameraLookOffset),this.cameraSpeed=Sn(this.cameraSpeed,y,4,t);const T=ie(this.cameraSpeed/this.player.maxSpeed,0,1);this.cameraDistance=Sn(this.cameraDistance,11.7+5.3*T,2.8,t);const w=je(p-this.cameraHeading)*(1-Math.exp(-12*t)),R=4*t;this.cameraHeading=je(this.cameraHeading+ie(w,-R,R))}const M=ie(this.cameraSpeed/this.player.maxSpeed,0,1),E=this.cameraForward.set(Math.sin(this.cameraHeading),0,Math.cos(this.cameraHeading)),S=6+.8*M,_=Math.sqrt(Math.max(.01,this.cameraDistance*this.cameraDistance-S*S));this.cameraDesiredOffset.copy(E).multiplyScalar(-_),this.cameraDesiredOffset.y=S,this.cameraDesiredLookOffset.copy(E).multiplyScalar(5),this.cameraDesiredLookOffset.y=1,v?(this.cameraOffset.copy(this.cameraDesiredOffset),this.cameraLookOffset.copy(this.cameraDesiredLookOffset),this.cameraPreviousOffset.copy(this.cameraOffset),this.cameraPreviousLookOffset.copy(this.cameraLookOffset)):t>0&&(this.cameraOffset.lerp(this.cameraDesiredOffset,1-Math.exp(-5.5*t)),this.cameraLookOffset.copy(this.cameraDesiredLookOffset)),this.cameraInitialized=!0,(t===0||e)&&this.interpolateCamera(1)}interpolateCamera(t){this.updateSun();const e=ie(t,0,1);this.cameraRenderOffset.lerpVectors(this.cameraPreviousOffset,this.cameraOffset,e),this.cameraRenderLookOffset.lerpVectors(this.cameraPreviousLookOffset,this.cameraLookOffset,e);const n=this.player.group.position;this.cameraDesired.copy(n).add(this.cameraRenderOffset),this.camera.position.copy(this.cameraDesired),this.cameraLook.copy(n).add(this.cameraRenderLookOffset),this.camera.lookAt(this.cameraLook),this.track.updateSignOcclusion(this.camera.position,this.player.group.position)}updateUI(){var n,i;const t=Math.min(ro,this.player.completedLaps+1),e=this.getSortedKarts().indexOf(this.player)+1;this.ui.lap.textContent=`${t} / ${ro}`,this.ui.position.textContent=`${e} / ${this.karts.length}`,this.ui.time.textContent=rd(this.raceTime),this.ui.speed.textContent=String(Math.round(Math.hypot(this.player.speed,this.player.w)*3.6)),this.ui.itemName.textContent=this.player.item?y_[this.player.item]:"PUSTY",this.ui.itemSlot.classList.toggle("has-item",!!this.player.item),(n=this.touchControls)==null||n.setRaceControlsVisible(this.state!=="paused"&&this.state!=="finished"),(i=this.touchControls)==null||i.setRecoveryVisible(this.state==="racing"&&(this.player.falling||this.player.fallen))}showToast(t){this.ui.toast.textContent=t,this.ui.toast.classList.remove("hidden"),this.toastTimer!==null&&window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>{this.ui.toast.classList.add("hidden"),this.toastTimer=null},1800)}}const Fn=FM(),$r=new OM(Fn),Vl=Ol();Fn==null||Fn.update(.08,`Mapa: ${Vl.name}. Kod pobrany. Przygotowuję renderer…`);const ad=s=>$r.step(s,`${s} · ${Vl.name}`);async function S_(){const s=document.querySelector("#game-canvas");if(!s)throw new Error("Nie znaleziono canvasa gry.");const t=new w_(s,Vl);await t.initialize(ad),await t.prepare(ad),await $r.step("Gotowe i zniknięcie…","Gotowe. Za chwilę start!"),await(Fn==null?void 0:Fn.finish()),$r.finish(),t.start()}S_().catch(s=>{$r.stop(),console.error("Nie udało się uruchomić gry:",s),Fn==null||Fn.fail("Nie udało się uruchomić gry. Sprawdź WebGL i spróbuj ponownie.")});
