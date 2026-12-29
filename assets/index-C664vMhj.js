var ku=Object.defineProperty;var Vu=(s,t,e)=>t in s?ku(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var D=(s,t,e)=>Vu(s,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const nc="170",Gu=0,Wc=1,Hu=2,Fh=1,Oh=2,Un=3,ni=0,He=1,Bt=2,On=0,Qi=1,mn=2,Xc=3,Yc=4,Wu=5,vi=100,Xu=101,Yu=102,qu=103,$u=104,Zu=200,ju=201,Ku=202,Ju=203,aa=204,ca=205,Qu=206,td=207,ed=208,nd=209,id=210,sd=211,rd=212,od=213,ad=214,la=0,ha=1,ua=2,is=3,da=4,fa=5,pa=6,ma=7,ic=0,cd=1,ld=2,Qn=0,sc=1,rc=2,oc=3,Qr=4,hd=5,ac=6,cc=7,Bh=300,ss=301,rs=302,ga=303,va=304,co=306,_e=1e3,_i=1001,xa=1002,tn=1003,ud=1004,sr=1005,Qe=1006,xo=1007,yi=1008,Tn=1009,kh=1010,Vh=1011,Ws=1012,lc=1013,Mi=1014,yn=1015,on=1016,hc=1017,uc=1018,os=1020,Gh=35902,Hh=1021,Wh=1022,rn=1023,Xh=1024,Yh=1025,ts=1026,as=1027,dc=1028,fc=1029,qh=1030,pc=1031,mc=1033,Yr=33776,qr=33777,$r=33778,Zr=33779,_a=35840,ya=35841,Ma=35842,Sa=35843,wa=36196,ba=37492,Ta=37496,Ea=37808,Aa=37809,Ca=37810,Ra=37811,Pa=37812,La=37813,Ia=37814,Da=37815,Ua=37816,Na=37817,za=37818,Fa=37819,Oa=37820,Ba=37821,jr=36492,ka=36494,Va=36495,$h=36283,Ga=36284,Ha=36285,Wa=36286,dd=3200,fd=3201,gc=0,pd=1,Kn="",jt="srgb",hs="srgb-linear",lo="linear",ce="srgb",Ai=7680,qc=519,md=512,gd=513,vd=514,Zh=515,xd=516,_d=517,yd=518,Md=519,Xa=35044,Sd=35048,$c="300 es",zn=2e3,to=2001;class us{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}}const Ue=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Zc=1234567;const es=Math.PI/180,Xs=180/Math.PI;function Mn(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ue[s&255]+Ue[s>>8&255]+Ue[s>>16&255]+Ue[s>>24&255]+"-"+Ue[t&255]+Ue[t>>8&255]+"-"+Ue[t>>16&15|64]+Ue[t>>24&255]+"-"+Ue[e&63|128]+Ue[e>>8&255]+"-"+Ue[e>>16&255]+Ue[e>>24&255]+Ue[n&255]+Ue[n>>8&255]+Ue[n>>16&255]+Ue[n>>24&255]).toLowerCase()}function Ee(s,t,e){return Math.max(t,Math.min(e,s))}function vc(s,t){return(s%t+t)%t}function wd(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function bd(s,t,e){return s!==t?(e-s)/(t-s):0}function Bs(s,t,e){return(1-e)*s+e*t}function Td(s,t,e,n){return Bs(s,t,1-Math.exp(-e*n))}function Ed(s,t=1){return t-Math.abs(vc(s,t*2)-t)}function Ad(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Cd(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Rd(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Pd(s,t){return s+Math.random()*(t-s)}function Ld(s){return s*(.5-Math.random())}function Id(s){s!==void 0&&(Zc=s);let t=Zc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Dd(s){return s*es}function Ud(s){return s*Xs}function Nd(s){return(s&s-1)===0&&s!==0}function zd(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Fd(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Od(s,t,e,n,i){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),m=o((n-t)/2);switch(i){case"XYX":s.set(a*h,c*u,c*f,a*l);break;case"YZY":s.set(c*f,a*h,c*u,a*l);break;case"ZXZ":s.set(c*u,c*f,a*h,a*l);break;case"XZX":s.set(a*h,c*m,c*d,a*l);break;case"YXY":s.set(c*d,a*h,c*m,a*l);break;case"ZYZ":s.set(c*m,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function pn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ue(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Ot={DEG2RAD:es,RAD2DEG:Xs,generateUUID:Mn,clamp:Ee,euclideanModulo:vc,mapLinear:wd,inverseLerp:bd,lerp:Bs,damp:Td,pingpong:Ed,smoothstep:Ad,smootherstep:Cd,randInt:Rd,randFloat:Pd,randFloatSpread:Ld,seededRandom:Id,degToRad:Dd,radToDeg:Ud,isPowerOfTwo:Nd,ceilPowerOfTwo:zd,floorPowerOfTwo:Fd,setQuaternionFromProperEuler:Od,normalize:ue,denormalize:pn};class tt{constructor(t=0,e=0){tt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class qt{constructor(t,e,n,i,r,o,a,c,l){qt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l)}set(t,e,n,i,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],v=i[0],g=i[3],p=i[6],y=i[1],x=i[4],_=i[7],E=i[2],b=i[5],T=i[8];return r[0]=o*v+a*y+c*E,r[3]=o*g+a*x+c*b,r[6]=o*p+a*_+c*T,r[1]=l*v+h*y+u*E,r[4]=l*g+h*x+u*b,r[7]=l*p+h*_+u*T,r[2]=f*v+d*y+m*E,r[5]=f*g+d*x+m*b,r[8]=f*p+d*_+m*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,m=e*u+n*f+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return t[0]=u*v,t[1]=(i*l-h*n)*v,t[2]=(a*n-i*o)*v,t[3]=f*v,t[4]=(h*e-i*c)*v,t[5]=(i*r-a*e)*v,t[6]=d*v,t[7]=(n*c-l*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-i*l,i*c,-i*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(_o.makeScale(t,e)),this}rotate(t){return this.premultiply(_o.makeRotation(-t)),this}translate(t,e){return this.premultiply(_o.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const _o=new qt;function jh(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function eo(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Bd(){const s=eo("canvas");return s.style.display="block",s}const jc={};function Ns(s){s in jc||(jc[s]=!0,console.warn(s))}function kd(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Vd(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Gd(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ne={enabled:!0,workingColorSpace:hs,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ce&&(s.r=Bn(s.r),s.g=Bn(s.g),s.b=Bn(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ce&&(s.r=ns(s.r),s.g=ns(s.g),s.b=ns(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Kn?lo:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Bn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ns(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const Kc=[.64,.33,.3,.6,.15,.06],Jc=[.2126,.7152,.0722],Qc=[.3127,.329],tl=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),el=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ne.define({[hs]:{primaries:Kc,whitePoint:Qc,transfer:lo,toXYZ:tl,fromXYZ:el,luminanceCoefficients:Jc,workingColorSpaceConfig:{unpackColorSpace:jt},outputColorSpaceConfig:{drawingBufferColorSpace:jt}},[jt]:{primaries:Kc,whitePoint:Qc,transfer:ce,toXYZ:tl,fromXYZ:el,luminanceCoefficients:Jc,outputColorSpaceConfig:{drawingBufferColorSpace:jt}}});let Ci;class Hd{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ci===void 0&&(Ci=eo("canvas")),Ci.width=t.width,Ci.height=t.height;const n=Ci.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ci}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=eo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Bn(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Bn(e[n]/255)*255):e[n]=Bn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Wd=0;class Kh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=Mn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(yo(i[o].image)):r.push(yo(i[o]))}else r=yo(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function yo(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Hd.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Xd=0;class Ae extends us{constructor(t=Ae.DEFAULT_IMAGE,e=Ae.DEFAULT_MAPPING,n=_i,i=_i,r=Qe,o=yi,a=rn,c=Tn,l=Ae.DEFAULT_ANISOTROPY,h=Kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=Mn(),this.name="",this.source=new Kh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new tt(0,0),this.repeat=new tt(1,1),this.center=new tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Bh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case _e:t.x=t.x-Math.floor(t.x);break;case _i:t.x=t.x<0?0:1;break;case xa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case _e:t.y=t.y-Math.floor(t.y);break;case _i:t.y=t.y<0?0:1;break;case xa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ae.DEFAULT_IMAGE=null;Ae.DEFAULT_MAPPING=Bh;Ae.DEFAULT_ANISOTROPY=1;class de{constructor(t=0,e=0,n=0,i=1){de.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],m=c[9],v=c[2],g=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(l+1)/2,_=(d+1)/2,E=(p+1)/2,b=(h+f)/4,T=(u+v)/4,C=(m+g)/4;return x>_&&x>E?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=b/n,r=T/n):_>E?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=b/i,r=C/i):E<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(E),n=T/r,i=C/r),this.set(n,i,r,e),this}let y=Math.sqrt((g-m)*(g-m)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(u-v)/y,this.z=(f-h)/y,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Yd extends us{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qe,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Ae(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Kh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Xe extends Yd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Jh extends Ae{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=tn,this.minFilter=tn,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class qd extends Ae{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=tn,this.minFilter=tn,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Le{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3];const f=r[o+0],d=r[o+1],m=r[o+2],v=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=m,t[e+3]=v;return}if(u!==v||c!==f||l!==d||h!==m){let g=1-a;const p=c*f+l*d+h*m+u*v,y=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const E=Math.sqrt(x),b=Math.atan2(E,p*y);g=Math.sin(g*b)/E,a=Math.sin(a*b)/E}const _=a*y;if(c=c*g+f*_,l=l*g+d*_,h=h*g+m*_,u=u*g+v*_,g===1-a){const E=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=E,l*=E,h*=E,u*=E}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){const a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+h*u+c*d-l*f,t[e+1]=c*m+h*f+l*u-a*d,t[e+2]=l*m+h*d+a*f-c*u,t[e+3]=h*m-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(r/2),f=c(n/2),d=c(i/2),m=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"YZX":this._x=f*h*u+l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u-f*d*m;break;case"XZY":this._x=f*h*u-l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-i)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+l)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ee(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class S{constructor(t=0,e=0,n=0){S.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(nl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(nl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=i+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Mo.copy(this).projectOnVector(t),this.sub(Mo)}reflect(t){return this.sub(Mo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Mo=new S,nl=new Le;class wi{constructor(t=new S(1/0,1/0,1/0),e=new S(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(hn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(hn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=hn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,hn):hn.fromBufferAttribute(r,o),hn.applyMatrix4(t.matrixWorld),this.expandByPoint(hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),rr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),rr.copy(n.boundingBox)),rr.applyMatrix4(t.matrixWorld),this.union(rr)}const i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,hn),hn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(vs),or.subVectors(this.max,vs),Ri.subVectors(t.a,vs),Pi.subVectors(t.b,vs),Li.subVectors(t.c,vs),Gn.subVectors(Pi,Ri),Hn.subVectors(Li,Pi),ai.subVectors(Ri,Li);let e=[0,-Gn.z,Gn.y,0,-Hn.z,Hn.y,0,-ai.z,ai.y,Gn.z,0,-Gn.x,Hn.z,0,-Hn.x,ai.z,0,-ai.x,-Gn.y,Gn.x,0,-Hn.y,Hn.x,0,-ai.y,ai.x,0];return!So(e,Ri,Pi,Li,or)||(e=[1,0,0,0,1,0,0,0,1],!So(e,Ri,Pi,Li,or))?!1:(ar.crossVectors(Gn,Hn),e=[ar.x,ar.y,ar.z],So(e,Ri,Pi,Li,or))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(hn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Rn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Rn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Rn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Rn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Rn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Rn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Rn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Rn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Rn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Rn=[new S,new S,new S,new S,new S,new S,new S,new S],hn=new S,rr=new wi,Ri=new S,Pi=new S,Li=new S,Gn=new S,Hn=new S,ai=new S,vs=new S,or=new S,ar=new S,ci=new S;function So(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){ci.fromArray(s,r);const a=i.x*Math.abs(ci.x)+i.y*Math.abs(ci.y)+i.z*Math.abs(ci.z),c=t.dot(ci),l=e.dot(ci),h=n.dot(ci);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const $d=new wi,xs=new S,wo=new S;class bi{constructor(t=new S,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):$d.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;xs.subVectors(t,this.center);const e=xs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(xs,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(wo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(xs.copy(t.center).add(wo)),this.expandByPoint(xs.copy(t.center).sub(wo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Pn=new S,bo=new S,cr=new S,Wn=new S,To=new S,lr=new S,Eo=new S;class Qh{constructor(t=new S,e=new S(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Pn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Pn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Pn.copy(this.origin).addScaledVector(this.direction,e),Pn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){bo.copy(t).add(e).multiplyScalar(.5),cr.copy(e).sub(t).normalize(),Wn.copy(this.origin).sub(bo);const r=t.distanceTo(e)*.5,o=-this.direction.dot(cr),a=Wn.dot(this.direction),c=-Wn.dot(cr),l=Wn.lengthSq(),h=Math.abs(1-o*o);let u,f,d,m;if(h>0)if(u=o*c-a,f=o*a-c,m=r*h,u>=0)if(f>=-m)if(f<=m){const v=1/h;u*=v,f*=v,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=m?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(bo).addScaledVector(cr,f),d}intersectSphere(t,e){Pn.subVectors(t.center,this.origin);const n=Pn.dot(this.direction),i=Pn.dot(Pn)-n*n,r=t.radius*t.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,i=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,i=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Pn)!==null}intersectTriangle(t,e,n,i,r){To.subVectors(e,t),lr.subVectors(n,t),Eo.crossVectors(To,lr);let o=this.direction.dot(Eo),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Wn.subVectors(this.origin,t);const c=a*this.direction.dot(lr.crossVectors(Wn,lr));if(c<0)return null;const l=a*this.direction.dot(To.cross(Wn));if(l<0||c+l>o)return null;const h=-a*Wn.dot(Eo);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class re{constructor(t,e,n,i,r,o,a,c,l,h,u,f,d,m,v,g){re.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l,h,u,f,d,m,v,g)}set(t,e,n,i,r,o,a,c,l,h,u,f,d,m,v,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new re().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Ii.setFromMatrixColumn(t,0).length(),r=1/Ii.setFromMatrixColumn(t,1).length(),o=1/Ii.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=o*h,d=o*u,m=a*h,v=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+m*l,e[5]=f-v*l,e[9]=-a*c,e[2]=v-f*l,e[6]=m+d*l,e[10]=o*c}else if(t.order==="YXZ"){const f=c*h,d=c*u,m=l*h,v=l*u;e[0]=f+v*a,e[4]=m*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-m,e[6]=v+f*a,e[10]=o*c}else if(t.order==="ZXY"){const f=c*h,d=c*u,m=l*h,v=l*u;e[0]=f-v*a,e[4]=-o*u,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*h,e[9]=v-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const f=o*h,d=o*u,m=a*h,v=a*u;e[0]=c*h,e[4]=m*l-d,e[8]=f*l+v,e[1]=c*u,e[5]=v*l+f,e[9]=d*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const f=o*c,d=o*l,m=a*c,v=a*l;e[0]=c*h,e[4]=v-f*u,e[8]=m*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+m,e[10]=f-v*u}else if(t.order==="XZY"){const f=o*c,d=o*l,m=a*c,v=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+v,e[5]=o*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=a*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Zd,t,jd)}lookAt(t,e,n){const i=this.elements;return $e.subVectors(t,e),$e.lengthSq()===0&&($e.z=1),$e.normalize(),Xn.crossVectors(n,$e),Xn.lengthSq()===0&&(Math.abs(n.z)===1?$e.x+=1e-4:$e.z+=1e-4,$e.normalize(),Xn.crossVectors(n,$e)),Xn.normalize(),hr.crossVectors($e,Xn),i[0]=Xn.x,i[4]=hr.x,i[8]=$e.x,i[1]=Xn.y,i[5]=hr.y,i[9]=$e.y,i[2]=Xn.z,i[6]=hr.z,i[10]=$e.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],v=n[6],g=n[10],p=n[14],y=n[3],x=n[7],_=n[11],E=n[15],b=i[0],T=i[4],C=i[8],w=i[12],M=i[1],L=i[5],U=i[9],z=i[13],k=i[2],H=i[6],W=i[10],J=i[14],q=i[3],lt=i[7],ft=i[11],gt=i[15];return r[0]=o*b+a*M+c*k+l*q,r[4]=o*T+a*L+c*H+l*lt,r[8]=o*C+a*U+c*W+l*ft,r[12]=o*w+a*z+c*J+l*gt,r[1]=h*b+u*M+f*k+d*q,r[5]=h*T+u*L+f*H+d*lt,r[9]=h*C+u*U+f*W+d*ft,r[13]=h*w+u*z+f*J+d*gt,r[2]=m*b+v*M+g*k+p*q,r[6]=m*T+v*L+g*H+p*lt,r[10]=m*C+v*U+g*W+p*ft,r[14]=m*w+v*z+g*J+p*gt,r[3]=y*b+x*M+_*k+E*q,r[7]=y*T+x*L+_*H+E*lt,r[11]=y*C+x*U+_*W+E*ft,r[15]=y*w+x*z+_*J+E*gt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],v=t[7],g=t[11],p=t[15];return m*(+r*c*u-i*l*u-r*a*f+n*l*f+i*a*d-n*c*d)+v*(+e*c*d-e*l*f+r*o*f-i*o*d+i*l*h-r*c*h)+g*(+e*l*u-e*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+p*(-i*a*h-e*c*u+e*a*f+i*o*u-n*o*f+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],v=t[13],g=t[14],p=t[15],y=u*g*l-v*f*l+v*c*d-a*g*d-u*c*p+a*f*p,x=m*f*l-h*g*l-m*c*d+o*g*d+h*c*p-o*f*p,_=h*v*l-m*u*l+m*a*d-o*v*d-h*a*p+o*u*p,E=m*u*c-h*v*c-m*a*f+o*v*f+h*a*g-o*u*g,b=e*y+n*x+i*_+r*E;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/b;return t[0]=y*T,t[1]=(v*f*r-u*g*r-v*i*d+n*g*d+u*i*p-n*f*p)*T,t[2]=(a*g*r-v*c*r+v*i*l-n*g*l-a*i*p+n*c*p)*T,t[3]=(u*c*r-a*f*r-u*i*l+n*f*l+a*i*d-n*c*d)*T,t[4]=x*T,t[5]=(h*g*r-m*f*r+m*i*d-e*g*d-h*i*p+e*f*p)*T,t[6]=(m*c*r-o*g*r-m*i*l+e*g*l+o*i*p-e*c*p)*T,t[7]=(o*f*r-h*c*r+h*i*l-e*f*l-o*i*d+e*c*d)*T,t[8]=_*T,t[9]=(m*u*r-h*v*r-m*n*d+e*v*d+h*n*p-e*u*p)*T,t[10]=(o*v*r-m*a*r+m*n*l-e*v*l-o*n*p+e*a*p)*T,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*d-e*a*d)*T,t[12]=E*T,t[13]=(h*v*i-m*u*i+m*n*f-e*v*f-h*n*g+e*u*g)*T,t[14]=(m*a*i-o*v*i-m*n*c+e*v*c+o*n*g-e*a*g)*T,t[15]=(o*u*i-h*a*i+h*n*c-e*u*c-o*n*f+e*a*f)*T,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,m=r*u,v=o*h,g=o*u,p=a*u,y=c*l,x=c*h,_=c*u,E=n.x,b=n.y,T=n.z;return i[0]=(1-(v+p))*E,i[1]=(d+_)*E,i[2]=(m-x)*E,i[3]=0,i[4]=(d-_)*b,i[5]=(1-(f+p))*b,i[6]=(g+y)*b,i[7]=0,i[8]=(m+x)*T,i[9]=(g-y)*T,i[10]=(1-(f+v))*T,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=Ii.set(i[0],i[1],i[2]).length();const o=Ii.set(i[4],i[5],i[6]).length(),a=Ii.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],un.copy(this);const l=1/r,h=1/o,u=1/a;return un.elements[0]*=l,un.elements[1]*=l,un.elements[2]*=l,un.elements[4]*=h,un.elements[5]*=h,un.elements[6]*=h,un.elements[8]*=u,un.elements[9]*=u,un.elements[10]*=u,e.setFromRotationMatrix(un),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=zn){const c=this.elements,l=2*r/(e-t),h=2*r/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i);let d,m;if(a===zn)d=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===to)d=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=zn){const c=this.elements,l=1/(e-t),h=1/(n-i),u=1/(o-r),f=(e+t)*l,d=(n+i)*h;let m,v;if(a===zn)m=(o+r)*u,v=-2*u;else if(a===to)m=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=v,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ii=new S,un=new re,Zd=new S(0,0,0),jd=new S(1,1,1),Xn=new S,hr=new S,$e=new S,il=new re,sl=new Le;class an{constructor(t=0,e=0,n=0,i=an.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(Ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ee(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ee(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ee(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return il.makeRotationFromQuaternion(t),this.setFromRotationMatrix(il,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return sl.setFromEuler(this),this.setFromQuaternion(sl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}an.DEFAULT_ORDER="XYZ";class tu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Kd=0;const rl=new S,Di=new Le,Ln=new re,ur=new S,_s=new S,Jd=new S,Qd=new Le,ol=new S(1,0,0),al=new S(0,1,0),cl=new S(0,0,1),ll={type:"added"},tf={type:"removed"},Ui={type:"childadded",child:null},Ao={type:"childremoved",child:null};class xe extends us{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=Mn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xe.DEFAULT_UP.clone();const t=new S,e=new an,n=new Le,i=new S(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new re},normalMatrix:{value:new qt}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=xe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new tu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Di.setFromAxisAngle(t,e),this.quaternion.multiply(Di),this}rotateOnWorldAxis(t,e){return Di.setFromAxisAngle(t,e),this.quaternion.premultiply(Di),this}rotateX(t){return this.rotateOnAxis(ol,t)}rotateY(t){return this.rotateOnAxis(al,t)}rotateZ(t){return this.rotateOnAxis(cl,t)}translateOnAxis(t,e){return rl.copy(t).applyQuaternion(this.quaternion),this.position.add(rl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ol,t)}translateY(t){return this.translateOnAxis(al,t)}translateZ(t){return this.translateOnAxis(cl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ln.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ur.copy(t):ur.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),_s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ln.lookAt(_s,ur,this.up):Ln.lookAt(ur,_s,this.up),this.quaternion.setFromRotationMatrix(Ln),i&&(Ln.extractRotation(i.matrixWorld),Di.setFromRotationMatrix(Ln),this.quaternion.premultiply(Di.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ll),Ui.child=t,this.dispatchEvent(Ui),Ui.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(tf),Ao.child=t,this.dispatchEvent(Ao),Ao.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ln.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ln.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ln),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ll),Ui.child=t,this.dispatchEvent(Ui),Ui.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_s,t,Jd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_s,Qd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}xe.DEFAULT_UP=new S(0,1,0);xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const dn=new S,In=new S,Co=new S,Dn=new S,Ni=new S,zi=new S,hl=new S,Ro=new S,Po=new S,Lo=new S,Io=new de,Do=new de,Uo=new de;class Je{constructor(t=new S,e=new S,n=new S){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),dn.subVectors(t,e),i.cross(dn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){dn.subVectors(i,e),In.subVectors(n,e),Co.subVectors(t,e);const o=dn.dot(dn),a=dn.dot(In),c=dn.dot(Co),l=In.dot(In),h=In.dot(Co),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(l*c-a*h)*f,m=(o*h-a*c)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Dn)===null?!1:Dn.x>=0&&Dn.y>=0&&Dn.x+Dn.y<=1}static getInterpolation(t,e,n,i,r,o,a,c){return this.getBarycoord(t,e,n,i,Dn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Dn.x),c.addScaledVector(o,Dn.y),c.addScaledVector(a,Dn.z),c)}static getInterpolatedAttribute(t,e,n,i,r,o){return Io.setScalar(0),Do.setScalar(0),Uo.setScalar(0),Io.fromBufferAttribute(t,e),Do.fromBufferAttribute(t,n),Uo.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Io,r.x),o.addScaledVector(Do,r.y),o.addScaledVector(Uo,r.z),o}static isFrontFacing(t,e,n,i){return dn.subVectors(n,e),In.subVectors(t,e),dn.cross(In).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return dn.subVectors(this.c,this.b),In.subVectors(this.a,this.b),dn.cross(In).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Je.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Je.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return Je.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return Je.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Je.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let o,a;Ni.subVectors(i,n),zi.subVectors(r,n),Ro.subVectors(t,n);const c=Ni.dot(Ro),l=zi.dot(Ro);if(c<=0&&l<=0)return e.copy(n);Po.subVectors(t,i);const h=Ni.dot(Po),u=zi.dot(Po);if(h>=0&&u<=h)return e.copy(i);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Ni,o);Lo.subVectors(t,r);const d=Ni.dot(Lo),m=zi.dot(Lo);if(m>=0&&d<=m)return e.copy(r);const v=d*l-c*m;if(v<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(n).addScaledVector(zi,a);const g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return hl.subVectors(r,i),a=(u-h)/(u-h+(d-m)),e.copy(i).addScaledVector(hl,a);const p=1/(g+v+f);return o=v*p,a=f*p,e.copy(n).addScaledVector(Ni,o).addScaledVector(zi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const eu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yn={h:0,s:0,l:0},dr={h:0,s:0,l:0};function No(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class xt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=jt){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,ne.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=ne.workingColorSpace){if(t=vc(t,1),e=Ee(e,0,1),n=Ee(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=No(o,r,t+1/3),this.g=No(o,r,t),this.b=No(o,r,t-1/3)}return ne.toWorkingColorSpace(this,i),this}setStyle(t,e=jt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=jt){const n=eu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Bn(t.r),this.g=Bn(t.g),this.b=Bn(t.b),this}copyLinearToSRGB(t){return this.r=ns(t.r),this.g=ns(t.g),this.b=ns(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=jt){return ne.fromWorkingColorSpace(Ne.copy(this),t),Math.round(Ee(Ne.r*255,0,255))*65536+Math.round(Ee(Ne.g*255,0,255))*256+Math.round(Ee(Ne.b*255,0,255))}getHexString(t=jt){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.fromWorkingColorSpace(Ne.copy(this),e);const n=Ne.r,i=Ne.g,r=Ne.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ne.workingColorSpace){return ne.fromWorkingColorSpace(Ne.copy(this),e),t.r=Ne.r,t.g=Ne.g,t.b=Ne.b,t}getStyle(t=jt){ne.fromWorkingColorSpace(Ne.copy(this),t);const e=Ne.r,n=Ne.g,i=Ne.b;return t!==jt?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Yn),this.setHSL(Yn.h+t,Yn.s+e,Yn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Yn),t.getHSL(dr);const n=Bs(Yn.h,dr.h,e),i=Bs(Yn.s,dr.s,e),r=Bs(Yn.l,dr.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ne=new xt;xt.NAMES=eu;let ef=0;class ri extends us{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ef++}),this.uuid=Mn(),this.name="",this.blending=Qi,this.side=ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=aa,this.blendDst=ca,this.blendEquation=vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xt(0,0,0),this.blendAlpha=0,this.depthFunc=is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ai,this.stencilZFail=Ai,this.stencilZPass=Ai,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Qi&&(n.blending=this.blending),this.side!==ni&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==aa&&(n.blendSrc=this.blendSrc),this.blendDst!==ca&&(n.blendDst=this.blendDst),this.blendEquation!==vi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==is&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==qc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ai&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ai&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ai&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ve extends ri{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=ic,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Te=new S,fr=new tt;class Ye{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Xa,this.updateRanges=[],this.gpuType=yn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)fr.fromBufferAttribute(this,e),fr.applyMatrix3(t),this.setXY(e,fr.x,fr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=pn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ue(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=pn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=pn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=pn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=pn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),i=ue(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),i=ue(i,this.array),r=ue(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Xa&&(t.usage=this.usage),t}}class nu extends Ye{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class iu extends Ye{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ht extends Ye{constructor(t,e,n){super(new Float32Array(t),e,n)}}let nf=0;const nn=new re,zo=new xe,Fi=new S,Ze=new wi,ys=new wi,Pe=new S;class te extends us{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nf++}),this.uuid=Mn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(jh(t)?iu:nu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return nn.makeRotationFromQuaternion(t),this.applyMatrix4(nn),this}rotateX(t){return nn.makeRotationX(t),this.applyMatrix4(nn),this}rotateY(t){return nn.makeRotationY(t),this.applyMatrix4(nn),this}rotateZ(t){return nn.makeRotationZ(t),this.applyMatrix4(nn),this}translate(t,e,n){return nn.makeTranslation(t,e,n),this.applyMatrix4(nn),this}scale(t,e,n){return nn.makeScale(t,e,n),this.applyMatrix4(nn),this}lookAt(t){return zo.lookAt(t),zo.updateMatrix(),this.applyMatrix4(zo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fi).negate(),this.translate(Fi.x,Fi.y,Fi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ht(n,3))}else{for(let n=0,i=e.count;n<i;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new S(-1/0,-1/0,-1/0),new S(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];Ze.setFromBufferAttribute(r),this.morphTargetsRelative?(Pe.addVectors(this.boundingBox.min,Ze.min),this.boundingBox.expandByPoint(Pe),Pe.addVectors(this.boundingBox.max,Ze.max),this.boundingBox.expandByPoint(Pe)):(this.boundingBox.expandByPoint(Ze.min),this.boundingBox.expandByPoint(Ze.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new S,1/0);return}if(t){const n=this.boundingSphere.center;if(Ze.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];ys.setFromBufferAttribute(a),this.morphTargetsRelative?(Pe.addVectors(Ze.min,ys.min),Ze.expandByPoint(Pe),Pe.addVectors(Ze.max,ys.max),Ze.expandByPoint(Pe)):(Ze.expandByPoint(ys.min),Ze.expandByPoint(ys.max))}Ze.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Pe.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Pe));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Pe.fromBufferAttribute(a,l),c&&(Fi.fromBufferAttribute(t,l),Pe.add(Fi)),i=Math.max(i,n.distanceToSquared(Pe))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ye(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<n.count;C++)a[C]=new S,c[C]=new S;const l=new S,h=new S,u=new S,f=new tt,d=new tt,m=new tt,v=new S,g=new S;function p(C,w,M){l.fromBufferAttribute(n,C),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,M),f.fromBufferAttribute(r,C),d.fromBufferAttribute(r,w),m.fromBufferAttribute(r,M),h.sub(l),u.sub(l),d.sub(f),m.sub(f);const L=1/(d.x*m.y-m.x*d.y);isFinite(L)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(L),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(L),a[C].add(v),a[w].add(v),a[M].add(v),c[C].add(g),c[w].add(g),c[M].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let C=0,w=y.length;C<w;++C){const M=y[C],L=M.start,U=M.count;for(let z=L,k=L+U;z<k;z+=3)p(t.getX(z+0),t.getX(z+1),t.getX(z+2))}const x=new S,_=new S,E=new S,b=new S;function T(C){E.fromBufferAttribute(i,C),b.copy(E);const w=a[C];x.copy(w),x.sub(E.multiplyScalar(E.dot(w))).normalize(),_.crossVectors(b,w);const L=_.dot(c[C])<0?-1:1;o.setXYZW(C,x.x,x.y,x.z,L)}for(let C=0,w=y.length;C<w;++C){const M=y[C],L=M.start,U=M.count;for(let z=L,k=L+U;z<k;z+=3)T(t.getX(z+0)),T(t.getX(z+1)),T(t.getX(z+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ye(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const i=new S,r=new S,o=new S,a=new S,c=new S,l=new S,h=new S,u=new S;if(t)for(let f=0,d=t.count;f<d;f+=3){const m=t.getX(f+0),v=t.getX(f+1),g=t.getX(f+2);i.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Pe.fromBufferAttribute(t,e),Pe.normalize(),t.setXYZ(e,Pe.x,Pe.y,Pe.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h);let d=0,m=0;for(let v=0,g=c.length;v<g;v++){a.isInterleavedBufferAttribute?d=c[v]*a.data.stride+a.offset:d=c[v]*h;for(let p=0;p<h;p++)f[m++]=l[d++]}return new Ye(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new te,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(i[c]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ul=new re,li=new Qh,pr=new bi,dl=new S,mr=new S,gr=new S,vr=new S,Fo=new S,xr=new S,fl=new S,_r=new S;class st extends xe{constructor(t=new te,e=new ve){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(r&&a){xr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],u=r[c];h!==0&&(Fo.fromBufferAttribute(u,t),o?xr.addScaledVector(Fo,h):xr.addScaledVector(Fo.sub(e),h))}e.add(xr)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),pr.copy(n.boundingSphere),pr.applyMatrix4(r),li.copy(t.ray).recast(t.near),!(pr.containsPoint(li.origin)===!1&&(li.intersectSphere(pr,dl)===null||li.origin.distanceToSquared(dl)>(t.far-t.near)**2))&&(ul.copy(r).invert(),li.copy(t.ray).applyMatrix4(ul),!(n.boundingBox!==null&&li.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,li)))}_computeIntersections(t,e,n){let i;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){const g=f[m],p=o[g.materialIndex],y=Math.max(g.start,d.start),x=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let _=y,E=x;_<E;_+=3){const b=a.getX(_),T=a.getX(_+1),C=a.getX(_+2);i=yr(this,p,t,n,l,h,u,b,T,C),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){const y=a.getX(g),x=a.getX(g+1),_=a.getX(g+2);i=yr(this,o,t,n,l,h,u,y,x,_),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){const g=f[m],p=o[g.materialIndex],y=Math.max(g.start,d.start),x=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let _=y,E=x;_<E;_+=3){const b=_,T=_+1,C=_+2;i=yr(this,p,t,n,l,h,u,b,T,C),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){const y=g,x=g+1,_=g+2;i=yr(this,o,t,n,l,h,u,y,x,_),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}}function sf(s,t,e,n,i,r,o,a){let c;if(t.side===He?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,t.side===ni,a),c===null)return null;_r.copy(a),_r.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(_r);return l<e.near||l>e.far?null:{distance:l,point:_r.clone(),object:s}}function yr(s,t,e,n,i,r,o,a,c,l){s.getVertexPosition(a,mr),s.getVertexPosition(c,gr),s.getVertexPosition(l,vr);const h=sf(s,t,e,n,mr,gr,vr,fl);if(h){const u=new S;Je.getBarycoord(fl,mr,gr,vr,u),i&&(h.uv=Je.getInterpolatedAttribute(i,a,c,l,u,new tt)),r&&(h.uv1=Je.getInterpolatedAttribute(r,a,c,l,u,new tt)),o&&(h.normal=Je.getInterpolatedAttribute(o,a,c,l,u,new S),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new S,materialIndex:0};Je.getNormal(mr,gr,vr,f.normal),h.face=f,h.barycoord=u}return h}class Qt extends te{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],u=[];let f=0,d=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,i,o,2),m("x","z","y",1,-1,t,n,-e,i,o,3),m("x","y","z",1,-1,t,e,n,i,r,4),m("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new ht(l,3)),this.setAttribute("normal",new ht(h,3)),this.setAttribute("uv",new ht(u,2));function m(v,g,p,y,x,_,E,b,T,C,w){const M=_/T,L=E/C,U=_/2,z=E/2,k=b/2,H=T+1,W=C+1;let J=0,q=0;const lt=new S;for(let ft=0;ft<W;ft++){const gt=ft*L-z;for(let Ft=0;Ft<H;Ft++){const Kt=Ft*M-U;lt[v]=Kt*y,lt[g]=gt*x,lt[p]=k,l.push(lt.x,lt.y,lt.z),lt[v]=0,lt[g]=0,lt[p]=b>0?1:-1,h.push(lt.x,lt.y,lt.z),u.push(Ft/T),u.push(1-ft/C),J+=1}}for(let ft=0;ft<C;ft++)for(let gt=0;gt<T;gt++){const Ft=f+gt+H*ft,Kt=f+gt+H*(ft+1),Z=f+(gt+1)+H*(ft+1),rt=f+(gt+1)+H*ft;c.push(Ft,Kt,rt),c.push(Kt,Z,rt),q+=6}a.addGroup(d,q,w),d+=q,f+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function cs(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ge(s){const t={};for(let e=0;e<s.length;e++){const n=cs(s[e]);for(const i in n)t[i]=n[i]}return t}function rf(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function su(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}const Ys={clone:cs,merge:Ge};var of=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,af=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Oe extends ri{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=of,this.fragmentShader=af,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=cs(t.uniforms),this.uniformsGroups=rf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class ru extends xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=zn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const qn=new S,pl=new tt,ml=new tt;class Ke extends ru{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Xs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(es*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Xs*2*Math.atan(Math.tan(es*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(qn.x,qn.y).multiplyScalar(-t/qn.z),qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qn.x,qn.y).multiplyScalar(-t/qn.z)}getViewSize(t,e){return this.getViewBounds(t,pl,ml),e.subVectors(ml,pl)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(es*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,e-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Oi=-90,Bi=1;class ou extends xe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Ke(Oi,Bi,t,e);i.layers=this.layers,this.add(i);const r=new Ke(Oi,Bi,t,e);r.layers=this.layers,this.add(r);const o=new Ke(Oi,Bi,t,e);o.layers=this.layers,this.add(o);const a=new Ke(Oi,Bi,t,e);a.layers=this.layers,this.add(a);const c=new Ke(Oi,Bi,t,e);c.layers=this.layers,this.add(c);const l=new Ke(Oi,Bi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===zn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===to)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class au extends Ae{constructor(t,e,n,i,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:ss,super(t,e,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class cu extends Xe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new au(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Qe}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Qt(5,5,5),r=new Oe({name:"CubemapFromEquirect",uniforms:cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:He,blending:On});r.uniforms.tEquirect.value=e;const o=new st(i,r),a=e.minFilter;return e.minFilter===yi&&(e.minFilter=Qe),new ou(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}}const Oo=new S,cf=new S,lf=new qt;class pi{constructor(t=new S(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Oo.subVectors(n,e).cross(cf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Oo),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||lf.getNormalMatrix(t),i=this.coplanarPoint(Oo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const hi=new bi,Mr=new S;class xc{constructor(t=new pi,e=new pi,n=new pi,i=new pi,r=new pi,o=new pi){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=zn){const n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],c=i[3],l=i[4],h=i[5],u=i[6],f=i[7],d=i[8],m=i[9],v=i[10],g=i[11],p=i[12],y=i[13],x=i[14],_=i[15];if(n[0].setComponents(c-r,f-l,g-d,_-p).normalize(),n[1].setComponents(c+r,f+l,g+d,_+p).normalize(),n[2].setComponents(c+o,f+h,g+m,_+y).normalize(),n[3].setComponents(c-o,f-h,g-m,_-y).normalize(),n[4].setComponents(c-a,f-u,g-v,_-x).normalize(),e===zn)n[5].setComponents(c+a,f+u,g+v,_+x).normalize();else if(e===to)n[5].setComponents(a,u,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),hi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),hi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(hi)}intersectsSprite(t){return hi.center.set(0,0,0),hi.radius=.7071067811865476,hi.applyMatrix4(t.matrixWorld),this.intersectsSphere(hi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Mr.x=i.normal.x>0?t.max.x:t.min.x,Mr.y=i.normal.y>0?t.max.y:t.min.y,Mr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Mr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function lu(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function hf(s){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,u=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=s.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=s.SHORT;else if(l instanceof Uint32Array)d=s.UNSIGNED_INT;else if(l instanceof Int32Array)d=s.INT;else if(l instanceof Int8Array)d=s.BYTE;else if(l instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(s.bindBuffer(l,a),u.length===0)s.bufferSubData(l,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){const m=u[f],v=u[d];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){const v=u[d];s.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(s.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}class we extends te{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=t/a,f=e/c,d=[],m=[],v=[],g=[];for(let p=0;p<h;p++){const y=p*f-o;for(let x=0;x<l;x++){const _=x*u-r;m.push(_,-y,0),v.push(0,0,1),g.push(x/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){const x=y+l*p,_=y+l*(p+1),E=y+1+l*(p+1),b=y+1+l*p;d.push(x,_,b),d.push(_,E,b)}this.setIndex(d),this.setAttribute("position",new ht(m,3)),this.setAttribute("normal",new ht(v,3)),this.setAttribute("uv",new ht(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new we(t.width,t.height,t.widthSegments,t.heightSegments)}}var uf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,df=`#ifdef USE_ALPHAHASH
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
#endif`,ff=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vf=`#ifdef USE_AOMAP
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
#endif`,xf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_f=`#ifdef USE_BATCHING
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
#endif`,yf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Mf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bf=`#ifdef USE_IRIDESCENCE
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
#endif`,Tf=`#ifdef USE_BUMPMAP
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
#endif`,Ef=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Af=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Lf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,If=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Df=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Uf=`#define PI 3.141592653589793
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
} // validated`,Nf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,zf=`vec3 transformedNormal = objectNormal;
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
#endif`,Ff=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Of=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Hf=`#ifdef USE_ENVMAP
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
#endif`,Wf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Xf=`#ifdef USE_ENVMAP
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
#endif`,Yf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qf=`#ifdef USE_ENVMAP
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
#endif`,$f=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Kf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jf=`#ifdef USE_GRADIENTMAP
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
}`,Qf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ep=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,np=`uniform bool receiveShadow;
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
#endif`,ip=`#ifdef USE_ENVMAP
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
#endif`,sp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,op=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ap=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cp=`PhysicalMaterial material;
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
#endif`,lp=`struct PhysicalMaterial {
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
}`,hp=`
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
#endif`,up=`#if defined( RE_IndirectDiffuse )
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
#endif`,dp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,pp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_p=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yp=`#if defined( USE_POINTS_UV )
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
#endif`,Mp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Tp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ep=`#ifdef USE_MORPHTARGETS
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
#endif`,Ap=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Rp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Pp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ip=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Dp=`#ifdef USE_NORMALMAP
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
#endif`,Up=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Np=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Op=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,kp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Hp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$p=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Zp=`float getShadowMask() {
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
}`,jp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Kp=`#ifdef USE_SKINNING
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
#endif`,Jp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qp=`#ifdef USE_SKINNING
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
#endif`,tm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,em=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,nm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,im=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sm=`#ifdef USE_TRANSMISSION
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
#endif`,rm=`#ifdef USE_TRANSMISSION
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
#endif`,om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const hm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,um=`uniform sampler2D t2D;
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
}`,dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gm=`#include <common>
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
}`,vm=`#if DEPTH_PACKING == 3200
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
}`,xm=`#define DISTANCE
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
}`,_m=`#define DISTANCE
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
}`,ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Mm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sm=`uniform float scale;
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
}`,wm=`uniform vec3 diffuse;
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
}`,bm=`#include <common>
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
}`,Tm=`uniform vec3 diffuse;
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
}`,Em=`#define LAMBERT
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
}`,Am=`#define LAMBERT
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
}`,Cm=`#define MATCAP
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
}`,Rm=`#define MATCAP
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
}`,Pm=`#define NORMAL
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
}`,Lm=`#define NORMAL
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
}`,Im=`#define PHONG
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
}`,Dm=`#define PHONG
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
}`,Um=`#define STANDARD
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
}`,Nm=`#define STANDARD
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
}`,zm=`#define TOON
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
}`,Fm=`#define TOON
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
}`,Om=`uniform float size;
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
}`,Bm=`uniform vec3 diffuse;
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
}`,km=`#include <common>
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
}`,Vm=`uniform vec3 color;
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
}`,Gm=`uniform float rotation;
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
}`,Hm=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:uf,alphahash_pars_fragment:df,alphamap_fragment:ff,alphamap_pars_fragment:pf,alphatest_fragment:mf,alphatest_pars_fragment:gf,aomap_fragment:vf,aomap_pars_fragment:xf,batching_pars_vertex:_f,batching_vertex:yf,begin_vertex:Mf,beginnormal_vertex:Sf,bsdfs:wf,iridescence_fragment:bf,bumpmap_pars_fragment:Tf,clipping_planes_fragment:Ef,clipping_planes_pars_fragment:Af,clipping_planes_pars_vertex:Cf,clipping_planes_vertex:Rf,color_fragment:Pf,color_pars_fragment:Lf,color_pars_vertex:If,color_vertex:Df,common:Uf,cube_uv_reflection_fragment:Nf,defaultnormal_vertex:zf,displacementmap_pars_vertex:Ff,displacementmap_vertex:Of,emissivemap_fragment:Bf,emissivemap_pars_fragment:kf,colorspace_fragment:Vf,colorspace_pars_fragment:Gf,envmap_fragment:Hf,envmap_common_pars_fragment:Wf,envmap_pars_fragment:Xf,envmap_pars_vertex:Yf,envmap_physical_pars_fragment:ip,envmap_vertex:qf,fog_vertex:$f,fog_pars_vertex:Zf,fog_fragment:jf,fog_pars_fragment:Kf,gradientmap_pars_fragment:Jf,lightmap_pars_fragment:Qf,lights_lambert_fragment:tp,lights_lambert_pars_fragment:ep,lights_pars_begin:np,lights_toon_fragment:sp,lights_toon_pars_fragment:rp,lights_phong_fragment:op,lights_phong_pars_fragment:ap,lights_physical_fragment:cp,lights_physical_pars_fragment:lp,lights_fragment_begin:hp,lights_fragment_maps:up,lights_fragment_end:dp,logdepthbuf_fragment:fp,logdepthbuf_pars_fragment:pp,logdepthbuf_pars_vertex:mp,logdepthbuf_vertex:gp,map_fragment:vp,map_pars_fragment:xp,map_particle_fragment:_p,map_particle_pars_fragment:yp,metalnessmap_fragment:Mp,metalnessmap_pars_fragment:Sp,morphinstance_vertex:wp,morphcolor_vertex:bp,morphnormal_vertex:Tp,morphtarget_pars_vertex:Ep,morphtarget_vertex:Ap,normal_fragment_begin:Cp,normal_fragment_maps:Rp,normal_pars_fragment:Pp,normal_pars_vertex:Lp,normal_vertex:Ip,normalmap_pars_fragment:Dp,clearcoat_normal_fragment_begin:Up,clearcoat_normal_fragment_maps:Np,clearcoat_pars_fragment:zp,iridescence_pars_fragment:Fp,opaque_fragment:Op,packing:Bp,premultiplied_alpha_fragment:kp,project_vertex:Vp,dithering_fragment:Gp,dithering_pars_fragment:Hp,roughnessmap_fragment:Wp,roughnessmap_pars_fragment:Xp,shadowmap_pars_fragment:Yp,shadowmap_pars_vertex:qp,shadowmap_vertex:$p,shadowmask_pars_fragment:Zp,skinbase_vertex:jp,skinning_pars_vertex:Kp,skinning_vertex:Jp,skinnormal_vertex:Qp,specularmap_fragment:tm,specularmap_pars_fragment:em,tonemapping_fragment:nm,tonemapping_pars_fragment:im,transmission_fragment:sm,transmission_pars_fragment:rm,uv_pars_fragment:om,uv_pars_vertex:am,uv_vertex:cm,worldpos_vertex:lm,background_vert:hm,background_frag:um,backgroundCube_vert:dm,backgroundCube_frag:fm,cube_vert:pm,cube_frag:mm,depth_vert:gm,depth_frag:vm,distanceRGBA_vert:xm,distanceRGBA_frag:_m,equirect_vert:ym,equirect_frag:Mm,linedashed_vert:Sm,linedashed_frag:wm,meshbasic_vert:bm,meshbasic_frag:Tm,meshlambert_vert:Em,meshlambert_frag:Am,meshmatcap_vert:Cm,meshmatcap_frag:Rm,meshnormal_vert:Pm,meshnormal_frag:Lm,meshphong_vert:Im,meshphong_frag:Dm,meshphysical_vert:Um,meshphysical_frag:Nm,meshtoon_vert:zm,meshtoon_frag:Fm,points_vert:Om,points_frag:Bm,shadow_vert:km,shadow_frag:Vm,sprite_vert:Gm,sprite_frag:Hm},mt={common:{diffuse:{value:new xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new xt(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},vn={basic:{uniforms:Ge([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:Ge([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new xt(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:Ge([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new xt(0)},specular:{value:new xt(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:Ge([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:Ge([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new xt(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:Ge([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:Ge([mt.points,mt.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:Ge([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:Ge([mt.common,mt.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:Ge([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:Ge([mt.sprite,mt.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:Ge([mt.common,mt.displacementmap,{referencePosition:{value:new S},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:Ge([mt.lights,mt.fog,{color:{value:new xt(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};vn.physical={uniforms:Ge([vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new xt(0)},specularColor:{value:new xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};const Sr={r:0,b:0,g:0},ui=new an,Wm=new re;function Xm(s,t,e,n,i,r,o){const a=new xt(0);let c=r===!0?0:1,l,h,u=null,f=0,d=null;function m(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?e:t).get(x)),x}function v(y){let x=!1;const _=m(y);_===null?p(a,c):_&&_.isColor&&(p(_,1),x=!0);const E=s.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(y,x){const _=m(x);_&&(_.isCubeTexture||_.mapping===co)?(h===void 0&&(h=new st(new Qt(1,1,1),new Oe({name:"BackgroundCubeMaterial",uniforms:cs(vn.backgroundCube.uniforms),vertexShader:vn.backgroundCube.vertexShader,fragmentShader:vn.backgroundCube.fragmentShader,side:He,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,b,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),ui.copy(x.backgroundRotation),ui.x*=-1,ui.y*=-1,ui.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ui.y*=-1,ui.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Wm.makeRotationFromEuler(ui)),h.material.toneMapped=ne.getTransfer(_.colorSpace)!==ce,(u!==_||f!==_.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=_,f=_.version,d=s.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new st(new we(2,2),new Oe({name:"BackgroundMaterial",uniforms:cs(vn.background.uniforms),vertexShader:vn.background.vertexShader,fragmentShader:vn.background.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=ne.getTransfer(_.colorSpace)!==ce,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,u=_,f=_.version,d=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,x){y.getRGB(Sr,su(s)),n.buffers.color.setClear(Sr.r,Sr.g,Sr.b,x,o)}return{getClearColor:function(){return a},setClearColor:function(y,x=1){a.set(y),c=x,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:v,addToRenderList:g}}function Ym(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let r=i,o=!1;function a(M,L,U,z,k){let H=!1;const W=u(z,U,L);r!==W&&(r=W,l(r.object)),H=d(M,z,U,k),H&&m(M,z,U,k),k!==null&&t.update(k,s.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,_(M,L,U,z),k!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function c(){return s.createVertexArray()}function l(M){return s.bindVertexArray(M)}function h(M){return s.deleteVertexArray(M)}function u(M,L,U){const z=U.wireframe===!0;let k=n[M.id];k===void 0&&(k={},n[M.id]=k);let H=k[L.id];H===void 0&&(H={},k[L.id]=H);let W=H[z];return W===void 0&&(W=f(c()),H[z]=W),W}function f(M){const L=[],U=[],z=[];for(let k=0;k<e;k++)L[k]=0,U[k]=0,z[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:U,attributeDivisors:z,object:M,attributes:{},index:null}}function d(M,L,U,z){const k=r.attributes,H=L.attributes;let W=0;const J=U.getAttributes();for(const q in J)if(J[q].location>=0){const ft=k[q];let gt=H[q];if(gt===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(gt=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(gt=M.instanceColor)),ft===void 0||ft.attribute!==gt||gt&&ft.data!==gt.data)return!0;W++}return r.attributesNum!==W||r.index!==z}function m(M,L,U,z){const k={},H=L.attributes;let W=0;const J=U.getAttributes();for(const q in J)if(J[q].location>=0){let ft=H[q];ft===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(ft=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(ft=M.instanceColor));const gt={};gt.attribute=ft,ft&&ft.data&&(gt.data=ft.data),k[q]=gt,W++}r.attributes=k,r.attributesNum=W,r.index=z}function v(){const M=r.newAttributes;for(let L=0,U=M.length;L<U;L++)M[L]=0}function g(M){p(M,0)}function p(M,L){const U=r.newAttributes,z=r.enabledAttributes,k=r.attributeDivisors;U[M]=1,z[M]===0&&(s.enableVertexAttribArray(M),z[M]=1),k[M]!==L&&(s.vertexAttribDivisor(M,L),k[M]=L)}function y(){const M=r.newAttributes,L=r.enabledAttributes;for(let U=0,z=L.length;U<z;U++)L[U]!==M[U]&&(s.disableVertexAttribArray(U),L[U]=0)}function x(M,L,U,z,k,H,W){W===!0?s.vertexAttribIPointer(M,L,U,k,H):s.vertexAttribPointer(M,L,U,z,k,H)}function _(M,L,U,z){v();const k=z.attributes,H=U.getAttributes(),W=L.defaultAttributeValues;for(const J in H){const q=H[J];if(q.location>=0){let lt=k[J];if(lt===void 0&&(J==="instanceMatrix"&&M.instanceMatrix&&(lt=M.instanceMatrix),J==="instanceColor"&&M.instanceColor&&(lt=M.instanceColor)),lt!==void 0){const ft=lt.normalized,gt=lt.itemSize,Ft=t.get(lt);if(Ft===void 0)continue;const Kt=Ft.buffer,Z=Ft.type,rt=Ft.bytesPerElement,B=Z===s.INT||Z===s.UNSIGNED_INT||lt.gpuType===lc;if(lt.isInterleavedBufferAttribute){const G=lt.data,nt=G.stride,dt=lt.offset;if(G.isInstancedInterleavedBuffer){for(let wt=0;wt<q.locationSize;wt++)p(q.location+wt,G.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let wt=0;wt<q.locationSize;wt++)g(q.location+wt);s.bindBuffer(s.ARRAY_BUFFER,Kt);for(let wt=0;wt<q.locationSize;wt++)x(q.location+wt,gt/q.locationSize,Z,ft,nt*rt,(dt+gt/q.locationSize*wt)*rt,B)}else{if(lt.isInstancedBufferAttribute){for(let G=0;G<q.locationSize;G++)p(q.location+G,lt.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let G=0;G<q.locationSize;G++)g(q.location+G);s.bindBuffer(s.ARRAY_BUFFER,Kt);for(let G=0;G<q.locationSize;G++)x(q.location+G,gt/q.locationSize,Z,ft,gt*rt,gt/q.locationSize*G*rt,B)}}else if(W!==void 0){const ft=W[J];if(ft!==void 0)switch(ft.length){case 2:s.vertexAttrib2fv(q.location,ft);break;case 3:s.vertexAttrib3fv(q.location,ft);break;case 4:s.vertexAttrib4fv(q.location,ft);break;default:s.vertexAttrib1fv(q.location,ft)}}}}y()}function E(){C();for(const M in n){const L=n[M];for(const U in L){const z=L[U];for(const k in z)h(z[k].object),delete z[k];delete L[U]}delete n[M]}}function b(M){if(n[M.id]===void 0)return;const L=n[M.id];for(const U in L){const z=L[U];for(const k in z)h(z[k].object),delete z[k];delete L[U]}delete n[M.id]}function T(M){for(const L in n){const U=n[L];if(U[M.id]===void 0)continue;const z=U[M.id];for(const k in z)h(z[k].object),delete z[k];delete U[M.id]}}function C(){w(),o=!0,r!==i&&(r=i,l(r.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:C,resetDefaultState:w,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:g,disableUnusedAttributes:y}}function qm(s,t,e){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];e.update(d,n,1)}function c(l,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)o(l[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let m=0;for(let v=0;v<u;v++)m+=h[v]*f[v];e.update(m,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function $m(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(T){return!(T!==rn&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const C=T===on&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Tn&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==yn&&!C)}function c(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),x=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=m>0,b=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:_,vertexTextures:E,maxSamples:b}}function Zm(s){const t=this;let e=null,n=0,i=!1,r=!1;const o=new pi,a=new qt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const m=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,p=s.get(u);if(!i||m===null||m.length===0||r&&!g)r?h(null):l();else{const y=r?0:n,x=y*4;let _=p.clippingState||null;c.value=_,_=h(m,f,x,d);for(let E=0;E!==x;++E)_[E]=e[E];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,m){const v=u!==null?u.length:0;let g=null;if(v!==0){if(g=c.value,m!==!0||g===null){const p=d+v*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let x=0,_=d;x!==v;++x,_+=4)o.copy(u[x]).applyMatrix4(y,a),o.normal.toArray(g,_),g[_+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function jm(s){let t=new WeakMap;function e(o,a){return a===ga?o.mapping=ss:a===va&&(o.mapping=rs),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===ga||a===va)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new cu(c.height);return l.fromEquirectangularTexture(s,o),t.set(o,l),o.addEventListener("dispose",i),e(l.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class Ks extends ru{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const ji=4,gl=[.125,.215,.35,.446,.526,.582],xi=20,Bo=new Ks,vl=new xt;let ko=null,Vo=0,Go=0,Ho=!1;const mi=(1+Math.sqrt(5))/2,ki=1/mi,xl=[new S(-mi,ki,0),new S(mi,ki,0),new S(-ki,0,mi),new S(ki,0,mi),new S(0,mi,-ki),new S(0,mi,ki),new S(-1,1,-1),new S(1,1,-1),new S(-1,1,1),new S(1,1,1)];class no{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){ko=this._renderer.getRenderTarget(),Vo=this._renderer.getActiveCubeFace(),Go=this._renderer.getActiveMipmapLevel(),Ho=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ml(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ko,Vo,Go),this._renderer.xr.enabled=Ho,t.scissorTest=!1,wr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ss||t.mapping===rs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ko=this._renderer.getRenderTarget(),Vo=this._renderer.getActiveCubeFace(),Go=this._renderer.getActiveMipmapLevel(),Ho=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Qe,minFilter:Qe,generateMipmaps:!1,type:on,format:rn,colorSpace:hs,depthBuffer:!1},i=_l(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_l(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Km(r)),this._blurMaterial=Jm(r,t,e)}return i}_compileMaterial(t){const e=new st(this._lodPlanes[0],t);this._renderer.compile(e,Bo)}_sceneToCubeUV(t,e,n,i){const a=new Ke(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(vl),h.toneMapping=Qn,h.autoClear=!1;const d=new ve({name:"PMREM.Background",side:He,depthWrite:!1,depthTest:!1}),m=new st(new Qt,d);let v=!1;const g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,v=!0):(d.color.copy(vl),v=!0);for(let p=0;p<6;p++){const y=p%3;y===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):y===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));const x=this._cubeSize;wr(i,y*x,p>2?x:0,x,x),h.setRenderTarget(i),v&&h.render(m,a),h.render(t,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===ss||t.mapping===rs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ml()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=yl());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new st(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;wr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Bo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=xl[(i-r-1)%xl.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new st(this._lodPlanes[i],l),f=l.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*xi-1),v=r/m,g=isFinite(r)?1+Math.floor(h*v):xi;g>xi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${xi}`);const p=[];let y=0;for(let T=0;T<xi;++T){const C=T/v,w=Math.exp(-C*C/2);p.push(w),T===0?y+=w:T<g&&(y+=2*w)}for(let T=0;T<p.length;T++)p[T]=p[T]/y;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:x}=this;f.dTheta.value=m,f.mipInt.value=x-n;const _=this._sizeLods[i],E=3*_*(i>x-ji?i-x+ji:0),b=4*(this._cubeSize-_);wr(e,E,b,3*_,2*_),c.setRenderTarget(e),c.render(u,Bo)}}function Km(s){const t=[],e=[],n=[];let i=s;const r=s-ji+1+gl.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);e.push(a);let c=1/a;o>s-ji?c=gl[o-s+ji-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,v=3,g=2,p=1,y=new Float32Array(v*m*d),x=new Float32Array(g*m*d),_=new Float32Array(p*m*d);for(let b=0;b<d;b++){const T=b%3*2/3-1,C=b>2?0:-1,w=[T,C,0,T+2/3,C,0,T+2/3,C+1,0,T,C,0,T+2/3,C+1,0,T,C+1,0];y.set(w,v*m*b),x.set(f,g*m*b);const M=[b,b,b,b,b,b];_.set(M,p*m*b)}const E=new te;E.setAttribute("position",new Ye(y,v)),E.setAttribute("uv",new Ye(x,g)),E.setAttribute("faceIndex",new Ye(_,p)),t.push(E),i>ji&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function _l(s,t,e){const n=new Xe(s,t,e);return n.texture.mapping=co,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function wr(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Jm(s,t,e){const n=new Float32Array(xi),i=new S(0,1,0);return new Oe({name:"SphericalGaussianBlur",defines:{n:xi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:_c(),fragmentShader:`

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
		`,blending:On,depthTest:!1,depthWrite:!1})}function yl(){return new Oe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_c(),fragmentShader:`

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
		`,blending:On,depthTest:!1,depthWrite:!1})}function Ml(){return new Oe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_c(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:On,depthTest:!1,depthWrite:!1})}function _c(){return`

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
	`}function Qm(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===ga||c===va,h=c===ss||c===rs;if(l||h){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new no(s)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return l&&d&&d.height>0||h&&d&&i(d)?(e===null&&(e=new no(s)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function t0(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Ns("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function e0(s,t,e,n){const i={},r=new WeakMap;function o(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const m in f.attributes)t.remove(f.attributes[m]);for(const m in f.morphAttributes){const v=f.morphAttributes[m];for(let g=0,p=v.length;g<p;g++)t.remove(v[g])}f.removeEventListener("dispose",o),delete i[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,e.memory.geometries++),f}function c(u){const f=u.attributes;for(const m in f)t.update(f[m],s.ARRAY_BUFFER);const d=u.morphAttributes;for(const m in d){const v=d[m];for(let g=0,p=v.length;g<p;g++)t.update(v[g],s.ARRAY_BUFFER)}}function l(u){const f=[],d=u.index,m=u.attributes.position;let v=0;if(d!==null){const y=d.array;v=d.version;for(let x=0,_=y.length;x<_;x+=3){const E=y[x+0],b=y[x+1],T=y[x+2];f.push(E,b,b,T,T,E)}}else if(m!==void 0){const y=m.array;v=m.version;for(let x=0,_=y.length/3-1;x<_;x+=3){const E=x+0,b=x+1,T=x+2;f.push(E,b,b,T,T,E)}}else return;const g=new(jh(f)?iu:nu)(f,1);g.version=v;const p=r.get(u);p&&t.remove(p),r.set(u,g)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function n0(s,t,e){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){s.drawElements(n,d,r,f*o),e.update(d,n,1)}function l(f,d,m){m!==0&&(s.drawElementsInstanced(n,d,r,f*o,m),e.update(d,n,m))}function h(f,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];e.update(g,n,1)}function u(f,d,m,v){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,v,0,m);let p=0;for(let y=0;y<m;y++)p+=d[y]*v[y];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function i0(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function s0(s,t,e){const n=new WeakMap,i=new de;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let M=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",M)};var d=M;f!==void 0&&f.texture.dispose();const m=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let _=0;m===!0&&(_=1),v===!0&&(_=2),g===!0&&(_=3);let E=a.attributes.position.count*_,b=1;E>t.maxTextureSize&&(b=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);const T=new Float32Array(E*b*4*u),C=new Jh(T,E,b,u);C.type=yn,C.needsUpdate=!0;const w=_*4;for(let L=0;L<u;L++){const U=p[L],z=y[L],k=x[L],H=E*b*4*L;for(let W=0;W<U.count;W++){const J=W*w;m===!0&&(i.fromBufferAttribute(U,W),T[H+J+0]=i.x,T[H+J+1]=i.y,T[H+J+2]=i.z,T[H+J+3]=0),v===!0&&(i.fromBufferAttribute(z,W),T[H+J+4]=i.x,T[H+J+5]=i.y,T[H+J+6]=i.z,T[H+J+7]=0),g===!0&&(i.fromBufferAttribute(k,W),T[H+J+8]=i.x,T[H+J+9]=i.y,T[H+J+10]=i.z,T[H+J+11]=k.itemSize===4?i.w:1)}}f={count:u,texture:C,size:new tt(E,b)},n.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let m=0;for(let g=0;g<l.length;g++)m+=l[g];const v=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(s,"morphTargetBaseInfluence",v),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function r0(s,t,e,n){let i=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(i.get(u)!==l&&(t.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return u}function o(){i=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}class hu extends Ae{constructor(t,e,n,i,r,o,a,c,l,h=ts){if(h!==ts&&h!==as)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ts&&(n=Mi),n===void 0&&h===as&&(n=os),super(null,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:tn,this.minFilter=c!==void 0?c:tn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const uu=new Ae,Sl=new hu(1,1),du=new Jh,fu=new qd,pu=new au,wl=[],bl=[],Tl=new Float32Array(16),El=new Float32Array(9),Al=new Float32Array(4);function ds(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=wl[i];if(r===void 0&&(r=new Float32Array(i),wl[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Ce(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Re(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function ho(s,t){let e=bl[t];e===void 0&&(e=new Int32Array(t),bl[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function o0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function a0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;s.uniform2fv(this.addr,t),Re(e,t)}}function c0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ce(e,t))return;s.uniform3fv(this.addr,t),Re(e,t)}}function l0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;s.uniform4fv(this.addr,t),Re(e,t)}}function h0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,n))return;Al.set(n),s.uniformMatrix2fv(this.addr,!1,Al),Re(e,n)}}function u0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,n))return;El.set(n),s.uniformMatrix3fv(this.addr,!1,El),Re(e,n)}}function d0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,n))return;Tl.set(n),s.uniformMatrix4fv(this.addr,!1,Tl),Re(e,n)}}function f0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function p0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;s.uniform2iv(this.addr,t),Re(e,t)}}function m0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;s.uniform3iv(this.addr,t),Re(e,t)}}function g0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;s.uniform4iv(this.addr,t),Re(e,t)}}function v0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function x0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;s.uniform2uiv(this.addr,t),Re(e,t)}}function _0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;s.uniform3uiv(this.addr,t),Re(e,t)}}function y0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;s.uniform4uiv(this.addr,t),Re(e,t)}}function M0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Sl.compareFunction=Zh,r=Sl):r=uu,e.setTexture2D(t||r,i)}function S0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||fu,i)}function w0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||pu,i)}function b0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||du,i)}function T0(s){switch(s){case 5126:return o0;case 35664:return a0;case 35665:return c0;case 35666:return l0;case 35674:return h0;case 35675:return u0;case 35676:return d0;case 5124:case 35670:return f0;case 35667:case 35671:return p0;case 35668:case 35672:return m0;case 35669:case 35673:return g0;case 5125:return v0;case 36294:return x0;case 36295:return _0;case 36296:return y0;case 35678:case 36198:case 36298:case 36306:case 35682:return M0;case 35679:case 36299:case 36307:return S0;case 35680:case 36300:case 36308:case 36293:return w0;case 36289:case 36303:case 36311:case 36292:return b0}}function E0(s,t){s.uniform1fv(this.addr,t)}function A0(s,t){const e=ds(t,this.size,2);s.uniform2fv(this.addr,e)}function C0(s,t){const e=ds(t,this.size,3);s.uniform3fv(this.addr,e)}function R0(s,t){const e=ds(t,this.size,4);s.uniform4fv(this.addr,e)}function P0(s,t){const e=ds(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function L0(s,t){const e=ds(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function I0(s,t){const e=ds(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function D0(s,t){s.uniform1iv(this.addr,t)}function U0(s,t){s.uniform2iv(this.addr,t)}function N0(s,t){s.uniform3iv(this.addr,t)}function z0(s,t){s.uniform4iv(this.addr,t)}function F0(s,t){s.uniform1uiv(this.addr,t)}function O0(s,t){s.uniform2uiv(this.addr,t)}function B0(s,t){s.uniform3uiv(this.addr,t)}function k0(s,t){s.uniform4uiv(this.addr,t)}function V0(s,t,e){const n=this.cache,i=t.length,r=ho(e,i);Ce(n,r)||(s.uniform1iv(this.addr,r),Re(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||uu,r[o])}function G0(s,t,e){const n=this.cache,i=t.length,r=ho(e,i);Ce(n,r)||(s.uniform1iv(this.addr,r),Re(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||fu,r[o])}function H0(s,t,e){const n=this.cache,i=t.length,r=ho(e,i);Ce(n,r)||(s.uniform1iv(this.addr,r),Re(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||pu,r[o])}function W0(s,t,e){const n=this.cache,i=t.length,r=ho(e,i);Ce(n,r)||(s.uniform1iv(this.addr,r),Re(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||du,r[o])}function X0(s){switch(s){case 5126:return E0;case 35664:return A0;case 35665:return C0;case 35666:return R0;case 35674:return P0;case 35675:return L0;case 35676:return I0;case 5124:case 35670:return D0;case 35667:case 35671:return U0;case 35668:case 35672:return N0;case 35669:case 35673:return z0;case 5125:return F0;case 36294:return O0;case 36295:return B0;case 36296:return k0;case 35678:case 36198:case 36298:case 36306:case 35682:return V0;case 35679:case 36299:case 36307:return G0;case 35680:case 36300:case 36308:case 36293:return H0;case 36289:case 36303:case 36311:case 36292:return W0}}class Y0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=T0(e.type)}}class q0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=X0(e.type)}}class $0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(t,e[a.id],n)}}}const Wo=/(\w+)(\])?(\[|\.)?/g;function Cl(s,t){s.seq.push(t),s.map[t.id]=t}function Z0(s,t,e){const n=s.name,i=n.length;for(Wo.lastIndex=0;;){const r=Wo.exec(n),o=Wo.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Cl(e,l===void 0?new Y0(a,s,t):new q0(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new $0(a),Cl(e,u)),e=u}}}class Kr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);Z0(r,o,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function Rl(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const j0=37297;let K0=0;function J0(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Pl=new qt;function Q0(s){ne._getMatrix(Pl,ne.workingColorSpace,s);const t=`mat3( ${Pl.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(s)){case lo:return[t,"LinearTransferOETF"];case ce:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Ll(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+J0(s.getShaderSource(t),o)}else return i}function tg(s,t){const e=Q0(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function eg(s,t){let e;switch(t){case sc:e="Linear";break;case rc:e="Reinhard";break;case oc:e="Cineon";break;case Qr:e="ACESFilmic";break;case ac:e="AgX";break;case cc:e="Neutral";break;case hd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const br=new S;function ng(){ne.getLuminanceCoefficients(br);const s=br.x.toFixed(4),t=br.y.toFixed(4),e=br.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ig(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zs).join(`
`)}function sg(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function rg(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function zs(s){return s!==""}function Il(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Dl(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const og=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ya(s){return s.replace(og,cg)}const ag=new Map;function cg(s,t){let e=Zt[t];if(e===void 0){const n=ag.get(t);if(n!==void 0)e=Zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ya(e)}const lg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ul(s){return s.replace(lg,hg)}function hg(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Nl(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function ug(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Fh?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Oh?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Un&&(t="SHADOWMAP_TYPE_VSM"),t}function dg(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ss:case rs:t="ENVMAP_TYPE_CUBE";break;case co:t="ENVMAP_TYPE_CUBE_UV";break}return t}function fg(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case rs:t="ENVMAP_MODE_REFRACTION";break}return t}function pg(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case ic:t="ENVMAP_BLENDING_MULTIPLY";break;case cd:t="ENVMAP_BLENDING_MIX";break;case ld:t="ENVMAP_BLENDING_ADD";break}return t}function mg(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function gg(s,t,e,n){const i=s.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=ug(e),l=dg(e),h=fg(e),u=pg(e),f=mg(e),d=ig(e),m=sg(r),v=i.createProgram();let g,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(zs).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(zs).join(`
`),p.length>0&&(p+=`
`)):(g=[Nl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zs).join(`
`),p=[Nl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Qn?"#define TONE_MAPPING":"",e.toneMapping!==Qn?Zt.tonemapping_pars_fragment:"",e.toneMapping!==Qn?eg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,tg("linearToOutputTexel",e.outputColorSpace),ng(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(zs).join(`
`)),o=Ya(o),o=Il(o,e),o=Dl(o,e),a=Ya(a),a=Il(a,e),a=Dl(a,e),o=Ul(o),a=Ul(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===$c?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===$c?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=y+g+o,_=y+p+a,E=Rl(i,i.VERTEX_SHADER,x),b=Rl(i,i.FRAGMENT_SHADER,_);i.attachShader(v,E),i.attachShader(v,b),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function T(L){if(s.debug.checkShaderErrors){const U=i.getProgramInfoLog(v).trim(),z=i.getShaderInfoLog(E).trim(),k=i.getShaderInfoLog(b).trim();let H=!0,W=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(H=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,E,b);else{const J=Ll(i,E,"vertex"),q=Ll(i,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+U+`
`+J+`
`+q)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(z===""||k==="")&&(W=!1);W&&(L.diagnostics={runnable:H,programLog:U,vertexShader:{log:z,prefix:g},fragmentShader:{log:k,prefix:p}})}i.deleteShader(E),i.deleteShader(b),C=new Kr(i,v),w=rg(i,v)}let C;this.getUniforms=function(){return C===void 0&&T(this),C};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(v,j0)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=K0++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=E,this.fragmentShader=b,this}let vg=0;class xg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new _g(t),e.set(t,n)),n}}class _g{constructor(t){this.id=vg++,this.code=t,this.usedTimes=0}}function yg(s,t,e,n,i,r,o){const a=new tu,c=new xg,l=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures;let d=i.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return l.add(w),w===0?"uv":`uv${w}`}function g(w,M,L,U,z){const k=U.fog,H=z.geometry,W=w.isMeshStandardMaterial?U.environment:null,J=(w.isMeshStandardMaterial?e:t).get(w.envMap||W),q=J&&J.mapping===co?J.image.height:null,lt=m[w.type];w.precision!==null&&(d=i.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));const ft=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,gt=ft!==void 0?ft.length:0;let Ft=0;H.morphAttributes.position!==void 0&&(Ft=1),H.morphAttributes.normal!==void 0&&(Ft=2),H.morphAttributes.color!==void 0&&(Ft=3);let Kt,Z,rt,B;if(lt){const he=vn[lt];Kt=he.vertexShader,Z=he.fragmentShader}else Kt=w.vertexShader,Z=w.fragmentShader,c.update(w),rt=c.getVertexShaderID(w),B=c.getFragmentShaderID(w);const G=s.getRenderTarget(),nt=s.state.buffers.depth.getReversed(),dt=z.isInstancedMesh===!0,wt=z.isBatchedMesh===!0,Wt=!!w.map,Q=!!w.matcap,at=!!J,I=!!w.aoMap,Pt=!!w.lightMap,ot=!!w.bumpMap,At=!!w.normalMap,pt=!!w.displacementMap,kt=!!w.emissiveMap,bt=!!w.metalnessMap,P=!!w.roughnessMap,A=w.anisotropy>0,V=w.clearcoat>0,j=w.dispersion>0,it=w.iridescence>0,K=w.sheen>0,Lt=w.transmission>0,vt=A&&!!w.anisotropyMap,Tt=V&&!!w.clearcoatMap,ee=V&&!!w.clearcoatNormalMap,ct=V&&!!w.clearcoatRoughnessMap,Ct=it&&!!w.iridescenceMap,Vt=it&&!!w.iridescenceThicknessMap,Gt=K&&!!w.sheenColorMap,Rt=K&&!!w.sheenRoughnessMap,ie=!!w.specularMap,$t=!!w.specularColorMap,fe=!!w.specularIntensityMap,N=Lt&&!!w.transmissionMap,_t=Lt&&!!w.thicknessMap,$=!!w.gradientMap,et=!!w.alphaMap,St=w.alphaTest>0,yt=!!w.alphaHash,Xt=!!w.extensions;let Se=Qn;w.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Se=s.toneMapping);const De={shaderID:lt,shaderType:w.type,shaderName:w.name,vertexShader:Kt,fragmentShader:Z,defines:w.defines,customVertexShaderID:rt,customFragmentShaderID:B,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:wt,batchingColor:wt&&z._colorsTexture!==null,instancing:dt,instancingColor:dt&&z.instanceColor!==null,instancingMorph:dt&&z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:G===null?s.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:hs,alphaToCoverage:!!w.alphaToCoverage,map:Wt,matcap:Q,envMap:at,envMapMode:at&&J.mapping,envMapCubeUVHeight:q,aoMap:I,lightMap:Pt,bumpMap:ot,normalMap:At,displacementMap:f&&pt,emissiveMap:kt,normalMapObjectSpace:At&&w.normalMapType===pd,normalMapTangentSpace:At&&w.normalMapType===gc,metalnessMap:bt,roughnessMap:P,anisotropy:A,anisotropyMap:vt,clearcoat:V,clearcoatMap:Tt,clearcoatNormalMap:ee,clearcoatRoughnessMap:ct,dispersion:j,iridescence:it,iridescenceMap:Ct,iridescenceThicknessMap:Vt,sheen:K,sheenColorMap:Gt,sheenRoughnessMap:Rt,specularMap:ie,specularColorMap:$t,specularIntensityMap:fe,transmission:Lt,transmissionMap:N,thicknessMap:_t,gradientMap:$,opaque:w.transparent===!1&&w.blending===Qi&&w.alphaToCoverage===!1,alphaMap:et,alphaTest:St,alphaHash:yt,combine:w.combine,mapUv:Wt&&v(w.map.channel),aoMapUv:I&&v(w.aoMap.channel),lightMapUv:Pt&&v(w.lightMap.channel),bumpMapUv:ot&&v(w.bumpMap.channel),normalMapUv:At&&v(w.normalMap.channel),displacementMapUv:pt&&v(w.displacementMap.channel),emissiveMapUv:kt&&v(w.emissiveMap.channel),metalnessMapUv:bt&&v(w.metalnessMap.channel),roughnessMapUv:P&&v(w.roughnessMap.channel),anisotropyMapUv:vt&&v(w.anisotropyMap.channel),clearcoatMapUv:Tt&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:ee&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ct&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Ct&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:Vt&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:Gt&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:Rt&&v(w.sheenRoughnessMap.channel),specularMapUv:ie&&v(w.specularMap.channel),specularColorMapUv:$t&&v(w.specularColorMap.channel),specularIntensityMapUv:fe&&v(w.specularIntensityMap.channel),transmissionMapUv:N&&v(w.transmissionMap.channel),thicknessMapUv:_t&&v(w.thicknessMap.channel),alphaMapUv:et&&v(w.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(At||A),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!H.attributes.uv&&(Wt||et),fog:!!k,useFog:w.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:nt,skinning:z.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:Ft,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:Se,decodeVideoTexture:Wt&&w.map.isVideoTexture===!0&&ne.getTransfer(w.map.colorSpace)===ce,decodeVideoTextureEmissive:kt&&w.emissiveMap.isVideoTexture===!0&&ne.getTransfer(w.emissiveMap.colorSpace)===ce,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Bt,flipSided:w.side===He,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Xt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&w.extensions.multiDraw===!0||wt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return De.vertexUv1s=l.has(1),De.vertexUv2s=l.has(2),De.vertexUv3s=l.has(3),l.clear(),De}function p(w){const M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(const L in w.defines)M.push(L),M.push(w.defines[L]);return w.isRawShaderMaterial===!1&&(y(M,w),x(M,w),M.push(s.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function y(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function x(w,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),w.push(a.mask)}function _(w){const M=m[w.type];let L;if(M){const U=vn[M];L=Ys.clone(U.uniforms)}else L=w.uniforms;return L}function E(w,M){let L;for(let U=0,z=h.length;U<z;U++){const k=h[U];if(k.cacheKey===M){L=k,++L.usedTimes;break}}return L===void 0&&(L=new gg(s,M,w,r),h.push(L)),L}function b(w){if(--w.usedTimes===0){const M=h.indexOf(w);h[M]=h[h.length-1],h.pop(),w.destroy()}}function T(w){c.remove(w)}function C(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:E,releaseProgram:b,releaseShaderCache:T,programs:h,dispose:C}}function Mg(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Sg(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function zl(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Fl(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u,f,d,m,v,g){let p=s[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:v,group:g},s[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=v,p.group=g),t++,p}function a(u,f,d,m,v,g){const p=o(u,f,d,m,v,g);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):e.push(p)}function c(u,f,d,m,v,g){const p=o(u,f,d,m,v,g);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):e.unshift(p)}function l(u,f){e.length>1&&e.sort(u||Sg),n.length>1&&n.sort(f||zl),i.length>1&&i.sort(f||zl)}function h(){for(let u=t,f=s.length;u<f;u++){const d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function wg(){let s=new WeakMap;function t(n,i){const r=s.get(n);let o;return r===void 0?(o=new Fl,s.set(n,[o])):i>=r.length?(o=new Fl,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function bg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new S,color:new xt};break;case"SpotLight":e={position:new S,direction:new S,color:new xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new S,color:new xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new S,skyColor:new xt,groundColor:new xt};break;case"RectAreaLight":e={color:new xt,position:new S,halfWidth:new S,halfHeight:new S};break}return s[t.id]=e,e}}}function Tg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let Eg=0;function Ag(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Cg(s){const t=new bg,e=Tg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new S);const i=new S,r=new re,o=new re;function a(l){let h=0,u=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,m=0,v=0,g=0,p=0,y=0,x=0,_=0,E=0,b=0,T=0;l.sort(Ag);for(let w=0,M=l.length;w<M;w++){const L=l[w],U=L.color,z=L.intensity,k=L.distance,H=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=U.r*z,u+=U.g*z,f+=U.b*z;else if(L.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(L.sh.coefficients[W],z);T++}else if(L.isDirectionalLight){const W=t.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const J=L.shadow,q=e.get(L);q.shadowIntensity=J.intensity,q.shadowBias=J.bias,q.shadowNormalBias=J.normalBias,q.shadowRadius=J.radius,q.shadowMapSize=J.mapSize,n.directionalShadow[d]=q,n.directionalShadowMap[d]=H,n.directionalShadowMatrix[d]=L.shadow.matrix,y++}n.directional[d]=W,d++}else if(L.isSpotLight){const W=t.get(L);W.position.setFromMatrixPosition(L.matrixWorld),W.color.copy(U).multiplyScalar(z),W.distance=k,W.coneCos=Math.cos(L.angle),W.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),W.decay=L.decay,n.spot[v]=W;const J=L.shadow;if(L.map&&(n.spotLightMap[E]=L.map,E++,J.updateMatrices(L),L.castShadow&&b++),n.spotLightMatrix[v]=J.matrix,L.castShadow){const q=e.get(L);q.shadowIntensity=J.intensity,q.shadowBias=J.bias,q.shadowNormalBias=J.normalBias,q.shadowRadius=J.radius,q.shadowMapSize=J.mapSize,n.spotShadow[v]=q,n.spotShadowMap[v]=H,_++}v++}else if(L.isRectAreaLight){const W=t.get(L);W.color.copy(U).multiplyScalar(z),W.halfWidth.set(L.width*.5,0,0),W.halfHeight.set(0,L.height*.5,0),n.rectArea[g]=W,g++}else if(L.isPointLight){const W=t.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),W.distance=L.distance,W.decay=L.decay,L.castShadow){const J=L.shadow,q=e.get(L);q.shadowIntensity=J.intensity,q.shadowBias=J.bias,q.shadowNormalBias=J.normalBias,q.shadowRadius=J.radius,q.shadowMapSize=J.mapSize,q.shadowCameraNear=J.camera.near,q.shadowCameraFar=J.camera.far,n.pointShadow[m]=q,n.pointShadowMap[m]=H,n.pointShadowMatrix[m]=L.shadow.matrix,x++}n.point[m]=W,m++}else if(L.isHemisphereLight){const W=t.get(L);W.skyColor.copy(L.color).multiplyScalar(z),W.groundColor.copy(L.groundColor).multiplyScalar(z),n.hemi[p]=W,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=mt.LTC_FLOAT_1,n.rectAreaLTC2=mt.LTC_FLOAT_2):(n.rectAreaLTC1=mt.LTC_HALF_1,n.rectAreaLTC2=mt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const C=n.hash;(C.directionalLength!==d||C.pointLength!==m||C.spotLength!==v||C.rectAreaLength!==g||C.hemiLength!==p||C.numDirectionalShadows!==y||C.numPointShadows!==x||C.numSpotShadows!==_||C.numSpotMaps!==E||C.numLightProbes!==T)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=_+E-b,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=T,C.directionalLength=d,C.pointLength=m,C.spotLength=v,C.rectAreaLength=g,C.hemiLength=p,C.numDirectionalShadows=y,C.numPointShadows=x,C.numSpotShadows=_,C.numSpotMaps=E,C.numLightProbes=T,n.version=Eg++)}function c(l,h){let u=0,f=0,d=0,m=0,v=0;const g=h.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){const x=l[p];if(x.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),u++}else if(x.isSpotLight){const _=n.spot[d];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),d++}else if(x.isRectAreaLight){const _=n.rectArea[m];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(x.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),m++}else if(x.isPointLight){const _=n.point[f];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),f++}else if(x.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(g),v++}}}return{setup:a,setupView:c,state:n}}function Ol(s){const t=new Cg(s),e=[],n=[];function i(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Rg(s){let t=new WeakMap;function e(i,r=0){const o=t.get(i);let a;return o===void 0?(a=new Ol(s),t.set(i,[a])):r>=o.length?(a=new Ol(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class Pg extends ri{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=dd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Lg extends ri{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Ig=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Dg=`uniform sampler2D shadow_pass;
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
}`;function Ug(s,t,e){let n=new xc;const i=new tt,r=new tt,o=new de,a=new Pg({depthPacking:fd}),c=new Lg,l={},h=e.maxTextureSize,u={[ni]:He,[He]:ni,[Bt]:Bt},f=new Oe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:Ig,fragmentShader:Dg}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const m=new te;m.setAttribute("position",new Ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new st(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fh;let p=this.type;this.render=function(b,T,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;const w=s.getRenderTarget(),M=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),U=s.state;U.setBlending(On),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const z=p!==Un&&this.type===Un,k=p===Un&&this.type!==Un;for(let H=0,W=b.length;H<W;H++){const J=b[H],q=J.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;i.copy(q.mapSize);const lt=q.getFrameExtents();if(i.multiply(lt),r.copy(q.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/lt.x),i.x=r.x*lt.x,q.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/lt.y),i.y=r.y*lt.y,q.mapSize.y=r.y)),q.map===null||z===!0||k===!0){const gt=this.type!==Un?{minFilter:tn,magFilter:tn}:{};q.map!==null&&q.map.dispose(),q.map=new Xe(i.x,i.y,gt),q.map.texture.name=J.name+".shadowMap",q.camera.updateProjectionMatrix()}s.setRenderTarget(q.map),s.clear();const ft=q.getViewportCount();for(let gt=0;gt<ft;gt++){const Ft=q.getViewport(gt);o.set(r.x*Ft.x,r.y*Ft.y,r.x*Ft.z,r.y*Ft.w),U.viewport(o),q.updateMatrices(J,gt),n=q.getFrustum(),_(T,C,q.camera,J,this.type)}q.isPointLightShadow!==!0&&this.type===Un&&y(q,C),q.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(w,M,L)};function y(b,T){const C=t.update(v);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Xe(i.x,i.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(T,null,C,f,v,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(T,null,C,d,v,null)}function x(b,T,C,w){let M=null;const L=C.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)M=L;else if(M=C.isPointLight===!0?c:a,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const U=M.uuid,z=T.uuid;let k=l[U];k===void 0&&(k={},l[U]=k);let H=k[z];H===void 0&&(H=M.clone(),k[z]=H,T.addEventListener("dispose",E)),M=H}if(M.visible=T.visible,M.wireframe=T.wireframe,w===Un?M.side=T.shadowSide!==null?T.shadowSide:T.side:M.side=T.shadowSide!==null?T.shadowSide:u[T.side],M.alphaMap=T.alphaMap,M.alphaTest=T.alphaTest,M.map=T.map,M.clipShadows=T.clipShadows,M.clippingPlanes=T.clippingPlanes,M.clipIntersection=T.clipIntersection,M.displacementMap=T.displacementMap,M.displacementScale=T.displacementScale,M.displacementBias=T.displacementBias,M.wireframeLinewidth=T.wireframeLinewidth,M.linewidth=T.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const U=s.properties.get(M);U.light=C}return M}function _(b,T,C,w,M){if(b.visible===!1)return;if(b.layers.test(T.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&M===Un)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,b.matrixWorld);const z=t.update(b),k=b.material;if(Array.isArray(k)){const H=z.groups;for(let W=0,J=H.length;W<J;W++){const q=H[W],lt=k[q.materialIndex];if(lt&&lt.visible){const ft=x(b,lt,w,M);b.onBeforeShadow(s,b,T,C,z,ft,q),s.renderBufferDirect(C,null,z,ft,b,q),b.onAfterShadow(s,b,T,C,z,ft,q)}}}else if(k.visible){const H=x(b,k,w,M);b.onBeforeShadow(s,b,T,C,z,H,null),s.renderBufferDirect(C,null,z,H,b,null),b.onAfterShadow(s,b,T,C,z,H,null)}}const U=b.children;for(let z=0,k=U.length;z<k;z++)_(U[z],T,C,w,M)}function E(b){b.target.removeEventListener("dispose",E);for(const C in l){const w=l[C],M=b.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}const Ng={[la]:ha,[ua]:pa,[da]:ma,[is]:fa,[ha]:la,[pa]:ua,[ma]:da,[fa]:is};function zg(s,t){function e(){let N=!1;const _t=new de;let $=null;const et=new de(0,0,0,0);return{setMask:function(St){$!==St&&!N&&(s.colorMask(St,St,St,St),$=St)},setLocked:function(St){N=St},setClear:function(St,yt,Xt,Se,De){De===!0&&(St*=Se,yt*=Se,Xt*=Se),_t.set(St,yt,Xt,Se),et.equals(_t)===!1&&(s.clearColor(St,yt,Xt,Se),et.copy(_t))},reset:function(){N=!1,$=null,et.set(-1,0,0,0)}}}function n(){let N=!1,_t=!1,$=null,et=null,St=null;return{setReversed:function(yt){if(_t!==yt){const Xt=t.get("EXT_clip_control");_t?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT);const Se=St;St=null,this.setClear(Se)}_t=yt},getReversed:function(){return _t},setTest:function(yt){yt?G(s.DEPTH_TEST):nt(s.DEPTH_TEST)},setMask:function(yt){$!==yt&&!N&&(s.depthMask(yt),$=yt)},setFunc:function(yt){if(_t&&(yt=Ng[yt]),et!==yt){switch(yt){case la:s.depthFunc(s.NEVER);break;case ha:s.depthFunc(s.ALWAYS);break;case ua:s.depthFunc(s.LESS);break;case is:s.depthFunc(s.LEQUAL);break;case da:s.depthFunc(s.EQUAL);break;case fa:s.depthFunc(s.GEQUAL);break;case pa:s.depthFunc(s.GREATER);break;case ma:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}et=yt}},setLocked:function(yt){N=yt},setClear:function(yt){St!==yt&&(_t&&(yt=1-yt),s.clearDepth(yt),St=yt)},reset:function(){N=!1,$=null,et=null,St=null,_t=!1}}}function i(){let N=!1,_t=null,$=null,et=null,St=null,yt=null,Xt=null,Se=null,De=null;return{setTest:function(he){N||(he?G(s.STENCIL_TEST):nt(s.STENCIL_TEST))},setMask:function(he){_t!==he&&!N&&(s.stencilMask(he),_t=he)},setFunc:function(he,cn,An){($!==he||et!==cn||St!==An)&&(s.stencilFunc(he,cn,An),$=he,et=cn,St=An)},setOp:function(he,cn,An){(yt!==he||Xt!==cn||Se!==An)&&(s.stencilOp(he,cn,An),yt=he,Xt=cn,Se=An)},setLocked:function(he){N=he},setClear:function(he){De!==he&&(s.clearStencil(he),De=he)},reset:function(){N=!1,_t=null,$=null,et=null,St=null,yt=null,Xt=null,Se=null,De=null}}}const r=new e,o=new n,a=new i,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,d=[],m=null,v=!1,g=null,p=null,y=null,x=null,_=null,E=null,b=null,T=new xt(0,0,0),C=0,w=!1,M=null,L=null,U=null,z=null,k=null;const H=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,J=0;const q=s.getParameter(s.VERSION);q.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(q)[1]),W=J>=1):q.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),W=J>=2);let lt=null,ft={};const gt=s.getParameter(s.SCISSOR_BOX),Ft=s.getParameter(s.VIEWPORT),Kt=new de().fromArray(gt),Z=new de().fromArray(Ft);function rt(N,_t,$,et){const St=new Uint8Array(4),yt=s.createTexture();s.bindTexture(N,yt),s.texParameteri(N,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(N,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Xt=0;Xt<$;Xt++)N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?s.texImage3D(_t,0,s.RGBA,1,1,et,0,s.RGBA,s.UNSIGNED_BYTE,St):s.texImage2D(_t+Xt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,St);return yt}const B={};B[s.TEXTURE_2D]=rt(s.TEXTURE_2D,s.TEXTURE_2D,1),B[s.TEXTURE_CUBE_MAP]=rt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),B[s.TEXTURE_2D_ARRAY]=rt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),B[s.TEXTURE_3D]=rt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),G(s.DEPTH_TEST),o.setFunc(is),ot(!1),At(Wc),G(s.CULL_FACE),I(On);function G(N){h[N]!==!0&&(s.enable(N),h[N]=!0)}function nt(N){h[N]!==!1&&(s.disable(N),h[N]=!1)}function dt(N,_t){return u[N]!==_t?(s.bindFramebuffer(N,_t),u[N]=_t,N===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=_t),N===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=_t),!0):!1}function wt(N,_t){let $=d,et=!1;if(N){$=f.get(_t),$===void 0&&($=[],f.set(_t,$));const St=N.textures;if($.length!==St.length||$[0]!==s.COLOR_ATTACHMENT0){for(let yt=0,Xt=St.length;yt<Xt;yt++)$[yt]=s.COLOR_ATTACHMENT0+yt;$.length=St.length,et=!0}}else $[0]!==s.BACK&&($[0]=s.BACK,et=!0);et&&s.drawBuffers($)}function Wt(N){return m!==N?(s.useProgram(N),m=N,!0):!1}const Q={[vi]:s.FUNC_ADD,[Xu]:s.FUNC_SUBTRACT,[Yu]:s.FUNC_REVERSE_SUBTRACT};Q[qu]=s.MIN,Q[$u]=s.MAX;const at={[Zu]:s.ZERO,[ju]:s.ONE,[Ku]:s.SRC_COLOR,[aa]:s.SRC_ALPHA,[id]:s.SRC_ALPHA_SATURATE,[ed]:s.DST_COLOR,[Qu]:s.DST_ALPHA,[Ju]:s.ONE_MINUS_SRC_COLOR,[ca]:s.ONE_MINUS_SRC_ALPHA,[nd]:s.ONE_MINUS_DST_COLOR,[td]:s.ONE_MINUS_DST_ALPHA,[sd]:s.CONSTANT_COLOR,[rd]:s.ONE_MINUS_CONSTANT_COLOR,[od]:s.CONSTANT_ALPHA,[ad]:s.ONE_MINUS_CONSTANT_ALPHA};function I(N,_t,$,et,St,yt,Xt,Se,De,he){if(N===On){v===!0&&(nt(s.BLEND),v=!1);return}if(v===!1&&(G(s.BLEND),v=!0),N!==Wu){if(N!==g||he!==w){if((p!==vi||_!==vi)&&(s.blendEquation(s.FUNC_ADD),p=vi,_=vi),he)switch(N){case Qi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case mn:s.blendFunc(s.ONE,s.ONE);break;case Xc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Yc:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Qi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case mn:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Xc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Yc:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}y=null,x=null,E=null,b=null,T.set(0,0,0),C=0,g=N,w=he}return}St=St||_t,yt=yt||$,Xt=Xt||et,(_t!==p||St!==_)&&(s.blendEquationSeparate(Q[_t],Q[St]),p=_t,_=St),($!==y||et!==x||yt!==E||Xt!==b)&&(s.blendFuncSeparate(at[$],at[et],at[yt],at[Xt]),y=$,x=et,E=yt,b=Xt),(Se.equals(T)===!1||De!==C)&&(s.blendColor(Se.r,Se.g,Se.b,De),T.copy(Se),C=De),g=N,w=!1}function Pt(N,_t){N.side===Bt?nt(s.CULL_FACE):G(s.CULL_FACE);let $=N.side===He;_t&&($=!$),ot($),N.blending===Qi&&N.transparent===!1?I(On):I(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);const et=N.stencilWrite;a.setTest(et),et&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),kt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?G(s.SAMPLE_ALPHA_TO_COVERAGE):nt(s.SAMPLE_ALPHA_TO_COVERAGE)}function ot(N){M!==N&&(N?s.frontFace(s.CW):s.frontFace(s.CCW),M=N)}function At(N){N!==Gu?(G(s.CULL_FACE),N!==L&&(N===Wc?s.cullFace(s.BACK):N===Hu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):nt(s.CULL_FACE),L=N}function pt(N){N!==U&&(W&&s.lineWidth(N),U=N)}function kt(N,_t,$){N?(G(s.POLYGON_OFFSET_FILL),(z!==_t||k!==$)&&(s.polygonOffset(_t,$),z=_t,k=$)):nt(s.POLYGON_OFFSET_FILL)}function bt(N){N?G(s.SCISSOR_TEST):nt(s.SCISSOR_TEST)}function P(N){N===void 0&&(N=s.TEXTURE0+H-1),lt!==N&&(s.activeTexture(N),lt=N)}function A(N,_t,$){$===void 0&&(lt===null?$=s.TEXTURE0+H-1:$=lt);let et=ft[$];et===void 0&&(et={type:void 0,texture:void 0},ft[$]=et),(et.type!==N||et.texture!==_t)&&(lt!==$&&(s.activeTexture($),lt=$),s.bindTexture(N,_t||B[N]),et.type=N,et.texture=_t)}function V(){const N=ft[lt];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function j(){try{s.compressedTexImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function it(){try{s.compressedTexImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function K(){try{s.texSubImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Lt(){try{s.texSubImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function vt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Tt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ee(){try{s.texStorage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ct(){try{s.texStorage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ct(){try{s.texImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Vt(){try{s.texImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Gt(N){Kt.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),Kt.copy(N))}function Rt(N){Z.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),Z.copy(N))}function ie(N,_t){let $=l.get(_t);$===void 0&&($=new WeakMap,l.set(_t,$));let et=$.get(N);et===void 0&&(et=s.getUniformBlockIndex(_t,N.name),$.set(N,et))}function $t(N,_t){const et=l.get(_t).get(N);c.get(_t)!==et&&(s.uniformBlockBinding(_t,et,N.__bindingPointIndex),c.set(_t,et))}function fe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},lt=null,ft={},u={},f=new WeakMap,d=[],m=null,v=!1,g=null,p=null,y=null,x=null,_=null,E=null,b=null,T=new xt(0,0,0),C=0,w=!1,M=null,L=null,U=null,z=null,k=null,Kt.set(0,0,s.canvas.width,s.canvas.height),Z.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:G,disable:nt,bindFramebuffer:dt,drawBuffers:wt,useProgram:Wt,setBlending:I,setMaterial:Pt,setFlipSided:ot,setCullFace:At,setLineWidth:pt,setPolygonOffset:kt,setScissorTest:bt,activeTexture:P,bindTexture:A,unbindTexture:V,compressedTexImage2D:j,compressedTexImage3D:it,texImage2D:Ct,texImage3D:Vt,updateUBOMapping:ie,uniformBlockBinding:$t,texStorage2D:ee,texStorage3D:ct,texSubImage2D:K,texSubImage3D:Lt,compressedTexSubImage2D:vt,compressedTexSubImage3D:Tt,scissor:Gt,viewport:Rt,reset:fe}}function Bl(s,t,e,n){const i=Fg(n);switch(e){case Hh:return s*t;case Xh:return s*t;case Yh:return s*t*2;case dc:return s*t/i.components*i.byteLength;case fc:return s*t/i.components*i.byteLength;case qh:return s*t*2/i.components*i.byteLength;case pc:return s*t*2/i.components*i.byteLength;case Wh:return s*t*3/i.components*i.byteLength;case rn:return s*t*4/i.components*i.byteLength;case mc:return s*t*4/i.components*i.byteLength;case Yr:case qr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case $r:case Zr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ya:case Sa:return Math.max(s,16)*Math.max(t,8)/4;case _a:case Ma:return Math.max(s,8)*Math.max(t,8)/2;case wa:case ba:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ta:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ea:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Aa:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Ca:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Ra:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Pa:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case La:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Ia:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Da:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Ua:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Na:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case za:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Fa:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Oa:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Ba:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case jr:case ka:case Va:return Math.ceil(s/4)*Math.ceil(t/4)*16;case $h:case Ga:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Ha:case Wa:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Fg(s){switch(s){case Tn:case kh:return{byteLength:1,components:1};case Ws:case Vh:case on:return{byteLength:2,components:1};case hc:case uc:return{byteLength:2,components:4};case Mi:case lc:case yn:return{byteLength:4,components:1};case Gh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function Og(s,t,e,n,i,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new tt,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,A){return d?new OffscreenCanvas(P,A):eo("canvas")}function v(P,A,V){let j=1;const it=bt(P);if((it.width>V||it.height>V)&&(j=V/Math.max(it.width,it.height)),j<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const K=Math.floor(j*it.width),Lt=Math.floor(j*it.height);u===void 0&&(u=m(K,Lt));const vt=A?m(K,Lt):u;return vt.width=K,vt.height=Lt,vt.getContext("2d").drawImage(P,0,0,K,Lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+K+"x"+Lt+")."),vt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),P;return P}function g(P){return P.generateMipmaps}function p(P){s.generateMipmap(P)}function y(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function x(P,A,V,j,it=!1){if(P!==null){if(s[P]!==void 0)return s[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let K=A;if(A===s.RED&&(V===s.FLOAT&&(K=s.R32F),V===s.HALF_FLOAT&&(K=s.R16F),V===s.UNSIGNED_BYTE&&(K=s.R8)),A===s.RED_INTEGER&&(V===s.UNSIGNED_BYTE&&(K=s.R8UI),V===s.UNSIGNED_SHORT&&(K=s.R16UI),V===s.UNSIGNED_INT&&(K=s.R32UI),V===s.BYTE&&(K=s.R8I),V===s.SHORT&&(K=s.R16I),V===s.INT&&(K=s.R32I)),A===s.RG&&(V===s.FLOAT&&(K=s.RG32F),V===s.HALF_FLOAT&&(K=s.RG16F),V===s.UNSIGNED_BYTE&&(K=s.RG8)),A===s.RG_INTEGER&&(V===s.UNSIGNED_BYTE&&(K=s.RG8UI),V===s.UNSIGNED_SHORT&&(K=s.RG16UI),V===s.UNSIGNED_INT&&(K=s.RG32UI),V===s.BYTE&&(K=s.RG8I),V===s.SHORT&&(K=s.RG16I),V===s.INT&&(K=s.RG32I)),A===s.RGB_INTEGER&&(V===s.UNSIGNED_BYTE&&(K=s.RGB8UI),V===s.UNSIGNED_SHORT&&(K=s.RGB16UI),V===s.UNSIGNED_INT&&(K=s.RGB32UI),V===s.BYTE&&(K=s.RGB8I),V===s.SHORT&&(K=s.RGB16I),V===s.INT&&(K=s.RGB32I)),A===s.RGBA_INTEGER&&(V===s.UNSIGNED_BYTE&&(K=s.RGBA8UI),V===s.UNSIGNED_SHORT&&(K=s.RGBA16UI),V===s.UNSIGNED_INT&&(K=s.RGBA32UI),V===s.BYTE&&(K=s.RGBA8I),V===s.SHORT&&(K=s.RGBA16I),V===s.INT&&(K=s.RGBA32I)),A===s.RGB&&V===s.UNSIGNED_INT_5_9_9_9_REV&&(K=s.RGB9_E5),A===s.RGBA){const Lt=it?lo:ne.getTransfer(j);V===s.FLOAT&&(K=s.RGBA32F),V===s.HALF_FLOAT&&(K=s.RGBA16F),V===s.UNSIGNED_BYTE&&(K=Lt===ce?s.SRGB8_ALPHA8:s.RGBA8),V===s.UNSIGNED_SHORT_4_4_4_4&&(K=s.RGBA4),V===s.UNSIGNED_SHORT_5_5_5_1&&(K=s.RGB5_A1)}return(K===s.R16F||K===s.R32F||K===s.RG16F||K===s.RG32F||K===s.RGBA16F||K===s.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function _(P,A){let V;return P?A===null||A===Mi||A===os?V=s.DEPTH24_STENCIL8:A===yn?V=s.DEPTH32F_STENCIL8:A===Ws&&(V=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Mi||A===os?V=s.DEPTH_COMPONENT24:A===yn?V=s.DEPTH_COMPONENT32F:A===Ws&&(V=s.DEPTH_COMPONENT16),V}function E(P,A){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==tn&&P.minFilter!==Qe?Math.log2(Math.max(A.width,A.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?A.mipmaps.length:1}function b(P){const A=P.target;A.removeEventListener("dispose",b),C(A),A.isVideoTexture&&h.delete(A)}function T(P){const A=P.target;A.removeEventListener("dispose",T),M(A)}function C(P){const A=n.get(P);if(A.__webglInit===void 0)return;const V=P.source,j=f.get(V);if(j){const it=j[A.__cacheKey];it.usedTimes--,it.usedTimes===0&&w(P),Object.keys(j).length===0&&f.delete(V)}n.remove(P)}function w(P){const A=n.get(P);s.deleteTexture(A.__webglTexture);const V=P.source,j=f.get(V);delete j[A.__cacheKey],o.memory.textures--}function M(P){const A=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(A.__webglFramebuffer[j]))for(let it=0;it<A.__webglFramebuffer[j].length;it++)s.deleteFramebuffer(A.__webglFramebuffer[j][it]);else s.deleteFramebuffer(A.__webglFramebuffer[j]);A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer[j])}else{if(Array.isArray(A.__webglFramebuffer))for(let j=0;j<A.__webglFramebuffer.length;j++)s.deleteFramebuffer(A.__webglFramebuffer[j]);else s.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&s.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let j=0;j<A.__webglColorRenderbuffer.length;j++)A.__webglColorRenderbuffer[j]&&s.deleteRenderbuffer(A.__webglColorRenderbuffer[j]);A.__webglDepthRenderbuffer&&s.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const V=P.textures;for(let j=0,it=V.length;j<it;j++){const K=n.get(V[j]);K.__webglTexture&&(s.deleteTexture(K.__webglTexture),o.memory.textures--),n.remove(V[j])}n.remove(P)}let L=0;function U(){L=0}function z(){const P=L;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),L+=1,P}function k(P){const A=[];return A.push(P.wrapS),A.push(P.wrapT),A.push(P.wrapR||0),A.push(P.magFilter),A.push(P.minFilter),A.push(P.anisotropy),A.push(P.internalFormat),A.push(P.format),A.push(P.type),A.push(P.generateMipmaps),A.push(P.premultiplyAlpha),A.push(P.flipY),A.push(P.unpackAlignment),A.push(P.colorSpace),A.join()}function H(P,A){const V=n.get(P);if(P.isVideoTexture&&pt(P),P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){const j=P.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(V,P,A);return}}e.bindTexture(s.TEXTURE_2D,V.__webglTexture,s.TEXTURE0+A)}function W(P,A){const V=n.get(P);if(P.version>0&&V.__version!==P.version){Z(V,P,A);return}e.bindTexture(s.TEXTURE_2D_ARRAY,V.__webglTexture,s.TEXTURE0+A)}function J(P,A){const V=n.get(P);if(P.version>0&&V.__version!==P.version){Z(V,P,A);return}e.bindTexture(s.TEXTURE_3D,V.__webglTexture,s.TEXTURE0+A)}function q(P,A){const V=n.get(P);if(P.version>0&&V.__version!==P.version){rt(V,P,A);return}e.bindTexture(s.TEXTURE_CUBE_MAP,V.__webglTexture,s.TEXTURE0+A)}const lt={[_e]:s.REPEAT,[_i]:s.CLAMP_TO_EDGE,[xa]:s.MIRRORED_REPEAT},ft={[tn]:s.NEAREST,[ud]:s.NEAREST_MIPMAP_NEAREST,[sr]:s.NEAREST_MIPMAP_LINEAR,[Qe]:s.LINEAR,[xo]:s.LINEAR_MIPMAP_NEAREST,[yi]:s.LINEAR_MIPMAP_LINEAR},gt={[md]:s.NEVER,[Md]:s.ALWAYS,[gd]:s.LESS,[Zh]:s.LEQUAL,[vd]:s.EQUAL,[yd]:s.GEQUAL,[xd]:s.GREATER,[_d]:s.NOTEQUAL};function Ft(P,A){if(A.type===yn&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Qe||A.magFilter===xo||A.magFilter===sr||A.magFilter===yi||A.minFilter===Qe||A.minFilter===xo||A.minFilter===sr||A.minFilter===yi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,lt[A.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,lt[A.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,lt[A.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,ft[A.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,ft[A.minFilter]),A.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,gt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===tn||A.minFilter!==sr&&A.minFilter!==yi||A.type===yn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");s.texParameterf(P,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,i.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Kt(P,A){let V=!1;P.__webglInit===void 0&&(P.__webglInit=!0,A.addEventListener("dispose",b));const j=A.source;let it=f.get(j);it===void 0&&(it={},f.set(j,it));const K=k(A);if(K!==P.__cacheKey){it[K]===void 0&&(it[K]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,V=!0),it[K].usedTimes++;const Lt=it[P.__cacheKey];Lt!==void 0&&(it[P.__cacheKey].usedTimes--,Lt.usedTimes===0&&w(A)),P.__cacheKey=K,P.__webglTexture=it[K].texture}return V}function Z(P,A,V){let j=s.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(j=s.TEXTURE_2D_ARRAY),A.isData3DTexture&&(j=s.TEXTURE_3D);const it=Kt(P,A),K=A.source;e.bindTexture(j,P.__webglTexture,s.TEXTURE0+V);const Lt=n.get(K);if(K.version!==Lt.__version||it===!0){e.activeTexture(s.TEXTURE0+V);const vt=ne.getPrimaries(ne.workingColorSpace),Tt=A.colorSpace===Kn?null:ne.getPrimaries(A.colorSpace),ee=A.colorSpace===Kn||vt===Tt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let ct=v(A.image,!1,i.maxTextureSize);ct=kt(A,ct);const Ct=r.convert(A.format,A.colorSpace),Vt=r.convert(A.type);let Gt=x(A.internalFormat,Ct,Vt,A.colorSpace,A.isVideoTexture);Ft(j,A);let Rt;const ie=A.mipmaps,$t=A.isVideoTexture!==!0,fe=Lt.__version===void 0||it===!0,N=K.dataReady,_t=E(A,ct);if(A.isDepthTexture)Gt=_(A.format===as,A.type),fe&&($t?e.texStorage2D(s.TEXTURE_2D,1,Gt,ct.width,ct.height):e.texImage2D(s.TEXTURE_2D,0,Gt,ct.width,ct.height,0,Ct,Vt,null));else if(A.isDataTexture)if(ie.length>0){$t&&fe&&e.texStorage2D(s.TEXTURE_2D,_t,Gt,ie[0].width,ie[0].height);for(let $=0,et=ie.length;$<et;$++)Rt=ie[$],$t?N&&e.texSubImage2D(s.TEXTURE_2D,$,0,0,Rt.width,Rt.height,Ct,Vt,Rt.data):e.texImage2D(s.TEXTURE_2D,$,Gt,Rt.width,Rt.height,0,Ct,Vt,Rt.data);A.generateMipmaps=!1}else $t?(fe&&e.texStorage2D(s.TEXTURE_2D,_t,Gt,ct.width,ct.height),N&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ct.width,ct.height,Ct,Vt,ct.data)):e.texImage2D(s.TEXTURE_2D,0,Gt,ct.width,ct.height,0,Ct,Vt,ct.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){$t&&fe&&e.texStorage3D(s.TEXTURE_2D_ARRAY,_t,Gt,ie[0].width,ie[0].height,ct.depth);for(let $=0,et=ie.length;$<et;$++)if(Rt=ie[$],A.format!==rn)if(Ct!==null)if($t){if(N)if(A.layerUpdates.size>0){const St=Bl(Rt.width,Rt.height,A.format,A.type);for(const yt of A.layerUpdates){const Xt=Rt.data.subarray(yt*St/Rt.data.BYTES_PER_ELEMENT,(yt+1)*St/Rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,yt,Rt.width,Rt.height,1,Ct,Xt)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,0,Rt.width,Rt.height,ct.depth,Ct,Rt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,$,Gt,Rt.width,Rt.height,ct.depth,0,Rt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $t?N&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,0,Rt.width,Rt.height,ct.depth,Ct,Vt,Rt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,$,Gt,Rt.width,Rt.height,ct.depth,0,Ct,Vt,Rt.data)}else{$t&&fe&&e.texStorage2D(s.TEXTURE_2D,_t,Gt,ie[0].width,ie[0].height);for(let $=0,et=ie.length;$<et;$++)Rt=ie[$],A.format!==rn?Ct!==null?$t?N&&e.compressedTexSubImage2D(s.TEXTURE_2D,$,0,0,Rt.width,Rt.height,Ct,Rt.data):e.compressedTexImage2D(s.TEXTURE_2D,$,Gt,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$t?N&&e.texSubImage2D(s.TEXTURE_2D,$,0,0,Rt.width,Rt.height,Ct,Vt,Rt.data):e.texImage2D(s.TEXTURE_2D,$,Gt,Rt.width,Rt.height,0,Ct,Vt,Rt.data)}else if(A.isDataArrayTexture)if($t){if(fe&&e.texStorage3D(s.TEXTURE_2D_ARRAY,_t,Gt,ct.width,ct.height,ct.depth),N)if(A.layerUpdates.size>0){const $=Bl(ct.width,ct.height,A.format,A.type);for(const et of A.layerUpdates){const St=ct.data.subarray(et*$/ct.data.BYTES_PER_ELEMENT,(et+1)*$/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,et,ct.width,ct.height,1,Ct,Vt,St)}A.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,Ct,Vt,ct.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Gt,ct.width,ct.height,ct.depth,0,Ct,Vt,ct.data);else if(A.isData3DTexture)$t?(fe&&e.texStorage3D(s.TEXTURE_3D,_t,Gt,ct.width,ct.height,ct.depth),N&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,Ct,Vt,ct.data)):e.texImage3D(s.TEXTURE_3D,0,Gt,ct.width,ct.height,ct.depth,0,Ct,Vt,ct.data);else if(A.isFramebufferTexture){if(fe)if($t)e.texStorage2D(s.TEXTURE_2D,_t,Gt,ct.width,ct.height);else{let $=ct.width,et=ct.height;for(let St=0;St<_t;St++)e.texImage2D(s.TEXTURE_2D,St,Gt,$,et,0,Ct,Vt,null),$>>=1,et>>=1}}else if(ie.length>0){if($t&&fe){const $=bt(ie[0]);e.texStorage2D(s.TEXTURE_2D,_t,Gt,$.width,$.height)}for(let $=0,et=ie.length;$<et;$++)Rt=ie[$],$t?N&&e.texSubImage2D(s.TEXTURE_2D,$,0,0,Ct,Vt,Rt):e.texImage2D(s.TEXTURE_2D,$,Gt,Ct,Vt,Rt);A.generateMipmaps=!1}else if($t){if(fe){const $=bt(ct);e.texStorage2D(s.TEXTURE_2D,_t,Gt,$.width,$.height)}N&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Ct,Vt,ct)}else e.texImage2D(s.TEXTURE_2D,0,Gt,Ct,Vt,ct);g(A)&&p(j),Lt.__version=K.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function rt(P,A,V){if(A.image.length!==6)return;const j=Kt(P,A),it=A.source;e.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+V);const K=n.get(it);if(it.version!==K.__version||j===!0){e.activeTexture(s.TEXTURE0+V);const Lt=ne.getPrimaries(ne.workingColorSpace),vt=A.colorSpace===Kn?null:ne.getPrimaries(A.colorSpace),Tt=A.colorSpace===Kn||Lt===vt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);const ee=A.isCompressedTexture||A.image[0].isCompressedTexture,ct=A.image[0]&&A.image[0].isDataTexture,Ct=[];for(let et=0;et<6;et++)!ee&&!ct?Ct[et]=v(A.image[et],!0,i.maxCubemapSize):Ct[et]=ct?A.image[et].image:A.image[et],Ct[et]=kt(A,Ct[et]);const Vt=Ct[0],Gt=r.convert(A.format,A.colorSpace),Rt=r.convert(A.type),ie=x(A.internalFormat,Gt,Rt,A.colorSpace),$t=A.isVideoTexture!==!0,fe=K.__version===void 0||j===!0,N=it.dataReady;let _t=E(A,Vt);Ft(s.TEXTURE_CUBE_MAP,A);let $;if(ee){$t&&fe&&e.texStorage2D(s.TEXTURE_CUBE_MAP,_t,ie,Vt.width,Vt.height);for(let et=0;et<6;et++){$=Ct[et].mipmaps;for(let St=0;St<$.length;St++){const yt=$[St];A.format!==rn?Gt!==null?$t?N&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,St,0,0,yt.width,yt.height,Gt,yt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,St,ie,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$t?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,St,0,0,yt.width,yt.height,Gt,Rt,yt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,St,ie,yt.width,yt.height,0,Gt,Rt,yt.data)}}}else{if($=A.mipmaps,$t&&fe){$.length>0&&_t++;const et=bt(Ct[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,_t,ie,et.width,et.height)}for(let et=0;et<6;et++)if(ct){$t?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Ct[et].width,Ct[et].height,Gt,Rt,Ct[et].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,ie,Ct[et].width,Ct[et].height,0,Gt,Rt,Ct[et].data);for(let St=0;St<$.length;St++){const Xt=$[St].image[et].image;$t?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,St+1,0,0,Xt.width,Xt.height,Gt,Rt,Xt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,St+1,ie,Xt.width,Xt.height,0,Gt,Rt,Xt.data)}}else{$t?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Gt,Rt,Ct[et]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,ie,Gt,Rt,Ct[et]);for(let St=0;St<$.length;St++){const yt=$[St];$t?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,St+1,0,0,Gt,Rt,yt.image[et]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,St+1,ie,Gt,Rt,yt.image[et])}}}g(A)&&p(s.TEXTURE_CUBE_MAP),K.__version=it.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function B(P,A,V,j,it,K){const Lt=r.convert(V.format,V.colorSpace),vt=r.convert(V.type),Tt=x(V.internalFormat,Lt,vt,V.colorSpace),ee=n.get(A),ct=n.get(V);if(ct.__renderTarget=A,!ee.__hasExternalTextures){const Ct=Math.max(1,A.width>>K),Vt=Math.max(1,A.height>>K);it===s.TEXTURE_3D||it===s.TEXTURE_2D_ARRAY?e.texImage3D(it,K,Tt,Ct,Vt,A.depth,0,Lt,vt,null):e.texImage2D(it,K,Tt,Ct,Vt,0,Lt,vt,null)}e.bindFramebuffer(s.FRAMEBUFFER,P),At(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,j,it,ct.__webglTexture,0,ot(A)):(it===s.TEXTURE_2D||it>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,j,it,ct.__webglTexture,K),e.bindFramebuffer(s.FRAMEBUFFER,null)}function G(P,A,V){if(s.bindRenderbuffer(s.RENDERBUFFER,P),A.depthBuffer){const j=A.depthTexture,it=j&&j.isDepthTexture?j.type:null,K=_(A.stencilBuffer,it),Lt=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,vt=ot(A);At(A)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,vt,K,A.width,A.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,vt,K,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,K,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Lt,s.RENDERBUFFER,P)}else{const j=A.textures;for(let it=0;it<j.length;it++){const K=j[it],Lt=r.convert(K.format,K.colorSpace),vt=r.convert(K.type),Tt=x(K.internalFormat,Lt,vt,K.colorSpace),ee=ot(A);V&&At(A)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ee,Tt,A.width,A.height):At(A)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ee,Tt,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,Tt,A.width,A.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function nt(P,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,P),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=n.get(A.depthTexture);j.__renderTarget=A,(!j.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),H(A.depthTexture,0);const it=j.__webglTexture,K=ot(A);if(A.depthTexture.format===ts)At(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,it,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,it,0);else if(A.depthTexture.format===as)At(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,it,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function dt(P){const A=n.get(P),V=P.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==P.depthTexture){const j=P.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),j){const it=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,j.removeEventListener("dispose",it)};j.addEventListener("dispose",it),A.__depthDisposeCallback=it}A.__boundDepthTexture=j}if(P.depthTexture&&!A.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");nt(A.__webglFramebuffer,P)}else if(V){A.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[j]),A.__webglDepthbuffer[j]===void 0)A.__webglDepthbuffer[j]=s.createRenderbuffer(),G(A.__webglDepthbuffer[j],P,!1);else{const it=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,K=A.__webglDepthbuffer[j];s.bindRenderbuffer(s.RENDERBUFFER,K),s.framebufferRenderbuffer(s.FRAMEBUFFER,it,s.RENDERBUFFER,K)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=s.createRenderbuffer(),G(A.__webglDepthbuffer,P,!1);else{const j=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,it=A.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,it),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,it)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function wt(P,A,V){const j=n.get(P);A!==void 0&&B(j.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),V!==void 0&&dt(P)}function Wt(P){const A=P.texture,V=n.get(P),j=n.get(A);P.addEventListener("dispose",T);const it=P.textures,K=P.isWebGLCubeRenderTarget===!0,Lt=it.length>1;if(Lt||(j.__webglTexture===void 0&&(j.__webglTexture=s.createTexture()),j.__version=A.version,o.memory.textures++),K){V.__webglFramebuffer=[];for(let vt=0;vt<6;vt++)if(A.mipmaps&&A.mipmaps.length>0){V.__webglFramebuffer[vt]=[];for(let Tt=0;Tt<A.mipmaps.length;Tt++)V.__webglFramebuffer[vt][Tt]=s.createFramebuffer()}else V.__webglFramebuffer[vt]=s.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){V.__webglFramebuffer=[];for(let vt=0;vt<A.mipmaps.length;vt++)V.__webglFramebuffer[vt]=s.createFramebuffer()}else V.__webglFramebuffer=s.createFramebuffer();if(Lt)for(let vt=0,Tt=it.length;vt<Tt;vt++){const ee=n.get(it[vt]);ee.__webglTexture===void 0&&(ee.__webglTexture=s.createTexture(),o.memory.textures++)}if(P.samples>0&&At(P)===!1){V.__webglMultisampledFramebuffer=s.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let vt=0;vt<it.length;vt++){const Tt=it[vt];V.__webglColorRenderbuffer[vt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,V.__webglColorRenderbuffer[vt]);const ee=r.convert(Tt.format,Tt.colorSpace),ct=r.convert(Tt.type),Ct=x(Tt.internalFormat,ee,ct,Tt.colorSpace,P.isXRRenderTarget===!0),Vt=ot(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,Vt,Ct,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+vt,s.RENDERBUFFER,V.__webglColorRenderbuffer[vt])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(V.__webglDepthRenderbuffer=s.createRenderbuffer(),G(V.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(K){e.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture),Ft(s.TEXTURE_CUBE_MAP,A);for(let vt=0;vt<6;vt++)if(A.mipmaps&&A.mipmaps.length>0)for(let Tt=0;Tt<A.mipmaps.length;Tt++)B(V.__webglFramebuffer[vt][Tt],P,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Tt);else B(V.__webglFramebuffer[vt],P,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0);g(A)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Lt){for(let vt=0,Tt=it.length;vt<Tt;vt++){const ee=it[vt],ct=n.get(ee);e.bindTexture(s.TEXTURE_2D,ct.__webglTexture),Ft(s.TEXTURE_2D,ee),B(V.__webglFramebuffer,P,ee,s.COLOR_ATTACHMENT0+vt,s.TEXTURE_2D,0),g(ee)&&p(s.TEXTURE_2D)}e.unbindTexture()}else{let vt=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(vt=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(vt,j.__webglTexture),Ft(vt,A),A.mipmaps&&A.mipmaps.length>0)for(let Tt=0;Tt<A.mipmaps.length;Tt++)B(V.__webglFramebuffer[Tt],P,A,s.COLOR_ATTACHMENT0,vt,Tt);else B(V.__webglFramebuffer,P,A,s.COLOR_ATTACHMENT0,vt,0);g(A)&&p(vt),e.unbindTexture()}P.depthBuffer&&dt(P)}function Q(P){const A=P.textures;for(let V=0,j=A.length;V<j;V++){const it=A[V];if(g(it)){const K=y(P),Lt=n.get(it).__webglTexture;e.bindTexture(K,Lt),p(K),e.unbindTexture()}}}const at=[],I=[];function Pt(P){if(P.samples>0){if(At(P)===!1){const A=P.textures,V=P.width,j=P.height;let it=s.COLOR_BUFFER_BIT;const K=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Lt=n.get(P),vt=A.length>1;if(vt)for(let Tt=0;Tt<A.length;Tt++)e.bindFramebuffer(s.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Tt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Lt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Tt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Tt=0;Tt<A.length;Tt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(it|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(it|=s.STENCIL_BUFFER_BIT)),vt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Lt.__webglColorRenderbuffer[Tt]);const ee=n.get(A[Tt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ee,0)}s.blitFramebuffer(0,0,V,j,0,0,V,j,it,s.NEAREST),c===!0&&(at.length=0,I.length=0,at.push(s.COLOR_ATTACHMENT0+Tt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(at.push(K),I.push(K),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,I)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,at))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),vt)for(let Tt=0;Tt<A.length;Tt++){e.bindFramebuffer(s.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Tt,s.RENDERBUFFER,Lt.__webglColorRenderbuffer[Tt]);const ee=n.get(A[Tt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Lt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Tt,s.TEXTURE_2D,ee,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){const A=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[A])}}}function ot(P){return Math.min(i.maxSamples,P.samples)}function At(P){const A=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function pt(P){const A=o.render.frame;h.get(P)!==A&&(h.set(P,A),P.update())}function kt(P,A){const V=P.colorSpace,j=P.format,it=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||V!==hs&&V!==Kn&&(ne.getTransfer(V)===ce?(j!==rn||it!==Tn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),A}function bt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=U,this.setTexture2D=H,this.setTexture2DArray=W,this.setTexture3D=J,this.setTextureCube=q,this.rebindTextures=wt,this.setupRenderTarget=Wt,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=dt,this.setupFrameBufferTexture=B,this.useMultisampledRTT=At}function Bg(s,t){function e(n,i=Kn){let r;const o=ne.getTransfer(i);if(n===Tn)return s.UNSIGNED_BYTE;if(n===hc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===uc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Gh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===kh)return s.BYTE;if(n===Vh)return s.SHORT;if(n===Ws)return s.UNSIGNED_SHORT;if(n===lc)return s.INT;if(n===Mi)return s.UNSIGNED_INT;if(n===yn)return s.FLOAT;if(n===on)return s.HALF_FLOAT;if(n===Hh)return s.ALPHA;if(n===Wh)return s.RGB;if(n===rn)return s.RGBA;if(n===Xh)return s.LUMINANCE;if(n===Yh)return s.LUMINANCE_ALPHA;if(n===ts)return s.DEPTH_COMPONENT;if(n===as)return s.DEPTH_STENCIL;if(n===dc)return s.RED;if(n===fc)return s.RED_INTEGER;if(n===qh)return s.RG;if(n===pc)return s.RG_INTEGER;if(n===mc)return s.RGBA_INTEGER;if(n===Yr||n===qr||n===$r||n===Zr)if(o===ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Yr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Yr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Zr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_a||n===ya||n===Ma||n===Sa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===_a)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ya)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ma)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Sa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===wa||n===ba||n===Ta)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===wa||n===ba)return o===ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ta)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ea||n===Aa||n===Ca||n===Ra||n===Pa||n===La||n===Ia||n===Da||n===Ua||n===Na||n===za||n===Fa||n===Oa||n===Ba)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ea)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Aa)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ca)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ra)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Pa)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===La)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ia)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Da)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ua)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Na)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===za)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Fa)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Oa)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ba)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===jr||n===ka||n===Va)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===jr)return o===ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ka)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Va)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$h||n===Ga||n===Ha||n===Wa)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===jr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ga)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ha)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===os?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}class kg extends Ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Ie extends xe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Vg={type:"move"};class Xo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ie,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ie,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new S,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new S),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ie,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new S,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new S),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,n),p=this._getHandJoint(l,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Vg)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ie;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Gg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Hg=`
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

}`;class Wg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Ae,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Oe({vertexShader:Gg,fragmentShader:Hg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new st(new we(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Xg extends us{constructor(t,e){super();const n=this;let i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,m=null;const v=new Wg,g=e.getContextAttributes();let p=null,y=null;const x=[],_=[],E=new tt;let b=null;const T=new Ke;T.viewport=new de;const C=new Ke;C.viewport=new de;const w=[T,C],M=new kg;let L=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let rt=x[Z];return rt===void 0&&(rt=new Xo,x[Z]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(Z){let rt=x[Z];return rt===void 0&&(rt=new Xo,x[Z]=rt),rt.getGripSpace()},this.getHand=function(Z){let rt=x[Z];return rt===void 0&&(rt=new Xo,x[Z]=rt),rt.getHandSpace()};function z(Z){const rt=_.indexOf(Z.inputSource);if(rt===-1)return;const B=x[rt];B!==void 0&&(B.update(Z.inputSource,Z.frame,l||o),B.dispatchEvent({type:Z.type,data:Z.inputSource}))}function k(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",k),i.removeEventListener("inputsourceschange",H);for(let Z=0;Z<x.length;Z++){const rt=_[Z];rt!==null&&(_[Z]=null,x[Z].disconnect(rt))}L=null,U=null,v.reset(),t.setRenderTarget(p),d=null,f=null,u=null,i=null,y=null,Kt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",k),i.addEventListener("inputsourceschange",H),g.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(E),i.renderState.layers===void 0){const rt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,rt),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Xe(d.framebufferWidth,d.framebufferHeight,{format:rn,type:Tn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let rt=null,B=null,G=null;g.depth&&(G=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=g.stencil?as:ts,B=g.stencil?os:Mi);const nt={colorFormat:e.RGBA8,depthFormat:G,scaleFactor:r};u=new XRWebGLBinding(i,e),f=u.createProjectionLayer(nt),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new Xe(f.textureWidth,f.textureHeight,{format:rn,type:Tn,depthTexture:new hu(f.textureWidth,f.textureHeight,B,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),Kt.setContext(i),Kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function H(Z){for(let rt=0;rt<Z.removed.length;rt++){const B=Z.removed[rt],G=_.indexOf(B);G>=0&&(_[G]=null,x[G].disconnect(B))}for(let rt=0;rt<Z.added.length;rt++){const B=Z.added[rt];let G=_.indexOf(B);if(G===-1){for(let dt=0;dt<x.length;dt++)if(dt>=_.length){_.push(B),G=dt;break}else if(_[dt]===null){_[dt]=B,G=dt;break}if(G===-1)break}const nt=x[G];nt&&nt.connect(B)}}const W=new S,J=new S;function q(Z,rt,B){W.setFromMatrixPosition(rt.matrixWorld),J.setFromMatrixPosition(B.matrixWorld);const G=W.distanceTo(J),nt=rt.projectionMatrix.elements,dt=B.projectionMatrix.elements,wt=nt[14]/(nt[10]-1),Wt=nt[14]/(nt[10]+1),Q=(nt[9]+1)/nt[5],at=(nt[9]-1)/nt[5],I=(nt[8]-1)/nt[0],Pt=(dt[8]+1)/dt[0],ot=wt*I,At=wt*Pt,pt=G/(-I+Pt),kt=pt*-I;if(rt.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(kt),Z.translateZ(pt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),nt[10]===-1)Z.projectionMatrix.copy(rt.projectionMatrix),Z.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{const bt=wt+pt,P=Wt+pt,A=ot-kt,V=At+(G-kt),j=Q*Wt/P*bt,it=at*Wt/P*bt;Z.projectionMatrix.makePerspective(A,V,j,it,bt,P),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function lt(Z,rt){rt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(rt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let rt=Z.near,B=Z.far;v.texture!==null&&(v.depthNear>0&&(rt=v.depthNear),v.depthFar>0&&(B=v.depthFar)),M.near=C.near=T.near=rt,M.far=C.far=T.far=B,(L!==M.near||U!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),L=M.near,U=M.far),T.layers.mask=Z.layers.mask|2,C.layers.mask=Z.layers.mask|4,M.layers.mask=T.layers.mask|C.layers.mask;const G=Z.parent,nt=M.cameras;lt(M,G);for(let dt=0;dt<nt.length;dt++)lt(nt[dt],G);nt.length===2?q(M,T,C):M.projectionMatrix.copy(T.projectionMatrix),ft(Z,M,G)};function ft(Z,rt,B){B===null?Z.matrix.copy(rt.matrixWorld):(Z.matrix.copy(B.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(rt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(rt.projectionMatrix),Z.projectionMatrixInverse.copy(rt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Xs*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Z){c=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let gt=null;function Ft(Z,rt){if(h=rt.getViewerPose(l||o),m=rt,h!==null){const B=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let G=!1;B.length!==M.cameras.length&&(M.cameras.length=0,G=!0);for(let dt=0;dt<B.length;dt++){const wt=B[dt];let Wt=null;if(d!==null)Wt=d.getViewport(wt);else{const at=u.getViewSubImage(f,wt);Wt=at.viewport,dt===0&&(t.setRenderTargetTextures(y,at.colorTexture,f.ignoreDepthValues?void 0:at.depthStencilTexture),t.setRenderTarget(y))}let Q=w[dt];Q===void 0&&(Q=new Ke,Q.layers.enable(dt),Q.viewport=new de,w[dt]=Q),Q.matrix.fromArray(wt.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(wt.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(Wt.x,Wt.y,Wt.width,Wt.height),dt===0&&(M.matrix.copy(Q.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),G===!0&&M.cameras.push(Q)}const nt=i.enabledFeatures;if(nt&&nt.includes("depth-sensing")){const dt=u.getDepthInformation(B[0]);dt&&dt.isValid&&dt.texture&&v.init(t,dt,i.renderState)}}for(let B=0;B<x.length;B++){const G=_[B],nt=x[B];G!==null&&nt!==void 0&&nt.update(G,rt,l||o)}gt&&gt(Z,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),m=null}const Kt=new lu;Kt.setAnimationLoop(Ft),this.setAnimationLoop=function(Z){gt=Z},this.dispose=function(){}}}const di=new an,Yg=new re;function qg(s,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,su(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,y,x,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,y,x):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===He&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===He&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const y=t.get(p),x=y.envMap,_=y.envMapRotation;x&&(g.envMap.value=x,di.copy(_),di.x*=-1,di.y*=-1,di.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(di.y*=-1,di.z*=-1),g.envMapRotation.value.setFromMatrix4(Yg.makeRotationFromEuler(di)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,y,x){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=x*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===He&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){const y=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function $g(s,t,e,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,x){const _=x.program;n.uniformBlockBinding(y,_)}function l(y,x){let _=i[y.id];_===void 0&&(m(y),_=h(y),i[y.id]=_,y.addEventListener("dispose",g));const E=x.program;n.updateUBOMapping(y,E);const b=t.render.frame;r[y.id]!==b&&(f(y),r[y.id]=b)}function h(y){const x=u();y.__bindingPointIndex=x;const _=s.createBuffer(),E=y.__size,b=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,E,b),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,_),_}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){const x=i[y.id],_=y.uniforms,E=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let b=0,T=_.length;b<T;b++){const C=Array.isArray(_[b])?_[b]:[_[b]];for(let w=0,M=C.length;w<M;w++){const L=C[w];if(d(L,b,w,E)===!0){const U=L.__offset,z=Array.isArray(L.value)?L.value:[L.value];let k=0;for(let H=0;H<z.length;H++){const W=z[H],J=v(W);typeof W=="number"||typeof W=="boolean"?(L.__data[0]=W,s.bufferSubData(s.UNIFORM_BUFFER,U+k,L.__data)):W.isMatrix3?(L.__data[0]=W.elements[0],L.__data[1]=W.elements[1],L.__data[2]=W.elements[2],L.__data[3]=0,L.__data[4]=W.elements[3],L.__data[5]=W.elements[4],L.__data[6]=W.elements[5],L.__data[7]=0,L.__data[8]=W.elements[6],L.__data[9]=W.elements[7],L.__data[10]=W.elements[8],L.__data[11]=0):(W.toArray(L.__data,k),k+=J.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,U,L.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(y,x,_,E){const b=y.value,T=x+"_"+_;if(E[T]===void 0)return typeof b=="number"||typeof b=="boolean"?E[T]=b:E[T]=b.clone(),!0;{const C=E[T];if(typeof b=="number"||typeof b=="boolean"){if(C!==b)return E[T]=b,!0}else if(C.equals(b)===!1)return C.copy(b),!0}return!1}function m(y){const x=y.uniforms;let _=0;const E=16;for(let T=0,C=x.length;T<C;T++){const w=Array.isArray(x[T])?x[T]:[x[T]];for(let M=0,L=w.length;M<L;M++){const U=w[M],z=Array.isArray(U.value)?U.value:[U.value];for(let k=0,H=z.length;k<H;k++){const W=z[k],J=v(W),q=_%E,lt=q%J.boundary,ft=q+lt;_+=lt,ft!==0&&E-ft<J.storage&&(_+=E-ft),U.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=_,_+=J.storage}}}const b=_%E;return b>0&&(_+=E-b),y.__size=_,y.__cache={},this}function v(y){const x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function g(y){const x=y.target;x.removeEventListener("dispose",g);const _=o.indexOf(x.__bindingPointIndex);o.splice(_,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function p(){for(const y in i)s.deleteBuffer(i[y]);o=[],i={},r={}}return{bind:c,update:l,dispose:p}}class Zg{constructor(t={}){const{canvas:e=Bd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const m=new Uint32Array(4),v=new Int32Array(4);let g=null,p=null;const y=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=jt,this.toneMapping=Qn,this.toneMappingExposure=1;const _=this;let E=!1,b=0,T=0,C=null,w=-1,M=null;const L=new de,U=new de;let z=null;const k=new xt(0);let H=0,W=e.width,J=e.height,q=1,lt=null,ft=null;const gt=new de(0,0,W,J),Ft=new de(0,0,W,J);let Kt=!1;const Z=new xc;let rt=!1,B=!1;const G=new re,nt=new re,dt=new S,wt=new de,Wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Q=!1;function at(){return C===null?q:1}let I=n;function Pt(R,F){return e.getContext(R,F)}try{const R={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${nc}`),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",St,!1),e.addEventListener("webglcontextcreationerror",yt,!1),I===null){const F="webgl2";if(I=Pt(F,R),I===null)throw Pt(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let ot,At,pt,kt,bt,P,A,V,j,it,K,Lt,vt,Tt,ee,ct,Ct,Vt,Gt,Rt,ie,$t,fe,N;function _t(){ot=new t0(I),ot.init(),$t=new Bg(I,ot),At=new $m(I,ot,t,$t),pt=new zg(I,ot),At.reverseDepthBuffer&&f&&pt.buffers.depth.setReversed(!0),kt=new i0(I),bt=new Mg,P=new Og(I,ot,pt,bt,At,$t,kt),A=new jm(_),V=new Qm(_),j=new hf(I),fe=new Ym(I,j),it=new e0(I,j,kt,fe),K=new r0(I,it,j,kt),Gt=new s0(I,At,P),ct=new Zm(bt),Lt=new yg(_,A,V,ot,At,fe,ct),vt=new qg(_,bt),Tt=new wg,ee=new Rg(ot),Vt=new Xm(_,A,V,pt,K,d,c),Ct=new Ug(_,K,At),N=new $g(I,kt,At,pt),Rt=new qm(I,ot,kt),ie=new n0(I,ot,kt),kt.programs=Lt.programs,_.capabilities=At,_.extensions=ot,_.properties=bt,_.renderLists=Tt,_.shadowMap=Ct,_.state=pt,_.info=kt}_t();const $=new Xg(_,I);this.xr=$,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const R=ot.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=ot.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(R){R!==void 0&&(q=R,this.setSize(W,J,!1))},this.getSize=function(R){return R.set(W,J)},this.setSize=function(R,F,X=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=R,J=F,e.width=Math.floor(R*q),e.height=Math.floor(F*q),X===!0&&(e.style.width=R+"px",e.style.height=F+"px"),this.setViewport(0,0,R,F)},this.getDrawingBufferSize=function(R){return R.set(W*q,J*q).floor()},this.setDrawingBufferSize=function(R,F,X){W=R,J=F,q=X,e.width=Math.floor(R*X),e.height=Math.floor(F*X),this.setViewport(0,0,R,F)},this.getCurrentViewport=function(R){return R.copy(L)},this.getViewport=function(R){return R.copy(gt)},this.setViewport=function(R,F,X,Y){R.isVector4?gt.set(R.x,R.y,R.z,R.w):gt.set(R,F,X,Y),pt.viewport(L.copy(gt).multiplyScalar(q).round())},this.getScissor=function(R){return R.copy(Ft)},this.setScissor=function(R,F,X,Y){R.isVector4?Ft.set(R.x,R.y,R.z,R.w):Ft.set(R,F,X,Y),pt.scissor(U.copy(Ft).multiplyScalar(q).round())},this.getScissorTest=function(){return Kt},this.setScissorTest=function(R){pt.setScissorTest(Kt=R)},this.setOpaqueSort=function(R){lt=R},this.setTransparentSort=function(R){ft=R},this.getClearColor=function(R){return R.copy(Vt.getClearColor())},this.setClearColor=function(){Vt.setClearColor.apply(Vt,arguments)},this.getClearAlpha=function(){return Vt.getClearAlpha()},this.setClearAlpha=function(){Vt.setClearAlpha.apply(Vt,arguments)},this.clear=function(R=!0,F=!0,X=!0){let Y=0;if(R){let O=!1;if(C!==null){const ut=C.texture.format;O=ut===mc||ut===pc||ut===fc}if(O){const ut=C.texture.type,Mt=ut===Tn||ut===Mi||ut===Ws||ut===os||ut===hc||ut===uc,It=Vt.getClearColor(),Dt=Vt.getClearAlpha(),Ht=It.r,Yt=It.g,Ut=It.b;Mt?(m[0]=Ht,m[1]=Yt,m[2]=Ut,m[3]=Dt,I.clearBufferuiv(I.COLOR,0,m)):(v[0]=Ht,v[1]=Yt,v[2]=Ut,v[3]=Dt,I.clearBufferiv(I.COLOR,0,v))}else Y|=I.COLOR_BUFFER_BIT}F&&(Y|=I.DEPTH_BUFFER_BIT),X&&(Y|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",St,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),Tt.dispose(),ee.dispose(),bt.dispose(),A.dispose(),V.dispose(),K.dispose(),fe.dispose(),N.dispose(),Lt.dispose(),$.dispose(),$.removeEventListener("sessionstart",zc),$.removeEventListener("sessionend",Fc),oi.stop()};function et(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function St(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const R=kt.autoReset,F=Ct.enabled,X=Ct.autoUpdate,Y=Ct.needsUpdate,O=Ct.type;_t(),kt.autoReset=R,Ct.enabled=F,Ct.autoUpdate=X,Ct.needsUpdate=Y,Ct.type=O}function yt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Xt(R){const F=R.target;F.removeEventListener("dispose",Xt),Se(F)}function Se(R){De(R),bt.remove(R)}function De(R){const F=bt.get(R).programs;F!==void 0&&(F.forEach(function(X){Lt.releaseProgram(X)}),R.isShaderMaterial&&Lt.releaseShaderCache(R))}this.renderBufferDirect=function(R,F,X,Y,O,ut){F===null&&(F=Wt);const Mt=O.isMesh&&O.matrixWorld.determinant()<0,It=Fu(R,F,X,Y,O);pt.setMaterial(Y,Mt);let Dt=X.index,Ht=1;if(Y.wireframe===!0){if(Dt=it.getWireframeAttribute(X),Dt===void 0)return;Ht=2}const Yt=X.drawRange,Ut=X.attributes.position;let se=Yt.start*Ht,pe=(Yt.start+Yt.count)*Ht;ut!==null&&(se=Math.max(se,ut.start*Ht),pe=Math.min(pe,(ut.start+ut.count)*Ht)),Dt!==null?(se=Math.max(se,0),pe=Math.min(pe,Dt.count)):Ut!=null&&(se=Math.max(se,0),pe=Math.min(pe,Ut.count));const me=pe-se;if(me<0||me===1/0)return;fe.setup(O,Y,It,X,Dt);let We,oe=Rt;if(Dt!==null&&(We=j.get(Dt),oe=ie,oe.setIndex(We)),O.isMesh)Y.wireframe===!0?(pt.setLineWidth(Y.wireframeLinewidth*at()),oe.setMode(I.LINES)):oe.setMode(I.TRIANGLES);else if(O.isLine){let zt=Y.linewidth;zt===void 0&&(zt=1),pt.setLineWidth(zt*at()),O.isLineSegments?oe.setMode(I.LINES):O.isLineLoop?oe.setMode(I.LINE_LOOP):oe.setMode(I.LINE_STRIP)}else O.isPoints?oe.setMode(I.POINTS):O.isSprite&&oe.setMode(I.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)oe.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(ot.get("WEBGL_multi_draw"))oe.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const zt=O._multiDrawStarts,Cn=O._multiDrawCounts,ae=O._multiDrawCount,ln=Dt?j.get(Dt).bytesPerElement:1,Ei=bt.get(Y).currentProgram.getUniforms();for(let qe=0;qe<ae;qe++)Ei.setValue(I,"_gl_DrawID",qe),oe.render(zt[qe]/ln,Cn[qe])}else if(O.isInstancedMesh)oe.renderInstances(se,me,O.count);else if(X.isInstancedBufferGeometry){const zt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Cn=Math.min(X.instanceCount,zt);oe.renderInstances(se,me,Cn)}else oe.render(se,me)};function he(R,F,X){R.transparent===!0&&R.side===Bt&&R.forceSinglePass===!1?(R.side=He,R.needsUpdate=!0,ir(R,F,X),R.side=ni,R.needsUpdate=!0,ir(R,F,X),R.side=Bt):ir(R,F,X)}this.compile=function(R,F,X=null){X===null&&(X=R),p=ee.get(X),p.init(F),x.push(p),X.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),R!==X&&R.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();const Y=new Set;return R.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const ut=O.material;if(ut)if(Array.isArray(ut))for(let Mt=0;Mt<ut.length;Mt++){const It=ut[Mt];he(It,X,O),Y.add(It)}else he(ut,X,O),Y.add(ut)}),x.pop(),p=null,Y},this.compileAsync=function(R,F,X=null){const Y=this.compile(R,F,X);return new Promise(O=>{function ut(){if(Y.forEach(function(Mt){bt.get(Mt).currentProgram.isReady()&&Y.delete(Mt)}),Y.size===0){O(R);return}setTimeout(ut,10)}ot.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let cn=null;function An(R){cn&&cn(R)}function zc(){oi.stop()}function Fc(){oi.start()}const oi=new lu;oi.setAnimationLoop(An),typeof self<"u"&&oi.setContext(self),this.setAnimationLoop=function(R){cn=R,$.setAnimationLoop(R),R===null?oi.stop():oi.start()},$.addEventListener("sessionstart",zc),$.addEventListener("sessionend",Fc),this.render=function(R,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(F),F=$.getCamera()),R.isScene===!0&&R.onBeforeRender(_,R,F,C),p=ee.get(R,x.length),p.init(F),x.push(p),nt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Z.setFromProjectionMatrix(nt),B=this.localClippingEnabled,rt=ct.init(this.clippingPlanes,B),g=Tt.get(R,y.length),g.init(),y.push(g),$.enabled===!0&&$.isPresenting===!0){const ut=_.xr.getDepthSensingMesh();ut!==null&&vo(ut,F,-1/0,_.sortObjects)}vo(R,F,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(lt,ft),Q=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,Q&&Vt.addToRenderList(g,R),this.info.render.frame++,rt===!0&&ct.beginShadows();const X=p.state.shadowsArray;Ct.render(X,R,F),rt===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();const Y=g.opaque,O=g.transmissive;if(p.setupLights(),F.isArrayCamera){const ut=F.cameras;if(O.length>0)for(let Mt=0,It=ut.length;Mt<It;Mt++){const Dt=ut[Mt];Bc(Y,O,R,Dt)}Q&&Vt.render(R);for(let Mt=0,It=ut.length;Mt<It;Mt++){const Dt=ut[Mt];Oc(g,R,Dt,Dt.viewport)}}else O.length>0&&Bc(Y,O,R,F),Q&&Vt.render(R),Oc(g,R,F);C!==null&&(P.updateMultisampleRenderTarget(C),P.updateRenderTargetMipmap(C)),R.isScene===!0&&R.onAfterRender(_,R,F),fe.resetDefaultState(),w=-1,M=null,x.pop(),x.length>0?(p=x[x.length-1],rt===!0&&ct.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function vo(R,F,X,Y){if(R.visible===!1)return;if(R.layers.test(F.layers)){if(R.isGroup)X=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(F);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Z.intersectsSprite(R)){Y&&wt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(nt);const Mt=K.update(R),It=R.material;It.visible&&g.push(R,Mt,It,X,wt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Z.intersectsObject(R))){const Mt=K.update(R),It=R.material;if(Y&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),wt.copy(R.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),wt.copy(Mt.boundingSphere.center)),wt.applyMatrix4(R.matrixWorld).applyMatrix4(nt)),Array.isArray(It)){const Dt=Mt.groups;for(let Ht=0,Yt=Dt.length;Ht<Yt;Ht++){const Ut=Dt[Ht],se=It[Ut.materialIndex];se&&se.visible&&g.push(R,Mt,se,X,wt.z,Ut)}}else It.visible&&g.push(R,Mt,It,X,wt.z,null)}}const ut=R.children;for(let Mt=0,It=ut.length;Mt<It;Mt++)vo(ut[Mt],F,X,Y)}function Oc(R,F,X,Y){const O=R.opaque,ut=R.transmissive,Mt=R.transparent;p.setupLightsView(X),rt===!0&&ct.setGlobalState(_.clippingPlanes,X),Y&&pt.viewport(L.copy(Y)),O.length>0&&nr(O,F,X),ut.length>0&&nr(ut,F,X),Mt.length>0&&nr(Mt,F,X),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function Bc(R,F,X,Y){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Y.id]===void 0&&(p.state.transmissionRenderTarget[Y.id]=new Xe(1,1,{generateMipmaps:!0,type:ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float")?on:Tn,minFilter:yi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ne.workingColorSpace}));const ut=p.state.transmissionRenderTarget[Y.id],Mt=Y.viewport||L;ut.setSize(Mt.z,Mt.w);const It=_.getRenderTarget();_.setRenderTarget(ut),_.getClearColor(k),H=_.getClearAlpha(),H<1&&_.setClearColor(16777215,.5),_.clear(),Q&&Vt.render(X);const Dt=_.toneMapping;_.toneMapping=Qn;const Ht=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),p.setupLightsView(Y),rt===!0&&ct.setGlobalState(_.clippingPlanes,Y),nr(R,X,Y),P.updateMultisampleRenderTarget(ut),P.updateRenderTargetMipmap(ut),ot.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let Ut=0,se=F.length;Ut<se;Ut++){const pe=F[Ut],me=pe.object,We=pe.geometry,oe=pe.material,zt=pe.group;if(oe.side===Bt&&me.layers.test(Y.layers)){const Cn=oe.side;oe.side=He,oe.needsUpdate=!0,kc(me,X,Y,We,oe,zt),oe.side=Cn,oe.needsUpdate=!0,Yt=!0}}Yt===!0&&(P.updateMultisampleRenderTarget(ut),P.updateRenderTargetMipmap(ut))}_.setRenderTarget(It),_.setClearColor(k,H),Ht!==void 0&&(Y.viewport=Ht),_.toneMapping=Dt}function nr(R,F,X){const Y=F.isScene===!0?F.overrideMaterial:null;for(let O=0,ut=R.length;O<ut;O++){const Mt=R[O],It=Mt.object,Dt=Mt.geometry,Ht=Y===null?Mt.material:Y,Yt=Mt.group;It.layers.test(X.layers)&&kc(It,F,X,Dt,Ht,Yt)}}function kc(R,F,X,Y,O,ut){R.onBeforeRender(_,F,X,Y,O,ut),R.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),O.onBeforeRender(_,F,X,Y,R,ut),O.transparent===!0&&O.side===Bt&&O.forceSinglePass===!1?(O.side=He,O.needsUpdate=!0,_.renderBufferDirect(X,F,Y,O,R,ut),O.side=ni,O.needsUpdate=!0,_.renderBufferDirect(X,F,Y,O,R,ut),O.side=Bt):_.renderBufferDirect(X,F,Y,O,R,ut),R.onAfterRender(_,F,X,Y,O,ut)}function ir(R,F,X){F.isScene!==!0&&(F=Wt);const Y=bt.get(R),O=p.state.lights,ut=p.state.shadowsArray,Mt=O.state.version,It=Lt.getParameters(R,O.state,ut,F,X),Dt=Lt.getProgramCacheKey(It);let Ht=Y.programs;Y.environment=R.isMeshStandardMaterial?F.environment:null,Y.fog=F.fog,Y.envMap=(R.isMeshStandardMaterial?V:A).get(R.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&R.envMap===null?F.environmentRotation:R.envMapRotation,Ht===void 0&&(R.addEventListener("dispose",Xt),Ht=new Map,Y.programs=Ht);let Yt=Ht.get(Dt);if(Yt!==void 0){if(Y.currentProgram===Yt&&Y.lightsStateVersion===Mt)return Gc(R,It),Yt}else It.uniforms=Lt.getUniforms(R),R.onBeforeCompile(It,_),Yt=Lt.acquireProgram(It,Dt),Ht.set(Dt,Yt),Y.uniforms=It.uniforms;const Ut=Y.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ut.clippingPlanes=ct.uniform),Gc(R,It),Y.needsLights=Bu(R),Y.lightsStateVersion=Mt,Y.needsLights&&(Ut.ambientLightColor.value=O.state.ambient,Ut.lightProbe.value=O.state.probe,Ut.directionalLights.value=O.state.directional,Ut.directionalLightShadows.value=O.state.directionalShadow,Ut.spotLights.value=O.state.spot,Ut.spotLightShadows.value=O.state.spotShadow,Ut.rectAreaLights.value=O.state.rectArea,Ut.ltc_1.value=O.state.rectAreaLTC1,Ut.ltc_2.value=O.state.rectAreaLTC2,Ut.pointLights.value=O.state.point,Ut.pointLightShadows.value=O.state.pointShadow,Ut.hemisphereLights.value=O.state.hemi,Ut.directionalShadowMap.value=O.state.directionalShadowMap,Ut.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Ut.spotShadowMap.value=O.state.spotShadowMap,Ut.spotLightMatrix.value=O.state.spotLightMatrix,Ut.spotLightMap.value=O.state.spotLightMap,Ut.pointShadowMap.value=O.state.pointShadowMap,Ut.pointShadowMatrix.value=O.state.pointShadowMatrix),Y.currentProgram=Yt,Y.uniformsList=null,Yt}function Vc(R){if(R.uniformsList===null){const F=R.currentProgram.getUniforms();R.uniformsList=Kr.seqWithValue(F.seq,R.uniforms)}return R.uniformsList}function Gc(R,F){const X=bt.get(R);X.outputColorSpace=F.outputColorSpace,X.batching=F.batching,X.batchingColor=F.batchingColor,X.instancing=F.instancing,X.instancingColor=F.instancingColor,X.instancingMorph=F.instancingMorph,X.skinning=F.skinning,X.morphTargets=F.morphTargets,X.morphNormals=F.morphNormals,X.morphColors=F.morphColors,X.morphTargetsCount=F.morphTargetsCount,X.numClippingPlanes=F.numClippingPlanes,X.numIntersection=F.numClipIntersection,X.vertexAlphas=F.vertexAlphas,X.vertexTangents=F.vertexTangents,X.toneMapping=F.toneMapping}function Fu(R,F,X,Y,O){F.isScene!==!0&&(F=Wt),P.resetTextureUnits();const ut=F.fog,Mt=Y.isMeshStandardMaterial?F.environment:null,It=C===null?_.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:hs,Dt=(Y.isMeshStandardMaterial?V:A).get(Y.envMap||Mt),Ht=Y.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Yt=!!X.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ut=!!X.morphAttributes.position,se=!!X.morphAttributes.normal,pe=!!X.morphAttributes.color;let me=Qn;Y.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(me=_.toneMapping);const We=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,oe=We!==void 0?We.length:0,zt=bt.get(Y),Cn=p.state.lights;if(rt===!0&&(B===!0||R!==M)){const en=R===M&&Y.id===w;ct.setState(Y,R,en)}let ae=!1;Y.version===zt.__version?(zt.needsLights&&zt.lightsStateVersion!==Cn.state.version||zt.outputColorSpace!==It||O.isBatchedMesh&&zt.batching===!1||!O.isBatchedMesh&&zt.batching===!0||O.isBatchedMesh&&zt.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&zt.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&zt.instancing===!1||!O.isInstancedMesh&&zt.instancing===!0||O.isSkinnedMesh&&zt.skinning===!1||!O.isSkinnedMesh&&zt.skinning===!0||O.isInstancedMesh&&zt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&zt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&zt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&zt.instancingMorph===!1&&O.morphTexture!==null||zt.envMap!==Dt||Y.fog===!0&&zt.fog!==ut||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==ct.numPlanes||zt.numIntersection!==ct.numIntersection)||zt.vertexAlphas!==Ht||zt.vertexTangents!==Yt||zt.morphTargets!==Ut||zt.morphNormals!==se||zt.morphColors!==pe||zt.toneMapping!==me||zt.morphTargetsCount!==oe)&&(ae=!0):(ae=!0,zt.__version=Y.version);let ln=zt.currentProgram;ae===!0&&(ln=ir(Y,F,O));let Ei=!1,qe=!1,ms=!1;const ge=ln.getUniforms(),gn=zt.uniforms;if(pt.useProgram(ln.program)&&(Ei=!0,qe=!0,ms=!0),Y.id!==w&&(w=Y.id,qe=!0),Ei||M!==R){pt.buffers.depth.getReversed()?(G.copy(R.projectionMatrix),Vd(G),Gd(G),ge.setValue(I,"projectionMatrix",G)):ge.setValue(I,"projectionMatrix",R.projectionMatrix),ge.setValue(I,"viewMatrix",R.matrixWorldInverse);const kn=ge.map.cameraPosition;kn!==void 0&&kn.setValue(I,dt.setFromMatrixPosition(R.matrixWorld)),At.logarithmicDepthBuffer&&ge.setValue(I,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&ge.setValue(I,"isOrthographic",R.isOrthographicCamera===!0),M!==R&&(M=R,qe=!0,ms=!0)}if(O.isSkinnedMesh){ge.setOptional(I,O,"bindMatrix"),ge.setOptional(I,O,"bindMatrixInverse");const en=O.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),ge.setValue(I,"boneTexture",en.boneTexture,P))}O.isBatchedMesh&&(ge.setOptional(I,O,"batchingTexture"),ge.setValue(I,"batchingTexture",O._matricesTexture,P),ge.setOptional(I,O,"batchingIdTexture"),ge.setValue(I,"batchingIdTexture",O._indirectTexture,P),ge.setOptional(I,O,"batchingColorTexture"),O._colorsTexture!==null&&ge.setValue(I,"batchingColorTexture",O._colorsTexture,P));const gs=X.morphAttributes;if((gs.position!==void 0||gs.normal!==void 0||gs.color!==void 0)&&Gt.update(O,X,ln),(qe||zt.receiveShadow!==O.receiveShadow)&&(zt.receiveShadow=O.receiveShadow,ge.setValue(I,"receiveShadow",O.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(gn.envMap.value=Dt,gn.flipEnvMap.value=Dt.isCubeTexture&&Dt.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&F.environment!==null&&(gn.envMapIntensity.value=F.environmentIntensity),qe&&(ge.setValue(I,"toneMappingExposure",_.toneMappingExposure),zt.needsLights&&Ou(gn,ms),ut&&Y.fog===!0&&vt.refreshFogUniforms(gn,ut),vt.refreshMaterialUniforms(gn,Y,q,J,p.state.transmissionRenderTarget[R.id]),Kr.upload(I,Vc(zt),gn,P)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Kr.upload(I,Vc(zt),gn,P),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&ge.setValue(I,"center",O.center),ge.setValue(I,"modelViewMatrix",O.modelViewMatrix),ge.setValue(I,"normalMatrix",O.normalMatrix),ge.setValue(I,"modelMatrix",O.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){const en=Y.uniformsGroups;for(let kn=0,Vn=en.length;kn<Vn;kn++){const Hc=en[kn];N.update(Hc,ln),N.bind(Hc,ln)}}return ln}function Ou(R,F){R.ambientLightColor.needsUpdate=F,R.lightProbe.needsUpdate=F,R.directionalLights.needsUpdate=F,R.directionalLightShadows.needsUpdate=F,R.pointLights.needsUpdate=F,R.pointLightShadows.needsUpdate=F,R.spotLights.needsUpdate=F,R.spotLightShadows.needsUpdate=F,R.rectAreaLights.needsUpdate=F,R.hemisphereLights.needsUpdate=F}function Bu(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(R,F,X){bt.get(R.texture).__webglTexture=F,bt.get(R.depthTexture).__webglTexture=X;const Y=bt.get(R);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=X===void 0,Y.__autoAllocateDepthBuffer||ot.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,F){const X=bt.get(R);X.__webglFramebuffer=F,X.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(R,F=0,X=0){C=R,b=F,T=X;let Y=!0,O=null,ut=!1,Mt=!1;if(R){const Dt=bt.get(R);if(Dt.__useDefaultFramebuffer!==void 0)pt.bindFramebuffer(I.FRAMEBUFFER,null),Y=!1;else if(Dt.__webglFramebuffer===void 0)P.setupRenderTarget(R);else if(Dt.__hasExternalTextures)P.rebindTextures(R,bt.get(R.texture).__webglTexture,bt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Ut=R.depthTexture;if(Dt.__boundDepthTexture!==Ut){if(Ut!==null&&bt.has(Ut)&&(R.width!==Ut.image.width||R.height!==Ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(R)}}const Ht=R.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(Mt=!0);const Yt=bt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Yt[F])?O=Yt[F][X]:O=Yt[F],ut=!0):R.samples>0&&P.useMultisampledRTT(R)===!1?O=bt.get(R).__webglMultisampledFramebuffer:Array.isArray(Yt)?O=Yt[X]:O=Yt,L.copy(R.viewport),U.copy(R.scissor),z=R.scissorTest}else L.copy(gt).multiplyScalar(q).floor(),U.copy(Ft).multiplyScalar(q).floor(),z=Kt;if(pt.bindFramebuffer(I.FRAMEBUFFER,O)&&Y&&pt.drawBuffers(R,O),pt.viewport(L),pt.scissor(U),pt.setScissorTest(z),ut){const Dt=bt.get(R.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+F,Dt.__webglTexture,X)}else if(Mt){const Dt=bt.get(R.texture),Ht=F||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Dt.__webglTexture,X||0,Ht)}w=-1},this.readRenderTargetPixels=function(R,F,X,Y,O,ut,Mt){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=bt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Mt!==void 0&&(It=It[Mt]),It){pt.bindFramebuffer(I.FRAMEBUFFER,It);try{const Dt=R.texture,Ht=Dt.format,Yt=Dt.type;if(!At.textureFormatReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!At.textureTypeReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=R.width-Y&&X>=0&&X<=R.height-O&&I.readPixels(F,X,Y,O,$t.convert(Ht),$t.convert(Yt),ut)}finally{const Dt=C!==null?bt.get(C).__webglFramebuffer:null;pt.bindFramebuffer(I.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(R,F,X,Y,O,ut,Mt){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=bt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Mt!==void 0&&(It=It[Mt]),It){const Dt=R.texture,Ht=Dt.format,Yt=Dt.type;if(!At.textureFormatReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!At.textureTypeReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=R.width-Y&&X>=0&&X<=R.height-O){pt.bindFramebuffer(I.FRAMEBUFFER,It);const Ut=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Ut),I.bufferData(I.PIXEL_PACK_BUFFER,ut.byteLength,I.STREAM_READ),I.readPixels(F,X,Y,O,$t.convert(Ht),$t.convert(Yt),0);const se=C!==null?bt.get(C).__webglFramebuffer:null;pt.bindFramebuffer(I.FRAMEBUFFER,se);const pe=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await kd(I,pe,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Ut),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ut),I.deleteBuffer(Ut),I.deleteSync(pe),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,F=null,X=0){R.isTexture!==!0&&(Ns("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,R=arguments[1]);const Y=Math.pow(2,-X),O=Math.floor(R.image.width*Y),ut=Math.floor(R.image.height*Y),Mt=F!==null?F.x:0,It=F!==null?F.y:0;P.setTexture2D(R,0),I.copyTexSubImage2D(I.TEXTURE_2D,X,0,0,Mt,It,O,ut),pt.unbindTexture()},this.copyTextureToTexture=function(R,F,X=null,Y=null,O=0){R.isTexture!==!0&&(Ns("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,R=arguments[1],F=arguments[2],O=arguments[3]||0,X=null);let ut,Mt,It,Dt,Ht,Yt,Ut,se,pe;const me=R.isCompressedTexture?R.mipmaps[O]:R.image;X!==null?(ut=X.max.x-X.min.x,Mt=X.max.y-X.min.y,It=X.isBox3?X.max.z-X.min.z:1,Dt=X.min.x,Ht=X.min.y,Yt=X.isBox3?X.min.z:0):(ut=me.width,Mt=me.height,It=me.depth||1,Dt=0,Ht=0,Yt=0),Y!==null?(Ut=Y.x,se=Y.y,pe=Y.z):(Ut=0,se=0,pe=0);const We=$t.convert(F.format),oe=$t.convert(F.type);let zt;F.isData3DTexture?(P.setTexture3D(F,0),zt=I.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(P.setTexture2DArray(F,0),zt=I.TEXTURE_2D_ARRAY):(P.setTexture2D(F,0),zt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,F.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,F.unpackAlignment);const Cn=I.getParameter(I.UNPACK_ROW_LENGTH),ae=I.getParameter(I.UNPACK_IMAGE_HEIGHT),ln=I.getParameter(I.UNPACK_SKIP_PIXELS),Ei=I.getParameter(I.UNPACK_SKIP_ROWS),qe=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,me.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,me.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Dt),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ht),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Yt);const ms=R.isDataArrayTexture||R.isData3DTexture,ge=F.isDataArrayTexture||F.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){const gn=bt.get(R),gs=bt.get(F),en=bt.get(gn.__renderTarget),kn=bt.get(gs.__renderTarget);pt.bindFramebuffer(I.READ_FRAMEBUFFER,en.__webglFramebuffer),pt.bindFramebuffer(I.DRAW_FRAMEBUFFER,kn.__webglFramebuffer);for(let Vn=0;Vn<It;Vn++)ms&&I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,bt.get(R).__webglTexture,O,Yt+Vn),R.isDepthTexture?(ge&&I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,bt.get(F).__webglTexture,O,pe+Vn),I.blitFramebuffer(Dt,Ht,ut,Mt,Ut,se,ut,Mt,I.DEPTH_BUFFER_BIT,I.NEAREST)):ge?I.copyTexSubImage3D(zt,O,Ut,se,pe+Vn,Dt,Ht,ut,Mt):I.copyTexSubImage2D(zt,O,Ut,se,pe+Vn,Dt,Ht,ut,Mt);pt.bindFramebuffer(I.READ_FRAMEBUFFER,null),pt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else ge?R.isDataTexture||R.isData3DTexture?I.texSubImage3D(zt,O,Ut,se,pe,ut,Mt,It,We,oe,me.data):F.isCompressedArrayTexture?I.compressedTexSubImage3D(zt,O,Ut,se,pe,ut,Mt,It,We,me.data):I.texSubImage3D(zt,O,Ut,se,pe,ut,Mt,It,We,oe,me):R.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,O,Ut,se,ut,Mt,We,oe,me.data):R.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,O,Ut,se,me.width,me.height,We,me.data):I.texSubImage2D(I.TEXTURE_2D,O,Ut,se,ut,Mt,We,oe,me);I.pixelStorei(I.UNPACK_ROW_LENGTH,Cn),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ae),I.pixelStorei(I.UNPACK_SKIP_PIXELS,ln),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ei),I.pixelStorei(I.UNPACK_SKIP_IMAGES,qe),O===0&&F.generateMipmaps&&I.generateMipmap(zt),pt.unbindTexture()},this.copyTextureToTexture3D=function(R,F,X=null,Y=null,O=0){return R.isTexture!==!0&&(Ns("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,Y=arguments[1]||null,R=arguments[2],F=arguments[3],O=arguments[4]||0),Ns('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,F,X,Y,O)},this.initRenderTarget=function(R){bt.get(R).__webglFramebuffer===void 0&&P.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?P.setTextureCube(R,0):R.isData3DTexture?P.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?P.setTexture2DArray(R,0):P.setTexture2D(R,0),pt.unbindTexture()},this.resetState=function(){b=0,T=0,C=null,pt.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}}class yc{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new xt(t),this.near=e,this.far=n}clone(){return new yc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Mc extends xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new an,this.environmentIntensity=1,this.environmentRotation=new an,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class jg{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Xa,this.updateRanges=[],this.version=0,this.uuid=Mn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Be=new S;class io{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=pn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ue(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=pn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=pn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=pn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=pn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),i=ue(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),i=ue(i,this.array),r=ue(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Ye(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new io(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class mu extends ri{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new xt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Vi;const Ms=new S,Gi=new S,Hi=new S,Wi=new tt,Ss=new tt,gu=new re,Tr=new S,ws=new S,Er=new S,kl=new tt,Yo=new tt,Vl=new tt;class Kg extends xe{constructor(t=new mu){if(super(),this.isSprite=!0,this.type="Sprite",Vi===void 0){Vi=new te;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new jg(e,5);Vi.setIndex([0,1,2,0,2,3]),Vi.setAttribute("position",new io(n,3,0,!1)),Vi.setAttribute("uv",new io(n,2,3,!1))}this.geometry=Vi,this.material=t,this.center=new tt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Gi.setFromMatrixScale(this.matrixWorld),gu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Hi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Gi.multiplyScalar(-Hi.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;Ar(Tr.set(-.5,-.5,0),Hi,o,Gi,i,r),Ar(ws.set(.5,-.5,0),Hi,o,Gi,i,r),Ar(Er.set(.5,.5,0),Hi,o,Gi,i,r),kl.set(0,0),Yo.set(1,0),Vl.set(1,1);let a=t.ray.intersectTriangle(Tr,ws,Er,!1,Ms);if(a===null&&(Ar(ws.set(-.5,.5,0),Hi,o,Gi,i,r),Yo.set(0,1),a=t.ray.intersectTriangle(Tr,Er,ws,!1,Ms),a===null))return;const c=t.ray.origin.distanceTo(Ms);c<t.near||c>t.far||e.push({distance:c,point:Ms.clone(),uv:Je.getInterpolation(Ms,Tr,ws,Er,kl,Yo,Vl,new tt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Ar(s,t,e,n,i,r){Wi.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(Ss.x=r*Wi.x-i*Wi.y,Ss.y=i*Wi.x+r*Wi.y):Ss.copy(Wi),s.copy(t),s.x+=Ss.x,s.y+=Ss.y,s.applyMatrix4(gu)}class Jg extends Ae{constructor(t=null,e=1,n=1,i,r,o,a,c,l=tn,h=tn,u,f){super(null,o,a,c,l,h,i,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Gl extends Ye{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Xi=new re,Hl=new re,Cr=[],Wl=new wi,Qg=new re,bs=new st,Ts=new bi;class ti extends st{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Gl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Qg)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new wi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Xi),Wl.copy(t.boundingBox).applyMatrix4(Xi),this.boundingBox.union(Wl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new bi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Xi),Ts.copy(t.boundingSphere).applyMatrix4(Xi),this.boundingSphere.union(Ts)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(bs.geometry=this.geometry,bs.material=this.material,bs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ts.copy(this.boundingSphere),Ts.applyMatrix4(n),t.ray.intersectsSphere(Ts)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Xi),Hl.multiplyMatrices(n,Xi),bs.matrixWorld=Hl,bs.raycast(t,Cr);for(let o=0,a=Cr.length;o<a;o++){const c=Cr[o];c.instanceId=r,c.object=this,e.push(c)}Cr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Gl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Jg(new Float32Array(i*this.count),i,this.count,dc,yn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=i*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class vu extends ri{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new xt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const so=new S,ro=new S,Xl=new re,Es=new Qh,Rr=new bi,qo=new S,Yl=new S;class tv extends xe{constructor(t=new te,e=new vu){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)so.fromBufferAttribute(e,i-1),ro.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=so.distanceTo(ro);t.setAttribute("lineDistance",new ht(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Rr.copy(n.boundingSphere),Rr.applyMatrix4(i),Rr.radius+=r,t.ray.intersectsSphere(Rr)===!1)return;Xl.copy(i).invert(),Es.copy(t.ray).applyMatrix4(Xl);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let v=d,g=m-1;v<g;v+=l){const p=h.getX(v),y=h.getX(v+1),x=Pr(this,t,Es,c,p,y);x&&e.push(x)}if(this.isLineLoop){const v=h.getX(m-1),g=h.getX(d),p=Pr(this,t,Es,c,v,g);p&&e.push(p)}}else{const d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let v=d,g=m-1;v<g;v+=l){const p=Pr(this,t,Es,c,v,v+1);p&&e.push(p)}if(this.isLineLoop){const v=Pr(this,t,Es,c,m-1,d);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Pr(s,t,e,n,i,r){const o=s.geometry.attributes.position;if(so.fromBufferAttribute(o,i),ro.fromBufferAttribute(o,r),e.distanceSqToSegment(so,ro,qo,Yl)>n)return;qo.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(qo);if(!(c<t.near||c>t.far))return{distance:c,point:Yl.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const ql=new S,$l=new S;class Zl extends tv{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)ql.fromBufferAttribute(e,i),$l.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+ql.distanceTo($l);t.setAttribute("lineDistance",new ht(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class le extends Ae{constructor(t,e,n,i,r,o,a,c,l){super(t,e,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class En{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);const h=n[i],f=n[i+1]-h,d=(o-h)/f;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),c=e||(o.isVector2?new tt:new S);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new S,i=[],r=[],o=[],a=new S,c=new re;for(let d=0;d<=t;d++){const m=d/t;i[d]=this.getTangentAt(m,new S)}r[0]=new S,o[0]=new S;let l=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(Ee(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,m))}o[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(Ee(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(i[m],d*m)),o[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Sc extends En{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new tt){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class ev extends Sc{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function wc(){let s=0,t=0,e=0,n=0;function i(r,o,a,c){s=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,i(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return s+t*r+e*o+n*a}}}const Lr=new S,$o=new wc,Zo=new wc,jo=new wc;class bc extends En{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new S){const n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%r]:(Lr.subVectors(i[0],i[1]).add(i[0]),l=Lr);const u=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Lr.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Lr),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(l.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),$o.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,m,v,g),Zo.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,m,v,g),jo.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,m,v,g)}else this.curveType==="catmullrom"&&($o.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Zo.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),jo.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set($o.calc(c),Zo.calc(c),jo.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new S().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function jl(s,t,e,n,i){const r=(n-t)*.5,o=(i-e)*.5,a=s*s,c=s*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*s+e}function nv(s,t){const e=1-s;return e*e*t}function iv(s,t){return 2*(1-s)*s*t}function sv(s,t){return s*s*t}function ks(s,t,e,n){return nv(s,t)+iv(s,e)+sv(s,n)}function rv(s,t){const e=1-s;return e*e*e*t}function ov(s,t){const e=1-s;return 3*e*e*s*t}function av(s,t){return 3*(1-s)*s*s*t}function cv(s,t){return s*s*s*t}function Vs(s,t,e,n,i){return rv(s,t)+ov(s,e)+av(s,n)+cv(s,i)}class xu extends En{constructor(t=new tt,e=new tt,n=new tt,i=new tt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new tt){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Vs(t,i.x,r.x,o.x,a.x),Vs(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class lv extends En{constructor(t=new S,e=new S,n=new S,i=new S){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new S){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Vs(t,i.x,r.x,o.x,a.x),Vs(t,i.y,r.y,o.y,a.y),Vs(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class _u extends En{constructor(t=new tt,e=new tt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new tt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new tt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class hv extends En{constructor(t=new S,e=new S){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new S){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new S){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class yu extends En{constructor(t=new tt,e=new tt,n=new tt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new tt){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(ks(t,i.x,r.x,o.x),ks(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Mu extends En{constructor(t=new S,e=new S,n=new S){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new S){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(ks(t,i.x,r.x,o.x),ks(t,i.y,r.y,o.y),ks(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Su extends En{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new tt){const n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(jl(a,c.x,l.x,h.x,u.x),jl(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new tt().fromArray(i))}return this}}var oo=Object.freeze({__proto__:null,ArcCurve:ev,CatmullRomCurve3:bc,CubicBezierCurve:xu,CubicBezierCurve3:lv,EllipseCurve:Sc,LineCurve:_u,LineCurve3:hv,QuadraticBezierCurve:yu,QuadraticBezierCurve3:Mu,SplineCurve:Su});class uv extends En{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new oo[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new oo[i.type]().fromJSON(i))}return this}}class qa extends uv{constructor(t){super(),this.type="Path",this.currentPoint=new tt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new _u(this.currentPoint.clone(),new tt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new yu(this.currentPoint.clone(),new tt(t,e),new tt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){const a=new xu(this.currentPoint.clone(),new tt(t,e),new tt(n,i),new tt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Su(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,i,r,o,a,c),this}absellipse(t,e,n,i,r,o,a,c){const l=new Sc(t,e,n,i,r,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class uo extends te{constructor(t=[new tt(0,-.5),new tt(.5,0),new tt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Ee(i,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],h=1/e,u=new S,f=new tt,d=new S,m=new S,v=new S;let g=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:g=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,d.x=p*1,d.y=-g,d.z=p*0,v.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:g=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),c.push(d.x,d.y,d.z),v.copy(m)}for(let y=0;y<=e;y++){const x=n+y*h*i,_=Math.sin(x),E=Math.cos(x);for(let b=0;b<=t.length-1;b++){u.x=t[b].x*_,u.y=t[b].y,u.z=t[b].x*E,o.push(u.x,u.y,u.z),f.x=y/e,f.y=b/(t.length-1),a.push(f.x,f.y);const T=c[3*b+0]*_,C=c[3*b+1],w=c[3*b+0]*E;l.push(T,C,w)}}for(let y=0;y<e;y++)for(let x=0;x<t.length-1;x++){const _=x+y*t.length,E=_,b=_+t.length,T=_+t.length+1,C=_+1;r.push(E,b,C),r.push(T,C,b)}this.setIndex(r),this.setAttribute("position",new ht(o,3)),this.setAttribute("uv",new ht(a,2)),this.setAttribute("normal",new ht(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new uo(t.points,t.segments,t.phiStart,t.phiLength)}}class fo extends uo{constructor(t=1,e=1,n=4,i=8){const r=new qa;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:i}}static fromJSON(t){return new fo(t.radius,t.length,t.capSegments,t.radialSegments)}}class qs extends te{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new S,h=new tt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*i;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ht(o,3)),this.setAttribute("normal",new ht(a,3)),this.setAttribute("uv",new ht(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qs(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class ye extends te{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],f=[],d=[];let m=0;const v=[],g=n/2;let p=0;y(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new ht(u,3)),this.setAttribute("normal",new ht(f,3)),this.setAttribute("uv",new ht(d,2));function y(){const _=new S,E=new S;let b=0;const T=(e-t)/n;for(let C=0;C<=r;C++){const w=[],M=C/r,L=M*(e-t)+t;for(let U=0;U<=i;U++){const z=U/i,k=z*c+a,H=Math.sin(k),W=Math.cos(k);E.x=L*H,E.y=-M*n+g,E.z=L*W,u.push(E.x,E.y,E.z),_.set(H,T,W).normalize(),f.push(_.x,_.y,_.z),d.push(z,1-M),w.push(m++)}v.push(w)}for(let C=0;C<i;C++)for(let w=0;w<r;w++){const M=v[w][C],L=v[w+1][C],U=v[w+1][C+1],z=v[w][C+1];(t>0||w!==0)&&(h.push(M,L,z),b+=3),(e>0||w!==r-1)&&(h.push(L,U,z),b+=3)}l.addGroup(p,b,0),p+=b}function x(_){const E=m,b=new tt,T=new S;let C=0;const w=_===!0?t:e,M=_===!0?1:-1;for(let U=1;U<=i;U++)u.push(0,g*M,0),f.push(0,M,0),d.push(.5,.5),m++;const L=m;for(let U=0;U<=i;U++){const k=U/i*c+a,H=Math.cos(k),W=Math.sin(k);T.x=w*W,T.y=g*M,T.z=w*H,u.push(T.x,T.y,T.z),f.push(0,M,0),b.x=H*.5+.5,b.y=W*.5*M+.5,d.push(b.x,b.y),m++}for(let U=0;U<i;U++){const z=E+U,k=L+U;_===!0?h.push(k,k+1,z):h.push(k+1,k,z),C+=3}l.addGroup(p,C,_===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ye(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Js extends ye{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Js(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class po extends te{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],o=[];a(i),l(n),h(),this.setAttribute("position",new ht(r,3)),this.setAttribute("normal",new ht(r.slice(),3)),this.setAttribute("uv",new ht(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const x=new S,_=new S,E=new S;for(let b=0;b<e.length;b+=3)d(e[b+0],x),d(e[b+1],_),d(e[b+2],E),c(x,_,E,y)}function c(y,x,_,E){const b=E+1,T=[];for(let C=0;C<=b;C++){T[C]=[];const w=y.clone().lerp(_,C/b),M=x.clone().lerp(_,C/b),L=b-C;for(let U=0;U<=L;U++)U===0&&C===b?T[C][U]=w:T[C][U]=w.clone().lerp(M,U/L)}for(let C=0;C<b;C++)for(let w=0;w<2*(b-C)-1;w++){const M=Math.floor(w/2);w%2===0?(f(T[C][M+1]),f(T[C+1][M]),f(T[C][M])):(f(T[C][M+1]),f(T[C+1][M+1]),f(T[C+1][M]))}}function l(y){const x=new S;for(let _=0;_<r.length;_+=3)x.x=r[_+0],x.y=r[_+1],x.z=r[_+2],x.normalize().multiplyScalar(y),r[_+0]=x.x,r[_+1]=x.y,r[_+2]=x.z}function h(){const y=new S;for(let x=0;x<r.length;x+=3){y.x=r[x+0],y.y=r[x+1],y.z=r[x+2];const _=g(y)/2/Math.PI+.5,E=p(y)/Math.PI+.5;o.push(_,1-E)}m(),u()}function u(){for(let y=0;y<o.length;y+=6){const x=o[y+0],_=o[y+2],E=o[y+4],b=Math.max(x,_,E),T=Math.min(x,_,E);b>.9&&T<.1&&(x<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),E<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,x){const _=y*3;x.x=t[_+0],x.y=t[_+1],x.z=t[_+2]}function m(){const y=new S,x=new S,_=new S,E=new S,b=new tt,T=new tt,C=new tt;for(let w=0,M=0;w<r.length;w+=9,M+=6){y.set(r[w+0],r[w+1],r[w+2]),x.set(r[w+3],r[w+4],r[w+5]),_.set(r[w+6],r[w+7],r[w+8]),b.set(o[M+0],o[M+1]),T.set(o[M+2],o[M+3]),C.set(o[M+4],o[M+5]),E.copy(y).add(x).add(_).divideScalar(3);const L=g(E);v(b,M+0,y,L),v(T,M+2,x,L),v(C,M+4,_,L)}}function v(y,x,_,E){E<0&&y.x===1&&(o[x]=y.x-1),_.x===0&&_.z===0&&(o[x]=E/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new po(t.vertices,t.indices,t.radius,t.details)}}class Tc extends po{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Tc(t.radius,t.detail)}}const Ir=new S,Dr=new S,Ko=new S,Ur=new Je;class dv extends te{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const i=Math.pow(10,4),r=Math.cos(es*e),o=t.getIndex(),a=t.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],h=["a","b","c"],u=new Array(3),f={},d=[];for(let m=0;m<c;m+=3){o?(l[0]=o.getX(m),l[1]=o.getX(m+1),l[2]=o.getX(m+2)):(l[0]=m,l[1]=m+1,l[2]=m+2);const{a:v,b:g,c:p}=Ur;if(v.fromBufferAttribute(a,l[0]),g.fromBufferAttribute(a,l[1]),p.fromBufferAttribute(a,l[2]),Ur.getNormal(Ko),u[0]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,u[1]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,u[2]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let y=0;y<3;y++){const x=(y+1)%3,_=u[y],E=u[x],b=Ur[h[y]],T=Ur[h[x]],C=`${_}_${E}`,w=`${E}_${_}`;w in f&&f[w]?(Ko.dot(f[w].normal)<=r&&(d.push(b.x,b.y,b.z),d.push(T.x,T.y,T.z)),f[w]=null):C in f||(f[C]={index0:l[y],index1:l[x],normal:Ko.clone()})}}for(const m in f)if(f[m]){const{index0:v,index1:g}=f[m];Ir.fromBufferAttribute(a,v),Dr.fromBufferAttribute(a,g),d.push(Ir.x,Ir.y,Ir.z),d.push(Dr.x,Dr.y,Dr.z)}this.setAttribute("position",new ht(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class Qs extends qa{constructor(t){super(t),this.uuid=Mn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new qa().fromJSON(i))}return this}}const fv={triangulate:function(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let r=wu(s,0,i,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,f,d;if(n&&(r=xv(s,t,r,e)),s.length>80*e){a=l=s[0],c=h=s[1];for(let m=e;m<i;m+=e)u=s[m],f=s[m+1],u<a&&(a=u),f<c&&(c=f),u>l&&(l=u),f>h&&(h=f);d=Math.max(l-a,h-c),d=d!==0?32767/d:0}return $s(r,o,e,a,c,d,0),o}};function wu(s,t,e,n,i){let r,o;if(i===Rv(s,t,e,n)>0)for(r=t;r<e;r+=n)o=Kl(r,s[r],s[r+1],o);else for(r=e-n;r>=t;r-=n)o=Kl(r,s[r],s[r+1],o);return o&&mo(o,o.next)&&(js(o),o=o.next),o}function Si(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(mo(e,e.next)||Me(e.prev,e,e.next)===0)){if(js(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function $s(s,t,e,n,i,r,o){if(!s)return;!o&&r&&wv(s,n,i,r);let a=s,c,l;for(;s.prev!==s.next;){if(c=s.prev,l=s.next,r?mv(s,n,i,r):pv(s)){t.push(c.i/e|0),t.push(s.i/e|0),t.push(l.i/e|0),js(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=gv(Si(s),t,e),$s(s,t,e,n,i,r,2)):o===2&&vv(s,t,e,n,i,r):$s(Si(s),t,e,n,i,r,1);break}}}function pv(s){const t=s.prev,e=s,n=s.next;if(Me(t,e,n)>=0)return!1;const i=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=i<r?i<o?i:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,f=i>r?i>o?i:o:r>o?r:o,d=a>c?a>l?a:l:c>l?c:l;let m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&Ki(i,a,r,c,o,l,m.x,m.y)&&Me(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function mv(s,t,e,n){const i=s.prev,r=s,o=s.next;if(Me(i,r,o)>=0)return!1;const a=i.x,c=r.x,l=o.x,h=i.y,u=r.y,f=o.y,d=a<c?a<l?a:l:c<l?c:l,m=h<u?h<f?h:f:u<f?u:f,v=a>c?a>l?a:l:c>l?c:l,g=h>u?h>f?h:f:u>f?u:f,p=$a(d,m,t,e,n),y=$a(v,g,t,e,n);let x=s.prevZ,_=s.nextZ;for(;x&&x.z>=p&&_&&_.z<=y;){if(x.x>=d&&x.x<=v&&x.y>=m&&x.y<=g&&x!==i&&x!==o&&Ki(a,h,c,u,l,f,x.x,x.y)&&Me(x.prev,x,x.next)>=0||(x=x.prevZ,_.x>=d&&_.x<=v&&_.y>=m&&_.y<=g&&_!==i&&_!==o&&Ki(a,h,c,u,l,f,_.x,_.y)&&Me(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;x&&x.z>=p;){if(x.x>=d&&x.x<=v&&x.y>=m&&x.y<=g&&x!==i&&x!==o&&Ki(a,h,c,u,l,f,x.x,x.y)&&Me(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;_&&_.z<=y;){if(_.x>=d&&_.x<=v&&_.y>=m&&_.y<=g&&_!==i&&_!==o&&Ki(a,h,c,u,l,f,_.x,_.y)&&Me(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function gv(s,t,e){let n=s;do{const i=n.prev,r=n.next.next;!mo(i,r)&&bu(i,n,n.next,r)&&Zs(i,r)&&Zs(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),js(n),js(n.next),n=s=r),n=n.next}while(n!==s);return Si(n)}function vv(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Ev(o,a)){let c=Tu(o,a);o=Si(o,o.next),c=Si(c,c.next),$s(o,t,e,n,i,r,0),$s(c,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function xv(s,t,e,n){const i=[];let r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:s.length,l=wu(s,a,c,n,!1),l===l.next&&(l.steiner=!0),i.push(Tv(l));for(i.sort(_v),r=0;r<i.length;r++)e=yv(i[r],e);return e}function _v(s,t){return s.x-t.x}function yv(s,t){const e=Mv(s,t);if(!e)return t;const n=Tu(e,s);return Si(n,n.next),Si(e,e.next)}function Mv(s,t){let e=t,n=-1/0,i;const r=s.x,o=s.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,i=e.x<e.next.x?e:e.next,f===r))return i}e=e.next}while(e!==t);if(!i)return null;const a=i,c=i.x,l=i.y;let h=1/0,u;e=i;do r>=e.x&&e.x>=c&&r!==e.x&&Ki(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Zs(e,s)&&(u<h||u===h&&(e.x>i.x||e.x===i.x&&Sv(i,e)))&&(i=e,h=u)),e=e.next;while(e!==a);return i}function Sv(s,t){return Me(s.prev,s,t.prev)<0&&Me(t.next,s,s.next)<0}function wv(s,t,e,n){let i=s;do i.z===0&&(i.z=$a(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,bv(i)}function bv(s){let t,e,n,i,r,o,a,c,l=1;do{for(e=s,s=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,l*=2}while(o>1);return s}function $a(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Tv(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Ki(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function Ev(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Av(s,t)&&(Zs(s,t)&&Zs(t,s)&&Cv(s,t)&&(Me(s.prev,s,t.prev)||Me(s,t.prev,t))||mo(s,t)&&Me(s.prev,s,s.next)>0&&Me(t.prev,t,t.next)>0)}function Me(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function mo(s,t){return s.x===t.x&&s.y===t.y}function bu(s,t,e,n){const i=zr(Me(s,t,e)),r=zr(Me(s,t,n)),o=zr(Me(e,n,s)),a=zr(Me(e,n,t));return!!(i!==r&&o!==a||i===0&&Nr(s,e,t)||r===0&&Nr(s,n,t)||o===0&&Nr(e,s,n)||a===0&&Nr(e,t,n))}function Nr(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function zr(s){return s>0?1:s<0?-1:0}function Av(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&bu(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Zs(s,t){return Me(s.prev,s,s.next)<0?Me(s,t,s.next)>=0&&Me(s,s.prev,t)>=0:Me(s,t,s.prev)<0||Me(s,s.next,t)<0}function Cv(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Tu(s,t){const e=new Za(s.i,s.x,s.y),n=new Za(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Kl(s,t,e,n){const i=new Za(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function js(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Za(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Rv(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class Gs{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return Gs.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];Jl(t),Ql(n,t);let o=t.length;e.forEach(Jl);for(let c=0;c<e.length;c++)i.push(o),o+=e[c].length,Ql(n,e[c]);const a=fv.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function Jl(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Ql(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class fs extends te{constructor(t=new Qs([new tt(.5,.5),new tt(-.5,.5),new tt(-.5,-.5),new tt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new ht(i,3)),this.setAttribute("uv",new ht(r,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Pv;let x,_=!1,E,b,T,C;p&&(x=p.getSpacedPoints(h),_=!0,f=!1,E=p.computeFrenetFrames(h,!1),b=new S,T=new S,C=new S),f||(g=0,d=0,m=0,v=0);const w=a.extractPoints(l);let M=w.shape;const L=w.holes;if(!Gs.isClockWise(M)){M=M.reverse();for(let Q=0,at=L.length;Q<at;Q++){const I=L[Q];Gs.isClockWise(I)&&(L[Q]=I.reverse())}}const z=Gs.triangulateShape(M,L),k=M;for(let Q=0,at=L.length;Q<at;Q++){const I=L[Q];M=M.concat(I)}function H(Q,at,I){return at||console.error("THREE.ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(at,I)}const W=M.length,J=z.length;function q(Q,at,I){let Pt,ot,At;const pt=Q.x-at.x,kt=Q.y-at.y,bt=I.x-Q.x,P=I.y-Q.y,A=pt*pt+kt*kt,V=pt*P-kt*bt;if(Math.abs(V)>Number.EPSILON){const j=Math.sqrt(A),it=Math.sqrt(bt*bt+P*P),K=at.x-kt/j,Lt=at.y+pt/j,vt=I.x-P/it,Tt=I.y+bt/it,ee=((vt-K)*P-(Tt-Lt)*bt)/(pt*P-kt*bt);Pt=K+pt*ee-Q.x,ot=Lt+kt*ee-Q.y;const ct=Pt*Pt+ot*ot;if(ct<=2)return new tt(Pt,ot);At=Math.sqrt(ct/2)}else{let j=!1;pt>Number.EPSILON?bt>Number.EPSILON&&(j=!0):pt<-Number.EPSILON?bt<-Number.EPSILON&&(j=!0):Math.sign(kt)===Math.sign(P)&&(j=!0),j?(Pt=-kt,ot=pt,At=Math.sqrt(A)):(Pt=pt,ot=kt,At=Math.sqrt(A/2))}return new tt(Pt/At,ot/At)}const lt=[];for(let Q=0,at=k.length,I=at-1,Pt=Q+1;Q<at;Q++,I++,Pt++)I===at&&(I=0),Pt===at&&(Pt=0),lt[Q]=q(k[Q],k[I],k[Pt]);const ft=[];let gt,Ft=lt.concat();for(let Q=0,at=L.length;Q<at;Q++){const I=L[Q];gt=[];for(let Pt=0,ot=I.length,At=ot-1,pt=Pt+1;Pt<ot;Pt++,At++,pt++)At===ot&&(At=0),pt===ot&&(pt=0),gt[Pt]=q(I[Pt],I[At],I[pt]);ft.push(gt),Ft=Ft.concat(gt)}for(let Q=0;Q<g;Q++){const at=Q/g,I=d*Math.cos(at*Math.PI/2),Pt=m*Math.sin(at*Math.PI/2)+v;for(let ot=0,At=k.length;ot<At;ot++){const pt=H(k[ot],lt[ot],Pt);G(pt.x,pt.y,-I)}for(let ot=0,At=L.length;ot<At;ot++){const pt=L[ot];gt=ft[ot];for(let kt=0,bt=pt.length;kt<bt;kt++){const P=H(pt[kt],gt[kt],Pt);G(P.x,P.y,-I)}}}const Kt=m+v;for(let Q=0;Q<W;Q++){const at=f?H(M[Q],Ft[Q],Kt):M[Q];_?(T.copy(E.normals[0]).multiplyScalar(at.x),b.copy(E.binormals[0]).multiplyScalar(at.y),C.copy(x[0]).add(T).add(b),G(C.x,C.y,C.z)):G(at.x,at.y,0)}for(let Q=1;Q<=h;Q++)for(let at=0;at<W;at++){const I=f?H(M[at],Ft[at],Kt):M[at];_?(T.copy(E.normals[Q]).multiplyScalar(I.x),b.copy(E.binormals[Q]).multiplyScalar(I.y),C.copy(x[Q]).add(T).add(b),G(C.x,C.y,C.z)):G(I.x,I.y,u/h*Q)}for(let Q=g-1;Q>=0;Q--){const at=Q/g,I=d*Math.cos(at*Math.PI/2),Pt=m*Math.sin(at*Math.PI/2)+v;for(let ot=0,At=k.length;ot<At;ot++){const pt=H(k[ot],lt[ot],Pt);G(pt.x,pt.y,u+I)}for(let ot=0,At=L.length;ot<At;ot++){const pt=L[ot];gt=ft[ot];for(let kt=0,bt=pt.length;kt<bt;kt++){const P=H(pt[kt],gt[kt],Pt);_?G(P.x,P.y+x[h-1].y,x[h-1].x+I):G(P.x,P.y,u+I)}}}Z(),rt();function Z(){const Q=i.length/3;if(f){let at=0,I=W*at;for(let Pt=0;Pt<J;Pt++){const ot=z[Pt];nt(ot[2]+I,ot[1]+I,ot[0]+I)}at=h+g*2,I=W*at;for(let Pt=0;Pt<J;Pt++){const ot=z[Pt];nt(ot[0]+I,ot[1]+I,ot[2]+I)}}else{for(let at=0;at<J;at++){const I=z[at];nt(I[2],I[1],I[0])}for(let at=0;at<J;at++){const I=z[at];nt(I[0]+W*h,I[1]+W*h,I[2]+W*h)}}n.addGroup(Q,i.length/3-Q,0)}function rt(){const Q=i.length/3;let at=0;B(k,at),at+=k.length;for(let I=0,Pt=L.length;I<Pt;I++){const ot=L[I];B(ot,at),at+=ot.length}n.addGroup(Q,i.length/3-Q,1)}function B(Q,at){let I=Q.length;for(;--I>=0;){const Pt=I;let ot=I-1;ot<0&&(ot=Q.length-1);for(let At=0,pt=h+g*2;At<pt;At++){const kt=W*At,bt=W*(At+1),P=at+Pt+kt,A=at+ot+kt,V=at+ot+bt,j=at+Pt+bt;dt(P,A,V,j)}}}function G(Q,at,I){c.push(Q),c.push(at),c.push(I)}function nt(Q,at,I){wt(Q),wt(at),wt(I);const Pt=i.length/3,ot=y.generateTopUV(n,i,Pt-3,Pt-2,Pt-1);Wt(ot[0]),Wt(ot[1]),Wt(ot[2])}function dt(Q,at,I,Pt){wt(Q),wt(at),wt(Pt),wt(at),wt(I),wt(Pt);const ot=i.length/3,At=y.generateSideWallUV(n,i,ot-6,ot-3,ot-2,ot-1);Wt(At[0]),Wt(At[1]),Wt(At[3]),Wt(At[1]),Wt(At[2]),Wt(At[3])}function wt(Q){i.push(c[Q*3+0]),i.push(c[Q*3+1]),i.push(c[Q*3+2])}function Wt(Q){r.push(Q.x),r.push(Q.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Lv(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new oo[i.type]().fromJSON(i)),new fs(n,t.options)}}const Pv={generateTopUV:function(s,t,e,n,i){const r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[i*3],h=t[i*3+1];return[new tt(r,o),new tt(a,c),new tt(l,h)]},generateSideWallUV:function(s,t,e,n,i,r){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[i*3],d=t[i*3+1],m=t[i*3+2],v=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new tt(o,1-c),new tt(l,1-u),new tt(f,1-m),new tt(v,1-p)]:[new tt(a,1-c),new tt(h,1-u),new tt(d,1-m),new tt(g,1-p)]}};function Lv(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Ec extends po{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ec(t.radius,t.detail)}}class Fe extends te{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new S,f=new S,d=[],m=[],v=[],g=[];for(let p=0;p<=n;p++){const y=[],x=p/n;let _=0;p===0&&o===0?_=.5/e:p===n&&c===Math.PI&&(_=-.5/e);for(let E=0;E<=e;E++){const b=E/e;u.x=-t*Math.cos(i+b*r)*Math.sin(o+x*a),u.y=t*Math.cos(o+x*a),u.z=t*Math.sin(i+b*r)*Math.sin(o+x*a),m.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),g.push(b+_,1-x),y.push(l++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){const x=h[p][y+1],_=h[p][y],E=h[p+1][y],b=h[p+1][y+1];(p!==0||o>0)&&d.push(x,_,b),(p!==n-1||c<Math.PI)&&d.push(_,E,b)}this.setIndex(d),this.setAttribute("position",new ht(m,3)),this.setAttribute("normal",new ht(v,3)),this.setAttribute("uv",new ht(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fe(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Sn extends te{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],c=[],l=[],h=new S,u=new S,f=new S;for(let d=0;d<=n;d++)for(let m=0;m<=i;m++){const v=m/i*r,g=d/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(v),u.y=(t+e*Math.cos(g))*Math.sin(v),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(m/i),l.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=i;m++){const v=(i+1)*d+m-1,g=(i+1)*(d-1)+m-1,p=(i+1)*(d-1)+m,y=(i+1)*d+m;o.push(v,g,y),o.push(g,p,y)}this.setIndex(o),this.setAttribute("position",new ht(a,3)),this.setAttribute("normal",new ht(c,3)),this.setAttribute("uv",new ht(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Sn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Ac extends te{constructor(t=new Mu(new S(-1,-1,0),new S(-1,1,0),new S(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new S,c=new S,l=new tt;let h=new S;const u=[],f=[],d=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new ht(u,3)),this.setAttribute("normal",new ht(f,3)),this.setAttribute("uv",new ht(d,2));function v(){for(let x=0;x<e;x++)g(x);g(r===!1?e:0),y(),p()}function g(x){h=t.getPointAt(x/e,h);const _=o.normals[x],E=o.binormals[x];for(let b=0;b<=i;b++){const T=b/i*Math.PI*2,C=Math.sin(T),w=-Math.cos(T);c.x=w*_.x+C*E.x,c.y=w*_.y+C*E.y,c.z=w*_.z+C*E.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let x=1;x<=e;x++)for(let _=1;_<=i;_++){const E=(i+1)*(x-1)+(_-1),b=(i+1)*x+(_-1),T=(i+1)*x+_,C=(i+1)*(x-1)+_;m.push(E,b,C),m.push(b,T,C)}}function y(){for(let x=0;x<=e;x++)for(let _=0;_<=i;_++)l.x=x/e,l.y=_/i,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Ac(new oo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Iv extends Oe{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class Et extends ri{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gc,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Jn extends Et{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new tt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ee(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new xt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new xt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new xt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class ja extends ri{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gc,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=ic,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class tr extends xe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new xt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Eu extends tr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Jo=new re,th=new S,eh=new S;class Au{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new tt(512,512),this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xc,this._frameExtents=new tt(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;th.setFromMatrixPosition(t.matrixWorld),e.position.copy(th),eh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(eh),e.updateMatrixWorld(),Jo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Jo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const nh=new re,As=new S,Qo=new S;class Dv extends Au{constructor(){super(new Ke(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new tt(4,2),this._viewportCount=6,this._viewports=[new de(2,1,1,1),new de(0,1,1,1),new de(3,1,1,1),new de(1,1,1,1),new de(3,0,1,1),new de(1,0,1,1)],this._cubeDirections=[new S(1,0,0),new S(-1,0,0),new S(0,0,1),new S(0,0,-1),new S(0,1,0),new S(0,-1,0)],this._cubeUps=[new S(0,1,0),new S(0,1,0),new S(0,1,0),new S(0,1,0),new S(0,0,1),new S(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),As.setFromMatrixPosition(t.matrixWorld),n.position.copy(As),Qo.copy(n.position),Qo.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Qo),n.updateMatrixWorld(),i.makeTranslation(-As.x,-As.y,-As.z),nh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nh)}}class Uv extends tr{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Dv}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Nv extends Au{constructor(){super(new Ks(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Cu extends tr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.target=new xe,this.shadow=new Nv}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Ru extends tr{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class zv{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=ih(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=ih();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function ih(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:nc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=nc);const Pu={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class ps{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Fv=new Ks(-1,1,1,-1,0,1);class Ov extends te{constructor(){super(),this.setAttribute("position",new ht([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ht([0,2,0,0,2,0],2))}}const Bv=new Ov;class Cc{constructor(t){this._mesh=new st(Bv,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Fv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class kv extends ps{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Oe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Ys.clone(t.uniforms),this.material=new Oe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Cc(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class sh extends ps{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}}class Vv extends ps{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Gv{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new tt);this._width=n.width,this._height=n.height,e=new Xe(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:on}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new kv(Pu),this.copyPass.material.blending=On,this.clock=new zv}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,r=this.passes.length;i<r;i++){const o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){const a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}sh!==void 0&&(o instanceof sh?n=!0:o instanceof Vv&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new tt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Hv extends ps{constructor(t,e,n=null,i=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new xt}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=i}}const Wv={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new xt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class ei extends ps{constructor(t,e,n,i){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new tt(t.x,t.y):new tt(256,256),this.clearColor=new xt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Xe(r,o,{type:on}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const f=new Xe(r,o,{type:on});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const d=new Xe(r,o,{type:on});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}const a=Wv;this.highPassUniforms=Ys.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Oe({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new tt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new S(1,1,1),new S(1,1,1),new S(1,1,1),new S(1,1,1),new S(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=Pu;this.copyUniforms=Ys.clone(h.uniforms),this.blendMaterial=new Oe({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:mn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new xt,this.oldClearAlpha=1,this.basic=new ve,this.fsQuad=new Cc(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new tt(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=ei.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=ei.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Oe({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new tt(.5,.5)},direction:{value:new tt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new Oe({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}ei.BlurDirectionX=new tt(1,0);ei.BlurDirectionY=new tt(0,1);const Xv={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class rh extends ps{constructor(){super();const t=Xv;this.uniforms=Ys.clone(t.uniforms),this.material=new Iv({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Cc(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ne.getTransfer(this._outputColorSpace)===ce&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===sc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===rc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===oc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Qr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ac?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===cc&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}function er(s,t=!1){const e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new te;let l=0;for(let h=0;h<s.length;++h){const u=s[h];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0;const u=[];for(let f=0;f<s.length;++f){const d=s[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=s[f].attributes.position.count}c.setIndex(u)}for(const h in r){const u=oh(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let v=0;v<o[h].length;++v)d.push(o[h][v][f]);const m=oh(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}return c}function oh(s){let t,e,n,i=-1,r=0;for(let l=0;l<s.length;++l){const h=s[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new Ye(o,e,n);let c=0;for(let l=0;l<s.length;++l){const h=s[l];if(h.isInterleavedBufferAttribute){const u=c/e;for(let f=0,d=h.count;f<d;f++)for(let m=0;m<e;m++){const v=h.getComponent(f,m);a.setComponent(f+u,m,v)}}else o.set(h.array,c);c+=h.count*e}return i!==void 0&&(a.gpuType=i),a}const Ka=.9,Yv=new S(1.2,1,1.85),ta=4;function qv(s,t,e,n){let i=0,r=1;const o=["x","y","z"];for(const a of o){const c=s[a]-(a==="y"?e:0),l=t[a]-s[a],h=-n[a],u=n[a];if(Math.abs(l)<1e-9){if(c<h||c>u)return!1;continue}let f=(h-c)/l,d=(u-c)/l;if(f>d&&([f,d]=[d,f]),i=Math.max(i,f),r=Math.min(r,d),i>r)return!1}return!0}function ah(s,t,e,n){const i=n.getCollisionPosition(!0,new S),r=n.getCollisionPosition(!1,new S),o=n.getCollisionQuaternion(!0,new Le),a=n.getCollisionQuaternion(!1,new Le),c=Yv.clone().addScalar(e);for(let l=0;l<ta;l+=1){const h=l/ta,u=(l+1)/ta,f=s.clone().lerp(t,h),d=s.clone().lerp(t,u),m=i.clone().lerp(r,h),v=i.clone().lerp(r,u),g=o.clone().slerp(a,h),p=o.clone().slerp(a,u),y=g.clone().slerp(p,.5).invert(),x=f.sub(m).applyQuaternion(y),_=d.sub(v).applyQuaternion(y);if(qv(x,_,Ka,c))return!0}return!1}const Fr=2.38/2,Or=4.79/2,$v=1,ch=8;function ls(s,t){const e=s.getCollisionPosition(!0,new S).lerp(s.getCollisionPosition(!1,new S),t),n=s.getCollisionQuaternion(!0,new Le).slerp(s.getCollisionQuaternion(!1,new Le),t),i=new S(1,0,0).applyQuaternion(n),r=new S(0,0,1).applyQuaternion(n);return i.y=0,r.y=0,i.lengthSq()<1e-8&&i.set(1,0,0),r.lengthSq()<1e-8&&r.set(0,0,1),i.normalize(),r.normalize(),{position:e,quaternion:n,right:i,forward:r}}function Rc(s,t,e){if(Math.abs(s.position.y-t.position.y)>=$v*2)return null;const n=t.position.clone().sub(s.position);if(n.y=0,e){const l=e.clone();if(l.y=0,l.lengthSq()<1e-8)return null;l.normalize();let h=Number.POSITIVE_INFINITY;const u=[l,s.right,s.forward,t.right,t.forward];for(const d of u){const m=d.clone().normalize(),v=Fr*Math.abs(m.dot(s.right))+Or*Math.abs(m.dot(s.forward)),g=Fr*Math.abs(m.dot(t.right))+Or*Math.abs(m.dot(t.forward)),p=v+g-Math.abs(n.dot(m));if(p<-.015)return null;d===l&&(h=p)}const f=s.position.clone().lerp(t.position,.5);return f.y=(s.position.y+t.position.y)*.5+Ka,{normal:l,depth:Math.max(0,h),point:f}}const i=[s.right,s.forward,t.right,t.forward];let r=Number.POSITIVE_INFINITY,o=null;for(const l of i){const h=l.clone().normalize(),u=Fr*Math.abs(h.dot(s.right))+Or*Math.abs(h.dot(s.forward)),f=Fr*Math.abs(h.dot(t.right))+Or*Math.abs(h.dot(t.forward)),d=n.dot(h),m=u+f-Math.abs(d);if(m<-.015)return null;m<r&&(r=m,o=h)}if(!o)return null;const a=o;n.dot(a)<0&&a.negate(),a.lengthSq()<1e-8&&a.set(1,0,0),a.y=0,a.normalize();const c=s.position.clone().lerp(t.position,.5);return c.y=(s.position.y+t.position.y)*.5+Ka,{normal:a,depth:Math.max(0,r),point:c}}function Zv(s,t){return Rc(ls(s,1),ls(t,1))}function jv(s,t){let e=null;for(let n=0;n<=ch;n+=1){const i=n/ch,r=Rc(ls(s,i),ls(t,i));r&&(!e||r.depth>e.depth)&&(e=r)}return e}function Kv(s,t,e){return Rc(ls(s,1),ls(t,1),e)}function Lu(s){const t=new Oe({side:He,depthWrite:!1,depthTest:!1,fog:!1,toneMapped:!1,uniforms:{sunDirection:{value:s.clone().normalize()},zenithColor:{value:new xt(3111093)},horizonColor:{value:new xt(11127263)}},vertexShader:`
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
    `}),e=new st(new Fe(1,48,24),t);return e.scale.setScalar(4e3),e.frustumCulled=!1,e.renderOrder=-1e3,e.userData.isSky=!0,e}function Iu(s,t=new S(-90,52,38)){const e=new Mc,n=Lu(t);e.add(n);const i=new no(s),r=i.fromScene(e,0,.1,5e3);return n.geometry.dispose(),n.material.dispose(),i.dispose(),r.texture}function Jv(){const s=document.createElement("canvas");s.width=256,s.height=128;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć chmur");t.clearRect(0,0,256,128);const e=[[52,76,42,25],[91,57,48,34],[137,69,55,30],[181,78,43,22],[116,88,70,20]];for(const[i,r,o,a]of e){const c=t.createRadialGradient(i,r,2,i,r,o);c.addColorStop(0,"rgba(255,255,252,0.72)"),c.addColorStop(.55,"rgba(244,247,245,0.38)"),c.addColorStop(1,"rgba(235,241,241,0)"),t.fillStyle=c,t.save(),t.translate(i,r),t.scale(1,a/o),t.translate(-i,-r),t.beginPath(),t.arc(i,r,o,0,Math.PI*2),t.fill(),t.restore()}const n=new le(s);return n.colorSpace=jt,n}function Ti(s){return()=>{s|=0,s=s+1831565813|0;let t=Math.imul(s^s>>>15,1|s);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Hs(s){const t=new S(s()*2-1,s()*2-1,s()*2-1);return t.lengthSq()<1e-4&&t.set(0,1,0),t.normalize()}function lh(s,t=0,e=new S(1,1,1)){const n=new xe;return n.position.copy(s),n.rotation.y=t,n.scale.copy(e),n.updateMatrix(),n.matrix.clone()}function hh(s,t,e){const n=t.clone().sub(s),i=n.length(),r=new xe;return r.position.copy(s).add(t).multiplyScalar(.5),r.quaternion.setFromUnitVectors(new S(0,1,0),n.normalize()),r.scale.set(e,i,e),r.updateMatrix(),r.matrix.clone()}function Du(s){const t=document.createElement("canvas");t.width=512,t.height=512;const e=t.getContext("2d");if(!e)throw new Error("Nie można utworzyć tekstury liści");e.clearRect(0,0,512,512);const n=Ti(7100+s*97),i=[["#355f32","#477239","#5b8542","#739b4e","#8eaa5c"],["#3c6235","#4e7a3d","#638e47","#7da253","#99b66a"],["#456b35","#5b8240","#729b49","#8cab55","#a8bd6b"]],r=i[s%i.length];e.lineCap="round";for(let a=0;a<6;a+=1){const c=-Math.PI*.88+a*(Math.PI*1.76/5)+(n()-.5)*.22,l=256+(n()-.5)*34,h=430+(n()-.5)*24,u=245+n()*90,f=l+Math.cos(c)*u,d=h+Math.sin(c)*u;e.strokeStyle="rgba(70, 82, 42, 0.72)",e.lineWidth=2,e.beginPath(),e.moveTo(l,h),e.quadraticCurveTo((l+f)*.5+8,(h+d)*.5,f,d),e.stroke();const m=Math.atan2(d-h,f-l);for(let v=0;v<13;v+=1){const g=.1+v*.068+n()*.018,p=l+(f-l)*g,y=h+(d-h)*g,x=v%2===0?-1:1,_=m+x*(.62+n()*.48),E=25+n()*27,b=11+n()*10;e.save(),e.translate(p,y),e.rotate(_),e.fillStyle=r[Math.floor(n()*r.length)],e.beginPath(),e.moveTo(0,0);for(let T=1;T<=7;T+=1){const C=E*T/7,w=Math.sin(T/7*Math.PI)*b*.52*(T%2===0?.82:1);e.lineTo(C,-w)}for(let T=6;T>=0;T-=1){const C=E*T/7,w=Math.sin(T/7*Math.PI)*b*.52*(T%2===0?.82:1);e.lineTo(C,w)}e.closePath(),e.fill(),e.strokeStyle="rgba(210, 222, 151, 0.30)",e.lineWidth=.65,e.beginPath(),e.moveTo(1,0),e.lineTo(E*.9,0),e.stroke(),e.strokeStyle="rgba(215, 225, 165, 0.16)",e.lineWidth=.45;for(let T=1;T<5;T+=1){const C=E*T/5,w=Math.sin(T/5*Math.PI)*b*.38;e.beginPath(),e.moveTo(C,0),e.lineTo(C+E*.1,-w),e.moveTo(C,0),e.lineTo(C+E*.1,w),e.stroke()}e.restore()}}const o=new le(t);return o.colorSpace=jt,o.anisotropy=8,o}function Qv(s){const t=document.createElement("canvas");t.width=512,t.height=512;const e=t.getContext("2d");if(!e)throw new Error("Nie można utworzyć tekstury igieł");e.clearRect(0,0,512,512);const n=Ti(8100+s*113),i=[["#3b6542","#4f7d49","#668f53","#7fa363","#96b174"],["#416b43","#58834c","#709653","#8cab63","#a4bb76"]],r=i[s%i.length];e.lineCap="round";const o=[{startX:28,startY:256,endX:484,endY:250,bend:-7},{startX:66,startY:256,endX:408,endY:142,bend:-18},{startX:66,startY:256,endX:408,endY:370,bend:18},{startX:116,startY:256,endX:350,endY:198,bend:-10},{startX:116,startY:256,endX:350,endY:314,bend:10}];for(const c of o){const l=(c.startX+c.endX)*.5,h=(c.startY+c.endY)*.5+c.bend;e.strokeStyle="rgba(74, 60, 40, 0.72)",e.lineWidth=1,e.beginPath(),e.moveTo(c.startX,c.startY),e.quadraticCurveTo(l,h,c.endX,c.endY),e.stroke();for(let u=0;u<72;u+=1){const f=.045+u/72*.93+n()*.008,d=1-f,m=d*d*c.startX+2*d*f*l+f*f*c.endX,v=d*d*c.startY+2*d*f*h+f*f*c.endY,g=Math.atan2(c.endY-c.startY,c.endX-c.startX),p=n()<.5?-1:1,y=g+p*(.4+n()*.72),x=1-f*.42,_=(18+n()*34)*x;e.strokeStyle=r[Math.floor(n()*r.length)],e.lineWidth=.8+n()*1.5,e.beginPath(),e.moveTo(m,v),e.lineTo(m+Math.cos(y)*_,v+Math.sin(y)*_),e.stroke()}}const a=new le(t);return a.colorSpace=jt,a.anisotropy=8,a}function t1(){const s=document.createElement("canvas");s.width=256,s.height=256;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć tekstury kory");t.fillStyle="#9a7956",t.fillRect(0,0,256,256);const e=Ti(991);for(let i=0;i<9e3;i+=1){const r=Math.floor(60+e()*75);t.fillStyle=`rgba(${r+18}, ${r}, ${Math.max(25,r-22)}, ${.12+e()*.25})`,t.fillRect(e()*256,e()*256,1+e()*3,2+e()*9)}t.strokeStyle="rgba(40, 31, 22, 0.35)";for(let i=0;i<55;i+=1){const r=e()*256;t.lineWidth=1+e()*2,t.beginPath(),t.moveTo(r,0),t.bezierCurveTo(r+8,70,r-9,160,r+4,256),t.stroke()}const n=new le(s);return n.wrapS=_e,n.wrapT=_e,n.colorSpace=jt,n.anisotropy=8,n}function Pc(s,t=!1){const e=[],n=[],i=[],r=[],o=[],a=[];for(const l of s)if(a.push(l),t&&l.axisA&&l.axisB){const h=l.axisA.clone().normalize(),u=l.axisB.clone().normalize(),f=h.clone().applyAxisAngle(u,Math.PI/2).normalize();a.push({...l,axisA:f,axisB:u.clone()})}else if(t){const h=l.normal.clone().normalize(),u=Math.abs(h.y)>.92?new S(1,0,0):new S(0,1,0),f=new S().crossVectors(u,h).normalize(),d=new S().crossVectors(h,f).normalize(),m=f.clone().multiplyScalar(Math.cos(l.rotation)).addScaledVector(d,Math.sin(l.rotation)),v=h.clone().applyAxisAngle(m,Math.PI/2).normalize();a.push({...l,normal:v,rotation:l.rotation+Math.PI/2})}for(const l of a){let h,u,f;if(l.axisA&&l.axisB)u=l.axisA.clone().normalize(),f=l.axisB.clone(),f.addScaledVector(u,-f.dot(u)),f.lengthSq()<1e-4&&f.set(0,1,0).addScaledVector(u,-u.y),f.normalize(),h=new S().crossVectors(u,f).normalize();else{h=l.normal.clone().normalize();const p=Math.abs(h.y)>.92?new S(1,0,0):new S(0,1,0),y=new S().crossVectors(p,h).normalize(),x=new S().crossVectors(h,y).normalize();u=y.clone().multiplyScalar(Math.cos(l.rotation)).addScaledVector(x,Math.sin(l.rotation)),f=x.clone().multiplyScalar(Math.cos(l.rotation)).addScaledVector(y,-Math.sin(l.rotation))}const d=h.clone();d.y=Math.abs(d.y)*.72+.62,d.normalize();const m=l.size*.5,v=[l.center.clone().addScaledVector(u,-m).addScaledVector(f,-m),l.center.clone().addScaledVector(u,m).addScaledVector(f,-m),l.center.clone().addScaledVector(u,m).addScaledVector(f,m),l.center.clone().addScaledVector(u,-m).addScaledVector(f,m)],g=e.length/3;v.forEach((p,y)=>{e.push(p.x,p.y,p.z),n.push(d.x,d.y,d.z),i.push(y===0||y===3?0:1,y<2?0:1);const x=Math.sqrt(l.center.x*l.center.x+l.center.z*l.center.z),_=Math.max(0,l.center.y-3),E=Math.min(1.08,.76+Math.min(1,x/3)*.22+Math.min(1,_/4)*.1),b=Math.sin(l.center.x*12.7+l.center.y*8.3+l.center.z*10.1)*.5+.5;r.push(l.tint*E*(.9+b*.16),l.tint*E,l.tint*E*(.82+(1-b)*.18))}),o.push(g,g+1,g+2,g,g+2,g+3)}const c=new te;return c.setAttribute("position",new ht(e,3)),c.setAttribute("normal",new ht(n,3)),c.setAttribute("uv",new ht(i,2)),c.setAttribute("color",new ht(r,3)),c.setIndex(o),c}function Lc(s,t,e,n=!0){const i=[],r=[new S(0,0,0),new S(.035,t*.36,-.025),new S(-.025,t*.72,.025),new S(.02,t,0)];for(let a=0;a<3;a+=1){const c=e*(1-a*.18),l=e*(1-(a+1)*.18),h=new ye(l/c,1,1,7,1,!1);h.applyMatrix4(hh(r[a],r[a+1],c)),i.push(h)}for(const a of n?s:[]){const c=new ye(.28,1,1,5,1,!0);c.applyMatrix4(hh(a.from,a.to,a.radius)),i.push(c)}const o=er(i,!1);if(i.forEach(a=>a.dispose()),!o)throw new Error("Nie udało się scalić gałęzi");return o}function e1(s,t){const e=Ti(12e3+s*177),n=[],i=[],r=3.1+s*.22,o=new S(0,1,0),a=(d,m,v,g,p)=>{const y=m.clone().sub(d).normalize(),x=new S().crossVectors(o,y);x.lengthSq()<.001&&x.set(1,0,0).cross(y),x.normalize();for(let _=0;_<v;_+=1){const E=.18+e()*.82,b=d.clone().lerp(m,E),T=x.clone().applyAxisAngle(y,e()*Math.PI*2);b.addScaledVector(T,(e()-.5)*p),b.y+=(e()-.5)*p*.45;const C=g+e()*.3,w=.78+e()*.34;if(e()<.38){const M=y.clone().addScaledVector(T,(e()-.5)*.65).normalize(),L=new S().crossVectors(M,T).normalize();n.push({center:b,normal:new S().crossVectors(M,L).normalize(),size:C,rotation:0,tint:w,axisA:M,axisB:L})}else{const M=Hs(e).multiplyScalar(.82).addScaledVector(o,.42).normalize();n.push({center:b,normal:M,size:C,rotation:e()*Math.PI*2,tint:w})}}},c=(d,m,v,g)=>{const p=m.clone().sub(d).normalize(),y=v===3?.034:v===2?.02:v===1?.011:.006;if(i.push({from:d,to:m,radius:y+e()*.004}),(v<=1||e()<.3)&&a(d,m,v===0?34:v===1?15:7,v===0?.52:.48,v===0?.34:.24),v===0){a(m,m.clone().addScaledVector(p,.2+e()*.2),12,.46,.26);return}const x=v===3?2:e()<.22?3:2;for(let _=0;_<x;_+=1){const E=d.clone().lerp(m,.28+e()*.48),b=Hs(e);b.y*=.35,b.normalize();const T=p.clone().applyAxisAngle(b,(_%2===0?-1:1)*(.28+e()*.48));T.y=Math.max(.08,T.y+.08);const C=new S(m.x,0,m.z);C.lengthSq()<.001&&C.set(1,0,0),T.addScaledVector(C.normalize(),.1).normalize();const w=g*(.5+e()*.2),M=E.clone().addScaledVector(T,w);M.y=Math.max(r*.62,M.y),c(E,M,v-1,w)}},l=6+s%2;for(let d=0;d<l;d+=1){const m=d/l*Math.PI*2+(e()-.5)*.55,v=new S(Math.cos(m),0,Math.sin(m)),g=new S((e()-.5)*.12,r*(.7+e()*.27),(e()-.5)*.12),p=v.clone().multiplyScalar(.78).addScaledVector(o,.46+e()*.34).normalize(),y=1.45+e()*.85,x=g.clone().addScaledVector(p,y);c(g,x,3,y)}for(let d=0;d<2;d+=1){const m=new S(0,r*.82,0),v=new S((e()-.5)*.45,1,(e()-.5)*.45).normalize(),g=1.35+e()*.55;c(m,m.clone().addScaledVector(v,g),2,g)}const h=Du(s),u=new Et({color:16777215,map:h,alphaTest:.14,side:Bt,roughness:.94,metalness:0,vertexColors:!0,envMapIntensity:.7,emissive:2176282,emissiveIntensity:.3});u.shadowSide=Bt;const f=new Et({color:16777215,map:t,roughness:1});return{kind:"broadleaf",leafGeometry:Pc(n),branchGeometry:Lc(i,r,.14+s*.01),leafMaterial:u,branchMaterial:f,lodTexture:null,lodTarget:null,width:5.8+s*.35,height:r+3.65+s*.2}}function n1(s,t){const e=Ti(15e3+s*191),n=[],i=[],r=6.4+s*.6,o=s===0?15:12,a=s===0?.94:1.12,c=new S(0,1,0),l=(d,m,v,g,p)=>{const y=m.clone().normalize();let x=new S().crossVectors(y,v);x.lengthSq()<1e-4&&(x=new S().crossVectors(y,c)),x.lengthSq()<1e-4&&x.set(1,0,0),x.normalize();const _=new S().crossVectors(y,x).normalize();n.push({center:d,normal:_,size:g,rotation:0,tint:p,axisA:y,axisB:x})};for(let d=0;d<o;d+=1){const m=d/(o-1),v=.85+m*(r-1.05),g=2.15*a*Math.pow(1-m,.82)*(.68+e()*.52)+.04,p=7+(d%3===0?1:0);for(let y=0;y<p;y+=1){if(e()<.11)continue;const x=y/p*Math.PI*2+d*.37+(e()-.5)*.52,_=v+(e()-.5)*.3,E=new S(0,_,0),b=new S(Math.cos(x)*g,Math.max(.48,_-.18-e()*.38-g*.055),Math.sin(x)*g),T=E.clone().lerp(b,.55);T.y+=.07,i.push({from:E,to:T,radius:.012}),i.push({from:T,to:b,radius:.006});const C=b.clone().sub(E).normalize();let w=new S().crossVectors(c,C);w.lengthSq()<.001&&(w=new S(1,0,0).cross(C)),w.normalize();for(let M=0;M<28;M+=1){const L=.08+M%5*.18+e()*.07,U=E.clone().lerp(b,L),z=M%5*(Math.PI*2/5)+e()*.48,k=w.clone().applyAxisAngle(C,z);U.addScaledVector(k,(e()-.5)*.22),U.y+=(e()-.5)*.12,U.y=Math.max(.42,U.y);const H=C.clone().addScaledVector(k,(e()-.5)*.28).normalize();l(U,H,k,.54+e()*.38,.82+e()*.26)}for(let M=0;M<8;M+=1){const L=b.clone().add(new S((e()-.5)*.22,(e()-.5)*.16,(e()-.5)*.22)),U=w.clone().applyAxisAngle(C,e()*Math.PI*2);l(L,C,U,.4+e()*.26,.8+e()*.25)}if(e()<.72){const M=E.clone().lerp(b,.42+e()*.28),L=C.clone().applyAxisAngle(w,(e()-.5)*1.1).addScaledVector(c,.1).normalize(),U=M.clone().addScaledVector(L,.35+e()*.52);i.push({from:M,to:U,radius:.005});for(let z=0;z<10;z+=1){const k=M.clone().lerp(U,.12+e()*.88),H=w.clone().applyAxisAngle(L,e()*Math.PI*2);l(k,L,H,.38+e()*.24,.82+e()*.22)}}}}for(let d=0;d<240;d+=1){const m=e(),v=e()*Math.PI*2,g=new S(Math.cos(v),0,Math.sin(v)),p=.05+(1-m)*.42,y=new S(g.x*p,.7+m*(r-.75),g.z*p),x=g.clone().addScaledVector(c,.12+e()*.38).normalize();l(y,x,g,.24+(1-m)*.42+e()*.12,.84+e()*.22)}for(let d=0;d<100;d+=1){const m=e(),v=e()*Math.PI*2,g=new S(Math.cos(v),0,Math.sin(v)),p=.025+(1-m)*.28,y=new S(g.x*p,r-.85+m*.85,g.z*p),x=g.clone().addScaledVector(c,.38).normalize();l(y,x,g,.16+(1-m)*.24+e()*.08,.86+e()*.18)}const h=Qv(s),u=new Et({color:16777215,map:h,alphaTest:.09,side:Bt,roughness:.96,metalness:0,vertexColors:!0,envMapIntensity:.75,emissive:2176282,emissiveIntensity:.34});u.shadowSide=Bt;const f=new Et({color:16777215,map:t,roughness:1});return{kind:"conifer",leafGeometry:Pc(n),branchGeometry:Lc(i,r-.35,.1+s*.008),leafMaterial:u,branchMaterial:f,lodTexture:null,lodTarget:null,width:4.8+s*.35,height:r+.2}}function i1(s,t){const e=Ti(18e3+s*211),n=[],i=[],r=9+s*2;for(let c=0;c<r;c+=1){const l=c/r*Math.PI*2+e()*.4,h=.45+e()*.55,u=new S(0,.06,0),f=new S(Math.cos(l)*h,.45+e()*.55,Math.sin(l)*h);i.push({from:u,to:f,radius:.008});for(let d=0;d<45;d+=1){const m=u.clone().lerp(f,.25+e()*.75);m.add(new S((e()-.5)*.34,(e()-.5)*.26,(e()-.5)*.34)),m.y=Math.max(.2,m.y);const v=m.clone().sub(new S(0,.6,0));v.lengthSq()<.01&&v.set(0,1,0);const g=Hs(e).multiplyScalar(.85).add(v.normalize().multiplyScalar(.2)).normalize();n.push({center:m,normal:g,size:.32+e()*.24,rotation:e()*Math.PI*2,tint:.84+e()*.26})}}for(let c=0;c<160;c+=1){const l=Hs(e),h=Math.cbrt(e()),u=new S(l.x*.78*h,.66+l.y*.5*h,l.z*.78*h);u.y=Math.max(.2,u.y);const f=Hs(e).multiplyScalar(.85).add(l.clone().multiplyScalar(.2)).normalize();n.push({center:u,normal:f,size:.3+e()*.24,rotation:e()*Math.PI*2,tint:.84+e()*.26})}const o=Du(s+1),a=new Et({color:16777215,map:o,alphaTest:.18,side:Bt,roughness:.9,metalness:0,vertexColors:!0,envMapIntensity:.3,emissive:1319695,emissiveIntensity:.28});return a.shadowSide=Bt,{kind:"shrub",leafGeometry:Pc(n),branchGeometry:Lc(i,.25,.025),leafMaterial:a,branchMaterial:new Et({color:16777215,map:t,roughness:1}),lodTexture:null,lodTarget:null,width:2+s*.25,height:1.45+s*.15}}function s1(s,t,e){const n=new Xe(256,256,{format:rn,type:Tn,minFilter:Qe,magFilter:Qe,generateMipmaps:!1,depthBuffer:!0}),i=new Mc;i.environment=e,i.environmentIntensity=.62,i.add(new Eu(12900584,4937272,.62));const r=new Cu(16766886,2.7);r.position.set(-65,220,45),i.add(r),i.add(r.target),i.add(new Ru(16777215,.05));const o=new st(t.leafGeometry,t.leafMaterial),a=new st(t.branchGeometry,t.branchMaterial);o.frustumCulled=!1,a.frustumCulled=!1,i.add(o,a);const c=t.height*.62,l=t.width*.66,h=new Ks(-l,l,c,-c,.1,100);h.position.set(t.width*1.5,t.height*.82,t.width*2.1),h.lookAt(0,t.height*.46,0);const u=s.getRenderTarget(),f=s.getClearColor(new xt),d=s.getClearAlpha(),m=s.shadowMap.enabled;s.shadowMap.enabled=!1,s.setClearColor(0,0),s.setRenderTarget(n),s.render(i,h),s.setRenderTarget(u),s.setClearColor(f,d),s.shadowMap.enabled=m,t.lodTarget=n,t.lodTexture=n.texture}function r1(){const s=[];for(const e of[0,Math.PI/2]){const n=new we(1,1);n.translate(0,.5,0),n.applyMatrix4(new re().makeRotationY(e)),s.push(n)}const t=er(s,!1);if(s.forEach(e=>e.dispose()),!t)throw new Error("Nie udało się utworzyć billboardów");return t}function o1(s){const t=t1(),e=[],n=[];for(let r=0;r<3;r+=1)e.push(e1(r,t));for(let r=0;r<2;r+=1)e.push(n1(r,t));for(let r=0;r<2;r+=1)n.push(i1(r,t));const i=Iu(s);return[...e,...n].forEach(r=>s1(s,r,i)),{trees:e,shrubs:n}}class a1{constructor(t,e,n){D(this,"group",new Ie);D(this,"variants",[]);D(this,"shrubVariants",[]);D(this,"placements",[]);D(this,"shrubPlacements",[]);D(this,"meshSets",[]);D(this,"shrubMeshSets",[]);D(this,"crossedPlanes",r1());D(this,"lastCamera",new S(Number.POSITIVE_INFINITY,0,0));D(this,"lastElapsed",Number.NEGATIVE_INFINITY);D(this,"built",!1);this.renderer=t,this.track=e,this.isExcluded=n}get treeCount(){return this.placements.length}get shrubCount(){return this.shrubPlacements.length}buildTreesAndShrubs(){if(this.built)return;this.built=!0;const t=o1(this.renderer);this.variants.push(...t.trees),this.shrubVariants.push(...t.shrubs),this.createPlacements(),this.createMeshSets(),this.group.name="procedural-vegetation",this.update(new S(0,0,0),0,!0)}createPlacements(){const t=Ti(42042),e=[];for(let i=0;i<36;i+=1)if(i<22){const r=t(),o=this.track.curve.getPointAt(r),a=this.track.tangentAt(r),c=new S(-a.z,0,a.x).normalize(),l=t()<.5?-1:1,h=30+t()*88;e.push({x:o.x+c.x*l*h,z:o.z+c.z*l*h,spread:11+t()*24})}else{const r=t()*Math.PI*2,o=150+t()*570;e.push({x:Math.cos(r)*o,z:Math.sin(r)*o,spread:16+t()*30})}let n=0;for(;this.placements.length<2400&&n<5e4;){n+=1;let i=0,r=0;if(this.placements.length<1700){const h=e[Math.floor(t()*e.length)];i=h.x+(t()+t()+t()-1.5)*h.spread*1.5,r=h.z+(t()+t()+t()-1.5)*h.spread*1.5}else{const h=t()*Math.PI*2,u=130+t()*610;i=Math.cos(h)*u,r=Math.sin(h)*u}if(this.track.distanceToTrack(i,r)<16||this.isExcluded(i,r))continue;const o=this.track.groundHeightAt(i,r),a=.72+t()*.82,c=t()*Math.PI*2,l=t()<.43?3+Math.floor(t()*2):Math.floor(t()*3);this.placements.push(this.makePlacement(i,r,o,a,c,l,this.variants[l]))}for(n=0;this.shrubPlacements.length<650&&n<18e3;){n+=1;let i=0,r=0;if(t()<.62){const h=t(),u=this.track.curve.getPointAt(h),f=this.track.tangentAt(h),d=new S(-f.z,0,f.x).normalize(),m=t()<.5?-1:1,v=13+t()*65;i=u.x+d.x*m*v+(t()-.5)*8,r=u.z+d.z*m*v+(t()-.5)*8}else{const h=t()*Math.PI*2,u=80+t()*650;i=Math.cos(h)*u,r=Math.sin(h)*u}if(this.track.distanceToTrack(i,r)<13||this.isExcluded(i,r))continue;const o=this.track.groundHeightAt(i,r),a=.55+t()*.85,c=t()*Math.PI*2,l=Math.floor(t()*this.shrubVariants.length);this.shrubPlacements.push(this.makePlacement(i,r,o,a,c,l,this.shrubVariants[l]))}}makePlacement(t,e,n,i,r,o,a){const c=new S(t,n,e);return{x:t,z:e,ground:n,scale:i,rotation:r,variant:o,nearMatrix:lh(c,r,new S(i,i,i)),farMatrix:lh(c,r,new S(a.width*i,a.height*i,a.width*i))}}createMeshSets(){const t=Math.max(1,this.placements.length),e=Math.max(1,this.shrubPlacements.length);for(const n of this.variants)this.meshSets.push(this.createMeshSet(n,t));for(const n of this.shrubVariants)this.shrubMeshSets.push(this.createMeshSet(n,e))}createMeshSet(t,e){const n=new ti(t.leafGeometry,t.leafMaterial,e),i=new ti(t.branchGeometry,t.branchMaterial,e),r=new ve({map:t.lodTexture,alphaTest:.22,transparent:!1,depthWrite:!0,side:Bt,fog:!0}),o=new ti(this.crossedPlanes,r,e);for(const a of[n,i,o])a.count=0,a.frustumCulled=!1,a.instanceMatrix.setUsage(Sd),this.group.add(a);return n.castShadow=!0,n.receiveShadow=!1,i.castShadow=!0,i.receiveShadow=!0,o.castShadow=!1,o.receiveShadow=!1,{nearLeaves:n,nearBranches:i,far:o}}update(t,e,n=!1){this.built&&(!n&&this.lastCamera.distanceToSquared(t)<16&&e-this.lastElapsed<.25||(this.updateSet(this.placements,this.variants,this.meshSets,t,90),this.updateSet(this.shrubPlacements,this.shrubVariants,this.shrubMeshSets,t,58),this.lastCamera.copy(t),this.lastElapsed=e))}updateSet(t,e,n,i,r){const o=e.map(()=>[]),a=e.map(()=>[]),c=r*r;for(const l of t){const h=l.x-i.x,u=l.z-i.z;h*h+u*u<c?o[l.variant].push(l.nearMatrix):a[l.variant].push(l.farMatrix)}n.forEach((l,h)=>{this.writeInstances(l.nearLeaves,o[h]),this.writeInstances(l.nearBranches,o[h]),this.writeInstances(l.far,a[h])})}writeInstances(t,e){t.count=e.length,e.forEach((n,i)=>t.setMatrixAt(i,n)),t.instanceMatrix.needsUpdate=!0}}function Ic(s){return()=>{s|=0,s=s+1831565813|0;let t=Math.imul(s^s>>>15,1|s);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function c1(s,t,e){const n=new xe;return n.position.copy(s),n.rotation.y=t,n.scale.copy(e),n.updateMatrix(),n.matrix.clone()}function l1(){const s=document.createElement("canvas");s.width=64,s.height=256;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć tekstury pojedynczego źdźbła");const e=t.createLinearGradient(0,0,64,0);e.addColorStop(0,"#aebc96"),e.addColorStop(.42,"#e2e8cd"),e.addColorStop(.58,"#e2e8cd"),e.addColorStop(1,"#aebc96"),t.fillStyle=e,t.fillRect(0,0,64,256);const n=Ic(7721);for(let r=0;r<90;r+=1){const o=n()*64;t.strokeStyle=n()<.5?"rgba(70,88,48,0.10)":"rgba(245,248,218,0.12)",t.lineWidth=.35+n()*.55,t.beginPath(),t.moveTo(o,0),t.lineTo(o+(n()-.5)*2,256),t.stroke()}t.strokeStyle="rgba(70, 88, 48, 0.28)",t.lineWidth=1.2,t.beginPath(),t.moveTo(32,256),t.lineTo(32,0),t.stroke();const i=new le(s);return i.colorSpace=jt,i.anisotropy=8,i}function ea(s,t,e){const n=Ic(e),i=[],r=[],o=[],a=[],c=[],l=[],h=[],u=[],f=[],d=[],m=[],v=[],g=new xt(3233578),p=new xt(10863722),y=new xt(9072709),x=new xt(2044441),_=new xt;for(let b=0;b<s;b+=1){const T=n()*Math.PI*2,C=Math.sqrt(n())*.24,w=Math.cos(T)*C,M=Math.sin(T)*C,L=n()*Math.PI*2;let z=n()<.025?.32+n()*.18:.07+Math.pow(n(),1.35)*.25,k=.002+n()*.004;n()<.1&&(k*=1.25);let H=.05+n()*.16,W=.08+n()*.25;b%4===0&&(z=.025+n()*.055,k=.003+n()*.005,H=.025+n()*.07,W=.05+n()*.18);const q=n()<.08,lt=.78+n()*.3,ft=n(),gt=n()*2-1,Ft=(n()-.5)*2.2,Kt=(n()-.5)*.12,Z=i.length/3;for(let rt=0;rt<=t;rt+=1){const B=rt/t;_.copy(g).lerp(p,ft*.45+B*.48),_.lerp(x,(1-B)*.2),q&&_.lerp(y,.42*B),_.multiplyScalar(lt);for(const G of[-1,0,1])i.push(G*.5,B,0),r.push(0,1,0),c.push(w,-.035,M),l.push(Math.cos(L)*H,-z*W,Math.sin(L)*H),h.push(z),u.push(k),f.push(gt),d.push(Ft),m.push(Kt),o.push(_.r,_.g,_.b),a.push(G<0?0:G>0?1:.5,B)}for(let rt=0;rt<t;rt+=1){const B=Z+rt*3,G=B+3;v.push(B,B+1,G+1,B,G+1,G),v.push(B+1,B+2,G+2,B+1,G+2,G+1)}}const E=new te;return E.setAttribute("position",new ht(i,3)),E.setAttribute("normal",new ht(r,3)),E.setAttribute("aGrassColor",new ht(o,3)),E.setAttribute("uv",new ht(a,2)),E.setAttribute("aRoot",new ht(c,3)),E.setAttribute("aLean",new ht(l,3)),E.setAttribute("aHeight",new ht(h,1)),E.setAttribute("aWidth",new ht(u,1)),E.setAttribute("aFacing",new ht(f,1)),E.setAttribute("aTwist",new ht(d,1)),E.setAttribute("aCurve",new ht(m,1)),E.setIndex(v),E.boundingSphere=new bi(new S(0,.2,0),2),E}function h1(){const s=new ja({color:16777215,map:l1(),alphaTest:0,depthWrite:!0,transparent:!1,vertexColors:!1,side:Bt,emissive:new xt(1515535),emissiveIntensity:.03});return s.onBeforeCompile=t=>{t.uniforms.uTime={value:0},t.vertexShader=`attribute vec3 aRoot;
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
#endif`),s.userData.shader=t},s.customProgramCacheKey=()=>"procedural-grass-player-billboard-v15-lambert",s}class u1{constructor(t,e){D(this,"group",new Ie);D(this,"material",h1());D(this,"nearGeometry",ea(40,2,9101));D(this,"midGeometry",ea(32,1,9151));D(this,"farGeometry",ea(8,1,9201));D(this,"chunks",[]);D(this,"built",!1);D(this,"lastCamera",new S(Number.POSITIVE_INFINITY,0,0));D(this,"lastElapsed",Number.NEGATIVE_INFINITY);D(this,"clumps",0);this.track=t,this.isExcluded=e}get clumpCount(){return this.clumps}build(){if(this.built)return;this.built=!0;const t=Ic(77123),e=32;for(let n=0;n<e;n+=1){const i=[],r=2800+Math.floor(t()*400),o=(d,m,v,g)=>{var w,M;const p=this.track.curve.getPointAt(d),y=this.track.curve.getTangentAt(d).normalize(),x=new S(-y.z,0,y.x).normalize(),_=p.x+x.x*m*v+y.x*g,E=p.z+x.z*m*v+y.z*g;if(this.track.distanceToTrack(_,E)<8.9||this.isExcluded(_,E)&&v>11)return;const T=((M=(w=this.track).sceneryGroundHeightAt)==null?void 0:M.call(w,_,E))??this.track.groundHeightAt(_,E),C=.9+t()*.9;i.push(c1(new S(_,T+.015,E),t()*Math.PI*2,new S(C*(.9+t()*.3),C*(.95+t()*.45),C*(.9+t()*.3))))},a=Math.floor(r*.68);for(let d=0;d<a;d+=1){const m=(n+(d+.5)/a)/e,v=d%2===0?-1:1,g=9.15+t()*5.4,p=(t()-.5)*(this.track.length/e/a)*.65;o(m,v,g,p)}let c=0;for(;i.length<r&&c<r*12;){c+=1;const d=(n+t())/e,m=t()<.5?-1:1,v=t()<.45?9+t()*7:11+Math.pow(t(),2.8)*40,g=(t()-.5)*(this.track.length/e)*.92;o(d,m,v,g)}this.clumps+=i.length;const l=new ti(this.nearGeometry,this.material,Math.max(1,i.length)),h=new ti(this.midGeometry,this.material,Math.max(1,i.length)),u=new ti(this.farGeometry,this.material,Math.max(1,i.length));for(const d of[l,h,u])d.count=i.length,d.frustumCulled=!1,d.receiveShadow=!0,d.castShadow=!1,i.forEach((m,v)=>d.setMatrixAt(v,m)),d.instanceMatrix.needsUpdate=!0,d.visible=!1,this.group.add(d);const f=this.track.curve.getPointAt((n+.5)/e);this.chunks.push({center:f,radius:this.track.length/e*.65+35,matrices:i,near:l,mid:h,far:u})}this.group.name="procedural-grass"}update(t,e,n=!1){var r;if(!this.built)return;const i=this.material.userData.shader;if((r=i==null?void 0:i.uniforms)!=null&&r.uTime&&(i.uniforms.uTime.value=e),!(!n&&this.lastCamera.distanceToSquared(t)<16&&e-this.lastElapsed<.2)){for(const o of this.chunks){const a=o.center.x-t.x,c=o.center.z-t.z,l=Math.hypot(a,c),h=l<40,u=!h&&l<68,f=!h&&!u&&l<245;if(o.near.visible=h,o.mid.visible=u,o.far.visible=f,u){const d=Ot.clamp(1-(l-40)/28*.5,.5,1);o.mid.count=Math.max(1,Math.floor(o.matrices.length*d))}if(f){const d=Ot.clamp(1-(l-68)/177*.68,.3,1);o.far.count=Math.max(1,Math.floor(o.matrices.length*d))}}this.lastCamera.copy(t),this.lastElapsed=e}}}const ze=[151,160,137,91,90,15,131,13,201,95,96,53,194,233,7,225,140,36,103,30,69,142,8,99,37,240,21,10,23,190,6,148,247,120,234,75,0,26,197,62,94,252,219,203,117,35,11,32,57,177,33,88,237,149,56,87,174,20,125,136,171,168,68,175,74,165,71,134,139,48,27,166,77,146,158,231,83,111,229,122,60,211,133,230,220,105,92,41,55,46,245,40,244,102,143,54,65,25,63,161,1,216,80,73,209,76,132,187,208,89,18,169,200,196,135,130,116,188,159,86,164,100,109,198,173,186,3,64,52,217,226,250,124,123,5,202,38,147,118,126,255,82,85,212,207,206,59,227,47,16,58,17,182,189,28,42,223,183,170,213,119,248,152,2,44,154,163,70,221,153,101,155,167,43,172,9,129,22,39,253,19,98,108,110,79,113,224,232,178,185,112,104,218,246,97,228,251,34,242,193,238,210,144,12,191,179,162,241,81,51,145,235,249,14,239,107,49,192,214,31,181,199,106,157,184,84,204,176,115,121,50,45,127,4,150,254,138,236,205,93,222,114,67,29,24,72,243,141,128,195,78,66,215,61,156,180];for(let s=0;s<256;s++)ze[256+s]=ze[s];function na(s){return s*s*s*(s*(s*6-15)+10)}function fi(s,t,e){return t+s*(e-t)}function $n(s,t,e,n){const i=s&15,r=i<8?t:e,o=i<4?e:i==12||i==14?t:n;return((i&1)==0?r:-r)+((i&2)==0?o:-o)}class d1{noise(t,e,n){const i=Math.floor(t),r=Math.floor(e),o=Math.floor(n),a=i&255,c=r&255,l=o&255;t-=i,e-=r,n-=o;const h=t-1,u=e-1,f=n-1,d=na(t),m=na(e),v=na(n),g=ze[a]+c,p=ze[g]+l,y=ze[g+1]+l,x=ze[a+1]+c,_=ze[x]+l,E=ze[x+1]+l;return fi(v,fi(m,fi(d,$n(ze[p],t,e,n),$n(ze[_],h,e,n)),fi(d,$n(ze[y],t,u,n),$n(ze[E],h,u,n))),fi(m,fi(d,$n(ze[p+1],t,e,f),$n(ze[_+1],h,e,f)),fi(d,$n(ze[y+1],t,u,f),$n(ze[E+1],h,u,f))))}}const xn="Góry i horyzont…",_n=60;function wn(s){return Math.max(0,Math.min(1,s))}function $i(s,t,e){const n=wn((s-t)/(e-t));return n*n*(3-2*n)}const f1=new d1;function Dc(s,t,e){return wn(f1.noise(s,t,e)*.5+.5)}function Ji(s,t,e,n=5){let i=0,r=.5,o=1,a=0;for(let c=0;c<n;c+=1)i+=Dc(s*o,t*o,e+c*19)*r,a+=r,r*=.5,o*=2.03;return i/a}function uh(s,t,e,n=6){let i=0,r=.56,o=1,a=1,c=0;for(let l=0;l<n;l+=1){const h=Dc(s*o,t*o,e+l*37),u=1-Math.abs(h*2-1);i+=u*u*r*a,c+=r,a=wn(.25+u*1.15),r*=.5,o*=2.07}return wn(i/c)}function p1(){const s=new Et({vertexColors:!0,roughness:.94,metalness:0,side:Bt});return s.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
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
      `)},s.customProgramCacheKey=()=>"procedural-mountain-detail-v2",s}function m1(s,t,e,n,i,r,o){const a=wn(n/Math.max(1,r.base+r.peak)),c=Ji(t*.025,e*.025,r.seed+80,3),l=Ji(t*.11,e*.11,r.seed+91,2),h=new xt(5203269).lerp(new xt(7897187),c),u=new xt(2901557).lerp(new xt(4610883),c*.65),f=new xt(5265502).lerp(new xt(8225672),c*.72+l*.16),d=new xt(15660280);a<.2?s.copy(h).lerp(u,$i(a,.08,.2)*.65):a<.52?s.copy(u).lerp(f,$i(i,.18,.62)*.82):s.copy(f);const m=$i(i,.24,.62);s.lerp(f,m*(a>.2?.72:.16));const v=.5+.5*Math.sin(n*.32+c*5);s.lerp(new xt(3490638),m*v*.2);const g=.58+c*.12,p=r.snow*$i(a,g,g+.18)*(1-$i(i,.18,.5));s.lerp(d,p*.98),s.lerp(new xt(8557992),wn(r.haze+o*.075))}function g1(s,t,e){const n=Math.hypot(t,e),i=wn((n-s.inner)/Math.max(1,s.outer-s.inner)),r=Math.pow(Math.max(0,Math.sin(Math.PI*i)),.68),o=t+(Ji(t*.003,e*.003,s.seed+4,3)-.5)*150,a=e+(Ji(t*.003,e*.003,s.seed+9,3)-.5)*150,c=Ji(o*.0018,a*.0018,s.seed,4),l=uh(o*.0032,a*.0032,s.seed+17,6),h=uh(o*.009,a*.009,s.seed+23,4),u=Ji(o*.025,a*.025,s.seed+29,3),f=.78+.22*Dc(Math.atan2(e,t)*3.2+s.seed,s.seed,s.seed+44),d=.3+c*1.1,m=Math.max(0,.035+Math.pow(l,1.35)*d+h*.075*(.35+c)+u*.025);return r*f*(s.base+s.peak*m)}function v1(s,t,e,n){return g1(s,t,e)}function x1(){const s=document.createElement("canvas");s.width=128,s.height=256;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć tekstury lasu");t.clearRect(0,0,128,256);let e=991;const n=()=>(e=e*1664525+1013904223>>>0,e/4294967296);t.strokeStyle="#3b3028",t.lineWidth=5,t.beginPath(),t.moveTo(64,255),t.lineTo(64,25),t.stroke();for(let r=0;r<17;r+=1){const o=35+r*12,a=12+r*3.1;for(const c of[-1,1]){t.strokeStyle=r%3===0?"#355239":"#2d4934",t.lineWidth=3+n()*3,t.beginPath(),t.moveTo(64,o+12),t.lineTo(64+c*a,o),t.stroke();for(let l=0;l<9;l+=1){const h=l/8,u=64+c*a*h,f=o+12-12*h;t.strokeStyle=n()>.5?"#42603e":"#294632",t.lineWidth=1.2,t.beginPath(),t.moveTo(u,f),t.lineTo(u+c*(4+n()*7),f-5-n()*7),t.stroke()}}}const i=new le(s);return i.colorSpace=jt,i.anisotropy=4,i.generateMipmaps=!1,i.minFilter=Qe,i}function _1(){const s=[],t=[],e=[],n=[];for(const r of[0,Math.PI/2]){const o=Math.cos(r),a=Math.sin(r),c=s.length/3;for(const[l,h,u,f]of[[-.5,0,0,0],[.5,0,1,0],[-.5,1,0,1],[.5,1,1,1]])s.push(l*o,h,l*a),t.push(0,1,0),e.push(u,f);n.push(c,c+1,c+2,c+1,c+3,c+2)}const i=new te;return i.setAttribute("position",new ht(s,3)),i.setAttribute("normal",new ht(t,3)),i.setAttribute("uv",new ht(e,2)),i.setIndex(n),i}async function y1(s,t,e,n,i,r,o,a){let c=o>>>0;const l=()=>(c=c*1664525+1013904223>>>0,c/4294967296),h=[],u=[],f=new xe;let d=performance.now();for(let v=0;v<3e4&&h.length<4e3;v+=1){v%128===0&&performance.now()-d>=_n&&(await a(xn),d=performance.now());const g=l()*Math.PI*2,p=.08+l()*.66,y=Ot.lerp(t.inner,t.outer,p),x=Math.cos(g)*y,_=Math.sin(g)*y,E=n(x,_,p),b=E/Math.max(1,t.base+t.peak),T=Math.abs(n(x+12,_,p)-E)/12,C=Math.abs(n(x,_+12,p)-E)/12;if(b<.07||b>.43||Math.hypot(T,C)>.72)continue;const w=e.groundHeightAt(x,_),M=7+l()*12;f.position.set(x,w-.5+E,_),f.rotation.set(0,l()*Math.PI*2,0),f.scale.set(M*(.45+l()*.3),M,M*(.45+l()*.3)),f.updateMatrix(),h.push(f.matrix.clone()),u.push(new xt(10466720).lerp(new xt(12636376),t.haze*.5+l()*.05))}if(h.length===0)return;const m=new ti(r,i,h.length);h.forEach((v,g)=>{m.setMatrixAt(g,v),m.setColorAt(g,u[g])}),m.instanceMatrix.needsUpdate=!0,m.instanceColor&&(m.instanceColor.needsUpdate=!0),m.frustumCulled=!1,m.castShadow=!1,m.receiveShadow=!1,s.add(m)}function Jr(s,t,e,n,i){const r=t-1,o=Math.max(0,Math.min(r-1,Math.floor(e))),a=Math.max(0,Math.min(r-1,Math.floor(n))),c=Ot.clamp(e-o,0,1),l=Ot.clamp(n-a,0,1),h=t+1,u=s[a*h+o],f=s[a*h+o+1],d=s[(a+1)*h+o],m=s[(a+1)*h+o+1],v=Ot.lerp(Ot.lerp(u,f,c),Ot.lerp(d,m,c),l),g=((f-u)*(1-l)+(m-d)*l)/i,p=((d-u)*(1-c)+(m-f)*c)/i;return{height:v,gradientX:g,gradientZ:p}}function M1(s,t,e,n,i){const r=t-1,o=Math.max(0,Math.min(r-1,Math.floor(e))),a=Math.max(0,Math.min(r-1,Math.floor(n))),c=Ot.clamp(e-o,0,1),l=Ot.clamp(n-a,0,1),h=t+1;s[a*h+o]+=i*(1-c)*(1-l),s[a*h+o+1]+=i*c*(1-l),s[(a+1)*h+o]+=i*(1-c)*l,s[(a+1)*h+o+1]+=i*c*l}function*S1(s,t,e,n,i,r=0,o=3){let a=i>>>0;const c=()=>(a=a*1664525+1013904223>>>0,a/4294967296),l=o,h=[];let u=0;for(let m=-l;m<=l;m+=1)for(let v=-l;v<=l;v+=1){const g=Math.hypot(v,m);if(g>l)continue;const p=1-g/l;h.push({x:v,z:m,weight:p}),u+=p}h.forEach(m=>{m.weight/=u});const f=t-2;let d=performance.now();for(let m=0;m<n;m+=1){let v=2+c()*(f-4),g=2+c()*(f-4);for(let b=0;b<24;b+=1){const T=2+c()*(f-4),C=2+c()*(f-4);if(v=T,g=C,Jr(s,t,v,g,e).height>=r)break}let p=c()*2-1,y=c()*2-1,x=1,_=1,E=0;for(let b=0;b<32;b+=1){const T=Jr(s,t,v,g,e);p=p*.08-T.gradientX*.92,y=y*.08-T.gradientZ*.92;const C=Math.hypot(p,y);if(C<1e-5)break;p/=C,y/=C;const w=v+p,M=g+y;if(w<1||w>f-1||M<1||M>f-1)break;const U=Jr(s,t,w,M,e).height-T.height,z=Math.max(-U,e*.012)*x*_*5;if(E>z||U>0){const k=U>0?Math.min(U,E):(E-z)*.28;E-=k,M1(s,t,v,g,k)}else{const k=Math.min((z-E)*.32,Math.max(0,-U)*.5);let H=k;for(const W of h){const J=Math.round(v)+W.x,q=Math.round(g)+W.z;if(J<0||J>t||q<0||q>t)continue;const lt=q*(t+1)+J,ft=Math.min(s[lt],k*W.weight);s[lt]-=ft,H-=ft,E+=ft}H>0&&(E+=H*.15)}if(x=Math.sqrt(Math.max(.01,x*x+U*3.5)),_*=.985,v=w,g=M,_<.01)break}m%128===127&&performance.now()-d>=_n&&(yield,d=performance.now())}for(let m=0;m<s.length;m+=1)s[m]=Math.max(0,s[m]),m%4096===4095&&performance.now()-d>=_n&&(yield,d=performance.now())}async function w1(s,t,e,n,i,r,o,a){const c=S1(s,t,e,n,i,r,o);let l=c.next();for(;!l.done;)await a(xn),l=c.next()}async function b1(s,t){const e=s.getAttribute("position"),n=s.getIndex();if(!n){s.computeVertexNormals();return}const i=new Ye(new Float32Array(e.count*3),3);s.setAttribute("normal",i);const r=new S,o=new S,a=new S,c=new S,l=new S,h=new S,u=new S,f=new S;let d=performance.now();for(let v=0;v<n.count;v+=3){const g=n.getX(v),p=n.getX(v+1),y=n.getX(v+2);r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,p),a.fromBufferAttribute(e,y),u.subVectors(a,o),f.subVectors(r,o),u.cross(f),c.fromBufferAttribute(i,g),l.fromBufferAttribute(i,p),h.fromBufferAttribute(i,y),c.add(u),l.add(u),h.add(u),i.setXYZ(g,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z),i.setXYZ(y,h.x,h.y,h.z),v%6144===6141&&performance.now()-d>=_n&&(await t(xn),d=performance.now())}const m=new S;for(let v=0;v<i.count;v+=1)m.fromBufferAttribute(i,v),m.normalize(),i.setXYZ(v,m.x,m.y,m.z),v%2048===2047&&performance.now()-d>=_n&&(await t(xn),d=performance.now());i.needsUpdate=!0}async function T1(s,t){const e=[{inner:780,outer:1120,base:4,peak:48,seed:2.2,snow:0,haze:.04},{inner:1050,outer:1700,base:25,peak:310,seed:5.7,snow:.62,haze:.1},{inner:1600,outer:2300,base:35,peak:390,seed:9.1,snow:.92,haze:.2}],n=512,i=5200,r=i/n,o=n+1,a=new Float32Array(o*o);let c=performance.now();for(let b=0;b<=n;b+=1){const T=(b/n-.5)*i;for(let C=0;C<=n;C+=1){const w=(C/n-.5)*i,M=Math.hypot(w,T);let L=0;for(const U of e){const z=(M-U.inner)/(U.outer-U.inner);z<=0||z>=1||(L=Math.max(L,v1(U,w,T)))}a[b*o+C]=L}b%4===3&&performance.now()-c>=_n&&(await t(xn),c=performance.now())}await w1(a,n,r,8e4,1201,8,2,t),c=performance.now();for(let b=0;b<=n;b+=1){const T=(b/n-.5)*i;for(let C=0;C<=n;C+=1){const w=(C/n-.5)*i,M=b*o+C,L=Math.hypot(w,T),U=i/2-Math.max(Math.abs(w),Math.abs(T));a[M]=L<760?0:a[M]*$i(U,0,250)}b%4===3&&performance.now()-c>=_n&&(await t(xn),c=performance.now())}const l=(b,T)=>Jr(a,n,(b/i+.5)*n,(T/i+.5)*n,r).height,h=[],u=[],f=[],d=[];c=performance.now();for(let b=0;b<=n;b+=1){const T=(b/n-.5)*i;for(let C=0;C<=n;C+=1){const w=(C/n-.5)*i,M=a[b*o+C];h.push(w,s.groundHeightAt(w,T)-.8+M,T),d.push(M),u.push(w/90,T/90)}b%4===3&&performance.now()-c>=_n&&(await t(xn),c=performance.now())}c=performance.now();for(let b=0;b<n;b+=1){const T=(b/n-.5)*i;for(let C=0;C<n;C+=1){const w=(C/n-.5)*i;if(Math.hypot(w+r*.5,T+r*.5)<760)continue;const M=b*o+C,L=M+1,U=M+o,z=U+1;f.push(M,U,L,L,U,z)}b%8===7&&performance.now()-c>=_n&&(await t(xn),c=performance.now())}const m=new te;m.setAttribute("position",new ht(h,3)),m.setAttribute("uv",new ht(u,2)),m.setIndex(f),await b1(m,t);const v=m.getAttribute("normal"),g=[],p=[],y=[],x=[],_=new xt;c=performance.now();for(let b=0;b<h.length/3;b+=1){const T=h[b*3],C=h[b*3+2],w=Math.hypot(T,C);let M=e[0];for(const k of e)w>=k.inner&&(M=k);const L=wn((w-M.inner)/(M.outer-M.inner)),U=1-wn(v.getY(b)),z=wn(d[b]/Math.max(1,M.base+M.peak));m1(_,T,C,d[b],U,M,L),g.push(_.r,_.g,_.b),p.push(z),y.push(U),x.push(M.snow),b%1024===1023&&performance.now()-c>=_n&&(await t(xn),c=performance.now())}m.setAttribute("color",new ht(g,3)),m.setAttribute("mountainElevation",new ht(p,1)),m.setAttribute("mountainSlope",new ht(y,1)),m.setAttribute("mountainSnow",new ht(x,1)),m.computeBoundingSphere();const E=new st(m,p1());return E.receiveShadow=!1,E.frustumCulled=!1,E.name="procedural-eroded-mountain-terrain",{mesh:E,heightAt:l,ranges:e}}class E1{constructor(t){D(this,"group",new Ie);this.ground=t}async build(t){if(this.group.children.length>0)return;await t(xn);const e=await T1(this.ground,t);this.group.add(e.mesh);const n=new ve({map:x1(),alphaTest:.08,side:Bt,color:16777215,fog:!0}),i=_1();for(const[r,o]of e.ranges.entries())await y1(this.group,o,this.ground,(a,c)=>e.heightAt(a,c),n,i,4100+r*97,t);this.group.name="procedural-mountains"}}const Jt=16,Nn=.03,fn=.04,Yi=1440,dh=1600,je=520,A1=2400,C1=1,R1=[[305.15,95.57],[302.76,20.25],[302.4,-64.8],[302.4,-151.2],[226.8,-226.8],[118.8,-183.6],[0,0],[-54,75.6],[-111.93,139.9],[-180.14,143.77],[-241.53,167.96],[-313.2,118.8],[-324,32.4],[-280.8,-43.2],[-313.2,-129.6],[-226.8,-183.6],[-151.2,-97.2],[-69.13,-110.03],[0,0],[64.8,97.2],[140.4,172.8],[211.53,148.67],[267.92,171.21],[309.05,134.32]],P1=6,Cs=18;function Br(s){return(s%1+1)%1}function L1(s){return Math.atan2(Math.sin(s),Math.cos(s))}function ii(s){return()=>{s|=0,s=s+1831565813|0;let t=Math.imul(s^s>>>15,1|s);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Zi(s,t=0,e=new S(1,1,1),n=0,i=0){const r=new xe;return r.position.copy(s),r.rotation.order="YXZ",r.rotation.y=t,r.rotation.x=n,r.rotation.z=i,r.scale.copy(e),r.updateMatrix(),r.matrix.clone()}function Zn(s,t,e=0,n=0,i=new S(1,1,1)){const r=new S(-t.z,0,t.x).normalize(),o=s.clone().addScaledVector(r,e);return o.y+=n,Zi(o,Math.atan2(t.x,t.z),i,-Math.asin(Ot.clamp(t.y,-1,1)))}function ia(){const s=document.createElement("canvas");s.width=256,s.height=256;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć tekstury betonu");t.fillStyle="#a2a7a8",t.fillRect(0,0,256,256);const e=ii(377);for(let i=0;i<12e3;i+=1){const r=Math.floor(125+e()*75);t.fillStyle=`rgba(${r}, ${r+2}, ${r+3}, ${.08+e()*.18})`,t.fillRect(Math.floor(e()*256),Math.floor(e()*256),1+(i%7===0?1:0),1)}for(let i=0;i<24;i+=1)t.fillStyle=`rgba(120, 120, 120, ${.025+e()*.04})`,t.beginPath(),t.ellipse(e()*256,e()*256,5+e()*25,3+e()*14,e()*Math.PI,0,Math.PI*2),t.fill();const n=new le(s);return n.wrapS=_e,n.wrapT=_e,n.anisotropy=4,n.colorSpace=jt,n}function I1(){const s=document.createElement("canvas");s.width=512,s.height=512;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć tekstury asfaltu");t.fillStyle="#55585c",t.fillRect(0,0,512,512);const e=ii(917);t.fillStyle="rgba(35, 38, 40, 0.075)",t.fillRect(92,0,62,512),t.fillRect(350,0,62,512),t.fillStyle="rgba(135, 139, 141, 0.045)",t.fillRect(170,0,18,512),t.fillRect(320,0,18,512);for(let i=0;i<42;i+=1){const r=e()>.52;t.fillStyle=r?`rgba(155, 158, 158, ${.025+e()*.055})`:`rgba(42, 44, 46, ${.025+e()*.055})`,t.beginPath(),t.ellipse(e()*512,e()*512,12+e()*75,8+e()*45,e()*Math.PI,0,Math.PI*2),t.fill()}for(let i=0;i<24e3;i+=1){const r=Math.floor(52+e()*82);t.fillStyle=`rgba(${r}, ${r}, ${r+2}, ${.24+e()*.32})`;const o=e()>.965?2:1;t.fillRect(Math.floor(e()*512),Math.floor(e()*512),o,o)}t.strokeStyle="rgba(35, 38, 42, 0.07)",t.lineWidth=1;for(let i=0;i<22;i+=1){const r=e()*512,o=e()*512;t.beginPath(),t.moveTo(r,o),t.lineTo(r+(e()-.5)*24,o+(e()-.5)*24),t.stroke()}const n=new le(s);return n.wrapS=_e,n.wrapT=_e,n.anisotropy=8,n.repeat.set(1,1),n.colorSpace=jt,n}function fh(){const s=document.createElement("canvas");s.width=256,s.height=256;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć tekstury zużycia asfaltu");t.clearRect(0,0,256,256);const e=ii(451);for(let i=0;i<38;i+=1)t.fillStyle=`rgba(24, 27, 29, ${.08+e()*.18})`,t.beginPath(),t.ellipse(e()*256,e()*256,5+e()*35,3+e()*18,e()*Math.PI,0,Math.PI*2),t.fill();t.lineCap="round";for(let i=0;i<100;i+=1){const r=e()*256,o=e()*256;t.strokeStyle=`rgba(18, 21, 23, ${.08+e()*.2})`,t.lineWidth=.5+e()*2.2,t.beginPath(),t.moveTo(r,o),t.lineTo(r+(e()-.5)*8,o+12+e()*65),t.stroke()}const n=new le(s);return n.wrapS=_e,n.wrapT=_e,n.colorSpace=jt,n}function D1(){const s=document.createElement("canvas");s.width=512,s.height=512;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć tekstury terenu");t.fillStyle="#71805c",t.fillRect(0,0,512,512);const e=ii(1729);for(let i=0;i<52e3;i+=1){const r=Math.floor(82+e()*92),o=r-10+Math.floor(e()*12),a=r+Math.floor(e()*12),c=r-22+Math.floor(e()*8);t.fillStyle=`rgba(${o}, ${a}, ${c}, ${.15+e()*.25})`;const l=e()>.95?2:1;t.fillRect(Math.floor(e()*512),Math.floor(e()*512),l,l+1)}for(let i=0;i<180;i+=1){const r=e()>.68;t.fillStyle=r?`rgba(145, 128, 86, ${.035+e()*.075})`:`rgba(${48+Math.floor(e()*24)}, 91, ${39+Math.floor(e()*20)}, ${.035+e()*.065})`,t.beginPath(),t.ellipse(e()*512,e()*512,8+e()*54,4+e()*30,e()*Math.PI,0,Math.PI*2),t.fill()}t.lineCap="round";for(let i=0;i<12e3;i+=1){const r=e()*512,o=e()*512;t.strokeStyle=`rgba(${54+Math.floor(e()*42)}, ${91+Math.floor(e()*38)}, ${38+Math.floor(e()*28)}, ${.25+e()*.3})`,t.lineWidth=.6+e()*.8,t.beginPath(),t.moveTo(r,o),t.lineTo(r+(e()-.5)*4,o-2-e()*5),t.stroke()}const n=new le(s);return n.wrapS=_e,n.wrapT=_e,n.anisotropy=16,n.colorSpace=jt,n}function U1(){const s=document.createElement("canvas");s.width=256,s.height=256;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć tekstury żwiru");t.fillStyle="#a79f8e",t.fillRect(0,0,256,256);const e=ii(611);for(let i=0;i<6500;i+=1){const r=Math.floor(105+e()*105);t.fillStyle=`rgba(${r}, ${r-5}, ${r-14}, ${.25+e()*.35})`;const o=1+(i%4===0?1:0);t.fillRect(Math.floor(e()*256),Math.floor(e()*256),o,o)}const n=new le(s);return n.wrapS=_e,n.wrapT=_e,n.colorSpace=jt,n}function N1(){const s=document.createElement("canvas");s.width=1024,s.height=128;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć banera startowego");t.fillStyle="#172554",t.fillRect(0,0,1024,128),t.strokeStyle="#f59e0b",t.lineWidth=10,t.strokeRect(5,5,1014,118),t.fillStyle="#f8fafc",t.font="bold 72px sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText("START  •  META",512,67);const e=new le(s);return e.colorSpace=jt,e}function z1(){const s=document.createElement("canvas");s.width=1024,s.height=128;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć tablicy pit lane");t.fillStyle="#162b46",t.fillRect(0,0,1024,128),t.fillStyle="#f4b942",t.fillRect(0,0,1024,10),t.fillRect(0,118,1024,10),t.fillStyle="#f8fafc";const e="PIT LANE  •  RACE CONTROL",n=s.width-48;t.font="bold 58px sans-serif";const i=t.measureText(e).width;i>n&&(t.font=`bold ${Math.floor(58*n/i)}px sans-serif`),t.textAlign="center",t.textBaseline="middle",t.fillText(e,s.width/2,66,n);const r=new le(s);return r.colorSpace=jt,r}function F1(){const s=document.createElement("canvas");s.width=256,s.height=128;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć znaku zakrętu");t.fillStyle="#075985",t.fillRect(0,0,256,128),t.strokeStyle="#f8fafc",t.lineWidth=18,t.lineCap="round";for(const n of[58,128,198])t.beginPath(),t.moveTo(n-22,25),t.lineTo(n+12,64),t.lineTo(n-22,103),t.stroke();const e=new le(s);return e.colorSpace=jt,e}function kr(s,t,e){const n=Math.sin(s*127.1+t*311.7+e*17.17)*43758.5453123;return n-Math.floor(n)}function Uu(s,t,e){const n=Math.floor(s),i=Math.floor(t),r=s-n,o=t-i,a=r*r*(3-2*r),c=o*o*(3-2*o),l=kr(n,i,e),h=kr(n+1,i,e),u=kr(n,i+1,e),f=kr(n+1,i+1,e);return Ot.lerp(Ot.lerp(l,h,a),Ot.lerp(u,f,a),c)}function sa(s,t,e){let n=0,i=.5,r=1,o=0;for(let a=0;a<5;a+=1)n+=Uu(s*r,t*r,e+a*13)*i,o+=i,i*=.5,r*=2.03;return n/o}function O1(){const s=document.createElement("canvas");s.width=512,s.height=512;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć tekstury skały");t.fillStyle="#dedede",t.fillRect(0,0,512,512);const e=ii(733);for(let i=0;i<18e3;i+=1){const r=Math.floor(145+e()*95);t.fillStyle=`rgba(${r}, ${r}, ${r}, ${.08+e()*.18})`;const o=e()>.94?3:1;t.fillRect(Math.floor(e()*512),Math.floor(e()*512),o,o+1)}t.lineCap="round";for(let i=0;i<90;i+=1){const r=e()*512,o=e()*512;t.strokeStyle=`rgba(70, 70, 70, ${.04+e()*.08})`,t.lineWidth=.5+e()*1.5,t.beginPath(),t.moveTo(r,o),t.lineTo(r+(e()-.5)*35,o+10+e()*45),t.stroke()}const n=new le(s);return n.wrapS=_e,n.wrapT=_e,n.anisotropy=8,n.colorSpace=jt,n}class B1{constructor(t,e){D(this,"curve");D(this,"length");D(this,"group",new Ie);D(this,"overpass",{highU:0,lowU:0,verticalClearance:0});D(this,"samples",[]);D(this,"distanceGrid",new Map);D(this,"distanceCellSize",64);D(this,"lowSamples",[]);D(this,"elevatedSamples",[]);D(this,"exclusionZones",[]);D(this,"cornerSigns",[]);D(this,"vegetation",null);D(this,"grass",null);D(this,"innerGroundGeometry",null);this.scene=t,this.renderer=e;const n=R1.map(([i,r],o)=>{let a=.22+.12*Math.sin(o*1.7);return o===P1&&(a=.22),o===Cs&&(a=9.5),(o===Cs-1||o===Cs+1)&&(a=5.4),(o===Cs-2||o===Cs+2)&&(a=.65),new S(i,a,r)});this.curve=new bc(n,!0,"centripetal"),this.curve.arcLengthDivisions=6e3,this.length=this.curve.getLength();for(let i=0;i<dh;i+=1){const r=this.curve.getPointAt(i/dh);this.samples.push(r),r.y<C1?this.lowSamples.push(r):this.elevatedSamples.push(r)}for(const i of this.samples){const r=`${Math.floor(i.x/this.distanceCellSize)},${Math.floor(i.z/this.distanceCellSize)}`,o=this.distanceGrid.get(r);o?o.push(i):this.distanceGrid.set(r,[i])}this.findOverpass()}async build(t){await t("Teren i podłoże…"),this.buildGround(),await t("Nawierzchnia asfaltu…"),this.buildRoad(),await t("Krawężniki i pobocza…"),this.buildRoadSides(),await t("Szczegóły toru…"),this.buildTrackDetails(),await t("Zabudowa i znaki…"),this.buildLandmarks(),await t("Podpory mostu…"),this.buildBridgeSupports(),await this.buildScenery(t),this.scene.add(this.group)}positionAt(t,e=0,n=0){const i=Br(t),r=this.curve.getPointAt(i),o=this.curve.getTangentAt(i).normalize(),a=new S(-o.z,0,o.x).normalize();return r.addScaledVector(a,e),r.y+=n,r}tangentAt(t){return this.curve.getTangentAt(Br(t)).normalize()}groundHeightAt(t,e){return this.terrainHeightAt(t,e)}sceneryGroundHeightAt(t,e){const n=this.innerGroundGeometry;if(!n)return this.terrainHeightAt(t,e);const i=n.getAttribute("position"),r=220,o=1600,a=Ot.clamp((t/o+.5)*r,0,r-1e-5),c=Ot.clamp((e/o+.5)*r,0,r-1e-5),l=Math.floor(a),h=Math.floor(c),u=a-l,f=c-h,d=r+1,m=h*d+l,v=m+1,g=m+d,p=g+1,y=i.getY(m),x=i.getY(v),_=i.getY(g),E=i.getY(p);return u+f<=1?y+u*(x-y)+f*(_-y):(1-f)*x+(1-u)*_+(u+f-1)*E}roadSurfaceHeightAt(t,e,n=Number.POSITIVE_INFINITY){let i=Number.POSITIVE_INFINITY,r=null;for(const o of this.samples){if(o.y>n+.35)continue;const a=o.x-t,c=o.z-e,l=a*a+c*c;l<i&&l<=(Jt/2)**2&&(i=l,r=o.y+Nn)}return r}deltaU(t,e){let n=t-e;return n>.5&&(n-=1),n<-.5&&(n+=1),n}updateVegetation(t,e){var n,i;(n=this.vegetation)==null||n.update(t,e),(i=this.grass)==null||i.update(t,e)}updateSignOcclusion(t,e){const n=new S().subVectors(e,t),i=n.lengthSq();if(i<.001)return;const r=new S,o=new S;for(const a of this.cornerSigns){r.subVectors(a.center,t);const c=r.dot(n)/i;if(c<=0||c>=1){a.group.visible=!0;continue}o.copy(t).addScaledVector(n,c),a.group.visible=o.distanceTo(a.center)>1.8}}findOverpass(){const t=this.samples.map((o,a)=>({point:o,u:a/this.samples.length})).filter(({point:o})=>Math.hypot(o.x,o.z)<15);let e=Number.POSITIVE_INFINITY,n=0,i=0,r=0;for(let o=0;o<t.length;o+=1)for(let a=o+1;a<t.length;a+=1){const c=t[o],l=t[a];if(Math.abs(this.deltaU(c.u,l.u))<.1)continue;const h=Math.abs(c.point.y-l.point.y);if(h<4)continue;const u=Math.hypot(c.point.x-l.point.x,c.point.z-l.point.z);u<e&&(e=u,n=c.point.y>l.point.y?c.u:l.u,i=c.point.y>l.point.y?l.u:c.u,r=h)}r>0&&(this.overpass.highU=n,this.overpass.lowU=i,this.overpass.verticalClearance=r)}naturalTerrainHeightAt(t,e){const n=Math.sin(t*.011+e*.007)*3.6+Math.cos(e*.017-t*.005)*2.1+Math.sin((t+e)*.027)*.72,i=Math.sin(t*.0032+e*.0021)*5.4+Math.cos(e*.0027-t*.0018)*3.2,r=Math.sin(t*.21+e*.17)*.28+Math.cos(t*.31-e*.27)*.16+Math.sin(t*.083+e*.061)*.1;return-.32+n+i+r}terrainHeightAt(t,e){const n=this.naturalTerrainHeightAt(t,e);let i=Number.POSITIVE_INFINITY,r=0;for(const f of this.lowSamples){const d=f.x-t,m=f.z-e,v=d*d+m*m;v<i&&(i=v,r=f.y)}const o=Math.sqrt(i),a=Jt/2+3;let c=n;if(o<=a+45){const f=Ot.clamp((o-a)/45,0,1);c=Ot.lerp(r-.2,n,f)}let l=Number.POSITIVE_INFINITY,h=0;for(const f of this.elevatedSamples){const d=f.x-t,m=f.z-e,v=d*d+m*m;v<l&&(l=v,h=f.y)}const u=Math.sqrt(l);if(u<=a+45){const f=Ot.clamp((u-a)/45,0,1),d=h-2.8;c=Math.min(c,Ot.lerp(d,n,f))}return c}distanceToTrack(t,e){const n=Math.floor(t/this.distanceCellSize),i=Math.floor(e/this.distanceCellSize);let r=Number.POSITIVE_INFINITY;for(let o=-1;o<=1;o+=1)for(let a=-1;a<=1;a+=1){const c=this.distanceGrid.get(`${n+o},${i+a}`);if(c)for(const l of c){const h=l.x-t,u=l.z-e;r=Math.min(r,h*h+u*u)}}if(r<this.distanceCellSize*this.distanceCellSize)return Math.sqrt(r);for(const o of this.samples){const a=o.x-t,c=o.z-e;r=Math.min(r,a*a+c*c)}return Math.sqrt(r)}curvatureAt(t){const e=this.tangentAt(t-.002),n=this.tangentAt(t+.002),i=Math.atan2(e.x,e.z),r=Math.atan2(n.x,n.z);return Math.abs(L1(r-i))}buildGround(){const t=D1(),e=new ja({vertexColors:!0,map:t,bumpMap:t,bumpScale:.16,side:Bt});e.onBeforeCompile=E=>{E.vertexShader=`varying vec3 vGroundWorld;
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
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.10, 1.02, 0.80), dryPatch * 0.22);`)},e.customProgramCacheKey=()=>"procedural-ground-detail-v1";const n=new xt,i=(E,b,T)=>{const C=Math.sin(b*.031)+Math.cos(T*.043)+Math.sin((b+T)*.017),w=Math.sin(b*.11+T*.07)*Math.cos(T*.09-b*.04),M=Math.sin(b*.37+T*.29)*Math.cos(T*.41-b*.23),L=Math.sin(b*1.17+T*.83)*Math.cos(T*1.31-b*.97),U=.88+C*.045+w*.035+M*.025+L*.012;n.setRGB(Ot.clamp(U*(.96+w*.04),.65,1),Ot.clamp(U*(1.02-w*.03),.65,1),Ot.clamp(U*(.9-w*.02),.65,1)),E.push(n.r,n.g,n.b)},r=220,o=1600,a=[],c=[],l=[],h=[];for(let E=0;E<=r;E+=1){const b=(E/r-.5)*o;for(let T=0;T<=r;T+=1){const C=(T/r-.5)*o;a.push(C,this.terrainHeightAt(C,b),b),c.push(C/5,b/5),i(l,C,b)}}for(let E=0;E<r;E+=1)for(let b=0;b<r;b+=1){const T=E*(r+1)+b,C=T+1,w=T+r+1,M=w+1;h.push(T,w,C,C,w,M)}const u=new te;u.setAttribute("position",new ht(a,3)),u.setAttribute("uv",new ht(c,2)),u.setAttribute("color",new ht(l,3)),u.setIndex(h),u.computeVertexNormals(),this.innerGroundGeometry=u;const f=new st(u,e);f.receiveShadow=!0,this.group.add(f);const d=48,m=192,v=[],g=[],p=[],y=[];for(let E=0;E<=d;E+=1){const b=760+E/d*(A1-760);for(let T=0;T<m;T+=1){const C=T/m*Math.PI*2,w=Math.cos(C)*b,M=Math.sin(C)*b;v.push(w,this.terrainHeightAt(w,M)-.04,M),g.push(w/5,M/5),i(p,w,M)}}for(let E=0;E<d;E+=1)for(let b=0;b<m;b+=1){const T=(b+1)%m,C=E*m+b,w=E*m+T,M=(E+1)*m+b,L=(E+1)*m+T;y.push(C,w,M,w,L,M)}const x=new te;x.setAttribute("position",new ht(v,3)),x.setAttribute("uv",new ht(g,2)),x.setAttribute("color",new ht(p,3)),x.setIndex(y),x.computeVertexNormals();const _=new st(x,e);_.receiveShadow=!0,this.group.add(_)}buildRibbon(t,e,n,i,r=!1){const o=[],a=[],c=[];for(let u=0;u<=Yi;u+=1){const f=u/Yi,d=this.curve.getPointAt(f),m=this.curve.getTangentAt(f).normalize(),v=new S(-m.z,0,m.x).normalize(),g=d.clone().addScaledVector(v,t),p=g.clone().addScaledVector(v,e/2),y=g.clone().addScaledVector(v,-e/2);o.push(p.x,p.y+n,p.z,y.x,y.y+n,y.z);const x=f*this.length/7;if(a.push(0,x,1,x),u<Yi){const _=u*2,E=_+1,b=_+2,T=_+3;c.push(_,b,E,E,b,T)}}const l=new te;l.setAttribute("position",new ht(o,3)),l.setAttribute("uv",new ht(a,2)),l.setIndex(c),l.computeVertexNormals();const h=new st(l,i);return h.receiveShadow=!0,h.castShadow=r,this.group.add(h),h}buildRibbonPatch(t,e,n,i,r,o){const c=[],l=[],h=[];for(let d=0;d<=18;d+=1){const m=Ot.lerp(t,e,d/18),v=this.curve.getPointAt(Br(m)),g=this.tangentAt(m),p=new S(-g.z,0,g.x).normalize(),y=v.clone().addScaledVector(p,n),x=y.clone().addScaledVector(p,i/2),_=y.clone().addScaledVector(p,-i/2);if(c.push(x.x,x.y+r,x.z,_.x,_.y+r,_.z),l.push(0,d/18*3,1,d/18*3),d<18){const E=d*2;h.push(E,E+2,E+1,E+1,E+2,E+3)}}const u=new te;u.setAttribute("position",new ht(c,3)),u.setAttribute("uv",new ht(l,2)),u.setIndex(h),u.computeVertexNormals();const f=new st(u,o);f.receiveShadow=!0,this.group.add(f)}buildRoad(){const t=I1(),e=new Et({color:13158600,map:t,bumpMap:t,bumpScale:.018,roughness:.88,metalness:.02});this.buildRibbon(0,Jt,Nn,e,!0);const n=new Et({color:15265264,roughness:.72});this.buildRibbon(Jt/2-.28,.16,.055,n),this.buildRibbon(-Jt/2+.28,.16,.055,n);const i=ia(),r=new Et({color:10134184,map:i,bumpMap:i,bumpScale:.025,emissive:4936796,emissiveIntensity:.32,roughness:.92,side:Bt});this.buildRibbon(0,Jt+.5,-.42,r,!0);const o=new Et({color:9147031,map:i,bumpMap:i,bumpScale:.02,roughness:.9,side:Bt});this.buildRibbon(-4,.35,-.5,o,!0),this.buildRibbon(4,.35,-.5,o,!0)}buildRoadSides(){const t=new Et({color:5857642,roughness:.9,side:Bt});for(const e of[-1,1]){const n=[],i=[];for(let a=0;a<=Yi;a+=1){const c=a/Yi,l=this.curve.getPointAt(c),h=this.curve.getTangentAt(c).normalize(),u=new S(-h.z,0,h.x).normalize(),f=l.clone().addScaledVector(u,e*(Jt/2+.05)),d=this.terrainHeightAt(f.x,f.z),v=l.y-d>1.1?f.y-.58:Math.min(f.y-.08,d+.02);if(n.push(f.x,f.y+.02,f.z,f.x,v,f.z),a<Yi){const g=a*2;i.push(g,g+1,g+2,g+1,g+3,g+2)}}const r=new te;r.setAttribute("position",new ht(n,3)),r.setIndex(i),r.computeVertexNormals();const o=new st(r,t);o.receiveShadow=!0,o.castShadow=!0,this.group.add(o)}this.buildBridgeRailings()}addInstanced(t,e,n,i=!0){if(n.length===0)return;const r=new ti(t,e,n.length);n.forEach((o,a)=>r.setMatrixAt(a,o)),r.instanceMatrix.needsUpdate=!0,r.castShadow=i,r.receiveShadow=!0,r.computeBoundingSphere(),this.group.add(r)}buildRunoff(){const t=new Et({map:U1(),roughness:1,side:Bt}),e=new Et({color:8750721,roughness:.95,side:Bt});[.07,.16,.31,.43,.57,.68,.82,.93].forEach((i,r)=>{if(this.curvatureAt(i)<.025||this.curve.getPointAt(i).y>1)return;this.tangentAt(i);const a=this.tangentAt(i-.003),c=this.tangentAt(i+.003),h=a.x*c.z-a.z*c.x>0?1:-1,u=13/this.length;this.buildRunoffPatch(i-u,i+u,h,r%3===0?e:t)})}buildTrackDetails(){this.buildCurbs(),this.buildRoadWear(),this.buildRunoff(),this.buildStartLine(),this.buildStartGate(),this.buildCornerSigns()}buildRunoffPatch(t,e,n,i){const a=[],c=[],l=[];for(let f=0;f<=28;f+=1){const d=f/28,m=Ot.lerp(t,e,d),v=this.curve.getPointAt(Br(m)),g=this.tangentAt(m),p=new S(-g.z,0,g.x).normalize(),y=Math.pow(Math.sin(Math.PI*d),.55),x=Uu(d*8,n*3.7,81)-.5,_=n*(Jt/2+.16),E=n*(Jt/2+.16+y*(5.2+x*2.4));for(let b=0;b<=4;b+=1){const T=b/4,C=Ot.lerp(_,E,T),w=v.x+p.x*C,M=v.z+p.z*C,L=this.terrainHeightAt(w,M),U=Ot.lerp(v.y+.012,L+.025,T*y);a.push(w,U,M),c.push(T,d*3)}if(f<28){const b=f*5,T=b+4+1;for(let C=0;C<4;C+=1)l.push(b+C,T+C,b+C+1,b+C+1,T+C,T+C+1)}}const h=new te;h.setAttribute("position",new ht(a,3)),h.setAttribute("uv",new ht(c,2)),h.setIndex(l),h.computeVertexNormals();const u=new st(h,i);u.receiveShadow=!0,this.group.add(u)}buildRoadWear(){const t=new ve({map:fh(),transparent:!0,opacity:.48,depthWrite:!1,side:Bt});[.055,.145,.275,.395,.515,.635,.765,.885].forEach((i,r)=>{const o=(5+r%3*5)/this.length;this.buildRibbonPatch(i-o,i+o,0,Jt-1.1,Nn+.009,t)});const n=new ve({map:fh(),transparent:!0,opacity:.32,depthWrite:!1,side:Bt});for(const i of[.075,.29,.55,.79])for(let r=0;r<3;r+=1){const o=i+r*.0012;this.buildRibbonPatch(o-35e-5,o+35e-5,0,Jt-1.4,Nn+.012,n)}}buildCurbs(){const t=[],e=[],n=[],i=Array.from({length:je},(u,f)=>this.curvatureAt((f+.5)/je)>=.018),r=new Array(je+1).fill(0),o=i.findIndex(u=>!u);if(o<0)r.fill(1);else{const u=Array.from({length:je},(m,v)=>(o+1+v)%je),f=u.map(m=>i[m]);let d=0;for(;d<je;){for(;d<je&&!f[d];)d+=1;if(d>=je)break;const m=d;for(;d<je&&f[d];)d+=1;const g=d-1-m+1;if(g===1){r[u[m]]=1,r[u[m+1]]=1;continue}const p=Math.min(3,Math.max(1,Math.floor(g/2)));for(let y=0;y<=g;y+=1){const x=Math.min(y,g-y),_=Ot.clamp(x/p,0,1);r[u[m+y]]=_*_*(3-2*_)}}}r[je]=r[0];for(const u of[-1,1]){const f=t.length/3;for(let d=0;d<=je;d+=1){const m=d/je,v=this.curve.getPointAt(m),g=this.tangentAt(m),p=new S(-g.z,0,g.x).normalize(),y=r[d],x=u*(Jt/2-.03),_=u*(Jt/2+.82),E=v.clone().addScaledVector(p,x),b=v.clone().addScaledVector(p,_),T=v.clone().addScaledVector(p,x);T.y=v.y+Nn;const C=this.terrainHeightAt(E.x,E.z),w=this.terrainHeightAt(b.x,b.z),M=v.y-this.terrainHeightAt(v.x,v.z)>1.1,L=v.y+.075,U=M?v.y-.32:Math.min(v.y-.02,C+.01),z=M?v.y-.32:Math.min(v.y-.02,w+.01),k=T.clone().lerp(E,y),H=T.clone().lerp(b,y),W=Ot.lerp(T.y,L,y),J=Ot.lerp(T.y,U,y),q=Ot.lerp(T.y,z,y);t.push(k.x,W,k.z,H.x,W,H.z,H.x,q,H.z,k.x,J,k.z)}for(let d=0;d<je;d+=1){if(!i[d])continue;const m=f+d*4,v=m+4,g=d%2===0?e:n;g.push(m,m+1,v,m+1,v+1,v),g.push(m+1,m+2,v+1,m+2,v+2,v+1),g.push(m+3,m,v+3,m,v,v+3)}}const a=new te;a.setAttribute("position",new ht(t,3)),a.setIndex([...e,...n]),a.addGroup(0,e.length,0),a.addGroup(e.length,n.length,1),a.computeVertexNormals();const c=new Et({color:13184821,roughness:.82,side:Bt}),l=new Et({color:15856365,roughness:.82,side:Bt}),h=new st(a,[c,l]);h.receiveShadow=!0,this.group.add(h)}buildStartLine(){const t=this.curve.getPointAt(0),e=this.tangentAt(0),n=new S(-e.z,0,e.x).normalize(),i=10,r=Jt/i,o=[],a=[];for(let l=0;l<2;l+=1)for(let h=0;h<i;h+=1){const u=(h-(i-1)/2)*r,f=(l-.5)*.42,d=t.clone().addScaledVector(n,u).addScaledVector(e,f),m=Zn(d,e,0,.065,new S(r,.035,.42));((l+h)%2===0?a:o).push(m)}const c=new Qt(1,1,1);this.addInstanced(c,new Et({color:15856365,roughness:.8}),a,!1),this.addInstanced(c,new Et({color:1513757,roughness:.8}),o,!1)}buildStartGate(){const t=this.curve.getPointAt(0),e=this.tangentAt(0);new S(-e.z,0,e.x).normalize();const n=new Et({color:2438731,roughness:.58,metalness:.25}),i=new Et({color:15047203,roughness:.5,metalness:.15}),r=[];for(const c of[-1,1])r.push(Zn(t,e,c*(Jt/2+1.4),3,new S(.65,6,.65)));const o=new Qt(1,1,1);this.addInstanced(o,n,r),this.addInstanced(o,n,[Zn(t,e,0,6.2,new S(Jt+4,.55,.65))]),this.addInstanced(o,i,[Zn(t,e,0,5.55,new S(Jt+2,1.35,.28))]);const a=new ve({map:N1(),side:Bt});for(const c of[-1,1]){const l=new st(new we(Jt+1.6,1.15),a);l.position.copy(t).addScaledVector(e,c*.16),l.position.y=t.y+5.55,l.rotation.y=Math.atan2(e.x,e.z)+(c<0?Math.PI:0),this.group.add(l)}}buildCornerSigns(){const t=[];for(let a=0;a<160;a+=1){const c=a/160;t.push({u:c,value:this.curvatureAt(c)})}t.sort((a,c)=>c.value-a.value);const e=[];for(const a of t)if(a.value<.035||(e.every(c=>Math.abs(this.deltaU(c,a.u))>.045)&&e.push(a.u),e.length>=9))break;const n=new Qt(.18,2.7,.18),i=new Qt(2.5,1.15,.18),r=new Et({color:3359061,roughness:.8}),o=new Et({map:F1(),roughness:.65,side:Bt});for(const a of e){const c=this.curve.getPointAt(a),l=this.tangentAt(a),h=new S(-l.z,0,l.x).normalize(),u=this.tangentAt(a-.003),f=this.tangentAt(a+.003),m=u.x*f.z-u.z*f.x>0?-1:1,v=c.clone().addScaledVector(h,m*(Jt/2+3.2));v.y=c.y;const g=new Ie;g.position.copy(v),g.rotation.order="YXZ",g.rotation.y=Math.atan2(l.x,l.z),g.rotation.x=-Math.asin(Ot.clamp(l.y,-1,1));const p=new st(n,r);p.position.y=1.35;const y=new st(i,o);y.position.y=2.75;for(const x of[p,y])x.castShadow=!0,x.receiveShadow=!0,g.add(x);this.group.add(g),this.cornerSigns.push({group:g,center:v.clone().add(new S(0,2.2,0))})}}buildPitLane(){const n=[],i=[],r=[];for(let l=0;l<=36;l+=1){const h=l/36,u=h*.06,f=this.curve.getPointAt(u),d=this.tangentAt(u),m=new S(-d.z,0,d.x).normalize();for(let v=0;v<=4;v+=1){const g=v/4,p=15+(g-.5)*8,y=f.x+m.x*p,x=f.z+m.z*p;n.push(y,this.terrainHeightAt(y,x)+.035,x),i.push(g*2,h*8)}if(l<36){const v=l*5,g=v+4+1;for(let p=0;p<4;p+=1)r.push(v+p,g+p,v+p+1,v+p+1,g+p,g+p+1)}}const o=new te;o.setAttribute("position",new ht(n,3)),o.setAttribute("uv",new ht(i,2)),o.setIndex(r),o.computeVertexNormals();const a=new Et({color:10921632,map:ia(),roughness:.96,side:Bt}),c=new st(o,a);c.receiveShadow=!0,this.group.add(c)}buildLandmarks(){this.buildPitLane();const t=new Qt(1,1,1),e=new Et({color:10988976,roughness:.9}),n=new Et({color:3359053,roughness:.72,metalness:.15}),i=new Et({color:9422296,roughness:.22,metalness:.35}),r=new Et({color:14251782,roughness:.65}),o=[12138038,15198692,14256936].map(x=>new Et({color:x,roughness:.8})),a=[],c=[],l=[],h=[],u=[[],[],[]],f=[],d=(x,_,E,b,T,C,w,M,L=0)=>{const U=Zi(new S(E,b,T),0,new S(C,w,M),0,L);_.push(x.matrixWorld.clone().multiply(U))},m=(x,_,E)=>{const b=this.curve.getPointAt(x),T=this.tangentAt(x),C=new S(-T.z,0,T.x).normalize(),w=new Ie;return w.position.copy(b).addScaledVector(C,_*E),w.position.y=this.groundHeightAt(w.position.x,w.position.z),w.rotation.y=Math.atan2(T.x,T.z),w.updateMatrixWorld(!0),this.exclusionZones.push({x:w.position.x,z:w.position.z,radius:E+22}),w},v=m(.02,1,25);d(v,a,0,.25,0,12,.5,44),d(v,a,0,2.5,0,12,4.5,42),d(v,c,0,5,0,13,.35,44);for(const x of[-1,1]){d(v,h,x*6.15,4.35,0,.12,.35,42);for(let _=0;_<6;_+=1){const E=(_-2.5)*6.5;d(v,c,x*6.08,1.65,E,.14,2.7,5.2),d(v,l,x*6.16,3.85,E,.12,1,5.2)}}d(v,a,-13,.65,0,.5,1.3,44),d(v,h,-13,1.35,0,.58,.12,44),d(v,a,0,5.28,0,13.4,.28,45),d(v,h,0,5.48,0,13.7,.12,45);for(const x of[-1,1])for(let _=0;_<6;_+=1){const E=(_-2.5)*6.5;d(v,a,x*6.28,1.55,E-2.65,.22,3.1,.22),d(v,a,x*6.28,1.55,E+2.65,.22,3.1,.22),d(v,l,x*6.24,2,E,.14,2.1,4.8),d(v,c,x*6.34,.55,E,.16,.75,5),d(v,h,x*6.36,3.15,E,.18,.14,5.25)}d(v,a,-7.1,3.45,0,2,.18,44),d(v,c,-7.8,1.7,0,.14,3.4,44);for(let x=-20;x<=20;x+=4)d(v,c,-10,1.1,x,.12,2.2,.12),d(v,c,-10,1.85,x+2,.1,.1,4);for(const x of[-18,18])d(v,c,-8.5,4,x,.18,8,.18),d(v,l,-8.5,8.05,x,.65,.3,.65);const g=new st(new we(10,1.25),new ve({map:z1(),side:Bt}));g.position.set(6.38,4.3,0),g.rotation.y=Math.PI/2,v.add(g),this.group.add(v);const p=m(.88,-1,21);for(let x=0;x<4;x+=1){d(p,a,x*1.45,(.48+x*.42)/2,0,2.1,.48+x*.42,25);for(let _=0;_<12;_+=1)d(p,u[(x+_)%3],x*1.45,.62+x*.42,(_-5.5)*1.8,1.25,.18,.7),(x+_)%3!==0&&d(p,f,x*1.45,1.18+x*.42,(_-5.5)*1.8,.45,.8,.35)}d(p,c,2.2,5.1,0,9.5,.35,27,-.08);for(const x of[-11,11])for(const _ of[-3.5,4.5])d(p,c,_,2.55,x,.22,5.1,.22);const y=m(.47,1,17);d(y,a,0,1.4,0,4.5,2.8,5.5),d(y,l,-2.28,1.8,0,.12,1,3.8),d(y,c,0,2.95,0,5.2,.3,6.2),this.addInstanced(t,e,a),this.addInstanced(t,n,c),this.addInstanced(t,i,l),this.addInstanced(t,r,h),o.forEach((x,_)=>this.addInstanced(t,x,u[_])),this.addInstanced(t,new Et({color:8145466,roughness:.9}),f),this.buildTireBarriers(),this.buildFlags()}buildTireBarriers(){const t=new Sn(.58,.2,8,18);t.rotateX(Math.PI/2);const e=[new Et({color:2106410,roughness:.95}),new Et({color:11087410,roughness:.88}),new Et({color:15264228,roughness:.88})],n=[[],[],[]];[.07,.16,.31,.43,.57,.68,.82,.93].forEach((r,o)=>{if(this.curvatureAt(r)<.02)return;const a=this.curve.getPointAt(r),c=this.tangentAt(r),l=new S(-c.z,0,c.x).normalize();for(const h of[-1,1]){const u=a.clone().addScaledVector(l,h*(Jt/2+2.6)),f=this.groundHeightAt(u.x,u.z);for(let d=0;d<3;d+=1){const m=new xe;m.position.set(u.x,f+.2+d*.38,u.z),m.rotation.y=Math.atan2(c.x,c.z),m.updateMatrix(),n[(o+d)%3].push(m.matrix.clone())}}}),e.forEach((r,o)=>this.addInstanced(t,r,n[o]))}buildFlags(){const t=new Et({color:13358561,metalness:.65,roughness:.3}),e=[12138038,15856365,14256936].map(o=>new Et({color:o,side:Bt,roughness:.75})),n=this.curve.getPointAt(0),i=this.tangentAt(0),r=new S(-i.z,0,i.x).normalize();for(const o of[-1,1]){const a=new st(new ye(.07,.09,3.2,8),t);a.position.copy(n).addScaledVector(r,o*(Jt/2+1.4)),a.position.y=n.y+7.4,this.group.add(a);const c=new st(new we(1.5,.85),e[o<0?0:2]);c.position.copy(a.position).addScaledVector(i,.78),c.position.y+=1.05,c.rotation.y=Math.atan2(i.x,i.z)+Math.PI/2,this.group.add(c)}}buildBridgeRailings(){const t=[],e=[];for(let o=0;o<360;o+=1){const a=o/360,c=this.curve.getPointAt(a),l=this.tangentAt(a),h=this.terrainHeightAt(c.x,c.z);if(!(c.y-h<1.5)){new S(-l.z,0,l.x).normalize();for(const u of[-1,1]){const f=u*(Jt/2+.38);t.push(Zn(c,l,f,.42,new S(.12,.84,.12))),e.push(Zn(c,l,f,.82,new S(.12,.12,this.length/360+.15)))}}}const i=new Qt(1,1,1),r=new Et({color:12107973,roughness:.65,metalness:.35});this.addInstanced(i,r,t),this.addInstanced(i,r,e)}buildBridgeSupports(){const t=[],e=[],n=[],i=this.samples.map((c,l)=>({u:l/this.samples.length,point:c})).filter((c,l)=>l%4===0);for(let c=0;c<64;c+=1){const l=c/64,h=this.curve.getPointAt(l),u=this.tangentAt(l),f=this.terrainHeightAt(h.x,h.z);if(h.y-f<2)continue;const d=new S(-u.z,0,u.x).normalize();for(const m of[-1,1]){const v=h.clone().addScaledVector(d,m*(Jt/2+1.5));if(i.some(({u:_,point:E})=>{if(Math.abs(this.deltaU(l,_))<.012)return!1;const b=v.x-E.x,T=v.z-E.z,C=b*b+T*T;return E.y<h.y-1.2?C<(Jt/2+3)**2:C<(Jt/2+1)**2&&Math.abs(E.y-h.y)<2}))continue;const p=this.terrainHeightAt(v.x,v.z),x=h.y-.48-p;x<.5||(t.push(Zi(new S(v.x,p+x/2,v.z),0,new S(1.1,x,1.1))),e.push(Zi(new S(v.x,p+.15,v.z),0,new S(1.8,.3,1.8))))}n.push(Zn(h,u,0,-.42,new S(Jt+2,.35,.55)))}for(let c=0;c<180;c+=1){const l=c/180,h=this.curve.getPointAt(l),u=this.tangentAt(l);h.y-this.terrainHeightAt(h.x,h.z)<1.5||n.push(Zn(h,u,0,-.52,new S(Jt+1,.22,.28)))}const r=new Qt(1,1,1),o=ia(),a=new Et({color:8358030,map:o,bumpMap:o,bumpScale:.025,roughness:.92});this.addInstanced(r,a,t),this.addInstanced(r,a,e),this.addInstanced(r,a,n)}async buildScenery(t){const e=ii(42),n=(h,u)=>this.exclusionZones.some(f=>Math.hypot(h-f.x,u-f.z)<f.radius);await t("Drzewa i krzewy…"),this.vegetation=new a1(this.renderer,this,n),this.vegetation.buildTreesAndShrubs(),this.group.add(this.vegetation.group),await t("Trawa i roślinność…"),this.grass=new u1(this,n),this.grass.build(),this.group.add(this.grass.group),await t("Kamienie i kwiaty…");const i=new Tc(1,0),r=new Et({color:7828845,roughness:1,flatShading:!0}),o=[];for(let h=0;h<120;h+=1){let u=0,f=0,d=!1;for(let y=0;y<100;y+=1){const x=e()*Math.PI*2,_=80+e()*650;if(u=Math.cos(x)*_,f=Math.sin(x)*_,this.distanceToTrack(u,f)>Jt/2+6&&!n(u,f)){d=!0;break}}if(!d)continue;const m=this.terrainHeightAt(u,f),v=.7+e()*1.8,g=.5+e()*1.2,p=.7+e()*1.8;o.push(Zi(new S(u,m+.45*g,f),e()*Math.PI*2,new S(v,g,p)))}this.addInstanced(i,r,o);const a=new Js(.12,.5,5),c=[14202942,10187440,15264228].map(h=>new Et({color:h,roughness:.85})),l=[[],[],[]];for(let h=0;h<240;h+=1){const u=e(),f=this.curve.getPointAt(u),d=this.tangentAt(u),m=new S(-d.z,0,d.x).normalize(),v=e()<.5?-1:1,g=Jt/2+5+e()*24,p=f.x+m.x*v*g,y=f.z+m.z*v*g;if(this.distanceToTrack(p,y)<Jt/2+4||n(p,y))continue;const x=this.terrainHeightAt(p,y),_=.7+e()*.8;l[h%3].push(Zi(new S(p,x+.25*_,y),e()*Math.PI*2,new S(_,_,_)))}c.forEach((h,u)=>this.addInstanced(a,h,l[u],!1)),await this.buildMountainSystem(t),await t("Chmury…"),this.buildClouds()}async buildMountainSystem(t){const e=new E1(this);await e.build(t),this.group.add(e.group)}buildMountainsLegacy(){const t=[{inner:780,outer:1120,base:4,peak:25,seed:2.2,snow:0,haze:.06},{inner:1050,outer:1700,base:30,peak:220,seed:5.7,snow:.58,haze:.08},{inner:1600,outer:2300,base:40,peak:280,seed:9.1,snow:.85,haze:.16}],e=new xt(12109006);t.forEach((n,i)=>{const a=[],c=[],l=[],h=[],u=new xt,f=new xt,d=new xt(14541794);for(let p=0;p<=24;p+=1){const y=p/24,x=Ot.lerp(n.inner,n.outer,y);for(let _=0;_<=320;_+=1){const E=_/320*Math.PI*2,b=Math.cos(E)*x,T=Math.sin(E)*x,C=sa(Math.cos(E)*2.4+n.seed,Math.sin(E)*2.4+n.seed,n.seed+i*3),w=sa(b*.035,T*.035,n.seed+4),M=sa(Math.cos(E)*8+n.seed,Math.sin(E)*8+n.seed,n.seed+8),L=1-Math.abs(C*2-1),U=Math.pow(Ot.clamp(C*1.35,0,1),1.6),k=Math.pow(Math.sin(Math.PI*y),.72)*(n.base+n.peak*(.06+U*.78+L*.12+w*.1+M*.08))*(.55+C*.75);a.push(b,this.naturalTerrainHeightAt(b,T)-.8+k,T),l.push(_/320*8,y*3);const H=Ot.clamp(k/(n.base+n.peak),0,1);f.setHSL(.56+w*.035,.09,.27+H*.22),u.copy(f),H<.22&&u.lerp(new xt(5465163),(1-H/.22)*.65);const W=Ot.smoothstep(H,.48,.8)*n.snow;u.lerp(d,W),u.lerp(e,n.haze+y*.05),c.push(u.r,u.g,u.b)}}for(let p=0;p<24;p+=1)for(let y=0;y<320;y+=1){const x=p*321+y,_=x+1,E=x+320+1,b=E+1;h.push(x,_,E,_,b,E)}const m=new te;m.setAttribute("position",new ht(a,3)),m.setAttribute("color",new ht(c,3)),m.setAttribute("uv",new ht(l,2)),m.setIndex(h),m.computeVertexNormals();const v=new ja({vertexColors:!0,map:O1(),side:Bt}),g=new st(m,v);g.receiveShadow=!1,this.group.add(g)})}buildClouds(){const t=ii(731),e=new mu({map:Jv(),transparent:!0,opacity:.38,depthWrite:!1,fog:!1});for(let n=0;n<14;n+=1){const i=n/14*Math.PI*2+t()*.25,r=450+t()*750,o=new Kg(e);o.position.set(Math.cos(i)*r,135+t()*85,Math.sin(i)*r),o.scale.set(120+t()*90,48+t()*32,1),this.group.add(o)}}}const k1=42,V1=.45,ph=4,mh=2,G1=.9,gh=.18,vh=.35,H1=5,W1=1,xh=Nn+.025;function Ja(s){return(s%1+1)%1}function Qa(s,t,e){return Math.max(t,Math.min(e,s))}function Uc(s){return()=>{s|=0,s=s+1831565813|0;let t=Math.imul(s^s>>>15,1|s);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function X1(){const s=document.createElement("canvas");s.width=256,s.height=256;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć tekstury skrzynki");const e=t.createLinearGradient(0,0,256,256);e.addColorStop(0,"#fde68a"),e.addColorStop(.45,"#fbbf24"),e.addColorStop(1,"#d97706"),t.fillStyle=e,t.fillRect(0,0,256,256),t.fillStyle="#3f3a32";for(const[r,o]of[[0,0],[204,0],[0,204],[204,204]])t.fillRect(r,o,52,52),t.fillStyle="#f8fafc",t.fillRect(r+8,o+8,36,5),t.fillStyle="#3f3a32";t.fillStyle="#422006",t.font="bold 54px sans-serif",t.textAlign="center",t.fillText("ERS",128,112),t.font="bold 20px sans-serif",t.fillText("PIT / 07",128,148),t.fillStyle="#fef3c7";for(let r=54;r<202;r+=24)t.fillRect(r,166,12,7);const n=Uc(7107);t.strokeStyle="rgba(66, 32, 6, 0.28)",t.lineWidth=1;for(let r=0;r<24;r+=1){const o=n()*256,a=n()*256;t.beginPath(),t.moveTo(o,a),t.lineTo(o+n()*18-9,a+n()*5),t.stroke()}const i=new le(s);return i.colorSpace=jt,i}function Y1(){const r=new Qs;r.moveTo(-.725+.16,-.725),r.lineTo(-.725+1.45-.16,-.725),r.quadraticCurveTo(-.725+1.45,-.725,-.725+1.45,-.725+.16),r.lineTo(-.725+1.45,-.725+1.45-.16),r.quadraticCurveTo(-.725+1.45,-.725+1.45,-.725+1.45-.16,-.725+1.45),r.lineTo(-.725+.16,-.725+1.45),r.quadraticCurveTo(-.725,-.725+1.45,-.725,-.725+1.45-.16),r.lineTo(-.725,-.725+.16),r.quadraticCurveTo(-.725,-.725,-.725+.16,-.725);const o=new fs(r,{depth:1.35,steps:1,bevelEnabled:!0,bevelThickness:.1,bevelSize:.1,bevelSegments:2,curveSegments:3});o.center(),o.computeBoundingBox();const a=o.boundingBox;if(!a)throw new Error("Nie można zmierzyć skrzynki");const c=o.getAttribute("position"),l=o.getAttribute("uv"),h=new S,u=new S,f=new S,d=new S,m=new S,v=new S,g=a.max.x-a.min.x,p=a.max.y-a.min.y,y=a.max.z-a.min.z;for(let x=0;x<c.count;x+=3){h.fromBufferAttribute(c,x),u.fromBufferAttribute(c,x+1),f.fromBufferAttribute(c,x+2),d.subVectors(u,h),m.subVectors(f,h),v.crossVectors(d,m).normalize();const _=Math.abs(v.z)>.5;for(let E=0;E<3;E+=1){const b=x+E,T=c.getX(b),C=c.getY(b),w=c.getZ(b);let M=_||Math.abs(v.x)>Math.abs(v.y)?(T-a.min.x)/g:(C-a.min.y)/p;const L=_?(C-a.min.y)/p:(w-a.min.z)/y;_&&v.z<0&&(M=1-M),l.setXY(b,M,L)}}return l.needsUpdate=!0,o}function q1(){const s=[],t=(n,i)=>{const r=new Qt(...n);r.translate(...i),s.push(r)};for(const n of[-.7,.7])for(const i of[-.7,.7])for(const r of[-.7,.7])t([.18,.18,.18],[n,i,r]);for(const n of[-.38,.38])t([.28,.12,.09],[n,0,.79]),t([.28,.12,.09],[n,0,-.79]);t([1.25,.09,.1],[0,.73,0]),t([1.25,.09,.1],[0,-.73,0]);const e=er(s,!1);for(const n of s)n.dispose();if(!e)throw new Error("Nie można połączyć okuć skrzynki");return e}function $1(){const s=document.createElement("canvas");s.width=128,s.height=128;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć poświaty skrzynki");const e=t.createRadialGradient(64,64,4,64,64,62);return e.addColorStop(0,"rgba(253, 230, 138, 0.72)"),e.addColorStop(.35,"rgba(251, 191, 36, 0.30)"),e.addColorStop(1,"rgba(251, 191, 36, 0)"),t.fillStyle=e,t.fillRect(0,0,128,128),new le(s)}function Z1(){const s=new fo(.22,.72,4,10);s.rotateX(Math.PI/2);const t=new Js(.22,.42,10);t.rotateX(Math.PI/2),t.translate(0,0,.65);const e=new Qt(.07,.34,.52);e.translate(-.24,0,-.35);const n=new Qt(.07,.34,.52);n.translate(.24,0,-.35);const i=[s,t,e,n],r=er(i,!1);for(const o of i)o.dispose();if(!r)throw new Error("Nie można połączyć geometry pocisku");return r}function j1(){const s=new Js(.14,.32,10);return s.rotateX(Math.PI/2),s.translate(0,0,.82),s}function K1(){const s=new ye(.06,.28,2.8,8,1,!0);return s.rotateX(Math.PI/2),s.translate(0,0,-1.4),s}function Vr(s,t,e){return(t.x-s.x)*(e.y-s.y)-(t.y-s.y)*(e.x-s.x)}function Gr(s,t,e){return e.x>=Math.min(s.x,t.x)-1e-8&&e.x<=Math.max(s.x,t.x)+1e-8&&e.y>=Math.min(s.y,t.y)-1e-8&&e.y<=Math.max(s.y,t.y)+1e-8}function J1(s,t,e,n){const i=Vr(s,t,e),r=Vr(s,t,n),o=Vr(e,n,s),a=Vr(e,n,t);return!!((i>0&&r<0||i<0&&r>0)&&(o>0&&a<0||o<0&&a>0)||Math.abs(i)<1e-8&&Gr(s,t,e)||Math.abs(r)<1e-8&&Gr(s,t,n)||Math.abs(o)<1e-8&&Gr(e,n,s)||Math.abs(a)<1e-8&&Gr(e,n,t))}function Hr(s,t,e){const n=e.x-t.x,i=e.y-t.y,r=n*n+i*i;if(r<1e-12)return Math.hypot(s.x-t.x,s.y-t.y);const o=Qa(((s.x-t.x)*n+(s.y-t.y)*i)/r,0,1);return Math.hypot(s.x-(t.x+n*o),s.y-(t.y+i*o))}function Q1(s,t,e,n){return J1(s,t,e,n)?0:Math.min(Hr(s,e,n),Hr(t,e,n),Hr(e,s,t),Hr(n,s,t))}function _h(s,t){let e=!1;for(let n=0,i=t.length-1;n<t.length;i=n,n+=1){const r=t[i],o=t[n];if(r.y>s.y!=o.y>s.y){const a=(o.x-r.x)*(s.y-r.y)/(o.y-r.y)+r.x;s.x<a&&(e=!e)}}return e}function tx(s,t,e,n){if(_h(s,n)||_h(t,n))return!0;for(let i=0,r=n.length-1;i<n.length;r=i,i+=1)if(Q1(s,t,n[r],n[i])<=e)return!0;return!1}function ex(){const s=document.createElement("canvas");s.width=256,s.height=256;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć tekstury oleju");t.clearRect(0,0,256,256);const e=t.createRadialGradient(112,104,8,128,128,126);e.addColorStop(0,"rgba(55, 65, 78, 0.98)"),e.addColorStop(.55,"rgba(40, 50, 62, 0.96)"),e.addColorStop(1,"rgba(28, 36, 46, 0.90)"),t.fillStyle=e,t.fillRect(0,0,256,256);const n=Uc(90210);for(let r=0;r<34;r+=1){const o=n()*256,a=n()*256;t.strokeStyle=`rgba(145, 177, 195, ${.025+n()*.075})`,t.lineWidth=1+n()*4,t.beginPath(),t.ellipse(o,a,8+n()*40,1+n()*5,n()*Math.PI,0,Math.PI*2),t.stroke()}const i=new le(s);return i.colorSpace=jt,i}function yh(s,t,e,n){const r=[.42,.74,1],o=s.positionAt(t,e,xh),a=s.tangentAt(t);a.y=0,a.normalize();const c=new S(-a.z,0,a.x).normalize(),l=[0,0,0],h=[.5,.5],u=[],f=[],m=Uc(n)()*Math.PI*2,v=3.5,g=2.05,p=(x,_)=>{const E=1+.17*Math.sin(x*3+m)+.1*Math.sin(x*7-m*.7)+.055*Math.cos(x*11+m*1.4);return{x:Math.cos(x)*v*E*_+.22*_,y:Math.sin(x)*g*(1+.1*Math.cos(x*5+m))*_}};for(let x=0;x<r.length;x+=1){const _=r[x];for(let E=0;E<64;E+=1){const b=E/64*Math.PI*2,T=p(b,_),C=s.positionAt(Ja(t+T.x/s.length),e+T.y,xh),w=new S(o.x+a.x*T.x+c.x*T.y,C.y,o.z+a.z*T.x+c.z*T.y);l.push(w.x-o.x,w.y-o.y,w.z-o.z),h.push(.5+.5*Math.cos(b)*_,.5+.5*Math.sin(b)*_),x===r.length-1&&f.push(T)}}for(let x=0;x<64;x+=1){const _=(x+1)%64;u.push(0,1+_,1+x)}for(let x=0;x<r.length-1;x+=1){const _=1+x*64,E=_+64;for(let b=0;b<64;b+=1){const T=(b+1)%64;u.push(_+b,_+T,E+b),u.push(_+T,E+T,E+b)}}const y=new te;return y.setAttribute("position",new ht(l,3)),y.setAttribute("uv",new ht(h,2)),y.setIndex(u),y.computeVertexNormals(),y.computeBoundingSphere(),{geometry:y,outline:f,center:o}}class nx{constructor(t,e,n,i){D(this,"boxes",[]);D(this,"projectiles",[]);D(this,"hazards",[]);D(this,"transformStates",new Map);D(this,"oilTexture",ex());D(this,"boxGeometry",Y1());D(this,"boxHardwareGeometry",q1());D(this,"boxEdgeGeometry",new dv(this.boxGeometry,25));D(this,"boxMaterial",new Et({map:X1(),color:16777215,emissive:9584654,emissiveIntensity:.35,metalness:.3,roughness:.3,transparent:!0,opacity:.74}));D(this,"boxHardwareMaterial",new Et({color:3621201,metalness:.82,roughness:.24}));D(this,"boxEdgeMaterial",new vu({color:16708551,transparent:!0,opacity:.68}));D(this,"boxGlowGeometry",new we(1,1));D(this,"boxGlowMaterial",new ve({map:$1(),transparent:!0,opacity:.34,depthWrite:!1,blending:mn,side:Bt}));D(this,"projectileGeometry",Z1());D(this,"projectileMaterial",new Et({color:2042167,emissive:1013358,emissiveIntensity:.45,metalness:.72,roughness:.24}));D(this,"projectileAccentGeometry",j1());D(this,"projectileAccentMaterial",new ve({color:6809849,transparent:!0,opacity:.9,depthWrite:!1,blending:mn}));D(this,"projectileTrailGeometry",K1());D(this,"projectileTrailMaterial",new ve({color:2282478,transparent:!0,opacity:.32,depthWrite:!1,blending:mn,side:Bt}));D(this,"muzzleFlashGeometry",new Ec(.32,0));D(this,"muzzleFlashMaterial",new ve({color:16708551,transparent:!0,opacity:.82,depthWrite:!1,blending:mn,side:Bt}));D(this,"muzzleFlashes",[]);D(this,"projectileLights",[]);D(this,"projectileLightUsers",new Map);D(this,"hazardMaterial",new ve({color:16777215,map:this.oilTexture,transparent:!1,opacity:1,depthWrite:!0,side:Bt,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));D(this,"hazardGlossMaterial",new Jn({color:1120295,roughness:.08,metalness:.1,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:1.5,transparent:!0,opacity:.28,depthWrite:!1,side:Bt,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}));this.scene=t,this.track=e,this.karts=n,this.onHit=i,this.createBoxes();for(let r=0;r<ph;r+=1){const o=new Uv(6809849,0,8);o.visible=!0,this.scene.add(o),this.projectileLights.push(o)}for(let r=0;r<ph;r+=1){const o=new st(this.muzzleFlashGeometry,this.muzzleFlashMaterial);o.visible=!1,o.castShadow=!1,o.receiveShadow=!1,o.frustumCulled=!1,this.scene.add(o),this.muzzleFlashes.push({mesh:o,life:0,maxLife:.12})}}createProjectileMesh(){const t=new st(this.projectileGeometry,this.projectileMaterial),e=new st(this.projectileAccentGeometry,this.projectileAccentMaterial);e.castShadow=!1,e.receiveShadow=!1,t.add(e);const n=new st(this.projectileTrailGeometry,this.projectileTrailMaterial);return n.castShadow=!1,n.receiveShadow=!1,n.renderOrder=4,t.add(n),t}createWarmupGroup(){const t=new Ie,e=this.createProjectileMesh();e.castShadow=!1,t.add(e);const n=new st(this.muzzleFlashGeometry,this.muzzleFlashMaterial);n.position.set(-3,0,0),n.scale.set(1,1,2.5),t.add(n);const i=new st(this.boxGeometry,this.boxMaterial);i.position.set(3,0,0),i.add(new st(this.boxHardwareGeometry,this.boxHardwareMaterial)),i.add(new Zl(this.boxEdgeGeometry,this.boxEdgeMaterial)),t.add(i);const r=new st(this.boxGlowGeometry,this.boxGlowMaterial);r.position.set(3,-1.1,0),r.rotation.x=-Math.PI/2,r.scale.set(5.5,5.5,1),t.add(r);const{geometry:o,center:a}=yh(this.track,.055,0,1),c=new st(o,this.hazardMaterial);c.position.copy(a),c.castShadow=!1,c.receiveShadow=!0,c.renderOrder=3;const l=o.clone(),h=new st(l,this.hazardGlossMaterial);return h.position.set(0,.003,0),h.castShadow=!1,h.receiveShadow=!0,h.renderOrder=4,c.add(h),t.add(c),{group:t,place:u=>{var f;e.position.copy(u),c.position.copy(u).sub(a),(f=this.projectileLights[0])==null||f.position.copy(u)},setLightCount:u=>{this.projectileLights.forEach((f,d)=>{f.visible=d<u,f.intensity=d===0&&u>0?mh:0})},dispose:()=>{o.dispose(),l.dispose();for(const u of this.projectileLights)u.visible=!0,u.intensity=0}}}registerTransform(t){this.transformStates.set(t,{previousPosition:t.position.clone(),currentPosition:t.position.clone(),previousQuaternion:t.quaternion.clone(),currentQuaternion:t.quaternion.clone(),currentEuler:t.rotation.clone()})}beginTransform(t){const e=this.transformStates.get(t);e&&(e.previousPosition.copy(e.currentPosition),e.previousQuaternion.copy(e.currentQuaternion),t.rotation.copy(e.currentEuler))}endTransform(t){const e=this.transformStates.get(t);e&&(e.currentPosition.copy(t.position),e.currentQuaternion.copy(t.quaternion),e.currentEuler.copy(t.rotation))}previousPosition(t,e){const n=this.transformStates.get(t);return e.copy((n==null?void 0:n.previousPosition)??t.position)}interpolate(t){const e=Ot.clamp(t,0,1);for(const[n,i]of this.transformStates)n.position.lerpVectors(i.previousPosition,i.currentPosition,e),n.quaternion.slerpQuaternions(i.previousQuaternion,i.currentQuaternion,e);for(const n of this.projectiles)n.light.position.copy(n.mesh.position)}reset(){for(const t of this.muzzleFlashes)t.life=0,t.mesh.visible=!1;for(const t of this.projectiles)this.releaseProjectileLight(t.light),this.scene.remove(t.mesh),this.transformStates.delete(t.mesh);for(const t of this.hazards)this.scene.remove(t.mesh),this.transformStates.delete(t.mesh),this.disposeHazard(t.mesh);this.projectiles.length=0,this.hazards.length=0;for(const t of this.boxes)t.active=!0,t.respawnIn=0,t.spawnTime=0,t.pickupTime=0,t.pickupStartScale=1,t.mesh.scale.setScalar(1),t.glow.scale.set(5.5,5.5,1),t.mesh.visible=!0,t.glow.visible=!0,t.mesh.position.copy(this.track.positionAt(t.u,t.lane,1.15)),t.glow.position.copy(this.track.positionAt(t.u,t.lane,Nn+.025)),this.registerTransform(t.mesh);this.interpolate(1)}update(t,e){this.updateBoxes(t,e),this.updateProjectiles(t),this.updateHazards(t)}orientProjectile(t,e){const n=this.track.tangentAt(e);t.rotation.set(-Math.asin(Qa(n.y,-1,1)),Math.atan2(n.x,n.z),0,"YXZ")}fireMuzzleFlash(t){const e=this.muzzleFlashes.find(n=>n.life<=0)??this.muzzleFlashes[0];e&&(e.mesh.position.set(0,.9,1.9).applyQuaternion(t.group.quaternion).add(t.group.position),e.mesh.quaternion.copy(t.group.quaternion),e.mesh.scale.set(1,1,2.5),e.mesh.visible=!0,e.life=e.maxLife)}useItem(t){if(!t.item||t.finished||t.falling||t.fallen)return!1;const e=t.item;if(t.item=null,e==="shield")return t.activateShield(),!0;if(e==="projectile"){const u=this.createProjectileMesh();u.position.copy(this.track.positionAt(t.u,t.lane,.85)),this.orientProjectile(u,t.u),u.castShadow=!1,this.registerTransform(u),this.fireMuzzleFlash(t);const f=this.acquireProjectileLight(u.position);return this.scene.add(u),this.projectiles.push({mesh:u,light:f,u:t.u,lane:t.lane,owner:t,life:3.5}),!0}const n=Ja(t.u-H1/this.track.length),i=Qa(t.lane,-Jt/2+2.5,Jt/2-2.5),r=1e3+t.id*97+this.hazards.length*31,{geometry:o,outline:a,center:c}=yh(this.track,n,i,r),l=new st(o,this.hazardMaterial);l.position.copy(c),l.castShadow=!1,l.receiveShadow=!0,l.renderOrder=3;const h=new st(o.clone(),this.hazardGlossMaterial);return h.position.set(0,.003,0),h.castShadow=!1,h.receiveShadow=!0,h.renderOrder=4,l.add(h),this.registerTransform(l),this.scene.add(l),this.hazards.push({mesh:l,u:n,lane:i,owner:t,life:16,outline:a,contact:new Set}),!0}createBoxes(){const t=[[.055,-4],[.055,4],[.14,0],[.22,-4],[.22,4],[.3,0],[.38,-4],[.38,4],[.46,0],[.54,-4],[.54,4],[.62,0],[.7,-4],[.7,4],[.78,0],[.86,-4],[.86,4],[.94,0]];for(const[e,n]of t){const i=new st(this.boxGeometry,this.boxMaterial);i.position.copy(this.track.positionAt(e,n,1.15)),i.rotation.set(.2,.4,.1),i.castShadow=!0,i.receiveShadow=!0,this.registerTransform(i),i.add(new st(this.boxHardwareGeometry,this.boxHardwareMaterial)),i.add(new Zl(this.boxEdgeGeometry,this.boxEdgeMaterial)),this.scene.add(i);const r=new st(this.boxGlowGeometry,this.boxGlowMaterial);r.position.copy(this.track.positionAt(e,n,Nn+.025)),r.rotation.x=-Math.PI/2,r.scale.set(5.5,5.5,1),r.renderOrder=2,this.scene.add(r),this.boxes.push({mesh:i,glow:r,u:e,lane:n,active:!0,respawnIn:0,phase:Math.random()*Math.PI*2,spawnTime:0,pickupTime:0,pickupStartScale:1})}}updateBoxes(t,e){for(const n of this.boxes){if(this.beginTransform(n.mesh),!n.active){if(n.respawnIn-=t,n.pickupTime>0){n.pickupTime=Math.max(0,n.pickupTime-t);const o=n.pickupTime/gh;n.mesh.scale.setScalar(Math.max(.001,n.pickupStartScale*o));const a=5.5*(1+(1-o)*.9);n.glow.scale.set(a,a,1),n.mesh.rotation.y+=t*10,n.pickupTime===0&&(n.mesh.visible=!1,n.glow.visible=!1),this.endTransform(n.mesh);continue}n.respawnIn<=0&&(n.active=!0,n.spawnTime=vh,n.mesh.visible=!0,n.glow.visible=!0,n.mesh.scale.setScalar(.2),n.glow.scale.set(3.3,3.3,1),n.mesh.position.copy(this.track.positionAt(n.u,n.lane,1.15)),this.registerTransform(n.mesh)),this.endTransform(n.mesh);continue}if(n.spawnTime>0){n.spawnTime=Math.max(0,n.spawnTime-t);const o=1-n.spawnTime/vh,c=.2+(1-Math.pow(1-o,3))*.8;n.mesh.scale.setScalar(c);const l=5.5*(.6+c*.4);n.glow.scale.set(l,l,1)}n.mesh.rotation.y+=t*1.8,n.mesh.rotation.x=Math.sin(e*2+n.phase)*.15;const i=1.15+Math.sin(e*3+n.phase)*.18;n.mesh.position.copy(this.track.positionAt(n.u,n.lane,i));const r=this.previousPosition(n.mesh,new S);for(const o of this.karts)if(!(o.item||o.finished||o.falling||o.fallen)&&ah(r,n.mesh.position,G1,o)){o.item=this.randomItem(),o.aiItemTimer=1.5+Math.random()*3,n.active=!1,n.respawnIn=5,n.spawnTime=0,n.pickupStartScale=Math.max(.001,n.mesh.scale.x),n.pickupTime=gh,this.registerTransform(n.mesh);break}this.endTransform(n.mesh)}}updateProjectiles(t){for(const e of this.muzzleFlashes){if(e.life<=0)continue;e.life=Math.max(0,e.life-t);const n=e.life/e.maxLife,i=1+(1-n)*.65;e.mesh.scale.set(i,i,.2+n*2.3),e.life===0&&(e.mesh.visible=!1)}for(let e=this.projectiles.length-1;e>=0;e-=1){const n=this.projectiles[e];if(this.beginTransform(n.mesh),n.life-=t,n.life<=0){this.removeProjectile(e);continue}const i=this.previousPosition(n.mesh,new S);n.u=Ja(n.u+k1*t/this.track.length),n.mesh.position.copy(this.track.positionAt(n.u,n.lane,.85)),n.light.position.copy(n.mesh.position),this.orientProjectile(n.mesh,n.u);let r=!1;for(const o of this.karts)if(!(o===n.owner||o.finished||o.falling||o.fallen)&&ah(i,n.mesh.position,V1,o)){this.onHit(o,n.owner,"projectile"),r=!0;break}r?this.removeProjectile(e):this.endTransform(n.mesh)}}updateHazards(t){for(let e=this.hazards.length-1;e>=0;e-=1){const n=this.hazards[e];if(n.life-=t,n.life<=0){this.removeHazard(e);continue}const i=new Set;for(const r of this.karts)r===n.owner||r.finished||r.falling||r.fallen||this.isKartOverHazard(r,n)&&(i.add(r.id),!n.contact.has(r.id)&&(n.contact.add(r.id),this.onHit(r,n.owner,"hazard")));for(const r of n.contact)i.has(r)||n.contact.delete(r)}}isKartOverHazard(t,e){const n=this.track.positionAt(e.u,e.lane,0),i=this.track.tangentAt(e.u);i.y=0,i.normalize();const r=new S(-i.z,0,i.x).normalize(),o=t.getCollisionPosition(!0,new S),a=t.getCollisionPosition(!1,new S),c=t.getCollisionQuaternion(!0,new Le),l=t.getCollisionQuaternion(!1,new Le),h=(u,f)=>{const d=u.clone().sub(n);return d.y=0,f.x=d.dot(i),f.y=d.dot(r),f};for(const u of[-1.15,0,1.15]){const f=new S(0,0,u).applyQuaternion(c),d=new S(0,0,u).applyQuaternion(l),m=o.clone().add(f),v=a.clone().add(d);if(Math.abs((m.y+v.y)*.5-n.y)>2)continue;const g=h(m,{x:0,y:0}),p=h(v,{x:0,y:0});if(tx(g,p,W1,e.outline))return!0}return!1}randomItem(){const t=Math.random();return t<.45?"projectile":t<.8?"hazard":"shield"}acquireProjectileLight(t){let e=this.projectileLights.find(n=>(this.projectileLightUsers.get(n)??0)===0);return e??(e=this.projectileLights[0]),e.position.copy(t),e.intensity=mh,e.visible=!0,this.projectileLightUsers.set(e,(this.projectileLightUsers.get(e)??0)+1),e}releaseProjectileLight(t){const e=Math.max(0,(this.projectileLightUsers.get(t)??1)-1);e===0?(this.projectileLightUsers.delete(t),t.intensity=0):this.projectileLightUsers.set(t,e)}removeProjectile(t){const e=this.projectiles[t];this.releaseProjectileLight(e.light),this.scene.remove(e.mesh),this.transformStates.delete(e.mesh),this.projectiles.splice(t,1)}removeHazard(t){const e=this.hazards[t];this.scene.remove(e.mesh),this.transformStates.delete(e.mesh),this.disposeHazard(e.mesh),this.hazards.splice(t,1)}disposeHazard(t){t.traverse(e=>{e instanceof st&&e.geometry.dispose()})}}class ix{constructor(t){D(this,"geometry",new ye(.035,.075,1,5,1,!0));D(this,"material",new ve({color:16765286,transparent:!0,opacity:.9,depthWrite:!1,blending:mn,side:Bt}));D(this,"flashGeometry",new Fe(.55,8,6));D(this,"flashMaterial",new ve({color:16774084,transparent:!0,opacity:.32,depthWrite:!1,blending:mn,side:Bt}));D(this,"sparks",[]);D(this,"flashes",[]);D(this,"up",new S(0,1,0));D(this,"direction",new S);D(this,"cursor",0);D(this,"flashCursor",0);D(this,"seed",20903);for(let e=0;e<32;e+=1){const n=new st(this.geometry,this.material);n.visible=!1,n.castShadow=!1,n.receiveShadow=!1,n.frustumCulled=!1,t.add(n),this.sparks.push({mesh:n,velocity:new S,life:0,maxLife:1,scale:1,length:1})}for(let e=0;e<4;e+=1){const n=new st(this.flashGeometry,this.flashMaterial);n.visible=!1,n.castShadow=!1,n.receiveShadow=!1,n.frustumCulled=!1,t.add(n),this.flashes.push({mesh:n,life:0,maxLife:1,scale:1})}}random(){this.seed|=0,this.seed=this.seed+1831565813|0;let t=Math.imul(this.seed^this.seed>>>15,1|this.seed);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}createWarmupMesh(){const t=new st(this.geometry,this.material);return t.visible=!0,t.frustumCulled=!1,t}createWarmupFlashMesh(){const t=new st(this.flashGeometry,this.flashMaterial);return t.visible=!0,t.frustumCulled=!1,t}burst(t,e,n){const i=Ot.clamp(n,0,1);if(i<=.01)return;const r=Math.min(this.sparks.length,5+Math.floor(i*22)),o=new S(-e.z,0,e.x).normalize();for(let a=0;a<r;a+=1){const c=this.sparks[this.cursor];this.cursor=(this.cursor+1)%this.sparks.length;const l=.18+i*.26+this.random()*.06;c.life=l,c.maxLife=l,c.scale=.65+i*.55+this.random()*.2,c.length=.65+i*2.1+this.random()*.5,c.mesh.position.copy(t),c.mesh.position.addScaledVector(e,(this.random()-.5)*.45),c.mesh.position.addScaledVector(o,(this.random()-.5)*.8),c.mesh.position.y+=.65+this.random()*.35;const h=this.random()<.5?-1:1;c.velocity.copy(e).multiplyScalar(h*(1.2+i*4.5)),c.velocity.addScaledVector(o,(this.random()-.5)*(2+i*5)),c.velocity.y=1.2+i*3.8+this.random()*1.5,this.direction.copy(c.velocity).normalize(),c.mesh.quaternion.setFromUnitVectors(this.up,this.direction),c.mesh.scale.set(c.scale,c.length,c.scale),c.mesh.visible=!0}if(i>=.35){const a=this.flashes[this.flashCursor];this.flashCursor=(this.flashCursor+1)%this.flashes.length,a.life=.08+i*.06,a.maxLife=a.life,a.scale=.45+i*.35,a.mesh.position.copy(t).addScaledVector(e,.2),a.mesh.position.y+=.75,a.mesh.scale.setScalar(a.scale),a.mesh.visible=!0}}update(t){for(const e of this.flashes){if(e.life<=0)continue;e.life=Math.max(0,e.life-t);const n=e.life/e.maxLife;e.mesh.scale.setScalar(e.scale*(1+(1-n)*.8)),e.life===0&&(e.mesh.visible=!1)}for(const e of this.sparks){if(e.life<=0)continue;if(e.life-=t,e.life<=0){e.life=0,e.mesh.visible=!1;continue}e.velocity.y-=9*t,e.mesh.position.addScaledVector(e.velocity,t);const n=e.life/e.maxLife,i=e.scale*(.35+n*.65);e.mesh.scale.set(i,e.length*(.4+n*.6),i),e.velocity.lengthSq()>1e-6&&(this.direction.copy(e.velocity).normalize(),e.mesh.quaternion.setFromUnitVectors(this.up,this.direction))}}reset(){for(const t of this.sparks)t.life=0,t.mesh.visible=!1;for(const t of this.flashes)t.life=0,t.mesh.visible=!1;this.cursor=0,this.flashCursor=0,this.seed=20903}}const Rs=new S;function sn(s,t,e,n,i,r){const o=2*Math.PI*i/4,a=Math.max(r-2*i,0),c=Math.PI/4;Rs.copy(t),Rs[n]=0,Rs.normalize();const l=.5*o/(o+a),h=1-Rs.angleTo(s)/c;return Math.sign(Rs[e])===1?h*l:a/(o+a)+l+l*(1-h)}class sx extends Qt{constructor(t=1,e=1,n=1,i=2,r=.1){if(i=i*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,i,i,i),i===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const a=new S,c=new S,l=new S(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,d=h.length/6,m=new S,v=.5/i;for(let g=0,p=0;g<h.length;g+=3,p+=2)switch(a.fromArray(h,g),c.copy(a),c.x-=Math.sign(c.x)*v,c.y-=Math.sign(c.y)*v,c.z-=Math.sign(c.z)*v,c.normalize(),h[g+0]=l.x*Math.sign(a.x)+c.x*r,h[g+1]=l.y*Math.sign(a.y)+c.y*r,h[g+2]=l.z*Math.sign(a.z)+c.z*r,u[g+0]=c.x,u[g+1]=c.y,u[g+2]=c.z,Math.floor(g/d)){case 0:m.set(1,0,0),f[p+0]=sn(m,c,"z","y",r,n),f[p+1]=1-sn(m,c,"y","z",r,e);break;case 1:m.set(-1,0,0),f[p+0]=1-sn(m,c,"z","y",r,n),f[p+1]=1-sn(m,c,"y","z",r,e);break;case 2:m.set(0,1,0),f[p+0]=1-sn(m,c,"x","z",r,t),f[p+1]=sn(m,c,"z","x",r,n);break;case 3:m.set(0,-1,0),f[p+0]=1-sn(m,c,"x","z",r,t),f[p+1]=1-sn(m,c,"z","x",r,n);break;case 4:m.set(0,0,1),f[p+0]=1-sn(m,c,"x","y",r,t),f[p+1]=1-sn(m,c,"y","x",r,e);break;case 5:m.set(0,0,-1),f[p+0]=sn(m,c,"x","y",r,t),f[p+1]=1-sn(m,c,"y","x",r,e);break}}}class tc{constructor(){D(this,"batches",new Map)}add(t,e,n=[0,0,0],i=[0,0,0],r=[1,1,1]){const o=new Le().setFromEuler(new an(i[0],i[1],i[2])),a=new re().compose(new S(...n),o,new S(...r));this.addMatrix(t,e,a)}addMatrix(t,e,n){const i=e.uuid,r=this.batches.get(i)??{material:e,parts:[]};r.parts.push({geometry:t,matrix:n.clone()}),this.batches.set(i,r)}finalize(){const t=new Ie;for(const{material:e,parts:n}of this.batches.values()){const i=n.map(({geometry:a,matrix:c})=>{const l=a.index?a.toNonIndexed():a.clone();l.applyMatrix4(c);for(const h of Object.keys(l.attributes))h!=="position"&&h!=="normal"&&h!=="uv"&&l.deleteAttribute(h);if(l.getAttribute("normal")||l.computeVertexNormals(),!l.getAttribute("uv")){const h=l.getAttribute("position").count;l.setAttribute("uv",new ht(new Float32Array(h*2),2))}return l}),r=er(i,!1);for(const a of i)a.dispose();if(!r)continue;r.computeBoundingSphere();const o=new st(r,e);o.castShadow=!e.transparent,o.receiveShadow=!0,t.add(o)}return t}}function si(s,t){return Math.sign(s)*Math.pow(Math.abs(s),t)}function rx(s,t){const e=[],n=(i,r,o)=>i+(r-i)*o;for(let i=0;i<s.length-1;i+=1){const r=s[i],o=s[i+1];for(let a=0;a<t;a+=1){const c=a/t;e.push({z:n(r.z,o.z,c),width:n(r.width,o.width,c),bottomWidth:n(r.bottomWidth??r.width,o.bottomWidth??o.width,c),bottom:n(r.bottom,o.bottom,c),top:n(r.top,o.top,c),exponent:n(r.exponent??3.2,o.exponent??3.2,c)})}}return e.push(s[s.length-1]),e}function Wr(s,t=20,e,n){const i=[],r=[],o=[],a=s[0].z,c=s[s.length-1].z;for(let v=0;v<s.length;v+=1){const g=s[v],p=g.exponent??3.2,y=(g.bottom+g.top)/2,x=(g.top-g.bottom)/2;for(let _=0;_<t;_+=1){const E=_/t*Math.PI*2,b=si(Math.sin(E),2/p),T=g.bottomWidth??g.width,C=b<0?1-(1-T/g.width)*-b:1,w=g.width*C*si(Math.cos(E),2/p),M=y+x*b;i.push(w,M,g.z),r.push(_/t,(g.z-a)/(c-a))}}for(let v=0;v<s.length-1;v+=1){const g=(s[v].z+s[v+1].z)/2;for(let p=0;p<t;p+=1){const y=(p+1)%t;if(e&&g>e.startZ&&g<e.endZ){const T=(p+.5)/t*Math.PI*2-Math.PI/2;if(Math.abs(Math.atan2(Math.sin(T),Math.cos(T)))<e.halfAngle)continue}if(n&&g>n.startZ&&g<n.endZ){const T=(p+.5)/t*Math.PI*2,C=n.side>0?0:Math.PI;if(Math.abs(Math.atan2(Math.sin(T-C),Math.cos(T-C)))<n.halfAngle)continue}const x=v*t+p,_=v*t+y,E=(v+1)*t+p,b=(v+1)*t+y;o.push(x,_,E,_,b,E)}}const l=i.length/3,h=s[0];i.push(0,(h.bottom+h.top)/2,h.z),r.push(.5,.5);for(let v=0;v<t;v+=1)o.push(l,(v+1)%t,v);const u=i.length/3,f=s[s.length-1];i.push(0,(f.bottom+f.top)/2,f.z),r.push(.5,.5);const d=(s.length-1)*t;for(let v=0;v<t;v+=1)o.push(u,d+v,d+(v+1)%t);const m=new te;return m.setAttribute("position",new ht(i,3)),m.setAttribute("uv",new ht(r,2)),m.setIndex(o),m.computeVertexNormals(),m}function ox(s,t,e,n){const i=[],r=[],o=[],a=e/2;for(let l=0;l<s.length;l+=1){const h=s[l],u=h.exponent??3.2,f=(h.bottom+h.top)/2,d=(h.top-h.bottom)/2,m=h.bottomWidth??h.width;for(const v of[-1,1]){const g=t+v*a,p=si(Math.sin(g),2/u),y=p<0?1-(1-m/h.width)*-p:1,x=h.width*y*si(Math.cos(g),2/u),_=f+d*p;i.push(x*1.006,f+(_-f)*1.006,h.z),r.push(v<0?0:1,l/(s.length-1))}}for(let l=0;l<s.length-1;l+=1){const h=(s[l].z+s[l+1].z)/2;if(n&&h>n.startZ&&h<n.endZ&&Math.abs(Math.cos(t))>.65)continue;const u=l*2,f=u+1,d=u+2,m=u+3;o.push(u,f,d,f,m,d)}const c=new te;return c.setAttribute("position",new ht(i,3)),c.setAttribute("uv",new ht(r,2)),c.setIndex(o),c.computeVertexNormals(),c}function Nt(s,t,e,n=.06,i=2){return new sx(s,t,e,i,n)}function Ps(s,t,e){const n=new Qs;n.moveTo(-t/2,0),n.quadraticCurveTo(0,e,t/2,0),n.quadraticCurveTo(0,-e*.38,-t/2,0);const i=new fs(n,{depth:s,steps:1,bevelEnabled:!1,curveSegments:8});return i.rotateY(-Math.PI/2),i.translate(s/2,0,0),i}function Mh(s,t){const e=new Qs;e.moveTo(s[0][0],s[0][1]);for(const i of s.slice(1))e.lineTo(i[0],i[1]);e.closePath();const n=new fs(e,{depth:t,steps:1,bevelEnabled:!0,bevelSize:.006,bevelThickness:.006,bevelSegments:2});return n.rotateY(-Math.PI/2),n.translate(t/2,0,0),n}function Sh(s){const t=[],e=[],n=[],c=(h,u)=>{const f=.86*h*si(Math.cos(u),.82),d=.38*h*si(Math.sin(u),.82),m=Math.PI/2+f,v=Math.PI/2-d,g=Math.sin(v);let p=-s*Math.cos(m)*g*.94,y=s*Math.cos(v),x=s*Math.sin(m)*g*1.04;const _=Math.max(0,x/s),E=Math.max(0,-y/s),b=_*E;return p*=1-.1*_*(1-.1*E),y-=s*.18*b,x*=1+.42*b,[p,y,x]};t.push(...c(0,0)),e.push(.5,.5);for(let h=1;h<=10;h+=1){const u=h/10;for(let f=0;f<40;f+=1){const d=f/40*Math.PI*2;t.push(...c(u,d)),e.push(.5+.5*u*Math.cos(d),.5+.5*u*Math.sin(d))}}for(let h=0;h<40;h+=1)n.push(0,1+h,1+(h+1)%40);for(let h=1;h<10;h+=1){const u=1+(h-1)*40,f=1+h*40;for(let d=0;d<40;d+=1){const m=(d+1)%40;n.push(u+d,f+d,f+m),n.push(u+d,f+m,u+m)}}const l=new te;return l.setAttribute("position",new ht(t,3)),l.setAttribute("uv",new ht(e,2)),l.setIndex(n),l.computeVertexNormals(),l}function ax(s){const t=[];for(let i=0;i<64;i+=1){const r=i/64*Math.PI*2,o=.86*si(Math.cos(r),.82),a=.38*si(Math.sin(r),.82),c=Math.PI/2+o,l=Math.PI/2-a,h=Math.sin(l);let u=-s*Math.cos(c)*h*.94,f=s*Math.cos(l),d=s*Math.sin(c)*h*1.04;const m=Math.max(0,d/s),v=Math.max(0,-f/s),g=m*v;u*=1-.1*m*(1-.1*v),f-=s*.18*g,d*=1+.42*g,t.push([u,f,d])}return Fs(t,.005,!0,64)}function cx(s){const t=new Fe(s,40,24),e=t.getAttribute("position");for(let n=0;n<e.count;n+=1){const i=e.getX(n),r=e.getY(n),o=e.getZ(n),a=Math.max(0,o/s),c=Math.max(0,-o/s),l=Math.max(0,-r/s),h=a*l;e.setXYZ(n,i*(1-.1*a)*(1-.1*l)*(1-.1*c*l),r*(1-.08*l)-s*.18*h-s*.05*c*l,o*(1+.42*h)*(1-.04*c))}return t.computeVertexNormals(),t}function ke(s,t,e,n,i,r=8){const o=new S(...t),a=new S(...e),c=a.clone().sub(o),l=c.length(),h=new ye(n,n,l,r,1,!1),u=new Le().setFromUnitVectors(new S(0,1,0),c.normalize()),f=new re().compose(o.add(a).multiplyScalar(.5),u,new S(1,1,1));s.addMatrix(h,i,f)}function lx(s,t,e,n,i,r){const[o,a,c]=t,l=.035,h=.065;s.add(Nt(e+l*2,l,h,.01,1),i,[o,a+n/2,c]),s.add(Nt(e+l*2,l,h,.01,1),i,[o,a-n/2,c]),s.add(Nt(l,n,h,.01,1),i,[o-e/2,a,c]),s.add(Nt(l,n,h,.01,1),i,[o+e/2,a,c]),s.add(new we(e-.025,n-.025),r,[o,a,c-.018])}function hx(s,t,e,n,i,r,o){const[a,c,l]=t,h=.032,u=a+i*.012,f=a-i*.105;s.add(new we(e-.02,n-.02),o,[f,c,l],[0,i*Math.PI/2,0]),s.add(Nt(.105,.018,e,.005,1),o,[a-i*.05,c+n/2,l]),s.add(Nt(.105,.018,e,.005,1),o,[a-i*.05,c-n/2,l]),s.add(Nt(.105,n,.018,.005,1),o,[a-i*.05,c,l-e/2]),s.add(Nt(.105,n,.018,.005,1),o,[a-i*.05,c,l+e/2]),s.add(Nt(.04,h,e+h*2,.008,1),r,[u,c+n/2,l]),s.add(Nt(.04,h,e+h*2,.008,1),r,[u,c-n/2,l]),s.add(Nt(.04,n,h,.008,1),r,[u,c,l-e/2]),s.add(Nt(.04,n,h,.008,1),r,[u,c,l+e/2])}function wh(s,t,e,n,i,r,o){const[a,c,l]=t,h=.026,u=i<0?.12:.035,f=l+i*u/2;s.add(new we(e,n),o,[a,c,l+i*(u+.003)],[0,i>0?0:Math.PI,0]),s.add(Nt(e+h*2,h,u,.008,1),r,[a,c+n/2,f]),s.add(Nt(e+h*2,h,u,.008,1),r,[a,c-n/2,f]),s.add(Nt(h,n,u,.008,1),r,[a-e/2,c,f]),s.add(Nt(h,n,u,.008,1),r,[a+e/2,c,f])}function Fs(s,t,e=!1,n=40){const i=new bc(s.map(r=>new S(...r)),e,"centripetal");return new Ac(i,n,t,6,e)}const Os=[7,11,23,42],ux=[[[1.15,.14,!1],[1.99,.14,!1],[1.32,.04,!0],[1.82,.04,!0],[.08,.1,!1]],[[1.3,.22,!1],[1.58,.06,!0],[.12,.12,!1],[2.75,.08,!0]],[[1.05,.07,!1],[1.57,.07,!1],[2.09,.07,!1],[1.31,.035,!0],[1.83,.035,!0],[.08,.14,!1]],[[1.57,.26,!1],[1.3,.045,!0],[1.84,.045,!0],[.08,.12,!1],[.28,.05,!0]]];function go(s,t){const e=[{base:t,secondary:16054267,accent:16756768,sponsor:"APEX",number:Os[0]},{base:t,secondary:16773590,accent:2106411,sponsor:"VOLT",number:Os[1]},{base:t,secondary:15267295,accent:12186730,sponsor:"NORD",number:Os[2]},{base:t,secondary:2106411,accent:16774358,sponsor:"NOVA",number:Os[3]}];return e[s]??e[0]}function Fn(s){return`#${s.toString(16).padStart(6,"0")}`}function dx(s,t){const e=go(t,s),n=document.createElement("canvas");n.width=512,n.height=512;const i=n.getContext("2d");if(!i)throw new Error("Nie można utworzyć malowania pojazdu");let r=1200+t*977;const o=()=>(r=r*1664525+1013904223>>>0,r/4294967296);i.fillStyle=Fn(e.base),i.fillRect(0,0,512,512);const a=[[[92,26],[164,26],[0,18],[494,18]],[[104,32],[300,28],[410,14]],[[72,14],[128,14],[184,14],[310,28]],[[120,34],[0,18],[494,18]]],c=[[[134,6],[206,6],[24,5],[483,5]],[[190,8],[370,6]],[[100,6],[156,6],[212,6],[336,6]],[[164,8],[230,8],[38,6],[466,6]]];i.fillStyle=Fn(e.secondary);for(const[v,g]of a[t%4])i.fillRect(v,0,g,512);i.fillStyle=Fn(e.accent);for(const[v,g]of c[t%4])i.fillRect(v,0,g,512);i.fillStyle=Fn(e.accent);const l=[[64,40,110,14],[64,96,110,16],[64,400,110,14],[64,72,110,16]],[h,u,f,d]=l[t%4];i.fillRect(h,u,f,d),i.strokeStyle="rgba(10,18,25,0.16)",i.lineWidth=1.5;for(const v of[92,286,446])i.beginPath(),i.moveTo(0,v),i.lineTo(512,v),i.stroke();for(let v=24;v<512;v+=48)i.fillStyle="rgba(225,235,240,0.42)",i.beginPath(),i.arc(v,292,2.2,0,Math.PI*2),i.fill();for(let v=0;v<20;v+=1){i.strokeStyle=`rgba(235,240,235,${.015+o()*.025})`,i.lineWidth=.6+o();const g=o()*512,p=o()*512;i.beginPath(),i.moveTo(g,p),i.lineTo(g+8+o()*28,p+o()*3),i.stroke()}i.fillStyle="rgba(15,22,28,0.72)",i.font="bold 42px sans-serif",i.textAlign="center",i.fillText(e.sponsor,256,270),i.font="bold 15px sans-serif",i.fillText("PROCEDURAL RACING",256,294);const m=new le(n);return m.colorSpace=jt,m.anisotropy=8,m}function fx(){const s=document.createElement("canvas");s.width=256,s.height=256;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć mapy nierówności");t.fillStyle="#808080",t.fillRect(0,0,256,256);let e=8128;for(let i=0;i<1800;i+=1){e=e*1664525+1013904223>>>0;const r=120+e%16;t.fillStyle=`rgb(${r},${r},${r})`,t.fillRect(e%256,(e>>>8)%256,1,1)}t.strokeStyle="#4c4c4c",t.lineWidth=2;for(const i of[52,128,204])t.beginPath(),t.moveTo(0,i),t.lineTo(256,i+3),t.stroke();t.fillStyle="#c8c8c8";for(let i=18;i<256;i+=32)for(const r of[52,128,204])t.beginPath(),t.arc(i,r,2,0,Math.PI*2),t.fill();const n=new le(s);return n.wrapS=_e,n.wrapT=_e,n.repeat.set(2,3),n}function px(s,t){const e=go(s,t),n=document.createElement("canvas");n.width=512,n.height=128;const i=n.getContext("2d");if(!i)throw new Error("Nie można utworzyć napisu sponsora");i.clearRect(0,0,512,128),i.fillStyle=Fn(e.secondary),i.font="bold 68px sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText(e.sponsor,256,58),i.fillStyle=Fn(e.accent),i.font="bold 18px sans-serif",i.fillText("RACE SYSTEMS",256,105);const r=new le(n);return r.colorSpace=jt,r.anisotropy=8,r}function mx(){const s=document.createElement("canvas");s.width=256,s.height=128;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć tekstury brudu");t.clearRect(0,0,256,128);let e=4421;const n=()=>(e=e*1664525+1013904223>>>0,e/4294967296);for(let r=0;r<420;r+=1)t.fillStyle=`rgba(70, 52, 34, ${.025+n()*.12})`,t.beginPath(),t.ellipse(n()*256,35+n()*93,1+n()*8,1+n()*4,n()*Math.PI,0,Math.PI*2),t.fill();const i=new le(s);return i.colorSpace=jt,i}function gx(){const s=document.createElement("canvas");s.width=256,s.height=256;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć tekstury gumy");t.fillStyle="#1b1d20",t.fillRect(0,0,256,256);let e=991;for(let i=0;i<12e3;i+=1){e=e*1664525+1013904223>>>0;const r=20+e%24;t.fillStyle=`rgb(${r},${r+1},${r+2})`,t.fillRect(e%256,(e>>>8)%256,1,1)}t.strokeStyle="rgba(5,7,9,0.65)",t.lineWidth=3;for(let i=18;i<256;i+=32)t.beginPath(),t.moveTo(0,i),t.lineTo(256,i+7),t.stroke();t.strokeStyle="rgba(105,110,112,0.16)",t.lineWidth=1;for(let i=22;i<256;i+=32)t.beginPath(),t.moveTo(0,i),t.lineTo(256,i+7),t.stroke();const n=new le(s);return n.wrapS=_e,n.wrapT=_e,n.repeat.set(3,2),n.colorSpace=jt,n.anisotropy=8,n}function vx(){const s=document.createElement("canvas");s.width=128,s.height=128;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć tekstury kombinezonu");t.fillStyle="#a0a0a0",t.fillRect(0,0,128,128);let e=771;for(let i=0;i<5e3;i+=1){e=e*1664525+1013904223>>>0;const r=125+e%70;t.fillStyle=`rgb(${r},${r},${r})`,t.fillRect(e%128,(e>>>8)%128,1,1)}const n=new le(s);return n.wrapS=_e,n.wrapT=_e,n.repeat.set(3,3),n}function xx(s,t){const e=go(s,t),n=document.createElement("canvas");n.width=256,n.height=256;const i=n.getContext("2d");if(!i)throw new Error("Nie można utworzyć malowania kasku");i.fillStyle=Fn(e.secondary),i.fillRect(0,0,256,256),i.fillStyle=Fn(e.base),i.beginPath(),i.moveTo(0,40),i.lineTo(256,0),i.lineTo(256,62),i.lineTo(0,102),i.closePath(),i.fill(),i.fillStyle=Fn(e.accent),i.fillRect(0,154,256,18),i.fillStyle="rgba(20,28,36,0.75)",i.font="bold 24px sans-serif",i.textAlign="center",i.fillText(e.sponsor,128,210);const r=new le(n);return r.colorSpace=jt,r.anisotropy=8,r}function _x(s){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");if(!e)throw new Error("Nie można utworzyć numeru pojazdu");e.clearRect(0,0,256,256),e.fillStyle="#f8fafc",e.beginPath(),e.arc(128,128,112,0,Math.PI*2),e.fill(),e.strokeStyle="#111827",e.lineWidth=10,e.stroke(),e.fillStyle="#111827",e.font="bold 154px sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(String(Os[s]??s+1),128,137);const n=new le(t);return n.colorSpace=jt,n.anisotropy=4,n}function yx(){const s=document.createElement("canvas");s.width=128,s.height=128;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć tekstury carbon");t.fillStyle="#20262d",t.fillRect(0,0,128,128);for(let n=0;n<128;n+=8)for(let i=0;i<128;i+=8){const r=(i/8+n/8)%2===0;t.fillStyle=r?"#2b333c":"#171d24",t.fillRect(i,n,8,8),t.strokeStyle=r?"rgba(190,210,225,0.12)":"rgba(0,0,0,0.22)",t.lineWidth=1,t.beginPath(),t.moveTo(i+1,n+4),t.lineTo(i+7,n+4),t.stroke()}const e=new le(s);return e.wrapS=_e,e.wrapT=_e,e.repeat.set(5,5),e.colorSpace=jt,e.anisotropy=4,e}function Mx(){const s=document.createElement("canvas");s.width=512,s.height=512;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć etykiety opony");t.clearRect(0,0,512,512),t.translate(256,256),t.fillStyle="#d9dee3",t.font="bold 29px sans-serif",t.textAlign="center",t.textBaseline="middle";const e="RACE  •  SLICK  •  RACE  •  SLICK  •  ";for(let i=0;i<8;i+=1)t.save(),t.rotate(i/8*Math.PI*2),t.translate(0,-190),t.fillText(e.slice(i*4,i*4+4),0,0),t.restore();t.strokeStyle="rgba(220,226,230,0.55)",t.lineWidth=3,t.beginPath(),t.arc(0,0,218,0,Math.PI*2),t.stroke(),t.beginPath(),t.arc(0,0,157,0,Math.PI*2),t.stroke();const n=new le(s);return n.colorSpace=jt,n.anisotropy=8,n}function Sx(s,t,e,n){const i=new tc,r=t/2,o=[new tt(s*.58,-r),new tt(s*.86,-r),new tt(s*.96,-r+.025),new tt(s,-r+.075),new tt(s,r-.075),new tt(s*.96,r-.025),new tt(s*.86,r),new tt(s*.58,r)],a=new uo(o,40);a.rotateZ(Math.PI/2),i.add(a,n.rubber);const c=new ye(s*.58,s*.58,t*.92,32,1,!0);c.rotateZ(Math.PI/2),i.add(c,n.darkMetal);const l=e*(r+.012),h=new Sn(s*.58,.012,8,40);h.rotateY(Math.PI/2),i.add(h,n.rim,[l+e*.025,0,0]);const u=new Sn(s*.76,.009,6,40);u.rotateY(Math.PI/2),i.add(u,n.rubber,[l,0,0]);const f=new qs(s*.84,64);f.rotateY(e*Math.PI/2),i.add(f,n.label,[l+e*.008,0,0]);for(const y of[-1,1]){const x=new Sn(s*.965,.012,6,48);x.rotateY(Math.PI/2),i.add(x,n.rubber,[y*(r-.07),0,0])}const d=new ye(s*.47,s*.47,.026,32);d.rotateZ(Math.PI/2),i.add(d,n.brake,[e*.02,0,0]);for(let y=0;y<10;y+=1){const x=y/10*Math.PI*2;i.add(Nt(.018,.024,s*.43,.006,1),n.rim,[e*(r+.045),Math.sin(x)*s*.27,Math.cos(x)*s*.27],[-x,0,0])}for(let y=0;y<12;y+=1){const x=y/12*Math.PI*2,_=new ye(.011,.011,.008,8);_.rotateZ(Math.PI/2),i.add(_,n.rubber,[e*.036,Math.sin(x)*s*.34,Math.cos(x)*s*.34])}i.add(Nt(.045,.1,.075,.018,2),n.caliper,[e*.075,s*.28,s*.15],[.25,0,0]);const m=new ye(s*.16,s*.16,t+.035,20);m.rotateZ(Math.PI/2),i.add(m,n.darkMetal);const v=new ye(s*.2,s*.2,.025,24);v.rotateZ(Math.PI/2),i.add(v,n.rim,[e*(r+.058),0,0]);const g=new ye(s*.075,s*.075,.03,6);g.rotateZ(Math.PI/2),i.add(g,n.darkMetal,[e*(r+.075),0,0]);const p=i.finalize();return p.rotation.order="YXZ",p}function wx(s,t){const e=new Ie,n=new Ie;e.add(n);const i=new tc,r=go(t,s),o=yx(),a=fx(),c=gx(),l=vx(),h=new Jn({color:16777215,map:dx(s,t),bumpMap:a,bumpScale:.0015,metalness:.22,roughness:.16,clearcoat:1,clearcoatRoughness:.035,envMapIntensity:1.8}),u=h.clone();u.map=null,u.color.set(s),u.needsUpdate=!0;const f=new Jn({color:r.secondary,metalness:.18,roughness:.18,clearcoat:.95,clearcoatRoughness:.055,envMapIntensity:1.55}),d=new Jn({color:r.accent,metalness:.2,roughness:.18,clearcoat:.95,clearcoatRoughness:.055,envMapIntensity:1.55}),m=new Et({color:16777215,map:o,metalness:.35,roughness:.48}),v=new Et({color:10133670,map:o,metalness:.1,roughness:.78}),g=new Et({color:197894,roughness:.96,metalness:0}),p=new Et({color:1120028,roughness:.86,side:Bt}),y=new Et({color:5858158,metalness:.82,roughness:.24}),x=new Et({color:10134701,metalness:.45,roughness:.26}),_=new Et({color:7041664,metalness:.65,roughness:.38}),E=new Et({color:16777215,map:c,roughness:.86,metalness:.02}),b=new Jn({color:465708,metalness:.65,roughness:.06,clearcoat:1,clearcoatRoughness:.035,transparent:!0,opacity:.94,side:Bt,envMapIntensity:2}),T=new Et({color:2701127,roughness:.72,bumpMap:l,bumpScale:.008}),C=new Et({color:2108214,roughness:.72}),w=new Et({color:2107956,roughness:.58}),M=new Jn({color:16777215,map:xx(t,s),metalness:.24,roughness:.14,clearcoat:1,clearcoatRoughness:.035,envMapIntensity:1.85}),L=new ve({map:mx(),transparent:!0,opacity:.16,depthWrite:!1,side:Bt}),U=new Et({color:16724016,emissive:9371648,emissiveIntensity:.75,roughness:.3}),z=new Et({color:16096779,metalness:.35,roughness:.32}),k=new ve({map:_x(t),transparent:!0,side:Bt,depthWrite:!1}),H=new ve({map:Mx(),transparent:!0,side:Bt,depthWrite:!1}),W=new ve({map:px(t,s),transparent:!0,side:Bt,depthWrite:!1});i.add(Wr([{z:-2.05,width:.4,bottomWidth:.3,bottom:.25,top:.62},{z:-1.65,width:.56,bottomWidth:.42,bottom:.2,top:.78},{z:-.95,width:.6,bottomWidth:.44,bottom:.18,top:.88,exponent:4.2},{z:-.35,width:.5,bottomWidth:.36,bottom:.18,top:.98,exponent:4.8},{z:.25,width:.46,bottomWidth:.34,bottom:.18,top:.88,exponent:4.8},{z:.95,width:.3,bottomWidth:.22,bottom:.2,top:.62,exponent:4},{z:1.65,width:.18,bottomWidth:.13,bottom:.22,top:.46,exponent:3.6},{z:2.28,width:.065,bottomWidth:.05,bottom:.25,top:.32,exponent:3}],28,{startZ:-.58,endZ:.48,halfAngle:.74}),h),i.add(Nt(1.18,.09,3.25,.035),m,[0,.17,-.1]),i.add(Nt(1.32,.055,.65,.025),v,[0,.15,-1.7]);const J=new qs(.28,32);J.rotateX(-Math.PI/2),i.add(J,p,[0,.69,-.05],[0,0,0],[1,1,1.55]);const q=new ye(.29,.25,.25,32,1,!0);i.add(q,p,[0,.8,-.05],[0,0,0],[1,1,1.55]);const lt=[];for(let B=0;B<48;B+=1){const G=B/48*Math.PI*2;lt.push([Math.cos(G)*.285,.955,-.05+Math.sin(G)*.49])}i.add(Fs(lt,.022,!0,64),v),i.add(Nt(.13,.025,.48,.012),d,[0,.555,1.12],[-.1,0,0]),i.add(Nt(.18,.018,.64,.008),f,[0,.535,1.12],[-.1,0,0]),i.add(Nt(.13,.025,.2,.012),d,[0,.5,1.98],[-.1,0,0]),i.add(Nt(.24,.018,.34,.008),v,[0,.505,1.92],[-.08,0,0]);for(const B of[-1,1])i.add(Nt(.014,.014,.82,.005),v,[B*.17,.43,1.35],[-.1,0,0]),i.add(Nt(.018,.018,1.2,.005),m,[B*.5,.48,-.48]);i.add(Fs([[-.25,.465,1.55],[0,.505,1.55],[.25,.465,1.55]],.004,!1,16),v);for(const B of[-.09,.09])for(const G of[1.82,2.02])i.add(new Fe(.01,8,6),y,[B,.515,G]);for(const B of[-1,1]){const G=rx([{z:-1.4,width:.2,bottomWidth:.12,bottom:.3,top:.52,exponent:4},{z:-1,width:.29,bottomWidth:.17,bottom:.24,top:.66,exponent:4.6},{z:-.2,width:.34,bottomWidth:.19,bottom:.19,top:.72,exponent:5},{z:.48,width:.27,bottomWidth:.15,bottom:.23,top:.6,exponent:4.6},{z:.82,width:.16,bottomWidth:.1,bottom:.28,top:.48,exponent:4}],8),nt={startZ:-.04,endZ:.44,side:B,halfAngle:.24};i.add(Wr(G,24,void 0,nt),u,[B*.6,0,0]);for(const[dt,wt,Wt]of ux[t%4]){const Q=B>0?dt:Math.PI-dt;i.add(ox(G,Q,wt,nt),Wt?d:f,[B*.6,0,0])}lx(i,[B*.6,.47,.84],.27,.19,m,g),hx(i,[B*.925,.46,.2],.48,.18,B,m,g),i.add(Nt(.025,.055,1.05,.008),d,[B*.935,.59,-.55]),i.add(Nt(.022,.022,1.3,.006),m,[B*.94,.43,-.3]),i.add(Nt(.24,.055,1.18,.018),v,[B*.6,.175,-.25]),i.add(Nt(.18,.035,1.05,.01),g,[B*.6,.145,-.25]);for(let dt=0;dt<3;dt+=1)i.add(Nt(.17,.022,.05,.007),m,[B*.68,.665,-.65-dt*.15]);ke(i,[B*.6,.735,.42],[B*.62,.735,-.25],.005,v,6),ke(i,[B*.62,.735,-.25],[B*.55,.68,-.9],.005,v,6);for(let dt=0;dt<4;dt+=1){const wt=.55-dt*.36;i.add(new Fe(.012,8,6),y,[B*.91,.54,wt])}i.add(Nt(.025,.14,.28,.02),m,[B*.86,.43,-1.2]);for(let dt=0;dt<3;dt+=1)i.add(Nt(.012,.012,.2,.004),y,[B*.875,.39+dt*.04,-1.2]);i.add(new we(.82,.24),L,[B*.946,.31,-.1],[0,B*Math.PI/2,0])}i.add(Wr([{z:-1.95,width:.1,bottomWidth:.07,bottom:.42,top:.58,exponent:3.4},{z:-1.55,width:.22,bottomWidth:.14,bottom:.35,top:.82,exponent:4},{z:-1.05,width:.29,bottomWidth:.18,bottom:.38,top:1,exponent:4.4},{z:-.9,width:.31,bottomWidth:.18,bottom:.42,top:1.3,exponent:4.2}],24),h),i.add(Wr([{z:-.9,width:.31,bottomWidth:.18,bottom:.42,top:1.3,exponent:4.2},{z:-.72,width:.3,bottomWidth:.18,bottom:.52,top:1.34,exponent:4.2},{z:-.42,width:.25,bottomWidth:.16,bottom:.52,top:1.3,exponent:4}],24),h),wh(i,[0,1.2,-.9],.22,.14,-1,h,g),wh(i,[0,1.25,-.42],.22,.14,1,h,g),i.add(Nt(.34,.1,.4,.04),v,[0,.79,-.32],[.12,0,0]),i.add(Nt(.3,.24,.055,.025),v,[0,.91,-.48],[-.12,0,0]),i.add(Nt(.045,.022,.36,.007),d,[-.1,.845,-.25],[.12,0,0]),i.add(Nt(.045,.022,.36,.007),d,[.1,.845,-.25],[.12,0,0]),i.add(Nt(.3,.3,.25,.07),T,[0,.98,-.25],[.18,0,0]);for(const B of[-1,1])i.add(Nt(.14,.13,.2,.05),T,[B*.15,1.075,-.25],[.12,0,B*.12]),i.add(Nt(.075,.018,.12,.008),f,[B*.15,1.145,-.25],[.12,0,0]);for(const B of[-1,1])i.add(Nt(.035,.24,.018,.006),C,[B*.09,1,-.105],[.18,0,B*.15]);i.add(Nt(.2,.035,.022,.007),C,[0,1,-.09],[.18,0,0]),i.add(Nt(.065,.055,.025,.008),y,[0,1,-.085],[.18,0,0]);const ft=cx(.205);i.add(ft,M,[0,1.23,-.16],[0,0,0],[.82,.9,1.1]),i.add(Fs([[0,1.385,-.36],[0,1.425,-.16],[0,1.385,.04]],.012,!1,16),d),i.add(Nt(.1,.02,.012,.005),v,[0,1.105,.035],[.12,0,0]),i.add(Sh(.207),g,[0,1.23,-.163],[0,0,0],[.82,.9,1.1]),i.add(Sh(.214),b,[0,1.23,-.16],[0,0,0],[.82,.9,1.1]),i.add(ax(.216),y,[0,1.23,-.153],[0,0,0],[.82,.9,1.1]),ke(i,[-.15,1.06,-.12],[-.17,.94,.02],.04,T,10),ke(i,[.15,1.06,-.12],[.17,.94,.02],.04,T,10);const gt=new Ie;gt.position.set(0,.96,.2),gt.rotation.x=.18;const Ft=new tc;Ft.add(new Sn(.12,.018,10,32),m),Ft.add(Nt(.18,.028,.034,.008),y),Ft.add(Nt(.075,.042,.021,.006),b,[0,.025,.02]);for(const B of[-1,1])Ft.add(new Fe(.052,16,10),w,[B*.105,0,.01],[0,0,0],[1,.78,1.2]),Ft.add(Nt(.035,.025,.06,.008),w,[B*.105,-.035,.025]),ke(Ft,[B*.105,0,.01],[B*.17,-.05,-.18],.032,T,10);gt.add(Ft.finalize()),i.add(Fs([[-.3,.98,-.34],[-.33,1.055,-.1],[-.2,1.085,.2],[0,1.075,.32],[.2,1.085,.2],[.33,1.055,-.1],[.3,.98,-.34]],.012,!1,48),m),ke(i,[0,1.075,.32],[0,.965,.43],.012,m,8);for(const B of[-1,1])ke(i,[B*.3,.98,-.34],[B*.32,.91,-.4],.014,m,8),ke(i,[B*.33,1.055,-.1],[B*.49,1.05,.27],.012,m,8),i.add(Nt(.13,.075,.055,.02),h,[B*.49,1.05,.3]),i.add(Nt(.09,.045,.01,.012),b,[B*.49,1.05,.33]);i.add(Ps(2,.43,.035),m,[0,.22,2.16],[-.08,0,0]),i.add(Ps(1.9,.18,.025),h,[0,.28,2.02],[-.18,0,0]),i.add(Ps(1.82,.14,.022),v,[0,.33,1.91],[-.22,0,0]);for(const B of[-1,1])i.add(Mh([[-.27,-.1],[.23,-.1],[.3,.02],[.18,.12],[-.2,.12],[-.29,.01]],.035),m,[B*1,.32,2.1]),i.add(Nt(.042,.025,.3,.008),h,[B*1,.435,2.1]),ke(i,[B*.25,.28,1.8],[B*.25,.43,2.08],.022,m,8);for(const B of[-.68,-.38,.38,.68])i.add(Nt(.018,.12,.28,.005),m,[B,.18,2.04],[-.08,0,0]);i.add(Ps(1.72,.4,.04),h,[0,.96,-2.13],[.08,0,0]),i.add(Ps(1.62,.16,.025),h,[0,1.02,-2],[.14,0,0]);for(const B of[-1,1]){i.add(Mh([[-.23,-.16],[.2,-.16],[.26,.1],[.12,.18],[-.18,.15],[-.25,.02]],.035),m,[B*.86,.94,-2.12]),i.add(Nt(.042,.025,.28,.008),h,[B*.86,1.09,-2.12]),i.add(new we(.24,.24),k,[B*.886,.96,-2.12],[0,B*Math.PI/2,0]),ke(i,[B*.3,.63,-1.73],[B*.3,.93,-2.04],.026,m,8),i.add(Nt(.22,.085,.04,.014),m,[B*.5,.48,-2.075]),i.add(Nt(.18,.055,.025,.012),U,[B*.5,.48,-2.1]);const G=new ye(.065,.065,.2,16);i.add(G,y,[B*.24,.34,-2.1],[Math.PI/2,0,0]),i.add(new qs(.045,16),m,[B*.24,.34,-2.205],[0,Math.PI,0])}i.add(Nt(.055,.035,.018,.008),U,[0,.4,-2.215]),i.add(Nt(1.12,.12,.58,.025),m,[0,.18,-1.94],[-.18,0,0]);for(const B of[-.42,-.21,0,.21,.42])i.add(Nt(.025,.18,.48,.006),v,[B,.2,-1.98],[-.18,0,0]);for(const B of[1.45,-1.45])for(const G of[-1,1]){const nt=[G*.91,B>0?.34:.38,B];ke(i,[G*.43,.34,B-.28],nt,.023,m,8),ke(i,[G*.43,.66,B-.28],nt,.023,m,8),ke(i,[G*.43,.34,B+.28],nt,.023,m,8),ke(i,[G*.43,.66,B+.28],nt,.023,m,8),ke(i,[G*.48,.48,B+.18],[G*.89,.42,B+.1],.016,y,8)}i.add(new we(.46,.46),k,[0,.515,1.72],[-Math.PI/2,0,0]),i.add(new we(.44,.44),k,[0,1.055,-2.13],[-Math.PI/2,0,Math.PI]),i.add(new we(.42,.105),W,[0,.555,1.25],[-Math.PI/2,0,0]);for(const B of[-1,1])i.add(new we(.42,.42),k,[B*.955,.59,-.62],[0,B*Math.PI/2,0]),i.add(new we(.4,.1),W,[B*.948,.47,-1.05],[0,B*Math.PI/2,0]);n.add(i.finalize()),n.add(gt);const Kt=[],Z=[],rt={rubber:E,rim:x,darkMetal:y,brake:_,caliper:z,label:H};for(const B of[1.45,-1.45])for(const G of[-1,1]){const nt=B>0?.34:.38,dt=B>0?.28:.32,wt=Sx(nt,dt,G,rt);wt.position.set(G*.94,nt,B),wt.userData.wheelRadius=nt,e.add(wt),Kt.push(wt),B>0&&Z.push(wt)}return e.userData.carDimensions={length:4.78,width:2.38,height:1.44},{group:e,body:n,wheels:Kt,frontWheels:Z,steeringWheel:gt}}function bx(s,t){const e=new Set;s.traverse(n=>{const i=n;if(!i.isMesh)return;const r=Array.isArray(i.material)?i.material:[i.material];for(const o of r)e.add(o)});for(const n of e)n instanceof Jn&&(n.envMap=t,n.needsUpdate=!0)}const bh=.42;function Tx(s){return(s%1+1)%1}function Ex(){const s=document.createElement("canvas");s.width=128,s.height=128;const t=s.getContext("2d");if(!t)throw new Error("Nie można utworzyć cienia kontaktowego");t.clearRect(0,0,128,128);const e=t.createRadialGradient(64,64,5,64,64,62);e.addColorStop(0,"rgba(0,0,0,0.62)"),e.addColorStop(.45,"rgba(0,0,0,0.38)"),e.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),t.fillStyle="rgba(0,0,0,0.32)";for(const i of[31,97])for(const r of[31,97])t.beginPath(),t.ellipse(i,r,10,14,0,0,Math.PI*2),t.fill();const n=new le(s);return n.colorSpace=jt,n}function Ax(s){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d");if(!e)throw new Error("Nie można utworzyć numeru pojazdu");e.fillStyle="#f8fafc",e.fillRect(0,0,128,128),e.fillStyle="#0f172a",e.font="bold 82px sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(String(s),64,69),e.strokeStyle="#94a3b8",e.lineWidth=6,e.strokeRect(3,3,122,122);const n=new le(t);return n.colorSpace=jt,n}class Th{constructor(t,e,n){D(this,"id");D(this,"name");D(this,"isPlayer");D(this,"track");D(this,"group");D(this,"shieldMesh");D(this,"contactShadow");D(this,"hitFlashMesh");D(this,"hitFlashMaterial");D(this,"startU");D(this,"maxSpeed");D(this,"acceleration",20);D(this,"launchAcceleration",36);D(this,"brake",32);D(this,"lane");D(this,"distance",0);D(this,"highestDistance",0);D(this,"speed",0);D(this,"steer",0);D(this,"heading",0);D(this,"throttle",0);D(this,"reverseLocked",!1);D(this,"slowTime",0);D(this,"shieldTime",0);D(this,"shieldActivationTime",0);D(this,"shieldBlockTime",0);D(this,"item",null);D(this,"finished",!1);D(this,"finishTime",null);D(this,"falling",!1);D(this,"fallen",!1);D(this,"verticalVelocity",0);D(this,"fallY",0);D(this,"fallPosition",new S);D(this,"fallVelocity",new S);D(this,"aiTargetLane");D(this,"aiDecisionTimer",0);D(this,"aiItemTimer",2);D(this,"laneVelocity",0);D(this,"impactVelocity",new S);D(this,"velocity",new S);D(this,"headingVelocity",0);D(this,"collisionRecoveryTime",0);D(this,"collisionLaneActive",!1);D(this,"fallRecoveryTimer",0);D(this,"skidTime",0);D(this,"skidDirection",0);D(this,"hitFlashTime",0);D(this,"initialLane");D(this,"collisionDistanceOffset",0);D(this,"frontWheels",[]);D(this,"wheels",[]);D(this,"wheelSpin",0);D(this,"bodyGroup",null);D(this,"steeringWheel",null);D(this,"bodyRoll",0);D(this,"bodyPitch",0);D(this,"previousGroupPosition",new S);D(this,"currentGroupPosition",new S);D(this,"previousGroupQuaternion",new Le);D(this,"currentGroupQuaternion",new Le);D(this,"previousBodyQuaternion",new Le);D(this,"currentBodyQuaternion",new Le);D(this,"previousWheelSpin",[]);D(this,"currentWheelSpin",[]);D(this,"visualSnapshotReady",!1);this.id=n.id,this.name=n.name,this.isPlayer=n.isPlayer,this.track=e,this.startU=n.startU,this.lane=n.lane,this.initialLane=n.lane,this.aiTargetLane=n.lane,this.maxSpeed=n.maxSpeed;const i=wx(n.color,n.id);this.group=i.group,this.bodyGroup=i.body,this.steeringWheel=i.steeringWheel,this.wheels.push(...i.wheels),this.frontWheels.push(...i.frontWheels),this.shieldMesh=new st(new Fe(1,12,6),new ve({color:6809849,transparent:!0,opacity:.28,depthWrite:!1,side:Bt,wireframe:!0,blending:mn})),this.shieldMesh.position.y=1.05,this.shieldMesh.scale.set(1.4,1.05,2.25),this.shieldMesh.visible=!1,this.group.add(this.shieldMesh),this.contactShadow=new st(new we(1,1),new ve({color:0,map:Ex(),transparent:!0,opacity:.52,alphaTest:.01,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,side:Bt})),this.contactShadow.rotation.x=-Math.PI/2,this.contactShadow.position.y=.012,this.contactShadow.scale.set(3.2,4.5,1),this.contactShadow.renderOrder=2,this.group.add(this.contactShadow),this.hitFlashMaterial=new ve({color:16765286,transparent:!0,opacity:0,depthWrite:!1,blending:mn}),this.hitFlashMesh=new st(new Fe(1.65,16,10),this.hitFlashMaterial),this.hitFlashMesh.position.y=1,this.hitFlashMesh.scale.set(1,.65,1.25),this.hitFlashMesh.visible=!1,this.hitFlashMesh.renderOrder=5,this.group.add(this.hitFlashMesh),t.add(this.group),this.updateVisual(0)}get routePosition(){return this.startU+this.distance/this.track.length}getCollisionPosition(t,e){return e.copy(t?this.previousGroupPosition:this.currentGroupPosition)}getCollisionQuaternion(t,e){return e.copy(t?this.previousGroupQuaternion:this.currentGroupQuaternion)}triggerHit(t,e){t==="projectile"?(this.hitFlashTime=bh,this.laneVelocity+=e*3):(this.skidTime=.9,this.skidDirection=e,this.laneVelocity+=e*2)}activateShield(){this.shieldTime=5,this.shieldActivationTime=.35,this.shieldBlockTime=0}triggerShieldBlock(){this.shieldBlockTime=.28}get u(){return Tx(this.routePosition)}get completedLaps(){const t=Math.max(this.highestDistance,this.distance-this.collisionDistanceOffset);return Math.max(0,Math.floor(this.startU+t/this.track.length))}recordProgress(){this.highestDistance=Math.max(this.highestDistance,this.distance-this.collisionDistanceOffset)}applyCollisionDisplacement(t,e){this.distance+=t,this.collisionDistanceOffset+=t,this.lane+=e}getVelocity(t){if(this.falling||this.fallen||this.finished)return t.set(0,0,0);const e=this.track.tangentAt(this.u);e.y=0,e.normalize();const n=new S(-e.z,0,e.x).normalize();if(this.isPlayer){const i=Math.atan2(e.x,e.z),r=new S(Math.sin(i-this.heading),0,Math.cos(i-this.heading));t.copy(r).multiplyScalar(this.speed),t.addScaledVector(n,this.laneVelocity)}else{const i=Ot.clamp(Math.abs(this.speed)/8,0,1),r=this.steer*5.5*i*(this.speed<0?-1:1);t.copy(e).multiplyScalar(this.speed),t.addScaledVector(n,r+this.laneVelocity)}return t.add(this.impactVelocity),t.y=0,t}reset(){this.distance=0,this.highestDistance=0,this.speed=0,this.steer=0,this.heading=0,this.throttle=0,this.reverseLocked=!1,this.lane=this.initialLane,this.aiTargetLane=this.initialLane,this.aiDecisionTimer=0,this.aiItemTimer=2,this.laneVelocity=0,this.impactVelocity.set(0,0,0),this.velocity.set(0,0,0),this.headingVelocity=0,this.collisionRecoveryTime=0,this.collisionLaneActive=!1,this.fallRecoveryTimer=0,this.collisionDistanceOffset=0,this.skidTime=0,this.skidDirection=0,this.hitFlashTime=0,this.hitFlashMesh.visible=!1,this.hitFlashMaterial.opacity=0,this.slowTime=0,this.shieldTime=0,this.shieldActivationTime=0,this.shieldBlockTime=0,this.shieldMesh.visible=!1,this.item=null,this.finished=!1,this.finishTime=null,this.falling=!1,this.fallen=!1,this.verticalVelocity=0,this.fallY=0,this.fallPosition.copy(this.track.positionAt(this.u,this.lane,fn)),this.fallVelocity.set(0,0,0),this.wheelSpin=0,this.bodyRoll=0,this.bodyPitch=0,this.updateVisual(0)}updateVisual(t,e=!1){this.hitFlashTime=Math.max(0,this.hitFlashTime-t),this.skidTime=Math.max(0,this.skidTime-t),this.shieldActivationTime=Math.max(0,this.shieldActivationTime-t),this.shieldBlockTime=Math.max(0,this.shieldBlockTime-t);const n=t===0||!this.visualSnapshotReady;for(;this.currentWheelSpin.length<this.wheels.length;)this.currentWheelSpin.push(0),this.previousWheelSpin.push(0);if(!n){this.previousGroupPosition.copy(this.currentGroupPosition),this.previousGroupQuaternion.copy(this.currentGroupQuaternion),this.previousBodyQuaternion.copy(this.currentBodyQuaternion);for(let g=0;g<this.wheels.length;g+=1)this.previousWheelSpin[g]=this.currentWheelSpin[g]}const i=this.track.positionAt(this.u,this.lane,fn),r=Math.max(0,Math.abs(this.lane)-Jt/2),o=Ot.clamp(r/8,0,1),a=this.track.groundHeightAt(i.x,i.z)+fn,l=this.isPlayer&&r>0&&i.y-a>2.2?0:o;this.falling||this.fallen?(i.copy(this.fallPosition),i.y=this.fallY):i.y=Ot.lerp(i.y,a,l),this.group.position.copy(i);const h=this.track.tangentAt(this.u),u=-Math.asin(Ot.clamp(h.y,-1,1));this.group.rotation.order="YXZ",this.group.rotation.y=Math.atan2(h.x,h.z)-this.heading,(this.falling||this.fallen)&&this.fallVelocity.lengthSq()>.001&&(this.group.rotation.y=Math.atan2(this.fallVelocity.x,this.fallVelocity.z)),this.group.rotation.x=Ot.lerp(u,0,o),this.group.rotation.z=0;const f=Math.min(Math.abs(this.speed)/this.maxSpeed,1),d=1-Math.exp(-8*t),m=this.skidTime>0?this.skidDirection*.09*(this.skidTime/.9):0;this.bodyRoll=Ot.lerp(this.bodyRoll,-this.steer*f*.055+m,d),this.bodyPitch=Ot.lerp(this.bodyPitch,-this.throttle*f*.012,d),this.bodyGroup&&(this.bodyGroup.rotation.z=this.bodyRoll,this.bodyGroup.rotation.x=this.bodyPitch,this.bodyGroup.rotation.y=0);const v=this.steer*.35;this.steeringWheel&&this.steeringWheel.rotation.set(.18,0,v,"XYZ"),this.wheelSpin+=this.speed*t/.48;for(let g=0;g<this.wheels.length;g+=1){const p=this.wheels[g],y=p.userData.wheelRadius??.48,x=this.wheelSpin*(.48/y),_=this.frontWheels.includes(p)?v:0;p.rotation.set(x,_,0,"YXZ"),this.currentWheelSpin[g]=x}if(this.contactShadow.visible=!this.falling,this.contactShadow.material.opacity=this.fallen?.28:.52,this.shieldMesh.visible=this.shieldTime>0||this.shieldActivationTime>0||this.shieldBlockTime>0,this.shieldMesh.visible){const g=this.shieldActivationTime/.35,p=this.shieldBlockTime/.28,y=this.shieldTime>0&&this.shieldTime<=1,x=y?18:8,E=(1+Math.sin(performance.now()*.001*x)*(y?.08:.035))*(1+g*.35)*(1+p*.18);this.shieldMesh.scale.set(1.4*E,1.05*E,2.25*E);const b=this.shieldMesh.material;b.color.setHex(p>0?16708551:6809849),b.opacity=p>0?.2+p*.55:y?.42+Math.sin(performance.now()*.018)*.14:.28}if(this.hitFlashMesh.visible=this.hitFlashTime>0,this.hitFlashMesh.visible){const g=this.hitFlashTime/bh;this.hitFlashMaterial.opacity=.62*g;const p=1+(1-g)*.35;this.hitFlashMesh.scale.set(p,.65*p,1.25*p)}if(this.currentGroupPosition.copy(this.group.position),this.currentGroupQuaternion.copy(this.group.quaternion),this.bodyGroup&&this.currentBodyQuaternion.copy(this.bodyGroup.quaternion),n&&!e){this.previousGroupPosition.copy(this.currentGroupPosition),this.previousGroupQuaternion.copy(this.currentGroupQuaternion),this.previousBodyQuaternion.copy(this.currentBodyQuaternion);for(let g=0;g<this.wheels.length;g+=1)this.previousWheelSpin[g]=this.currentWheelSpin[g]}this.visualSnapshotReady=!0}syncAfterCollision(){this.updateVisual(0,!0)}interpolateVisual(t){if(!this.visualSnapshotReady)return;const e=Ot.clamp(t,0,1);this.group.position.lerpVectors(this.previousGroupPosition,this.currentGroupPosition,e),this.group.quaternion.slerpQuaternions(this.previousGroupQuaternion,this.currentGroupQuaternion,e),this.bodyGroup&&this.bodyGroup.quaternion.slerpQuaternions(this.previousBodyQuaternion,this.currentBodyQuaternion,e);const n=this.steer*.35;this.steeringWheel&&this.steeringWheel.rotation.set(.18,0,n,"XYZ");for(let i=0;i<this.wheels.length;i+=1){const r=Ot.lerp(this.previousWheelSpin[i],this.currentWheelSpin[i],e),o=this.wheels[i],a=this.frontWheels.includes(o)?n:0;this.wheels[i].rotation.set(r,a,0,"YXZ")}}beginFall(){if(this.falling||this.fallen)return;const t=this.track.tangentAt(this.u),e=Math.sign(this.lane)||Math.sign(this.heading)||1,n=new S(-t.z,0,t.x).normalize().multiplyScalar(e),i=Math.atan2(t.x,t.z)-this.heading,r=new S(Math.sin(i),0,Math.cos(i));this.fallPosition.copy(this.track.positionAt(this.u,this.lane,fn)),this.fallY=this.fallPosition.y,this.fallVelocity.copy(r).multiplyScalar(this.speed).add(this.impactVelocity),this.fallRecoveryTimer=this.isPlayer?0:1.2;const o=Math.max(4,Math.abs(this.speed)*.3),a=this.fallVelocity.dot(n);a<o&&this.fallVelocity.addScaledVector(n,o-a),this.verticalVelocity=t.y*this.speed*Math.cos(this.heading),this.falling=!0,this.speed=0,this.throttle=0,this.steer=0}recoverToTrack(){this.falling=!1,this.fallen=!1,this.verticalVelocity=0,this.lane=0,this.heading=0,this.speed=0,this.throttle=0,this.reverseLocked=!1,this.steer=0,this.laneVelocity=0,this.impactVelocity.set(0,0,0),this.velocity.set(0,0,0),this.headingVelocity=0,this.collisionRecoveryTime=0,this.collisionLaneActive=!1,this.fallRecoveryTimer=0,this.skidTime=0,this.skidDirection=0,this.hitFlashTime=0,this.hitFlashMesh.visible=!1,this.hitFlashMaterial.opacity=0,this.fallVelocity.set(0,0,0),this.fallPosition.copy(this.track.positionAt(this.u,0,fn)),this.fallY=this.fallPosition.y,this.bodyRoll=0,this.bodyPitch=0,this.updateVisual(0)}createModel(t,e){this.frontWheels.length=0,this.wheels.length=0;const n=new Ie,i=new Jn({color:t,roughness:.28,metalness:.35,clearcoat:.65,clearcoatRoughness:.18}),r=new xt(t).multiplyScalar(.45),o=new Et({color:r,roughness:.32,metalness:.35}),a=new Et({color:1976635,roughness:.7}),c=new Et({color:16317180,roughness:.3,metalness:.25}),l=new Et({color:9741240,roughness:.24,metalness:.8}),h=new Et({color:1120295,roughness:.88}),u=new Et({color:16708551,emissive:16498468,emissiveIntensity:1.1}),f=new Et({color:15680580,emissive:10033947,emissiveIntensity:.8}),d=new Et({color:988970,roughness:.16,metalness:.65}),m=new Et({color:14870768,roughness:.6}),v=new Et({color:e%2===0?16317180:16639626,roughness:.5}),g=Ax(e),p=(G,nt,dt,wt)=>{const Wt=nt.clone().sub(G),Q=new st(new ye(dt,dt,Wt.length(),8),wt);Q.position.copy(G).add(nt).multiplyScalar(.5),Q.quaternion.setFromUnitVectors(new S(0,1,0),Wt.normalize()),n.add(Q)},y=new st(new Qt(1.65,.22,3),a);y.position.y=.43,n.add(y);const x=new st(new Qt(1.25,.12,2.5),l);x.position.y=.29,n.add(x);const _=new Qs;_.moveTo(-.72,-1.5),_.lineTo(.72,-1.5),_.lineTo(.96,-.45),_.lineTo(.68,1.25),_.quadraticCurveTo(0,1.75,-.68,1.25),_.lineTo(-.96,-.45),_.closePath();const E=new fs(_,{depth:.38,steps:1,bevelEnabled:!0,bevelThickness:.08,bevelSize:.08,bevelSegments:3});E.rotateX(Math.PI/2),E.translate(0,1,0);const b=new st(E,i);n.add(b);const T=new st(new Fe(.58,16,10),i);T.scale.set(1,.45,1.35),T.position.set(0,.78,1.05),n.add(T);const C=new st(new Qt(.22,.04,1.25),c);C.position.set(0,1.04,.65),C.rotation.x=-.08,n.add(C);const w=new st(new Fe(.58,20,12),i);w.scale.set(.72,.28,1.35),w.position.set(0,.98,.35),n.add(w);for(const G of[-1,1]){const nt=new st(new fo(.28,.95,5,10),i);nt.rotation.x=Math.PI/2,nt.position.set(G*.9,.68,-.1),n.add(nt);const dt=new st(new Qt(.05,.1,1.1),c);dt.position.set(G*1,.87,.05),n.add(dt);const wt=new st(new Qt(.08,.24,.42),a);wt.position.set(G*.91,.76,.62),wt.rotation.y=G*.18,n.add(wt)}const M=new st(new Fe(.65,18,12),a);M.scale.set(1,.45,1.15),M.position.set(0,1.08,-.35),n.add(M);const L=new st(new Sn(.58,.055,6,20),l);L.rotation.x=Math.PI/2,L.scale.z=1.15,L.position.set(0,1.18,-.35),n.add(L);const U=new st(new ye(.24,.31,.48,10),m);U.position.set(0,1.34,-.35),n.add(U),p(new S(-.23,1.48,-.25),new S(-.27,1.18,.25),.07,m),p(new S(.23,1.48,-.25),new S(.27,1.18,.25),.07,m);const z=new st(new Sn(.25,.045,6,16),a);z.position.set(0,1.2,.28),n.add(z);const k=new st(new Fe(.38,18,14),i);k.position.set(0,1.76,-.28),k.scale.set(1,1.05,1),n.add(k);const H=new st(new Fe(.39,20,12),d);H.scale.set(.9,.38,.32),H.position.set(0,1.79,.25),H.rotation.x=-.12,n.add(H);const W=new st(new Fe(.395,16,8),new Et({color:3718648,roughness:.12,metalness:.5,transparent:!0,opacity:.32}));W.scale.set(.72,.12,.2),W.position.set(0,1.86,.35),n.add(W);const J=new st(new Qt(.08,.05,.52),c);J.position.set(0,2.14,-.28),n.add(J);for(const G of[-1,1]){p(new S(G*.48,1.12,.35),new S(G*.65,1.28,.42),.025,l);const nt=new st(new Qt(.25,.12,.18),c);nt.position.set(G*.65,1.28,.42),n.add(nt)}const q=new st(new Qt(2.15,.1,.45),o);q.position.set(0,.52,1.62),n.add(q);const lt=new st(new Qt(1.8,.04,.12),c);lt.position.set(0,.59,1.65),n.add(lt);const ft=new st(new Qt(2,.055,.28),i);ft.position.set(0,.61,1.43),ft.rotation.x=-.18,n.add(ft);for(const G of[-1.08,1.08]){const nt=new st(new Qt(.08,.42,.55),c);nt.position.set(G,.62,1.62),n.add(nt)}for(const G of[-.62,.62]){const nt=new st(new Qt(.1,.65,.12),a);nt.position.set(G,1.18,-1.35),n.add(nt)}const gt=new st(new Qt(1.95,.08,.48),i);gt.position.set(0,1.42,-1.42),gt.rotation.x=-.12,n.add(gt);const Ft=new st(new Qt(1.45,.035,.14),c);Ft.position.set(0,1.49,-1.42),n.add(Ft);const Kt=new st(new Qt(2.05,.055,.3),o);Kt.position.set(0,1.51,-1.58),Kt.rotation.x=-.2,n.add(Kt);for(const G of[-.98,.98]){const nt=new st(new Qt(.07,.32,.5),a);nt.position.set(G,1.38,-1.42),n.add(nt)}const Z=new st(new Qt(1.3,.16,.45),a);Z.position.set(0,.42,-1.55),n.add(Z);for(const G of[-.45,0,.45]){const nt=new st(new Qt(.06,.28,.5),l);nt.position.set(G,.42,-1.58),n.add(nt)}for(const G of[-1,1])for(const nt of[-1,1])p(new S(G*.55,.48,nt*.75),new S(G*.98,.48,nt),.045,l),p(new S(G*.55,.32,nt*.75),new S(G*.98,.38,nt),.035,a);for(const G of[-1.15,1.15])for(const nt of[-1.05,1.05]){const dt=new Ie;dt.position.set(G,.48,nt),dt.rotation.order="YXZ";const wt=new st(new ye(.48,.48,.38,20),h);wt.rotation.z=Math.PI/2,dt.add(wt);const Wt=new st(new Sn(.39,.075,6,20),h);Wt.rotation.y=Math.PI/2,dt.add(Wt);const Q=new st(new ye(.27,.27,.4,16),l);Q.rotation.z=Math.PI/2,dt.add(Q);const at=new st(new ye(.22,.22,.41,16),a);at.rotation.z=Math.PI/2,dt.add(at);const I=new st(new ye(.1,.1,.44,8),c);I.rotation.z=Math.PI/2,dt.add(I);for(let Pt=0;Pt<5;Pt+=1){const ot=new st(new Qt(.06,.42,.065),l);ot.rotation.x=Pt/5*Math.PI*2,dt.add(ot)}n.add(dt),this.wheels.push(dt),nt>0&&this.frontWheels.push(dt)}for(const G of[-.48,.48]){const nt=new st(new Qt(.28,.14,.08),u);nt.position.set(G,.76,1.78),n.add(nt);const dt=new st(new Qt(.32,.12,.07),f);dt.position.set(G,.72,-1.66),n.add(dt)}const rt=new st(new Qt(.52,.26,.05),v);rt.position.set(0,.68,1.84),n.add(rt);const B=new st(new we(.46,.22),new ve({map:g}));B.position.set(0,.68,1.87),n.add(B);for(const G of[-.35,.35]){const nt=new st(new ye(.09,.12,.35,10),l);nt.rotation.x=Math.PI/2,nt.position.set(G,.48,-1.68),n.add(nt)}return n.traverse(G=>{G instanceof st&&(G.castShadow=!0,G.receiveShadow=!0)}),n}}const Nc=["left","right","gas","brake"],Cx=[...Nc,"item","pause","restart","recovery"],Xr=12;function Eh(s){const t=document.querySelector(s);if(!t)throw new Error(`Brak elementu ${s}`);return t}function Ls(s){return Nc.includes(s)}function Ah(s){return s==="left"||s==="right"?"steering":"pedals"}class Rx{constructor(t){D(this,"root");D(this,"rotateScreen");D(this,"capable");D(this,"buttons",new Map);D(this,"pointers",new Map);D(this,"held",new Map);D(this,"portrait",null);D(this,"releaseAll",()=>{var t;for(const e of[...this.pointers.keys()])this.releasePointer(e);for(const e of Nc){const n=this.held.get(e);n&&n.size>0&&(n.clear(),this.callbacks.onHoldChange(e,!1)),(t=this.buttons.get(e))==null||t.classList.remove("active")}});D(this,"onRootPointerDown",t=>{if(t.pointerType==="mouse"&&t.button!==0)return;const e=t.target instanceof Element?t.target.closest("[data-touch-action]"):null,n=e==null?void 0:e.dataset.touchAction;if(n&&!Ls(n))return;const i=n&&Ls(n)?[Ah(n)]:["steering","pedals"],r=this.findHoldCandidate(t.clientX,t.clientY,i);r&&this.onPointerDown(t,r.action,r.button)});D(this,"onPointerMove",t=>{const e=this.pointers.get(t.pointerId);if(!e)return;t.preventDefault();const n=this.findHoldCandidate(t.clientX,t.clientY,[e.group]);this.setPointerAction(e,(n==null?void 0:n.action)??null,(n==null?void 0:n.button)??e.button)});D(this,"onPointerEnd",t=>{this.pointers.has(t.pointerId)&&(t.preventDefault(),this.releasePointer(t.pointerId))});D(this,"onVisibilityChange",()=>{document.hidden&&this.releaseAll()});D(this,"preventDefault",t=>{t.preventDefault()});D(this,"refreshOrientation",()=>{if(!this.capable)return;const t=window.innerHeight>window.innerWidth;this.portrait!==t&&(this.portrait=t,document.documentElement.classList.toggle("touch-portrait",t),this.root.classList.toggle("hidden",t),this.rotateScreen.classList.toggle("hidden",!t),t&&this.releaseAll(),this.callbacks.onPortraitChange(t))});if(this.callbacks=t,this.root=Eh("#touch-controls"),this.rotateScreen=Eh("#rotate-screen"),this.capable=navigator.maxTouchPoints>0||window.matchMedia("(pointer: coarse)").matches||window.matchMedia("(any-pointer: coarse)").matches,document.documentElement.classList.toggle("touch-capable",this.capable),this.capable){for(const e of document.querySelectorAll("[data-touch-action]")){const n=e.dataset.touchAction;Cx.includes(n)&&(this.buttons.set(n,e),Ls(n)&&this.held.set(n,new Set))}this.bindEvents()}this.refreshOrientation()}isHeld(t){var e;return(((e=this.held.get(t))==null?void 0:e.size)??0)>0}setRecoveryVisible(t){var e;(e=this.buttons.get("recovery"))==null||e.classList.toggle("hidden",!t)}setRaceControlsVisible(t){var e;for(const n of[".touch-steering",".touch-pedals",".touch-item"])(e=this.root.querySelector(n))==null||e.classList.toggle("hidden",!t)}bindEvents(){var t;for(const[e,n]of this.buttons)Ls(e)||n.addEventListener("pointerdown",i=>{this.onPointerDown(i,e,n)}),n.addEventListener("lostpointercapture",i=>{const r=this.pointers.get(i.pointerId);(r==null?void 0:r.captureButton)===n&&this.releasePointer(i.pointerId)});window.addEventListener("pointerdown",this.onRootPointerDown,{capture:!0}),window.addEventListener("pointermove",this.onPointerMove,{passive:!1}),window.addEventListener("pointerup",this.onPointerEnd),window.addEventListener("pointercancel",this.onPointerEnd),window.addEventListener("blur",this.releaseAll),window.addEventListener("pagehide",this.releaseAll),window.addEventListener("resize",this.refreshOrientation),window.addEventListener("orientationchange",this.refreshOrientation),(t=window.visualViewport)==null||t.addEventListener("resize",this.refreshOrientation),document.addEventListener("visibilitychange",this.onVisibilityChange),document.addEventListener("gesturestart",this.preventDefault),document.addEventListener("gesturechange",this.preventDefault),document.addEventListener("gestureend",this.preventDefault),document.addEventListener("dblclick",this.preventDefault),document.addEventListener("touchmove",this.preventDefault,{passive:!1}),document.addEventListener("contextmenu",this.preventDefault)}findHoldCandidate(t,e,n){const r=n.flatMap(a=>a==="steering"?["left","right"]:["gas","brake"]).flatMap(a=>{const c=this.buttons.get(a);if(!c||c.classList.contains("hidden"))return[];const l=c.getBoundingClientRect();if(l.width===0||l.height===0)return[];const h={left:l.left-Xr,right:l.right+Xr,top:l.top-Xr,bottom:l.bottom+Xr};if(!(t>=h.left&&t<=h.right&&e>=h.top&&e<=h.bottom))return[];const f=t>=l.left&&t<=l.right&&e>=l.top&&e<=l.bottom,d=Math.hypot(t-(l.left+l.right)/2,e-(l.top+l.bottom)/2);return[{action:a,button:c,insideVisible:f,distance:d}]});r.sort((a,c)=>Number(c.insideVisible)-Number(a.insideVisible)||a.distance-c.distance);const o=r[0];return o?{action:o.action,button:o.button}:null}onPointerDown(t,e,n){if(t.pointerType==="mouse"&&t.button!==0)return;if(t.preventDefault(),t.stopPropagation(),!Ls(e)){this.callbacks.onAction(e);return}this.releasePointer(t.pointerId);const i={id:t.pointerId,group:Ah(e),action:null,button:n,captureButton:n};this.pointers.set(t.pointerId,i),this.setPointerAction(i,e,n);try{n.setPointerCapture(t.pointerId)}catch{}}setPointerAction(t,e,n){t.action===e&&t.button===n||(t.action&&this.removeHeld(t,t.action),t.action=e,t.button=n,e&&this.addHeld(t,e,n))}addHeld(t,e,n){const i=this.held.get(e);i&&(i.size===0&&this.callbacks.onHoldChange(e,!0),i.add(t.id),n.classList.add("active"))}removeHeld(t,e){const n=this.held.get(e);n==null||n.delete(t.id),(n==null?void 0:n.size)===0&&this.callbacks.onHoldChange(e,!1),this.updateButton(t.button,e)}releasePointer(t){const e=this.pointers.get(t);if(e){this.pointers.delete(t),e.action&&this.removeHeld(e,e.action);try{e.captureButton.hasPointerCapture(t)&&e.captureButton.releasePointerCapture(t)}catch{}}}updateButton(t,e){var n;t.classList.toggle("active",(((n=this.held.get(e))==null?void 0:n.size)??0)>0)}}const Nu={"Światło, niebo i odbicia…":13,"Siatka i promienie trasy…":44,"Teren i podłoże…":150,"Nawierzchnia asfaltu…":42,"Krawężniki i pobocza…":26,"Szczegóły toru…":31,"Zabudowa i znaki…":31,"Podpory mostu…":38,"Drzewa i krzewy…":85,"Trawa i roślinność…":197,"Kamienie i kwiaty…":18,"Góry i horyzont…":894,"Chmury…":22,"Światła i cienie…":34,"Odbicia otoczenia…":119,"Postprocessing i bloomy…":31,"Samochód gracza…":63,"Samochód Czerwony…":33,"Samochód Zielony…":51,"Samochód Żółty…":49,"Odbicia aut i skrzynki…":37,"Sterowanie i interfejs…":33,"Wczytuję tekstury GPU…":34,"Kompiluję shadery sceny…":60,"Efekty i światła: 1/4…":58,"Efekty i światła: 2/4…":58,"Efekty i światła: 3/4…":58,"Efekty i światła: 4/4…":58,"Rozgrzewam postprocessing i efekty…":150,"Allokuję bufory GPU…":34,"Gotowe i zniknięcie…":516},ec={"Światło, niebo i odbicia…":53,"Siatka i promienie trasy…":37,"Teren i podłoże…":798,"Nawierzchnia asfaltu…":177,"Krawężniki i pobocza…":74,"Szczegóły toru…":97,"Zabudowa i znaki…":68,"Podpory mostu…":62,"Drzewa i krzewy…":333,"Trawa i roślinność…":1161,"Kamienie i kwiaty…":24,"Góry i horyzont…":5263,"Chmury…":23,"Światła i cienie…":34,"Odbicia otoczenia…":213,"Postprocessing i bloomy…":36,"Samochód gracza…":282,"Samochód Czerwony…":199,"Samochód Zielony…":193,"Samochód Żółty…":200,"Odbicia aut i skrzynki…":26,"Sterowanie i interfejs…":53,"Wczytuję tekstury GPU…":31,"Kompiluję shadery sceny…":105,"Efekty i światła: 1/4…":125,"Efekty i światła: 2/4…":125,"Efekty i światła: 3/4…":125,"Efekty i światła: 4/4…":125,"Rozgrzewam postprocessing i efekty…":132,"Allokuję bufory GPU…":16,"Gotowe i zniknięcie…":498},Ch=100,ra=.08,Px=.995;function Rh(s,t,e){return Math.max(t,Math.min(e,s))}function Lx(){const s=/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent),t=window.matchMedia("(pointer: coarse)").matches;return s||t?ec:Nu}function Ix(){return new Promise(s=>{requestAnimationFrame(()=>requestAnimationFrame(()=>s()))})}function Dx(){return window.__turboLoader??null}class Ux{constructor(t){D(this,"stageTimes",Lx());D(this,"loadingStartedAt",performance.now());D(this,"totalPlanned",Object.values(Nu).reduce((t,e)=>t+e,0));D(this,"currentLabel",null);D(this,"stageStartedAt",0);D(this,"completedActual",0);D(this,"completedPlanned",0);D(this,"lastValue",ra);D(this,"lastLabel","");D(this,"displayLabel","");D(this,"running",!0);D(this,"frame",0);D(this,"tick",()=>{this.running&&(this.render(),this.frame=requestAnimationFrame(this.tick))});this.loader=t,this.stageTimes===ec&&(this.totalPlanned=Object.values(ec).reduce((e,n)=>e+n,0)),this.frame=requestAnimationFrame(this.tick)}planned(t){return this.stageTimes[t]??Ch}render(){var f;if(!this.currentLabel)return;const t=performance.now(),e=Math.max(0,t-this.loadingStartedAt),n=Math.max(0,t-this.stageStartedAt),i=this.planned(this.currentLabel),r=Math.max(0,this.totalPlanned-this.completedPlanned),o=Math.max(0,r-i),a=this.completedPlanned>0?Rh(this.completedActual/this.completedPlanned,.25,8):1,c=Math.max(0,i*a-n),l=e+c+o*a,h=l>0?Rh(e/l,0,1):0,u=Math.min(Px,ra+(1-ra)*h);(u>this.lastValue+1e-4||this.lastLabel!==this.currentLabel)&&(this.lastValue=Math.max(this.lastValue,u),this.lastLabel=this.currentLabel,(f=this.loader)==null||f.update(this.lastValue,this.displayLabel||this.currentLabel))}async step(t,e=t){var i;const n=performance.now();t!==this.currentLabel&&(this.currentLabel&&(this.completedActual+=Math.max(0,n-this.stageStartedAt),this.completedPlanned+=this.planned(this.currentLabel)),t in this.stageTimes||(this.totalPlanned+=Ch),this.currentLabel=t,this.displayLabel=e,this.stageStartedAt=n,this.lastLabel="",(i=this.loader)==null||i.update(this.lastValue,e)),this.render(),await Ix()}stop(){this.running=!1,cancelAnimationFrame(this.frame)}finish(){var t;this.stop(),this.currentLabel=null,this.lastValue=1,(t=this.loader)==null||t.update(1,"Gotowe. Za chwilę start!")}}function Nx(s,t){const e=new Set;t.environment instanceof Ae&&e.add(t.environment),t.background instanceof Ae&&e.add(t.background),t.traverse(n=>{const i="material"in n?Array.isArray(n.material)?n.material:[n.material]:[];for(const r of i)if(r)for(const o of Object.values(r))o instanceof Ae&&e.add(o)});for(const n of e)s.initTexture(n)}const Is=3,Ph=Jt/2+24,Ds=Jt/2-1.5,zx=2.4,oa=.8,Lh=2.2,Fx=18,Us=new S(-90,52,38),Ih=11127263,Ox=3.5,Bx=.45,kx=.45,Vx=.55,gi=1/240,zu=.25,Dh=Math.ceil(zu/gi),Gx={projectile:"Pocisk",hazard:"Plama oleju",shield:"Tarcza"},Hx={projectile:"Użyto pocisku!",hazard:"Użyto plamy oleju!",shield:"Użyto tarczy!"};function Ve(s){const t=document.getElementById(s);if(!t)throw new Error(`Brak elementu #${s}`);return t}function be(s,t,e){return Math.max(t,Math.min(e,s))}function jn(s){return Math.atan2(Math.sin(s),Math.cos(s))}function qi(s,t,e,n){return Ot.lerp(s,t,1-Math.exp(-e*n))}function Wx(s,t,e,n){const i=Math.max(1,t),r=be(s/i,-.999999999,.999999999),o=e/i*n;return i*Math.tanh(Math.atanh(r)+o)}function Uh(s,t,e,n){if(s===0)return 0;const i=Math.sign(s),o=(Math.abs(s)+e/n)*Math.exp(-n*t)-e/n;return o<=0?0:i*o}function Nh(s){const t=Math.floor(s/60),e=Math.floor(s%60),n=Math.floor(s%1*1e3);return`${String(t).padStart(2,"0")}:${String(e).padStart(2,"0")}.${String(n).padStart(3,"0")}`}class Xx{constructor(t){D(this,"renderer");D(this,"composer");D(this,"scene",new Mc);D(this,"camera");D(this,"track");D(this,"karts",[]);D(this,"player");D(this,"items");D(this,"impactEffects");D(this,"ui",{lap:Ve("lap-counter"),position:Ve("position-counter"),time:Ve("time-counter"),speed:Ve("speed-counter"),itemName:Ve("item-name"),itemSlot:Ve("item-slot"),countdown:Ve("countdown"),countdownText:Ve("countdown-text"),pause:Ve("pause-screen"),results:Ve("results-screen"),resultsTitle:Ve("results-title"),resultsList:Ve("results-list"),restartButton:Ve("restart-button"),toast:Ve("toast"),recovery:Ve("recovery-screen")});D(this,"state","countdown");D(this,"countdown",3);D(this,"startFlash",0);D(this,"raceTime",0);D(this,"lastFrame",performance.now());D(this,"raceAccumulator",0);D(this,"toastTimer",null);D(this,"keys",new Set);D(this,"touchControls",null);D(this,"portraitPaused",!1);D(this,"cameraDesired",new S);D(this,"cameraLook",new S);D(this,"cameraForward",new S);D(this,"cameraCarForward",new S);D(this,"cameraOffset",new S);D(this,"cameraDesiredOffset",new S);D(this,"cameraPreviousOffset",new S);D(this,"cameraLookOffset",new S);D(this,"cameraDesiredLookOffset",new S);D(this,"cameraPreviousLookOffset",new S);D(this,"cameraRenderOffset",new S);D(this,"cameraRenderLookOffset",new S);D(this,"cameraTrackOutward",new S);D(this,"cameraHeading",0);D(this,"cameraDistance",11.7);D(this,"cameraSpeed",0);D(this,"cameraInitialized",!1);D(this,"cameraFallView",!1);D(this,"kartCollisionCooldowns",new Map);D(this,"kartContactPairs",new Set);D(this,"sun",null);D(this,"sky",null);D(this,"carReflectionTarget",null);D(this,"sunFocus",new S);D(this,"sunLightSpace",new S);D(this,"sunSnappedFocus",new S);D(this,"onKeyDown",t=>{if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(t.code)&&t.preventDefault(),this.keys.add(t.code),!t.repeat){if(t.code==="Space"&&this.usePlayerItem(),t.code==="KeyE"&&!this.portraitPaused&&this.state==="racing"&&(this.player.falling||this.player.fallen)){this.recoverPlayer();return}t.code==="KeyR"&&this.restart(),t.code==="KeyP"&&this.togglePause(),t.code==="Enter"&&this.state==="finished"&&this.restart()}});D(this,"onKeyUp",t=>{this.keys.delete(t.code),(t.code==="KeyS"||t.code==="ArrowDown")&&(this.player.reverseLocked=!1)});D(this,"animate",t=>{const e=be((t-this.lastFrame)/1e3,0,zu);if(this.lastFrame=t,this.portraitPaused)for(const i of this.karts)i.updateVisual(0);else if(this.state==="countdown")this.countdown-=e,this.countdown>0?this.ui.countdownText.textContent=String(Math.max(1,Math.ceil(this.countdown))):(this.state="racing",this.startFlash=.8,this.ui.countdownText.textContent="START!");else if(this.state==="racing"){this.startFlash>0&&(this.startFlash-=e,this.startFlash<=0&&this.ui.countdown.classList.add("hidden")),this.raceAccumulator+=e;let i=0;for(;this.raceAccumulator+1e-9>=gi&&this.state==="racing"&&i<Dh;)this.updateRace(gi),this.raceAccumulator-=gi,i+=1;(this.state!=="racing"||i===Dh)&&(this.raceAccumulator=0)}else for(const i of this.karts)i.updateVisual(this.state==="paused"?0:e);let n=1;if(this.state==="racing"&&!this.portraitPaused){n=be(this.raceAccumulator/gi,0,1);for(const i of this.karts)i.interpolateVisual(n);this.items.interpolate(n)}this.interpolateCamera(n),this.track.updateVegetation(this.camera.position,t/1e3),this.sky&&this.sky.position.copy(this.camera.position),this.renderFrame(e),requestAnimationFrame(this.animate)});this.renderer=new Zg({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Oh,this.renderer.outputColorSpace=jt,this.renderer.toneMapping=Qr,this.renderer.toneMappingExposure=1.15,this.camera=new Ke(60,window.innerWidth/window.innerHeight,.1,2600),this.impactEffects=new ix(this.scene)}async initialize(t){await t("Światło, niebo i odbicia…"),this.scene.environment=Iu(this.renderer,Us),this.scene.environmentIntensity=.65,this.scene.background=new xt(Ih),this.scene.fog=new yc(Ih,500,2600),await t("Siatka i promienie trasy…"),this.track=new B1(this.scene,this.renderer),await this.track.build(t),await t("Światła i cienie…"),this.addLights(),await t("Odbicia otoczenia…"),this.captureCarReflections(),await t("Postprocessing i bloomy…"),this.composer=this.createComposer(),await t("Samochód gracza…");const e=new Th(this.scene,this.track,{id:0,name:"Gracz",isPlayer:!0,color:3113197,startU:.018,lane:0,maxSpeed:31});this.player=e,this.karts.push(e);const n=[{name:"Czerwony",color:15423319,startU:.002,lane:-3.5,maxSpeed:29},{name:"Zielony",color:2600544,startU:.01,lane:3.5,maxSpeed:29},{name:"Żółty",color:15911244,startU:.026,lane:0,maxSpeed:28.5}];for(const[i,r]of n.entries())await t(`Samochód ${r.name}…`),this.karts.push(new Th(this.scene,this.track,{id:i+1,...r,isPlayer:!1}));if(await t("Odbicia aut i skrzynki…"),this.carReflectionTarget)for(const i of this.karts)bx(i.group,this.carReflectionTarget.texture);this.items=new nx(this.scene,this.track,this.karts,(i,r,o)=>{this.handleHit(i,r,o)}),await t("Sterowanie i interfejs…"),this.touchControls=new Rx({onAction:i=>this.handleTouchAction(i),onHoldChange:(i,r)=>{i==="brake"&&!r&&(this.player.reverseLocked=!1)},onPortraitChange:i=>this.setPortraitPaused(i)}),this.onResize(),this.bindEvents(),this.updateCamera(0,!0),this.updateUI()}async prepare(t){const e=this.items.createWarmupGroup();e.group.add(this.impactEffects.createWarmupMesh()),e.group.add(this.impactEffects.createWarmupFlashMesh());const n=new Xe(64,64,{type:on,samples:4});this.scene.add(e.group);const i=this.karts.flatMap(d=>[d.shieldMesh,d.hitFlashMesh]).filter(d=>!d.visible);i.forEach(d=>{d.visible=!0});const r=this.camera.getWorldDirection(new S);e.place(this.camera.position.clone().addScaledVector(r,8));const o=()=>{const d=this.renderer.getRenderTarget();this.renderer.setRenderTarget(n);try{this.renderer.render(this.scene,this.camera)}finally{this.renderer.setRenderTarget(d)}},a=()=>{const d=[],m=[];this.scene.traverse(p=>{p instanceof tr||(d.push({object:p,visible:p.visible}),p.visible=!0,p instanceof st&&(m.push({mesh:p,frustumCulled:p.frustumCulled}),p.frustumCulled=!1))});const v=this.scene.overrideMaterial,g=new ve({colorWrite:!1,depthWrite:!1});this.scene.overrideMaterial=g;try{o()}finally{this.scene.overrideMaterial=v,g.dispose();for(const{object:p,visible:y}of d)p.visible=y;for(const{mesh:p,frustumCulled:y}of m)p.frustumCulled=y}},c=this.renderer.getSize(new tt),l=this.renderer.getPixelRatio(),h=new tt(64,64);let u=!1;const f=()=>{u||(this.renderer.setPixelRatio(l),this.renderer.setSize(c.x,c.y),this.composer.setPixelRatio(l),this.composer.setSize(c.x,c.y),u=!0)};this.renderer.setPixelRatio(1),this.renderer.setSize(h.x,h.y),this.composer.setPixelRatio(1),this.composer.setSize(h.x,h.y);try{await t("Wczytuję tekstury GPU…"),Nx(this.renderer,this.scene),e.setLightCount(this.karts.length),await t("Kompiluję shadery sceny…"),a(),e.setLightCount(0),await this.compileForComposer(),o();for(let d=1;d<=this.karts.length;d+=1)await t(`Efekty i światła: ${d}/${this.karts.length}…`),e.setLightCount(d),await this.compileForComposer(),o();await t("Rozgrzewam postprocessing i efekty…"),await this.compilePostprocessing(),e.setLightCount(0),this.composer.render(0),f(),await t("Allokuję bufory GPU…"),this.allocateComposerTargets()}finally{f(),this.scene.remove(e.group),e.dispose(),n.dispose(),i.forEach(d=>{d.visible=!1})}}async compileForComposer(){const t=this.renderer.getRenderTarget();this.renderer.setRenderTarget(this.composer.renderTarget1);try{await this.renderer.compileAsync(this.scene,this.camera)}finally{this.renderer.setRenderTarget(t)}}allocateComposerTargets(){const t=[this.composer.renderTarget1,this.composer.renderTarget2];for(const n of this.composer.passes)n instanceof ei&&t.push(n.renderTargetBright,...n.renderTargetsHorizontal,...n.renderTargetsVertical);const e=this.renderer.getRenderTarget();try{for(const n of t)this.renderer.setRenderTarget(n),this.renderer.clear();this.renderer.setRenderTarget(null),this.renderer.clear()}finally{this.renderer.setRenderTarget(e)}}async compilePostprocessing(){const t=this.composer.passes.find(o=>o instanceof ei),e=this.composer.passes.find(o=>o instanceof rh),n=new we(2,2),i=new Ks(-1,1,1,-1,0,1),r=async(o,a)=>{const c=new st(n,o),l=this.renderer.getRenderTarget();this.renderer.setRenderTarget(a);try{await this.renderer.compileAsync(c,i)}finally{this.renderer.setRenderTarget(l)}};try{if(t){const o=[t.materialHighPassFilter,...t.separableBlurMaterials,t.compositeMaterial,t.blendMaterial];for(const a of o)await r(a,t.renderTargetBright)}if(e){const o=e;o._outputColorSpace=this.renderer.outputColorSpace,o._toneMapping=this.renderer.toneMapping,e.material.defines={},ne.getTransfer(this.renderer.outputColorSpace)===ce&&(e.material.defines.SRGB_TRANSFER=""),this.renderer.toneMapping===sc?e.material.defines.LINEAR_TONE_MAPPING="":this.renderer.toneMapping===rc?e.material.defines.REINHARD_TONE_MAPPING="":this.renderer.toneMapping===oc?e.material.defines.CINEON_TONE_MAPPING="":this.renderer.toneMapping===Qr?e.material.defines.ACES_FILMIC_TONE_MAPPING="":this.renderer.toneMapping===ac?e.material.defines.AGX_TONE_MAPPING="":this.renderer.toneMapping===cc&&(e.material.defines.NEUTRAL_TONE_MAPPING=""),e.material.needsUpdate=!0,await r(e.material,null)}}finally{n.dispose()}}start(){this.lastFrame=performance.now(),requestAnimationFrame(this.animate)}addLights(){const t=new Eu(11127272,4608570,.65);this.scene.add(t);const e=new Cu(16765082,4);e.position.copy(Us),e.castShadow=!0,e.shadow.mapSize.set(2048,2048),e.shadow.camera.left=-55,e.shadow.camera.right=55,e.shadow.camera.top=55,e.shadow.camera.bottom=-55,e.shadow.camera.near=1,e.shadow.camera.far=300,e.shadow.bias=-12e-5,e.shadow.normalBias=.018,e.shadow.radius=1,e.target.position.set(0,0,0),this.scene.add(e.target),this.scene.add(e),this.sun=e,this.sky=Lu(Us),this.scene.add(this.sky),this.scene.add(new Ru(9284041,.12))}captureCarReflections(){const t=new cu(128,{type:on}),e=new ou(.5,2600,t);e.position.set(0,8,0),this.scene.add(e),e.update(this.renderer,this.scene),this.scene.remove(e);const n=new no(this.renderer);this.carReflectionTarget=n.fromCubemap(t.texture),n.dispose(),t.dispose()}createComposer(){const t=this.renderer.getSize(new tt),e=this.renderer.getPixelRatio(),n=new Xe(t.x*e,t.y*e,{type:on,samples:4}),i=new Gv(this.renderer,n);i.addPass(new Hv(this.scene,this.camera));const r=new ei(new tt(t.x,t.y),.1,.2,1.1);return i.addPass(r),i.addPass(new rh),i}updateSun(){if(!this.sun)return;const t=this.sun,e=this.sunFocus.copy(this.player.group.position);t.target.position.copy(e),t.position.copy(e).add(Us),t.target.updateMatrixWorld(),t.updateMatrixWorld(),t.shadow.updateMatrices(t);const n=t.shadow.camera,i=(n.right-n.left)/t.shadow.mapSize.x,r=(n.top-n.bottom)/t.shadow.mapSize.y;this.sunLightSpace.copy(e).applyMatrix4(n.matrixWorldInverse),this.sunLightSpace.x=Math.round(this.sunLightSpace.x/i)*i,this.sunLightSpace.y=Math.round(this.sunLightSpace.y/r)*r,this.sunSnappedFocus.copy(this.sunLightSpace).applyMatrix4(n.matrixWorld),this.sunSnappedFocus.sub(e),t.target.position.copy(e).add(this.sunSnappedFocus),t.position.copy(e).add(Us).add(this.sunSnappedFocus),t.target.updateMatrixWorld(),t.updateMatrixWorld(),t.shadow.updateMatrices(t),this.sky&&this.sky.position.copy(e)}renderFrame(t){this.composer.render(t)}bindEvents(){var t;window.addEventListener("resize",()=>this.onResize()),window.addEventListener("orientationchange",()=>this.onResize()),(t=window.visualViewport)==null||t.addEventListener("resize",()=>this.onResize()),window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keyup",this.onKeyUp),window.addEventListener("blur",()=>this.keys.clear()),this.ui.restartButton.addEventListener("click",()=>this.restart())}usePlayerItem(){if(this.state!=="racing"||this.portraitPaused)return;const t=this.player.item;t&&this.items.useItem(this.player)&&this.showToast(Hx[t])}handleTouchAction(t){if(t==="restart"){this.restart();return}this.portraitPaused||(t==="item"?this.usePlayerItem():t==="pause"?this.togglePause():t==="recovery"&&this.state==="racing"&&(this.player.falling||this.player.fallen)&&this.recoverPlayer())}onResize(){const t=document.documentElement.classList.contains("touch-capable")?window.visualViewport:null,e=(t==null?void 0:t.width)??window.innerWidth,n=(t==null?void 0:t.height)??window.innerHeight;this.camera.aspect=e/n,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,n),this.composer.setSize(e,n)}updateRace(t){if(this.portraitPaused)return;this.updatePlayerControls();const e=Math.max(1,Math.ceil(t/gi-1e-7)),n=t/e;for(let i=0;i<e;i+=1){this.raceTime+=n;for(const r of this.karts)this.updateKart(r,n);for(const r of this.karts)r.updateVisual(n);if(this.resolveKartCollisions(n),this.items.update(n,this.raceTime),this.impactEffects.update(n),this.checkFinishes(),this.state==="finished")break}this.updateUI(),this.updateCamera(t)}updatePlayerControls(){var r,o,a,c;if(this.player.falling||this.player.fallen){this.player.steer=0,this.player.throttle=0;return}const t=this.keys.has("KeyA")||this.keys.has("ArrowLeft")||(((r=this.touchControls)==null?void 0:r.isHeld("left"))??!1),e=this.keys.has("KeyD")||this.keys.has("ArrowRight")||(((o=this.touchControls)==null?void 0:o.isHeld("right"))??!1),n=this.keys.has("KeyW")||this.keys.has("ArrowUp")||(((a=this.touchControls)==null?void 0:a.isHeld("gas"))??!1),i=this.keys.has("KeyS")||this.keys.has("ArrowDown")||(((c=this.touchControls)==null?void 0:c.isHeld("brake"))??!1);this.player.steer=(e?1:0)-(t?1:0),this.player.throttle=(n?1:0)-(i?1:0)}updateKart(t,e){if(t.slowTime=Math.max(0,t.slowTime-e),t.shieldTime=Math.max(0,t.shieldTime-e),t.collisionRecoveryTime=Math.max(0,t.collisionRecoveryTime-e),t.finished){t.throttle=0,t.steer=0,t.speed=qi(t.speed,0,5,e),t.velocity.set(0,0,0);return}if(t.falling||t.fallen){t.throttle=0,t.steer=0,t.speed=0,t.velocity.set(0,0,0),t.falling?this.updateFallingKart(t,e):t.isPlayer||(t.fallRecoveryTimer-=e,t.fallRecoveryTimer<=0&&(t.recoverToTrack(),t.aiTargetLane=0));return}t.isPlayer||this.updateAI(t,e);const n=t.isPlayer||t.collisionLaneActive?Ph:Ds,i=be(Math.abs(t.speed)/8,0,1);t.isPlayer?t.heading=jn(t.heading+(t.steer*zx*i+t.headingVelocity)*e):(t.heading=qi(t.heading+t.headingVelocity*e,t.steer*.25,9,e),t.lane+=t.steer*e*5.5*i*(t.speed<0?-1:1)),t.headingVelocity*=Math.exp(-7*e),Math.abs(t.headingVelocity)<.001&&(t.headingVelocity=0),t.lane+=t.laneVelocity*e,t.laneVelocity*=Math.exp(-4*e),Math.abs(t.laneVelocity)<.001&&(t.laneVelocity=0);const r=this.track.tangentAt(t.u);r.y=0,r.normalize();const o=new S(-r.z,0,r.x).normalize(),a=t.impactVelocity.dot(r),c=t.impactVelocity.dot(o);t.lane+=c*e,t.lane=be(t.lane,-n,n);let l=Math.abs(t.lane)>Jt/2+oa;const h=t.maxSpeed*(l?.65:1)*(t.slowTime>0?.45:1);if(t.throttle>0)t.reverseLocked=!1,t.speed<h&&(t.speed=Wx(t.speed,h,t.launchAcceleration,e));else if(t.throttle<0)if(t.speed>0){const f=t.brake*kx,d=t.brake*Vx/Math.max(1,h);t.speed=Uh(t.speed,e,f,d),t.speed===0&&(t.reverseLocked=!0)}else t.reverseLocked&&t.speed===0?t.speed=0:(t.reverseLocked=!1,t.speed-=t.acceleration*.45*e);else t.reverseLocked=!1,t.speed=Uh(t.speed,e,Ox,Bx);const u=t.maxSpeed*(t.slowTime>0?.45:1);if(t.speed>u&&(t.speed=qi(t.speed,u,3,e)),t.speed=Math.max(t.speed,-5),t.isPlayer){const f=Math.atan2(r.x,r.z);t.lane+=t.speed*Math.sin(t.heading)*e,t.distance+=(t.speed*Math.cos(t.heading)+a)*e;const d=this.track.tangentAt(t.u),m=Math.atan2(d.x,d.z);t.heading=jn(t.heading+jn(m-f))}else t.distance+=(t.speed+a)*e;if(t.impactVelocity.multiplyScalar(Math.exp(-5*e)),t.impactVelocity.lengthSq()<1e-6&&t.impactVelocity.set(0,0,0),t.lane=be(t.lane,-n,n),l=Math.abs(t.lane)>Jt/2+oa,l&&t.isPlayer){const f=this.track.positionAt(t.u,t.lane,fn),d=this.track.groundHeightAt(f.x,f.z)+fn;f.y-d<=Lh&&(t.speed=qi(t.speed,0,.55,e))}t.recordProgress(),this.updateKartSupport(t,e),t.getVelocity(t.velocity),!t.isPlayer&&t.collisionLaneActive&&t.collisionRecoveryTime<=0&&Math.abs(t.lane)<=Ds&&(t.collisionLaneActive=!1)}updateKartSupport(t,e){var r,o;if(Math.abs(t.lane)<=Jt/2+oa)return;const n=this.track.positionAt(t.u,t.lane,fn),i=this.track.groundHeightAt(n.x,n.z)+fn;n.y-i<=Lh||(t.beginFall(),t.isPlayer&&((r=this.touchControls)==null||r.releaseAll(),(o=this.touchControls)==null||o.setRecoveryVisible(!0),this.ui.recovery.classList.remove("hidden")),this.updateFallingKart(t,e))}updateFallingKart(t,e){var l;const n=t.fallPosition.y;t.fallPosition.x+=t.fallVelocity.x*e,t.fallPosition.z+=t.fallVelocity.z*e,t.verticalVelocity-=Fx*e,t.fallPosition.y+=t.verticalVelocity*e,t.fallY=t.fallPosition.y;const i=this.track.groundHeightAt(t.fallPosition.x,t.fallPosition.z)+fn,r=this.track.roadSurfaceHeightAt(t.fallPosition.x,t.fallPosition.z,n),o=r===null?Number.NEGATIVE_INFINITY:r+fn-Nn,c=t.verticalVelocity<=0&&n>=o-.12&&t.fallPosition.y<=o?Math.max(i,o):i;t.fallPosition.y<=c&&(t.fallPosition.y=c,t.fallY=c,t.verticalVelocity=0,t.falling=!1,t.fallen=!0,t.speed=0,t.fallRecoveryTimer=t.isPlayer?0:1.2,t.isPlayer&&((l=this.touchControls)==null||l.setRecoveryVisible(!0),this.ui.recovery.classList.remove("hidden")))}recoverPlayer(){var t,e;(t=this.touchControls)==null||t.releaseAll(),(e=this.touchControls)==null||e.setRecoveryVisible(!1),this.player.recoverToTrack(),this.ui.recovery.classList.add("hidden"),this.updateCamera(0,!0),this.showToast("Wróciłeś na tor!")}updateAI(t,e){t.aiDecisionTimer-=e,t.aiDecisionTimer<=0&&(t.aiTargetLane=(Math.random()-.5)*(Jt-4),t.aiDecisionTimer=2+Math.random()*3);for(const f of this.karts){if(f===t)continue;const d=(f.routePosition-t.routePosition)*this.track.length;d>0&&d<18&&Math.abs(f.lane-t.lane)<2.5&&(t.aiTargetLane=be(f.lane+(f.lane>0?-3:3),-Ds,Ds))}t.collisionRecoveryTime>0&&(t.aiTargetLane=0);const n=8+t.speed*.65,i=this.track.tangentAt(t.u),r=this.track.tangentAt(t.u+n/this.track.length),o=Math.atan2(i.x,i.z),a=Math.atan2(r.x,r.z),c=Math.abs(jn(a-o));t.steer=be((t.aiTargetLane-t.lane)*.8,-1,1);const l=this.player.routePosition-t.routePosition,h=this.player.finished||this.player.falling||this.player.fallen?1:be(1+l*1.2,.97,1.03),u=t.maxSpeed*h*(1-.04*be(c/.8,0,1));t.speed<u?t.throttle=1:t.speed>u+2?t.throttle=-1:t.throttle=0,t.aiItemTimer-=e,t.item&&t.aiItemTimer<=0&&(this.items.useItem(t),t.aiItemTimer=2+Math.random()*4)}resolveKartCollisions(t=gi){const e=this.karts.filter(l=>!l.falling&&!l.fallen),n=new Set(this.kartContactPairs),i=new Set,r=new Map;for(let l=0;l<e.length;l+=1)for(let h=l+1;h<e.length;h+=1){const u=e[l],f=e[h];if(u.finished||f.finished)continue;const d=`${u.id}:${f.id}`,m=jv(u,f);m&&r.set(d,m)}const o=new Set,a=new Map(e.map(l=>[l,.4])),c=(l,h)=>{const u=a.get(l)??0,f=h.length();if(u<=0||f<1e-8)return;const d=Math.min(u,f);h.multiplyScalar(d/f),a.set(l,u-d),this.displaceKartAfterCollision(l,h)};for(let l=0;l<6;l+=1){let h=!1;for(let u=0;u<e.length;u+=1)for(let f=u+1;f<e.length;f+=1){const d=e[u],m=e[f];if(d.finished||m.finished)continue;const v=`${d.id}:${m.id}`,g=r.get(v);let p=Zv(d,m);if(g&&(!p||p.normal.dot(g.normal)<-.25)){const b=Kv(d,m,g.normal);b&&b.depth>.15&&g.depth>.05?p=b:p||(p=null)}if(!p)continue;const y=n.has(v);if(p.depth<=.001){y&&i.add(v);continue}h=!0,i.add(v);const x=!y;o.has(v)||(o.add(v),this.applyKartCollisionResponse(d,m,p,t,v,x));const _=Math.min(p.depth+.012,1),E=p.normal.clone().multiplyScalar(_*.5);d.finished?c(m,E):m.finished?c(d,E.clone().negate()):(c(d,E.clone().negate()),c(m,E)),d.syncAfterCollision(),m.syncAfterCollision()}if(!h)break}this.kartContactPairs.clear();for(const l of i)this.kartContactPairs.add(l);for(const l of this.karts){const h=l.isPlayer||l.collisionLaneActive?Ph:Ds;l.lane=be(l.lane,-h,h)}}displaceKartAfterCollision(t,e){const n=this.track.tangentAt(t.u);n.y=0,n.normalize();const i=new S(-n.z,0,n.x).normalize();t.applyCollisionDisplacement(e.dot(n),e.dot(i))}applyKartCollisionResponse(t,e,n,i,r,o){const a=n.normal,c=t.getVelocity(new S),l=e.getVelocity(new S),h=l.clone().sub(c),u=h.dot(a),f=be(-u/18,0,1),d=t.finished?0:.5,m=e.finished?0:.5,v=d+m;if(o&&(t.collisionRecoveryTime=Math.max(t.collisionRecoveryTime,1.4),e.collisionRecoveryTime=Math.max(e.collisionRecoveryTime,1.4)),t.isPlayer||(t.collisionLaneActive=!0,t.aiTargetLane=0),e.isPlayer||(e.collisionLaneActive=!0,e.aiTargetLane=0),u<-.15&&v>0){const y=Math.min(18,-(1.16*u)/v),x=a.clone().multiplyScalar(y),_=new S(-a.z,0,a.x).normalize(),E=h.dot(_),b=y*(.12+f*.18),T=be(-E/v,-b,b);x.addScaledVector(_,T);const C=x.clone().multiplyScalar(-d),w=x.clone().multiplyScalar(m);if(this.applyKartImpulse(t,C),this.applyKartImpulse(e,w),o){const M=(L,U)=>{if(L.finished||U<=.5)return;const z=Math.sign(L.speed)||1,k=Math.min(Math.abs(L.speed)*.065*f,2.8);L.speed-=z*k};if(M(t,c.dot(a)),M(e,l.dot(a.clone().negate())),f>.2){const L=(U,z)=>{if(U.finished)return;const k=n.point.clone().sub(U.group.position),H=k.z*z.x-k.x*z.z;U.headingVelocity=be(U.headingVelocity+H*.022,-1.1,1.1)};L(t,C),L(e,w)}}}const g=Math.max(f,n.depth>.08?.12:0),p=this.kartCollisionCooldowns.get(r)??Number.NEGATIVE_INFINITY;o&&g>.08&&this.raceTime-p>=.08&&(this.impactEffects.burst(n.point,a,g),this.kartCollisionCooldowns.set(r,this.raceTime))}applyKartImpulse(t,e){if(t.finished||e.lengthSq()<1e-8)return;const n=this.track.tangentAt(t.u);n.y=0,n.normalize();let i=n.clone();if(t.isPlayer){const a=Math.atan2(n.x,n.z);i.set(Math.sin(a-t.heading),0,Math.cos(a-t.heading))}const r=e.dot(i)*.72;t.speed=be(t.speed+r,-5,t.maxSpeed*1.2);const o=e.clone().addScaledVector(i,-r);t.impactVelocity.add(o),t.impactVelocity.length()>5&&t.impactVelocity.setLength(5)}checkFinishes(){for(const t of this.karts)!t.finished&&t.completedLaps>=Is&&(t.finished=!0,t.finishTime=this.raceTime,t.speed=0,t.isPlayer&&this.finishRace())}getSortedKarts(){return[...this.karts].sort((t,e)=>t.finished&&e.finished?(t.finishTime??1/0)-(e.finishTime??1/0):t.finished?-1:e.finished?1:e.routePosition-t.routePosition)}finishRace(){var n,i,r;this.state="finished",this.keys.clear(),(n=this.touchControls)==null||n.releaseAll(),(i=this.touchControls)==null||i.setRecoveryVisible(!1),this.ui.countdown.classList.add("hidden"),this.ui.pause.classList.add("hidden"),this.ui.results.classList.remove("hidden"),this.ui.recovery.classList.add("hidden"),(r=this.touchControls)==null||r.setRaceControlsVisible(!1);const t=this.getSortedKarts(),e=t.indexOf(this.player)+1;this.ui.resultsTitle.textContent=e===1?"Zwycięstwo!":`Meta — ${e}. miejsce`,this.ui.resultsList.innerHTML=t.map((o,a)=>{const c=o.finished&&o.finishTime!==null?Nh(o.finishTime):`${Math.min(Is,o.completedLaps+1)} / ${Is} okr.`;return`<div class="result-row${o.isPlayer?" player":""}"><span class="result-position">${a+1}</span><span>${o.name}</span><span class="result-time">${c}</span></div>`}).join("")}restart(){var t,e;for(const n of this.karts)n.reset();this.items.reset(),this.state="countdown",this.countdown=3,this.startFlash=0,this.raceTime=0,this.raceAccumulator=0,this.kartCollisionCooldowns.clear(),this.kartContactPairs.clear(),this.impactEffects.reset(),this.keys.clear(),(t=this.touchControls)==null||t.releaseAll(),(e=this.touchControls)==null||e.setRecoveryVisible(!1),this.ui.countdown.classList.remove("hidden"),this.ui.countdownText.textContent="3",this.ui.pause.classList.add("hidden"),this.ui.results.classList.add("hidden"),this.ui.toast.classList.add("hidden"),this.ui.recovery.classList.add("hidden"),this.updateCamera(0,!0),this.updateUI()}togglePause(){var t,e,n,i,r;if(this.state==="racing"){this.state="paused",this.raceAccumulator=0,(t=this.touchControls)==null||t.releaseAll(),(e=this.touchControls)==null||e.setRecoveryVisible(!1);for(const o of this.karts)o.interpolateVisual(1);this.items.interpolate(1),this.updateCamera(0),this.ui.pause.classList.remove("hidden"),(n=this.touchControls)==null||n.setRaceControlsVisible(!1)}else this.state==="paused"&&(this.state="racing",this.raceAccumulator=0,this.ui.pause.classList.add("hidden"),(i=this.touchControls)==null||i.setRaceControlsVisible(!0),(r=this.touchControls)==null||r.setRecoveryVisible(this.player.falling||this.player.fallen),this.lastFrame=performance.now())}setPortraitPaused(t){var e;this.portraitPaused!==t&&(this.portraitPaused=t,this.raceAccumulator=0,t?(e=this.touchControls)==null||e.releaseAll():this.lastFrame=performance.now())}handleHit(t,e,n){const i=e.isPlayer?"Ty":e.name;if(t.shieldTime>0){t.shieldTime=0,t.triggerShieldBlock();const o=t.group.position.clone().sub(e.group.position);o.y=0,o.lengthSq()<.001?o.set(1,0,0):o.normalize();const a=t.group.position.clone();a.y+=1,this.impactEffects.burst(a,o,.55),t.isPlayer&&this.showToast(`Tarcza obroniła przed ${i}!`);return}const r=t.lane>=e.lane?1:-1;if(t.slowTime=n==="projectile"?2.2:1.5,t.speed*=n==="projectile"?.42:.62,t.triggerHit(n,r),n==="projectile"){const o=t.group.position.clone().sub(e.group.position);o.y=0,o.lengthSq()<.001?o.set(1,0,0):o.normalize();const a=t.group.position.clone();a.y+=1,this.impactEffects.burst(a,o,.8)}t.isPlayer?this.showToast(n==="projectile"?`Trafiony pociskiem od ${i}!`:`Plamą oleju od ${i} — krótki poślizg!`):e.isPlayer&&this.showToast(n==="projectile"?`Trafiłeś ${t.name} pociskiem!`:`Trafiłeś ${t.name} plamą oleju!`)}updateCamera(t,e=!1){const n=this.track.tangentAt(this.player.u);if(this.player.falling||this.player.fallen){const x=this.track.tangentAt(this.player.u),_=Math.sign(this.player.lane)||1;this.cameraTrackOutward.set(-x.z,0,x.x).normalize().multiplyScalar(_),this.cameraDesiredOffset.copy(this.cameraTrackOutward).multiplyScalar(8),this.cameraDesiredOffset.y=10,this.cameraDesiredLookOffset.copy(this.cameraTrackOutward).multiplyScalar(-4),this.cameraDesiredLookOffset.y=.8,e||!this.cameraInitialized||!this.cameraFallView?(this.cameraOffset.copy(this.cameraDesiredOffset),this.cameraLookOffset.copy(this.cameraDesiredLookOffset),this.cameraPreviousOffset.copy(this.cameraOffset),this.cameraPreviousLookOffset.copy(this.cameraLookOffset)):t>0&&(this.cameraPreviousOffset.copy(this.cameraOffset),this.cameraPreviousLookOffset.copy(this.cameraLookOffset),this.cameraOffset.copy(this.cameraDesiredOffset),this.cameraLookOffset.copy(this.cameraDesiredLookOffset)),this.cameraFallView=!0,this.cameraInitialized=!0,(t===0||e)&&this.interpolateCamera(1);return}this.cameraForward.copy(n),this.cameraForward.y=0,this.cameraForward.lengthSq()<.001?this.cameraForward.set(Math.sin(this.cameraHeading),0,Math.cos(this.cameraHeading)):this.cameraForward.normalize(),this.cameraCarForward.set(0,0,1).applyQuaternion(this.player.group.quaternion),this.cameraCarForward.y=0,this.cameraCarForward.lengthSq()<.001?this.cameraCarForward.copy(this.cameraForward):this.cameraCarForward.normalize();const i=Math.atan2(this.cameraForward.x,this.cameraForward.z),r=Math.atan2(this.cameraCarForward.x,this.cameraCarForward.z),o=jn(r-i),a=Ot.smoothstep(Math.abs(this.player.lane),5,9),c=Ot.smoothstep(Math.abs(o),45*Math.PI/180,70*Math.PI/180),l=Math.max(a,c),h=Ot.lerp(25*Math.PI/180,Math.PI,l),u=jn(i+be(o,-h,h)),f=e||!this.cameraInitialized||this.cameraFallView;this.cameraFallView=!1;const d=Math.abs(this.player.speed),m=11.7+5.3*be(d/this.player.maxSpeed,0,1);if(f)this.cameraHeading=u,this.cameraSpeed=d,this.cameraDistance=m;else if(t>0){this.cameraPreviousOffset.copy(this.cameraOffset),this.cameraPreviousLookOffset.copy(this.cameraLookOffset),this.cameraSpeed=qi(this.cameraSpeed,d,4,t);const x=be(this.cameraSpeed/this.player.maxSpeed,0,1);this.cameraDistance=qi(this.cameraDistance,11.7+5.3*x,2.8,t);const E=jn(u-this.cameraHeading)*(1-Math.exp(-12*t)),b=4*t;this.cameraHeading=jn(this.cameraHeading+be(E,-b,b))}const v=be(this.cameraSpeed/this.player.maxSpeed,0,1),g=this.cameraForward.set(Math.sin(this.cameraHeading),0,Math.cos(this.cameraHeading)),p=6+.8*v,y=Math.sqrt(Math.max(.01,this.cameraDistance*this.cameraDistance-p*p));this.cameraDesiredOffset.copy(g).multiplyScalar(-y),this.cameraDesiredOffset.y=p,this.cameraDesiredLookOffset.copy(g).multiplyScalar(5),this.cameraDesiredLookOffset.y=1,f?(this.cameraOffset.copy(this.cameraDesiredOffset),this.cameraLookOffset.copy(this.cameraDesiredLookOffset),this.cameraPreviousOffset.copy(this.cameraOffset),this.cameraPreviousLookOffset.copy(this.cameraLookOffset)):t>0&&(this.cameraOffset.lerp(this.cameraDesiredOffset,1-Math.exp(-5.5*t)),this.cameraLookOffset.copy(this.cameraDesiredLookOffset)),this.cameraInitialized=!0,(t===0||e)&&this.interpolateCamera(1)}interpolateCamera(t){this.updateSun();const e=be(t,0,1);this.cameraRenderOffset.lerpVectors(this.cameraPreviousOffset,this.cameraOffset,e),this.cameraRenderLookOffset.lerpVectors(this.cameraPreviousLookOffset,this.cameraLookOffset,e);const n=this.player.group.position;this.cameraDesired.copy(n).add(this.cameraRenderOffset),this.camera.position.copy(this.cameraDesired),this.cameraLook.copy(n).add(this.cameraRenderLookOffset),this.camera.lookAt(this.cameraLook),this.track.updateSignOcclusion(this.camera.position,this.player.group.position)}updateUI(){var n,i;const t=Math.min(Is,this.player.completedLaps+1),e=this.getSortedKarts().indexOf(this.player)+1;this.ui.lap.textContent=`${t} / ${Is}`,this.ui.position.textContent=`${e} / ${this.karts.length}`,this.ui.time.textContent=Nh(this.raceTime),this.ui.speed.textContent=String(Math.round(Math.abs(this.player.speed)*3.6)),this.ui.itemName.textContent=this.player.item?Gx[this.player.item]:"PUSTY",this.ui.itemSlot.classList.toggle("has-item",!!this.player.item),(n=this.touchControls)==null||n.setRaceControlsVisible(this.state!=="paused"&&this.state!=="finished"),(i=this.touchControls)==null||i.setRecoveryVisible(this.state==="racing"&&(this.player.falling||this.player.fallen))}showToast(t){this.ui.toast.textContent=t,this.ui.toast.classList.remove("hidden"),this.toastTimer!==null&&window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>{this.ui.toast.classList.add("hidden"),this.toastTimer=null},1800)}}const bn=Dx(),ao=new Ux(bn);bn==null||bn.update(.08,"Kod pobrany. Przygotowuję renderer…");const zh=s=>ao.step(s);async function Yx(){const s=document.querySelector("#game-canvas");if(!s)throw new Error("Nie znaleziono canvasa gry.");const t=new Xx(s);await t.initialize(zh),await t.prepare(zh),await ao.step("Gotowe i zniknięcie…","Gotowe. Za chwilę start!"),await(bn==null?void 0:bn.finish()),ao.finish(),t.start()}Yx().catch(s=>{ao.stop(),console.error("Nie udało się uruchomić gry:",s),bn==null||bn.fail("Nie udało się uruchomić gry. Sprawdź WebGL i spróbuj ponownie.")});
