/* empty css             */function vp(n,e){for(var t=0;t<e.length;t++){const i=e[t];if(typeof i!="string"&&!Array.isArray(i)){for(const s in i)if(s!=="default"&&!(s in n)){const r=Object.getOwnPropertyDescriptor(i,s);r&&Object.defineProperty(n,s,r.get?r:{enumerable:!0,get:()=>i[s]})}}}return Object.freeze(Object.defineProperty(n,Symbol.toStringTag,{value:"Module"}))}(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const vh="181",yp=0,uu=1,bp=2,sd=1,rd=2,bi=3,Xi=0,tn=1,ni=2,Ti=0,rr=1,ri=2,fu=3,du=4,Sp=5,hs=100,Mp=101,Ep=102,Tp=103,Cp=104,wp=200,Ap=201,Rp=202,Pp=203,nl=204,il=205,Dp=206,Lp=207,Ip=208,Up=209,Np=210,kp=211,Op=212,Fp=213,zp=214,sl=0,rl=1,ol=2,fr=3,al=4,cl=5,ll=6,hl=7,yh=0,Bp=1,Vp=2,zi=0,Gp=1,Hp=2,Wp=3,Xp=4,qp=5,$p=6,od=7,ad=300,dr=301,pr=302,ul=303,fl=304,Na=306,so=1e3,Ei=1001,dl=1002,Dn=1003,Yp=1004,wo=1005,zn=1006,sc=1007,Ni=1008,li=1009,cd=1010,ld=1011,ro=1012,bh=1013,xs=1014,ii=1015,yr=1016,Sh=1017,Mh=1018,oo=1020,hd=35902,ud=35899,fd=1021,dd=1022,Zn=1023,ao=1026,co=1027,Eh=1028,Th=1029,Ch=1030,wh=1031,Ah=1033,ca=33776,la=33777,ha=33778,ua=33779,pl=35840,ml=35841,xl=35842,gl=35843,_l=36196,vl=37492,yl=37496,bl=37808,Sl=37809,Ml=37810,El=37811,Tl=37812,Cl=37813,wl=37814,Al=37815,Rl=37816,Pl=37817,Dl=37818,Ll=37819,Il=37820,Ul=37821,Nl=36492,kl=36494,Ol=36495,Fl=36283,zl=36284,Bl=36285,Vl=36286,jp=3200,Zp=3201,Rh=0,Kp=1,Ui="",qt="srgb",mr="srgb-linear",Sa="linear",pt="srgb",Ps=7680,pu=519,Jp=512,Qp=513,em=514,pd=515,tm=516,nm=517,im=518,sm=519,Gl=35044,rc=35048,mu="300 es",si=2e3,Ma=2001;function md(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ea(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function rm(){const n=Ea("canvas");return n.style.display="block",n}const xu={};function Ta(...n){const e="THREE."+n.shift();console.log(e,...n)}function je(...n){const e="THREE."+n.shift();console.warn(e,...n)}function At(...n){const e="THREE."+n.shift();console.error(e,...n)}function lo(...n){const e=n.join(" ");e in xu||(xu[e]=!0,je(...n))}function om(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}class br{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const Kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let gu=1234567;const jr=Math.PI/180,ho=180/Math.PI;function oi(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Kt[n&255]+Kt[n>>8&255]+Kt[n>>16&255]+Kt[n>>24&255]+"-"+Kt[e&255]+Kt[e>>8&255]+"-"+Kt[e>>16&15|64]+Kt[e>>24&255]+"-"+Kt[t&63|128]+Kt[t>>8&255]+"-"+Kt[t>>16&255]+Kt[t>>24&255]+Kt[i&255]+Kt[i>>8&255]+Kt[i>>16&255]+Kt[i>>24&255]).toLowerCase()}function et(n,e,t){return Math.max(e,Math.min(t,n))}function Ph(n,e){return(n%e+e)%e}function am(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function cm(n,e,t){return n!==e?(t-n)/(e-n):0}function Zr(n,e,t){return(1-t)*n+t*e}function lm(n,e,t,i){return Zr(n,e,1-Math.exp(-t*i))}function hm(n,e=1){return e-Math.abs(Ph(n,e*2)-e)}function um(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function fm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function dm(n,e){return n+Math.floor(Math.random()*(e-n+1))}function pm(n,e){return n+Math.random()*(e-n)}function mm(n){return n*(.5-Math.random())}function xm(n){n!==void 0&&(gu=n);let e=gu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function gm(n){return n*jr}function _m(n){return n*ho}function vm(n){return(n&n-1)===0&&n!==0}function ym(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function bm(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Sm(n,e,t,i,s){const r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+i)/2),h=o((e+i)/2),u=r((e-i)/2),f=o((e-i)/2),d=r((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":n.set(a*h,c*u,c*f,a*l);break;case"YZY":n.set(c*f,a*h,c*u,a*l);break;case"ZXZ":n.set(c*u,c*f,a*h,a*l);break;case"XZX":n.set(a*h,c*g,c*d,a*l);break;case"YXY":n.set(c*d,a*h,c*g,a*l);break;case"ZYZ":n.set(c*g,c*d,a*h,a*l);break;default:je("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function jn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ht(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const $t={DEG2RAD:jr,RAD2DEG:ho,generateUUID:oi,clamp:et,euclideanModulo:Ph,mapLinear:am,inverseLerp:cm,lerp:Zr,damp:lm,pingpong:hm,smoothstep:um,smootherstep:fm,randInt:dm,randFloat:pm,randFloatSpread:mm,seededRandom:xm,degToRad:gm,radToDeg:_m,isPowerOfTwo:vm,ceilPowerOfTwo:ym,floorPowerOfTwo:bm,setQuaternionFromProperEuler:Sm,normalize:ht,denormalize:jn};class oe{constructor(e=0,t=0){oe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class hi{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],g=r[o+2],_=r[o+3];if(a<=0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a>=1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=_;return}if(u!==_||c!==f||l!==d||h!==g){let x=c*f+l*d+h*g+u*_;x<0&&(f=-f,d=-d,g=-g,_=-_,x=-x);let m=1-a;if(x<.9995){const M=Math.acos(x),p=Math.sin(M);m=Math.sin(m*M)/p,a=Math.sin(a*M)/p,c=c*m+f*a,l=l*m+d*a,h=h*m+g*a,u=u*m+_*a}else{c=c*m+f*a,l=l*m+d*a,h=h*m+g*a,u=u*m+_*a;const M=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=M,l*=M,h*=M,u*=M}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){const a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+h*u+c*d-l*f,e[t+1]=c*g+h*f+l*u-a*d,e[t+2]=l*g+h*d+a*f-c*u,e[t+3]=h*g-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(r/2),f=c(i/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:je("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=i+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>a&&i>u){const d=2*Math.sqrt(1+i-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){const d=2*Math.sqrt(1+a-i-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){const l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class R{constructor(e=0,t=0,i=0){R.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_u.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_u.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return oc.copy(this).projectOnVector(e),this.sub(oc)}reflect(e){return this.sub(oc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const oc=new R,_u=new hi;class Ke{constructor(e,t,i,s,r,o,a,c,l){Ke.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){const h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],d=i[5],g=i[8],_=s[0],x=s[3],m=s[6],M=s[1],p=s[4],v=s[7],C=s[2],E=s[5],P=s[8];return r[0]=o*_+a*M+c*C,r[3]=o*x+a*p+c*E,r[6]=o*m+a*v+c*P,r[1]=l*_+h*M+u*C,r[4]=l*x+h*p+u*E,r[7]=l*m+h*v+u*P,r[2]=f*_+d*M+g*C,r[5]=f*x+d*p+g*E,r[8]=f*m+d*v+g*P,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,g=t*u+i*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=u*_,e[1]=(s*l-h*i)*_,e[2]=(a*i-s*o)*_,e[3]=f*_,e[4]=(h*t-s*c)*_,e[5]=(s*r-a*t)*_,e[6]=d*_,e[7]=(i*c-l*t)*_,e[8]=(o*t-i*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ac.makeScale(e,t)),this}rotate(e){return this.premultiply(ac.makeRotation(-e)),this}translate(e,t){return this.premultiply(ac.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ac=new Ke,vu=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yu=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Mm(){const n={enabled:!0,workingColorSpace:mr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===pt&&(s.r=Ci(s.r),s.g=Ci(s.g),s.b=Ci(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pt&&(s.r=or(s.r),s.g=or(s.g),s.b=or(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ui?Sa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return lo("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return lo("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[mr]:{primaries:e,whitePoint:i,transfer:Sa,toXYZ:vu,fromXYZ:yu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:qt},outputColorSpaceConfig:{drawingBufferColorSpace:qt}},[qt]:{primaries:e,whitePoint:i,transfer:pt,toXYZ:vu,fromXYZ:yu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:qt}}}),n}const lt=Mm();function Ci(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function or(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Ds;class Em{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ds===void 0&&(Ds=Ea("canvas")),Ds.width=e.width,Ds.height=e.height;const s=Ds.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ds}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ea("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ci(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ci(t[i]/255)*255):t[i]=Ci(t[i]);return{data:t,width:e.width,height:e.height}}else return je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Tm=0;class Dh{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=oi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(cc(s[o].image)):r.push(cc(s[o]))}else r=cc(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function cc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Em.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(je("Texture: Unable to serialize Texture."),{})}let Cm=0;const lc=new R;class nn extends br{constructor(e=nn.DEFAULT_IMAGE,t=nn.DEFAULT_MAPPING,i=Ei,s=Ei,r=zn,o=Ni,a=Zn,c=li,l=nn.DEFAULT_ANISOTROPY,h=Ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cm++}),this.uuid=oi(),this.name="",this.source=new Dh(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new oe(0,0),this.repeat=new oe(1,1),this.center=new oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(lc).x}get height(){return this.source.getSize(lc).y}get depth(){return this.source.getSize(lc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){je(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ad)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case so:e.x=e.x-Math.floor(e.x);break;case Ei:e.x=e.x<0?0:1;break;case dl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case so:e.y=e.y-Math.floor(e.y);break;case Ei:e.y=e.y<0?0:1;break;case dl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=ad;nn.DEFAULT_ANISOTROPY=1;class mt{constructor(e=0,t=0,i=0,s=1){mt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],_=c[2],x=c[6],m=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-x)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+x)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const p=(l+1)/2,v=(d+1)/2,C=(m+1)/2,E=(h+f)/4,P=(u+_)/4,U=(g+x)/4;return p>v&&p>C?p<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(p),s=E/i,r=P/i):v>C?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=E/s,r=U/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=P/r,s=U/r),this.set(i,s,r,t),this}let M=Math.sqrt((x-g)*(x-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(x-g)/M,this.y=(u-_)/M,this.z=(f-h)/M,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class wm extends br{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t);const s={width:e,height:t,depth:i.depth},r=new nn(s);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:zn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Dh(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class gs extends wm{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class xd extends nn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Am extends nn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class $i{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Hn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Hn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Hn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Hn):Hn.fromBufferAttribute(r,o),Hn.applyMatrix4(e.matrixWorld),this.expandByPoint(Hn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ao.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ao.copy(i.boundingBox)),Ao.applyMatrix4(e.matrixWorld),this.union(Ao)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Hn),Hn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Cr),Ro.subVectors(this.max,Cr),Ls.subVectors(e.a,Cr),Is.subVectors(e.b,Cr),Us.subVectors(e.c,Cr),wi.subVectors(Is,Ls),Ai.subVectors(Us,Is),Ki.subVectors(Ls,Us);let t=[0,-wi.z,wi.y,0,-Ai.z,Ai.y,0,-Ki.z,Ki.y,wi.z,0,-wi.x,Ai.z,0,-Ai.x,Ki.z,0,-Ki.x,-wi.y,wi.x,0,-Ai.y,Ai.x,0,-Ki.y,Ki.x,0];return!hc(t,Ls,Is,Us,Ro)||(t=[1,0,0,0,1,0,0,0,1],!hc(t,Ls,Is,Us,Ro))?!1:(Po.crossVectors(wi,Ai),t=[Po.x,Po.y,Po.z],hc(t,Ls,Is,Us,Ro))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Hn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Hn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const pi=[new R,new R,new R,new R,new R,new R,new R,new R],Hn=new R,Ao=new $i,Ls=new R,Is=new R,Us=new R,wi=new R,Ai=new R,Ki=new R,Cr=new R,Ro=new R,Po=new R,Ji=new R;function hc(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ji.fromArray(n,r);const a=s.x*Math.abs(Ji.x)+s.y*Math.abs(Ji.y)+s.z*Math.abs(Ji.z),c=e.dot(Ji),l=t.dot(Ji),h=i.dot(Ji);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const Rm=new $i,wr=new R,uc=new R;class Eo{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Rm.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wr.subVectors(e,this.center);const t=wr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(wr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(uc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wr.copy(e.center).add(uc)),this.expandByPoint(wr.copy(e.center).sub(uc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const mi=new R,fc=new R,Do=new R,Ri=new R,dc=new R,Lo=new R,pc=new R;class Pm{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=mi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(mi.copy(this.origin).addScaledVector(this.direction,t),mi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){fc.copy(e).add(t).multiplyScalar(.5),Do.copy(t).sub(e).normalize(),Ri.copy(this.origin).sub(fc);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Do),a=Ri.dot(this.direction),c=-Ri.dot(Do),l=Ri.lengthSq(),h=Math.abs(1-o*o);let u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){const _=1/h;u*=_,f*=_,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(fc).addScaledVector(Do,f),d}intersectSphere(e,t){mi.subVectors(e.center,this.origin);const i=mi.dot(this.direction),s=mi.dot(mi)-i*i,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,mi)!==null}intersectTriangle(e,t,i,s,r){dc.subVectors(t,e),Lo.subVectors(i,e),pc.crossVectors(dc,Lo);let o=this.direction.dot(pc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ri.subVectors(this.origin,e);const c=a*this.direction.dot(Lo.crossVectors(Ri,Lo));if(c<0)return null;const l=a*this.direction.dot(dc.cross(Ri));if(l<0||c+l>o)return null;const h=-a*Ri.dot(pc);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class it{constructor(e,t,i,s,r,o,a,c,l,h,u,f,d,g,_,x){it.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,h,u,f,d,g,_,x)}set(e,t,i,s,r,o,a,c,l,h,u,f,d,g,_,x){const m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=g,m[11]=_,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new it().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/Ns.setFromMatrixColumn(e,0).length(),r=1/Ns.setFromMatrixColumn(e,1).length(),o=1/Ns.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const f=o*h,d=o*u,g=a*h,_=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+g*l,t[5]=f-_*l,t[9]=-a*c,t[2]=_-f*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){const f=c*h,d=c*u,g=l*h,_=l*u;t[0]=f+_*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=_+f*a,t[10]=o*c}else if(e.order==="ZXY"){const f=c*h,d=c*u,g=l*h,_=l*u;t[0]=f-_*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=_-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const f=o*h,d=o*u,g=a*h,_=a*u;t[0]=c*h,t[4]=g*l-d,t[8]=f*l+_,t[1]=c*u,t[5]=_*l+f,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const f=o*c,d=o*l,g=a*c,_=a*l;t[0]=c*h,t[4]=_-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+g,t[10]=f-_*u}else if(e.order==="XZY"){const f=o*c,d=o*l,g=a*c,_=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+_,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=_*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Dm,e,Lm)}lookAt(e,t,i){const s=this.elements;return Cn.subVectors(e,t),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),Pi.crossVectors(i,Cn),Pi.lengthSq()===0&&(Math.abs(i.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),Pi.crossVectors(i,Cn)),Pi.normalize(),Io.crossVectors(Cn,Pi),s[0]=Pi.x,s[4]=Io.x,s[8]=Cn.x,s[1]=Pi.y,s[5]=Io.y,s[9]=Cn.y,s[2]=Pi.z,s[6]=Io.z,s[10]=Cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],d=i[13],g=i[2],_=i[6],x=i[10],m=i[14],M=i[3],p=i[7],v=i[11],C=i[15],E=s[0],P=s[4],U=s[8],S=s[12],b=s[1],D=s[5],k=s[9],B=s[13],I=s[2],z=s[6],V=s[10],J=s[14],W=s[3],re=s[7],ae=s[11],Te=s[15];return r[0]=o*E+a*b+c*I+l*W,r[4]=o*P+a*D+c*z+l*re,r[8]=o*U+a*k+c*V+l*ae,r[12]=o*S+a*B+c*J+l*Te,r[1]=h*E+u*b+f*I+d*W,r[5]=h*P+u*D+f*z+d*re,r[9]=h*U+u*k+f*V+d*ae,r[13]=h*S+u*B+f*J+d*Te,r[2]=g*E+_*b+x*I+m*W,r[6]=g*P+_*D+x*z+m*re,r[10]=g*U+_*k+x*V+m*ae,r[14]=g*S+_*B+x*J+m*Te,r[3]=M*E+p*b+v*I+C*W,r[7]=M*P+p*D+v*z+C*re,r[11]=M*U+p*k+v*V+C*ae,r[15]=M*S+p*B+v*J+C*Te,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],_=e[7],x=e[11],m=e[15];return g*(+r*c*u-s*l*u-r*a*f+i*l*f+s*a*d-i*c*d)+_*(+t*c*d-t*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+x*(+t*l*u-t*a*d-r*o*u+i*o*d+r*a*h-i*l*h)+m*(-s*a*h-t*c*u+t*a*f+s*o*u-i*o*f+i*c*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],_=e[13],x=e[14],m=e[15],M=u*x*l-_*f*l+_*c*d-a*x*d-u*c*m+a*f*m,p=g*f*l-h*x*l-g*c*d+o*x*d+h*c*m-o*f*m,v=h*_*l-g*u*l+g*a*d-o*_*d-h*a*m+o*u*m,C=g*u*c-h*_*c-g*a*f+o*_*f+h*a*x-o*u*x,E=t*M+i*p+s*v+r*C;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/E;return e[0]=M*P,e[1]=(_*f*r-u*x*r-_*s*d+i*x*d+u*s*m-i*f*m)*P,e[2]=(a*x*r-_*c*r+_*s*l-i*x*l-a*s*m+i*c*m)*P,e[3]=(u*c*r-a*f*r-u*s*l+i*f*l+a*s*d-i*c*d)*P,e[4]=p*P,e[5]=(h*x*r-g*f*r+g*s*d-t*x*d-h*s*m+t*f*m)*P,e[6]=(g*c*r-o*x*r-g*s*l+t*x*l+o*s*m-t*c*m)*P,e[7]=(o*f*r-h*c*r+h*s*l-t*f*l-o*s*d+t*c*d)*P,e[8]=v*P,e[9]=(g*u*r-h*_*r-g*i*d+t*_*d+h*i*m-t*u*m)*P,e[10]=(o*_*r-g*a*r+g*i*l-t*_*l-o*i*m+t*a*m)*P,e[11]=(h*a*r-o*u*r-h*i*l+t*u*l+o*i*d-t*a*d)*P,e[12]=C*P,e[13]=(h*_*s-g*u*s+g*i*f-t*_*f-h*i*x+t*u*x)*P,e[14]=(g*a*s-o*_*s-g*i*c+t*_*c+o*i*x-t*a*x)*P,e[15]=(o*u*s-h*a*s+h*i*c-t*u*c-o*i*f+t*a*f)*P,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,g=r*u,_=o*h,x=o*u,m=a*u,M=c*l,p=c*h,v=c*u,C=i.x,E=i.y,P=i.z;return s[0]=(1-(_+m))*C,s[1]=(d+v)*C,s[2]=(g-p)*C,s[3]=0,s[4]=(d-v)*E,s[5]=(1-(f+m))*E,s[6]=(x+M)*E,s[7]=0,s[8]=(g+p)*P,s[9]=(x-M)*P,s[10]=(1-(f+_))*P,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let r=Ns.set(s[0],s[1],s[2]).length();const o=Ns.set(s[4],s[5],s[6]).length(),a=Ns.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Wn.copy(this);const l=1/r,h=1/o,u=1/a;return Wn.elements[0]*=l,Wn.elements[1]*=l,Wn.elements[2]*=l,Wn.elements[4]*=h,Wn.elements[5]*=h,Wn.elements[6]*=h,Wn.elements[8]*=u,Wn.elements[9]*=u,Wn.elements[10]*=u,t.setFromRotationMatrix(Wn),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=si,c=!1){const l=this.elements,h=2*r/(t-e),u=2*r/(i-s),f=(t+e)/(t-e),d=(i+s)/(i-s);let g,_;if(c)g=r/(o-r),_=o*r/(o-r);else if(a===si)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Ma)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=si,c=!1){const l=this.elements,h=2/(t-e),u=2/(i-s),f=-(t+e)/(t-e),d=-(i+s)/(i-s);let g,_;if(c)g=1/(o-r),_=o/(o-r);else if(a===si)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===Ma)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Ns=new R,Wn=new it,Dm=new R(0,0,0),Lm=new R(1,1,1),Pi=new R,Io=new R,Cn=new R,bu=new it,Su=new hi;class Ft{constructor(e=0,t=0,i=0,s=Ft.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(et(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-et(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(et(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return bu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(bu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Su.setFromEuler(this),this.setFromQuaternion(Su,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ft.DEFAULT_ORDER="XYZ";class gd{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Im=0;const Mu=new R,ks=new hi,xi=new it,Uo=new R,Ar=new R,Um=new R,Nm=new hi,Eu=new R(1,0,0),Tu=new R(0,1,0),Cu=new R(0,0,1),wu={type:"added"},km={type:"removed"},Os={type:"childadded",child:null},mc={type:"childremoved",child:null};class zt extends br{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Im++}),this.uuid=oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=zt.DEFAULT_UP.clone();const e=new R,t=new Ft,i=new hi,s=new R(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new it},normalMatrix:{value:new Ke}}),this.matrix=new it,this.matrixWorld=new it,this.matrixAutoUpdate=zt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ks.setFromAxisAngle(e,t),this.quaternion.multiply(ks),this}rotateOnWorldAxis(e,t){return ks.setFromAxisAngle(e,t),this.quaternion.premultiply(ks),this}rotateX(e){return this.rotateOnAxis(Eu,e)}rotateY(e){return this.rotateOnAxis(Tu,e)}rotateZ(e){return this.rotateOnAxis(Cu,e)}translateOnAxis(e,t){return Mu.copy(e).applyQuaternion(this.quaternion),this.position.add(Mu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Eu,e)}translateY(e){return this.translateOnAxis(Tu,e)}translateZ(e){return this.translateOnAxis(Cu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Uo.copy(e):Uo.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xi.lookAt(Ar,Uo,this.up):xi.lookAt(Uo,Ar,this.up),this.quaternion.setFromRotationMatrix(xi),s&&(xi.extractRotation(s.matrixWorld),ks.setFromRotationMatrix(xi),this.quaternion.premultiply(ks.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(At("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wu),Os.child=e,this.dispatchEvent(Os),Os.child=null):At("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(km),mc.child=e,this.dispatchEvent(mc),mc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wu),Os.child=e,this.dispatchEvent(Os),Os.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,e,Um),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,Nm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}zt.DEFAULT_UP=new R(0,1,0);zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Xn=new R,gi=new R,xc=new R,_i=new R,Fs=new R,zs=new R,Au=new R,gc=new R,_c=new R,vc=new R,yc=new mt,bc=new mt,Sc=new mt;class Fn{constructor(e=new R,t=new R,i=new R){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Xn.subVectors(e,t),s.cross(Xn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Xn.subVectors(s,t),gi.subVectors(i,t),xc.subVectors(e,t);const o=Xn.dot(Xn),a=Xn.dot(gi),c=Xn.dot(xc),l=gi.dot(gi),h=gi.dot(xc),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,_i)===null?!1:_i.x>=0&&_i.y>=0&&_i.x+_i.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,_i)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,_i.x),c.addScaledVector(o,_i.y),c.addScaledVector(a,_i.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return yc.setScalar(0),bc.setScalar(0),Sc.setScalar(0),yc.fromBufferAttribute(e,t),bc.fromBufferAttribute(e,i),Sc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(yc,r.x),o.addScaledVector(bc,r.y),o.addScaledVector(Sc,r.z),o}static isFrontFacing(e,t,i,s){return Xn.subVectors(i,t),gi.subVectors(e,t),Xn.cross(gi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Xn.subVectors(this.c,this.b),gi.subVectors(this.a,this.b),Xn.cross(gi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Fn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Fn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return Fn.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return Fn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Fn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let o,a;Fs.subVectors(s,i),zs.subVectors(r,i),gc.subVectors(e,i);const c=Fs.dot(gc),l=zs.dot(gc);if(c<=0&&l<=0)return t.copy(i);_c.subVectors(e,s);const h=Fs.dot(_c),u=zs.dot(_c);if(h>=0&&u<=h)return t.copy(s);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(i).addScaledVector(Fs,o);vc.subVectors(e,r);const d=Fs.dot(vc),g=zs.dot(vc);if(g>=0&&d<=g)return t.copy(r);const _=d*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(zs,a);const x=h*g-d*u;if(x<=0&&u-h>=0&&d-g>=0)return Au.subVectors(r,s),a=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(Au,a);const m=1/(x+_+f);return o=_*m,a=f*m,t.copy(i).addScaledVector(Fs,o).addScaledVector(zs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const _d={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},No={h:0,s:0,l:0};function Mc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Xe{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=lt.workingColorSpace){return this.r=e,this.g=t,this.b=i,lt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=lt.workingColorSpace){if(e=Ph(e,1),t=et(t,0,1),i=et(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Mc(o,r,e+1/3),this.g=Mc(o,r,e),this.b=Mc(o,r,e-1/3)}return lt.colorSpaceToWorking(this,s),this}setStyle(e,t=qt){function i(r){r!==void 0&&parseFloat(r)<1&&je("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:je("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=qt){const i=_d[e.toLowerCase()];return i!==void 0?this.setHex(i,t):je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ci(e.r),this.g=Ci(e.g),this.b=Ci(e.b),this}copyLinearToSRGB(e){return this.r=or(e.r),this.g=or(e.g),this.b=or(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=qt){return lt.workingToColorSpace(Jt.copy(this),e),Math.round(et(Jt.r*255,0,255))*65536+Math.round(et(Jt.g*255,0,255))*256+Math.round(et(Jt.b*255,0,255))}getHexString(e=qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(Jt.copy(this),t);const i=Jt.r,s=Jt.g,r=Jt.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(Jt.copy(this),t),e.r=Jt.r,e.g=Jt.g,e.b=Jt.b,e}getStyle(e=qt){lt.workingToColorSpace(Jt.copy(this),e);const t=Jt.r,i=Jt.g,s=Jt.b;return e!==qt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Di),this.setHSL(Di.h+e,Di.s+t,Di.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Di),e.getHSL(No);const i=Zr(Di.h,No.h,t),s=Zr(Di.s,No.s,t),r=Zr(Di.l,No.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Jt=new Xe;Xe.NAMES=_d;let Om=0;class Ts extends br{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Om++}),this.uuid=oi(),this.name="",this.type="Material",this.blending=rr,this.side=Xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nl,this.blendDst=il,this.blendEquation=hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=fr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ps,this.stencilZFail=Ps,this.stencilZPass=Ps,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){je(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==rr&&(i.blending=this.blending),this.side!==Xi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==nl&&(i.blendSrc=this.blendSrc),this.blendDst!==il&&(i.blendDst=this.blendDst),this.blendEquation!==hs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==fr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==pu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ps&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ps&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ps&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Bn extends Ts{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ft,this.combine=yh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Nt=new R,ko=new oe;let Fm=0;class fn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Fm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Gl,this.updateRanges=[],this.gpuType=ii,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ko.fromBufferAttribute(this,t),ko.applyMatrix3(e),this.setXY(t,ko.x,ko.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=jn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ht(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=jn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=jn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=jn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=jn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),i=ht(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),i=ht(i,this.array),s=ht(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),i=ht(i,this.array),s=ht(s,this.array),r=ht(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Gl&&(e.usage=this.usage),e}}class vd extends fn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class yd extends fn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Et extends fn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let zm=0;const Un=new it,Ec=new zt,Bs=new R,wn=new $i,Rr=new $i,Gt=new R;class rn extends br{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zm++}),this.uuid=oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(md(e)?yd:vd)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Ke().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Un.makeRotationFromQuaternion(e),this.applyMatrix4(Un),this}rotateX(e){return Un.makeRotationX(e),this.applyMatrix4(Un),this}rotateY(e){return Un.makeRotationY(e),this.applyMatrix4(Un),this}rotateZ(e){return Un.makeRotationZ(e),this.applyMatrix4(Un),this}translate(e,t,i){return Un.makeTranslation(e,t,i),this.applyMatrix4(Un),this}scale(e,t,i){return Un.makeScale(e,t,i),this.applyMatrix4(Un),this}lookAt(e){return Ec.lookAt(e),Ec.updateMatrix(),this.applyMatrix4(Ec.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bs).negate(),this.translate(Bs.x,Bs.y,Bs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Et(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $i);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){At("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];wn.setFromBufferAttribute(r),this.morphTargetsRelative?(Gt.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(Gt),Gt.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(Gt)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&At('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Eo);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){At("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(e){const i=this.boundingSphere.center;if(wn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Rr.setFromBufferAttribute(a),this.morphTargetsRelative?(Gt.addVectors(wn.min,Rr.min),wn.expandByPoint(Gt),Gt.addVectors(wn.max,Rr.max),wn.expandByPoint(Gt)):(wn.expandByPoint(Rr.min),wn.expandByPoint(Rr.max))}wn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Gt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Gt));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Gt.fromBufferAttribute(a,l),c&&(Bs.fromBufferAttribute(e,l),Gt.add(Bs)),s=Math.max(s,i.distanceToSquared(Gt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&At('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){At("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new fn(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let U=0;U<i.count;U++)a[U]=new R,c[U]=new R;const l=new R,h=new R,u=new R,f=new oe,d=new oe,g=new oe,_=new R,x=new R;function m(U,S,b){l.fromBufferAttribute(i,U),h.fromBufferAttribute(i,S),u.fromBufferAttribute(i,b),f.fromBufferAttribute(r,U),d.fromBufferAttribute(r,S),g.fromBufferAttribute(r,b),h.sub(l),u.sub(l),d.sub(f),g.sub(f);const D=1/(d.x*g.y-g.x*d.y);isFinite(D)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(D),x.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(D),a[U].add(_),a[S].add(_),a[b].add(_),c[U].add(x),c[S].add(x),c[b].add(x))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let U=0,S=M.length;U<S;++U){const b=M[U],D=b.start,k=b.count;for(let B=D,I=D+k;B<I;B+=3)m(e.getX(B+0),e.getX(B+1),e.getX(B+2))}const p=new R,v=new R,C=new R,E=new R;function P(U){C.fromBufferAttribute(s,U),E.copy(C);const S=a[U];p.copy(S),p.sub(C.multiplyScalar(C.dot(S))).normalize(),v.crossVectors(E,S);const D=v.dot(c[U])<0?-1:1;o.setXYZW(U,p.x,p.y,p.z,D)}for(let U=0,S=M.length;U<S;++U){const b=M[U],D=b.start,k=b.count;for(let B=D,I=D+k;B<I;B+=3)P(e.getX(B+0)),P(e.getX(B+1)),P(e.getX(B+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new fn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);const s=new R,r=new R,o=new R,a=new R,c=new R,l=new R,h=new R,u=new R;if(e)for(let f=0,d=e.count;f<d;f+=3){const g=e.getX(f+0),_=e.getX(f+1),x=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,x),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,x),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(x,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Gt.fromBufferAttribute(e,t),Gt.normalize(),e.setXYZ(t,Gt.x,Gt.y,Gt.z)}toNonIndexed(){function e(a,c){const l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h);let d=0,g=0;for(let _=0,x=c.length;_<x;_++){a.isInterleavedBufferAttribute?d=c[_]*a.data.stride+a.offset:d=c[_]*h;for(let m=0;m<h;m++)f[g++]=l[d++]}return new fn(f,h,u)}if(this.index===null)return je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new rn,i=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=e(c,i);t.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=e(f,i);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(t))}const r=e.morphAttributes;for(const l in r){const h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ru=new it,Qi=new Pm,Oo=new Eo,Pu=new R,Fo=new R,zo=new R,Bo=new R,Tc=new R,Vo=new R,Du=new R,Go=new R;class Ze extends zt{constructor(e=new rn,t=new Bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){Vo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],u=r[c];h!==0&&(Tc.fromBufferAttribute(u,e),o?Vo.addScaledVector(Tc,h):Vo.addScaledVector(Tc.sub(t),h))}t.add(Vo)}return t}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Oo.copy(i.boundingSphere),Oo.applyMatrix4(r),Qi.copy(e.ray).recast(e.near),!(Oo.containsPoint(Qi.origin)===!1&&(Qi.intersectSphere(Oo,Pu)===null||Qi.origin.distanceToSquared(Pu)>(e.far-e.near)**2))&&(Ru.copy(r).invert(),Qi.copy(e.ray).applyMatrix4(Ru),!(i.boundingBox!==null&&Qi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Qi)))}_computeIntersections(e,t,i){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){const x=f[g],m=o[x.materialIndex],M=Math.max(x.start,d.start),p=Math.min(a.count,Math.min(x.start+x.count,d.start+d.count));for(let v=M,C=p;v<C;v+=3){const E=a.getX(v),P=a.getX(v+1),U=a.getX(v+2);s=Ho(this,m,e,i,l,h,u,E,P,U),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{const g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let x=g,m=_;x<m;x+=3){const M=a.getX(x),p=a.getX(x+1),v=a.getX(x+2);s=Ho(this,o,e,i,l,h,u,M,p,v),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){const x=f[g],m=o[x.materialIndex],M=Math.max(x.start,d.start),p=Math.min(c.count,Math.min(x.start+x.count,d.start+d.count));for(let v=M,C=p;v<C;v+=3){const E=v,P=v+1,U=v+2;s=Ho(this,m,e,i,l,h,u,E,P,U),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{const g=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let x=g,m=_;x<m;x+=3){const M=x,p=x+1,v=x+2;s=Ho(this,o,e,i,l,h,u,M,p,v),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}}function Bm(n,e,t,i,s,r,o,a){let c;if(e.side===tn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===Xi,a),c===null)return null;Go.copy(a),Go.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(Go);return l<t.near||l>t.far?null:{distance:l,point:Go.clone(),object:n}}function Ho(n,e,t,i,s,r,o,a,c,l){n.getVertexPosition(a,Fo),n.getVertexPosition(c,zo),n.getVertexPosition(l,Bo);const h=Bm(n,e,t,i,Fo,zo,Bo,Du);if(h){const u=new R;Fn.getBarycoord(Du,Fo,zo,Bo,u),s&&(h.uv=Fn.getInterpolatedAttribute(s,a,c,l,u,new oe)),r&&(h.uv1=Fn.getInterpolatedAttribute(r,a,c,l,u,new oe)),o&&(h.normal=Fn.getInterpolatedAttribute(o,a,c,l,u,new R),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new R,materialIndex:0};Fn.getNormal(Fo,zo,Bo,f.normal),h.face=f,h.barycoord=u}return h}class Lt extends rn{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Et(l,3)),this.setAttribute("normal",new Et(h,3)),this.setAttribute("uv",new Et(u,2));function g(_,x,m,M,p,v,C,E,P,U,S){const b=v/P,D=C/U,k=v/2,B=C/2,I=E/2,z=P+1,V=U+1;let J=0,W=0;const re=new R;for(let ae=0;ae<V;ae++){const Te=ae*D-B;for(let qe=0;qe<z;qe++){const Qe=qe*b-k;re[_]=Qe*M,re[x]=Te*p,re[m]=I,l.push(re.x,re.y,re.z),re[_]=0,re[x]=0,re[m]=E>0?1:-1,h.push(re.x,re.y,re.z),u.push(qe/P),u.push(1-ae/U),J+=1}}for(let ae=0;ae<U;ae++)for(let Te=0;Te<P;Te++){const qe=f+Te+z*ae,Qe=f+Te+z*(ae+1),st=f+(Te+1)+z*(ae+1),at=f+(Te+1)+z*ae;c.push(qe,Qe,at),c.push(Qe,st,at),W+=6}a.addGroup(d,W,S),d+=W,f+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Lt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function xr(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function cn(n){const e={};for(let t=0;t<n.length;t++){const i=xr(n[t]);for(const s in i)e[s]=i[s]}return e}function Vm(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function bd(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}const Gm={clone:xr,merge:cn};var Hm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ui extends Ts{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hm,this.fragmentShader=Wm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xr(e.uniforms),this.uniformsGroups=Vm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Sd extends zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new it,this.projectionMatrix=new it,this.projectionMatrixInverse=new it,this.coordinateSystem=si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Li=new R,Lu=new oe,Iu=new oe;class hn extends Sd{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ho*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(jr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ho*2*Math.atan(Math.tan(jr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Li.x,Li.y).multiplyScalar(-e/Li.z),Li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Li.x,Li.y).multiplyScalar(-e/Li.z)}getViewSize(e,t){return this.getViewBounds(e,Lu,Iu),t.subVectors(Iu,Lu)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(jr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Vs=-90,Gs=1;class Xm extends zt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new hn(Vs,Gs,e,t);s.layers=this.layers,this.add(s);const r=new hn(Vs,Gs,e,t);r.layers=this.layers,this.add(r);const o=new hn(Vs,Gs,e,t);o.layers=this.layers,this.add(o);const a=new hn(Vs,Gs,e,t);a.layers=this.layers,this.add(a);const c=new hn(Vs,Gs,e,t);c.layers=this.layers,this.add(c);const l=new hn(Vs,Gs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(const l of t)this.remove(l);if(e===si)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ma)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Md extends nn{constructor(e=[],t=dr,i,s,r,o,a,c,l,h){super(e,t,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class qm extends gs{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Md(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Lt(5,5,5),r=new ui({name:"CubemapFromEquirect",uniforms:xr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:tn,blending:Ti});r.uniforms.tEquirect.value=t;const o=new Ze(s,r),a=t.minFilter;return t.minFilter===Ni&&(t.minFilter=zn),new Xm(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}}class nt extends zt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const $m={type:"move"};class Cc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const _ of e.hand.values()){const x=t.getJointPose(_,i),m=this._getHandJoint(l,_);x!==null&&(m.matrix.fromArray(x.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=x.radius),m.visible=x!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent($m)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new nt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class Lh{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Xe(e),this.near=t,this.far=i}clone(){return new Lh(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class ka extends zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ft,this.environmentIntensity=1,this.environmentRotation=new Ft,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Ym{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Gl,this.updateRanges=[],this.version=0,this.uuid=oi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=oi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=oi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const an=new R;class Ca{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=jn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ht(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=jn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=jn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=jn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=jn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),i=ht(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),i=ht(i,this.array),s=ht(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),i=ht(i,this.array),s=ht(s,this.array),r=ht(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ta("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new fn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Ca(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ta("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class uo extends Ts{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Hs;const Pr=new R,Ws=new R,Xs=new R,qs=new oe,Dr=new oe,Ed=new it,Wo=new R,Lr=new R,Xo=new R,Uu=new oe,wc=new oe,Nu=new oe;class fo extends zt{constructor(e=new uo){if(super(),this.isSprite=!0,this.type="Sprite",Hs===void 0){Hs=new rn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ym(t,5);Hs.setIndex([0,1,2,0,2,3]),Hs.setAttribute("position",new Ca(i,3,0,!1)),Hs.setAttribute("uv",new Ca(i,2,3,!1))}this.geometry=Hs,this.material=e,this.center=new oe(.5,.5),this.count=1}raycast(e,t){e.camera===null&&At('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ws.setFromMatrixScale(this.matrixWorld),Ed.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Xs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ws.multiplyScalar(-Xs.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const o=this.center;qo(Wo.set(-.5,-.5,0),Xs,o,Ws,s,r),qo(Lr.set(.5,-.5,0),Xs,o,Ws,s,r),qo(Xo.set(.5,.5,0),Xs,o,Ws,s,r),Uu.set(0,0),wc.set(1,0),Nu.set(1,1);let a=e.ray.intersectTriangle(Wo,Lr,Xo,!1,Pr);if(a===null&&(qo(Lr.set(-.5,.5,0),Xs,o,Ws,s,r),wc.set(0,1),a=e.ray.intersectTriangle(Wo,Xo,Lr,!1,Pr),a===null))return;const c=e.ray.origin.distanceTo(Pr);c<e.near||c>e.far||t.push({distance:c,point:Pr.clone(),uv:Fn.getInterpolation(Pr,Wo,Lr,Xo,Uu,wc,Nu,new oe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function qo(n,e,t,i,s,r){qs.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Dr.x=r*qs.x-s*qs.y,Dr.y=s*qs.x+r*qs.y):Dr.copy(qs),n.copy(e),n.x+=Dr.x,n.y+=Dr.y,n.applyMatrix4(Ed)}class Td extends nn{constructor(e=null,t=1,i=1,s,r,o,a,c,l=Dn,h=Dn,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Hl extends fn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const $s=new it,ku=new it,$o=[],Ou=new $i,jm=new it,Ir=new Ze,Ur=new Eo;class fa extends Ze{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Hl(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,jm)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new $i),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,$s),Ou.copy(e.boundingBox).applyMatrix4($s),this.boundingBox.union(Ou)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Eo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,$s),Ur.copy(e.boundingSphere).applyMatrix4($s),this.boundingSphere.union(Ur)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(Ir.geometry=this.geometry,Ir.material=this.material,Ir.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ur.copy(this.boundingSphere),Ur.applyMatrix4(i),e.ray.intersectsSphere(Ur)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,$s),ku.multiplyMatrices(i,$s),Ir.matrixWorld=ku,Ir.raycast(e,$o);for(let o=0,a=$o.length;o<a;o++){const c=$o[o];c.instanceId=r,c.object=this,t.push(c)}$o.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Hl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Td(new Float32Array(s*this.count),s,this.count,Eh,ii));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<i.length;l++)o+=i[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ac=new R,Zm=new R,Km=new Ke;class as{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Ac.subVectors(i,t).cross(Zm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Ac),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Km.getNormalMatrix(e),s=this.coplanarPoint(Ac).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const es=new Eo,Jm=new oe(.5,.5),Yo=new R;class Ih{constructor(e=new as,t=new as,i=new as,s=new as,r=new as,o=new as){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=si,i=!1){const s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],_=r[9],x=r[10],m=r[11],M=r[12],p=r[13],v=r[14],C=r[15];if(s[0].setComponents(l-o,d-h,m-g,C-M).normalize(),s[1].setComponents(l+o,d+h,m+g,C+M).normalize(),s[2].setComponents(l+a,d+u,m+_,C+p).normalize(),s[3].setComponents(l-a,d-u,m-_,C-p).normalize(),i)s[4].setComponents(c,f,x,v).normalize(),s[5].setComponents(l-c,d-f,m-x,C-v).normalize();else if(s[4].setComponents(l-c,d-f,m-x,C-v).normalize(),t===si)s[5].setComponents(l+c,d+f,m+x,C+v).normalize();else if(t===Ma)s[5].setComponents(c,f,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),es.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),es.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(es)}intersectsSprite(e){es.center.set(0,0,0);const t=Jm.distanceTo(e.center);return es.radius=.7071067811865476+t,es.applyMatrix4(e.matrixWorld),this.intersectsSphere(es)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(Yo.x=s.normal.x>0?e.max.x:e.min.x,Yo.y=s.normal.y>0?e.max.y:e.min.y,Yo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Yo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Oa extends nn{constructor(e,t,i,s,r,o,a,c,l){super(e,t,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Cd extends nn{constructor(e,t,i=xs,s,r,o,a=Dn,c=Dn,l,h=ao,u=1){if(h!==ao&&h!==co)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:u};super(f,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Dh(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class wd extends nn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Uh extends rn{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const o=[],a=[],c=[],l=[],h=t/2,u=Math.PI/2*e,f=t,d=2*u+f,g=i*2+r,_=s+1,x=new R,m=new R;for(let M=0;M<=g;M++){let p=0,v=0,C=0,E=0;if(M<=i){const S=M/i,b=S*Math.PI/2;v=-h-e*Math.cos(b),C=e*Math.sin(b),E=-e*Math.cos(b),p=S*u}else if(M<=i+r){const S=(M-i)/r;v=-h+S*t,C=e,E=0,p=u+S*f}else{const S=(M-i-r)/i,b=S*Math.PI/2;v=h+e*Math.sin(b),C=e*Math.cos(b),E=e*Math.sin(b),p=u+f+S*u}const P=Math.max(0,Math.min(1,p/d));let U=0;M===0?U=.5/s:M===g&&(U=-.5/s);for(let S=0;S<=s;S++){const b=S/s,D=b*Math.PI*2,k=Math.sin(D),B=Math.cos(D);m.x=-C*B,m.y=v,m.z=C*k,a.push(m.x,m.y,m.z),x.set(-C*B,E,C*k),x.normalize(),c.push(x.x,x.y,x.z),l.push(b+U,P)}if(M>0){const S=(M-1)*_;for(let b=0;b<s;b++){const D=S+b,k=S+b+1,B=M*_+b,I=M*_+b+1;o.push(D,k,B),o.push(k,I,B)}}}this.setIndex(o),this.setAttribute("position",new Et(a,3)),this.setAttribute("normal",new Et(c,3)),this.setAttribute("uv",new Et(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Uh(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Yt extends rn{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let g=0;const _=[],x=i/2;let m=0;M(),o===!1&&(e>0&&p(!0),t>0&&p(!1)),this.setIndex(h),this.setAttribute("position",new Et(u,3)),this.setAttribute("normal",new Et(f,3)),this.setAttribute("uv",new Et(d,2));function M(){const v=new R,C=new R;let E=0;const P=(t-e)/i;for(let U=0;U<=r;U++){const S=[],b=U/r,D=b*(t-e)+e;for(let k=0;k<=s;k++){const B=k/s,I=B*c+a,z=Math.sin(I),V=Math.cos(I);C.x=D*z,C.y=-b*i+x,C.z=D*V,u.push(C.x,C.y,C.z),v.set(z,P,V).normalize(),f.push(v.x,v.y,v.z),d.push(B,1-b),S.push(g++)}_.push(S)}for(let U=0;U<s;U++)for(let S=0;S<r;S++){const b=_[S][U],D=_[S+1][U],k=_[S+1][U+1],B=_[S][U+1];(e>0||S!==0)&&(h.push(b,D,B),E+=3),(t>0||S!==r-1)&&(h.push(D,k,B),E+=3)}l.addGroup(m,E,0),m+=E}function p(v){const C=g,E=new oe,P=new R;let U=0;const S=v===!0?e:t,b=v===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,x*b,0),f.push(0,b,0),d.push(.5,.5),g++;const D=g;for(let k=0;k<=s;k++){const I=k/s*c+a,z=Math.cos(I),V=Math.sin(I);P.x=S*V,P.y=x*b,P.z=S*z,u.push(P.x,P.y,P.z),f.push(0,b,0),E.x=z*.5+.5,E.y=V*.5*b+.5,d.push(E.x,E.y),g++}for(let k=0;k<s;k++){const B=C+k,I=D+k;v===!0?h.push(I,I+1,B):h.push(I+1,I,B),U+=3}l.addGroup(m,U,v===!0?1:2),m+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class fi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){je("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let s=0;const r=i.length;let o;t?o=t:o=e*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);const h=i[s],f=i[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new oe:new R);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new R,s=[],r=[],o=[],a=new R,c=new it;for(let d=0;d<=e;d++){const g=d/e;s[d]=this.getTangentAt(g,new R)}r[0]=new R,o[0]=new R;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),f<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(et(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(et(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Nh extends fi{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new oe){const i=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Qm extends Nh{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function kh(){let n=0,e=0,t=0,i=0;function s(r,o,a,c){n=r,e=a,t=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return n+e*r+t*o+i*a}}}const jo=new R,Rc=new kh,Pc=new kh,Dc=new kh;class ex extends fi{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new R){const i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(jo.subVectors(s[0],s[1]).add(s[0]),l=jo);const u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(jo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=jo),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),g<1e-4&&(g=_),x<1e-4&&(x=_),Rc.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,_,x),Pc.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,_,x),Dc.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,_,x)}else this.curveType==="catmullrom"&&(Rc.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Pc.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Dc.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return i.set(Rc.calc(c),Pc.calc(c),Dc.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new R().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Fu(n,e,t,i,s){const r=(i-e)*.5,o=(s-t)*.5,a=n*n,c=n*a;return(2*t-2*i+r+o)*c+(-3*t+3*i-2*r-o)*a+r*n+t}function tx(n,e){const t=1-n;return t*t*e}function nx(n,e){return 2*(1-n)*n*e}function ix(n,e){return n*n*e}function Kr(n,e,t,i){return tx(n,e)+nx(n,t)+ix(n,i)}function sx(n,e){const t=1-n;return t*t*t*e}function rx(n,e){const t=1-n;return 3*t*t*n*e}function ox(n,e){return 3*(1-n)*n*n*e}function ax(n,e){return n*n*n*e}function Jr(n,e,t,i,s){return sx(n,e)+rx(n,t)+ox(n,i)+ax(n,s)}class Ad extends fi{constructor(e=new oe,t=new oe,i=new oe,s=new oe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new oe){const i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Jr(e,s.x,r.x,o.x,a.x),Jr(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class cx extends fi{constructor(e=new R,t=new R,i=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new R){const i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Jr(e,s.x,r.x,o.x,a.x),Jr(e,s.y,r.y,o.y,a.y),Jr(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Rd extends fi{constructor(e=new oe,t=new oe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new oe){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new oe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class lx extends fi{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Pd extends fi{constructor(e=new oe,t=new oe,i=new oe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new oe){const i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Kr(e,s.x,r.x,o.x),Kr(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class hx extends fi{constructor(e=new R,t=new R,i=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new R){const i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Kr(e,s.x,r.x,o.x),Kr(e,s.y,r.y,o.y),Kr(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Dd extends fi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new oe){const i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(Fu(a,c.x,l.x,h.x,u.x),Fu(a,c.y,l.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new oe().fromArray(s))}return this}}var Wl=Object.freeze({__proto__:null,ArcCurve:Qm,CatmullRomCurve3:ex,CubicBezierCurve:Ad,CubicBezierCurve3:cx,EllipseCurve:Nh,LineCurve:Rd,LineCurve3:lx,QuadraticBezierCurve:Pd,QuadraticBezierCurve3:hx,SplineCurve:Dd});class ux extends fi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Wl[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(new Wl[s.type]().fromJSON(s))}return this}}class zu extends ux{constructor(e){super(),this.type="Path",this.currentPoint=new oe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new Rd(this.currentPoint.clone(),new oe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){const r=new Pd(this.currentPoint.clone(),new oe(e,t),new oe(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){const a=new Ad(this.currentPoint.clone(),new oe(e,t),new oe(i,s),new oe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new Dd(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,s,r,o,a,c),this}absellipse(e,t,i,s,r,o,a,c){const l=new Nh(e,t,i,s,r,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Oh extends zu{constructor(e){super(e),this.uuid=oi(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const s=e.holes[t];this.holes.push(new zu().fromJSON(s))}return this}}function fx(n,e,t=2){const i=e&&e.length,s=i?e[0]*t:n.length;let r=Ld(n,0,s,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=gx(n,e,r,t)),n.length>80*t){a=n[0],c=n[1];let h=a,u=c;for(let f=t;f<s;f+=t){const d=n[f],g=n[f+1];d<a&&(a=d),g<c&&(c=g),d>h&&(h=d),g>u&&(u=g)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return po(r,o,t,a,c,l,0),o}function Ld(n,e,t,i,s){let r;if(s===Ax(n,e,t,i)>0)for(let o=e;o<t;o+=i)r=Bu(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=Bu(o/i|0,n[o],n[o+1],r);return r&&gr(r,r.next)&&(xo(r),r=r.next),r}function _s(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(gr(t,t.next)||Rt(t.prev,t,t.next)===0)){if(xo(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function po(n,e,t,i,s,r,o){if(!n)return;!o&&r&&Sx(n,i,s,r);let a=n;for(;n.prev!==n.next;){const c=n.prev,l=n.next;if(r?px(n,i,s,r):dx(n)){e.push(c.i,n.i,l.i),xo(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=mx(_s(n),e),po(n,e,t,i,s,r,2)):o===2&&xx(n,e,t,i,s,r):po(_s(n),e,t,i,s,r,1);break}}}function dx(n){const e=n.prev,t=n,i=n.next;if(Rt(e,t,i)>=0)return!1;const s=e.x,r=t.x,o=i.x,a=e.y,c=t.y,l=i.y,h=Math.min(s,r,o),u=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l);let g=i.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&Wr(s,a,r,c,o,l,g.x,g.y)&&Rt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function px(n,e,t,i){const s=n.prev,r=n,o=n.next;if(Rt(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,c,l),g=Math.min(h,u,f),_=Math.max(a,c,l),x=Math.max(h,u,f),m=Xl(d,g,e,t,i),M=Xl(_,x,e,t,i);let p=n.prevZ,v=n.nextZ;for(;p&&p.z>=m&&v&&v.z<=M;){if(p.x>=d&&p.x<=_&&p.y>=g&&p.y<=x&&p!==s&&p!==o&&Wr(a,h,c,u,l,f,p.x,p.y)&&Rt(p.prev,p,p.next)>=0||(p=p.prevZ,v.x>=d&&v.x<=_&&v.y>=g&&v.y<=x&&v!==s&&v!==o&&Wr(a,h,c,u,l,f,v.x,v.y)&&Rt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;p&&p.z>=m;){if(p.x>=d&&p.x<=_&&p.y>=g&&p.y<=x&&p!==s&&p!==o&&Wr(a,h,c,u,l,f,p.x,p.y)&&Rt(p.prev,p,p.next)>=0)return!1;p=p.prevZ}for(;v&&v.z<=M;){if(v.x>=d&&v.x<=_&&v.y>=g&&v.y<=x&&v!==s&&v!==o&&Wr(a,h,c,u,l,f,v.x,v.y)&&Rt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function mx(n,e){let t=n;do{const i=t.prev,s=t.next.next;!gr(i,s)&&Ud(i,t,t.next,s)&&mo(i,s)&&mo(s,i)&&(e.push(i.i,t.i,s.i),xo(t),xo(t.next),t=n=s),t=t.next}while(t!==n);return _s(t)}function xx(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Tx(o,a)){let c=Nd(o,a);o=_s(o,o.next),c=_s(c,c.next),po(o,e,t,i,s,r,0),po(c,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function gx(n,e,t,i){const s=[];for(let r=0,o=e.length;r<o;r++){const a=e[r]*i,c=r<o-1?e[r+1]*i:n.length,l=Ld(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(Ex(l))}s.sort(_x);for(let r=0;r<s.length;r++)t=vx(s[r],t);return t}function _x(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function vx(n,e){const t=yx(n,e);if(!t)return e;const i=Nd(t,n);return _s(i,i.next),_s(t,t.next)}function yx(n,e){let t=e;const i=n.x,s=n.y;let r=-1/0,o;if(gr(n,t))return t;do{if(gr(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===i))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,c=o.x,l=o.y;let h=1/0;t=o;do{if(i>=t.x&&t.x>=c&&i!==t.x&&Id(s<l?i:r,s,c,l,s<l?r:i,s,t.x,t.y)){const u=Math.abs(s-t.y)/(i-t.x);mo(t,n)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&bx(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function bx(n,e){return Rt(n.prev,n,e.prev)<0&&Rt(e.next,n,n.next)<0}function Sx(n,e,t,i){let s=n;do s.z===0&&(s.z=Xl(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Mx(s)}function Mx(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,t*=2}while(e>1);return n}function Xl(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Ex(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Id(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function Wr(n,e,t,i,s,r,o,a){return!(n===o&&e===a)&&Id(n,e,t,i,s,r,o,a)}function Tx(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Cx(n,e)&&(mo(n,e)&&mo(e,n)&&wx(n,e)&&(Rt(n.prev,n,e.prev)||Rt(n,e.prev,e))||gr(n,e)&&Rt(n.prev,n,n.next)>0&&Rt(e.prev,e,e.next)>0)}function Rt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function gr(n,e){return n.x===e.x&&n.y===e.y}function Ud(n,e,t,i){const s=Ko(Rt(n,e,t)),r=Ko(Rt(n,e,i)),o=Ko(Rt(t,i,n)),a=Ko(Rt(t,i,e));return!!(s!==r&&o!==a||s===0&&Zo(n,t,e)||r===0&&Zo(n,i,e)||o===0&&Zo(t,n,i)||a===0&&Zo(t,e,i))}function Zo(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Ko(n){return n>0?1:n<0?-1:0}function Cx(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Ud(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function mo(n,e){return Rt(n.prev,n,n.next)<0?Rt(n,e,n.next)>=0&&Rt(n,n.prev,e)>=0:Rt(n,e,n.prev)<0||Rt(n,n.next,e)<0}function wx(n,e){let t=n,i=!1;const s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Nd(n,e){const t=ql(n.i,n.x,n.y),i=ql(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Bu(n,e,t,i){const s=ql(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function xo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function ql(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ax(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}class Rx{static triangulate(e,t,i=2){return fx(e,t,i)}}class ir{static area(e){const t=e.length;let i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return ir.area(e)<0}static triangulateShape(e,t){const i=[],s=[],r=[];Vu(e),Gu(i,e);let o=e.length;t.forEach(Vu);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,Gu(i,t[c]);const a=Rx.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function Vu(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Gu(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class Fa extends rn{constructor(e=new Oh([new oe(.5,.5),new oe(-.5,.5),new oe(-.5,-.5),new oe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){const l=e[a];o(l)}this.setAttribute("position",new Et(s,3)),this.setAttribute("uv",new Et(r,2)),this.computeVertexNormals();function o(a){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3;const m=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:Px;let p,v=!1,C,E,P,U;m&&(p=m.getSpacedPoints(h),v=!0,f=!1,C=m.computeFrenetFrames(h,!1),E=new R,P=new R,U=new R),f||(x=0,d=0,g=0,_=0);const S=a.extractPoints(l);let b=S.shape;const D=S.holes;if(!ir.isClockWise(b)){b=b.reverse();for(let ee=0,A=D.length;ee<A;ee++){const Q=D[ee];ir.isClockWise(Q)&&(D[ee]=Q.reverse())}}function B(ee){const Q=10000000000000001e-36;let se=ee[0];for(let le=1;le<=ee.length;le++){const ne=le%ee.length,we=ee[ne],de=we.x-se.x,Se=we.y-se.y,w=de*de+Se*Se,y=Math.max(Math.abs(we.x),Math.abs(we.y),Math.abs(se.x),Math.abs(se.y)),F=Q*y*y;if(w<=F){ee.splice(ne,1),le--;continue}se=we}}B(b),D.forEach(B);const I=D.length,z=b;for(let ee=0;ee<I;ee++){const A=D[ee];b=b.concat(A)}function V(ee,A,Q){return A||At("ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(A,Q)}const J=b.length;function W(ee,A,Q){let se,le,ne;const we=ee.x-A.x,de=ee.y-A.y,Se=Q.x-ee.x,w=Q.y-ee.y,y=we*we+de*de,F=we*w-de*Se;if(Math.abs(F)>Number.EPSILON){const q=Math.sqrt(y),K=Math.sqrt(Se*Se+w*w),X=A.x-de/q,Ie=A.y+we/q,pe=Q.x-w/K,Ne=Q.y+Se/K,Le=((pe-X)*w-(Ne-Ie)*Se)/(we*w-de*Se);se=X+we*Le-ee.x,le=Ie+de*Le-ee.y;const te=se*se+le*le;if(te<=2)return new oe(se,le);ne=Math.sqrt(te/2)}else{let q=!1;we>Number.EPSILON?Se>Number.EPSILON&&(q=!0):we<-Number.EPSILON?Se<-Number.EPSILON&&(q=!0):Math.sign(de)===Math.sign(w)&&(q=!0),q?(se=-de,le=we,ne=Math.sqrt(y)):(se=we,le=de,ne=Math.sqrt(y/2))}return new oe(se/ne,le/ne)}const re=[];for(let ee=0,A=z.length,Q=A-1,se=ee+1;ee<A;ee++,Q++,se++)Q===A&&(Q=0),se===A&&(se=0),re[ee]=W(z[ee],z[Q],z[se]);const ae=[];let Te,qe=re.concat();for(let ee=0,A=I;ee<A;ee++){const Q=D[ee];Te=[];for(let se=0,le=Q.length,ne=le-1,we=se+1;se<le;se++,ne++,we++)ne===le&&(ne=0),we===le&&(we=0),Te[se]=W(Q[se],Q[ne],Q[we]);ae.push(Te),qe=qe.concat(Te)}let Qe;if(x===0)Qe=ir.triangulateShape(z,D);else{const ee=[],A=[];for(let Q=0;Q<x;Q++){const se=Q/x,le=d*Math.cos(se*Math.PI/2),ne=g*Math.sin(se*Math.PI/2)+_;for(let we=0,de=z.length;we<de;we++){const Se=V(z[we],re[we],ne);ge(Se.x,Se.y,-le),se===0&&ee.push(Se)}for(let we=0,de=I;we<de;we++){const Se=D[we];Te=ae[we];const w=[];for(let y=0,F=Se.length;y<F;y++){const q=V(Se[y],Te[y],ne);ge(q.x,q.y,-le),se===0&&w.push(q)}se===0&&A.push(w)}}Qe=ir.triangulateShape(ee,A)}const st=Qe.length,at=g+_;for(let ee=0;ee<J;ee++){const A=f?V(b[ee],qe[ee],at):b[ee];v?(P.copy(C.normals[0]).multiplyScalar(A.x),E.copy(C.binormals[0]).multiplyScalar(A.y),U.copy(p[0]).add(P).add(E),ge(U.x,U.y,U.z)):ge(A.x,A.y,0)}for(let ee=1;ee<=h;ee++)for(let A=0;A<J;A++){const Q=f?V(b[A],qe[A],at):b[A];v?(P.copy(C.normals[ee]).multiplyScalar(Q.x),E.copy(C.binormals[ee]).multiplyScalar(Q.y),U.copy(p[ee]).add(P).add(E),ge(U.x,U.y,U.z)):ge(Q.x,Q.y,u/h*ee)}for(let ee=x-1;ee>=0;ee--){const A=ee/x,Q=d*Math.cos(A*Math.PI/2),se=g*Math.sin(A*Math.PI/2)+_;for(let le=0,ne=z.length;le<ne;le++){const we=V(z[le],re[le],se);ge(we.x,we.y,u+Q)}for(let le=0,ne=D.length;le<ne;le++){const we=D[le];Te=ae[le];for(let de=0,Se=we.length;de<Se;de++){const w=V(we[de],Te[de],se);v?ge(w.x,w.y+p[h-1].y,p[h-1].x+Q):ge(w.x,w.y,u+Q)}}}$(),j();function $(){const ee=s.length/3;if(f){let A=0,Q=J*A;for(let se=0;se<st;se++){const le=Qe[se];Ce(le[2]+Q,le[1]+Q,le[0]+Q)}A=h+x*2,Q=J*A;for(let se=0;se<st;se++){const le=Qe[se];Ce(le[0]+Q,le[1]+Q,le[2]+Q)}}else{for(let A=0;A<st;A++){const Q=Qe[A];Ce(Q[2],Q[1],Q[0])}for(let A=0;A<st;A++){const Q=Qe[A];Ce(Q[0]+J*h,Q[1]+J*h,Q[2]+J*h)}}i.addGroup(ee,s.length/3-ee,0)}function j(){const ee=s.length/3;let A=0;ve(z,A),A+=z.length;for(let Q=0,se=D.length;Q<se;Q++){const le=D[Q];ve(le,A),A+=le.length}i.addGroup(ee,s.length/3-ee,1)}function ve(ee,A){let Q=ee.length;for(;--Q>=0;){const se=Q;let le=Q-1;le<0&&(le=ee.length-1);for(let ne=0,we=h+x*2;ne<we;ne++){const de=J*ne,Se=J*(ne+1),w=A+se+de,y=A+le+de,F=A+le+Se,q=A+se+Se;$e(w,y,F,q)}}}function ge(ee,A,Q){c.push(ee),c.push(A),c.push(Q)}function Ce(ee,A,Q){rt(ee),rt(A),rt(Q);const se=s.length/3,le=M.generateTopUV(i,s,se-3,se-2,se-1);Ge(le[0]),Ge(le[1]),Ge(le[2])}function $e(ee,A,Q,se){rt(ee),rt(A),rt(se),rt(A),rt(Q),rt(se);const le=s.length/3,ne=M.generateSideWallUV(i,s,le-6,le-3,le-2,le-1);Ge(ne[0]),Ge(ne[1]),Ge(ne[3]),Ge(ne[1]),Ge(ne[2]),Ge(ne[3])}function rt(ee){s.push(c[ee*3+0]),s.push(c[ee*3+1]),s.push(c[ee*3+2])}function Ge(ee){r.push(ee.x),r.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Dx(t,i,e)}static fromJSON(e,t){const i=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];i.push(a)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Wl[s.type]().fromJSON(s)),new Fa(i,e.options)}}const Px={generateTopUV:function(n,e,t,i,s){const r=e[t*3],o=e[t*3+1],a=e[i*3],c=e[i*3+1],l=e[s*3],h=e[s*3+1];return[new oe(r,o),new oe(a,c),new oe(l,h)]},generateSideWallUV:function(n,e,t,i,s,r){const o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[i*3],h=e[i*3+1],u=e[i*3+2],f=e[s*3],d=e[s*3+1],g=e[s*3+2],_=e[r*3],x=e[r*3+1],m=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new oe(o,1-c),new oe(l,1-u),new oe(f,1-g),new oe(_,1-m)]:[new oe(a,1-c),new oe(h,1-u),new oe(d,1-g),new oe(x,1-m)]}};function Dx(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class un extends rn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=e/a,f=t/c,d=[],g=[],_=[],x=[];for(let m=0;m<h;m++){const M=m*f-o;for(let p=0;p<l;p++){const v=p*u-r;g.push(v,-M,0),_.push(0,0,1),x.push(p/a),x.push(1-m/c)}}for(let m=0;m<c;m++)for(let M=0;M<a;M++){const p=M+l*m,v=M+l*(m+1),C=M+1+l*(m+1),E=M+1+l*m;d.push(p,v,E),d.push(v,C,E)}this.setIndex(d),this.setAttribute("position",new Et(g,3)),this.setAttribute("normal",new Et(_,3)),this.setAttribute("uv",new Et(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new un(e.width,e.height,e.widthSegments,e.heightSegments)}}class Fh extends rn{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);const a=[],c=[],l=[],h=[];let u=e;const f=(t-e)/s,d=new R,g=new oe;for(let _=0;_<=s;_++){for(let x=0;x<=i;x++){const m=r+x/i*o;d.x=u*Math.cos(m),d.y=u*Math.sin(m),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,h.push(g.x,g.y)}u+=f}for(let _=0;_<s;_++){const x=_*(i+1);for(let m=0;m<i;m++){const M=m+x,p=M,v=M+i+1,C=M+i+2,E=M+1;a.push(p,v,E),a.push(v,C,E)}}this.setIndex(a),this.setAttribute("position",new Et(c,3)),this.setAttribute("normal",new Et(l,3)),this.setAttribute("uv",new Et(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fh(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class za extends rn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new R,f=new R,d=[],g=[],_=[],x=[];for(let m=0;m<=i;m++){const M=[],p=m/i;let v=0;m===0&&o===0?v=.5/t:m===i&&c===Math.PI&&(v=-.5/t);for(let C=0;C<=t;C++){const E=C/t;u.x=-e*Math.cos(s+E*r)*Math.sin(o+p*a),u.y=e*Math.cos(o+p*a),u.z=e*Math.sin(s+E*r)*Math.sin(o+p*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),x.push(E+v,1-p),M.push(l++)}h.push(M)}for(let m=0;m<i;m++)for(let M=0;M<t;M++){const p=h[m][M+1],v=h[m][M],C=h[m+1][M],E=h[m+1][M+1];(m!==0||o>0)&&d.push(p,v,E),(m!==i-1||c<Math.PI)&&d.push(v,C,E)}this.setIndex(d),this.setAttribute("position",new Et(g,3)),this.setAttribute("normal",new Et(_,3)),this.setAttribute("uv",new Et(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new za(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class wa extends Ts{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rh,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ft,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Lx extends wa{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new oe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return et(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class ai extends Ts{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rh,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ft,this.combine=yh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ix extends Ts{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Ux extends Ts{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class zh extends zt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Bh extends zh{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Lc=new it,Hu=new R,Wu=new R;class kd{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new oe(512,512),this.mapType=li,this.map=null,this.mapPass=null,this.matrix=new it,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ih,this._frameExtents=new oe(1,1),this._viewportCount=1,this._viewports=[new mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Hu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Hu),Wu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Wu),t.updateMatrixWorld(),Lc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Lc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Lc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Xu=new it,Nr=new R,Ic=new R;class Nx extends kd{constructor(){super(new hn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new oe(4,2),this._viewportCount=6,this._viewports=[new mt(2,1,1,1),new mt(0,1,1,1),new mt(3,1,1,1),new mt(1,1,1,1),new mt(3,0,1,1),new mt(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Nr.setFromMatrixPosition(e.matrixWorld),i.position.copy(Nr),Ic.copy(i.position),Ic.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Ic),i.updateMatrixWorld(),s.makeTranslation(-Nr.x,-Nr.y,-Nr.z),Xu.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xu,i.coordinateSystem,i.reversedDepth)}}class go extends zh{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Nx}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Od extends Sd{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class kx extends kd{constructor(){super(new Od(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class _o extends zh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.shadow=new kx}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Ox extends hn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}function qu(n,e,t,i){const s=Fx(i);switch(t){case fd:return n*e;case Eh:return n*e/s.components*s.byteLength;case Th:return n*e/s.components*s.byteLength;case Ch:return n*e*2/s.components*s.byteLength;case wh:return n*e*2/s.components*s.byteLength;case dd:return n*e*3/s.components*s.byteLength;case Zn:return n*e*4/s.components*s.byteLength;case Ah:return n*e*4/s.components*s.byteLength;case ca:case la:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ha:case ua:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ml:case gl:return Math.max(n,16)*Math.max(e,8)/4;case pl:case xl:return Math.max(n,8)*Math.max(e,8)/2;case _l:case vl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case yl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case bl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Sl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ml:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case El:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Tl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Cl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case wl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Al:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Rl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Pl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Dl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ll:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Il:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ul:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Nl:case kl:case Ol:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Fl:case zl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Bl:case Vl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Fx(n){switch(n){case li:case cd:return{byteLength:1,components:1};case ro:case ld:case yr:return{byteLength:2,components:1};case Sh:case Mh:return{byteLength:2,components:4};case xs:case bh:case ii:return{byteLength:4,components:1};case hd:case ud:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:vh}}));typeof window<"u"&&(window.__THREE__?je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=vh);function Fd(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function zx(n){const e=new WeakMap;function t(a,c){const l=a.array,h=a.usage,u=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){const h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],_=u[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const _=u[d];n.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Bx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vx=`#ifdef USE_ALPHAHASH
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
#endif`,Gx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qx=`#ifdef USE_AOMAP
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
#endif`,$x=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yx=`#ifdef USE_BATCHING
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
#endif`,jx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qx=`#ifdef USE_IRIDESCENCE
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
#endif`,eg=`#ifdef USE_BUMPMAP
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
#endif`,tg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ng=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ig=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,og=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ag=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,cg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,lg=`#define PI 3.141592653589793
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
} // validated`,hg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ug=`vec3 transformedNormal = objectNormal;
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
#endif`,fg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xg="gl_FragColor = linearToOutputTexel( gl_FragColor );",gg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_g=`#ifdef USE_ENVMAP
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
#endif`,vg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,yg=`#ifdef USE_ENVMAP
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
#endif`,bg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sg=`#ifdef USE_ENVMAP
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
#endif`,Mg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Eg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wg=`#ifdef USE_GRADIENTMAP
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
}`,Ag=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Dg=`uniform bool receiveShadow;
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
#endif`,Lg=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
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
#endif`,Ig=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ng=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Og=`PhysicalMaterial material;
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
#endif`,Fg=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 uv = vec2( roughness, dotNV );
	return texture2D( dfgLUT, uv ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNV * dotNV), 0.0, dotNV), material.roughness );
	vec2 dfgL = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNL * dotNL), 0.0, dotNL), material.roughness );
	vec3 FssEss_V = material.specularColor * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColor * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColor + ( 1.0 - material.specularColor ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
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
}`,zg=`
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
#endif`,Bg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$g=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Yg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jg=`#if defined( USE_POINTS_UV )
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
#endif`,Zg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,e_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,t_=`#ifdef USE_MORPHTARGETS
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
#endif`,n_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,i_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,s_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,r_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,o_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,a_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,c_=`#ifdef USE_NORMALMAP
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
#endif`,l_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,h_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,u_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,f_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,d_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,p_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,m_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,x_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,g_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,__=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,v_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,y_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,b_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,S_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,M_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,E_=`float getShadowMask() {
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
}`,T_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,C_=`#ifdef USE_SKINNING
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
#endif`,w_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,A_=`#ifdef USE_SKINNING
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
#endif`,R_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,P_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,D_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,L_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,I_=`#ifdef USE_TRANSMISSION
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
#endif`,U_=`#ifdef USE_TRANSMISSION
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
#endif`,N_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const z_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,B_=`uniform sampler2D t2D;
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
}`,V_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,G_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,H_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,W_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X_=`#include <common>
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
}`,q_=`#if DEPTH_PACKING == 3200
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
}`,$_=`#define DISTANCE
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
}`,Y_=`#define DISTANCE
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
}`,j_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Z_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K_=`uniform float scale;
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
}`,J_=`uniform vec3 diffuse;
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
}`,Q_=`#include <common>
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
}`,ev=`uniform vec3 diffuse;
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
}`,tv=`#define LAMBERT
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
}`,nv=`#define LAMBERT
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
}`,iv=`#define MATCAP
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
}`,sv=`#define MATCAP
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
}`,rv=`#define NORMAL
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
}`,ov=`#define NORMAL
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
}`,av=`#define PHONG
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
}`,cv=`#define PHONG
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
}`,lv=`#define STANDARD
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
}`,hv=`#define STANDARD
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
}`,uv=`#define TOON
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
}`,fv=`#define TOON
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
}`,dv=`uniform float size;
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
}`,pv=`uniform vec3 diffuse;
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
}`,mv=`#include <common>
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
}`,xv=`uniform vec3 color;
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
}`,gv=`uniform float rotation;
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
}`,_v=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:Bx,alphahash_pars_fragment:Vx,alphamap_fragment:Gx,alphamap_pars_fragment:Hx,alphatest_fragment:Wx,alphatest_pars_fragment:Xx,aomap_fragment:qx,aomap_pars_fragment:$x,batching_pars_vertex:Yx,batching_vertex:jx,begin_vertex:Zx,beginnormal_vertex:Kx,bsdfs:Jx,iridescence_fragment:Qx,bumpmap_pars_fragment:eg,clipping_planes_fragment:tg,clipping_planes_pars_fragment:ng,clipping_planes_pars_vertex:ig,clipping_planes_vertex:sg,color_fragment:rg,color_pars_fragment:og,color_pars_vertex:ag,color_vertex:cg,common:lg,cube_uv_reflection_fragment:hg,defaultnormal_vertex:ug,displacementmap_pars_vertex:fg,displacementmap_vertex:dg,emissivemap_fragment:pg,emissivemap_pars_fragment:mg,colorspace_fragment:xg,colorspace_pars_fragment:gg,envmap_fragment:_g,envmap_common_pars_fragment:vg,envmap_pars_fragment:yg,envmap_pars_vertex:bg,envmap_physical_pars_fragment:Lg,envmap_vertex:Sg,fog_vertex:Mg,fog_pars_vertex:Eg,fog_fragment:Tg,fog_pars_fragment:Cg,gradientmap_pars_fragment:wg,lightmap_pars_fragment:Ag,lights_lambert_fragment:Rg,lights_lambert_pars_fragment:Pg,lights_pars_begin:Dg,lights_toon_fragment:Ig,lights_toon_pars_fragment:Ug,lights_phong_fragment:Ng,lights_phong_pars_fragment:kg,lights_physical_fragment:Og,lights_physical_pars_fragment:Fg,lights_fragment_begin:zg,lights_fragment_maps:Bg,lights_fragment_end:Vg,logdepthbuf_fragment:Gg,logdepthbuf_pars_fragment:Hg,logdepthbuf_pars_vertex:Wg,logdepthbuf_vertex:Xg,map_fragment:qg,map_pars_fragment:$g,map_particle_fragment:Yg,map_particle_pars_fragment:jg,metalnessmap_fragment:Zg,metalnessmap_pars_fragment:Kg,morphinstance_vertex:Jg,morphcolor_vertex:Qg,morphnormal_vertex:e_,morphtarget_pars_vertex:t_,morphtarget_vertex:n_,normal_fragment_begin:i_,normal_fragment_maps:s_,normal_pars_fragment:r_,normal_pars_vertex:o_,normal_vertex:a_,normalmap_pars_fragment:c_,clearcoat_normal_fragment_begin:l_,clearcoat_normal_fragment_maps:h_,clearcoat_pars_fragment:u_,iridescence_pars_fragment:f_,opaque_fragment:d_,packing:p_,premultiplied_alpha_fragment:m_,project_vertex:x_,dithering_fragment:g_,dithering_pars_fragment:__,roughnessmap_fragment:v_,roughnessmap_pars_fragment:y_,shadowmap_pars_fragment:b_,shadowmap_pars_vertex:S_,shadowmap_vertex:M_,shadowmask_pars_fragment:E_,skinbase_vertex:T_,skinning_pars_vertex:C_,skinning_vertex:w_,skinnormal_vertex:A_,specularmap_fragment:R_,specularmap_pars_fragment:P_,tonemapping_fragment:D_,tonemapping_pars_fragment:L_,transmission_fragment:I_,transmission_pars_fragment:U_,uv_pars_fragment:N_,uv_pars_vertex:k_,uv_vertex:O_,worldpos_vertex:F_,background_vert:z_,background_frag:B_,backgroundCube_vert:V_,backgroundCube_frag:G_,cube_vert:H_,cube_frag:W_,depth_vert:X_,depth_frag:q_,distanceRGBA_vert:$_,distanceRGBA_frag:Y_,equirect_vert:j_,equirect_frag:Z_,linedashed_vert:K_,linedashed_frag:J_,meshbasic_vert:Q_,meshbasic_frag:ev,meshlambert_vert:tv,meshlambert_frag:nv,meshmatcap_vert:iv,meshmatcap_frag:sv,meshnormal_vert:rv,meshnormal_frag:ov,meshphong_vert:av,meshphong_frag:cv,meshphysical_vert:lv,meshphysical_frag:hv,meshtoon_vert:uv,meshtoon_frag:fv,points_vert:dv,points_frag:pv,shadow_vert:mv,shadow_frag:xv,sprite_vert:gv,sprite_frag:_v},me={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},ti={basic:{uniforms:cn([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:cn([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Xe(0)}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:cn([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:cn([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:cn([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new Xe(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:cn([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:cn([me.points,me.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:cn([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:cn([me.common,me.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:cn([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:cn([me.sprite,me.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distanceRGBA:{uniforms:cn([me.common,me.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distanceRGBA_vert,fragmentShader:Je.distanceRGBA_frag},shadow:{uniforms:cn([me.lights,me.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};ti.physical={uniforms:cn([ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};const Jo={r:0,b:0,g:0},ts=new Ft,vv=new it;function yv(n,e,t,i,s,r,o){const a=new Xe(0);let c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(p){let v=p.isScene===!0?p.background:null;return v&&v.isTexture&&(v=(p.backgroundBlurriness>0?t:e).get(v)),v}function _(p){let v=!1;const C=g(p);C===null?m(a,c):C&&C.isColor&&(m(C,1),v=!0);const E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(p,v){const C=g(v);C&&(C.isCubeTexture||C.mapping===Na)?(h===void 0&&(h=new Ze(new Lt(1,1,1),new ui({name:"BackgroundCubeMaterial",uniforms:xr(ti.backgroundCube.uniforms),vertexShader:ti.backgroundCube.vertexShader,fragmentShader:ti.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,P,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ts.copy(v.backgroundRotation),ts.x*=-1,ts.y*=-1,ts.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(ts.y*=-1,ts.z*=-1),h.material.uniforms.envMap.value=C,h.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(vv.makeRotationFromEuler(ts)),h.material.toneMapped=lt.getTransfer(C.colorSpace)!==pt,(u!==C||f!==C.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=C,f=C.version,d=n.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null)):C&&C.isTexture&&(l===void 0&&(l=new Ze(new un(2,2),new ui({name:"BackgroundMaterial",uniforms:xr(ti.background.uniforms),vertexShader:ti.background.vertexShader,fragmentShader:ti.background.fragmentShader,side:Xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=C,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=lt.getTransfer(C.colorSpace)!==pt,C.matrixAutoUpdate===!0&&C.updateMatrix(),l.material.uniforms.uvTransform.value.copy(C.matrix),(u!==C||f!==C.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=C,f=C.version,d=n.toneMapping),l.layers.enableAll(),p.unshift(l,l.geometry,l.material,0,0,null))}function m(p,v){p.getRGB(Jo,bd(n)),i.buffers.color.setClear(Jo.r,Jo.g,Jo.b,v,o)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(p,v=1){a.set(p),c=v,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(p){c=p,m(a,c)},render:_,addToRenderList:x,dispose:M}}function bv(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let r=s,o=!1;function a(b,D,k,B,I){let z=!1;const V=u(B,k,D);r!==V&&(r=V,l(r.object)),z=d(b,B,k,I),z&&g(b,B,k,I),I!==null&&e.update(I,n.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,v(b,D,k,B),I!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function c(){return n.createVertexArray()}function l(b){return n.bindVertexArray(b)}function h(b){return n.deleteVertexArray(b)}function u(b,D,k){const B=k.wireframe===!0;let I=i[b.id];I===void 0&&(I={},i[b.id]=I);let z=I[D.id];z===void 0&&(z={},I[D.id]=z);let V=z[B];return V===void 0&&(V=f(c()),z[B]=V),V}function f(b){const D=[],k=[],B=[];for(let I=0;I<t;I++)D[I]=0,k[I]=0,B[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:k,attributeDivisors:B,object:b,attributes:{},index:null}}function d(b,D,k,B){const I=r.attributes,z=D.attributes;let V=0;const J=k.getAttributes();for(const W in J)if(J[W].location>=0){const ae=I[W];let Te=z[W];if(Te===void 0&&(W==="instanceMatrix"&&b.instanceMatrix&&(Te=b.instanceMatrix),W==="instanceColor"&&b.instanceColor&&(Te=b.instanceColor)),ae===void 0||ae.attribute!==Te||Te&&ae.data!==Te.data)return!0;V++}return r.attributesNum!==V||r.index!==B}function g(b,D,k,B){const I={},z=D.attributes;let V=0;const J=k.getAttributes();for(const W in J)if(J[W].location>=0){let ae=z[W];ae===void 0&&(W==="instanceMatrix"&&b.instanceMatrix&&(ae=b.instanceMatrix),W==="instanceColor"&&b.instanceColor&&(ae=b.instanceColor));const Te={};Te.attribute=ae,ae&&ae.data&&(Te.data=ae.data),I[W]=Te,V++}r.attributes=I,r.attributesNum=V,r.index=B}function _(){const b=r.newAttributes;for(let D=0,k=b.length;D<k;D++)b[D]=0}function x(b){m(b,0)}function m(b,D){const k=r.newAttributes,B=r.enabledAttributes,I=r.attributeDivisors;k[b]=1,B[b]===0&&(n.enableVertexAttribArray(b),B[b]=1),I[b]!==D&&(n.vertexAttribDivisor(b,D),I[b]=D)}function M(){const b=r.newAttributes,D=r.enabledAttributes;for(let k=0,B=D.length;k<B;k++)D[k]!==b[k]&&(n.disableVertexAttribArray(k),D[k]=0)}function p(b,D,k,B,I,z,V){V===!0?n.vertexAttribIPointer(b,D,k,I,z):n.vertexAttribPointer(b,D,k,B,I,z)}function v(b,D,k,B){_();const I=B.attributes,z=k.getAttributes(),V=D.defaultAttributeValues;for(const J in z){const W=z[J];if(W.location>=0){let re=I[J];if(re===void 0&&(J==="instanceMatrix"&&b.instanceMatrix&&(re=b.instanceMatrix),J==="instanceColor"&&b.instanceColor&&(re=b.instanceColor)),re!==void 0){const ae=re.normalized,Te=re.itemSize,qe=e.get(re);if(qe===void 0)continue;const Qe=qe.buffer,st=qe.type,at=qe.bytesPerElement,$=st===n.INT||st===n.UNSIGNED_INT||re.gpuType===bh;if(re.isInterleavedBufferAttribute){const j=re.data,ve=j.stride,ge=re.offset;if(j.isInstancedInterleavedBuffer){for(let Ce=0;Ce<W.locationSize;Ce++)m(W.location+Ce,j.meshPerAttribute);b.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Ce=0;Ce<W.locationSize;Ce++)x(W.location+Ce);n.bindBuffer(n.ARRAY_BUFFER,Qe);for(let Ce=0;Ce<W.locationSize;Ce++)p(W.location+Ce,Te/W.locationSize,st,ae,ve*at,(ge+Te/W.locationSize*Ce)*at,$)}else{if(re.isInstancedBufferAttribute){for(let j=0;j<W.locationSize;j++)m(W.location+j,re.meshPerAttribute);b.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let j=0;j<W.locationSize;j++)x(W.location+j);n.bindBuffer(n.ARRAY_BUFFER,Qe);for(let j=0;j<W.locationSize;j++)p(W.location+j,Te/W.locationSize,st,ae,Te*at,Te/W.locationSize*j*at,$)}}else if(V!==void 0){const ae=V[J];if(ae!==void 0)switch(ae.length){case 2:n.vertexAttrib2fv(W.location,ae);break;case 3:n.vertexAttrib3fv(W.location,ae);break;case 4:n.vertexAttrib4fv(W.location,ae);break;default:n.vertexAttrib1fv(W.location,ae)}}}}M()}function C(){U();for(const b in i){const D=i[b];for(const k in D){const B=D[k];for(const I in B)h(B[I].object),delete B[I];delete D[k]}delete i[b]}}function E(b){if(i[b.id]===void 0)return;const D=i[b.id];for(const k in D){const B=D[k];for(const I in B)h(B[I].object),delete B[I];delete D[k]}delete i[b.id]}function P(b){for(const D in i){const k=i[D];if(k[b.id]===void 0)continue;const B=k[b.id];for(const I in B)h(B[I].object),delete B[I];delete k[b.id]}}function U(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:U,resetDefaultState:S,dispose:C,releaseStatesOfGeometry:E,releaseStatesOfProgram:P,initAttributes:_,enableAttribute:x,disableUnusedAttributes:M}}function Sv(n,e,t){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),t.update(h,i,1)}function o(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),t.update(h,i,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,i,1)}function c(l,h,u,f){if(u===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,h,0,f,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*f[_];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Mv(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const P=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(P){return!(P!==Zn&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){const U=P===yr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==li&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==ii&&!U)}function c(P){if(P==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const h=c(l);h!==l&&(je("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),p=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:x,maxAttributes:m,maxVertexUniforms:M,maxVaryings:p,maxFragmentUniforms:v,vertexTextures:C,maxSamples:E}}function Ev(n){const e=this;let t=null,i=0,s=!1,r=!1;const o=new as,a=new Ke,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,_=u.clipIntersection,x=u.clipShadows,m=n.get(u);if(!s||g===null||g.length===0||r&&!x)r?h(null):l();else{const M=r?0:i,p=M*4;let v=m.clippingState||null;c.value=v,v=h(g,f,p,d);for(let C=0;C!==p;++C)v[C]=t[C];m.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,f,d,g){const _=u!==null?u.length:0;let x=null;if(_!==0){if(x=c.value,g!==!0||x===null){const m=d+_*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(x===null||x.length<m)&&(x=new Float32Array(m));for(let p=0,v=d;p!==_;++p,v+=4)o.copy(u[p]).applyMatrix4(M,a),o.normal.toArray(x,v),x[v+3]=o.constant}c.value=x,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,x}}function Tv(n){let e=new WeakMap;function t(o,a){return a===ul?o.mapping=dr:a===fl&&(o.mapping=pr),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===ul||a===fl)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new qm(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}const ki=4,$u=[.125,.215,.35,.446,.526,.582],us=20,Cv=256,kr=new Od,Yu=new Xe;let Uc=null,Nc=0,kc=0,Oc=!1;const wv=new R;class $l{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){const{size:o=256,position:a=wv}=r;Uc=this._renderer.getRenderTarget(),Nc=this._renderer.getActiveCubeFace(),kc=this._renderer.getActiveMipmapLevel(),Oc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ku(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Uc,Nc,kc),this._renderer.xr.enabled=Oc,e.scissorTest=!1,Ys(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===dr||e.mapping===pr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Uc=this._renderer.getRenderTarget(),Nc=this._renderer.getActiveCubeFace(),kc=this._renderer.getActiveMipmapLevel(),Oc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:zn,minFilter:zn,generateMipmaps:!1,type:yr,format:Zn,colorSpace:mr,depthBuffer:!1},s=ju(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ju(e,t,i);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Av(r)),this._blurMaterial=Pv(r,e,t),this._ggxMaterial=Rv(r,e,t)}return s}_compileMaterial(e){const t=new Ze(new rn,e);this._renderer.compile(t,kr)}_sceneToCubeUV(e,t,i,s,r){const c=new hn(90,1,t,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Yu),u.toneMapping=zi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ze(new Lt,new Bn({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1})));const _=this._backgroundBox,x=_.material;let m=!1;const M=e.background;M?M.isColor&&(x.color.copy(M),e.background=null,m=!0):(x.color.copy(Yu),m=!0);for(let p=0;p<6;p++){const v=p%3;v===0?(c.up.set(0,l[p],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[p],r.y,r.z)):v===1?(c.up.set(0,0,l[p]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[p],r.z)):(c.up.set(0,l[p],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[p]));const C=this._cubeSize;Ys(s,v*C,p>2?C:0,C,C),u.setRenderTarget(s),m&&u.render(_,c),u.render(e,c)}u.toneMapping=d,u.autoClear=f,e.background=M}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===dr||e.mapping===pr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ku()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Zu());const r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;const a=r.uniforms;a.envMap.value=e;const c=this._cubeSize;Ys(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,kr)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=i}_applyGGXFilter(e,t,i){const s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[i];a.material=o;const c=o.uniforms,l=i/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),u=Math.sqrt(l*l-h*h),f=.05+l*.95,d=u*f,{_lodMax:g}=this,_=this._sizeLods[i],x=3*_*(i>g-ki?i-g+ki:0),m=4*(this._cubeSize-_);c.envMap.value=e.texture,c.roughness.value=d,c.mipInt.value=g-t,Ys(r,x,m,3*_,2*_),s.setRenderTarget(r),s.render(a,kr),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=g-i,Ys(e,x,m,3*_,2*_),s.setRenderTarget(e),s.render(a,kr)}_blur(e,t,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&At("blur direction must be either latitudinal or longitudinal!");const h=3,u=this._lodMeshes[s];u.material=l;const f=l.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*us-1),_=r/g,x=isFinite(r)?1+Math.floor(h*_):us;x>us&&je(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${us}`);const m=[];let M=0;for(let P=0;P<us;++P){const U=P/_,S=Math.exp(-U*U/2);m.push(S),P===0?M+=S:P<x&&(M+=2*S)}for(let P=0;P<m.length;P++)m[P]=m[P]/M;f.envMap.value=e.texture,f.samples.value=x,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:p}=this;f.dTheta.value=g,f.mipInt.value=p-i;const v=this._sizeLods[s],C=3*v*(s>p-ki?s-p+ki:0),E=4*(this._cubeSize-v);Ys(t,C,E,3*v,2*v),c.setRenderTarget(t),c.render(u,kr)}}function Av(n){const e=[],t=[],i=[];let s=n;const r=n-ki+1+$u.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>n-ki?c=$u[o-n+ki-1]:o===0&&(c=0),t.push(c);const l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,_=3,x=2,m=1,M=new Float32Array(_*g*d),p=new Float32Array(x*g*d),v=new Float32Array(m*g*d);for(let E=0;E<d;E++){const P=E%3*2/3-1,U=E>2?0:-1,S=[P,U,0,P+2/3,U,0,P+2/3,U+1,0,P,U,0,P+2/3,U+1,0,P,U+1,0];M.set(S,_*g*E),p.set(f,x*g*E);const b=[E,E,E,E,E,E];v.set(b,m*g*E)}const C=new rn;C.setAttribute("position",new fn(M,_)),C.setAttribute("uv",new fn(p,x)),C.setAttribute("faceIndex",new fn(v,m)),i.push(new Ze(C,null)),s>ki&&s--}return{lodMeshes:i,sizeLods:e,sigmas:t}}function ju(n,e,t){const i=new gs(n,e,t);return i.texture.mapping=Na,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ys(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Rv(n,e,t){return new ui({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Cv,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Ba(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 3.2: Transform view direction to hemisphere configuration
				vec3 Vh = normalize(vec3(alpha * V.x, alpha * V.y, V.z));

				// Section 4.1: Orthonormal basis
				float lensq = Vh.x * Vh.x + Vh.y * Vh.y;
				vec3 T1 = lensq > 0.0 ? vec3(-Vh.y, Vh.x, 0.0) / sqrt(lensq) : vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(Vh, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + Vh.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * Vh;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function Pv(n,e,t){const i=new Float32Array(us),s=new R(0,1,0);return new ui({name:"SphericalGaussianBlur",defines:{n:us,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ba(),fragmentShader:`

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
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function Zu(){return new ui({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ba(),fragmentShader:`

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
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function Ku(){return new ui({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ba(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function Ba(){return`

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
	`}function Dv(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===ul||c===fl,h=c===dr||c===pr;if(l||h){let u=e.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new $l(n)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new $l(n)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Lv(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&lo("WebGLRenderer: "+i+" extension not supported."),s}}}function Iv(n,e,t,i){const s={},r=new WeakMap;function o(u){const f=u.target;f.index!==null&&e.remove(f.index);for(const g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];const d=r.get(f);d&&(e.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(u){const f=u.attributes;for(const d in f)e.update(f[d],n.ARRAY_BUFFER)}function l(u){const f=[],d=u.index,g=u.attributes.position;let _=0;if(d!==null){const M=d.array;_=d.version;for(let p=0,v=M.length;p<v;p+=3){const C=M[p+0],E=M[p+1],P=M[p+2];f.push(C,E,E,P,P,C)}}else if(g!==void 0){const M=g.array;_=g.version;for(let p=0,v=M.length/3-1;p<v;p+=3){const C=p+0,E=p+1,P=p+2;f.push(C,E,E,P,P,C)}}else return;const x=new(md(f)?yd:vd)(f,1);x.version=_;const m=r.get(u);m&&e.remove(m),r.set(u,x)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Uv(n,e,t){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){n.drawElements(i,d,r,f*o),t.update(d,i,1)}function l(f,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,f*o,g),t.update(d,i,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,g);let x=0;for(let m=0;m<g;m++)x+=d[m];t.update(x,i,1)}function u(f,d,g,_){if(g===0)return;const x=e.get("WEBGL_multi_draw");if(x===null)for(let m=0;m<f.length;m++)l(f[m]/o,d[m],_[m]);else{x.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,_,0,g);let m=0;for(let M=0;M<g;M++)m+=d[M]*_[M];t.update(m,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Nv(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:At("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function kv(n,e,t){const i=new WeakMap,s=new mt;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=i.get(a);if(f===void 0||f.count!==u){let S=function(){P.dispose(),i.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();const d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let p=0;d===!0&&(p=1),g===!0&&(p=2),_===!0&&(p=3);let v=a.attributes.position.count*p,C=1;v>e.maxTextureSize&&(C=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);const E=new Float32Array(v*C*4*u),P=new xd(E,v,C,u);P.type=ii,P.needsUpdate=!0;const U=p*4;for(let b=0;b<u;b++){const D=x[b],k=m[b],B=M[b],I=v*C*4*b;for(let z=0;z<D.count;z++){const V=z*U;d===!0&&(s.fromBufferAttribute(D,z),E[I+V+0]=s.x,E[I+V+1]=s.y,E[I+V+2]=s.z,E[I+V+3]=0),g===!0&&(s.fromBufferAttribute(k,z),E[I+V+4]=s.x,E[I+V+5]=s.y,E[I+V+6]=s.z,E[I+V+7]=0),_===!0&&(s.fromBufferAttribute(B,z),E[I+V+8]=s.x,E[I+V+9]=s.y,E[I+V+10]=s.z,E[I+V+11]=B.itemSize===4?s.w:1)}}f={count:u,texture:P,size:new oe(v,C)},i.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let _=0;_<l.length;_++)d+=l[_];const g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Ov(n,e,t,i){let s=new WeakMap;function r(c){const l=i.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}const zd=new nn,Ju=new Cd(1,1),Bd=new xd,Vd=new Am,Gd=new Md,Qu=[],ef=[],tf=new Float32Array(16),nf=new Float32Array(9),sf=new Float32Array(4);function Sr(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=Qu[s];if(r===void 0&&(r=new Float32Array(s),Qu[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Bt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Vt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Va(n,e){let t=ef[e];t===void 0&&(t=new Int32Array(e),ef[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Fv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function zv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;n.uniform2fv(this.addr,e),Vt(t,e)}}function Bv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Bt(t,e))return;n.uniform3fv(this.addr,e),Vt(t,e)}}function Vv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;n.uniform4fv(this.addr,e),Vt(t,e)}}function Gv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Bt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Vt(t,e)}else{if(Bt(t,i))return;sf.set(i),n.uniformMatrix2fv(this.addr,!1,sf),Vt(t,i)}}function Hv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Bt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Vt(t,e)}else{if(Bt(t,i))return;nf.set(i),n.uniformMatrix3fv(this.addr,!1,nf),Vt(t,i)}}function Wv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Bt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Vt(t,e)}else{if(Bt(t,i))return;tf.set(i),n.uniformMatrix4fv(this.addr,!1,tf),Vt(t,i)}}function Xv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function qv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;n.uniform2iv(this.addr,e),Vt(t,e)}}function $v(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;n.uniform3iv(this.addr,e),Vt(t,e)}}function Yv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;n.uniform4iv(this.addr,e),Vt(t,e)}}function jv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Zv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;n.uniform2uiv(this.addr,e),Vt(t,e)}}function Kv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;n.uniform3uiv(this.addr,e),Vt(t,e)}}function Jv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;n.uniform4uiv(this.addr,e),Vt(t,e)}}function Qv(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Ju.compareFunction=pd,r=Ju):r=zd,t.setTexture2D(e||r,s)}function ey(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Vd,s)}function ty(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Gd,s)}function ny(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Bd,s)}function iy(n){switch(n){case 5126:return Fv;case 35664:return zv;case 35665:return Bv;case 35666:return Vv;case 35674:return Gv;case 35675:return Hv;case 35676:return Wv;case 5124:case 35670:return Xv;case 35667:case 35671:return qv;case 35668:case 35672:return $v;case 35669:case 35673:return Yv;case 5125:return jv;case 36294:return Zv;case 36295:return Kv;case 36296:return Jv;case 35678:case 36198:case 36298:case 36306:case 35682:return Qv;case 35679:case 36299:case 36307:return ey;case 35680:case 36300:case 36308:case 36293:return ty;case 36289:case 36303:case 36311:case 36292:return ny}}function sy(n,e){n.uniform1fv(this.addr,e)}function ry(n,e){const t=Sr(e,this.size,2);n.uniform2fv(this.addr,t)}function oy(n,e){const t=Sr(e,this.size,3);n.uniform3fv(this.addr,t)}function ay(n,e){const t=Sr(e,this.size,4);n.uniform4fv(this.addr,t)}function cy(n,e){const t=Sr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function ly(n,e){const t=Sr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function hy(n,e){const t=Sr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function uy(n,e){n.uniform1iv(this.addr,e)}function fy(n,e){n.uniform2iv(this.addr,e)}function dy(n,e){n.uniform3iv(this.addr,e)}function py(n,e){n.uniform4iv(this.addr,e)}function my(n,e){n.uniform1uiv(this.addr,e)}function xy(n,e){n.uniform2uiv(this.addr,e)}function gy(n,e){n.uniform3uiv(this.addr,e)}function _y(n,e){n.uniform4uiv(this.addr,e)}function vy(n,e,t){const i=this.cache,s=e.length,r=Va(t,s);Bt(i,r)||(n.uniform1iv(this.addr,r),Vt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||zd,r[o])}function yy(n,e,t){const i=this.cache,s=e.length,r=Va(t,s);Bt(i,r)||(n.uniform1iv(this.addr,r),Vt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Vd,r[o])}function by(n,e,t){const i=this.cache,s=e.length,r=Va(t,s);Bt(i,r)||(n.uniform1iv(this.addr,r),Vt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Gd,r[o])}function Sy(n,e,t){const i=this.cache,s=e.length,r=Va(t,s);Bt(i,r)||(n.uniform1iv(this.addr,r),Vt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Bd,r[o])}function My(n){switch(n){case 5126:return sy;case 35664:return ry;case 35665:return oy;case 35666:return ay;case 35674:return cy;case 35675:return ly;case 35676:return hy;case 5124:case 35670:return uy;case 35667:case 35671:return fy;case 35668:case 35672:return dy;case 35669:case 35673:return py;case 5125:return my;case 36294:return xy;case 36295:return gy;case 36296:return _y;case 35678:case 36198:case 36298:case 36306:case 35682:return vy;case 35679:case 36299:case 36307:return yy;case 35680:case 36300:case 36308:case 36293:return by;case 36289:case 36303:case 36311:case 36292:return Sy}}class Ey{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=iy(t.type)}}class Ty{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=My(t.type)}}class Cy{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],i)}}}const Fc=/(\w+)(\])?(\[|\.)?/g;function rf(n,e){n.seq.push(e),n.map[e.id]=e}function wy(n,e,t){const i=n.name,s=i.length;for(Fc.lastIndex=0;;){const r=Fc.exec(i),o=Fc.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){rf(t,l===void 0?new Ey(a,n,e):new Ty(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new Cy(a),rf(t,u)),t=u}}}class da{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);wy(r,o,this)}}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&i.push(o)}return i}}function of(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Ay=37297;let Ry=0;function Py(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const af=new Ke;function Dy(n){lt._getMatrix(af,lt.workingColorSpace,n);const e=`mat3( ${af.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(n)){case Sa:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return je("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function cf(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Py(n.getShaderSource(e),a)}else return r}function Ly(n,e){const t=Dy(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Iy(n,e){let t;switch(e){case Gp:t="Linear";break;case Hp:t="Reinhard";break;case Wp:t="Cineon";break;case Xp:t="ACESFilmic";break;case $p:t="AgX";break;case od:t="Neutral";break;case qp:t="Custom";break;default:je("WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Qo=new R;function Uy(){lt.getLuminanceCoefficients(Qo);const n=Qo.x.toFixed(4),e=Qo.y.toFixed(4),t=Qo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ny(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xr).join(`
`)}function ky(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Oy(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Xr(n){return n!==""}function lf(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function hf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Fy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yl(n){return n.replace(Fy,By)}const zy=new Map;function By(n,e){let t=Je[e];if(t===void 0){const i=zy.get(e);if(i!==void 0)t=Je[i],je('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Yl(t)}const Vy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function uf(n){return n.replace(Vy,Gy)}function Gy(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ff(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Hy(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===sd?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===rd?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===bi&&(e="SHADOWMAP_TYPE_VSM"),e}function Wy(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case dr:case pr:e="ENVMAP_TYPE_CUBE";break;case Na:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Xy(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===pr&&(e="ENVMAP_MODE_REFRACTION"),e}function qy(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case yh:e="ENVMAP_BLENDING_MULTIPLY";break;case Bp:e="ENVMAP_BLENDING_MIX";break;case Vp:e="ENVMAP_BLENDING_ADD";break}return e}function $y(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Yy(n,e,t,i){const s=n.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=Hy(t),l=Wy(t),h=Xy(t),u=qy(t),f=$y(t),d=Ny(t),g=ky(r),_=s.createProgram();let x,m,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Xr).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Xr).join(`
`),m.length>0&&(m+=`
`)):(x=[ff(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xr).join(`
`),m=[ff(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==zi?"#define TONE_MAPPING":"",t.toneMapping!==zi?Je.tonemapping_pars_fragment:"",t.toneMapping!==zi?Iy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,Ly("linearToOutputTexel",t.outputColorSpace),Uy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Xr).join(`
`)),o=Yl(o),o=lf(o,t),o=hf(o,t),a=Yl(a),a=lf(a,t),a=hf(a,t),o=uf(o),a=uf(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===mu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===mu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const p=M+x+o,v=M+m+a,C=of(s,s.VERTEX_SHADER,p),E=of(s,s.FRAGMENT_SHADER,v);s.attachShader(_,C),s.attachShader(_,E),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function P(D){if(n.debug.checkShaderErrors){const k=s.getProgramInfoLog(_)||"",B=s.getShaderInfoLog(C)||"",I=s.getShaderInfoLog(E)||"",z=k.trim(),V=B.trim(),J=I.trim();let W=!0,re=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,C,E);else{const ae=cf(s,C,"vertex"),Te=cf(s,E,"fragment");At("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+z+`
`+ae+`
`+Te)}else z!==""?je("WebGLProgram: Program Info Log:",z):(V===""||J==="")&&(re=!1);re&&(D.diagnostics={runnable:W,programLog:z,vertexShader:{log:V,prefix:x},fragmentShader:{log:J,prefix:m}})}s.deleteShader(C),s.deleteShader(E),U=new da(s,_),S=Oy(s,_)}let U;this.getUniforms=function(){return U===void 0&&P(this),U};let S;this.getAttributes=function(){return S===void 0&&P(this),S};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(_,Ay)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ry++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=C,this.fragmentShader=E,this}let jy=0;class Zy{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Ky(e),t.set(e,i)),i}}class Ky{constructor(e){this.id=jy++,this.code=e,this.usedTimes=0}}function Jy(n,e,t,i,s,r,o){const a=new gd,c=new Zy,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return l.add(S),S===0?"uv":`uv${S}`}function x(S,b,D,k,B){const I=k.fog,z=B.geometry,V=S.isMeshStandardMaterial?k.environment:null,J=(S.isMeshStandardMaterial?t:e).get(S.envMap||V),W=J&&J.mapping===Na?J.image.height:null,re=g[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&je("WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));const ae=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Te=ae!==void 0?ae.length:0;let qe=0;z.morphAttributes.position!==void 0&&(qe=1),z.morphAttributes.normal!==void 0&&(qe=2),z.morphAttributes.color!==void 0&&(qe=3);let Qe,st,at,$;if(re){const ut=ti[re];Qe=ut.vertexShader,st=ut.fragmentShader}else Qe=S.vertexShader,st=S.fragmentShader,c.update(S),at=c.getVertexShaderID(S),$=c.getFragmentShaderID(S);const j=n.getRenderTarget(),ve=n.state.buffers.depth.getReversed(),ge=B.isInstancedMesh===!0,Ce=B.isBatchedMesh===!0,$e=!!S.map,rt=!!S.matcap,Ge=!!J,ee=!!S.aoMap,A=!!S.lightMap,Q=!!S.bumpMap,se=!!S.normalMap,le=!!S.displacementMap,ne=!!S.emissiveMap,we=!!S.metalnessMap,de=!!S.roughnessMap,Se=S.anisotropy>0,w=S.clearcoat>0,y=S.dispersion>0,F=S.iridescence>0,q=S.sheen>0,K=S.transmission>0,X=Se&&!!S.anisotropyMap,Ie=w&&!!S.clearcoatMap,pe=w&&!!S.clearcoatNormalMap,Ne=w&&!!S.clearcoatRoughnessMap,Le=F&&!!S.iridescenceMap,te=F&&!!S.iridescenceThicknessMap,he=q&&!!S.sheenColorMap,Ve=q&&!!S.sheenRoughnessMap,ze=!!S.specularMap,ye=!!S.specularColorMap,We=!!S.specularIntensityMap,L=K&&!!S.transmissionMap,xe=K&&!!S.thicknessMap,ue=!!S.gradientMap,fe=!!S.alphaMap,ie=S.alphaTest>0,Y=!!S.alphaHash,Re=!!S.extensions;let Ye=zi;S.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Ye=n.toneMapping);const vt={shaderID:re,shaderType:S.type,shaderName:S.name,vertexShader:Qe,fragmentShader:st,defines:S.defines,customVertexShaderID:at,customFragmentShaderID:$,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:Ce,batchingColor:Ce&&B._colorsTexture!==null,instancing:ge,instancingColor:ge&&B.instanceColor!==null,instancingMorph:ge&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:j===null?n.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:mr,alphaToCoverage:!!S.alphaToCoverage,map:$e,matcap:rt,envMap:Ge,envMapMode:Ge&&J.mapping,envMapCubeUVHeight:W,aoMap:ee,lightMap:A,bumpMap:Q,normalMap:se,displacementMap:f&&le,emissiveMap:ne,normalMapObjectSpace:se&&S.normalMapType===Kp,normalMapTangentSpace:se&&S.normalMapType===Rh,metalnessMap:we,roughnessMap:de,anisotropy:Se,anisotropyMap:X,clearcoat:w,clearcoatMap:Ie,clearcoatNormalMap:pe,clearcoatRoughnessMap:Ne,dispersion:y,iridescence:F,iridescenceMap:Le,iridescenceThicknessMap:te,sheen:q,sheenColorMap:he,sheenRoughnessMap:Ve,specularMap:ze,specularColorMap:ye,specularIntensityMap:We,transmission:K,transmissionMap:L,thicknessMap:xe,gradientMap:ue,opaque:S.transparent===!1&&S.blending===rr&&S.alphaToCoverage===!1,alphaMap:fe,alphaTest:ie,alphaHash:Y,combine:S.combine,mapUv:$e&&_(S.map.channel),aoMapUv:ee&&_(S.aoMap.channel),lightMapUv:A&&_(S.lightMap.channel),bumpMapUv:Q&&_(S.bumpMap.channel),normalMapUv:se&&_(S.normalMap.channel),displacementMapUv:le&&_(S.displacementMap.channel),emissiveMapUv:ne&&_(S.emissiveMap.channel),metalnessMapUv:we&&_(S.metalnessMap.channel),roughnessMapUv:de&&_(S.roughnessMap.channel),anisotropyMapUv:X&&_(S.anisotropyMap.channel),clearcoatMapUv:Ie&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:pe&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ne&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Le&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:te&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:he&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:Ve&&_(S.sheenRoughnessMap.channel),specularMapUv:ze&&_(S.specularMap.channel),specularColorMapUv:ye&&_(S.specularColorMap.channel),specularIntensityMapUv:We&&_(S.specularIntensityMap.channel),transmissionMapUv:L&&_(S.transmissionMap.channel),thicknessMapUv:xe&&_(S.thicknessMap.channel),alphaMapUv:fe&&_(S.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(se||Se),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!z.attributes.uv&&($e||fe),fog:!!I,useFog:S.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ve,skinning:B.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:Te,morphTextureStride:qe,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ye,decodeVideoTexture:$e&&S.map.isVideoTexture===!0&&lt.getTransfer(S.map.colorSpace)===pt,decodeVideoTextureEmissive:ne&&S.emissiveMap.isVideoTexture===!0&&lt.getTransfer(S.emissiveMap.colorSpace)===pt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===ni,flipSided:S.side===tn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Re&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Re&&S.extensions.multiDraw===!0||Ce)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return vt.vertexUv1s=l.has(1),vt.vertexUv2s=l.has(2),vt.vertexUv3s=l.has(3),l.clear(),vt}function m(S){const b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(const D in S.defines)b.push(D),b.push(S.defines[D]);return S.isRawShaderMaterial===!1&&(M(b,S),p(b,S),b.push(n.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function M(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function p(S,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),S.push(a.mask)}function v(S){const b=g[S.type];let D;if(b){const k=ti[b];D=Gm.clone(k.uniforms)}else D=S.uniforms;return D}function C(S,b){let D;for(let k=0,B=h.length;k<B;k++){const I=h[k];if(I.cacheKey===b){D=I,++D.usedTimes;break}}return D===void 0&&(D=new Yy(n,b,S,r),h.push(D)),D}function E(S){if(--S.usedTimes===0){const b=h.indexOf(S);h[b]=h[h.length-1],h.pop(),S.destroy()}}function P(S){c.remove(S)}function U(){c.dispose()}return{getParameters:x,getProgramCacheKey:m,getUniforms:v,acquireProgram:C,releaseProgram:E,releaseShaderCache:P,programs:h,dispose:U}}function Qy(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function e1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function df(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function pf(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u,f,d,g,_,x){let m=n[e];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:_,group:x},n[e]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=_,m.group=x),e++,m}function a(u,f,d,g,_,x){const m=o(u,f,d,g,_,x);d.transmission>0?i.push(m):d.transparent===!0?s.push(m):t.push(m)}function c(u,f,d,g,_,x){const m=o(u,f,d,g,_,x);d.transmission>0?i.unshift(m):d.transparent===!0?s.unshift(m):t.unshift(m)}function l(u,f){t.length>1&&t.sort(u||e1),i.length>1&&i.sort(f||df),s.length>1&&s.sort(f||df)}function h(){for(let u=e,f=n.length;u<f;u++){const d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function t1(){let n=new WeakMap;function e(i,s){const r=n.get(i);let o;return r===void 0?(o=new pf,n.set(i,[o])):s>=r.length?(o=new pf,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function n1(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new R,color:new Xe};break;case"SpotLight":t={position:new R,direction:new R,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new R,halfWidth:new R,halfHeight:new R};break}return n[e.id]=t,t}}}function i1(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let s1=0;function r1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function o1(n){const e=new n1,t=i1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new R);const s=new R,r=new it,o=new it;function a(l){let h=0,u=0,f=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let d=0,g=0,_=0,x=0,m=0,M=0,p=0,v=0,C=0,E=0,P=0;l.sort(r1);for(let S=0,b=l.length;S<b;S++){const D=l[S],k=D.color,B=D.intensity,I=D.distance,z=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=k.r*B,u+=k.g*B,f+=k.b*B;else if(D.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(D.sh.coefficients[V],B);P++}else if(D.isDirectionalLight){const V=e.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const J=D.shadow,W=t.get(D);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,i.directionalShadow[d]=W,i.directionalShadowMap[d]=z,i.directionalShadowMatrix[d]=D.shadow.matrix,M++}i.directional[d]=V,d++}else if(D.isSpotLight){const V=e.get(D);V.position.setFromMatrixPosition(D.matrixWorld),V.color.copy(k).multiplyScalar(B),V.distance=I,V.coneCos=Math.cos(D.angle),V.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),V.decay=D.decay,i.spot[_]=V;const J=D.shadow;if(D.map&&(i.spotLightMap[C]=D.map,C++,J.updateMatrices(D),D.castShadow&&E++),i.spotLightMatrix[_]=J.matrix,D.castShadow){const W=t.get(D);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,i.spotShadow[_]=W,i.spotShadowMap[_]=z,v++}_++}else if(D.isRectAreaLight){const V=e.get(D);V.color.copy(k).multiplyScalar(B),V.halfWidth.set(D.width*.5,0,0),V.halfHeight.set(0,D.height*.5,0),i.rectArea[x]=V,x++}else if(D.isPointLight){const V=e.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity),V.distance=D.distance,V.decay=D.decay,D.castShadow){const J=D.shadow,W=t.get(D);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,W.shadowCameraNear=J.camera.near,W.shadowCameraFar=J.camera.far,i.pointShadow[g]=W,i.pointShadowMap[g]=z,i.pointShadowMatrix[g]=D.shadow.matrix,p++}i.point[g]=V,g++}else if(D.isHemisphereLight){const V=e.get(D);V.skyColor.copy(D.color).multiplyScalar(B),V.groundColor.copy(D.groundColor).multiplyScalar(B),i.hemi[m]=V,m++}}x>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=me.LTC_FLOAT_1,i.rectAreaLTC2=me.LTC_FLOAT_2):(i.rectAreaLTC1=me.LTC_HALF_1,i.rectAreaLTC2=me.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;const U=i.hash;(U.directionalLength!==d||U.pointLength!==g||U.spotLength!==_||U.rectAreaLength!==x||U.hemiLength!==m||U.numDirectionalShadows!==M||U.numPointShadows!==p||U.numSpotShadows!==v||U.numSpotMaps!==C||U.numLightProbes!==P)&&(i.directional.length=d,i.spot.length=_,i.rectArea.length=x,i.point.length=g,i.hemi.length=m,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=p,i.pointShadowMap.length=p,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=p,i.spotLightMatrix.length=v+C-E,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=P,U.directionalLength=d,U.pointLength=g,U.spotLength=_,U.rectAreaLength=x,U.hemiLength=m,U.numDirectionalShadows=M,U.numPointShadows=p,U.numSpotShadows=v,U.numSpotMaps=C,U.numLightProbes=P,i.version=s1++)}function c(l,h){let u=0,f=0,d=0,g=0,_=0;const x=h.matrixWorldInverse;for(let m=0,M=l.length;m<M;m++){const p=l[m];if(p.isDirectionalLight){const v=i.directional[u];v.direction.setFromMatrixPosition(p.matrixWorld),s.setFromMatrixPosition(p.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(x),u++}else if(p.isSpotLight){const v=i.spot[d];v.position.setFromMatrixPosition(p.matrixWorld),v.position.applyMatrix4(x),v.direction.setFromMatrixPosition(p.matrixWorld),s.setFromMatrixPosition(p.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(x),d++}else if(p.isRectAreaLight){const v=i.rectArea[g];v.position.setFromMatrixPosition(p.matrixWorld),v.position.applyMatrix4(x),o.identity(),r.copy(p.matrixWorld),r.premultiply(x),o.extractRotation(r),v.halfWidth.set(p.width*.5,0,0),v.halfHeight.set(0,p.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(p.isPointLight){const v=i.point[f];v.position.setFromMatrixPosition(p.matrixWorld),v.position.applyMatrix4(x),f++}else if(p.isHemisphereLight){const v=i.hemi[_];v.direction.setFromMatrixPosition(p.matrixWorld),v.direction.transformDirection(x),_++}}}return{setup:a,setupView:c,state:i}}function mf(n){const e=new o1(n),t=[],i=[];function s(h){l.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}const l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function a1(n){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new mf(n),e.set(s,[a])):r>=o.length?(a=new mf(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const c1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,l1=`uniform sampler2D shadow_pass;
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
}`;function h1(n,e,t){let i=new Ih;const s=new oe,r=new oe,o=new mt,a=new Ix({depthPacking:Zp}),c=new Ux,l={},h=t.maxTextureSize,u={[Xi]:tn,[tn]:Xi,[ni]:ni},f=new ui({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new oe},radius:{value:4}},vertexShader:c1,fragmentShader:l1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new rn;g.setAttribute("position",new fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Ze(g,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sd;let m=this.type;this.render=function(E,P,U){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||E.length===0)return;const S=n.getRenderTarget(),b=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),k=n.state;k.setBlending(Ti),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const B=m!==bi&&this.type===bi,I=m===bi&&this.type!==bi;for(let z=0,V=E.length;z<V;z++){const J=E[z],W=J.shadow;if(W===void 0){je("WebGLShadowMap:",J,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);const re=W.getFrameExtents();if(s.multiply(re),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/re.x),s.x=r.x*re.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/re.y),s.y=r.y*re.y,W.mapSize.y=r.y)),W.map===null||B===!0||I===!0){const Te=this.type!==bi?{minFilter:Dn,magFilter:Dn}:{};W.map!==null&&W.map.dispose(),W.map=new gs(s.x,s.y,Te),W.map.texture.name=J.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();const ae=W.getViewportCount();for(let Te=0;Te<ae;Te++){const qe=W.getViewport(Te);o.set(r.x*qe.x,r.y*qe.y,r.x*qe.z,r.y*qe.w),k.viewport(o),W.updateMatrices(J,Te),i=W.getFrustum(),v(P,U,W.camera,J,this.type)}W.isPointLightShadow!==!0&&this.type===bi&&M(W,U),W.needsUpdate=!1}m=this.type,x.needsUpdate=!1,n.setRenderTarget(S,b,D)};function M(E,P){const U=e.update(_);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new gs(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(P,null,U,f,_,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(P,null,U,d,_,null)}function p(E,P,U,S){let b=null;const D=U.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(D!==void 0)b=D;else if(b=U.isPointLight===!0?c:a,n.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){const k=b.uuid,B=P.uuid;let I=l[k];I===void 0&&(I={},l[k]=I);let z=I[B];z===void 0&&(z=b.clone(),I[B]=z,P.addEventListener("dispose",C)),b=z}if(b.visible=P.visible,b.wireframe=P.wireframe,S===bi?b.side=P.shadowSide!==null?P.shadowSide:P.side:b.side=P.shadowSide!==null?P.shadowSide:u[P.side],b.alphaMap=P.alphaMap,b.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,b.map=P.map,b.clipShadows=P.clipShadows,b.clippingPlanes=P.clippingPlanes,b.clipIntersection=P.clipIntersection,b.displacementMap=P.displacementMap,b.displacementScale=P.displacementScale,b.displacementBias=P.displacementBias,b.wireframeLinewidth=P.wireframeLinewidth,b.linewidth=P.linewidth,U.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const k=n.properties.get(b);k.light=U}return b}function v(E,P,U,S,b){if(E.visible===!1)return;if(E.layers.test(P.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&b===bi)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,E.matrixWorld);const B=e.update(E),I=E.material;if(Array.isArray(I)){const z=B.groups;for(let V=0,J=z.length;V<J;V++){const W=z[V],re=I[W.materialIndex];if(re&&re.visible){const ae=p(E,re,S,b);E.onBeforeShadow(n,E,P,U,B,ae,W),n.renderBufferDirect(U,null,B,ae,E,W),E.onAfterShadow(n,E,P,U,B,ae,W)}}}else if(I.visible){const z=p(E,I,S,b);E.onBeforeShadow(n,E,P,U,B,z,null),n.renderBufferDirect(U,null,B,z,E,null),E.onAfterShadow(n,E,P,U,B,z,null)}}const k=E.children;for(let B=0,I=k.length;B<I;B++)v(k[B],P,U,S,b)}function C(E){E.target.removeEventListener("dispose",C);for(const U in l){const S=l[U],b=E.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}const u1={[sl]:rl,[ol]:ll,[al]:hl,[fr]:cl,[rl]:sl,[ll]:ol,[hl]:al,[cl]:fr};function f1(n,e){function t(){let L=!1;const xe=new mt;let ue=null;const fe=new mt(0,0,0,0);return{setMask:function(ie){ue!==ie&&!L&&(n.colorMask(ie,ie,ie,ie),ue=ie)},setLocked:function(ie){L=ie},setClear:function(ie,Y,Re,Ye,vt){vt===!0&&(ie*=Ye,Y*=Ye,Re*=Ye),xe.set(ie,Y,Re,Ye),fe.equals(xe)===!1&&(n.clearColor(ie,Y,Re,Ye),fe.copy(xe))},reset:function(){L=!1,ue=null,fe.set(-1,0,0,0)}}}function i(){let L=!1,xe=!1,ue=null,fe=null,ie=null;return{setReversed:function(Y){if(xe!==Y){const Re=e.get("EXT_clip_control");Y?Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.ZERO_TO_ONE_EXT):Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.NEGATIVE_ONE_TO_ONE_EXT),xe=Y;const Ye=ie;ie=null,this.setClear(Ye)}},getReversed:function(){return xe},setTest:function(Y){Y?j(n.DEPTH_TEST):ve(n.DEPTH_TEST)},setMask:function(Y){ue!==Y&&!L&&(n.depthMask(Y),ue=Y)},setFunc:function(Y){if(xe&&(Y=u1[Y]),fe!==Y){switch(Y){case sl:n.depthFunc(n.NEVER);break;case rl:n.depthFunc(n.ALWAYS);break;case ol:n.depthFunc(n.LESS);break;case fr:n.depthFunc(n.LEQUAL);break;case al:n.depthFunc(n.EQUAL);break;case cl:n.depthFunc(n.GEQUAL);break;case ll:n.depthFunc(n.GREATER);break;case hl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}fe=Y}},setLocked:function(Y){L=Y},setClear:function(Y){ie!==Y&&(xe&&(Y=1-Y),n.clearDepth(Y),ie=Y)},reset:function(){L=!1,ue=null,fe=null,ie=null,xe=!1}}}function s(){let L=!1,xe=null,ue=null,fe=null,ie=null,Y=null,Re=null,Ye=null,vt=null;return{setTest:function(ut){L||(ut?j(n.STENCIL_TEST):ve(n.STENCIL_TEST))},setMask:function(ut){xe!==ut&&!L&&(n.stencilMask(ut),xe=ut)},setFunc:function(ut,Qn,Gn){(ue!==ut||fe!==Qn||ie!==Gn)&&(n.stencilFunc(ut,Qn,Gn),ue=ut,fe=Qn,ie=Gn)},setOp:function(ut,Qn,Gn){(Y!==ut||Re!==Qn||Ye!==Gn)&&(n.stencilOp(ut,Qn,Gn),Y=ut,Re=Qn,Ye=Gn)},setLocked:function(ut){L=ut},setClear:function(ut){vt!==ut&&(n.clearStencil(ut),vt=ut)},reset:function(){L=!1,xe=null,ue=null,fe=null,ie=null,Y=null,Re=null,Ye=null,vt=null}}}const r=new t,o=new i,a=new s,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,d=[],g=null,_=!1,x=null,m=null,M=null,p=null,v=null,C=null,E=null,P=new Xe(0,0,0),U=0,S=!1,b=null,D=null,k=null,B=null,I=null;const z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,J=0;const W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(W)[1]),V=J>=1):W.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),V=J>=2);let re=null,ae={};const Te=n.getParameter(n.SCISSOR_BOX),qe=n.getParameter(n.VIEWPORT),Qe=new mt().fromArray(Te),st=new mt().fromArray(qe);function at(L,xe,ue,fe){const ie=new Uint8Array(4),Y=n.createTexture();n.bindTexture(L,Y),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Re=0;Re<ue;Re++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(xe,0,n.RGBA,1,1,fe,0,n.RGBA,n.UNSIGNED_BYTE,ie):n.texImage2D(xe+Re,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ie);return Y}const $={};$[n.TEXTURE_2D]=at(n.TEXTURE_2D,n.TEXTURE_2D,1),$[n.TEXTURE_CUBE_MAP]=at(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[n.TEXTURE_2D_ARRAY]=at(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),$[n.TEXTURE_3D]=at(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(n.DEPTH_TEST),o.setFunc(fr),Q(!1),se(uu),j(n.CULL_FACE),ee(Ti);function j(L){h[L]!==!0&&(n.enable(L),h[L]=!0)}function ve(L){h[L]!==!1&&(n.disable(L),h[L]=!1)}function ge(L,xe){return u[L]!==xe?(n.bindFramebuffer(L,xe),u[L]=xe,L===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=xe),L===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=xe),!0):!1}function Ce(L,xe){let ue=d,fe=!1;if(L){ue=f.get(xe),ue===void 0&&(ue=[],f.set(xe,ue));const ie=L.textures;if(ue.length!==ie.length||ue[0]!==n.COLOR_ATTACHMENT0){for(let Y=0,Re=ie.length;Y<Re;Y++)ue[Y]=n.COLOR_ATTACHMENT0+Y;ue.length=ie.length,fe=!0}}else ue[0]!==n.BACK&&(ue[0]=n.BACK,fe=!0);fe&&n.drawBuffers(ue)}function $e(L){return g!==L?(n.useProgram(L),g=L,!0):!1}const rt={[hs]:n.FUNC_ADD,[Mp]:n.FUNC_SUBTRACT,[Ep]:n.FUNC_REVERSE_SUBTRACT};rt[Tp]=n.MIN,rt[Cp]=n.MAX;const Ge={[wp]:n.ZERO,[Ap]:n.ONE,[Rp]:n.SRC_COLOR,[nl]:n.SRC_ALPHA,[Np]:n.SRC_ALPHA_SATURATE,[Ip]:n.DST_COLOR,[Dp]:n.DST_ALPHA,[Pp]:n.ONE_MINUS_SRC_COLOR,[il]:n.ONE_MINUS_SRC_ALPHA,[Up]:n.ONE_MINUS_DST_COLOR,[Lp]:n.ONE_MINUS_DST_ALPHA,[kp]:n.CONSTANT_COLOR,[Op]:n.ONE_MINUS_CONSTANT_COLOR,[Fp]:n.CONSTANT_ALPHA,[zp]:n.ONE_MINUS_CONSTANT_ALPHA};function ee(L,xe,ue,fe,ie,Y,Re,Ye,vt,ut){if(L===Ti){_===!0&&(ve(n.BLEND),_=!1);return}if(_===!1&&(j(n.BLEND),_=!0),L!==Sp){if(L!==x||ut!==S){if((m!==hs||v!==hs)&&(n.blendEquation(n.FUNC_ADD),m=hs,v=hs),ut)switch(L){case rr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ri:n.blendFunc(n.ONE,n.ONE);break;case fu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case du:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:At("WebGLState: Invalid blending: ",L);break}else switch(L){case rr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ri:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case fu:At("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case du:At("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:At("WebGLState: Invalid blending: ",L);break}M=null,p=null,C=null,E=null,P.set(0,0,0),U=0,x=L,S=ut}return}ie=ie||xe,Y=Y||ue,Re=Re||fe,(xe!==m||ie!==v)&&(n.blendEquationSeparate(rt[xe],rt[ie]),m=xe,v=ie),(ue!==M||fe!==p||Y!==C||Re!==E)&&(n.blendFuncSeparate(Ge[ue],Ge[fe],Ge[Y],Ge[Re]),M=ue,p=fe,C=Y,E=Re),(Ye.equals(P)===!1||vt!==U)&&(n.blendColor(Ye.r,Ye.g,Ye.b,vt),P.copy(Ye),U=vt),x=L,S=!1}function A(L,xe){L.side===ni?ve(n.CULL_FACE):j(n.CULL_FACE);let ue=L.side===tn;xe&&(ue=!ue),Q(ue),L.blending===rr&&L.transparent===!1?ee(Ti):ee(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);const fe=L.stencilWrite;a.setTest(fe),fe&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ne(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?j(n.SAMPLE_ALPHA_TO_COVERAGE):ve(n.SAMPLE_ALPHA_TO_COVERAGE)}function Q(L){b!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),b=L)}function se(L){L!==yp?(j(n.CULL_FACE),L!==D&&(L===uu?n.cullFace(n.BACK):L===bp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ve(n.CULL_FACE),D=L}function le(L){L!==k&&(V&&n.lineWidth(L),k=L)}function ne(L,xe,ue){L?(j(n.POLYGON_OFFSET_FILL),(B!==xe||I!==ue)&&(n.polygonOffset(xe,ue),B=xe,I=ue)):ve(n.POLYGON_OFFSET_FILL)}function we(L){L?j(n.SCISSOR_TEST):ve(n.SCISSOR_TEST)}function de(L){L===void 0&&(L=n.TEXTURE0+z-1),re!==L&&(n.activeTexture(L),re=L)}function Se(L,xe,ue){ue===void 0&&(re===null?ue=n.TEXTURE0+z-1:ue=re);let fe=ae[ue];fe===void 0&&(fe={type:void 0,texture:void 0},ae[ue]=fe),(fe.type!==L||fe.texture!==xe)&&(re!==ue&&(n.activeTexture(ue),re=ue),n.bindTexture(L,xe||$[L]),fe.type=L,fe.texture=xe)}function w(){const L=ae[re];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function y(){try{n.compressedTexImage2D(...arguments)}catch(L){L("WebGLState:",L)}}function F(){try{n.compressedTexImage3D(...arguments)}catch(L){L("WebGLState:",L)}}function q(){try{n.texSubImage2D(...arguments)}catch(L){L("WebGLState:",L)}}function K(){try{n.texSubImage3D(...arguments)}catch(L){L("WebGLState:",L)}}function X(){try{n.compressedTexSubImage2D(...arguments)}catch(L){L("WebGLState:",L)}}function Ie(){try{n.compressedTexSubImage3D(...arguments)}catch(L){L("WebGLState:",L)}}function pe(){try{n.texStorage2D(...arguments)}catch(L){L("WebGLState:",L)}}function Ne(){try{n.texStorage3D(...arguments)}catch(L){L("WebGLState:",L)}}function Le(){try{n.texImage2D(...arguments)}catch(L){L("WebGLState:",L)}}function te(){try{n.texImage3D(...arguments)}catch(L){L("WebGLState:",L)}}function he(L){Qe.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),Qe.copy(L))}function Ve(L){st.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),st.copy(L))}function ze(L,xe){let ue=l.get(xe);ue===void 0&&(ue=new WeakMap,l.set(xe,ue));let fe=ue.get(L);fe===void 0&&(fe=n.getUniformBlockIndex(xe,L.name),ue.set(L,fe))}function ye(L,xe){const fe=l.get(xe).get(L);c.get(xe)!==fe&&(n.uniformBlockBinding(xe,fe,L.__bindingPointIndex),c.set(xe,fe))}function We(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},re=null,ae={},u={},f=new WeakMap,d=[],g=null,_=!1,x=null,m=null,M=null,p=null,v=null,C=null,E=null,P=new Xe(0,0,0),U=0,S=!1,b=null,D=null,k=null,B=null,I=null,Qe.set(0,0,n.canvas.width,n.canvas.height),st.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:j,disable:ve,bindFramebuffer:ge,drawBuffers:Ce,useProgram:$e,setBlending:ee,setMaterial:A,setFlipSided:Q,setCullFace:se,setLineWidth:le,setPolygonOffset:ne,setScissorTest:we,activeTexture:de,bindTexture:Se,unbindTexture:w,compressedTexImage2D:y,compressedTexImage3D:F,texImage2D:Le,texImage3D:te,updateUBOMapping:ze,uniformBlockBinding:ye,texStorage2D:pe,texStorage3D:Ne,texSubImage2D:q,texSubImage3D:K,compressedTexSubImage2D:X,compressedTexSubImage3D:Ie,scissor:he,viewport:Ve,reset:We}}function d1(n,e,t,i,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new oe,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,y){return d?new OffscreenCanvas(w,y):Ea("canvas")}function _(w,y,F){let q=1;const K=Se(w);if((K.width>F||K.height>F)&&(q=F/Math.max(K.width,K.height)),q<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const X=Math.floor(q*K.width),Ie=Math.floor(q*K.height);u===void 0&&(u=g(X,Ie));const pe=y?g(X,Ie):u;return pe.width=X,pe.height=Ie,pe.getContext("2d").drawImage(w,0,0,X,Ie),je("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+X+"x"+Ie+")."),pe}else return"data"in w&&je("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),w;return w}function x(w){return w.generateMipmaps}function m(w){n.generateMipmap(w)}function M(w){return w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?n.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function p(w,y,F,q,K=!1){if(w!==null){if(n[w]!==void 0)return n[w];je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let X=y;if(y===n.RED&&(F===n.FLOAT&&(X=n.R32F),F===n.HALF_FLOAT&&(X=n.R16F),F===n.UNSIGNED_BYTE&&(X=n.R8)),y===n.RED_INTEGER&&(F===n.UNSIGNED_BYTE&&(X=n.R8UI),F===n.UNSIGNED_SHORT&&(X=n.R16UI),F===n.UNSIGNED_INT&&(X=n.R32UI),F===n.BYTE&&(X=n.R8I),F===n.SHORT&&(X=n.R16I),F===n.INT&&(X=n.R32I)),y===n.RG&&(F===n.FLOAT&&(X=n.RG32F),F===n.HALF_FLOAT&&(X=n.RG16F),F===n.UNSIGNED_BYTE&&(X=n.RG8)),y===n.RG_INTEGER&&(F===n.UNSIGNED_BYTE&&(X=n.RG8UI),F===n.UNSIGNED_SHORT&&(X=n.RG16UI),F===n.UNSIGNED_INT&&(X=n.RG32UI),F===n.BYTE&&(X=n.RG8I),F===n.SHORT&&(X=n.RG16I),F===n.INT&&(X=n.RG32I)),y===n.RGB_INTEGER&&(F===n.UNSIGNED_BYTE&&(X=n.RGB8UI),F===n.UNSIGNED_SHORT&&(X=n.RGB16UI),F===n.UNSIGNED_INT&&(X=n.RGB32UI),F===n.BYTE&&(X=n.RGB8I),F===n.SHORT&&(X=n.RGB16I),F===n.INT&&(X=n.RGB32I)),y===n.RGBA_INTEGER&&(F===n.UNSIGNED_BYTE&&(X=n.RGBA8UI),F===n.UNSIGNED_SHORT&&(X=n.RGBA16UI),F===n.UNSIGNED_INT&&(X=n.RGBA32UI),F===n.BYTE&&(X=n.RGBA8I),F===n.SHORT&&(X=n.RGBA16I),F===n.INT&&(X=n.RGBA32I)),y===n.RGB&&(F===n.UNSIGNED_INT_5_9_9_9_REV&&(X=n.RGB9_E5),F===n.UNSIGNED_INT_10F_11F_11F_REV&&(X=n.R11F_G11F_B10F)),y===n.RGBA){const Ie=K?Sa:lt.getTransfer(q);F===n.FLOAT&&(X=n.RGBA32F),F===n.HALF_FLOAT&&(X=n.RGBA16F),F===n.UNSIGNED_BYTE&&(X=Ie===pt?n.SRGB8_ALPHA8:n.RGBA8),F===n.UNSIGNED_SHORT_4_4_4_4&&(X=n.RGBA4),F===n.UNSIGNED_SHORT_5_5_5_1&&(X=n.RGB5_A1)}return(X===n.R16F||X===n.R32F||X===n.RG16F||X===n.RG32F||X===n.RGBA16F||X===n.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function v(w,y){let F;return w?y===null||y===xs||y===oo?F=n.DEPTH24_STENCIL8:y===ii?F=n.DEPTH32F_STENCIL8:y===ro&&(F=n.DEPTH24_STENCIL8,je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===xs||y===oo?F=n.DEPTH_COMPONENT24:y===ii?F=n.DEPTH_COMPONENT32F:y===ro&&(F=n.DEPTH_COMPONENT16),F}function C(w,y){return x(w)===!0||w.isFramebufferTexture&&w.minFilter!==Dn&&w.minFilter!==zn?Math.log2(Math.max(y.width,y.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?y.mipmaps.length:1}function E(w){const y=w.target;y.removeEventListener("dispose",E),U(y),y.isVideoTexture&&h.delete(y)}function P(w){const y=w.target;y.removeEventListener("dispose",P),b(y)}function U(w){const y=i.get(w);if(y.__webglInit===void 0)return;const F=w.source,q=f.get(F);if(q){const K=q[y.__cacheKey];K.usedTimes--,K.usedTimes===0&&S(w),Object.keys(q).length===0&&f.delete(F)}i.remove(w)}function S(w){const y=i.get(w);n.deleteTexture(y.__webglTexture);const F=w.source,q=f.get(F);delete q[y.__cacheKey],o.memory.textures--}function b(w){const y=i.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),i.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(y.__webglFramebuffer[q]))for(let K=0;K<y.__webglFramebuffer[q].length;K++)n.deleteFramebuffer(y.__webglFramebuffer[q][K]);else n.deleteFramebuffer(y.__webglFramebuffer[q]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[q])}else{if(Array.isArray(y.__webglFramebuffer))for(let q=0;q<y.__webglFramebuffer.length;q++)n.deleteFramebuffer(y.__webglFramebuffer[q]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let q=0;q<y.__webglColorRenderbuffer.length;q++)y.__webglColorRenderbuffer[q]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[q]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const F=w.textures;for(let q=0,K=F.length;q<K;q++){const X=i.get(F[q]);X.__webglTexture&&(n.deleteTexture(X.__webglTexture),o.memory.textures--),i.remove(F[q])}i.remove(w)}let D=0;function k(){D=0}function B(){const w=D;return w>=s.maxTextures&&je("WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),D+=1,w}function I(w){const y=[];return y.push(w.wrapS),y.push(w.wrapT),y.push(w.wrapR||0),y.push(w.magFilter),y.push(w.minFilter),y.push(w.anisotropy),y.push(w.internalFormat),y.push(w.format),y.push(w.type),y.push(w.generateMipmaps),y.push(w.premultiplyAlpha),y.push(w.flipY),y.push(w.unpackAlignment),y.push(w.colorSpace),y.join()}function z(w,y){const F=i.get(w);if(w.isVideoTexture&&we(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&F.__version!==w.version){const q=w.image;if(q===null)je("WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)je("WebGLRenderer: Texture marked for update but image is incomplete");else{$(F,w,y);return}}else w.isExternalTexture&&(F.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,F.__webglTexture,n.TEXTURE0+y)}function V(w,y){const F=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&F.__version!==w.version){$(F,w,y);return}else w.isExternalTexture&&(F.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,F.__webglTexture,n.TEXTURE0+y)}function J(w,y){const F=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&F.__version!==w.version){$(F,w,y);return}t.bindTexture(n.TEXTURE_3D,F.__webglTexture,n.TEXTURE0+y)}function W(w,y){const F=i.get(w);if(w.version>0&&F.__version!==w.version){j(F,w,y);return}t.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+y)}const re={[so]:n.REPEAT,[Ei]:n.CLAMP_TO_EDGE,[dl]:n.MIRRORED_REPEAT},ae={[Dn]:n.NEAREST,[Yp]:n.NEAREST_MIPMAP_NEAREST,[wo]:n.NEAREST_MIPMAP_LINEAR,[zn]:n.LINEAR,[sc]:n.LINEAR_MIPMAP_NEAREST,[Ni]:n.LINEAR_MIPMAP_LINEAR},Te={[Jp]:n.NEVER,[sm]:n.ALWAYS,[Qp]:n.LESS,[pd]:n.LEQUAL,[em]:n.EQUAL,[im]:n.GEQUAL,[tm]:n.GREATER,[nm]:n.NOTEQUAL};function qe(w,y){if(y.type===ii&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===zn||y.magFilter===sc||y.magFilter===wo||y.magFilter===Ni||y.minFilter===zn||y.minFilter===sc||y.minFilter===wo||y.minFilter===Ni)&&je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(w,n.TEXTURE_WRAP_S,re[y.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,re[y.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,re[y.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,ae[y.magFilter]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,ae[y.minFilter]),y.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,Te[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Dn||y.minFilter!==wo&&y.minFilter!==Ni||y.type===ii&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){const F=e.get("EXT_texture_filter_anisotropic");n.texParameterf(w,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function Qe(w,y){let F=!1;w.__webglInit===void 0&&(w.__webglInit=!0,y.addEventListener("dispose",E));const q=y.source;let K=f.get(q);K===void 0&&(K={},f.set(q,K));const X=I(y);if(X!==w.__cacheKey){K[X]===void 0&&(K[X]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,F=!0),K[X].usedTimes++;const Ie=K[w.__cacheKey];Ie!==void 0&&(K[w.__cacheKey].usedTimes--,Ie.usedTimes===0&&S(y)),w.__cacheKey=X,w.__webglTexture=K[X].texture}return F}function st(w,y,F){return Math.floor(Math.floor(w/F)/y)}function at(w,y,F,q){const X=w.updateRanges;if(X.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,F,q,y.data);else{X.sort((te,he)=>te.start-he.start);let Ie=0;for(let te=1;te<X.length;te++){const he=X[Ie],Ve=X[te],ze=he.start+he.count,ye=st(Ve.start,y.width,4),We=st(he.start,y.width,4);Ve.start<=ze+1&&ye===We&&st(Ve.start+Ve.count-1,y.width,4)===ye?he.count=Math.max(he.count,Ve.start+Ve.count-he.start):(++Ie,X[Ie]=Ve)}X.length=Ie+1;const pe=n.getParameter(n.UNPACK_ROW_LENGTH),Ne=n.getParameter(n.UNPACK_SKIP_PIXELS),Le=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let te=0,he=X.length;te<he;te++){const Ve=X[te],ze=Math.floor(Ve.start/4),ye=Math.ceil(Ve.count/4),We=ze%y.width,L=Math.floor(ze/y.width),xe=ye,ue=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,We),n.pixelStorei(n.UNPACK_SKIP_ROWS,L),t.texSubImage2D(n.TEXTURE_2D,0,We,L,xe,ue,F,q,y.data)}w.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,pe),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ne),n.pixelStorei(n.UNPACK_SKIP_ROWS,Le)}}function $(w,y,F){let q=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(q=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(q=n.TEXTURE_3D);const K=Qe(w,y),X=y.source;t.bindTexture(q,w.__webglTexture,n.TEXTURE0+F);const Ie=i.get(X);if(X.version!==Ie.__version||K===!0){t.activeTexture(n.TEXTURE0+F);const pe=lt.getPrimaries(lt.workingColorSpace),Ne=y.colorSpace===Ui?null:lt.getPrimaries(y.colorSpace),Le=y.colorSpace===Ui||pe===Ne?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let te=_(y.image,!1,s.maxTextureSize);te=de(y,te);const he=r.convert(y.format,y.colorSpace),Ve=r.convert(y.type);let ze=p(y.internalFormat,he,Ve,y.colorSpace,y.isVideoTexture);qe(q,y);let ye;const We=y.mipmaps,L=y.isVideoTexture!==!0,xe=Ie.__version===void 0||K===!0,ue=X.dataReady,fe=C(y,te);if(y.isDepthTexture)ze=v(y.format===co,y.type),xe&&(L?t.texStorage2D(n.TEXTURE_2D,1,ze,te.width,te.height):t.texImage2D(n.TEXTURE_2D,0,ze,te.width,te.height,0,he,Ve,null));else if(y.isDataTexture)if(We.length>0){L&&xe&&t.texStorage2D(n.TEXTURE_2D,fe,ze,We[0].width,We[0].height);for(let ie=0,Y=We.length;ie<Y;ie++)ye=We[ie],L?ue&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,ye.width,ye.height,he,Ve,ye.data):t.texImage2D(n.TEXTURE_2D,ie,ze,ye.width,ye.height,0,he,Ve,ye.data);y.generateMipmaps=!1}else L?(xe&&t.texStorage2D(n.TEXTURE_2D,fe,ze,te.width,te.height),ue&&at(y,te,he,Ve)):t.texImage2D(n.TEXTURE_2D,0,ze,te.width,te.height,0,he,Ve,te.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){L&&xe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,fe,ze,We[0].width,We[0].height,te.depth);for(let ie=0,Y=We.length;ie<Y;ie++)if(ye=We[ie],y.format!==Zn)if(he!==null)if(L){if(ue)if(y.layerUpdates.size>0){const Re=qu(ye.width,ye.height,y.format,y.type);for(const Ye of y.layerUpdates){const vt=ye.data.subarray(Ye*Re/ye.data.BYTES_PER_ELEMENT,(Ye+1)*Re/ye.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,Ye,ye.width,ye.height,1,he,vt)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,ye.width,ye.height,te.depth,he,ye.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ie,ze,ye.width,ye.height,te.depth,0,ye.data,0,0);else je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?ue&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,ye.width,ye.height,te.depth,he,Ve,ye.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ie,ze,ye.width,ye.height,te.depth,0,he,Ve,ye.data)}else{L&&xe&&t.texStorage2D(n.TEXTURE_2D,fe,ze,We[0].width,We[0].height);for(let ie=0,Y=We.length;ie<Y;ie++)ye=We[ie],y.format!==Zn?he!==null?L?ue&&t.compressedTexSubImage2D(n.TEXTURE_2D,ie,0,0,ye.width,ye.height,he,ye.data):t.compressedTexImage2D(n.TEXTURE_2D,ie,ze,ye.width,ye.height,0,ye.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?ue&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,ye.width,ye.height,he,Ve,ye.data):t.texImage2D(n.TEXTURE_2D,ie,ze,ye.width,ye.height,0,he,Ve,ye.data)}else if(y.isDataArrayTexture)if(L){if(xe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,fe,ze,te.width,te.height,te.depth),ue)if(y.layerUpdates.size>0){const ie=qu(te.width,te.height,y.format,y.type);for(const Y of y.layerUpdates){const Re=te.data.subarray(Y*ie/te.data.BYTES_PER_ELEMENT,(Y+1)*ie/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Y,te.width,te.height,1,he,Ve,Re)}y.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,he,Ve,te.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ze,te.width,te.height,te.depth,0,he,Ve,te.data);else if(y.isData3DTexture)L?(xe&&t.texStorage3D(n.TEXTURE_3D,fe,ze,te.width,te.height,te.depth),ue&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,he,Ve,te.data)):t.texImage3D(n.TEXTURE_3D,0,ze,te.width,te.height,te.depth,0,he,Ve,te.data);else if(y.isFramebufferTexture){if(xe)if(L)t.texStorage2D(n.TEXTURE_2D,fe,ze,te.width,te.height);else{let ie=te.width,Y=te.height;for(let Re=0;Re<fe;Re++)t.texImage2D(n.TEXTURE_2D,Re,ze,ie,Y,0,he,Ve,null),ie>>=1,Y>>=1}}else if(We.length>0){if(L&&xe){const ie=Se(We[0]);t.texStorage2D(n.TEXTURE_2D,fe,ze,ie.width,ie.height)}for(let ie=0,Y=We.length;ie<Y;ie++)ye=We[ie],L?ue&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,he,Ve,ye):t.texImage2D(n.TEXTURE_2D,ie,ze,he,Ve,ye);y.generateMipmaps=!1}else if(L){if(xe){const ie=Se(te);t.texStorage2D(n.TEXTURE_2D,fe,ze,ie.width,ie.height)}ue&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,he,Ve,te)}else t.texImage2D(n.TEXTURE_2D,0,ze,he,Ve,te);x(y)&&m(q),Ie.__version=X.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function j(w,y,F){if(y.image.length!==6)return;const q=Qe(w,y),K=y.source;t.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+F);const X=i.get(K);if(K.version!==X.__version||q===!0){t.activeTexture(n.TEXTURE0+F);const Ie=lt.getPrimaries(lt.workingColorSpace),pe=y.colorSpace===Ui?null:lt.getPrimaries(y.colorSpace),Ne=y.colorSpace===Ui||Ie===pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);const Le=y.isCompressedTexture||y.image[0].isCompressedTexture,te=y.image[0]&&y.image[0].isDataTexture,he=[];for(let Y=0;Y<6;Y++)!Le&&!te?he[Y]=_(y.image[Y],!0,s.maxCubemapSize):he[Y]=te?y.image[Y].image:y.image[Y],he[Y]=de(y,he[Y]);const Ve=he[0],ze=r.convert(y.format,y.colorSpace),ye=r.convert(y.type),We=p(y.internalFormat,ze,ye,y.colorSpace),L=y.isVideoTexture!==!0,xe=X.__version===void 0||q===!0,ue=K.dataReady;let fe=C(y,Ve);qe(n.TEXTURE_CUBE_MAP,y);let ie;if(Le){L&&xe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,fe,We,Ve.width,Ve.height);for(let Y=0;Y<6;Y++){ie=he[Y].mipmaps;for(let Re=0;Re<ie.length;Re++){const Ye=ie[Re];y.format!==Zn?ze!==null?L?ue&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Re,0,0,Ye.width,Ye.height,ze,Ye.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Re,We,Ye.width,Ye.height,0,Ye.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Re,0,0,Ye.width,Ye.height,ze,ye,Ye.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Re,We,Ye.width,Ye.height,0,ze,ye,Ye.data)}}}else{if(ie=y.mipmaps,L&&xe){ie.length>0&&fe++;const Y=Se(he[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,fe,We,Y.width,Y.height)}for(let Y=0;Y<6;Y++)if(te){L?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,he[Y].width,he[Y].height,ze,ye,he[Y].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,We,he[Y].width,he[Y].height,0,ze,ye,he[Y].data);for(let Re=0;Re<ie.length;Re++){const vt=ie[Re].image[Y].image;L?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Re+1,0,0,vt.width,vt.height,ze,ye,vt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Re+1,We,vt.width,vt.height,0,ze,ye,vt.data)}}else{L?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,ze,ye,he[Y]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,We,ze,ye,he[Y]);for(let Re=0;Re<ie.length;Re++){const Ye=ie[Re];L?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Re+1,0,0,ze,ye,Ye.image[Y]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Re+1,We,ze,ye,Ye.image[Y])}}}x(y)&&m(n.TEXTURE_CUBE_MAP),X.__version=K.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function ve(w,y,F,q,K,X){const Ie=r.convert(F.format,F.colorSpace),pe=r.convert(F.type),Ne=p(F.internalFormat,Ie,pe,F.colorSpace),Le=i.get(y),te=i.get(F);if(te.__renderTarget=y,!Le.__hasExternalTextures){const he=Math.max(1,y.width>>X),Ve=Math.max(1,y.height>>X);K===n.TEXTURE_3D||K===n.TEXTURE_2D_ARRAY?t.texImage3D(K,X,Ne,he,Ve,y.depth,0,Ie,pe,null):t.texImage2D(K,X,Ne,he,Ve,0,Ie,pe,null)}t.bindFramebuffer(n.FRAMEBUFFER,w),ne(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,q,K,te.__webglTexture,0,le(y)):(K===n.TEXTURE_2D||K>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,q,K,te.__webglTexture,X),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ge(w,y,F){if(n.bindRenderbuffer(n.RENDERBUFFER,w),y.depthBuffer){const q=y.depthTexture,K=q&&q.isDepthTexture?q.type:null,X=v(y.stencilBuffer,K),Ie=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=le(y);ne(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pe,X,y.width,y.height):F?n.renderbufferStorageMultisample(n.RENDERBUFFER,pe,X,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,X,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ie,n.RENDERBUFFER,w)}else{const q=y.textures;for(let K=0;K<q.length;K++){const X=q[K],Ie=r.convert(X.format,X.colorSpace),pe=r.convert(X.type),Ne=p(X.internalFormat,Ie,pe,X.colorSpace),Le=le(y);F&&ne(y)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Le,Ne,y.width,y.height):ne(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Le,Ne,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,Ne,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ce(w,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,w),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const q=i.get(y.depthTexture);q.__renderTarget=y,(!q.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),z(y.depthTexture,0);const K=q.__webglTexture,X=le(y);if(y.depthTexture.format===ao)ne(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,K,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,K,0);else if(y.depthTexture.format===co)ne(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,K,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function $e(w){const y=i.get(w),F=w.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==w.depthTexture){const q=w.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),q){const K=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,q.removeEventListener("dispose",K)};q.addEventListener("dispose",K),y.__depthDisposeCallback=K}y.__boundDepthTexture=q}if(w.depthTexture&&!y.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");const q=w.texture.mipmaps;q&&q.length>0?Ce(y.__webglFramebuffer[0],w):Ce(y.__webglFramebuffer,w)}else if(F){y.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[q]),y.__webglDepthbuffer[q]===void 0)y.__webglDepthbuffer[q]=n.createRenderbuffer(),ge(y.__webglDepthbuffer[q],w,!1);else{const K=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=y.__webglDepthbuffer[q];n.bindRenderbuffer(n.RENDERBUFFER,X),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,X)}}else{const q=w.texture.mipmaps;if(q&&q.length>0?t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),ge(y.__webglDepthbuffer,w,!1);else{const K=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,X),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,X)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function rt(w,y,F){const q=i.get(w);y!==void 0&&ve(q.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),F!==void 0&&$e(w)}function Ge(w){const y=w.texture,F=i.get(w),q=i.get(y);w.addEventListener("dispose",P);const K=w.textures,X=w.isWebGLCubeRenderTarget===!0,Ie=K.length>1;if(Ie||(q.__webglTexture===void 0&&(q.__webglTexture=n.createTexture()),q.__version=y.version,o.memory.textures++),X){F.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(y.mipmaps&&y.mipmaps.length>0){F.__webglFramebuffer[pe]=[];for(let Ne=0;Ne<y.mipmaps.length;Ne++)F.__webglFramebuffer[pe][Ne]=n.createFramebuffer()}else F.__webglFramebuffer[pe]=n.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){F.__webglFramebuffer=[];for(let pe=0;pe<y.mipmaps.length;pe++)F.__webglFramebuffer[pe]=n.createFramebuffer()}else F.__webglFramebuffer=n.createFramebuffer();if(Ie)for(let pe=0,Ne=K.length;pe<Ne;pe++){const Le=i.get(K[pe]);Le.__webglTexture===void 0&&(Le.__webglTexture=n.createTexture(),o.memory.textures++)}if(w.samples>0&&ne(w)===!1){F.__webglMultisampledFramebuffer=n.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let pe=0;pe<K.length;pe++){const Ne=K[pe];F.__webglColorRenderbuffer[pe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,F.__webglColorRenderbuffer[pe]);const Le=r.convert(Ne.format,Ne.colorSpace),te=r.convert(Ne.type),he=p(Ne.internalFormat,Le,te,Ne.colorSpace,w.isXRRenderTarget===!0),Ve=le(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ve,he,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,F.__webglColorRenderbuffer[pe])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(F.__webglDepthRenderbuffer=n.createRenderbuffer(),ge(F.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(X){t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture),qe(n.TEXTURE_CUBE_MAP,y);for(let pe=0;pe<6;pe++)if(y.mipmaps&&y.mipmaps.length>0)for(let Ne=0;Ne<y.mipmaps.length;Ne++)ve(F.__webglFramebuffer[pe][Ne],w,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ne);else ve(F.__webglFramebuffer[pe],w,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);x(y)&&m(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ie){for(let pe=0,Ne=K.length;pe<Ne;pe++){const Le=K[pe],te=i.get(Le);let he=n.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(he=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(he,te.__webglTexture),qe(he,Le),ve(F.__webglFramebuffer,w,Le,n.COLOR_ATTACHMENT0+pe,he,0),x(Le)&&m(he)}t.unbindTexture()}else{let pe=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(pe=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(pe,q.__webglTexture),qe(pe,y),y.mipmaps&&y.mipmaps.length>0)for(let Ne=0;Ne<y.mipmaps.length;Ne++)ve(F.__webglFramebuffer[Ne],w,y,n.COLOR_ATTACHMENT0,pe,Ne);else ve(F.__webglFramebuffer,w,y,n.COLOR_ATTACHMENT0,pe,0);x(y)&&m(pe),t.unbindTexture()}w.depthBuffer&&$e(w)}function ee(w){const y=w.textures;for(let F=0,q=y.length;F<q;F++){const K=y[F];if(x(K)){const X=M(w),Ie=i.get(K).__webglTexture;t.bindTexture(X,Ie),m(X),t.unbindTexture()}}}const A=[],Q=[];function se(w){if(w.samples>0){if(ne(w)===!1){const y=w.textures,F=w.width,q=w.height;let K=n.COLOR_BUFFER_BIT;const X=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ie=i.get(w),pe=y.length>1;if(pe)for(let Le=0;Le<y.length;Le++)t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer);const Ne=w.texture.mipmaps;Ne&&Ne.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Le=0;Le<y.length;Le++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(K|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(K|=n.STENCIL_BUFFER_BIT)),pe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ie.__webglColorRenderbuffer[Le]);const te=i.get(y[Le]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,te,0)}n.blitFramebuffer(0,0,F,q,0,0,F,q,K,n.NEAREST),c===!0&&(A.length=0,Q.length=0,A.push(n.COLOR_ATTACHMENT0+Le),w.depthBuffer&&w.resolveDepthBuffer===!1&&(A.push(X),Q.push(X),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Q)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,A))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),pe)for(let Le=0;Le<y.length;Le++){t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.RENDERBUFFER,Ie.__webglColorRenderbuffer[Le]);const te=i.get(y[Le]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.TEXTURE_2D,te,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&c){const y=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function le(w){return Math.min(s.maxSamples,w.samples)}function ne(w){const y=i.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function we(w){const y=o.render.frame;h.get(w)!==y&&(h.set(w,y),w.update())}function de(w,y){const F=w.colorSpace,q=w.format,K=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||F!==mr&&F!==Ui&&(lt.getTransfer(F)===pt?(q!==Zn||K!==li)&&je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):At("WebGLTextures: Unsupported texture color space:",F)),y}function Se(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(l.width=w.naturalWidth||w.width,l.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(l.width=w.displayWidth,l.height=w.displayHeight):(l.width=w.width,l.height=w.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=k,this.setTexture2D=z,this.setTexture2DArray=V,this.setTexture3D=J,this.setTextureCube=W,this.rebindTextures=rt,this.setupRenderTarget=Ge,this.updateRenderTargetMipmap=ee,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=$e,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=ne}function p1(n,e){function t(i,s=Ui){let r;const o=lt.getTransfer(s);if(i===li)return n.UNSIGNED_BYTE;if(i===Sh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Mh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===hd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ud)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===cd)return n.BYTE;if(i===ld)return n.SHORT;if(i===ro)return n.UNSIGNED_SHORT;if(i===bh)return n.INT;if(i===xs)return n.UNSIGNED_INT;if(i===ii)return n.FLOAT;if(i===yr)return n.HALF_FLOAT;if(i===fd)return n.ALPHA;if(i===dd)return n.RGB;if(i===Zn)return n.RGBA;if(i===ao)return n.DEPTH_COMPONENT;if(i===co)return n.DEPTH_STENCIL;if(i===Eh)return n.RED;if(i===Th)return n.RED_INTEGER;if(i===Ch)return n.RG;if(i===wh)return n.RG_INTEGER;if(i===Ah)return n.RGBA_INTEGER;if(i===ca||i===la||i===ha||i===ua)if(o===pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ca)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ca)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===la)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ha)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ua)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===pl||i===ml||i===xl||i===gl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===pl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ml)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===xl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===gl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===_l||i===vl||i===yl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===_l||i===vl)return o===pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===yl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===bl||i===Sl||i===Ml||i===El||i===Tl||i===Cl||i===wl||i===Al||i===Rl||i===Pl||i===Dl||i===Ll||i===Il||i===Ul)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===bl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Sl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ml)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===El)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Tl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Cl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===wl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Al)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Rl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Pl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Dl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ll)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Il)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ul)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Nl||i===kl||i===Ol)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Nl)return o===pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===kl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ol)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Fl||i===zl||i===Bl||i===Vl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Fl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===zl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Bl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Vl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===oo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const m1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,x1=`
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

}`;class g1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new wd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new ui({vertexShader:m1,fragmentShader:x1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ze(new un(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class _1 extends br{constructor(e,t){super();const i=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null;const _=typeof XRWebGLBinding<"u",x=new g1,m={},M=t.getContextAttributes();let p=null,v=null;const C=[],E=[],P=new oe;let U=null;const S=new hn;S.viewport=new mt;const b=new hn;b.viewport=new mt;const D=[S,b],k=new Ox;let B=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let j=C[$];return j===void 0&&(j=new Cc,C[$]=j),j.getTargetRaySpace()},this.getControllerGrip=function($){let j=C[$];return j===void 0&&(j=new Cc,C[$]=j),j.getGripSpace()},this.getHand=function($){let j=C[$];return j===void 0&&(j=new Cc,C[$]=j),j.getHandSpace()};function z($){const j=E.indexOf($.inputSource);if(j===-1)return;const ve=C[j];ve!==void 0&&(ve.update($.inputSource,$.frame,l||o),ve.dispatchEvent({type:$.type,data:$.inputSource}))}function V(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",J);for(let $=0;$<C.length;$++){const j=E[$];j!==null&&(E[$]=null,C[$].disconnect(j))}B=null,I=null,x.reset();for(const $ in m)delete m[$];e.setRenderTarget(p),d=null,f=null,u=null,s=null,v=null,at.stop(),i.isPresenting=!1,e.setPixelRatio(U),e.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,i.isPresenting===!0&&je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",V),s.addEventListener("inputsourceschange",J),M.xrCompatible!==!0&&await t.makeXRCompatible(),U=e.getPixelRatio(),e.getSize(P),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,ge=null,Ce=null;M.depth&&(Ce=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=M.stencil?co:ao,ge=M.stencil?oo:xs);const $e={colorFormat:t.RGBA8,depthFormat:Ce,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer($e),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new gs(f.textureWidth,f.textureHeight,{format:Zn,type:li,depthTexture:new Cd(f.textureWidth,f.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const ve={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ve),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new gs(d.framebufferWidth,d.framebufferHeight,{format:Zn,type:li,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),at.setContext(s),at.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function J($){for(let j=0;j<$.removed.length;j++){const ve=$.removed[j],ge=E.indexOf(ve);ge>=0&&(E[ge]=null,C[ge].disconnect(ve))}for(let j=0;j<$.added.length;j++){const ve=$.added[j];let ge=E.indexOf(ve);if(ge===-1){for(let $e=0;$e<C.length;$e++)if($e>=E.length){E.push(ve),ge=$e;break}else if(E[$e]===null){E[$e]=ve,ge=$e;break}if(ge===-1)break}const Ce=C[ge];Ce&&Ce.connect(ve)}}const W=new R,re=new R;function ae($,j,ve){W.setFromMatrixPosition(j.matrixWorld),re.setFromMatrixPosition(ve.matrixWorld);const ge=W.distanceTo(re),Ce=j.projectionMatrix.elements,$e=ve.projectionMatrix.elements,rt=Ce[14]/(Ce[10]-1),Ge=Ce[14]/(Ce[10]+1),ee=(Ce[9]+1)/Ce[5],A=(Ce[9]-1)/Ce[5],Q=(Ce[8]-1)/Ce[0],se=($e[8]+1)/$e[0],le=rt*Q,ne=rt*se,we=ge/(-Q+se),de=we*-Q;if(j.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(de),$.translateZ(we),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Ce[10]===-1)$.projectionMatrix.copy(j.projectionMatrix),$.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{const Se=rt+we,w=Ge+we,y=le-de,F=ne+(ge-de),q=ee*Ge/w*Se,K=A*Ge/w*Se;$.projectionMatrix.makePerspective(y,F,q,K,Se,w),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function Te($,j){j===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(j.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let j=$.near,ve=$.far;x.texture!==null&&(x.depthNear>0&&(j=x.depthNear),x.depthFar>0&&(ve=x.depthFar)),k.near=b.near=S.near=j,k.far=b.far=S.far=ve,(B!==k.near||I!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),B=k.near,I=k.far),k.layers.mask=$.layers.mask|6,S.layers.mask=k.layers.mask&3,b.layers.mask=k.layers.mask&5;const ge=$.parent,Ce=k.cameras;Te(k,ge);for(let $e=0;$e<Ce.length;$e++)Te(Ce[$e],ge);Ce.length===2?ae(k,S,b):k.projectionMatrix.copy(S.projectionMatrix),qe($,k,ge)};function qe($,j,ve){ve===null?$.matrix.copy(j.matrixWorld):($.matrix.copy(ve.matrixWorld),$.matrix.invert(),$.matrix.multiply(j.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(j.projectionMatrix),$.projectionMatrixInverse.copy(j.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=ho*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function($){c=$,f!==null&&(f.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(k)},this.getCameraTexture=function($){return m[$]};let Qe=null;function st($,j){if(h=j.getViewerPose(l||o),g=j,h!==null){const ve=h.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let ge=!1;ve.length!==k.cameras.length&&(k.cameras.length=0,ge=!0);for(let Ge=0;Ge<ve.length;Ge++){const ee=ve[Ge];let A=null;if(d!==null)A=d.getViewport(ee);else{const se=u.getViewSubImage(f,ee);A=se.viewport,Ge===0&&(e.setRenderTargetTextures(v,se.colorTexture,se.depthStencilTexture),e.setRenderTarget(v))}let Q=D[Ge];Q===void 0&&(Q=new hn,Q.layers.enable(Ge),Q.viewport=new mt,D[Ge]=Q),Q.matrix.fromArray(ee.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(ee.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(A.x,A.y,A.width,A.height),Ge===0&&(k.matrix.copy(Q.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),ge===!0&&k.cameras.push(Q)}const Ce=s.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=i.getBinding();const Ge=u.getDepthInformation(ve[0]);Ge&&Ge.isValid&&Ge.texture&&x.init(Ge,s.renderState)}if(Ce&&Ce.includes("camera-access")&&_){e.state.unbindTexture(),u=i.getBinding();for(let Ge=0;Ge<ve.length;Ge++){const ee=ve[Ge].camera;if(ee){let A=m[ee];A||(A=new wd,m[ee]=A);const Q=u.getCameraImage(ee);A.sourceTexture=Q}}}}for(let ve=0;ve<C.length;ve++){const ge=E[ve],Ce=C[ve];ge!==null&&Ce!==void 0&&Ce.update(ge,j,l||o)}Qe&&Qe($,j),j.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:j}),g=null}const at=new Fd;at.setAnimationLoop(st),this.setAnimationLoop=function($){Qe=$},this.dispose=function(){}}}const ns=new Ft,v1=new it;function y1(n,e){function t(x,m){x.matrixAutoUpdate===!0&&x.updateMatrix(),m.value.copy(x.matrix)}function i(x,m){m.color.getRGB(x.fogColor.value,bd(n)),m.isFog?(x.fogNear.value=m.near,x.fogFar.value=m.far):m.isFogExp2&&(x.fogDensity.value=m.density)}function s(x,m,M,p,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(x,m):m.isMeshToonMaterial?(r(x,m),u(x,m)):m.isMeshPhongMaterial?(r(x,m),h(x,m)):m.isMeshStandardMaterial?(r(x,m),f(x,m),m.isMeshPhysicalMaterial&&d(x,m,v)):m.isMeshMatcapMaterial?(r(x,m),g(x,m)):m.isMeshDepthMaterial?r(x,m):m.isMeshDistanceMaterial?(r(x,m),_(x,m)):m.isMeshNormalMaterial?r(x,m):m.isLineBasicMaterial?(o(x,m),m.isLineDashedMaterial&&a(x,m)):m.isPointsMaterial?c(x,m,M,p):m.isSpriteMaterial?l(x,m):m.isShadowMaterial?(x.color.value.copy(m.color),x.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(x,m){x.opacity.value=m.opacity,m.color&&x.diffuse.value.copy(m.color),m.emissive&&x.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(x.map.value=m.map,t(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.bumpMap&&(x.bumpMap.value=m.bumpMap,t(m.bumpMap,x.bumpMapTransform),x.bumpScale.value=m.bumpScale,m.side===tn&&(x.bumpScale.value*=-1)),m.normalMap&&(x.normalMap.value=m.normalMap,t(m.normalMap,x.normalMapTransform),x.normalScale.value.copy(m.normalScale),m.side===tn&&x.normalScale.value.negate()),m.displacementMap&&(x.displacementMap.value=m.displacementMap,t(m.displacementMap,x.displacementMapTransform),x.displacementScale.value=m.displacementScale,x.displacementBias.value=m.displacementBias),m.emissiveMap&&(x.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,x.emissiveMapTransform)),m.specularMap&&(x.specularMap.value=m.specularMap,t(m.specularMap,x.specularMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest);const M=e.get(m),p=M.envMap,v=M.envMapRotation;p&&(x.envMap.value=p,ns.copy(v),ns.x*=-1,ns.y*=-1,ns.z*=-1,p.isCubeTexture&&p.isRenderTargetTexture===!1&&(ns.y*=-1,ns.z*=-1),x.envMapRotation.value.setFromMatrix4(v1.makeRotationFromEuler(ns)),x.flipEnvMap.value=p.isCubeTexture&&p.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=m.reflectivity,x.ior.value=m.ior,x.refractionRatio.value=m.refractionRatio),m.lightMap&&(x.lightMap.value=m.lightMap,x.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,x.lightMapTransform)),m.aoMap&&(x.aoMap.value=m.aoMap,x.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,x.aoMapTransform))}function o(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,m.map&&(x.map.value=m.map,t(m.map,x.mapTransform))}function a(x,m){x.dashSize.value=m.dashSize,x.totalSize.value=m.dashSize+m.gapSize,x.scale.value=m.scale}function c(x,m,M,p){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.size.value=m.size*M,x.scale.value=p*.5,m.map&&(x.map.value=m.map,t(m.map,x.uvTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function l(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.rotation.value=m.rotation,m.map&&(x.map.value=m.map,t(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function h(x,m){x.specular.value.copy(m.specular),x.shininess.value=Math.max(m.shininess,1e-4)}function u(x,m){m.gradientMap&&(x.gradientMap.value=m.gradientMap)}function f(x,m){x.metalness.value=m.metalness,m.metalnessMap&&(x.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,x.metalnessMapTransform)),x.roughness.value=m.roughness,m.roughnessMap&&(x.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,x.roughnessMapTransform)),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)}function d(x,m,M){x.ior.value=m.ior,m.sheen>0&&(x.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),x.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(x.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,x.sheenColorMapTransform)),m.sheenRoughnessMap&&(x.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,x.sheenRoughnessMapTransform))),m.clearcoat>0&&(x.clearcoat.value=m.clearcoat,x.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(x.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,x.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(x.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===tn&&x.clearcoatNormalScale.value.negate())),m.dispersion>0&&(x.dispersion.value=m.dispersion),m.iridescence>0&&(x.iridescence.value=m.iridescence,x.iridescenceIOR.value=m.iridescenceIOR,x.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(x.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,x.iridescenceMapTransform)),m.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),m.transmission>0&&(x.transmission.value=m.transmission,x.transmissionSamplerMap.value=M.texture,x.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(x.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,x.transmissionMapTransform)),x.thickness.value=m.thickness,m.thicknessMap&&(x.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=m.attenuationDistance,x.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(x.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(x.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=m.specularIntensity,x.specularColor.value.copy(m.specularColor),m.specularColorMap&&(x.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,x.specularColorMapTransform)),m.specularIntensityMap&&(x.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,x.specularIntensityMapTransform))}function g(x,m){m.matcap&&(x.matcap.value=m.matcap)}function _(x,m){const M=e.get(m).light;x.referencePosition.value.setFromMatrixPosition(M.matrixWorld),x.nearDistance.value=M.shadow.camera.near,x.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function b1(n,e,t,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,p){const v=p.program;i.uniformBlockBinding(M,v)}function l(M,p){let v=s[M.id];v===void 0&&(g(M),v=h(M),s[M.id]=v,M.addEventListener("dispose",x));const C=p.program;i.updateUBOMapping(M,C);const E=e.render.frame;r[M.id]!==E&&(f(M),r[M.id]=E)}function h(M){const p=u();M.__bindingPointIndex=p;const v=n.createBuffer(),C=M.__size,E=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,C,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,p,v),v}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return At("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){const p=s[M.id],v=M.uniforms,C=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,p);for(let E=0,P=v.length;E<P;E++){const U=Array.isArray(v[E])?v[E]:[v[E]];for(let S=0,b=U.length;S<b;S++){const D=U[S];if(d(D,E,S,C)===!0){const k=D.__offset,B=Array.isArray(D.value)?D.value:[D.value];let I=0;for(let z=0;z<B.length;z++){const V=B[z],J=_(V);typeof V=="number"||typeof V=="boolean"?(D.__data[0]=V,n.bufferSubData(n.UNIFORM_BUFFER,k+I,D.__data)):V.isMatrix3?(D.__data[0]=V.elements[0],D.__data[1]=V.elements[1],D.__data[2]=V.elements[2],D.__data[3]=0,D.__data[4]=V.elements[3],D.__data[5]=V.elements[4],D.__data[6]=V.elements[5],D.__data[7]=0,D.__data[8]=V.elements[6],D.__data[9]=V.elements[7],D.__data[10]=V.elements[8],D.__data[11]=0):(V.toArray(D.__data,I),I+=J.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,k,D.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(M,p,v,C){const E=M.value,P=p+"_"+v;if(C[P]===void 0)return typeof E=="number"||typeof E=="boolean"?C[P]=E:C[P]=E.clone(),!0;{const U=C[P];if(typeof E=="number"||typeof E=="boolean"){if(U!==E)return C[P]=E,!0}else if(U.equals(E)===!1)return U.copy(E),!0}return!1}function g(M){const p=M.uniforms;let v=0;const C=16;for(let P=0,U=p.length;P<U;P++){const S=Array.isArray(p[P])?p[P]:[p[P]];for(let b=0,D=S.length;b<D;b++){const k=S[b],B=Array.isArray(k.value)?k.value:[k.value];for(let I=0,z=B.length;I<z;I++){const V=B[I],J=_(V),W=v%C,re=W%J.boundary,ae=W+re;v+=re,ae!==0&&C-ae<J.storage&&(v+=C-ae),k.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=v,v+=J.storage}}}const E=v%C;return E>0&&(v+=C-E),M.__size=v,M.__cache={},this}function _(M){const p={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(p.boundary=4,p.storage=4):M.isVector2?(p.boundary=8,p.storage=8):M.isVector3||M.isColor?(p.boundary=16,p.storage=12):M.isVector4?(p.boundary=16,p.storage=16):M.isMatrix3?(p.boundary=48,p.storage=48):M.isMatrix4?(p.boundary=64,p.storage=64):M.isTexture?je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):je("WebGLRenderer: Unsupported uniform value type.",M),p}function x(M){const p=M.target;p.removeEventListener("dispose",x);const v=o.indexOf(p.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[p.id]),delete s[p.id],delete r[p.id]}function m(){for(const M in s)n.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}const S1=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]);let vi=null;function M1(){return vi===null&&(vi=new Td(S1,32,32,Ch,yr),vi.minFilter=zn,vi.magFilter=zn,vi.wrapS=Ei,vi.wrapT=Ei,vi.generateMipmaps=!1,vi.needsUpdate=!0),vi}class E1{constructor(e={}){const{canvas:t=rm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;const g=new Set([Ah,wh,Th]),_=new Set([li,xs,ro,oo,Sh,Mh]),x=new Uint32Array(4),m=new Int32Array(4);let M=null,p=null;const v=[],C=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const E=this;let P=!1;this._outputColorSpace=qt;let U=0,S=0,b=null,D=-1,k=null;const B=new mt,I=new mt;let z=null;const V=new Xe(0);let J=0,W=t.width,re=t.height,ae=1,Te=null,qe=null;const Qe=new mt(0,0,W,re),st=new mt(0,0,W,re);let at=!1;const $=new Ih;let j=!1,ve=!1;const ge=new it,Ce=new R,$e=new mt,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ge=!1;function ee(){return b===null?ae:1}let A=i;function Q(T,N){return t.getContext(T,N)}try{const T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${vh}`),t.addEventListener("webglcontextlost",ie,!1),t.addEventListener("webglcontextrestored",Y,!1),t.addEventListener("webglcontextcreationerror",Re,!1),A===null){const N="webgl2";if(A=Q(N,T),A===null)throw Q(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw T("WebGLRenderer: "+T.message),T}let se,le,ne,we,de,Se,w,y,F,q,K,X,Ie,pe,Ne,Le,te,he,Ve,ze,ye,We,L,xe;function ue(){se=new Lv(A),se.init(),We=new p1(A,se),le=new Mv(A,se,e,We),ne=new f1(A,se),le.reversedDepthBuffer&&f&&ne.buffers.depth.setReversed(!0),we=new Nv(A),de=new Qy,Se=new d1(A,se,ne,de,le,We,we),w=new Tv(E),y=new Dv(E),F=new zx(A),L=new bv(A,F),q=new Iv(A,F,we,L),K=new Ov(A,q,F,we),Ve=new kv(A,le,Se),Le=new Ev(de),X=new Jy(E,w,y,se,le,L,Le),Ie=new y1(E,de),pe=new t1,Ne=new a1(se),he=new yv(E,w,y,ne,K,d,c),te=new h1(E,K,le),xe=new b1(A,we,le,ne),ze=new Sv(A,se,we),ye=new Uv(A,se,we),we.programs=X.programs,E.capabilities=le,E.extensions=se,E.properties=de,E.renderLists=pe,E.shadowMap=te,E.state=ne,E.info=we}ue();const fe=new _1(E,A);this.xr=fe,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){const T=se.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=se.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(T){T!==void 0&&(ae=T,this.setSize(W,re,!1))},this.getSize=function(T){return T.set(W,re)},this.setSize=function(T,N,G=!0){if(fe.isPresenting){je("WebGLRenderer: Can't change size while VR device is presenting.");return}W=T,re=N,t.width=Math.floor(T*ae),t.height=Math.floor(N*ae),G===!0&&(t.style.width=T+"px",t.style.height=N+"px"),this.setViewport(0,0,T,N)},this.getDrawingBufferSize=function(T){return T.set(W*ae,re*ae).floor()},this.setDrawingBufferSize=function(T,N,G){W=T,re=N,ae=G,t.width=Math.floor(T*G),t.height=Math.floor(N*G),this.setViewport(0,0,T,N)},this.getCurrentViewport=function(T){return T.copy(B)},this.getViewport=function(T){return T.copy(Qe)},this.setViewport=function(T,N,G,H){T.isVector4?Qe.set(T.x,T.y,T.z,T.w):Qe.set(T,N,G,H),ne.viewport(B.copy(Qe).multiplyScalar(ae).round())},this.getScissor=function(T){return T.copy(st)},this.setScissor=function(T,N,G,H){T.isVector4?st.set(T.x,T.y,T.z,T.w):st.set(T,N,G,H),ne.scissor(I.copy(st).multiplyScalar(ae).round())},this.getScissorTest=function(){return at},this.setScissorTest=function(T){ne.setScissorTest(at=T)},this.setOpaqueSort=function(T){Te=T},this.setTransparentSort=function(T){qe=T},this.getClearColor=function(T){return T.copy(he.getClearColor())},this.setClearColor=function(){he.setClearColor(...arguments)},this.getClearAlpha=function(){return he.getClearAlpha()},this.setClearAlpha=function(){he.setClearAlpha(...arguments)},this.clear=function(T=!0,N=!0,G=!0){let H=0;if(T){let O=!1;if(b!==null){const ce=b.texture.format;O=g.has(ce)}if(O){const ce=b.texture.type,_e=_.has(ce),Pe=he.getClearColor(),Ee=he.getClearAlpha(),Be=Pe.r,He=Pe.g,ke=Pe.b;_e?(x[0]=Be,x[1]=He,x[2]=ke,x[3]=Ee,A.clearBufferuiv(A.COLOR,0,x)):(m[0]=Be,m[1]=He,m[2]=ke,m[3]=Ee,A.clearBufferiv(A.COLOR,0,m))}else H|=A.COLOR_BUFFER_BIT}N&&(H|=A.DEPTH_BUFFER_BIT),G&&(H|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ie,!1),t.removeEventListener("webglcontextrestored",Y,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),he.dispose(),pe.dispose(),Ne.dispose(),de.dispose(),w.dispose(),y.dispose(),K.dispose(),L.dispose(),xe.dispose(),X.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",su),fe.removeEventListener("sessionend",ru),ji.stop()};function ie(T){T.preventDefault(),Ta("WebGLRenderer: Context Lost."),P=!0}function Y(){Ta("WebGLRenderer: Context Restored."),P=!1;const T=we.autoReset,N=te.enabled,G=te.autoUpdate,H=te.needsUpdate,O=te.type;ue(),we.autoReset=T,te.enabled=N,te.autoUpdate=G,te.needsUpdate=H,te.type=O}function Re(T){At("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Ye(T){const N=T.target;N.removeEventListener("dispose",Ye),vt(N)}function vt(T){ut(T),de.remove(T)}function ut(T){const N=de.get(T).programs;N!==void 0&&(N.forEach(function(G){X.releaseProgram(G)}),T.isShaderMaterial&&X.releaseShaderCache(T))}this.renderBufferDirect=function(T,N,G,H,O,ce){N===null&&(N=rt);const _e=O.isMesh&&O.matrixWorld.determinant()<0,Pe=dp(T,N,G,H,O);ne.setMaterial(H,_e);let Ee=G.index,Be=1;if(H.wireframe===!0){if(Ee=q.getWireframeAttribute(G),Ee===void 0)return;Be=2}const He=G.drawRange,ke=G.attributes.position;let tt=He.start*Be,ft=(He.start+He.count)*Be;ce!==null&&(tt=Math.max(tt,ce.start*Be),ft=Math.min(ft,(ce.start+ce.count)*Be)),Ee!==null?(tt=Math.max(tt,0),ft=Math.min(ft,Ee.count)):ke!=null&&(tt=Math.max(tt,0),ft=Math.min(ft,ke.count));const Pt=ft-tt;if(Pt<0||Pt===1/0)return;L.setup(O,H,Pe,G,Ee);let Dt,xt=ze;if(Ee!==null&&(Dt=F.get(Ee),xt=ye,xt.setIndex(Dt)),O.isMesh)H.wireframe===!0?(ne.setLineWidth(H.wireframeLinewidth*ee()),xt.setMode(A.LINES)):xt.setMode(A.TRIANGLES);else if(O.isLine){let Fe=H.linewidth;Fe===void 0&&(Fe=1),ne.setLineWidth(Fe*ee()),O.isLineSegments?xt.setMode(A.LINES):O.isLineLoop?xt.setMode(A.LINE_LOOP):xt.setMode(A.LINE_STRIP)}else O.isPoints?xt.setMode(A.POINTS):O.isSprite&&xt.setMode(A.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)lo("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),xt.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(se.get("WEBGL_multi_draw"))xt.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Fe=O._multiDrawStarts,Tt=O._multiDrawCounts,ct=O._multiDrawCount,En=Ee?F.get(Ee).bytesPerElement:1,Rs=de.get(H).currentProgram.getUniforms();for(let Tn=0;Tn<ct;Tn++)Rs.setValue(A,"_gl_DrawID",Tn),xt.render(Fe[Tn]/En,Tt[Tn])}else if(O.isInstancedMesh)xt.renderInstances(tt,Pt,O.count);else if(G.isInstancedBufferGeometry){const Fe=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Tt=Math.min(G.instanceCount,Fe);xt.renderInstances(tt,Pt,Tt)}else xt.render(tt,Pt)};function Qn(T,N,G){T.transparent===!0&&T.side===ni&&T.forceSinglePass===!1?(T.side=tn,T.needsUpdate=!0,Co(T,N,G),T.side=Xi,T.needsUpdate=!0,Co(T,N,G),T.side=ni):Co(T,N,G)}this.compile=function(T,N,G=null){G===null&&(G=T),p=Ne.get(G),p.init(N),C.push(p),G.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),T!==G&&T.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();const H=new Set;return T.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const ce=O.material;if(ce)if(Array.isArray(ce))for(let _e=0;_e<ce.length;_e++){const Pe=ce[_e];Qn(Pe,G,O),H.add(Pe)}else Qn(ce,G,O),H.add(ce)}),p=C.pop(),H},this.compileAsync=function(T,N,G=null){const H=this.compile(T,N,G);return new Promise(O=>{function ce(){if(H.forEach(function(_e){de.get(_e).currentProgram.isReady()&&H.delete(_e)}),H.size===0){O(T);return}setTimeout(ce,10)}se.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let Gn=null;function fp(T){Gn&&Gn(T)}function su(){ji.stop()}function ru(){ji.start()}const ji=new Fd;ji.setAnimationLoop(fp),typeof self<"u"&&ji.setContext(self),this.setAnimationLoop=function(T){Gn=T,fe.setAnimationLoop(T),T===null?ji.stop():ji.start()},fe.addEventListener("sessionstart",su),fe.addEventListener("sessionend",ru),this.render=function(T,N){if(N!==void 0&&N.isCamera!==!0){At("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(N),N=fe.getCamera()),T.isScene===!0&&T.onBeforeRender(E,T,N,b),p=Ne.get(T,C.length),p.init(N),C.push(p),ge.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),$.setFromProjectionMatrix(ge,si,N.reversedDepth),ve=this.localClippingEnabled,j=Le.init(this.clippingPlanes,ve),M=pe.get(T,v.length),M.init(),v.push(M),fe.enabled===!0&&fe.isPresenting===!0){const ce=E.xr.getDepthSensingMesh();ce!==null&&nc(ce,N,-1/0,E.sortObjects)}nc(T,N,0,E.sortObjects),M.finish(),E.sortObjects===!0&&M.sort(Te,qe),Ge=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,Ge&&he.addToRenderList(M,T),this.info.render.frame++,j===!0&&Le.beginShadows();const G=p.state.shadowsArray;te.render(G,T,N),j===!0&&Le.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=M.opaque,O=M.transmissive;if(p.setupLights(),N.isArrayCamera){const ce=N.cameras;if(O.length>0)for(let _e=0,Pe=ce.length;_e<Pe;_e++){const Ee=ce[_e];au(H,O,T,Ee)}Ge&&he.render(T);for(let _e=0,Pe=ce.length;_e<Pe;_e++){const Ee=ce[_e];ou(M,T,Ee,Ee.viewport)}}else O.length>0&&au(H,O,T,N),Ge&&he.render(T),ou(M,T,N);b!==null&&S===0&&(Se.updateMultisampleRenderTarget(b),Se.updateRenderTargetMipmap(b)),T.isScene===!0&&T.onAfterRender(E,T,N),L.resetDefaultState(),D=-1,k=null,C.pop(),C.length>0?(p=C[C.length-1],j===!0&&Le.setGlobalState(E.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?M=v[v.length-1]:M=null};function nc(T,N,G,H){if(T.visible===!1)return;if(T.layers.test(N.layers)){if(T.isGroup)G=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(N);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||$.intersectsSprite(T)){H&&$e.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ge);const _e=K.update(T),Pe=T.material;Pe.visible&&M.push(T,_e,Pe,G,$e.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||$.intersectsObject(T))){const _e=K.update(T),Pe=T.material;if(H&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),$e.copy(T.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),$e.copy(_e.boundingSphere.center)),$e.applyMatrix4(T.matrixWorld).applyMatrix4(ge)),Array.isArray(Pe)){const Ee=_e.groups;for(let Be=0,He=Ee.length;Be<He;Be++){const ke=Ee[Be],tt=Pe[ke.materialIndex];tt&&tt.visible&&M.push(T,_e,tt,G,$e.z,ke)}}else Pe.visible&&M.push(T,_e,Pe,G,$e.z,null)}}const ce=T.children;for(let _e=0,Pe=ce.length;_e<Pe;_e++)nc(ce[_e],N,G,H)}function ou(T,N,G,H){const{opaque:O,transmissive:ce,transparent:_e}=T;p.setupLightsView(G),j===!0&&Le.setGlobalState(E.clippingPlanes,G),H&&ne.viewport(B.copy(H)),O.length>0&&To(O,N,G),ce.length>0&&To(ce,N,G),_e.length>0&&To(_e,N,G),ne.buffers.depth.setTest(!0),ne.buffers.depth.setMask(!0),ne.buffers.color.setMask(!0),ne.setPolygonOffset(!1)}function au(T,N,G,H){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[H.id]===void 0&&(p.state.transmissionRenderTarget[H.id]=new gs(1,1,{generateMipmaps:!0,type:se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float")?yr:li,minFilter:Ni,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:lt.workingColorSpace}));const ce=p.state.transmissionRenderTarget[H.id],_e=H.viewport||B;ce.setSize(_e.z*E.transmissionResolutionScale,_e.w*E.transmissionResolutionScale);const Pe=E.getRenderTarget(),Ee=E.getActiveCubeFace(),Be=E.getActiveMipmapLevel();E.setRenderTarget(ce),E.getClearColor(V),J=E.getClearAlpha(),J<1&&E.setClearColor(16777215,.5),E.clear(),Ge&&he.render(G);const He=E.toneMapping;E.toneMapping=zi;const ke=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),p.setupLightsView(H),j===!0&&Le.setGlobalState(E.clippingPlanes,H),To(T,G,H),Se.updateMultisampleRenderTarget(ce),Se.updateRenderTargetMipmap(ce),se.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let ft=0,Pt=N.length;ft<Pt;ft++){const Dt=N[ft],{object:xt,geometry:Fe,material:Tt,group:ct}=Dt;if(Tt.side===ni&&xt.layers.test(H.layers)){const En=Tt.side;Tt.side=tn,Tt.needsUpdate=!0,cu(xt,G,H,Fe,Tt,ct),Tt.side=En,Tt.needsUpdate=!0,tt=!0}}tt===!0&&(Se.updateMultisampleRenderTarget(ce),Se.updateRenderTargetMipmap(ce))}E.setRenderTarget(Pe,Ee,Be),E.setClearColor(V,J),ke!==void 0&&(H.viewport=ke),E.toneMapping=He}function To(T,N,G){const H=N.isScene===!0?N.overrideMaterial:null;for(let O=0,ce=T.length;O<ce;O++){const _e=T[O],{object:Pe,geometry:Ee,group:Be}=_e;let He=_e.material;He.allowOverride===!0&&H!==null&&(He=H),Pe.layers.test(G.layers)&&cu(Pe,N,G,Ee,He,Be)}}function cu(T,N,G,H,O,ce){T.onBeforeRender(E,N,G,H,O,ce),T.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),O.onBeforeRender(E,N,G,H,T,ce),O.transparent===!0&&O.side===ni&&O.forceSinglePass===!1?(O.side=tn,O.needsUpdate=!0,E.renderBufferDirect(G,N,H,O,T,ce),O.side=Xi,O.needsUpdate=!0,E.renderBufferDirect(G,N,H,O,T,ce),O.side=ni):E.renderBufferDirect(G,N,H,O,T,ce),T.onAfterRender(E,N,G,H,O,ce)}function Co(T,N,G){N.isScene!==!0&&(N=rt);const H=de.get(T),O=p.state.lights,ce=p.state.shadowsArray,_e=O.state.version,Pe=X.getParameters(T,O.state,ce,N,G),Ee=X.getProgramCacheKey(Pe);let Be=H.programs;H.environment=T.isMeshStandardMaterial?N.environment:null,H.fog=N.fog,H.envMap=(T.isMeshStandardMaterial?y:w).get(T.envMap||H.environment),H.envMapRotation=H.environment!==null&&T.envMap===null?N.environmentRotation:T.envMapRotation,Be===void 0&&(T.addEventListener("dispose",Ye),Be=new Map,H.programs=Be);let He=Be.get(Ee);if(He!==void 0){if(H.currentProgram===He&&H.lightsStateVersion===_e)return hu(T,Pe),He}else Pe.uniforms=X.getUniforms(T),T.onBeforeCompile(Pe,E),He=X.acquireProgram(Pe,Ee),Be.set(Ee,He),H.uniforms=Pe.uniforms;const ke=H.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(ke.clippingPlanes=Le.uniform),hu(T,Pe),H.needsLights=mp(T),H.lightsStateVersion=_e,H.needsLights&&(ke.ambientLightColor.value=O.state.ambient,ke.lightProbe.value=O.state.probe,ke.directionalLights.value=O.state.directional,ke.directionalLightShadows.value=O.state.directionalShadow,ke.spotLights.value=O.state.spot,ke.spotLightShadows.value=O.state.spotShadow,ke.rectAreaLights.value=O.state.rectArea,ke.ltc_1.value=O.state.rectAreaLTC1,ke.ltc_2.value=O.state.rectAreaLTC2,ke.pointLights.value=O.state.point,ke.pointLightShadows.value=O.state.pointShadow,ke.hemisphereLights.value=O.state.hemi,ke.directionalShadowMap.value=O.state.directionalShadowMap,ke.directionalShadowMatrix.value=O.state.directionalShadowMatrix,ke.spotShadowMap.value=O.state.spotShadowMap,ke.spotLightMatrix.value=O.state.spotLightMatrix,ke.spotLightMap.value=O.state.spotLightMap,ke.pointShadowMap.value=O.state.pointShadowMap,ke.pointShadowMatrix.value=O.state.pointShadowMatrix),H.currentProgram=He,H.uniformsList=null,He}function lu(T){if(T.uniformsList===null){const N=T.currentProgram.getUniforms();T.uniformsList=da.seqWithValue(N.seq,T.uniforms)}return T.uniformsList}function hu(T,N){const G=de.get(T);G.outputColorSpace=N.outputColorSpace,G.batching=N.batching,G.batchingColor=N.batchingColor,G.instancing=N.instancing,G.instancingColor=N.instancingColor,G.instancingMorph=N.instancingMorph,G.skinning=N.skinning,G.morphTargets=N.morphTargets,G.morphNormals=N.morphNormals,G.morphColors=N.morphColors,G.morphTargetsCount=N.morphTargetsCount,G.numClippingPlanes=N.numClippingPlanes,G.numIntersection=N.numClipIntersection,G.vertexAlphas=N.vertexAlphas,G.vertexTangents=N.vertexTangents,G.toneMapping=N.toneMapping}function dp(T,N,G,H,O){N.isScene!==!0&&(N=rt),Se.resetTextureUnits();const ce=N.fog,_e=H.isMeshStandardMaterial?N.environment:null,Pe=b===null?E.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:mr,Ee=(H.isMeshStandardMaterial?y:w).get(H.envMap||_e),Be=H.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,He=!!G.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),ke=!!G.morphAttributes.position,tt=!!G.morphAttributes.normal,ft=!!G.morphAttributes.color;let Pt=zi;H.toneMapped&&(b===null||b.isXRRenderTarget===!0)&&(Pt=E.toneMapping);const Dt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,xt=Dt!==void 0?Dt.length:0,Fe=de.get(H),Tt=p.state.lights;if(j===!0&&(ve===!0||T!==k)){const on=T===k&&H.id===D;Le.setState(H,T,on)}let ct=!1;H.version===Fe.__version?(Fe.needsLights&&Fe.lightsStateVersion!==Tt.state.version||Fe.outputColorSpace!==Pe||O.isBatchedMesh&&Fe.batching===!1||!O.isBatchedMesh&&Fe.batching===!0||O.isBatchedMesh&&Fe.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Fe.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Fe.instancing===!1||!O.isInstancedMesh&&Fe.instancing===!0||O.isSkinnedMesh&&Fe.skinning===!1||!O.isSkinnedMesh&&Fe.skinning===!0||O.isInstancedMesh&&Fe.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Fe.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Fe.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Fe.instancingMorph===!1&&O.morphTexture!==null||Fe.envMap!==Ee||H.fog===!0&&Fe.fog!==ce||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==Le.numPlanes||Fe.numIntersection!==Le.numIntersection)||Fe.vertexAlphas!==Be||Fe.vertexTangents!==He||Fe.morphTargets!==ke||Fe.morphNormals!==tt||Fe.morphColors!==ft||Fe.toneMapping!==Pt||Fe.morphTargetsCount!==xt)&&(ct=!0):(ct=!0,Fe.__version=H.version);let En=Fe.currentProgram;ct===!0&&(En=Co(H,N,O));let Rs=!1,Tn=!1,Tr=!1;const Ct=En.getUniforms(),xn=Fe.uniforms;if(ne.useProgram(En.program)&&(Rs=!0,Tn=!0,Tr=!0),H.id!==D&&(D=H.id,Tn=!0),Rs||k!==T){ne.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Ct.setValue(A,"projectionMatrix",T.projectionMatrix),Ct.setValue(A,"viewMatrix",T.matrixWorldInverse);const gn=Ct.map.cameraPosition;gn!==void 0&&gn.setValue(A,Ce.setFromMatrixPosition(T.matrixWorld)),le.logarithmicDepthBuffer&&Ct.setValue(A,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Ct.setValue(A,"isOrthographic",T.isOrthographicCamera===!0),k!==T&&(k=T,Tn=!0,Tr=!0)}if(O.isSkinnedMesh){Ct.setOptional(A,O,"bindMatrix"),Ct.setOptional(A,O,"bindMatrixInverse");const on=O.skeleton;on&&(on.boneTexture===null&&on.computeBoneTexture(),Ct.setValue(A,"boneTexture",on.boneTexture,Se))}O.isBatchedMesh&&(Ct.setOptional(A,O,"batchingTexture"),Ct.setValue(A,"batchingTexture",O._matricesTexture,Se),Ct.setOptional(A,O,"batchingIdTexture"),Ct.setValue(A,"batchingIdTexture",O._indirectTexture,Se),Ct.setOptional(A,O,"batchingColorTexture"),O._colorsTexture!==null&&Ct.setValue(A,"batchingColorTexture",O._colorsTexture,Se));const In=G.morphAttributes;if((In.position!==void 0||In.normal!==void 0||In.color!==void 0)&&Ve.update(O,G,En),(Tn||Fe.receiveShadow!==O.receiveShadow)&&(Fe.receiveShadow=O.receiveShadow,Ct.setValue(A,"receiveShadow",O.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(xn.envMap.value=Ee,xn.flipEnvMap.value=Ee.isCubeTexture&&Ee.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&N.environment!==null&&(xn.envMapIntensity.value=N.environmentIntensity),xn.dfgLUT!==void 0&&(xn.dfgLUT.value=M1()),Tn&&(Ct.setValue(A,"toneMappingExposure",E.toneMappingExposure),Fe.needsLights&&pp(xn,Tr),ce&&H.fog===!0&&Ie.refreshFogUniforms(xn,ce),Ie.refreshMaterialUniforms(xn,H,ae,re,p.state.transmissionRenderTarget[T.id]),da.upload(A,lu(Fe),xn,Se)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(da.upload(A,lu(Fe),xn,Se),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Ct.setValue(A,"center",O.center),Ct.setValue(A,"modelViewMatrix",O.modelViewMatrix),Ct.setValue(A,"normalMatrix",O.normalMatrix),Ct.setValue(A,"modelMatrix",O.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const on=H.uniformsGroups;for(let gn=0,ic=on.length;gn<ic;gn++){const Zi=on[gn];xe.update(Zi,En),xe.bind(Zi,En)}}return En}function pp(T,N){T.ambientLightColor.needsUpdate=N,T.lightProbe.needsUpdate=N,T.directionalLights.needsUpdate=N,T.directionalLightShadows.needsUpdate=N,T.pointLights.needsUpdate=N,T.pointLightShadows.needsUpdate=N,T.spotLights.needsUpdate=N,T.spotLightShadows.needsUpdate=N,T.rectAreaLights.needsUpdate=N,T.hemisphereLights.needsUpdate=N}function mp(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(T,N,G){const H=de.get(T);H.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),de.get(T.texture).__webglTexture=N,de.get(T.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:G,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,N){const G=de.get(T);G.__webglFramebuffer=N,G.__useDefaultFramebuffer=N===void 0};const xp=A.createFramebuffer();this.setRenderTarget=function(T,N=0,G=0){b=T,U=N,S=G;let H=!0,O=null,ce=!1,_e=!1;if(T){const Ee=de.get(T);if(Ee.__useDefaultFramebuffer!==void 0)ne.bindFramebuffer(A.FRAMEBUFFER,null),H=!1;else if(Ee.__webglFramebuffer===void 0)Se.setupRenderTarget(T);else if(Ee.__hasExternalTextures)Se.rebindTextures(T,de.get(T.texture).__webglTexture,de.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const ke=T.depthTexture;if(Ee.__boundDepthTexture!==ke){if(ke!==null&&de.has(ke)&&(T.width!==ke.image.width||T.height!==ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Se.setupDepthRenderbuffer(T)}}const Be=T.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(_e=!0);const He=de.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(He[N])?O=He[N][G]:O=He[N],ce=!0):T.samples>0&&Se.useMultisampledRTT(T)===!1?O=de.get(T).__webglMultisampledFramebuffer:Array.isArray(He)?O=He[G]:O=He,B.copy(T.viewport),I.copy(T.scissor),z=T.scissorTest}else B.copy(Qe).multiplyScalar(ae).floor(),I.copy(st).multiplyScalar(ae).floor(),z=at;if(G!==0&&(O=xp),ne.bindFramebuffer(A.FRAMEBUFFER,O)&&H&&ne.drawBuffers(T,O),ne.viewport(B),ne.scissor(I),ne.setScissorTest(z),ce){const Ee=de.get(T.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+N,Ee.__webglTexture,G)}else if(_e){const Ee=N;for(let Be=0;Be<T.textures.length;Be++){const He=de.get(T.textures[Be]);A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0+Be,He.__webglTexture,G,Ee)}}else if(T!==null&&G!==0){const Ee=de.get(T.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Ee.__webglTexture,G)}D=-1},this.readRenderTargetPixels=function(T,N,G,H,O,ce,_e,Pe=0){if(!(T&&T.isWebGLRenderTarget)){At("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=de.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&_e!==void 0&&(Ee=Ee[_e]),Ee){ne.bindFramebuffer(A.FRAMEBUFFER,Ee);try{const Be=T.textures[Pe],He=Be.format,ke=Be.type;if(!le.textureFormatReadable(He)){At("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!le.textureTypeReadable(ke)){At("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=T.width-H&&G>=0&&G<=T.height-O&&(T.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+Pe),A.readPixels(N,G,H,O,We.convert(He),We.convert(ke),ce))}finally{const Be=b!==null?de.get(b).__webglFramebuffer:null;ne.bindFramebuffer(A.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(T,N,G,H,O,ce,_e,Pe=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=de.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&_e!==void 0&&(Ee=Ee[_e]),Ee)if(N>=0&&N<=T.width-H&&G>=0&&G<=T.height-O){ne.bindFramebuffer(A.FRAMEBUFFER,Ee);const Be=T.textures[Pe],He=Be.format,ke=Be.type;if(!le.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!le.textureTypeReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const tt=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,tt),A.bufferData(A.PIXEL_PACK_BUFFER,ce.byteLength,A.STREAM_READ),T.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+Pe),A.readPixels(N,G,H,O,We.convert(He),We.convert(ke),0);const ft=b!==null?de.get(b).__webglFramebuffer:null;ne.bindFramebuffer(A.FRAMEBUFFER,ft);const Pt=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await om(A,Pt,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,tt),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,ce),A.deleteBuffer(tt),A.deleteSync(Pt),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,N=null,G=0){const H=Math.pow(2,-G),O=Math.floor(T.image.width*H),ce=Math.floor(T.image.height*H),_e=N!==null?N.x:0,Pe=N!==null?N.y:0;Se.setTexture2D(T,0),A.copyTexSubImage2D(A.TEXTURE_2D,G,0,0,_e,Pe,O,ce),ne.unbindTexture()};const gp=A.createFramebuffer(),_p=A.createFramebuffer();this.copyTextureToTexture=function(T,N,G=null,H=null,O=0,ce=null){ce===null&&(O!==0?(lo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ce=O,O=0):ce=0);let _e,Pe,Ee,Be,He,ke,tt,ft,Pt;const Dt=T.isCompressedTexture?T.mipmaps[ce]:T.image;if(G!==null)_e=G.max.x-G.min.x,Pe=G.max.y-G.min.y,Ee=G.isBox3?G.max.z-G.min.z:1,Be=G.min.x,He=G.min.y,ke=G.isBox3?G.min.z:0;else{const In=Math.pow(2,-O);_e=Math.floor(Dt.width*In),Pe=Math.floor(Dt.height*In),T.isDataArrayTexture?Ee=Dt.depth:T.isData3DTexture?Ee=Math.floor(Dt.depth*In):Ee=1,Be=0,He=0,ke=0}H!==null?(tt=H.x,ft=H.y,Pt=H.z):(tt=0,ft=0,Pt=0);const xt=We.convert(N.format),Fe=We.convert(N.type);let Tt;N.isData3DTexture?(Se.setTexture3D(N,0),Tt=A.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Se.setTexture2DArray(N,0),Tt=A.TEXTURE_2D_ARRAY):(Se.setTexture2D(N,0),Tt=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,N.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,N.unpackAlignment);const ct=A.getParameter(A.UNPACK_ROW_LENGTH),En=A.getParameter(A.UNPACK_IMAGE_HEIGHT),Rs=A.getParameter(A.UNPACK_SKIP_PIXELS),Tn=A.getParameter(A.UNPACK_SKIP_ROWS),Tr=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,Dt.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,Dt.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Be),A.pixelStorei(A.UNPACK_SKIP_ROWS,He),A.pixelStorei(A.UNPACK_SKIP_IMAGES,ke);const Ct=T.isDataArrayTexture||T.isData3DTexture,xn=N.isDataArrayTexture||N.isData3DTexture;if(T.isDepthTexture){const In=de.get(T),on=de.get(N),gn=de.get(In.__renderTarget),ic=de.get(on.__renderTarget);ne.bindFramebuffer(A.READ_FRAMEBUFFER,gn.__webglFramebuffer),ne.bindFramebuffer(A.DRAW_FRAMEBUFFER,ic.__webglFramebuffer);for(let Zi=0;Zi<Ee;Zi++)Ct&&(A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,de.get(T).__webglTexture,O,ke+Zi),A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,de.get(N).__webglTexture,ce,Pt+Zi)),A.blitFramebuffer(Be,He,_e,Pe,tt,ft,_e,Pe,A.DEPTH_BUFFER_BIT,A.NEAREST);ne.bindFramebuffer(A.READ_FRAMEBUFFER,null),ne.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(O!==0||T.isRenderTargetTexture||de.has(T)){const In=de.get(T),on=de.get(N);ne.bindFramebuffer(A.READ_FRAMEBUFFER,gp),ne.bindFramebuffer(A.DRAW_FRAMEBUFFER,_p);for(let gn=0;gn<Ee;gn++)Ct?A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,In.__webglTexture,O,ke+gn):A.framebufferTexture2D(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,In.__webglTexture,O),xn?A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,on.__webglTexture,ce,Pt+gn):A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,on.__webglTexture,ce),O!==0?A.blitFramebuffer(Be,He,_e,Pe,tt,ft,_e,Pe,A.COLOR_BUFFER_BIT,A.NEAREST):xn?A.copyTexSubImage3D(Tt,ce,tt,ft,Pt+gn,Be,He,_e,Pe):A.copyTexSubImage2D(Tt,ce,tt,ft,Be,He,_e,Pe);ne.bindFramebuffer(A.READ_FRAMEBUFFER,null),ne.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else xn?T.isDataTexture||T.isData3DTexture?A.texSubImage3D(Tt,ce,tt,ft,Pt,_e,Pe,Ee,xt,Fe,Dt.data):N.isCompressedArrayTexture?A.compressedTexSubImage3D(Tt,ce,tt,ft,Pt,_e,Pe,Ee,xt,Dt.data):A.texSubImage3D(Tt,ce,tt,ft,Pt,_e,Pe,Ee,xt,Fe,Dt):T.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,ce,tt,ft,_e,Pe,xt,Fe,Dt.data):T.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,ce,tt,ft,Dt.width,Dt.height,xt,Dt.data):A.texSubImage2D(A.TEXTURE_2D,ce,tt,ft,_e,Pe,xt,Fe,Dt);A.pixelStorei(A.UNPACK_ROW_LENGTH,ct),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,En),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Rs),A.pixelStorei(A.UNPACK_SKIP_ROWS,Tn),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Tr),ce===0&&N.generateMipmaps&&A.generateMipmap(Tt),ne.unbindTexture()},this.initRenderTarget=function(T){de.get(T).__webglFramebuffer===void 0&&Se.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Se.setTextureCube(T,0):T.isData3DTexture?Se.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Se.setTexture2DArray(T,0):Se.setTexture2D(T,0),ne.unbindTexture()},this.resetState=function(){U=0,S=0,b=null,ne.reset(),L.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}}function Ga(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new rn;let l=0;for(let h=0;h<n.length;++h){const u=n[h];let f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(t){let h=0;const u=[];for(let f=0;f<n.length;++f){const d=n[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=n[f].attributes.position.count}c.setIndex(u)}for(const h in r){const u=xf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let _=0;_<o[h].length;++_)d.push(o[h][_][f]);const g=xf(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function xf(n){let e,t,i,s=-1,r=0;for(let l=0;l<n.length;++l){const h=n[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}const o=new e(r),a=new fn(o,t,i);let c=0;for(let l=0;l<n.length;++l){const h=n[l];if(h.isInterleavedBufferAttribute){const u=c/t;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<t;g++){const _=h.getComponent(f,g);a.setComponent(f+u,g,_)}}else o.set(h.array,c);c+=h.count*t}return s!==void 0&&(a.gpuType=s),a}const ar=1/60,sr=44,jt={radius:.36,height:1.8,crouch:1.15,eye:.17,step:.55,airStep:.34},Ut={gravity:25,jump:8.6,walk:8.6,sprint:11.4,crouch:4.4,aim:6.2,accel:12,airAccel:14,airCap:1.15,friction:6.2,stopSpeed:3.2,slideTime:.8,slideBoost:4.2,slideFriction:.7,slideMin:6.6,slideCooldown:.45,slideCap:17,maxSpeed:20},ci=[{id:"ar15",name:"AR-15 CARBINE",caliber:"5.56",mag:30,reserve:120,interval:.1,auto:!0,reload:2.1,damage:{head:68,body:27,legs:21},range:160,spread:{hip:.026,ads:.0012,move:.0024,air:.055},bloom:.0055,bloomMax:.028,bloomRecover:.09,kick:.0105,adsZoom:1.45,adsSens:.62},{id:"pistol",name:"P-11 SIDEARM",caliber:"9MM",mag:12,reserve:48,interval:.15,auto:!1,reload:1.45,damage:{head:58,body:24,legs:18},range:100,spread:{hip:.018,ads:.0025,move:.0016,air:.04},bloom:.009,bloomMax:.03,bloomRecover:.12,kick:.017,adsZoom:1.2,adsSens:.8},{id:"knife",name:"KX-3 KNIFE",caliber:"MELEE",melee:!0,mag:0,reserve:0,interval:.55,auto:!0,reload:0,damage:{head:75,body:55,legs:45},range:2.1,spread:{hip:0,ads:0,move:0,air:0},bloom:0,bloomMax:0,bloomRecover:1,kick:0,adsZoom:1,adsSens:1},{id:"famas",name:"FAMAS BULLPUP",caliber:"5.56",mag:25,reserve:125,interval:.066,auto:!0,reload:2.4,damage:{head:52,body:21,legs:16},range:130,spread:{hip:.024,ads:.0022,move:.0022,air:.055},bloom:.0052,bloomMax:.034,bloomRecover:.09,kick:.0088,adsZoom:1.35,adsSens:.66},{id:"ak47",name:"AK-47 RIFLE",caliber:"7.62",mag:30,reserve:90,interval:.115,auto:!0,reload:2.4,damage:{head:90,body:34,legs:26},range:160,spread:{hip:.031,ads:.0026,move:.003,air:.06},bloom:.0085,bloomMax:.04,bloomRecover:.085,kick:.0165,adsZoom:1.35,adsSens:.66},{id:"shotgun",name:"M870 SHOTGUN",caliber:"12 gauge",mag:6,reserve:30,interval:.85,auto:!1,reload:.5,shells:!0,pellets:9,falloff:[5,20,.22],damage:{head:22,body:16,legs:12},range:45,spread:{hip:.052,ads:.038,move:.0012,air:.02},bloom:0,bloomMax:0,bloomRecover:1,kick:.045,adsZoom:1.15,adsSens:.82},{id:"sniper",name:"M24 SNIPER",caliber:"7.62",mag:5,reserve:25,interval:1.25,auto:!1,reload:2.9,scope:!0,damage:{head:260,body:118,legs:78},range:200,spread:{hip:.075,ads:2e-4,move:.004,air:.09},bloom:0,bloomMax:0,bloomRecover:1,kick:.05,adsZoom:4,adsSens:.24}],vo=3,Aa=[0,3,4,5,6],Hd=n=>Aa.includes(n)?n:0,Ha=(n,e=n.weapon)=>e===0?n.primary||0:e,Kn=(n,e=n.weapon)=>ci[Ha(n,e)]||ci[0],zc=.22,_t=(n,e,t)=>Math.max(e,Math.min(t,n)),_r=[],vs=[],Wd=[],T1=[],jl=[],C1={n:"s",s:"n",e:"w",w:"e"};function Bi(n,e,t,i,s,r,o="block"){const a={x:n,y:e,z:t,w:i,h:s,d:r,kind:o,id:_r.length};return _r.push(a),a}const vn=(n,e,t,i,s,r,o=0)=>Bi(n,o+s/2,e,t,s,i,r),w1=n=>{n(1),n(-1)};function Xd(n,e,t,i,s,r,o=.9,a=.3){const c={n:{axis:"x",fixed:e-i/2+a/2,from:n-t/2,to:n+t/2,center:n},s:{axis:"x",fixed:e+i/2-a/2,from:n-t/2,to:n+t/2,center:n},w:{axis:"z",fixed:n-t/2+a/2,from:e-i/2+a,to:e+i/2-a,center:e},e:{axis:"z",fixed:n+t/2-a/2,from:e-i/2+a,to:e+i/2-a,center:e}};for(const[l,h]of Object.entries(c)){const u=r.filter(g=>g.side===l).map(g=>[h.center+g.offset-g.width/2,h.center+g.offset+g.width/2]).sort((g,_)=>g[0]-_[0]);let f=h.from;const d=(g,_)=>{_-g<.05||(h.axis==="x"?Bi((g+_)/2,s+o/2,h.fixed,_-g,o,a,"parapet"):Bi(h.fixed,s+o/2,(g+_)/2,a,o,_-g,"parapet"))};for(const[g,_]of u)d(f,g),f=_;d(f,h.to)}}const Zl=(n,e)=>e.map(t=>n>0?t:{...t,side:C1[t.side],offset:-t.offset});function gf(n,e,t,i,s,r,{doors:o=[],gaps:a=[],t:c=.6,parapet:l=.9}={}){e*=n,t*=n,o=Zl(n,o),a=Zl(n,a);const h={n:{axis:"x",fixed:t-s/2+c/2,from:e-i/2,to:e+i/2,center:e},s:{axis:"x",fixed:t+s/2-c/2,from:e-i/2,to:e+i/2,center:e},w:{axis:"z",fixed:e-i/2+c/2,from:t-s/2+c,to:t+s/2-c,center:t},e:{axis:"z",fixed:e+i/2-c/2,from:t-s/2+c,to:t+s/2-c,center:t}};for(const[u,f]of Object.entries(h)){const d=o.filter(x=>x.side===u).map(x=>({a:f.center+x.offset-x.width/2,b:f.center+x.offset+x.width/2,h:x.height||2.7})).sort((x,m)=>x.a-m.a),g=(x,m,M,p)=>{m-x<.02||p-M<.02||(f.axis==="x"?Bi((x+m)/2,(M+p)/2,f.fixed,m-x,p-M,c,M>0?"lintel":"wall"):Bi(f.fixed,(M+p)/2,(x+m)/2,c,p-M,m-x,M>0?"lintel":"wall"))};let _=f.from;for(const x of d)g(_,x.a,0,r),g(x.a,x.b,x.h,r),_=x.b;g(_,f.to,0,r)}Bi(e,r+.2,t,i,.4,s,"roof"),l&&Xd(e,t,i,s,r+.4,a,l)}function A1(n,e,t,i,s,r,o=[]){e*=n,t*=n,vn(e,t,i,s,r,"block"),Xd(e,t,i,s,r,Zl(n,o))}function R1(n,e,t,i,s,r,o,a=.4,c=.6){for(let l=0;l<o;l++){const h=(l+1)*a;vn(n*(e+i*(l+.5)*c),n*(t+s*(l+.5)*c),c,r,h,"stair")}}function P1(n,e,t,i,s,r,o,a){vs.push({x:n*e,z:n*t,w:i,d:s,h:r,axis:o,sign:a*n})}const It=(n,e,t,i=1.3,s=0)=>vn(n*e,n*t,i,i,i,"crate",s),js=(n,e,t,i,s)=>vn(n*e,n*t,i,s,1.1,"barrier"),Bc=(n,e,t,i,s=0)=>vn(n*e,n*t,i==="x"?6.1:2.5,i==="x"?2.5:6.1,2.6,"container",s),Or=(n,e,t)=>vn(n*e,n*t,.75,.75,1.05,"barrel"),Zs=(n,e,t,i)=>Wd.push([n*e,t,n*i]),D1=(n,e,t)=>T1.push([n*e,n*t]),qr=(n,e,t,i)=>jl.push({id:jl.length,x:n*e,y:t,z:n*i});for(const n of[-45,45])vn(0,n,92,2,9,"perimeter");for(const n of[-45,45])vn(n,0,2,88,9,"perimeter");vn(0,0,7.8,2.5,2.6,"container",2.6);qr(1,0,0,0);w1(n=>{gf(n,-30,-34,20,14,5.2,{doors:[{side:"s",offset:6,width:2.8},{side:"e",offset:2.2,width:2.8},{side:"w",offset:3,width:2.2},{side:"n",offset:-4,width:2.2}],gaps:[{side:"s",offset:-1.2,width:2.6},{side:"e",offset:-2,width:2.8}]}),R1(n,-39,-25.8,1,0,2.4,14),It(n,-36.6,-38.6,1.4),It(n,-35.1,-38.9,1.2),It(n,-36.6,-38.6,1,1.4),vn(n*-28.5,n*-36.5,4,.6,1.1,"barrier"),It(n,-23.6,-38.4,1.3),It(n,-26,-30.2,1.2),Or(n,-38.8,-29.2),Or(n,-38,-28.6),A1(n,31,-34,12,14,5.6,[{side:"s",offset:0,width:4.6},{side:"w",offset:-2,width:2.8}]),P1(n,31,-19,4.4,16,5.6,"z",-1),vn(n*33.6,n*-38.6,2.4,1.8,1.2,"metal",5.6),vn(n*27.4,n*-39.4,1.4,1.2,.8,"metal",5.6),Bi(n*2.5,5.45,n*-36,45,.3,2.6,"catwalk");for(const e of[-37.25,-34.75])Bi(n*2.5,6.05,n*e,45,.9,.1,"rail");for(const e of[-9,2.5,14])vn(n*e,n*-36,.5,.5,5.3,"steel");vn(n*-4,n*-39.5,8,4,2.8,"block"),It(n,1.2,-38.6,1.3),Bc(n,12,-41.5,"x"),js(n,-10,-30,4,.7),js(n,16,-30,.7,4),It(n,8,-31,1.4),It(n,9.4,-30.6,1.1),gf(n,-12,-16,9,8,3.2,{doors:[{side:"s",offset:1.5,width:2.2},{side:"e",offset:0,width:2.2},{side:"n",offset:-2,width:2.2}],gaps:[{side:"w",offset:2,width:2.4}],parapet:.6}),It(n,-17.4,-12.8,1.2),It(n,-17.4,-14,1.2),It(n,-17.4,-14,1.2,1.2),It(n,-10,-18.2,1.2),Bc(n,-33,-12,"z"),It(n,-36.6,-6,1.4),It(n,-36.6,-4.6,1.2),js(n,-27,-6,.7,4),Or(n,-40,-14),Or(n,-40.7,-15),js(n,-6,-8,3.5,.7),It(n,-7,-11,1.3),js(n,3,-17,4,.7),Bc(n,-2.6,0,"z"),It(n,-5.1,2.4,1.2),It(n,-2.6,-2,1.2,2.6),It(n,24,-16,1.4),It(n,22.7,-16.3,1.1),js(n,38,-18,.7,4),It(n,40.5,-33,1.4),It(n,41.85,-31.8,1.2),Or(n,39,-38.5),qr(n,-33,0,-31),qr(n,29,5.6,-31),qr(n,6,0,-33),qr(n,-39,0,-10),Zs(n,-30,0,-33),Zs(n,-42,0,-21),Zs(n,31,5.6,-34),Zs(n,0,0,-31),Zs(n,-12,0,-15.5),Zs(n,22,0,-6);for(const[e,t]of[[-30,-33],[-42,-21],[0,-31],[-12,-15.5],[22,-6],[-20,-22],[0,-12],[-20,0],[-38,0],[38,-24],[-24,-26],[12,-24],[-42,-42],[40,-42],[8,-8],[-30,-12],[28,-2]])D1(n,e,t)});const Oi=4,pa=new Map;let Vc=0;const qd=(n,e)=>(n+64)*256+(e+64);for(const n of _r)for(let e=Math.floor((n.x-n.w/2)/Oi);e<=Math.floor((n.x+n.w/2)/Oi);e++)for(let t=Math.floor((n.z-n.d/2)/Oi);t<=Math.floor((n.z+n.d/2)/Oi);t++){const i=qd(e,t);pa.has(i)||pa.set(i,[]),pa.get(i).push(n)}const L1=[];function yo(n,e,t,i=L1){Vc++,i.length=0;for(let s=Math.floor((n-t)/Oi);s<=Math.floor((n+t)/Oi);s++)for(let r=Math.floor((e-t)/Oi);r<=Math.floor((e+t)/Oi);r++){const o=pa.get(qd(s,r));if(o)for(const a of o)a._s!==Vc&&(a._s=Vc,i.push(a))}return i}function Wa(n,e,t){const i=n.axis==="z"?t-n.z:e-n.x,s=n.axis==="z"?e-n.x:t-n.z;return Math.abs(s)>n.w/2||Math.abs(i)>n.d/2?null:n.h*(i/n.d*n.sign+.5)}const $d=n=>n.axis==="z"?[n.w/2,n.d/2]:[n.d/2,n.w/2];function Yd(n,e,t,i){let s=Math.abs(n)<46&&Math.abs(e)<46?0:-1/0;for(const r of yo(n,e,t+.1)){const o=r.y+r.h/2;o>i||o<=s||Math.abs(n-r.x)<r.w/2+t*.7&&Math.abs(e-r.z)<r.d/2+t*.7&&(s=o)}for(const r of vs){const[o,a]=$d(r),c=Wa(r,_t(n,r.x-o,r.x+o),_t(e,r.z-a,r.z+a));c!==null&&Math.abs(n-r.x)<o+t*.5&&Math.abs(e-r.z)<a+t*.5&&c<=i&&c>s&&(s=c)}return s}function I1(n,e){for(const t of yo(n.x,n.z,jt.radius)){const i=t.y-t.h/2;if(!(i<n.y+.05||i>n.y+e)&&Math.abs(n.x-t.x)<t.w/2+jt.radius&&Math.abs(n.z-t.z)<t.d/2+jt.radius)return!0}return!1}function _f(n,e,t,i,s,r){const o=_t(n.x,e,t),a=_t(n.z,i,s);let c=n.x-o,l=n.z-a;const h=c*c+l*l;if(h>=r*r)return;let u,f,d;if(h>1e-10){const _=Math.sqrt(h);u=c/_,f=l/_,d=r-_}else{const _=[[n.x-e,-1,0],[t-n.x,1,0],[n.z-i,0,-1],[s-n.z,0,1]].sort((x,m)=>x[0]-m[0]);d=_[0][0]+r,u=_[0][1],f=_[0][2]}n.x+=u*d,n.z+=f*d;const g=n.vx*u+n.vz*f;g<0&&(n.vx-=g*u,n.vz-=g*f)}function U1(n,e,t,i){const s=jt.radius,r=Math.max(1,Math.ceil(Math.max(Math.abs(n.vx),Math.abs(n.vz),Math.abs(n.vy))*e/.2)),o=e/r;let a=!1;for(let c=0;c<r;c++){const l=n.ground,h=l?jt.step:n.vy<2?jt.airStep:.02;n.x+=n.vx*o,n.z+=n.vz*o;for(let f=0;f<2;f++){for(const d of yo(n.x,n.z,s+.2)){const g=d.y+d.h/2,_=d.y-d.h/2;g<=n.y+h||_>=n.y+n.height-.02||_f(n,d.x-d.w/2,d.x+d.w/2,d.z-d.d/2,d.z+d.d/2,s)}for(const d of vs){const[g,_]=$d(d),x=_t(n.x,d.x-g,d.x+g),m=_t(n.z,d.z-_,d.z+_),M=Wa(d,x,m);M===null||M<=n.y+h||_f(n,d.x-g,d.x+g,d.z-_,d.z+_,s)}}n.x=_t(n.x,-sr+s,sr-s),n.z=_t(n.z,-sr+s,sr-s);let u=n.y+n.vy*o;if(n.vy<=0){const f=Yd(n.x,n.z,s,n.y+h);l&&!i&&f>=n.y-.62&&(u=Math.max(u,f)),u<=f?(l||(a=!0),u=f,n.vy=0,n.ground=!0):n.ground=!1}else{n.ground=!1;for(const f of yo(n.x,n.z,s)){const d=f.y-f.h/2;d<n.y+n.height-.05||d>u+n.height||Math.abs(n.x-f.x)<f.w/2+s*.8&&Math.abs(n.z-f.z)<f.d/2+s*.8&&(u=d-n.height,n.vy=0)}}n.y=u}return a}function vf(n,e,t,i,s,r){const o=i-(n.vx*e+n.vz*t);if(o<=0)return;const a=Math.min(s*i*r,o);n.vx+=a*e,n.vz+=a*t}function N1(n,e,t,i,s){if(!i)return;const o=Math.min(i,Ut.airCap)-(n.vx*e+n.vz*t);if(o<=0)return;const a=Math.min(Ut.airAccel*i*s,o);n.vx+=a*e,n.vz+=a*t}function yf(n,e,t){const i=Math.hypot(n.vx,n.vz);if(i<.01){n.vx=n.vz=0;return}const s=Math.max(i,Ut.stopSpeed)*e*t,r=Math.max(0,i-s)/i;n.vx*=r,n.vz*=r}function Kl(n){n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}function k1(n,e){return{x:-Math.sin(n)*Math.cos(e),y:Math.sin(e),z:-Math.cos(n)*Math.cos(e)}}const bf=n=>({x:n.x,y:n.y+n.height-jt.eye,z:n.z});function jd(n){const e=Kn(n),t=Math.hypot(n.vx,n.vz);let i=n.aiming?e.spread.ads:e.spread.hip;return i+=t*e.spread.move*(n.aiming?.35:1),n.ground||(i+=e.spread.air),i+=n.bloom*(n.aiming?.3:1),n.crouched&&n.ground&&(i*=.75),i}const O1=n=>n.yaw+(n.recoilYaw||0),F1=n=>_t(n.pitch+(n.recoil||0),-1.5,1.5);function Gc(n,e=0){const t=O1(n),i=F1(n),s=k1(t,i);if(Kn(n).melee)return s;const r={x:Math.cos(t),y:0,z:-Math.sin(t)},o={x:r.y*s.z-r.z*s.y,y:r.z*s.x-r.x*s.z,z:r.x*s.y-r.y*s.x},a=jd(n),c=Kl(n.seed*7919+n.shots*2+e*7907)*Math.PI*2,l=Math.sqrt(Kl(n.seed*7919+n.shots*2+1+e*7907))*a,h={x:s.x+(r.x*Math.cos(c)+o.x*Math.sin(c))*l,y:s.y+(r.y*Math.cos(c)+o.y*Math.sin(c))*l,z:s.z+(r.z*Math.cos(c)+o.z*Math.sin(c))*l},u=Math.hypot(h.x,h.y,h.z);return{x:h.x/u,y:h.y/u,z:h.z/u}}function z1(n,e,t,i=jt.radius){if(Math.abs(n)>sr-i||Math.abs(t)>sr-i)return!1;for(const s of yo(n,t,i+.1))if(!(s.y+s.h/2<=e+.05||s.y-s.h/2>=e+jt.height)&&Math.abs(n-s.x)<s.w/2+i&&Math.abs(t-s.z)<s.d/2+i)return!1;for(const s of vs){const r=Wa(s,n,t);if(r!==null&&r>e+jt.step)return!1}return Yd(n,t,i,e+jt.step)>=e-.05}function Sf(n,e,t=ar,i=!1){const s={fired:!1,jumped:!1,landed:!1,impact:0,reloadStart:!1,reloaded:!1,swapped:!1,empty:!1,slid:!1};if(Number.isFinite(e.yaw)&&(n.yaw=e.yaw),Number.isFinite(e.pitch)&&(n.pitch=_t(e.pitch,-1.5,1.5)),n.hp<=0)return s;i&&(e={yaw:n.yaw,pitch:n.pitch});const r=n.ground,o=(e.w?1:0)-(e.s?1:0),a=(e.d?1:0)-(e.a?1:0),c=Math.hypot(n.vx,n.vz);if(n.slideCd=Math.max(0,n.slideCd-t),e.crouch&&!n.crouchHeld&&n.ground&&c>Ut.slideMin&&n.slideCd<=0){n.slide=Ut.slideTime,n.slideCd=Ut.slideTime+Ut.slideCooldown;const S=Math.min(Ut.slideBoost,Ut.slideCap-c);S>0&&(n.vx+=n.vx/c*S,n.vz+=n.vz/c*S),s.slid=!0}n.crouchHeld=!!e.crouch,n.slide>0&&(n.slide-=t,e.crouch||(n.slide=0)),n.slide=Math.max(0,n.slide);const l=e.crouch||n.slide>0?jt.crouch:jt.height;l>n.height&&I1(n,l)||(n.height=l),n.crouched=n.height<1.5;const h=Math.sin(n.yaw),u=Math.cos(n.yaw);let f=a*u-o*h,d=-a*h-o*u;const g=Math.hypot(f,d);g>0&&(f/=g,d/=g),n.sprinting=!!e.sprint&&o>0&&!n.crouched&&!e.aim&&!e.fire&&n.slide<=0&&n.reload<=0;const _=g?n.crouched?Ut.crouch:n.sprinting?Ut.sprint:e.aim?Ut.aim:Ut.walk:0;n.jumpBuffer=Math.max(0,(n.jumpBuffer||0)-t),e.jump&&!n.ground&&(n.jumpBuffer=.12);const x=e.jump||n.jumpBuffer>0;n.ground&&(x?(n.jumpBuffer=0,n.vy=Ut.jump,n.ground=!1,s.jumped=!0,n.slide=0):n.slide>0?(yf(n,Ut.slideFriction,t),vf(n,f,d,_*.3,3,t)):(yf(n,Ut.friction,t),vf(n,f,d,_,Ut.accel,t))),n.ground||N1(n,f,d,_||0,t);const m=Math.hypot(n.vx,n.vz);m>Ut.maxSpeed&&(n.vx*=Ut.maxSpeed/m,n.vz*=Ut.maxSpeed/m);const M=n.vy;n.vy-=Ut.gravity*t,U1(n,t,r,s.jumped)&&(s.landed=!0,s.impact=-M),n.cooldown=Math.max(0,n.cooldown-t),n.swap=Math.max(0,n.swap-t);const p=Number.isInteger(e.slot)&&e.slot>=0&&e.slot<vo?e.slot:0;p!==n.weapon&&(n.weapon=p,n.swap=p===2?.25:.42,n.reload=0,s.swapped=!0);const v=Kn(n),C=n.weapon;if(n.bloom=Math.max(0,n.bloom-t*v.bloomRecover),n.cooldown<=0){const S=Math.exp(-6.5*t);n.recoil=(n.recoil||0)*S,n.recoilYaw=(n.recoilYaw||0)*S}if(v.melee){n.reload=0,n.aiming=!1;const S=e.fire&&n.cooldown<=0&&n.swap<=0;return n.fireHeld=!!e.fire,S&&(n.cooldown=v.interval,s.fired=!0,s.melee=!0,s.origin=bf(n),s.dir=Gc(n)),s}if(v.shells&&n.reload>0&&e.fire&&!n.fireHeld&&n.ammo[C]>0&&(n.reload=0),n.reload>0){if(n.reload-=t,n.reload<=0){n.reload=0;const S=Math.min(v.shells?1:v.mag,v.mag-n.ammo[C],n.reserve[C]);n.ammo[C]+=S,n.reserve[C]-=S,s.reloaded=!0,n.ammo[C]=_t(n.ammo[C],0,v.mag),n.reserve[C]=Math.max(0,n.reserve[C]),v.shells&&n.ammo[C]<v.mag&&n.reserve[C]>0&&(n.reload=v.reload,s.reloadStart=!0)}}else(e.reload||n.ammo[C]===0&&n.cooldown<=0)&&n.ammo[C]<v.mag&&n.reserve[C]>0&&n.swap<=0&&(n.reload=v.reload,s.reloadStart=!0);const E=!!v.scope&&n.cooldown>.2&&n.cooldown<v.interval-.18;n.aiming=!!e.aim&&n.reload<=0&&n.swap<=0&&!n.sprinting&&!E;const P=e.fire&&(v.auto||!n.fireHeld),U=e.fire&&!n.fireHeld;if(n.fireHeld=!!e.fire,P&&n.cooldown<=0&&n.reload<=0&&n.swap<=0)if(n.ammo[C]>0){n.ammo[C]--,n.cooldown=v.interval,n.shots++,s.fired=!0,s.origin=bf(n),s.dir=Gc(n),s.dirs=[s.dir];for(let S=1;S<(v.pellets||1);S++)s.dirs.push(Gc(n,S));n.bloom=Math.min(v.bloomMax,n.bloom+v.bloom),n.recoil=Math.min(zc,(n.recoil||0)+v.kick*(n.aiming?.6:1)),n.recoilYaw=_t((n.recoilYaw||0)+(Kl(n.seed*31+n.shots*7+3)-.5)*v.kick*.7,-zc/2,zc/2)}else n.reserve[C]>0?(n.reload=v.reload,s.reloadStart=!0):U&&(s.empty=!0);return s}function Zd(n,e,t,i,s,r,o,a,c){let l=0,h=c,u=-1;const f=[t,i,s],d=[r,o,a],g=[n.x,n.y,n.z],_=[e.x,e.y,e.z];for(let x=0;x<3;x++){if(Math.abs(_[x])<1e-9){if(g[x]<f[x]||g[x]>d[x])return null;continue}let m=(f[x]-g[x])/_[x],M=(d[x]-g[x])/_[x];if(m>M&&([m,M]=[M,m]),m>l&&(l=m,u=x),M<h&&(h=M),l>h)return null}return{t:l,axis:u}}function B1(n,e,t=160){let i=t,s=null;if(e.y<-1e-6){const r=-n.y/e.y;r>0&&r<i&&(i=r,s={x:0,y:1,z:0})}for(const r of _r){const o=Zd(n,e,r.x-r.w/2,r.y-r.h/2,r.z-r.d/2,r.x+r.w/2,r.y+r.h/2,r.z+r.d/2,i);if(o&&o.t<i&&o.t>0){i=o.t;const a=[e.x,e.y,e.z][o.axis];s={x:0,y:0,z:0},s["xyz"[o.axis]]=a>0?-1:1}}for(const r of vs){const o=r.h/r.d*r.sign,a=e.y-o*e[r.axis];if(Math.abs(a)<1e-7)continue;const c=(r.h*.5+o*(n[r.axis]-r[r.axis])-n.y)/a;if(c>0&&c<i&&Wa(r,n.x+e.x*c,n.z+e.z*c)!==null){i=c;const l={x:0,y:1,z:0};l[r.axis]=-o;const h=Math.hypot(l.x,l.y,l.z);s={x:l.x/h,y:l.y/h,z:l.z/h}}}return{t:i,normal:s}}function V1(n){const e=n.height/jt.height;return[{part:"head",minY:n.y+1.42*e,maxY:n.y+1.84*e,r:.19},{part:"body",minY:n.y+.82*e,maxY:n.y+1.42*e,r:.31},{part:"legs",minY:n.y,maxY:n.y+.82*e,r:.25}]}function G1(n,e,t,i){let s=t,r=null,o=null;for(const a of i)for(const c of V1(a)){const l=Zd(n,e,a.x-c.r,c.minY,a.z-c.r,a.x+c.r,c.maxY,a.z+c.r,s);l&&l.t<s&&(s=l.t,r=a,o=c.part)}return{t:s,target:r,part:o}}function Sn(n=256){const e=document.createElement("canvas");return e.width=e.height=n,[e,e.getContext("2d")]}function Yi(n,e,t,i=.08,s=1){let r=s;const o=()=>(r=r*16807%2147483647)/2147483647;for(let a=0;a<t;a++){const c=o()>.5?255:0;n.fillStyle=`rgba(${c},${c},${c},${o()*i})`;const l=1+o()*3;n.fillRect(o()*e,o()*e,l,l)}}function mn(n,e=!0,t=8){const i=new Oa(n);return i.colorSpace=qt,e&&(i.wrapS=i.wrapT=so),i.anisotropy=t,i.generateMipmaps=!0,i.minFilter=Ni,i}const Hc=new Map,Mn=(n,e)=>(Hc.has(n)||Hc.set(n,e()),Hc.get(n)),H1=()=>Mn("floor",()=>{const[n,e]=Sn(256);e.fillStyle="#9aa1a8",e.fillRect(0,0,256,256),Yi(e,256,2600,.05,7);for(const[t,i]of[[0,0],[128,0],[0,128],[128,128]]){const s=e.createLinearGradient(t,i,t+128,i+128);s.addColorStop(0,"#ffffff10"),s.addColorStop(1,"#00000010"),e.fillStyle=s,e.fillRect(t+3,i+3,122,122)}e.fillStyle="#6f777f";for(const t of[0,128])e.fillRect(t,0,4,256),e.fillRect(0,t,256,4);e.fillStyle="#b4bac0";for(const t of[4,132])e.fillRect(t,0,1,256),e.fillRect(0,t,256,1);return mn(n)}),W1=()=>Mn("concrete",()=>{const[n,e]=Sn(256);return e.fillStyle="#eceae4",e.fillRect(0,0,256,256),Yi(e,256,1400,.025,3),e.fillStyle="#d3d0c8",e.fillRect(0,0,256,2),e.fillRect(0,0,2,256),e.fillRect(128,0,1,256),mn(n)}),X1=()=>Mn("red",()=>{const[n,e]=Sn(128);return e.fillStyle="#6f2a2f",e.fillRect(0,0,128,128),Yi(e,128,500,.025,11),e.fillStyle="#6a252a",e.fillRect(0,0,128,2),mn(n)}),q1=()=>Mn("container",()=>{const[n,e]=Sn(128);for(let t=0;t<4;t++){const i=e.createLinearGradient(t*32,0,t*32+32,0);i.addColorStop(0,"#5d2025"),i.addColorStop(.3,"#8b3439"),i.addColorStop(.55,"#97393f"),i.addColorStop(.8,"#6f272c"),i.addColorStop(1,"#5d2025"),e.fillStyle=i,e.fillRect(t*32,0,32,128)}return Yi(e,128,600,.05,5),mn(n)}),$1=()=>Mn("crate",()=>{const[n,e]=Sn(256);for(let t=0;t<6;t++)e.fillStyle=["#a77c4d","#9c7143","#ad8253","#a17647","#987040","#a87d4e"][t],e.fillRect(0,t*43,256,43),e.fillStyle="#6e4e2c",e.fillRect(0,t*43,256,2);Yi(e,256,1800,.06,9),e.strokeStyle="#6a4a28",e.lineWidth=26,e.strokeRect(13,13,230,230),e.strokeStyle="#8b6439",e.lineWidth=18,e.strokeRect(13,13,230,230),e.save(),e.beginPath(),e.rect(26,26,204,204),e.clip(),e.strokeStyle="#6a4a28",e.lineWidth=24,e.beginPath(),e.moveTo(20,236),e.lineTo(236,20),e.stroke(),e.strokeStyle="#8b6439",e.lineWidth=16,e.stroke(),e.restore(),e.fillStyle="#3d3a36";for(const[t,i]of[[13,13],[243,13],[13,243],[243,243]])e.fillRect(t-5,i-5,10,10);return mn(n,!1)}),Y1=()=>Mn("grating",()=>{const[n,e]=Sn(128);e.fillStyle="#4b555c",e.fillRect(0,0,128,128),e.fillStyle="#2b3237";for(let t=0;t<8;t++)for(let i=0;i<8;i++)e.fillRect(t*16+3,i*16+3,10,10);return mn(n)}),j1=()=>Mn("roof",()=>{const[n,e]=Sn(256);e.fillStyle="#b9bcbc",e.fillRect(0,0,256,256),Yi(e,256,3500,.06,21),e.fillStyle="#9fa3a4";for(const t of[0,128])e.fillRect(t,0,3,256),e.fillRect(0,t,256,3);return mn(n)}),Z1=()=>Mn("stair",()=>{const[n,e]=Sn(128);return e.fillStyle="#c8c8c2",e.fillRect(0,0,128,128),Yi(e,128,1e3,.05,31),e.fillStyle="#a9a9a3",e.fillRect(0,0,128,3),e.fillRect(0,64,128,3),mn(n)}),K1=()=>Mn("ramp",()=>{const[n,e]=Sn(128);e.fillStyle="#b6b9b8",e.fillRect(0,0,128,128),Yi(e,128,1e3,.05,41),e.fillStyle="#8e9393";for(let t=0;t<4;t++)e.fillRect(0,t*32,128,6);return mn(n)}),J1=()=>Mn("skyline",()=>{const[n,e]=Sn(256);e.fillStyle="#e4e6e6",e.fillRect(0,0,256,256);for(let t=0;t<4;t++)for(let i=0;i<4;i++)e.fillStyle=(t+i)%3?"#93a9b8":"#7d95a6",e.fillRect(t*64+14,i*64+18,36,26),e.fillStyle="#cfd3d4",e.fillRect(t*64+14,i*64+44,36,4);return mn(n)}),Q1=()=>Mn("window",()=>{const[n,e]=Sn(128),t=e.createLinearGradient(0,0,128,128);return t.addColorStop(0,"#a4c4d8"),t.addColorStop(.5,"#6f8fa6"),t.addColorStop(1,"#5b7487"),e.fillStyle="#c9cfd1",e.fillRect(0,0,128,128),e.fillStyle=t,e.fillRect(8,8,112,112),e.fillStyle="#c9cfd1",e.fillRect(62,8,4,112),e.fillRect(8,62,112,4),e.fillStyle="#ffffff30",e.beginPath(),e.moveTo(14,56),e.lineTo(50,14),e.lineTo(60,14),e.lineTo(24,56),e.fill(),mn(n,!1)});function eb(n,{color:e="#2a3640",size:t=120,font:i="900",width:s=512,height:r=160,bg:o=null}={}){const a=document.createElement("canvas");a.width=s,a.height=r;const c=a.getContext("2d");return o&&(c.fillStyle=o,c.fillRect(0,0,s,r)),c.fillStyle=e,c.font=`${i} ${t}px "Barlow Condensed", "Arial Narrow", sans-serif`,c.textAlign="center",c.textBaseline="middle",c.fillText(n,s/2,r/2+t*.04,s*.94),mn(a,!1)}const Xa=()=>Mn("glow",()=>{const[n,e]=Sn(128),t=e.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,"#ffffffff"),t.addColorStop(.25,"#fff2c0ee"),t.addColorStop(.55,"#ffb24a66"),t.addColorStop(1,"#ff800000"),e.fillStyle=t,e.fillRect(0,0,128,128),mn(n,!1,1)}),tb=()=>Mn("flash",()=>{const[n,e]=Sn(256);e.translate(128,128);for(let i=0;i<6;i++){e.rotate(Math.PI/3+i%2*.2);const s=e.createLinearGradient(0,0,124,0);s.addColorStop(0,"#fffbe8"),s.addColorStop(.35,"#ffd27a"),s.addColorStop(1,"#ff8a2000"),e.fillStyle=s,e.beginPath(),e.moveTo(0,-12+i%2*5),e.lineTo(i%2?90:124,0),e.lineTo(0,12-i%2*5),e.fill()}const t=e.createRadialGradient(0,0,0,0,0,60);return t.addColorStop(0,"#ffffff"),t.addColorStop(.4,"#ffe39aaa"),t.addColorStop(1,"#ffa03000"),e.fillStyle=t,e.beginPath(),e.arc(0,0,60,0,Math.PI*2),e.fill(),mn(n,!1,1)}),nb=()=>Mn("decal",()=>{const[n,e]=Sn(64),t=e.createRadialGradient(32,32,0,32,32,30);return t.addColorStop(0,"#0b0b0bff"),t.addColorStop(.35,"#1d1d1dee"),t.addColorStop(.6,"#33333355"),t.addColorStop(1,"#33333300"),e.fillStyle=t,e.fillRect(0,0,64,64),mn(n,!1,1)}),ib={perimeter:2.6,wall:2,block:2.2};function fs(n,e){const t=n.attributes.position,i=n.attributes.normal,s=n.attributes.uv;for(let r=0;r<t.count;r++){const o=Math.abs(i.getX(r)),a=Math.abs(i.getY(r)),c=Math.abs(i.getZ(r));let l,h;o>=a&&o>=c?(l=t.getZ(r),h=t.getY(r)):a>=c?(l=t.getX(r),h=t.getZ(r)):(l=t.getX(r),h=t.getY(r)),s.setXY(r,l/e,h/e)}return s.needsUpdate=!0,n}class sb{constructor(){this.map=new Map}add(e,t){this.map.has(e)||this.map.set(e,[]),this.map.get(e).push(t)}box(e,t,i,s,r,o,a,c=0){if(r<=0||o<=0||a<=0)return;const l=new Lt(r,o,a).translate(t,i,s);this.add(e,c?fs(l,c):l)}build(e,{cast:t=!0,receive:i=!0}={}){for(const[s,r]of this.map){const o=Ga(r.map(c=>c.index?c.toNonIndexed():c),!1);for(const c of r)c.dispose();if(!o)continue;o.computeBoundingSphere();const a=new Ze(o,s);a.castShadow=t&&!s.userData.noShadow,a.receiveShadow=i,a.matrixAutoUpdate=!1,a.updateMatrix(),e.add(a)}}}function rb(){const n=new za(450,32,16),e=new ui({side:tn,depthWrite:!1,fog:!1,uniforms:{top:{value:new Xe("#2f86e0")},mid:{value:new Xe("#69b3ef")},horizon:{value:new Xe("#cfe9f8")}},vertexShader:"varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform vec3 top; uniform vec3 mid; uniform vec3 horizon; varying vec3 vP;
      void main(){ float h = clamp(vP.y, 0.0, 1.0);
        vec3 c = mix(horizon, mid, smoothstep(0.0, 0.18, h)); c = mix(c, top, smoothstep(0.18, 0.75, h));
        if (vP.y < 0.0) c = horizon; gl_FragColor = vec4(c, 1.0);
        #include <colorspace_fragment>
      }`}),t=new Ze(n,e);return t.renderOrder=-10,t.frustumCulled=!1,t}function ob(n){const{w:e,d:t,h:i}=n,s=e/2,r=t/2,o=[-s,0,-r,s,i,r,s,0,-r,-s,0,-r,-s,i,r,s,i,r,-s,0,r,s,i,r,-s,i,r,-s,0,r,s,0,r,s,i,r,s,0,-r,s,i,r,s,0,r,-s,0,-r,-s,0,r,-s,i,r],a=new rn;a.setAttribute("position",new Et(o,3)),a.setAttribute("uv",new Et(new Array(o.length/3*2).fill(0),2)),a.computeVertexNormals();const c=n.axis==="z"?n.sign>0?0:Math.PI:n.sign>0?Math.PI/2:-Math.PI/2;return a.rotateY(c).translate(n.x,0,n.z),fs(a,2)}function ab(n){const e=n.w>=n.d,t=e?n.w:n.d,i=e?n.d:n.w,s=new Oh;s.moveTo(-i/2,0),s.lineTo(i/2,0),s.lineTo(i/2,.18),s.lineTo(i*.2,.42),s.lineTo(i*.18,n.h),s.lineTo(-i*.18,n.h),s.lineTo(-i*.2,.42),s.lineTo(-i/2,.18),s.closePath();const r=new Fa(s,{depth:t,bevelEnabled:!1});return r.translate(0,0,-t/2),e&&r.rotateY(Math.PI/2),r.translate(n.x,n.y-n.h/2,n.z),r}function cb(n,e="auto"){const t=p=>new ai(p),i={concrete:t({map:W1()}),red:t({map:X1()}),trim:t({color:"#d8d6ce"}),roof:t({map:j1()}),floor:t({map:H1()}),container:t({map:q1()}),containerDark:t({color:"#4f1b20"}),crate:t({map:$1()}),grating:t({map:Y1()}),steel:t({color:"#5b666e"}),steelDark:t({color:"#363e44"}),stair:t({map:Z1()}),ramp:t({map:K1()}),barrier:t({color:"#8c3439"}),stripe:t({color:"#e9e4d6"}),metal:t({color:"#a2abb0"}),window:t({map:Q1()}),skyline:t({map:J1(),fog:!0}),skylineRed:t({color:"#8a3a3f"}),barrelA:t({color:"#2f5f8a"}),barrelB:t({color:"#3b4248"}),barrelC:t({color:"#9b3b36"}),pipe:t({color:"#7b868c"}),lamp:t({color:"#fff6d8",emissive:"#fff1c4",emissiveIntensity:.6})};i.window.userData.noShadow=!0,n.background=new Xe("#9fd2f2"),n.fog=new Lh("#c6e4f5",110,380);const s=rb();n.add(s);const r=new Bh("#e4f3ff","#8c8274",2.05);n.add(r);const o=new _o("#fff4de",2.55);o.position.set(-26,48,18),o.castShadow=e!=="low";const a=e==="high"?4096:2048;o.shadow.mapSize.set(a,a),Object.assign(o.shadow.camera,{left:-52,right:52,top:52,bottom:-52,near:5,far:130}),o.shadow.bias=-6e-4,o.shadow.normalBias=.035,n.add(o,o.target);const c=new nt;c.name="arena",n.add(c);const l=new sb,h=new un(92,92).rotateX(-Math.PI/2);l.add(i.floor,fs(h,4));for(const p of _r){const v=p.y-p.h/2,C=p.y+p.h/2;switch(p.kind){case"perimeter":case"wall":case"block":{const E=Math.min(ib[p.kind],p.h);l.box(i.red,p.x,v+E/2,p.z,p.w,E,p.d,2),l.box(i.concrete,p.x,v+E+(p.h-E)/2,p.z,p.w,p.h-E,p.d,4),l.box(i.trim,p.x,v+E+.05,p.z,p.w+.08,.12,p.d+.08),p.kind!=="wall"&&l.box(i.trim,p.x,C-.08,p.z,p.w+.12,.16,p.d+.12),p.kind==="block"&&l.add(i.roof,fs(new un(p.w-.02,p.d-.02).rotateX(-Math.PI/2).translate(p.x,C+.005,p.z),4));break}case"lintel":l.box(i.concrete,p.x,p.y,p.z,p.w,p.h,p.d,4);break;case"roof":l.box(i.concrete,p.x,p.y,p.z,p.w,p.h,p.d,4),l.box(i.trim,p.x,C-.06,p.z,p.w+.1,.12,p.d+.1),l.add(i.roof,fs(new un(p.w-.1,p.d-.1).rotateX(-Math.PI/2).translate(p.x,C+.005,p.z),4));break;case"parapet":l.box(i.concrete,p.x,p.y,p.z,p.w,p.h,p.d,4),l.box(i.trim,p.x,C-.04,p.z,p.w+.06,.08,p.d+.06);break;case"crate":l.box(i.crate,p.x,p.y,p.z,p.w,p.h,p.d);break;case"container":{l.box(i.container,p.x,p.y,p.z,p.w-.06,p.h-.12,p.d-.06,1);for(const P of[-1,1])for(const U of[-1,1])l.box(i.containerDark,p.x+P*(p.w/2-.08),p.y,p.z+U*(p.d/2-.08),.16,p.h,.16);for(const P of[v+.06,C-.06])l.box(i.containerDark,p.x,P,p.z,p.w,.12,p.d);const E=p.w>p.d;for(const P of[-1,1])for(const U of[-.45,-.15,.15,.45])E?l.box(i.steelDark,p.x+P*(p.w/2+.01),p.y,p.z+U*p.d,.04,p.h-.3,.05):l.box(i.steelDark,p.x+U*p.w,p.y,p.z+P*(p.d/2+.01),.05,p.h-.3,.04);break}case"barrier":l.add(i.barrier,ab(p)),l.box(i.stripe,p.x,p.y+.12,p.z,p.w>=p.d?p.w+.002:p.w*.42,.12,p.w>=p.d?p.d*.42:p.d+.002);break;case"barrel":{const E=[i.barrelA,i.barrelB,i.barrelC][p.id%3];l.add(E,new Yt(p.w/2,p.w/2,p.h,14).translate(p.x,p.y,p.z));for(const P of[-.28,.28])l.add(i.steelDark,new Yt(p.w/2+.015,p.w/2+.015,.05,14).translate(p.x,p.y+P*p.h,p.z));break}case"stair":l.box(i.stair,p.x,p.y,p.z,p.w,p.h,p.d,1.2),l.box(i.steelDark,p.x,C-.015,p.z,p.w+.01,.03,p.d+.01);break;case"catwalk":l.box(i.steel,p.x,p.y-.05,p.z,p.w,p.h-.1,p.d),l.add(i.grating,fs(new un(p.w,p.d).rotateX(-Math.PI/2).translate(p.x,C+.003,p.z),1));break;case"rail":{l.box(i.steel,p.x,C-.04,p.z,p.w,.08,p.d+.04),l.box(i.steel,p.x,p.y-.05,p.z,p.w,.05,p.d);const E=p.w>p.d,P=E?p.w:p.d;for(let U=-P/2;U<=P/2+.01;U+=2.25)l.box(i.steelDark,p.x+(E?U:0),p.y,p.z+(E?0:U),.08,p.h,.08);break}case"steel":l.box(i.steelDark,p.x,p.y,p.z,p.w,p.h,p.d);break;case"metal":l.box(i.metal,p.x,p.y,p.z,p.w,p.h,p.d),l.add(i.steelDark,new Yt(Math.min(p.w,p.d)*.32,Math.min(p.w,p.d)*.32,.03,16).translate(p.x,C+.015,p.z));break;default:l.box(i.concrete,p.x,p.y,p.z,p.w,p.h,p.d,4)}}for(const p of vs)l.add(i.ramp,ob(p));const u=[1,-1].flatMap(p=>{const v=p>0?0:Math.PI;return[["FOUNDRY 09",p*-3.25,6,p*-43.97,v,10,3.1,"#2a3640"],[p>0?"A":"B",p*-24.6,4,p*-26.98,v,2.2,2.2,"#2a3640"],["BLACKOUT",p*24.97,4,p*-30.4,p*-Math.PI/2,5.2,1.9,"#8a3a3f"],["FREIGHT 02",0,3.25,p*1.27,v,4.4,1.3,"#e5d6cc"],["OFFICE",p*-14.05,2.75,p*-11.98,v,3.2,.95,"#2a3640"]]}),f=(p,v,C)=>u.some(([,E,,P,U,S])=>Math.abs(Math.sin(U))<.5?Math.abs(v-P)<.2&&Math.abs(p-E)<(S+C)/2:Math.abs(p-E)<.2&&Math.abs(v-P)<(S+C)/2)||vs.some(E=>Math.abs(v-E.z)<(E.axis==="z"?E.d:E.w)/2+.2&&Math.abs(p-E.x)<(E.axis==="z"?E.w:E.d)/2+.2),d=(p,v,C,E,P,U)=>{f(p,C,E)||l.add(i.window,new un(E,P).rotateY(U).translate(p,v,C))};for(const p of _r)if(p.kind==="block"&&p.h>5)for(const v of[3.4]){for(let C=-p.w/2+2;C<=p.w/2-1.9;C+=2.6)d(p.x+C,v,p.z-p.d/2-.02,1.6,1.5,Math.PI),d(p.x+C,v,p.z+p.d/2+.02,1.6,1.5,0);for(let C=-p.d/2+2;C<=p.d/2-1.9;C+=2.6)d(p.x-p.w/2-.02,v,p.z+C,1.6,1.5,-Math.PI/2),d(p.x+p.w/2+.02,v,p.z+C,1.6,1.5,Math.PI/2)}for(let p=-40;p<=40;p+=5)d(p,6.4,-43.98,2,1.6,0),d(p,6.4,43.98,2,1.6,Math.PI),d(-43.98,6.4,p,2,1.6,Math.PI/2),d(43.98,6.4,p,2,1.6,-Math.PI/2);for(const p of[-1,1]){l.add(i.pipe,new Yt(.16,.16,88,10).rotateZ(Math.PI/2).translate(0,8.1,p*43.75)),l.add(i.pipe,new Yt(.16,.16,88,10).rotateX(Math.PI/2).translate(p*43.75,8.1,0));for(let v=-42;v<=42;v+=6)l.box(i.steelDark,v,8.1,p*43.85,.12,.45,.3),l.box(i.steelDark,p*43.85,8.1,v,.3,.45,.12);for(let v=-36;v<=36;v+=18)l.box(i.steelDark,v,5,p*43.7,.12,.12,.6),l.box(i.lamp,v,4.85,p*43.42,.7,.14,.35),l.box(i.steelDark,p*43.7,5,v,.6,.12,.12),l.box(i.lamp,p*43.42,4.85,v,.35,.14,.7)}let g=17;const _=()=>(g=g*16807%2147483647)/2147483647;for(let p=0;p<46;p++){const v=p/46*Math.PI*2+_()*.06;let C=62+_()*40;const E=10+_()*16,P=10+_()*16,U=12+_()*34;for(;Math.abs(Math.sin(v)*C)-E/2<47&&Math.abs(Math.cos(v)*C)-P/2<47;)C+=1;const S=Math.sin(v)*C,b=Math.cos(v)*C,D=fs(new Lt(E,U,P).translate(S,U/2,b),8);l.add(i.skyline,D),l.box(i.skylineRed,S,2.5,b,E+.1,5,P+.1),_()>.5&&l.box(i.metal,S+(_()-.5)*E*.4,U+.8,b+(_()-.5)*P*.4,3,1.6,2.5)}l.build(c);for(const[p,v,C,E,P,U,S,b]of u){const D=new Ze(new un(U,S),new ai({map:eb(p,{color:b}),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));D.position.set(v,C,E),D.rotation.y=P,c.add(D)}const x=new Bn({color:"#ffffff",fog:!1}),m=[];for(let p=0;p<16;p++){const v=_()*Math.PI*2,C=180+_()*160,E=70+_()*60;for(let P=0;P<4;P++)m.push(new Lt(18+_()*26,4+_()*5,10+_()*14).translate(Math.sin(v)*C+(_()-.5)*30,E+_()*6,Math.cos(v)*C+(_()-.5)*20))}const M=new Ze(Ga(m.map(p=>p.toNonIndexed())),x);return M.matrixAutoUpdate=!1,n.add(M),{sun:o,hemi:r,arena:c,sky:s,clouds:M,setShadows(p){o.castShadow=p}}}class lb extends ka{constructor(){super();const e=new Lt;e.deleteAttribute("uv");const t=new wa({side:tn}),i=new wa,s=new go(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new Ze(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new fa(e,i,6),a=new zt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);const c=new Ze(e,Ks(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);const l=new Ze(e,Ks(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);const h=new Ze(e,Ks(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);const u=new Ze(e,Ks(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);const f=new Ze(e,Ks(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);const d=new Ze(e,Ks(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function Ks(n){return new ai({color:0,emissive:16777215,emissiveIntensity:n})}const Fr=new R;function Nn(n,e,t,i,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Fr.copy(e),Fr[i]=0,Fr.normalize();const l=.5*o/(o+a),h=1-Fr.angleTo(n)/c;return Math.sign(Fr[t])===1?h*l:a/(o+a)+l+l*(1-h)}class bo extends Lt{constructor(e=1,t=1,i=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new R,l=new R,h=new R(e,t,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=u.length/6,_=new R,x=.5/o;for(let m=0,M=0;m<u.length;m+=3,M+=2)switch(c.fromArray(u,m),l.copy(c),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),u[m+0]=h.x*Math.sign(c.x)+l.x*r,u[m+1]=h.y*Math.sign(c.y)+l.y*r,u[m+2]=h.z*Math.sign(c.z)+l.z*r,f[m+0]=l.x,f[m+1]=l.y,f[m+2]=l.z,Math.floor(m/g)){case 0:_.set(1,0,0),d[M+0]=Nn(_,l,"z","y",r,i),d[M+1]=1-Nn(_,l,"y","z",r,t);break;case 1:_.set(-1,0,0),d[M+0]=1-Nn(_,l,"z","y",r,i),d[M+1]=1-Nn(_,l,"y","z",r,t);break;case 2:_.set(0,1,0),d[M+0]=1-Nn(_,l,"x","z",r,e),d[M+1]=Nn(_,l,"z","x",r,i);break;case 3:_.set(0,-1,0),d[M+0]=1-Nn(_,l,"x","z",r,e),d[M+1]=1-Nn(_,l,"z","x",r,i);break;case 4:_.set(0,0,1),d[M+0]=1-Nn(_,l,"x","y",r,e),d[M+1]=1-Nn(_,l,"y","x",r,t);break;case 5:_.set(0,0,-1),d[M+0]=Nn(_,l,"x","y",r,e),d[M+1]=1-Nn(_,l,"y","x",r,t);break}}static fromJSON(e){return new bo(e.width,e.height,e.depth,e.segments,e.radius)}}function hb(){const n=document.createElement("canvas");n.width=n.height=128;const e=n.getContext("2d");e.fillStyle="#4a5140",e.fillRect(0,0,128,128);let t=5;const i=()=>(t=t*16807%2147483647)/2147483647;for(const r of["#3a4033","#5d624d","#2f342b","#666a55"]){e.fillStyle=r;for(let o=0;o<9;o++)e.beginPath(),e.ellipse(i()*128,i()*128,6+i()*16,4+i()*9,i()*3,0,Math.PI*2),e.fill()}const s=new Oa(n);return s.colorSpace=qt,s.wrapS=s.wrapT=so,s.repeat.set(1,3),s}function ub(){const n=(e,t,i,s={})=>new wa({color:e,metalness:t,roughness:i,...s});return{metal:n("#3a3f45",.72,.36),metalDark:n("#24282c",.7,.42),black:n("#17191b",.2,.62),polymer:n("#1d2023",.12,.7),steel:n("#202326",.88,.28),edge:n("#6b737a",.85,.3),rubber:n("#0e0f10",0,.92),brass:n("#c99a45",.9,.3),glove:n("#2a2d30",0,.86),glovePad:n("#5d5547",0,.9),gloveKnuckle:n("#1a1c1e",.05,.6),sleeve:n("#ffffff",0,.97,{map:hb()}),sleeveDark:n("#363c31",0,.98),wood:n("#5a2d15",.05,.55),woodDark:n("#3f2010",.05,.6),olive:n("#4a5138",.08,.72),dot:new Bn({color:"#ff5a3c",toneMapped:!1}),redShell:n("#a5322b",.05,.55),lens:n("#27455f",.6,.08),watch:n("#111315",.4,.4)}}class bn{constructor(){this.parts=new Map}add(e,t){return this.parts.has(e)||this.parts.set(e,[]),this.parts.get(e).push(t.index?t.toNonIndexed():t),t}box(e,t,i,s,r,o,a,c=0,l=0,h=0){const u=new Lt(r,o,a);return(c||l||h)&&u.applyMatrix4(new it().makeRotationFromEuler(new Ft(c,l,h))),this.add(e,u.translate(t,i,s))}rbox(e,t,i,s,r,o,a,c=.004,l=0,h=0,u=0){const f=new bo(r,o,a,2,Math.min(c,r/2,o/2,a/2)*.999);return(l||h||u)&&f.applyMatrix4(new it().makeRotationFromEuler(new Ft(l,h,u))),this.add(e,f.translate(t,i,s))}cylZ(e,t,i,s,r,o,a=16,c=r,l=0){const h=new Yt(c,r,o,a).rotateX(Math.PI/2);return l&&h.rotateZ(l),this.add(e,h.translate(t,i,s))}cylX(e,t,i,s,r,o,a=12){return this.add(e,new Yt(r,r,o,a).rotateZ(Math.PI/2).translate(t,i,s))}cylY(e,t,i,s,r,o,a=12){return this.add(e,new Yt(r,r,o,a).translate(t,i,s))}profile(e,t,i,s=.0015,r=0){const o=new Oh;if(typeof t=="function")t(o);else{o.moveTo(-t[0][0],t[0][1]);for(const[c,l]of t.slice(1))o.lineTo(-c,l);o.closePath()}const a=new Fa(o,{depth:Math.max(.001,i-s*2),bevelEnabled:s>0,bevelThickness:s,bevelSize:s,bevelSegments:2,curveSegments:10});return a.translate(0,0,-(i-s*2)/2).rotateY(Math.PI/2).translate(r,0,0),this.add(e,a)}build(e=new nt){for(const[t,i]of this.parts){const s=Ga(i.map(o=>(o.attributes.uv||o.setAttribute("uv",new Et(new Float32Array(o.attributes.position.count*2),2)),o)),!1),r=new Ze(s,t);r.castShadow=!0,e.add(r)}return e}}function fb(){const n=document.createElement("canvas");n.width=n.height=256;const e=n.getContext("2d");e.strokeStyle="#ff3b2e",e.fillStyle="#ff3b2e",e.shadowColor="#ff2a1a",e.shadowBlur=10,e.lineWidth=7,e.beginPath(),e.arc(128,128,78,0,Math.PI*2),e.stroke();for(const i of[0,Math.PI/2,Math.PI,Math.PI*1.5])e.beginPath(),e.moveTo(128+Math.cos(i)*78,128+Math.sin(i)*78),e.lineTo(128+Math.cos(i)*96,128+Math.sin(i)*96),e.stroke();e.beginPath(),e.arc(128,128,9,0,Math.PI*2),e.fill();const t=new Oa(n);return t.colorSpace=qt,t}function Vh(n=1){const e=new nt,t=new Bn({map:Xa(),transparent:!0,blending:ri,depthWrite:!1,color:"#ffd28a"}),i=new Bn({map:tb(),transparent:!0,blending:ri,depthWrite:!1,color:"#ffe0a0"}),s=new Ze(new un(.16*n,.16*n),i);s.position.z=-.02,e.add(s);for(let r=0;r<2;r++){const o=new Ze(new un(.07*n,.22*n),t);o.rotation.set(Math.PI/2,0,r*Math.PI/2),o.position.z=-.09*n,e.add(o)}return e.visible=!1,e.userData.front=s,e}function db(n,{detail:e=!0}={}){const t=new nt,i=new bn,s=.028;i.profile(n.metal,[[.112,0],[.112,.044],[.098,.058],[-.135,.058],[-.135,0]],.056,.002),i.box(n.black,.0285,.03,.006,.003,.022,.066),i.box(n.metalDark,.031,.017,.006,.004,.006,.07,0,0,.5),i.box(n.metal,.03,.044,.045,.012,.016,.018,0,0,-.3),i.cylZ(n.metal,.031,.036,.083,.0085,.032,12),i.cylZ(n.edge,.031,.036,.1,.0072,.004,12),i.profile(n.metal,[[.106,0],[.106,-.03],[.072,-.041],[.003,-.041],[-.004,-.086],[-.086,-.086],[-.091,-.03],[-.13,-.022],[-.13,0]],.052,.002),i.rbox(n.metalDark,-.045,-.084,0,.06,.008,.088,.003),i.box(n.metalDark,-.0275,-.008,-.003,.004,.026,.012),i.cylX(n.edge,.028,-.024,-.012,.0055,.006,10),i.box(n.metalDark,-.029,-.012,.048,.005,.006,.022,.4,0,0),i.cylX(n.edge,-.029,-.012,.048,.006,.004,10),i.box(n.metalDark,0,-.075,.024,.012,.007,.07),i.box(n.metalDark,0,-.06,-.01,.012,.03,.007),i.box(n.edge,0,-.054,.016,.005,.026,.006,.35,0,0),i.profile(n.polymer,p=>{p.moveTo(-.048,-.038),p.lineTo(-.088,-.038),p.quadraticCurveTo(-.13,-.095,-.128,-.165),p.lineTo(-.112,-.178),p.lineTo(-.078,-.172),p.quadraticCurveTo(-.068,-.12,-.05,-.075),p.closePath()},.034,.006);for(let p=0;p<3;p++)i.box(n.black,0,-.09-p*.026,.061+p*.0085,.036,.006,.004,-.35);if(i.cylZ(n.metalDark,0,s,.2,.0158,.2,18),i.cylZ(n.edge,0,s,.115,.019,.01,12),i.profile(n.polymer,[[.17,.052],[.33,.058],[.345,.052],[.345,-.088],[.325,-.098],[.296,-.07],[.215,-.012],[.17,.004]],.044,.004),i.box(n.black,0,-.03,.29,.046,.032,.03),i.rbox(n.rubber,0,-.018,.353,.048,.152,.016,.005),i.box(n.metalDark,0,.003,.2,.012,.012,.03),i.cylX(n.edge,0,-.07,.315,.007,.05,10),i.cylZ(n.metal,0,s,-.29,.03,.31,8,.03,Math.PI/8),i.cylZ(n.edge,0,s,-.137,.032,.008,8,.032,Math.PI/8),e){for(let p=0;p<6;p++){const v=-.17-p*.042;for(const C of[-1,1])i.box(n.black,C*.0285,s,v,.003,.009,.026);for(const C of[-1,1])i.box(n.black,C*.02,s-.021,v,.009,.003,.026,0,0,C*Math.PI/4);i.box(n.black,0,s-.0285,v,.009,.003,.026)}for(const p of[-.155,-.41])for(const v of[-1,1])i.cylX(n.edge,v*.029,s+.012,p,.003,.004,8)}if(i.box(n.metalDark,0,s-.036,-.4,.016,.014,.03,-.4),i.box(n.metalDark,0,.0625,-.165,.022,.009,.555),e)for(let p=.1;p>-.44;p-=.0105)i.box(n.metalDark,0,.0685,p,.022,.004,.0052);i.cylZ(n.steel,0,s,-.5,.0095,.13,14),i.cylZ(n.steel,0,s,-.585,.0148,.058,16),i.cylZ(n.edge,0,s,-.6145,.0128,.003,16);for(let p=0;p<3;p++)for(const v of[-1,1])i.box(n.black,v*.0118,s+.004,-.566-p*.017,.005,.016,.0085);i.box(n.metalDark,0,.073,-.425,.02,.008,.026),i.box(n.metalDark,0,.073,.085,.022,.009,.03);const r=-.075,o=.108,a=.8,c=new R(0,.066,-.075),l=new bn;l.rbox(n.black,0,.078,r-.008,.046,.016,.075,.003),l.rbox(n.black,0,.0895,r-.014,.05,.01,.062,.003);for(const p of[-1,1])l.rbox(n.black,p*.0245,o,r-.02,.005,.04,.052,.002);l.rbox(n.black,0,o+.022,r-.02,.054,.006,.052,.002),l.box(n.black,0,o+.021,r-.044,.054,.01,.006);for(const[p,v]of[[r+.008,.088],[r-.016,.088]])l.cylX(n.edge,.028,v,p,.004,.004,10);l.box(n.edge,.0265,.0915,r+.008,.003,.006,.012),l.cylX(n.metalDark,-.026,.078,r,.007,.012,10);const h=l.build();t.add(h);const u=new bn;u.box(n.metalDark,0,.052,.104,.011,.008,.03),u.rbox(n.metalDark,0,.052,.121,.048,.009,.012,.003);const f=u.build();t.add(f);const d=new bn;d.profile(n.polymer,p=>{p.moveTo(.006,.01),p.lineTo(.077,.01),p.lineTo(.08,-.04),p.quadraticCurveTo(.09,-.12,.112,-.185),p.lineTo(.05,-.2),p.quadraticCurveTo(.03,-.12,.006,-.04),p.closePath()},.027,.0025);for(let p=0;p<6;p++)d.box(n.black,0,-.06-p*.022,-.041-p*.0068,.029,.004,.05,-.18);d.rbox(n.black,0,-.2,-.086,.032,.012,.072,.004,-.22),d.box(n.brass,0,.013,-.04,.012,.006,.05);const g=d.build();g.position.set(0,-.03,0),t.add(g),i.build(t);const _=new Ze(new un(.044,.036),new Lx({color:"#9fd6e8",metalness:0,roughness:.05,transparent:!0,opacity:.16,depthWrite:!1}));_.position.set(0,o+.001,r-.04),h.add(_);const x=new Ze(new un(.03,.03),new Bn({map:fb(),transparent:!0,blending:ri,depthWrite:!1,toneMapped:!1}));x.position.set(0,o,r-.038),x.renderOrder=5,h.add(x),h.position.copy(c).multiplyScalar(1-a),h.scale.setScalar(a);const m=new R(0,o,r-.038).sub(c).multiplyScalar(a).add(c),M=Vh(1);return M.position.set(0,s,-.62),t.add(M),{root:t,magazine:g,chargingHandle:f,flash:M,reticle:x,muzzle:new R(0,s,-.62),port:new R(.03,.03,.006),sight:m,magHome:g.position.clone()}}function pb(n){const e=new nt,t=new bn;t.profile(n.polymer,[[.03,0],[.03,.012],[-.16,.012],[-.16,-.008],[-.02,-.012],[-.02,-.03],[.01,-.03],[.012,-.008]],.03,.003);for(let c=0;c<3;c++)t.box(n.black,0,-.009,-.07-c*.022,.032,.004,.01);t.box(n.polymer,0,-.042,-.02,.011,.007,.055),t.box(n.polymer,0,-.027,-.05,.011,.034,.007,.25),t.box(n.edge,0,-.022,-.02,.005,.02,.006,.25),t.profile(n.polymer,c=>{c.moveTo(-.032,-.008),c.lineTo(-.002,-.008),c.lineTo(-.035,-.125),c.lineTo(-.075,-.13),c.lineTo(-.058,-.03),c.quadraticCurveTo(-.062,-.006,-.032,-.008),c.closePath()},.032,.005);for(let c=0;c<5;c++)for(const l of[-1,1])t.box(n.black,l*.0165,-.035-c*.017,.035+c*.0045,.002,.008,.026,-.27);t.rbox(n.black,0,-.131,.056,.034,.012,.045,.004,-.27);const i=new bn;i.profile(n.metal,[[.035,.012],[.035,.04],[.02,.046],[-.165,.046],[-.17,.04],[-.17,.012]],.029,.0025);for(let c=0;c<6;c++)for(const l of[-1,1])i.box(n.black,l*.0146,.03,.026-c*.0055,.0015,.024,.0025);i.box(n.black,.0146,.034,-.045,.002,.012,.035),i.box(n.metalDark,0,.051,-.158,.004,.009,.008),i.box(n.metalDark,0,.05,.026,.022,.008,.01),i.cylZ(n.steel,0,.032,-.171,.0065,.004,12);const s=i.build();e.add(s);const r=new bn;r.box(n.metalDark,0,-.05,0,.022,.1,.032,-.27);const o=r.build();o.position.set(0,-.025,.038),e.add(o),t.build(e);const a=Vh(.75);return a.position.set(0,.032,-.18),e.add(a),{root:e,slide:s,magazine:o,flash:a,muzzle:new R(0,.032,-.18),port:new R(.015,.04,-.04),sight:new R(0,.058,-.06),magHome:o.position.clone()}}function mb(n){const e=new nt,t=new bn;t.profile(n.steel,i=>{i.moveTo(.05,.006),i.lineTo(.2,.008),i.lineTo(.235,0),i.quadraticCurveTo(.2,-.016,.15,-.019),i.lineTo(.05,-.016),i.closePath()},.0045,8e-4),t.box(n.edge,0,-.016,-.12,.0012,.004,.14),t.box(n.metalDark,0,-.002,-.11,.005,.004,.09),t.rbox(n.metalDark,0,-.004,-.046,.022,.05,.008,.002),t.cylZ(n.polymer,0,-.004,0,.0125,.09,12,.0135);for(let i=0;i<5;i++)t.cylZ(n.black,0,-.004,-.03+i*.015,.0142,.004,12);return t.cylZ(n.metalDark,0,-.004,.05,.0145,.012,12,.011),t.build(e),{root:e,muzzle:new R(0,0,-.23),port:new R,sight:new R(0,.05,-.1),magHome:new R}}function Mf(n,e=1){const t=new nt,i=new bn;i.rbox(n.glove,0,0,-.046,.08,.03,.088,.012),i.rbox(n.gloveKnuckle,0,.0165,-.07,.07,.01,.026,.004),i.rbox(n.gloveKnuckle,0,.0155,-.036,.056,.008,.032,.004),i.rbox(n.glovePad,0,-.0155,-.05,.066,.006,.07,.003),i.cylZ(n.glove,0,0,.004,.034,.03,14,.036),i.cylZ(n.gloveKnuckle,0,.003,.004,.0365,.012,14),i.build(t);const s=[],r=(u,f,d,g=n.glove)=>{const _=new nt,x=new Ze(new Uh(d,Math.max(.001,f-d*2),3,8).rotateX(Math.PI/2).translate(0,0,-f/2),g);x.castShadow=!0,_.add(x);const m=new nt;return m.position.z=-f+d*.6,_.add(m),u.add(_),[_,m]},o=[.048,.054,.051,.042];for(let u=0;u<4;u++){const f=new nt;f.position.set(e*(-.029+u*.0195),-.002,-.088),t.add(f);const d=o[u],g=.0098-u*4e-4,[_,x]=r(f,d*.46,g),[m,M]=r(x,d*.32,g*.95),[p]=r(M,d*.26,g*.9);s.push([_,m,p])}const a=new nt;a.position.set(e*-.038,-.006,-.03),t.add(a);const[c,l]=r(a,.036,.0115),[h]=r(l,.032,.0105);return t.userData={fingers:s,thumb:[a,c,h],side:e},t}function Ef(n,e,t=[.6,-.3,.4],i=.04){const{fingers:s,thumb:r,side:o}=n.userData;s.forEach((a,c)=>{const l=e[c];a[0].rotation.set(-l*.42,o*(1.5-c)*i,0),a[1].rotation.set(-l*.33,0,0),a[2].rotation.set(-l*.25,0,0)}),r[0].rotation.set(t[1],o*t[0],0),r[1].rotation.set(-t[2]*.5,0,0),r[2].rotation.set(-t[2]*.5,0,0)}function Tf(n){const e=new nt,t=new Ze(new Yt(.037,.05,1,14,1).translate(0,.5,0),n.sleeve),i=new Ze(new Yt(.043,.043,.05,14).translate(0,.035,0),n.sleeveDark),s=new Ze(new Yt(.054,.062,1,14).translate(0,.5,0),n.sleeve);for(const r of[t,s,i])r.castShadow=!0;return e.add(t,s,i),e.userData={forearm:t,upper:s,cuff:i},e}const xb=new R(0,1,0),Wc=new R;function Cf(n,e,t){Wc.subVectors(t,e);const i=Wc.length();n.position.copy(e),n.quaternion.setFromUnitVectors(xb,Wc.normalize()),n.scale.set(1,i,1)}function wf(n,e,t,i){const{forearm:s,upper:r,cuff:o}=n.userData;Cf(s,e,t),Cf(r,t,i),o.position.copy(e),o.quaternion.copy(s.quaternion)}const Vn=(n,e,t)=>new R(n,e,t);function qa(n,e,t){n.box(e.metalDark,0,-.075,.024,.012,.007,.07),n.box(e.metalDark,0,-.056,-.01,.012,.038,.007),n.box(e.edge,0,-.05,.016,.005,.026,.006,.35),n.profile(t,i=>{i.moveTo(-.046,-.03),i.lineTo(-.09,-.03),i.quadraticCurveTo(-.128,-.095,-.126,-.16),i.lineTo(-.11,-.172),i.lineTo(-.078,-.166),i.quadraticCurveTo(-.068,-.12,-.048,-.07),i.closePath()},.032,.006)}function ys(n,e,t=0,i=0,s=0){const r=new bn;e(r);const o=r.build();return o.position.set(t,i,s),n.add(o),o}function $a(n,e,{muzzle:t,flashSize:i=1,...s}){e.build(n);const r=Vh(i);return r.position.copy(t),n.add(r),{root:n,flash:r,muzzle:t,port:Vn(.03,.03,0),magHome:s.magazine?s.magazine.position.clone():Vn(0,0,0),...s}}function gb(n){const e=new nt,t=new bn,i=.024;t.profile(n.metal,[[.115,-.03],[.115,.03],[-.17,.034],[-.17,-.034]],.046,.002),t.profile(n.metalDark,[[.112,.03],[.104,.05],[.09,.057],[-.115,.057],[-.125,.034]],.042,.006);for(let o=0;o<5;o++)t.box(n.metal,0,.056,.075-o*.034,.034,.005,.007);for(const o of[-1,1])for(const[a,c]of[[-.016,.095],[-.018,-.145],[.012,-.15],[-.02,.05]])t.cylX(n.edge,o*.0235,a,c,.0035,.003,8);t.box(n.black,.0235,.022,-.045,.003,.018,.08),t.box(n.edge,.026,0,0,.003,.009,.13,.1),t.box(n.metalDark,0,.05,-.155,.036,.034,.05),t.box(n.metalDark,0,.069,-.17,.018,.006,.07,-.06);for(const o of[-1,1])t.box(n.black,o*.0065,.08,-.14,.007,.016,.006);t.profile(n.wood,[[-.18,-.03],[-.18,.02],[-.37,.02],[-.37,-.014],[-.33,-.03]],.05,.006),t.profile(n.wood,[[-.185,.034],[-.185,.066],[-.35,.064],[-.35,.034]],.036,.008);for(let o=0;o<2;o++)for(const a of[-1,1])t.box(n.black,a*.0255,.027,-.24-o*.07,.003,.007,.045);t.box(n.metalDark,0,.02,-.378,.05,.072,.012),t.cylZ(n.steel,0,i,-.48,.0092,.26,14),t.cylZ(n.metalDark,0,.05,-.4,.0105,.1,12),t.box(n.metalDark,0,.038,-.455,.022,.044,.03,.3),t.box(n.metalDark,0,.044,-.565,.018,.05,.026),t.box(n.black,0,.074,-.565,.0035,.024,.0035),t.box(n.dot,0,.0868,-.563,.0034,.0034,.003);for(const o of[-1,1])t.box(n.metalDark,o*.011,.078,-.565,.0035,.026,.014);t.cylZ(n.steel,0,i,-.625,.0128,.05,14),t.box(n.black,.004,i+.009,-.642,.016,.009,.018,.4),t.cylZ(n.edge,0,.004,-.47,.003,.2,8),t.profile(n.wood,[[.11,.022],[.17,.02],[.365,.004],[.365,-.115],[.35,-.12],[.18,-.04],[.11,-.026]],.038,.007),t.rbox(n.metalDark,0,-.055,.369,.04,.128,.008,.003),qa(t,n,n.woodDark);const s=ys(e,o=>{o.profile(n.metal,a=>{a.moveTo(.05,.012),a.lineTo(.118,.012),a.quadraticCurveTo(.128,-.08,.176,-.17),a.lineTo(.118,-.202),a.quadraticCurveTo(.066,-.1,.05,.012),a.closePath()},.026,.0025);for(const a of[-1,1])for(let c=0;c<3;c++)o.box(n.metalDark,a*.0135,-.075-c*.034,-.098-c*.017,.002,.006,.05,-.36-c*.05);o.rbox(n.metalDark,0,-.19,-.147,.03,.008,.068,.003,-.5)},0,-.03,0),r=ys(e,o=>{o.cylX(n.edge,.036,.024,-.075,.005,.03,10),o.box(n.steel,.024,.024,-.06,.006,.014,.06)});return $a(e,t,{magazine:s,chargingHandle:r,muzzle:Vn(0,i,-.655),flashSize:1.15,sight:Vn(0,.088,-.14)})}function _b(n){const e=new nt,t=new bn,i=.03;t.profile(n.polymer,[[.36,.05],[.33,.062],[.1,.062],[-.19,.056],[-.2,.004],[-.08,-.022],[.1,-.034],[.21,-.05],[.33,-.095],[.36,-.09]],.05,.005),t.rbox(n.rubber,0,-.022,.366,.05,.15,.016,.005),t.rbox(n.black,0,.066,.24,.04,.014,.16,.005),t.box(n.black,.0265,.03,.17,.003,.026,.075);for(const o of[-1,1])t.profile(n.polymer,[[.13,.058],[.1,.112],[.08,.122],[-.155,.122],[-.18,.112],[-.2,.05],[-.17,.05],[-.15,.1],[.07,.1],[.095,.058]],.008,.002,o*.015);t.box(n.polymer,0,.11,.075,.03,.018,.02),t.box(n.polymer,0,.11,-.16,.03,.018,.02);for(const o of[-1,1])t.box(n.black,o*.007,.13,.06,.007,.018,.006);t.box(n.black,0,.127,-.15,.0035,.018,.0035),t.box(n.dot,0,.137,-.148,.0022,.0022,.003);for(const o of[-1,1])t.box(n.metalDark,o*.012,.13,-.15,.003,.022,.012);t.profile(n.black,[[-.19,.05],[-.31,.046],[-.325,.036],[-.325,.012],[-.19,-.004]],.044,.005);for(let o=0;o<4;o++)for(const a of[-1,1])t.box(n.polymer,a*.0225,.026,-.215-o*.026,.003,.026,.008,.25);for(const o of[-1,1])t.cylZ(n.metalDark,o*.029,.052,-.14,.0055,.24,8),t.box(n.edge,o*.029,.052,-.265,.012,.014,.014);t.cylZ(n.steel,0,i,-.4,.0095,.17,14),t.cylZ(n.edge,0,i,-.37,.0125,.012,14),t.cylZ(n.steel,0,i,-.495,.0125,.05,14);for(let o=0;o<4;o++)t.box(n.black,0,i,-.482-o*.009,.026,.006,.004);qa(t,n,n.polymer);const s=ys(e,o=>{o.rbox(n.metalDark,0,-.07,0,.025,.17,.062,.003,.06);for(let a=0;a<3;a++)for(const c of[-1,1])o.box(n.edge,c*.013,-.075,-.018+a*.018,.002,.1,.004,.06);o.rbox(n.black,0,-.156,-.006,.03,.009,.07,.003,.06)},0,-.03,.178),r=ys(e,o=>o.rbox(n.edge,0,.078,-.06,.016,.018,.022,.003));return $a(e,t,{magazine:s,chargingHandle:r,muzzle:Vn(0,i,-.525),port:Vn(.03,.03,.17),sight:Vn(0,.138,.06)})}function vb(n){const e=new nt,t=new bn,i=.036;t.profile(n.metal,[[.115,.03],[.09,.054],[-.13,.054],[-.13,-.026],[.09,-.034],[.115,-.02]],.044,.004),t.box(n.black,.0225,.026,-.03,.003,.024,.08),t.box(n.edge,.021,.026,-.03,.003,.017,.07),t.box(n.black,0,-.031,-.05,.026,.006,.1),t.cylX(n.edge,0,-.045,.045,.004,.026,10),t.cylZ(n.steel,0,i,-.37,.0125,.49,18),t.cylZ(n.black,0,i,-.6155,.0098,.003,16),t.cylZ(n.metalDark,0,.004,-.34,.0135,.42,16),t.cylZ(n.edge,0,.004,-.555,.0148,.016,16),t.rbox(n.metalDark,0,.021,-.52,.034,.058,.018,.005),t.box(n.metalDark,0,.057,.03,.02,.008,.03);for(const r of[-1,1])t.box(n.metalDark,r*.011,.071,.035,.0035,.024,.006);t.box(n.metalDark,0,.0835,.035,.0255,.0035,.006),t.box(n.metalDark,0,.053,-.595,.012,.012,.022),t.box(n.metalDark,0,.062,-.595,.004,.014,.005),t.box(n.dot,0,.0705,-.594,.0036,.0036,.004),t.box(n.black,-.0245,.012,-.03,.005,.03,.11);for(let r=0;r<4;r++)t.cylY(n.redShell,-.033,.018,-.07+r*.026,.0095,.05,12),t.cylY(n.brass,-.033,-.01,-.07+r*.026,.0098,.012,12);t.profile(n.polymer,[[.11,.026],[.15,.026],[.345,.012],[.345,-.11],[.33,-.114],[.17,-.04],[.11,-.022]],.04,.007),t.rbox(n.rubber,0,-.05,.353,.042,.13,.016,.005),qa(t,n,n.polymer);const s=ys(e,r=>{r.cylZ(n.polymer,0,.002,-.3,.0255,.17,12);for(let o=0;o<8;o++)r.cylZ(n.black,0,.002,-.235-o*.0185,.0272,.007,12);for(const o of[-1,1])r.box(n.metalDark,o*.014,.01,-.17,.003,.012,.12)});return $a(e,t,{pump:s,muzzle:Vn(0,i,-.625),flashSize:1.5,port:Vn(.03,.03,-.03),sight:Vn(0,.071,.035)})}function yb(n){const e=new nt,t=new bn,i=.03,s=.098;t.profile(n.olive,a=>{a.moveTo(.4,.022),a.lineTo(-.1,.018),a.quadraticCurveTo(-.14,0,-.17,.02),a.lineTo(-.35,.026),a.lineTo(-.36,.016),a.lineTo(-.36,-.11),a.lineTo(-.34,-.114),a.quadraticCurveTo(-.22,-.05,-.09,-.032),a.lineTo(.12,-.03),a.lineTo(.38,-.008),a.quadraticCurveTo(.405,.004,.4,.022)},.046,.007),t.rbox(n.olive,0,.034,.27,.036,.03,.14,.008),t.rbox(n.rubber,0,-.044,.366,.044,.142,.016,.005),qa(t,n,n.olive),t.cylZ(n.metalDark,0,i,-.01,.0185,.24,18),t.box(n.black,.0165,.036,-.03,.006,.018,.08),t.cylZ(n.steel,0,i,-.27,.0165,.3,18,.0135),t.cylZ(n.steel,0,i,-.6,.0135,.38,18,.0118),t.cylZ(n.metalDark,0,i,-.815,.0165,.06,16);for(let a=0;a<3;a++)t.box(n.black,0,i,-.8-a*.015,.035,.014,.006);for(const a of[-1,1])t.cylZ(n.metalDark,a*.016,-.022,-.27,.0055,.22,10),t.cylZ(n.rubber,a*.016,-.022,-.16,.0075,.024,10);t.box(n.metalDark,0,-.014,-.37,.046,.018,.022),t.box(n.metalDark,0,.054,-.03,.02,.01,.2);for(const a of[.03,-.09])t.box(n.black,0,.068,a,.022,.024,.02),t.cylZ(n.black,0,s,a,.021,.02,18);t.cylZ(n.black,0,s,-.03,.0165,.26,20),t.cylZ(n.black,0,s,-.18,.0265,.075,22,.0275),t.cylZ(n.black,0,s,-.135,.0165,.03,20,.0265),t.cylZ(n.black,0,s,.115,.0225,.06,22,.0195),t.cylZ(n.edge,0,s,.079,.0195,.012,18),t.cylY(n.metalDark,0,s+.023,-.03,.0105,.018,14),t.cylX(n.metalDark,.023,s,-.03,.0105,.018,14),t.cylZ(n.lens,0,s,-.2182,.0235,.002,22),t.cylZ(n.lens,0,s,.1455,.0185,.002,22);const r=ys(e,a=>{a.rbox(n.metalDark,0,-.03,-.07,.026,.06,.075,.003),a.rbox(n.black,0,-.06,-.07,.03,.008,.08,.003)},0,-.028,0),o=ys(e,a=>{a.cylZ(n.edge,0,0,0,.011,.12,14),a.box(n.edge,.022,-.012,.03,.034,.008,.01,0,0,-.5),a.add(n.black,new za(.0095,12,10).translate(.041,-.023,.03))},0,i,.06);return $a(e,t,{magazine:r,bolt:o,muzzle:Vn(0,i,-.85),flashSize:1.4,sight:Vn(0,s,.14)})}const Kd=[db,pb,mb,_b,gb,vb,yb],Me=(n,e,t)=>new R(n,e,t),ei=n=>(n=_t(n,0,1),n*n*(3-2*n)),kn=(n,e,t,i)=>$t.damp(n,e,t,i);function Si(n,e,t=[0,0,0]){const i=n.clone().normalize(),s=e.clone().normalize(),r=new R().crossVectors(i,s).normalize();return s.crossVectors(r,i).normalize(),new hi().setFromRotationMatrix(new it().makeBasis(i,s,r)).multiply(new hi().setFromEuler(new Ft(...t)))}const bs={rifle:{hip:{pos:Me(.128,-.15,-.325),rot:new Ft(0,.055,-.015)},adsDistance:.105,right:{pos:Me(.034,-.052,.108),q:Si(Me(0,-.94,.34),Me(1,0,0),[0,-.12,0]),curls:[.5,2.05,2.1,2.15],thumb:[-.25,-.9,.5]},rightElbow:Me(.11,-.25,.33),rightShoulder:Me(.2,-.3,.62),left:{pos:Me(-.047,-.036,-.272),q:Si(Me(0,.282,.959),Me(-1,0,0),[0,0,-.18]),curls:[2.5,2.55,2.6,2.6],thumb:[.9,.5,.4]},leftElbow:Me(-.2,-.34,-.12),leftShoulder:Me(-.34,-.46,.3)},pistol:{hip:{pos:Me(.09,-.072,-.26),rot:new Ft(.03,.06,-.02)},adsDistance:.32,right:{pos:Me(.026,-.022,.07),q:Si(Me(0,-.96,.28),Me(1,0,0),[0,-.1,0]),curls:[.45,2,2.05,2.1],thumb:[-.2,-.8,.3]},rightElbow:Me(.11,-.24,.32),rightShoulder:Me(.2,-.3,.62),left:{pos:Me(-.034,-.06,.07),q:Si(Me(0,-.94,.34),Me(-1,0,0),[0,.2,0]),curls:[1.6,1.7,1.75,1.8],thumb:[.2,-.5,.2]},leftElbow:Me(-.13,-.26,.3),leftShoulder:Me(-.2,-.32,.62)},knife:{hip:{pos:Me(.15,-.14,-.3),rot:new Ft(.12,.28,-.25)},adsDistance:.3,right:{pos:Me(.03,.034,.03),q:Si(Me(0,-.5,.87),Me(1,0,0),[0,-.1,0]),curls:[2,2.1,2.15,2.2],thumb:[-.3,-.9,.7]},rightElbow:Me(.1,-.22,.3),rightShoulder:Me(.2,-.3,.62),left:{pos:Me(-.3,-.5,.2),q:Si(Me(0,0,-1),Me(0,-1,0)),curls:[1,1,1,1],thumb:[.3,0,.2]},leftElbow:Me(-.3,-.6,.3),leftShoulder:Me(-.32,-.7,.6)}},Ya=(n,e,t=Me(0,0,0),i=null)=>({...bs.rifle,adsDistance:e,mag:t,handle:i,left:{...bs.rifle.left,pos:n}});bs.famas=Ya(Me(-.045,-.032,-.235),.2,Me(0,0,.222),Me(-.03,.07,-.05));bs.ak47=Ya(Me(-.045,-.062,-.265),.21,Me(0,0,-.05),!1);bs.shotgun=Ya(Me(-.045,-.056,-.3),.2);bs.sniper=Ya(Me(-.045,-.06,-.2),.1,Me(0,.07,-.03),!1);const bb=[1,1.35,0,.85,1.3,2.6,2.8],Sb=["rifle","pistol","knife","famas","ak47","shotgun","sniper"];class zr{constructor(e=160,t=18){this.x=0,this.v=0,this.k=e,this.c=t}step(e){return this.v+=(-this.k*this.x-this.c*this.v)*e,this.x+=this.v*e,this.x}}class Mb{constructor(e){this.scene=new ka,this.camera=new hn(50,1,.01,10);const t=new $l(e);this.scene.environment=t.fromScene(new lb,.04).texture,this.scene.environmentIntensity=.55,t.dispose(),this.scene.add(new Bh("#e2f1ff","#6f6a60",1.25));const i=new _o("#fff3dd",2.4);i.position.set(-1.2,2.2,.8),this.scene.add(i);const s=new _o("#bcd8ff",.8);s.position.set(1.5,.5,-1),this.scene.add(s),this.flashLight=new go("#ffb35a",0,.9,2),this.scene.add(this.flashLight),this.M=ub(),this.pivot=new nt,this.scene.add(this.pivot),this.rigs=Kd.map((a,c)=>this.makeRig(Sb[c],a(this.M))),this.weapon=0,this.rigs.forEach((a,c)=>{a.group.visible=c===0}),this.cycle=-1,this.loading=0,this.looseShell=new Ze(new Yt(.0095,.0095,.055,12).rotateX(Math.PI/2).translate(.01,-.028,-.1),this.M.redShell),this.looseShell.visible=!1,this.rigs[5].left.add(this.looseShell);const r=this.rigs[2];r.model.root.rotation.x=.52,r.left.visible=r.leftArm.visible=!1,this.swing=0;const o=new Yt(.0045,.0045,.024,8).rotateZ(Math.PI/2);this.shells=Array.from({length:10},()=>{const a=new Ze(o,this.M.brass);return a.visible=!1,this.scene.add(a),{m:a,v:new R,spin:new R,life:0}}),this.shellCursor=0,this.recoilZ=new zr(220,22),this.recoilPitch=new zr(180,16),this.recoilYaw=new zr(150,14),this.recoilRoll=new zr(150,14),this.jumpY=new zr(90,11),this.aim=0,this.sprint=0,this.walk=0,this.phase=0,this.air=0,this.crouch=0,this.sway=new oe,this.tilt=0,this.flash=0,this.time=0,this.lowered=0}makeRig(e,t){const i=bs[e],s=new nt;s.add(t.root);const r=Mf(this.M,1),o=Mf(this.M,-1);s.add(r,o),r.position.copy(i.right.pos),r.quaternion.copy(i.right.q),o.position.copy(i.left.pos),o.quaternion.copy(i.left.q),Ef(r,i.right.curls,i.right.thumb),Ef(o,i.left.curls,i.left.thumb);const a=Tf(this.M),c=Tf(this.M);s.add(a,c),this.pivot.add(s);const l=Me(-t.sight.x,-t.sight.y,-i.adsDistance-t.sight.z);return{kind:e,P:i,group:s,model:t,right:r,left:o,rightArm:a,leftArm:c,ads:l,rightBase:{pos:i.right.pos.clone(),q:i.right.q.clone()},leftBase:{pos:i.left.pos.clone(),q:i.left.q.clone()}}}setWeapon(e){e!==this.weapon&&(this.weapon=e,this.cycle=-1,this.rigs.forEach((t,i)=>t.group.visible=i===e))}fire(){if(this.weapon===2){this.swing=1;return}const e=bb[this.weapon],t=1-this.aim*.55;this.recoilZ.v+=1.25*e*t,this.recoilPitch.v+=(5.2+Math.random()*1.6)*e*t,this.recoilYaw.v+=(Math.random()-.5)*3*t,this.recoilRoll.v+=(Math.random()-.4)*5*t,this.flash=.05;const i=this.rigs[this.weapon];i.model.flash&&(i.model.flash.visible=!0,i.model.flash.rotation.z=Math.random()*Math.PI,i.model.flash.scale.setScalar(.8+Math.random()*.45)),i.model.slide&&(i.model.slide.position.z=.03),i.model.pump||i.model.bolt?this.cycle=0:this.ejectShell()}ejectShell(){const e=this.rigs[this.weapon],t=this.shells[this.shellCursor++%this.shells.length];e.group.updateMatrixWorld(!0),t.m.position.copy(e.model.port).applyMatrix4(e.model.root.matrixWorld),t.v.set(.9+Math.random()*.5,.75+Math.random()*.4,.15+Math.random()*.25),t.spin.set(Math.random()*20,Math.random()*30,Math.random()*10),t.life=.55,t.m.scale.setScalar(e.model.pump?2:e.model.bolt?1.7:1),t.m.visible=!0}jump(){this.jumpY.v+=.5}land(e){this.jumpY.v-=_t(e*.045,.1,.9)}muzzleWorld(e,t=new R){const i=this.rigs[this.weapon];i.group.updateMatrixWorld(!0),t.copy(i.model.muzzle).applyMatrix4(i.model.root.matrixWorld);const s=Math.tan($t.degToRad(e.fov/2))/Math.tan($t.degToRad(this.camera.fov/2));return t.x*=s,t.y*=s,e.localToWorld(t)}update(e,t){this.time+=e;const i=this.rigs[this.weapon],s=i.P,r=ci[this.weapon];this.scoped=!!r.scope&&this.aim>.8&&!t.dead,this.aim=kn(this.aim,t.aiming?1:0,16,e),this.sprint=kn(this.sprint,t.sprinting?1:0,9,e),this.walk=kn(this.walk,t.ground?_t(t.speed/8.6,0,1.3):0,9,e),this.air=kn(this.air,t.ground?0:1,8,e),this.crouch=kn(this.crouch,t.crouched?1:0,10,e),this.phase+=e*(t.ground?t.speed:0)*(this.sprint>.5?1.05:1.3),this.sway.x=kn(this.sway.x,_t(-t.lookDX*22e-5,-.03,.03),9,e),this.sway.y=kn(this.sway.y,_t(t.lookDY*18e-5,-.025,.025),9,e),this.tilt=kn(this.tilt,_t(-t.strafe*.012,-.08,.08),7,e);const o=this.recoilZ.step(e),a=this.recoilPitch.step(e),c=this.recoilYaw.step(e),l=this.recoilRoll.step(e),h=this.jumpY.step(e),u=this.aim,f=1-u*.92,d=Math.sin(this.phase)*.011*this.walk*f,g=-Math.abs(Math.cos(this.phase))*.009*this.walk*f,_=Math.sin(this.time*1.7)*.0016*(1-u*.8),x=new R().lerpVectors(s.hip.pos,i.ads,u);x.x+=d+this.sway.x*f,x.y+=g+_+this.sway.y*f+h*.06*f-this.crouch*.012*f,x.z+=o*.045;const m=new Ft($t.lerp(s.hip.rot.x,0,u)+a*.022+this.sway.y*.6*f+h*.05*f+_*2,$t.lerp(s.hip.rot.y,0,u)+c*.012+this.sway.x*.8*f,$t.lerp(s.hip.rot.z,0,u)+l*.012+d*1.4+this.tilt*f),M=this.sprint*(1-u);x.x+=-.03*M+Math.sin(this.phase)*.018*M,x.y+=-.04*M-Math.abs(Math.cos(this.phase))*.012*M,x.z+=.03*M,m.x+=-.32*M,m.y+=.72*M,m.z+=.38*M;const p=t.swap>0?t.swap/.42:0;this.lowered=kn(this.lowered,t.dead?1:0,6,e);const v=Math.max(ei(p),this.lowered);if(x.y-=.32*v,m.x-=.9*v,i.left.position.copy(i.leftBase.pos),i.left.quaternion.copy(i.leftBase.q),i.model.magazine&&(i.model.magazine.position.copy(i.model.magHome),i.model.magazine.visible=!0,i.model.magazine.rotation.set(0,0,0)),i.model.chargingHandle&&(i.model.chargingHandle.position.z=0),t.reloadT>=0&&i.model.magazine&&this.animateReload(i,t.reloadT,x,m),i.model.pump&&this.animateShells(i,t.reloadT,x,m,e),(i.model.pump||i.model.bolt)&&this.animateAction(i,r.interval,x,m,e),s.handle===!1&&this.animateRightRack(i,t.reloadT,m),this.swing>0){this.swing=Math.max(0,this.swing-e/.5);const P=1-this.swing,U=ei((P-.12)/.3),S=ei((P-.55)/.45),b=ei(P/.12)*(1-U);x.x+=b*.05-U*(1-S)*.22,x.y+=b*.04-U*(1-S)*.03,x.z-=U*(1-S)*.08,m.y+=b*-.4+U*(1-S)*1.25,m.z+=b*-.3+U*(1-S)*.9,m.x-=U*(1-S)*.25}if(i.model.slide&&(i.model.slide.position.z=kn(i.model.slide.position.z,0,30,e)),this.pivot.position.copy(x),this.pivot.rotation.copy(m),this.camera.fov=kn(this.camera.fov,t.aiming?44:50,14,e),this.camera.updateProjectionMatrix(),wf(i.rightArm,i.right.position,s.rightElbow,s.rightShoulder),!i.left.visible)return this.flash=0,this.flashLight.intensity=0,this.updateShells(e);const C=i.left.position,E=s.leftElbow.clone().lerp(Me(-.16,-.32,.1),_t((C.distanceTo(i.leftBase.pos)-.05)*3,0,1));wf(i.leftArm,C,E,s.leftShoulder),this.flash=Math.max(0,this.flash-e),i.model.flash&&(i.model.flash.visible=this.flash>.012),this.flashLight.intensity=this.flash>0?.07:0,i.group.updateMatrixWorld(!0),this.flashLight.position.copy(i.model.muzzle).applyMatrix4(i.model.root.matrixWorld),i.model.reticle&&(i.model.reticle.visible=!0),this.updateShells(e)}updateShells(e){for(const t of this.shells)t.life<=0||(t.life-=e,t.v.y-=6*e,t.m.position.addScaledVector(t.v,e),t.m.rotation.x+=t.spin.x*e,t.m.rotation.y+=t.spin.y*e,t.m.rotation.z+=t.spin.z*e,t.m.visible=t.life>0)}animateAction(e,t,i,s,r){const{pump:o,bolt:a}=e.model;e.right.position.copy(e.rightBase.pos),e.right.quaternion.copy(e.rightBase.q);let c=0,l=0,h=0;if(this.cycle>=0){const u=this.cycle/t;this.cycle+=r;const f=this.cycle/t,d=(_,x)=>ei((f-_)/(x-_)),g=a?.52:.45;u<g&&f>=g&&this.ejectShell(),c=a?d(.38,.52)*(1-d(.58,.73)):d(.27,.45)*(1-d(.52,.72)),l=d(.24,.36)*(1-d(.75,.85)),h=d(.15,.3)*(1-d(.85,.98)),f>=1&&(this.cycle=-1)}if(o){o.position.z=c*.085,this.loading<.3&&(e.left.position.z+=c*.085),i.z+=c*.012,s.x+=c*.05,s.z-=c*.05;return}a.rotation.z=l*1,a.position.z=.06+c*.075,e.right.position.lerp(Me(.066,.045,.165+c*.075),l),i.x-=h*.09,i.y+=h*.035+l*.006,i.z-=h*.1-c*.02,s.z+=h*.55+l*.08,s.x+=h*.1+c*.04,s.y+=h*.22}animateRightRack(e,t,i){const{bolt:s,chargingHandle:r}=e.model,o=(l,h)=>ei((t-l)/(h-l));if(s||(e.right.position.copy(e.rightBase.pos),r.position.z=0),t<.64)return;const a=o(.64,.73)*(1-o(.88,.98)),c=o(.74,.8)*(1-o(.82,.86));s?(s.rotation.z=a,s.position.z=.06+c*.075):r.position.z=c*.06,e.right.position.lerp(s?Me(.066,.045,.165+c*.075):Me(.07,.035,.03+c*.06),a),i.z+=a*.25}animateShells(e,t,i,s,r){const o=t>=0;this.loading=kn(this.loading,o?1:0,11,r);const a=o?ei((t-.35)/.35)*(1-ei((t-.8)/.2)):0;this.shellHand??=e.leftBase.pos.clone();const c=o?Me(-.13,-.17,-.04).lerp(Me(-.045,-.062,-.03),a):e.leftBase.pos;this.shellHand.lerp(c,1-Math.exp(-(o?24:14)*r)),e.left.position.copy(this.shellHand),e.left.quaternion.slerp(Si(Me(0,.25,-1),Me(0,-1,-.25),[0,0,.3]),this.loading),this.looseShell.visible=o&&t>.1&&t<.72,s.z-=this.loading*.5,s.x+=this.loading*.24+a*.03,s.y+=this.loading*.12,i.x-=this.loading*.03,i.y+=this.loading*.06}animateReload(e,t,i,s){const r=e.left,o=e.leftBase,a=e.model.magazine,c=e.model.magHome,l=(b,D)=>ei((t-b)/(D-b)),h=e.kind!=="pistol",u=e.P.mag||Me(0,0,0),f=l(0,.12)*(1-l(.86,1));s.z-=f*(h?.62:.35),s.x+=f*.2,s.y+=f*.15,i.x-=f*.05,i.y+=f*.07,i.z+=f*.03;const d=Math.exp(-Math.pow((t-.6)*30,2)),g=Math.exp(-Math.pow((t-.81)*35,2));i.y+=d*.012-g*.008,s.x+=d*.05+g*.04;const _=h?Me(-.012,-.2,-.048).add(u):Me(-.015,-.15,.04),x=h?Me(-.16,-.42,.05):Me(-.15,-.38,.12),m=h?Me(-.012,-.235,-.048).add(u):Me(-.015,-.17,.045),M=h?Me(-.012,-.19,-.048).add(u):Me(-.015,-.135,.042),p=e.P.handle||Me(-.02,.06,.15),v=Si(Me(0,0,-1),Me(0,-1,0),[0,0,.4]),C=Si(Me(0,0,-1),Me(1,0,0),[.3,0,0]),E=h?[[0,o.pos,o.q],[.1,_,v],[.17,_,v],[.32,x,v],[.5,m,v],[.6,M,v],[.7,p,C],[.76,p.clone().add(Me(0,0,.055)),C],[.8,p.clone().add(Me(0,0,.055)),C],[1,o.pos,o.q]]:[[0,o.pos,o.q],[.12,_,v],[.22,_,v],[.4,x,v],[.6,m,v],[.7,M,v],[1,o.pos,o.q]];e.P.handle===!1&&E.splice(6,3,[.68,M,v],[.84,o.pos,o.q]);for(let b=0;b<E.length-1;b++){const[D,k,B]=E[b],[I,z,V]=E[b+1];if(t>=D&&t<=I){const J=ei((t-D)/(I-D));r.position.lerpVectors(k,z,J),r.quaternion.slerpQuaternions(B,V,J);break}}const P=h?.15:.18,U=h?.34:.42,S=h?.6:.7;if(t>P&&t<U){const b=(t-P)*(h?2.1:1.45);a.position.set(c.x,c.y-4.5*b*b-.02,c.z+b*.05),a.rotation.x=b*.8,a.visible=b<.5}else t>=U&&t<S&&(a.position.copy(r.position).add(c).sub(M),a.position.y=Math.min(c.y,a.position.y));h&&e.P.handle!==!1&&e.model.chargingHandle&&(e.model.chargingHandle.position.z=t>.7&&t<.8?.055*l(.7,.76):0),!h&&e.model.slide&&(e.model.slide.position.z=t>.72&&t<.8?.03:e.model.slide.position.z)}}const Af=["#c9463d","#3f7fc4","#e0a62b","#4ea65a","#9b59c9","#e07a35","#2fb5b0","#d14f8f","#7b8a35","#5b6ee0","#b5653f","#6a7d8c"],ea=new Xe;class cs{constructor(){this.list=[]}add(e,t,i){e=e.index?e.toNonIndexed():e,i&&e.applyMatrix4(i),ea.set(t);const s=e.attributes.position.count,r=new Float32Array(s*3);for(let o=0;o<s;o++)r[o*3]=ea.r,r[o*3+1]=ea.g,r[o*3+2]=ea.b;return e.setAttribute("color",new fn(r,3)),e.attributes.uv||e.setAttribute("uv",new fn(new Float32Array(s*2),2)),this.list.push(e),this}box(e,t,i,s,r,o,a,c=.02,l){const h=c>0?new bo(r,o,a,1,Math.min(c,r/2,o/2,a/2)*.99):new Lt(r,o,a);return l&&h.applyMatrix4(new it().makeRotationFromEuler(new Ft(...l))),this.add(h.translate(t,i,s),e)}limb(e,t,i,s,r,o=.03){const a=new R(...t),c=new R(...i),l=c.clone().sub(a),h=l.length(),u=new bo(s,h,r,1,Math.min(o,s/2,r/2)*.99),f=new it().compose(a.clone().add(c).multiplyScalar(.5),new hi().setFromUnitVectors(new R(0,1,0),l.normalize()),new R(1,1,1));return this.add(u,e,f)}cylZ(e,t,i,s,r,o,a=8){return this.add(new Yt(r,r,o,a).rotateX(Math.PI/2).translate(t,i,s),e)}mesh(e){const t=new Ze(Ga(this.list,!1),e);return t.castShadow=!0,t.receiveShadow=!0,t}}const is="#4f5745",Xc="#3d4437",Eb="#c8987a",dt="#1d2124",Js="#5d5a4c",Tb="#2a2622",On="#30353a",Rf="#7b4322",Pf="#4a5138";function Cb(n){const e=new cs,t=()=>e.box(dt,.06,-.14,-.24,.04,.12,.05,.01,[-.3,0,0]);switch(n){case 1:return e.box(On,.06,-.09,-.42,.035,.045,.2,.01).box(dt,.06,-.15,-.35,.035,.11,.05,.01,[-.25,0,0]);case 2:return e.box(dt,.06,-.12,-.36,.03,.035,.11,.01).box("#aeb6bd",.06,-.115,-.51,.008,.035,.2,0);case 3:return t(),e.box(dt,.06,-.085,-.22,.06,.09,.5,.01).box(dt,.06,.015,-.36,.03,.022,.26,0).box(dt,.06,-.015,-.24,.03,.06,.03,0).box(dt,.06,-.015,-.48,.03,.06,.03,0).box(On,.06,-.075,-.54,.055,.06,.16,.01).cylZ(On,.06,-.075,-.7,.014,.18).box(On,.06,-.2,-.1,.035,.16,.065,.005);case 4:return t(),e.box(On,.06,-.08,-.34,.055,.085,.3,.01).box(Rf,.06,-.075,-.6,.06,.075,.2,.01).cylZ(dt,.06,-.075,-.79,.013,.2).box(dt,.06,-.045,-.82,.014,.06,.02,0).box(On,.06,-.17,-.42,.036,.12,.07,.005,[.25,0,0]).box(On,.06,-.26,-.465,.036,.11,.065,.005,[.6,0,0]).box(Rf,.06,-.1,-.08,.045,.1,.24,.01,[.12,0,0]);case 5:return t(),e.box(On,.06,-.075,-.33,.055,.085,.26,.01).cylZ(On,.06,-.058,-.66,.017,.42).cylZ(dt,.06,-.098,-.61,.017,.32).box(dt,.06,-.1,-.58,.058,.058,.17,.015).box(dt,.06,-.1,-.08,.045,.11,.24,.01,[.12,0,0]);case 6:return t(),e.box(Pf,.06,-.095,-.4,.05,.06,.46,.01).box(Pf,.06,-.09,-.06,.048,.12,.24,.01).cylZ(On,.06,-.06,-.78,.016,.56).cylZ(dt,.06,.015,-.34,.02,.26).cylZ(dt,.06,.015,-.48,.031,.07).cylZ(dt,.06,.015,-.2,.027,.06).box(dt,.06,-.015,-.34,.02,.05,.1,0);default:return t(),e.box(On,.06,-.08,-.36,.06,.08,.36,.01).box(On,.06,-.075,-.6,.065,.065,.2,.01).cylZ(dt,.06,-.075,-.78,.014,.18).box(dt,.06,-.16,-.38,.045,.14,.07,.01,[.25,0,0]).box(dt,.06,-.07,-.08,.05,.11,.18,.01).box(dt,.06,-.015,-.4,.05,.05,.08,.01)}}function Jd(n=0){const e=Af[n%Af.length],t=new ai({vertexColors:!0,emissive:"#000000"}),i=new nt,s=new nt;i.add(s);const r=new nt;r.position.y=.95,s.add(r);const o=new cs().box(Xc,0,-.02,0,.36,.2,.22).box(dt,0,.06,0,.38,.06,.24,.01).box(Js,.15,-.02,-.06,.08,.12,.08).box(Js,-.17,-.06,.02,.06,.16,.14);r.add(o.mesh(t));const a=[];for(const I of[-1,1]){const z=new nt;z.position.set(I*.1,-.04,0),r.add(z);const V=new cs().box(is,0,-.22,0,.16,.46,.18,.04);I>0&&V.box(Js,.09,-.2,0,.05,.14,.12),z.add(V.mesh(t));const J=new nt;J.position.y=-.44,z.add(J);const W=new cs().box(is,0,-.2,0,.14,.42,.16,.04).box(dt,0,-.02,-.08,.12,.11,.05,.02).box(Tb,0,-.44,-.04,.15,.12,.27,.03);J.add(W.mesh(t)),a.push({thigh:z,shin:J,side:I})}const c=new nt;c.position.y=.06,r.add(c);const l=new cs().box(is,0,.28,0,.44,.52,.25,.06).box(e,0,.3,0,.48,.38,.3,.04).box(Js,0,.18,-.165,.38,.12,.05,.02).box(Js,-.12,.33,-.165,.1,.12,.05,.02).box(Js,.12,.33,-.165,.1,.12,.05,.02).box("#2c3a2c",0,.3,.2,.32,.36,.12,.04).box(dt,.11,.48,.2,.03,.18,.03,0).box(Xc,0,.55,0,.18,.06,.16);c.add(l.mesh(t));const h=new nt;h.position.y=.6,c.add(h);const u=new cs().box(Eb,0,.11,0,.2,.23,.22,.05).box(Xc,0,.04,0,.215,.1,.225,.04).box("#3a4231",0,.22,.01,.27,.15,.28,.07).box("#3a4231",0,.16,.06,.26,.07,.2,.03).box(dt,0,.15,-.115,.2,.06,.04,.02).box("#9fd6e0",0,.15,-.135,.16,.035,.01,0).box(dt,.125,.12,0,.04,.09,.09,.02).box(dt,-.125,.12,0,.04,.09,.09,.02).box(e,0,.3,.02,.06,.02,.12,0);h.add(u.mesh(t));const f=new nt;f.position.y=.47,c.add(f);const d=new cs().limb(is,[.25,.02,0],[.23,-.22,-.08],.13,.13).limb(is,[.23,-.22,-.08],[.1,-.16,-.3],.11,.11).box(dt,.08,-.16,-.32,.08,.08,.09).limb(is,[-.25,.02,0],[-.24,-.2,-.2],.13,.13).limb(is,[-.24,-.2,-.2],[-.02,-.1,-.52],.11,.11).box(dt,0,-.09,-.55,.08,.08,.09).box(e,.255,-.05,-.03,.14,.05,.14,.01).box(e,-.255,-.05,-.03,.14,.05,.14,.01);f.add(d.mesh(t));const g=new Map;let _=null;function x(I){if(!(_&&_===g.get(I))){if(_&&(_.visible=!1),!g.has(I)){const z=Cb(I).mesh(t);f.add(z),g.set(I,z)}_=g.get(I),_.visible=!0}}x(0);const m=new fo(new uo({map:Xa(),color:"#ffcf7a",blending:ri,depthWrite:!1,transparent:!0}));m.position.set(.06,-.075,-.92),m.scale.setScalar(.55),m.visible=!1,f.add(m);const M=document.createElement("canvas");M.width=256,M.height=64;const p=new Oa(M);p.colorSpace=qt;const v=new fo(new uo({map:p,transparent:!0,depthWrite:!1}));v.position.y=2.15,v.center.set(.5,0),i.add(v);let C="",E=0,P=0,U=0,S=0,b=!1;const D={v:0},k=(I,z,V,J)=>$t.damp(I,z,V,J);function B(I){const z=I.name+"|"+Math.ceil(I.hp)+"|"+(I.protect>0)+"|"+(I.hp>0)+"|"+(I.connected!==!1)+"|"+e;if(z===C)return;C=z;const V=M.getContext("2d");V.clearRect(0,0,256,64),V.font='800 26px "Barlow Condensed", "Arial Narrow", sans-serif',V.textAlign="center",V.lineWidth=5,V.strokeStyle="#10181f",V.strokeText(I.name,128,26),V.fillStyle="#ffffff",V.fillText(I.name,128,26),V.fillStyle=e,V.fillRect(46,38,8,10),V.fillStyle="#10181fcc",V.fillRect(58,38,140,10),V.fillStyle=I.protect>0?"#8fb3d1":I.hp>50?"#ebe7dc":I.hp>25?"#ffab2e":"#ff5f4d",V.fillRect(60,40,136*Math.max(0,I.hp)/100,6),p.needsUpdate=!0}return{root:i,label:v,flashAt:-100,color:e,hit(){U=.12},update(I,z,V,J){x(I.weapon?I.weapon:I.primary||0);const W=I.hp<=0;W&&!b&&(P=0),!W&&b&&(S=.35),b=W,i.position.set(I.x,I.y,I.z),i.rotation.y=I.yaw;const re=-I.vx*Math.sin(I.yaw)-I.vz*Math.cos(I.yaw),ae=I.vx*Math.cos(I.yaw)-I.vz*Math.sin(I.yaw),Te=Math.hypot(I.vx,I.vz),qe=Te>.6&&I.ground;E+=z*Te*(I.crouched?3.2:2.3);const Qe=re<-.3?-1:1,st=qe&&Math.abs(ae)>.5?$t.clamp(Math.atan2(ae,Math.abs(re)+.01)*Qe*-1,-.85,.85):0;D.v=k(D.v,st,10,z),r.rotation.y=D.v,c.rotation.y=-D.v;const at=Math.min(.85,Te*.085)*(I.sprinting?1.15:1);let $=.95+(qe?Math.abs(Math.cos(E))*.04:0);for(const ge of a){const Ce=Math.sin(E+(ge.side>0?0:Math.PI));let $e=qe?Ce*at*Qe:0,rt=qe?-Math.max(0,Math.cos(E+(ge.side>0?0:Math.PI)))*at*1.3:0;I.ground||($e=ge.side>0?.55:-.15,rt=ge.side>0?-.9:-.4),I.crouched&&($e=1.25+$e*.4,rt=-1.95+rt*.3),I.slide>0&&($e=ge.side>0?1.35:.6,rt=ge.side>0?-.15:-1.6),ge.thigh.rotation.x=k(ge.thigh.rotation.x,$e,18,z),ge.shin.rotation.x=k(ge.shin.rotation.x,rt,18,z)}I.crouched&&($=.6),I.slide>0&&($=.45),r.position.y=k(r.position.y,$,16,z);const j=I.slide>0?.55:I.sprinting?-.2:0;c.rotation.x=k(c.rotation.x,j+I.pitch*.3,14,z),h.rotation.x=I.pitch*.4-j*.6;const ve=I.sprinting&&!I.aiming?1:0;if(f.rotation.x=k(f.rotation.x,I.pitch*.7-j-ve*.6,18,z),f.rotation.y=k(f.rotation.y,ve*.5,12,z),m.visible=V-this.flashAt<.06,m.visible&&(m.material.rotation=Math.random()*6),W){P+=z;const ge=Math.min(1,P/.45);s.rotation.x=-ge*ge*1.45,s.position.y=-ge*.15,i.visible=P<2.2,v.visible=!1}else{s.rotation.x=0,s.position.y=0,i.visible=!0,v.visible=!0,S=Math.max(0,S-z);const ge=1-S*.6;s.scale.set(ge,ge,ge)}if(U=Math.max(0,U-z),t.emissive.setRGB(U>0?.6:I.protect>0?.05:0,U>0?.08:I.protect>0?.25:0,U>0?.05:I.protect>0?.32:0),!W){B(I);const ge=J?J.distanceTo(i.position):10,Ce=$t.clamp(ge*.085,1.5,6);v.scale.set(Ce,Ce/4,1),v.position.y=(I.crouched?1.6:2.05)+(I.slide>0?-.4:0)}},dispose(){i.traverse(I=>{I.isMesh&&I.geometry.dispose()}),t.dispose(),p.dispose(),v.material.dispose(),m.material.dispose()}}}const Qs=new it,ss=new hi,qc=new R,Br=new R,Df=new Xe,Lf=.1,$c=new R(0,0,1),rs=new it().makeScale(0,0,0);class wb{constructor(e){this.scene=e,this.maxP=360,this.particles=new fa(new Lt(1,1,1),new Bn({color:"#ffffff"}),this.maxP),this.particles.instanceMatrix.setUsage(rc),this.particles.frustumCulled=!1,this.p=Array.from({length:this.maxP},()=>({pos:new R,vel:new R,life:0,max:1,size:.04,gravity:0,drag:0,spin:0}));for(let i=0;i<this.maxP;i++)this.particles.setMatrixAt(i,rs),this.particles.setColorAt(i,Df.set("#ffffff"));this.pCursor=0,e.add(this.particles),this.tracerCount=0,this.maxT=48;const t=new Lt(1,1,1).translate(0,0,.5);this.tracers=new fa(t,new Bn({color:"#ffe3a3",transparent:!0,opacity:.85,blending:ri,depthWrite:!1}),this.maxT),this.tracerOpacity=new Hl(new Float32Array(this.maxT),1),this.tracerOpacity.setUsage(rc),t.setAttribute("tracerOpacity",this.tracerOpacity),this.tracers.material.onBeforeCompile=i=>{i.vertexShader=`attribute float tracerOpacity; varying float vTracerOpacity;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vTracerOpacity = tracerOpacity;`),i.fragmentShader=`varying float vTracerOpacity;
`+i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.a *= vTracerOpacity;`)},this.tracers.instanceMatrix.setUsage(rc),this.tracers.frustumCulled=!1,this.t=Array.from({length:this.maxT},()=>({from:new R,dir:new R,len:0,travelled:0,life:0}));for(let i=0;i<this.maxT;i++)this.tracers.setMatrixAt(i,rs);this.tCursor=0,e.add(this.tracers),this.maxD=160,this.decals=new fa(new un(1,1),new ai({map:nb(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),this.maxD),this.decals.frustumCulled=!1;for(let i=0;i<this.maxD;i++)this.decals.setMatrixAt(i,rs);this.dCursor=0,e.add(this.decals),this.glows=Array.from({length:24},()=>{const i=new fo(new uo({map:Xa(),color:"#ffd28a",blending:ri,depthWrite:!1,transparent:!0}));return i.visible=!1,e.add(i),{s:i,life:0,max:1,size:1}}),this.gCursor=0,this.pillars=Array.from({length:6},()=>{const i=new Ze(new Yt(.7,.7,4,20,1,!0),new Bn({color:"#7fe8ff",transparent:!0,opacity:0,blending:ri,depthWrite:!1,side:ni}));return i.visible=!1,e.add(i),{m:i,life:0}}),this.pillarCursor=0,this.light=new go("#ffb560",0,9,2),e.add(this.light),this.lightLife=0}emit(e,t,i,s=.4,r=.04,o=14,a=1.5){const c=this.p[this.pCursor];this.particles.setColorAt(this.pCursor,Df.set(i)),this.particles.instanceColor.needsUpdate=!0,this.pCursor=(this.pCursor+1)%this.maxP,c.pos.copy(e),c.vel.copy(t),c.life=c.max=s,c.size=r,c.gravity=o,c.drag=a,c.spin=Math.random()*10}impact(e,t,{surface:i="concrete",decal:s=!0}={}){const o=(t?Br.set(t.x,t.y,t.z):Br.set(0,1,0)).clone();for(let a=0;a<6;a++){const c=o.clone().multiplyScalar(2+Math.random()*3).add(new R((Math.random()-.5)*4,Math.random()*2.5,(Math.random()-.5)*4));this.emit(e,c,a<3?"#ffd27a":i==="wood"?"#a77c4d":"#d9d5cc",.25+Math.random()*.2,a<3?.025:.05,14)}for(let a=0;a<3;a++)this.emit(e,o.clone().multiplyScalar(.8).add(new R(Math.random()-.5,Math.random()*.6,Math.random()-.5)),"#cfcac0",.6,.12,-.6,3);this.glow(e,.6,.06,"#ffd9a0"),s&&t&&this.decal(e,o)}decal(e,t){ss.setFromUnitVectors($c,t),ss.multiply(new hi().setFromAxisAngle($c,Math.random()*Math.PI*2));const i=.11+Math.random()*.05;Qs.compose(Br.copy(e).addScaledVector(t,.004),ss,qc.set(i,i,i)),this.decals.setMatrixAt(this.dCursor,Qs),this.decals.instanceMatrix.needsUpdate=!0,this.dCursor=(this.dCursor+1)%this.maxD}blood(e,t,i=!1){for(let s=0;s<(i?14:8);s++){const r=new R(t.x,t.y,t.z).multiplyScalar(2+Math.random()*2).add(new R((Math.random()-.5)*3,Math.random()*2.5,(Math.random()-.5)*3));this.emit(e,r,s%3?"#b3262a":"#7a1418",.45,.045+Math.random()*.03,12)}}tracer(e,t,i=260){this.tracerCount++;const s=this.t[this.tCursor];this.tCursor=(this.tCursor+1)%this.maxT,s.from.copy(e),s.dir.subVectors(t,e),s.len=s.dir.length(),s.dir.normalize(),s.travelled=Math.min(s.len,3.5),s.life=Lf,s.speed=i,this.drawTracer((this.tCursor+this.maxT-1)%this.maxT)}glow(e,t=1,i=.06,s="#ffd28a"){const r=this.glows[this.gCursor];this.gCursor=(this.gCursor+1)%this.glows.length,r.s.position.copy(e),r.s.material.color.set(s),r.s.visible=!0,r.life=r.max=i,r.size=t,r.s.scale.setScalar(t)}muzzle(e,t=!1){this.glow(e,t?.9:.7,.05),this.light.position.copy(e),this.light.intensity=t?14:8,this.lightLife=.05}death(e,t){for(let i=0;i<26;i++){const s=new R((Math.random()-.5)*5,Math.random()*5,(Math.random()-.5)*5);this.emit(e.clone().add(new R(0,.6+Math.random()*.9,0)),s,i%2?t:"#e8e4da",.8+Math.random()*.4,.07+Math.random()*.06,9,2)}}respawn(e){const t=this.pillars[this.pillarCursor];this.pillarCursor=(this.pillarCursor+1)%this.pillars.length,t.m.position.set(e.x,e.y+2,e.z),t.m.visible=!0,t.life=.8;for(let i=0;i<16;i++){const s=i/16*Math.PI*2;this.emit(new R(e.x+Math.cos(s)*.6,e.y+.1,e.z+Math.sin(s)*.6),new R(Math.cos(s)*.4,2.5+Math.random()*2,Math.sin(s)*.4),"#9ff0ff",.9,.06,-1,1)}}drawTracer(e){const t=this.t[e];if(this.tracerOpacity.setX(e,t.life/Lf),this.tracerOpacity.needsUpdate=!0,t.life<=0)this.tracers.setMatrixAt(e,rs);else{const i=Math.min(t.len,Math.max(.01,t.travelled)),s=Math.max(0,i-3.5);ss.setFromUnitVectors($c,t.dir),Qs.compose(Br.copy(t.from).addScaledVector(t.dir,s),ss,qc.set(.018,.018,Math.max(.01,i-s))),this.tracers.setMatrixAt(e,Qs)}this.tracers.instanceMatrix.needsUpdate=!0}clear(){for(let e=0;e<this.maxT;e++)this.t[e].life=0,this.drawTracer(e);for(let e=0;e<this.maxP;e++)this.p[e].life=0,this.particles.setMatrixAt(e,rs);for(let e=0;e<this.maxD;e++)this.decals.setMatrixAt(e,rs);this.particles.instanceMatrix.needsUpdate=this.decals.instanceMatrix.needsUpdate=!0;for(const e of this.glows)e.life=0,e.s.visible=!1;for(const e of this.pillars)e.life=0,e.m.visible=!1;this.lightLife=this.light.intensity=0,this.tCursor=this.pCursor=this.dCursor=this.gCursor=this.pillarCursor=0}update(e){for(let t=0;t<this.maxP;t++){const i=this.p[t];if(i.life<=0)continue;if(i.life-=e,i.life<=0){this.particles.setMatrixAt(t,rs);continue}i.vel.y-=i.gravity*e,i.vel.multiplyScalar(Math.exp(-i.drag*e)),i.pos.addScaledVector(i.vel,e),i.pos.y<.02&&i.gravity>0&&(i.pos.y=.02,i.vel.y*=-.3,i.vel.x*=.6,i.vel.z*=.6);const s=i.life/i.max,r=i.size*(.4+.6*s);ss.setFromAxisAngle(Br.set(.3,1,.2).normalize(),i.spin*i.life),Qs.compose(i.pos,ss,qc.set(r,r,r)),this.particles.setMatrixAt(t,Qs)}this.particles.instanceMatrix.needsUpdate=!0;for(let t=0;t<this.maxT;t++){const i=this.t[t];i.life<=0||(i.life=Math.max(0,i.life-e),i.travelled+=i.speed*e,this.drawTracer(t))}this.tracers.instanceMatrix.needsUpdate=!0;for(const t of this.glows)t.life<=0||(t.life-=e,t.s.visible=t.life>0,t.s.material.opacity=Math.max(0,t.life/t.max));for(const t of this.pillars)t.life<=0||(t.life-=e,t.m.visible=t.life>0,t.m.material.opacity=Math.max(0,t.life)*.55,t.m.scale.set(1+(.8-t.life)*.5,1,1+(.8-t.life)*.5));this.lightLife-=e,this.lightLife<=0&&(this.light.intensity=0)}}const If=[[.09,2e3,.32,1400,140,.75],[.07,2600,.22,1400,190,.5],[.05,2e3,.1,1e3,140,.3],[.075,2500,.26,1700,165,.6],[.1,1500,.4,1050,115,.95],[.14,1100,.6,900,88,1.15],[.12,1700,1.05,1100,78,1.2]];class Ab{constructor(){this.ctx=null,this.enabled=!0,this.volume=.8}ensure(){if(!this.enabled)return null;try{if(!this.ctx){this.ctx=new AudioContext,this.master=this.ctx.createGain(),this.master.gain.value=this.volume;const e=this.ctx.createDynamicsCompressor();e.threshold.value=-14,e.ratio.value=4,this.master.connect(e).connect(this.ctx.destination);const t=this.ctx.sampleRate;this.noise=this.ctx.createBuffer(1,t,this.ctx.sampleRate);const i=this.noise.getChannelData(0);for(let s=0;s<t;s++)i[s]=Math.random()*2-1}return this.ctx.state==="suspended"&&this.ctx.resume(),this.ctx}catch{return null}}out(e=0,t=1){const i=this.ctx.createGain();if(i.gain.value=t,e&&this.ctx.createStereoPanner){const s=this.ctx.createStereoPanner();s.pan.value=Math.max(-1,Math.min(1,e)),i.connect(s).connect(this.master)}else i.connect(this.master);return i}noiseBurst(e,{t=0,dur:i=.1,gain:s=.5,type:r="bandpass",freq:o=1800,q:a=.8,sweep:c=null,attack:l=.002}={}){const h=this.ctx,u=h.currentTime+t,f=h.createBufferSource();f.buffer=this.noise,f.playbackRate.value=.8+Math.random()*.4;const d=h.createBiquadFilter();d.type=r,d.frequency.setValueAtTime(o,u),d.Q.value=a,c&&d.frequency.exponentialRampToValueAtTime(c,u+i);const g=h.createGain();g.gain.setValueAtTime(1e-4,u),g.gain.exponentialRampToValueAtTime(s,u+l),g.gain.exponentialRampToValueAtTime(1e-4,u+i),f.connect(d).connect(g).connect(e),f.start(u,Math.random()*.5),f.stop(u+i+.05)}tone(e,{t=0,dur:i=.1,gain:s=.3,freq:r=440,end:o=null,type:a="sine",attack:c=.003}={}){const l=this.ctx,h=l.currentTime+t,u=l.createOscillator(),f=l.createGain();u.type=a,u.frequency.setValueAtTime(r,h),o&&u.frequency.exponentialRampToValueAtTime(o,h+i),f.gain.setValueAtTime(1e-4,h),f.gain.exponentialRampToValueAtTime(s,h+c),f.gain.exponentialRampToValueAtTime(1e-4,h+i),u.connect(f).connect(e),u.start(h),u.stop(h+i+.05)}shot(e=0,t=0,i=0){if(!this.ensure())return;const s=Math.min(1,t/60),r=t?Math.max(.04,.55/(1+t*.12)):.6,o=this.out(i,r);let a=o;if(t>4){const g=this.ctx.createBiquadFilter();g.type="lowpass",g.frequency.value=7e3-s*5600,g.connect(o),a=g}const[c,l,h,u,f,d]=If[e]||If[0];if(this.noiseBurst(a,{dur:c,gain:.9,freq:l,q:.6,sweep:700}),this.noiseBurst(a,{dur:h,gain:.35+(h>.4?.15:0),type:"lowpass",freq:u,sweep:160,attack:.004}),this.tone(a,{dur:.1+h*.12,gain:d,freq:f,end:40,type:"sine"}),this.tone(a,{dur:.04,gain:.18,freq:l*.46,end:300,type:"square"}),e===5&&!t){this.rack(a,.25);return}if(e===6&&!t){this.rack(a,.5,.3);return}t||this.noiseBurst(a,{t:.05,dur:.035,gain:.07,freq:5200,q:4})}rack(e,t,i=.2){this.noiseBurst(e,{t,dur:.07,gain:.5,freq:1500,q:2,sweep:2600}),this.noiseBurst(e,{t:t+i,dur:.06,gain:.6,freq:2300,q:2.5,sweep:1100}),this.tone(e,{t:t+i+.03,dur:.04,gain:.2,freq:320,end:120,type:"triangle"})}swing(){if(!this.ensure())return;const e=this.out(.1,.4);this.noiseBurst(e,{dur:.18,gain:.6,freq:900,q:.7,sweep:3200,attack:.02})}pickup(){if(!this.ensure())return;const e=this.out(0,.4);this.tone(e,{dur:.08,gain:.25,freq:660,type:"triangle"}),this.tone(e,{t:.07,dur:.12,gain:.25,freq:990,type:"triangle"}),this.noiseBurst(e,{t:.02,dur:.06,gain:.4,freq:2400,q:3})}dry(){if(!this.ensure())return;const e=this.out(0,.5);this.tone(e,{dur:.03,gain:.3,freq:2400,end:1200,type:"square"})}reload(e=0){if(!this.ensure())return;const t=this.out(.15,.5);if(e===5){this.noiseBurst(t,{t:.24,dur:.05,gain:.45,freq:1500,q:3}),this.noiseBurst(t,{t:.32,dur:.04,gain:.6,freq:2600,q:4});return}const i=e===1?[.14,.75,.98]:[.12,.55,.72].map(s=>s*ci[e].reload);this.noiseBurst(t,{t:i[0],dur:.05,gain:.5,freq:3200,q:3}),this.tone(t,{t:i[0],dur:.06,gain:.12,freq:1700,end:900,type:"triangle"}),this.noiseBurst(t,{t:i[1],dur:.04,gain:.6,freq:2400,q:4}),this.noiseBurst(t,{t:i[1]+.06,dur:.05,gain:.7,freq:1600,q:3}),this.noiseBurst(t,{t:i[2],dur:.12,gain:.35,freq:1200,q:1,sweep:3800}),this.noiseBurst(t,{t:i[2]+.15,dur:.05,gain:.7,freq:2800,q:3})}swap(){if(!this.ensure())return;const e=this.out(0,.35);this.noiseBurst(e,{dur:.08,gain:.5,freq:2200,q:2}),this.noiseBurst(e,{t:.14,dur:.05,gain:.5,freq:3e3,q:3})}step(e=1){if(!this.ensure())return;const t=this.out((Math.random()-.5)*.2,.18*e);this.noiseBurst(t,{dur:.07,gain:.6,type:"lowpass",freq:480+Math.random()*200,sweep:120})}jump(){if(!this.ensure())return;const e=this.out(0,.2);this.noiseBurst(e,{dur:.1,gain:.5,type:"lowpass",freq:700,sweep:200})}land(e=8){if(!this.ensure())return;const t=this.out(0,Math.min(.45,.1+e*.025));this.noiseBurst(t,{dur:.14,gain:.8,type:"lowpass",freq:380,sweep:90}),this.tone(t,{dur:.1,gain:.3,freq:90,end:40})}slide(){if(!this.ensure())return;const e=this.out(0,.25);this.noiseBurst(e,{dur:.55,gain:.4,freq:900,q:.6,sweep:300,attack:.03})}hit(e=!1){if(!this.ensure())return;const t=this.out(0,.5);this.tone(t,{dur:.05,gain:.35,freq:e?1900:1250,end:e?1700:1e3,type:"triangle"}),e&&this.tone(t,{t:.03,dur:.18,gain:.25,freq:2600,end:2500,type:"sine"})}kill(e=1){if(!this.ensure())return;const t=this.out(0,.45),i=520+Math.min(e,6)*40;this.tone(t,{dur:.09,gain:.3,freq:i,type:"triangle"}),this.tone(t,{t:.08,dur:.18,gain:.3,freq:i*1.5,type:"triangle"})}hurt(e=0){if(!this.ensure())return;const t=this.out(e,.5);this.tone(t,{dur:.16,gain:.5,freq:110,end:55,type:"sawtooth"}),this.noiseBurst(t,{dur:.1,gain:.3,type:"lowpass",freq:600})}beep(e=!1){if(!this.ensure())return;const t=this.out(0,.35);this.tone(t,{dur:e?.35:.12,gain:.35,freq:e?1320:880,type:"square"})}ui(){if(!this.ensure())return;const e=this.out(0,.25);this.tone(e,{dur:.05,gain:.2,freq:660,end:990,type:"triangle"})}get uiReady(){return!!this.ctx||!!navigator.userActivation?.hasBeenActive}switchTick(){if(!this.uiReady||!this.ensure())return;const e=this.out(0,.16);this.noiseBurst(e,{dur:.022,gain:.7,freq:3600,q:5,attack:.001}),this.tone(e,{dur:.018,gain:.16,freq:1500,end:700,type:"square",attack:.001})}switchThrow(){if(!this.uiReady||!this.ensure())return;const e=this.out(0,.34);this.noiseBurst(e,{dur:.03,gain:.8,freq:2300,q:3,attack:.001}),this.noiseBurst(e,{t:.045,dur:.05,gain:.9,freq:1100,q:2,attack:.001}),this.tone(e,{t:.045,dur:.06,gain:.35,freq:170,end:70})}switchBack(){if(!this.uiReady||!this.ensure())return;const e=this.out(0,.26);this.noiseBurst(e,{dur:.04,gain:.8,freq:1300,q:2,attack:.001}),this.tone(e,{dur:.05,gain:.25,freq:130,end:60})}relay(){if(!this.uiReady||!this.ensure())return;const e=this.out(0,.4);this.noiseBurst(e,{dur:.05,gain:.8,freq:800,q:1.4,attack:.001}),this.tone(e,{dur:.22,gain:.22,freq:100,end:98,type:"sawtooth",attack:.01})}death(){if(!this.ensure())return;const e=this.out(0,.5);this.tone(e,{dur:.6,gain:.35,freq:300,end:70,type:"triangle"})}}class Rb{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(e){this.flush(),this._parts.push(e)}append(e){this._pieces.push(e)}flush(){if(this._pieces.length>0){const e=new Uint8Array(this._pieces);this._parts.push(e),this._pieces=[]}}toArrayBuffer(){const e=[];for(const t of this._parts)e.push(t);return Pb(e).buffer}}function Pb(n){let e=0;for(const s of n)e+=s.byteLength;const t=new Uint8Array(e);let i=0;for(const s of n){const r=new Uint8Array(s.buffer,s.byteOffset,s.byteLength);t.set(r,i),i+=s.byteLength}return t}function Qd(n){return new Db(n).unpack()}function e0(n){const e=new Lb,t=e.pack(n);return t instanceof Promise?t.then(()=>e.getBuffer()):e.getBuffer()}class Db{constructor(e){this.index=0,this.dataBuffer=e,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){const e=this.unpack_uint8();if(e<128)return e;if((e^224)<32)return(e^224)-32;let t;if((t=e^160)<=15)return this.unpack_raw(t);if((t=e^176)<=15)return this.unpack_string(t);if((t=e^144)<=15)return this.unpack_array(t);if((t=e^128)<=15)return this.unpack_map(t);switch(e){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:return;case 213:return;case 214:return;case 215:return;case 216:return t=this.unpack_uint16(),this.unpack_string(t);case 217:return t=this.unpack_uint32(),this.unpack_string(t);case 218:return t=this.unpack_uint16(),this.unpack_raw(t);case 219:return t=this.unpack_uint32(),this.unpack_raw(t);case 220:return t=this.unpack_uint16(),this.unpack_array(t);case 221:return t=this.unpack_uint32(),this.unpack_array(t);case 222:return t=this.unpack_uint16(),this.unpack_map(t);case 223:return t=this.unpack_uint32(),this.unpack_map(t)}}unpack_uint8(){const e=this.dataView[this.index]&255;return this.index++,e}unpack_uint16(){const e=this.read(2),t=(e[0]&255)*256+(e[1]&255);return this.index+=2,t}unpack_uint32(){const e=this.read(4),t=((e[0]*256+e[1])*256+e[2])*256+e[3];return this.index+=4,t}unpack_uint64(){const e=this.read(8),t=((((((e[0]*256+e[1])*256+e[2])*256+e[3])*256+e[4])*256+e[5])*256+e[6])*256+e[7];return this.index+=8,t}unpack_int8(){const e=this.unpack_uint8();return e<128?e:e-256}unpack_int16(){const e=this.unpack_uint16();return e<32768?e:e-65536}unpack_int32(){const e=this.unpack_uint32();return e<2**31?e:e-2**32}unpack_int64(){const e=this.unpack_uint64();return e<2**63?e:e-2**64}unpack_raw(e){if(this.length<this.index+e)throw new Error(`BinaryPackFailure: index is out of range ${this.index} ${e} ${this.length}`);const t=this.dataBuffer.slice(this.index,this.index+e);return this.index+=e,t}unpack_string(e){const t=this.read(e);let i=0,s="",r,o;for(;i<e;)r=t[i],r<160?(o=r,i++):(r^192)<32?(o=(r&31)<<6|t[i+1]&63,i+=2):(r^224)<16?(o=(r&15)<<12|(t[i+1]&63)<<6|t[i+2]&63,i+=3):(o=(r&7)<<18|(t[i+1]&63)<<12|(t[i+2]&63)<<6|t[i+3]&63,i+=4),s+=String.fromCodePoint(o);return this.index+=e,s}unpack_array(e){const t=new Array(e);for(let i=0;i<e;i++)t[i]=this.unpack();return t}unpack_map(e){const t={};for(let i=0;i<e;i++){const s=this.unpack();t[s]=this.unpack()}return t}unpack_float(){const e=this.unpack_uint32(),t=e>>31,i=(e>>23&255)-127,s=e&8388607|8388608;return(t===0?1:-1)*s*2**(i-23)}unpack_double(){const e=this.unpack_uint32(),t=this.unpack_uint32(),i=e>>31,s=(e>>20&2047)-1023,o=(e&1048575|1048576)*2**(s-20)+t*2**(s-52);return(i===0?1:-1)*o}read(e){const t=this.index;if(t+e<=this.length)return this.dataView.subarray(t,t+e);throw new Error("BinaryPackFailure: read index out of range")}}class Lb{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(e){if(typeof e=="string")this.pack_string(e);else if(typeof e=="number")Math.floor(e)===e?this.pack_integer(e):this.pack_double(e);else if(typeof e=="boolean")e===!0?this._bufferBuilder.append(195):e===!1&&this._bufferBuilder.append(194);else if(e===void 0)this._bufferBuilder.append(192);else if(typeof e=="object")if(e===null)this._bufferBuilder.append(192);else{const t=e.constructor;if(e instanceof Array){const i=this.pack_array(e);if(i instanceof Promise)return i.then(()=>this._bufferBuilder.flush())}else if(e instanceof ArrayBuffer)this.pack_bin(new Uint8Array(e));else if("BYTES_PER_ELEMENT"in e){const i=e;this.pack_bin(new Uint8Array(i.buffer,i.byteOffset,i.byteLength))}else if(e instanceof Date)this.pack_string(e.toString());else{if(e instanceof Blob)return e.arrayBuffer().then(i=>{this.pack_bin(new Uint8Array(i)),this._bufferBuilder.flush()});if(t==Object||t.toString().startsWith("class")){const i=this.pack_object(e);if(i instanceof Promise)return i.then(()=>this._bufferBuilder.flush())}else throw new Error(`Type "${t.toString()}" not yet supported`)}}else throw new Error(`Type "${typeof e}" not yet supported`);this._bufferBuilder.flush()}pack_bin(e){const t=e.length;if(t<=15)this.pack_uint8(160+t);else if(t<=65535)this._bufferBuilder.append(218),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(219),this.pack_uint32(t);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(e)}pack_string(e){const t=this._textEncoder.encode(e),i=t.length;if(i<=15)this.pack_uint8(176+i);else if(i<=65535)this._bufferBuilder.append(216),this.pack_uint16(i);else if(i<=4294967295)this._bufferBuilder.append(217),this.pack_uint32(i);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(t)}pack_array(e){const t=e.length;if(t<=15)this.pack_uint8(144+t);else if(t<=65535)this._bufferBuilder.append(220),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(221),this.pack_uint32(t);else throw new Error("Invalid length");const i=s=>{if(s<t){const r=this.pack(e[s]);return r instanceof Promise?r.then(()=>i(s+1)):i(s+1)}};return i(0)}pack_integer(e){if(e>=-32&&e<=127)this._bufferBuilder.append(e&255);else if(e>=0&&e<=255)this._bufferBuilder.append(204),this.pack_uint8(e);else if(e>=-128&&e<=127)this._bufferBuilder.append(208),this.pack_int8(e);else if(e>=0&&e<=65535)this._bufferBuilder.append(205),this.pack_uint16(e);else if(e>=-32768&&e<=32767)this._bufferBuilder.append(209),this.pack_int16(e);else if(e>=0&&e<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(e);else if(e>=-2147483648&&e<=2147483647)this._bufferBuilder.append(210),this.pack_int32(e);else if(e>=-9223372036854776e3&&e<=9223372036854776e3)this._bufferBuilder.append(211),this.pack_int64(e);else if(e>=0&&e<=18446744073709552e3)this._bufferBuilder.append(207),this.pack_uint64(e);else throw new Error("Invalid integer")}pack_double(e){let t=0;e<0&&(t=1,e=-e);const i=Math.floor(Math.log(e)/Math.LN2),s=e/2**i-1,r=Math.floor(s*2**52),o=2**32,a=t<<31|i+1023<<20|r/o&1048575,c=r%o;this._bufferBuilder.append(203),this.pack_int32(a),this.pack_int32(c)}pack_object(e){const t=Object.keys(e),i=t.length;if(i<=15)this.pack_uint8(128+i);else if(i<=65535)this._bufferBuilder.append(222),this.pack_uint16(i);else if(i<=4294967295)this._bufferBuilder.append(223),this.pack_uint32(i);else throw new Error("Invalid length");const s=r=>{if(r<t.length){const o=t[r];if(e.hasOwnProperty(o)){this.pack(o);const a=this.pack(e[o]);if(a instanceof Promise)return a.then(()=>s(r+1))}return s(r+1)}};return s(0)}pack_uint8(e){this._bufferBuilder.append(e)}pack_uint16(e){this._bufferBuilder.append(e>>8),this._bufferBuilder.append(e&255)}pack_uint32(e){const t=e&4294967295;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255)}pack_uint64(e){const t=e/4294967296,i=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((i&4278190080)>>>24),this._bufferBuilder.append((i&16711680)>>>16),this._bufferBuilder.append((i&65280)>>>8),this._bufferBuilder.append(i&255)}pack_int8(e){this._bufferBuilder.append(e&255)}pack_int16(e){this._bufferBuilder.append((e&65280)>>8),this._bufferBuilder.append(e&255)}pack_int32(e){this._bufferBuilder.append(e>>>24&255),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255)}pack_int64(e){const t=Math.floor(e/4294967296),i=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((i&4278190080)>>>24),this._bufferBuilder.append((i&16711680)>>>16),this._bufferBuilder.append((i&65280)>>>8),this._bufferBuilder.append(i&255)}constructor(){this._bufferBuilder=new Rb,this._textEncoder=new TextEncoder}}let t0=!0,n0=!0;function $r(n,e,t){const i=n.match(e);return i&&i.length>=t&&parseFloat(i[t],10)}function Cs(n,e,t){if(!n.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,"addEventListener").writable){Gh("Unable to polyfill events");return}const s=n.RTCPeerConnection.prototype,r=s.addEventListener;s.addEventListener=function(a,c){if(a!==e)return r.apply(this,arguments);const l=h=>{const u=t(h);u&&(c.handleEvent?c.handleEvent(u):c(u))};return this._eventMap=this._eventMap||{},this._eventMap[e]||(this._eventMap[e]=new Map),this._eventMap[e].set(c,l),r.apply(this,[a,l])};const o=s.removeEventListener;s.removeEventListener=function(a,c){if(a!==e||!this._eventMap||!this._eventMap[e])return o.apply(this,arguments);if(!this._eventMap[e].has(c))return o.apply(this,arguments);const l=this._eventMap[e].get(c);return this._eventMap[e].delete(c),this._eventMap[e].size===0&&delete this._eventMap[e],Object.keys(this._eventMap).length===0&&delete this._eventMap,o.apply(this,[a,l])},Object.defineProperty(s,"on"+e,{get(){return this["_on"+e]},set(a){this["_on"+e]&&(this.removeEventListener(e,this["_on"+e]),delete this["_on"+e]),a&&this.addEventListener(e,this["_on"+e]=a)},enumerable:!0,configurable:!0})}function Ib(n){return typeof n!="boolean"?new Error("Argument type: "+typeof n+". Please use a boolean."):(t0=n,n?"adapter.js logging disabled":"adapter.js logging enabled")}function Ub(n){return typeof n!="boolean"?new Error("Argument type: "+typeof n+". Please use a boolean."):(n0=!n,"adapter.js deprecation warnings "+(n?"disabled":"enabled"))}function Gh(){if(typeof window=="object"){if(t0)return;typeof console<"u"&&typeof console.log=="function"&&console.log.apply(console,arguments)}}function Hh(n,e){n0&&console.warn(n+" is deprecated, please use "+e+" instead.")}function Nb(n){const e={browser:null,version:null};if(typeof n>"u"||!n.navigator||!n.navigator.userAgent)return e.browser="Not a browser.",e;const{navigator:t}=n;if(t.userAgentData&&t.userAgentData.brands){const i=t.userAgentData.brands.find(s=>s.brand==="Chromium");if(i){const s=parseInt(i.version,10);if(s>=90)return{browser:"chrome",version:s}}}if(t.mozGetUserMedia)e.browser="firefox",e.version=parseInt($r(t.userAgent,/Firefox\/(\d+)\./,1));else if(t.webkitGetUserMedia||n.isSecureContext===!1&&n.webkitRTCPeerConnection)e.browser="chrome",e.version=parseInt($r(t.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(n.RTCPeerConnection&&t.userAgent.match(/AppleWebKit\/(\d+)\./))e.browser="safari",e.version=parseInt($r(t.userAgent,/AppleWebKit\/(\d+)\./,1)),e.supportsUnifiedPlan=n.RTCRtpTransceiver&&"currentDirection"in n.RTCRtpTransceiver.prototype,e._safariVersion=$r(t.userAgent,/Version\/(\d+(\.?\d+))/,1);else return e.browser="Not a supported browser.",e;return e}function Uf(n){return Object.prototype.toString.call(n)==="[object Object]"}function i0(n){return Uf(n)?Object.keys(n).reduce(function(e,t){const i=Uf(n[t]),s=i?i0(n[t]):n[t],r=i&&!Object.keys(s).length;return s===void 0||r?e:Object.assign(e,{[t]:s})},{}):n}function Jl(n,e,t){!e||t.has(e.id)||(t.set(e.id,e),Object.keys(e).forEach(i=>{i.endsWith("Id")?Jl(n,n.get(e[i]),t):i.endsWith("Ids")&&e[i].forEach(s=>{Jl(n,n.get(s),t)})}))}function Nf(n,e,t){const i=t?"outbound-rtp":"inbound-rtp",s=new Map;if(e===null)return s;const r=[];return n.forEach(o=>{o.type==="track"&&o.trackIdentifier===e.id&&r.push(o)}),r.forEach(o=>{n.forEach(a=>{a.type===i&&a.trackId===o.id&&Jl(n,a,s)})}),s}const kf=Gh;function s0(n,e){if(e.version>=64)return;const t=n&&n.navigator;if(!t.mediaDevices)return;const i=function(a){if(typeof a!="object"||a.mandatory||a.optional)return a;const c={};return Object.keys(a).forEach(l=>{if(l==="require"||l==="advanced"||l==="mediaSource")return;const h=typeof a[l]=="object"?a[l]:{ideal:a[l]};h.exact!==void 0&&typeof h.exact=="number"&&(h.min=h.max=h.exact);const u=function(f,d){return f?f+d.charAt(0).toUpperCase()+d.slice(1):d==="deviceId"?"sourceId":d};if(h.ideal!==void 0){c.optional=c.optional||[];let f={};typeof h.ideal=="number"?(f[u("min",l)]=h.ideal,c.optional.push(f),f={},f[u("max",l)]=h.ideal,c.optional.push(f)):(f[u("",l)]=h.ideal,c.optional.push(f))}h.exact!==void 0&&typeof h.exact!="number"?(c.mandatory=c.mandatory||{},c.mandatory[u("",l)]=h.exact):["min","max"].forEach(f=>{h[f]!==void 0&&(c.mandatory=c.mandatory||{},c.mandatory[u(f,l)]=h[f])})}),a.advanced&&(c.optional=(c.optional||[]).concat(a.advanced)),c},s=function(a,c){if(e.version>=61)return c(a);if(a=JSON.parse(JSON.stringify(a)),a&&typeof a.audio=="object"){const l=function(h,u,f){u in h&&!(f in h)&&(h[f]=h[u],delete h[u])};a=JSON.parse(JSON.stringify(a)),l(a.audio,"autoGainControl","googAutoGainControl"),l(a.audio,"noiseSuppression","googNoiseSuppression"),a.audio=i(a.audio)}if(a&&typeof a.video=="object"){let l=a.video.facingMode;l=l&&(typeof l=="object"?l:{ideal:l});const h=e.version<66;if(l&&(l.exact==="user"||l.exact==="environment"||l.ideal==="user"||l.ideal==="environment")&&!(t.mediaDevices.getSupportedConstraints&&t.mediaDevices.getSupportedConstraints().facingMode&&!h)){delete a.video.facingMode;let u;if(l.exact==="environment"||l.ideal==="environment"?u=["back","rear"]:(l.exact==="user"||l.ideal==="user")&&(u=["front"]),u)return t.mediaDevices.enumerateDevices().then(f=>{f=f.filter(g=>g.kind==="videoinput");let d=f.find(g=>u.some(_=>g.label.toLowerCase().includes(_)));return!d&&f.length&&u.includes("back")&&(d=f[f.length-1]),d&&(a.video.deviceId=l.exact?{exact:d.deviceId}:{ideal:d.deviceId}),a.video=i(a.video),kf("chrome: "+JSON.stringify(a)),c(a)})}a.video=i(a.video)}return kf("chrome: "+JSON.stringify(a)),c(a)},r=function(a){return e.version>=64?a:{name:{PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"}[a.name]||a.name,message:a.message,constraint:a.constraint||a.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}},o=function(a,c,l){s(a,h=>{t.webkitGetUserMedia(h,c,u=>{l&&l(r(u))})})};if(t.getUserMedia=o.bind(t),t.mediaDevices.getUserMedia){const a=t.mediaDevices.getUserMedia.bind(t.mediaDevices);t.mediaDevices.getUserMedia=function(c){return s(c,l=>a(l).then(h=>{if(l.audio&&!h.getAudioTracks().length||l.video&&!h.getVideoTracks().length)throw h.getTracks().forEach(u=>{u.stop()}),new DOMException("","NotFoundError");return h},h=>Promise.reject(r(h))))}}}function r0(n){n.MediaStream=n.MediaStream||n.webkitMediaStream}function o0(n,e){if(!(e.version>102))if(typeof n=="object"&&n.RTCPeerConnection&&!("ontrack"in n.RTCPeerConnection.prototype)){Object.defineProperty(n.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(i){this._ontrack&&this.removeEventListener("track",this._ontrack),this.addEventListener("track",this._ontrack=i)},enumerable:!0,configurable:!0});const t=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=s=>{s.stream.addEventListener("addtrack",r=>{let o;n.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(c=>c.track&&c.track.id===r.track.id):o={track:r.track};const a=new Event("track");a.track=r.track,a.receiver=o,a.transceiver={receiver:o},a.streams=[s.stream],this.dispatchEvent(a)}),s.stream.getTracks().forEach(r=>{let o;n.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(c=>c.track&&c.track.id===r.id):o={track:r};const a=new Event("track");a.track=r,a.receiver=o,a.transceiver={receiver:o},a.streams=[s.stream],this.dispatchEvent(a)})},this.addEventListener("addstream",this._ontrackpoly)),t.apply(this,arguments)}}else Cs(n,"track",t=>(t.transceiver||Object.defineProperty(t,"transceiver",{value:{receiver:t.receiver}}),t))}function a0(n){if(typeof n=="object"&&n.RTCPeerConnection&&!("getSenders"in n.RTCPeerConnection.prototype)&&"createDTMFSender"in n.RTCPeerConnection.prototype){const e=function(s,r){return{track:r,get dtmf(){return this._dtmf===void 0&&(r.kind==="audio"?this._dtmf=s.createDTMFSender(r):this._dtmf=null),this._dtmf},_pc:s}};if(!n.RTCPeerConnection.prototype.getSenders){n.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};const s=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addTrack=function(a,c){let l=s.apply(this,arguments);return l||(l=e(this,a),this._senders.push(l)),l};const r=n.RTCPeerConnection.prototype.removeTrack;n.RTCPeerConnection.prototype.removeTrack=function(a){r.apply(this,arguments);const c=this._senders.indexOf(a);c!==-1&&this._senders.splice(c,1)}}const t=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(r){this._senders=this._senders||[],t.apply(this,[r]),r.getTracks().forEach(o=>{this._senders.push(e(this,o))})};const i=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(r){this._senders=this._senders||[],i.apply(this,[r]),r.getTracks().forEach(o=>{const a=this._senders.find(c=>c.track===o);a&&this._senders.splice(this._senders.indexOf(a),1)})}}else if(typeof n=="object"&&n.RTCPeerConnection&&"getSenders"in n.RTCPeerConnection.prototype&&"createDTMFSender"in n.RTCPeerConnection.prototype&&n.RTCRtpSender&&!("dtmf"in n.RTCRtpSender.prototype)){const e=n.RTCPeerConnection.prototype.getSenders;n.RTCPeerConnection.prototype.getSenders=function(){const i=e.apply(this,[]);return i.forEach(s=>s._pc=this),i},Object.defineProperty(n.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this.track.kind==="audio"?this._dtmf=this._pc.createDTMFSender(this.track):this._dtmf=null),this._dtmf}})}}function c0(n,e){if(e.version>=67||!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender&&n.RTCRtpReceiver))return;if(!("getStats"in n.RTCRtpSender.prototype)){const i=n.RTCPeerConnection.prototype.getSenders;i&&(n.RTCPeerConnection.prototype.getSenders=function(){const o=i.apply(this,[]);return o.forEach(a=>a._pc=this),o});const s=n.RTCPeerConnection.prototype.addTrack;s&&(n.RTCPeerConnection.prototype.addTrack=function(){const o=s.apply(this,arguments);return o._pc=this,o}),n.RTCRtpSender.prototype.getStats=function(){const o=this;return this._pc.getStats().then(a=>Nf(a,o.track,!0))}}if(!("getStats"in n.RTCRtpReceiver.prototype)){const i=n.RTCPeerConnection.prototype.getReceivers;i&&(n.RTCPeerConnection.prototype.getReceivers=function(){const r=i.apply(this,[]);return r.forEach(o=>o._pc=this),r}),Cs(n,"track",s=>(s.receiver._pc=s.srcElement,s)),n.RTCRtpReceiver.prototype.getStats=function(){const r=this;return this._pc.getStats().then(o=>Nf(o,r.track,!1))}}if(!("getStats"in n.RTCRtpSender.prototype&&"getStats"in n.RTCRtpReceiver.prototype))return;const t=n.RTCPeerConnection.prototype.getStats;n.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof n.MediaStreamTrack){const s=arguments[0];let r,o,a;return this.getSenders().forEach(c=>{c.track===s&&(r?a=!0:r=c)}),this.getReceivers().forEach(c=>(c.track===s&&(o?a=!0:o=c),c.track===s)),a||r&&o?Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError")):r?r.getStats():o?o.getStats():Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return t.apply(this,arguments)}}function l0(n){n.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(o=>this._shimmedLocalStreams[o][0])};const e=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addTrack=function(o,a){if(!a)return e.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};const c=e.apply(this,arguments);return this._shimmedLocalStreams[a.id]?this._shimmedLocalStreams[a.id].indexOf(c)===-1&&this._shimmedLocalStreams[a.id].push(c):this._shimmedLocalStreams[a.id]=[a,c],c};const t=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(o){this._shimmedLocalStreams=this._shimmedLocalStreams||{},o.getTracks().forEach(l=>{if(this.getSenders().find(u=>u.track===l))throw new DOMException("Track already exists.","InvalidAccessError")});const a=this.getSenders();t.apply(this,arguments);const c=this.getSenders().filter(l=>a.indexOf(l)===-1);this._shimmedLocalStreams[o.id]=[o].concat(c)};const i=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[o.id],i.apply(this,arguments)};const s=n.RTCPeerConnection.prototype.removeTrack;n.RTCPeerConnection.prototype.removeTrack=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},o&&Object.keys(this._shimmedLocalStreams).forEach(a=>{const c=this._shimmedLocalStreams[a].indexOf(o);c!==-1&&this._shimmedLocalStreams[a].splice(c,1),this._shimmedLocalStreams[a].length===1&&delete this._shimmedLocalStreams[a]}),s.apply(this,arguments)}}function h0(n,e){if(!n.RTCPeerConnection)return;if(n.RTCPeerConnection.prototype.addTrack&&e.version>=65)return l0(n);const t=n.RTCPeerConnection.prototype.getLocalStreams;n.RTCPeerConnection.prototype.getLocalStreams=function(){const h=t.apply(this);return this._reverseStreams=this._reverseStreams||{},h.map(u=>this._reverseStreams[u.id])};const i=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(h){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},h.getTracks().forEach(u=>{if(this.getSenders().find(d=>d.track===u))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[h.id]){const u=new n.MediaStream(h.getTracks());this._streams[h.id]=u,this._reverseStreams[u.id]=h,h=u}i.apply(this,[h])};const s=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(h){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},s.apply(this,[this._streams[h.id]||h]),delete this._reverseStreams[this._streams[h.id]?this._streams[h.id].id:h.id],delete this._streams[h.id]},n.RTCPeerConnection.prototype.addTrack=function(h,u){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");const f=[].slice.call(arguments,1);if(f.length!==1||!f[0].getTracks().find(_=>_===h))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find(_=>_.track===h))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};const g=this._streams[u.id];if(g)g.addTrack(h),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{const _=new n.MediaStream([h]);this._streams[u.id]=_,this._reverseStreams[_.id]=u,this.addStream(_)}return this.getSenders().find(_=>_.track===h)};function r(l,h){let u=h.sdp;return Object.keys(l._reverseStreams||[]).forEach(f=>{const d=l._reverseStreams[f],g=l._streams[d.id];u=u.replace(new RegExp(g.id,"g"),d.id)}),new RTCSessionDescription({type:h.type,sdp:u})}function o(l,h){let u=h.sdp;return Object.keys(l._reverseStreams||[]).forEach(f=>{const d=l._reverseStreams[f],g=l._streams[d.id];u=u.replace(new RegExp(d.id,"g"),g.id)}),new RTCSessionDescription({type:h.type,sdp:u})}["createOffer","createAnswer"].forEach(function(l){const h=n.RTCPeerConnection.prototype[l],u={[l](){const f=arguments;return arguments.length&&typeof arguments[0]=="function"?h.apply(this,[g=>{const _=r(this,g);f[0].apply(null,[_])},g=>{f[1]&&f[1].apply(null,g)},arguments[2]]):h.apply(this,arguments).then(g=>r(this,g))}};n.RTCPeerConnection.prototype[l]=u[l]});const a=n.RTCPeerConnection.prototype.setLocalDescription;n.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type?a.apply(this,arguments):(arguments[0]=o(this,arguments[0]),a.apply(this,arguments))};const c=Object.getOwnPropertyDescriptor(n.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(n.RTCPeerConnection.prototype,"localDescription",{get(){const l=c.get.apply(this);return l.type===""?l:r(this,l)}}),n.RTCPeerConnection.prototype.removeTrack=function(h){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!h._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(!(h._pc===this))throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{};let f;Object.keys(this._streams).forEach(d=>{this._streams[d].getTracks().find(_=>h.track===_)&&(f=this._streams[d])}),f&&(f.getTracks().length===1?this.removeStream(this._reverseStreams[f.id]):f.removeTrack(h.track),this.dispatchEvent(new Event("negotiationneeded")))}}function Ql(n,e){!n.RTCPeerConnection&&n.webkitRTCPeerConnection&&(n.RTCPeerConnection=n.webkitRTCPeerConnection),n.RTCPeerConnection&&e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){const i=n.RTCPeerConnection.prototype[t],s={[t](){return arguments[0]=new(t==="addIceCandidate"?n.RTCIceCandidate:n.RTCSessionDescription)(arguments[0]),i.apply(this,arguments)}};n.RTCPeerConnection.prototype[t]=s[t]})}function u0(n,e){e.version>102||Cs(n,"negotiationneeded",t=>{const i=t.target;if(!((e.version<72||i.getConfiguration&&i.getConfiguration().sdpSemantics==="plan-b")&&i.signalingState!=="stable"))return t})}const Of=Object.freeze(Object.defineProperty({__proto__:null,fixNegotiationNeeded:u0,shimAddTrackRemoveTrack:h0,shimAddTrackRemoveTrackWithNative:l0,shimGetSendersWithDtmf:a0,shimGetUserMedia:s0,shimMediaStream:r0,shimOnTrack:o0,shimPeerConnection:Ql,shimSenderReceiverGetStats:c0},Symbol.toStringTag,{value:"Module"}));function f0(n,e){const t=n&&n.navigator;if(!t.mediaDevices)return;const i=n&&n.MediaStreamTrack;if(t.getUserMedia=function(s,r,o){Hh("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),t.mediaDevices.getUserMedia(s).then(r,o)},!(e.version>55&&"autoGainControl"in t.mediaDevices.getSupportedConstraints())){const s=function(o,a,c){a in o&&!(c in o)&&(o[c]=o[a],delete o[a])},r=t.mediaDevices.getUserMedia.bind(t.mediaDevices);if(t.mediaDevices.getUserMedia=function(o){return typeof o=="object"&&typeof o.audio=="object"&&(o=JSON.parse(JSON.stringify(o)),s(o.audio,"autoGainControl","mozAutoGainControl"),s(o.audio,"noiseSuppression","mozNoiseSuppression")),r(o)},i&&i.prototype.getSettings){const o=i.prototype.getSettings;i.prototype.getSettings=function(){const a=o.apply(this,arguments);return s(a,"mozAutoGainControl","autoGainControl"),s(a,"mozNoiseSuppression","noiseSuppression"),a}}if(i&&i.prototype.applyConstraints){const o=i.prototype.applyConstraints;i.prototype.applyConstraints=function(a){return this.kind==="audio"&&typeof a=="object"&&(a=JSON.parse(JSON.stringify(a)),s(a,"autoGainControl","mozAutoGainControl"),s(a,"noiseSuppression","mozNoiseSuppression")),o.apply(this,[a])}}}}function kb(n,e){n.navigator.mediaDevices&&(n.navigator.mediaDevices&&"getDisplayMedia"in n.navigator.mediaDevices||(n.navigator.mediaDevices.getDisplayMedia=function(i){if(!(i&&i.video)){const s=new DOMException("getDisplayMedia without video constraints is undefined");return s.name="NotFoundError",s.code=8,Promise.reject(s)}return i.video===!0?i.video={mediaSource:e}:i.video.mediaSource=e,n.navigator.mediaDevices.getUserMedia(i)}))}function d0(n){typeof n=="object"&&n.RTCTrackEvent&&"receiver"in n.RTCTrackEvent.prototype&&!("transceiver"in n.RTCTrackEvent.prototype)&&Object.defineProperty(n.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function eh(n,e){typeof n!="object"||!(n.RTCPeerConnection||n.mozRTCPeerConnection)||(!n.RTCPeerConnection&&n.mozRTCPeerConnection&&(n.RTCPeerConnection=n.mozRTCPeerConnection),e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){const i=n.RTCPeerConnection.prototype[t],s={[t](){return arguments[0]=new(t==="addIceCandidate"?n.RTCIceCandidate:n.RTCSessionDescription)(arguments[0]),i.apply(this,arguments)}};n.RTCPeerConnection.prototype[t]=s[t]}))}function p0(n,e){if(typeof n!="object"||!(n.RTCPeerConnection||n.mozRTCPeerConnection)||e.version>=151)return;const t={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},i=n.RTCPeerConnection.prototype.getStats;n.RTCPeerConnection.prototype.getStats=function(){const[r,o,a]=arguments;return this.signalingState==="closed"?Promise.resolve(new Map):i.apply(this,[r||null]).then(c=>{if(e.version<53&&!o)try{c.forEach(l=>{l.type=t[l.type]||l.type})}catch(l){if(l.name!=="TypeError")throw l;c.forEach((h,u)=>{c.set(u,Object.assign({},h,{type:t[h.type]||h.type}))})}return c}).then(o,a)}}function m0(n){if(!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender)||n.RTCRtpSender&&"getStats"in n.RTCRtpSender.prototype)return;const e=n.RTCPeerConnection.prototype.getSenders;e&&(n.RTCPeerConnection.prototype.getSenders=function(){const s=e.apply(this,[]);return s.forEach(r=>r._pc=this),s});const t=n.RTCPeerConnection.prototype.addTrack;t&&(n.RTCPeerConnection.prototype.addTrack=function(){const s=t.apply(this,arguments);return s._pc=this,s}),n.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function x0(n){if(!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender)||n.RTCRtpSender&&"getStats"in n.RTCRtpReceiver.prototype)return;const e=n.RTCPeerConnection.prototype.getReceivers;e&&(n.RTCPeerConnection.prototype.getReceivers=function(){const i=e.apply(this,[]);return i.forEach(s=>s._pc=this),i}),Cs(n,"track",t=>(t.receiver._pc=t.srcElement,t)),n.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function g0(n){!n.RTCPeerConnection||"removeStream"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.removeStream=function(t){Hh("removeStream","removeTrack"),this.getSenders().forEach(i=>{i.track&&t.getTracks().includes(i.track)&&this.removeTrack(i)})})}function _0(n){n.DataChannel&&!n.RTCDataChannel&&(n.RTCDataChannel=n.DataChannel)}function v0(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;const t=n.RTCPeerConnection.prototype.addTransceiver;t&&(n.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let s=arguments[1]&&arguments[1].sendEncodings;s===void 0&&(s=[]),s=[...s];const r=s.length>0;r&&s.forEach(a=>{if("rid"in a&&!/^[a-z0-9]{0,16}$/i.test(a.rid))throw new TypeError("Invalid RID value provided.");if("scaleResolutionDownBy"in a&&!(parseFloat(a.scaleResolutionDownBy)>=1))throw new RangeError("scale_resolution_down_by must be >= 1.0");if("maxFramerate"in a&&!(parseFloat(a.maxFramerate)>=0))throw new RangeError("max_framerate must be >= 0.0")});const o=t.apply(this,arguments);if(r){const{sender:a}=o,c=a.getParameters();(!("encodings"in c)||c.encodings.length===1&&Object.keys(c.encodings[0]).length===0)&&(c.encodings=s,a.sendEncodings=s,this.setParametersPromises.push(a.setParameters(c).then(()=>{delete a.sendEncodings}).catch(()=>{delete a.sendEncodings})))}return o})}function y0(n,e){if(!(typeof n=="object"&&n.RTCRtpSender)||e.version>=110)return;const t=n.RTCRtpSender.prototype.getParameters;t&&(n.RTCRtpSender.prototype.getParameters=function(){const s=t.apply(this,arguments);return"encodings"in s||(s.encodings=[].concat(this.sendEncodings||[{}])),s})}function b0(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;const t=n.RTCPeerConnection.prototype.createOffer;n.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}function S0(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;const t=n.RTCPeerConnection.prototype.createAnswer;n.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}const Ff=Object.freeze(Object.defineProperty({__proto__:null,shimAddTransceiver:v0,shimCreateAnswer:S0,shimCreateOffer:b0,shimGetDisplayMedia:kb,shimGetParameters:y0,shimGetStats:p0,shimGetUserMedia:f0,shimOnTrack:d0,shimPeerConnection:eh,shimRTCDataChannel:_0,shimReceiverGetStats:x0,shimRemoveStream:g0,shimSenderGetStats:m0},Symbol.toStringTag,{value:"Module"}));function M0(n){if(!(typeof n!="object"||!n.RTCPeerConnection)){if("getLocalStreams"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||(this._localStreams=[]),this._localStreams}),!("addStream"in n.RTCPeerConnection.prototype)){const e=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addStream=function(i){this._localStreams||(this._localStreams=[]),this._localStreams.includes(i)||this._localStreams.push(i),i.getAudioTracks().forEach(s=>e.call(this,s,i)),i.getVideoTracks().forEach(s=>e.call(this,s,i))},n.RTCPeerConnection.prototype.addTrack=function(i,...s){return s&&s.forEach(r=>{this._localStreams?this._localStreams.includes(r)||this._localStreams.push(r):this._localStreams=[r]}),e.apply(this,arguments)}}"removeStream"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.removeStream=function(t){this._localStreams||(this._localStreams=[]);const i=this._localStreams.indexOf(t);if(i===-1)return;this._localStreams.splice(i,1);const s=t.getTracks();this.getSenders().forEach(r=>{s.includes(r.track)&&this.removeTrack(r)})})}}function E0(n){if(!(typeof n!="object"||!n.RTCPeerConnection)&&("getRemoteStreams"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!("onaddstream"in n.RTCPeerConnection.prototype))){Object.defineProperty(n.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(t){this._onaddstream&&(this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly)),this.addEventListener("addstream",this._onaddstream=t),this.addEventListener("track",this._onaddstreampoly=i=>{i.streams.forEach(s=>{if(this._remoteStreams||(this._remoteStreams=[]),this._remoteStreams.includes(s))return;this._remoteStreams.push(s);const r=new Event("addstream");r.stream=s,this.dispatchEvent(r)})})}});const e=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){const i=this;return this._onaddstreampoly||this.addEventListener("track",this._onaddstreampoly=function(s){s.streams.forEach(r=>{if(i._remoteStreams||(i._remoteStreams=[]),i._remoteStreams.indexOf(r)>=0)return;i._remoteStreams.push(r);const o=new Event("addstream");o.stream=r,i.dispatchEvent(o)})}),e.apply(i,arguments)}}}function T0(n){if(typeof n!="object"||!n.RTCPeerConnection)return;const e=n.RTCPeerConnection.prototype,t=e.createOffer,i=e.createAnswer,s=e.setLocalDescription,r=e.setRemoteDescription,o=e.addIceCandidate;e.createOffer=function(l,h){const u=arguments.length>=2?arguments[2]:arguments[0],f=t.apply(this,[u]);return h?(f.then(l,h),Promise.resolve()):f},e.createAnswer=function(l,h){const u=arguments.length>=2?arguments[2]:arguments[0],f=i.apply(this,[u]);return h?(f.then(l,h),Promise.resolve()):f};let a=function(c,l,h){const u=s.apply(this,[c]);return h?(u.then(l,h),Promise.resolve()):u};e.setLocalDescription=a,a=function(c,l,h){const u=r.apply(this,[c]);return h?(u.then(l,h),Promise.resolve()):u},e.setRemoteDescription=a,a=function(c,l,h){const u=o.apply(this,[c]);return h?(u.then(l,h),Promise.resolve()):u},e.addIceCandidate=a}function C0(n){const e=n&&n.navigator;if(e.mediaDevices&&e.mediaDevices.getUserMedia){const t=e.mediaDevices,i=t.getUserMedia.bind(t);e.mediaDevices.getUserMedia=s=>i(w0(s))}!e.getUserMedia&&e.mediaDevices&&e.mediaDevices.getUserMedia&&(e.getUserMedia=(function(i,s,r){e.mediaDevices.getUserMedia(i).then(s,r)}).bind(e))}function w0(n){return n&&n.video!==void 0?Object.assign({},n,{video:i0(n.video)}):n}function A0(n){if(!n.RTCPeerConnection)return;const e=n.RTCPeerConnection;n.RTCPeerConnection=function(i,s){if(i&&i.iceServers){const r=[];for(let o=0;o<i.iceServers.length;o++){let a=i.iceServers[o];a.urls===void 0&&a.url?(Hh("RTCIceServer.url","RTCIceServer.urls"),a=JSON.parse(JSON.stringify(a)),a.urls=a.url,delete a.url,r.push(a)):r.push(i.iceServers[o])}i.iceServers=r}return new e(i,s)},n.RTCPeerConnection.prototype=e.prototype,"generateCertificate"in e&&Object.defineProperty(n.RTCPeerConnection,"generateCertificate",{get(){return e.generateCertificate}})}function R0(n){typeof n=="object"&&n.RTCTrackEvent&&"receiver"in n.RTCTrackEvent.prototype&&!("transceiver"in n.RTCTrackEvent.prototype)&&Object.defineProperty(n.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function P0(n){const e=n.RTCPeerConnection.prototype.createOffer;n.RTCPeerConnection.prototype.createOffer=function(i){if(i){typeof i.offerToReceiveAudio<"u"&&(i.offerToReceiveAudio=!!i.offerToReceiveAudio);const s=this.getTransceivers().find(o=>o.receiver.track.kind==="audio");i.offerToReceiveAudio===!1&&s?s.direction==="sendrecv"?s.setDirection?s.setDirection("sendonly"):s.direction="sendonly":s.direction==="recvonly"&&(s.setDirection?s.setDirection("inactive"):s.direction="inactive"):i.offerToReceiveAudio===!0&&!s&&this.addTransceiver("audio",{direction:"recvonly"}),typeof i.offerToReceiveVideo<"u"&&(i.offerToReceiveVideo=!!i.offerToReceiveVideo);const r=this.getTransceivers().find(o=>o.receiver.track.kind==="video");i.offerToReceiveVideo===!1&&r?r.direction==="sendrecv"?r.setDirection?r.setDirection("sendonly"):r.direction="sendonly":r.direction==="recvonly"&&(r.setDirection?r.setDirection("inactive"):r.direction="inactive"):i.offerToReceiveVideo===!0&&!r&&this.addTransceiver("video",{direction:"recvonly"})}return e.apply(this,arguments)}}function D0(n){typeof n!="object"||n.AudioContext||(n.AudioContext=n.webkitAudioContext)}const zf=Object.freeze(Object.defineProperty({__proto__:null,shimAudioContext:D0,shimCallbacksAPI:T0,shimConstraints:w0,shimCreateOfferLegacy:P0,shimGetUserMedia:C0,shimLocalStreamsAPI:M0,shimRTCIceServerUrls:A0,shimRemoteStreamsAPI:E0,shimTrackEventTransceiver:R0},Symbol.toStringTag,{value:"Module"}));function Ob(n){return n&&n.__esModule&&Object.prototype.hasOwnProperty.call(n,"default")?n.default:n}var Yc={exports:{}},Bf;function Fb(){return Bf||(Bf=1,(function(n){const e={};e.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)},e.localCName=e.generateIdentifier(),e.splitLines=function(t){return t.trim().split(`
`).map(i=>i.trim())},e.splitSections=function(t){return t.split(`
m=`).map((s,r)=>(r>0?"m="+s:s).trim()+`\r
`)},e.getDescription=function(t){const i=e.splitSections(t);return i&&i[0]},e.getMediaSections=function(t){const i=e.splitSections(t);return i.shift(),i},e.matchPrefix=function(t,i){return e.splitLines(t).filter(s=>s.indexOf(i)===0)},e.parseCandidate=function(t){let i;t.indexOf("a=candidate:")===0?i=t.substring(12).split(" "):i=t.substring(10).split(" ");const s={foundation:i[0],component:{1:"rtp",2:"rtcp"}[i[1]]||i[1],protocol:i[2].toLowerCase(),priority:parseInt(i[3],10),ip:i[4],address:i[4],port:parseInt(i[5],10),type:i[7]};for(let r=8;r<i.length;r+=2)switch(i[r]){case"raddr":s.relatedAddress=i[r+1];break;case"rport":s.relatedPort=parseInt(i[r+1],10);break;case"tcptype":s.tcpType=i[r+1];break;case"ufrag":s.ufrag=i[r+1],s.usernameFragment=i[r+1];break;default:s[i[r]]===void 0&&(s[i[r]]=i[r+1]);break}return s},e.writeCandidate=function(t){const i=[];i.push(t.foundation);const s=t.component;s==="rtp"?i.push(1):s==="rtcp"?i.push(2):i.push(s),i.push(t.protocol.toUpperCase()),i.push(t.priority),i.push(t.address||t.ip),i.push(t.port);const r=t.type;return i.push("typ"),i.push(r),r!=="host"&&t.relatedAddress&&t.relatedPort!==void 0&&(i.push("raddr"),i.push(t.relatedAddress),i.push("rport"),i.push(t.relatedPort)),t.tcpType&&t.protocol.toLowerCase()==="tcp"&&(i.push("tcptype"),i.push(t.tcpType)),(t.usernameFragment||t.ufrag)&&(i.push("ufrag"),i.push(t.usernameFragment||t.ufrag)),"candidate:"+i.join(" ")},e.parseIceOptions=function(t){return t.substring(14).split(" ")},e.parseRtpMap=function(t){let i=t.substring(9).split(" ");const s={payloadType:parseInt(i.shift(),10)};return i=i[0].split("/"),s.name=i[0],s.clockRate=parseInt(i[1],10),s.channels=i.length===3?parseInt(i[2],10):1,s.numChannels=s.channels,s},e.writeRtpMap=function(t){let i=t.payloadType;t.preferredPayloadType!==void 0&&(i=t.preferredPayloadType);const s=t.channels||t.numChannels||1;return"a=rtpmap:"+i+" "+t.name+"/"+t.clockRate+(s!==1?"/"+s:"")+`\r
`},e.parseExtmap=function(t){const i=t.substring(9).split(" ");return{id:parseInt(i[0],10),direction:i[0].indexOf("/")>0?i[0].split("/")[1]:"sendrecv",uri:i[1],attributes:i.slice(2).join(" ")}},e.writeExtmap=function(t){return"a=extmap:"+(t.id||t.preferredId)+(t.direction&&t.direction!=="sendrecv"?"/"+t.direction:"")+" "+t.uri+(t.attributes?" "+t.attributes:"")+`\r
`},e.parseFmtp=function(t){const i={},s=t.substring(t.indexOf(" ")+1).split(";");for(let r=0;r<s.length;r++){const[o,...a]=s[r].trim().split("=");i[o.trim()]=a.length?a.join("="):void 0}return i},e.writeFmtp=function(t){let i="",s=t.payloadType;if(t.preferredPayloadType!==void 0&&(s=t.preferredPayloadType),t.parameters&&Object.keys(t.parameters).length){const r=[];Object.keys(t.parameters).forEach(o=>{t.parameters[o]!==void 0?r.push(o+"="+t.parameters[o]):r.push(o)}),i+="a=fmtp:"+s+" "+r.join(";")+`\r
`}return i},e.parseRtcpFb=function(t){const i=t.substring(t.indexOf(" ")+1).split(" ");return{type:i.shift(),parameter:i.join(" ")}},e.writeRtcpFb=function(t){let i="",s=t.payloadType;return t.preferredPayloadType!==void 0&&(s=t.preferredPayloadType),t.rtcpFeedback&&t.rtcpFeedback.length&&t.rtcpFeedback.forEach(r=>{i+="a=rtcp-fb:"+s+" "+r.type+(r.parameter&&r.parameter.length?" "+r.parameter:"")+`\r
`}),i},e.parseSsrcMedia=function(t){const i=t.indexOf(" "),s={ssrc:parseInt(t.substring(7,i),10)},r=t.indexOf(":",i);return r>-1?(s.attribute=t.substring(i+1,r),s.value=t.substring(r+1)):s.attribute=t.substring(i+1),s},e.parseSsrcGroup=function(t){const i=t.substring(13).split(" ");return{semantics:i.shift(),ssrcs:i.map(s=>parseInt(s,10))}},e.getMid=function(t){const i=e.matchPrefix(t,"a=mid:")[0];if(i)return i.substring(6)},e.parseFingerprint=function(t){const i=t.substring(14).split(" ");return{algorithm:i[0].toLowerCase(),value:i[1].toUpperCase()}},e.getDtlsParameters=function(t,i){return{role:"auto",fingerprints:e.matchPrefix(t+i,"a=fingerprint:").map(e.parseFingerprint)}},e.writeDtlsParameters=function(t,i){let s="a=setup:"+i+`\r
`;return t.fingerprints.forEach(r=>{s+="a=fingerprint:"+r.algorithm+" "+r.value+`\r
`}),s},e.parseCryptoLine=function(t){const i=t.substring(9).split(" ");return{tag:parseInt(i[0],10),cryptoSuite:i[1],keyParams:i[2],sessionParams:i.slice(3)}},e.writeCryptoLine=function(t){return"a=crypto:"+t.tag+" "+t.cryptoSuite+" "+(typeof t.keyParams=="object"?e.writeCryptoKeyParams(t.keyParams):t.keyParams)+(t.sessionParams?" "+t.sessionParams.join(" "):"")+`\r
`},e.parseCryptoKeyParams=function(t){if(t.indexOf("inline:")!==0)return null;const i=t.substring(7).split("|");return{keyMethod:"inline",keySalt:i[0],lifeTime:i[1],mkiValue:i[2]?i[2].split(":")[0]:void 0,mkiLength:i[2]?i[2].split(":")[1]:void 0}},e.writeCryptoKeyParams=function(t){return t.keyMethod+":"+t.keySalt+(t.lifeTime?"|"+t.lifeTime:"")+(t.mkiValue&&t.mkiLength?"|"+t.mkiValue+":"+t.mkiLength:"")},e.getCryptoParameters=function(t,i){return e.matchPrefix(t+i,"a=crypto:").map(e.parseCryptoLine)},e.getIceParameters=function(t,i){const s=e.matchPrefix(t+i,"a=ice-ufrag:")[0],r=e.matchPrefix(t+i,"a=ice-pwd:")[0];return s&&r?{usernameFragment:s.substring(12),password:r.substring(10)}:null},e.writeIceParameters=function(t){let i="a=ice-ufrag:"+t.usernameFragment+`\r
a=ice-pwd:`+t.password+`\r
`;return t.iceLite&&(i+=`a=ice-lite\r
`),i},e.parseRtpParameters=function(t){const i={codecs:[],headerExtensions:[],fecMechanisms:[],rtcp:[]},r=e.splitLines(t)[0].split(" ");i.profile=r[2];for(let a=3;a<r.length;a++){const c=r[a],l=e.matchPrefix(t,"a=rtpmap:"+c+" ")[0];if(l){const h=e.parseRtpMap(l),u=e.matchPrefix(t,"a=fmtp:"+c+" ");switch(h.parameters=u.length?e.parseFmtp(u[0]):{},h.rtcpFeedback=e.matchPrefix(t,"a=rtcp-fb:"+c+" ").map(e.parseRtcpFb),i.codecs.push(h),h.name.toUpperCase()){case"RED":case"ULPFEC":i.fecMechanisms.push(h.name.toUpperCase());break}}}e.matchPrefix(t,"a=extmap:").forEach(a=>{i.headerExtensions.push(e.parseExtmap(a))});const o=e.matchPrefix(t,"a=rtcp-fb:* ").map(e.parseRtcpFb);return i.codecs.forEach(a=>{o.forEach(c=>{a.rtcpFeedback.find(h=>h.type===c.type&&h.parameter===c.parameter)||a.rtcpFeedback.push(c)})}),i},e.writeRtpDescription=function(t,i){let s="";s+="m="+t+" ",s+=i.codecs.length>0?"9":"0",s+=" "+(i.profile||"UDP/TLS/RTP/SAVPF")+" ",s+=i.codecs.map(o=>o.preferredPayloadType!==void 0?o.preferredPayloadType:o.payloadType).join(" ")+`\r
`,s+=`c=IN IP4 0.0.0.0\r
`,s+=`a=rtcp:9 IN IP4 0.0.0.0\r
`,i.codecs.forEach(o=>{s+=e.writeRtpMap(o),s+=e.writeFmtp(o),s+=e.writeRtcpFb(o)});let r=0;return i.codecs.forEach(o=>{o.maxptime>r&&(r=o.maxptime)}),r>0&&(s+="a=maxptime:"+r+`\r
`),i.headerExtensions&&i.headerExtensions.forEach(o=>{s+=e.writeExtmap(o)}),s},e.parseRtpEncodingParameters=function(t){const i=[],s=e.parseRtpParameters(t),r=s.fecMechanisms.indexOf("RED")!==-1,o=s.fecMechanisms.indexOf("ULPFEC")!==-1,a=e.matchPrefix(t,"a=ssrc:").map(f=>e.parseSsrcMedia(f)).filter(f=>f.attribute==="cname"),c=a.length>0&&a[0].ssrc;let l;const h=e.matchPrefix(t,"a=ssrc-group:FID").map(f=>f.substring(17).split(" ").map(g=>parseInt(g,10)));h.length>0&&h[0].length>1&&h[0][0]===c&&(l=h[0][1]),s.codecs.forEach(f=>{if(f.name.toUpperCase()==="RTX"&&f.parameters.apt){let d={ssrc:c,codecPayloadType:parseInt(f.parameters.apt,10)};c&&l&&(d.rtx={ssrc:l}),i.push(d),r&&(d=JSON.parse(JSON.stringify(d)),d.fec={ssrc:c,mechanism:o?"red+ulpfec":"red"},i.push(d))}}),i.length===0&&c&&i.push({ssrc:c});let u=e.matchPrefix(t,"b=");return u.length&&(u[0].indexOf("b=TIAS:")===0?u=parseInt(u[0].substring(7),10):u[0].indexOf("b=AS:")===0?u=parseInt(u[0].substring(5),10)*1e3*.95-2e3*8:u=void 0,i.forEach(f=>{f.maxBitrate=u})),i},e.parseRtcpParameters=function(t){const i={},s=e.matchPrefix(t,"a=ssrc:").map(a=>e.parseSsrcMedia(a)).filter(a=>a.attribute==="cname")[0];s&&(i.cname=s.value,i.ssrc=s.ssrc);const r=e.matchPrefix(t,"a=rtcp-rsize");i.reducedSize=r.length>0,i.compound=r.length===0;const o=e.matchPrefix(t,"a=rtcp-mux");return i.mux=o.length>0,i},e.writeRtcpParameters=function(t){let i="";return t.reducedSize&&(i+=`a=rtcp-rsize\r
`),t.mux&&(i+=`a=rtcp-mux\r
`),t.ssrc!==void 0&&t.cname&&(i+="a=ssrc:"+t.ssrc+" cname:"+t.cname+`\r
`),i},e.parseMsid=function(t){let i;const s=e.matchPrefix(t,"a=msid:");if(s.length===1)return i=s[0].substring(7).split(" "),{stream:i[0],track:i[1]};const r=e.matchPrefix(t,"a=ssrc:").map(o=>e.parseSsrcMedia(o)).filter(o=>o.attribute==="msid");if(r.length>0)return i=r[0].value.split(" "),{stream:i[0],track:i[1]}},e.parseSctpDescription=function(t){const i=e.parseMLine(t),s=e.matchPrefix(t,"a=max-message-size:");let r;s.length>0&&(r=parseInt(s[0].substring(19),10)),isNaN(r)&&(r=65536);const o=e.matchPrefix(t,"a=sctp-port:");if(o.length>0)return{port:parseInt(o[0].substring(12),10),protocol:i.fmt,maxMessageSize:r};const a=e.matchPrefix(t,"a=sctpmap:");if(a.length>0){const c=a[0].substring(10).split(" ");return{port:parseInt(c[0],10),protocol:c[1],maxMessageSize:r}}},e.writeSctpDescription=function(t,i){let s=[];return t.protocol!=="DTLS/SCTP"?s=["m="+t.kind+" 9 "+t.protocol+" "+i.protocol+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctp-port:"+i.port+`\r
`]:s=["m="+t.kind+" 9 "+t.protocol+" "+i.port+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctpmap:"+i.port+" "+i.protocol+` 65535\r
`],i.maxMessageSize!==void 0&&s.push("a=max-message-size:"+i.maxMessageSize+`\r
`),s.join("")},e.generateSessionId=function(){return Math.random().toString().substr(2,22)},e.writeSessionBoilerplate=function(t,i,s){let r;const o=i!==void 0?i:2;return t?r=t:r=e.generateSessionId(),`v=0\r
o=`+(s||"thisisadapterortc")+" "+r+" "+o+` IN IP4 127.0.0.1\r
s=-\r
t=0 0\r
`},e.getDirection=function(t,i){const s=e.splitLines(t);for(let r=0;r<s.length;r++)switch(s[r]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return s[r].substring(2)}return i?e.getDirection(i):"sendrecv"},e.getKind=function(t){return e.splitLines(t)[0].split(" ")[0].substring(2)},e.isRejected=function(t){return t.split(" ",2)[1]==="0"},e.parseMLine=function(t){const s=e.splitLines(t)[0].substring(2).split(" ");return{kind:s[0],port:parseInt(s[1],10),protocol:s[2],fmt:s.slice(3).join(" ")}},e.parseOLine=function(t){const s=e.matchPrefix(t,"o=")[0].substring(2).split(" ");return{username:s[0],sessionId:s[1],sessionVersion:parseInt(s[2],10),netType:s[3],addressType:s[4],address:s[5]}},e.isValidSDP=function(t){if(typeof t!="string"||t.length===0)return!1;const i=e.splitLines(t);for(let s=0;s<i.length;s++)if(i[s].length<2||i[s].charAt(1)!=="=")return!1;return!0},n.exports=e})(Yc)),Yc.exports}var L0=Fb();const cr=Ob(L0),zb=vp({__proto__:null,default:cr},[L0]);function ma(n){if(!n.RTCIceCandidate||n.RTCIceCandidate&&"foundation"in n.RTCIceCandidate.prototype)return;const e=n.RTCIceCandidate;n.RTCIceCandidate=function(i){if(typeof i=="object"&&i.candidate&&i.candidate.indexOf("a=")===0&&(i=JSON.parse(JSON.stringify(i)),i.candidate=i.candidate.substring(2)),i.candidate&&i.candidate.length){const s=new e(i),r=cr.parseCandidate(i.candidate);for(const o in r)o in s||Object.defineProperty(s,o,{value:r[o]});return s.toJSON=function(){return{candidate:s.candidate,sdpMid:s.sdpMid,sdpMLineIndex:s.sdpMLineIndex,usernameFragment:s.usernameFragment}},s}return new e(i)},n.RTCIceCandidate.prototype=e.prototype,Cs(n,"icecandidate",t=>(t.candidate&&Object.defineProperty(t,"candidate",{value:new n.RTCIceCandidate(t.candidate),writable:"false"}),t))}function th(n){!n.RTCIceCandidate||n.RTCIceCandidate&&"relayProtocol"in n.RTCIceCandidate.prototype||Cs(n,"icecandidate",e=>{if(e.candidate){const t=cr.parseCandidate(e.candidate.candidate);t.type==="relay"&&(e.candidate.relayProtocol={0:"tls",1:"tcp",2:"udp"}[t.priority>>24])}return e})}function xa(n,e){if(!n.RTCPeerConnection||e.browser==="chrome"&&e.version>102||e.browser==="firefox"&&e.version>=113)return;"sctp"in n.RTCPeerConnection.prototype||Object.defineProperty(n.RTCPeerConnection.prototype,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp}});const t=function(a){if(!a||!a.sdp)return!1;const c=cr.splitSections(a.sdp);return c.shift(),c.some(l=>{const h=cr.parseMLine(l);return h&&h.kind==="application"&&h.protocol.indexOf("SCTP")!==-1})},i=function(a){const c=a.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(c===null||c.length<2)return-1;const l=parseInt(c[1],10);return l!==l?-1:l},s=function(a){let c=65536;return e.browser==="firefox"&&(e.version<57?a===-1?c=16384:c=2147483637:e.version<60?c=e.version===57?65535:65536:c=2147483637),c},r=function(a,c){let l=65536;e.browser==="firefox"&&e.version===57&&(l=65535);const h=cr.matchPrefix(a.sdp,"a=max-message-size:");return h.length>0?l=parseInt(h[0].substring(19),10):e.browser==="firefox"&&c!==-1&&(l=2147483637),l},o=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,e.browser==="chrome"&&e.version>=76){const{sdpSemantics:c}=this.getConfiguration();c==="plan-b"&&Object.defineProperty(this,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp},enumerable:!0,configurable:!0})}if(t(arguments[0])){const c=i(arguments[0]),l=s(c),h=r(arguments[0],c);let u;l===0&&h===0?u=Number.POSITIVE_INFINITY:l===0||h===0?u=Math.max(l,h):u=Math.min(l,h);const f={};Object.defineProperty(f,"maxMessageSize",{get(){return u}}),this._sctp=f}return o.apply(this,arguments)}}function ga(n,e){if(!(n.RTCPeerConnection&&"createDataChannel"in n.RTCPeerConnection.prototype)||e.browser==="chrome"&&e.version>=149||e.browser==="firefox"&&e.version>60)return;function t(s,r){const o=s.send;s.send=function(){const c=arguments[0],l=c.length||c.size||c.byteLength;if(s.readyState==="open"&&r.sctp&&l>r.sctp.maxMessageSize)throw new TypeError("Message too large (can send a maximum of "+r.sctp.maxMessageSize+" bytes)");return o.apply(s,arguments)}}const i=n.RTCPeerConnection.prototype.createDataChannel;n.RTCPeerConnection.prototype.createDataChannel=function(){const r=i.apply(this,arguments);return t(r,this),r},Cs(n,"datachannel",s=>(t(s.channel,s.target),s))}function nh(n){if(!n.RTCPeerConnection||"connectionState"in n.RTCPeerConnection.prototype)return;const e=n.RTCPeerConnection.prototype;Object.defineProperty(e,"connectionState",{get(){return{completed:"connected",checking:"connecting"}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(e,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(t){this._onconnectionstatechange&&(this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange),t&&this.addEventListener("connectionstatechange",this._onconnectionstatechange=t)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach(t=>{const i=e[t];e[t]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=s=>{const r=s.target;if(r._lastConnectionState!==r.connectionState){r._lastConnectionState=r.connectionState;const o=new Event("connectionstatechange",s);r.dispatchEvent(o)}return s},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly)),i.apply(this,arguments)}})}function ih(n,e){if(!n.RTCPeerConnection||e.browser==="chrome"&&e.version>=71||e.browser==="safari"&&e._safariVersion>=13.1)return;const t=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(s){if(s&&s.sdp&&s.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){const r=s.sdp.split(`
`).filter(o=>o.trim()!=="a=extmap-allow-mixed").join(`
`);n.RTCSessionDescription&&s instanceof n.RTCSessionDescription?arguments[0]=new n.RTCSessionDescription({type:s.type,sdp:r}):s.sdp=r}return t.apply(this,arguments)}}function _a(n,e){if(!(n.RTCPeerConnection&&n.RTCPeerConnection.prototype))return;const t=n.RTCPeerConnection.prototype.addIceCandidate;!t||t.length===0||(n.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(e.browser==="chrome"&&e.version<78||e.browser==="firefox"&&e.version<68||e.browser==="safari")&&arguments[0]&&arguments[0].candidate===""?Promise.resolve():t.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function va(n,e){if(!(n.RTCPeerConnection&&n.RTCPeerConnection.prototype))return;const t=n.RTCPeerConnection.prototype.setLocalDescription;!t||t.length===0||(n.RTCPeerConnection.prototype.setLocalDescription=function(){let s=arguments[0]||{};if(typeof s!="object"||s.type&&s.sdp)return t.apply(this,arguments);if(s={type:s.type,sdp:s.sdp},!s.type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":s.type="offer";break;default:s.type="answer";break}return s.sdp||s.type!=="offer"&&s.type!=="answer"?t.apply(this,[s]):(s.type==="offer"?this.createOffer:this.createAnswer).apply(this).then(o=>t.apply(this,[o]))})}const Bb=Object.freeze(Object.defineProperty({__proto__:null,removeExtmapAllowMixed:ih,shimAddIceCandidateNullOrEmpty:_a,shimConnectionState:nh,shimMaxMessageSize:xa,shimParameterlessSetLocalDescription:va,shimRTCIceCandidate:ma,shimRTCIceCandidateRelayProtocol:th,shimSendThrowTypeError:ga},Symbol.toStringTag,{value:"Module"}));function Vb({window:n}={},e={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){const t=Gh,i=Nb(n),s={browserDetails:i,commonShim:Bb,extractVersion:$r,disableLog:Ib,disableWarnings:Ub,sdp:zb};switch(i.browser){case"chrome":if(!Of||!Ql||!e.shimChrome)return t("Chrome shim is not included in this adapter release."),s;if(i.version===null)return t("Chrome shim can not determine version, not shimming."),s;t("adapter.js shimming chrome."),s.browserShim=Of,_a(n,i),va(n),s0(n,i),r0(n),Ql(n,i),o0(n,i),h0(n,i),a0(n),c0(n,i),u0(n,i),ma(n),th(n),nh(n),xa(n,i),ga(n,i),ih(n,i);break;case"firefox":if(!Ff||!eh||!e.shimFirefox)return t("Firefox shim is not included in this adapter release."),s;t("adapter.js shimming firefox."),s.browserShim=Ff,_a(n,i),va(n),f0(n,i),eh(n,i),p0(n,i),d0(n),g0(n),m0(n),x0(n),_0(n),v0(n,i),y0(n,i),b0(n,i),S0(n,i),ma(n),nh(n),xa(n,i),ga(n,i);break;case"safari":if(!zf||!e.shimSafari)return t("Safari shim is not included in this adapter release."),s;t("adapter.js shimming safari."),s.browserShim=zf,_a(n,i),va(n),A0(n),P0(n),T0(n),M0(n),E0(n),R0(n),C0(n),D0(n),ma(n),th(n),xa(n,i),ga(n,i),ih(n,i);break;default:t("Unsupported browser!");break}return s}const Vf=Vb({window:typeof window>"u"?void 0:window});function ws(n,e,t,i){Object.defineProperty(n,e,{get:t,set:i,enumerable:!0,configurable:!0})}class I0{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=e=>{const t=[],i=e.byteLength,s=Math.ceil(i/this.chunkedMTU);let r=0,o=0;for(;o<i;){const a=Math.min(i,o+this.chunkedMTU),c=e.slice(o,a),l={__peerData:this._dataCount,n:r,data:c,total:s};t.push(l),o=a,r++}return this._dataCount++,t}}}function Gb(n){let e=0;for(const s of n)e+=s.byteLength;const t=new Uint8Array(e);let i=0;for(const s of n)t.set(s,i),i+=s.byteLength;return t}const jc=Vf.default||Vf,Vr=new class{isWebRTCSupported(){return typeof RTCPeerConnection<"u"}isBrowserSupported(){const n=this.getBrowser(),e=this.getVersion();return this.supportedBrowsers.includes(n)?n==="chrome"?e>=this.minChromeVersion:n==="firefox"?e>=this.minFirefoxVersion:n==="safari"?!this.isIOS&&e>=this.minSafariVersion:!1:!1}getBrowser(){return jc.browserDetails.browser}getVersion(){return jc.browserDetails.version||0}isUnifiedPlanSupported(){const n=this.getBrowser(),e=jc.browserDetails.version||0;if(n==="chrome"&&e<this.minChromeVersion)return!1;if(n==="firefox"&&e>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let t,i=!1;try{t=new RTCPeerConnection,t.addTransceiver("audio"),i=!0}catch{}finally{t&&t.close()}return i}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator<"u"?["iPad","iPhone","iPod"].includes(navigator.platform):!1,this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},Hb=n=>!n||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(n),U0=()=>Math.random().toString(36).slice(2),Gf={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"};class Wb extends I0{noop(){}blobToArrayBuffer(e,t){const i=new FileReader;return i.onload=function(s){s.target&&t(s.target.result)},i.readAsArrayBuffer(e),i}binaryStringToArrayBuffer(e){const t=new Uint8Array(e.length);for(let i=0;i<e.length;i++)t[i]=e.charCodeAt(i)&255;return t.buffer}isSecure(){return location.protocol==="https:"}constructor(...e){super(...e),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=Gf,this.browser=Vr.getBrowser(),this.browserVersion=Vr.getVersion(),this.pack=e0,this.unpack=Qd,this.supports=(function(){const t={browser:Vr.isBrowserSupported(),webRTC:Vr.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!t.webRTC)return t;let i;try{i=new RTCPeerConnection(Gf),t.audioVideo=!0;let s;try{s=i.createDataChannel("_PEERJSTEST",{ordered:!0}),t.data=!0,t.reliable=!!s.ordered;try{s.binaryType="blob",t.binaryBlob=!Vr.isIOS}catch{}}catch{}finally{s&&s.close()}}catch{}finally{i&&i.close()}return t})(),this.validateId=Hb,this.randomToken=U0}}const _n=new Wb,Xb="PeerJS: ";class qb{get logLevel(){return this._logLevel}set logLevel(e){this._logLevel=e}log(...e){this._logLevel>=3&&this._print(3,...e)}warn(...e){this._logLevel>=2&&this._print(2,...e)}error(...e){this._logLevel>=1&&this._print(1,...e)}setLogFunction(e){this._print=e}_print(e,...t){const i=[Xb,...t];for(const s in i)i[s]instanceof Error&&(i[s]="("+i[s].name+") "+i[s].message);e>=3?console.log(...i):e>=2?console.warn("WARNING",...i):e>=1&&console.error("ERROR",...i)}constructor(){this._logLevel=0}}var Ae=new qb,Wh={},$b=Object.prototype.hasOwnProperty,pn="~";function So(){}Object.create&&(So.prototype=Object.create(null),new So().__proto__||(pn=!1));function Yb(n,e,t){this.fn=n,this.context=e,this.once=t||!1}function N0(n,e,t,i,s){if(typeof t!="function")throw new TypeError("The listener must be a function");var r=new Yb(t,i||n,s),o=pn?pn+e:e;return n._events[o]?n._events[o].fn?n._events[o]=[n._events[o],r]:n._events[o].push(r):(n._events[o]=r,n._eventsCount++),n}function ya(n,e){--n._eventsCount===0?n._events=new So:delete n._events[e]}function sn(){this._events=new So,this._eventsCount=0}sn.prototype.eventNames=function(){var e=[],t,i;if(this._eventsCount===0)return e;for(i in t=this._events)$b.call(t,i)&&e.push(pn?i.slice(1):i);return Object.getOwnPropertySymbols?e.concat(Object.getOwnPropertySymbols(t)):e};sn.prototype.listeners=function(e){var t=pn?pn+e:e,i=this._events[t];if(!i)return[];if(i.fn)return[i.fn];for(var s=0,r=i.length,o=new Array(r);s<r;s++)o[s]=i[s].fn;return o};sn.prototype.listenerCount=function(e){var t=pn?pn+e:e,i=this._events[t];return i?i.fn?1:i.length:0};sn.prototype.emit=function(e,t,i,s,r,o){var a=pn?pn+e:e;if(!this._events[a])return!1;var c=this._events[a],l=arguments.length,h,u;if(c.fn){switch(c.once&&this.removeListener(e,c.fn,void 0,!0),l){case 1:return c.fn.call(c.context),!0;case 2:return c.fn.call(c.context,t),!0;case 3:return c.fn.call(c.context,t,i),!0;case 4:return c.fn.call(c.context,t,i,s),!0;case 5:return c.fn.call(c.context,t,i,s,r),!0;case 6:return c.fn.call(c.context,t,i,s,r,o),!0}for(u=1,h=new Array(l-1);u<l;u++)h[u-1]=arguments[u];c.fn.apply(c.context,h)}else{var f=c.length,d;for(u=0;u<f;u++)switch(c[u].once&&this.removeListener(e,c[u].fn,void 0,!0),l){case 1:c[u].fn.call(c[u].context);break;case 2:c[u].fn.call(c[u].context,t);break;case 3:c[u].fn.call(c[u].context,t,i);break;case 4:c[u].fn.call(c[u].context,t,i,s);break;default:if(!h)for(d=1,h=new Array(l-1);d<l;d++)h[d-1]=arguments[d];c[u].fn.apply(c[u].context,h)}}return!0};sn.prototype.on=function(e,t,i){return N0(this,e,t,i,!1)};sn.prototype.once=function(e,t,i){return N0(this,e,t,i,!0)};sn.prototype.removeListener=function(e,t,i,s){var r=pn?pn+e:e;if(!this._events[r])return this;if(!t)return ya(this,r),this;var o=this._events[r];if(o.fn)o.fn===t&&(!s||o.once)&&(!i||o.context===i)&&ya(this,r);else{for(var a=0,c=[],l=o.length;a<l;a++)(o[a].fn!==t||s&&!o[a].once||i&&o[a].context!==i)&&c.push(o[a]);c.length?this._events[r]=c.length===1?c[0]:c:ya(this,r)}return this};sn.prototype.removeAllListeners=function(e){var t;return e?(t=pn?pn+e:e,this._events[t]&&ya(this,t)):(this._events=new So,this._eventsCount=0),this};sn.prototype.off=sn.prototype.removeListener;sn.prototype.addListener=sn.prototype.on;sn.prefixed=pn;sn.EventEmitter=sn;Wh=sn;var As={};ws(As,"ConnectionType",()=>Vi);ws(As,"PeerErrorType",()=>kt);ws(As,"BaseConnectionErrorType",()=>sh);ws(As,"DataConnectionErrorType",()=>Xh);ws(As,"SerializationType",()=>ja);ws(As,"SocketEventType",()=>Fi);ws(As,"ServerMessageType",()=>en);var Vi=(function(n){return n.Data="data",n.Media="media",n})({}),kt=(function(n){return n.BrowserIncompatible="browser-incompatible",n.Disconnected="disconnected",n.InvalidID="invalid-id",n.InvalidKey="invalid-key",n.Network="network",n.PeerUnavailable="peer-unavailable",n.SslUnavailable="ssl-unavailable",n.ServerError="server-error",n.SocketError="socket-error",n.SocketClosed="socket-closed",n.UnavailableID="unavailable-id",n.WebRTC="webrtc",n})({}),sh=(function(n){return n.NegotiationFailed="negotiation-failed",n.ConnectionClosed="connection-closed",n})({}),Xh=(function(n){return n.NotOpenYet="not-open-yet",n.MessageToBig="message-too-big",n})({}),ja=(function(n){return n.Binary="binary",n.BinaryUTF8="binary-utf8",n.JSON="json",n.None="raw",n})({}),Fi=(function(n){return n.Message="message",n.Disconnected="disconnected",n.Error="error",n.Close="close",n})({}),en=(function(n){return n.Heartbeat="HEARTBEAT",n.Candidate="CANDIDATE",n.Offer="OFFER",n.Answer="ANSWER",n.Open="OPEN",n.Error="ERROR",n.IdTaken="ID-TAKEN",n.InvalidKey="INVALID-KEY",n.Leave="LEAVE",n.Expire="EXPIRE",n})({});const k0="1.5.5";class jb extends Wh.EventEmitter{constructor(e,t,i,s,r,o=5e3){super(),this.pingInterval=o,this._disconnected=!0,this._messagesQueue=[];const a=e?"wss://":"ws://";this._baseUrl=a+t+":"+i+s+"peerjs?key="+r}start(e,t){this._id=e;const i=`${this._baseUrl}&id=${e}&token=${t}`;this._socket||!this._disconnected||(this._socket=new WebSocket(i+"&version="+k0),this._disconnected=!1,this._socket.onmessage=s=>{let r;try{r=JSON.parse(s.data),Ae.log("Server message received:",r)}catch{Ae.log("Invalid server message",s.data);return}this.emit(Fi.Message,r)},this._socket.onclose=s=>{this._disconnected||(Ae.log("Socket closed.",s),this._cleanup(),this._disconnected=!0,this.emit(Fi.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),Ae.log("Socket open"),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){Ae.log("Cannot send heartbeat, because socket closed");return}const e=JSON.stringify({type:en.Heartbeat});this._socket.send(e),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){const e=[...this._messagesQueue];this._messagesQueue=[];for(const t of e)this.send(t)}send(e){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(e);return}if(!e.type){this.emit(Fi.Error,"Invalid message");return}if(!this._wsOpen())return;const t=JSON.stringify(e);this._socket.send(t)}close(){this._disconnected||(this._cleanup(),this._disconnected=!0)}_cleanup(){this._socket&&(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0),clearTimeout(this._wsPingTimer)}}class O0{constructor(e){this.connection=e}startConnection(e){const t=this._startPeerConnection();if(this.connection.peerConnection=t,this.connection.type===Vi.Media&&e._stream&&this._addTracksToConnection(e._stream,t),e.originator){const i=this.connection,s={ordered:!!e.reliable},r=t.createDataChannel(i.label,s);i._initializeDataChannel(r),this._makeOffer()}else this.handleSDP("OFFER",e.sdp)}_startPeerConnection(){Ae.log("Creating RTCPeerConnection.");const e=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(e),e}_setupListeners(e){const t=this.connection.peer,i=this.connection.connectionId,s=this.connection.type,r=this.connection.provider;Ae.log("Listening for ICE candidates."),e.onicecandidate=o=>{!o.candidate||!o.candidate.candidate||(Ae.log(`Received ICE candidates for ${t}:`,o.candidate),r.socket.send({type:en.Candidate,payload:{candidate:o.candidate,type:s,connectionId:i},dst:t}))},e.oniceconnectionstatechange=()=>{switch(e.iceConnectionState){case"failed":Ae.log("iceConnectionState is failed, closing connections to "+t),this.connection.emitError(sh.NegotiationFailed,"Negotiation of connection to "+t+" failed."),this.connection.close();break;case"closed":Ae.log("iceConnectionState is closed, closing connections to "+t),this.connection.emitError(sh.ConnectionClosed,"Connection to "+t+" closed."),this.connection.close();break;case"disconnected":Ae.log("iceConnectionState changed to disconnected on the connection with "+t);break;case"completed":e.onicecandidate=()=>{};break}this.connection.emit("iceStateChanged",e.iceConnectionState)},Ae.log("Listening for data channel"),e.ondatachannel=o=>{Ae.log("Received data channel");const a=o.channel;r.getConnection(t,i)._initializeDataChannel(a)},Ae.log("Listening for remote stream"),e.ontrack=o=>{Ae.log("Received remote stream");const a=o.streams[0],c=r.getConnection(t,i);if(c.type===Vi.Media){const l=c;this._addStreamToMediaConnection(a,l)}}}cleanup(){Ae.log("Cleaning up PeerConnection to "+this.connection.peer);const e=this.connection.peerConnection;if(!e)return;this.connection.peerConnection=null,e.onicecandidate=e.oniceconnectionstatechange=e.ondatachannel=e.ontrack=()=>{};const t=e.signalingState!=="closed";let i=!1;const s=this.connection.dataChannel;s&&(i=!!s.readyState&&s.readyState!=="closed"),(t||i)&&e.close()}async _makeOffer(){const e=this.connection.peerConnection,t=this.connection.provider;try{const i=await e.createOffer(this.connection.options.constraints);Ae.log("Created offer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(i.sdp=this.connection.options.sdpTransform(i.sdp)||i.sdp);try{await e.setLocalDescription(i),Ae.log("Set localDescription:",i,`for:${this.connection.peer}`);let s={sdp:i,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===Vi.Data){const r=this.connection;s={...s,label:r.label,reliable:r.reliable,serialization:r.serialization}}t.socket.send({type:en.Offer,payload:s,dst:this.connection.peer})}catch(s){s!="OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer"&&(t.emitError(kt.WebRTC,s),Ae.log("Failed to setLocalDescription, ",s))}}catch(i){t.emitError(kt.WebRTC,i),Ae.log("Failed to createOffer, ",i)}}async _makeAnswer(){const e=this.connection.peerConnection,t=this.connection.provider;try{const i=await e.createAnswer();Ae.log("Created answer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(i.sdp=this.connection.options.sdpTransform(i.sdp)||i.sdp);try{await e.setLocalDescription(i),Ae.log("Set localDescription:",i,`for:${this.connection.peer}`),t.socket.send({type:en.Answer,payload:{sdp:i,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(s){t.emitError(kt.WebRTC,s),Ae.log("Failed to setLocalDescription, ",s)}}catch(i){t.emitError(kt.WebRTC,i),Ae.log("Failed to create answer, ",i)}}async handleSDP(e,t){t=new RTCSessionDescription(t);const i=this.connection.peerConnection,s=this.connection.provider;Ae.log("Setting remote description",t);const r=this;try{await i.setRemoteDescription(t),Ae.log(`Set remoteDescription:${e} for:${this.connection.peer}`),e==="OFFER"&&await r._makeAnswer()}catch(o){s.emitError(kt.WebRTC,o),Ae.log("Failed to setRemoteDescription, ",o)}}async handleCandidate(e){Ae.log("handleCandidate:",e);try{await this.connection.peerConnection.addIceCandidate(e),Ae.log(`Added ICE candidate for:${this.connection.peer}`)}catch(t){this.connection.provider.emitError(kt.WebRTC,t),Ae.log("Failed to handleCandidate, ",t)}}_addTracksToConnection(e,t){if(Ae.log(`add tracks from stream ${e.id} to peer connection`),!t.addTrack)return Ae.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");e.getTracks().forEach(i=>{t.addTrack(i,e)})}_addStreamToMediaConnection(e,t){Ae.log(`add stream ${e.id} to media connection ${t.connectionId}`),t.addStream(e)}}class F0 extends Wh.EventEmitter{emitError(e,t){Ae.error("Error:",t),this.emit("error",new Zb(`${e}`,t))}}class Zb extends Error{constructor(e,t){typeof t=="string"?super(t):(super(),Object.assign(this,t)),this.type=e}}class z0 extends F0{get open(){return this._open}constructor(e,t,i){super(),this.peer=e,this.provider=t,this.options=i,this._open=!1,this.metadata=i.metadata}}class Ra extends z0{static#e=this.ID_PREFIX="mc_";get type(){return Vi.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(e,t,i){super(e,t,i),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||Ra.ID_PREFIX+_n.randomToken(),this._negotiator=new O0(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{Ae.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{Ae.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(e){Ae.log("Receiving stream",e),this._remoteStream=e,super.emit("stream",e)}handleMessage(e){const t=e.type,i=e.payload;switch(e.type){case en.Answer:this._negotiator.handleSDP(t,i.sdp),this._open=!0;break;case en.Candidate:this._negotiator.handleCandidate(i.candidate);break;default:Ae.warn(`Unrecognized message type:${t} from peer:${this.peer}`);break}}answer(e,t={}){if(this._localStream){Ae.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}this._localStream=e,t&&t.sdpTransform&&(this.options.sdpTransform=t.sdpTransform),this._negotiator.startConnection({...this.options._payload,_stream:e});const i=this.provider._getMessages(this.connectionId);for(const s of i)this.handleMessage(s);this._open=!0}close(){this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this._localStream=null,this._remoteStream=null,this.provider&&(this.provider._removeConnection(this),this.provider=null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit("close"))}}class Kb{constructor(e){this._options=e}_buildRequest(e){const t=this._options.secure?"https":"http",{host:i,port:s,path:r,key:o}=this._options,a=new URL(`${t}://${i}:${s}${r}${o}/${e}`);return a.searchParams.set("ts",`${Date.now()}${Math.random()}`),a.searchParams.set("version",k0),fetch(a.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{const e=await this._buildRequest("id");if(e.status!==200)throw new Error(`Error. Status:${e.status}`);return e.text()}catch(e){Ae.error("Error retrieving ID",e);let t="";throw this._options.path==="/"&&this._options.host!==_n.CLOUD_HOST&&(t=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),new Error("Could not get an ID from the server."+t)}}async listAllPeers(){try{const e=await this._buildRequest("peers");if(e.status!==200){if(e.status===401){let t="";throw this._options.host===_n.CLOUD_HOST?t="It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.":t="You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",new Error("It doesn't look like you have permission to list peers IDs. "+t)}throw new Error(`Error. Status:${e.status}`)}return e.json()}catch(e){throw Ae.error("Error retrieving list peers",e),new Error("Could not get list peers from the server."+e)}}}class Pa extends z0{static#e=this.ID_PREFIX="dc_";static#t=this.MAX_BUFFERED_AMOUNT=8388608;get type(){return Vi.Data}constructor(e,t,i){super(e,t,i),this.connectionId=this.options.connectionId||Pa.ID_PREFIX+U0(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new O0(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{Ae.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=t=>{Ae.log(`DC#${this.connectionId} dc onmessage:`,t.data)},this.dataChannel.onclose=()=>{Ae.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this.provider&&(this.provider._removeConnection(this),this.provider=null),this.dataChannel&&(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null),this.open&&(this._open=!1,super.emit("close"))}send(e,t=!1){if(!this.open){this.emitError(Xh.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(e,t)}async handleMessage(e){const t=e.payload;switch(e.type){case en.Answer:await this._negotiator.handleSDP(e.type,t.sdp);break;case en.Candidate:await this._negotiator.handleCandidate(t.candidate);break;default:Ae.warn("Unrecognized message type:",e.type,"from peer:",this.peer);break}}}class qh extends Pa{get bufferSize(){return this._bufferSize}_initializeDataChannel(e){super._initializeDataChannel(e),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",t=>this._handleDataMessage(t))}_bufferedSend(e){(this._buffering||!this._trySend(e))&&(this._buffer.push(e),this._bufferSize=this._buffer.length)}_trySend(e){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>Pa.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(e)}catch(t){return Ae.error(`DC#:${this.connectionId} Error when sending:`,t),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;const e=this._buffer[0];this._trySend(e)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...e){super(...e),this._buffer=[],this._bufferSize=0,this._buffering=!1}}class Zc extends qh{close(e){super.close(e),this._chunkedData={}}constructor(e,t,i){super(e,t,i),this.chunker=new I0,this.serialization=ja.Binary,this._chunkedData={}}_handleDataMessage({data:e}){const t=Qd(e),i=t.__peerData;if(i){if(i.type==="close"){this.close();return}this._handleChunk(t);return}this.emit("data",t)}_handleChunk(e){const t=e.__peerData,i=this._chunkedData[t]||{data:[],count:0,total:e.total};if(i.data[e.n]=new Uint8Array(e.data),i.count++,this._chunkedData[t]=i,i.total===i.count){delete this._chunkedData[t];const s=Gb(i.data);this._handleDataMessage({data:s})}}_send(e,t){const i=e0(e);if(i instanceof Promise)return this._send_blob(i);if(!t&&i.byteLength>this.chunker.chunkedMTU){this._sendChunks(i);return}this._bufferedSend(i)}async _send_blob(e){const t=await e;if(t.byteLength>this.chunker.chunkedMTU){this._sendChunks(t);return}this._bufferedSend(t)}_sendChunks(e){const t=this.chunker.chunk(e);Ae.log(`DC#${this.connectionId} Try to send ${t.length} chunks...`);for(const i of t)this.send(i,!0)}}class Jb extends qh{_handleDataMessage({data:e}){super.emit("data",e)}_send(e,t){this._bufferedSend(e)}constructor(...e){super(...e),this.serialization=ja.None}}class Qb extends qh{_handleDataMessage({data:e}){const t=this.parse(this.decoder.decode(e)),i=t.__peerData;if(i&&i.type==="close"){this.close();return}this.emit("data",t)}_send(e,t){const i=this.encoder.encode(this.stringify(e));if(i.byteLength>=_n.chunkedMTU){this.emitError(Xh.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend(i)}constructor(...e){super(...e),this.serialization=ja.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}}class $h extends F0{static#e=this.DEFAULT_KEY="peerjs";get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){const e=Object.create(null);for(const[t,i]of this._connections)e[t]=i;return e}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(e,t){super(),this._serializers={raw:Jb,json:Qb,binary:Zc,"binary-utf8":Zc,default:Zc},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let i;if(e&&e.constructor==Object?t=e:e&&(i=e.toString()),t={debug:0,host:_n.CLOUD_HOST,port:_n.CLOUD_PORT,path:"/",key:$h.DEFAULT_KEY,token:_n.randomToken(),config:_n.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{},...t},this._options=t,this._serializers={...this._serializers,...this.options.serializers},this._options.host==="/"&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!=="/"&&(this._options.path="/"+this._options.path),this._options.path[this._options.path.length-1]!=="/"&&(this._options.path+="/")),this._options.secure===void 0&&this._options.host!==_n.CLOUD_HOST?this._options.secure=_n.isSecure():this._options.host==_n.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&Ae.setLogFunction(this._options.logFunction),Ae.logLevel=this._options.debug||0,this._api=new Kb(t),this._socket=this._createServerConnection(),!_n.supports.audioVideo&&!_n.supports.data){this._delayedAbort(kt.BrowserIncompatible,"The current browser does not support WebRTC");return}if(i&&!_n.validateId(i)){this._delayedAbort(kt.InvalidID,`ID "${i}" is invalid`);return}i?this._initialize(i):this._api.retrieveId().then(s=>this._initialize(s)).catch(s=>this._abort(kt.ServerError,s))}_createServerConnection(){const e=new jb(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return e.on(Fi.Message,t=>{this._handleMessage(t)}),e.on(Fi.Error,t=>{this._abort(kt.SocketError,t)}),e.on(Fi.Disconnected,()=>{this.disconnected||(this.emitError(kt.Network,"Lost connection to server."),this.disconnect())}),e.on(Fi.Close,()=>{this.disconnected||this._abort(kt.SocketClosed,"Underlying socket is already closed.")}),e}_initialize(e){this._id=e,this.socket.start(e,this._options.token)}_handleMessage(e){const t=e.type,i=e.payload,s=e.src;switch(t){case en.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case en.Error:this._abort(kt.ServerError,i.msg);break;case en.IdTaken:this._abort(kt.UnavailableID,`ID "${this.id}" is taken`);break;case en.InvalidKey:this._abort(kt.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case en.Leave:Ae.log(`Received leave message from ${s}`),this._cleanupPeer(s),this._connections.delete(s);break;case en.Expire:this.emitError(kt.PeerUnavailable,`Could not connect to peer ${s}`);break;case en.Offer:{const r=i.connectionId;let o=this.getConnection(s,r);if(o&&(o.close(),Ae.warn(`Offer received for existing Connection ID:${r}`)),i.type===Vi.Media){const c=new Ra(s,this,{connectionId:r,_payload:i,metadata:i.metadata});o=c,this._addConnection(s,o),this.emit("call",c)}else if(i.type===Vi.Data){const c=new this._serializers[i.serialization](s,this,{connectionId:r,_payload:i,metadata:i.metadata,label:i.label,serialization:i.serialization,reliable:i.reliable});o=c,this._addConnection(s,o),this.emit("connection",c)}else{Ae.warn(`Received malformed connection type:${i.type}`);return}const a=this._getMessages(r);for(const c of a)o.handleMessage(c);break}default:{if(!i){Ae.warn(`You received a malformed message from ${s} of type ${t}`);return}const r=i.connectionId,o=this.getConnection(s,r);o&&o.peerConnection?o.handleMessage(e):r?this._storeMessage(r,e):Ae.warn("You received an unrecognized message:",e);break}}}_storeMessage(e,t){this._lostMessages.has(e)||this._lostMessages.set(e,[]),this._lostMessages.get(e).push(t)}_getMessages(e){const t=this._lostMessages.get(e);return t?(this._lostMessages.delete(e),t):[]}connect(e,t={}){if(t={serialization:"default",...t},this.disconnected){Ae.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError(kt.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}const i=new this._serializers[t.serialization](e,this,t);return this._addConnection(e,i),i}call(e,t,i={}){if(this.disconnected){Ae.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError(kt.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!t){Ae.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}const s=new Ra(e,this,{...i,_stream:t});return this._addConnection(e,s),s}_addConnection(e,t){Ae.log(`add connection ${t.type}:${t.connectionId} to peerId:${e}`),this._connections.has(e)||this._connections.set(e,[]),this._connections.get(e).push(t)}_removeConnection(e){const t=this._connections.get(e.peer);if(t){const i=t.indexOf(e);i!==-1&&t.splice(i,1)}this._lostMessages.delete(e.connectionId)}getConnection(e,t){const i=this._connections.get(e);if(!i)return null;for(const s of i)if(s.connectionId===t)return s;return null}_delayedAbort(e,t){setTimeout(()=>{this._abort(e,t)},0)}_abort(e,t){Ae.error("Aborting!"),this.emitError(e,t),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||(Ae.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close"))}_cleanup(){for(const e of this._connections.keys())this._cleanupPeer(e),this._connections.delete(e);this.socket.removeAllListeners()}_cleanupPeer(e){const t=this._connections.get(e);if(t)for(const i of t)i.close()}disconnect(){if(this.disconnected)return;const e=this.id;Ae.log(`Disconnect peer with ID:${e}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=e,this._id=null,this.emit("disconnected",e)}reconnect(){if(this.disconnected&&!this.destroyed)Ae.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else{if(this.destroyed)throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");if(!this.disconnected&&!this.open)Ae.error("In a hurry? We're still trying to make the initial connection!");else throw new Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}}listAllPeers(e=t=>{}){this._api.listAllPeers().then(t=>e(t)).catch(t=>this._abort(kt.ServerError,t))}}var e2=$h;const ta=3,t2=18,rh=140,oh=40,Yh=["lobby","countdown","playing","ended"],Da=Number.isFinite,ah=n=>n!==null&&typeof n=="object"&&!Array.isArray(n),ch=["w","s","a","d","sprint","crouch","jump","fire","aim","reload"],Hf=n=>Math.round(n*1e4)/1e4;function Wf(n){let e=0;return ch.forEach((t,i)=>{n[t]&&(e|=1<<i)}),[n.seq,e,Math.round(n.yaw*1e4),Math.round(n.pitch*1e4),n.slot|0,Math.round((n.viewTime||0)*1e3)]}function n2(n){if(!Array.isArray(n)||n.length!==6||!n.every(c=>Number.isInteger(c)))return null;const[e,t,i,s,r,o]=n;if(e<=0||t<0||t>=1<<ch.length||r<0||r>=vo||Math.abs(i)>1e6||Math.abs(s)>15708)return null;const a={seq:e,yaw:i/1e4,pitch:s/1e4,slot:r,viewTime:o/1e3};return ch.forEach((c,l)=>{a[c]=!!(t&1<<l)}),a}const jh=["id","name","bot","color","x","y","z","vx","vy","vz","yaw","pitch","ground","height","crouched","slide","slideCd","crouchHeld","sprinting","aiming","jumpBuffer","recoil","recoilYaw","hp","armor","weapon","ammo","reserve","reload","cooldown","swap","bloom","shots","fireHeld","seed","kills","deaths","score","streak","protect","respawn","ack","ping","connected"],B0=new Set(["bot","ground","crouched","crouchHeld","sprinting","aiming","fireHeld","connected"]),na=n=>typeof n=="number"&&!Number.isInteger(n)?Math.round(n*1e3)/1e3:n;function i2(n,e=null){return{type:"s",sid:n.sid,t:na(n.t),ph:Yh.indexOf(n.phase),tm:na(n.timer),cd:na(n.countdown),r:n.round,lim:n.limit,pk:n.pickups||0,p:n.players.map(t=>jh.map(i=>i==="weapon"?t.weapon+vo*(t.primary||0):B0.has(i)?t[i]?1:0:t.id===e||Array.isArray(t[i])?t[i]:na(t[i])))}}function s2(n){return{sid:n.sid,t:n.t,phase:Yh[n.ph],timer:n.tm,countdown:n.cd,round:n.r,limit:n.lim,pickups:n.pk,players:n.p.map(e=>{const t={};return jh.forEach((i,s)=>{t[i]=B0.has(i)?e[s]===1:e[s]}),t.primary=Hd(Math.floor(t.weapon/vo)),t.weapon%=vo,t})}}function r2(n){if(!ah(n)||typeof n.type!="string")return null;switch(n.type){case"c":{if(!Array.isArray(n.c)||n.c.length===0||n.c.length>oh)return null;const e=[];for(const t of n.c){const i=n2(t);if(!i)return null;e.push(i)}return{type:"c",cmds:e}}case"chat":return typeof n.text=="string"&&n.text.length<=rh*2?{type:"chat",text:n.text.trim().slice(0,rh)}:null;case"ping":return Da(n.at)?{type:"ping",at:n.at}:null;case"pong":return Da(n.at)?{type:"pong",at:n.at}:null;case"ready":return typeof n.on=="boolean"?{type:"ready",on:n.on}:null;case"loadout":return Aa.includes(n.primary)?{type:"loadout",primary:n.primary}:null;case"bye":return{type:"bye"};default:return null}}function o2(n){if(!ah(n)||typeof n.type!="string")return null;switch(n.type){case"s":return typeof n.sid!="string"||!Da(n.t)||!Number.isInteger(n.ph)||!Yh[n.ph]||!Array.isArray(n.p)||n.p.length>12||!n.p.every(e=>Array.isArray(e)&&e.length===jh.length&&typeof e[0]=="string"&&typeof e[1]=="string")?null:s2(n);case"ev":return typeof n.sid!="string"||!Array.isArray(n.list)||n.list.length>400||!n.list.every(e=>ah(e)&&typeof e.type=="string"&&Number.isInteger(e.eventId))?null:{type:"ev",sid:n.sid,list:n.list};case"welcome":return typeof n.id=="string"&&Number.isInteger(n.v)?n:null;case"chat":return typeof n.name=="string"&&typeof n.text=="string"&&n.text.length<=rh?n:null;case"ping":case"pong":return Da(n.at)?n:null;case"ready":return Array.isArray(n.ids)&&n.ids.length<=12&&n.ids.every(e=>typeof e=="string")?{type:"ready",ids:n.ids}:null;case"reject":case"bye":return{type:n.type,message:typeof n.message=="string"?n.message.slice(0,120):""};default:return null}}function Xf(n){return String(n??"").replace(/[\u0000-\u001f<>]/g,"").trim().slice(0,t2)||"Operative"}class Gr{constructor(e,t=e){this.rate=e,this.burst=t,this.tokens=t,this.last=null}allow(e,t=1){return this.last!==null&&(this.tokens=Math.min(this.burst,this.tokens+(e-this.last)/1e3*this.rate)),this.last=e,this.tokens<t?!1:(this.tokens-=t,!0)}}const a2=12,c2=3,l2=.1;Wd.map(n=>z1(n[0],n[1],n[2]));const V0={},ot={IDLE:"IDLE",CONNECTING:"CONNECTING",CONNECTED:"CONNECTED",RECONNECTING:"RECONNECTING",DISCONNECTED:"DISCONNECTED",ERROR:"ERROR"},qf="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",$f="ob3d-",h2=7,u2=1e3,Yf=6e3,jf=15e3,f2=18e3,Zf=32*1024,d2=25,$n=()=>performance.now(),p2=()=>"p"+[...crypto.getRandomValues(new Uint8Array(9))].map(e=>e.toString(36).padStart(2,"0")).join("").slice(0,14);async function m2(){const n=V0?.VITE_ICE_CONFIG_URL;if(n)try{const e=new AbortController,t=setTimeout(()=>e.abort(),4e3),i=await fetch(n,{signal:e.signal,credentials:"same-origin"});clearTimeout(t);const s=await i.json();return Array.isArray(s.iceServers)?s.iceServers:void 0}catch{return}}function x2(n){const e=V0||{},t={debug:0};return n&&(t.config={iceServers:n}),e.VITE_PEER_HOST&&Object.assign(t,{host:e.VITE_PEER_HOST,port:Number(e.VITE_PEER_PORT)||443,path:e.VITE_PEER_PATH||"/",secure:e.VITE_PEER_SECURE!=="false"}),t}class Kf{constructor(e,t){this.conn=e,this.metrics=t,this.state=null,this.onmessage=null,this.lastSeen=$n()}attachStateChannel(){const e=this.conn.peerConnection;if(!(this.state||!e?.createDataChannel))try{const t=e.createDataChannel("ob-state",{negotiated:!0,id:h2,ordered:!1,maxRetransmits:0});t.onmessage=i=>{if(typeof i.data!="string"||i.data.length>65536){this.onmessage?.(null);return}this.metrics.bytesIn+=i.data.length;let s;try{s=JSON.parse(i.data)}catch{this.onmessage?.(null);return}this.onmessage?.(s)},this.state=t}catch{this.state=null}}get stateOpen(){return this.state?.readyState==="open"}get open(){return!!this.conn.open}sendReliable(e){if(!this.conn.open)return!1;try{return this.conn.send(e),!0}catch{return!1}}sendState(e){const t=JSON.stringify(e);if(this.lastSize=t.length,this.stateOpen&&t.length<6e4){if(this.state.bufferedAmount>Zf)return this.metrics.dropped++,!1;try{return this.state.send(t),this.metrics.bytesOut+=t.length,!0}catch{}}const i=this.conn.dataChannel;return i&&i.bufferedAmount>Zf?(this.metrics.dropped++,!1):(this.metrics.bytesOut+=t.length,this.sendReliable(e))}close(){try{this.state?.close()}catch{}try{this.conn.close()}catch{}}}class g2{constructor({onState:e,onEvents:t,onStatus:i,onChat:s,onConnection:r,onReady:o}){this.onState=e,this.onEvents=t,this.onStatus=i,this.onChat=s,this.onConnection=r||(()=>{}),this.onReady=o||(()=>{}),this.primary=0,this.ready=new Set,this.peer=null,this.members=new Map,this.link=null,this.authority=null,this.id="local",this.code="",this.isHost=!1,this.ping=0,this.session=0,this.conn=ot.IDLE,this.latestState=null,this.metrics={bytesOut:0,bytesIn:0,snapshotBytes:0,snapshots:0,dropped:0,rejected:0,tickMs:0,tickMaxMs:0,stateChannel:!1},this.timers=[]}status(e){this.onStatus(e)}setConn(e,t=""){this.conn===e&&this.connReason===t||(this.conn=e,this.connReason=t,this.onConnection(e,t))}every(e,t){const i=setInterval(t,e);return this.timers.push(i),i}after(e,t){const i=setTimeout(t,e);return this.timers.push(i),i}cleanup(e=ot.IDLE,t=""){this.session++;for(const r of this.timers)clearInterval(r),clearTimeout(r);if(this.timers=[],this.watchdog=null,this.isHost)for(const r of this.members.values())r.lost||r.link?.sendReliable({type:"bye",message:"Host closed the room."}),clearTimeout(r.grace);else this.link&&e===ot.IDLE&&this.link.sendReliable({type:"bye"});const i=[...this.members.values()].map(r=>r.link).concat(this.link?[this.link]:[]),s=this.peer;setTimeout(()=>{for(const r of i)r?.close();try{s?.destroy()}catch{}},i.length?150:0),this.peer=null,this.link=null,this.members.clear(),this.authority?.terminate(),this.authority=null,this.isHost=!1,this.code="",this.latestState=null,this.byeReceived=!1,this.ping=0,this.ready.clear(),this.setConn(e,t)}createAuthority(){this.authority=new Worker(new URL(""+new URL("host.worker-PgRRPCq4.js",import.meta.url).href,import.meta.url),{type:"module"});const e=this.session;this.authority.onmessage=({data:t})=>{if(e!==this.session)return;if(t.kind==="stats"){this.metrics.tickMs=t.tickMs,this.metrics.tickMaxMs=t.tickMaxMs;return}const i=t.snap;if(this.latestState=i,this.onState(i),!!this.members.size){i.events.length&&this.broadcastReliable({type:"ev",sid:i.sid,list:i.events}),this.metrics.snapshots++;for(const[s,r]of this.members){if(!r.link?.open||r.lost)continue;const o=i2(i,s);r.link.sendState(o)&&(this.metrics.snapshotBytes=r.link.lastSize)}}},this.authority.onerror=()=>this.fail("Host simulation crashed. Please restart the room.")}command(e,t={}){this.authority?.postMessage({type:e,...t})}publish(){this.command("snapshot")}start(){this.isHost&&this.authority&&(this.ready.clear(),this.publishReady(),this.command("start"),this.publish())}publishReady(){this.onReady(this.ready),this.isHost&&this.broadcastReliable({type:"ready",ids:[...this.ready]})}setReady(e){this.isHost||this.link?.sendReliable({type:"ready",on:e})}returnToLobby(){this.isHost&&this.authority&&(this.command("lobby"),this.publish())}setPrimary(e){this.primary=e,this.authority?this.command("loadout",{id:this.id,primary:e}):this.link?.sendReliable({type:"loadout",primary:e})}practice(e,t="medium"){this.cleanup(),this.id="local",this.isHost=!0,this.createAuthority(),this.command("add",{id:this.id,name:e,primary:this.primary});for(let i=0;i<5;i++)this.command("add",{id:"bot-"+i,name:["Viper","Rook","Ghost","Echo","Flint"][i],bot:!0,level:t,primary:[0,4,3,0,4][i]});this.command("start"),this.publish(),this.setConn(ot.CONNECTED,"practice")}makeCode(){return[...crypto.getRandomValues(new Uint8Array(6))].map(t=>qf[t%qf.length]).join("")}async open(e,t,i){this.cleanup();const s=e?this.makeCode():String(t).trim().toUpperCase();if(!/^[A-Z2-9]{6}$/.test(s))throw this.setConn(ot.ERROR,"Enter the six-character room code."),new Error("Enter the six-character room code.");this.isHost=e,this.code=s,this.name=Xf(i),this.id=p2();const r=this.session;this.setConn(ot.CONNECTING,e?"Creating room…":"Connecting…"),this.status(e?"Opening the room…":"Connecting…");const o=await m2();if(r!==this.session)return;e&&this.createAuthority();const a=this.peer=new e2(e?$f+this.code:void 0,x2(o));this.after(f2,()=>{r===this.session&&this.conn===ot.CONNECTING&&this.fail("Connection timed out. Check the code or try another network.")}),a.on("open",()=>{if(r===this.session)if(e){if(this.conn!==ot.CONNECTING)return;this.command("add",{id:this.id,name:this.name,primary:this.primary}),this.publish(),this.setConn(ot.CONNECTED,"Room "+this.code+" ready"),this.status("Room open"),this.every(u2,()=>this.hostHeartbeat(r))}else this.conn===ot.CONNECTING&&this.connectToHost(r)}),a.on("connection",c=>{r===this.session&&e&&this.admit(c,r)}),a.on("error",c=>{if(r!==this.session)return;const l={"peer-unavailable":"Room not found. Check the code.","unavailable-id":"Code already in use. Host again.",network:"Signaling server unreachable.","server-error":"Room service error.","socket-error":"Room service connection failed.","socket-closed":"Room service connection closed.","browser-incompatible":"This browser does not support WebRTC.",webrtc:"Peer connection failed."}[c.type]||"Connection failed: "+c.type;if(this.conn!==ot.RECONNECTING){if(this.conn===ot.CONNECTING)return this.fail(l);if(["network","socket-error","socket-closed","server-error","disconnected"].includes(c.type)&&(this.members.size||this.link?.open)){this.status(l+" Existing players stay connected.");return}this.isHost&&c.type==="peer-unavailable"||(this.isHost||!this.link?.open)&&this.fail(l)}}),a.on("disconnected",()=>{r===this.session&&(this.status("Room service disconnected — reconnecting signaling…"),this.after(1e3,()=>{if(r===this.session&&this.peer&&!this.peer.destroyed)try{this.peer.reconnect()}catch{}}))})}fail(e){this.status(e),this.cleanup(ot.ERROR,e)}admit(e,t){const i=e.metadata||{},s=o=>{this.metrics.rejected++,e.on("open",()=>{try{e.send({type:"reject",message:o})}catch{}setTimeout(()=>e.close(),150)})};if(i.v!==ta)return s("Game version mismatch — reload the page.");if(typeof i.token!="string"||!/^p[a-z0-9]{6,20}$/.test(i.token)||i.token===this.id)return s("Invalid join request.");if(!this.members.get(i.token)&&this.members.size+1>=a2)return s("Room is full (12/12).");e.on("open",()=>{if(t!==this.session){e.close();return}const o=new Kf(e,this.metrics);o.attachStateChannel();const a=i.token,c=this.members.get(a)||{name:Xf(i.name),strikes:0,limits:{c:new Gr(150,60),chat:new Gr(2,3),ready:new Gr(4,6),loadout:new Gr(4,8),pong:new Gr(6,6)}};clearTimeout(c.grace);const l=c.link;c.link=o,c.lost=!1,c.leaving=!1,this.members.set(a,c),l?.close(),o.onmessage=h=>this.hostMessage(c,o,h),e.on("data",h=>this.hostMessage(c,o,h)),e.on("close",()=>this.memberLost(a,c,o,t)),e.on("error",()=>this.memberLost(a,c,o,t)),o.sendReliable({type:"welcome",id:a,v:ta,code:this.code}),this.command("add",{id:a,name:c.name,primary:i.primary}),this.publish(),this.publishReady()})}hostMessage(e,t,i){if(e.link!==t)return;t.lastSeen=$n();const s=r2(i);if(!s)return this.strike(e);const r=$n(),o=[...this.members].find(([,a])=>a===e)?.[0];if(o)if(s.type==="c")e.limits.c.allow(r)?this.command("cmds",{id:o,cmds:s.cmds}):this.metrics.rejected++;else if(s.type==="pong"){if(!e.limits.pong.allow(r))return;const a=Math.max(0,r-s.at);e.rtt=e.rtt?e.rtt*.7+a*.3:a,this.command("rtt",{id:o,ms:e.rtt})}else if(s.type==="chat")e.limits.chat.allow(r)&&this.relayChat(o,s.text);else if(s.type==="ready"){if(!e.limits.ready.allow(r))return;s.on?this.ready.add(o):this.ready.delete(o),this.publishReady()}else s.type==="loadout"?e.limits.loadout.allow(r)&&this.command("loadout",{id:o,primary:s.primary}):s.type==="bye"&&(e.leaving=!0,t.close())}strike(e){this.metrics.rejected++,e.strikes++,e.strikes>d2&&(e.link?.sendReliable({type:"reject",message:"Disconnected: protocol violation."}),e.leaving=!0,setTimeout(()=>e.link?.close(),100))}memberLost(e,t,i,s){if(s!==this.session||t.link!==i||t.lost)return;t.lost=!0,i.close(),this.ready.delete(e)&&this.publishReady();const r=()=>{s!==this.session||this.members.get(e)!==t||!t.lost||(this.members.delete(e),this.command("remove",{id:e}),this.publish())};if(t.leaving){r();return}this.command("dropped",{id:e}),this.publish(),t.grace=setTimeout(r,jf)}hostHeartbeat(e){if(e!==this.session)return;const t=$n();let i=!1;for(const[s,r]of this.members)if(!(!r.link||r.lost)){if(i||=r.link.stateOpen,t-r.link.lastSeen>Yf){this.memberLost(s,r,r.link,e);continue}r.link.sendReliable({type:"ping",at:t})}this.metrics.stateChannel=i}broadcastReliable(e){for(const t of this.members.values())t.link?.open&&!t.lost&&t.link.sendReliable(e)}relayChat(e,t){if(typeof t!="string")return;const i=this.latestState?.players.find(s=>s.id===e);i&&(t=t.trim().slice(0,140),t&&(this.onChat(i.name,t),this.broadcastReliable({type:"chat",name:i.name,text:t})))}connectToHost(e){if(e!==this.session||!this.peer||this.peer.destroyed)return;const t=this.peer.connect($f+this.code,{reliable:!0,serialization:"json",metadata:{name:this.name,token:this.id,v:ta,primary:this.primary}}),i=new Kf(t,this.metrics);let s=!1;t.on("open",()=>{if(e!==this.session||this.link&&this.link!==i&&this.link.open){t.close();return}i.attachStateChannel(),this.link=i,i.lastSeen=$n()});const r=a=>{if(e!==this.session||this.link!==i)return;i.lastSeen=$n();const c=o2(a);if(!c){this.metrics.rejected++;return}if(c.type==="welcome"){if(c.v!==ta)return this.fail("Game version mismatch — reload the page.");s=!0,this.setConn(ot.CONNECTED,"Room "+this.code),this.status("Connected")}else c.type==="ping"?i.sendReliable({type:"pong",at:c.at}):c.type==="ev"?this.onEvents(c.list,c.sid):c.type==="chat"?this.onChat(c.name,c.text):c.type==="ready"?(this.ready=new Set(c.ids),this.onReady(this.ready)):c.type==="reject"?this.fail(c.message||"Rejected by host."):c.type==="bye"?(this.byeReceived=!0,this.cleanup(ot.DISCONNECTED,"The host closed the room.")):c.players&&(this.metrics.stateChannel=i.stateOpen,this.onState({...c,events:[]}))};i.onmessage=r,t.on("data",r);const o=()=>{e!==this.session||this.byeReceived||this.link&&this.link!==i||(i.close(),this.link=null,!(!s&&this.conn===ot.CONNECTING)&&this.reconnect(e))};t.on("close",o),t.on("error",o),this.watchdog||(this.watchdog=this.every(1e3,()=>{if(!(e!==this.session||!this.link)&&$n()-this.link.lastSeen>Yf){const a=this.link;this.link=null,a.close(),this.reconnect(e)}}))}reconnect(e){if(e!==this.session||this.conn===ot.RECONNECTING)return;this.setConn(ot.RECONNECTING,"Connection lost — reconnecting…"),this.status("Connection lost. Reconnecting…");const t=$n()+jf,i=()=>{if(!(e!==this.session||this.conn!==ot.RECONNECTING)){if($n()>t)return this.cleanup(ot.DISCONNECTED,"Lost connection to the host.");if(!this.link?.open){if(this.peer?.disconnected&&!this.peer.destroyed)try{this.peer.reconnect()}catch{}this.connectToHost(e)}this.after(2500,i)}};i()}sendCommands(e,t){if(!e.length||this.conn!==ot.CONNECTED)return;if(this.authority){this.command("cmds",{id:this.id,cmds:e});return}const i=this.link;if(i?.open)if(i.stateOpen){const s=$n();if(!e.some(o=>o.fire||o.jump||o.reload)&&s-(this.lastCmdSend||0)<30)return;this.lastCmdSend=s,i.sendState({type:"c",c:t.slice(-12).map(Wf)})}else{this.cmdBacklog=(this.cmdBacklog||[]).concat(e);const s=$n();if(!e.some(a=>a.fire||a.jump||a.reload)&&s-(this.lastCmdSend||0)<30)return;this.lastCmdSend=s;const o=this.cmdBacklog.splice(0);for(let a=0;a<o.length;a+=oh)i.sendReliable({type:"c",c:o.slice(a,a+oh).map(Wf)})}}chat(e){this.isHost?this.relayChat(this.id,e):this.link?.sendReliable({type:"chat",text:e})}dropLinkForTest(){try{this.link?.conn.peerConnection?.close()}catch{}}}const _2=n=>({...n,ammo:[...n.ammo],reserve:[...n.reserve]}),v2=2.5;class y2{constructor(){this.reset()}reset(){this.me=null,this.pending=[],this.seq=0,this.lastAck=0,this.stats={corrections:0,snaps:0,maxError:0,sumError:0,samples:0,lastError:0,ackDelayMs:0},this.sentAt=new Map}nextSeq(e=0){return this.seq++,this.sentAt.set(this.seq,e),this.sentAt.size>600&&this.sentAt.delete(this.sentAt.keys().next().value),this.seq}step(e,t){return e.live=!!t,this.pending.push(e),this.pending.length>600&&this.pending.shift(),this.me?t?Sf(this.me,e,ar):(this.me.yaw=e.yaw,this.me.pitch=e.pitch,null):null}reconcile(e,t,i=0){if(e.ack>this.lastAck){const l=this.sentAt.get(e.ack);l!==void 0&&i&&(this.stats.ackDelayMs=i-l),this.lastAck=e.ack}this.pending=this.pending.filter(l=>l.seq>e.ack);const s=_2(e);for(const l of this.pending)t||l.live?Sf(s,l,ar):(s.yaw=l.yaw,s.pitch=l.pitch);let r=null,o=!1;const a=this.me,c=!!(a&&a.hp>0&&s.hp>0);if(c){r={x:a.x-s.x,y:a.y-s.y,z:a.z-s.z};const l=Math.hypot(r.x,r.y,r.z);this.stats.lastError=l,this.stats.samples++,this.stats.sumError+=l,l>1e-4&&this.stats.corrections++,l>this.stats.maxError&&(this.stats.maxError=l),l>v2&&(o=!0,this.stats.snaps++)}else o=!0;return c&&(s.yaw=a.yaw,s.pitch=a.pitch),this.me=s,{error:r,snapped:o,viewReset:!c}}}const b2=.2;class S2{constructor(e=.1,t=.15){this.baseDelay=e,this.maxExtrapolate=t,this.reset()}reset(){this.snapshots=[],this.sid=null,this.offset=null,this.jitter=0,this.interval=1/30,this.delay=this.baseDelay,this.stats={accepted:0,rejectedSession:0,rejectedStale:0,extrapolated:0,jitterMs:0,delayMs:this.baseDelay*1e3},this.visual=new Map}sampleSmoothed(e,t){const i=this.sample(e,t);if(!i)return null;const s=this.visual.get(e);if(!s||i.hp<=0||t<=s.t||t-s.t>.25)return this.visual.set(e,{t,x:i.x,y:i.y,z:i.z,ox:0,oy:0,oz:0}),i;const r=t-s.t,o=Math.exp(-10*r);let a=s.ox*o,c=s.oy*o,l=s.oz*o;const h=s.x+(i.vx||0)*r,u=s.z+(i.vz||0)*r,f=Math.hypot(i.x+a-h,i.z+l-u);f>6?a=c=l=0:f>.12&&(a=h-i.x,l=u-i.z,c=s.y-i.y);const d={...i,x:i.x+a,y:i.y+c,z:i.z+l};return this.visual.set(e,{t,x:d.x,y:d.y,z:d.z,ox:a,oy:c,oz:l}),d}push(e,t){if(this.sid===null&&(this.sid=e.sid),e.sid!==this.sid)return this.stats.rejectedSession++,!1;const i=this.snapshots[this.snapshots.length-1];if(i&&e.t<=i.t)return this.stats.rejectedStale++,!1;const s=e.t-t;this.offset!==null&&(this.jitter=this.jitter*.95+Math.abs(s-this.offset)*.05),i&&(this.interval=this.interval*.9+Math.min(.2,e.t-i.t)*.1),this.offset=this.offset===null||Math.abs(s-this.offset)>1?s:this.offset+(s-this.offset)*(s>this.offset?.3:.05);const r=Math.min(b2,Math.max(this.baseDelay,this.interval+2.5*this.jitter));for(this.delay+=(r-this.delay)*.05,this.stats.jitterMs=this.jitter*1e3,this.stats.delayMs=this.delay*1e3,this.snapshots.push({t:e.t,map:new Map(e.players.map(o=>[o.id,o]))});this.snapshots.length>60;)this.snapshots.shift();return this.stats.accepted++,!0}hostNow(e){return e+(this.offset??0)}renderTime(e){return this.hostNow(e)-this.delay}sample(e,t){const i=this.snapshots;if(!i.length)return null;let s=i.length-1;for(;s>=0&&i[s].t>t;)s--;if(s<0)return i[0].map.get(e)||null;const r=i[s],o=i[s+1],a=r.map.get(e);if(!a)return o?.map.get(e)||null;if(!o){const u=Math.min(this.maxExtrapolate,t-r.t);return u<=0||a.hp<=0?a:(this.stats.extrapolated++,{...a,x:a.x+a.vx*u,z:a.z+a.vz*u,y:a.ground?a.y:a.y+a.vy*u})}const c=o.map.get(e);if(!c||c.hp>0!=a.hp>0)return c||a;if(Math.hypot(c.x-a.x,c.z-a.z)>6)return t-r.t<(o.t-r.t)/2?a:c;const l=Math.min(1,Math.max(0,(t-r.t)/Math.max(1e-4,o.t-r.t)));let h=c.yaw-a.yaw;return h=Math.atan2(Math.sin(h),Math.cos(h)),{...c,x:a.x+(c.x-a.x)*l,y:a.y+(c.y-a.y)*l,z:a.z+(c.z-a.z)*l,yaw:a.yaw+h*l,pitch:a.pitch+(c.pitch-a.pitch)*l,height:a.height+(c.height-a.height)*l,vx:a.vx+(c.vx-a.vx)*l,vz:a.vz+(c.vz-a.vz)*l}}}const Ht=(n,e,t)=>new R(n,e,t),ia="#ffa63d",qn={idle:{pos:Ht(-15,5.2,24),look:Ht(4,2.5,-4),fov:46,drift:1.6,aimX:.17},host:{pos:Ht(-37.5,8.4,-39.5),look:Ht(-2,1.5,-2),fov:52,drift:.7,aimX:.14},join:{pos:Ht(8.5,2.3,10.5),look:Ht(-1,2.6,0),fov:50,drift:.5,aimX:.18},solo:{pos:Ht(17,2.6,-21),look:Ht(-8,1.6,-12),fov:54,drift:.6,aimX:.12},loadout:{pos:Ht(-38.2,3,4.5),look:Ht(-44,3.2,4.5),fov:50,drift:.12,aimX:0},settings:{pos:Ht(0,1.63,-31),look:Ht(0,1.63,0),fov:null,drift:0,aimX:0},podium:{pos:Ht(0,2.5,16.8),look:Ht(0,1.75,26),fov:42,drift:.15,aimX:-.14}},M2=.85,E2=[{lights:[[-39.2,9,-27.8,5.6],[-39,5.2,-12,0]]},{lights:[[3.4,6.5,.7,5.2],[9,6.4,13.4,3.6]]},{lights:[[-8.6,6,-13,3.6],[26.2,8.4,-28,5.6]]},{lights:[[6,5.6,31,0],[-33,5.2,12,0]]}],T2=(n,e)=>e<0?n<0?0:2:n<0?3:1,C2=.28,Jf=[.72,.98,1.24,1.5],w2=1.78,A2=n=>n<0?0:n<.05?.75:n<.1?.12:n<.24?.12+(n-.1)/.14*.88:1;class R2{constructor({scene:e,camera:t,renderer:i,world:s,view:r,reducedMotion:o}){Object.assign(this,{scene:e,camera:t,renderer:i,world:s,reducedMotion:o}),this.rig=new nt,this.rig.name="menu-rig",e.add(this.rig),this.day={background:e.background.clone(),fog:e.fog.color.clone(),fogNear:e.fog.near,fogFar:e.fog.far,top:s.sky.material.uniforms.top.value.clone(),mid:s.sky.material.uniforms.mid.value.clone(),horizon:s.sky.material.uniforms.horizon.value.clone(),hemi:s.hemi.color.clone(),hemiGround:s.hemi.groundColor.clone(),hemiI:s.hemi.intensity,sun:s.sun.color.clone(),sunI:s.sun.intensity,sunPos:s.sun.position.clone(),clouds:s.clouds.material.color.clone()},this.levels=[1,1,1,1],this.introT=-1,this.onBank=()=>{},this.match=!1,this.shot="idle",this.from={pos:qn.idle.pos.clone(),look:qn.idle.look.clone(),fov:qn.idle.fov,aimX:qn.idle.aimX},this.cur={pos:qn.idle.pos.clone(),look:qn.idle.look.clone(),fov:qn.idle.fov,aimX:qn.idle.aimX},this.glide=1,this.lift=0,this.playerFov=60,this.buildBanks(),this.buildArmory(r),this.applyDusk()}buildBanks(){const e=new ai({color:"#2b3136"}),t=new Lt(.9,.42,.3),i=new Lt(.1,1,.1),s=new Lt(.78,.32,.06),r=new Lt(.74,.16,.4);this.banks=E2.map(({lights:o})=>{const a=new Bn({color:ia,fog:!1}),c=new uo({map:Xa(),color:ia,blending:ri,depthWrite:!1,transparent:!0,opacity:.5});return{points:o.map(([h,u,f,d])=>{const g=new go(ia,0,34,1.7);g.position.set(h,u,f);const _=new Ze(t,e),x=new Ze(s,a),m=new fo(c),M=Math.atan2(-h,-f);_.position.set(h,u+.2,f),_.rotation.y=M,x.position.set(h+Math.sin(M)*.16,u+.2,f+Math.cos(M)*.16),x.rotation.y=M,m.position.set(h+Math.sin(M)*.3,u+.2,f+Math.cos(M)*.3),m.scale.setScalar(2.2);const p=new Ze(i,e);return p.scale.y=u-d,p.position.set(h,(u+d)/2,f),this.rig.add(g,_,x,m,p),g}),glow:a,halo:c}});for(const o of[-1,1])for(let a=-36;a<=36;a+=18)for(const[c,l,h]of[[a,o*43.42,0],[o*43.42,a,Math.PI/2]]){const u=this.banks[T2(c,l)],f=new Ze(r,u.glow);f.position.set(c,4.84,l),f.rotation.y=h;const d=new fo(u.halo);d.position.set(c*.992,4.5,l*.992),d.scale.set(3.4,2.6,1),this.rig.add(f,d)}}buildArmory(e){const t=this.armory=new ka;t.environment=e.scene.environment,t.environmentIntensity=.9,this.armoryCam=new hn(26,1,.05,20),this.armoryCam.position.set(0,.06,2.3),this.armoryCam.lookAt(0,0,0),t.add(new Bh("#dfe8f2","#5a4a3a",1.6));const i=new _o("#ffd9a0",3.4);i.position.set(1.4,2,1.8);const s=new _o("#a9c4e6",2.6);s.position.set(-2,1,-1.4),t.add(i,s),this.turn=new nt,this.turn.rotation.x=.1,t.add(this.turn),this.models=Kd.map((r,o)=>{const{root:a,flash:c}=r(e.M);c&&(c.visible=!1);const l=new nt,h=new $i;a.updateMatrixWorld(!0),a.traverse(d=>{d.isMesh&&d.visible&&!(c&&d.parent===c)&&h.expandByObject(d)});const u=h.getSize(Ht(0,0,0)),f=[.92,.6,.72,.86,.96,1.02,1.16][o]/Math.max(u.x,u.y,u.z);return a.position.copy(h.getCenter(Ht(0,0,0))).multiplyScalar(-1),l.add(a),l.scale.setScalar(f),l.visible=!1,this.turn.add(l),l}),this.weapon=0,this.angle=Math.PI/2+.35}setWeapon(e){this.weapon=e,this.angle=Math.PI/2+.35}applyDusk(){const{scene:e,world:t}=this,i=t.sky.material.uniforms;e.background.set("#0b111b"),e.fog.color.set("#2a2c3a"),e.fog.near=38,e.fog.far=230,i.top.value.set("#0a1120"),i.mid.value.set("#27344f"),i.horizon.value.set("#a05a45"),t.hemi.color.set("#7288ad"),t.hemi.groundColor.set("#26262c"),t.sun.color.set("#d98a66"),t.sun.position.set(-52,26,30),t.clouds.material.color.set("#3a3b4e"),this.applyLevels()}applyLevels(){const e=(this.levels[0]+this.levels[1]+this.levels[2]+this.levels[3])/4;this.world.hemi.intensity=.42+e*.62,this.world.sun.intensity=.28+e*.5,this.banks.forEach((t,i)=>{const s=this.levels[i];for(const r of t.points)r.intensity=135*s;t.glow.color.set(ia).multiplyScalar(.12+s*1.1),t.halo.opacity=.42*s})}setMatch(e){if(e===this.match)return;if(this.match=e,this.rig.visible=!e,!e){this.applyDusk(),this.cutTo=!0,this.glide=1;return}this.skipIntro();const{scene:t,world:i,day:s}=this,r=i.sky.material.uniforms;t.background.copy(s.background),t.fog.color.copy(s.fog),t.fog.near=s.fogNear,t.fog.far=s.fogFar,r.top.value.copy(s.top),r.mid.value.copy(s.mid),r.horizon.value.copy(s.horizon),i.hemi.color.copy(s.hemi),i.hemi.groundColor.copy(s.hemiGround),i.hemi.intensity=s.hemiI,i.sun.color.copy(s.sun),i.sun.intensity=s.sunI,i.sun.position.copy(s.sunPos),i.clouds.material.color.copy(s.clouds),this.camera.clearViewOffset()}prewarmMatch(){this.rig.visible=!1;const e=this.renderer.compileAsync(this.scene,this.camera);return this.rig.visible=!this.match,e.catch(()=>{})}startIntro(){!this.match&&!this.reducedMotion()&&(this.introT=0,this.introAt=performance.now(),this.struck=-1)}skipIntro(){this.introT<0||(this.introT=-1,this.levels.fill(1),this.onBank(4),this.match||this.applyLevels())}stepIntro(){const e=this.introT=(performance.now()-this.introAt)/1e3;if(e>=w2){this.skipIntro();return}const t=e<C2?1:0,i=t?4:Jf.filter(s=>e>=s).length;for(let s=0;s<4;s++)this.levels[s]=t||A2(e-Jf[s]);i!==this.struck&&(this.struck=i,this.onBank(i,!0)),this.applyLevels()}showPodium(e){this.clearPodium();const t=this.podium=new nt,i=new ai({color:"#7d2e33"}),s=new ai({color:"#dedbd2"}),r=[[0,1.05],[-1.9,.68],[1.9,.4]];this.podiumMen=e.map((a,c)=>{const[l,h]=r[c],u=26,f=new Ze(new Lt(1.6,h*.62,1.3),i),d=new Ze(new Lt(1.66,h*.38,1.36),s);f.position.set(l,h*.31,u),d.position.set(l,h*.81,u),f.receiveShadow=d.receiveShadow=f.castShadow=d.castShadow=!0;const g=Jd(a.color),_={...a,x:l,y:h,z:u,yaw:l*-.12,pitch:c?-.35:0,vx:0,vy:0,vz:0,hp:100,protect:0,ground:!0,crouched:!1,slide:0,sprinting:!1,aiming:!1};return t.add(f,d,g.root),{man:g,pose:_,anchor:Ht(l,h-.02,u-.7),head:Ht(l,h+1.95,u)}});const o=new go("#ffd9a8",60,16,1.7);o.position.set(1.5,5,20),t.add(o),this.podiumMats=[i,s],this.rig.add(t)}clearPodium(){if(this.podium){this.rig.remove(this.podium);for(const{man:e}of this.podiumMen)e.dispose();this.podium.traverse(e=>{e.isMesh&&this.podiumMats.includes(e.material)&&e.geometry.dispose()});for(const e of this.podiumMats)e.dispose();this.podium=null}}podiumPoint(e,t){const i=this.podium&&this.podiumMen[e];return i?(t.copy(i.head).project(this.camera),t.x=t.x*.5+.5,t.y=.5-t.y*.5,t):null}goTo(e){if(!qn[e]||e===this.shot)return;this.shot=e;const t=qn[e];this.from.pos.copy(this.cur.pos),this.from.look.copy(this.cur.look),this.from.fov=this.cur.fov,this.from.aimX=this.cur.aimX;const i=this.from.pos.distanceTo(t.pos);this.lift=Math.min(7,i*.22),this.glide=this.cutTo||this.reducedMotion()?1:0}update(e,t){this.introT>=0&&this.stepIntro();const i=qn[this.shot],s=this.cur,r=this.reducedMotion();r&&(this.glide=1),this.cutTo=!1,this.glide=Math.min(1,this.glide+e/M2);const o=this.glide<.5?4*this.glide**3:1-(-2*this.glide+2)**3/2,a=i.fov??this.playerFov;s.pos.lerpVectors(this.from.pos,i.pos,o),s.pos.y+=Math.sin(Math.PI*o)*this.lift,s.look.lerpVectors(this.from.look,i.look,o),s.fov=this.from.fov+(a-this.from.fov)*o,s.aimX=this.from.aimX+(i.aimX-this.from.aimX)*o;const c=this.camera;c.position.copy(s.pos),!r&&i.drift&&(c.position.x+=Math.sin(t*.13)*i.drift*o,c.position.y+=Math.sin(t*.19+1)*i.drift*.22*o,c.position.z+=Math.cos(t*.11)*i.drift*o),c.lookAt(s.look),c.fov=s.fov;const l=innerWidth,h=innerHeight,u=s.aimX*Math.min(1,l/h/1.6);if(Math.abs(u)>.001?c.setViewOffset(l,h,-u*l,0,l,h):c.clearViewOffset(),c.updateProjectionMatrix(),this.podium)for(const{man:f,pose:d}of this.podiumMen)f.update(d,e,t,c.position),f.label.visible=!1}renderArmory(e){this.reducedMotion()||(this.angle+=e*.6),this.models.forEach((r,o)=>{r.visible=o===this.weapon,r.rotation.y=this.angle});const t=this.armoryCam,i=innerWidth,s=innerHeight;t.aspect=i/s,t.setViewOffset(i,s,-i*.225,s*.05,i,s),t.updateProjectionMatrix(),this.renderer.clearDepth(),this.renderer.render(this.armory,t)}}const Oe=n=>document.getElementById(n),os=(n,e)=>{try{localStorage.setItem(n,e)}catch{}},P2=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,D2=[["Move","W","A","S","D"],["Sprint","Shift"],["Jump","Space"],["Crouch, slide while sprinting","Ctrl","C"],["Fire","Left mouse"],["Aim","Right mouse"],["Reload","R"],["Pick weapon","1","2","3","Wheel"],["Swap rifle and sidearm","Q"],["Scoreboard (hold)","Tab"],["Chat","Enter"],["Pause","Esc"],["Network stats","F3"]];function G0(n=""){const e=n.toLowerCase();return e.includes("not found")?["No room with that code","Check it with your host. The room closes when the host leaves."]:e.includes("full")?["That room is full","All 12 slots are taken. Try again when someone leaves."]:e.includes("six-character")?["The code is not complete","Room codes have six characters."]:e.includes("lost connection")?["Connection lost","The link to the host dropped and did not come back. Your code is still filled in, so you can rejoin."]:e.includes("host closed")?["The host closed the room","Ask for a new code, or host a room yourself."]:e.includes("timed out")?["The host did not answer","Check the code. If it is right, one of you may be on a network that blocks direct connections."]:e.includes("version")?["Your game is out of date","Reload the page to get the version the host is running."]:["Could not connect",n]}class L2{constructor({sound:e,settings:t,onShot:i,onScreen:s,onWeapon:r,onIntroSkip:o}){Object.assign(this,{sound:e,settings:t,onShot:i,onScreen:s,onWeapon:r,onIntroSkip:o}),this.current=null,this.back="main",this.focusMemory={},this.lastInput="mouse",this.screens=Object.fromEntries([...document.querySelectorAll(".screen")].map(a=>[a.dataset.screen,a])),this.main(),this.code(),this.loadout(),this.settingsScreen(),document.addEventListener("keydown",a=>this.key(a),!0),document.addEventListener("pointerdown",()=>{this.lastInput="mouse",this.onIntroSkip()},!0);for(const a of document.querySelectorAll("[data-back]"))a.onclick=()=>this.goBack();document.addEventListener("click",a=>{const c=a.target.closest("button");c&&this.current&&!c.matches("[data-back]")&&this.sound.switchThrow()},!0)}show(e,{focus:t=!0}={}){const i=this.current;i&&i!==e&&(this.focusMemory[i]=document.activeElement?.closest(".screen")?document.activeElement:null),this.current=e;for(const[s,r]of Object.entries(this.screens))r.hidden=s!==e;if(Oe("menu").hidden=!["main","solo","join","lobby","loadout"].includes(e),document.body.dataset.ui=e||"match",this.onScreen(e),!e){document.activeElement?.blur?.();return}if(t&&i!==e){const s=this.screens[e],r=this.focusMemory[e],o=e!=="pause"&&r&&!r.hidden&&s.contains(r)?r:s.querySelector("[data-autofocus]:not([hidden])");o?o.focus({preventScroll:!0}):document.activeElement?.blur?.()}this.aim()}aim(){const e=document.activeElement?.closest?.("[data-shot]");this.onShot(this.current==="main"?e?.dataset.shot||this.mainShot||"idle":{solo:"solo",join:"join",lobby:"host",loadout:"loadout",settings:"settings",results:"podium"}[this.current])}openSettings(e){this.back=e,this.show("settings")}goBack(){this.sound.switchBack(),this.current==="settings"||this.current==="loadout"?this.show(this.back):["solo","join"].includes(this.current)&&(this.fault(null),this.show("main"))}focusables(){const e=[...this.screens[this.current].querySelectorAll("button, input")];return Oe("menu").hidden||e.push(Oe("name")),e.filter(t=>!t.disabled&&t.offsetParent!==null&&t.tabIndex>=0)}key(e){if(!this.current||(this.lastInput="key",this.onIntroSkip(),e.ctrlKey||e.metaKey||e.altKey))return;const t=e.target,i=t===Oe("name")||t===Oe("roomCode");if(e.code==="Escape"){if(e.preventDefault(),t===Oe("name")){t.blur();return}this.goBack();return}if(t===Oe("name")&&e.code==="Enter"){t.blur();return}if(e.code==="ArrowDown"||e.code==="ArrowUp"){e.preventDefault();const s=this.focusables(),r=s.indexOf(document.activeElement),o=e.code==="ArrowDown"?1:-1;s.length&&s[r<0?o>0?0:s.length-1:(r+o+s.length)%s.length].focus({preventScroll:!0})}else if((e.code==="ArrowLeft"||e.code==="ArrowRight")&&!i){const s=t.closest?.("[role=tablist], [role=radiogroup]"),r=e.code==="ArrowRight"?1:-1;if(s){e.preventDefault();const o=[...s.children],a=o[(o.indexOf(t)+r+o.length)%o.length];a.focus({preventScroll:!0}),a.click()}else if(t.closest?.(".row, .lobby-foot, .results-actions")){const o=[...t.parentElement.querySelectorAll("button")].filter(a=>a.offsetParent);o[(o.indexOf(t)+r+o.length)%o.length].focus({preventScroll:!0})}}}main(){for(const i of document.querySelectorAll(".breakers"))for(const s of i.children)s.addEventListener("pointermove",()=>{document.activeElement!==s&&s.focus({preventScroll:!0})}),s.addEventListener("focus",()=>{this.sound.switchTick(),i.id==="levels"?Oe("levelHint").textContent=s.dataset.hint:s.dataset.shot&&(this.mainShot=s.dataset.shot,Oe("menuHint").textContent=s.dataset.hint,this.aim())});const e=[...Oe("levels").children],t=i=>e.forEach(s=>s.toggleAttribute("data-autofocus",s.value===i));t(e.some(i=>i.value===this.settings.botLevel)?this.settings.botLevel:"medium");for(const i of e)i.onclick=()=>{this.settings.botLevel=i.value,os("ob-bots",i.value),t(i.value),this.onSolo?.(i.value)};Oe("practiceBtn").onclick=()=>this.show("solo"),Oe("navJoin").onclick=()=>this.show("join"),Oe("navLoadout").onclick=()=>this.openLoadout("main"),Oe("lobbyLoadout").onclick=()=>this.openLoadout("lobby"),Oe("pauseLoadout").onclick=()=>this.openLoadout("pause"),Oe("navSettings").onclick=()=>this.openSettings("main"),Oe("pauseSettings").onclick=()=>this.openSettings("pause"),Oe("name").onchange=i=>os("ob-name",i.target.value)}power(e,t){document.querySelectorAll("#title i").forEach((s,r)=>s.classList.toggle("off",r>=e)),t&&e<5&&this.sound.relay()}code(){const e=Oe("roomCode"),t=[...document.querySelectorAll(".code .cells b")],i=()=>{const r=document.activeElement===e?Math.min(e.selectionStart,5):-1;t.forEach((o,a)=>{o.textContent=e.value[a]||"",o.className=a===r?"at":""})},s=r=>{r=Math.max(0,Math.min(r,e.value.length)),e.setSelectionRange(r,Math.min(r+1,e.value.length)),i()};e.addEventListener("input",()=>{const r=e.value.toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,6),o=e.selectionStart;r!==e.value&&(e.value=r),this.fault(null),this.sound.switchTick(),s(o)}),e.addEventListener("paste",r=>{r.preventDefault();const o=(r.clipboardData?.getData("text")||"").toUpperCase(),a=o.match(/(?:^|[^A-Z0-9])([A-Z2-9]{6})(?![A-Z0-9])/)?.[1];e.value=(a||o.replace(/[^A-Z0-9]/g,"")).slice(0,6),this.fault(null),s(e.value.length)}),e.addEventListener("keydown",r=>{const o=e.selectionStart;if(r.key==="ArrowLeft"&&(r.preventDefault(),s(o-1)),r.key==="ArrowRight"&&(r.preventDefault(),s(o+1)),r.key==="Backspace"&&!r.ctrlKey&&o>0&&e.selectionEnd-o<=1){r.preventDefault();const a=o<e.value.length?o:o-1;e.value=e.value.slice(0,a)+e.value.slice(a+1),this.fault(null),s(a)}}),e.addEventListener("pointerdown",r=>{r.preventDefault(),e.focus({preventScroll:!0});const o=e.getBoundingClientRect();s(Math.floor((r.clientX-o.left)/o.width*6))}),e.addEventListener("focus",()=>s(e.value.length)),e.addEventListener("blur",i),this.setCode=r=>{e.value=r,i()}}fault(e){const t=Oe("joinError");if(t.hidden=!e,Oe("roomCode").toggleAttribute("aria-invalid",!!e),!e)return;const[i,s]=G0(e);t.querySelector("strong").textContent=i,t.querySelector("span").textContent=s}busy(e){Oe("joinBtn").disabled=e,Oe("joinBtn").textContent=e?"CONNECTING…":"JOIN"}lobby({code:e,players:t,selfId:i,hostId:s,isHost:r,ready:o,canStart:a,live:c,connecting:l}){const h=t.filter(_=>_.id!==s),u=h.filter(_=>o.has(_.id)).length,f=o.has(i),d=JSON.stringify([e,t.map(_=>[_.id,_.name,_.connected]),i,s,r,[...o],a,c,l]);if(d===this.lobbyKey)return;this.lobbyKey=d,Oe("codeDisplay").textContent=e,Oe("roster").replaceChildren(...Array.from({length:12},(_,x)=>{const m=t[x],M=document.createElement("li"),p=document.createElement("i"),v=document.createElement("b"),C=document.createElement("span");p.textContent=String(x+1).padStart(2,"0"),v.textContent=m?m.name+(m.id===i?" (you)":""):"Open";const E=m?.connected===!1,P=m&&o.has(m.id);return C.textContent=m?E?"Reconnecting":m.id===s?"Host":P?"Ready":"Not ready":"",M.className=m?(m.id===i?"self ":"")+(m.id===s?"host":P?"ready":""):"open",M.append(p,v,C),M}));const g=document.activeElement===Oe("startBtn")||document.activeElement===Oe("readyBtn")||document.activeElement===document.body;Oe("startBtn").hidden=!a,Oe("startBtn").disabled=l,Oe("readyBtn").hidden=r||c||l,Oe("readyBtn").textContent=f?"CANCEL READY":"READY UP",Oe("readyBtn").setAttribute("aria-pressed",f),Oe("lobbyHint").textContent=l?"Opening the room…":c?"A match is running. You will drop in now.":r?h.length?u+" of "+h.length+" ready. You can start at any time.":"Share the code. You can also start alone.":"Waiting for the host to start the match.",this.current==="lobby"&&g&&Oe(r?"startBtn":"readyBtn").focus({preventScroll:!0})}loadout(){const e=Oe("weaponStats"),t=l=>Math.max(...ci.map(l)),i=(l,h)=>l.damage[h]*(l.pellets||1),s=new Map;let r=-1;const o=l=>{if(l===r)return;r=l;const h=ci[l],u=h.pellets?h.pellets+" × ":"",f=(x,m)=>[x,u+h.damage[m],Math.min(1,i(h,m)/150)],d=[f("Damage, head","head"),f("Damage, body","body"),f("Damage, legs","legs"),["Fire rate",Math.round(60/h.interval)+(h.melee?" swings/min":" rounds/min"),1/h.interval/t(x=>1/x.interval)],...h.melee?[]:[["Magazine",h.mag],["Reserve",h.reserve],["Reload",h.reload+(h.shells?" s per shell":" s")],["Trigger",h.auto?"Automatic":h.scope?"Bolt action":h.pellets?"Pump action":"Semi-automatic"],["Aim zoom",h.adsZoom+"×"+(h.scope?" scope":"")]],["Range",h.falloff?"Best under "+h.falloff[0]+" m":h.range+" m"]],g=document.createElement("h3"),_=document.createElement("dl");g.textContent=h.name;for(const[x,m,M]of d){const p=document.createElement("div"),v=document.createElement("dt"),C=document.createElement("dd");if(v.textContent=x,C.textContent=m,p.append(v,C),M!==void 0){const E=document.createElement("i");E.style.setProperty("--v",M),p.append(E),p.className="barred"}_.append(p)}e.replaceChildren(g,_),this.onWeapon(l)},a=()=>{for(const[l,h]of s)if(Aa.includes(l)){const u=l===this.settings.primary;h.setAttribute("aria-checked",u),h.toggleAttribute("data-autofocus",u),h.lastElementChild.textContent=u?"Equipped":h.dataset.kind}},c=(l,h)=>{const[u,...f]=ci[l].name.split(" "),d=document.createElement("button"),g=document.createElement("span"),_=document.createElement("small");return g.textContent=u,_.textContent=d.dataset.kind=f.join(" ").toLowerCase(),d.append(g,_),h&&d.setAttribute("role","radio"),d.onclick=()=>{o(l),!(!h||l===this.settings.primary)&&(this.settings.primary=l,os("ob-primary",l),a(),this.onEquip?.(l))},d.addEventListener("focus",()=>{this.sound.switchTick(),o(l)}),d.addEventListener("pointermove",()=>{document.activeElement!==d&&d.focus({preventScroll:!0})}),s.set(l,d),d};Oe("primaries").replaceChildren(...Aa.map(l=>c(l,!0))),Oe("carried").replaceChildren(c(1),c(2)),a(),o(this.settings.primary),this.showEquipped=()=>o(this.settings.primary)}openLoadout(e){this.back=e,Oe("menu").dataset.from=e,Oe("loadoutNote").textContent=e==="pause"?"A new gun arrives with your next respawn.":"Pick one gun for your next match.",this.showEquipped(),this.focusMemory.loadout=null,this.show("loadout")}settingsScreen(){const{settings:e}=this,t=[...document.querySelectorAll(".tabs [role=tab]")],i=h=>{for(const u of t){const f=u===h;u.setAttribute("aria-selected",f),u.tabIndex=f?0:-1,Oe(u.getAttribute("aria-controls")).hidden=!f}Oe("settings").dataset.tab=h.id.slice(4)};for(const h of t)h.onclick=()=>i(h);i(t[0]);const s=(h,u,f,d)=>{const g=Oe(h),_=()=>{g.style.setProperty("--v",(g.value-g.min)/(g.max-g.min)),Oe(u).textContent=f(Number(g.value))};return g.oninput=()=>{d(Number(g.value)),_()},_},r=s("sensitivity","sensValue",h=>h.toFixed(1)+"×",h=>{e.sensitivity=h,os("ob-sensitivity",h)}),o=s("fov","fovValue",h=>Oe("fovLive").textContent=h+"°",h=>{e.fov=h,os("ob-fov",h)});Oe("sensitivity").value=e.sensitivity,r(),Oe("fov").value=e.fov,o();const a=[...Oe("quality").children],c=()=>a.forEach(h=>{const u=h.value===e.quality;h.setAttribute("aria-checked",u),h.tabIndex=u?0:-1});a.forEach(h=>{h.onclick=()=>{h.value!==e.quality&&(e.quality=h.value,c(),this.onQuality?.(),os("ob-quality",h.value))}}),a.some(h=>h.value===e.quality)||(e.quality="auto"),c();const l=()=>{Oe("sound").setAttribute("aria-checked",e.sound),Oe("sound").lastElementChild.textContent=e.sound?"On":"Off"};Oe("sound").onclick=()=>{e.sound=this.sound.enabled=!e.sound,l(),os("ob-sound",e.sound?"on":"off"),this.sound.switchThrow()},this.sound.enabled=e.sound,l(),Oe("bindings").replaceChildren(...D2.map(([h,...u])=>{const f=document.createElement("div"),d=document.createElement("dt"),g=document.createElement("dd");return d.textContent=h,g.append(...u.map(_=>{const x=document.createElement("kbd");return x.textContent=_,x})),f.append(d,g),f}))}}const I2=n=>document.getElementById(n),H0=ci.map(n=>n.name.split(" ")[0]),lh=new Map,Gi=(n,e)=>lh.get(n)===e?!1:(lh.set(n,e),!0),yt=(n,e)=>{e=String(e),Gi(n,e)&&(n.textContent=e)},ds=(n,e,t)=>{Gi(n.id+"."+e,t)&&n.classList.toggle(e,t)},ls=(n,e,t)=>{Gi((n.id||n.className)+":"+e,t)&&(n.style[e]=t)},La=(n,e)=>{n.hidden!==e&&(n.hidden=e)},Ue={};for(const n of["timer","matchBar","modeSub","myScore","leadScore","leadLabel","telemetryText","pingDot","health","healthFill","armor","armorFill","vitals","ammo","reserve","ammoPlate","ammoState","ammoStateText","weaponName","fireMode","reloadFill","slot0","slot1","slot2","slotAmmo0","slotName0","scope","slotAmmo1","death","deathVerb","deathBy","deathHow","deathTimer","deathFill","spectating","spawnShield","crosshair","hitmarker","damage","dmgDirs","notice","elim","killFeed","chatLog","hud"])Ue[n]=I2(n);const sa=["ch-l","ch-r","ch-t","ch-b"].map(n=>Ue.crosshair.querySelector("."+n)),W0=900,Ia=[...Ue.dmgDirs.children].map(n=>({node:n,by:null,at:-1e9,x:0,z:0,tx:0,tz:0,level:0,pop:0})),U2=matchMedia("(prefers-reduced-motion: reduce)"),Hr=(n,e,t,i)=>Math.abs(e-n)<.004?e:e+(n-e)*Math.exp(-t*i);let Zh=0,Kh=0,Qr=0,ra=0,Qf=0;const Mi=(n,e)=>{const t=document.createElement("span");return t.className=n,t.textContent=e,t};function X0(){Zh=Qr=0,Jh();for(const n of["killFeed","chatLog","elim"])Ue[n].replaceChildren();yt(Ue.notice,""),La(Ue.death,!0)}function N2(n,e=2,t=!1){yt(Ue.notice,n),Ue.notice.classList.toggle("big",t),Qr=performance.now()+e*1e3}const q0=()=>Ue.notice.textContent;function ba(n,e){Ue.hitmarker.setAttribute("class",n),Zh=performance.now()+e}function $0(n,e=null){const t=performance.now();if(Kh=t+160,!n)return;let i=Ia.find(s=>s.by===e&&(s.level>0||t-s.at<W0));i||(i=Ia.reduce((s,r)=>r.at<s.at?r:s),Object.assign(i,{by:e,x:n.x,z:n.z,level:0})),Object.assign(i,{tx:n.x,tz:n.z,at:t,pop:1})}function Jh(){Kh=0;for(const n of Ia)n.at=-1e9}function hh(n,e){const t=document.createElement("div");t.className=e?"hs":"",t.append(Mi("what",e?"Headshot":"Eliminated"),Mi("who",n),Mi("pts",e?"+150":"+100")),Ue.elim.replaceChildren(t),clearTimeout(hh.t),hh.t=setTimeout(()=>t.remove(),1800)}function Y0(n,e){const t=document.createElement("div");for(t.className=n.by===e?"mine":n.id===e?"victim":"",n.by?t.append(Mi("k",n.killer),Mi("w",(H0[n.w]||"")+(n.part==="head"?" HEAD":"")),Mi("v",n.name)):t.append(Mi("v",n.name),Mi("w","FELL")),Ue.killFeed.prepend(t);Ue.killFeed.children.length>5;)Ue.killFeed.lastChild.remove();setTimeout(()=>t.remove(),6500)}function k2(n,e,t=!1){const i=document.createElement("div"),s=document.createElement("b");for(t?(i.className="sys",i.textContent=e):(s.textContent=n,i.append(s,document.createTextNode(" "+e))),Ue.chatLog.append(i);Ue.chatLog.children.length>5;)Ue.chatLog.firstChild.remove();setTimeout(()=>i.remove(),12e3)}function j0({now:n,me:e,yaw:t,gap:i,aim:s,playing:r,scoped:o}){const a=Math.min(.1,Math.max(0,(n-Qf)/1e3));Qf=n,ls(Ue.hitmarker,"opacity",Math.max(0,Math.min(1,1-(n-Zh)/110)).toFixed(2));const c=n<Kh?.8:e&&e.hp>0&&e.hp<=30?.4:0;if(ra=Hr(ra,c,c>ra?28:5,a),ls(Ue.damage,"opacity",ra.toFixed(2)),Qr&&n>Qr&&(Qr=0,yt(Ue.notice,"")),La(Ue.scope,!o),!r||!e)return;ls(Ue.crosshair,"opacity",e.hp<=0?"0":Math.max(0,1-s*1.6).toFixed(2));const l=Math.round(i);Gi("gap",l)&&(sa[0].style.transform=`translateX(${-l-9}px)`,sa[1].style.transform=`translateX(${l}px)`,sa[2].style.transform=`translateY(${-l-9}px)`,sa[3].style.transform=`translateY(${l}px)`),Ia.forEach((m,M)=>{const p=n-m.at<W0?1:0;if(m.level=Hr(m.level,p,p?30:5,a),Gi("arc"+M,m.level.toFixed(2))&&(m.node.style.opacity=m.level.toFixed(2)),m.level===0)return;m.x=Hr(m.x,m.tx,12,a),m.z=Hr(m.z,m.tz,12,a),m.pop=Hr(m.pop,0,11,a);const C=`rotate(${(-(Math.atan2(m.x-e.x,m.z-e.z)-t+Math.PI)*57.2958).toFixed(1)}deg) scale(${(1+(U2.matches?0:m.pop*.14)).toFixed(3)})`;Gi("arcmove"+M,C)&&(m.node.style.transform=C)});const h=Math.max(0,Math.ceil(e.hp)),u=Math.max(0,Math.ceil(e.armor));yt(Ue.health,h),ls(Ue.healthFill,"transform",`scaleX(${h/100})`),yt(Ue.armor,u),ls(Ue.armorFill,"transform",`scaleX(${u/50})`),ds(Ue.hud,"failing",h>0&&h<=30);const f=Kn(e),d=e.ammo[e.weapon],g=e.reserve[e.weapon],_=e.reload>0&&f.reload>0,x=!f.melee&&!_&&d<=Math.ceil(f.mag*.2);yt(Ue.ammo,f.melee?"KX-3":d),yt(Ue.reserve,f.melee?"":g),ds(Ue.ammoPlate,"melee",!!f.melee),ds(Ue.ammoPlate,"low",x),ds(Ue.ammoPlate,"reloading",_),yt(Ue.ammoStateText,_?"Reloading":x?d+g===0?"No ammo":g===0?"Last rounds":d===0?"Empty":"Low ammo, press R":""),ls(Ue.reloadFill,"transform",`scaleX(${_?(1-e.reload/f.reload).toFixed(3):0})`),yt(Ue.slotName0,Kn(e,0).name.split(" ")[0]),yt(Ue.weaponName,f.name),yt(Ue.fireMode,f.melee?"Melee":(f.auto?"Auto ":f.scope?"Bolt ":f.pellets?"Pump ":"Semi ")+f.caliber);for(let m=0;m<3;m++)ds(Ue["slot"+m],"active",e.weapon===m);for(let m=0;m<2;m++)yt(Ue["slotAmmo"+m],e.ammo[m]+e.reserve[m]===0?"Empty":e.ammo[m])}function Z0({state:n,me:e,serverMe:t,killer:i,leader:s,selfId:r,telemetry:o,ping:a}){const c=Math.ceil(n.timer||0);if(yt(Ue.timer,String(Math.floor(c/60)).padStart(2,"0")+":"+String(c%60).padStart(2,"0")),ds(Ue.matchBar,"low",c<=30&&n.phase==="playing"),yt(Ue.modeSub,"First to "+(n.limit||30)),t&&(yt(Ue.myScore,t.kills),yt(Ue.leadScore,s?.kills??0),yt(Ue.leadLabel,s&&s.id!==r&&s.kills>0?s.name:"Leader"),ds(Ue.matchBar,"leading",s?.id===r&&s.kills>0)),yt(Ue.telemetryText,o),Gi("ping",a>150?"bad":a>80?"mid":"")&&(Ue.pingDot.className=lh.get("ping")),!e)return;La(Ue.spawnShield,!(e.protect>0&&e.hp>0&&n.phase==="playing"));const l=e.hp<=0;if(La(Ue.death,!l),!l)return;const h=Math.max(0,t?.respawn??0);yt(Ue.deathVerb,i.id?"Eliminated by":"You fell in"),yt(Ue.deathBy,i.name||""),yt(Ue.deathHow,i.id?(ci[i.weapon]?.name||"")+(i.part==="head"?", headshot":""):""),yt(Ue.deathTimer,"Respawn in "+Math.max(1,Math.ceil(h))),ls(Ue.deathFill,"transform",`scaleX(${Math.min(1,1-h/c2).toFixed(2)})`);const u=i.id&&n.players.find(f=>f.id===i.id);yt(Ue.spectating,u&&u.hp>0?"Watching "+u.name:"")}function K0(n,e,{selfId:t,hostIsSelf:i}){const s=e.map(r=>[r.id,r.name,r.kills,r.deaths,r.score,r.ping,r.connected].join()).join("|")+t;Gi(n,s)&&n.replaceChildren(...e.map((r,o)=>{const a=document.createElement("div");a.className="score-row"+(r.id===t?" self":"")+(r.hp<=0?" down":"");const c=r.bot?"Bot":r.connected===!1?"Lost":r.id===t&&i?"Host":String(r.ping||0);return a.append(...[o+1,r.name,r.kills,r.deaths,r.score,c].map(l=>Mi("",String(l)))),a}))}const O2=Object.freeze(Object.defineProperty({__proto__:null,WEAPON_TAGS:H0,chat:k2,clearHurt:Jh,elimination:hh,frame:j0,hit:ba,hurt:$0,killFeed:Y0,notice:N2,noticeText:q0,reset:X0,scoreRows:K0,setText:yt,slow:Z0},Symbol.toStringTag,{value:"Module"})),De=n=>document.getElementById(n),Ss=De("game");new URLSearchParams(location.search);let Mt;try{Mt=new E1({canvas:Ss,antialias:!0,powerPreference:"high-performance",stencil:!1})}catch(n){throw document.body.dataset.engine="error",De("engineLoading").textContent="The 3D engine could not start. Turn on hardware acceleration in your browser, then reload.",n}Mt.outputColorSpace=qt;Mt.toneMapping=od;Mt.toneMappingExposure=1.05;Mt.shadowMap.enabled=!0;Mt.shadowMap.type=rd;Mt.autoClear=!1;const Ot={sensitivity:1.6,fov:90,quality:"auto",sound:!0};try{Ot.sensitivity=_t(Number(localStorage.getItem("ob-sensitivity"))||1.6,.5,3),Ot.fov=_t(Number(localStorage.getItem("ob-fov"))||90,70,110),Ot.quality=localStorage.getItem("ob-quality")||"auto",Ot.primary=Hd(Number(localStorage.getItem("ob-primary"))),Ot.botLevel=localStorage.getItem("ob-bots")||"medium",Ot.sound=localStorage.getItem("ob-sound")!=="off",De("name").value=localStorage.getItem("ob-name")||"Strike One"}catch{}const Jn=new ka,Wt=new hn(74,1,.05,900);Wt.rotation.order="YXZ";Jn.add(Wt);const J0=cb(Jn,Ot.quality),ln=new Mb(Mt),Xt=new wb(Jn),wt=new Ab,Zt=new R2({scene:Jn,camera:Wt,renderer:Mt,world:J0,view:ln,reducedMotion:P2}),St=new L2({sound:wt,settings:Ot,onShot:n=>Zt.goTo(n),onScreen:n=>{n!=="results"&&Zt.clearPodium()},onWeapon:n=>Zt.setWeapon(n),onIntroSkip:()=>Zt.skipIntro()});Zt.onBank=(n,e)=>St.power(n,e);let Ii=Math.min(devicePixelRatio,Ot.quality==="high"?2:1.5);const Q0=(()=>{const n=new Lt(.7,.42,.45),e=new Lt(.72,.1,.47),t=new ai({color:"#3f5a37"}),i=new ai({color:"#e7c14a",emissive:"#6a5410"}),s=new Ze(new Fh(.55,.7,28).rotateX(-Math.PI/2),new Bn({color:"#ffd76a",transparent:!0,opacity:.55,depthWrite:!1}));return jl.map(r=>{const o=new nt,a=new Ze(n,t),c=new Ze(e,i);a.castShadow=!0,o.add(a,c);const l=s.clone();return l.position.y=-.33,o.add(l),o.position.set(r.x,r.y+.45,r.z),Jn.add(o),o})})(),ep=matchMedia("(prefers-reduced-motion: reduce)"),Ln=new y2,dn=new S2(l2);let bt,er,uh,Hi,Z,fh=[],eo=new R,ed=new R,lr=new R,tr=0,yn=0,vr=0,to=0,no=0,Yr=0;const Yn={x:0,v:0},Kc=14;let Rn=0,gt=!1,di=!1,Wi=!1,Za=!1,Qh=!1,Ka=!1,Ms=!1,Mr=!1;const An={fire:!1,jump:!1,reload:!1};let dh=0,ph=0,oa=jt.height-jt.eye,hr=0,Jc=0,eu=0,tu="",ms=null,tp=-1,np=null,td=10,Qc=0,el=0,aa=0,ur=60,mh=16,nd=performance.now(),io=null,yi={t:performance.now(),bytesIn:0,bytesOut:0,snapshots:0,inRate:0,outRate:0,snapRate:0};const Qt=new Set,Pn=new Map,nr=new Set,xh=new R,F2=new R,Ja=()=>performance.now()/1e3,Ua=()=>dn.renderTime(Ja());function Qa(){Xt.clear(),bt={phase:"menu",players:[],events:[],pickups:0},er="menu",uh=null,Hi=Z=null,Ln.reset(),dn.reset(),fh=[],tr=0,Rn=0,to=no=Yr=hr=0,Yn.x=Yn.v=0,lr.set(0,0,0),nr.clear(),eu=0,tu="",ms=null,Ka=!1;for(const n of Pn.values())Jn.remove(n.root),n.dispose();Pn.clear(),X0(),De("netBanner").hidden=!0}Qa();const{notice:qi,chat:ps,elimination:z2}=O2,nu=()=>[...bt.players].sort((n,e)=>e.kills-n.kills||n.deaths-e.deaths||e.score-n.score),ip=n=>K0(n,nu(),{selfId:be.id,hostIsSelf:be.isHost}),be=new g2({onState:B2,onEvents:(n,e)=>{if(dn.sid!==null&&e===dn.sid)for(const t of n)sp(t)},onStatus:n=>{De("networkStatus").textContent=n},onChat:(n,e)=>ps(n,e),onConnection:gh,onReady:()=>Er()});be.primary=Ot.primary||0;St.onEquip=n=>{be.setPrimary(n),gt&&Z&&Z.primary!==n&&qi(ci[n].name.split(" ")[0]+" ready on your next respawn",3)};function gh(n,e){if(De("netBanner").hidden=n!==ot.RECONNECTING||!gt,St.busy(n===ot.CONNECTING&&!be.isHost),n===ot.RECONNECTING&&ps("","Connection lost. Reconnecting…",!0),n===ot.CONNECTED&&gh.previous===ot.RECONNECTING&&ps("","Reconnected.",!0),n===ot.DISCONNECTED||n===ot.ERROR){const t=io?.host;if(ap(t?"main":"join"),t){const[i,s]=G0(e);De("menuHint").textContent=i+". "+s}else io?.code&&St.setCode(io.code),St.fault(e||"Disconnected")}gh.previous=n,Er()}function Er(){const n=!!be.code&&(be.conn===ot.CONNECTED||be.conn===ot.RECONNECTING||be.conn===ot.CONNECTING&&be.isHost);if(De("name").disabled=!!be.code,!n)return;const e=bt.phase==="countdown"||bt.phase==="playing";St.lobby({code:be.code,players:bt.players,selfId:be.id,hostId:be.isHost?be.id:bt.players[0]?.id,isHost:be.isHost,ready:be.ready,live:e,canStart:be.isHost&&!e,connecting:be.conn===ot.CONNECTING}),!gt&&(St.current==="main"||St.current==="join")&&St.show("lobby")}function B2(n){if(!dn.push(n,Ja()))return;bt=n;const e=n.sid+":"+n.round;e!==uh&&(Xt.clear(),uh=e,Ln.pending=[],Ln.me=Z=null);for(const t of n.events||[])sp(t);Hi=bt.players.find(t=>t.id===be.id)||null,Hi?V2(Hi):Ln.me=Z=null;for(const t of n.players){if(t.id===be.id||Pn.has(t.id))continue;const i=Jd(t.color);i.root.position.set(t.x,t.y,t.z),Jn.add(i.root),Pn.set(t.id,i)}for(const[t,i]of Pn)n.players.some(s=>s.id===t)||(Jn.remove(i.root),i.dispose(),Pn.delete(t));if(Q0.forEach((t,i)=>{t.visible=(n.pickups||0)>>i&1}),n.phase==="countdown"||n.phase==="playing")if(gt||W2(),n.phase==="countdown"){const t=Math.max(1,Math.ceil(n.countdown));q0()!==String(t)&&(qi(String(t),.9,!0),wt.beep(!1))}else er==="countdown"&&(qi("GO",.9,!0),wt.beep(!0));n.phase==="ended"&&er!=="ended"&&X2(),n.phase==="lobby"&&er!=="lobby"&&er!=="menu"&&op(),(n.phase==="lobby"||!gt)&&Er(),er=n.phase}function V2(n){const e=Z?{x:Z.x,y:Z.y,z:Z.z}:null,t=Ln.reconcile(n,bt.phase==="playing",performance.now());Z=Ln.me,t.viewReset?(lr.set(0,0,0),eo.set(Z.x,Z.y,Z.z),Z.hp>0&&(yn=Z.yaw,vr=Z.pitch)):t.error&&e&&(t.snapped?(lr.set(0,0,0),eo.set(Z.x,Z.y,Z.z)):(lr.add(xh.set(t.error.x,t.error.y,t.error.z)),eo.sub(xh))),Z.yaw=yn,Z.pitch=vr}function sp(n){if(nr.has(n.eventId))return;nr.add(n.eventId),nr.size>3e3&&nr.delete(nr.values().next().value);const e=performance.now()/1e3;switch(n.type){case"shot":{if(Number.isFinite(n.t)&&dn.hostNow(Ja())-n.t>.45)break;const t=new R(n.point.x,n.point.y,n.point.z);if(n.id===be.id){n.hit&&(ba(n.part==="head"?"head":"hit",n.part==="head"?200:140),wt.hit(n.part==="head"),Pn.get(n.hit)?.hit(),Xt.blood(t,new R(n.point.x-n.o.x,n.point.y-n.o.y,n.point.z-n.o.z).normalize(),n.part==="head"));break}const i=Pn.get(n.id);let s=new R(n.o.x,n.o.y-.2,n.o.z);i&&(i.flashAt=e,i.root.updateMatrixWorld(!0),s=new R(.06,1.33,-.95).applyMatrix4(i.root.matrixWorld),Xt.muzzle(s));for(const r of n.pellets||[n.point])Xt.tracer(s,new R(r.x,r.y,r.z),220);if(n.pellets)for(const r of n.pellets)r.body||Xt.impact(new R(r.x,r.y,r.z),r.n);if(n.hit?(Xt.blood(t,t.clone().sub(s).normalize(),n.part==="head"),Pn.get(n.hit)?.hit()):n.pellets||Xt.impact(t,n.n),Z){const r=Math.hypot(n.o.x-Z.x,n.o.z-Z.z),o=Math.atan2(n.o.x-Z.x,n.o.z-Z.z)-yn;r<90&&wt.shot(n.w,Math.max(1,r),Math.sin(o)*.8)}break}case"melee":if(n.id===be.id&&n.hit&&(ba(n.part==="head"?"head":"hit",180),wt.hit(n.part==="head")),n.hit&&Pn.get(n.hit)?.hit(),n.id!==be.id&&Z){const t=bt.players.find(i=>i.id===n.id);t&&Math.hypot(t.x-Z.x,t.z-Z.z)<10&&wt.swing()}break;case"damage":if(n.id===be.id){const t=n.from&&Z?Math.sin(Math.atan2(n.from.x-Z.x,n.from.z-Z.z)-yn):0;$0(n.from,n.by),ep.matches||(Yn.v=_t(Yn.v+t*1.3,-2,2)),wt.hurt(t*.7)}break;case"kill":{Y0(n,be.id);const t=Pn.get(n.id);t&&Xt.death(t.root.position,t.color),n.by===be.id&&n.id!==be.id&&(z2(n.name,n.part==="head"),wt.kill(n.streak),ba("kill",280),n.streak>=3&&qi(["","","","TRIPLE KILL","RAMPAGE","UNSTOPPABLE"][Math.min(n.streak,5)]||"UNSTOPPABLE",1.6)),n.id===be.id&&(eu=performance.now(),tu=n.by?n.killer:"The Foundry",ms=n.by,tp=n.w,np=n.part,wt.death());break}case"respawn":Xt.respawn({x:n.x,y:n.y,z:n.z}),n.id===be.id&&(hr=.05,ms=null,Jh());break;case"pickup":n.id===be.id&&(qi("Ammo resupplied",1.2),wt.pickup());break;case"reload":if(n.id!==be.id&&Z){const t=bt.players.find(i=>i.id===n.id);t&&Math.hypot(t.x-Z.x,t.z-Z.z)<12&&wt.reload(n.w)}break;case"join":ps("",n.name+" joined",!0);break;case"leave":ps("",n.name+" left",!0);break;case"dropped":ps("",n.name+" lost connection",!0);break;case"reconnect":ps("",n.name+" reconnected",!0);break}}function rp(){return gt&&!di&&De("chatInput").hidden&&(Wi||Za||Qh)&&Z&&Z.hp>0&&bt.phase==="playing"}const id=(n,e)=>!Kn(n,e).melee&&n.ammo[e]+n.reserve[e]===0;function G2(){const n=rp();yn=Math.atan2(Math.sin(yn),Math.cos(yn)),n&&(Ms||An.fire)&&Z&&id(Z,Rn)&&Z.reload<=0&&(Rn=Rn===0&&!id(Z,1)?1:2,qi(Rn===1?Kn(Z,0).name.split(" ")[0]+" empty, sidearm out":"Out of ammo, knife out",1.2));const e={seq:Ln.nextSeq(performance.now()),w:n&&Qt.has("KeyW"),s:n&&Qt.has("KeyS"),a:n&&Qt.has("KeyA"),d:n&&Qt.has("KeyD"),jump:n&&(Qt.has("Space")||An.jump),sprint:n&&(Qt.has("ShiftLeft")||Qt.has("ShiftRight")),crouch:n&&(Qt.has("ControlLeft")||Qt.has("ControlRight")||Qt.has("KeyC")),reload:n&&(Qt.has("KeyR")||An.reload),fire:n&&(Ms||An.fire),aim:n&&Mr,slot:Rn,yaw:Hf(yn),pitch:Hf(_t(vr,-1.5,1.5)),viewTime:Math.round(Ua()*1e3)/1e3};return An.fire=An.jump=An.reload=!1,e}function H2(){return bt.phase==="playing"?!0:bt.phase!=="countdown"||!Number.isFinite(bt.t)?!1:dn.hostNow(Ja())+(Hi?.ping||0)/1e3>=bt.t+bt.countdown}function ec(){Qt.clear(),Ms=Mr=Za=!1,An.fire=An.jump=An.reload=!1,document.body.classList.remove("playing"),document.pointerLockElement===Ss&&document.exitPointerLock()}async function Es(){wt.ensure(),di=!1,gt&&St.show(null),document.body.classList.add("playing");try{await Ss.requestPointerLock({unadjustedMovement:!0})}catch{try{await Ss.requestPointerLock()}catch{qi("Click the arena to lock your mouse",3)}}}function tc(n=!1){gt&&(di=!0,ec(),De("pauseTitle").textContent=n?"MATCH LIVE":"PAUSED",De("pauseText").textContent=n?"Lock your mouse to drop in.":"The match keeps running while you are here.",De("resumeBtn").lastElementChild.textContent=n?"DROP IN":"RESUME",De("scoreOverlay").hidden=!0,St.current!=="pause"&&!(["settings","loadout"].includes(St.current)&&St.back==="pause")&&St.show("pause"))}function W2(){gt=!0,Ka=!1,Zt.setMatch(!0),Wt.fov=_h(Ot.fov),De("hud").hidden=!1,St.show(null),Wi||tc(!0)}function X2(){ec(),gt=!1,di=!1,De("hud").hidden=!0,De("scoreOverlay").hidden=!0,Zt.setMatch(!1);const n=nu(),e=n.slice(0,3),t=!!be.code;De("winner").textContent=e[0]?e[0].id===be.id?"YOU WIN":e[0].name+" wins":"MATCH OVER",ip(De("resultRows")),De("restartBtn").hidden=!be.isHost,De("restartHint").hidden=be.isHost,De("lobbyBtn").hidden=!t,De("resultExit").textContent=t?"LEAVE ROOM":"MAIN MENU",St.show("results"),Zt.showPodium(e),De("podium").replaceChildren(...e.map((i,s)=>{const r=document.createElement("div"),o=document.createElement("i"),a=document.createElement("b"),c=document.createElement("span");return o.textContent=s+1,a.textContent=i.name,c.textContent=i.kills+(i.kills===1?" kill":" kills"),r.className="place p"+(s+1)+(i.id===be.id?" self":""),r.append(o,a,c),r}))}function op(){ec(),gt=!1,di=!1,Ka=!0,De("hud").hidden=!0,Zt.setMatch(!1),Er(),St.show("lobby")}function ap(n="main"){gt=!1,di=!1,ec(),Qa(),De("hud").hidden=!0,Zt.setMatch(!1),St.show(n)}function iu(){be.cleanup(),ap(),Er()}const cp=()=>(De("name").value||"Strike One").trim().slice(0,18)||"Strike One";async function lp(n,e){io={host:n,code:e},Qa(),wt.ensure();try{await be.open(n,e,cp()),Er()}catch(t){De("networkStatus").textContent=t.message}}St.onSolo=n=>{io=null,Qa(),be.practice(cp(),n),Es()};De("hostBtn").onclick=()=>lp(!0,"");De("joinForm").onsubmit=n=>{if(n.preventDefault(),be.conn===ot.CONNECTING)return;const e=De("roomCode").value;if(!/^[A-Z2-9]{6}$/.test(e)){St.fault("six-character"),De("roomCode").focus();return}lp(!1,e)};De("startBtn").onclick=()=>{be.start(),Es()};De("readyBtn").onclick=()=>be.setReady(!be.ready.has(be.id));De("restartBtn").onclick=()=>{be.start(),Es()};De("lobbyBtn").onclick=()=>{be.isHost?be.returnToLobby():op()};De("resumeBtn").onclick=Es;De("exitBtn").onclick=iu;De("resultExit").onclick=iu;De("leaveBtn").onclick=iu;De("copyCode").onclick=async()=>{let n="COPIED";try{await navigator.clipboard.writeText(be.code)}catch{getSelection().selectAllChildren(De("codeDisplay")),n="PRESS CTRL+C"}De("copyCode").textContent=n,setTimeout(()=>{De("copyCode").textContent="COPY CODE"},1500)};De("fullscreenBtn").onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{});St.onQuality=()=>{Ii=Ot.quality==="low"?1:Math.min(devicePixelRatio,Ot.quality==="high"?2:1.5),Mt.shadowMap.enabled=Ot.quality!=="low",J0.setShadows(Ot.quality!=="low"),Jn.traverse(n=>{n.material&&(n.material.needsUpdate=!0)}),Mo()};document.addEventListener("pointerlockchange",()=>{const n=Wi;Wi=document.pointerLockElement===Ss,n&&!Wi&&gt&&De("chatInput").hidden&&tc()});document.addEventListener("pointerlockerror",()=>qi("This browser blocked mouse lock",3));document.addEventListener("mousemove",n=>{if(!gt||di||!De("chatInput").hidden||!Wi&&!Za)return;const e=_t(n.movementX||0,-400,400),t=_t(n.movementY||0,-400,400),i=Z?.aiming?Kn(Z).adsSens:1,s=.00165*Ot.sensitivity*i*(Ot.fov/90);yn-=e*s,vr=_t(vr-t*s,-1.5,1.5),dh+=e,ph+=t});Ss.addEventListener("mousedown",n=>{if(!(!gt||di)){if(!Wi){Es();return}n.button===0&&(Ms=!0,An.fire=!0),n.button===2&&(Mr=!0)}});document.addEventListener("mouseup",n=>{Za=!1,n.button===0&&(Ms=!1),n.button===2&&(Mr=!1)});Ss.addEventListener("contextmenu",n=>n.preventDefault());document.addEventListener("wheel",n=>{rp()&&(Rn=(Rn+(n.deltaY>0?1:2))%3)},{passive:!0});document.addEventListener("keydown",n=>{if(n.target.matches("input")){n.target===De("chatInput")&&(n.code==="Enter"&&(be.chat(n.target.value),n.target.value="",n.target.hidden=!0,Es()),n.code==="Escape"&&(n.target.hidden=!0,Es()));return}if(n.code==="F3"&&(n.preventDefault(),De("netStats").hidden=!De("netStats").hidden),!(!gt||di)){if(n.code==="Enter"){Qt.clear(),Ms=Mr=!1,De("chatInput").hidden=!1,document.exitPointerLock?.(),De("chatInput").focus();return}if(["Tab","Space","ControlLeft","ControlRight","KeyW","KeyS","KeyA","KeyD"].includes(n.code)&&n.preventDefault(),n.code==="Tab"&&(De("scoreOverlay").hidden=!1,hp()),n.code==="Escape"){n.preventDefault(),tc();return}n.code==="KeyR"&&(An.reload=!0),n.code==="Space"&&(An.jump=!0),n.code==="Digit1"&&(Rn=0),n.code==="Digit2"&&(Rn=1),n.code==="Digit3"&&(Rn=2),n.code==="KeyQ"&&(Rn=Rn===0?1:0),Qt.add(n.code)}});document.addEventListener("keyup",n=>{Qt.delete(n.code),n.code==="Tab"&&(De("scoreOverlay").hidden=!0)});window.addEventListener("blur",()=>{Qt.clear(),Ms=Mr=!1,gt&&!Qh&&tc()});window.addEventListener("beforeunload",n=>{gt&&(n.preventDefault(),n.returnValue="")});window.addEventListener("pagehide",()=>be.cleanup());document.addEventListener("fullscreenchange",()=>{document.fullscreenElement?navigator.keyboard?.lock?.(["KeyW","KeyA","KeyS","KeyD","ControlLeft","ControlRight","Space","Tab"]).catch(()=>{}):navigator.keyboard?.unlock?.()});function Mo(){Mt.setPixelRatio(Ii),Mt.setSize(innerWidth,innerHeight),Wt.aspect=ln.camera.aspect=innerWidth/innerHeight,Wt.updateProjectionMatrix(),ln.camera.updateProjectionMatrix()}window.addEventListener("resize",Mo);Mo();const _h=n=>$t.radToDeg(2*Math.atan(Math.tan($t.degToRad(n)/2)*.75));function q2(n){if(n.melee){ln.fire(),wt.swing();return}const e=Kn(Z);ln.fire(),wt.shot(Ha(Z)),to+=(e.pellets||e.scope?.05:.02)*(Z.aiming?.5:1),no+=(Math.random()-.5)*.006;const t=[];for(const s of bt.players)if(s.id!==be.id&&s.hp>0&&s.connected!==!1){const r=dn.sample(s.id,Ua());r&&t.push(r)}const i=ln.muzzleWorld(Wt);for(const s of n.dirs){const r=B1(n.origin,s,e.range),o=G1(n.origin,s,r.t,t),a=o.target?o.t:r.t,c=new R(n.origin.x+s.x*a,n.origin.y+s.y*a,n.origin.z+s.z*a);Xt.tracer(i,c,300),!o.target&&a<e.range-.5&&Xt.impact(c,r.normal)}Xt.muzzle(i,!0)}function $2(n){n&&(n.fired&&q2(n),n.empty&&wt.dry(),n.reloadStart&&wt.reload(Ha(Z)),n.swapped&&wt.swap(),n.jumped&&(wt.jump(),ln.jump()),n.landed&&(wt.land(n.impact),ln.land(n.impact),hr=Math.min(.12,n.impact*.008)),n.slid&&wt.slide())}function hp(){ip(De("scoreRows")),yt(De("scoreMeta"),(be.code?"Room "+be.code:"Solo training")+", "+bt.players.length+(be.code?" of 12":" players"))}function Y2(){const n=be.isHost?0:Hi?.ping||0;if(Z0({state:bt,me:Z,serverMe:Hi,ping:n,leader:nu()[0],selfId:be.id,killer:{id:ms,name:tu,weapon:tp,part:np},telemetry:ur+" fps, "+(be.isHost?be.code?"host":"local":n+" ms")}),De("scoreOverlay").hidden||hp(),!De("netStats").hidden){const e=performance.now(),t=be.metrics,i=Ln.stats;if(e-yi.t>1e3){const s=(e-yi.t)/1e3;Object.assign(yi,{inRate:(t.bytesIn-yi.bytesIn)/s,outRate:(t.bytesOut-yi.bytesOut)/s,snapRate:(t.snapshots-yi.snapshots)/s,t:e,bytesIn:t.bytesIn,bytesOut:t.bytesOut,snapshots:t.snapshots})}De("netStats").textContent=[`fps ${ur}  frame ${mh.toFixed(1)} ms  conn ${be.conn}`,`ping ${n} ms  ack delay ${i.ackDelayMs.toFixed(0)} ms  pending ${Ln.pending.length}`,`correction last ${(i.lastError*100).toFixed(1)} cm  max ${(i.maxError*100).toFixed(1)} cm  avg ${(i.samples?i.sumError/i.samples*100:0).toFixed(2)} cm  snaps ${i.snaps}`,`snapshots in ${dn.stats.accepted}  stale ${dn.stats.rejectedStale}  foreign ${dn.stats.rejectedSession}`,be.isHost?`host tick ${t.tickMs.toFixed(3)} ms (max ${t.tickMaxMs.toFixed(2)})  snapshot ${t.snapshotBytes} B  ${yi.snapRate.toFixed(0)}/s`:`state channel ${t.stateChannel?"unreliable":"reliable fallback"}`,`net out ${(yi.outRate/1024).toFixed(1)} KB/s  in ${(yi.inRate/1024).toFixed(1)} KB/s  dropped ${t.dropped}  rejected ${t.rejected}`,`gpu geo ${Mt.info.memory.geometries}  tex ${Mt.info.memory.textures}  calls ${Mt.info.render.calls}`].join(`
`)}}const tl=new R;function j2(){St.current==="results"&&[...De("podium").children].forEach((n,e)=>{Zt.podiumPoint(e,tl)&&(n.style.transform=`translate(${Math.round(tl.x*innerWidth)}px, ${Math.round(tl.y*innerHeight)}px) translate(-50%, -100%)`)})}function up(n){requestAnimationFrame(up);const e=Math.max(0,(n-nd)/1e3),t=Math.min(.05,e);nd=n;const i=n/1e3;Xt.update(e),tr+=Math.min(.25,e);let s=0;for(;tr>=ar&&s<15;){if(tr-=ar,s++,!gt||!Z)continue;eo.set(Z.x,Z.y,Z.z);const h=G2();$2(Ln.step(h,H2())),fh.push(h)}s===15&&(tr=0),be.sendCommands(fh.splice(0),Ln.pending),to=$t.damp(to,0,18,t),no=$t.damp(no,0,14,t);const r=Yn.v+Kc*Yn.x,o=Math.exp(-Kc*t);if(Yn.x=(Yn.x+r*t)*o,Yn.v=(Yn.v-Kc*r*t)*o,hr=$t.damp(hr,0,9,t),lr.multiplyScalar(Math.exp(-14*t)),gt&&Z){Z.yaw=yn;const h=tr/ar;ed.set(Z.x,Z.y,Z.z);const u=xh.lerpVectors(eo,ed,h).add(lr);oa=$t.damp(oa,Z.height-jt.eye,16,t);const f=Math.hypot(Z.vx,Z.vz);Z.ground&&Z.hp>0&&Z.slide<=0&&(Jc+=f*t,Jc>(Z.sprinting?2.6:2.2)&&(Jc=0,Z.crouched||wt.step(Math.min(1.2,f/8))));const d=Z.hp<=0,g=d?performance.now()-eu:0,_=d?Math.min(1,g/600):0;Yr=$t.damp(Yr,(Z.slide>0?.06:0)+(ep.matches?0:_*.5),8,t);const x=d&&ms&&ms!==be.id?bt.players.find(C=>C.id===ms):null;if(x&&x.hp>0&&g>900){const C=dn.sample(x.id,Ua())||x,E=F2.set(C.x+Math.sin(C.yaw)*3.4,C.y+2.6,C.z+Math.cos(C.yaw)*3.4);Wt.position.lerp(E,1-Math.exp(-5*t)),Wt.lookAt(C.x,C.y+1.3,C.z),Yr=0}else Wt.position.set(u.x,u.y+oa-hr-_*(oa-.35),u.z),Wt.rotation.set(_t(vr+(Z.recoil||0)+to,-1.55,1.55),yn+(Z.recoilYaw||0)+no,Yr+Yn.x);const m=Z.aiming?Kn(Z).adsZoom:1,M=_h(Ot.fov)/m+(Z.sprinting?3:0)+(Z.slide>0?5:0);Wt.fov=$t.damp(Wt.fov,M,14,t),Wt.updateProjectionMatrix(),ln.setWeapon(Ha(Z));const p=Z.vx*Math.cos(yn)-Z.vz*Math.sin(yn),v=Kn(Z);ln.update(t,{speed:f,ground:Z.ground,sprinting:Z.sprinting,aiming:Z.aiming,crouched:Z.crouched,swap:Z.swap,dead:d,lookDX:dh,lookDY:ph,strafe:p,reloadT:Z.reload>0&&v.reload?1-Z.reload/v.reload:-1}),dh=ph=0,td=6+jd(Z)*520+(Z.cooldown>0?3:0)}else Zt.playerFov=_h(Ot.fov),Zt.update(t,i);const a=Ua();for(const h of bt.players){const u=Pn.get(h.id);if(!u)continue;const f=dn.sampleSmoothed(h.id,a)||h;u.update(f,t,i,Wt.position),(f.connected===!1||St.current==="results")&&(u.root.visible=!1)}for(const h of Q0)h.visible&&(h.rotation.y=i*1.2,h.children[0].position.y=h.children[1].position.y=Math.sin(i*2.4)*.05);Mt.clear(),Mt.render(Jn,Wt);const c=St.current==="loadout",l=!!(gt&&Z&&ln.scoped&&Z.hp>0);gt&&Z&&ln.lowered<.98&&!l&&!c&&(Mt.clearDepth(),Mt.render(ln.scene,ln.camera)),c&&Zt.renderArmory(t),gt||j2(),j0({now:performance.now(),me:Z,yaw:yn,gap:td,aim:ln.aim,playing:gt,scoped:l}),Qc+=t,Qc>.1&&gt&&(Y2(),Qc=0),el++,aa+=e,mh=mh*.9+e*1e3*.1,aa>1&&(ur=Math.round(el/aa),Ot.quality==="auto"&&gt&&(ur<50&&Ii>.75?(Ii=Math.max(.75,Ii-.15),Mo()):ur>58&&Ii<Math.min(devicePixelRatio,1.5)&&(Ii=Math.min(Math.min(devicePixelRatio,1.5),Ii+.05),Mo())),el=0,aa=0)}St.show("main",{focus:!1});Zt.update(0,0);Mt.clear();Mt.render(Jn,Wt);De("engineLoading").hidden=!0;document.body.dataset.engine="ready";requestAnimationFrame(up);Zt.prewarmMatch();Zt.startIntro();window.blackoutDiagnostics=()=>({renderer:{...Mt.info.render},memory:{...Mt.info.memory},programs:Mt.info.programs?.length,phase:bt.phase,room:be.code,isHost:be.isHost,fps:ur,locked:Wi,effects:{tracers:Xt.t.filter(n=>n.life>0).length,emitted:Xt.tracerCount,max:Xt.maxT},conn:be.conn,sid:dn.sid,round:bt.round,soldiers:Pn.size,me:Z&&{x:Z.x,y:Z.y,z:Z.z,hp:Z.hp,ammo:Z.ammo,reserve:Z.reserve,weapon:Z.weapon,primary:Z.primary,ground:Z.ground,aiming:Z.aiming,kills:Hi?.kills,height:Z.height,slide:Z.slide,protect:Z.protect},pending:Ln.pending.length,prediction:{...Ln.stats},interpolation:{...dn.stats},net:{...be.metrics},paused:di,playing:gt,chatHidden:De("chatInput").hidden,qaControl:Qh,inLobbyView:Ka,players:bt.players.map(n=>({id:n.id,name:n.name,x:n.x,y:n.y,z:n.z,hp:n.hp,kills:n.kills,deaths:n.deaths,connected:n.connected}))});
