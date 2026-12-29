/* empty css             */function lp(i,e){for(var t=0;t<e.length;t++){const n=e[t];if(typeof n!="string"&&!Array.isArray(n)){for(const s in n)if(s!=="default"&&!(s in i)){const r=Object.getOwnPropertyDescriptor(n,s);r&&Object.defineProperty(i,s,r.get?r:{enumerable:!0,get:()=>n[s]})}}}return Object.freeze(Object.defineProperty(i,Symbol.toStringTag,{value:"Module"}))}(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const oh="181",hp=0,Jh=1,up=2,Wf=1,Xf=2,xi=3,Vi=0,en=1,Jn=2,yi=0,Qs=1,ti=2,Qh=3,eu=4,fp=5,ss=100,dp=101,pp=102,mp=103,xp=104,gp=200,_p=201,vp=202,yp=203,Gc=204,Hc=205,bp=206,Sp=207,Mp=208,Ep=209,Tp=210,Cp=211,wp=212,Ap=213,Rp=214,Wc=0,Xc=1,qc=2,or=3,$c=4,Yc=5,jc=6,Zc=7,ah=0,Pp=1,Dp=2,Ni=0,Lp=1,Ip=2,Up=3,Np=4,Fp=5,Op=6,qf=7,$f=300,ar=301,cr=302,Kc=303,Jc=304,wa=306,Jr=1e3,_i=1001,Qc=1002,Dn=1003,kp=1004,yo=1005,On=1006,Xa=1007,Di=1008,si=1009,Yf=1010,jf=1011,Qr=1012,ch=1013,hs=1014,Qn=1015,pr=1016,lh=1017,hh=1018,eo=1020,Zf=35902,Kf=35899,Jf=1021,Qf=1022,$n=1023,to=1026,no=1027,uh=1028,fh=1029,dh=1030,ph=1031,mh=1033,na=33776,ia=33777,sa=33778,ra=33779,el=35840,tl=35841,nl=35842,il=35843,sl=36196,rl=37492,ol=37496,al=37808,cl=37809,ll=37810,hl=37811,ul=37812,fl=37813,dl=37814,pl=37815,ml=37816,xl=37817,gl=37818,_l=37819,vl=37820,yl=37821,bl=36492,Sl=36494,Ml=36495,El=36283,Tl=36284,Cl=36285,wl=36286,Bp=3200,zp=3201,xh=0,Vp=1,Pi="",Wt="srgb",lr="srgb-linear",xa="linear",ft="srgb",Ss=7680,tu=519,Gp=512,Hp=513,Wp=514,ed=515,Xp=516,qp=517,$p=518,Yp=519,Al=35044,qa=35048,nu="300 es",ei=2e3,ga=2001;function td(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function _a(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function jp(){const i=_a("canvas");return i.style.display="block",i}const iu={};function va(...i){const e="THREE."+i.shift();console.log(e,...i)}function Ye(...i){const e="THREE."+i.shift();console.warn(e,...i)}function Ct(...i){const e="THREE."+i.shift();console.error(e,...i)}function io(...i){const e=i.join(" ");e in iu||(iu[e]=!0,Ye(...i))}function Zp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}class mr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const Yt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let su=1234567;const Hr=Math.PI/180,so=180/Math.PI;function ni(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Yt[i&255]+Yt[i>>8&255]+Yt[i>>16&255]+Yt[i>>24&255]+"-"+Yt[e&255]+Yt[e>>8&255]+"-"+Yt[e>>16&15|64]+Yt[e>>24&255]+"-"+Yt[t&63|128]+Yt[t>>8&255]+"-"+Yt[t>>16&255]+Yt[t>>24&255]+Yt[n&255]+Yt[n>>8&255]+Yt[n>>16&255]+Yt[n>>24&255]).toLowerCase()}function Qe(i,e,t){return Math.max(e,Math.min(t,i))}function gh(i,e){return(i%e+e)%e}function Kp(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Jp(i,e,t){return i!==e?(t-i)/(e-i):0}function Wr(i,e,t){return(1-t)*i+t*e}function Qp(i,e,t,n){return Wr(i,e,1-Math.exp(-t*n))}function em(i,e=1){return e-Math.abs(gh(i,e*2)-e)}function tm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function nm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function im(i,e){return i+Math.floor(Math.random()*(e-i+1))}function sm(i,e){return i+Math.random()*(e-i)}function rm(i){return i*(.5-Math.random())}function om(i){i!==void 0&&(su=i);let e=su+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function am(i){return i*Hr}function cm(i){return i*so}function lm(i){return(i&i-1)===0&&i!==0}function hm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function um(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function fm(i,e,t,n,s){const r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,c*u,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*d,a*h,a*l);break;default:Ye("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function qn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function lt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Xt={DEG2RAD:Hr,RAD2DEG:so,generateUUID:ni,clamp:Qe,euclideanModulo:gh,mapLinear:Kp,inverseLerp:Jp,lerp:Wr,damp:Qp,pingpong:em,smoothstep:tm,smootherstep:nm,randInt:im,randFloat:sm,randFloatSpread:rm,seededRandom:om,degToRad:am,radToDeg:cm,isPowerOfTwo:lm,ceilPowerOfTwo:hm,floorPowerOfTwo:um,setQuaternionFromProperEuler:fm,normalize:lt,denormalize:qn};class ce{constructor(e=0,t=0){ce.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ri{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],_=r[o+3];if(a<=0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a>=1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=_;return}if(u!==_||c!==f||l!==d||h!==g){let m=c*f+l*d+h*g+u*_;m<0&&(f=-f,d=-d,g=-g,_=-_,m=-m);let p=1-a;if(m<.9995){const x=Math.acos(m),v=Math.sin(x);p=Math.sin(p*x)/v,a=Math.sin(a*x)/v,c=c*p+f*a,l=l*p+d*a,h=h*p+g*a,u=u*p+_*a}else{c=c*p+f*a,l=l*p+d*a,h=h*p+g*a,u=u*p+_*a;const x=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=x,l*=x,h*=x,u*=x}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+h*u+c*d-l*f,e[t+1]=c*g+h*f+l*u-a*d,e[t+2]=l*g+h*d+a*f-c*u,e[t+3]=h*g-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:Ye("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){const l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class R{constructor(e=0,t=0,n=0){R.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ru.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ru.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return $a.copy(this).projectOnVector(e),this.sub($a)}reflect(e){return this.sub($a.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const $a=new R,ru=new ri;class Ke{constructor(e,t,n,s,r,o,a,c,l){Ke.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){const h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],_=s[0],m=s[3],p=s[6],x=s[1],v=s[4],S=s[7],A=s[2],T=s[5],P=s[8];return r[0]=o*_+a*x+c*A,r[3]=o*m+a*v+c*T,r[6]=o*p+a*S+c*P,r[1]=l*_+h*x+u*A,r[4]=l*m+h*v+u*T,r[7]=l*p+h*S+u*P,r[2]=f*_+d*x+g*A,r[5]=f*m+d*v+g*T,r[8]=f*p+d*S+g*P,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,g=t*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=u*_,e[1]=(s*l-h*n)*_,e[2]=(a*n-s*o)*_,e[3]=f*_,e[4]=(h*t-s*c)*_,e[5]=(s*r-a*t)*_,e[6]=d*_,e[7]=(n*c-l*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ya.makeScale(e,t)),this}rotate(e){return this.premultiply(Ya.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ya.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ya=new Ke,ou=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),au=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function dm(){const i={enabled:!0,workingColorSpace:lr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ft&&(s.r=bi(s.r),s.g=bi(s.g),s.b=bi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ft&&(s.r=er(s.r),s.g=er(s.g),s.b=er(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Pi?xa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return io("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return io("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[lr]:{primaries:e,whitePoint:n,transfer:xa,toXYZ:ou,fromXYZ:au,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Wt},outputColorSpaceConfig:{drawingBufferColorSpace:Wt}},[Wt]:{primaries:e,whitePoint:n,transfer:ft,toXYZ:ou,fromXYZ:au,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Wt}}}),i}const at=dm();function bi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function er(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ms;class pm{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ms===void 0&&(Ms=_a("canvas")),Ms.width=e.width,Ms.height=e.height;const s=Ms.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ms}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=_a("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=bi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(bi(t[n]/255)*255):t[n]=bi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let mm=0;class _h{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=ni(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ja(s[o].image)):r.push(ja(s[o]))}else r=ja(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function ja(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?pm.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ye("Texture: Unable to serialize Texture."),{})}let xm=0;const Za=new R;class tn extends mr{constructor(e=tn.DEFAULT_IMAGE,t=tn.DEFAULT_MAPPING,n=_i,s=_i,r=On,o=Di,a=$n,c=si,l=tn.DEFAULT_ANISOTROPY,h=Pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=ni(),this.name="",this.source=new _h(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Za).x}get height(){return this.source.getSize(Za).y}get depth(){return this.source.getSize(Za).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Ye(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ye(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$f)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Jr:e.x=e.x-Math.floor(e.x);break;case _i:e.x=e.x<0?0:1;break;case Qc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Jr:e.y=e.y-Math.floor(e.y);break;case _i:e.y=e.y<0?0:1;break;case Qc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=$f;tn.DEFAULT_ANISOTROPY=1;class dt{constructor(e=0,t=0,n=0,s=1){dt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const v=(l+1)/2,S=(d+1)/2,A=(p+1)/2,T=(h+f)/4,P=(u+_)/4,U=(g+m)/4;return v>S&&v>A?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=T/n,r=P/n):S>A?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=T/s,r=U/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=P/r,s=U/r),this.set(n,s,r,t),this}let x=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(u-_)/x,this.z=(f-h)/x,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class gm extends mr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:On,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t);const s={width:e,height:t,depth:n.depth},r=new tn(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:On,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new _h(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class us extends gm{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class nd extends tn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class _m extends tn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Gi{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Bn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Bn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Bn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Bn):Bn.fromBufferAttribute(r,o),Bn.applyMatrix4(e.matrixWorld),this.expandByPoint(Bn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),bo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),bo.copy(n.boundingBox)),bo.applyMatrix4(e.matrixWorld),this.union(bo)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Bn),Bn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(br),So.subVectors(this.max,br),Es.subVectors(e.a,br),Ts.subVectors(e.b,br),Cs.subVectors(e.c,br),Si.subVectors(Ts,Es),Mi.subVectors(Cs,Ts),qi.subVectors(Es,Cs);let t=[0,-Si.z,Si.y,0,-Mi.z,Mi.y,0,-qi.z,qi.y,Si.z,0,-Si.x,Mi.z,0,-Mi.x,qi.z,0,-qi.x,-Si.y,Si.x,0,-Mi.y,Mi.x,0,-qi.y,qi.x,0];return!Ka(t,Es,Ts,Cs,So)||(t=[1,0,0,0,1,0,0,0,1],!Ka(t,Es,Ts,Cs,So))?!1:(Mo.crossVectors(Si,Mi),t=[Mo.x,Mo.y,Mo.z],Ka(t,Es,Ts,Cs,So))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Bn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Bn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(li),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const li=[new R,new R,new R,new R,new R,new R,new R,new R],Bn=new R,bo=new Gi,Es=new R,Ts=new R,Cs=new R,Si=new R,Mi=new R,qi=new R,br=new R,So=new R,Mo=new R,$i=new R;function Ka(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){$i.fromArray(i,r);const a=s.x*Math.abs($i.x)+s.y*Math.abs($i.y)+s.z*Math.abs($i.z),c=e.dot($i),l=t.dot($i),h=n.dot($i);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const vm=new Gi,Sr=new R,Ja=new R;class go{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):vm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Sr.subVectors(e,this.center);const t=Sr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Sr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ja.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Sr.copy(e.center).add(Ja)),this.expandByPoint(Sr.copy(e.center).sub(Ja))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const hi=new R,Qa=new R,Eo=new R,Ei=new R,ec=new R,To=new R,tc=new R;class ym{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=hi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hi.copy(this.origin).addScaledVector(this.direction,t),hi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Qa.copy(e).add(t).multiplyScalar(.5),Eo.copy(t).sub(e).normalize(),Ei.copy(this.origin).sub(Qa);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Eo),a=Ei.dot(this.direction),c=-Ei.dot(Eo),l=Ei.lengthSq(),h=Math.abs(1-o*o);let u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){const _=1/h;u*=_,f*=_,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Qa).addScaledVector(Eo,f),d}intersectSphere(e,t){hi.subVectors(e.center,this.origin);const n=hi.dot(this.direction),s=hi.dot(hi)-n*n,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,hi)!==null}intersectTriangle(e,t,n,s,r){ec.subVectors(t,e),To.subVectors(n,e),tc.crossVectors(ec,To);let o=this.direction.dot(tc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ei.subVectors(this.origin,e);const c=a*this.direction.dot(To.crossVectors(Ei,To));if(c<0)return null;const l=a*this.direction.dot(ec.cross(Ei));if(l<0||c+l>o)return null;const h=-a*Ei.dot(tc);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class it{constructor(e,t,n,s,r,o,a,c,l,h,u,f,d,g,_,m){it.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,f,d,g,_,m)}set(e,t,n,s,r,o,a,c,l,h,u,f,d,g,_,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new it().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/ws.setFromMatrixColumn(e,0).length(),r=1/ws.setFromMatrixColumn(e,1).length(),o=1/ws.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const f=o*h,d=o*u,g=a*h,_=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+g*l,t[5]=f-_*l,t[9]=-a*c,t[2]=_-f*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){const f=c*h,d=c*u,g=l*h,_=l*u;t[0]=f+_*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=_+f*a,t[10]=o*c}else if(e.order==="ZXY"){const f=c*h,d=c*u,g=l*h,_=l*u;t[0]=f-_*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=_-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const f=o*h,d=o*u,g=a*h,_=a*u;t[0]=c*h,t[4]=g*l-d,t[8]=f*l+_,t[1]=c*u,t[5]=_*l+f,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const f=o*c,d=o*l,g=a*c,_=a*l;t[0]=c*h,t[4]=_-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+g,t[10]=f-_*u}else if(e.order==="XZY"){const f=o*c,d=o*l,g=a*c,_=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+_,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=_*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(bm,e,Sm)}lookAt(e,t,n){const s=this.elements;return Tn.subVectors(e,t),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),Ti.crossVectors(n,Tn),Ti.lengthSq()===0&&(Math.abs(n.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),Ti.crossVectors(n,Tn)),Ti.normalize(),Co.crossVectors(Tn,Ti),s[0]=Ti.x,s[4]=Co.x,s[8]=Tn.x,s[1]=Ti.y,s[5]=Co.y,s[9]=Tn.y,s[2]=Ti.z,s[6]=Co.z,s[10]=Tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],_=n[6],m=n[10],p=n[14],x=n[3],v=n[7],S=n[11],A=n[15],T=s[0],P=s[4],U=s[8],M=s[12],b=s[1],D=s[5],k=s[9],I=s[13],B=s[2],z=s[6],H=s[10],te=s[14],X=s[3],re=s[7],ae=s[11],Se=s[15];return r[0]=o*T+a*b+c*B+l*X,r[4]=o*P+a*D+c*z+l*re,r[8]=o*U+a*k+c*H+l*ae,r[12]=o*M+a*I+c*te+l*Se,r[1]=h*T+u*b+f*B+d*X,r[5]=h*P+u*D+f*z+d*re,r[9]=h*U+u*k+f*H+d*ae,r[13]=h*M+u*I+f*te+d*Se,r[2]=g*T+_*b+m*B+p*X,r[6]=g*P+_*D+m*z+p*re,r[10]=g*U+_*k+m*H+p*ae,r[14]=g*M+_*I+m*te+p*Se,r[3]=x*T+v*b+S*B+A*X,r[7]=x*P+v*D+S*z+A*re,r[11]=x*U+v*k+S*H+A*ae,r[15]=x*M+v*I+S*te+A*Se,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],_=e[7],m=e[11],p=e[15];return g*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*d-n*c*d)+_*(+t*c*d-t*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+m*(+t*l*u-t*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+p*(-s*a*h-t*c*u+t*a*f+s*o*u-n*o*f+n*c*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],_=e[13],m=e[14],p=e[15],x=u*m*l-_*f*l+_*c*d-a*m*d-u*c*p+a*f*p,v=g*f*l-h*m*l-g*c*d+o*m*d+h*c*p-o*f*p,S=h*_*l-g*u*l+g*a*d-o*_*d-h*a*p+o*u*p,A=g*u*c-h*_*c-g*a*f+o*_*f+h*a*m-o*u*m,T=t*x+n*v+s*S+r*A;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/T;return e[0]=x*P,e[1]=(_*f*r-u*m*r-_*s*d+n*m*d+u*s*p-n*f*p)*P,e[2]=(a*m*r-_*c*r+_*s*l-n*m*l-a*s*p+n*c*p)*P,e[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*d-n*c*d)*P,e[4]=v*P,e[5]=(h*m*r-g*f*r+g*s*d-t*m*d-h*s*p+t*f*p)*P,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*p-t*c*p)*P,e[7]=(o*f*r-h*c*r+h*s*l-t*f*l-o*s*d+t*c*d)*P,e[8]=S*P,e[9]=(g*u*r-h*_*r-g*n*d+t*_*d+h*n*p-t*u*p)*P,e[10]=(o*_*r-g*a*r+g*n*l-t*_*l-o*n*p+t*a*p)*P,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*d-t*a*d)*P,e[12]=A*P,e[13]=(h*_*s-g*u*s+g*n*f-t*_*f-h*n*m+t*u*m)*P,e[14]=(g*a*s-o*_*s-g*n*c+t*_*c+o*n*m-t*a*m)*P,e[15]=(o*u*s-h*a*s+h*n*c-t*u*c-o*n*f+t*a*f)*P,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,g=r*u,_=o*h,m=o*u,p=a*u,x=c*l,v=c*h,S=c*u,A=n.x,T=n.y,P=n.z;return s[0]=(1-(_+p))*A,s[1]=(d+S)*A,s[2]=(g-v)*A,s[3]=0,s[4]=(d-S)*T,s[5]=(1-(f+p))*T,s[6]=(m+x)*T,s[7]=0,s[8]=(g+v)*P,s[9]=(m-x)*P,s[10]=(1-(f+_))*P,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=ws.set(s[0],s[1],s[2]).length();const o=ws.set(s[4],s[5],s[6]).length(),a=ws.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],zn.copy(this);const l=1/r,h=1/o,u=1/a;return zn.elements[0]*=l,zn.elements[1]*=l,zn.elements[2]*=l,zn.elements[4]*=h,zn.elements[5]*=h,zn.elements[6]*=h,zn.elements[8]*=u,zn.elements[9]*=u,zn.elements[10]*=u,t.setFromRotationMatrix(zn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=ei,c=!1){const l=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s);let g,_;if(c)g=r/(o-r),_=o*r/(o-r);else if(a===ei)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===ga)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ei,c=!1){const l=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s);let g,_;if(c)g=1/(o-r),_=o/(o-r);else if(a===ei)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===ga)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const ws=new R,zn=new it,bm=new R(0,0,0),Sm=new R(1,1,1),Ti=new R,Co=new R,Tn=new R,cu=new it,lu=new ri;class Ft{constructor(e=0,t=0,n=0,s=Ft.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return cu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(cu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return lu.setFromEuler(this),this.setFromQuaternion(lu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ft.DEFAULT_ORDER="XYZ";class id{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Mm=0;const hu=new R,As=new ri,ui=new it,wo=new R,Mr=new R,Em=new R,Tm=new ri,uu=new R(1,0,0),fu=new R(0,1,0),du=new R(0,0,1),pu={type:"added"},Cm={type:"removed"},Rs={type:"childadded",child:null},nc={type:"childremoved",child:null};class Ot extends mr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mm++}),this.uuid=ni(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ot.DEFAULT_UP.clone();const e=new R,t=new Ft,n=new ri,s=new R(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new it},normalMatrix:{value:new Ke}}),this.matrix=new it,this.matrixWorld=new it,this.matrixAutoUpdate=Ot.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new id,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return As.setFromAxisAngle(e,t),this.quaternion.multiply(As),this}rotateOnWorldAxis(e,t){return As.setFromAxisAngle(e,t),this.quaternion.premultiply(As),this}rotateX(e){return this.rotateOnAxis(uu,e)}rotateY(e){return this.rotateOnAxis(fu,e)}rotateZ(e){return this.rotateOnAxis(du,e)}translateOnAxis(e,t){return hu.copy(e).applyQuaternion(this.quaternion),this.position.add(hu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(uu,e)}translateY(e){return this.translateOnAxis(fu,e)}translateZ(e){return this.translateOnAxis(du,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ui.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?wo.copy(e):wo.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ui.lookAt(Mr,wo,this.up):ui.lookAt(wo,Mr,this.up),this.quaternion.setFromRotationMatrix(ui),s&&(ui.extractRotation(s.matrixWorld),As.setFromRotationMatrix(ui),this.quaternion.premultiply(As.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ct("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(pu),Rs.child=e,this.dispatchEvent(Rs),Rs.child=null):Ct("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Cm),nc.child=e,this.dispatchEvent(nc),nc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ui.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ui.multiply(e.parent.matrixWorld)),e.applyMatrix4(ui),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(pu),Rs.child=e,this.dispatchEvent(Rs),Rs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,e,Em),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,Tm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}Ot.DEFAULT_UP=new R(0,1,0);Ot.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Vn=new R,fi=new R,ic=new R,di=new R,Ps=new R,Ds=new R,mu=new R,sc=new R,rc=new R,oc=new R,ac=new dt,cc=new dt,lc=new dt;class Fn{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Vn.subVectors(e,t),s.cross(Vn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Vn.subVectors(s,t),fi.subVectors(n,t),ic.subVectors(e,t);const o=Vn.dot(Vn),a=Vn.dot(fi),c=Vn.dot(ic),l=fi.dot(fi),h=fi.dot(ic),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,di)===null?!1:di.x>=0&&di.y>=0&&di.x+di.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,di)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,di.x),c.addScaledVector(o,di.y),c.addScaledVector(a,di.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return ac.setScalar(0),cc.setScalar(0),lc.setScalar(0),ac.fromBufferAttribute(e,t),cc.fromBufferAttribute(e,n),lc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(ac,r.x),o.addScaledVector(cc,r.y),o.addScaledVector(lc,r.z),o}static isFrontFacing(e,t,n,s){return Vn.subVectors(n,t),fi.subVectors(e,t),Vn.cross(fi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Vn.subVectors(this.c,this.b),fi.subVectors(this.a,this.b),Vn.cross(fi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Fn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Fn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Fn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Fn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Fn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let o,a;Ps.subVectors(s,n),Ds.subVectors(r,n),sc.subVectors(e,n);const c=Ps.dot(sc),l=Ds.dot(sc);if(c<=0&&l<=0)return t.copy(n);rc.subVectors(e,s);const h=Ps.dot(rc),u=Ds.dot(rc);if(h>=0&&u<=h)return t.copy(s);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(Ps,o);oc.subVectors(e,r);const d=Ps.dot(oc),g=Ds.dot(oc);if(g>=0&&d<=g)return t.copy(r);const _=d*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(Ds,a);const m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return mu.subVectors(r,s),a=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(mu,a);const p=1/(m+_+f);return o=_*p,a=f*p,t.copy(n).addScaledVector(Ps,o).addScaledVector(Ds,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const sd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ci={h:0,s:0,l:0},Ao={h:0,s:0,l:0};function hc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Xe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=at.workingColorSpace){return this.r=e,this.g=t,this.b=n,at.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=at.workingColorSpace){if(e=gh(e,1),t=Qe(t,0,1),n=Qe(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=hc(o,r,e+1/3),this.g=hc(o,r,e),this.b=hc(o,r,e-1/3)}return at.colorSpaceToWorking(this,s),this}setStyle(e,t=Wt){function n(r){r!==void 0&&parseFloat(r)<1&&Ye("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ye("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ye("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Wt){const n=sd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ye("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=bi(e.r),this.g=bi(e.g),this.b=bi(e.b),this}copyLinearToSRGB(e){return this.r=er(e.r),this.g=er(e.g),this.b=er(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Wt){return at.workingToColorSpace(jt.copy(this),e),Math.round(Qe(jt.r*255,0,255))*65536+Math.round(Qe(jt.g*255,0,255))*256+Math.round(Qe(jt.b*255,0,255))}getHexString(e=Wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace(jt.copy(this),t);const n=jt.r,s=jt.g,r=jt.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace(jt.copy(this),t),e.r=jt.r,e.g=jt.g,e.b=jt.b,e}getStyle(e=Wt){at.workingToColorSpace(jt.copy(this),e);const t=jt.r,n=jt.g,s=jt.b;return e!==Wt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ci),this.setHSL(Ci.h+e,Ci.s+t,Ci.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ci),e.getHSL(Ao);const n=Wr(Ci.h,Ao.h,t),s=Wr(Ci.s,Ao.s,t),r=Wr(Ci.l,Ao.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const jt=new Xe;Xe.NAMES=sd;let wm=0;class gs extends mr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=ni(),this.name="",this.type="Material",this.blending=Qs,this.side=Vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gc,this.blendDst=Hc,this.blendEquation=ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ss,this.stencilZFail=Ss,this.stencilZPass=Ss,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Ye(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ye(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Qs&&(n.blending=this.blending),this.side!==Vi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Gc&&(n.blendSrc=this.blendSrc),this.blendDst!==Hc&&(n.blendDst=this.blendDst),this.blendEquation!==ss&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==or&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==tu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ss&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ss&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ss&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Yn extends gs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ft,this.combine=ah,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ut=new R,Ro=new ce;let Am=0;class un{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Am++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Al,this.updateRanges=[],this.gpuType=Qn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ro.fromBufferAttribute(this,t),Ro.applyMatrix3(e),this.setXY(t,Ro.x,Ro.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=qn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=lt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=qn(t,this.array)),t}setX(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=qn(t,this.array)),t}setY(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=qn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=qn(t,this.array)),t}setW(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),s=lt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),s=lt(s,this.array),r=lt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Al&&(e.usage=this.usage),e}}class rd extends un{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class od extends un{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class St extends un{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Rm=0;const Un=new it,uc=new Ot,Ls=new R,Cn=new Gi,Er=new Gi,zt=new R;class rn extends mr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=ni(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(td(e)?od:rd)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Un.makeRotationFromQuaternion(e),this.applyMatrix4(Un),this}rotateX(e){return Un.makeRotationX(e),this.applyMatrix4(Un),this}rotateY(e){return Un.makeRotationY(e),this.applyMatrix4(Un),this}rotateZ(e){return Un.makeRotationZ(e),this.applyMatrix4(Un),this}translate(e,t,n){return Un.makeTranslation(e,t,n),this.applyMatrix4(Un),this}scale(e,t,n){return Un.makeScale(e,t,n),this.applyMatrix4(Un),this}lookAt(e){return uc.lookAt(e),uc.updateMatrix(),this.applyMatrix4(uc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ls).negate(),this.translate(Ls.x,Ls.y,Ls.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new St(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ct("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?(zt.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint(zt),zt.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(zt)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ct('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new go);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ct("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(e){const n=this.boundingSphere.center;if(Cn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Er.setFromBufferAttribute(a),this.morphTargetsRelative?(zt.addVectors(Cn.min,Er.min),Cn.expandByPoint(zt),zt.addVectors(Cn.max,Er.max),Cn.expandByPoint(zt)):(Cn.expandByPoint(Er.min),Cn.expandByPoint(Er.max))}Cn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)zt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(zt));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)zt.fromBufferAttribute(a,l),c&&(Ls.fromBufferAttribute(e,l),zt.add(Ls)),s=Math.max(s,n.distanceToSquared(zt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ct('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ct("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new un(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let U=0;U<n.count;U++)a[U]=new R,c[U]=new R;const l=new R,h=new R,u=new R,f=new ce,d=new ce,g=new ce,_=new R,m=new R;function p(U,M,b){l.fromBufferAttribute(n,U),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,b),f.fromBufferAttribute(r,U),d.fromBufferAttribute(r,M),g.fromBufferAttribute(r,b),h.sub(l),u.sub(l),d.sub(f),g.sub(f);const D=1/(d.x*g.y-g.x*d.y);isFinite(D)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(D),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(D),a[U].add(_),a[M].add(_),a[b].add(_),c[U].add(m),c[M].add(m),c[b].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let U=0,M=x.length;U<M;++U){const b=x[U],D=b.start,k=b.count;for(let I=D,B=D+k;I<B;I+=3)p(e.getX(I+0),e.getX(I+1),e.getX(I+2))}const v=new R,S=new R,A=new R,T=new R;function P(U){A.fromBufferAttribute(s,U),T.copy(A);const M=a[U];v.copy(M),v.sub(A.multiplyScalar(A.dot(M))).normalize(),S.crossVectors(T,M);const D=S.dot(c[U])<0?-1:1;o.setXYZW(U,v.x,v.y,v.z,D)}for(let U=0,M=x.length;U<M;++U){const b=x[U],D=b.start,k=b.count;for(let I=D,B=D+k;I<B;I+=3)P(e.getX(I+0)),P(e.getX(I+1)),P(e.getX(I+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new un(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new R,r=new R,o=new R,a=new R,c=new R,l=new R,h=new R,u=new R;if(e)for(let f=0,d=e.count;f<d;f+=3){const g=e.getX(f+0),_=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)zt.fromBufferAttribute(e,t),zt.normalize(),e.setXYZ(t,zt.x,zt.y,zt.z)}toNonIndexed(){function e(a,c){const l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h);let d=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?d=c[_]*a.data.stride+a.offset:d=c[_]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new un(f,h,u)}if(this.index===null)return Ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new rn,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=e(c,n);t.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(t))}const r=e.morphAttributes;for(const l in r){const h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const xu=new it,Yi=new ym,Po=new go,gu=new R,Do=new R,Lo=new R,Io=new R,fc=new R,Uo=new R,_u=new R,No=new R;class Ze extends Ot{constructor(e=new rn,t=new Yn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){Uo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],u=r[c];h!==0&&(fc.fromBufferAttribute(u,e),o?Uo.addScaledVector(fc,h):Uo.addScaledVector(fc.sub(t),h))}t.add(Uo)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Po.copy(n.boundingSphere),Po.applyMatrix4(r),Yi.copy(e.ray).recast(e.near),!(Po.containsPoint(Yi.origin)===!1&&(Yi.intersectSphere(Po,gu)===null||Yi.origin.distanceToSquared(gu)>(e.far-e.near)**2))&&(xu.copy(r).invert(),Yi.copy(e.ray).applyMatrix4(xu),!(n.boundingBox!==null&&Yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Yi)))}_computeIntersections(e,t,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){const m=f[g],p=o[m.materialIndex],x=Math.max(m.start,d.start),v=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let S=x,A=v;S<A;S+=3){const T=a.getX(S),P=a.getX(S+1),U=a.getX(S+2);s=Fo(this,p,e,n,l,h,u,T,P,U),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){const x=a.getX(m),v=a.getX(m+1),S=a.getX(m+2);s=Fo(this,o,e,n,l,h,u,x,v,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){const m=f[g],p=o[m.materialIndex],x=Math.max(m.start,d.start),v=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let S=x,A=v;S<A;S+=3){const T=S,P=S+1,U=S+2;s=Fo(this,p,e,n,l,h,u,T,P,U),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){const x=m,v=m+1,S=m+2;s=Fo(this,o,e,n,l,h,u,x,v,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function Pm(i,e,t,n,s,r,o,a){let c;if(e.side===en?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Vi,a),c===null)return null;No.copy(a),No.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(No);return l<t.near||l>t.far?null:{distance:l,point:No.clone(),object:i}}function Fo(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Do),i.getVertexPosition(c,Lo),i.getVertexPosition(l,Io);const h=Pm(i,e,t,n,Do,Lo,Io,_u);if(h){const u=new R;Fn.getBarycoord(_u,Do,Lo,Io,u),s&&(h.uv=Fn.getInterpolatedAttribute(s,a,c,l,u,new ce)),r&&(h.uv1=Fn.getInterpolatedAttribute(r,a,c,l,u,new ce)),o&&(h.normal=Fn.getInterpolatedAttribute(o,a,c,l,u,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new R,materialIndex:0};Fn.getNormal(Do,Lo,Io,f.normal),h.face=f,h.barycoord=u}return h}class Dt extends rn{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new St(l,3)),this.setAttribute("normal",new St(h,3)),this.setAttribute("uv",new St(u,2));function g(_,m,p,x,v,S,A,T,P,U,M){const b=S/P,D=A/U,k=S/2,I=A/2,B=T/2,z=P+1,H=U+1;let te=0,X=0;const re=new R;for(let ae=0;ae<H;ae++){const Se=ae*D-I;for(let je=0;je<z;je++){const et=je*b-k;re[_]=et*x,re[m]=Se*v,re[p]=B,l.push(re.x,re.y,re.z),re[_]=0,re[m]=0,re[p]=T>0?1:-1,h.push(re.x,re.y,re.z),u.push(je/P),u.push(1-ae/U),te+=1}}for(let ae=0;ae<U;ae++)for(let Se=0;Se<P;Se++){const je=f+Se+z*ae,et=f+Se+z*(ae+1),nt=f+(Se+1)+z*(ae+1),st=f+(Se+1)+z*ae;c.push(je,et,st),c.push(et,nt,st),X+=6}a.addGroup(d,X,M),d+=X,f+=te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Dt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function hr(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(Ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function cn(i){const e={};for(let t=0;t<i.length;t++){const n=hr(i[t]);for(const s in n)e[s]=n[s]}return e}function Dm(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ad(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}const Lm={clone:hr,merge:cn};var Im=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Um=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class oi extends gs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Im,this.fragmentShader=Um,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=hr(e.uniforms),this.uniformsGroups=Dm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class cd extends Ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new it,this.projectionMatrix=new it,this.projectionMatrixInverse=new it,this.coordinateSystem=ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const wi=new R,vu=new ce,yu=new ce;class ln extends cd{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=so*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Hr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return so*2*Math.atan(Math.tan(Hr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(wi.x,wi.y).multiplyScalar(-e/wi.z),wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(wi.x,wi.y).multiplyScalar(-e/wi.z)}getViewSize(e,t){return this.getViewBounds(e,vu,yu),t.subVectors(yu,vu)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Hr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Is=-90,Us=1;class Nm extends Ot{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new ln(Is,Us,e,t);s.layers=this.layers,this.add(s);const r=new ln(Is,Us,e,t);r.layers=this.layers,this.add(r);const o=new ln(Is,Us,e,t);o.layers=this.layers,this.add(o);const a=new ln(Is,Us,e,t);a.layers=this.layers,this.add(a);const c=new ln(Is,Us,e,t);c.layers=this.layers,this.add(c);const l=new ln(Is,Us,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(const l of t)this.remove(l);if(e===ei)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ga)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class ld extends tn{constructor(e=[],t=ar,n,s,r,o,a,c,l,h){super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Fm extends us{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ld(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Dt(5,5,5),r=new oi({name:"CubemapFromEquirect",uniforms:hr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:yi});r.uniforms.tEquirect.value=t;const o=new Ze(s,r),a=t.minFilter;return t.minFilter===Di&&(t.minFilter=On),new Nm(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}}class ct extends Ot{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Om={type:"move"};class dc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ct,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ct,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ct,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,n),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Om)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new ct;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class vh{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Xe(e),this.near=t,this.far=n}clone(){return new vh(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Aa extends Ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ft,this.environmentIntensity=1,this.environmentRotation=new Ft,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class km{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Al,this.updateRanges=[],this.version=0,this.uuid=ni()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ni()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ni()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const an=new R;class ya{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=qn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=lt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=qn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=qn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=qn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=qn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),s=lt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),s=lt(s,this.array),r=lt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){va("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new un(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new ya(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){va("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class ro extends gs{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Ns;const Tr=new R,Fs=new R,Os=new R,ks=new ce,Cr=new ce,hd=new it,Oo=new R,wr=new R,ko=new R,bu=new ce,pc=new ce,Su=new ce;class oo extends Ot{constructor(e=new ro){if(super(),this.isSprite=!0,this.type="Sprite",Ns===void 0){Ns=new rn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new km(t,5);Ns.setIndex([0,1,2,0,2,3]),Ns.setAttribute("position",new ya(n,3,0,!1)),Ns.setAttribute("uv",new ya(n,2,3,!1))}this.geometry=Ns,this.material=e,this.center=new ce(.5,.5),this.count=1}raycast(e,t){e.camera===null&&Ct('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Fs.setFromMatrixScale(this.matrixWorld),hd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Os.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Fs.multiplyScalar(-Os.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;Bo(Oo.set(-.5,-.5,0),Os,o,Fs,s,r),Bo(wr.set(.5,-.5,0),Os,o,Fs,s,r),Bo(ko.set(.5,.5,0),Os,o,Fs,s,r),bu.set(0,0),pc.set(1,0),Su.set(1,1);let a=e.ray.intersectTriangle(Oo,wr,ko,!1,Tr);if(a===null&&(Bo(wr.set(-.5,.5,0),Os,o,Fs,s,r),pc.set(0,1),a=e.ray.intersectTriangle(Oo,ko,wr,!1,Tr),a===null))return;const c=e.ray.origin.distanceTo(Tr);c<e.near||c>e.far||t.push({distance:c,point:Tr.clone(),uv:Fn.getInterpolation(Tr,Oo,wr,ko,bu,pc,Su,new ce),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Bo(i,e,t,n,s,r){ks.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Cr.x=r*ks.x-s*ks.y,Cr.y=s*ks.x+r*ks.y):Cr.copy(ks),i.copy(e),i.x+=Cr.x,i.y+=Cr.y,i.applyMatrix4(hd)}class ud extends tn{constructor(e=null,t=1,n=1,s,r,o,a,c,l=Dn,h=Dn,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Rl extends un{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Bs=new it,Mu=new it,zo=[],Eu=new Gi,Bm=new it,Ar=new Ze,Rr=new go;class oa extends Ze{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Rl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Bm)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Gi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Bs),Eu.copy(e.boundingBox).applyMatrix4(Bs),this.boundingBox.union(Eu)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new go),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Bs),Rr.copy(e.boundingSphere).applyMatrix4(Bs),this.boundingSphere.union(Rr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Ar.geometry=this.geometry,Ar.material=this.material,Ar.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rr.copy(this.boundingSphere),Rr.applyMatrix4(n),e.ray.intersectsSphere(Rr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Bs),Mu.multiplyMatrices(n,Bs),Ar.matrixWorld=Mu,Ar.raycast(e,zo);for(let o=0,a=zo.length;o<a;o++){const c=zo[o];c.instanceId=r,c.object=this,t.push(c)}zo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Rl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ud(new Float32Array(s*this.count),s,this.count,uh,Qn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const mc=new R,zm=new R,Vm=new Ke;class ns{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=mc.subVectors(n,t).cross(zm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(mc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Vm.getNormalMatrix(e),s=this.coplanarPoint(mc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ji=new go,Gm=new ce(.5,.5),Vo=new R;class yh{constructor(e=new ns,t=new ns,n=new ns,s=new ns,r=new ns,o=new ns){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ei,n=!1){const s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],_=r[9],m=r[10],p=r[11],x=r[12],v=r[13],S=r[14],A=r[15];if(s[0].setComponents(l-o,d-h,p-g,A-x).normalize(),s[1].setComponents(l+o,d+h,p+g,A+x).normalize(),s[2].setComponents(l+a,d+u,p+_,A+v).normalize(),s[3].setComponents(l-a,d-u,p-_,A-v).normalize(),n)s[4].setComponents(c,f,m,S).normalize(),s[5].setComponents(l-c,d-f,p-m,A-S).normalize();else if(s[4].setComponents(l-c,d-f,p-m,A-S).normalize(),t===ei)s[5].setComponents(l+c,d+f,p+m,A+S).normalize();else if(t===ga)s[5].setComponents(c,f,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ji.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ji.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ji)}intersectsSprite(e){ji.center.set(0,0,0);const t=Gm.distanceTo(e.center);return ji.radius=.7071067811865476+t,ji.applyMatrix4(e.matrixWorld),this.intersectsSphere(ji)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Vo.x=s.normal.x>0?e.max.x:e.min.x,Vo.y=s.normal.y>0?e.max.y:e.min.y,Vo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Vo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ra extends tn{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class fd extends tn{constructor(e,t,n=hs,s,r,o,a=Dn,c=Dn,l,h=to,u=1){if(h!==to&&h!==no)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:u};super(f,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new _h(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class dd extends tn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class bh extends rn{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const o=[],a=[],c=[],l=[],h=t/2,u=Math.PI/2*e,f=t,d=2*u+f,g=n*2+r,_=s+1,m=new R,p=new R;for(let x=0;x<=g;x++){let v=0,S=0,A=0,T=0;if(x<=n){const M=x/n,b=M*Math.PI/2;S=-h-e*Math.cos(b),A=e*Math.sin(b),T=-e*Math.cos(b),v=M*u}else if(x<=n+r){const M=(x-n)/r;S=-h+M*t,A=e,T=0,v=u+M*f}else{const M=(x-n-r)/n,b=M*Math.PI/2;S=h+e*Math.sin(b),A=e*Math.cos(b),T=e*Math.sin(b),v=u+f+M*u}const P=Math.max(0,Math.min(1,v/d));let U=0;x===0?U=.5/s:x===g&&(U=-.5/s);for(let M=0;M<=s;M++){const b=M/s,D=b*Math.PI*2,k=Math.sin(D),I=Math.cos(D);p.x=-A*I,p.y=S,p.z=A*k,a.push(p.x,p.y,p.z),m.set(-A*I,T,A*k),m.normalize(),c.push(m.x,m.y,m.z),l.push(b+U,P)}if(x>0){const M=(x-1)*_;for(let b=0;b<s;b++){const D=M+b,k=M+b+1,I=x*_+b,B=x*_+b+1;o.push(D,k,I),o.push(k,B,I)}}}this.setIndex(o),this.setAttribute("position",new St(a,3)),this.setAttribute("normal",new St(c,3)),this.setAttribute("uv",new St(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bh(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Qt extends rn{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let g=0;const _=[],m=n/2;let p=0;x(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new St(u,3)),this.setAttribute("normal",new St(f,3)),this.setAttribute("uv",new St(d,2));function x(){const S=new R,A=new R;let T=0;const P=(t-e)/n;for(let U=0;U<=r;U++){const M=[],b=U/r,D=b*(t-e)+e;for(let k=0;k<=s;k++){const I=k/s,B=I*c+a,z=Math.sin(B),H=Math.cos(B);A.x=D*z,A.y=-b*n+m,A.z=D*H,u.push(A.x,A.y,A.z),S.set(z,P,H).normalize(),f.push(S.x,S.y,S.z),d.push(I,1-b),M.push(g++)}_.push(M)}for(let U=0;U<s;U++)for(let M=0;M<r;M++){const b=_[M][U],D=_[M+1][U],k=_[M+1][U+1],I=_[M][U+1];(e>0||M!==0)&&(h.push(b,D,I),T+=3),(t>0||M!==r-1)&&(h.push(D,k,I),T+=3)}l.addGroup(p,T,0),p+=T}function v(S){const A=g,T=new ce,P=new R;let U=0;const M=S===!0?e:t,b=S===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,m*b,0),f.push(0,b,0),d.push(.5,.5),g++;const D=g;for(let k=0;k<=s;k++){const B=k/s*c+a,z=Math.cos(B),H=Math.sin(B);P.x=M*H,P.y=m*b,P.z=M*z,u.push(P.x,P.y,P.z),f.push(0,b,0),T.x=z*.5+.5,T.y=H*.5*b+.5,d.push(T.x,T.y),g++}for(let k=0;k<s;k++){const I=A+k,B=D+k;S===!0?h.push(B,B+1,I):h.push(B+1,B,I),U+=3}l.addGroup(p,U,S===!0?1:2),p+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ai{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ye("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new ce:new R);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new R,s=[],r=[],o=[],a=new R,c=new it;for(let d=0;d<=e;d++){const g=d/e;s[d]=this.getTangentAt(g,new R)}r[0]=new R,o[0]=new R;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Qe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Qe(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Sh extends ai{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new ce){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Hm extends Sh{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Mh(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return i+e*r+t*o+n*a}}}const Go=new R,xc=new Mh,gc=new Mh,_c=new Mh;class Wm extends ai{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new R){const n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Go.subVectors(s[0],s[1]).add(s[0]),l=Go);const u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Go.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Go),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),xc.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,_,m),gc.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,_,m),_c.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(xc.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),gc.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),_c.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(xc.calc(c),gc.calc(c),_c.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new R().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Tu(i,e,t,n,s){const r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function Xm(i,e){const t=1-i;return t*t*e}function qm(i,e){return 2*(1-i)*i*e}function $m(i,e){return i*i*e}function Xr(i,e,t,n){return Xm(i,e)+qm(i,t)+$m(i,n)}function Ym(i,e){const t=1-i;return t*t*t*e}function jm(i,e){const t=1-i;return 3*t*t*i*e}function Zm(i,e){return 3*(1-i)*i*i*e}function Km(i,e){return i*i*i*e}function qr(i,e,t,n,s){return Ym(i,e)+jm(i,t)+Zm(i,n)+Km(i,s)}class pd extends ai{constructor(e=new ce,t=new ce,n=new ce,s=new ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ce){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(qr(e,s.x,r.x,o.x,a.x),qr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Jm extends ai{constructor(e=new R,t=new R,n=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new R){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(qr(e,s.x,r.x,o.x,a.x),qr(e,s.y,r.y,o.y,a.y),qr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class md extends ai{constructor(e=new ce,t=new ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ce){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Qm extends ai{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class xd extends ai{constructor(e=new ce,t=new ce,n=new ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ce){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Xr(e,s.x,r.x,o.x),Xr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ex extends ai{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Xr(e,s.x,r.x,o.x),Xr(e,s.y,r.y,o.y),Xr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class gd extends ai{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ce){const n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Tu(a,c.x,l.x,h.x,u.x),Tu(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new ce().fromArray(s))}return this}}var Pl=Object.freeze({__proto__:null,ArcCurve:Hm,CatmullRomCurve3:Wm,CubicBezierCurve:pd,CubicBezierCurve3:Jm,EllipseCurve:Sh,LineCurve:md,LineCurve3:Qm,QuadraticBezierCurve:xd,QuadraticBezierCurve3:ex,SplineCurve:gd});class tx extends ai{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Pl[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new Pl[s.type]().fromJSON(s))}return this}}class Cu extends tx{constructor(e){super(),this.type="Path",this.currentPoint=new ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new md(this.currentPoint.clone(),new ce(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new xd(this.currentPoint.clone(),new ce(e,t),new ce(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){const a=new pd(this.currentPoint.clone(),new ce(e,t),new ce(n,s),new ce(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new gd(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){const l=new Sh(e,t,n,s,r,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Eh extends Cu{constructor(e){super(e),this.uuid=ni(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new Cu().fromJSON(s))}return this}}function nx(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=_d(i,0,s,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=ax(i,e,r,t)),i.length>80*t){a=i[0],c=i[1];let h=a,u=c;for(let f=t;f<s;f+=t){const d=i[f],g=i[f+1];d<a&&(a=d),g<c&&(c=g),d>h&&(h=d),g>u&&(u=g)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return ao(r,o,t,a,c,l,0),o}function _d(i,e,t,n,s){let r;if(s===_x(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=wu(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=wu(o/n|0,i[o],i[o+1],r);return r&&ur(r,r.next)&&(lo(r),r=r.next),r}function fs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ur(t,t.next)||wt(t.prev,t,t.next)===0)){if(lo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ao(i,e,t,n,s,r,o){if(!i)return;!o&&r&&fx(i,n,s,r);let a=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(r?sx(i,n,s,r):ix(i)){e.push(c.i,i.i,l.i),lo(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=rx(fs(i),e),ao(i,e,t,n,s,r,2)):o===2&&ox(i,e,t,n,s,r):ao(fs(i),e,t,n,s,r,1);break}}}function ix(i){const e=i.prev,t=i,n=i.next;if(wt(e,t,n)>=0)return!1;const s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=Math.min(s,r,o),u=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l);let g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&kr(s,a,r,c,o,l,g.x,g.y)&&wt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function sx(i,e,t,n){const s=i.prev,r=i,o=i.next;if(wt(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,c,l),g=Math.min(h,u,f),_=Math.max(a,c,l),m=Math.max(h,u,f),p=Dl(d,g,e,t,n),x=Dl(_,m,e,t,n);let v=i.prevZ,S=i.nextZ;for(;v&&v.z>=p&&S&&S.z<=x;){if(v.x>=d&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&kr(a,h,c,u,l,f,v.x,v.y)&&wt(v.prev,v,v.next)>=0||(v=v.prevZ,S.x>=d&&S.x<=_&&S.y>=g&&S.y<=m&&S!==s&&S!==o&&kr(a,h,c,u,l,f,S.x,S.y)&&wt(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;v&&v.z>=p;){if(v.x>=d&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&kr(a,h,c,u,l,f,v.x,v.y)&&wt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;S&&S.z<=x;){if(S.x>=d&&S.x<=_&&S.y>=g&&S.y<=m&&S!==s&&S!==o&&kr(a,h,c,u,l,f,S.x,S.y)&&wt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function rx(i,e){let t=i;do{const n=t.prev,s=t.next.next;!ur(n,s)&&yd(n,t,t.next,s)&&co(n,s)&&co(s,n)&&(e.push(n.i,t.i,s.i),lo(t),lo(t.next),t=i=s),t=t.next}while(t!==i);return fs(t)}function ox(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&mx(o,a)){let c=bd(o,a);o=fs(o,o.next),c=fs(c,c.next),ao(o,e,t,n,s,r,0),ao(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function ax(i,e,t,n){const s=[];for(let r=0,o=e.length;r<o;r++){const a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=_d(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(px(l))}s.sort(cx);for(let r=0;r<s.length;r++)t=lx(s[r],t);return t}function cx(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function lx(i,e){const t=hx(i,e);if(!t)return e;const n=bd(t,i);return fs(n,n.next),fs(t,t.next)}function hx(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,o;if(ur(i,t))return t;do{if(ur(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,c=o.x,l=o.y;let h=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&vd(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){const u=Math.abs(s-t.y)/(n-t.x);co(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&ux(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function ux(i,e){return wt(i.prev,i,e.prev)<0&&wt(e.next,i,i.next)<0}function fx(i,e,t,n){let s=i;do s.z===0&&(s.z=Dl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,dx(s)}function dx(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Dl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function px(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function vd(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function kr(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&vd(i,e,t,n,s,r,o,a)}function mx(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!xx(i,e)&&(co(i,e)&&co(e,i)&&gx(i,e)&&(wt(i.prev,i,e.prev)||wt(i,e.prev,e))||ur(i,e)&&wt(i.prev,i,i.next)>0&&wt(e.prev,e,e.next)>0)}function wt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ur(i,e){return i.x===e.x&&i.y===e.y}function yd(i,e,t,n){const s=Wo(wt(i,e,t)),r=Wo(wt(i,e,n)),o=Wo(wt(t,n,i)),a=Wo(wt(t,n,e));return!!(s!==r&&o!==a||s===0&&Ho(i,t,e)||r===0&&Ho(i,n,e)||o===0&&Ho(t,i,n)||a===0&&Ho(t,e,n))}function Ho(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Wo(i){return i>0?1:i<0?-1:0}function xx(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&yd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function co(i,e){return wt(i.prev,i,i.next)<0?wt(i,e,i.next)>=0&&wt(i,i.prev,e)>=0:wt(i,e,i.prev)<0||wt(i,i.next,e)<0}function gx(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function bd(i,e){const t=Ll(i.i,i.x,i.y),n=Ll(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function wu(i,e,t,n){const s=Ll(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function lo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ll(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function _x(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class vx{static triangulate(e,t,n=2){return nx(e,t,n)}}class Ks{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return Ks.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];Au(e),Ru(n,e);let o=e.length;t.forEach(Au);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,Ru(n,t[c]);const a=vx.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function Au(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Ru(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Pa extends rn{constructor(e=new Eh([new ce(.5,.5),new ce(-.5,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){const l=e[a];o(l)}this.setAttribute("position",new St(s,3)),this.setAttribute("uv",new St(r,2)),this.computeVertexNormals();function o(a){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:yx;let v,S=!1,A,T,P,U;p&&(v=p.getSpacedPoints(h),S=!0,f=!1,A=p.computeFrenetFrames(h,!1),T=new R,P=new R,U=new R),f||(m=0,d=0,g=0,_=0);const M=a.extractPoints(l);let b=M.shape;const D=M.holes;if(!Ks.isClockWise(b)){b=b.reverse();for(let J=0,w=D.length;J<w;J++){const K=D[J];Ks.isClockWise(K)&&(D[J]=K.reverse())}}function I(J){const K=10000000000000001e-36;let se=J[0];for(let he=1;he<=J.length;he++){const ne=he%J.length,Te=J[ne],pe=Te.x-se.x,ye=Te.y-se.y,C=pe*pe+ye*ye,y=Math.max(Math.abs(Te.x),Math.abs(Te.y),Math.abs(se.x),Math.abs(se.y)),O=K*y*y;if(C<=O){J.splice(ne,1),he--;continue}se=Te}}I(b),D.forEach(I);const B=D.length,z=b;for(let J=0;J<B;J++){const w=D[J];b=b.concat(w)}function H(J,w,K){return w||Ct("ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(w,K)}const te=b.length;function X(J,w,K){let se,he,ne;const Te=J.x-w.x,pe=J.y-w.y,ye=K.x-J.x,C=K.y-J.y,y=Te*Te+pe*pe,O=Te*C-pe*ye;if(Math.abs(O)>Number.EPSILON){const q=Math.sqrt(y),Z=Math.sqrt(ye*ye+C*C),W=w.x-pe/q,De=w.y+Te/q,me=K.x-C/Z,Ue=K.y+ye/Z,Pe=((me-W)*C-(Ue-De)*ye)/(Te*C-pe*ye);se=W+Te*Pe-J.x,he=De+pe*Pe-J.y;const Q=se*se+he*he;if(Q<=2)return new ce(se,he);ne=Math.sqrt(Q/2)}else{let q=!1;Te>Number.EPSILON?ye>Number.EPSILON&&(q=!0):Te<-Number.EPSILON?ye<-Number.EPSILON&&(q=!0):Math.sign(pe)===Math.sign(C)&&(q=!0),q?(se=-pe,he=Te,ne=Math.sqrt(y)):(se=Te,he=pe,ne=Math.sqrt(y/2))}return new ce(se/ne,he/ne)}const re=[];for(let J=0,w=z.length,K=w-1,se=J+1;J<w;J++,K++,se++)K===w&&(K=0),se===w&&(se=0),re[J]=X(z[J],z[K],z[se]);const ae=[];let Se,je=re.concat();for(let J=0,w=B;J<w;J++){const K=D[J];Se=[];for(let se=0,he=K.length,ne=he-1,Te=se+1;se<he;se++,ne++,Te++)ne===he&&(ne=0),Te===he&&(Te=0),Se[se]=X(K[se],K[ne],K[Te]);ae.push(Se),je=je.concat(Se)}let et;if(m===0)et=Ks.triangulateShape(z,D);else{const J=[],w=[];for(let K=0;K<m;K++){const se=K/m,he=d*Math.cos(se*Math.PI/2),ne=g*Math.sin(se*Math.PI/2)+_;for(let Te=0,pe=z.length;Te<pe;Te++){const ye=H(z[Te],re[Te],ne);Le(ye.x,ye.y,-he),se===0&&J.push(ye)}for(let Te=0,pe=B;Te<pe;Te++){const ye=D[Te];Se=ae[Te];const C=[];for(let y=0,O=ye.length;y<O;y++){const q=H(ye[y],Se[y],ne);Le(q.x,q.y,-he),se===0&&C.push(q)}se===0&&w.push(C)}}et=Ks.triangulateShape(J,w)}const nt=et.length,st=g+_;for(let J=0;J<te;J++){const w=f?H(b[J],je[J],st):b[J];S?(P.copy(A.normals[0]).multiplyScalar(w.x),T.copy(A.binormals[0]).multiplyScalar(w.y),U.copy(v[0]).add(P).add(T),Le(U.x,U.y,U.z)):Le(w.x,w.y,0)}for(let J=1;J<=h;J++)for(let w=0;w<te;w++){const K=f?H(b[w],je[w],st):b[w];S?(P.copy(A.normals[J]).multiplyScalar(K.x),T.copy(A.binormals[J]).multiplyScalar(K.y),U.copy(v[J]).add(P).add(T),Le(U.x,U.y,U.z)):Le(K.x,K.y,u/h*J)}for(let J=m-1;J>=0;J--){const w=J/m,K=d*Math.cos(w*Math.PI/2),se=g*Math.sin(w*Math.PI/2)+_;for(let he=0,ne=z.length;he<ne;he++){const Te=H(z[he],re[he],se);Le(Te.x,Te.y,u+K)}for(let he=0,ne=D.length;he<ne;he++){const Te=D[he];Se=ae[he];for(let pe=0,ye=Te.length;pe<ye;pe++){const C=H(Te[pe],Se[pe],se);S?Le(C.x,C.y+v[h-1].y,v[h-1].x+K):Le(C.x,C.y,u+K)}}}$(),j();function $(){const J=s.length/3;if(f){let w=0,K=te*w;for(let se=0;se<nt;se++){const he=et[se];Ee(he[2]+K,he[1]+K,he[0]+K)}w=h+m*2,K=te*w;for(let se=0;se<nt;se++){const he=et[se];Ee(he[0]+K,he[1]+K,he[2]+K)}}else{for(let w=0;w<nt;w++){const K=et[w];Ee(K[2],K[1],K[0])}for(let w=0;w<nt;w++){const K=et[w];Ee(K[0]+te*h,K[1]+te*h,K[2]+te*h)}}n.addGroup(J,s.length/3-J,0)}function j(){const J=s.length/3;let w=0;oe(z,w),w+=z.length;for(let K=0,se=D.length;K<se;K++){const he=D[K];oe(he,w),w+=he.length}n.addGroup(J,s.length/3-J,1)}function oe(J,w){let K=J.length;for(;--K>=0;){const se=K;let he=K-1;he<0&&(he=J.length-1);for(let ne=0,Te=h+m*2;ne<Te;ne++){const pe=te*ne,ye=te*(ne+1),C=w+se+pe,y=w+he+pe,O=w+he+ye,q=w+se+ye;qe(C,y,O,q)}}}function Le(J,w,K){c.push(J),c.push(w),c.push(K)}function Ee(J,w,K){pt(J),pt(w),pt(K);const se=s.length/3,he=x.generateTopUV(n,s,se-3,se-2,se-1);Ve(he[0]),Ve(he[1]),Ve(he[2])}function qe(J,w,K,se){pt(J),pt(w),pt(se),pt(w),pt(K),pt(se);const he=s.length/3,ne=x.generateSideWallUV(n,s,he-6,he-3,he-2,he-1);Ve(ne[0]),Ve(ne[1]),Ve(ne[3]),Ve(ne[1]),Ve(ne[2]),Ve(ne[3])}function pt(J){s.push(c[J*3+0]),s.push(c[J*3+1]),s.push(c[J*3+2])}function Ve(J){r.push(J.x),r.push(J.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return bx(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Pl[s.type]().fromJSON(s)),new Pa(n,e.options)}}const yx={generateTopUV:function(i,e,t,n,s){const r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new ce(r,o),new ce(a,c),new ce(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){const o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],g=e[s*3+2],_=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ce(o,1-c),new ce(l,1-u),new ce(f,1-g),new ce(_,1-p)]:[new ce(a,1-c),new ce(h,1-u),new ce(d,1-g),new ce(m,1-p)]}};function bx(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class hn extends rn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,f=t/c,d=[],g=[],_=[],m=[];for(let p=0;p<h;p++){const x=p*f-o;for(let v=0;v<l;v++){const S=v*u-r;g.push(S,-x,0),_.push(0,0,1),m.push(v/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<a;x++){const v=x+l*p,S=x+l*(p+1),A=x+1+l*(p+1),T=x+1+l*p;d.push(v,S,T),d.push(S,A,T)}this.setIndex(d),this.setAttribute("position",new St(g,3)),this.setAttribute("normal",new St(_,3)),this.setAttribute("uv",new St(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Th extends rn{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],h=[];let u=e;const f=(t-e)/s,d=new R,g=new ce;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){const p=r+m/n*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,h.push(g.x,g.y)}u+=f}for(let _=0;_<s;_++){const m=_*(n+1);for(let p=0;p<n;p++){const x=p+m,v=x,S=x+n+1,A=x+n+2,T=x+1;a.push(v,S,T),a.push(S,A,T)}}this.setIndex(a),this.setAttribute("position",new St(c,3)),this.setAttribute("normal",new St(l,3)),this.setAttribute("uv",new St(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Th(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Ch extends rn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new R,f=new R,d=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const x=[],v=p/n;let S=0;p===0&&o===0?S=.5/t:p===n&&c===Math.PI&&(S=-.5/t);for(let A=0;A<=t;A++){const T=A/t;u.x=-e*Math.cos(s+T*r)*Math.sin(o+v*a),u.y=e*Math.cos(o+v*a),u.z=e*Math.sin(s+T*r)*Math.sin(o+v*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(T+S,1-v),x.push(l++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){const v=h[p][x+1],S=h[p][x],A=h[p+1][x],T=h[p+1][x+1];(p!==0||o>0)&&d.push(v,S,T),(p!==n-1||c<Math.PI)&&d.push(S,A,T)}this.setIndex(d),this.setAttribute("position",new St(g,3)),this.setAttribute("normal",new St(_,3)),this.setAttribute("uv",new St(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ch(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ba extends gs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xh,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ft,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Sx extends ba{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ce(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Qe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class ii extends gs{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xh,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ft,this.combine=ah,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Mx extends gs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Ex extends gs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class wh extends Ot{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Ah extends wh{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const vc=new it,Pu=new R,Du=new R;class Sd{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.mapType=si,this.map=null,this.mapPass=null,this.matrix=new it,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yh,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Pu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Pu),Du.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Du),t.updateMatrixWorld(),vc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(vc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Lu=new it,Pr=new R,yc=new R;class Tx extends Sd{constructor(){super(new ln(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ce(4,2),this._viewportCount=6,this._viewports=[new dt(2,1,1,1),new dt(0,1,1,1),new dt(3,1,1,1),new dt(1,1,1,1),new dt(3,0,1,1),new dt(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Pr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Pr),yc.copy(n.position),yc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(yc),n.updateMatrixWorld(),s.makeTranslation(-Pr.x,-Pr.y,-Pr.z),Lu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Lu,n.coordinateSystem,n.reversedDepth)}}class ho extends wh{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Tx}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Md extends cd{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Cx extends Sd{constructor(){super(new Md(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class uo extends wh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.shadow=new Cx}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class wx extends ln{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}function Iu(i,e,t,n){const s=Ax(n);switch(t){case Jf:return i*e;case uh:return i*e/s.components*s.byteLength;case fh:return i*e/s.components*s.byteLength;case dh:return i*e*2/s.components*s.byteLength;case ph:return i*e*2/s.components*s.byteLength;case Qf:return i*e*3/s.components*s.byteLength;case $n:return i*e*4/s.components*s.byteLength;case mh:return i*e*4/s.components*s.byteLength;case na:case ia:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case sa:case ra:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case tl:case il:return Math.max(i,16)*Math.max(e,8)/4;case el:case nl:return Math.max(i,8)*Math.max(e,8)/2;case sl:case rl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ol:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case al:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case cl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ll:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case hl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ul:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case fl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case dl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case pl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ml:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case xl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case gl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case _l:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case vl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case yl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case bl:case Sl:case Ml:return Math.ceil(i/4)*Math.ceil(e/4)*16;case El:case Tl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Cl:case wl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ax(i){switch(i){case si:case Yf:return{byteLength:1,components:1};case Qr:case jf:case pr:return{byteLength:2,components:1};case lh:case hh:return{byteLength:2,components:4};case hs:case ch:case Qn:return{byteLength:4,components:1};case Zf:case Kf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:oh}}));typeof window<"u"&&(window.__THREE__?Ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=oh);function Ed(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Rx(i){const e=new WeakMap;function t(a,c){const l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],_=u[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const _=u[d];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Px=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Dx=`#ifdef USE_ALPHAHASH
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
#endif`,Lx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ix=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ux=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Nx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fx=`#ifdef USE_AOMAP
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
#endif`,Ox=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kx=`#ifdef USE_BATCHING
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
#endif`,Bx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Hx=`#ifdef USE_IRIDESCENCE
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
#endif`,Wx=`#ifdef USE_BUMPMAP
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
#endif`,Xx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$x=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Zx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Kx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Jx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Qx=`#define PI 3.141592653589793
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
} // validated`,eg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,tg=`vec3 transformedNormal = objectNormal;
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
#endif`,ng=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ig=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,og="gl_FragColor = linearToOutputTexel( gl_FragColor );",ag=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cg=`#ifdef USE_ENVMAP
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
#endif`,lg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,hg=`#ifdef USE_ENVMAP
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
#endif`,ug=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fg=`#ifdef USE_ENVMAP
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
#endif`,dg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gg=`#ifdef USE_GRADIENTMAP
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
}`,_g=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bg=`uniform bool receiveShadow;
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
#endif`,Sg=`#ifdef USE_ENVMAP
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
#endif`,Mg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wg=`PhysicalMaterial material;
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
#endif`,Ag=`uniform sampler2D dfgLUT;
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
}`,Rg=`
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
#endif`,Pg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Dg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Lg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ig=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ug=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ng=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Og=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bg=`#if defined( USE_POINTS_UV )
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
#endif`,zg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Wg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xg=`#ifdef USE_MORPHTARGETS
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
#endif`,qg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$g=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Jg=`#ifdef USE_NORMALMAP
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
#endif`,Qg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,e_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,t_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,n_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,i_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,s_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,r_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,o_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,a_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,c_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,l_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,h_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,u_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,f_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,d_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,p_=`float getShadowMask() {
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
}`,m_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,x_=`#ifdef USE_SKINNING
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
#endif`,g_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,__=`#ifdef USE_SKINNING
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
#endif`,v_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,y_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,b_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,S_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,M_=`#ifdef USE_TRANSMISSION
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
#endif`,E_=`#ifdef USE_TRANSMISSION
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
#endif`,T_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const R_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,P_=`uniform sampler2D t2D;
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
}`,D_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,I_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N_=`#include <common>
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
}`,F_=`#if DEPTH_PACKING == 3200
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
}`,O_=`#define DISTANCE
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
}`,k_=`#define DISTANCE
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
}`,B_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,z_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V_=`uniform float scale;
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
}`,G_=`uniform vec3 diffuse;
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
}`,H_=`#include <common>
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
}`,W_=`uniform vec3 diffuse;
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
}`,X_=`#define LAMBERT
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
}`,q_=`#define LAMBERT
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
}`,$_=`#define MATCAP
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
}`,Y_=`#define MATCAP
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
}`,j_=`#define NORMAL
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
}`,Z_=`#define NORMAL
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
}`,K_=`#define PHONG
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
}`,J_=`#define PHONG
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
}`,Q_=`#define STANDARD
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
}`,ev=`#define STANDARD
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
}`,tv=`#define TOON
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
}`,nv=`#define TOON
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
}`,iv=`uniform float size;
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
}`,sv=`uniform vec3 diffuse;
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
}`,rv=`#include <common>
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
}`,ov=`uniform vec3 color;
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
}`,av=`uniform float rotation;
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
}`,cv=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:Px,alphahash_pars_fragment:Dx,alphamap_fragment:Lx,alphamap_pars_fragment:Ix,alphatest_fragment:Ux,alphatest_pars_fragment:Nx,aomap_fragment:Fx,aomap_pars_fragment:Ox,batching_pars_vertex:kx,batching_vertex:Bx,begin_vertex:zx,beginnormal_vertex:Vx,bsdfs:Gx,iridescence_fragment:Hx,bumpmap_pars_fragment:Wx,clipping_planes_fragment:Xx,clipping_planes_pars_fragment:qx,clipping_planes_pars_vertex:$x,clipping_planes_vertex:Yx,color_fragment:jx,color_pars_fragment:Zx,color_pars_vertex:Kx,color_vertex:Jx,common:Qx,cube_uv_reflection_fragment:eg,defaultnormal_vertex:tg,displacementmap_pars_vertex:ng,displacementmap_vertex:ig,emissivemap_fragment:sg,emissivemap_pars_fragment:rg,colorspace_fragment:og,colorspace_pars_fragment:ag,envmap_fragment:cg,envmap_common_pars_fragment:lg,envmap_pars_fragment:hg,envmap_pars_vertex:ug,envmap_physical_pars_fragment:Sg,envmap_vertex:fg,fog_vertex:dg,fog_pars_vertex:pg,fog_fragment:mg,fog_pars_fragment:xg,gradientmap_pars_fragment:gg,lightmap_pars_fragment:_g,lights_lambert_fragment:vg,lights_lambert_pars_fragment:yg,lights_pars_begin:bg,lights_toon_fragment:Mg,lights_toon_pars_fragment:Eg,lights_phong_fragment:Tg,lights_phong_pars_fragment:Cg,lights_physical_fragment:wg,lights_physical_pars_fragment:Ag,lights_fragment_begin:Rg,lights_fragment_maps:Pg,lights_fragment_end:Dg,logdepthbuf_fragment:Lg,logdepthbuf_pars_fragment:Ig,logdepthbuf_pars_vertex:Ug,logdepthbuf_vertex:Ng,map_fragment:Fg,map_pars_fragment:Og,map_particle_fragment:kg,map_particle_pars_fragment:Bg,metalnessmap_fragment:zg,metalnessmap_pars_fragment:Vg,morphinstance_vertex:Gg,morphcolor_vertex:Hg,morphnormal_vertex:Wg,morphtarget_pars_vertex:Xg,morphtarget_vertex:qg,normal_fragment_begin:$g,normal_fragment_maps:Yg,normal_pars_fragment:jg,normal_pars_vertex:Zg,normal_vertex:Kg,normalmap_pars_fragment:Jg,clearcoat_normal_fragment_begin:Qg,clearcoat_normal_fragment_maps:e_,clearcoat_pars_fragment:t_,iridescence_pars_fragment:n_,opaque_fragment:i_,packing:s_,premultiplied_alpha_fragment:r_,project_vertex:o_,dithering_fragment:a_,dithering_pars_fragment:c_,roughnessmap_fragment:l_,roughnessmap_pars_fragment:h_,shadowmap_pars_fragment:u_,shadowmap_pars_vertex:f_,shadowmap_vertex:d_,shadowmask_pars_fragment:p_,skinbase_vertex:m_,skinning_pars_vertex:x_,skinning_vertex:g_,skinnormal_vertex:__,specularmap_fragment:v_,specularmap_pars_fragment:y_,tonemapping_fragment:b_,tonemapping_pars_fragment:S_,transmission_fragment:M_,transmission_pars_fragment:E_,uv_pars_fragment:T_,uv_pars_vertex:C_,uv_vertex:w_,worldpos_vertex:A_,background_vert:R_,background_frag:P_,backgroundCube_vert:D_,backgroundCube_frag:L_,cube_vert:I_,cube_frag:U_,depth_vert:N_,depth_frag:F_,distanceRGBA_vert:O_,distanceRGBA_frag:k_,equirect_vert:B_,equirect_frag:z_,linedashed_vert:V_,linedashed_frag:G_,meshbasic_vert:H_,meshbasic_frag:W_,meshlambert_vert:X_,meshlambert_frag:q_,meshmatcap_vert:$_,meshmatcap_frag:Y_,meshnormal_vert:j_,meshnormal_frag:Z_,meshphong_vert:K_,meshphong_frag:J_,meshphysical_vert:Q_,meshphysical_frag:ev,meshtoon_vert:tv,meshtoon_frag:nv,points_vert:iv,points_frag:sv,shadow_vert:rv,shadow_frag:ov,sprite_vert:av,sprite_frag:cv},xe={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},Kn={basic:{uniforms:cn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:cn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Xe(0)}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:cn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:cn([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:cn([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new Xe(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:cn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:cn([xe.points,xe.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:cn([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:cn([xe.common,xe.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:cn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:cn([xe.sprite,xe.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distanceRGBA:{uniforms:cn([xe.common,xe.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distanceRGBA_vert,fragmentShader:Je.distanceRGBA_frag},shadow:{uniforms:cn([xe.lights,xe.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};Kn.physical={uniforms:cn([Kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};const Xo={r:0,b:0,g:0},Zi=new Ft,lv=new it;function hv(i,e,t,n,s,r,o){const a=new Xe(0);let c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(v){let S=v.isScene===!0?v.background:null;return S&&S.isTexture&&(S=(v.backgroundBlurriness>0?t:e).get(S)),S}function _(v){let S=!1;const A=g(v);A===null?p(a,c):A&&A.isColor&&(p(A,1),S=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,S){const A=g(S);A&&(A.isCubeTexture||A.mapping===wa)?(h===void 0&&(h=new Ze(new Dt(1,1,1),new oi({name:"BackgroundCubeMaterial",uniforms:hr(Kn.backgroundCube.uniforms),vertexShader:Kn.backgroundCube.vertexShader,fragmentShader:Kn.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,P,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Zi.copy(S.backgroundRotation),Zi.x*=-1,Zi.y*=-1,Zi.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Zi.y*=-1,Zi.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(lv.makeRotationFromEuler(Zi)),h.material.toneMapped=at.getTransfer(A.colorSpace)!==ft,(u!==A||f!==A.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=A,f=A.version,d=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new Ze(new hn(2,2),new oi({name:"BackgroundMaterial",uniforms:hr(Kn.background.uniforms),vertexShader:Kn.background.vertexShader,fragmentShader:Kn.background.fragmentShader,side:Vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=at.getTransfer(A.colorSpace)!==ft,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||f!==A.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=A,f=A.version,d=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,S){v.getRGB(Xo,ad(i)),n.buffers.color.setClear(Xo.r,Xo.g,Xo.b,S,o)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,S=1){a.set(v),c=S,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(a,c)},render:_,addToRenderList:m,dispose:x}}function uv(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(b,D,k,I,B){let z=!1;const H=u(I,k,D);r!==H&&(r=H,l(r.object)),z=d(b,I,k,B),z&&g(b,I,k,B),B!==null&&e.update(B,i.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,S(b,D,k,I),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,D,k){const I=k.wireframe===!0;let B=n[b.id];B===void 0&&(B={},n[b.id]=B);let z=B[D.id];z===void 0&&(z={},B[D.id]=z);let H=z[I];return H===void 0&&(H=f(c()),z[I]=H),H}function f(b){const D=[],k=[],I=[];for(let B=0;B<t;B++)D[B]=0,k[B]=0,I[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:k,attributeDivisors:I,object:b,attributes:{},index:null}}function d(b,D,k,I){const B=r.attributes,z=D.attributes;let H=0;const te=k.getAttributes();for(const X in te)if(te[X].location>=0){const ae=B[X];let Se=z[X];if(Se===void 0&&(X==="instanceMatrix"&&b.instanceMatrix&&(Se=b.instanceMatrix),X==="instanceColor"&&b.instanceColor&&(Se=b.instanceColor)),ae===void 0||ae.attribute!==Se||Se&&ae.data!==Se.data)return!0;H++}return r.attributesNum!==H||r.index!==I}function g(b,D,k,I){const B={},z=D.attributes;let H=0;const te=k.getAttributes();for(const X in te)if(te[X].location>=0){let ae=z[X];ae===void 0&&(X==="instanceMatrix"&&b.instanceMatrix&&(ae=b.instanceMatrix),X==="instanceColor"&&b.instanceColor&&(ae=b.instanceColor));const Se={};Se.attribute=ae,ae&&ae.data&&(Se.data=ae.data),B[X]=Se,H++}r.attributes=B,r.attributesNum=H,r.index=I}function _(){const b=r.newAttributes;for(let D=0,k=b.length;D<k;D++)b[D]=0}function m(b){p(b,0)}function p(b,D){const k=r.newAttributes,I=r.enabledAttributes,B=r.attributeDivisors;k[b]=1,I[b]===0&&(i.enableVertexAttribArray(b),I[b]=1),B[b]!==D&&(i.vertexAttribDivisor(b,D),B[b]=D)}function x(){const b=r.newAttributes,D=r.enabledAttributes;for(let k=0,I=D.length;k<I;k++)D[k]!==b[k]&&(i.disableVertexAttribArray(k),D[k]=0)}function v(b,D,k,I,B,z,H){H===!0?i.vertexAttribIPointer(b,D,k,B,z):i.vertexAttribPointer(b,D,k,I,B,z)}function S(b,D,k,I){_();const B=I.attributes,z=k.getAttributes(),H=D.defaultAttributeValues;for(const te in z){const X=z[te];if(X.location>=0){let re=B[te];if(re===void 0&&(te==="instanceMatrix"&&b.instanceMatrix&&(re=b.instanceMatrix),te==="instanceColor"&&b.instanceColor&&(re=b.instanceColor)),re!==void 0){const ae=re.normalized,Se=re.itemSize,je=e.get(re);if(je===void 0)continue;const et=je.buffer,nt=je.type,st=je.bytesPerElement,$=nt===i.INT||nt===i.UNSIGNED_INT||re.gpuType===ch;if(re.isInterleavedBufferAttribute){const j=re.data,oe=j.stride,Le=re.offset;if(j.isInstancedInterleavedBuffer){for(let Ee=0;Ee<X.locationSize;Ee++)p(X.location+Ee,j.meshPerAttribute);b.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Ee=0;Ee<X.locationSize;Ee++)m(X.location+Ee);i.bindBuffer(i.ARRAY_BUFFER,et);for(let Ee=0;Ee<X.locationSize;Ee++)v(X.location+Ee,Se/X.locationSize,nt,ae,oe*st,(Le+Se/X.locationSize*Ee)*st,$)}else{if(re.isInstancedBufferAttribute){for(let j=0;j<X.locationSize;j++)p(X.location+j,re.meshPerAttribute);b.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let j=0;j<X.locationSize;j++)m(X.location+j);i.bindBuffer(i.ARRAY_BUFFER,et);for(let j=0;j<X.locationSize;j++)v(X.location+j,Se/X.locationSize,nt,ae,Se*st,Se/X.locationSize*j*st,$)}}else if(H!==void 0){const ae=H[te];if(ae!==void 0)switch(ae.length){case 2:i.vertexAttrib2fv(X.location,ae);break;case 3:i.vertexAttrib3fv(X.location,ae);break;case 4:i.vertexAttrib4fv(X.location,ae);break;default:i.vertexAttrib1fv(X.location,ae)}}}}x()}function A(){U();for(const b in n){const D=n[b];for(const k in D){const I=D[k];for(const B in I)h(I[B].object),delete I[B];delete D[k]}delete n[b]}}function T(b){if(n[b.id]===void 0)return;const D=n[b.id];for(const k in D){const I=D[k];for(const B in I)h(I[B].object),delete I[B];delete D[k]}delete n[b.id]}function P(b){for(const D in n){const k=n[D];if(k[b.id]===void 0)continue;const I=k[b.id];for(const B in I)h(I[B].object),delete I[B];delete k[b.id]}}function U(){M(),o=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:U,resetDefaultState:M,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfProgram:P,initAttributes:_,enableAttribute:m,disableUnusedAttributes:x}}function fv(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,n,1)}function c(l,h,u,f){if(u===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*f[_];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function dv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const P=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(P){return!(P!==$n&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){const U=P===pr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==si&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Qn&&!U)}function c(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const h=c(l);h!==l&&(Ye("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:v,maxFragmentUniforms:S,vertexTextures:A,maxSamples:T}}function pv(i){const e=this;let t=null,n=0,s=!1,r=!1;const o=new ns,a=new Ke,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{const x=r?0:n,v=x*4;let S=p.clippingState||null;c.value=S,S=h(g,f,v,d);for(let A=0;A!==v;++A)S[A]=t[A];p.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const p=d+_*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,S=d;v!==_;++v,S+=4)o.copy(u[v]).applyMatrix4(x,a),o.normal.toArray(m,S),m[S+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function mv(i){let e=new WeakMap;function t(o,a){return a===Kc?o.mapping=ar:a===Jc&&(o.mapping=cr),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Kc||a===Jc)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Fm(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const Li=4,Uu=[.125,.215,.35,.446,.526,.582],rs=20,xv=256,Dr=new Md,Nu=new Xe;let bc=null,Sc=0,Mc=0,Ec=!1;const gv=new R;class Il{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:o=256,position:a=gv}=r;bc=this._renderer.getRenderTarget(),Sc=this._renderer.getActiveCubeFace(),Mc=this._renderer.getActiveMipmapLevel(),Ec=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ku(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ou(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(bc,Sc,Mc),this._renderer.xr.enabled=Ec,e.scissorTest=!1,zs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ar||e.mapping===cr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),bc=this._renderer.getRenderTarget(),Sc=this._renderer.getActiveCubeFace(),Mc=this._renderer.getActiveMipmapLevel(),Ec=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:On,minFilter:On,generateMipmaps:!1,type:pr,format:$n,colorSpace:lr,depthBuffer:!1},s=Fu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Fu(e,t,n);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=_v(r)),this._blurMaterial=yv(r,e,t),this._ggxMaterial=vv(r,e,t)}return s}_compileMaterial(e){const t=new Ze(new rn,e);this._renderer.compile(t,Dr)}_sceneToCubeUV(e,t,n,s,r){const c=new ln(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Nu),u.toneMapping=Ni,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ze(new Dt,new Yn({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1})));const _=this._backgroundBox,m=_.material;let p=!1;const x=e.background;x?x.isColor&&(m.color.copy(x),e.background=null,p=!0):(m.color.copy(Nu),p=!0);for(let v=0;v<6;v++){const S=v%3;S===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[v],r.y,r.z)):S===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[v]));const A=this._cubeSize;zs(s,S*A,v>2?A:0,A,A),u.setRenderTarget(s),p&&u.render(_,c),u.render(e,c)}u.toneMapping=d,u.autoClear=f,e.background=x}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===ar||e.mapping===cr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ku()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ou());const r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;const a=r.uniforms;a.envMap.value=e;const c=this._cubeSize;zs(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Dr)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){const s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[n];a.material=o;const c=o.uniforms,l=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),u=Math.sqrt(l*l-h*h),f=.05+l*.95,d=u*f,{_lodMax:g}=this,_=this._sizeLods[n],m=3*_*(n>g-Li?n-g+Li:0),p=4*(this._cubeSize-_);c.envMap.value=e.texture,c.roughness.value=d,c.mipInt.value=g-t,zs(r,m,p,3*_,2*_),s.setRenderTarget(r),s.render(a,Dr),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=g-n,zs(e,m,p,3*_,2*_),s.setRenderTarget(e),s.render(a,Dr)}_blur(e,t,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&Ct("blur direction must be either latitudinal or longitudinal!");const h=3,u=this._lodMeshes[s];u.material=l;const f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*rs-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):rs;m>rs&&Ye(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${rs}`);const p=[];let x=0;for(let P=0;P<rs;++P){const U=P/_,M=Math.exp(-U*U/2);p.push(M),P===0?x+=M:P<m&&(x+=2*M)}for(let P=0;P<p.length;P++)p[P]=p[P]/x;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-n;const S=this._sizeLods[s],A=3*S*(s>v-Li?s-v+Li:0),T=4*(this._cubeSize-S);zs(t,A,T,3*S,2*S),c.setRenderTarget(t),c.render(u,Dr)}}function _v(i){const e=[],t=[],n=[];let s=i;const r=i-Li+1+Uu.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Li?c=Uu[o-i+Li-1]:o===0&&(c=0),t.push(c);const l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,_=3,m=2,p=1,x=new Float32Array(_*g*d),v=new Float32Array(m*g*d),S=new Float32Array(p*g*d);for(let T=0;T<d;T++){const P=T%3*2/3-1,U=T>2?0:-1,M=[P,U,0,P+2/3,U,0,P+2/3,U+1,0,P,U,0,P+2/3,U+1,0,P,U+1,0];x.set(M,_*g*T),v.set(f,m*g*T);const b=[T,T,T,T,T,T];S.set(b,p*g*T)}const A=new rn;A.setAttribute("position",new un(x,_)),A.setAttribute("uv",new un(v,m)),A.setAttribute("faceIndex",new un(S,p)),n.push(new Ze(A,null)),s>Li&&s--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function Fu(i,e,t){const n=new us(i,e,t);return n.texture.mapping=wa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function zs(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function vv(i,e,t){return new oi({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:xv,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Da(),fragmentShader:`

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
		`,blending:yi,depthTest:!1,depthWrite:!1})}function yv(i,e,t){const n=new Float32Array(rs),s=new R(0,1,0);return new oi({name:"SphericalGaussianBlur",defines:{n:rs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Da(),fragmentShader:`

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
		`,blending:yi,depthTest:!1,depthWrite:!1})}function Ou(){return new oi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Da(),fragmentShader:`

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
		`,blending:yi,depthTest:!1,depthWrite:!1})}function ku(){return new oi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Da(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:yi,depthTest:!1,depthWrite:!1})}function Da(){return`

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
	`}function bv(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Kc||c===Jc,h=c===ar||c===cr;if(l||h){let u=e.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Il(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new Il(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Sv(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&io("WebGLRenderer: "+n+" extension not supported."),s}}}function Mv(i,e,t,n){const s={},r=new WeakMap;function o(u){const f=u.target;f.index!==null&&e.remove(f.index);for(const g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];const d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(u){const f=u.attributes;for(const d in f)e.update(f[d],i.ARRAY_BUFFER)}function l(u){const f=[],d=u.index,g=u.attributes.position;let _=0;if(d!==null){const x=d.array;_=d.version;for(let v=0,S=x.length;v<S;v+=3){const A=x[v+0],T=x[v+1],P=x[v+2];f.push(A,T,T,P,P,A)}}else if(g!==void 0){const x=g.array;_=g.version;for(let v=0,S=x.length/3-1;v<S;v+=3){const A=v+0,T=v+1,P=v+2;f.push(A,T,T,P,P,A)}}else return;const m=new(td(f)?od:rd)(f,1);m.version=_;const p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Ev(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),t.update(d,n,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function u(f,d,g,_){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,_,0,g);let p=0;for(let x=0;x<g;x++)p+=d[x]*_[x];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Tv(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Ct("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Cv(i,e,t){const n=new WeakMap,s=new dt;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let M=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();const d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let v=0;d===!0&&(v=1),g===!0&&(v=2),_===!0&&(v=3);let S=a.attributes.position.count*v,A=1;S>e.maxTextureSize&&(A=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);const T=new Float32Array(S*A*4*u),P=new nd(T,S,A,u);P.type=Qn,P.needsUpdate=!0;const U=v*4;for(let b=0;b<u;b++){const D=m[b],k=p[b],I=x[b],B=S*A*4*b;for(let z=0;z<D.count;z++){const H=z*U;d===!0&&(s.fromBufferAttribute(D,z),T[B+H+0]=s.x,T[B+H+1]=s.y,T[B+H+2]=s.z,T[B+H+3]=0),g===!0&&(s.fromBufferAttribute(k,z),T[B+H+4]=s.x,T[B+H+5]=s.y,T[B+H+6]=s.z,T[B+H+7]=0),_===!0&&(s.fromBufferAttribute(I,z),T[B+H+8]=s.x,T[B+H+9]=s.y,T[B+H+10]=s.z,T[B+H+11]=I.itemSize===4?s.w:1)}}f={count:u,texture:P,size:new ce(S,A)},n.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let _=0;_<l.length;_++)d+=l[_];const g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function wv(i,e,t,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}const Td=new tn,Bu=new fd(1,1),Cd=new nd,wd=new _m,Ad=new ld,zu=[],Vu=[],Gu=new Float32Array(16),Hu=new Float32Array(9),Wu=new Float32Array(4);function xr(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=zu[s];if(r===void 0&&(r=new Float32Array(s),zu[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function kt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Bt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function La(i,e){let t=Vu[e];t===void 0&&(t=new Int32Array(e),Vu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Av(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Rv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2fv(this.addr,e),Bt(t,e)}}function Pv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(kt(t,e))return;i.uniform3fv(this.addr,e),Bt(t,e)}}function Dv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4fv(this.addr,e),Bt(t,e)}}function Lv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Bt(t,e)}else{if(kt(t,n))return;Wu.set(n),i.uniformMatrix2fv(this.addr,!1,Wu),Bt(t,n)}}function Iv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Bt(t,e)}else{if(kt(t,n))return;Hu.set(n),i.uniformMatrix3fv(this.addr,!1,Hu),Bt(t,n)}}function Uv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Bt(t,e)}else{if(kt(t,n))return;Gu.set(n),i.uniformMatrix4fv(this.addr,!1,Gu),Bt(t,n)}}function Nv(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Fv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2iv(this.addr,e),Bt(t,e)}}function Ov(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;i.uniform3iv(this.addr,e),Bt(t,e)}}function kv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4iv(this.addr,e),Bt(t,e)}}function Bv(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function zv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2uiv(this.addr,e),Bt(t,e)}}function Vv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;i.uniform3uiv(this.addr,e),Bt(t,e)}}function Gv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4uiv(this.addr,e),Bt(t,e)}}function Hv(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Bu.compareFunction=ed,r=Bu):r=Td,t.setTexture2D(e||r,s)}function Wv(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||wd,s)}function Xv(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Ad,s)}function qv(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Cd,s)}function $v(i){switch(i){case 5126:return Av;case 35664:return Rv;case 35665:return Pv;case 35666:return Dv;case 35674:return Lv;case 35675:return Iv;case 35676:return Uv;case 5124:case 35670:return Nv;case 35667:case 35671:return Fv;case 35668:case 35672:return Ov;case 35669:case 35673:return kv;case 5125:return Bv;case 36294:return zv;case 36295:return Vv;case 36296:return Gv;case 35678:case 36198:case 36298:case 36306:case 35682:return Hv;case 35679:case 36299:case 36307:return Wv;case 35680:case 36300:case 36308:case 36293:return Xv;case 36289:case 36303:case 36311:case 36292:return qv}}function Yv(i,e){i.uniform1fv(this.addr,e)}function jv(i,e){const t=xr(e,this.size,2);i.uniform2fv(this.addr,t)}function Zv(i,e){const t=xr(e,this.size,3);i.uniform3fv(this.addr,t)}function Kv(i,e){const t=xr(e,this.size,4);i.uniform4fv(this.addr,t)}function Jv(i,e){const t=xr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Qv(i,e){const t=xr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ey(i,e){const t=xr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ty(i,e){i.uniform1iv(this.addr,e)}function ny(i,e){i.uniform2iv(this.addr,e)}function iy(i,e){i.uniform3iv(this.addr,e)}function sy(i,e){i.uniform4iv(this.addr,e)}function ry(i,e){i.uniform1uiv(this.addr,e)}function oy(i,e){i.uniform2uiv(this.addr,e)}function ay(i,e){i.uniform3uiv(this.addr,e)}function cy(i,e){i.uniform4uiv(this.addr,e)}function ly(i,e,t){const n=this.cache,s=e.length,r=La(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Td,r[o])}function hy(i,e,t){const n=this.cache,s=e.length,r=La(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||wd,r[o])}function uy(i,e,t){const n=this.cache,s=e.length,r=La(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Ad,r[o])}function fy(i,e,t){const n=this.cache,s=e.length,r=La(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Cd,r[o])}function dy(i){switch(i){case 5126:return Yv;case 35664:return jv;case 35665:return Zv;case 35666:return Kv;case 35674:return Jv;case 35675:return Qv;case 35676:return ey;case 5124:case 35670:return ty;case 35667:case 35671:return ny;case 35668:case 35672:return iy;case 35669:case 35673:return sy;case 5125:return ry;case 36294:return oy;case 36295:return ay;case 36296:return cy;case 35678:case 36198:case 36298:case 36306:case 35682:return ly;case 35679:case 36299:case 36307:return hy;case 35680:case 36300:case 36308:case 36293:return uy;case 36289:case 36303:case 36311:case 36292:return fy}}class py{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=$v(t.type)}}class my{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=dy(t.type)}}class xy{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],n)}}}const Tc=/(\w+)(\])?(\[|\.)?/g;function Xu(i,e){i.seq.push(e),i.map[e.id]=e}function gy(i,e,t){const n=i.name,s=n.length;for(Tc.lastIndex=0;;){const r=Tc.exec(n),o=Tc.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Xu(t,l===void 0?new py(a,i,e):new my(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new xy(a),Xu(t,u)),t=u}}}class aa{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);gy(r,o,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function qu(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const _y=37297;let vy=0;function yy(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const $u=new Ke;function by(i){at._getMatrix($u,at.workingColorSpace,i);const e=`mat3( ${$u.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(i)){case xa:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return Ye("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Yu(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+yy(i.getShaderSource(e),a)}else return r}function Sy(i,e){const t=by(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function My(i,e){let t;switch(e){case Lp:t="Linear";break;case Ip:t="Reinhard";break;case Up:t="Cineon";break;case Np:t="ACESFilmic";break;case Op:t="AgX";break;case qf:t="Neutral";break;case Fp:t="Custom";break;default:Ye("WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const qo=new R;function Ey(){at.getLuminanceCoefficients(qo);const i=qo.x.toFixed(4),e=qo.y.toFixed(4),t=qo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ty(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Br).join(`
`)}function Cy(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function wy(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Br(i){return i!==""}function ju(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Zu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Ay=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ul(i){return i.replace(Ay,Py)}const Ry=new Map;function Py(i,e){let t=Je[e];if(t===void 0){const n=Ry.get(e);if(n!==void 0)t=Je[n],Ye('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ul(t)}const Dy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ku(i){return i.replace(Dy,Ly)}function Ly(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ju(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Iy(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Wf?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Xf?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===xi&&(e="SHADOWMAP_TYPE_VSM"),e}function Uy(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ar:case cr:e="ENVMAP_TYPE_CUBE";break;case wa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Ny(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===cr&&(e="ENVMAP_MODE_REFRACTION"),e}function Fy(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ah:e="ENVMAP_BLENDING_MULTIPLY";break;case Pp:e="ENVMAP_BLENDING_MIX";break;case Dp:e="ENVMAP_BLENDING_ADD";break}return e}function Oy(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function ky(i,e,t,n){const s=i.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=Iy(t),l=Uy(t),h=Ny(t),u=Fy(t),f=Oy(t),d=Ty(t),g=Cy(r),_=s.createProgram();let m,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Br).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Br).join(`
`),p.length>0&&(p+=`
`)):(m=[Ju(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Br).join(`
`),p=[Ju(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ni?"#define TONE_MAPPING":"",t.toneMapping!==Ni?Je.tonemapping_pars_fragment:"",t.toneMapping!==Ni?My("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,Sy("linearToOutputTexel",t.outputColorSpace),Ey(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Br).join(`
`)),o=Ul(o),o=ju(o,t),o=Zu(o,t),a=Ul(a),a=ju(a,t),a=Zu(a,t),o=Ku(o),a=Ku(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===nu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===nu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const v=x+m+o,S=x+p+a,A=qu(s,s.VERTEX_SHADER,v),T=qu(s,s.FRAGMENT_SHADER,S);s.attachShader(_,A),s.attachShader(_,T),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function P(D){if(i.debug.checkShaderErrors){const k=s.getProgramInfoLog(_)||"",I=s.getShaderInfoLog(A)||"",B=s.getShaderInfoLog(T)||"",z=k.trim(),H=I.trim(),te=B.trim();let X=!0,re=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,A,T);else{const ae=Yu(s,A,"vertex"),Se=Yu(s,T,"fragment");Ct("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+z+`
`+ae+`
`+Se)}else z!==""?Ye("WebGLProgram: Program Info Log:",z):(H===""||te==="")&&(re=!1);re&&(D.diagnostics={runnable:X,programLog:z,vertexShader:{log:H,prefix:m},fragmentShader:{log:te,prefix:p}})}s.deleteShader(A),s.deleteShader(T),U=new aa(s,_),M=wy(s,_)}let U;this.getUniforms=function(){return U===void 0&&P(this),U};let M;this.getAttributes=function(){return M===void 0&&P(this),M};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(_,_y)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=vy++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=T,this}let By=0;class zy{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Vy(e),t.set(e,n)),n}}class Vy{constructor(e){this.id=By++,this.code=e,this.usedTimes=0}}function Gy(i,e,t,n,s,r,o){const a=new id,c=new zy,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,b,D,k,I){const B=k.fog,z=I.geometry,H=M.isMeshStandardMaterial?k.environment:null,te=(M.isMeshStandardMaterial?t:e).get(M.envMap||H),X=te&&te.mapping===wa?te.image.height:null,re=g[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&Ye("WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));const ae=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Se=ae!==void 0?ae.length:0;let je=0;z.morphAttributes.position!==void 0&&(je=1),z.morphAttributes.normal!==void 0&&(je=2),z.morphAttributes.color!==void 0&&(je=3);let et,nt,st,$;if(re){const ht=Kn[re];et=ht.vertexShader,nt=ht.fragmentShader}else et=M.vertexShader,nt=M.fragmentShader,c.update(M),st=c.getVertexShaderID(M),$=c.getFragmentShaderID(M);const j=i.getRenderTarget(),oe=i.state.buffers.depth.getReversed(),Le=I.isInstancedMesh===!0,Ee=I.isBatchedMesh===!0,qe=!!M.map,pt=!!M.matcap,Ve=!!te,J=!!M.aoMap,w=!!M.lightMap,K=!!M.bumpMap,se=!!M.normalMap,he=!!M.displacementMap,ne=!!M.emissiveMap,Te=!!M.metalnessMap,pe=!!M.roughnessMap,ye=M.anisotropy>0,C=M.clearcoat>0,y=M.dispersion>0,O=M.iridescence>0,q=M.sheen>0,Z=M.transmission>0,W=ye&&!!M.anisotropyMap,De=C&&!!M.clearcoatMap,me=C&&!!M.clearcoatNormalMap,Ue=C&&!!M.clearcoatRoughnessMap,Pe=O&&!!M.iridescenceMap,Q=O&&!!M.iridescenceThicknessMap,ue=q&&!!M.sheenColorMap,ze=q&&!!M.sheenRoughnessMap,Oe=!!M.specularMap,ve=!!M.specularColorMap,We=!!M.specularIntensityMap,L=Z&&!!M.transmissionMap,ge=Z&&!!M.thicknessMap,fe=!!M.gradientMap,de=!!M.alphaMap,ie=M.alphaTest>0,Y=!!M.alphaHash,we=!!M.extensions;let $e=Ni;M.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&($e=i.toneMapping);const gt={shaderID:re,shaderType:M.type,shaderName:M.name,vertexShader:et,fragmentShader:nt,defines:M.defines,customVertexShaderID:st,customFragmentShaderID:$,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:Ee,batchingColor:Ee&&I._colorsTexture!==null,instancing:Le,instancingColor:Le&&I.instanceColor!==null,instancingMorph:Le&&I.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:lr,alphaToCoverage:!!M.alphaToCoverage,map:qe,matcap:pt,envMap:Ve,envMapMode:Ve&&te.mapping,envMapCubeUVHeight:X,aoMap:J,lightMap:w,bumpMap:K,normalMap:se,displacementMap:f&&he,emissiveMap:ne,normalMapObjectSpace:se&&M.normalMapType===Vp,normalMapTangentSpace:se&&M.normalMapType===xh,metalnessMap:Te,roughnessMap:pe,anisotropy:ye,anisotropyMap:W,clearcoat:C,clearcoatMap:De,clearcoatNormalMap:me,clearcoatRoughnessMap:Ue,dispersion:y,iridescence:O,iridescenceMap:Pe,iridescenceThicknessMap:Q,sheen:q,sheenColorMap:ue,sheenRoughnessMap:ze,specularMap:Oe,specularColorMap:ve,specularIntensityMap:We,transmission:Z,transmissionMap:L,thicknessMap:ge,gradientMap:fe,opaque:M.transparent===!1&&M.blending===Qs&&M.alphaToCoverage===!1,alphaMap:de,alphaTest:ie,alphaHash:Y,combine:M.combine,mapUv:qe&&_(M.map.channel),aoMapUv:J&&_(M.aoMap.channel),lightMapUv:w&&_(M.lightMap.channel),bumpMapUv:K&&_(M.bumpMap.channel),normalMapUv:se&&_(M.normalMap.channel),displacementMapUv:he&&_(M.displacementMap.channel),emissiveMapUv:ne&&_(M.emissiveMap.channel),metalnessMapUv:Te&&_(M.metalnessMap.channel),roughnessMapUv:pe&&_(M.roughnessMap.channel),anisotropyMapUv:W&&_(M.anisotropyMap.channel),clearcoatMapUv:De&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:me&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ue&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Pe&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:Q&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:ze&&_(M.sheenRoughnessMap.channel),specularMapUv:Oe&&_(M.specularMap.channel),specularColorMapUv:ve&&_(M.specularColorMap.channel),specularIntensityMapUv:We&&_(M.specularIntensityMap.channel),transmissionMapUv:L&&_(M.transmissionMap.channel),thicknessMapUv:ge&&_(M.thicknessMap.channel),alphaMapUv:de&&_(M.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(se||ye),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!z.attributes.uv&&(qe||de),fog:!!B,useFog:M.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:oe,skinning:I.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:je,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:$e,decodeVideoTexture:qe&&M.map.isVideoTexture===!0&&at.getTransfer(M.map.colorSpace)===ft,decodeVideoTextureEmissive:ne&&M.emissiveMap.isVideoTexture===!0&&at.getTransfer(M.emissiveMap.colorSpace)===ft,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Jn,flipSided:M.side===en,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:we&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(we&&M.extensions.multiDraw===!0||Ee)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return gt.vertexUv1s=l.has(1),gt.vertexUv2s=l.has(2),gt.vertexUv3s=l.has(3),l.clear(),gt}function p(M){const b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(const D in M.defines)b.push(D),b.push(M.defines[D]);return M.isRawShaderMaterial===!1&&(x(b,M),v(b,M),b.push(i.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function x(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function v(M,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),M.push(a.mask)}function S(M){const b=g[M.type];let D;if(b){const k=Kn[b];D=Lm.clone(k.uniforms)}else D=M.uniforms;return D}function A(M,b){let D;for(let k=0,I=h.length;k<I;k++){const B=h[k];if(B.cacheKey===b){D=B,++D.usedTimes;break}}return D===void 0&&(D=new ky(i,b,M,r),h.push(D)),D}function T(M){if(--M.usedTimes===0){const b=h.indexOf(M);h[b]=h[h.length-1],h.pop(),M.destroy()}}function P(M){c.remove(M)}function U(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:S,acquireProgram:A,releaseProgram:T,releaseShaderCache:P,programs:h,dispose:U}}function Hy(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Wy(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Qu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ef(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,f,d,g,_,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),e++,p}function a(u,f,d,g,_,m){const p=o(u,f,d,g,_,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(u,f,d,g,_,m){const p=o(u,f,d,g,_,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,f){t.length>1&&t.sort(u||Wy),n.length>1&&n.sort(f||Qu),s.length>1&&s.sort(f||Qu)}function h(){for(let u=e,f=i.length;u<f;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Xy(){let i=new WeakMap;function e(n,s){const r=i.get(n);let o;return r===void 0?(o=new ef,i.set(n,[o])):s>=r.length?(o=new ef,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function qy(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new R,color:new Xe};break;case"SpotLight":t={position:new R,direction:new R,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new R,halfWidth:new R,halfHeight:new R};break}return i[e.id]=t,t}}}function $y(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Yy=0;function jy(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Zy(i){const e=new qy,t=$y(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new R);const s=new R,r=new it,o=new it;function a(l){let h=0,u=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,g=0,_=0,m=0,p=0,x=0,v=0,S=0,A=0,T=0,P=0;l.sort(jy);for(let M=0,b=l.length;M<b;M++){const D=l[M],k=D.color,I=D.intensity,B=D.distance,z=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=k.r*I,u+=k.g*I,f+=k.b*I;else if(D.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(D.sh.coefficients[H],I);P++}else if(D.isDirectionalLight){const H=e.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const te=D.shadow,X=t.get(D);X.shadowIntensity=te.intensity,X.shadowBias=te.bias,X.shadowNormalBias=te.normalBias,X.shadowRadius=te.radius,X.shadowMapSize=te.mapSize,n.directionalShadow[d]=X,n.directionalShadowMap[d]=z,n.directionalShadowMatrix[d]=D.shadow.matrix,x++}n.directional[d]=H,d++}else if(D.isSpotLight){const H=e.get(D);H.position.setFromMatrixPosition(D.matrixWorld),H.color.copy(k).multiplyScalar(I),H.distance=B,H.coneCos=Math.cos(D.angle),H.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),H.decay=D.decay,n.spot[_]=H;const te=D.shadow;if(D.map&&(n.spotLightMap[A]=D.map,A++,te.updateMatrices(D),D.castShadow&&T++),n.spotLightMatrix[_]=te.matrix,D.castShadow){const X=t.get(D);X.shadowIntensity=te.intensity,X.shadowBias=te.bias,X.shadowNormalBias=te.normalBias,X.shadowRadius=te.radius,X.shadowMapSize=te.mapSize,n.spotShadow[_]=X,n.spotShadowMap[_]=z,S++}_++}else if(D.isRectAreaLight){const H=e.get(D);H.color.copy(k).multiplyScalar(I),H.halfWidth.set(D.width*.5,0,0),H.halfHeight.set(0,D.height*.5,0),n.rectArea[m]=H,m++}else if(D.isPointLight){const H=e.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),H.distance=D.distance,H.decay=D.decay,D.castShadow){const te=D.shadow,X=t.get(D);X.shadowIntensity=te.intensity,X.shadowBias=te.bias,X.shadowNormalBias=te.normalBias,X.shadowRadius=te.radius,X.shadowMapSize=te.mapSize,X.shadowCameraNear=te.camera.near,X.shadowCameraFar=te.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=D.shadow.matrix,v++}n.point[g]=H,g++}else if(D.isHemisphereLight){const H=e.get(D);H.skyColor.copy(D.color).multiplyScalar(I),H.groundColor.copy(D.groundColor).multiplyScalar(I),n.hemi[p]=H,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xe.LTC_FLOAT_1,n.rectAreaLTC2=xe.LTC_FLOAT_2):(n.rectAreaLTC1=xe.LTC_HALF_1,n.rectAreaLTC2=xe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const U=n.hash;(U.directionalLength!==d||U.pointLength!==g||U.spotLength!==_||U.rectAreaLength!==m||U.hemiLength!==p||U.numDirectionalShadows!==x||U.numPointShadows!==v||U.numSpotShadows!==S||U.numSpotMaps!==A||U.numLightProbes!==P)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=S+A-T,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=P,U.directionalLength=d,U.pointLength=g,U.spotLength=_,U.rectAreaLength=m,U.hemiLength=p,U.numDirectionalShadows=x,U.numPointShadows=v,U.numSpotShadows=S,U.numSpotMaps=A,U.numLightProbes=P,n.version=Yy++)}function c(l,h){let u=0,f=0,d=0,g=0,_=0;const m=h.matrixWorldInverse;for(let p=0,x=l.length;p<x;p++){const v=l[p];if(v.isDirectionalLight){const S=n.directional[u];S.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),u++}else if(v.isSpotLight){const S=n.spot[d];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),d++}else if(v.isRectAreaLight){const S=n.rectArea[g];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),S.halfWidth.set(v.width*.5,0,0),S.halfHeight.set(0,v.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){const S=n.point[f];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){const S=n.hemi[_];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:n}}function tf(i){const e=new Zy(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Ky(i){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new tf(i),e.set(s,[a])):r>=o.length?(a=new tf(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const Jy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qy=`uniform sampler2D shadow_pass;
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
}`;function eb(i,e,t){let n=new yh;const s=new ce,r=new ce,o=new dt,a=new Mx({depthPacking:zp}),c=new Ex,l={},h=t.maxTextureSize,u={[Vi]:en,[en]:Vi,[Jn]:Jn},f=new oi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:Jy,fragmentShader:Qy}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new rn;g.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Ze(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wf;let p=this.type;this.render=function(T,P,U){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const M=i.getRenderTarget(),b=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),k=i.state;k.setBlending(yi),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const I=p!==xi&&this.type===xi,B=p===xi&&this.type!==xi;for(let z=0,H=T.length;z<H;z++){const te=T[z],X=te.shadow;if(X===void 0){Ye("WebGLShadowMap:",te,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);const re=X.getFrameExtents();if(s.multiply(re),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/re.x),s.x=r.x*re.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/re.y),s.y=r.y*re.y,X.mapSize.y=r.y)),X.map===null||I===!0||B===!0){const Se=this.type!==xi?{minFilter:Dn,magFilter:Dn}:{};X.map!==null&&X.map.dispose(),X.map=new us(s.x,s.y,Se),X.map.texture.name=te.name+".shadowMap",X.camera.updateProjectionMatrix()}i.setRenderTarget(X.map),i.clear();const ae=X.getViewportCount();for(let Se=0;Se<ae;Se++){const je=X.getViewport(Se);o.set(r.x*je.x,r.y*je.y,r.x*je.z,r.y*je.w),k.viewport(o),X.updateMatrices(te,Se),n=X.getFrustum(),S(P,U,X.camera,te,this.type)}X.isPointLightShadow!==!0&&this.type===xi&&x(X,U),X.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(M,b,D)};function x(T,P){const U=e.update(_);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new us(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(P,null,U,f,_,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(P,null,U,d,_,null)}function v(T,P,U,M){let b=null;const D=U.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(D!==void 0)b=D;else if(b=U.isPointLight===!0?c:a,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){const k=b.uuid,I=P.uuid;let B=l[k];B===void 0&&(B={},l[k]=B);let z=B[I];z===void 0&&(z=b.clone(),B[I]=z,P.addEventListener("dispose",A)),b=z}if(b.visible=P.visible,b.wireframe=P.wireframe,M===xi?b.side=P.shadowSide!==null?P.shadowSide:P.side:b.side=P.shadowSide!==null?P.shadowSide:u[P.side],b.alphaMap=P.alphaMap,b.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,b.map=P.map,b.clipShadows=P.clipShadows,b.clippingPlanes=P.clippingPlanes,b.clipIntersection=P.clipIntersection,b.displacementMap=P.displacementMap,b.displacementScale=P.displacementScale,b.displacementBias=P.displacementBias,b.wireframeLinewidth=P.wireframeLinewidth,b.linewidth=P.linewidth,U.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const k=i.properties.get(b);k.light=U}return b}function S(T,P,U,M,b){if(T.visible===!1)return;if(T.layers.test(P.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&b===xi)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,T.matrixWorld);const I=e.update(T),B=T.material;if(Array.isArray(B)){const z=I.groups;for(let H=0,te=z.length;H<te;H++){const X=z[H],re=B[X.materialIndex];if(re&&re.visible){const ae=v(T,re,M,b);T.onBeforeShadow(i,T,P,U,I,ae,X),i.renderBufferDirect(U,null,I,ae,T,X),T.onAfterShadow(i,T,P,U,I,ae,X)}}}else if(B.visible){const z=v(T,B,M,b);T.onBeforeShadow(i,T,P,U,I,z,null),i.renderBufferDirect(U,null,I,z,T,null),T.onAfterShadow(i,T,P,U,I,z,null)}}const k=T.children;for(let I=0,B=k.length;I<B;I++)S(k[I],P,U,M,b)}function A(T){T.target.removeEventListener("dispose",A);for(const U in l){const M=l[U],b=T.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}const tb={[Wc]:Xc,[qc]:jc,[$c]:Zc,[or]:Yc,[Xc]:Wc,[jc]:qc,[Zc]:$c,[Yc]:or};function nb(i,e){function t(){let L=!1;const ge=new dt;let fe=null;const de=new dt(0,0,0,0);return{setMask:function(ie){fe!==ie&&!L&&(i.colorMask(ie,ie,ie,ie),fe=ie)},setLocked:function(ie){L=ie},setClear:function(ie,Y,we,$e,gt){gt===!0&&(ie*=$e,Y*=$e,we*=$e),ge.set(ie,Y,we,$e),de.equals(ge)===!1&&(i.clearColor(ie,Y,we,$e),de.copy(ge))},reset:function(){L=!1,fe=null,de.set(-1,0,0,0)}}}function n(){let L=!1,ge=!1,fe=null,de=null,ie=null;return{setReversed:function(Y){if(ge!==Y){const we=e.get("EXT_clip_control");Y?we.clipControlEXT(we.LOWER_LEFT_EXT,we.ZERO_TO_ONE_EXT):we.clipControlEXT(we.LOWER_LEFT_EXT,we.NEGATIVE_ONE_TO_ONE_EXT),ge=Y;const $e=ie;ie=null,this.setClear($e)}},getReversed:function(){return ge},setTest:function(Y){Y?j(i.DEPTH_TEST):oe(i.DEPTH_TEST)},setMask:function(Y){fe!==Y&&!L&&(i.depthMask(Y),fe=Y)},setFunc:function(Y){if(ge&&(Y=tb[Y]),de!==Y){switch(Y){case Wc:i.depthFunc(i.NEVER);break;case Xc:i.depthFunc(i.ALWAYS);break;case qc:i.depthFunc(i.LESS);break;case or:i.depthFunc(i.LEQUAL);break;case $c:i.depthFunc(i.EQUAL);break;case Yc:i.depthFunc(i.GEQUAL);break;case jc:i.depthFunc(i.GREATER);break;case Zc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}de=Y}},setLocked:function(Y){L=Y},setClear:function(Y){ie!==Y&&(ge&&(Y=1-Y),i.clearDepth(Y),ie=Y)},reset:function(){L=!1,fe=null,de=null,ie=null,ge=!1}}}function s(){let L=!1,ge=null,fe=null,de=null,ie=null,Y=null,we=null,$e=null,gt=null;return{setTest:function(ht){L||(ht?j(i.STENCIL_TEST):oe(i.STENCIL_TEST))},setMask:function(ht){ge!==ht&&!L&&(i.stencilMask(ht),ge=ht)},setFunc:function(ht,Zn,kn){(fe!==ht||de!==Zn||ie!==kn)&&(i.stencilFunc(ht,Zn,kn),fe=ht,de=Zn,ie=kn)},setOp:function(ht,Zn,kn){(Y!==ht||we!==Zn||$e!==kn)&&(i.stencilOp(ht,Zn,kn),Y=ht,we=Zn,$e=kn)},setLocked:function(ht){L=ht},setClear:function(ht){gt!==ht&&(i.clearStencil(ht),gt=ht)},reset:function(){L=!1,ge=null,fe=null,de=null,ie=null,Y=null,we=null,$e=null,gt=null}}}const r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,x=null,v=null,S=null,A=null,T=null,P=new Xe(0,0,0),U=0,M=!1,b=null,D=null,k=null,I=null,B=null;const z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,te=0;const X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(X)[1]),H=te>=1):X.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),H=te>=2);let re=null,ae={};const Se=i.getParameter(i.SCISSOR_BOX),je=i.getParameter(i.VIEWPORT),et=new dt().fromArray(Se),nt=new dt().fromArray(je);function st(L,ge,fe,de){const ie=new Uint8Array(4),Y=i.createTexture();i.bindTexture(L,Y),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let we=0;we<fe;we++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(ge,0,i.RGBA,1,1,de,0,i.RGBA,i.UNSIGNED_BYTE,ie):i.texImage2D(ge+we,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ie);return Y}const $={};$[i.TEXTURE_2D]=st(i.TEXTURE_2D,i.TEXTURE_2D,1),$[i.TEXTURE_CUBE_MAP]=st(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[i.TEXTURE_2D_ARRAY]=st(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$[i.TEXTURE_3D]=st(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(i.DEPTH_TEST),o.setFunc(or),K(!1),se(Jh),j(i.CULL_FACE),J(yi);function j(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function oe(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function Le(L,ge){return u[L]!==ge?(i.bindFramebuffer(L,ge),u[L]=ge,L===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ge),L===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ge),!0):!1}function Ee(L,ge){let fe=d,de=!1;if(L){fe=f.get(ge),fe===void 0&&(fe=[],f.set(ge,fe));const ie=L.textures;if(fe.length!==ie.length||fe[0]!==i.COLOR_ATTACHMENT0){for(let Y=0,we=ie.length;Y<we;Y++)fe[Y]=i.COLOR_ATTACHMENT0+Y;fe.length=ie.length,de=!0}}else fe[0]!==i.BACK&&(fe[0]=i.BACK,de=!0);de&&i.drawBuffers(fe)}function qe(L){return g!==L?(i.useProgram(L),g=L,!0):!1}const pt={[ss]:i.FUNC_ADD,[dp]:i.FUNC_SUBTRACT,[pp]:i.FUNC_REVERSE_SUBTRACT};pt[mp]=i.MIN,pt[xp]=i.MAX;const Ve={[gp]:i.ZERO,[_p]:i.ONE,[vp]:i.SRC_COLOR,[Gc]:i.SRC_ALPHA,[Tp]:i.SRC_ALPHA_SATURATE,[Mp]:i.DST_COLOR,[bp]:i.DST_ALPHA,[yp]:i.ONE_MINUS_SRC_COLOR,[Hc]:i.ONE_MINUS_SRC_ALPHA,[Ep]:i.ONE_MINUS_DST_COLOR,[Sp]:i.ONE_MINUS_DST_ALPHA,[Cp]:i.CONSTANT_COLOR,[wp]:i.ONE_MINUS_CONSTANT_COLOR,[Ap]:i.CONSTANT_ALPHA,[Rp]:i.ONE_MINUS_CONSTANT_ALPHA};function J(L,ge,fe,de,ie,Y,we,$e,gt,ht){if(L===yi){_===!0&&(oe(i.BLEND),_=!1);return}if(_===!1&&(j(i.BLEND),_=!0),L!==fp){if(L!==m||ht!==M){if((p!==ss||S!==ss)&&(i.blendEquation(i.FUNC_ADD),p=ss,S=ss),ht)switch(L){case Qs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ti:i.blendFunc(i.ONE,i.ONE);break;case Qh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case eu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ct("WebGLState: Invalid blending: ",L);break}else switch(L){case Qs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ti:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Qh:Ct("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case eu:Ct("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ct("WebGLState: Invalid blending: ",L);break}x=null,v=null,A=null,T=null,P.set(0,0,0),U=0,m=L,M=ht}return}ie=ie||ge,Y=Y||fe,we=we||de,(ge!==p||ie!==S)&&(i.blendEquationSeparate(pt[ge],pt[ie]),p=ge,S=ie),(fe!==x||de!==v||Y!==A||we!==T)&&(i.blendFuncSeparate(Ve[fe],Ve[de],Ve[Y],Ve[we]),x=fe,v=de,A=Y,T=we),($e.equals(P)===!1||gt!==U)&&(i.blendColor($e.r,$e.g,$e.b,gt),P.copy($e),U=gt),m=L,M=!1}function w(L,ge){L.side===Jn?oe(i.CULL_FACE):j(i.CULL_FACE);let fe=L.side===en;ge&&(fe=!fe),K(fe),L.blending===Qs&&L.transparent===!1?J(yi):J(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);const de=L.stencilWrite;a.setTest(de),de&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ne(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):oe(i.SAMPLE_ALPHA_TO_COVERAGE)}function K(L){b!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),b=L)}function se(L){L!==hp?(j(i.CULL_FACE),L!==D&&(L===Jh?i.cullFace(i.BACK):L===up?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):oe(i.CULL_FACE),D=L}function he(L){L!==k&&(H&&i.lineWidth(L),k=L)}function ne(L,ge,fe){L?(j(i.POLYGON_OFFSET_FILL),(I!==ge||B!==fe)&&(i.polygonOffset(ge,fe),I=ge,B=fe)):oe(i.POLYGON_OFFSET_FILL)}function Te(L){L?j(i.SCISSOR_TEST):oe(i.SCISSOR_TEST)}function pe(L){L===void 0&&(L=i.TEXTURE0+z-1),re!==L&&(i.activeTexture(L),re=L)}function ye(L,ge,fe){fe===void 0&&(re===null?fe=i.TEXTURE0+z-1:fe=re);let de=ae[fe];de===void 0&&(de={type:void 0,texture:void 0},ae[fe]=de),(de.type!==L||de.texture!==ge)&&(re!==fe&&(i.activeTexture(fe),re=fe),i.bindTexture(L,ge||$[L]),de.type=L,de.texture=ge)}function C(){const L=ae[re];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function y(){try{i.compressedTexImage2D(...arguments)}catch(L){L("WebGLState:",L)}}function O(){try{i.compressedTexImage3D(...arguments)}catch(L){L("WebGLState:",L)}}function q(){try{i.texSubImage2D(...arguments)}catch(L){L("WebGLState:",L)}}function Z(){try{i.texSubImage3D(...arguments)}catch(L){L("WebGLState:",L)}}function W(){try{i.compressedTexSubImage2D(...arguments)}catch(L){L("WebGLState:",L)}}function De(){try{i.compressedTexSubImage3D(...arguments)}catch(L){L("WebGLState:",L)}}function me(){try{i.texStorage2D(...arguments)}catch(L){L("WebGLState:",L)}}function Ue(){try{i.texStorage3D(...arguments)}catch(L){L("WebGLState:",L)}}function Pe(){try{i.texImage2D(...arguments)}catch(L){L("WebGLState:",L)}}function Q(){try{i.texImage3D(...arguments)}catch(L){L("WebGLState:",L)}}function ue(L){et.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),et.copy(L))}function ze(L){nt.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),nt.copy(L))}function Oe(L,ge){let fe=l.get(ge);fe===void 0&&(fe=new WeakMap,l.set(ge,fe));let de=fe.get(L);de===void 0&&(de=i.getUniformBlockIndex(ge,L.name),fe.set(L,de))}function ve(L,ge){const de=l.get(ge).get(L);c.get(ge)!==de&&(i.uniformBlockBinding(ge,de,L.__bindingPointIndex),c.set(ge,de))}function We(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},re=null,ae={},u={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,x=null,v=null,S=null,A=null,T=null,P=new Xe(0,0,0),U=0,M=!1,b=null,D=null,k=null,I=null,B=null,et.set(0,0,i.canvas.width,i.canvas.height),nt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:j,disable:oe,bindFramebuffer:Le,drawBuffers:Ee,useProgram:qe,setBlending:J,setMaterial:w,setFlipSided:K,setCullFace:se,setLineWidth:he,setPolygonOffset:ne,setScissorTest:Te,activeTexture:pe,bindTexture:ye,unbindTexture:C,compressedTexImage2D:y,compressedTexImage3D:O,texImage2D:Pe,texImage3D:Q,updateUBOMapping:Oe,uniformBlockBinding:ve,texStorage2D:me,texStorage3D:Ue,texSubImage2D:q,texSubImage3D:Z,compressedTexSubImage2D:W,compressedTexSubImage3D:De,scissor:ue,viewport:ze,reset:We}}function ib(i,e,t,n,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ce,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,y){return d?new OffscreenCanvas(C,y):_a("canvas")}function _(C,y,O){let q=1;const Z=ye(C);if((Z.width>O||Z.height>O)&&(q=O/Math.max(Z.width,Z.height)),q<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const W=Math.floor(q*Z.width),De=Math.floor(q*Z.height);u===void 0&&(u=g(W,De));const me=y?g(W,De):u;return me.width=W,me.height=De,me.getContext("2d").drawImage(C,0,0,W,De),Ye("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+W+"x"+De+")."),me}else return"data"in C&&Ye("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){i.generateMipmap(C)}function x(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(C,y,O,q,Z=!1){if(C!==null){if(i[C]!==void 0)return i[C];Ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let W=y;if(y===i.RED&&(O===i.FLOAT&&(W=i.R32F),O===i.HALF_FLOAT&&(W=i.R16F),O===i.UNSIGNED_BYTE&&(W=i.R8)),y===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(W=i.R8UI),O===i.UNSIGNED_SHORT&&(W=i.R16UI),O===i.UNSIGNED_INT&&(W=i.R32UI),O===i.BYTE&&(W=i.R8I),O===i.SHORT&&(W=i.R16I),O===i.INT&&(W=i.R32I)),y===i.RG&&(O===i.FLOAT&&(W=i.RG32F),O===i.HALF_FLOAT&&(W=i.RG16F),O===i.UNSIGNED_BYTE&&(W=i.RG8)),y===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(W=i.RG8UI),O===i.UNSIGNED_SHORT&&(W=i.RG16UI),O===i.UNSIGNED_INT&&(W=i.RG32UI),O===i.BYTE&&(W=i.RG8I),O===i.SHORT&&(W=i.RG16I),O===i.INT&&(W=i.RG32I)),y===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(W=i.RGB8UI),O===i.UNSIGNED_SHORT&&(W=i.RGB16UI),O===i.UNSIGNED_INT&&(W=i.RGB32UI),O===i.BYTE&&(W=i.RGB8I),O===i.SHORT&&(W=i.RGB16I),O===i.INT&&(W=i.RGB32I)),y===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(W=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(W=i.RGBA16UI),O===i.UNSIGNED_INT&&(W=i.RGBA32UI),O===i.BYTE&&(W=i.RGBA8I),O===i.SHORT&&(W=i.RGBA16I),O===i.INT&&(W=i.RGBA32I)),y===i.RGB&&(O===i.UNSIGNED_INT_5_9_9_9_REV&&(W=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(W=i.R11F_G11F_B10F)),y===i.RGBA){const De=Z?xa:at.getTransfer(q);O===i.FLOAT&&(W=i.RGBA32F),O===i.HALF_FLOAT&&(W=i.RGBA16F),O===i.UNSIGNED_BYTE&&(W=De===ft?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(W=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(W=i.RGB5_A1)}return(W===i.R16F||W===i.R32F||W===i.RG16F||W===i.RG32F||W===i.RGBA16F||W===i.RGBA32F)&&e.get("EXT_color_buffer_float"),W}function S(C,y){let O;return C?y===null||y===hs||y===eo?O=i.DEPTH24_STENCIL8:y===Qn?O=i.DEPTH32F_STENCIL8:y===Qr&&(O=i.DEPTH24_STENCIL8,Ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===hs||y===eo?O=i.DEPTH_COMPONENT24:y===Qn?O=i.DEPTH_COMPONENT32F:y===Qr&&(O=i.DEPTH_COMPONENT16),O}function A(C,y){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==Dn&&C.minFilter!==On?Math.log2(Math.max(y.width,y.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?y.mipmaps.length:1}function T(C){const y=C.target;y.removeEventListener("dispose",T),U(y),y.isVideoTexture&&h.delete(y)}function P(C){const y=C.target;y.removeEventListener("dispose",P),b(y)}function U(C){const y=n.get(C);if(y.__webglInit===void 0)return;const O=C.source,q=f.get(O);if(q){const Z=q[y.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&M(C),Object.keys(q).length===0&&f.delete(O)}n.remove(C)}function M(C){const y=n.get(C);i.deleteTexture(y.__webglTexture);const O=C.source,q=f.get(O);delete q[y.__cacheKey],o.memory.textures--}function b(C){const y=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(y.__webglFramebuffer[q]))for(let Z=0;Z<y.__webglFramebuffer[q].length;Z++)i.deleteFramebuffer(y.__webglFramebuffer[q][Z]);else i.deleteFramebuffer(y.__webglFramebuffer[q]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[q])}else{if(Array.isArray(y.__webglFramebuffer))for(let q=0;q<y.__webglFramebuffer.length;q++)i.deleteFramebuffer(y.__webglFramebuffer[q]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let q=0;q<y.__webglColorRenderbuffer.length;q++)y.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[q]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const O=C.textures;for(let q=0,Z=O.length;q<Z;q++){const W=n.get(O[q]);W.__webglTexture&&(i.deleteTexture(W.__webglTexture),o.memory.textures--),n.remove(O[q])}n.remove(C)}let D=0;function k(){D=0}function I(){const C=D;return C>=s.maxTextures&&Ye("WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),D+=1,C}function B(C){const y=[];return y.push(C.wrapS),y.push(C.wrapT),y.push(C.wrapR||0),y.push(C.magFilter),y.push(C.minFilter),y.push(C.anisotropy),y.push(C.internalFormat),y.push(C.format),y.push(C.type),y.push(C.generateMipmaps),y.push(C.premultiplyAlpha),y.push(C.flipY),y.push(C.unpackAlignment),y.push(C.colorSpace),y.join()}function z(C,y){const O=n.get(C);if(C.isVideoTexture&&Te(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&O.__version!==C.version){const q=C.image;if(q===null)Ye("WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)Ye("WebGLRenderer: Texture marked for update but image is incomplete");else{$(O,C,y);return}}else C.isExternalTexture&&(O.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+y)}function H(C,y){const O=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&O.__version!==C.version){$(O,C,y);return}else C.isExternalTexture&&(O.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+y)}function te(C,y){const O=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&O.__version!==C.version){$(O,C,y);return}t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+y)}function X(C,y){const O=n.get(C);if(C.version>0&&O.__version!==C.version){j(O,C,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+y)}const re={[Jr]:i.REPEAT,[_i]:i.CLAMP_TO_EDGE,[Qc]:i.MIRRORED_REPEAT},ae={[Dn]:i.NEAREST,[kp]:i.NEAREST_MIPMAP_NEAREST,[yo]:i.NEAREST_MIPMAP_LINEAR,[On]:i.LINEAR,[Xa]:i.LINEAR_MIPMAP_NEAREST,[Di]:i.LINEAR_MIPMAP_LINEAR},Se={[Gp]:i.NEVER,[Yp]:i.ALWAYS,[Hp]:i.LESS,[ed]:i.LEQUAL,[Wp]:i.EQUAL,[$p]:i.GEQUAL,[Xp]:i.GREATER,[qp]:i.NOTEQUAL};function je(C,y){if(y.type===Qn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===On||y.magFilter===Xa||y.magFilter===yo||y.magFilter===Di||y.minFilter===On||y.minFilter===Xa||y.minFilter===yo||y.minFilter===Di)&&Ye("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,re[y.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,re[y.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,re[y.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,ae[y.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,ae[y.minFilter]),y.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Se[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Dn||y.minFilter!==yo&&y.minFilter!==Di||y.type===Qn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const O=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function et(C,y){let O=!1;C.__webglInit===void 0&&(C.__webglInit=!0,y.addEventListener("dispose",T));const q=y.source;let Z=f.get(q);Z===void 0&&(Z={},f.set(q,Z));const W=B(y);if(W!==C.__cacheKey){Z[W]===void 0&&(Z[W]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,O=!0),Z[W].usedTimes++;const De=Z[C.__cacheKey];De!==void 0&&(Z[C.__cacheKey].usedTimes--,De.usedTimes===0&&M(y)),C.__cacheKey=W,C.__webglTexture=Z[W].texture}return O}function nt(C,y,O){return Math.floor(Math.floor(C/O)/y)}function st(C,y,O,q){const W=C.updateRanges;if(W.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,O,q,y.data);else{W.sort((Q,ue)=>Q.start-ue.start);let De=0;for(let Q=1;Q<W.length;Q++){const ue=W[De],ze=W[Q],Oe=ue.start+ue.count,ve=nt(ze.start,y.width,4),We=nt(ue.start,y.width,4);ze.start<=Oe+1&&ve===We&&nt(ze.start+ze.count-1,y.width,4)===ve?ue.count=Math.max(ue.count,ze.start+ze.count-ue.start):(++De,W[De]=ze)}W.length=De+1;const me=i.getParameter(i.UNPACK_ROW_LENGTH),Ue=i.getParameter(i.UNPACK_SKIP_PIXELS),Pe=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let Q=0,ue=W.length;Q<ue;Q++){const ze=W[Q],Oe=Math.floor(ze.start/4),ve=Math.ceil(ze.count/4),We=Oe%y.width,L=Math.floor(Oe/y.width),ge=ve,fe=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,We),i.pixelStorei(i.UNPACK_SKIP_ROWS,L),t.texSubImage2D(i.TEXTURE_2D,0,We,L,ge,fe,O,q,y.data)}C.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,me),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ue),i.pixelStorei(i.UNPACK_SKIP_ROWS,Pe)}}function $(C,y,O){let q=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(q=i.TEXTURE_3D);const Z=et(C,y),W=y.source;t.bindTexture(q,C.__webglTexture,i.TEXTURE0+O);const De=n.get(W);if(W.version!==De.__version||Z===!0){t.activeTexture(i.TEXTURE0+O);const me=at.getPrimaries(at.workingColorSpace),Ue=y.colorSpace===Pi?null:at.getPrimaries(y.colorSpace),Pe=y.colorSpace===Pi||me===Ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let Q=_(y.image,!1,s.maxTextureSize);Q=pe(y,Q);const ue=r.convert(y.format,y.colorSpace),ze=r.convert(y.type);let Oe=v(y.internalFormat,ue,ze,y.colorSpace,y.isVideoTexture);je(q,y);let ve;const We=y.mipmaps,L=y.isVideoTexture!==!0,ge=De.__version===void 0||Z===!0,fe=W.dataReady,de=A(y,Q);if(y.isDepthTexture)Oe=S(y.format===no,y.type),ge&&(L?t.texStorage2D(i.TEXTURE_2D,1,Oe,Q.width,Q.height):t.texImage2D(i.TEXTURE_2D,0,Oe,Q.width,Q.height,0,ue,ze,null));else if(y.isDataTexture)if(We.length>0){L&&ge&&t.texStorage2D(i.TEXTURE_2D,de,Oe,We[0].width,We[0].height);for(let ie=0,Y=We.length;ie<Y;ie++)ve=We[ie],L?fe&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,ve.width,ve.height,ue,ze,ve.data):t.texImage2D(i.TEXTURE_2D,ie,Oe,ve.width,ve.height,0,ue,ze,ve.data);y.generateMipmaps=!1}else L?(ge&&t.texStorage2D(i.TEXTURE_2D,de,Oe,Q.width,Q.height),fe&&st(y,Q,ue,ze)):t.texImage2D(i.TEXTURE_2D,0,Oe,Q.width,Q.height,0,ue,ze,Q.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){L&&ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,de,Oe,We[0].width,We[0].height,Q.depth);for(let ie=0,Y=We.length;ie<Y;ie++)if(ve=We[ie],y.format!==$n)if(ue!==null)if(L){if(fe)if(y.layerUpdates.size>0){const we=Iu(ve.width,ve.height,y.format,y.type);for(const $e of y.layerUpdates){const gt=ve.data.subarray($e*we/ve.data.BYTES_PER_ELEMENT,($e+1)*we/ve.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,$e,ve.width,ve.height,1,ue,gt)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,ve.width,ve.height,Q.depth,ue,ve.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ie,Oe,ve.width,ve.height,Q.depth,0,ve.data,0,0);else Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?fe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,ve.width,ve.height,Q.depth,ue,ze,ve.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ie,Oe,ve.width,ve.height,Q.depth,0,ue,ze,ve.data)}else{L&&ge&&t.texStorage2D(i.TEXTURE_2D,de,Oe,We[0].width,We[0].height);for(let ie=0,Y=We.length;ie<Y;ie++)ve=We[ie],y.format!==$n?ue!==null?L?fe&&t.compressedTexSubImage2D(i.TEXTURE_2D,ie,0,0,ve.width,ve.height,ue,ve.data):t.compressedTexImage2D(i.TEXTURE_2D,ie,Oe,ve.width,ve.height,0,ve.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?fe&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,ve.width,ve.height,ue,ze,ve.data):t.texImage2D(i.TEXTURE_2D,ie,Oe,ve.width,ve.height,0,ue,ze,ve.data)}else if(y.isDataArrayTexture)if(L){if(ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,de,Oe,Q.width,Q.height,Q.depth),fe)if(y.layerUpdates.size>0){const ie=Iu(Q.width,Q.height,y.format,y.type);for(const Y of y.layerUpdates){const we=Q.data.subarray(Y*ie/Q.data.BYTES_PER_ELEMENT,(Y+1)*ie/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Y,Q.width,Q.height,1,ue,ze,we)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ue,ze,Q.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Oe,Q.width,Q.height,Q.depth,0,ue,ze,Q.data);else if(y.isData3DTexture)L?(ge&&t.texStorage3D(i.TEXTURE_3D,de,Oe,Q.width,Q.height,Q.depth),fe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ue,ze,Q.data)):t.texImage3D(i.TEXTURE_3D,0,Oe,Q.width,Q.height,Q.depth,0,ue,ze,Q.data);else if(y.isFramebufferTexture){if(ge)if(L)t.texStorage2D(i.TEXTURE_2D,de,Oe,Q.width,Q.height);else{let ie=Q.width,Y=Q.height;for(let we=0;we<de;we++)t.texImage2D(i.TEXTURE_2D,we,Oe,ie,Y,0,ue,ze,null),ie>>=1,Y>>=1}}else if(We.length>0){if(L&&ge){const ie=ye(We[0]);t.texStorage2D(i.TEXTURE_2D,de,Oe,ie.width,ie.height)}for(let ie=0,Y=We.length;ie<Y;ie++)ve=We[ie],L?fe&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,ue,ze,ve):t.texImage2D(i.TEXTURE_2D,ie,Oe,ue,ze,ve);y.generateMipmaps=!1}else if(L){if(ge){const ie=ye(Q);t.texStorage2D(i.TEXTURE_2D,de,Oe,ie.width,ie.height)}fe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ue,ze,Q)}else t.texImage2D(i.TEXTURE_2D,0,Oe,ue,ze,Q);m(y)&&p(q),De.__version=W.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function j(C,y,O){if(y.image.length!==6)return;const q=et(C,y),Z=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+O);const W=n.get(Z);if(Z.version!==W.__version||q===!0){t.activeTexture(i.TEXTURE0+O);const De=at.getPrimaries(at.workingColorSpace),me=y.colorSpace===Pi?null:at.getPrimaries(y.colorSpace),Ue=y.colorSpace===Pi||De===me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);const Pe=y.isCompressedTexture||y.image[0].isCompressedTexture,Q=y.image[0]&&y.image[0].isDataTexture,ue=[];for(let Y=0;Y<6;Y++)!Pe&&!Q?ue[Y]=_(y.image[Y],!0,s.maxCubemapSize):ue[Y]=Q?y.image[Y].image:y.image[Y],ue[Y]=pe(y,ue[Y]);const ze=ue[0],Oe=r.convert(y.format,y.colorSpace),ve=r.convert(y.type),We=v(y.internalFormat,Oe,ve,y.colorSpace),L=y.isVideoTexture!==!0,ge=W.__version===void 0||q===!0,fe=Z.dataReady;let de=A(y,ze);je(i.TEXTURE_CUBE_MAP,y);let ie;if(Pe){L&&ge&&t.texStorage2D(i.TEXTURE_CUBE_MAP,de,We,ze.width,ze.height);for(let Y=0;Y<6;Y++){ie=ue[Y].mipmaps;for(let we=0;we<ie.length;we++){const $e=ie[we];y.format!==$n?Oe!==null?L?fe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,we,0,0,$e.width,$e.height,Oe,$e.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,we,We,$e.width,$e.height,0,$e.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,we,0,0,$e.width,$e.height,Oe,ve,$e.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,we,We,$e.width,$e.height,0,Oe,ve,$e.data)}}}else{if(ie=y.mipmaps,L&&ge){ie.length>0&&de++;const Y=ye(ue[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,de,We,Y.width,Y.height)}for(let Y=0;Y<6;Y++)if(Q){L?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,ue[Y].width,ue[Y].height,Oe,ve,ue[Y].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,We,ue[Y].width,ue[Y].height,0,Oe,ve,ue[Y].data);for(let we=0;we<ie.length;we++){const gt=ie[we].image[Y].image;L?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,we+1,0,0,gt.width,gt.height,Oe,ve,gt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,we+1,We,gt.width,gt.height,0,Oe,ve,gt.data)}}else{L?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,Oe,ve,ue[Y]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,We,Oe,ve,ue[Y]);for(let we=0;we<ie.length;we++){const $e=ie[we];L?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,we+1,0,0,Oe,ve,$e.image[Y]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,we+1,We,Oe,ve,$e.image[Y])}}}m(y)&&p(i.TEXTURE_CUBE_MAP),W.__version=Z.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function oe(C,y,O,q,Z,W){const De=r.convert(O.format,O.colorSpace),me=r.convert(O.type),Ue=v(O.internalFormat,De,me,O.colorSpace),Pe=n.get(y),Q=n.get(O);if(Q.__renderTarget=y,!Pe.__hasExternalTextures){const ue=Math.max(1,y.width>>W),ze=Math.max(1,y.height>>W);Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?t.texImage3D(Z,W,Ue,ue,ze,y.depth,0,De,me,null):t.texImage2D(Z,W,Ue,ue,ze,0,De,me,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),ne(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,Z,Q.__webglTexture,0,he(y)):(Z===i.TEXTURE_2D||Z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,Z,Q.__webglTexture,W),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Le(C,y,O){if(i.bindRenderbuffer(i.RENDERBUFFER,C),y.depthBuffer){const q=y.depthTexture,Z=q&&q.isDepthTexture?q.type:null,W=S(y.stencilBuffer,Z),De=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=he(y);ne(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me,W,y.width,y.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,me,W,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,W,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,De,i.RENDERBUFFER,C)}else{const q=y.textures;for(let Z=0;Z<q.length;Z++){const W=q[Z],De=r.convert(W.format,W.colorSpace),me=r.convert(W.type),Ue=v(W.internalFormat,De,me,W.colorSpace),Pe=he(y);O&&ne(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pe,Ue,y.width,y.height):ne(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pe,Ue,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Ue,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ee(C,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const q=n.get(y.depthTexture);q.__renderTarget=y,(!q.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),z(y.depthTexture,0);const Z=q.__webglTexture,W=he(y);if(y.depthTexture.format===to)ne(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0);else if(y.depthTexture.format===no)ne(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function qe(C){const y=n.get(C),O=C.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==C.depthTexture){const q=C.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),q){const Z=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,q.removeEventListener("dispose",Z)};q.addEventListener("dispose",Z),y.__depthDisposeCallback=Z}y.__boundDepthTexture=q}if(C.depthTexture&&!y.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");const q=C.texture.mipmaps;q&&q.length>0?Ee(y.__webglFramebuffer[0],C):Ee(y.__webglFramebuffer,C)}else if(O){y.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[q]),y.__webglDepthbuffer[q]===void 0)y.__webglDepthbuffer[q]=i.createRenderbuffer(),Le(y.__webglDepthbuffer[q],C,!1);else{const Z=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=y.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,W),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,W)}}else{const q=C.texture.mipmaps;if(q&&q.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),Le(y.__webglDepthbuffer,C,!1);else{const Z=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,W),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,W)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function pt(C,y,O){const q=n.get(C);y!==void 0&&oe(q.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&qe(C)}function Ve(C){const y=C.texture,O=n.get(C),q=n.get(y);C.addEventListener("dispose",P);const Z=C.textures,W=C.isWebGLCubeRenderTarget===!0,De=Z.length>1;if(De||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=y.version,o.memory.textures++),W){O.__webglFramebuffer=[];for(let me=0;me<6;me++)if(y.mipmaps&&y.mipmaps.length>0){O.__webglFramebuffer[me]=[];for(let Ue=0;Ue<y.mipmaps.length;Ue++)O.__webglFramebuffer[me][Ue]=i.createFramebuffer()}else O.__webglFramebuffer[me]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){O.__webglFramebuffer=[];for(let me=0;me<y.mipmaps.length;me++)O.__webglFramebuffer[me]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(De)for(let me=0,Ue=Z.length;me<Ue;me++){const Pe=n.get(Z[me]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&ne(C)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let me=0;me<Z.length;me++){const Ue=Z[me];O.__webglColorRenderbuffer[me]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[me]);const Pe=r.convert(Ue.format,Ue.colorSpace),Q=r.convert(Ue.type),ue=v(Ue.internalFormat,Pe,Q,Ue.colorSpace,C.isXRRenderTarget===!0),ze=he(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,ze,ue,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,O.__webglColorRenderbuffer[me])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),Le(O.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(W){t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),je(i.TEXTURE_CUBE_MAP,y);for(let me=0;me<6;me++)if(y.mipmaps&&y.mipmaps.length>0)for(let Ue=0;Ue<y.mipmaps.length;Ue++)oe(O.__webglFramebuffer[me][Ue],C,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ue);else oe(O.__webglFramebuffer[me],C,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);m(y)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(De){for(let me=0,Ue=Z.length;me<Ue;me++){const Pe=Z[me],Q=n.get(Pe);let ue=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ue=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ue,Q.__webglTexture),je(ue,Pe),oe(O.__webglFramebuffer,C,Pe,i.COLOR_ATTACHMENT0+me,ue,0),m(Pe)&&p(ue)}t.unbindTexture()}else{let me=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(me=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(me,q.__webglTexture),je(me,y),y.mipmaps&&y.mipmaps.length>0)for(let Ue=0;Ue<y.mipmaps.length;Ue++)oe(O.__webglFramebuffer[Ue],C,y,i.COLOR_ATTACHMENT0,me,Ue);else oe(O.__webglFramebuffer,C,y,i.COLOR_ATTACHMENT0,me,0);m(y)&&p(me),t.unbindTexture()}C.depthBuffer&&qe(C)}function J(C){const y=C.textures;for(let O=0,q=y.length;O<q;O++){const Z=y[O];if(m(Z)){const W=x(C),De=n.get(Z).__webglTexture;t.bindTexture(W,De),p(W),t.unbindTexture()}}}const w=[],K=[];function se(C){if(C.samples>0){if(ne(C)===!1){const y=C.textures,O=C.width,q=C.height;let Z=i.COLOR_BUFFER_BIT;const W=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,De=n.get(C),me=y.length>1;if(me)for(let Pe=0;Pe<y.length;Pe++)t.bindFramebuffer(i.FRAMEBUFFER,De.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,De.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer);const Ue=C.texture.mipmaps;Ue&&Ue.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Pe=0;Pe<y.length;Pe++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Z|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Z|=i.STENCIL_BUFFER_BIT)),me){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,De.__webglColorRenderbuffer[Pe]);const Q=n.get(y[Pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Q,0)}i.blitFramebuffer(0,0,O,q,0,0,O,q,Z,i.NEAREST),c===!0&&(w.length=0,K.length=0,w.push(i.COLOR_ATTACHMENT0+Pe),C.depthBuffer&&C.resolveDepthBuffer===!1&&(w.push(W),K.push(W),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,K)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,w))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),me)for(let Pe=0;Pe<y.length;Pe++){t.bindFramebuffer(i.FRAMEBUFFER,De.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.RENDERBUFFER,De.__webglColorRenderbuffer[Pe]);const Q=n.get(y[Pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,De.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.TEXTURE_2D,Q,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){const y=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function he(C){return Math.min(s.maxSamples,C.samples)}function ne(C){const y=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Te(C){const y=o.render.frame;h.get(C)!==y&&(h.set(C,y),C.update())}function pe(C,y){const O=C.colorSpace,q=C.format,Z=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||O!==lr&&O!==Pi&&(at.getTransfer(O)===ft?(q!==$n||Z!==si)&&Ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ct("WebGLTextures: Unsupported texture color space:",O)),y}function ye(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=I,this.resetTextureUnits=k,this.setTexture2D=z,this.setTexture2DArray=H,this.setTexture3D=te,this.setTextureCube=X,this.rebindTextures=pt,this.setupRenderTarget=Ve,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=qe,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=ne}function sb(i,e){function t(n,s=Pi){let r;const o=at.getTransfer(s);if(n===si)return i.UNSIGNED_BYTE;if(n===lh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===hh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Zf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Kf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Yf)return i.BYTE;if(n===jf)return i.SHORT;if(n===Qr)return i.UNSIGNED_SHORT;if(n===ch)return i.INT;if(n===hs)return i.UNSIGNED_INT;if(n===Qn)return i.FLOAT;if(n===pr)return i.HALF_FLOAT;if(n===Jf)return i.ALPHA;if(n===Qf)return i.RGB;if(n===$n)return i.RGBA;if(n===to)return i.DEPTH_COMPONENT;if(n===no)return i.DEPTH_STENCIL;if(n===uh)return i.RED;if(n===fh)return i.RED_INTEGER;if(n===dh)return i.RG;if(n===ph)return i.RG_INTEGER;if(n===mh)return i.RGBA_INTEGER;if(n===na||n===ia||n===sa||n===ra)if(o===ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===na)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===na)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ra)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===el||n===tl||n===nl||n===il)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===el)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===tl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===nl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===il)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===sl||n===rl||n===ol)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===sl||n===rl)return o===ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ol)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===al||n===cl||n===ll||n===hl||n===ul||n===fl||n===dl||n===pl||n===ml||n===xl||n===gl||n===_l||n===vl||n===yl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===al)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===cl)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ll)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===hl)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ul)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===fl)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===dl)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===pl)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ml)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===xl)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===gl)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===_l)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===vl)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===yl)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===bl||n===Sl||n===Ml)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===bl)return o===ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Sl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ml)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===El||n===Tl||n===Cl||n===wl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===El)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Tl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Cl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===eo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const rb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ob=`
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

}`;class ab{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new dd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new oi({vertexShader:rb,fragmentShader:ob,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ze(new hn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class cb extends mr{constructor(e,t){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null;const _=typeof XRWebGLBinding<"u",m=new ab,p={},x=t.getContextAttributes();let v=null,S=null;const A=[],T=[],P=new ce;let U=null;const M=new ln;M.viewport=new dt;const b=new ln;b.viewport=new dt;const D=[M,b],k=new wx;let I=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let j=A[$];return j===void 0&&(j=new dc,A[$]=j),j.getTargetRaySpace()},this.getControllerGrip=function($){let j=A[$];return j===void 0&&(j=new dc,A[$]=j),j.getGripSpace()},this.getHand=function($){let j=A[$];return j===void 0&&(j=new dc,A[$]=j),j.getHandSpace()};function z($){const j=T.indexOf($.inputSource);if(j===-1)return;const oe=A[j];oe!==void 0&&(oe.update($.inputSource,$.frame,l||o),oe.dispatchEvent({type:$.type,data:$.inputSource}))}function H(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",te);for(let $=0;$<A.length;$++){const j=T[$];j!==null&&(T[$]=null,A[$].disconnect(j))}I=null,B=null,m.reset();for(const $ in p)delete p[$];e.setRenderTarget(v),d=null,f=null,u=null,s=null,S=null,st.stop(),n.isPresenting=!1,e.setPixelRatio(U),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&Ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&Ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",H),s.addEventListener("inputsourceschange",te),x.xrCompatible!==!0&&await t.makeXRCompatible(),U=e.getPixelRatio(),e.getSize(P),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let oe=null,Le=null,Ee=null;x.depth&&(Ee=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=x.stencil?no:to,Le=x.stencil?eo:hs);const qe={colorFormat:t.RGBA8,depthFormat:Ee,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(qe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new us(f.textureWidth,f.textureHeight,{format:$n,type:si,depthTexture:new fd(f.textureWidth,f.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const oe={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,oe),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new us(d.framebufferWidth,d.framebufferHeight,{format:$n,type:si,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),st.setContext(s),st.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function te($){for(let j=0;j<$.removed.length;j++){const oe=$.removed[j],Le=T.indexOf(oe);Le>=0&&(T[Le]=null,A[Le].disconnect(oe))}for(let j=0;j<$.added.length;j++){const oe=$.added[j];let Le=T.indexOf(oe);if(Le===-1){for(let qe=0;qe<A.length;qe++)if(qe>=T.length){T.push(oe),Le=qe;break}else if(T[qe]===null){T[qe]=oe,Le=qe;break}if(Le===-1)break}const Ee=A[Le];Ee&&Ee.connect(oe)}}const X=new R,re=new R;function ae($,j,oe){X.setFromMatrixPosition(j.matrixWorld),re.setFromMatrixPosition(oe.matrixWorld);const Le=X.distanceTo(re),Ee=j.projectionMatrix.elements,qe=oe.projectionMatrix.elements,pt=Ee[14]/(Ee[10]-1),Ve=Ee[14]/(Ee[10]+1),J=(Ee[9]+1)/Ee[5],w=(Ee[9]-1)/Ee[5],K=(Ee[8]-1)/Ee[0],se=(qe[8]+1)/qe[0],he=pt*K,ne=pt*se,Te=Le/(-K+se),pe=Te*-K;if(j.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(pe),$.translateZ(Te),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Ee[10]===-1)$.projectionMatrix.copy(j.projectionMatrix),$.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{const ye=pt+Te,C=Ve+Te,y=he-pe,O=ne+(Le-pe),q=J*Ve/C*ye,Z=w*Ve/C*ye;$.projectionMatrix.makePerspective(y,O,q,Z,ye,C),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function Se($,j){j===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(j.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let j=$.near,oe=$.far;m.texture!==null&&(m.depthNear>0&&(j=m.depthNear),m.depthFar>0&&(oe=m.depthFar)),k.near=b.near=M.near=j,k.far=b.far=M.far=oe,(I!==k.near||B!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),I=k.near,B=k.far),k.layers.mask=$.layers.mask|6,M.layers.mask=k.layers.mask&3,b.layers.mask=k.layers.mask&5;const Le=$.parent,Ee=k.cameras;Se(k,Le);for(let qe=0;qe<Ee.length;qe++)Se(Ee[qe],Le);Ee.length===2?ae(k,M,b):k.projectionMatrix.copy(M.projectionMatrix),je($,k,Le)};function je($,j,oe){oe===null?$.matrix.copy(j.matrixWorld):($.matrix.copy(oe.matrixWorld),$.matrix.invert(),$.matrix.multiply(j.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(j.projectionMatrix),$.projectionMatrixInverse.copy(j.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=so*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function($){c=$,f!==null&&(f.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function($){return p[$]};let et=null;function nt($,j){if(h=j.getViewerPose(l||o),g=j,h!==null){const oe=h.views;d!==null&&(e.setRenderTargetFramebuffer(S,d.framebuffer),e.setRenderTarget(S));let Le=!1;oe.length!==k.cameras.length&&(k.cameras.length=0,Le=!0);for(let Ve=0;Ve<oe.length;Ve++){const J=oe[Ve];let w=null;if(d!==null)w=d.getViewport(J);else{const se=u.getViewSubImage(f,J);w=se.viewport,Ve===0&&(e.setRenderTargetTextures(S,se.colorTexture,se.depthStencilTexture),e.setRenderTarget(S))}let K=D[Ve];K===void 0&&(K=new ln,K.layers.enable(Ve),K.viewport=new dt,D[Ve]=K),K.matrix.fromArray(J.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(J.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(w.x,w.y,w.width,w.height),Ve===0&&(k.matrix.copy(K.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Le===!0&&k.cameras.push(K)}const Ee=s.enabledFeatures;if(Ee&&Ee.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();const Ve=u.getDepthInformation(oe[0]);Ve&&Ve.isValid&&Ve.texture&&m.init(Ve,s.renderState)}if(Ee&&Ee.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let Ve=0;Ve<oe.length;Ve++){const J=oe[Ve].camera;if(J){let w=p[J];w||(w=new dd,p[J]=w);const K=u.getCameraImage(J);w.sourceTexture=K}}}}for(let oe=0;oe<A.length;oe++){const Le=T[oe],Ee=A[oe];Le!==null&&Ee!==void 0&&Ee.update(Le,j,l||o)}et&&et($,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),g=null}const st=new Ed;st.setAnimationLoop(nt),this.setAnimationLoop=function($){et=$},this.dispose=function(){}}}const Ki=new Ft,lb=new it;function hb(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,ad(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,x,v,S){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,S)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,x,v):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===en&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===en&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const x=e.get(p),v=x.envMap,S=x.envMapRotation;v&&(m.envMap.value=v,Ki.copy(S),Ki.x*=-1,Ki.y*=-1,Ki.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ki.y*=-1,Ki.z*=-1),m.envMapRotation.value.setFromMatrix4(lb.makeRotationFromEuler(Ki)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,x,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=v*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===en&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const x=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ub(i,e,t,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,v){const S=v.program;n.uniformBlockBinding(x,S)}function l(x,v){let S=s[x.id];S===void 0&&(g(x),S=h(x),s[x.id]=S,x.addEventListener("dispose",m));const A=v.program;n.updateUBOMapping(x,A);const T=e.render.frame;r[x.id]!==T&&(f(x),r[x.id]=T)}function h(x){const v=u();x.__bindingPointIndex=v;const S=i.createBuffer(),A=x.__size,T=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,A,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,S),S}function u(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return Ct("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){const v=s[x.id],S=x.uniforms,A=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let T=0,P=S.length;T<P;T++){const U=Array.isArray(S[T])?S[T]:[S[T]];for(let M=0,b=U.length;M<b;M++){const D=U[M];if(d(D,T,M,A)===!0){const k=D.__offset,I=Array.isArray(D.value)?D.value:[D.value];let B=0;for(let z=0;z<I.length;z++){const H=I[z],te=_(H);typeof H=="number"||typeof H=="boolean"?(D.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,k+B,D.__data)):H.isMatrix3?(D.__data[0]=H.elements[0],D.__data[1]=H.elements[1],D.__data[2]=H.elements[2],D.__data[3]=0,D.__data[4]=H.elements[3],D.__data[5]=H.elements[4],D.__data[6]=H.elements[5],D.__data[7]=0,D.__data[8]=H.elements[6],D.__data[9]=H.elements[7],D.__data[10]=H.elements[8],D.__data[11]=0):(H.toArray(D.__data,B),B+=te.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(x,v,S,A){const T=x.value,P=v+"_"+S;if(A[P]===void 0)return typeof T=="number"||typeof T=="boolean"?A[P]=T:A[P]=T.clone(),!0;{const U=A[P];if(typeof T=="number"||typeof T=="boolean"){if(U!==T)return A[P]=T,!0}else if(U.equals(T)===!1)return U.copy(T),!0}return!1}function g(x){const v=x.uniforms;let S=0;const A=16;for(let P=0,U=v.length;P<U;P++){const M=Array.isArray(v[P])?v[P]:[v[P]];for(let b=0,D=M.length;b<D;b++){const k=M[b],I=Array.isArray(k.value)?k.value:[k.value];for(let B=0,z=I.length;B<z;B++){const H=I[B],te=_(H),X=S%A,re=X%te.boundary,ae=X+re;S+=re,ae!==0&&A-ae<te.storage&&(S+=A-ae),k.__data=new Float32Array(te.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=S,S+=te.storage}}}const T=S%A;return T>0&&(S+=A-T),x.__size=S,x.__cache={},this}function _(x){const v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=48,v.storage=48):x.isMatrix4?(v.boundary=64,v.storage=64):x.isTexture?Ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Ye("WebGLRenderer: Unsupported uniform value type.",x),v}function m(x){const v=x.target;v.removeEventListener("dispose",m);const S=o.indexOf(v.__bindingPointIndex);o.splice(S,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(const x in s)i.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}const fb=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]);let pi=null;function db(){return pi===null&&(pi=new ud(fb,32,32,dh,pr),pi.minFilter=On,pi.magFilter=On,pi.wrapS=_i,pi.wrapT=_i,pi.generateMipmaps=!1,pi.needsUpdate=!0),pi}class pb{constructor(e={}){const{canvas:t=jp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const g=new Set([mh,ph,fh]),_=new Set([si,hs,Qr,eo,lh,hh]),m=new Uint32Array(4),p=new Int32Array(4);let x=null,v=null;const S=[],A=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const T=this;let P=!1;this._outputColorSpace=Wt;let U=0,M=0,b=null,D=-1,k=null;const I=new dt,B=new dt;let z=null;const H=new Xe(0);let te=0,X=t.width,re=t.height,ae=1,Se=null,je=null;const et=new dt(0,0,X,re),nt=new dt(0,0,X,re);let st=!1;const $=new yh;let j=!1,oe=!1;const Le=new it,Ee=new R,qe=new dt,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ve=!1;function J(){return b===null?ae:1}let w=n;function K(E,N){return t.getContext(E,N)}try{const E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${oh}`),t.addEventListener("webglcontextlost",ie,!1),t.addEventListener("webglcontextrestored",Y,!1),t.addEventListener("webglcontextcreationerror",we,!1),w===null){const N="webgl2";if(w=K(N,E),w===null)throw K(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw E("WebGLRenderer: "+E.message),E}let se,he,ne,Te,pe,ye,C,y,O,q,Z,W,De,me,Ue,Pe,Q,ue,ze,Oe,ve,We,L,ge;function fe(){se=new Sv(w),se.init(),We=new sb(w,se),he=new dv(w,se,e,We),ne=new nb(w,se),he.reversedDepthBuffer&&f&&ne.buffers.depth.setReversed(!0),Te=new Tv(w),pe=new Hy,ye=new ib(w,se,ne,pe,he,We,Te),C=new mv(T),y=new bv(T),O=new Rx(w),L=new uv(w,O),q=new Mv(w,O,Te,L),Z=new wv(w,q,O,Te),ze=new Cv(w,he,ye),Pe=new pv(pe),W=new Gy(T,C,y,se,he,L,Pe),De=new hb(T,pe),me=new Xy,Ue=new Ky(se),ue=new hv(T,C,y,ne,Z,d,c),Q=new eb(T,Z,he),ge=new ub(w,Te,he,ne),Oe=new fv(w,se,Te),ve=new Ev(w,se,Te),Te.programs=W.programs,T.capabilities=he,T.extensions=se,T.properties=pe,T.renderLists=me,T.shadowMap=Q,T.state=ne,T.info=Te}fe();const de=new cb(T,w);this.xr=de,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){const E=se.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=se.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(E){E!==void 0&&(ae=E,this.setSize(X,re,!1))},this.getSize=function(E){return E.set(X,re)},this.setSize=function(E,N,V=!0){if(de.isPresenting){Ye("WebGLRenderer: Can't change size while VR device is presenting.");return}X=E,re=N,t.width=Math.floor(E*ae),t.height=Math.floor(N*ae),V===!0&&(t.style.width=E+"px",t.style.height=N+"px"),this.setViewport(0,0,E,N)},this.getDrawingBufferSize=function(E){return E.set(X*ae,re*ae).floor()},this.setDrawingBufferSize=function(E,N,V){X=E,re=N,ae=V,t.width=Math.floor(E*V),t.height=Math.floor(N*V),this.setViewport(0,0,E,N)},this.getCurrentViewport=function(E){return E.copy(I)},this.getViewport=function(E){return E.copy(et)},this.setViewport=function(E,N,V,G){E.isVector4?et.set(E.x,E.y,E.z,E.w):et.set(E,N,V,G),ne.viewport(I.copy(et).multiplyScalar(ae).round())},this.getScissor=function(E){return E.copy(nt)},this.setScissor=function(E,N,V,G){E.isVector4?nt.set(E.x,E.y,E.z,E.w):nt.set(E,N,V,G),ne.scissor(B.copy(nt).multiplyScalar(ae).round())},this.getScissorTest=function(){return st},this.setScissorTest=function(E){ne.setScissorTest(st=E)},this.setOpaqueSort=function(E){Se=E},this.setTransparentSort=function(E){je=E},this.getClearColor=function(E){return E.copy(ue.getClearColor())},this.setClearColor=function(){ue.setClearColor(...arguments)},this.getClearAlpha=function(){return ue.getClearAlpha()},this.setClearAlpha=function(){ue.setClearAlpha(...arguments)},this.clear=function(E=!0,N=!0,V=!0){let G=0;if(E){let F=!1;if(b!==null){const le=b.texture.format;F=g.has(le)}if(F){const le=b.texture.type,_e=_.has(le),Ae=ue.getClearColor(),Me=ue.getClearAlpha(),Be=Ae.r,Ge=Ae.g,Ne=Ae.b;_e?(m[0]=Be,m[1]=Ge,m[2]=Ne,m[3]=Me,w.clearBufferuiv(w.COLOR,0,m)):(p[0]=Be,p[1]=Ge,p[2]=Ne,p[3]=Me,w.clearBufferiv(w.COLOR,0,p))}else G|=w.COLOR_BUFFER_BIT}N&&(G|=w.DEPTH_BUFFER_BIT),V&&(G|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),w.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ie,!1),t.removeEventListener("webglcontextrestored",Y,!1),t.removeEventListener("webglcontextcreationerror",we,!1),ue.dispose(),me.dispose(),Ue.dispose(),pe.dispose(),C.dispose(),y.dispose(),Z.dispose(),L.dispose(),ge.dispose(),W.dispose(),de.dispose(),de.removeEventListener("sessionstart",Xh),de.removeEventListener("sessionend",qh),Wi.stop()};function ie(E){E.preventDefault(),va("WebGLRenderer: Context Lost."),P=!0}function Y(){va("WebGLRenderer: Context Restored."),P=!1;const E=Te.autoReset,N=Q.enabled,V=Q.autoUpdate,G=Q.needsUpdate,F=Q.type;fe(),Te.autoReset=E,Q.enabled=N,Q.autoUpdate=V,Q.needsUpdate=G,Q.type=F}function we(E){Ct("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function $e(E){const N=E.target;N.removeEventListener("dispose",$e),gt(N)}function gt(E){ht(E),pe.remove(E)}function ht(E){const N=pe.get(E).programs;N!==void 0&&(N.forEach(function(V){W.releaseProgram(V)}),E.isShaderMaterial&&W.releaseShaderCache(E))}this.renderBufferDirect=function(E,N,V,G,F,le){N===null&&(N=pt);const _e=F.isMesh&&F.matrixWorld.determinant()<0,Ae=ip(E,N,V,G,F);ne.setMaterial(G,_e);let Me=V.index,Be=1;if(G.wireframe===!0){if(Me=q.getWireframeAttribute(V),Me===void 0)return;Be=2}const Ge=V.drawRange,Ne=V.attributes.position;let tt=Ge.start*Be,ut=(Ge.start+Ge.count)*Be;le!==null&&(tt=Math.max(tt,le.start*Be),ut=Math.min(ut,(le.start+le.count)*Be)),Me!==null?(tt=Math.max(tt,0),ut=Math.min(ut,Me.count)):Ne!=null&&(tt=Math.max(tt,0),ut=Math.min(ut,Ne.count));const Rt=ut-tt;if(Rt<0||Rt===1/0)return;L.setup(F,G,Ae,V,Me);let Pt,mt=Oe;if(Me!==null&&(Pt=O.get(Me),mt=ve,mt.setIndex(Pt)),F.isMesh)G.wireframe===!0?(ne.setLineWidth(G.wireframeLinewidth*J()),mt.setMode(w.LINES)):mt.setMode(w.TRIANGLES);else if(F.isLine){let Fe=G.linewidth;Fe===void 0&&(Fe=1),ne.setLineWidth(Fe*J()),F.isLineSegments?mt.setMode(w.LINES):F.isLineLoop?mt.setMode(w.LINE_LOOP):mt.setMode(w.LINE_STRIP)}else F.isPoints?mt.setMode(w.POINTS):F.isSprite&&mt.setMode(w.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)io("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),mt.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(se.get("WEBGL_multi_draw"))mt.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const Fe=F._multiDrawStarts,Mt=F._multiDrawCounts,ot=F._multiDrawCount,Mn=Me?O.get(Me).bytesPerElement:1,bs=pe.get(G).currentProgram.getUniforms();for(let En=0;En<ot;En++)bs.setValue(w,"_gl_DrawID",En),mt.render(Fe[En]/Mn,Mt[En])}else if(F.isInstancedMesh)mt.renderInstances(tt,Rt,F.count);else if(V.isInstancedBufferGeometry){const Fe=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Mt=Math.min(V.instanceCount,Fe);mt.renderInstances(tt,Rt,Mt)}else mt.render(tt,Rt)};function Zn(E,N,V){E.transparent===!0&&E.side===Jn&&E.forceSinglePass===!1?(E.side=en,E.needsUpdate=!0,vo(E,N,V),E.side=Vi,E.needsUpdate=!0,vo(E,N,V),E.side=Jn):vo(E,N,V)}this.compile=function(E,N,V=null){V===null&&(V=E),v=Ue.get(V),v.init(N),A.push(v),V.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(v.pushLight(F),F.castShadow&&v.pushShadow(F))}),E!==V&&E.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(v.pushLight(F),F.castShadow&&v.pushShadow(F))}),v.setupLights();const G=new Set;return E.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const le=F.material;if(le)if(Array.isArray(le))for(let _e=0;_e<le.length;_e++){const Ae=le[_e];Zn(Ae,V,F),G.add(Ae)}else Zn(le,V,F),G.add(le)}),v=A.pop(),G},this.compileAsync=function(E,N,V=null){const G=this.compile(E,N,V);return new Promise(F=>{function le(){if(G.forEach(function(_e){pe.get(_e).currentProgram.isReady()&&G.delete(_e)}),G.size===0){F(E);return}setTimeout(le,10)}se.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let kn=null;function np(E){kn&&kn(E)}function Xh(){Wi.stop()}function qh(){Wi.start()}const Wi=new Ed;Wi.setAnimationLoop(np),typeof self<"u"&&Wi.setContext(self),this.setAnimationLoop=function(E){kn=E,de.setAnimationLoop(E),E===null?Wi.stop():Wi.start()},de.addEventListener("sessionstart",Xh),de.addEventListener("sessionend",qh),this.render=function(E,N){if(N!==void 0&&N.isCamera!==!0){Ct("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(de.cameraAutoUpdate===!0&&de.updateCamera(N),N=de.getCamera()),E.isScene===!0&&E.onBeforeRender(T,E,N,b),v=Ue.get(E,A.length),v.init(N),A.push(v),Le.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),$.setFromProjectionMatrix(Le,ei,N.reversedDepth),oe=this.localClippingEnabled,j=Pe.init(this.clippingPlanes,oe),x=me.get(E,S.length),x.init(),S.push(x),de.enabled===!0&&de.isPresenting===!0){const le=T.xr.getDepthSensingMesh();le!==null&&Ha(le,N,-1/0,T.sortObjects)}Ha(E,N,0,T.sortObjects),x.finish(),T.sortObjects===!0&&x.sort(Se,je),Ve=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,Ve&&ue.addToRenderList(x,E),this.info.render.frame++,j===!0&&Pe.beginShadows();const V=v.state.shadowsArray;Q.render(V,E,N),j===!0&&Pe.endShadows(),this.info.autoReset===!0&&this.info.reset();const G=x.opaque,F=x.transmissive;if(v.setupLights(),N.isArrayCamera){const le=N.cameras;if(F.length>0)for(let _e=0,Ae=le.length;_e<Ae;_e++){const Me=le[_e];Yh(G,F,E,Me)}Ve&&ue.render(E);for(let _e=0,Ae=le.length;_e<Ae;_e++){const Me=le[_e];$h(x,E,Me,Me.viewport)}}else F.length>0&&Yh(G,F,E,N),Ve&&ue.render(E),$h(x,E,N);b!==null&&M===0&&(ye.updateMultisampleRenderTarget(b),ye.updateRenderTargetMipmap(b)),E.isScene===!0&&E.onAfterRender(T,E,N),L.resetDefaultState(),D=-1,k=null,A.pop(),A.length>0?(v=A[A.length-1],j===!0&&Pe.setGlobalState(T.clippingPlanes,v.state.camera)):v=null,S.pop(),S.length>0?x=S[S.length-1]:x=null};function Ha(E,N,V,G){if(E.visible===!1)return;if(E.layers.test(N.layers)){if(E.isGroup)V=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(N);else if(E.isLight)v.pushLight(E),E.castShadow&&v.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||$.intersectsSprite(E)){G&&qe.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Le);const _e=Z.update(E),Ae=E.material;Ae.visible&&x.push(E,_e,Ae,V,qe.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||$.intersectsObject(E))){const _e=Z.update(E),Ae=E.material;if(G&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),qe.copy(E.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),qe.copy(_e.boundingSphere.center)),qe.applyMatrix4(E.matrixWorld).applyMatrix4(Le)),Array.isArray(Ae)){const Me=_e.groups;for(let Be=0,Ge=Me.length;Be<Ge;Be++){const Ne=Me[Be],tt=Ae[Ne.materialIndex];tt&&tt.visible&&x.push(E,_e,tt,V,qe.z,Ne)}}else Ae.visible&&x.push(E,_e,Ae,V,qe.z,null)}}const le=E.children;for(let _e=0,Ae=le.length;_e<Ae;_e++)Ha(le[_e],N,V,G)}function $h(E,N,V,G){const{opaque:F,transmissive:le,transparent:_e}=E;v.setupLightsView(V),j===!0&&Pe.setGlobalState(T.clippingPlanes,V),G&&ne.viewport(I.copy(G)),F.length>0&&_o(F,N,V),le.length>0&&_o(le,N,V),_e.length>0&&_o(_e,N,V),ne.buffers.depth.setTest(!0),ne.buffers.depth.setMask(!0),ne.buffers.color.setMask(!0),ne.setPolygonOffset(!1)}function Yh(E,N,V,G){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[G.id]===void 0&&(v.state.transmissionRenderTarget[G.id]=new us(1,1,{generateMipmaps:!0,type:se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float")?pr:si,minFilter:Di,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:at.workingColorSpace}));const le=v.state.transmissionRenderTarget[G.id],_e=G.viewport||I;le.setSize(_e.z*T.transmissionResolutionScale,_e.w*T.transmissionResolutionScale);const Ae=T.getRenderTarget(),Me=T.getActiveCubeFace(),Be=T.getActiveMipmapLevel();T.setRenderTarget(le),T.getClearColor(H),te=T.getClearAlpha(),te<1&&T.setClearColor(16777215,.5),T.clear(),Ve&&ue.render(V);const Ge=T.toneMapping;T.toneMapping=Ni;const Ne=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),v.setupLightsView(G),j===!0&&Pe.setGlobalState(T.clippingPlanes,G),_o(E,V,G),ye.updateMultisampleRenderTarget(le),ye.updateRenderTargetMipmap(le),se.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let ut=0,Rt=N.length;ut<Rt;ut++){const Pt=N[ut],{object:mt,geometry:Fe,material:Mt,group:ot}=Pt;if(Mt.side===Jn&&mt.layers.test(G.layers)){const Mn=Mt.side;Mt.side=en,Mt.needsUpdate=!0,jh(mt,V,G,Fe,Mt,ot),Mt.side=Mn,Mt.needsUpdate=!0,tt=!0}}tt===!0&&(ye.updateMultisampleRenderTarget(le),ye.updateRenderTargetMipmap(le))}T.setRenderTarget(Ae,Me,Be),T.setClearColor(H,te),Ne!==void 0&&(G.viewport=Ne),T.toneMapping=Ge}function _o(E,N,V){const G=N.isScene===!0?N.overrideMaterial:null;for(let F=0,le=E.length;F<le;F++){const _e=E[F],{object:Ae,geometry:Me,group:Be}=_e;let Ge=_e.material;Ge.allowOverride===!0&&G!==null&&(Ge=G),Ae.layers.test(V.layers)&&jh(Ae,N,V,Me,Ge,Be)}}function jh(E,N,V,G,F,le){E.onBeforeRender(T,N,V,G,F,le),E.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),F.onBeforeRender(T,N,V,G,E,le),F.transparent===!0&&F.side===Jn&&F.forceSinglePass===!1?(F.side=en,F.needsUpdate=!0,T.renderBufferDirect(V,N,G,F,E,le),F.side=Vi,F.needsUpdate=!0,T.renderBufferDirect(V,N,G,F,E,le),F.side=Jn):T.renderBufferDirect(V,N,G,F,E,le),E.onAfterRender(T,N,V,G,F,le)}function vo(E,N,V){N.isScene!==!0&&(N=pt);const G=pe.get(E),F=v.state.lights,le=v.state.shadowsArray,_e=F.state.version,Ae=W.getParameters(E,F.state,le,N,V),Me=W.getProgramCacheKey(Ae);let Be=G.programs;G.environment=E.isMeshStandardMaterial?N.environment:null,G.fog=N.fog,G.envMap=(E.isMeshStandardMaterial?y:C).get(E.envMap||G.environment),G.envMapRotation=G.environment!==null&&E.envMap===null?N.environmentRotation:E.envMapRotation,Be===void 0&&(E.addEventListener("dispose",$e),Be=new Map,G.programs=Be);let Ge=Be.get(Me);if(Ge!==void 0){if(G.currentProgram===Ge&&G.lightsStateVersion===_e)return Kh(E,Ae),Ge}else Ae.uniforms=W.getUniforms(E),E.onBeforeCompile(Ae,T),Ge=W.acquireProgram(Ae,Me),Be.set(Me,Ge),G.uniforms=Ae.uniforms;const Ne=G.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ne.clippingPlanes=Pe.uniform),Kh(E,Ae),G.needsLights=rp(E),G.lightsStateVersion=_e,G.needsLights&&(Ne.ambientLightColor.value=F.state.ambient,Ne.lightProbe.value=F.state.probe,Ne.directionalLights.value=F.state.directional,Ne.directionalLightShadows.value=F.state.directionalShadow,Ne.spotLights.value=F.state.spot,Ne.spotLightShadows.value=F.state.spotShadow,Ne.rectAreaLights.value=F.state.rectArea,Ne.ltc_1.value=F.state.rectAreaLTC1,Ne.ltc_2.value=F.state.rectAreaLTC2,Ne.pointLights.value=F.state.point,Ne.pointLightShadows.value=F.state.pointShadow,Ne.hemisphereLights.value=F.state.hemi,Ne.directionalShadowMap.value=F.state.directionalShadowMap,Ne.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Ne.spotShadowMap.value=F.state.spotShadowMap,Ne.spotLightMatrix.value=F.state.spotLightMatrix,Ne.spotLightMap.value=F.state.spotLightMap,Ne.pointShadowMap.value=F.state.pointShadowMap,Ne.pointShadowMatrix.value=F.state.pointShadowMatrix),G.currentProgram=Ge,G.uniformsList=null,Ge}function Zh(E){if(E.uniformsList===null){const N=E.currentProgram.getUniforms();E.uniformsList=aa.seqWithValue(N.seq,E.uniforms)}return E.uniformsList}function Kh(E,N){const V=pe.get(E);V.outputColorSpace=N.outputColorSpace,V.batching=N.batching,V.batchingColor=N.batchingColor,V.instancing=N.instancing,V.instancingColor=N.instancingColor,V.instancingMorph=N.instancingMorph,V.skinning=N.skinning,V.morphTargets=N.morphTargets,V.morphNormals=N.morphNormals,V.morphColors=N.morphColors,V.morphTargetsCount=N.morphTargetsCount,V.numClippingPlanes=N.numClippingPlanes,V.numIntersection=N.numClipIntersection,V.vertexAlphas=N.vertexAlphas,V.vertexTangents=N.vertexTangents,V.toneMapping=N.toneMapping}function ip(E,N,V,G,F){N.isScene!==!0&&(N=pt),ye.resetTextureUnits();const le=N.fog,_e=G.isMeshStandardMaterial?N.environment:null,Ae=b===null?T.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:lr,Me=(G.isMeshStandardMaterial?y:C).get(G.envMap||_e),Be=G.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Ge=!!V.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ne=!!V.morphAttributes.position,tt=!!V.morphAttributes.normal,ut=!!V.morphAttributes.color;let Rt=Ni;G.toneMapped&&(b===null||b.isXRRenderTarget===!0)&&(Rt=T.toneMapping);const Pt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,mt=Pt!==void 0?Pt.length:0,Fe=pe.get(G),Mt=v.state.lights;if(j===!0&&(oe===!0||E!==k)){const on=E===k&&G.id===D;Pe.setState(G,E,on)}let ot=!1;G.version===Fe.__version?(Fe.needsLights&&Fe.lightsStateVersion!==Mt.state.version||Fe.outputColorSpace!==Ae||F.isBatchedMesh&&Fe.batching===!1||!F.isBatchedMesh&&Fe.batching===!0||F.isBatchedMesh&&Fe.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Fe.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Fe.instancing===!1||!F.isInstancedMesh&&Fe.instancing===!0||F.isSkinnedMesh&&Fe.skinning===!1||!F.isSkinnedMesh&&Fe.skinning===!0||F.isInstancedMesh&&Fe.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Fe.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Fe.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Fe.instancingMorph===!1&&F.morphTexture!==null||Fe.envMap!==Me||G.fog===!0&&Fe.fog!==le||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==Pe.numPlanes||Fe.numIntersection!==Pe.numIntersection)||Fe.vertexAlphas!==Be||Fe.vertexTangents!==Ge||Fe.morphTargets!==Ne||Fe.morphNormals!==tt||Fe.morphColors!==ut||Fe.toneMapping!==Rt||Fe.morphTargetsCount!==mt)&&(ot=!0):(ot=!0,Fe.__version=G.version);let Mn=Fe.currentProgram;ot===!0&&(Mn=vo(G,N,F));let bs=!1,En=!1,yr=!1;const Et=Mn.getUniforms(),mn=Fe.uniforms;if(ne.useProgram(Mn.program)&&(bs=!0,En=!0,yr=!0),G.id!==D&&(D=G.id,En=!0),bs||k!==E){ne.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Et.setValue(w,"projectionMatrix",E.projectionMatrix),Et.setValue(w,"viewMatrix",E.matrixWorldInverse);const xn=Et.map.cameraPosition;xn!==void 0&&xn.setValue(w,Ee.setFromMatrixPosition(E.matrixWorld)),he.logarithmicDepthBuffer&&Et.setValue(w,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Et.setValue(w,"isOrthographic",E.isOrthographicCamera===!0),k!==E&&(k=E,En=!0,yr=!0)}if(F.isSkinnedMesh){Et.setOptional(w,F,"bindMatrix"),Et.setOptional(w,F,"bindMatrixInverse");const on=F.skeleton;on&&(on.boneTexture===null&&on.computeBoneTexture(),Et.setValue(w,"boneTexture",on.boneTexture,ye))}F.isBatchedMesh&&(Et.setOptional(w,F,"batchingTexture"),Et.setValue(w,"batchingTexture",F._matricesTexture,ye),Et.setOptional(w,F,"batchingIdTexture"),Et.setValue(w,"batchingIdTexture",F._indirectTexture,ye),Et.setOptional(w,F,"batchingColorTexture"),F._colorsTexture!==null&&Et.setValue(w,"batchingColorTexture",F._colorsTexture,ye));const In=V.morphAttributes;if((In.position!==void 0||In.normal!==void 0||In.color!==void 0)&&ze.update(F,V,Mn),(En||Fe.receiveShadow!==F.receiveShadow)&&(Fe.receiveShadow=F.receiveShadow,Et.setValue(w,"receiveShadow",F.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(mn.envMap.value=Me,mn.flipEnvMap.value=Me.isCubeTexture&&Me.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&N.environment!==null&&(mn.envMapIntensity.value=N.environmentIntensity),mn.dfgLUT!==void 0&&(mn.dfgLUT.value=db()),En&&(Et.setValue(w,"toneMappingExposure",T.toneMappingExposure),Fe.needsLights&&sp(mn,yr),le&&G.fog===!0&&De.refreshFogUniforms(mn,le),De.refreshMaterialUniforms(mn,G,ae,re,v.state.transmissionRenderTarget[E.id]),aa.upload(w,Zh(Fe),mn,ye)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(aa.upload(w,Zh(Fe),mn,ye),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Et.setValue(w,"center",F.center),Et.setValue(w,"modelViewMatrix",F.modelViewMatrix),Et.setValue(w,"normalMatrix",F.normalMatrix),Et.setValue(w,"modelMatrix",F.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const on=G.uniformsGroups;for(let xn=0,Wa=on.length;xn<Wa;xn++){const Xi=on[xn];ge.update(Xi,Mn),ge.bind(Xi,Mn)}}return Mn}function sp(E,N){E.ambientLightColor.needsUpdate=N,E.lightProbe.needsUpdate=N,E.directionalLights.needsUpdate=N,E.directionalLightShadows.needsUpdate=N,E.pointLights.needsUpdate=N,E.pointLightShadows.needsUpdate=N,E.spotLights.needsUpdate=N,E.spotLightShadows.needsUpdate=N,E.rectAreaLights.needsUpdate=N,E.hemisphereLights.needsUpdate=N}function rp(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(E,N,V){const G=pe.get(E);G.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),pe.get(E.texture).__webglTexture=N,pe.get(E.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:V,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,N){const V=pe.get(E);V.__webglFramebuffer=N,V.__useDefaultFramebuffer=N===void 0};const op=w.createFramebuffer();this.setRenderTarget=function(E,N=0,V=0){b=E,U=N,M=V;let G=!0,F=null,le=!1,_e=!1;if(E){const Me=pe.get(E);if(Me.__useDefaultFramebuffer!==void 0)ne.bindFramebuffer(w.FRAMEBUFFER,null),G=!1;else if(Me.__webglFramebuffer===void 0)ye.setupRenderTarget(E);else if(Me.__hasExternalTextures)ye.rebindTextures(E,pe.get(E.texture).__webglTexture,pe.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Ne=E.depthTexture;if(Me.__boundDepthTexture!==Ne){if(Ne!==null&&pe.has(Ne)&&(E.width!==Ne.image.width||E.height!==Ne.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ye.setupDepthRenderbuffer(E)}}const Be=E.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(_e=!0);const Ge=pe.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ge[N])?F=Ge[N][V]:F=Ge[N],le=!0):E.samples>0&&ye.useMultisampledRTT(E)===!1?F=pe.get(E).__webglMultisampledFramebuffer:Array.isArray(Ge)?F=Ge[V]:F=Ge,I.copy(E.viewport),B.copy(E.scissor),z=E.scissorTest}else I.copy(et).multiplyScalar(ae).floor(),B.copy(nt).multiplyScalar(ae).floor(),z=st;if(V!==0&&(F=op),ne.bindFramebuffer(w.FRAMEBUFFER,F)&&G&&ne.drawBuffers(E,F),ne.viewport(I),ne.scissor(B),ne.setScissorTest(z),le){const Me=pe.get(E.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+N,Me.__webglTexture,V)}else if(_e){const Me=N;for(let Be=0;Be<E.textures.length;Be++){const Ge=pe.get(E.textures[Be]);w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0+Be,Ge.__webglTexture,V,Me)}}else if(E!==null&&V!==0){const Me=pe.get(E.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,Me.__webglTexture,V)}D=-1},this.readRenderTargetPixels=function(E,N,V,G,F,le,_e,Ae=0){if(!(E&&E.isWebGLRenderTarget)){Ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=pe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&_e!==void 0&&(Me=Me[_e]),Me){ne.bindFramebuffer(w.FRAMEBUFFER,Me);try{const Be=E.textures[Ae],Ge=Be.format,Ne=Be.type;if(!he.textureFormatReadable(Ge)){Ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!he.textureTypeReadable(Ne)){Ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=E.width-G&&V>=0&&V<=E.height-F&&(E.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+Ae),w.readPixels(N,V,G,F,We.convert(Ge),We.convert(Ne),le))}finally{const Be=b!==null?pe.get(b).__webglFramebuffer:null;ne.bindFramebuffer(w.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(E,N,V,G,F,le,_e,Ae=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=pe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&_e!==void 0&&(Me=Me[_e]),Me)if(N>=0&&N<=E.width-G&&V>=0&&V<=E.height-F){ne.bindFramebuffer(w.FRAMEBUFFER,Me);const Be=E.textures[Ae],Ge=Be.format,Ne=Be.type;if(!he.textureFormatReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!he.textureTypeReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const tt=w.createBuffer();w.bindBuffer(w.PIXEL_PACK_BUFFER,tt),w.bufferData(w.PIXEL_PACK_BUFFER,le.byteLength,w.STREAM_READ),E.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+Ae),w.readPixels(N,V,G,F,We.convert(Ge),We.convert(Ne),0);const ut=b!==null?pe.get(b).__webglFramebuffer:null;ne.bindFramebuffer(w.FRAMEBUFFER,ut);const Rt=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0);return w.flush(),await Zp(w,Rt,4),w.bindBuffer(w.PIXEL_PACK_BUFFER,tt),w.getBufferSubData(w.PIXEL_PACK_BUFFER,0,le),w.deleteBuffer(tt),w.deleteSync(Rt),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,N=null,V=0){const G=Math.pow(2,-V),F=Math.floor(E.image.width*G),le=Math.floor(E.image.height*G),_e=N!==null?N.x:0,Ae=N!==null?N.y:0;ye.setTexture2D(E,0),w.copyTexSubImage2D(w.TEXTURE_2D,V,0,0,_e,Ae,F,le),ne.unbindTexture()};const ap=w.createFramebuffer(),cp=w.createFramebuffer();this.copyTextureToTexture=function(E,N,V=null,G=null,F=0,le=null){le===null&&(F!==0?(io("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),le=F,F=0):le=0);let _e,Ae,Me,Be,Ge,Ne,tt,ut,Rt;const Pt=E.isCompressedTexture?E.mipmaps[le]:E.image;if(V!==null)_e=V.max.x-V.min.x,Ae=V.max.y-V.min.y,Me=V.isBox3?V.max.z-V.min.z:1,Be=V.min.x,Ge=V.min.y,Ne=V.isBox3?V.min.z:0;else{const In=Math.pow(2,-F);_e=Math.floor(Pt.width*In),Ae=Math.floor(Pt.height*In),E.isDataArrayTexture?Me=Pt.depth:E.isData3DTexture?Me=Math.floor(Pt.depth*In):Me=1,Be=0,Ge=0,Ne=0}G!==null?(tt=G.x,ut=G.y,Rt=G.z):(tt=0,ut=0,Rt=0);const mt=We.convert(N.format),Fe=We.convert(N.type);let Mt;N.isData3DTexture?(ye.setTexture3D(N,0),Mt=w.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(ye.setTexture2DArray(N,0),Mt=w.TEXTURE_2D_ARRAY):(ye.setTexture2D(N,0),Mt=w.TEXTURE_2D),w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,N.flipY),w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),w.pixelStorei(w.UNPACK_ALIGNMENT,N.unpackAlignment);const ot=w.getParameter(w.UNPACK_ROW_LENGTH),Mn=w.getParameter(w.UNPACK_IMAGE_HEIGHT),bs=w.getParameter(w.UNPACK_SKIP_PIXELS),En=w.getParameter(w.UNPACK_SKIP_ROWS),yr=w.getParameter(w.UNPACK_SKIP_IMAGES);w.pixelStorei(w.UNPACK_ROW_LENGTH,Pt.width),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,Pt.height),w.pixelStorei(w.UNPACK_SKIP_PIXELS,Be),w.pixelStorei(w.UNPACK_SKIP_ROWS,Ge),w.pixelStorei(w.UNPACK_SKIP_IMAGES,Ne);const Et=E.isDataArrayTexture||E.isData3DTexture,mn=N.isDataArrayTexture||N.isData3DTexture;if(E.isDepthTexture){const In=pe.get(E),on=pe.get(N),xn=pe.get(In.__renderTarget),Wa=pe.get(on.__renderTarget);ne.bindFramebuffer(w.READ_FRAMEBUFFER,xn.__webglFramebuffer),ne.bindFramebuffer(w.DRAW_FRAMEBUFFER,Wa.__webglFramebuffer);for(let Xi=0;Xi<Me;Xi++)Et&&(w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,pe.get(E).__webglTexture,F,Ne+Xi),w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,pe.get(N).__webglTexture,le,Rt+Xi)),w.blitFramebuffer(Be,Ge,_e,Ae,tt,ut,_e,Ae,w.DEPTH_BUFFER_BIT,w.NEAREST);ne.bindFramebuffer(w.READ_FRAMEBUFFER,null),ne.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else if(F!==0||E.isRenderTargetTexture||pe.has(E)){const In=pe.get(E),on=pe.get(N);ne.bindFramebuffer(w.READ_FRAMEBUFFER,ap),ne.bindFramebuffer(w.DRAW_FRAMEBUFFER,cp);for(let xn=0;xn<Me;xn++)Et?w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,In.__webglTexture,F,Ne+xn):w.framebufferTexture2D(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,In.__webglTexture,F),mn?w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,on.__webglTexture,le,Rt+xn):w.framebufferTexture2D(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,on.__webglTexture,le),F!==0?w.blitFramebuffer(Be,Ge,_e,Ae,tt,ut,_e,Ae,w.COLOR_BUFFER_BIT,w.NEAREST):mn?w.copyTexSubImage3D(Mt,le,tt,ut,Rt+xn,Be,Ge,_e,Ae):w.copyTexSubImage2D(Mt,le,tt,ut,Be,Ge,_e,Ae);ne.bindFramebuffer(w.READ_FRAMEBUFFER,null),ne.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else mn?E.isDataTexture||E.isData3DTexture?w.texSubImage3D(Mt,le,tt,ut,Rt,_e,Ae,Me,mt,Fe,Pt.data):N.isCompressedArrayTexture?w.compressedTexSubImage3D(Mt,le,tt,ut,Rt,_e,Ae,Me,mt,Pt.data):w.texSubImage3D(Mt,le,tt,ut,Rt,_e,Ae,Me,mt,Fe,Pt):E.isDataTexture?w.texSubImage2D(w.TEXTURE_2D,le,tt,ut,_e,Ae,mt,Fe,Pt.data):E.isCompressedTexture?w.compressedTexSubImage2D(w.TEXTURE_2D,le,tt,ut,Pt.width,Pt.height,mt,Pt.data):w.texSubImage2D(w.TEXTURE_2D,le,tt,ut,_e,Ae,mt,Fe,Pt);w.pixelStorei(w.UNPACK_ROW_LENGTH,ot),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,Mn),w.pixelStorei(w.UNPACK_SKIP_PIXELS,bs),w.pixelStorei(w.UNPACK_SKIP_ROWS,En),w.pixelStorei(w.UNPACK_SKIP_IMAGES,yr),le===0&&N.generateMipmaps&&w.generateMipmap(Mt),ne.unbindTexture()},this.initRenderTarget=function(E){pe.get(E).__webglFramebuffer===void 0&&ye.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?ye.setTextureCube(E,0):E.isData3DTexture?ye.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?ye.setTexture2DArray(E,0):ye.setTexture2D(E,0),ne.unbindTexture()},this.resetState=function(){U=0,M=0,b=null,ne.reset(),L.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}}function Ia(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new rn;let l=0;for(let h=0;h<i.length;++h){const u=i[h];let f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(t){let h=0;const u=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(const h in r){const u=nf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let _=0;_<o[h].length;++_)d.push(o[h][_][f]);const g=nf(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function nf(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){const h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}const o=new e(r),a=new un(o,t,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const u=c/t;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<t;g++){const _=h.getComponent(f,g);a.setComponent(f+u,g,_)}}else o.set(h.array,c);c+=h.count*t}return s!==void 0&&(a.gpuType=s),a}const tr=1/60,Js=44,qt={radius:.36,height:1.8,crouch:1.15,eye:.17,step:.55,airStep:.34},It={gravity:25,jump:8.6,walk:8.6,sprint:11.4,crouch:4.4,aim:6.2,accel:12,airAccel:14,airCap:1.15,friction:6.2,stopSpeed:3.2,slideTime:.8,slideBoost:4.2,slideFriction:.7,slideMin:6.6,slideCooldown:.45,slideCap:17,maxSpeed:20},nn=[{id:"rifle",name:"VX-7 CARBINE",caliber:"5.56",mag:30,reserve:120,interval:.1,auto:!0,reload:2.1,damage:{head:68,body:27,legs:21},range:160,spread:{hip:.026,ads:.0012,move:.0024,air:.055},bloom:.0055,bloomMax:.028,bloomRecover:.09,kick:.0105,adsZoom:1.45,adsSens:.62},{id:"pistol",name:"P-11 SIDEARM",caliber:"9MM",mag:12,reserve:48,interval:.15,auto:!1,reload:1.45,damage:{head:58,body:24,legs:18},range:100,spread:{hip:.018,ads:.0025,move:.0016,air:.04},bloom:.009,bloomMax:.03,bloomRecover:.12,kick:.017,adsZoom:1.2,adsSens:.8},{id:"knife",name:"KX-3 KNIFE",caliber:"MELEE",melee:!0,mag:0,reserve:0,interval:.55,auto:!0,reload:0,damage:{head:75,body:55,legs:45},range:2.1,spread:{hip:0,ads:0,move:0,air:0},bloom:0,bloomMax:0,bloomRecover:1,kick:0,adsZoom:1,adsSens:1}],Rd=nn.length,Cc=.22,xt=(i,e,t)=>Math.max(e,Math.min(t,i)),fr=[],gr=[],Pd=[],mb=[],Nl=[],xb={n:"s",s:"n",e:"w",w:"e"};function Fi(i,e,t,n,s,r,o="block"){const a={x:i,y:e,z:t,w:n,h:s,d:r,kind:o,id:fr.length};return fr.push(a),a}const vn=(i,e,t,n,s,r,o=0)=>Fi(i,o+s/2,e,t,s,n,r),gb=i=>{i(1),i(-1)};function Dd(i,e,t,n,s,r,o=.9,a=.3){const c={n:{axis:"x",fixed:e-n/2+a/2,from:i-t/2,to:i+t/2,center:i},s:{axis:"x",fixed:e+n/2-a/2,from:i-t/2,to:i+t/2,center:i},w:{axis:"z",fixed:i-t/2+a/2,from:e-n/2+a,to:e+n/2-a,center:e},e:{axis:"z",fixed:i+t/2-a/2,from:e-n/2+a,to:e+n/2-a,center:e}};for(const[l,h]of Object.entries(c)){const u=r.filter(g=>g.side===l).map(g=>[h.center+g.offset-g.width/2,h.center+g.offset+g.width/2]).sort((g,_)=>g[0]-_[0]);let f=h.from;const d=(g,_)=>{_-g<.05||(h.axis==="x"?Fi((g+_)/2,s+o/2,h.fixed,_-g,o,a,"parapet"):Fi(h.fixed,s+o/2,(g+_)/2,a,o,_-g,"parapet"))};for(const[g,_]of u)d(f,g),f=_;d(f,h.to)}}const Fl=(i,e)=>e.map(t=>i>0?t:{...t,side:xb[t.side],offset:-t.offset});function sf(i,e,t,n,s,r,{doors:o=[],gaps:a=[],t:c=.6,parapet:l=.9}={}){e*=i,t*=i,o=Fl(i,o),a=Fl(i,a);const h={n:{axis:"x",fixed:t-s/2+c/2,from:e-n/2,to:e+n/2,center:e},s:{axis:"x",fixed:t+s/2-c/2,from:e-n/2,to:e+n/2,center:e},w:{axis:"z",fixed:e-n/2+c/2,from:t-s/2+c,to:t+s/2-c,center:t},e:{axis:"z",fixed:e+n/2-c/2,from:t-s/2+c,to:t+s/2-c,center:t}};for(const[u,f]of Object.entries(h)){const d=o.filter(m=>m.side===u).map(m=>({a:f.center+m.offset-m.width/2,b:f.center+m.offset+m.width/2,h:m.height||2.7})).sort((m,p)=>m.a-p.a),g=(m,p,x,v)=>{p-m<.02||v-x<.02||(f.axis==="x"?Fi((m+p)/2,(x+v)/2,f.fixed,p-m,v-x,c,x>0?"lintel":"wall"):Fi(f.fixed,(x+v)/2,(m+p)/2,c,v-x,p-m,x>0?"lintel":"wall"))};let _=f.from;for(const m of d)g(_,m.a,0,r),g(m.a,m.b,m.h,r),_=m.b;g(_,f.to,0,r)}Fi(e,r+.2,t,n,.4,s,"roof"),l&&Dd(e,t,n,s,r+.4,a,l)}function _b(i,e,t,n,s,r,o=[]){e*=i,t*=i,vn(e,t,n,s,r,"block"),Dd(e,t,n,s,r,Fl(i,o))}function vb(i,e,t,n,s,r,o,a=.4,c=.6){for(let l=0;l<o;l++){const h=(l+1)*a;vn(i*(e+n*(l+.5)*c),i*(t+s*(l+.5)*c),c,r,h,"stair")}}function yb(i,e,t,n,s,r,o,a){gr.push({x:i*e,z:i*t,w:n,d:s,h:r,axis:o,sign:a*i})}const Lt=(i,e,t,n=1.3,s=0)=>vn(i*e,i*t,n,n,n,"crate",s),Vs=(i,e,t,n,s)=>vn(i*e,i*t,n,s,1.1,"barrier"),wc=(i,e,t,n,s=0)=>vn(i*e,i*t,n==="x"?6.1:2.5,n==="x"?2.5:6.1,2.6,"container",s),Lr=(i,e,t)=>vn(i*e,i*t,.75,.75,1.05,"barrel"),Gs=(i,e,t,n)=>Pd.push([i*e,t,i*n]),bb=(i,e,t)=>mb.push([i*e,i*t]),zr=(i,e,t,n)=>Nl.push({id:Nl.length,x:i*e,y:t,z:i*n});for(const i of[-45,45])vn(0,i,92,2,9,"perimeter");for(const i of[-45,45])vn(i,0,2,88,9,"perimeter");vn(0,0,7.8,2.5,2.6,"container",2.6);zr(1,0,0,0);gb(i=>{sf(i,-30,-34,20,14,5.2,{doors:[{side:"s",offset:6,width:2.8},{side:"e",offset:2.2,width:2.8},{side:"w",offset:3,width:2.2},{side:"n",offset:-4,width:2.2}],gaps:[{side:"s",offset:-1.2,width:2.6},{side:"e",offset:-2,width:2.8}]}),vb(i,-39,-25.8,1,0,2.4,14),Lt(i,-36.6,-38.6,1.4),Lt(i,-35.1,-38.9,1.2),Lt(i,-36.6,-38.6,1,1.4),vn(i*-28.5,i*-36.5,4,.6,1.1,"barrier"),Lt(i,-23.6,-38.4,1.3),Lt(i,-26,-30.2,1.2),Lr(i,-38.8,-29.2),Lr(i,-38,-28.6),_b(i,31,-34,12,14,5.6,[{side:"s",offset:0,width:4.6},{side:"w",offset:-2,width:2.8}]),yb(i,31,-19,4.4,16,5.6,"z",-1),vn(i*33.6,i*-38.6,2.4,1.8,1.2,"metal",5.6),vn(i*27.4,i*-39.4,1.4,1.2,.8,"metal",5.6),Fi(i*2.5,5.45,i*-36,45,.3,2.6,"catwalk");for(const e of[-37.25,-34.75])Fi(i*2.5,6.05,i*e,45,.9,.1,"rail");for(const e of[-9,2.5,14])vn(i*e,i*-36,.5,.5,5.3,"steel");vn(i*-4,i*-39.5,8,4,2.8,"block"),Lt(i,1.2,-38.6,1.3),wc(i,12,-41.5,"x"),Vs(i,-10,-30,4,.7),Vs(i,16,-30,.7,4),Lt(i,8,-31,1.4),Lt(i,9.4,-30.6,1.1),sf(i,-12,-16,9,8,3.2,{doors:[{side:"s",offset:1.5,width:2.2},{side:"e",offset:0,width:2.2},{side:"n",offset:-2,width:2.2}],gaps:[{side:"w",offset:2,width:2.4}],parapet:.6}),Lt(i,-17.4,-12.8,1.2),Lt(i,-17.4,-14,1.2),Lt(i,-17.4,-14,1.2,1.2),Lt(i,-10,-18.2,1.2),wc(i,-33,-12,"z"),Lt(i,-36.6,-6,1.4),Lt(i,-36.6,-4.6,1.2),Vs(i,-27,-6,.7,4),Lr(i,-40,-14),Lr(i,-40.7,-15),Vs(i,-6,-8,3.5,.7),Lt(i,-7,-11,1.3),Vs(i,3,-17,4,.7),wc(i,-2.6,0,"z"),Lt(i,-5.1,2.4,1.2),Lt(i,-2.6,-2,1.2,2.6),Lt(i,24,-16,1.4),Lt(i,22.7,-16.3,1.1),Vs(i,38,-18,.7,4),Lt(i,40.5,-33,1.4),Lt(i,41.6,-31.8,1.2),Lr(i,39,-38.5),zr(i,-33,0,-31),zr(i,29,5.6,-31),zr(i,6,0,-33),zr(i,-39,0,-10),Gs(i,-30,0,-33),Gs(i,-42,0,-21),Gs(i,31,5.6,-34),Gs(i,0,0,-31),Gs(i,-12,0,-15.5),Gs(i,22,0,-6);for(const[e,t]of[[-30,-33],[-42,-21],[0,-31],[-12,-15.5],[22,-6],[-20,-22],[0,-12],[-20,0],[-38,0],[38,-24],[-24,-26],[12,-24],[-42,-42],[40,-42],[8,-8],[-30,-12],[28,-2]])bb(i,e,t)});const Ii=4,ca=new Map;let Ac=0;const Ld=(i,e)=>(i+64)*256+(e+64);for(const i of fr)for(let e=Math.floor((i.x-i.w/2)/Ii);e<=Math.floor((i.x+i.w/2)/Ii);e++)for(let t=Math.floor((i.z-i.d/2)/Ii);t<=Math.floor((i.z+i.d/2)/Ii);t++){const n=Ld(e,t);ca.has(n)||ca.set(n,[]),ca.get(n).push(i)}const Sb=[];function fo(i,e,t,n=Sb){Ac++,n.length=0;for(let s=Math.floor((i-t)/Ii);s<=Math.floor((i+t)/Ii);s++)for(let r=Math.floor((e-t)/Ii);r<=Math.floor((e+t)/Ii);r++){const o=ca.get(Ld(s,r));if(o)for(const a of o)a._s!==Ac&&(a._s=Ac,n.push(a))}return n}function Ua(i,e,t){const n=i.axis==="z"?t-i.z:e-i.x,s=i.axis==="z"?e-i.x:t-i.z;return Math.abs(s)>i.w/2||Math.abs(n)>i.d/2?null:i.h*(n/i.d*i.sign+.5)}const Id=i=>i.axis==="z"?[i.w/2,i.d/2]:[i.d/2,i.w/2];function Ud(i,e,t,n){let s=Math.abs(i)<46&&Math.abs(e)<46?0:-1/0;for(const r of fo(i,e,t+.1)){const o=r.y+r.h/2;o>n||o<=s||Math.abs(i-r.x)<r.w/2+t*.7&&Math.abs(e-r.z)<r.d/2+t*.7&&(s=o)}for(const r of gr){const[o,a]=Id(r),c=Ua(r,xt(i,r.x-o,r.x+o),xt(e,r.z-a,r.z+a));c!==null&&Math.abs(i-r.x)<o+t*.5&&Math.abs(e-r.z)<a+t*.5&&c<=n&&c>s&&(s=c)}return s}function Mb(i,e){for(const t of fo(i.x,i.z,qt.radius)){const n=t.y-t.h/2;if(!(n<i.y+.05||n>i.y+e)&&Math.abs(i.x-t.x)<t.w/2+qt.radius&&Math.abs(i.z-t.z)<t.d/2+qt.radius)return!0}return!1}function rf(i,e,t,n,s,r){const o=xt(i.x,e,t),a=xt(i.z,n,s);let c=i.x-o,l=i.z-a;const h=c*c+l*l;if(h>=r*r)return;let u,f,d;if(h>1e-10){const _=Math.sqrt(h);u=c/_,f=l/_,d=r-_}else{const _=[[i.x-e,-1,0],[t-i.x,1,0],[i.z-n,0,-1],[s-i.z,0,1]].sort((m,p)=>m[0]-p[0]);d=_[0][0]+r,u=_[0][1],f=_[0][2]}i.x+=u*d,i.z+=f*d;const g=i.vx*u+i.vz*f;g<0&&(i.vx-=g*u,i.vz-=g*f)}function Eb(i,e,t,n){const s=qt.radius,r=Math.max(1,Math.ceil(Math.max(Math.abs(i.vx),Math.abs(i.vz),Math.abs(i.vy))*e/.2)),o=e/r;let a=!1;for(let c=0;c<r;c++){const l=i.ground,h=l?qt.step:i.vy<2?qt.airStep:.02;i.x+=i.vx*o,i.z+=i.vz*o;for(let f=0;f<2;f++){for(const d of fo(i.x,i.z,s+.2)){const g=d.y+d.h/2,_=d.y-d.h/2;g<=i.y+h||_>=i.y+i.height-.02||rf(i,d.x-d.w/2,d.x+d.w/2,d.z-d.d/2,d.z+d.d/2,s)}for(const d of gr){const[g,_]=Id(d),m=xt(i.x,d.x-g,d.x+g),p=xt(i.z,d.z-_,d.z+_),x=Ua(d,m,p);x===null||x<=i.y+h||rf(i,d.x-g,d.x+g,d.z-_,d.z+_,s)}}i.x=xt(i.x,-Js+s,Js-s),i.z=xt(i.z,-Js+s,Js-s);let u=i.y+i.vy*o;if(i.vy<=0){const f=Ud(i.x,i.z,s,i.y+h);l&&!n&&f>=i.y-.62&&(u=Math.max(u,f)),u<=f?(l||(a=!0),u=f,i.vy=0,i.ground=!0):i.ground=!1}else{i.ground=!1;for(const f of fo(i.x,i.z,s)){const d=f.y-f.h/2;d<i.y+i.height-.05||d>u+i.height||Math.abs(i.x-f.x)<f.w/2+s*.8&&Math.abs(i.z-f.z)<f.d/2+s*.8&&(u=d-i.height,i.vy=0)}}i.y=u}return a}function of(i,e,t,n,s,r){const o=n-(i.vx*e+i.vz*t);if(o<=0)return;const a=Math.min(s*n*r,o);i.vx+=a*e,i.vz+=a*t}function Tb(i,e,t,n,s){if(!n)return;const o=Math.min(n,It.airCap)-(i.vx*e+i.vz*t);if(o<=0)return;const a=Math.min(It.airAccel*n*s,o);i.vx+=a*e,i.vz+=a*t}function af(i,e,t){const n=Math.hypot(i.vx,i.vz);if(n<.01){i.vx=i.vz=0;return}const s=Math.max(n,It.stopSpeed)*e*t,r=Math.max(0,n-s)/n;i.vx*=r,i.vz*=r}function Ol(i){i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}function Cb(i,e){return{x:-Math.sin(i)*Math.cos(e),y:Math.sin(e),z:-Math.cos(i)*Math.cos(e)}}const cf=i=>({x:i.x,y:i.y+i.height-qt.eye,z:i.z});function Nd(i){const e=nn[i.weapon],t=Math.hypot(i.vx,i.vz);let n=i.aiming?e.spread.ads:e.spread.hip;return n+=t*e.spread.move*(i.aiming?.35:1),i.ground||(n+=e.spread.air),n+=i.bloom*(i.aiming?.3:1),i.crouched&&i.ground&&(n*=.75),n}const wb=i=>i.yaw+(i.recoilYaw||0),Ab=i=>xt(i.pitch+(i.recoil||0),-1.5,1.5);function lf(i){const e=wb(i),t=Ab(i),n=Cb(e,t);if(nn[i.weapon].melee)return n;const s={x:Math.cos(e),y:0,z:-Math.sin(e)},r={x:s.y*n.z-s.z*n.y,y:s.z*n.x-s.x*n.z,z:s.x*n.y-s.y*n.x},o=Nd(i),a=Ol(i.seed*7919+i.shots*2)*Math.PI*2,c=Math.sqrt(Ol(i.seed*7919+i.shots*2+1))*o,l={x:n.x+(s.x*Math.cos(a)+r.x*Math.sin(a))*c,y:n.y+(s.y*Math.cos(a)+r.y*Math.sin(a))*c,z:n.z+(s.z*Math.cos(a)+r.z*Math.sin(a))*c},h=Math.hypot(l.x,l.y,l.z);return{x:l.x/h,y:l.y/h,z:l.z/h}}function Rb(i,e,t,n=qt.radius){if(Math.abs(i)>Js-n||Math.abs(t)>Js-n)return!1;for(const s of fo(i,t,n+.1))if(!(s.y+s.h/2<=e+.05||s.y-s.h/2>=e+qt.height)&&Math.abs(i-s.x)<s.w/2+n&&Math.abs(t-s.z)<s.d/2+n)return!1;for(const s of gr){const r=Ua(s,i,t);if(r!==null&&r>e+qt.step)return!1}return Ud(i,t,n,e+qt.step)>=e-.05}function hf(i,e,t=tr,n=!1){const s={fired:!1,jumped:!1,landed:!1,impact:0,reloadStart:!1,reloaded:!1,swapped:!1,empty:!1,slid:!1};if(Number.isFinite(e.yaw)&&(i.yaw=e.yaw),Number.isFinite(e.pitch)&&(i.pitch=xt(e.pitch,-1.5,1.5)),i.hp<=0)return s;n&&(e={yaw:i.yaw,pitch:i.pitch});const r=i.ground,o=(e.w?1:0)-(e.s?1:0),a=(e.d?1:0)-(e.a?1:0),c=Math.hypot(i.vx,i.vz);if(i.slideCd=Math.max(0,i.slideCd-t),e.crouch&&!i.crouchHeld&&i.ground&&c>It.slideMin&&i.slideCd<=0){i.slide=It.slideTime,i.slideCd=It.slideTime+It.slideCooldown;const U=Math.min(It.slideBoost,It.slideCap-c);U>0&&(i.vx+=i.vx/c*U,i.vz+=i.vz/c*U),s.slid=!0}i.crouchHeld=!!e.crouch,i.slide>0&&(i.slide-=t,e.crouch||(i.slide=0)),i.slide=Math.max(0,i.slide);const l=e.crouch||i.slide>0?qt.crouch:qt.height;l>i.height&&Mb(i,l)||(i.height=l),i.crouched=i.height<1.5;const h=Math.sin(i.yaw),u=Math.cos(i.yaw);let f=a*u-o*h,d=-a*h-o*u;const g=Math.hypot(f,d);g>0&&(f/=g,d/=g),i.sprinting=!!e.sprint&&o>0&&!i.crouched&&!e.aim&&!e.fire&&i.slide<=0&&i.reload<=0;const _=g?i.crouched?It.crouch:i.sprinting?It.sprint:e.aim?It.aim:It.walk:0;i.jumpBuffer=Math.max(0,(i.jumpBuffer||0)-t),e.jump&&!i.ground&&(i.jumpBuffer=.12);const m=e.jump||i.jumpBuffer>0;i.ground&&(m?(i.jumpBuffer=0,i.vy=It.jump,i.ground=!1,s.jumped=!0,i.slide=0):i.slide>0?(af(i,It.slideFriction,t),of(i,f,d,_*.3,3,t)):(af(i,It.friction,t),of(i,f,d,_,It.accel,t))),i.ground||Tb(i,f,d,_||0,t);const p=Math.hypot(i.vx,i.vz);p>It.maxSpeed&&(i.vx*=It.maxSpeed/p,i.vz*=It.maxSpeed/p);const x=i.vy;i.vy-=It.gravity*t,Eb(i,t,r,s.jumped)&&(s.landed=!0,s.impact=-x),i.cooldown=Math.max(0,i.cooldown-t),i.swap=Math.max(0,i.swap-t);const v=Number.isInteger(e.slot)&&e.slot>=0&&e.slot<Rd?e.slot:0;v!==i.weapon&&(i.weapon=v,i.swap=v===2?.25:.42,i.reload=0,s.swapped=!0);const S=nn[i.weapon],A=i.weapon;if(i.bloom=Math.max(0,i.bloom-t*S.bloomRecover),i.cooldown<=0){const U=Math.exp(-6.5*t);i.recoil=(i.recoil||0)*U,i.recoilYaw=(i.recoilYaw||0)*U}if(S.melee){i.reload=0,i.aiming=!1;const U=e.fire&&i.cooldown<=0&&i.swap<=0;return i.fireHeld=!!e.fire,U&&(i.cooldown=S.interval,s.fired=!0,s.melee=!0,s.origin=cf(i),s.dir=lf(i)),s}if(i.reload>0){if(i.reload-=t,i.reload<=0){i.reload=0;const U=Math.min(S.mag-i.ammo[A],i.reserve[A]);i.ammo[A]+=U,i.reserve[A]-=U,s.reloaded=!0,i.ammo[A]=xt(i.ammo[A],0,S.mag),i.reserve[A]=Math.max(0,i.reserve[A])}}else e.reload&&i.ammo[A]<S.mag&&i.reserve[A]>0&&i.swap<=0&&(i.reload=S.reload,s.reloadStart=!0);i.aiming=!!e.aim&&i.reload<=0&&i.swap<=0&&!i.sprinting;const T=e.fire&&(S.auto||!i.fireHeld),P=e.fire&&!i.fireHeld;return i.fireHeld=!!e.fire,T&&i.cooldown<=0&&i.reload<=0&&i.swap<=0&&(i.ammo[A]>0?(i.ammo[A]--,i.cooldown=S.interval,i.shots++,s.fired=!0,s.origin=cf(i),s.dir=lf(i),i.bloom=Math.min(S.bloomMax,i.bloom+S.bloom),i.recoil=Math.min(Cc,(i.recoil||0)+S.kick*(i.aiming?.6:1)),i.recoilYaw=xt((i.recoilYaw||0)+(Ol(i.seed*31+i.shots*7+3)-.5)*S.kick*.7,-Cc/2,Cc/2)):i.reserve[A]>0?(i.reload=S.reload,s.reloadStart=!0):P&&(s.empty=!0)),s}function Fd(i,e,t,n,s,r,o,a,c){let l=0,h=c,u=-1;const f=[t,n,s],d=[r,o,a],g=[i.x,i.y,i.z],_=[e.x,e.y,e.z];for(let m=0;m<3;m++){if(Math.abs(_[m])<1e-9){if(g[m]<f[m]||g[m]>d[m])return null;continue}let p=(f[m]-g[m])/_[m],x=(d[m]-g[m])/_[m];if(p>x&&([p,x]=[x,p]),p>l&&(l=p,u=m),x<h&&(h=x),l>h)return null}return{t:l,axis:u}}function Pb(i,e,t=160){let n=t,s=null;if(e.y<-1e-6){const r=-i.y/e.y;r>0&&r<n&&(n=r,s={x:0,y:1,z:0})}for(const r of fr){const o=Fd(i,e,r.x-r.w/2,r.y-r.h/2,r.z-r.d/2,r.x+r.w/2,r.y+r.h/2,r.z+r.d/2,n);if(o&&o.t<n&&o.t>0){n=o.t;const a=[e.x,e.y,e.z][o.axis];s={x:0,y:0,z:0},s["xyz"[o.axis]]=a>0?-1:1}}for(const r of gr){const o=r.h/r.d*r.sign,a=e.y-o*e[r.axis];if(Math.abs(a)<1e-7)continue;const c=(r.h*.5+o*(i[r.axis]-r[r.axis])-i.y)/a;if(c>0&&c<n&&Ua(r,i.x+e.x*c,i.z+e.z*c)!==null){n=c;const l={x:0,y:1,z:0};l[r.axis]=-o;const h=Math.hypot(l.x,l.y,l.z);s={x:l.x/h,y:l.y/h,z:l.z/h}}}return{t:n,normal:s}}function Db(i){const e=i.height/qt.height;return[{part:"head",minY:i.y+1.42*e,maxY:i.y+1.84*e,r:.19},{part:"body",minY:i.y+.82*e,maxY:i.y+1.42*e,r:.31},{part:"legs",minY:i.y,maxY:i.y+.82*e,r:.25}]}function Lb(i,e,t,n){let s=t,r=null,o=null;for(const a of n)for(const c of Db(a)){const l=Fd(i,e,a.x-c.r,c.minY,a.z-c.r,a.x+c.r,c.maxY,a.z+c.r,s);l&&l.t<s&&(s=l.t,r=a,o=c.part)}return{t:s,target:r,part:o}}function bn(i=256){const e=document.createElement("canvas");return e.width=e.height=i,[e,e.getContext("2d")]}function Hi(i,e,t,n=.08,s=1){let r=s;const o=()=>(r=r*16807%2147483647)/2147483647;for(let a=0;a<t;a++){const c=o()>.5?255:0;i.fillStyle=`rgba(${c},${c},${c},${o()*n})`;const l=1+o()*3;i.fillRect(o()*e,o()*e,l,l)}}function pn(i,e=!0,t=8){const n=new Ra(i);return n.colorSpace=Wt,e&&(n.wrapS=n.wrapT=Jr),n.anisotropy=t,n.generateMipmaps=!0,n.minFilter=Di,n}const Rc=new Map,Sn=(i,e)=>(Rc.has(i)||Rc.set(i,e()),Rc.get(i)),Ib=()=>Sn("floor",()=>{const[i,e]=bn(256);e.fillStyle="#9aa1a8",e.fillRect(0,0,256,256),Hi(e,256,2600,.05,7);for(const[t,n]of[[0,0],[128,0],[0,128],[128,128]]){const s=e.createLinearGradient(t,n,t+128,n+128);s.addColorStop(0,"#ffffff10"),s.addColorStop(1,"#00000010"),e.fillStyle=s,e.fillRect(t+3,n+3,122,122)}e.fillStyle="#6f777f";for(const t of[0,128])e.fillRect(t,0,4,256),e.fillRect(0,t,256,4);e.fillStyle="#b4bac0";for(const t of[4,132])e.fillRect(t,0,1,256),e.fillRect(0,t,256,1);return pn(i)}),Ub=()=>Sn("concrete",()=>{const[i,e]=bn(256);return e.fillStyle="#eceae4",e.fillRect(0,0,256,256),Hi(e,256,1400,.025,3),e.fillStyle="#d3d0c8",e.fillRect(0,0,256,2),e.fillRect(0,0,2,256),e.fillRect(128,0,1,256),pn(i)}),Nb=()=>Sn("red",()=>{const[i,e]=bn(128);return e.fillStyle="#6f2a2f",e.fillRect(0,0,128,128),Hi(e,128,500,.025,11),e.fillStyle="#6a252a",e.fillRect(0,0,128,2),pn(i)}),Fb=()=>Sn("container",()=>{const[i,e]=bn(128);for(let t=0;t<4;t++){const n=e.createLinearGradient(t*32,0,t*32+32,0);n.addColorStop(0,"#5d2025"),n.addColorStop(.3,"#8b3439"),n.addColorStop(.55,"#97393f"),n.addColorStop(.8,"#6f272c"),n.addColorStop(1,"#5d2025"),e.fillStyle=n,e.fillRect(t*32,0,32,128)}return Hi(e,128,600,.05,5),pn(i)}),Ob=()=>Sn("crate",()=>{const[i,e]=bn(256);for(let t=0;t<6;t++)e.fillStyle=["#a77c4d","#9c7143","#ad8253","#a17647","#987040","#a87d4e"][t],e.fillRect(0,t*43,256,43),e.fillStyle="#6e4e2c",e.fillRect(0,t*43,256,2);Hi(e,256,1800,.06,9),e.strokeStyle="#6a4a28",e.lineWidth=26,e.strokeRect(13,13,230,230),e.strokeStyle="#8b6439",e.lineWidth=18,e.strokeRect(13,13,230,230),e.save(),e.beginPath(),e.rect(26,26,204,204),e.clip(),e.strokeStyle="#6a4a28",e.lineWidth=24,e.beginPath(),e.moveTo(20,236),e.lineTo(236,20),e.stroke(),e.strokeStyle="#8b6439",e.lineWidth=16,e.stroke(),e.restore(),e.fillStyle="#3d3a36";for(const[t,n]of[[13,13],[243,13],[13,243],[243,243]])e.fillRect(t-5,n-5,10,10);return pn(i,!1)}),kb=()=>Sn("grating",()=>{const[i,e]=bn(128);e.fillStyle="#4b555c",e.fillRect(0,0,128,128),e.fillStyle="#2b3237";for(let t=0;t<8;t++)for(let n=0;n<8;n++)e.fillRect(t*16+3,n*16+3,10,10);return pn(i)}),Bb=()=>Sn("roof",()=>{const[i,e]=bn(256);e.fillStyle="#b9bcbc",e.fillRect(0,0,256,256),Hi(e,256,3500,.06,21),e.fillStyle="#9fa3a4";for(const t of[0,128])e.fillRect(t,0,3,256),e.fillRect(0,t,256,3);return pn(i)}),zb=()=>Sn("stair",()=>{const[i,e]=bn(128);return e.fillStyle="#c8c8c2",e.fillRect(0,0,128,128),Hi(e,128,1e3,.05,31),e.fillStyle="#a9a9a3",e.fillRect(0,0,128,3),e.fillRect(0,64,128,3),pn(i)}),Vb=()=>Sn("ramp",()=>{const[i,e]=bn(128);e.fillStyle="#b6b9b8",e.fillRect(0,0,128,128),Hi(e,128,1e3,.05,41),e.fillStyle="#8e9393";for(let t=0;t<4;t++)e.fillRect(0,t*32,128,6);return pn(i)}),Gb=()=>Sn("skyline",()=>{const[i,e]=bn(256);e.fillStyle="#e4e6e6",e.fillRect(0,0,256,256);for(let t=0;t<4;t++)for(let n=0;n<4;n++)e.fillStyle=(t+n)%3?"#93a9b8":"#7d95a6",e.fillRect(t*64+14,n*64+18,36,26),e.fillStyle="#cfd3d4",e.fillRect(t*64+14,n*64+44,36,4);return pn(i)}),Hb=()=>Sn("window",()=>{const[i,e]=bn(128),t=e.createLinearGradient(0,0,128,128);return t.addColorStop(0,"#a4c4d8"),t.addColorStop(.5,"#6f8fa6"),t.addColorStop(1,"#5b7487"),e.fillStyle="#c9cfd1",e.fillRect(0,0,128,128),e.fillStyle=t,e.fillRect(8,8,112,112),e.fillStyle="#c9cfd1",e.fillRect(62,8,4,112),e.fillRect(8,62,112,4),e.fillStyle="#ffffff30",e.beginPath(),e.moveTo(14,56),e.lineTo(50,14),e.lineTo(60,14),e.lineTo(24,56),e.fill(),pn(i,!1)});function Wb(i,{color:e="#2a3640",size:t=120,font:n="900",width:s=512,height:r=160,bg:o=null}={}){const a=document.createElement("canvas");a.width=s,a.height=r;const c=a.getContext("2d");return o&&(c.fillStyle=o,c.fillRect(0,0,s,r)),c.fillStyle=e,c.font=`${n} ${t}px "Barlow Condensed", "Arial Narrow", sans-serif`,c.textAlign="center",c.textBaseline="middle",c.fillText(i,s/2,r/2+t*.04,s*.94),pn(a,!1)}const Na=()=>Sn("glow",()=>{const[i,e]=bn(128),t=e.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,"#ffffffff"),t.addColorStop(.25,"#fff2c0ee"),t.addColorStop(.55,"#ffb24a66"),t.addColorStop(1,"#ff800000"),e.fillStyle=t,e.fillRect(0,0,128,128),pn(i,!1,1)}),Xb=()=>Sn("flash",()=>{const[i,e]=bn(256);e.translate(128,128);for(let n=0;n<6;n++){e.rotate(Math.PI/3+n%2*.2);const s=e.createLinearGradient(0,0,124,0);s.addColorStop(0,"#fffbe8"),s.addColorStop(.35,"#ffd27a"),s.addColorStop(1,"#ff8a2000"),e.fillStyle=s,e.beginPath(),e.moveTo(0,-12+n%2*5),e.lineTo(n%2?90:124,0),e.lineTo(0,12-n%2*5),e.fill()}const t=e.createRadialGradient(0,0,0,0,0,60);return t.addColorStop(0,"#ffffff"),t.addColorStop(.4,"#ffe39aaa"),t.addColorStop(1,"#ffa03000"),e.fillStyle=t,e.beginPath(),e.arc(0,0,60,0,Math.PI*2),e.fill(),pn(i,!1,1)}),qb=()=>Sn("decal",()=>{const[i,e]=bn(64),t=e.createRadialGradient(32,32,0,32,32,30);return t.addColorStop(0,"#0b0b0bff"),t.addColorStop(.35,"#1d1d1dee"),t.addColorStop(.6,"#33333355"),t.addColorStop(1,"#33333300"),e.fillStyle=t,e.fillRect(0,0,64,64),pn(i,!1,1)}),$b={perimeter:2.6,wall:2,block:2.2};function os(i,e){const t=i.attributes.position,n=i.attributes.normal,s=i.attributes.uv;for(let r=0;r<t.count;r++){const o=Math.abs(n.getX(r)),a=Math.abs(n.getY(r)),c=Math.abs(n.getZ(r));let l,h;o>=a&&o>=c?(l=t.getZ(r),h=t.getY(r)):a>=c?(l=t.getX(r),h=t.getZ(r)):(l=t.getX(r),h=t.getY(r)),s.setXY(r,l/e,h/e)}return s.needsUpdate=!0,i}class Yb{constructor(){this.map=new Map}add(e,t){this.map.has(e)||this.map.set(e,[]),this.map.get(e).push(t)}box(e,t,n,s,r,o,a,c=0){if(r<=0||o<=0||a<=0)return;const l=new Dt(r,o,a).translate(t,n,s);this.add(e,c?os(l,c):l)}build(e,{cast:t=!0,receive:n=!0}={}){for(const[s,r]of this.map){const o=Ia(r.map(c=>c.index?c.toNonIndexed():c),!1);for(const c of r)c.dispose();if(!o)continue;o.computeBoundingSphere();const a=new Ze(o,s);a.castShadow=t&&!s.userData.noShadow,a.receiveShadow=n,a.matrixAutoUpdate=!1,a.updateMatrix(),e.add(a)}}}function jb(){const i=new Ch(450,32,16),e=new oi({side:en,depthWrite:!1,fog:!1,uniforms:{top:{value:new Xe("#2f86e0")},mid:{value:new Xe("#69b3ef")},horizon:{value:new Xe("#cfe9f8")}},vertexShader:"varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform vec3 top; uniform vec3 mid; uniform vec3 horizon; varying vec3 vP;
      void main(){ float h = clamp(vP.y, 0.0, 1.0);
        vec3 c = mix(horizon, mid, smoothstep(0.0, 0.18, h)); c = mix(c, top, smoothstep(0.18, 0.75, h));
        if (vP.y < 0.0) c = horizon; gl_FragColor = vec4(c, 1.0);
        #include <colorspace_fragment>
      }`}),t=new Ze(i,e);return t.renderOrder=-10,t.frustumCulled=!1,t}function Zb(i){const{w:e,d:t,h:n}=i,s=e/2,r=t/2,o=[-s,0,-r,s,0,-r,s,n,r,-s,0,-r,s,n,r,-s,n,r,-s,0,r,-s,n,r,s,n,r,-s,0,r,s,n,r,s,0,r,s,0,-r,s,0,r,s,n,r,-s,0,-r,-s,n,r,-s,0,r],a=new rn;a.setAttribute("position",new St(o,3)),a.setAttribute("uv",new St(new Array(o.length/3*2).fill(0),2)),a.computeVertexNormals();const c=i.axis==="z"?i.sign>0?0:Math.PI:i.sign>0?Math.PI/2:-Math.PI/2;return a.rotateY(c).translate(i.x,0,i.z),os(a,2)}function Kb(i){const e=i.w>=i.d,t=e?i.w:i.d,n=e?i.d:i.w,s=new Eh;s.moveTo(-n/2,0),s.lineTo(n/2,0),s.lineTo(n/2,.18),s.lineTo(n*.2,.42),s.lineTo(n*.18,i.h),s.lineTo(-n*.18,i.h),s.lineTo(-n*.2,.42),s.lineTo(-n/2,.18),s.closePath();const r=new Pa(s,{depth:t,bevelEnabled:!1});return r.translate(0,0,-t/2),e&&r.rotateY(Math.PI/2),r.translate(i.x,i.y-i.h/2,i.z),r}function Jb(i,e="auto"){const t=x=>new ii(x),n={concrete:t({map:Ub()}),red:t({map:Nb()}),trim:t({color:"#d8d6ce"}),roof:t({map:Bb()}),floor:t({map:Ib()}),container:t({map:Fb()}),containerDark:t({color:"#4f1b20"}),crate:t({map:Ob()}),grating:t({map:kb()}),steel:t({color:"#5b666e"}),steelDark:t({color:"#363e44"}),stair:t({map:zb()}),ramp:t({map:Vb()}),barrier:t({color:"#8c3439"}),stripe:t({color:"#e9e4d6"}),metal:t({color:"#a2abb0"}),window:t({map:Hb()}),skyline:t({map:Gb(),fog:!0}),skylineRed:t({color:"#8a3a3f"}),barrelA:t({color:"#2f5f8a"}),barrelB:t({color:"#3b4248"}),barrelC:t({color:"#9b3b36"}),pipe:t({color:"#7b868c"}),lamp:t({color:"#fff6d8",emissive:"#fff1c4",emissiveIntensity:.6})};n.window.userData.noShadow=!0,i.background=new Xe("#9fd2f2"),i.fog=new vh("#c6e4f5",110,380);const s=jb();i.add(s);const r=new Ah("#e4f3ff","#8c8274",2.05);i.add(r);const o=new uo("#fff4de",2.55);o.position.set(-26,48,18),o.castShadow=e!=="low";const a=e==="high"?4096:2048;o.shadow.mapSize.set(a,a),Object.assign(o.shadow.camera,{left:-52,right:52,top:52,bottom:-52,near:5,far:130}),o.shadow.bias=-6e-4,o.shadow.normalBias=.035,i.add(o,o.target);const c=new ct;c.name="arena",i.add(c);const l=new Yb,h=new hn(92,92).rotateX(-Math.PI/2);l.add(n.floor,os(h,4));for(const x of fr){const v=x.y-x.h/2,S=x.y+x.h/2;switch(x.kind){case"perimeter":case"wall":case"block":{const A=Math.min($b[x.kind],x.h);l.box(n.red,x.x,v+A/2,x.z,x.w,A,x.d,2),l.box(n.concrete,x.x,v+A+(x.h-A)/2,x.z,x.w,x.h-A,x.d,4),l.box(n.trim,x.x,v+A+.05,x.z,x.w+.08,.12,x.d+.08),x.kind!=="wall"&&l.box(n.trim,x.x,S-.08,x.z,x.w+.12,.16,x.d+.12),x.kind==="block"&&l.add(n.roof,os(new hn(x.w-.02,x.d-.02).rotateX(-Math.PI/2).translate(x.x,S+.005,x.z),4));break}case"lintel":l.box(n.concrete,x.x,x.y,x.z,x.w,x.h,x.d,4);break;case"roof":l.box(n.concrete,x.x,x.y,x.z,x.w,x.h,x.d,4),l.box(n.trim,x.x,S-.06,x.z,x.w+.1,.12,x.d+.1),l.add(n.roof,os(new hn(x.w-.1,x.d-.1).rotateX(-Math.PI/2).translate(x.x,S+.005,x.z),4));break;case"parapet":l.box(n.concrete,x.x,x.y,x.z,x.w,x.h,x.d,4),l.box(n.trim,x.x,S-.04,x.z,x.w+.06,.08,x.d+.06);break;case"crate":l.box(n.crate,x.x,x.y,x.z,x.w,x.h,x.d);break;case"container":{l.box(n.container,x.x,x.y,x.z,x.w-.06,x.h-.12,x.d-.06,1);for(const T of[-1,1])for(const P of[-1,1])l.box(n.containerDark,x.x+T*(x.w/2-.08),x.y,x.z+P*(x.d/2-.08),.16,x.h,.16);for(const T of[v+.06,S-.06])l.box(n.containerDark,x.x,T,x.z,x.w,.12,x.d);const A=x.w>x.d;for(const T of[-1,1])for(const P of[-.45,-.15,.15,.45])A?l.box(n.steelDark,x.x+T*(x.w/2+.01),x.y,x.z+P*x.d,.04,x.h-.3,.05):l.box(n.steelDark,x.x+P*x.w,x.y,x.z+T*(x.d/2+.01),.05,x.h-.3,.04);break}case"barrier":l.add(n.barrier,Kb(x)),l.box(n.stripe,x.x,x.y+.12,x.z,x.w>=x.d?x.w+.002:x.w*.42,.12,x.w>=x.d?x.d*.42:x.d+.002);break;case"barrel":{const A=[n.barrelA,n.barrelB,n.barrelC][x.id%3];l.add(A,new Qt(x.w/2,x.w/2,x.h,14).translate(x.x,x.y,x.z));for(const T of[-.28,.28])l.add(n.steelDark,new Qt(x.w/2+.015,x.w/2+.015,.05,14).translate(x.x,x.y+T*x.h,x.z));break}case"stair":l.box(n.stair,x.x,x.y,x.z,x.w,x.h,x.d,1.2),l.box(n.steelDark,x.x,S-.015,x.z,x.w+.01,.03,x.d+.01);break;case"catwalk":l.box(n.steel,x.x,x.y-.05,x.z,x.w,x.h-.1,x.d),l.add(n.grating,os(new hn(x.w,x.d).rotateX(-Math.PI/2).translate(x.x,S+.003,x.z),1));break;case"rail":{l.box(n.steel,x.x,S-.04,x.z,x.w,.08,x.d+.04),l.box(n.steel,x.x,x.y-.05,x.z,x.w,.05,x.d);const A=x.w>x.d,T=A?x.w:x.d;for(let P=-T/2;P<=T/2+.01;P+=2.25)l.box(n.steelDark,x.x+(A?P:0),x.y,x.z+(A?0:P),.08,x.h,.08);break}case"steel":l.box(n.steelDark,x.x,x.y,x.z,x.w,x.h,x.d);break;case"metal":l.box(n.metal,x.x,x.y,x.z,x.w,x.h,x.d),l.add(n.steelDark,new Qt(Math.min(x.w,x.d)*.32,Math.min(x.w,x.d)*.32,.03,16).translate(x.x,S+.015,x.z));break;default:l.box(n.concrete,x.x,x.y,x.z,x.w,x.h,x.d,4)}}for(const x of gr)l.add(n.ramp,Zb(x));const u=(x,v,S,A,T,P)=>l.add(n.window,new hn(A,T).rotateY(P).translate(x,v,S));for(const x of fr)if(x.kind==="block"&&x.h>5)for(const v of[3.4]){for(let S=-x.w/2+2;S<=x.w/2-1.9;S+=2.6)u(x.x+S,v,x.z-x.d/2-.02,1.6,1.5,Math.PI),u(x.x+S,v,x.z+x.d/2+.02,1.6,1.5,0);for(let S=-x.d/2+2;S<=x.d/2-1.9;S+=2.6)u(x.x-x.w/2-.02,v,x.z+S,1.6,1.5,-Math.PI/2),u(x.x+x.w/2+.02,v,x.z+S,1.6,1.5,Math.PI/2)}for(let x=-40;x<=40;x+=5)u(x,6.4,-43.98,2,1.6,0),u(x,6.4,43.98,2,1.6,Math.PI),u(-43.98,6.4,x,2,1.6,Math.PI/2),u(43.98,6.4,x,2,1.6,-Math.PI/2);for(const x of[-1,1]){l.add(n.pipe,new Qt(.16,.16,88,10).rotateZ(Math.PI/2).translate(0,8.1,x*43.75)),l.add(n.pipe,new Qt(.16,.16,88,10).rotateX(Math.PI/2).translate(x*43.75,8.1,0));for(let v=-42;v<=42;v+=6)l.box(n.steelDark,v,8.1,x*43.85,.12,.45,.3),l.box(n.steelDark,x*43.85,8.1,v,.3,.45,.12);for(let v=-36;v<=36;v+=18)l.box(n.steelDark,v,5,x*43.7,.12,.12,.6),l.box(n.lamp,v,4.85,x*43.42,.7,.14,.35),l.box(n.steelDark,x*43.7,5,v,.6,.12,.12),l.box(n.lamp,x*43.42,4.85,v,.35,.14,.7)}let f=17;const d=()=>(f=f*16807%2147483647)/2147483647;for(let x=0;x<46;x++){const v=x/46*Math.PI*2+d()*.06,S=62+d()*40,A=10+d()*16,T=10+d()*16,P=12+d()*34,U=Math.sin(v)*S,M=Math.cos(v)*S,b=os(new Dt(A,P,T).translate(U,P/2,M),8);l.add(n.skyline,b),l.box(n.skylineRed,U,2.5,M,A+.1,5,T+.1),d()>.5&&l.box(n.metal,U+(d()-.5)*A*.4,P+.8,M+(d()-.5)*T*.4,3,1.6,2.5)}l.build(c);const g=(x,v,S,A,T,P,U,M="#2a3640")=>{const b=new Ze(new hn(P,U),new ii({map:Wb(x,{color:M}),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));b.position.set(v,S,A),b.rotation.y=T,c.add(b)};g("FOUNDRY 09",0,6,-43.97,0,10,3.1),g("FOUNDRY 09",0,6,43.97,Math.PI,10,3.1),g("A",-24.6,4,-26.98,0,2.2,2.2,"#2a3640"),g("B",24.6,4,26.98,Math.PI,2.2,2.2,"#2a3640"),g("BLACKOUT",31,4.4,-26.98,0,7,2.1,"#8a3a3f"),g("BLACKOUT",-31,4.4,26.98,Math.PI,7,2.1,"#8a3a3f"),g("FREIGHT 02",0,3.25,1.27,0,4.4,1.3,"#e5d6cc"),g("FREIGHT 02",0,3.25,-1.27,Math.PI,4.4,1.3,"#e5d6cc"),g("OFFICE",-12,2.5,-11.98,0,3.4,1,"#eae4d8"),g("OFFICE",12,2.5,11.98,Math.PI,3.4,1,"#eae4d8");const _=new Yn({color:"#ffffff",fog:!1}),m=[];for(let x=0;x<16;x++){const v=d()*Math.PI*2,S=180+d()*160,A=70+d()*60;for(let T=0;T<4;T++)m.push(new Dt(18+d()*26,4+d()*5,10+d()*14).translate(Math.sin(v)*S+(d()-.5)*30,A+d()*6,Math.cos(v)*S+(d()-.5)*20))}const p=new Ze(Ia(m.map(x=>x.toNonIndexed())),_);return p.matrixAutoUpdate=!1,i.add(p),{sun:o,hemi:r,arena:c,sky:s,clouds:p,setShadows(x){o.castShadow=x}}}class Qb extends Aa{constructor(){super();const e=new Dt;e.deleteAttribute("uv");const t=new ba({side:en}),n=new ba,s=new ho(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new Ze(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new oa(e,n,6),a=new Ot;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);const c=new Ze(e,Hs(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);const l=new Ze(e,Hs(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);const h=new Ze(e,Hs(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);const u=new Ze(e,Hs(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);const f=new Ze(e,Hs(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);const d=new Ze(e,Hs(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function Hs(i){return new ii({color:0,emissive:16777215,emissiveIntensity:i})}const Ir=new R;function Nn(i,e,t,n,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Ir.copy(e),Ir[n]=0,Ir.normalize();const l=.5*o/(o+a),h=1-Ir.angleTo(i)/c;return Math.sign(Ir[t])===1?h*l:a/(o+a)+l+l*(1-h)}class po extends Dt{constructor(e=1,t=1,n=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new R,l=new R,h=new R(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=u.length/6,_=new R,m=.5/o;for(let p=0,x=0;p<u.length;p+=3,x+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*r,u[p+1]=h.y*Math.sign(c.y)+l.y*r,u[p+2]=h.z*Math.sign(c.z)+l.z*r,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/g)){case 0:_.set(1,0,0),d[x+0]=Nn(_,l,"z","y",r,n),d[x+1]=1-Nn(_,l,"y","z",r,t);break;case 1:_.set(-1,0,0),d[x+0]=1-Nn(_,l,"z","y",r,n),d[x+1]=1-Nn(_,l,"y","z",r,t);break;case 2:_.set(0,1,0),d[x+0]=1-Nn(_,l,"x","z",r,e),d[x+1]=Nn(_,l,"z","x",r,n);break;case 3:_.set(0,-1,0),d[x+0]=1-Nn(_,l,"x","z",r,e),d[x+1]=1-Nn(_,l,"z","x",r,n);break;case 4:_.set(0,0,1),d[x+0]=1-Nn(_,l,"x","y",r,e),d[x+1]=1-Nn(_,l,"y","x",r,t);break;case 5:_.set(0,0,-1),d[x+0]=Nn(_,l,"x","y",r,e),d[x+1]=1-Nn(_,l,"y","x",r,t);break}}static fromJSON(e){return new po(e.width,e.height,e.depth,e.segments,e.radius)}}function e1(){const i=document.createElement("canvas");i.width=i.height=128;const e=i.getContext("2d");e.fillStyle="#4a5140",e.fillRect(0,0,128,128);let t=5;const n=()=>(t=t*16807%2147483647)/2147483647;for(const r of["#3a4033","#5d624d","#2f342b","#666a55"]){e.fillStyle=r;for(let o=0;o<9;o++)e.beginPath(),e.ellipse(n()*128,n()*128,6+n()*16,4+n()*9,n()*3,0,Math.PI*2),e.fill()}const s=new Ra(i);return s.colorSpace=Wt,s.wrapS=s.wrapT=Jr,s.repeat.set(1,3),s}function t1(){const i=(e,t,n,s={})=>new ba({color:e,metalness:t,roughness:n,...s});return{metal:i("#3a3f45",.72,.36),metalDark:i("#24282c",.7,.42),black:i("#17191b",.2,.62),polymer:i("#1d2023",.12,.7),steel:i("#202326",.88,.28),edge:i("#6b737a",.85,.3),rubber:i("#0e0f10",0,.92),brass:i("#c99a45",.9,.3),glove:i("#2a2d30",0,.86),glovePad:i("#5d5547",0,.9),gloveKnuckle:i("#1a1c1e",.05,.6),sleeve:i("#ffffff",0,.97,{map:e1()}),sleeveDark:i("#363c31",0,.98),watch:i("#111315",.4,.4)}}class vi{constructor(){this.parts=new Map}add(e,t){return this.parts.has(e)||this.parts.set(e,[]),this.parts.get(e).push(t.index?t.toNonIndexed():t),t}box(e,t,n,s,r,o,a,c=0,l=0,h=0){const u=new Dt(r,o,a);return(c||l||h)&&u.applyMatrix4(new it().makeRotationFromEuler(new Ft(c,l,h))),this.add(e,u.translate(t,n,s))}rbox(e,t,n,s,r,o,a,c=.004,l=0,h=0,u=0){const f=new po(r,o,a,2,Math.min(c,r/2,o/2,a/2)*.999);return(l||h||u)&&f.applyMatrix4(new it().makeRotationFromEuler(new Ft(l,h,u))),this.add(e,f.translate(t,n,s))}cylZ(e,t,n,s,r,o,a=16,c=r,l=0){const h=new Qt(c,r,o,a).rotateX(Math.PI/2);return l&&h.rotateZ(l),this.add(e,h.translate(t,n,s))}cylX(e,t,n,s,r,o,a=12){return this.add(e,new Qt(r,r,o,a).rotateZ(Math.PI/2).translate(t,n,s))}cylY(e,t,n,s,r,o,a=12){return this.add(e,new Qt(r,r,o,a).translate(t,n,s))}profile(e,t,n,s=.0015,r=0){const o=new Eh;if(typeof t=="function")t(o);else{o.moveTo(-t[0][0],t[0][1]);for(const[c,l]of t.slice(1))o.lineTo(-c,l);o.closePath()}const a=new Pa(o,{depth:Math.max(.001,n-s*2),bevelEnabled:s>0,bevelThickness:s,bevelSize:s,bevelSegments:2,curveSegments:10});return a.translate(0,0,-(n-s*2)/2).rotateY(Math.PI/2).translate(r,0,0),this.add(e,a)}build(e=new ct){for(const[t,n]of this.parts){const s=Ia(n.map(o=>(o.attributes.uv||o.setAttribute("uv",new St(new Float32Array(o.attributes.position.count*2),2)),o)),!1),r=new Ze(s,t);r.castShadow=!0,e.add(r)}return e}}function n1(){const i=document.createElement("canvas");i.width=i.height=256;const e=i.getContext("2d");e.strokeStyle="#ff3b2e",e.fillStyle="#ff3b2e",e.shadowColor="#ff2a1a",e.shadowBlur=10,e.lineWidth=7,e.beginPath(),e.arc(128,128,78,0,Math.PI*2),e.stroke();for(const n of[0,Math.PI/2,Math.PI,Math.PI*1.5])e.beginPath(),e.moveTo(128+Math.cos(n)*78,128+Math.sin(n)*78),e.lineTo(128+Math.cos(n)*96,128+Math.sin(n)*96),e.stroke();e.beginPath(),e.arc(128,128,9,0,Math.PI*2),e.fill();const t=new Ra(i);return t.colorSpace=Wt,t}function Od(i=1){const e=new ct,t=new Yn({map:Na(),transparent:!0,blending:ti,depthWrite:!1,color:"#ffd28a"}),n=new Yn({map:Xb(),transparent:!0,blending:ti,depthWrite:!1,color:"#ffe0a0"}),s=new Ze(new hn(.16*i,.16*i),n);s.position.z=-.02,e.add(s);for(let r=0;r<2;r++){const o=new Ze(new hn(.07*i,.22*i),t);o.rotation.set(Math.PI/2,0,r*Math.PI/2),o.position.z=-.09*i,e.add(o)}return e.visible=!1,e.userData.front=s,e}function kd(i,{detail:e=!0}={}){const t=new ct,n=new vi,s=.028;n.profile(i.metal,[[.112,0],[.112,.044],[.098,.058],[-.135,.058],[-.135,0]],.056,.002),n.box(i.black,.0285,.03,.006,.003,.022,.066),n.box(i.metalDark,.031,.017,.006,.004,.006,.07,0,0,.5),n.box(i.metal,.03,.044,.045,.012,.016,.018,0,0,-.3),n.cylZ(i.metal,.031,.036,.083,.0085,.032,12),n.cylZ(i.edge,.031,.036,.1,.0072,.004,12),n.profile(i.metal,[[.106,0],[.106,-.03],[.072,-.041],[.003,-.041],[-.004,-.086],[-.086,-.086],[-.091,-.03],[-.13,-.022],[-.13,0]],.052,.002),n.rbox(i.metalDark,-.045,-.084,0,.06,.008,.088,.003),n.box(i.metalDark,-.0275,-.008,-.003,.004,.026,.012),n.cylX(i.edge,.028,-.024,-.012,.0055,.006,10),n.box(i.metalDark,-.029,-.012,.048,.005,.006,.022,.4,0,0),n.cylX(i.edge,-.029,-.012,.048,.006,.004,10),n.box(i.metalDark,0,-.075,.024,.012,.007,.07),n.box(i.metalDark,0,-.06,-.01,.012,.03,.007),n.box(i.edge,0,-.054,.016,.005,.026,.006,.35,0,0),n.profile(i.polymer,v=>{v.moveTo(-.048,-.038),v.lineTo(-.088,-.038),v.quadraticCurveTo(-.13,-.095,-.128,-.165),v.lineTo(-.112,-.178),v.lineTo(-.078,-.172),v.quadraticCurveTo(-.068,-.12,-.05,-.075),v.closePath()},.034,.006);for(let v=0;v<3;v++)n.box(i.black,0,-.09-v*.026,.061+v*.0085,.036,.006,.004,-.35);if(n.cylZ(i.metalDark,0,s,.2,.0158,.2,18),n.cylZ(i.edge,0,s,.115,.019,.01,12),n.profile(i.polymer,[[.17,.052],[.33,.058],[.345,.052],[.345,-.088],[.325,-.098],[.296,-.07],[.215,-.012],[.17,.004]],.044,.004),n.box(i.black,0,-.03,.29,.046,.032,.03),n.rbox(i.rubber,0,-.018,.353,.048,.152,.016,.005),n.box(i.metalDark,0,.003,.2,.012,.012,.03),n.cylX(i.edge,0,-.07,.315,.007,.05,10),n.cylZ(i.metal,0,s,-.29,.03,.31,8,.03,Math.PI/8),n.cylZ(i.edge,0,s,-.137,.032,.008,8,.032,Math.PI/8),e){for(let v=0;v<6;v++){const S=-.17-v*.042;for(const A of[-1,1])n.box(i.black,A*.0285,s,S,.003,.009,.026);for(const A of[-1,1])n.box(i.black,A*.02,s-.021,S,.009,.003,.026,0,0,A*Math.PI/4);n.box(i.black,0,s-.0285,S,.009,.003,.026)}for(const v of[-.155,-.41])for(const S of[-1,1])n.cylX(i.edge,S*.029,s+.012,v,.003,.004,8)}if(n.box(i.metalDark,0,s-.036,-.4,.016,.014,.03,-.4),n.box(i.metalDark,0,.0625,-.165,.022,.009,.555),e)for(let v=.1;v>-.44;v-=.0105)n.box(i.metalDark,0,.0685,v,.022,.004,.0052);n.cylZ(i.steel,0,s,-.5,.0095,.13,14),n.cylZ(i.steel,0,s,-.585,.0148,.058,16),n.cylZ(i.edge,0,s,-.6145,.0128,.003,16);for(let v=0;v<3;v++)for(const S of[-1,1])n.box(i.black,S*.0118,s+.004,-.566-v*.017,.005,.016,.0085);n.box(i.metalDark,0,.073,-.425,.02,.008,.026),n.box(i.metalDark,0,.073,.085,.022,.009,.03);const r=-.075,o=.108,a=.8,c=new R(0,.066,-.075),l=new vi;l.rbox(i.black,0,.078,r-.008,.046,.016,.075,.003),l.rbox(i.black,0,.0895,r-.014,.05,.01,.062,.003);for(const v of[-1,1])l.rbox(i.black,v*.0245,o,r-.02,.005,.04,.052,.002);l.rbox(i.black,0,o+.022,r-.02,.054,.006,.052,.002),l.box(i.black,0,o+.021,r-.044,.054,.01,.006);for(const[v,S]of[[r+.008,.088],[r-.016,.088]])l.cylX(i.edge,.028,S,v,.004,.004,10);l.box(i.edge,.0265,.0915,r+.008,.003,.006,.012),l.cylX(i.metalDark,-.026,.078,r,.007,.012,10);const h=l.build();t.add(h);const u=new vi;u.box(i.metalDark,0,.052,.104,.011,.008,.03),u.rbox(i.metalDark,0,.052,.121,.048,.009,.012,.003);const f=u.build();t.add(f);const d=new vi;d.profile(i.polymer,v=>{v.moveTo(.006,.01),v.lineTo(.077,.01),v.lineTo(.08,-.04),v.quadraticCurveTo(.09,-.12,.112,-.185),v.lineTo(.05,-.2),v.quadraticCurveTo(.03,-.12,.006,-.04),v.closePath()},.027,.0025);for(let v=0;v<6;v++)d.box(i.black,0,-.06-v*.022,-.041-v*.0068,.029,.004,.05,-.18);d.rbox(i.black,0,-.2,-.086,.032,.012,.072,.004,-.22),d.box(i.brass,0,.013,-.04,.012,.006,.05);const g=d.build();g.position.set(0,-.03,0),t.add(g),n.build(t);const _=new Ze(new hn(.044,.036),new Sx({color:"#9fd6e8",metalness:0,roughness:.05,transparent:!0,opacity:.16,depthWrite:!1}));_.position.set(0,o+.001,r-.04),h.add(_);const m=new Ze(new hn(.03,.03),new Yn({map:n1(),transparent:!0,blending:ti,depthWrite:!1,toneMapped:!1}));m.position.set(0,o,r-.038),m.renderOrder=5,h.add(m),h.position.copy(c).multiplyScalar(1-a),h.scale.setScalar(a);const p=new R(0,o,r-.038).sub(c).multiplyScalar(a).add(c),x=Od(1);return x.position.set(0,s,-.62),t.add(x),{root:t,magazine:g,chargingHandle:f,flash:x,reticle:m,muzzle:new R(0,s,-.62),port:new R(.03,.03,.006),sight:p,magHome:g.position.clone()}}function Bd(i){const e=new ct,t=new vi;t.profile(i.polymer,[[.03,0],[.03,.012],[-.16,.012],[-.16,-.008],[-.02,-.012],[-.02,-.03],[.01,-.03],[.012,-.008]],.03,.003);for(let c=0;c<3;c++)t.box(i.black,0,-.009,-.07-c*.022,.032,.004,.01);t.box(i.polymer,0,-.042,-.02,.011,.007,.055),t.box(i.polymer,0,-.027,-.05,.011,.034,.007,.25),t.box(i.edge,0,-.022,-.02,.005,.02,.006,.25),t.profile(i.polymer,c=>{c.moveTo(-.032,-.008),c.lineTo(-.002,-.008),c.lineTo(-.035,-.125),c.lineTo(-.075,-.13),c.lineTo(-.058,-.03),c.quadraticCurveTo(-.062,-.006,-.032,-.008),c.closePath()},.032,.005);for(let c=0;c<5;c++)for(const l of[-1,1])t.box(i.black,l*.0165,-.035-c*.017,.035+c*.0045,.002,.008,.026,-.27);t.rbox(i.black,0,-.131,.056,.034,.012,.045,.004,-.27);const n=new vi;n.profile(i.metal,[[.035,.012],[.035,.04],[.02,.046],[-.165,.046],[-.17,.04],[-.17,.012]],.029,.0025);for(let c=0;c<6;c++)for(const l of[-1,1])n.box(i.black,l*.0146,.03,.026-c*.0055,.0015,.024,.0025);n.box(i.black,.0146,.034,-.045,.002,.012,.035),n.box(i.metalDark,0,.051,-.158,.004,.009,.008),n.box(i.metalDark,0,.05,.026,.022,.008,.01),n.cylZ(i.steel,0,.032,-.171,.0065,.004,12);const s=n.build();e.add(s);const r=new vi;r.box(i.metalDark,0,-.05,0,.022,.1,.032,-.27);const o=r.build();o.position.set(0,-.025,.038),e.add(o),t.build(e);const a=Od(.75);return a.position.set(0,.032,-.18),e.add(a),{root:e,slide:s,magazine:o,flash:a,muzzle:new R(0,.032,-.18),port:new R(.015,.04,-.04),sight:new R(0,.058,-.06),magHome:o.position.clone()}}function zd(i){const e=new ct,t=new vi;t.profile(i.steel,n=>{n.moveTo(.05,.006),n.lineTo(.2,.008),n.lineTo(.235,0),n.quadraticCurveTo(.2,-.016,.15,-.019),n.lineTo(.05,-.016),n.closePath()},.0045,8e-4),t.box(i.edge,0,-.016,-.12,.0012,.004,.14),t.box(i.metalDark,0,-.002,-.11,.005,.004,.09),t.rbox(i.metalDark,0,-.004,-.046,.022,.05,.008,.002),t.cylZ(i.polymer,0,-.004,0,.0125,.09,12,.0135);for(let n=0;n<5;n++)t.cylZ(i.black,0,-.004,-.03+n*.015,.0142,.004,12);return t.cylZ(i.metalDark,0,-.004,.05,.0145,.012,12,.011),t.build(e),{root:e,muzzle:new R(0,0,-.23),port:new R,sight:new R(0,.05,-.1),magHome:new R}}function uf(i,e=1){const t=new ct,n=new vi;n.rbox(i.glove,0,0,-.046,.08,.03,.088,.012),n.rbox(i.gloveKnuckle,0,.0165,-.07,.07,.01,.026,.004),n.rbox(i.gloveKnuckle,0,.0155,-.036,.056,.008,.032,.004),n.rbox(i.glovePad,0,-.0155,-.05,.066,.006,.07,.003),n.cylZ(i.glove,0,0,.004,.034,.03,14,.036),n.cylZ(i.gloveKnuckle,0,.003,.004,.0365,.012,14),n.build(t);const s=[],r=(u,f,d,g=i.glove)=>{const _=new ct,m=new Ze(new bh(d,Math.max(.001,f-d*2),3,8).rotateX(Math.PI/2).translate(0,0,-f/2),g);m.castShadow=!0,_.add(m);const p=new ct;return p.position.z=-f+d*.6,_.add(p),u.add(_),[_,p]},o=[.048,.054,.051,.042];for(let u=0;u<4;u++){const f=new ct;f.position.set(e*(-.029+u*.0195),-.002,-.088),t.add(f);const d=o[u],g=.0098-u*4e-4,[_,m]=r(f,d*.46,g),[p,x]=r(m,d*.32,g*.95),[v]=r(x,d*.26,g*.9);s.push([_,p,v])}const a=new ct;a.position.set(e*-.038,-.006,-.03),t.add(a);const[c,l]=r(a,.036,.0115),[h]=r(l,.032,.0105);return t.userData={fingers:s,thumb:[a,c,h],side:e},t}function ff(i,e,t=[.6,-.3,.4],n=.04){const{fingers:s,thumb:r,side:o}=i.userData;s.forEach((a,c)=>{const l=e[c];a[0].rotation.set(-l*.42,o*(1.5-c)*n,0),a[1].rotation.set(-l*.33,0,0),a[2].rotation.set(-l*.25,0,0)}),r[0].rotation.set(t[1],o*t[0],0),r[1].rotation.set(-t[2]*.5,0,0),r[2].rotation.set(-t[2]*.5,0,0)}function df(i){const e=new ct,t=new Ze(new Qt(.037,.05,1,14,1).translate(0,.5,0),i.sleeve),n=new Ze(new Qt(.043,.043,.05,14).translate(0,.035,0),i.sleeveDark),s=new Ze(new Qt(.054,.062,1,14).translate(0,.5,0),i.sleeve);for(const r of[t,s,n])r.castShadow=!0;return e.add(t,s,n),e.userData={forearm:t,upper:s,cuff:n},e}const i1=new R(0,1,0),Pc=new R;function pf(i,e,t){Pc.subVectors(t,e);const n=Pc.length();i.position.copy(e),i.quaternion.setFromUnitVectors(i1,Pc.normalize()),i.scale.set(1,n,1)}function mf(i,e,t,n){const{forearm:s,upper:r,cuff:o}=i.userData;pf(s,e,t),pf(r,t,n),o.position.copy(e),o.quaternion.copy(s.quaternion)}const ke=(i,e,t)=>new R(i,e,t),Ws=i=>(i=xt(i,0,1),i*i*(3-2*i)),Gn=(i,e,t,n)=>Xt.damp(i,e,t,n);function Ai(i,e,t=[0,0,0]){const n=i.clone().normalize(),s=e.clone().normalize(),r=new R().crossVectors(n,s).normalize();return s.crossVectors(r,n).normalize(),new ri().setFromRotationMatrix(new it().makeBasis(n,s,r)).multiply(new ri().setFromEuler(new Ft(...t)))}const s1={rifle:{hip:{pos:ke(.128,-.15,-.325),rot:new Ft(0,.055,-.015)},adsDistance:.105,right:{pos:ke(.034,-.052,.108),q:Ai(ke(0,-.94,.34),ke(1,0,0),[0,-.12,0]),curls:[.5,2.05,2.1,2.15],thumb:[-.25,-.9,.5]},rightElbow:ke(.11,-.25,.33),rightShoulder:ke(.2,-.3,.62),left:{pos:ke(-.047,-.036,-.272),q:Ai(ke(0,.282,.959),ke(-1,0,0),[0,0,-.18]),curls:[2.5,2.55,2.6,2.6],thumb:[.9,.5,.4]},leftElbow:ke(-.2,-.34,-.12),leftShoulder:ke(-.34,-.46,.3)},pistol:{hip:{pos:ke(.09,-.072,-.26),rot:new Ft(.03,.06,-.02)},adsDistance:.32,right:{pos:ke(.026,-.022,.07),q:Ai(ke(0,-.96,.28),ke(1,0,0),[0,-.1,0]),curls:[.45,2,2.05,2.1],thumb:[-.2,-.8,.3]},rightElbow:ke(.11,-.24,.32),rightShoulder:ke(.2,-.3,.62),left:{pos:ke(-.034,-.06,.07),q:Ai(ke(0,-.94,.34),ke(-1,0,0),[0,.2,0]),curls:[1.6,1.7,1.75,1.8],thumb:[.2,-.5,.2]},leftElbow:ke(-.13,-.26,.3),leftShoulder:ke(-.2,-.32,.62)},knife:{hip:{pos:ke(.15,-.14,-.3),rot:new Ft(.12,.28,-.25)},adsDistance:.3,right:{pos:ke(.03,.034,.03),q:Ai(ke(0,-.5,.87),ke(1,0,0),[0,-.1,0]),curls:[2,2.1,2.15,2.2],thumb:[-.3,-.9,.7]},rightElbow:ke(.1,-.22,.3),rightShoulder:ke(.2,-.3,.62),left:{pos:ke(-.3,-.5,.2),q:Ai(ke(0,0,-1),ke(0,-1,0)),curls:[1,1,1,1],thumb:[.3,0,.2]},leftElbow:ke(-.3,-.6,.3),leftShoulder:ke(-.32,-.7,.6)}};class Ur{constructor(e=160,t=18){this.x=0,this.v=0,this.k=e,this.c=t}step(e){return this.v+=(-this.k*this.x-this.c*this.v)*e,this.x+=this.v*e,this.x}}class r1{constructor(e){this.scene=new Aa,this.camera=new ln(50,1,.01,10);const t=new Il(e);this.scene.environment=t.fromScene(new Qb,.04).texture,this.scene.environmentIntensity=.55,t.dispose(),this.scene.add(new Ah("#e2f1ff","#6f6a60",1.25));const n=new uo("#fff3dd",2.4);n.position.set(-1.2,2.2,.8),this.scene.add(n);const s=new uo("#bcd8ff",.8);s.position.set(1.5,.5,-1),this.scene.add(s),this.flashLight=new ho("#ffb35a",0,.9,2),this.scene.add(this.flashLight),this.M=t1(),this.pivot=new ct,this.scene.add(this.pivot),this.rigs=[this.makeRig("rifle",kd(this.M)),this.makeRig("pistol",Bd(this.M)),this.makeRig("knife",zd(this.M))],this.weapon=0,this.rigs[1].group.visible=this.rigs[2].group.visible=!1;const r=this.rigs[2];r.model.root.rotation.x=.52,r.left.visible=r.leftArm.visible=!1,this.swing=0;const o=new Qt(.0045,.0045,.024,8).rotateZ(Math.PI/2);this.shells=Array.from({length:10},()=>{const a=new Ze(o,this.M.brass);return a.visible=!1,this.scene.add(a),{m:a,v:new R,spin:new R,life:0}}),this.shellCursor=0,this.recoilZ=new Ur(220,22),this.recoilPitch=new Ur(180,16),this.recoilYaw=new Ur(150,14),this.recoilRoll=new Ur(150,14),this.jumpY=new Ur(90,11),this.aim=0,this.sprint=0,this.walk=0,this.phase=0,this.air=0,this.crouch=0,this.sway=new ce,this.tilt=0,this.flash=0,this.time=0,this.lowered=0}makeRig(e,t){const n=s1[e],s=new ct;s.add(t.root);const r=uf(this.M,1),o=uf(this.M,-1);s.add(r,o),r.position.copy(n.right.pos),r.quaternion.copy(n.right.q),o.position.copy(n.left.pos),o.quaternion.copy(n.left.q),ff(r,n.right.curls,n.right.thumb),ff(o,n.left.curls,n.left.thumb);const a=df(this.M),c=df(this.M);s.add(a,c),this.pivot.add(s);const l=ke(-t.sight.x,-t.sight.y,-n.adsDistance-t.sight.z);return{kind:e,P:n,group:s,model:t,right:r,left:o,rightArm:a,leftArm:c,ads:l,leftBase:{pos:n.left.pos.clone(),q:n.left.q.clone()}}}setWeapon(e){e!==this.weapon&&(this.weapon=e,this.rigs.forEach((t,n)=>t.group.visible=n===e))}fire(){if(this.weapon===2){this.swing=1;return}const e=this.weapon===0?1:1.35,t=1-this.aim*.55;this.recoilZ.v+=1.25*e*t,this.recoilPitch.v+=(5.2+Math.random()*1.6)*e*t,this.recoilYaw.v+=(Math.random()-.5)*3*t,this.recoilRoll.v+=(Math.random()-.4)*5*t,this.flash=.05;const n=this.rigs[this.weapon];n.model.flash&&(n.model.flash.visible=!0,n.model.flash.rotation.z=Math.random()*Math.PI,n.model.flash.scale.setScalar(.8+Math.random()*.45)),n.model.slide&&(n.model.slide.position.z=.03),this.ejectShell()}ejectShell(){const e=this.rigs[this.weapon],t=this.shells[this.shellCursor++%this.shells.length];e.group.updateMatrixWorld(!0),t.m.position.copy(e.model.port).applyMatrix4(e.model.root.matrixWorld),t.v.set(.9+Math.random()*.5,.75+Math.random()*.4,.15+Math.random()*.25),t.spin.set(Math.random()*20,Math.random()*30,Math.random()*10),t.life=.55,t.m.visible=!0}jump(){this.jumpY.v+=.5}land(e){this.jumpY.v-=xt(e*.045,.1,.9)}muzzleWorld(e,t=new R){const n=this.rigs[this.weapon];n.group.updateMatrixWorld(!0),t.copy(n.model.muzzle).applyMatrix4(n.model.root.matrixWorld);const s=Math.tan(Xt.degToRad(e.fov/2))/Math.tan(Xt.degToRad(this.camera.fov/2));return t.x*=s,t.y*=s,e.localToWorld(t)}update(e,t){this.time+=e;const n=this.rigs[this.weapon],s=n.P;nn[this.weapon],this.aim=Gn(this.aim,t.aiming?1:0,16,e),this.sprint=Gn(this.sprint,t.sprinting?1:0,9,e),this.walk=Gn(this.walk,t.ground?xt(t.speed/8.6,0,1.3):0,9,e),this.air=Gn(this.air,t.ground?0:1,8,e),this.crouch=Gn(this.crouch,t.crouched?1:0,10,e),this.phase+=e*(t.ground?t.speed:0)*(this.sprint>.5?1.05:1.3),this.sway.x=Gn(this.sway.x,xt(-t.lookDX*22e-5,-.03,.03),9,e),this.sway.y=Gn(this.sway.y,xt(t.lookDY*18e-5,-.025,.025),9,e),this.tilt=Gn(this.tilt,xt(-t.strafe*.012,-.08,.08),7,e);const r=this.recoilZ.step(e),o=this.recoilPitch.step(e),a=this.recoilYaw.step(e),c=this.recoilRoll.step(e),l=this.jumpY.step(e),h=this.aim,u=1-h*.92,f=Math.sin(this.phase)*.011*this.walk*u,d=-Math.abs(Math.cos(this.phase))*.009*this.walk*u,g=Math.sin(this.time*1.7)*.0016*(1-h*.8),_=new R().lerpVectors(s.hip.pos,n.ads,h);_.x+=f+this.sway.x*u,_.y+=d+g+this.sway.y*u+l*.06*u-this.crouch*.012*u,_.z+=r*.045;const m=new Ft(Xt.lerp(s.hip.rot.x,0,h)+o*.022+this.sway.y*.6*u+l*.05*u+g*2,Xt.lerp(s.hip.rot.y,0,h)+a*.012+this.sway.x*.8*u,Xt.lerp(s.hip.rot.z,0,h)+c*.012+f*1.4+this.tilt*u),p=this.sprint*(1-h);_.x+=-.03*p+Math.sin(this.phase)*.018*p,_.y+=-.04*p-Math.abs(Math.cos(this.phase))*.012*p,_.z+=.03*p,m.x+=-.32*p,m.y+=.72*p,m.z+=.38*p;const x=t.swap>0?t.swap/.42:0;this.lowered=Gn(this.lowered,t.dead?1:0,6,e);const v=Math.max(Ws(x),this.lowered);if(_.y-=.32*v,m.x-=.9*v,n.left.position.copy(n.leftBase.pos),n.left.quaternion.copy(n.leftBase.q),n.model.magazine&&(n.model.magazine.position.copy(n.model.magHome),n.model.magazine.visible=!0,n.model.magazine.rotation.set(0,0,0)),n.model.chargingHandle&&(n.model.chargingHandle.position.z=0),t.reloadT>=0&&n.model.magazine&&this.animateReload(n,t.reloadT,_,m),this.swing>0){this.swing=Math.max(0,this.swing-e/.5);const T=1-this.swing,P=Ws((T-.12)/.3),U=Ws((T-.55)/.45),M=Ws(T/.12)*(1-P);_.x+=M*.05-P*(1-U)*.22,_.y+=M*.04-P*(1-U)*.03,_.z-=P*(1-U)*.08,m.y+=M*-.4+P*(1-U)*1.25,m.z+=M*-.3+P*(1-U)*.9,m.x-=P*(1-U)*.25}if(n.model.slide&&(n.model.slide.position.z=Gn(n.model.slide.position.z,0,30,e)),this.pivot.position.copy(_),this.pivot.rotation.copy(m),this.camera.fov=Gn(this.camera.fov,t.aiming?44:50,14,e),this.camera.updateProjectionMatrix(),mf(n.rightArm,n.right.position,s.rightElbow,s.rightShoulder),!n.left.visible)return this.flash=0,this.flashLight.intensity=0,this.updateShells(e);const S=n.left.position,A=s.leftElbow.clone().lerp(ke(-.16,-.32,.1),xt((S.distanceTo(n.leftBase.pos)-.05)*3,0,1));mf(n.leftArm,S,A,s.leftShoulder),this.flash=Math.max(0,this.flash-e),n.model.flash&&(n.model.flash.visible=this.flash>.012),this.flashLight.intensity=this.flash>0?.07:0,n.group.updateMatrixWorld(!0),this.flashLight.position.copy(n.model.muzzle).applyMatrix4(n.model.root.matrixWorld),n.model.reticle&&(n.model.reticle.visible=!0),this.updateShells(e)}updateShells(e){for(const t of this.shells)t.life<=0||(t.life-=e,t.v.y-=6*e,t.m.position.addScaledVector(t.v,e),t.m.rotation.x+=t.spin.x*e,t.m.rotation.y+=t.spin.y*e,t.m.rotation.z+=t.spin.z*e,t.m.visible=t.life>0)}animateReload(e,t,n,s){const r=e.left,o=e.leftBase,a=e.model.magazine,c=e.model.magHome,l=(M,b)=>Ws((t-M)/(b-M)),h=e.kind==="rifle",u=l(0,.12)*(1-l(.86,1));s.z-=u*(h?.62:.35),s.x+=u*.2,s.y+=u*.15,n.x-=u*.05,n.y+=u*.07,n.z+=u*.03;const f=Math.exp(-Math.pow((t-.6)*30,2)),d=Math.exp(-Math.pow((t-.81)*35,2));n.y+=f*.012-d*.008,s.x+=f*.05+d*.04;const g=h?ke(-.012,-.2,-.048):ke(-.015,-.15,.04),_=h?ke(-.16,-.42,.05):ke(-.15,-.38,.12),m=h?ke(-.012,-.235,-.048):ke(-.015,-.17,.045),p=h?ke(-.012,-.19,-.048):ke(-.015,-.135,.042),x=ke(-.02,.06,.15),v=Ai(ke(0,0,-1),ke(0,-1,0),[0,0,.4]),S=Ai(ke(0,0,-1),ke(1,0,0),[.3,0,0]),A=h?[[0,o.pos,o.q],[.1,g,v],[.17,g,v],[.32,_,v],[.5,m,v],[.6,p,v],[.7,x,S],[.76,x.clone().add(ke(0,0,.055)),S],[.8,x.clone().add(ke(0,0,.055)),S],[1,o.pos,o.q]]:[[0,o.pos,o.q],[.12,g,v],[.22,g,v],[.4,_,v],[.6,m,v],[.7,p,v],[1,o.pos,o.q]];for(let M=0;M<A.length-1;M++){const[b,D,k]=A[M],[I,B,z]=A[M+1];if(t>=b&&t<=I){const H=Ws((t-b)/(I-b));r.position.lerpVectors(D,B,H),r.quaternion.slerpQuaternions(k,z,H);break}}const T=h?.15:.18,P=h?.34:.42,U=h?.6:.7;if(t>T&&t<P){const M=(t-T)*(h?2.1:1.45);a.position.set(c.x,c.y-4.5*M*M-.02,c.z+M*.05),a.rotation.x=M*.8,a.visible=M<.5}else t>=P&&t<U&&(a.position.copy(r.position).add(c).sub(p),a.position.y=Math.min(c.y,a.position.y));h&&e.model.chargingHandle&&(e.model.chargingHandle.position.z=t>.7&&t<.8?.055*l(.7,.76):0),!h&&e.model.slide&&(e.model.slide.position.z=t>.72&&t<.8?.03:e.model.slide.position.z)}}const xf=["#c9463d","#3f7fc4","#e0a62b","#4ea65a","#9b59c9","#e07a35","#2fb5b0","#d14f8f","#7b8a35","#5b6ee0","#b5653f","#6a7d8c"],$o=new Xe;class Ji{constructor(){this.list=[]}add(e,t,n){e=e.index?e.toNonIndexed():e,n&&e.applyMatrix4(n),$o.set(t);const s=e.attributes.position.count,r=new Float32Array(s*3);for(let o=0;o<s;o++)r[o*3]=$o.r,r[o*3+1]=$o.g,r[o*3+2]=$o.b;return e.setAttribute("color",new un(r,3)),e.attributes.uv||e.setAttribute("uv",new un(new Float32Array(s*2),2)),this.list.push(e),this}box(e,t,n,s,r,o,a,c=.02,l){const h=c>0?new po(r,o,a,1,Math.min(c,r/2,o/2,a/2)*.99):new Dt(r,o,a);return l&&h.applyMatrix4(new it().makeRotationFromEuler(new Ft(...l))),this.add(h.translate(t,n,s),e)}limb(e,t,n,s,r,o=.03){const a=new R(...t),c=new R(...n),l=c.clone().sub(a),h=l.length(),u=new po(s,h,r,1,Math.min(o,s/2,r/2)*.99),f=new it().compose(a.clone().add(c).multiplyScalar(.5),new ri().setFromUnitVectors(new R(0,1,0),l.normalize()),new R(1,1,1));return this.add(u,e,f)}cylZ(e,t,n,s,r,o,a=8){return this.add(new Qt(r,r,o,a).rotateX(Math.PI/2).translate(t,n,s),e)}mesh(e){const t=new Ze(Ia(this.list,!1),e);return t.castShadow=!0,t.receiveShadow=!0,t}}const Qi="#4f5745",Dc="#3d4437",o1="#c8987a",wn="#1d2124",Xs="#5d5a4c",a1="#2a2622",gf="#30353a";function Vd(i=0){const e=xf[i%xf.length],t=new ii({vertexColors:!0,emissive:"#000000"}),n=new ct,s=new ct;n.add(s);const r=new ct;r.position.y=.95,s.add(r);const o=new Ji().box(Dc,0,-.02,0,.36,.2,.22).box(wn,0,.06,0,.38,.06,.24,.01).box(Xs,.15,-.02,-.06,.08,.12,.08).box(Xs,-.17,-.06,.02,.06,.16,.14);r.add(o.mesh(t));const a=[];for(const I of[-1,1]){const B=new ct;B.position.set(I*.1,-.04,0),r.add(B);const z=new Ji().box(Qi,0,-.22,0,.16,.46,.18,.04);I>0&&z.box(Xs,.09,-.2,0,.05,.14,.12),B.add(z.mesh(t));const H=new ct;H.position.y=-.44,B.add(H);const te=new Ji().box(Qi,0,-.2,0,.14,.42,.16,.04).box(wn,0,-.02,-.08,.12,.11,.05,.02).box(a1,0,-.44,-.04,.15,.12,.27,.03);H.add(te.mesh(t)),a.push({thigh:B,shin:H,side:I})}const c=new ct;c.position.y=.06,r.add(c);const l=new Ji().box(Qi,0,.28,0,.44,.52,.25,.06).box(e,0,.3,0,.48,.38,.3,.04).box(Xs,0,.18,-.165,.38,.12,.05,.02).box(Xs,-.12,.33,-.165,.1,.12,.05,.02).box(Xs,.12,.33,-.165,.1,.12,.05,.02).box("#2c3a2c",0,.3,.2,.32,.36,.12,.04).box(wn,.11,.48,.2,.03,.18,.03,0).box(Dc,0,.55,0,.18,.06,.16);c.add(l.mesh(t));const h=new ct;h.position.y=.6,c.add(h);const u=new Ji().box(o1,0,.11,0,.2,.23,.22,.05).box(Dc,0,.04,0,.215,.1,.225,.04).box("#3a4231",0,.22,.01,.27,.15,.28,.07).box("#3a4231",0,.16,.06,.26,.07,.2,.03).box(wn,0,.15,-.115,.2,.06,.04,.02).box("#9fd6e0",0,.15,-.135,.16,.035,.01,0).box(wn,.125,.12,0,.04,.09,.09,.02).box(wn,-.125,.12,0,.04,.09,.09,.02).box(e,0,.3,.02,.06,.02,.12,0);h.add(u.mesh(t));const f=new ct;f.position.y=.47,c.add(f);const d=new Ji().limb(Qi,[.25,.02,0],[.23,-.22,-.08],.13,.13).limb(Qi,[.23,-.22,-.08],[.1,-.16,-.3],.11,.11).box(wn,.08,-.16,-.32,.08,.08,.09).limb(Qi,[-.25,.02,0],[-.24,-.2,-.2],.13,.13).limb(Qi,[-.24,-.2,-.2],[-.02,-.1,-.52],.11,.11).box(wn,0,-.09,-.55,.08,.08,.09).box(e,.255,-.05,-.03,.14,.05,.14,.01).box(e,-.255,-.05,-.03,.14,.05,.14,.01);f.add(d.mesh(t));const _=new Ji().box(gf,.06,-.08,-.36,.06,.08,.36,.01).box(gf,.06,-.075,-.6,.065,.065,.2,.01).cylZ(wn,.06,-.075,-.78,.014,.18).box(wn,.06,-.16,-.38,.045,.14,.07,.01,[.25,0,0]).box(wn,.06,-.14,-.24,.04,.12,.05,.01,[-.3,0,0]).box(wn,.06,-.07,-.08,.05,.11,.18,.01).box(wn,.06,-.015,-.4,.05,.05,.08,.01).mesh(t);f.add(_);const m=new oo(new ro({map:Na(),color:"#ffcf7a",blending:ti,depthWrite:!1,transparent:!0}));m.position.set(.06,-.075,-.92),m.scale.setScalar(.55),m.visible=!1,f.add(m);const p=document.createElement("canvas");p.width=256,p.height=64;const x=new Ra(p);x.colorSpace=Wt;const v=new oo(new ro({map:x,transparent:!0,depthWrite:!1}));v.position.y=2.15,v.center.set(.5,0),n.add(v);let S="",A=0,T=0,P=0,U=0,M=!1;const b={v:0},D=(I,B,z,H)=>Xt.damp(I,B,z,H);function k(I){const B=I.name+"|"+Math.ceil(I.hp)+"|"+(I.protect>0)+"|"+(I.hp>0)+"|"+(I.connected!==!1)+"|"+e;if(B===S)return;S=B;const z=p.getContext("2d");z.clearRect(0,0,256,64),z.font='800 26px "Barlow Condensed", "Arial Narrow", sans-serif',z.textAlign="center",z.lineWidth=5,z.strokeStyle="#10181f",z.strokeText(I.name,128,26),z.fillStyle="#ffffff",z.fillText(I.name,128,26),z.fillStyle=e,z.fillRect(46,38,8,10),z.fillStyle="#10181fcc",z.fillRect(58,38,140,10),z.fillStyle=I.protect>0?"#8fb3d1":I.hp>50?"#ebe7dc":I.hp>25?"#ffab2e":"#ff5f4d",z.fillRect(60,40,136*Math.max(0,I.hp)/100,6),x.needsUpdate=!0}return{root:n,label:v,flashAt:-100,color:e,hit(){P=.12},update(I,B,z,H){const te=I.hp<=0;te&&!M&&(T=0),!te&&M&&(U=.35),M=te,n.position.set(I.x,I.y,I.z),n.rotation.y=I.yaw;const X=-I.vx*Math.sin(I.yaw)-I.vz*Math.cos(I.yaw),re=I.vx*Math.cos(I.yaw)-I.vz*Math.sin(I.yaw),ae=Math.hypot(I.vx,I.vz),Se=ae>.6&&I.ground;A+=B*ae*(I.crouched?3.2:2.3);const je=X<-.3?-1:1,et=Se&&Math.abs(re)>.5?Xt.clamp(Math.atan2(re,Math.abs(X)+.01)*je*-1,-.85,.85):0;b.v=D(b.v,et,10,B),r.rotation.y=b.v,c.rotation.y=-b.v;const nt=Math.min(.85,ae*.085)*(I.sprinting?1.15:1);let st=.95+(Se?Math.abs(Math.cos(A))*.04:0);for(const oe of a){const Le=Math.sin(A+(oe.side>0?0:Math.PI));let Ee=Se?Le*nt*je:0,qe=Se?-Math.max(0,Math.cos(A+(oe.side>0?0:Math.PI)))*nt*1.3:0;I.ground||(Ee=oe.side>0?.55:-.15,qe=oe.side>0?-.9:-.4),I.crouched&&(Ee=1.25+Ee*.4,qe=-1.95+qe*.3),I.slide>0&&(Ee=oe.side>0?1.35:.6,qe=oe.side>0?-.15:-1.6),oe.thigh.rotation.x=D(oe.thigh.rotation.x,Ee,18,B),oe.shin.rotation.x=D(oe.shin.rotation.x,qe,18,B)}I.crouched&&(st=.6),I.slide>0&&(st=.45),r.position.y=D(r.position.y,st,16,B);const $=I.slide>0?.55:I.sprinting?-.2:0;c.rotation.x=D(c.rotation.x,$+I.pitch*.3,14,B),h.rotation.x=I.pitch*.4-$*.6;const j=I.sprinting&&!I.aiming?1:0;if(f.rotation.x=D(f.rotation.x,I.pitch*.7-$-j*.6,18,B),f.rotation.y=D(f.rotation.y,j*.5,12,B),m.visible=z-this.flashAt<.06,m.visible&&(m.material.rotation=Math.random()*6),te){T+=B;const oe=Math.min(1,T/.45);s.rotation.x=-oe*oe*1.45,s.position.y=-oe*.15,n.visible=T<2.2,v.visible=!1}else{s.rotation.x=0,s.position.y=0,n.visible=!0,v.visible=!0,U=Math.max(0,U-B);const oe=1-U*.6;s.scale.set(oe,oe,oe)}if(P=Math.max(0,P-B),t.emissive.setRGB(P>0?.6:I.protect>0?.05:0,P>0?.08:I.protect>0?.25:0,P>0?.05:I.protect>0?.32:0),!te){k(I);const oe=H?H.distanceTo(n.position):10,Le=Xt.clamp(oe*.085,1.5,6);v.scale.set(Le,Le/4,1),v.position.y=(I.crouched?1.6:2.05)+(I.slide>0?-.4:0)}},dispose(){n.traverse(I=>{I.isMesh&&I.geometry.dispose()}),t.dispose(),x.dispose(),v.material.dispose(),m.material.dispose()}}}const qs=new it,es=new ri,Lc=new R,Nr=new R,_f=new Xe,vf=.1,Ic=new R(0,0,1),ts=new it().makeScale(0,0,0);class c1{constructor(e){this.scene=e,this.maxP=360,this.particles=new oa(new Dt(1,1,1),new Yn({color:"#ffffff"}),this.maxP),this.particles.instanceMatrix.setUsage(qa),this.particles.frustumCulled=!1,this.p=Array.from({length:this.maxP},()=>({pos:new R,vel:new R,life:0,max:1,size:.04,gravity:0,drag:0,spin:0}));for(let n=0;n<this.maxP;n++)this.particles.setMatrixAt(n,ts),this.particles.setColorAt(n,_f.set("#ffffff"));this.pCursor=0,e.add(this.particles),this.tracerCount=0,this.maxT=48;const t=new Dt(1,1,1).translate(0,0,.5);this.tracers=new oa(t,new Yn({color:"#ffe3a3",transparent:!0,opacity:.85,blending:ti,depthWrite:!1}),this.maxT),this.tracerOpacity=new Rl(new Float32Array(this.maxT),1),this.tracerOpacity.setUsage(qa),t.setAttribute("tracerOpacity",this.tracerOpacity),this.tracers.material.onBeforeCompile=n=>{n.vertexShader=`attribute float tracerOpacity; varying float vTracerOpacity;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vTracerOpacity = tracerOpacity;`),n.fragmentShader=`varying float vTracerOpacity;
`+n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.a *= vTracerOpacity;`)},this.tracers.instanceMatrix.setUsage(qa),this.tracers.frustumCulled=!1,this.t=Array.from({length:this.maxT},()=>({from:new R,dir:new R,len:0,travelled:0,life:0}));for(let n=0;n<this.maxT;n++)this.tracers.setMatrixAt(n,ts);this.tCursor=0,e.add(this.tracers),this.maxD=160,this.decals=new oa(new hn(1,1),new ii({map:qb(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),this.maxD),this.decals.frustumCulled=!1;for(let n=0;n<this.maxD;n++)this.decals.setMatrixAt(n,ts);this.dCursor=0,e.add(this.decals),this.glows=Array.from({length:24},()=>{const n=new oo(new ro({map:Na(),color:"#ffd28a",blending:ti,depthWrite:!1,transparent:!0}));return n.visible=!1,e.add(n),{s:n,life:0,max:1,size:1}}),this.gCursor=0,this.pillars=Array.from({length:6},()=>{const n=new Ze(new Qt(.7,.7,4,20,1,!0),new Yn({color:"#7fe8ff",transparent:!0,opacity:0,blending:ti,depthWrite:!1,side:Jn}));return n.visible=!1,e.add(n),{m:n,life:0}}),this.pillarCursor=0,this.light=new ho("#ffb560",0,9,2),e.add(this.light),this.lightLife=0}emit(e,t,n,s=.4,r=.04,o=14,a=1.5){const c=this.p[this.pCursor];this.particles.setColorAt(this.pCursor,_f.set(n)),this.particles.instanceColor.needsUpdate=!0,this.pCursor=(this.pCursor+1)%this.maxP,c.pos.copy(e),c.vel.copy(t),c.life=c.max=s,c.size=r,c.gravity=o,c.drag=a,c.spin=Math.random()*10}impact(e,t,{surface:n="concrete",decal:s=!0}={}){const o=(t?Nr.set(t.x,t.y,t.z):Nr.set(0,1,0)).clone();for(let a=0;a<6;a++){const c=o.clone().multiplyScalar(2+Math.random()*3).add(new R((Math.random()-.5)*4,Math.random()*2.5,(Math.random()-.5)*4));this.emit(e,c,a<3?"#ffd27a":n==="wood"?"#a77c4d":"#d9d5cc",.25+Math.random()*.2,a<3?.025:.05,14)}for(let a=0;a<3;a++)this.emit(e,o.clone().multiplyScalar(.8).add(new R(Math.random()-.5,Math.random()*.6,Math.random()-.5)),"#cfcac0",.6,.12,-.6,3);this.glow(e,.6,.06,"#ffd9a0"),s&&t&&this.decal(e,o)}decal(e,t){es.setFromUnitVectors(Ic,t),es.multiply(new ri().setFromAxisAngle(Ic,Math.random()*Math.PI*2));const n=.11+Math.random()*.05;qs.compose(Nr.copy(e).addScaledVector(t,.004),es,Lc.set(n,n,n)),this.decals.setMatrixAt(this.dCursor,qs),this.decals.instanceMatrix.needsUpdate=!0,this.dCursor=(this.dCursor+1)%this.maxD}blood(e,t,n=!1){for(let s=0;s<(n?14:8);s++){const r=new R(t.x,t.y,t.z).multiplyScalar(2+Math.random()*2).add(new R((Math.random()-.5)*3,Math.random()*2.5,(Math.random()-.5)*3));this.emit(e,r,s%3?"#b3262a":"#7a1418",.45,.045+Math.random()*.03,12)}}tracer(e,t,n=260){this.tracerCount++;const s=this.t[this.tCursor];this.tCursor=(this.tCursor+1)%this.maxT,s.from.copy(e),s.dir.subVectors(t,e),s.len=s.dir.length(),s.dir.normalize(),s.travelled=Math.min(s.len,3.5),s.life=vf,s.speed=n,this.drawTracer((this.tCursor+this.maxT-1)%this.maxT)}glow(e,t=1,n=.06,s="#ffd28a"){const r=this.glows[this.gCursor];this.gCursor=(this.gCursor+1)%this.glows.length,r.s.position.copy(e),r.s.material.color.set(s),r.s.visible=!0,r.life=r.max=n,r.size=t,r.s.scale.setScalar(t)}muzzle(e,t=!1){this.glow(e,t?.9:.7,.05),this.light.position.copy(e),this.light.intensity=t?14:8,this.lightLife=.05}death(e,t){for(let n=0;n<26;n++){const s=new R((Math.random()-.5)*5,Math.random()*5,(Math.random()-.5)*5);this.emit(e.clone().add(new R(0,.6+Math.random()*.9,0)),s,n%2?t:"#e8e4da",.8+Math.random()*.4,.07+Math.random()*.06,9,2)}}respawn(e){const t=this.pillars[this.pillarCursor];this.pillarCursor=(this.pillarCursor+1)%this.pillars.length,t.m.position.set(e.x,e.y+2,e.z),t.m.visible=!0,t.life=.8;for(let n=0;n<16;n++){const s=n/16*Math.PI*2;this.emit(new R(e.x+Math.cos(s)*.6,e.y+.1,e.z+Math.sin(s)*.6),new R(Math.cos(s)*.4,2.5+Math.random()*2,Math.sin(s)*.4),"#9ff0ff",.9,.06,-1,1)}}drawTracer(e){const t=this.t[e];if(this.tracerOpacity.setX(e,t.life/vf),this.tracerOpacity.needsUpdate=!0,t.life<=0)this.tracers.setMatrixAt(e,ts);else{const n=Math.min(t.len,Math.max(.01,t.travelled)),s=Math.max(0,n-3.5);es.setFromUnitVectors(Ic,t.dir),qs.compose(Nr.copy(t.from).addScaledVector(t.dir,s),es,Lc.set(.018,.018,Math.max(.01,n-s))),this.tracers.setMatrixAt(e,qs)}this.tracers.instanceMatrix.needsUpdate=!0}clear(){for(let e=0;e<this.maxT;e++)this.t[e].life=0,this.drawTracer(e);for(let e=0;e<this.maxP;e++)this.p[e].life=0,this.particles.setMatrixAt(e,ts);for(let e=0;e<this.maxD;e++)this.decals.setMatrixAt(e,ts);this.particles.instanceMatrix.needsUpdate=this.decals.instanceMatrix.needsUpdate=!0;for(const e of this.glows)e.life=0,e.s.visible=!1;for(const e of this.pillars)e.life=0,e.m.visible=!1;this.lightLife=this.light.intensity=0,this.tCursor=this.pCursor=this.dCursor=this.gCursor=this.pillarCursor=0}update(e){for(let t=0;t<this.maxP;t++){const n=this.p[t];if(n.life<=0)continue;if(n.life-=e,n.life<=0){this.particles.setMatrixAt(t,ts);continue}n.vel.y-=n.gravity*e,n.vel.multiplyScalar(Math.exp(-n.drag*e)),n.pos.addScaledVector(n.vel,e),n.pos.y<.02&&n.gravity>0&&(n.pos.y=.02,n.vel.y*=-.3,n.vel.x*=.6,n.vel.z*=.6);const s=n.life/n.max,r=n.size*(.4+.6*s);es.setFromAxisAngle(Nr.set(.3,1,.2).normalize(),n.spin*n.life),qs.compose(n.pos,es,Lc.set(r,r,r)),this.particles.setMatrixAt(t,qs)}this.particles.instanceMatrix.needsUpdate=!0;for(let t=0;t<this.maxT;t++){const n=this.t[t];n.life<=0||(n.life=Math.max(0,n.life-e),n.travelled+=n.speed*e,this.drawTracer(t))}this.tracers.instanceMatrix.needsUpdate=!0;for(const t of this.glows)t.life<=0||(t.life-=e,t.s.visible=t.life>0,t.s.material.opacity=Math.max(0,t.life/t.max));for(const t of this.pillars)t.life<=0||(t.life-=e,t.m.visible=t.life>0,t.m.material.opacity=Math.max(0,t.life)*.55,t.m.scale.set(1+(.8-t.life)*.5,1,1+(.8-t.life)*.5));this.lightLife-=e,this.lightLife<=0&&(this.light.intensity=0)}}class l1{constructor(){this.ctx=null,this.enabled=!0,this.volume=.8}ensure(){if(!this.enabled)return null;try{if(!this.ctx){this.ctx=new AudioContext,this.master=this.ctx.createGain(),this.master.gain.value=this.volume;const e=this.ctx.createDynamicsCompressor();e.threshold.value=-14,e.ratio.value=4,this.master.connect(e).connect(this.ctx.destination);const t=this.ctx.sampleRate;this.noise=this.ctx.createBuffer(1,t,this.ctx.sampleRate);const n=this.noise.getChannelData(0);for(let s=0;s<t;s++)n[s]=Math.random()*2-1}return this.ctx.state==="suspended"&&this.ctx.resume(),this.ctx}catch{return null}}out(e=0,t=1){const n=this.ctx.createGain();if(n.gain.value=t,e&&this.ctx.createStereoPanner){const s=this.ctx.createStereoPanner();s.pan.value=Math.max(-1,Math.min(1,e)),n.connect(s).connect(this.master)}else n.connect(this.master);return n}noiseBurst(e,{t=0,dur:n=.1,gain:s=.5,type:r="bandpass",freq:o=1800,q:a=.8,sweep:c=null,attack:l=.002}={}){const h=this.ctx,u=h.currentTime+t,f=h.createBufferSource();f.buffer=this.noise,f.playbackRate.value=.8+Math.random()*.4;const d=h.createBiquadFilter();d.type=r,d.frequency.setValueAtTime(o,u),d.Q.value=a,c&&d.frequency.exponentialRampToValueAtTime(c,u+n);const g=h.createGain();g.gain.setValueAtTime(1e-4,u),g.gain.exponentialRampToValueAtTime(s,u+l),g.gain.exponentialRampToValueAtTime(1e-4,u+n),f.connect(d).connect(g).connect(e),f.start(u,Math.random()*.5),f.stop(u+n+.05)}tone(e,{t=0,dur:n=.1,gain:s=.3,freq:r=440,end:o=null,type:a="sine",attack:c=.003}={}){const l=this.ctx,h=l.currentTime+t,u=l.createOscillator(),f=l.createGain();u.type=a,u.frequency.setValueAtTime(r,h),o&&u.frequency.exponentialRampToValueAtTime(o,h+n),f.gain.setValueAtTime(1e-4,h),f.gain.exponentialRampToValueAtTime(s,h+c),f.gain.exponentialRampToValueAtTime(1e-4,h+n),u.connect(f).connect(e),u.start(h),u.stop(h+n+.05)}shot(e=0,t=0,n=0){if(!this.ensure())return;const s=Math.min(1,t/60),r=t?Math.max(.04,.55/(1+t*.12)):.6,o=this.out(n,r);let a=o;if(t>4){const l=this.ctx.createBiquadFilter();l.type="lowpass",l.frequency.value=7e3-s*5600,l.connect(o),a=l}const c=e===1;this.noiseBurst(a,{dur:c?.07:.09,gain:.9,freq:c?2600:2e3,q:.6,sweep:700}),this.noiseBurst(a,{dur:c?.22:.32,gain:.35,type:"lowpass",freq:1400,sweep:200,attack:.004}),this.tone(a,{dur:.13,gain:c?.5:.75,freq:c?190:140,end:42,type:"sine"}),this.tone(a,{dur:.04,gain:.18,freq:c?1300:900,end:300,type:"square"}),t||this.noiseBurst(a,{t:.05,dur:.035,gain:.07,freq:5200,q:4})}swing(){if(!this.ensure())return;const e=this.out(.1,.4);this.noiseBurst(e,{dur:.18,gain:.6,freq:900,q:.7,sweep:3200,attack:.02})}pickup(){if(!this.ensure())return;const e=this.out(0,.4);this.tone(e,{dur:.08,gain:.25,freq:660,type:"triangle"}),this.tone(e,{t:.07,dur:.12,gain:.25,freq:990,type:"triangle"}),this.noiseBurst(e,{t:.02,dur:.06,gain:.4,freq:2400,q:3})}dry(){if(!this.ensure())return;const e=this.out(0,.5);this.tone(e,{dur:.03,gain:.3,freq:2400,end:1200,type:"square"})}reload(e=0){if(!this.ensure())return;const t=this.out(.15,.5),n=e===1?[.14,.75,.98]:[.25,1.15,1.55];this.noiseBurst(t,{t:n[0],dur:.05,gain:.5,freq:3200,q:3}),this.tone(t,{t:n[0],dur:.06,gain:.12,freq:1700,end:900,type:"triangle"}),this.noiseBurst(t,{t:n[1],dur:.04,gain:.6,freq:2400,q:4}),this.noiseBurst(t,{t:n[1]+.06,dur:.05,gain:.7,freq:1600,q:3}),this.noiseBurst(t,{t:n[2],dur:.12,gain:.35,freq:1200,q:1,sweep:3800}),this.noiseBurst(t,{t:n[2]+.15,dur:.05,gain:.7,freq:2800,q:3})}swap(){if(!this.ensure())return;const e=this.out(0,.35);this.noiseBurst(e,{dur:.08,gain:.5,freq:2200,q:2}),this.noiseBurst(e,{t:.14,dur:.05,gain:.5,freq:3e3,q:3})}step(e=1){if(!this.ensure())return;const t=this.out((Math.random()-.5)*.2,.18*e);this.noiseBurst(t,{dur:.07,gain:.6,type:"lowpass",freq:480+Math.random()*200,sweep:120})}jump(){if(!this.ensure())return;const e=this.out(0,.2);this.noiseBurst(e,{dur:.1,gain:.5,type:"lowpass",freq:700,sweep:200})}land(e=8){if(!this.ensure())return;const t=this.out(0,Math.min(.45,.1+e*.025));this.noiseBurst(t,{dur:.14,gain:.8,type:"lowpass",freq:380,sweep:90}),this.tone(t,{dur:.1,gain:.3,freq:90,end:40})}slide(){if(!this.ensure())return;const e=this.out(0,.25);this.noiseBurst(e,{dur:.55,gain:.4,freq:900,q:.6,sweep:300,attack:.03})}hit(e=!1){if(!this.ensure())return;const t=this.out(0,.5);this.tone(t,{dur:.05,gain:.35,freq:e?1900:1250,end:e?1700:1e3,type:"triangle"}),e&&this.tone(t,{t:.03,dur:.18,gain:.25,freq:2600,end:2500,type:"sine"})}kill(e=1){if(!this.ensure())return;const t=this.out(0,.45),n=520+Math.min(e,6)*40;this.tone(t,{dur:.09,gain:.3,freq:n,type:"triangle"}),this.tone(t,{t:.08,dur:.18,gain:.3,freq:n*1.5,type:"triangle"})}hurt(e=0){if(!this.ensure())return;const t=this.out(e,.5);this.tone(t,{dur:.16,gain:.5,freq:110,end:55,type:"sawtooth"}),this.noiseBurst(t,{dur:.1,gain:.3,type:"lowpass",freq:600})}beep(e=!1){if(!this.ensure())return;const t=this.out(0,.35);this.tone(t,{dur:e?.35:.12,gain:.35,freq:e?1320:880,type:"square"})}ui(){if(!this.ensure())return;const e=this.out(0,.25);this.tone(e,{dur:.05,gain:.2,freq:660,end:990,type:"triangle"})}get uiReady(){return!!this.ctx||!!navigator.userActivation?.hasBeenActive}switchTick(){if(!this.uiReady||!this.ensure())return;const e=this.out(0,.16);this.noiseBurst(e,{dur:.022,gain:.7,freq:3600,q:5,attack:.001}),this.tone(e,{dur:.018,gain:.16,freq:1500,end:700,type:"square",attack:.001})}switchThrow(){if(!this.uiReady||!this.ensure())return;const e=this.out(0,.34);this.noiseBurst(e,{dur:.03,gain:.8,freq:2300,q:3,attack:.001}),this.noiseBurst(e,{t:.045,dur:.05,gain:.9,freq:1100,q:2,attack:.001}),this.tone(e,{t:.045,dur:.06,gain:.35,freq:170,end:70})}switchBack(){if(!this.uiReady||!this.ensure())return;const e=this.out(0,.26);this.noiseBurst(e,{dur:.04,gain:.8,freq:1300,q:2,attack:.001}),this.tone(e,{dur:.05,gain:.25,freq:130,end:60})}relay(){if(!this.uiReady||!this.ensure())return;const e=this.out(0,.4);this.noiseBurst(e,{dur:.05,gain:.8,freq:800,q:1.4,attack:.001}),this.tone(e,{dur:.22,gain:.22,freq:100,end:98,type:"sawtooth",attack:.01})}death(){if(!this.ensure())return;const e=this.out(0,.5);this.tone(e,{dur:.6,gain:.35,freq:300,end:70,type:"triangle"})}}class h1{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(e){this.flush(),this._parts.push(e)}append(e){this._pieces.push(e)}flush(){if(this._pieces.length>0){const e=new Uint8Array(this._pieces);this._parts.push(e),this._pieces=[]}}toArrayBuffer(){const e=[];for(const t of this._parts)e.push(t);return u1(e).buffer}}function u1(i){let e=0;for(const s of i)e+=s.byteLength;const t=new Uint8Array(e);let n=0;for(const s of i){const r=new Uint8Array(s.buffer,s.byteOffset,s.byteLength);t.set(r,n),n+=s.byteLength}return t}function Gd(i){return new f1(i).unpack()}function Hd(i){const e=new d1,t=e.pack(i);return t instanceof Promise?t.then(()=>e.getBuffer()):e.getBuffer()}class f1{constructor(e){this.index=0,this.dataBuffer=e,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){const e=this.unpack_uint8();if(e<128)return e;if((e^224)<32)return(e^224)-32;let t;if((t=e^160)<=15)return this.unpack_raw(t);if((t=e^176)<=15)return this.unpack_string(t);if((t=e^144)<=15)return this.unpack_array(t);if((t=e^128)<=15)return this.unpack_map(t);switch(e){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:return;case 213:return;case 214:return;case 215:return;case 216:return t=this.unpack_uint16(),this.unpack_string(t);case 217:return t=this.unpack_uint32(),this.unpack_string(t);case 218:return t=this.unpack_uint16(),this.unpack_raw(t);case 219:return t=this.unpack_uint32(),this.unpack_raw(t);case 220:return t=this.unpack_uint16(),this.unpack_array(t);case 221:return t=this.unpack_uint32(),this.unpack_array(t);case 222:return t=this.unpack_uint16(),this.unpack_map(t);case 223:return t=this.unpack_uint32(),this.unpack_map(t)}}unpack_uint8(){const e=this.dataView[this.index]&255;return this.index++,e}unpack_uint16(){const e=this.read(2),t=(e[0]&255)*256+(e[1]&255);return this.index+=2,t}unpack_uint32(){const e=this.read(4),t=((e[0]*256+e[1])*256+e[2])*256+e[3];return this.index+=4,t}unpack_uint64(){const e=this.read(8),t=((((((e[0]*256+e[1])*256+e[2])*256+e[3])*256+e[4])*256+e[5])*256+e[6])*256+e[7];return this.index+=8,t}unpack_int8(){const e=this.unpack_uint8();return e<128?e:e-256}unpack_int16(){const e=this.unpack_uint16();return e<32768?e:e-65536}unpack_int32(){const e=this.unpack_uint32();return e<2**31?e:e-2**32}unpack_int64(){const e=this.unpack_uint64();return e<2**63?e:e-2**64}unpack_raw(e){if(this.length<this.index+e)throw new Error(`BinaryPackFailure: index is out of range ${this.index} ${e} ${this.length}`);const t=this.dataBuffer.slice(this.index,this.index+e);return this.index+=e,t}unpack_string(e){const t=this.read(e);let n=0,s="",r,o;for(;n<e;)r=t[n],r<160?(o=r,n++):(r^192)<32?(o=(r&31)<<6|t[n+1]&63,n+=2):(r^224)<16?(o=(r&15)<<12|(t[n+1]&63)<<6|t[n+2]&63,n+=3):(o=(r&7)<<18|(t[n+1]&63)<<12|(t[n+2]&63)<<6|t[n+3]&63,n+=4),s+=String.fromCodePoint(o);return this.index+=e,s}unpack_array(e){const t=new Array(e);for(let n=0;n<e;n++)t[n]=this.unpack();return t}unpack_map(e){const t={};for(let n=0;n<e;n++){const s=this.unpack();t[s]=this.unpack()}return t}unpack_float(){const e=this.unpack_uint32(),t=e>>31,n=(e>>23&255)-127,s=e&8388607|8388608;return(t===0?1:-1)*s*2**(n-23)}unpack_double(){const e=this.unpack_uint32(),t=this.unpack_uint32(),n=e>>31,s=(e>>20&2047)-1023,o=(e&1048575|1048576)*2**(s-20)+t*2**(s-52);return(n===0?1:-1)*o}read(e){const t=this.index;if(t+e<=this.length)return this.dataView.subarray(t,t+e);throw new Error("BinaryPackFailure: read index out of range")}}class d1{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(e){if(typeof e=="string")this.pack_string(e);else if(typeof e=="number")Math.floor(e)===e?this.pack_integer(e):this.pack_double(e);else if(typeof e=="boolean")e===!0?this._bufferBuilder.append(195):e===!1&&this._bufferBuilder.append(194);else if(e===void 0)this._bufferBuilder.append(192);else if(typeof e=="object")if(e===null)this._bufferBuilder.append(192);else{const t=e.constructor;if(e instanceof Array){const n=this.pack_array(e);if(n instanceof Promise)return n.then(()=>this._bufferBuilder.flush())}else if(e instanceof ArrayBuffer)this.pack_bin(new Uint8Array(e));else if("BYTES_PER_ELEMENT"in e){const n=e;this.pack_bin(new Uint8Array(n.buffer,n.byteOffset,n.byteLength))}else if(e instanceof Date)this.pack_string(e.toString());else{if(e instanceof Blob)return e.arrayBuffer().then(n=>{this.pack_bin(new Uint8Array(n)),this._bufferBuilder.flush()});if(t==Object||t.toString().startsWith("class")){const n=this.pack_object(e);if(n instanceof Promise)return n.then(()=>this._bufferBuilder.flush())}else throw new Error(`Type "${t.toString()}" not yet supported`)}}else throw new Error(`Type "${typeof e}" not yet supported`);this._bufferBuilder.flush()}pack_bin(e){const t=e.length;if(t<=15)this.pack_uint8(160+t);else if(t<=65535)this._bufferBuilder.append(218),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(219),this.pack_uint32(t);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(e)}pack_string(e){const t=this._textEncoder.encode(e),n=t.length;if(n<=15)this.pack_uint8(176+n);else if(n<=65535)this._bufferBuilder.append(216),this.pack_uint16(n);else if(n<=4294967295)this._bufferBuilder.append(217),this.pack_uint32(n);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(t)}pack_array(e){const t=e.length;if(t<=15)this.pack_uint8(144+t);else if(t<=65535)this._bufferBuilder.append(220),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(221),this.pack_uint32(t);else throw new Error("Invalid length");const n=s=>{if(s<t){const r=this.pack(e[s]);return r instanceof Promise?r.then(()=>n(s+1)):n(s+1)}};return n(0)}pack_integer(e){if(e>=-32&&e<=127)this._bufferBuilder.append(e&255);else if(e>=0&&e<=255)this._bufferBuilder.append(204),this.pack_uint8(e);else if(e>=-128&&e<=127)this._bufferBuilder.append(208),this.pack_int8(e);else if(e>=0&&e<=65535)this._bufferBuilder.append(205),this.pack_uint16(e);else if(e>=-32768&&e<=32767)this._bufferBuilder.append(209),this.pack_int16(e);else if(e>=0&&e<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(e);else if(e>=-2147483648&&e<=2147483647)this._bufferBuilder.append(210),this.pack_int32(e);else if(e>=-9223372036854776e3&&e<=9223372036854776e3)this._bufferBuilder.append(211),this.pack_int64(e);else if(e>=0&&e<=18446744073709552e3)this._bufferBuilder.append(207),this.pack_uint64(e);else throw new Error("Invalid integer")}pack_double(e){let t=0;e<0&&(t=1,e=-e);const n=Math.floor(Math.log(e)/Math.LN2),s=e/2**n-1,r=Math.floor(s*2**52),o=2**32,a=t<<31|n+1023<<20|r/o&1048575,c=r%o;this._bufferBuilder.append(203),this.pack_int32(a),this.pack_int32(c)}pack_object(e){const t=Object.keys(e),n=t.length;if(n<=15)this.pack_uint8(128+n);else if(n<=65535)this._bufferBuilder.append(222),this.pack_uint16(n);else if(n<=4294967295)this._bufferBuilder.append(223),this.pack_uint32(n);else throw new Error("Invalid length");const s=r=>{if(r<t.length){const o=t[r];if(e.hasOwnProperty(o)){this.pack(o);const a=this.pack(e[o]);if(a instanceof Promise)return a.then(()=>s(r+1))}return s(r+1)}};return s(0)}pack_uint8(e){this._bufferBuilder.append(e)}pack_uint16(e){this._bufferBuilder.append(e>>8),this._bufferBuilder.append(e&255)}pack_uint32(e){const t=e&4294967295;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255)}pack_uint64(e){const t=e/4294967296,n=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((n&4278190080)>>>24),this._bufferBuilder.append((n&16711680)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}pack_int8(e){this._bufferBuilder.append(e&255)}pack_int16(e){this._bufferBuilder.append((e&65280)>>8),this._bufferBuilder.append(e&255)}pack_int32(e){this._bufferBuilder.append(e>>>24&255),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255)}pack_int64(e){const t=Math.floor(e/4294967296),n=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((n&4278190080)>>>24),this._bufferBuilder.append((n&16711680)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}constructor(){this._bufferBuilder=new h1,this._textEncoder=new TextEncoder}}let Wd=!0,Xd=!0;function Vr(i,e,t){const n=i.match(e);return n&&n.length>=t&&parseFloat(n[t],10)}function _s(i,e,t){if(!i.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,"addEventListener").writable){Rh("Unable to polyfill events");return}const s=i.RTCPeerConnection.prototype,r=s.addEventListener;s.addEventListener=function(a,c){if(a!==e)return r.apply(this,arguments);const l=h=>{const u=t(h);u&&(c.handleEvent?c.handleEvent(u):c(u))};return this._eventMap=this._eventMap||{},this._eventMap[e]||(this._eventMap[e]=new Map),this._eventMap[e].set(c,l),r.apply(this,[a,l])};const o=s.removeEventListener;s.removeEventListener=function(a,c){if(a!==e||!this._eventMap||!this._eventMap[e])return o.apply(this,arguments);if(!this._eventMap[e].has(c))return o.apply(this,arguments);const l=this._eventMap[e].get(c);return this._eventMap[e].delete(c),this._eventMap[e].size===0&&delete this._eventMap[e],Object.keys(this._eventMap).length===0&&delete this._eventMap,o.apply(this,[a,l])},Object.defineProperty(s,"on"+e,{get(){return this["_on"+e]},set(a){this["_on"+e]&&(this.removeEventListener(e,this["_on"+e]),delete this["_on"+e]),a&&this.addEventListener(e,this["_on"+e]=a)},enumerable:!0,configurable:!0})}function p1(i){return typeof i!="boolean"?new Error("Argument type: "+typeof i+". Please use a boolean."):(Wd=i,i?"adapter.js logging disabled":"adapter.js logging enabled")}function m1(i){return typeof i!="boolean"?new Error("Argument type: "+typeof i+". Please use a boolean."):(Xd=!i,"adapter.js deprecation warnings "+(i?"disabled":"enabled"))}function Rh(){if(typeof window=="object"){if(Wd)return;typeof console<"u"&&typeof console.log=="function"&&console.log.apply(console,arguments)}}function Ph(i,e){Xd&&console.warn(i+" is deprecated, please use "+e+" instead.")}function x1(i){const e={browser:null,version:null};if(typeof i>"u"||!i.navigator||!i.navigator.userAgent)return e.browser="Not a browser.",e;const{navigator:t}=i;if(t.userAgentData&&t.userAgentData.brands){const n=t.userAgentData.brands.find(s=>s.brand==="Chromium");if(n){const s=parseInt(n.version,10);if(s>=90)return{browser:"chrome",version:s}}}if(t.mozGetUserMedia)e.browser="firefox",e.version=parseInt(Vr(t.userAgent,/Firefox\/(\d+)\./,1));else if(t.webkitGetUserMedia||i.isSecureContext===!1&&i.webkitRTCPeerConnection)e.browser="chrome",e.version=parseInt(Vr(t.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(i.RTCPeerConnection&&t.userAgent.match(/AppleWebKit\/(\d+)\./))e.browser="safari",e.version=parseInt(Vr(t.userAgent,/AppleWebKit\/(\d+)\./,1)),e.supportsUnifiedPlan=i.RTCRtpTransceiver&&"currentDirection"in i.RTCRtpTransceiver.prototype,e._safariVersion=Vr(t.userAgent,/Version\/(\d+(\.?\d+))/,1);else return e.browser="Not a supported browser.",e;return e}function yf(i){return Object.prototype.toString.call(i)==="[object Object]"}function qd(i){return yf(i)?Object.keys(i).reduce(function(e,t){const n=yf(i[t]),s=n?qd(i[t]):i[t],r=n&&!Object.keys(s).length;return s===void 0||r?e:Object.assign(e,{[t]:s})},{}):i}function kl(i,e,t){!e||t.has(e.id)||(t.set(e.id,e),Object.keys(e).forEach(n=>{n.endsWith("Id")?kl(i,i.get(e[n]),t):n.endsWith("Ids")&&e[n].forEach(s=>{kl(i,i.get(s),t)})}))}function bf(i,e,t){const n=t?"outbound-rtp":"inbound-rtp",s=new Map;if(e===null)return s;const r=[];return i.forEach(o=>{o.type==="track"&&o.trackIdentifier===e.id&&r.push(o)}),r.forEach(o=>{i.forEach(a=>{a.type===n&&a.trackId===o.id&&kl(i,a,s)})}),s}const Sf=Rh;function $d(i,e){if(e.version>=64)return;const t=i&&i.navigator;if(!t.mediaDevices)return;const n=function(a){if(typeof a!="object"||a.mandatory||a.optional)return a;const c={};return Object.keys(a).forEach(l=>{if(l==="require"||l==="advanced"||l==="mediaSource")return;const h=typeof a[l]=="object"?a[l]:{ideal:a[l]};h.exact!==void 0&&typeof h.exact=="number"&&(h.min=h.max=h.exact);const u=function(f,d){return f?f+d.charAt(0).toUpperCase()+d.slice(1):d==="deviceId"?"sourceId":d};if(h.ideal!==void 0){c.optional=c.optional||[];let f={};typeof h.ideal=="number"?(f[u("min",l)]=h.ideal,c.optional.push(f),f={},f[u("max",l)]=h.ideal,c.optional.push(f)):(f[u("",l)]=h.ideal,c.optional.push(f))}h.exact!==void 0&&typeof h.exact!="number"?(c.mandatory=c.mandatory||{},c.mandatory[u("",l)]=h.exact):["min","max"].forEach(f=>{h[f]!==void 0&&(c.mandatory=c.mandatory||{},c.mandatory[u(f,l)]=h[f])})}),a.advanced&&(c.optional=(c.optional||[]).concat(a.advanced)),c},s=function(a,c){if(e.version>=61)return c(a);if(a=JSON.parse(JSON.stringify(a)),a&&typeof a.audio=="object"){const l=function(h,u,f){u in h&&!(f in h)&&(h[f]=h[u],delete h[u])};a=JSON.parse(JSON.stringify(a)),l(a.audio,"autoGainControl","googAutoGainControl"),l(a.audio,"noiseSuppression","googNoiseSuppression"),a.audio=n(a.audio)}if(a&&typeof a.video=="object"){let l=a.video.facingMode;l=l&&(typeof l=="object"?l:{ideal:l});const h=e.version<66;if(l&&(l.exact==="user"||l.exact==="environment"||l.ideal==="user"||l.ideal==="environment")&&!(t.mediaDevices.getSupportedConstraints&&t.mediaDevices.getSupportedConstraints().facingMode&&!h)){delete a.video.facingMode;let u;if(l.exact==="environment"||l.ideal==="environment"?u=["back","rear"]:(l.exact==="user"||l.ideal==="user")&&(u=["front"]),u)return t.mediaDevices.enumerateDevices().then(f=>{f=f.filter(g=>g.kind==="videoinput");let d=f.find(g=>u.some(_=>g.label.toLowerCase().includes(_)));return!d&&f.length&&u.includes("back")&&(d=f[f.length-1]),d&&(a.video.deviceId=l.exact?{exact:d.deviceId}:{ideal:d.deviceId}),a.video=n(a.video),Sf("chrome: "+JSON.stringify(a)),c(a)})}a.video=n(a.video)}return Sf("chrome: "+JSON.stringify(a)),c(a)},r=function(a){return e.version>=64?a:{name:{PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"}[a.name]||a.name,message:a.message,constraint:a.constraint||a.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}},o=function(a,c,l){s(a,h=>{t.webkitGetUserMedia(h,c,u=>{l&&l(r(u))})})};if(t.getUserMedia=o.bind(t),t.mediaDevices.getUserMedia){const a=t.mediaDevices.getUserMedia.bind(t.mediaDevices);t.mediaDevices.getUserMedia=function(c){return s(c,l=>a(l).then(h=>{if(l.audio&&!h.getAudioTracks().length||l.video&&!h.getVideoTracks().length)throw h.getTracks().forEach(u=>{u.stop()}),new DOMException("","NotFoundError");return h},h=>Promise.reject(r(h))))}}}function Yd(i){i.MediaStream=i.MediaStream||i.webkitMediaStream}function jd(i,e){if(!(e.version>102))if(typeof i=="object"&&i.RTCPeerConnection&&!("ontrack"in i.RTCPeerConnection.prototype)){Object.defineProperty(i.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(n){this._ontrack&&this.removeEventListener("track",this._ontrack),this.addEventListener("track",this._ontrack=n)},enumerable:!0,configurable:!0});const t=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=s=>{s.stream.addEventListener("addtrack",r=>{let o;i.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(c=>c.track&&c.track.id===r.track.id):o={track:r.track};const a=new Event("track");a.track=r.track,a.receiver=o,a.transceiver={receiver:o},a.streams=[s.stream],this.dispatchEvent(a)}),s.stream.getTracks().forEach(r=>{let o;i.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(c=>c.track&&c.track.id===r.id):o={track:r};const a=new Event("track");a.track=r,a.receiver=o,a.transceiver={receiver:o},a.streams=[s.stream],this.dispatchEvent(a)})},this.addEventListener("addstream",this._ontrackpoly)),t.apply(this,arguments)}}else _s(i,"track",t=>(t.transceiver||Object.defineProperty(t,"transceiver",{value:{receiver:t.receiver}}),t))}function Zd(i){if(typeof i=="object"&&i.RTCPeerConnection&&!("getSenders"in i.RTCPeerConnection.prototype)&&"createDTMFSender"in i.RTCPeerConnection.prototype){const e=function(s,r){return{track:r,get dtmf(){return this._dtmf===void 0&&(r.kind==="audio"?this._dtmf=s.createDTMFSender(r):this._dtmf=null),this._dtmf},_pc:s}};if(!i.RTCPeerConnection.prototype.getSenders){i.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};const s=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addTrack=function(a,c){let l=s.apply(this,arguments);return l||(l=e(this,a),this._senders.push(l)),l};const r=i.RTCPeerConnection.prototype.removeTrack;i.RTCPeerConnection.prototype.removeTrack=function(a){r.apply(this,arguments);const c=this._senders.indexOf(a);c!==-1&&this._senders.splice(c,1)}}const t=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(r){this._senders=this._senders||[],t.apply(this,[r]),r.getTracks().forEach(o=>{this._senders.push(e(this,o))})};const n=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(r){this._senders=this._senders||[],n.apply(this,[r]),r.getTracks().forEach(o=>{const a=this._senders.find(c=>c.track===o);a&&this._senders.splice(this._senders.indexOf(a),1)})}}else if(typeof i=="object"&&i.RTCPeerConnection&&"getSenders"in i.RTCPeerConnection.prototype&&"createDTMFSender"in i.RTCPeerConnection.prototype&&i.RTCRtpSender&&!("dtmf"in i.RTCRtpSender.prototype)){const e=i.RTCPeerConnection.prototype.getSenders;i.RTCPeerConnection.prototype.getSenders=function(){const n=e.apply(this,[]);return n.forEach(s=>s._pc=this),n},Object.defineProperty(i.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this.track.kind==="audio"?this._dtmf=this._pc.createDTMFSender(this.track):this._dtmf=null),this._dtmf}})}}function Kd(i,e){if(e.version>=67||!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender&&i.RTCRtpReceiver))return;if(!("getStats"in i.RTCRtpSender.prototype)){const n=i.RTCPeerConnection.prototype.getSenders;n&&(i.RTCPeerConnection.prototype.getSenders=function(){const o=n.apply(this,[]);return o.forEach(a=>a._pc=this),o});const s=i.RTCPeerConnection.prototype.addTrack;s&&(i.RTCPeerConnection.prototype.addTrack=function(){const o=s.apply(this,arguments);return o._pc=this,o}),i.RTCRtpSender.prototype.getStats=function(){const o=this;return this._pc.getStats().then(a=>bf(a,o.track,!0))}}if(!("getStats"in i.RTCRtpReceiver.prototype)){const n=i.RTCPeerConnection.prototype.getReceivers;n&&(i.RTCPeerConnection.prototype.getReceivers=function(){const r=n.apply(this,[]);return r.forEach(o=>o._pc=this),r}),_s(i,"track",s=>(s.receiver._pc=s.srcElement,s)),i.RTCRtpReceiver.prototype.getStats=function(){const r=this;return this._pc.getStats().then(o=>bf(o,r.track,!1))}}if(!("getStats"in i.RTCRtpSender.prototype&&"getStats"in i.RTCRtpReceiver.prototype))return;const t=i.RTCPeerConnection.prototype.getStats;i.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof i.MediaStreamTrack){const s=arguments[0];let r,o,a;return this.getSenders().forEach(c=>{c.track===s&&(r?a=!0:r=c)}),this.getReceivers().forEach(c=>(c.track===s&&(o?a=!0:o=c),c.track===s)),a||r&&o?Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError")):r?r.getStats():o?o.getStats():Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return t.apply(this,arguments)}}function Jd(i){i.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(o=>this._shimmedLocalStreams[o][0])};const e=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addTrack=function(o,a){if(!a)return e.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};const c=e.apply(this,arguments);return this._shimmedLocalStreams[a.id]?this._shimmedLocalStreams[a.id].indexOf(c)===-1&&this._shimmedLocalStreams[a.id].push(c):this._shimmedLocalStreams[a.id]=[a,c],c};const t=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(o){this._shimmedLocalStreams=this._shimmedLocalStreams||{},o.getTracks().forEach(l=>{if(this.getSenders().find(u=>u.track===l))throw new DOMException("Track already exists.","InvalidAccessError")});const a=this.getSenders();t.apply(this,arguments);const c=this.getSenders().filter(l=>a.indexOf(l)===-1);this._shimmedLocalStreams[o.id]=[o].concat(c)};const n=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[o.id],n.apply(this,arguments)};const s=i.RTCPeerConnection.prototype.removeTrack;i.RTCPeerConnection.prototype.removeTrack=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},o&&Object.keys(this._shimmedLocalStreams).forEach(a=>{const c=this._shimmedLocalStreams[a].indexOf(o);c!==-1&&this._shimmedLocalStreams[a].splice(c,1),this._shimmedLocalStreams[a].length===1&&delete this._shimmedLocalStreams[a]}),s.apply(this,arguments)}}function Qd(i,e){if(!i.RTCPeerConnection)return;if(i.RTCPeerConnection.prototype.addTrack&&e.version>=65)return Jd(i);const t=i.RTCPeerConnection.prototype.getLocalStreams;i.RTCPeerConnection.prototype.getLocalStreams=function(){const h=t.apply(this);return this._reverseStreams=this._reverseStreams||{},h.map(u=>this._reverseStreams[u.id])};const n=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(h){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},h.getTracks().forEach(u=>{if(this.getSenders().find(d=>d.track===u))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[h.id]){const u=new i.MediaStream(h.getTracks());this._streams[h.id]=u,this._reverseStreams[u.id]=h,h=u}n.apply(this,[h])};const s=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(h){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},s.apply(this,[this._streams[h.id]||h]),delete this._reverseStreams[this._streams[h.id]?this._streams[h.id].id:h.id],delete this._streams[h.id]},i.RTCPeerConnection.prototype.addTrack=function(h,u){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");const f=[].slice.call(arguments,1);if(f.length!==1||!f[0].getTracks().find(_=>_===h))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find(_=>_.track===h))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};const g=this._streams[u.id];if(g)g.addTrack(h),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{const _=new i.MediaStream([h]);this._streams[u.id]=_,this._reverseStreams[_.id]=u,this.addStream(_)}return this.getSenders().find(_=>_.track===h)};function r(l,h){let u=h.sdp;return Object.keys(l._reverseStreams||[]).forEach(f=>{const d=l._reverseStreams[f],g=l._streams[d.id];u=u.replace(new RegExp(g.id,"g"),d.id)}),new RTCSessionDescription({type:h.type,sdp:u})}function o(l,h){let u=h.sdp;return Object.keys(l._reverseStreams||[]).forEach(f=>{const d=l._reverseStreams[f],g=l._streams[d.id];u=u.replace(new RegExp(d.id,"g"),g.id)}),new RTCSessionDescription({type:h.type,sdp:u})}["createOffer","createAnswer"].forEach(function(l){const h=i.RTCPeerConnection.prototype[l],u={[l](){const f=arguments;return arguments.length&&typeof arguments[0]=="function"?h.apply(this,[g=>{const _=r(this,g);f[0].apply(null,[_])},g=>{f[1]&&f[1].apply(null,g)},arguments[2]]):h.apply(this,arguments).then(g=>r(this,g))}};i.RTCPeerConnection.prototype[l]=u[l]});const a=i.RTCPeerConnection.prototype.setLocalDescription;i.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type?a.apply(this,arguments):(arguments[0]=o(this,arguments[0]),a.apply(this,arguments))};const c=Object.getOwnPropertyDescriptor(i.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(i.RTCPeerConnection.prototype,"localDescription",{get(){const l=c.get.apply(this);return l.type===""?l:r(this,l)}}),i.RTCPeerConnection.prototype.removeTrack=function(h){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!h._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(!(h._pc===this))throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{};let f;Object.keys(this._streams).forEach(d=>{this._streams[d].getTracks().find(_=>h.track===_)&&(f=this._streams[d])}),f&&(f.getTracks().length===1?this.removeStream(this._reverseStreams[f.id]):f.removeTrack(h.track),this.dispatchEvent(new Event("negotiationneeded")))}}function Bl(i,e){!i.RTCPeerConnection&&i.webkitRTCPeerConnection&&(i.RTCPeerConnection=i.webkitRTCPeerConnection),i.RTCPeerConnection&&e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){const n=i.RTCPeerConnection.prototype[t],s={[t](){return arguments[0]=new(t==="addIceCandidate"?i.RTCIceCandidate:i.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};i.RTCPeerConnection.prototype[t]=s[t]})}function e0(i,e){e.version>102||_s(i,"negotiationneeded",t=>{const n=t.target;if(!((e.version<72||n.getConfiguration&&n.getConfiguration().sdpSemantics==="plan-b")&&n.signalingState!=="stable"))return t})}const Mf=Object.freeze(Object.defineProperty({__proto__:null,fixNegotiationNeeded:e0,shimAddTrackRemoveTrack:Qd,shimAddTrackRemoveTrackWithNative:Jd,shimGetSendersWithDtmf:Zd,shimGetUserMedia:$d,shimMediaStream:Yd,shimOnTrack:jd,shimPeerConnection:Bl,shimSenderReceiverGetStats:Kd},Symbol.toStringTag,{value:"Module"}));function t0(i,e){const t=i&&i.navigator;if(!t.mediaDevices)return;const n=i&&i.MediaStreamTrack;if(t.getUserMedia=function(s,r,o){Ph("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),t.mediaDevices.getUserMedia(s).then(r,o)},!(e.version>55&&"autoGainControl"in t.mediaDevices.getSupportedConstraints())){const s=function(o,a,c){a in o&&!(c in o)&&(o[c]=o[a],delete o[a])},r=t.mediaDevices.getUserMedia.bind(t.mediaDevices);if(t.mediaDevices.getUserMedia=function(o){return typeof o=="object"&&typeof o.audio=="object"&&(o=JSON.parse(JSON.stringify(o)),s(o.audio,"autoGainControl","mozAutoGainControl"),s(o.audio,"noiseSuppression","mozNoiseSuppression")),r(o)},n&&n.prototype.getSettings){const o=n.prototype.getSettings;n.prototype.getSettings=function(){const a=o.apply(this,arguments);return s(a,"mozAutoGainControl","autoGainControl"),s(a,"mozNoiseSuppression","noiseSuppression"),a}}if(n&&n.prototype.applyConstraints){const o=n.prototype.applyConstraints;n.prototype.applyConstraints=function(a){return this.kind==="audio"&&typeof a=="object"&&(a=JSON.parse(JSON.stringify(a)),s(a,"autoGainControl","mozAutoGainControl"),s(a,"noiseSuppression","mozNoiseSuppression")),o.apply(this,[a])}}}}function g1(i,e){i.navigator.mediaDevices&&(i.navigator.mediaDevices&&"getDisplayMedia"in i.navigator.mediaDevices||(i.navigator.mediaDevices.getDisplayMedia=function(n){if(!(n&&n.video)){const s=new DOMException("getDisplayMedia without video constraints is undefined");return s.name="NotFoundError",s.code=8,Promise.reject(s)}return n.video===!0?n.video={mediaSource:e}:n.video.mediaSource=e,i.navigator.mediaDevices.getUserMedia(n)}))}function n0(i){typeof i=="object"&&i.RTCTrackEvent&&"receiver"in i.RTCTrackEvent.prototype&&!("transceiver"in i.RTCTrackEvent.prototype)&&Object.defineProperty(i.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function zl(i,e){typeof i!="object"||!(i.RTCPeerConnection||i.mozRTCPeerConnection)||(!i.RTCPeerConnection&&i.mozRTCPeerConnection&&(i.RTCPeerConnection=i.mozRTCPeerConnection),e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){const n=i.RTCPeerConnection.prototype[t],s={[t](){return arguments[0]=new(t==="addIceCandidate"?i.RTCIceCandidate:i.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};i.RTCPeerConnection.prototype[t]=s[t]}))}function i0(i,e){if(typeof i!="object"||!(i.RTCPeerConnection||i.mozRTCPeerConnection)||e.version>=151)return;const t={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},n=i.RTCPeerConnection.prototype.getStats;i.RTCPeerConnection.prototype.getStats=function(){const[r,o,a]=arguments;return this.signalingState==="closed"?Promise.resolve(new Map):n.apply(this,[r||null]).then(c=>{if(e.version<53&&!o)try{c.forEach(l=>{l.type=t[l.type]||l.type})}catch(l){if(l.name!=="TypeError")throw l;c.forEach((h,u)=>{c.set(u,Object.assign({},h,{type:t[h.type]||h.type}))})}return c}).then(o,a)}}function s0(i){if(!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender)||i.RTCRtpSender&&"getStats"in i.RTCRtpSender.prototype)return;const e=i.RTCPeerConnection.prototype.getSenders;e&&(i.RTCPeerConnection.prototype.getSenders=function(){const s=e.apply(this,[]);return s.forEach(r=>r._pc=this),s});const t=i.RTCPeerConnection.prototype.addTrack;t&&(i.RTCPeerConnection.prototype.addTrack=function(){const s=t.apply(this,arguments);return s._pc=this,s}),i.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function r0(i){if(!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender)||i.RTCRtpSender&&"getStats"in i.RTCRtpReceiver.prototype)return;const e=i.RTCPeerConnection.prototype.getReceivers;e&&(i.RTCPeerConnection.prototype.getReceivers=function(){const n=e.apply(this,[]);return n.forEach(s=>s._pc=this),n}),_s(i,"track",t=>(t.receiver._pc=t.srcElement,t)),i.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function o0(i){!i.RTCPeerConnection||"removeStream"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.removeStream=function(t){Ph("removeStream","removeTrack"),this.getSenders().forEach(n=>{n.track&&t.getTracks().includes(n.track)&&this.removeTrack(n)})})}function a0(i){i.DataChannel&&!i.RTCDataChannel&&(i.RTCDataChannel=i.DataChannel)}function c0(i,e){if(!(typeof i=="object"&&i.RTCPeerConnection)||e.version>=110)return;const t=i.RTCPeerConnection.prototype.addTransceiver;t&&(i.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let s=arguments[1]&&arguments[1].sendEncodings;s===void 0&&(s=[]),s=[...s];const r=s.length>0;r&&s.forEach(a=>{if("rid"in a&&!/^[a-z0-9]{0,16}$/i.test(a.rid))throw new TypeError("Invalid RID value provided.");if("scaleResolutionDownBy"in a&&!(parseFloat(a.scaleResolutionDownBy)>=1))throw new RangeError("scale_resolution_down_by must be >= 1.0");if("maxFramerate"in a&&!(parseFloat(a.maxFramerate)>=0))throw new RangeError("max_framerate must be >= 0.0")});const o=t.apply(this,arguments);if(r){const{sender:a}=o,c=a.getParameters();(!("encodings"in c)||c.encodings.length===1&&Object.keys(c.encodings[0]).length===0)&&(c.encodings=s,a.sendEncodings=s,this.setParametersPromises.push(a.setParameters(c).then(()=>{delete a.sendEncodings}).catch(()=>{delete a.sendEncodings})))}return o})}function l0(i,e){if(!(typeof i=="object"&&i.RTCRtpSender)||e.version>=110)return;const t=i.RTCRtpSender.prototype.getParameters;t&&(i.RTCRtpSender.prototype.getParameters=function(){const s=t.apply(this,arguments);return"encodings"in s||(s.encodings=[].concat(this.sendEncodings||[{}])),s})}function h0(i,e){if(!(typeof i=="object"&&i.RTCPeerConnection)||e.version>=110)return;const t=i.RTCPeerConnection.prototype.createOffer;i.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}function u0(i,e){if(!(typeof i=="object"&&i.RTCPeerConnection)||e.version>=110)return;const t=i.RTCPeerConnection.prototype.createAnswer;i.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}const Ef=Object.freeze(Object.defineProperty({__proto__:null,shimAddTransceiver:c0,shimCreateAnswer:u0,shimCreateOffer:h0,shimGetDisplayMedia:g1,shimGetParameters:l0,shimGetStats:i0,shimGetUserMedia:t0,shimOnTrack:n0,shimPeerConnection:zl,shimRTCDataChannel:a0,shimReceiverGetStats:r0,shimRemoveStream:o0,shimSenderGetStats:s0},Symbol.toStringTag,{value:"Module"}));function f0(i){if(!(typeof i!="object"||!i.RTCPeerConnection)){if("getLocalStreams"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||(this._localStreams=[]),this._localStreams}),!("addStream"in i.RTCPeerConnection.prototype)){const e=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addStream=function(n){this._localStreams||(this._localStreams=[]),this._localStreams.includes(n)||this._localStreams.push(n),n.getAudioTracks().forEach(s=>e.call(this,s,n)),n.getVideoTracks().forEach(s=>e.call(this,s,n))},i.RTCPeerConnection.prototype.addTrack=function(n,...s){return s&&s.forEach(r=>{this._localStreams?this._localStreams.includes(r)||this._localStreams.push(r):this._localStreams=[r]}),e.apply(this,arguments)}}"removeStream"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.removeStream=function(t){this._localStreams||(this._localStreams=[]);const n=this._localStreams.indexOf(t);if(n===-1)return;this._localStreams.splice(n,1);const s=t.getTracks();this.getSenders().forEach(r=>{s.includes(r.track)&&this.removeTrack(r)})})}}function d0(i){if(!(typeof i!="object"||!i.RTCPeerConnection)&&("getRemoteStreams"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!("onaddstream"in i.RTCPeerConnection.prototype))){Object.defineProperty(i.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(t){this._onaddstream&&(this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly)),this.addEventListener("addstream",this._onaddstream=t),this.addEventListener("track",this._onaddstreampoly=n=>{n.streams.forEach(s=>{if(this._remoteStreams||(this._remoteStreams=[]),this._remoteStreams.includes(s))return;this._remoteStreams.push(s);const r=new Event("addstream");r.stream=s,this.dispatchEvent(r)})})}});const e=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){const n=this;return this._onaddstreampoly||this.addEventListener("track",this._onaddstreampoly=function(s){s.streams.forEach(r=>{if(n._remoteStreams||(n._remoteStreams=[]),n._remoteStreams.indexOf(r)>=0)return;n._remoteStreams.push(r);const o=new Event("addstream");o.stream=r,n.dispatchEvent(o)})}),e.apply(n,arguments)}}}function p0(i){if(typeof i!="object"||!i.RTCPeerConnection)return;const e=i.RTCPeerConnection.prototype,t=e.createOffer,n=e.createAnswer,s=e.setLocalDescription,r=e.setRemoteDescription,o=e.addIceCandidate;e.createOffer=function(l,h){const u=arguments.length>=2?arguments[2]:arguments[0],f=t.apply(this,[u]);return h?(f.then(l,h),Promise.resolve()):f},e.createAnswer=function(l,h){const u=arguments.length>=2?arguments[2]:arguments[0],f=n.apply(this,[u]);return h?(f.then(l,h),Promise.resolve()):f};let a=function(c,l,h){const u=s.apply(this,[c]);return h?(u.then(l,h),Promise.resolve()):u};e.setLocalDescription=a,a=function(c,l,h){const u=r.apply(this,[c]);return h?(u.then(l,h),Promise.resolve()):u},e.setRemoteDescription=a,a=function(c,l,h){const u=o.apply(this,[c]);return h?(u.then(l,h),Promise.resolve()):u},e.addIceCandidate=a}function m0(i){const e=i&&i.navigator;if(e.mediaDevices&&e.mediaDevices.getUserMedia){const t=e.mediaDevices,n=t.getUserMedia.bind(t);e.mediaDevices.getUserMedia=s=>n(x0(s))}!e.getUserMedia&&e.mediaDevices&&e.mediaDevices.getUserMedia&&(e.getUserMedia=(function(n,s,r){e.mediaDevices.getUserMedia(n).then(s,r)}).bind(e))}function x0(i){return i&&i.video!==void 0?Object.assign({},i,{video:qd(i.video)}):i}function g0(i){if(!i.RTCPeerConnection)return;const e=i.RTCPeerConnection;i.RTCPeerConnection=function(n,s){if(n&&n.iceServers){const r=[];for(let o=0;o<n.iceServers.length;o++){let a=n.iceServers[o];a.urls===void 0&&a.url?(Ph("RTCIceServer.url","RTCIceServer.urls"),a=JSON.parse(JSON.stringify(a)),a.urls=a.url,delete a.url,r.push(a)):r.push(n.iceServers[o])}n.iceServers=r}return new e(n,s)},i.RTCPeerConnection.prototype=e.prototype,"generateCertificate"in e&&Object.defineProperty(i.RTCPeerConnection,"generateCertificate",{get(){return e.generateCertificate}})}function _0(i){typeof i=="object"&&i.RTCTrackEvent&&"receiver"in i.RTCTrackEvent.prototype&&!("transceiver"in i.RTCTrackEvent.prototype)&&Object.defineProperty(i.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function v0(i){const e=i.RTCPeerConnection.prototype.createOffer;i.RTCPeerConnection.prototype.createOffer=function(n){if(n){typeof n.offerToReceiveAudio<"u"&&(n.offerToReceiveAudio=!!n.offerToReceiveAudio);const s=this.getTransceivers().find(o=>o.receiver.track.kind==="audio");n.offerToReceiveAudio===!1&&s?s.direction==="sendrecv"?s.setDirection?s.setDirection("sendonly"):s.direction="sendonly":s.direction==="recvonly"&&(s.setDirection?s.setDirection("inactive"):s.direction="inactive"):n.offerToReceiveAudio===!0&&!s&&this.addTransceiver("audio",{direction:"recvonly"}),typeof n.offerToReceiveVideo<"u"&&(n.offerToReceiveVideo=!!n.offerToReceiveVideo);const r=this.getTransceivers().find(o=>o.receiver.track.kind==="video");n.offerToReceiveVideo===!1&&r?r.direction==="sendrecv"?r.setDirection?r.setDirection("sendonly"):r.direction="sendonly":r.direction==="recvonly"&&(r.setDirection?r.setDirection("inactive"):r.direction="inactive"):n.offerToReceiveVideo===!0&&!r&&this.addTransceiver("video",{direction:"recvonly"})}return e.apply(this,arguments)}}function y0(i){typeof i!="object"||i.AudioContext||(i.AudioContext=i.webkitAudioContext)}const Tf=Object.freeze(Object.defineProperty({__proto__:null,shimAudioContext:y0,shimCallbacksAPI:p0,shimConstraints:x0,shimCreateOfferLegacy:v0,shimGetUserMedia:m0,shimLocalStreamsAPI:f0,shimRTCIceServerUrls:g0,shimRemoteStreamsAPI:d0,shimTrackEventTransceiver:_0},Symbol.toStringTag,{value:"Module"}));function _1(i){return i&&i.__esModule&&Object.prototype.hasOwnProperty.call(i,"default")?i.default:i}var Uc={exports:{}},Cf;function v1(){return Cf||(Cf=1,(function(i){const e={};e.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)},e.localCName=e.generateIdentifier(),e.splitLines=function(t){return t.trim().split(`
`).map(n=>n.trim())},e.splitSections=function(t){return t.split(`
m=`).map((s,r)=>(r>0?"m="+s:s).trim()+`\r
`)},e.getDescription=function(t){const n=e.splitSections(t);return n&&n[0]},e.getMediaSections=function(t){const n=e.splitSections(t);return n.shift(),n},e.matchPrefix=function(t,n){return e.splitLines(t).filter(s=>s.indexOf(n)===0)},e.parseCandidate=function(t){let n;t.indexOf("a=candidate:")===0?n=t.substring(12).split(" "):n=t.substring(10).split(" ");const s={foundation:n[0],component:{1:"rtp",2:"rtcp"}[n[1]]||n[1],protocol:n[2].toLowerCase(),priority:parseInt(n[3],10),ip:n[4],address:n[4],port:parseInt(n[5],10),type:n[7]};for(let r=8;r<n.length;r+=2)switch(n[r]){case"raddr":s.relatedAddress=n[r+1];break;case"rport":s.relatedPort=parseInt(n[r+1],10);break;case"tcptype":s.tcpType=n[r+1];break;case"ufrag":s.ufrag=n[r+1],s.usernameFragment=n[r+1];break;default:s[n[r]]===void 0&&(s[n[r]]=n[r+1]);break}return s},e.writeCandidate=function(t){const n=[];n.push(t.foundation);const s=t.component;s==="rtp"?n.push(1):s==="rtcp"?n.push(2):n.push(s),n.push(t.protocol.toUpperCase()),n.push(t.priority),n.push(t.address||t.ip),n.push(t.port);const r=t.type;return n.push("typ"),n.push(r),r!=="host"&&t.relatedAddress&&t.relatedPort!==void 0&&(n.push("raddr"),n.push(t.relatedAddress),n.push("rport"),n.push(t.relatedPort)),t.tcpType&&t.protocol.toLowerCase()==="tcp"&&(n.push("tcptype"),n.push(t.tcpType)),(t.usernameFragment||t.ufrag)&&(n.push("ufrag"),n.push(t.usernameFragment||t.ufrag)),"candidate:"+n.join(" ")},e.parseIceOptions=function(t){return t.substring(14).split(" ")},e.parseRtpMap=function(t){let n=t.substring(9).split(" ");const s={payloadType:parseInt(n.shift(),10)};return n=n[0].split("/"),s.name=n[0],s.clockRate=parseInt(n[1],10),s.channels=n.length===3?parseInt(n[2],10):1,s.numChannels=s.channels,s},e.writeRtpMap=function(t){let n=t.payloadType;t.preferredPayloadType!==void 0&&(n=t.preferredPayloadType);const s=t.channels||t.numChannels||1;return"a=rtpmap:"+n+" "+t.name+"/"+t.clockRate+(s!==1?"/"+s:"")+`\r
`},e.parseExtmap=function(t){const n=t.substring(9).split(" ");return{id:parseInt(n[0],10),direction:n[0].indexOf("/")>0?n[0].split("/")[1]:"sendrecv",uri:n[1],attributes:n.slice(2).join(" ")}},e.writeExtmap=function(t){return"a=extmap:"+(t.id||t.preferredId)+(t.direction&&t.direction!=="sendrecv"?"/"+t.direction:"")+" "+t.uri+(t.attributes?" "+t.attributes:"")+`\r
`},e.parseFmtp=function(t){const n={},s=t.substring(t.indexOf(" ")+1).split(";");for(let r=0;r<s.length;r++){const[o,...a]=s[r].trim().split("=");n[o.trim()]=a.length?a.join("="):void 0}return n},e.writeFmtp=function(t){let n="",s=t.payloadType;if(t.preferredPayloadType!==void 0&&(s=t.preferredPayloadType),t.parameters&&Object.keys(t.parameters).length){const r=[];Object.keys(t.parameters).forEach(o=>{t.parameters[o]!==void 0?r.push(o+"="+t.parameters[o]):r.push(o)}),n+="a=fmtp:"+s+" "+r.join(";")+`\r
`}return n},e.parseRtcpFb=function(t){const n=t.substring(t.indexOf(" ")+1).split(" ");return{type:n.shift(),parameter:n.join(" ")}},e.writeRtcpFb=function(t){let n="",s=t.payloadType;return t.preferredPayloadType!==void 0&&(s=t.preferredPayloadType),t.rtcpFeedback&&t.rtcpFeedback.length&&t.rtcpFeedback.forEach(r=>{n+="a=rtcp-fb:"+s+" "+r.type+(r.parameter&&r.parameter.length?" "+r.parameter:"")+`\r
`}),n},e.parseSsrcMedia=function(t){const n=t.indexOf(" "),s={ssrc:parseInt(t.substring(7,n),10)},r=t.indexOf(":",n);return r>-1?(s.attribute=t.substring(n+1,r),s.value=t.substring(r+1)):s.attribute=t.substring(n+1),s},e.parseSsrcGroup=function(t){const n=t.substring(13).split(" ");return{semantics:n.shift(),ssrcs:n.map(s=>parseInt(s,10))}},e.getMid=function(t){const n=e.matchPrefix(t,"a=mid:")[0];if(n)return n.substring(6)},e.parseFingerprint=function(t){const n=t.substring(14).split(" ");return{algorithm:n[0].toLowerCase(),value:n[1].toUpperCase()}},e.getDtlsParameters=function(t,n){return{role:"auto",fingerprints:e.matchPrefix(t+n,"a=fingerprint:").map(e.parseFingerprint)}},e.writeDtlsParameters=function(t,n){let s="a=setup:"+n+`\r
`;return t.fingerprints.forEach(r=>{s+="a=fingerprint:"+r.algorithm+" "+r.value+`\r
`}),s},e.parseCryptoLine=function(t){const n=t.substring(9).split(" ");return{tag:parseInt(n[0],10),cryptoSuite:n[1],keyParams:n[2],sessionParams:n.slice(3)}},e.writeCryptoLine=function(t){return"a=crypto:"+t.tag+" "+t.cryptoSuite+" "+(typeof t.keyParams=="object"?e.writeCryptoKeyParams(t.keyParams):t.keyParams)+(t.sessionParams?" "+t.sessionParams.join(" "):"")+`\r
`},e.parseCryptoKeyParams=function(t){if(t.indexOf("inline:")!==0)return null;const n=t.substring(7).split("|");return{keyMethod:"inline",keySalt:n[0],lifeTime:n[1],mkiValue:n[2]?n[2].split(":")[0]:void 0,mkiLength:n[2]?n[2].split(":")[1]:void 0}},e.writeCryptoKeyParams=function(t){return t.keyMethod+":"+t.keySalt+(t.lifeTime?"|"+t.lifeTime:"")+(t.mkiValue&&t.mkiLength?"|"+t.mkiValue+":"+t.mkiLength:"")},e.getCryptoParameters=function(t,n){return e.matchPrefix(t+n,"a=crypto:").map(e.parseCryptoLine)},e.getIceParameters=function(t,n){const s=e.matchPrefix(t+n,"a=ice-ufrag:")[0],r=e.matchPrefix(t+n,"a=ice-pwd:")[0];return s&&r?{usernameFragment:s.substring(12),password:r.substring(10)}:null},e.writeIceParameters=function(t){let n="a=ice-ufrag:"+t.usernameFragment+`\r
a=ice-pwd:`+t.password+`\r
`;return t.iceLite&&(n+=`a=ice-lite\r
`),n},e.parseRtpParameters=function(t){const n={codecs:[],headerExtensions:[],fecMechanisms:[],rtcp:[]},r=e.splitLines(t)[0].split(" ");n.profile=r[2];for(let a=3;a<r.length;a++){const c=r[a],l=e.matchPrefix(t,"a=rtpmap:"+c+" ")[0];if(l){const h=e.parseRtpMap(l),u=e.matchPrefix(t,"a=fmtp:"+c+" ");switch(h.parameters=u.length?e.parseFmtp(u[0]):{},h.rtcpFeedback=e.matchPrefix(t,"a=rtcp-fb:"+c+" ").map(e.parseRtcpFb),n.codecs.push(h),h.name.toUpperCase()){case"RED":case"ULPFEC":n.fecMechanisms.push(h.name.toUpperCase());break}}}e.matchPrefix(t,"a=extmap:").forEach(a=>{n.headerExtensions.push(e.parseExtmap(a))});const o=e.matchPrefix(t,"a=rtcp-fb:* ").map(e.parseRtcpFb);return n.codecs.forEach(a=>{o.forEach(c=>{a.rtcpFeedback.find(h=>h.type===c.type&&h.parameter===c.parameter)||a.rtcpFeedback.push(c)})}),n},e.writeRtpDescription=function(t,n){let s="";s+="m="+t+" ",s+=n.codecs.length>0?"9":"0",s+=" "+(n.profile||"UDP/TLS/RTP/SAVPF")+" ",s+=n.codecs.map(o=>o.preferredPayloadType!==void 0?o.preferredPayloadType:o.payloadType).join(" ")+`\r
`,s+=`c=IN IP4 0.0.0.0\r
`,s+=`a=rtcp:9 IN IP4 0.0.0.0\r
`,n.codecs.forEach(o=>{s+=e.writeRtpMap(o),s+=e.writeFmtp(o),s+=e.writeRtcpFb(o)});let r=0;return n.codecs.forEach(o=>{o.maxptime>r&&(r=o.maxptime)}),r>0&&(s+="a=maxptime:"+r+`\r
`),n.headerExtensions&&n.headerExtensions.forEach(o=>{s+=e.writeExtmap(o)}),s},e.parseRtpEncodingParameters=function(t){const n=[],s=e.parseRtpParameters(t),r=s.fecMechanisms.indexOf("RED")!==-1,o=s.fecMechanisms.indexOf("ULPFEC")!==-1,a=e.matchPrefix(t,"a=ssrc:").map(f=>e.parseSsrcMedia(f)).filter(f=>f.attribute==="cname"),c=a.length>0&&a[0].ssrc;let l;const h=e.matchPrefix(t,"a=ssrc-group:FID").map(f=>f.substring(17).split(" ").map(g=>parseInt(g,10)));h.length>0&&h[0].length>1&&h[0][0]===c&&(l=h[0][1]),s.codecs.forEach(f=>{if(f.name.toUpperCase()==="RTX"&&f.parameters.apt){let d={ssrc:c,codecPayloadType:parseInt(f.parameters.apt,10)};c&&l&&(d.rtx={ssrc:l}),n.push(d),r&&(d=JSON.parse(JSON.stringify(d)),d.fec={ssrc:c,mechanism:o?"red+ulpfec":"red"},n.push(d))}}),n.length===0&&c&&n.push({ssrc:c});let u=e.matchPrefix(t,"b=");return u.length&&(u[0].indexOf("b=TIAS:")===0?u=parseInt(u[0].substring(7),10):u[0].indexOf("b=AS:")===0?u=parseInt(u[0].substring(5),10)*1e3*.95-2e3*8:u=void 0,n.forEach(f=>{f.maxBitrate=u})),n},e.parseRtcpParameters=function(t){const n={},s=e.matchPrefix(t,"a=ssrc:").map(a=>e.parseSsrcMedia(a)).filter(a=>a.attribute==="cname")[0];s&&(n.cname=s.value,n.ssrc=s.ssrc);const r=e.matchPrefix(t,"a=rtcp-rsize");n.reducedSize=r.length>0,n.compound=r.length===0;const o=e.matchPrefix(t,"a=rtcp-mux");return n.mux=o.length>0,n},e.writeRtcpParameters=function(t){let n="";return t.reducedSize&&(n+=`a=rtcp-rsize\r
`),t.mux&&(n+=`a=rtcp-mux\r
`),t.ssrc!==void 0&&t.cname&&(n+="a=ssrc:"+t.ssrc+" cname:"+t.cname+`\r
`),n},e.parseMsid=function(t){let n;const s=e.matchPrefix(t,"a=msid:");if(s.length===1)return n=s[0].substring(7).split(" "),{stream:n[0],track:n[1]};const r=e.matchPrefix(t,"a=ssrc:").map(o=>e.parseSsrcMedia(o)).filter(o=>o.attribute==="msid");if(r.length>0)return n=r[0].value.split(" "),{stream:n[0],track:n[1]}},e.parseSctpDescription=function(t){const n=e.parseMLine(t),s=e.matchPrefix(t,"a=max-message-size:");let r;s.length>0&&(r=parseInt(s[0].substring(19),10)),isNaN(r)&&(r=65536);const o=e.matchPrefix(t,"a=sctp-port:");if(o.length>0)return{port:parseInt(o[0].substring(12),10),protocol:n.fmt,maxMessageSize:r};const a=e.matchPrefix(t,"a=sctpmap:");if(a.length>0){const c=a[0].substring(10).split(" ");return{port:parseInt(c[0],10),protocol:c[1],maxMessageSize:r}}},e.writeSctpDescription=function(t,n){let s=[];return t.protocol!=="DTLS/SCTP"?s=["m="+t.kind+" 9 "+t.protocol+" "+n.protocol+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctp-port:"+n.port+`\r
`]:s=["m="+t.kind+" 9 "+t.protocol+" "+n.port+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctpmap:"+n.port+" "+n.protocol+` 65535\r
`],n.maxMessageSize!==void 0&&s.push("a=max-message-size:"+n.maxMessageSize+`\r
`),s.join("")},e.generateSessionId=function(){return Math.random().toString().substr(2,22)},e.writeSessionBoilerplate=function(t,n,s){let r;const o=n!==void 0?n:2;return t?r=t:r=e.generateSessionId(),`v=0\r
o=`+(s||"thisisadapterortc")+" "+r+" "+o+` IN IP4 127.0.0.1\r
s=-\r
t=0 0\r
`},e.getDirection=function(t,n){const s=e.splitLines(t);for(let r=0;r<s.length;r++)switch(s[r]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return s[r].substring(2)}return n?e.getDirection(n):"sendrecv"},e.getKind=function(t){return e.splitLines(t)[0].split(" ")[0].substring(2)},e.isRejected=function(t){return t.split(" ",2)[1]==="0"},e.parseMLine=function(t){const s=e.splitLines(t)[0].substring(2).split(" ");return{kind:s[0],port:parseInt(s[1],10),protocol:s[2],fmt:s.slice(3).join(" ")}},e.parseOLine=function(t){const s=e.matchPrefix(t,"o=")[0].substring(2).split(" ");return{username:s[0],sessionId:s[1],sessionVersion:parseInt(s[2],10),netType:s[3],addressType:s[4],address:s[5]}},e.isValidSDP=function(t){if(typeof t!="string"||t.length===0)return!1;const n=e.splitLines(t);for(let s=0;s<n.length;s++)if(n[s].length<2||n[s].charAt(1)!=="=")return!1;return!0},i.exports=e})(Uc)),Uc.exports}var b0=v1();const nr=_1(b0),y1=lp({__proto__:null,default:nr},[b0]);function la(i){if(!i.RTCIceCandidate||i.RTCIceCandidate&&"foundation"in i.RTCIceCandidate.prototype)return;const e=i.RTCIceCandidate;i.RTCIceCandidate=function(n){if(typeof n=="object"&&n.candidate&&n.candidate.indexOf("a=")===0&&(n=JSON.parse(JSON.stringify(n)),n.candidate=n.candidate.substring(2)),n.candidate&&n.candidate.length){const s=new e(n),r=nr.parseCandidate(n.candidate);for(const o in r)o in s||Object.defineProperty(s,o,{value:r[o]});return s.toJSON=function(){return{candidate:s.candidate,sdpMid:s.sdpMid,sdpMLineIndex:s.sdpMLineIndex,usernameFragment:s.usernameFragment}},s}return new e(n)},i.RTCIceCandidate.prototype=e.prototype,_s(i,"icecandidate",t=>(t.candidate&&Object.defineProperty(t,"candidate",{value:new i.RTCIceCandidate(t.candidate),writable:"false"}),t))}function Vl(i){!i.RTCIceCandidate||i.RTCIceCandidate&&"relayProtocol"in i.RTCIceCandidate.prototype||_s(i,"icecandidate",e=>{if(e.candidate){const t=nr.parseCandidate(e.candidate.candidate);t.type==="relay"&&(e.candidate.relayProtocol={0:"tls",1:"tcp",2:"udp"}[t.priority>>24])}return e})}function ha(i,e){if(!i.RTCPeerConnection||e.browser==="chrome"&&e.version>102||e.browser==="firefox"&&e.version>=113)return;"sctp"in i.RTCPeerConnection.prototype||Object.defineProperty(i.RTCPeerConnection.prototype,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp}});const t=function(a){if(!a||!a.sdp)return!1;const c=nr.splitSections(a.sdp);return c.shift(),c.some(l=>{const h=nr.parseMLine(l);return h&&h.kind==="application"&&h.protocol.indexOf("SCTP")!==-1})},n=function(a){const c=a.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(c===null||c.length<2)return-1;const l=parseInt(c[1],10);return l!==l?-1:l},s=function(a){let c=65536;return e.browser==="firefox"&&(e.version<57?a===-1?c=16384:c=2147483637:e.version<60?c=e.version===57?65535:65536:c=2147483637),c},r=function(a,c){let l=65536;e.browser==="firefox"&&e.version===57&&(l=65535);const h=nr.matchPrefix(a.sdp,"a=max-message-size:");return h.length>0?l=parseInt(h[0].substring(19),10):e.browser==="firefox"&&c!==-1&&(l=2147483637),l},o=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,e.browser==="chrome"&&e.version>=76){const{sdpSemantics:c}=this.getConfiguration();c==="plan-b"&&Object.defineProperty(this,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp},enumerable:!0,configurable:!0})}if(t(arguments[0])){const c=n(arguments[0]),l=s(c),h=r(arguments[0],c);let u;l===0&&h===0?u=Number.POSITIVE_INFINITY:l===0||h===0?u=Math.max(l,h):u=Math.min(l,h);const f={};Object.defineProperty(f,"maxMessageSize",{get(){return u}}),this._sctp=f}return o.apply(this,arguments)}}function ua(i,e){if(!(i.RTCPeerConnection&&"createDataChannel"in i.RTCPeerConnection.prototype)||e.browser==="chrome"&&e.version>=149||e.browser==="firefox"&&e.version>60)return;function t(s,r){const o=s.send;s.send=function(){const c=arguments[0],l=c.length||c.size||c.byteLength;if(s.readyState==="open"&&r.sctp&&l>r.sctp.maxMessageSize)throw new TypeError("Message too large (can send a maximum of "+r.sctp.maxMessageSize+" bytes)");return o.apply(s,arguments)}}const n=i.RTCPeerConnection.prototype.createDataChannel;i.RTCPeerConnection.prototype.createDataChannel=function(){const r=n.apply(this,arguments);return t(r,this),r},_s(i,"datachannel",s=>(t(s.channel,s.target),s))}function Gl(i){if(!i.RTCPeerConnection||"connectionState"in i.RTCPeerConnection.prototype)return;const e=i.RTCPeerConnection.prototype;Object.defineProperty(e,"connectionState",{get(){return{completed:"connected",checking:"connecting"}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(e,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(t){this._onconnectionstatechange&&(this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange),t&&this.addEventListener("connectionstatechange",this._onconnectionstatechange=t)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach(t=>{const n=e[t];e[t]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=s=>{const r=s.target;if(r._lastConnectionState!==r.connectionState){r._lastConnectionState=r.connectionState;const o=new Event("connectionstatechange",s);r.dispatchEvent(o)}return s},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly)),n.apply(this,arguments)}})}function Hl(i,e){if(!i.RTCPeerConnection||e.browser==="chrome"&&e.version>=71||e.browser==="safari"&&e._safariVersion>=13.1)return;const t=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(s){if(s&&s.sdp&&s.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){const r=s.sdp.split(`
`).filter(o=>o.trim()!=="a=extmap-allow-mixed").join(`
`);i.RTCSessionDescription&&s instanceof i.RTCSessionDescription?arguments[0]=new i.RTCSessionDescription({type:s.type,sdp:r}):s.sdp=r}return t.apply(this,arguments)}}function fa(i,e){if(!(i.RTCPeerConnection&&i.RTCPeerConnection.prototype))return;const t=i.RTCPeerConnection.prototype.addIceCandidate;!t||t.length===0||(i.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(e.browser==="chrome"&&e.version<78||e.browser==="firefox"&&e.version<68||e.browser==="safari")&&arguments[0]&&arguments[0].candidate===""?Promise.resolve():t.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function da(i,e){if(!(i.RTCPeerConnection&&i.RTCPeerConnection.prototype))return;const t=i.RTCPeerConnection.prototype.setLocalDescription;!t||t.length===0||(i.RTCPeerConnection.prototype.setLocalDescription=function(){let s=arguments[0]||{};if(typeof s!="object"||s.type&&s.sdp)return t.apply(this,arguments);if(s={type:s.type,sdp:s.sdp},!s.type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":s.type="offer";break;default:s.type="answer";break}return s.sdp||s.type!=="offer"&&s.type!=="answer"?t.apply(this,[s]):(s.type==="offer"?this.createOffer:this.createAnswer).apply(this).then(o=>t.apply(this,[o]))})}const b1=Object.freeze(Object.defineProperty({__proto__:null,removeExtmapAllowMixed:Hl,shimAddIceCandidateNullOrEmpty:fa,shimConnectionState:Gl,shimMaxMessageSize:ha,shimParameterlessSetLocalDescription:da,shimRTCIceCandidate:la,shimRTCIceCandidateRelayProtocol:Vl,shimSendThrowTypeError:ua},Symbol.toStringTag,{value:"Module"}));function S1({window:i}={},e={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){const t=Rh,n=x1(i),s={browserDetails:n,commonShim:b1,extractVersion:Vr,disableLog:p1,disableWarnings:m1,sdp:y1};switch(n.browser){case"chrome":if(!Mf||!Bl||!e.shimChrome)return t("Chrome shim is not included in this adapter release."),s;if(n.version===null)return t("Chrome shim can not determine version, not shimming."),s;t("adapter.js shimming chrome."),s.browserShim=Mf,fa(i,n),da(i),$d(i,n),Yd(i),Bl(i,n),jd(i,n),Qd(i,n),Zd(i),Kd(i,n),e0(i,n),la(i),Vl(i),Gl(i),ha(i,n),ua(i,n),Hl(i,n);break;case"firefox":if(!Ef||!zl||!e.shimFirefox)return t("Firefox shim is not included in this adapter release."),s;t("adapter.js shimming firefox."),s.browserShim=Ef,fa(i,n),da(i),t0(i,n),zl(i,n),i0(i,n),n0(i),o0(i),s0(i),r0(i),a0(i),c0(i,n),l0(i,n),h0(i,n),u0(i,n),la(i),Gl(i),ha(i,n),ua(i,n);break;case"safari":if(!Tf||!e.shimSafari)return t("Safari shim is not included in this adapter release."),s;t("adapter.js shimming safari."),s.browserShim=Tf,fa(i,n),da(i),g0(i),v0(i),p0(i),f0(i),d0(i),_0(i),m0(i),y0(i),la(i),Vl(i),ha(i,n),ua(i,n),Hl(i,n);break;default:t("Unsupported browser!");break}return s}const wf=S1({window:typeof window>"u"?void 0:window});function vs(i,e,t,n){Object.defineProperty(i,e,{get:t,set:n,enumerable:!0,configurable:!0})}class S0{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=e=>{const t=[],n=e.byteLength,s=Math.ceil(n/this.chunkedMTU);let r=0,o=0;for(;o<n;){const a=Math.min(n,o+this.chunkedMTU),c=e.slice(o,a),l={__peerData:this._dataCount,n:r,data:c,total:s};t.push(l),o=a,r++}return this._dataCount++,t}}}function M1(i){let e=0;for(const s of i)e+=s.byteLength;const t=new Uint8Array(e);let n=0;for(const s of i)t.set(s,n),n+=s.byteLength;return t}const Nc=wf.default||wf,Fr=new class{isWebRTCSupported(){return typeof RTCPeerConnection<"u"}isBrowserSupported(){const i=this.getBrowser(),e=this.getVersion();return this.supportedBrowsers.includes(i)?i==="chrome"?e>=this.minChromeVersion:i==="firefox"?e>=this.minFirefoxVersion:i==="safari"?!this.isIOS&&e>=this.minSafariVersion:!1:!1}getBrowser(){return Nc.browserDetails.browser}getVersion(){return Nc.browserDetails.version||0}isUnifiedPlanSupported(){const i=this.getBrowser(),e=Nc.browserDetails.version||0;if(i==="chrome"&&e<this.minChromeVersion)return!1;if(i==="firefox"&&e>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let t,n=!1;try{t=new RTCPeerConnection,t.addTransceiver("audio"),n=!0}catch{}finally{t&&t.close()}return n}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator<"u"?["iPad","iPhone","iPod"].includes(navigator.platform):!1,this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},E1=i=>!i||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(i),M0=()=>Math.random().toString(36).slice(2),Af={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"};class T1 extends S0{noop(){}blobToArrayBuffer(e,t){const n=new FileReader;return n.onload=function(s){s.target&&t(s.target.result)},n.readAsArrayBuffer(e),n}binaryStringToArrayBuffer(e){const t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n)&255;return t.buffer}isSecure(){return location.protocol==="https:"}constructor(...e){super(...e),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=Af,this.browser=Fr.getBrowser(),this.browserVersion=Fr.getVersion(),this.pack=Hd,this.unpack=Gd,this.supports=(function(){const t={browser:Fr.isBrowserSupported(),webRTC:Fr.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!t.webRTC)return t;let n;try{n=new RTCPeerConnection(Af),t.audioVideo=!0;let s;try{s=n.createDataChannel("_PEERJSTEST",{ordered:!0}),t.data=!0,t.reliable=!!s.ordered;try{s.binaryType="blob",t.binaryBlob=!Fr.isIOS}catch{}}catch{}finally{s&&s.close()}}catch{}finally{n&&n.close()}return t})(),this.validateId=E1,this.randomToken=M0}}const gn=new T1,C1="PeerJS: ";class w1{get logLevel(){return this._logLevel}set logLevel(e){this._logLevel=e}log(...e){this._logLevel>=3&&this._print(3,...e)}warn(...e){this._logLevel>=2&&this._print(2,...e)}error(...e){this._logLevel>=1&&this._print(1,...e)}setLogFunction(e){this._print=e}_print(e,...t){const n=[C1,...t];for(const s in n)n[s]instanceof Error&&(n[s]="("+n[s].name+") "+n[s].message);e>=3?console.log(...n):e>=2?console.warn("WARNING",...n):e>=1&&console.error("ERROR",...n)}constructor(){this._logLevel=0}}var Ce=new w1,Dh={},A1=Object.prototype.hasOwnProperty,dn="~";function mo(){}Object.create&&(mo.prototype=Object.create(null),new mo().__proto__||(dn=!1));function R1(i,e,t){this.fn=i,this.context=e,this.once=t||!1}function E0(i,e,t,n,s){if(typeof t!="function")throw new TypeError("The listener must be a function");var r=new R1(t,n||i,s),o=dn?dn+e:e;return i._events[o]?i._events[o].fn?i._events[o]=[i._events[o],r]:i._events[o].push(r):(i._events[o]=r,i._eventsCount++),i}function pa(i,e){--i._eventsCount===0?i._events=new mo:delete i._events[e]}function sn(){this._events=new mo,this._eventsCount=0}sn.prototype.eventNames=function(){var e=[],t,n;if(this._eventsCount===0)return e;for(n in t=this._events)A1.call(t,n)&&e.push(dn?n.slice(1):n);return Object.getOwnPropertySymbols?e.concat(Object.getOwnPropertySymbols(t)):e};sn.prototype.listeners=function(e){var t=dn?dn+e:e,n=this._events[t];if(!n)return[];if(n.fn)return[n.fn];for(var s=0,r=n.length,o=new Array(r);s<r;s++)o[s]=n[s].fn;return o};sn.prototype.listenerCount=function(e){var t=dn?dn+e:e,n=this._events[t];return n?n.fn?1:n.length:0};sn.prototype.emit=function(e,t,n,s,r,o){var a=dn?dn+e:e;if(!this._events[a])return!1;var c=this._events[a],l=arguments.length,h,u;if(c.fn){switch(c.once&&this.removeListener(e,c.fn,void 0,!0),l){case 1:return c.fn.call(c.context),!0;case 2:return c.fn.call(c.context,t),!0;case 3:return c.fn.call(c.context,t,n),!0;case 4:return c.fn.call(c.context,t,n,s),!0;case 5:return c.fn.call(c.context,t,n,s,r),!0;case 6:return c.fn.call(c.context,t,n,s,r,o),!0}for(u=1,h=new Array(l-1);u<l;u++)h[u-1]=arguments[u];c.fn.apply(c.context,h)}else{var f=c.length,d;for(u=0;u<f;u++)switch(c[u].once&&this.removeListener(e,c[u].fn,void 0,!0),l){case 1:c[u].fn.call(c[u].context);break;case 2:c[u].fn.call(c[u].context,t);break;case 3:c[u].fn.call(c[u].context,t,n);break;case 4:c[u].fn.call(c[u].context,t,n,s);break;default:if(!h)for(d=1,h=new Array(l-1);d<l;d++)h[d-1]=arguments[d];c[u].fn.apply(c[u].context,h)}}return!0};sn.prototype.on=function(e,t,n){return E0(this,e,t,n,!1)};sn.prototype.once=function(e,t,n){return E0(this,e,t,n,!0)};sn.prototype.removeListener=function(e,t,n,s){var r=dn?dn+e:e;if(!this._events[r])return this;if(!t)return pa(this,r),this;var o=this._events[r];if(o.fn)o.fn===t&&(!s||o.once)&&(!n||o.context===n)&&pa(this,r);else{for(var a=0,c=[],l=o.length;a<l;a++)(o[a].fn!==t||s&&!o[a].once||n&&o[a].context!==n)&&c.push(o[a]);c.length?this._events[r]=c.length===1?c[0]:c:pa(this,r)}return this};sn.prototype.removeAllListeners=function(e){var t;return e?(t=dn?dn+e:e,this._events[t]&&pa(this,t)):(this._events=new mo,this._eventsCount=0),this};sn.prototype.off=sn.prototype.removeListener;sn.prototype.addListener=sn.prototype.on;sn.prefixed=dn;sn.EventEmitter=sn;Dh=sn;var ys={};vs(ys,"ConnectionType",()=>Oi);vs(ys,"PeerErrorType",()=>Nt);vs(ys,"BaseConnectionErrorType",()=>Wl);vs(ys,"DataConnectionErrorType",()=>Lh);vs(ys,"SerializationType",()=>Fa);vs(ys,"SocketEventType",()=>Ui);vs(ys,"ServerMessageType",()=>Kt);var Oi=(function(i){return i.Data="data",i.Media="media",i})({}),Nt=(function(i){return i.BrowserIncompatible="browser-incompatible",i.Disconnected="disconnected",i.InvalidID="invalid-id",i.InvalidKey="invalid-key",i.Network="network",i.PeerUnavailable="peer-unavailable",i.SslUnavailable="ssl-unavailable",i.ServerError="server-error",i.SocketError="socket-error",i.SocketClosed="socket-closed",i.UnavailableID="unavailable-id",i.WebRTC="webrtc",i})({}),Wl=(function(i){return i.NegotiationFailed="negotiation-failed",i.ConnectionClosed="connection-closed",i})({}),Lh=(function(i){return i.NotOpenYet="not-open-yet",i.MessageToBig="message-too-big",i})({}),Fa=(function(i){return i.Binary="binary",i.BinaryUTF8="binary-utf8",i.JSON="json",i.None="raw",i})({}),Ui=(function(i){return i.Message="message",i.Disconnected="disconnected",i.Error="error",i.Close="close",i})({}),Kt=(function(i){return i.Heartbeat="HEARTBEAT",i.Candidate="CANDIDATE",i.Offer="OFFER",i.Answer="ANSWER",i.Open="OPEN",i.Error="ERROR",i.IdTaken="ID-TAKEN",i.InvalidKey="INVALID-KEY",i.Leave="LEAVE",i.Expire="EXPIRE",i})({});const T0="1.5.5";class P1 extends Dh.EventEmitter{constructor(e,t,n,s,r,o=5e3){super(),this.pingInterval=o,this._disconnected=!0,this._messagesQueue=[];const a=e?"wss://":"ws://";this._baseUrl=a+t+":"+n+s+"peerjs?key="+r}start(e,t){this._id=e;const n=`${this._baseUrl}&id=${e}&token=${t}`;this._socket||!this._disconnected||(this._socket=new WebSocket(n+"&version="+T0),this._disconnected=!1,this._socket.onmessage=s=>{let r;try{r=JSON.parse(s.data),Ce.log("Server message received:",r)}catch{Ce.log("Invalid server message",s.data);return}this.emit(Ui.Message,r)},this._socket.onclose=s=>{this._disconnected||(Ce.log("Socket closed.",s),this._cleanup(),this._disconnected=!0,this.emit(Ui.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),Ce.log("Socket open"),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){Ce.log("Cannot send heartbeat, because socket closed");return}const e=JSON.stringify({type:Kt.Heartbeat});this._socket.send(e),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){const e=[...this._messagesQueue];this._messagesQueue=[];for(const t of e)this.send(t)}send(e){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(e);return}if(!e.type){this.emit(Ui.Error,"Invalid message");return}if(!this._wsOpen())return;const t=JSON.stringify(e);this._socket.send(t)}close(){this._disconnected||(this._cleanup(),this._disconnected=!0)}_cleanup(){this._socket&&(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0),clearTimeout(this._wsPingTimer)}}class C0{constructor(e){this.connection=e}startConnection(e){const t=this._startPeerConnection();if(this.connection.peerConnection=t,this.connection.type===Oi.Media&&e._stream&&this._addTracksToConnection(e._stream,t),e.originator){const n=this.connection,s={ordered:!!e.reliable},r=t.createDataChannel(n.label,s);n._initializeDataChannel(r),this._makeOffer()}else this.handleSDP("OFFER",e.sdp)}_startPeerConnection(){Ce.log("Creating RTCPeerConnection.");const e=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(e),e}_setupListeners(e){const t=this.connection.peer,n=this.connection.connectionId,s=this.connection.type,r=this.connection.provider;Ce.log("Listening for ICE candidates."),e.onicecandidate=o=>{!o.candidate||!o.candidate.candidate||(Ce.log(`Received ICE candidates for ${t}:`,o.candidate),r.socket.send({type:Kt.Candidate,payload:{candidate:o.candidate,type:s,connectionId:n},dst:t}))},e.oniceconnectionstatechange=()=>{switch(e.iceConnectionState){case"failed":Ce.log("iceConnectionState is failed, closing connections to "+t),this.connection.emitError(Wl.NegotiationFailed,"Negotiation of connection to "+t+" failed."),this.connection.close();break;case"closed":Ce.log("iceConnectionState is closed, closing connections to "+t),this.connection.emitError(Wl.ConnectionClosed,"Connection to "+t+" closed."),this.connection.close();break;case"disconnected":Ce.log("iceConnectionState changed to disconnected on the connection with "+t);break;case"completed":e.onicecandidate=()=>{};break}this.connection.emit("iceStateChanged",e.iceConnectionState)},Ce.log("Listening for data channel"),e.ondatachannel=o=>{Ce.log("Received data channel");const a=o.channel;r.getConnection(t,n)._initializeDataChannel(a)},Ce.log("Listening for remote stream"),e.ontrack=o=>{Ce.log("Received remote stream");const a=o.streams[0],c=r.getConnection(t,n);if(c.type===Oi.Media){const l=c;this._addStreamToMediaConnection(a,l)}}}cleanup(){Ce.log("Cleaning up PeerConnection to "+this.connection.peer);const e=this.connection.peerConnection;if(!e)return;this.connection.peerConnection=null,e.onicecandidate=e.oniceconnectionstatechange=e.ondatachannel=e.ontrack=()=>{};const t=e.signalingState!=="closed";let n=!1;const s=this.connection.dataChannel;s&&(n=!!s.readyState&&s.readyState!=="closed"),(t||n)&&e.close()}async _makeOffer(){const e=this.connection.peerConnection,t=this.connection.provider;try{const n=await e.createOffer(this.connection.options.constraints);Ce.log("Created offer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await e.setLocalDescription(n),Ce.log("Set localDescription:",n,`for:${this.connection.peer}`);let s={sdp:n,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===Oi.Data){const r=this.connection;s={...s,label:r.label,reliable:r.reliable,serialization:r.serialization}}t.socket.send({type:Kt.Offer,payload:s,dst:this.connection.peer})}catch(s){s!="OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer"&&(t.emitError(Nt.WebRTC,s),Ce.log("Failed to setLocalDescription, ",s))}}catch(n){t.emitError(Nt.WebRTC,n),Ce.log("Failed to createOffer, ",n)}}async _makeAnswer(){const e=this.connection.peerConnection,t=this.connection.provider;try{const n=await e.createAnswer();Ce.log("Created answer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await e.setLocalDescription(n),Ce.log("Set localDescription:",n,`for:${this.connection.peer}`),t.socket.send({type:Kt.Answer,payload:{sdp:n,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(s){t.emitError(Nt.WebRTC,s),Ce.log("Failed to setLocalDescription, ",s)}}catch(n){t.emitError(Nt.WebRTC,n),Ce.log("Failed to create answer, ",n)}}async handleSDP(e,t){t=new RTCSessionDescription(t);const n=this.connection.peerConnection,s=this.connection.provider;Ce.log("Setting remote description",t);const r=this;try{await n.setRemoteDescription(t),Ce.log(`Set remoteDescription:${e} for:${this.connection.peer}`),e==="OFFER"&&await r._makeAnswer()}catch(o){s.emitError(Nt.WebRTC,o),Ce.log("Failed to setRemoteDescription, ",o)}}async handleCandidate(e){Ce.log("handleCandidate:",e);try{await this.connection.peerConnection.addIceCandidate(e),Ce.log(`Added ICE candidate for:${this.connection.peer}`)}catch(t){this.connection.provider.emitError(Nt.WebRTC,t),Ce.log("Failed to handleCandidate, ",t)}}_addTracksToConnection(e,t){if(Ce.log(`add tracks from stream ${e.id} to peer connection`),!t.addTrack)return Ce.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");e.getTracks().forEach(n=>{t.addTrack(n,e)})}_addStreamToMediaConnection(e,t){Ce.log(`add stream ${e.id} to media connection ${t.connectionId}`),t.addStream(e)}}class w0 extends Dh.EventEmitter{emitError(e,t){Ce.error("Error:",t),this.emit("error",new D1(`${e}`,t))}}class D1 extends Error{constructor(e,t){typeof t=="string"?super(t):(super(),Object.assign(this,t)),this.type=e}}class A0 extends w0{get open(){return this._open}constructor(e,t,n){super(),this.peer=e,this.provider=t,this.options=n,this._open=!1,this.metadata=n.metadata}}class Sa extends A0{static#e=this.ID_PREFIX="mc_";get type(){return Oi.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(e,t,n){super(e,t,n),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||Sa.ID_PREFIX+gn.randomToken(),this._negotiator=new C0(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{Ce.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{Ce.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(e){Ce.log("Receiving stream",e),this._remoteStream=e,super.emit("stream",e)}handleMessage(e){const t=e.type,n=e.payload;switch(e.type){case Kt.Answer:this._negotiator.handleSDP(t,n.sdp),this._open=!0;break;case Kt.Candidate:this._negotiator.handleCandidate(n.candidate);break;default:Ce.warn(`Unrecognized message type:${t} from peer:${this.peer}`);break}}answer(e,t={}){if(this._localStream){Ce.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}this._localStream=e,t&&t.sdpTransform&&(this.options.sdpTransform=t.sdpTransform),this._negotiator.startConnection({...this.options._payload,_stream:e});const n=this.provider._getMessages(this.connectionId);for(const s of n)this.handleMessage(s);this._open=!0}close(){this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this._localStream=null,this._remoteStream=null,this.provider&&(this.provider._removeConnection(this),this.provider=null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit("close"))}}class L1{constructor(e){this._options=e}_buildRequest(e){const t=this._options.secure?"https":"http",{host:n,port:s,path:r,key:o}=this._options,a=new URL(`${t}://${n}:${s}${r}${o}/${e}`);return a.searchParams.set("ts",`${Date.now()}${Math.random()}`),a.searchParams.set("version",T0),fetch(a.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{const e=await this._buildRequest("id");if(e.status!==200)throw new Error(`Error. Status:${e.status}`);return e.text()}catch(e){Ce.error("Error retrieving ID",e);let t="";throw this._options.path==="/"&&this._options.host!==gn.CLOUD_HOST&&(t=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),new Error("Could not get an ID from the server."+t)}}async listAllPeers(){try{const e=await this._buildRequest("peers");if(e.status!==200){if(e.status===401){let t="";throw this._options.host===gn.CLOUD_HOST?t="It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.":t="You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",new Error("It doesn't look like you have permission to list peers IDs. "+t)}throw new Error(`Error. Status:${e.status}`)}return e.json()}catch(e){throw Ce.error("Error retrieving list peers",e),new Error("Could not get list peers from the server."+e)}}}class Ma extends A0{static#e=this.ID_PREFIX="dc_";static#t=this.MAX_BUFFERED_AMOUNT=8388608;get type(){return Oi.Data}constructor(e,t,n){super(e,t,n),this.connectionId=this.options.connectionId||Ma.ID_PREFIX+M0(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new C0(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{Ce.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=t=>{Ce.log(`DC#${this.connectionId} dc onmessage:`,t.data)},this.dataChannel.onclose=()=>{Ce.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this.provider&&(this.provider._removeConnection(this),this.provider=null),this.dataChannel&&(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null),this.open&&(this._open=!1,super.emit("close"))}send(e,t=!1){if(!this.open){this.emitError(Lh.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(e,t)}async handleMessage(e){const t=e.payload;switch(e.type){case Kt.Answer:await this._negotiator.handleSDP(e.type,t.sdp);break;case Kt.Candidate:await this._negotiator.handleCandidate(t.candidate);break;default:Ce.warn("Unrecognized message type:",e.type,"from peer:",this.peer);break}}}class Ih extends Ma{get bufferSize(){return this._bufferSize}_initializeDataChannel(e){super._initializeDataChannel(e),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",t=>this._handleDataMessage(t))}_bufferedSend(e){(this._buffering||!this._trySend(e))&&(this._buffer.push(e),this._bufferSize=this._buffer.length)}_trySend(e){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>Ma.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(e)}catch(t){return Ce.error(`DC#:${this.connectionId} Error when sending:`,t),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;const e=this._buffer[0];this._trySend(e)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...e){super(...e),this._buffer=[],this._bufferSize=0,this._buffering=!1}}class Fc extends Ih{close(e){super.close(e),this._chunkedData={}}constructor(e,t,n){super(e,t,n),this.chunker=new S0,this.serialization=Fa.Binary,this._chunkedData={}}_handleDataMessage({data:e}){const t=Gd(e),n=t.__peerData;if(n){if(n.type==="close"){this.close();return}this._handleChunk(t);return}this.emit("data",t)}_handleChunk(e){const t=e.__peerData,n=this._chunkedData[t]||{data:[],count:0,total:e.total};if(n.data[e.n]=new Uint8Array(e.data),n.count++,this._chunkedData[t]=n,n.total===n.count){delete this._chunkedData[t];const s=M1(n.data);this._handleDataMessage({data:s})}}_send(e,t){const n=Hd(e);if(n instanceof Promise)return this._send_blob(n);if(!t&&n.byteLength>this.chunker.chunkedMTU){this._sendChunks(n);return}this._bufferedSend(n)}async _send_blob(e){const t=await e;if(t.byteLength>this.chunker.chunkedMTU){this._sendChunks(t);return}this._bufferedSend(t)}_sendChunks(e){const t=this.chunker.chunk(e);Ce.log(`DC#${this.connectionId} Try to send ${t.length} chunks...`);for(const n of t)this.send(n,!0)}}class I1 extends Ih{_handleDataMessage({data:e}){super.emit("data",e)}_send(e,t){this._bufferedSend(e)}constructor(...e){super(...e),this.serialization=Fa.None}}class U1 extends Ih{_handleDataMessage({data:e}){const t=this.parse(this.decoder.decode(e)),n=t.__peerData;if(n&&n.type==="close"){this.close();return}this.emit("data",t)}_send(e,t){const n=this.encoder.encode(this.stringify(e));if(n.byteLength>=gn.chunkedMTU){this.emitError(Lh.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend(n)}constructor(...e){super(...e),this.serialization=Fa.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}}class Uh extends w0{static#e=this.DEFAULT_KEY="peerjs";get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){const e=Object.create(null);for(const[t,n]of this._connections)e[t]=n;return e}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(e,t){super(),this._serializers={raw:I1,json:U1,binary:Fc,"binary-utf8":Fc,default:Fc},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let n;if(e&&e.constructor==Object?t=e:e&&(n=e.toString()),t={debug:0,host:gn.CLOUD_HOST,port:gn.CLOUD_PORT,path:"/",key:Uh.DEFAULT_KEY,token:gn.randomToken(),config:gn.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{},...t},this._options=t,this._serializers={...this._serializers,...this.options.serializers},this._options.host==="/"&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!=="/"&&(this._options.path="/"+this._options.path),this._options.path[this._options.path.length-1]!=="/"&&(this._options.path+="/")),this._options.secure===void 0&&this._options.host!==gn.CLOUD_HOST?this._options.secure=gn.isSecure():this._options.host==gn.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&Ce.setLogFunction(this._options.logFunction),Ce.logLevel=this._options.debug||0,this._api=new L1(t),this._socket=this._createServerConnection(),!gn.supports.audioVideo&&!gn.supports.data){this._delayedAbort(Nt.BrowserIncompatible,"The current browser does not support WebRTC");return}if(n&&!gn.validateId(n)){this._delayedAbort(Nt.InvalidID,`ID "${n}" is invalid`);return}n?this._initialize(n):this._api.retrieveId().then(s=>this._initialize(s)).catch(s=>this._abort(Nt.ServerError,s))}_createServerConnection(){const e=new P1(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return e.on(Ui.Message,t=>{this._handleMessage(t)}),e.on(Ui.Error,t=>{this._abort(Nt.SocketError,t)}),e.on(Ui.Disconnected,()=>{this.disconnected||(this.emitError(Nt.Network,"Lost connection to server."),this.disconnect())}),e.on(Ui.Close,()=>{this.disconnected||this._abort(Nt.SocketClosed,"Underlying socket is already closed.")}),e}_initialize(e){this._id=e,this.socket.start(e,this._options.token)}_handleMessage(e){const t=e.type,n=e.payload,s=e.src;switch(t){case Kt.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case Kt.Error:this._abort(Nt.ServerError,n.msg);break;case Kt.IdTaken:this._abort(Nt.UnavailableID,`ID "${this.id}" is taken`);break;case Kt.InvalidKey:this._abort(Nt.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case Kt.Leave:Ce.log(`Received leave message from ${s}`),this._cleanupPeer(s),this._connections.delete(s);break;case Kt.Expire:this.emitError(Nt.PeerUnavailable,`Could not connect to peer ${s}`);break;case Kt.Offer:{const r=n.connectionId;let o=this.getConnection(s,r);if(o&&(o.close(),Ce.warn(`Offer received for existing Connection ID:${r}`)),n.type===Oi.Media){const c=new Sa(s,this,{connectionId:r,_payload:n,metadata:n.metadata});o=c,this._addConnection(s,o),this.emit("call",c)}else if(n.type===Oi.Data){const c=new this._serializers[n.serialization](s,this,{connectionId:r,_payload:n,metadata:n.metadata,label:n.label,serialization:n.serialization,reliable:n.reliable});o=c,this._addConnection(s,o),this.emit("connection",c)}else{Ce.warn(`Received malformed connection type:${n.type}`);return}const a=this._getMessages(r);for(const c of a)o.handleMessage(c);break}default:{if(!n){Ce.warn(`You received a malformed message from ${s} of type ${t}`);return}const r=n.connectionId,o=this.getConnection(s,r);o&&o.peerConnection?o.handleMessage(e):r?this._storeMessage(r,e):Ce.warn("You received an unrecognized message:",e);break}}}_storeMessage(e,t){this._lostMessages.has(e)||this._lostMessages.set(e,[]),this._lostMessages.get(e).push(t)}_getMessages(e){const t=this._lostMessages.get(e);return t?(this._lostMessages.delete(e),t):[]}connect(e,t={}){if(t={serialization:"default",...t},this.disconnected){Ce.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError(Nt.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}const n=new this._serializers[t.serialization](e,this,t);return this._addConnection(e,n),n}call(e,t,n={}){if(this.disconnected){Ce.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError(Nt.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!t){Ce.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}const s=new Sa(e,this,{...n,_stream:t});return this._addConnection(e,s),s}_addConnection(e,t){Ce.log(`add connection ${t.type}:${t.connectionId} to peerId:${e}`),this._connections.has(e)||this._connections.set(e,[]),this._connections.get(e).push(t)}_removeConnection(e){const t=this._connections.get(e.peer);if(t){const n=t.indexOf(e);n!==-1&&t.splice(n,1)}this._lostMessages.delete(e.connectionId)}getConnection(e,t){const n=this._connections.get(e);if(!n)return null;for(const s of n)if(s.connectionId===t)return s;return null}_delayedAbort(e,t){setTimeout(()=>{this._abort(e,t)},0)}_abort(e,t){Ce.error("Aborting!"),this.emitError(e,t),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||(Ce.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close"))}_cleanup(){for(const e of this._connections.keys())this._cleanupPeer(e),this._connections.delete(e);this.socket.removeAllListeners()}_cleanupPeer(e){const t=this._connections.get(e);if(t)for(const n of t)n.close()}disconnect(){if(this.disconnected)return;const e=this.id;Ce.log(`Disconnect peer with ID:${e}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=e,this._id=null,this.emit("disconnected",e)}reconnect(){if(this.disconnected&&!this.destroyed)Ce.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else{if(this.destroyed)throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");if(!this.disconnected&&!this.open)Ce.error("In a hurry? We're still trying to make the initial connection!");else throw new Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}}listAllPeers(e=t=>{}){this._api.listAllPeers().then(t=>e(t)).catch(t=>this._abort(Nt.ServerError,t))}}var N1=Uh;const Yo=2,F1=18,Xl=140,ql=40,Nh=["lobby","countdown","playing","ended"],Ea=Number.isFinite,$l=i=>i!==null&&typeof i=="object"&&!Array.isArray(i),Yl=["w","s","a","d","sprint","crouch","jump","fire","aim","reload"],Rf=i=>Math.round(i*1e4)/1e4;function Pf(i){let e=0;return Yl.forEach((t,n)=>{i[t]&&(e|=1<<n)}),[i.seq,e,Math.round(i.yaw*1e4),Math.round(i.pitch*1e4),i.slot|0,Math.round((i.viewTime||0)*1e3)]}function O1(i){if(!Array.isArray(i)||i.length!==6||!i.every(c=>Number.isInteger(c)))return null;const[e,t,n,s,r,o]=i;if(e<=0||t<0||t>=1<<Yl.length||r<0||r>=Rd||Math.abs(n)>1e6||Math.abs(s)>15708)return null;const a={seq:e,yaw:n/1e4,pitch:s/1e4,slot:r,viewTime:o/1e3};return Yl.forEach((c,l)=>{a[c]=!!(t&1<<l)}),a}const Fh=["id","name","bot","color","x","y","z","vx","vy","vz","yaw","pitch","ground","height","crouched","slide","slideCd","crouchHeld","sprinting","aiming","jumpBuffer","recoil","recoilYaw","hp","armor","weapon","ammo","reserve","reload","cooldown","swap","bloom","shots","fireHeld","seed","kills","deaths","score","streak","protect","respawn","ack","ping","connected"],R0=new Set(["bot","ground","crouched","crouchHeld","sprinting","aiming","fireHeld","connected"]),jo=i=>typeof i=="number"&&!Number.isInteger(i)?Math.round(i*1e3)/1e3:i;function k1(i,e=null){return{type:"s",sid:i.sid,t:jo(i.t),ph:Nh.indexOf(i.phase),tm:jo(i.timer),cd:jo(i.countdown),r:i.round,lim:i.limit,pk:i.pickups||0,p:i.players.map(t=>Fh.map(n=>R0.has(n)?t[n]?1:0:t.id===e||Array.isArray(t[n])?t[n]:jo(t[n])))}}function B1(i){return{sid:i.sid,t:i.t,phase:Nh[i.ph],timer:i.tm,countdown:i.cd,round:i.r,limit:i.lim,pickups:i.pk,players:i.p.map(e=>{const t={};return Fh.forEach((n,s)=>{t[n]=R0.has(n)?e[s]===1:e[s]}),t})}}function z1(i){if(!$l(i)||typeof i.type!="string")return null;switch(i.type){case"c":{if(!Array.isArray(i.c)||i.c.length===0||i.c.length>ql)return null;const e=[];for(const t of i.c){const n=O1(t);if(!n)return null;e.push(n)}return{type:"c",cmds:e}}case"chat":return typeof i.text=="string"&&i.text.length<=Xl*2?{type:"chat",text:i.text.trim().slice(0,Xl)}:null;case"ping":return Ea(i.at)?{type:"ping",at:i.at}:null;case"pong":return Ea(i.at)?{type:"pong",at:i.at}:null;case"ready":return typeof i.on=="boolean"?{type:"ready",on:i.on}:null;case"bye":return{type:"bye"};default:return null}}function V1(i){if(!$l(i)||typeof i.type!="string")return null;switch(i.type){case"s":return typeof i.sid!="string"||!Ea(i.t)||!Number.isInteger(i.ph)||!Nh[i.ph]||!Array.isArray(i.p)||i.p.length>12||!i.p.every(e=>Array.isArray(e)&&e.length===Fh.length&&typeof e[0]=="string"&&typeof e[1]=="string")?null:B1(i);case"ev":return typeof i.sid!="string"||!Array.isArray(i.list)||i.list.length>400||!i.list.every(e=>$l(e)&&typeof e.type=="string"&&Number.isInteger(e.eventId))?null:{type:"ev",sid:i.sid,list:i.list};case"welcome":return typeof i.id=="string"&&Number.isInteger(i.v)?i:null;case"chat":return typeof i.name=="string"&&typeof i.text=="string"&&i.text.length<=Xl?i:null;case"ping":case"pong":return Ea(i.at)?i:null;case"ready":return Array.isArray(i.ids)&&i.ids.length<=12&&i.ids.every(e=>typeof e=="string")?{type:"ready",ids:i.ids}:null;case"reject":case"bye":return{type:i.type,message:typeof i.message=="string"?i.message.slice(0,120):""};default:return null}}function Df(i){return String(i??"").replace(/[\u0000-\u001f<>]/g,"").trim().slice(0,F1)||"Operative"}class Zo{constructor(e,t=e){this.rate=e,this.burst=t,this.tokens=t,this.last=null}allow(e,t=1){return this.last!==null&&(this.tokens=Math.min(this.burst,this.tokens+(e-this.last)/1e3*this.rate)),this.last=e,this.tokens<t?!1:(this.tokens-=t,!0)}}const G1=12,H1=3,W1=.1;Pd.map(i=>Rb(i[0],i[1],i[2]));const P0={},rt={IDLE:"IDLE",CONNECTING:"CONNECTING",CONNECTED:"CONNECTED",RECONNECTING:"RECONNECTING",DISCONNECTED:"DISCONNECTED",ERROR:"ERROR"},Lf="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",If="ob3d-",X1=7,q1=1e3,Uf=6e3,Nf=15e3,$1=18e3,Ff=32*1024,Y1=25,Wn=()=>performance.now(),j1=()=>"p"+[...crypto.getRandomValues(new Uint8Array(9))].map(e=>e.toString(36).padStart(2,"0")).join("").slice(0,14);async function Z1(){const i=P0?.VITE_ICE_CONFIG_URL;if(i)try{const e=new AbortController,t=setTimeout(()=>e.abort(),4e3),n=await fetch(i,{signal:e.signal,credentials:"same-origin"});clearTimeout(t);const s=await n.json();return Array.isArray(s.iceServers)?s.iceServers:void 0}catch{return}}function K1(i){const e=P0||{},t={debug:0};return i&&(t.config={iceServers:i}),e.VITE_PEER_HOST&&Object.assign(t,{host:e.VITE_PEER_HOST,port:Number(e.VITE_PEER_PORT)||443,path:e.VITE_PEER_PATH||"/",secure:e.VITE_PEER_SECURE!=="false"}),t}class Of{constructor(e,t){this.conn=e,this.metrics=t,this.state=null,this.onmessage=null,this.lastSeen=Wn()}attachStateChannel(){const e=this.conn.peerConnection;if(!(this.state||!e?.createDataChannel))try{const t=e.createDataChannel("ob-state",{negotiated:!0,id:X1,ordered:!1,maxRetransmits:0});t.onmessage=n=>{if(typeof n.data!="string"||n.data.length>65536){this.onmessage?.(null);return}this.metrics.bytesIn+=n.data.length;let s;try{s=JSON.parse(n.data)}catch{this.onmessage?.(null);return}this.onmessage?.(s)},this.state=t}catch{this.state=null}}get stateOpen(){return this.state?.readyState==="open"}get open(){return!!this.conn.open}sendReliable(e){if(!this.conn.open)return!1;try{return this.conn.send(e),!0}catch{return!1}}sendState(e){const t=JSON.stringify(e);if(this.lastSize=t.length,this.stateOpen&&t.length<6e4){if(this.state.bufferedAmount>Ff)return this.metrics.dropped++,!1;try{return this.state.send(t),this.metrics.bytesOut+=t.length,!0}catch{}}const n=this.conn.dataChannel;return n&&n.bufferedAmount>Ff?(this.metrics.dropped++,!1):(this.metrics.bytesOut+=t.length,this.sendReliable(e))}close(){try{this.state?.close()}catch{}try{this.conn.close()}catch{}}}class J1{constructor({onState:e,onEvents:t,onStatus:n,onChat:s,onConnection:r,onReady:o}){this.onState=e,this.onEvents=t,this.onStatus=n,this.onChat=s,this.onConnection=r||(()=>{}),this.onReady=o||(()=>{}),this.ready=new Set,this.peer=null,this.members=new Map,this.link=null,this.authority=null,this.id="local",this.code="",this.isHost=!1,this.ping=0,this.session=0,this.conn=rt.IDLE,this.latestState=null,this.metrics={bytesOut:0,bytesIn:0,snapshotBytes:0,snapshots:0,dropped:0,rejected:0,tickMs:0,tickMaxMs:0,stateChannel:!1},this.timers=[]}status(e){this.onStatus(e)}setConn(e,t=""){this.conn===e&&this.connReason===t||(this.conn=e,this.connReason=t,this.onConnection(e,t))}every(e,t){const n=setInterval(t,e);return this.timers.push(n),n}after(e,t){const n=setTimeout(t,e);return this.timers.push(n),n}cleanup(e=rt.IDLE,t=""){this.session++;for(const r of this.timers)clearInterval(r),clearTimeout(r);if(this.timers=[],this.watchdog=null,this.isHost)for(const r of this.members.values())r.lost||r.link?.sendReliable({type:"bye",message:"Host closed the room."}),clearTimeout(r.grace);else this.link&&e===rt.IDLE&&this.link.sendReliable({type:"bye"});const n=[...this.members.values()].map(r=>r.link).concat(this.link?[this.link]:[]),s=this.peer;setTimeout(()=>{for(const r of n)r?.close();try{s?.destroy()}catch{}},n.length?150:0),this.peer=null,this.link=null,this.members.clear(),this.authority?.terminate(),this.authority=null,this.isHost=!1,this.code="",this.latestState=null,this.byeReceived=!1,this.ping=0,this.ready.clear(),this.setConn(e,t)}createAuthority(){this.authority=new Worker(new URL(""+new URL("host.worker-GqAVzNz5.js",import.meta.url).href,import.meta.url),{type:"module"});const e=this.session;this.authority.onmessage=({data:t})=>{if(e!==this.session)return;if(t.kind==="stats"){this.metrics.tickMs=t.tickMs,this.metrics.tickMaxMs=t.tickMaxMs;return}const n=t.snap;if(this.latestState=n,this.onState(n),!!this.members.size){n.events.length&&this.broadcastReliable({type:"ev",sid:n.sid,list:n.events}),this.metrics.snapshots++;for(const[s,r]of this.members){if(!r.link?.open||r.lost)continue;const o=k1(n,s);r.link.sendState(o)&&(this.metrics.snapshotBytes=r.link.lastSize)}}},this.authority.onerror=()=>this.fail("Host simulation crashed. Please restart the room.")}command(e,t={}){this.authority?.postMessage({type:e,...t})}publish(){this.command("snapshot")}start(){this.isHost&&this.authority&&(this.ready.clear(),this.publishReady(),this.command("start"),this.publish())}publishReady(){this.onReady(this.ready),this.isHost&&this.broadcastReliable({type:"ready",ids:[...this.ready]})}setReady(e){this.isHost||this.link?.sendReliable({type:"ready",on:e})}returnToLobby(){this.isHost&&this.authority&&(this.command("lobby"),this.publish())}practice(e,t="medium"){this.cleanup(),this.id="local",this.isHost=!0,this.createAuthority(),this.command("add",{id:this.id,name:e});for(let n=0;n<5;n++)this.command("add",{id:"bot-"+n,name:["Viper","Rook","Ghost","Echo","Flint"][n],bot:!0,level:t});this.command("start"),this.publish(),this.setConn(rt.CONNECTED,"practice")}makeCode(){return[...crypto.getRandomValues(new Uint8Array(6))].map(t=>Lf[t%Lf.length]).join("")}async open(e,t,n){this.cleanup();const s=e?this.makeCode():String(t).trim().toUpperCase();if(!/^[A-Z2-9]{6}$/.test(s))throw this.setConn(rt.ERROR,"Enter the six-character room code."),new Error("Enter the six-character room code.");this.isHost=e,this.code=s,this.name=Df(n),this.id=j1();const r=this.session;this.setConn(rt.CONNECTING,e?"Creating room…":"Connecting…"),this.status(e?"Opening the room…":"Connecting…");const o=await Z1();if(r!==this.session)return;e&&this.createAuthority();const a=this.peer=new N1(e?If+this.code:void 0,K1(o));this.after($1,()=>{r===this.session&&this.conn===rt.CONNECTING&&this.fail("Connection timed out. Check the code or try another network.")}),a.on("open",()=>{if(r===this.session)if(e){if(this.conn!==rt.CONNECTING)return;this.command("add",{id:this.id,name:this.name}),this.publish(),this.setConn(rt.CONNECTED,"Room "+this.code+" ready"),this.status("Room open"),this.every(q1,()=>this.hostHeartbeat(r))}else this.conn===rt.CONNECTING&&this.connectToHost(r)}),a.on("connection",c=>{r===this.session&&e&&this.admit(c,r)}),a.on("error",c=>{if(r!==this.session)return;const l={"peer-unavailable":"Room not found. Check the code.","unavailable-id":"Code already in use. Host again.",network:"Signaling server unreachable.","server-error":"Room service error.","socket-error":"Room service connection failed.","socket-closed":"Room service connection closed.","browser-incompatible":"This browser does not support WebRTC.",webrtc:"Peer connection failed."}[c.type]||"Connection failed: "+c.type;if(this.conn!==rt.RECONNECTING){if(this.conn===rt.CONNECTING)return this.fail(l);if(["network","socket-error","socket-closed","server-error","disconnected"].includes(c.type)&&(this.members.size||this.link?.open)){this.status(l+" Existing players stay connected.");return}this.isHost&&c.type==="peer-unavailable"||(this.isHost||!this.link?.open)&&this.fail(l)}}),a.on("disconnected",()=>{r===this.session&&(this.status("Room service disconnected — reconnecting signaling…"),this.after(1e3,()=>{if(r===this.session&&this.peer&&!this.peer.destroyed)try{this.peer.reconnect()}catch{}}))})}fail(e){this.status(e),this.cleanup(rt.ERROR,e)}admit(e,t){const n=e.metadata||{},s=o=>{this.metrics.rejected++,e.on("open",()=>{try{e.send({type:"reject",message:o})}catch{}setTimeout(()=>e.close(),150)})};if(n.v!==Yo)return s("Game version mismatch — reload the page.");if(typeof n.token!="string"||!/^p[a-z0-9]{6,20}$/.test(n.token)||n.token===this.id)return s("Invalid join request.");if(!this.members.get(n.token)&&this.members.size+1>=G1)return s("Room is full (12/12).");e.on("open",()=>{if(t!==this.session){e.close();return}const o=new Of(e,this.metrics);o.attachStateChannel();const a=n.token,c=this.members.get(a)||{name:Df(n.name),strikes:0,limits:{c:new Zo(150,60),chat:new Zo(2,3),ready:new Zo(4,6),pong:new Zo(6,6)}};clearTimeout(c.grace);const l=c.link;c.link=o,c.lost=!1,c.leaving=!1,this.members.set(a,c),l?.close(),o.onmessage=h=>this.hostMessage(c,o,h),e.on("data",h=>this.hostMessage(c,o,h)),e.on("close",()=>this.memberLost(a,c,o,t)),e.on("error",()=>this.memberLost(a,c,o,t)),o.sendReliable({type:"welcome",id:a,v:Yo,code:this.code}),this.command("add",{id:a,name:c.name}),this.publish(),this.publishReady()})}hostMessage(e,t,n){if(e.link!==t)return;t.lastSeen=Wn();const s=z1(n);if(!s)return this.strike(e);const r=Wn(),o=[...this.members].find(([,a])=>a===e)?.[0];if(o)if(s.type==="c")e.limits.c.allow(r)?this.command("cmds",{id:o,cmds:s.cmds}):this.metrics.rejected++;else if(s.type==="pong"){if(!e.limits.pong.allow(r))return;const a=Math.max(0,r-s.at);e.rtt=e.rtt?e.rtt*.7+a*.3:a,this.command("rtt",{id:o,ms:e.rtt})}else if(s.type==="chat")e.limits.chat.allow(r)&&this.relayChat(o,s.text);else if(s.type==="ready"){if(!e.limits.ready.allow(r))return;s.on?this.ready.add(o):this.ready.delete(o),this.publishReady()}else s.type==="bye"&&(e.leaving=!0,t.close())}strike(e){this.metrics.rejected++,e.strikes++,e.strikes>Y1&&(e.link?.sendReliable({type:"reject",message:"Disconnected: protocol violation."}),e.leaving=!0,setTimeout(()=>e.link?.close(),100))}memberLost(e,t,n,s){if(s!==this.session||t.link!==n||t.lost)return;t.lost=!0,n.close(),this.ready.delete(e)&&this.publishReady();const r=()=>{s!==this.session||this.members.get(e)!==t||!t.lost||(this.members.delete(e),this.command("remove",{id:e}),this.publish())};if(t.leaving){r();return}this.command("dropped",{id:e}),this.publish(),t.grace=setTimeout(r,Nf)}hostHeartbeat(e){if(e!==this.session)return;const t=Wn();let n=!1;for(const[s,r]of this.members)if(!(!r.link||r.lost)){if(n||=r.link.stateOpen,t-r.link.lastSeen>Uf){this.memberLost(s,r,r.link,e);continue}r.link.sendReliable({type:"ping",at:t})}this.metrics.stateChannel=n}broadcastReliable(e){for(const t of this.members.values())t.link?.open&&!t.lost&&t.link.sendReliable(e)}relayChat(e,t){if(typeof t!="string")return;const n=this.latestState?.players.find(s=>s.id===e);n&&(t=t.trim().slice(0,140),t&&(this.onChat(n.name,t),this.broadcastReliable({type:"chat",name:n.name,text:t})))}connectToHost(e){if(e!==this.session||!this.peer||this.peer.destroyed)return;const t=this.peer.connect(If+this.code,{reliable:!0,serialization:"json",metadata:{name:this.name,token:this.id,v:Yo}}),n=new Of(t,this.metrics);let s=!1;t.on("open",()=>{if(e!==this.session||this.link&&this.link!==n&&this.link.open){t.close();return}n.attachStateChannel(),this.link=n,n.lastSeen=Wn()});const r=a=>{if(e!==this.session||this.link!==n)return;n.lastSeen=Wn();const c=V1(a);if(!c){this.metrics.rejected++;return}if(c.type==="welcome"){if(c.v!==Yo)return this.fail("Game version mismatch — reload the page.");s=!0,this.setConn(rt.CONNECTED,"Room "+this.code),this.status("Connected")}else c.type==="ping"?n.sendReliable({type:"pong",at:c.at}):c.type==="ev"?this.onEvents(c.list,c.sid):c.type==="chat"?this.onChat(c.name,c.text):c.type==="ready"?(this.ready=new Set(c.ids),this.onReady(this.ready)):c.type==="reject"?this.fail(c.message||"Rejected by host."):c.type==="bye"?(this.byeReceived=!0,this.cleanup(rt.DISCONNECTED,"The host closed the room.")):c.players&&(this.metrics.stateChannel=n.stateOpen,this.onState({...c,events:[]}))};n.onmessage=r,t.on("data",r);const o=()=>{e!==this.session||this.byeReceived||this.link&&this.link!==n||(n.close(),this.link=null,!(!s&&this.conn===rt.CONNECTING)&&this.reconnect(e))};t.on("close",o),t.on("error",o),this.watchdog||(this.watchdog=this.every(1e3,()=>{if(!(e!==this.session||!this.link)&&Wn()-this.link.lastSeen>Uf){const a=this.link;this.link=null,a.close(),this.reconnect(e)}}))}reconnect(e){if(e!==this.session||this.conn===rt.RECONNECTING)return;this.setConn(rt.RECONNECTING,"Connection lost — reconnecting…"),this.status("Connection lost. Reconnecting…");const t=Wn()+Nf,n=()=>{if(!(e!==this.session||this.conn!==rt.RECONNECTING)){if(Wn()>t)return this.cleanup(rt.DISCONNECTED,"Lost connection to the host.");if(!this.link?.open){if(this.peer?.disconnected&&!this.peer.destroyed)try{this.peer.reconnect()}catch{}this.connectToHost(e)}this.after(2500,n)}};n()}sendCommands(e,t){if(!e.length||this.conn!==rt.CONNECTED)return;if(this.authority){this.command("cmds",{id:this.id,cmds:e});return}const n=this.link;if(n?.open)if(n.stateOpen){const s=Wn();if(!e.some(o=>o.fire||o.jump||o.reload)&&s-(this.lastCmdSend||0)<30)return;this.lastCmdSend=s,n.sendState({type:"c",c:t.slice(-12).map(Pf)})}else{this.cmdBacklog=(this.cmdBacklog||[]).concat(e);const s=Wn();if(!e.some(a=>a.fire||a.jump||a.reload)&&s-(this.lastCmdSend||0)<30)return;this.lastCmdSend=s;const o=this.cmdBacklog.splice(0);for(let a=0;a<o.length;a+=ql)n.sendReliable({type:"c",c:o.slice(a,a+ql).map(Pf)})}}chat(e){this.isHost?this.relayChat(this.id,e):this.link?.sendReliable({type:"chat",text:e})}dropLinkForTest(){try{this.link?.conn.peerConnection?.close()}catch{}}}const Q1=i=>({...i,ammo:[...i.ammo],reserve:[...i.reserve]}),eS=2.5;class tS{constructor(){this.reset()}reset(){this.me=null,this.pending=[],this.seq=0,this.lastAck=0,this.stats={corrections:0,snaps:0,maxError:0,sumError:0,samples:0,lastError:0,ackDelayMs:0},this.sentAt=new Map}nextSeq(e=0){return this.seq++,this.sentAt.set(this.seq,e),this.sentAt.size>600&&this.sentAt.delete(this.sentAt.keys().next().value),this.seq}step(e,t){return e.live=!!t,this.pending.push(e),this.pending.length>600&&this.pending.shift(),this.me?t?hf(this.me,e,tr):(this.me.yaw=e.yaw,this.me.pitch=e.pitch,null):null}reconcile(e,t,n=0){if(e.ack>this.lastAck){const l=this.sentAt.get(e.ack);l!==void 0&&n&&(this.stats.ackDelayMs=n-l),this.lastAck=e.ack}this.pending=this.pending.filter(l=>l.seq>e.ack);const s=Q1(e);for(const l of this.pending)t||l.live?hf(s,l,tr):(s.yaw=l.yaw,s.pitch=l.pitch);let r=null,o=!1;const a=this.me,c=!!(a&&a.hp>0&&s.hp>0);if(c){r={x:a.x-s.x,y:a.y-s.y,z:a.z-s.z};const l=Math.hypot(r.x,r.y,r.z);this.stats.lastError=l,this.stats.samples++,this.stats.sumError+=l,l>1e-4&&this.stats.corrections++,l>this.stats.maxError&&(this.stats.maxError=l),l>eS&&(o=!0,this.stats.snaps++)}else o=!0;return c&&(s.yaw=a.yaw,s.pitch=a.pitch),this.me=s,{error:r,snapped:o,viewReset:!c}}}const nS=.2;class iS{constructor(e=.1,t=.15){this.baseDelay=e,this.maxExtrapolate=t,this.reset()}reset(){this.snapshots=[],this.sid=null,this.offset=null,this.jitter=0,this.interval=1/30,this.delay=this.baseDelay,this.stats={accepted:0,rejectedSession:0,rejectedStale:0,extrapolated:0,jitterMs:0,delayMs:this.baseDelay*1e3},this.visual=new Map}sampleSmoothed(e,t){const n=this.sample(e,t);if(!n)return null;const s=this.visual.get(e);if(!s||n.hp<=0||t<=s.t||t-s.t>.25)return this.visual.set(e,{t,x:n.x,y:n.y,z:n.z,ox:0,oy:0,oz:0}),n;const r=t-s.t,o=Math.exp(-10*r);let a=s.ox*o,c=s.oy*o,l=s.oz*o;const h=s.x+(n.vx||0)*r,u=s.z+(n.vz||0)*r,f=Math.hypot(n.x+a-h,n.z+l-u);f>6?a=c=l=0:f>.12&&(a=h-n.x,l=u-n.z,c=s.y-n.y);const d={...n,x:n.x+a,y:n.y+c,z:n.z+l};return this.visual.set(e,{t,x:d.x,y:d.y,z:d.z,ox:a,oy:c,oz:l}),d}push(e,t){if(this.sid===null&&(this.sid=e.sid),e.sid!==this.sid)return this.stats.rejectedSession++,!1;const n=this.snapshots[this.snapshots.length-1];if(n&&e.t<=n.t)return this.stats.rejectedStale++,!1;const s=e.t-t;this.offset!==null&&(this.jitter=this.jitter*.95+Math.abs(s-this.offset)*.05),n&&(this.interval=this.interval*.9+Math.min(.2,e.t-n.t)*.1),this.offset=this.offset===null||Math.abs(s-this.offset)>1?s:this.offset+(s-this.offset)*(s>this.offset?.3:.05);const r=Math.min(nS,Math.max(this.baseDelay,this.interval+2.5*this.jitter));for(this.delay+=(r-this.delay)*.05,this.stats.jitterMs=this.jitter*1e3,this.stats.delayMs=this.delay*1e3,this.snapshots.push({t:e.t,map:new Map(e.players.map(o=>[o.id,o]))});this.snapshots.length>60;)this.snapshots.shift();return this.stats.accepted++,!0}hostNow(e){return e+(this.offset??0)}renderTime(e){return this.hostNow(e)-this.delay}sample(e,t){const n=this.snapshots;if(!n.length)return null;let s=n.length-1;for(;s>=0&&n[s].t>t;)s--;if(s<0)return n[0].map.get(e)||null;const r=n[s],o=n[s+1],a=r.map.get(e);if(!a)return o?.map.get(e)||null;if(!o){const u=Math.min(this.maxExtrapolate,t-r.t);return u<=0||a.hp<=0?a:(this.stats.extrapolated++,{...a,x:a.x+a.vx*u,z:a.z+a.vz*u,y:a.ground?a.y:a.y+a.vy*u})}const c=o.map.get(e);if(!c||c.hp>0!=a.hp>0)return c||a;if(Math.hypot(c.x-a.x,c.z-a.z)>6)return t-r.t<(o.t-r.t)/2?a:c;const l=Math.min(1,Math.max(0,(t-r.t)/Math.max(1e-4,o.t-r.t)));let h=c.yaw-a.yaw;return h=Math.atan2(Math.sin(h),Math.cos(h)),{...c,x:a.x+(c.x-a.x)*l,y:a.y+(c.y-a.y)*l,z:a.z+(c.z-a.z)*l,yaw:a.yaw+h*l,pitch:a.pitch+(c.pitch-a.pitch)*l,height:a.height+(c.height-a.height)*l,vx:a.vx+(c.vx-a.vx)*l,vz:a.vz+(c.vz-a.vz)*l}}}const Vt=(i,e,t)=>new R(i,e,t),Ko="#ffa63d",Hn={idle:{pos:Vt(-15,5.2,24),look:Vt(4,2.5,-4),fov:46,drift:1.6,aimX:.17},host:{pos:Vt(-37.5,8.4,-39.5),look:Vt(-2,1.5,-2),fov:52,drift:.7,aimX:.14},join:{pos:Vt(8.5,2.3,10.5),look:Vt(-1,2.6,0),fov:50,drift:.5,aimX:.18},solo:{pos:Vt(17,2.6,-21),look:Vt(-8,1.6,-12),fov:54,drift:.6,aimX:.12},loadout:{pos:Vt(-38.2,3,4.5),look:Vt(-44,3.2,4.5),fov:50,drift:.12,aimX:0},settings:{pos:Vt(0,1.63,-31),look:Vt(0,1.63,0),fov:null,drift:0,aimX:0},podium:{pos:Vt(0,2.5,16.8),look:Vt(0,1.75,26),fov:42,drift:.15,aimX:-.14}},sS=.85,rS=[{lights:[[-39.2,9,-27.8,5.6],[-39,5.2,-12,0]]},{lights:[[3.4,6.5,.7,5.2],[9,6.4,13.4,3.6]]},{lights:[[-8.6,6,-13,3.6],[26.2,8.4,-28,5.6]]},{lights:[[6,5.6,31,0],[-33,5.2,12,0]]}],oS=(i,e)=>e<0?i<0?0:2:i<0?3:1,aS=.28,kf=[.72,.98,1.24,1.5],cS=1.78,lS=i=>i<0?0:i<.05?.75:i<.1?.12:i<.24?.12+(i-.1)/.14*.88:1;class hS{constructor({scene:e,camera:t,renderer:n,world:s,view:r,reducedMotion:o}){Object.assign(this,{scene:e,camera:t,renderer:n,world:s,reducedMotion:o}),this.rig=new ct,this.rig.name="menu-rig",e.add(this.rig),this.day={background:e.background.clone(),fog:e.fog.color.clone(),fogNear:e.fog.near,fogFar:e.fog.far,top:s.sky.material.uniforms.top.value.clone(),mid:s.sky.material.uniforms.mid.value.clone(),horizon:s.sky.material.uniforms.horizon.value.clone(),hemi:s.hemi.color.clone(),hemiGround:s.hemi.groundColor.clone(),hemiI:s.hemi.intensity,sun:s.sun.color.clone(),sunI:s.sun.intensity,sunPos:s.sun.position.clone(),clouds:s.clouds.material.color.clone()},this.levels=[1,1,1,1],this.introT=-1,this.onBank=()=>{},this.match=!1,this.shot="idle",this.from={pos:Hn.idle.pos.clone(),look:Hn.idle.look.clone(),fov:Hn.idle.fov,aimX:Hn.idle.aimX},this.cur={pos:Hn.idle.pos.clone(),look:Hn.idle.look.clone(),fov:Hn.idle.fov,aimX:Hn.idle.aimX},this.glide=1,this.lift=0,this.playerFov=60,this.buildBanks(),this.buildArmory(r),this.applyDusk()}buildBanks(){const e=new ii({color:"#2b3136"}),t=new Dt(.9,.42,.3),n=new Dt(.1,1,.1),s=new Dt(.78,.32,.06),r=new Dt(.74,.16,.4);this.banks=rS.map(({lights:o})=>{const a=new Yn({color:Ko,fog:!1}),c=new ro({map:Na(),color:Ko,blending:ti,depthWrite:!1,transparent:!0,opacity:.5});return{points:o.map(([h,u,f,d])=>{const g=new ho(Ko,0,34,1.7);g.position.set(h,u,f);const _=new Ze(t,e),m=new Ze(s,a),p=new oo(c),x=Math.atan2(-h,-f);_.position.set(h,u+.2,f),_.rotation.y=x,m.position.set(h+Math.sin(x)*.16,u+.2,f+Math.cos(x)*.16),m.rotation.y=x,p.position.set(h+Math.sin(x)*.3,u+.2,f+Math.cos(x)*.3),p.scale.setScalar(2.2);const v=new Ze(n,e);return v.scale.y=u-d,v.position.set(h,(u+d)/2,f),this.rig.add(g,_,m,p,v),g}),glow:a,halo:c}});for(const o of[-1,1])for(let a=-36;a<=36;a+=18)for(const[c,l,h]of[[a,o*43.42,0],[o*43.42,a,Math.PI/2]]){const u=this.banks[oS(c,l)],f=new Ze(r,u.glow);f.position.set(c,4.84,l),f.rotation.y=h;const d=new oo(u.halo);d.position.set(c*.992,4.5,l*.992),d.scale.set(3.4,2.6,1),this.rig.add(f,d)}}buildArmory(e){const t=this.armory=new Aa;t.environment=e.scene.environment,t.environmentIntensity=.9,this.armoryCam=new ln(26,1,.05,20),this.armoryCam.position.set(0,.06,2.3),this.armoryCam.lookAt(0,0,0),t.add(new Ah("#dfe8f2","#5a4a3a",1.6));const n=new uo("#ffd9a0",3.4);n.position.set(1.4,2,1.8);const s=new uo("#a9c4e6",2.6);s.position.set(-2,1,-1.4),t.add(n,s),this.turn=new ct,this.turn.rotation.x=.1,t.add(this.turn),this.models=[kd,Bd,zd].map((r,o)=>{const{root:a,flash:c}=r(e.M);c&&(c.visible=!1);const l=new ct,h=new Gi;a.updateMatrixWorld(!0),a.traverse(d=>{d.isMesh&&d.visible&&!(c&&d.parent===c)&&h.expandByObject(d)});const u=h.getSize(Vt(0,0,0)),f=[.98,.6,.72][o]/Math.max(u.x,u.y,u.z);return a.position.copy(h.getCenter(Vt(0,0,0))).multiplyScalar(-1),l.add(a),l.scale.setScalar(f),l.visible=!1,this.turn.add(l),l}),this.weapon=0,this.angle=Math.PI/2+.35}setWeapon(e){this.weapon=e,this.angle=Math.PI/2+.35}applyDusk(){const{scene:e,world:t}=this,n=t.sky.material.uniforms;e.background.set("#0b111b"),e.fog.color.set("#2a2c3a"),e.fog.near=38,e.fog.far=230,n.top.value.set("#0a1120"),n.mid.value.set("#27344f"),n.horizon.value.set("#a05a45"),t.hemi.color.set("#7288ad"),t.hemi.groundColor.set("#26262c"),t.sun.color.set("#d98a66"),t.sun.position.set(-52,26,30),t.clouds.material.color.set("#3a3b4e"),this.applyLevels()}applyLevels(){const e=(this.levels[0]+this.levels[1]+this.levels[2]+this.levels[3])/4;this.world.hemi.intensity=.42+e*.62,this.world.sun.intensity=.28+e*.5,this.banks.forEach((t,n)=>{const s=this.levels[n];for(const r of t.points)r.intensity=135*s;t.glow.color.set(Ko).multiplyScalar(.12+s*1.1),t.halo.opacity=.42*s})}setMatch(e){if(e===this.match)return;if(this.match=e,this.rig.visible=!e,!e){this.applyDusk(),this.cutTo=!0,this.glide=1;return}this.skipIntro();const{scene:t,world:n,day:s}=this,r=n.sky.material.uniforms;t.background.copy(s.background),t.fog.color.copy(s.fog),t.fog.near=s.fogNear,t.fog.far=s.fogFar,r.top.value.copy(s.top),r.mid.value.copy(s.mid),r.horizon.value.copy(s.horizon),n.hemi.color.copy(s.hemi),n.hemi.groundColor.copy(s.hemiGround),n.hemi.intensity=s.hemiI,n.sun.color.copy(s.sun),n.sun.intensity=s.sunI,n.sun.position.copy(s.sunPos),n.clouds.material.color.copy(s.clouds),this.camera.clearViewOffset()}prewarmMatch(){this.rig.visible=!1;const e=this.renderer.compileAsync(this.scene,this.camera);return this.rig.visible=!this.match,e.catch(()=>{})}startIntro(){!this.match&&!this.reducedMotion()&&(this.introT=0,this.introAt=performance.now(),this.struck=-1)}skipIntro(){this.introT<0||(this.introT=-1,this.levels.fill(1),this.onBank(4),this.match||this.applyLevels())}stepIntro(){const e=this.introT=(performance.now()-this.introAt)/1e3;if(e>=cS){this.skipIntro();return}const t=e<aS?1:0,n=t?4:kf.filter(s=>e>=s).length;for(let s=0;s<4;s++)this.levels[s]=t||lS(e-kf[s]);n!==this.struck&&(this.struck=n,this.onBank(n,!0)),this.applyLevels()}showPodium(e){this.clearPodium();const t=this.podium=new ct,n=new ii({color:"#7d2e33"}),s=new ii({color:"#dedbd2"}),r=[[0,1.05],[-1.9,.68],[1.9,.4]];this.podiumMen=e.map((a,c)=>{const[l,h]=r[c],u=26,f=new Ze(new Dt(1.6,h*.62,1.3),n),d=new Ze(new Dt(1.66,h*.38,1.36),s);f.position.set(l,h*.31,u),d.position.set(l,h*.81,u),f.receiveShadow=d.receiveShadow=f.castShadow=d.castShadow=!0;const g=Vd(a.color),_={...a,x:l,y:h,z:u,yaw:l*-.12,pitch:c?-.35:0,vx:0,vy:0,vz:0,hp:100,protect:0,ground:!0,crouched:!1,slide:0,sprinting:!1,aiming:!1};return t.add(f,d,g.root),{man:g,pose:_,anchor:Vt(l,h-.02,u-.7),head:Vt(l,h+1.95,u)}});const o=new ho("#ffd9a8",60,16,1.7);o.position.set(1.5,5,20),t.add(o),this.podiumMats=[n,s],this.rig.add(t)}clearPodium(){if(this.podium){this.rig.remove(this.podium);for(const{man:e}of this.podiumMen)e.dispose();this.podium.traverse(e=>{e.isMesh&&this.podiumMats.includes(e.material)&&e.geometry.dispose()});for(const e of this.podiumMats)e.dispose();this.podium=null}}podiumPoint(e,t){const n=this.podium&&this.podiumMen[e];return n?(t.copy(n.head).project(this.camera),t.x=t.x*.5+.5,t.y=.5-t.y*.5,t):null}goTo(e){if(!Hn[e]||e===this.shot)return;this.shot=e;const t=Hn[e];this.from.pos.copy(this.cur.pos),this.from.look.copy(this.cur.look),this.from.fov=this.cur.fov,this.from.aimX=this.cur.aimX;const n=this.from.pos.distanceTo(t.pos);this.lift=Math.min(7,n*.22),this.glide=this.cutTo||this.reducedMotion()?1:0}update(e,t){this.introT>=0&&this.stepIntro();const n=Hn[this.shot],s=this.cur,r=this.reducedMotion();r&&(this.glide=1),this.cutTo=!1,this.glide=Math.min(1,this.glide+e/sS);const o=this.glide<.5?4*this.glide**3:1-(-2*this.glide+2)**3/2,a=n.fov??this.playerFov;s.pos.lerpVectors(this.from.pos,n.pos,o),s.pos.y+=Math.sin(Math.PI*o)*this.lift,s.look.lerpVectors(this.from.look,n.look,o),s.fov=this.from.fov+(a-this.from.fov)*o,s.aimX=this.from.aimX+(n.aimX-this.from.aimX)*o;const c=this.camera;c.position.copy(s.pos),!r&&n.drift&&(c.position.x+=Math.sin(t*.13)*n.drift*o,c.position.y+=Math.sin(t*.19+1)*n.drift*.22*o,c.position.z+=Math.cos(t*.11)*n.drift*o),c.lookAt(s.look),c.fov=s.fov;const l=innerWidth,h=innerHeight,u=s.aimX*Math.min(1,l/h/1.6);if(Math.abs(u)>.001?c.setViewOffset(l,h,-u*l,0,l,h):c.clearViewOffset(),c.updateProjectionMatrix(),this.podium)for(const{man:f,pose:d}of this.podiumMen)f.update(d,e,t,c.position),f.label.visible=!1}renderArmory(e){if(this.shot!=="loadout")return;this.reducedMotion()||(this.angle+=e*.6),this.models.forEach((r,o)=>{r.visible=o===this.weapon,r.rotation.y=this.angle});const t=this.armoryCam,n=innerWidth,s=innerHeight;t.aspect=n/s,t.setViewOffset(n,s,-n*.225,s*.03,n,s),t.updateProjectionMatrix(),this.renderer.clearDepth(),this.renderer.render(this.armory,t)}}const He=i=>document.getElementById(i),$s=(i,e)=>{try{localStorage.setItem(i,e)}catch{}},uS=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,fS=[["Move","W","A","S","D"],["Sprint","Shift"],["Jump","Space"],["Crouch, slide while sprinting","Ctrl","C"],["Fire","Left mouse"],["Aim","Right mouse"],["Reload","R"],["Pick weapon","1","2","3","Wheel"],["Swap rifle and sidearm","Q"],["Scoreboard (hold)","Tab"],["Chat","Enter"],["Pause","Esc"],["Network stats","F3"]];function D0(i=""){const e=i.toLowerCase();return e.includes("not found")?["No room with that code","Check it with your host. The room closes when the host leaves."]:e.includes("full")?["That room is full","All 12 slots are taken. Try again when someone leaves."]:e.includes("six-character")?["The code is not complete","Room codes have six characters."]:e.includes("lost connection")?["Connection lost","The link to the host dropped and did not come back. Your code is still filled in, so you can rejoin."]:e.includes("host closed")?["The host closed the room","Ask for a new code, or host a room yourself."]:e.includes("timed out")?["The host did not answer","Check the code. If it is right, one of you may be on a network that blocks direct connections."]:e.includes("version")?["Your game is out of date","Reload the page to get the version the host is running."]:["Could not connect",i]}class dS{constructor({sound:e,settings:t,onShot:n,onScreen:s,onWeapon:r,onIntroSkip:o}){Object.assign(this,{sound:e,settings:t,onShot:n,onScreen:s,onWeapon:r,onIntroSkip:o}),this.current=null,this.back="main",this.focusMemory={},this.lastInput="mouse",this.screens=Object.fromEntries([...document.querySelectorAll(".screen")].map(a=>[a.dataset.screen,a])),this.main(),this.code(),this.loadout(),this.settingsScreen(),document.addEventListener("keydown",a=>this.key(a),!0),document.addEventListener("pointerdown",()=>{this.lastInput="mouse",this.onIntroSkip()},!0);for(const a of document.querySelectorAll("[data-back]"))a.onclick=()=>this.goBack();document.addEventListener("click",a=>{const c=a.target.closest("button");c&&this.current&&!c.matches("[data-back]")&&this.sound.switchThrow()},!0)}show(e,{focus:t=!0}={}){const n=this.current;n&&n!==e&&(this.focusMemory[n]=document.activeElement?.closest(".screen")?document.activeElement:null),this.current=e;for(const[s,r]of Object.entries(this.screens))r.hidden=s!==e;if(He("menu").hidden=!["main","solo","join","lobby","loadout"].includes(e),document.body.dataset.ui=e||"match",this.onScreen(e),!e){document.activeElement?.blur?.();return}if(t&&n!==e){const s=this.screens[e],r=this.focusMemory[e],o=e!=="pause"&&r&&!r.hidden&&s.contains(r)?r:s.querySelector("[data-autofocus]:not([hidden])");o?o.focus({preventScroll:!0}):document.activeElement?.blur?.()}this.aim()}aim(){const e=document.activeElement?.closest?.("[data-shot]");this.onShot(this.current==="main"?e?.dataset.shot||this.mainShot||"idle":{solo:"solo",join:"join",lobby:"host",loadout:"loadout",settings:"settings",results:"podium"}[this.current])}openSettings(e){this.back=e,this.show("settings")}goBack(){this.sound.switchBack(),this.current==="settings"?this.show(this.back):["solo","join","loadout"].includes(this.current)&&(this.fault(null),this.show("main"))}focusables(){const e=[...this.screens[this.current].querySelectorAll("button, input")];return He("menu").hidden||e.push(He("name")),e.filter(t=>!t.disabled&&t.offsetParent!==null&&t.tabIndex>=0)}key(e){if(!this.current||(this.lastInput="key",this.onIntroSkip(),e.ctrlKey||e.metaKey||e.altKey))return;const t=e.target,n=t===He("name")||t===He("roomCode");if(e.code==="Escape"){if(e.preventDefault(),t===He("name")){t.blur();return}this.goBack();return}if(t===He("name")&&e.code==="Enter"){t.blur();return}if(e.code==="ArrowDown"||e.code==="ArrowUp"){e.preventDefault();const s=this.focusables(),r=s.indexOf(document.activeElement),o=e.code==="ArrowDown"?1:-1;s.length&&s[r<0?o>0?0:s.length-1:(r+o+s.length)%s.length].focus({preventScroll:!0})}else if((e.code==="ArrowLeft"||e.code==="ArrowRight")&&!n){const s=t.closest?.("[role=tablist], [role=radiogroup]"),r=e.code==="ArrowRight"?1:-1;if(s){e.preventDefault();const o=[...s.children],a=o[(o.indexOf(t)+r+o.length)%o.length];a.focus({preventScroll:!0}),a.click()}else if(t.closest?.(".row, .lobby-foot, .results-actions")){const o=[...t.parentElement.querySelectorAll("button")].filter(a=>a.offsetParent);o[(o.indexOf(t)+r+o.length)%o.length].focus({preventScroll:!0})}}}main(){for(const n of document.querySelectorAll(".breakers"))for(const s of n.children)s.addEventListener("pointermove",()=>{document.activeElement!==s&&s.focus({preventScroll:!0})}),s.addEventListener("focus",()=>{this.sound.switchTick(),n.id==="levels"?He("levelHint").textContent=s.dataset.hint:s.dataset.shot&&(this.mainShot=s.dataset.shot,He("menuHint").textContent=s.dataset.hint,this.aim())});const e=[...He("levels").children],t=n=>e.forEach(s=>s.toggleAttribute("data-autofocus",s.value===n));t(e.some(n=>n.value===this.settings.botLevel)?this.settings.botLevel:"medium");for(const n of e)n.onclick=()=>{this.settings.botLevel=n.value,$s("ob-bots",n.value),t(n.value),this.onSolo?.(n.value)};He("practiceBtn").onclick=()=>this.show("solo"),He("navJoin").onclick=()=>this.show("join"),He("navLoadout").onclick=()=>this.show("loadout"),He("navSettings").onclick=()=>this.openSettings("main"),He("pauseSettings").onclick=()=>this.openSettings("pause"),He("name").onchange=n=>$s("ob-name",n.target.value)}power(e,t){document.querySelectorAll("#title i").forEach((s,r)=>s.classList.toggle("off",r>=e)),t&&e<5&&this.sound.relay()}code(){const e=He("roomCode"),t=[...document.querySelectorAll(".code .cells b")],n=()=>{const r=document.activeElement===e?Math.min(e.selectionStart,5):-1;t.forEach((o,a)=>{o.textContent=e.value[a]||"",o.className=a===r?"at":""})},s=r=>{r=Math.max(0,Math.min(r,e.value.length)),e.setSelectionRange(r,Math.min(r+1,e.value.length)),n()};e.addEventListener("input",()=>{const r=e.value.toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,6),o=e.selectionStart;r!==e.value&&(e.value=r),this.fault(null),this.sound.switchTick(),s(o)}),e.addEventListener("paste",r=>{r.preventDefault();const o=(r.clipboardData?.getData("text")||"").toUpperCase(),a=o.match(/(?:^|[^A-Z0-9])([A-Z2-9]{6})(?![A-Z0-9])/)?.[1];e.value=(a||o.replace(/[^A-Z0-9]/g,"")).slice(0,6),this.fault(null),s(e.value.length)}),e.addEventListener("keydown",r=>{const o=e.selectionStart;if(r.key==="ArrowLeft"&&(r.preventDefault(),s(o-1)),r.key==="ArrowRight"&&(r.preventDefault(),s(o+1)),r.key==="Backspace"&&!r.ctrlKey&&o>0&&e.selectionEnd-o<=1){r.preventDefault();const a=o<e.value.length?o:o-1;e.value=e.value.slice(0,a)+e.value.slice(a+1),this.fault(null),s(a)}}),e.addEventListener("pointerdown",r=>{r.preventDefault(),e.focus({preventScroll:!0});const o=e.getBoundingClientRect();s(Math.floor((r.clientX-o.left)/o.width*6))}),e.addEventListener("focus",()=>s(e.value.length)),e.addEventListener("blur",n),this.setCode=r=>{e.value=r,n()}}fault(e){const t=He("joinError");if(t.hidden=!e,He("roomCode").toggleAttribute("aria-invalid",!!e),!e)return;const[n,s]=D0(e);t.querySelector("strong").textContent=n,t.querySelector("span").textContent=s}busy(e){He("joinBtn").disabled=e,He("joinBtn").textContent=e?"CONNECTING…":"JOIN"}lobby({code:e,players:t,selfId:n,hostId:s,isHost:r,ready:o,canStart:a,live:c,connecting:l}){const h=t.filter(_=>_.id!==s),u=h.filter(_=>o.has(_.id)).length,f=o.has(n),d=JSON.stringify([e,t.map(_=>[_.id,_.name,_.connected]),n,s,r,[...o],a,c,l]);if(d===this.lobbyKey)return;this.lobbyKey=d,He("codeDisplay").textContent=e,He("roster").replaceChildren(...Array.from({length:12},(_,m)=>{const p=t[m],x=document.createElement("li"),v=document.createElement("i"),S=document.createElement("b"),A=document.createElement("span");v.textContent=String(m+1).padStart(2,"0"),S.textContent=p?p.name+(p.id===n?" (you)":""):"Open";const T=p?.connected===!1,P=p&&o.has(p.id);return A.textContent=p?T?"Reconnecting":p.id===s?"Host":P?"Ready":"Not ready":"",x.className=p?(p.id===n?"self ":"")+(p.id===s?"host":P?"ready":""):"open",x.append(v,S,A),x}));const g=document.activeElement===He("startBtn")||document.activeElement===He("readyBtn")||document.activeElement===document.body;He("startBtn").hidden=!a,He("startBtn").disabled=l,He("readyBtn").hidden=r||c||l,He("readyBtn").textContent=f?"CANCEL READY":"READY UP",He("readyBtn").setAttribute("aria-pressed",f),He("lobbyHint").textContent=l?"Opening the room…":c?"A match is running. You will drop in now.":r?h.length?u+" of "+h.length+" ready. You can start at any time.":"Share the code. You can also start alone.":"Waiting for the host to start the match.",this.current==="lobby"&&g&&He(r?"startBtn":"readyBtn").focus({preventScroll:!0})}loadout(){const e=He("weaponTabs"),t=He("weaponStats"),n=s=>{const r=nn[s];[...e.children].forEach((l,h)=>{l.setAttribute("aria-selected",h===s),l.tabIndex=h===s?0:-1});const o=l=>Math.max(...nn.map(h=>h.damage[l])),a=[["Damage, head",r.damage.head,o("head")],["Damage, body",r.damage.body,o("body")],["Damage, legs",r.damage.legs,o("legs")],["Fire rate",Math.round(60/r.interval)+(r.melee?" swings/min":" rounds/min")],...r.melee?[]:[["Magazine",r.mag],["Reserve",r.reserve],["Reload",r.reload+" s"],["Trigger",r.auto?"Automatic":"Semi-automatic"],["Aim zoom",r.adsZoom+"×"]],["Range",r.range+" m"]],c=document.createElement("dl");for(const[l,h,u]of a){const f=document.createElement("div"),d=document.createElement("dt"),g=document.createElement("dd");if(d.textContent=l,g.textContent=h,f.append(d,g),u){const _=document.createElement("i");_.style.setProperty("--v",h/u),f.append(_),f.className="barred"}c.append(f)}t.replaceChildren(c),this.onWeapon(s)};nn.forEach((s,r)=>{const o=document.createElement("button"),a=document.createElement("i"),[c,...l]=s.name.split(" "),h=document.createElement("span"),u=document.createElement("small");o.setAttribute("role","tab"),a.textContent=r+1,h.textContent=c,u.textContent=l.join(" "),o.append(a,h,u),o.onclick=()=>n(r),r||(o.dataset.autofocus=""),e.append(o)}),n(0)}settingsScreen(){const{settings:e}=this,t=[...document.querySelectorAll(".tabs [role=tab]")],n=h=>{for(const u of t){const f=u===h;u.setAttribute("aria-selected",f),u.tabIndex=f?0:-1,He(u.getAttribute("aria-controls")).hidden=!f}He("settings").dataset.tab=h.id.slice(4)};for(const h of t)h.onclick=()=>n(h);n(t[0]);const s=(h,u,f,d)=>{const g=He(h),_=()=>{g.style.setProperty("--v",(g.value-g.min)/(g.max-g.min)),He(u).textContent=f(Number(g.value))};return g.oninput=()=>{d(Number(g.value)),_()},_},r=s("sensitivity","sensValue",h=>h.toFixed(1)+"×",h=>{e.sensitivity=h,$s("ob-sensitivity",h)}),o=s("fov","fovValue",h=>He("fovLive").textContent=h+"°",h=>{e.fov=h,$s("ob-fov",h)});He("sensitivity").value=e.sensitivity,r(),He("fov").value=e.fov,o();const a=[...He("quality").children],c=()=>a.forEach(h=>{const u=h.value===e.quality;h.setAttribute("aria-checked",u),h.tabIndex=u?0:-1});a.forEach(h=>{h.onclick=()=>{h.value!==e.quality&&(e.quality=h.value,c(),this.onQuality?.(),$s("ob-quality",h.value))}}),a.some(h=>h.value===e.quality)||(e.quality="auto"),c();const l=()=>{He("sound").setAttribute("aria-checked",e.sound),He("sound").lastElementChild.textContent=e.sound?"On":"Off"};He("sound").onclick=()=>{e.sound=this.sound.enabled=!e.sound,l(),$s("ob-sound",e.sound?"on":"off"),this.sound.switchThrow()},this.sound.enabled=e.sound,l(),He("bindings").replaceChildren(...fS.map(([h,...u])=>{const f=document.createElement("div"),d=document.createElement("dt"),g=document.createElement("dd");return d.textContent=h,g.append(...u.map(_=>{const m=document.createElement("kbd");return m.textContent=_,m})),f.append(d,g),f}))}}const pS=i=>document.getElementById(i),L0=nn.map(i=>i.name.split(" ")[0]),jl=new Map,ki=(i,e)=>jl.get(i)===e?!1:(jl.set(i,e),!0),yt=(i,e)=>{e=String(e),ki(i,e)&&(i.textContent=e)},as=(i,e,t)=>{ki(i.id+"."+e,t)&&i.classList.toggle(e,t)},is=(i,e,t)=>{ki((i.id||i.className)+":"+e,t)&&(i.style[e]=t)},Zl=(i,e)=>{i.hidden!==e&&(i.hidden=e)},Ie={};for(const i of["timer","matchBar","modeSub","myScore","leadScore","leadLabel","telemetryText","pingDot","health","healthFill","armor","armorFill","vitals","ammo","reserve","ammoPlate","ammoState","ammoStateText","weaponName","fireMode","reloadFill","slot0","slot1","slot2","slotAmmo0","slotAmmo1","death","deathVerb","deathBy","deathHow","deathTimer","deathFill","spectating","spawnShield","crosshair","hitmarker","damage","dmgDirs","notice","elim","killFeed","chatLog","hud"])Ie[i]=pS(i);const Jo=["ch-l","ch-r","ch-t","ch-b"].map(i=>Ie.crosshair.querySelector("."+i)),I0=900,Ta=[...Ie.dmgDirs.children].map(i=>({node:i,by:null,at:-1e9,x:0,z:0,tx:0,tz:0,level:0,pop:0})),mS=matchMedia("(prefers-reduced-motion: reduce)"),Or=(i,e,t,n)=>Math.abs(e-i)<.004?e:e+(i-e)*Math.exp(-t*n);let Oh=0,kh=0,$r=0,Qo=0,Bf=0;const gi=(i,e)=>{const t=document.createElement("span");return t.className=i,t.textContent=e,t};function U0(){Oh=$r=0,Bh();for(const i of["killFeed","chatLog","elim"])Ie[i].replaceChildren();yt(Ie.notice,""),Zl(Ie.death,!0)}function xS(i,e=2,t=!1){yt(Ie.notice,i),Ie.notice.classList.toggle("big",t),$r=performance.now()+e*1e3}const N0=()=>Ie.notice.textContent;function ma(i,e){Ie.hitmarker.setAttribute("class",i),Oh=performance.now()+e}function F0(i,e=null){const t=performance.now();if(kh=t+160,!i)return;let n=Ta.find(s=>s.by===e&&(s.level>0||t-s.at<I0));n||(n=Ta.reduce((s,r)=>r.at<s.at?r:s),Object.assign(n,{by:e,x:i.x,z:i.z,level:0})),Object.assign(n,{tx:i.x,tz:i.z,at:t,pop:1})}function Bh(){kh=0;for(const i of Ta)i.at=-1e9}function Kl(i,e){const t=document.createElement("div");t.className=e?"hs":"",t.append(gi("what",e?"Headshot":"Eliminated"),gi("who",i),gi("pts",e?"+150":"+100")),Ie.elim.replaceChildren(t),clearTimeout(Kl.t),Kl.t=setTimeout(()=>t.remove(),1800)}function O0(i,e){const t=document.createElement("div");for(t.className=i.by===e?"mine":i.id===e?"victim":"",i.by?t.append(gi("k",i.killer),gi("w",(L0[i.w]||"")+(i.part==="head"?" HEAD":"")),gi("v",i.name)):t.append(gi("v",i.name),gi("w","FELL")),Ie.killFeed.prepend(t);Ie.killFeed.children.length>5;)Ie.killFeed.lastChild.remove();setTimeout(()=>t.remove(),6500)}function gS(i,e,t=!1){const n=document.createElement("div"),s=document.createElement("b");for(t?(n.className="sys",n.textContent=e):(s.textContent=i,n.append(s,document.createTextNode(" "+e))),Ie.chatLog.append(n);Ie.chatLog.children.length>5;)Ie.chatLog.firstChild.remove();setTimeout(()=>n.remove(),12e3)}function k0({now:i,me:e,yaw:t,gap:n,aim:s,playing:r}){const o=Math.min(.1,Math.max(0,(i-Bf)/1e3));Bf=i,is(Ie.hitmarker,"opacity",Math.max(0,Math.min(1,1-(i-Oh)/110)).toFixed(2));const a=i<kh?.8:e&&e.hp>0&&e.hp<=30?.4:0;if(Qo=Or(Qo,a,a>Qo?28:5,o),is(Ie.damage,"opacity",Qo.toFixed(2)),$r&&i>$r&&($r=0,yt(Ie.notice,"")),!r||!e)return;is(Ie.crosshair,"opacity",e.hp<=0?"0":Math.max(0,1-s*1.6).toFixed(2));const c=Math.round(n);ki("gap",c)&&(Jo[0].style.transform=`translateX(${-c-9}px)`,Jo[1].style.transform=`translateX(${c}px)`,Jo[2].style.transform=`translateY(${-c-9}px)`,Jo[3].style.transform=`translateY(${c}px)`),Ta.forEach((m,p)=>{const x=i-m.at<I0?1:0;if(m.level=Or(m.level,x,x?30:5,o),ki("arc"+p,m.level.toFixed(2))&&(m.node.style.opacity=m.level.toFixed(2)),m.level===0)return;m.x=Or(m.x,m.tx,12,o),m.z=Or(m.z,m.tz,12,o),m.pop=Or(m.pop,0,11,o);const S=`rotate(${(-(Math.atan2(m.x-e.x,m.z-e.z)-t+Math.PI)*57.2958).toFixed(1)}deg) scale(${(1+(mS.matches?0:m.pop*.14)).toFixed(3)})`;ki("arcmove"+p,S)&&(m.node.style.transform=S)});const l=Math.max(0,Math.ceil(e.hp)),h=Math.max(0,Math.ceil(e.armor));yt(Ie.health,l),is(Ie.healthFill,"transform",`scaleX(${l/100})`),yt(Ie.armor,h),is(Ie.armorFill,"transform",`scaleX(${h/50})`),as(Ie.hud,"failing",l>0&&l<=30);const u=nn[e.weapon],f=e.ammo[e.weapon],d=e.reserve[e.weapon],g=e.reload>0&&u.reload>0,_=!u.melee&&!g&&f<=Math.ceil(u.mag*.2);yt(Ie.ammo,u.melee?"KX-3":f),yt(Ie.reserve,u.melee?"":d),as(Ie.ammoPlate,"melee",!!u.melee),as(Ie.ammoPlate,"low",_),as(Ie.ammoPlate,"reloading",g),yt(Ie.ammoStateText,g?"Reloading":_?f+d===0?"No ammo":d===0?"Last rounds":f===0?"Empty, press R":"Low ammo, press R":""),is(Ie.reloadFill,"transform",`scaleX(${g?(1-e.reload/u.reload).toFixed(3):0})`),yt(Ie.weaponName,u.name),yt(Ie.fireMode,u.melee?"Melee":(u.auto?"Auto ":"Semi ")+u.caliber);for(let m=0;m<3;m++)as(Ie["slot"+m],"active",e.weapon===m);for(let m=0;m<2;m++)yt(Ie["slotAmmo"+m],e.ammo[m]+e.reserve[m]===0?"Empty":e.ammo[m])}function B0({state:i,me:e,serverMe:t,killer:n,leader:s,selfId:r,telemetry:o,ping:a}){const c=Math.ceil(i.timer||0);if(yt(Ie.timer,String(Math.floor(c/60)).padStart(2,"0")+":"+String(c%60).padStart(2,"0")),as(Ie.matchBar,"low",c<=30&&i.phase==="playing"),yt(Ie.modeSub,"First to "+(i.limit||30)),t&&(yt(Ie.myScore,t.kills),yt(Ie.leadScore,s?.kills??0),yt(Ie.leadLabel,s&&s.id!==r&&s.kills>0?s.name:"Leader"),as(Ie.matchBar,"leading",s?.id===r&&s.kills>0)),yt(Ie.telemetryText,o),ki("ping",a>150?"bad":a>80?"mid":"")&&(Ie.pingDot.className=jl.get("ping")),!e)return;Zl(Ie.spawnShield,!(e.protect>0&&e.hp>0&&i.phase==="playing"));const l=e.hp<=0;if(Zl(Ie.death,!l),!l)return;const h=Math.max(0,t?.respawn??0);yt(Ie.deathVerb,n.id?"Eliminated by":"You fell in"),yt(Ie.deathBy,n.name||""),yt(Ie.deathHow,n.id?(nn[n.weapon]?.name||"")+(n.part==="head"?", headshot":""):""),yt(Ie.deathTimer,"Respawn in "+Math.max(1,Math.ceil(h))),is(Ie.deathFill,"transform",`scaleX(${Math.min(1,1-h/H1).toFixed(2)})`);const u=n.id&&i.players.find(f=>f.id===n.id);yt(Ie.spectating,u&&u.hp>0?"Watching "+u.name:"")}function z0(i,e,{selfId:t,hostIsSelf:n}){const s=e.map(r=>[r.id,r.name,r.kills,r.deaths,r.score,r.ping,r.connected].join()).join("|")+t;ki(i,s)&&i.replaceChildren(...e.map((r,o)=>{const a=document.createElement("div");a.className="score-row"+(r.id===t?" self":"")+(r.hp<=0?" down":"");const c=r.bot?"Bot":r.connected===!1?"Lost":r.id===t&&n?"Host":String(r.ping||0);return a.append(...[o+1,r.name,r.kills,r.deaths,r.score,c].map(l=>gi("",String(l)))),a}))}const _S=Object.freeze(Object.defineProperty({__proto__:null,WEAPON_TAGS:L0,chat:gS,clearHurt:Bh,elimination:Kl,frame:k0,hit:ma,hurt:F0,killFeed:O0,notice:xS,noticeText:N0,reset:U0,scoreRows:z0,setText:yt,slow:B0},Symbol.toStringTag,{value:"Module"})),Re=i=>document.getElementById(i),ds=Re("game");new URLSearchParams(location.search);let bt;try{bt=new pb({canvas:ds,antialias:!0,powerPreference:"high-performance",stencil:!1})}catch(i){throw document.body.dataset.engine="error",Re("engineLoading").textContent="The 3D engine could not start. Turn on hardware acceleration in your browser, then reload.",i}bt.outputColorSpace=Wt;bt.toneMapping=qf;bt.toneMappingExposure=1.05;bt.shadowMap.enabled=!0;bt.shadowMap.type=Xf;bt.autoClear=!1;const Gt={sensitivity:1.6,fov:90,quality:"auto",sound:!0};try{Gt.sensitivity=xt(Number(localStorage.getItem("ob-sensitivity"))||1.6,.5,3),Gt.fov=xt(Number(localStorage.getItem("ob-fov"))||90,70,110),Gt.quality=localStorage.getItem("ob-quality")||"auto",Gt.botLevel=localStorage.getItem("ob-bots")||"medium",Gt.sound=localStorage.getItem("ob-sound")!=="off",Re("name").value=localStorage.getItem("ob-name")||"Strike One"}catch{}const jn=new Aa,Ht=new ln(74,1,.05,900);Ht.rotation.order="YXZ";jn.add(Ht);const V0=Jb(jn,Gt.quality),_n=new r1(bt),Jt=new c1(jn),Tt=new l1,$t=new hS({scene:jn,camera:Ht,renderer:bt,world:V0,view:_n,reducedMotion:uS}),At=new dS({sound:Tt,settings:Gt,onShot:i=>$t.goTo(i),onScreen:i=>{i!=="results"&&$t.clearPodium()},onWeapon:i=>$t.setWeapon(i),onIntroSkip:()=>$t.skipIntro()});$t.onBank=(i,e)=>At.power(i,e);let Ri=Math.min(devicePixelRatio,Gt.quality==="high"?2:1.5);const G0=(()=>{const i=new Dt(.7,.42,.45),e=new Dt(.72,.1,.47),t=new ii({color:"#3f5a37"}),n=new ii({color:"#e7c14a",emissive:"#6a5410"}),s=new Ze(new Th(.55,.7,28).rotateX(-Math.PI/2),new Yn({color:"#ffd76a",transparent:!0,opacity:.55,depthWrite:!1}));return Nl.map(r=>{const o=new ct,a=new Ze(i,t),c=new Ze(e,n);a.castShadow=!0,o.add(a,c);const l=s.clone();return l.position.y=-.33,o.add(l),o.position.set(r.x,r.y+.45,r.z),jn.add(o),o})})(),H0=matchMedia("(prefers-reduced-motion: reduce)"),Ln=new tS,fn=new iS(W1);let vt,Ys,Jl,Bi,ee,Ql=[],Yr=new R,zf=new R,ir=new R,js=0,yn=0,dr=0,jr=0,Zr=0,Gr=0;const Xn={x:0,v:0},Oc=14;let Rn=0,_t=!1,ci=!1,zi=!1,Oa=!1,zh=!1,ka=!1,ps=!1,_r=!1;const An={fire:!1,jump:!1,reload:!1};let eh=0,th=0,ea=qt.height-qt.eye,sr=0,kc=0,Vh=0,Gh="",ls=null,W0=-1,X0=null,Vf=10,Bc=0,zc=0,ta=0,rr=60,nh=16,Gf=performance.now(),Kr=null,mi={t:performance.now(),bytesIn:0,bytesOut:0,snapshots:0,inRate:0,outRate:0,snapRate:0};const Zt=new Set,Pn=new Map,Zs=new Set,ih=new R,q0=new R,Ba=()=>performance.now()/1e3,Ca=()=>fn.renderTime(Ba());function za(){Jt.clear(),vt={phase:"menu",players:[],events:[],pickups:0},Ys="menu",Jl=null,Bi=ee=null,Ln.reset(),fn.reset(),Ql=[],js=0,Rn=0,jr=Zr=Gr=sr=0,Xn.x=Xn.v=0,ir.set(0,0,0),Zs.clear(),Vh=0,Gh="",ls=null,ka=!1;for(const i of Pn.values())jn.remove(i.root),i.dispose();Pn.clear(),U0(),Re("netBanner").hidden=!0}za();const{notice:ms,chat:cs,elimination:vS}=_S,Hh=()=>[...vt.players].sort((i,e)=>e.kills-i.kills||i.deaths-e.deaths||e.score-i.score),$0=i=>z0(i,Hh(),{selfId:be.id,hostIsSelf:be.isHost}),be=new J1({onState:yS,onEvents:(i,e)=>{if(fn.sid!==null&&e===fn.sid)for(const t of i)Y0(t)},onStatus:i=>{Re("networkStatus").textContent=i},onChat:(i,e)=>cs(i,e),onConnection:sh,onReady:()=>vr()});function sh(i,e){if(Re("netBanner").hidden=i!==rt.RECONNECTING||!_t,At.busy(i===rt.CONNECTING&&!be.isHost),i===rt.RECONNECTING&&cs("","Connection lost. Reconnecting…",!0),i===rt.CONNECTED&&sh.previous===rt.RECONNECTING&&cs("","Reconnected.",!0),i===rt.DISCONNECTED||i===rt.ERROR){const t=Kr?.host;if(K0(t?"main":"join"),t){const[n,s]=D0(e);Re("menuHint").textContent=n+". "+s}else Kr?.code&&At.setCode(Kr.code),At.fault(e||"Disconnected")}sh.previous=i,vr()}function vr(){const i=!!be.code&&(be.conn===rt.CONNECTED||be.conn===rt.RECONNECTING||be.conn===rt.CONNECTING&&be.isHost);if(Re("name").disabled=!!be.code,!i)return;const e=vt.phase==="countdown"||vt.phase==="playing";At.lobby({code:be.code,players:vt.players,selfId:be.id,hostId:be.isHost?be.id:vt.players[0]?.id,isHost:be.isHost,ready:be.ready,live:e,canStart:be.isHost&&!e,connecting:be.conn===rt.CONNECTING}),!_t&&(At.current==="main"||At.current==="join")&&At.show("lobby")}function yS(i){if(!fn.push(i,Ba()))return;vt=i;const e=i.sid+":"+i.round;e!==Jl&&(Jt.clear(),Jl=e,Ln.pending=[],Ln.me=ee=null);for(const t of i.events||[])Y0(t);Bi=vt.players.find(t=>t.id===be.id)||null,Bi?bS(Bi):Ln.me=ee=null;for(const t of i.players){if(t.id===be.id||Pn.has(t.id))continue;const n=Vd(t.color);n.root.position.set(t.x,t.y,t.z),jn.add(n.root),Pn.set(t.id,n)}for(const[t,n]of Pn)i.players.some(s=>s.id===t)||(jn.remove(n.root),n.dispose(),Pn.delete(t));if(G0.forEach((t,n)=>{t.visible=(i.pickups||0)>>n&1}),i.phase==="countdown"||i.phase==="playing")if(_t||ES(),i.phase==="countdown"){const t=Math.max(1,Math.ceil(i.countdown));N0()!==String(t)&&(ms(String(t),.9,!0),Tt.beep(!1))}else Ys==="countdown"&&(ms("GO",.9,!0),Tt.beep(!0));i.phase==="ended"&&Ys!=="ended"&&TS(),i.phase==="lobby"&&Ys!=="lobby"&&Ys!=="menu"&&Z0(),(i.phase==="lobby"||!_t)&&vr(),Ys=i.phase}function bS(i){const e=ee?{x:ee.x,y:ee.y,z:ee.z}:null,t=Ln.reconcile(i,vt.phase==="playing",performance.now());ee=Ln.me,t.viewReset?(ir.set(0,0,0),Yr.set(ee.x,ee.y,ee.z),ee.hp>0&&(yn=ee.yaw,dr=ee.pitch)):t.error&&e&&(t.snapped?(ir.set(0,0,0),Yr.set(ee.x,ee.y,ee.z)):(ir.add(ih.set(t.error.x,t.error.y,t.error.z)),Yr.sub(ih))),ee.yaw=yn,ee.pitch=dr}function Y0(i){if(Zs.has(i.eventId))return;Zs.add(i.eventId),Zs.size>3e3&&Zs.delete(Zs.values().next().value);const e=performance.now()/1e3;switch(i.type){case"shot":{if(Number.isFinite(i.t)&&fn.hostNow(Ba())-i.t>.45)break;const t=new R(i.point.x,i.point.y,i.point.z);if(i.id===be.id){i.hit&&(ma(i.part==="head"?"head":"hit",i.part==="head"?200:140),Tt.hit(i.part==="head"),Pn.get(i.hit)?.hit(),Jt.blood(t,new R(i.point.x-i.o.x,i.point.y-i.o.y,i.point.z-i.o.z).normalize(),i.part==="head"));break}const n=Pn.get(i.id);let s=new R(i.o.x,i.o.y-.2,i.o.z);if(n&&(n.flashAt=e,n.root.updateMatrixWorld(!0),s=new R(.06,1.33,-.95).applyMatrix4(n.root.matrixWorld),Jt.muzzle(s)),Jt.tracer(s,t,220),i.hit?(Jt.blood(t,t.clone().sub(s).normalize(),i.part==="head"),Pn.get(i.hit)?.hit()):Jt.impact(t,i.n),ee){const r=Math.hypot(i.o.x-ee.x,i.o.z-ee.z),o=Math.atan2(i.o.x-ee.x,i.o.z-ee.z)-yn;r<90&&Tt.shot(i.w,Math.max(1,r),Math.sin(o)*.8)}break}case"melee":if(i.id===be.id&&i.hit&&(ma(i.part==="head"?"head":"hit",180),Tt.hit(i.part==="head")),i.hit&&Pn.get(i.hit)?.hit(),i.id!==be.id&&ee){const t=vt.players.find(n=>n.id===i.id);t&&Math.hypot(t.x-ee.x,t.z-ee.z)<10&&Tt.swing()}break;case"damage":if(i.id===be.id){const t=i.from&&ee?Math.sin(Math.atan2(i.from.x-ee.x,i.from.z-ee.z)-yn):0;F0(i.from,i.by),H0.matches||(Xn.v=xt(Xn.v+t*1.3,-2,2)),Tt.hurt(t*.7)}break;case"kill":{O0(i,be.id);const t=Pn.get(i.id);t&&Jt.death(t.root.position,t.color),i.by===be.id&&i.id!==be.id&&(vS(i.name,i.part==="head"),Tt.kill(i.streak),ma("kill",280),i.streak>=3&&ms(["","","","TRIPLE KILL","RAMPAGE","UNSTOPPABLE"][Math.min(i.streak,5)]||"UNSTOPPABLE",1.6)),i.id===be.id&&(Vh=performance.now(),Gh=i.by?i.killer:"The Foundry",ls=i.by,W0=i.w,X0=i.part,Tt.death());break}case"respawn":Jt.respawn({x:i.x,y:i.y,z:i.z}),i.id===be.id&&(sr=.05,ls=null,Bh());break;case"pickup":i.id===be.id&&(ms("Ammo resupplied",1.2),Tt.pickup());break;case"reload":if(i.id!==be.id&&ee){const t=vt.players.find(n=>n.id===i.id);t&&Math.hypot(t.x-ee.x,t.z-ee.z)<12&&Tt.reload(i.w)}break;case"join":cs("",i.name+" joined",!0);break;case"leave":cs("",i.name+" left",!0);break;case"dropped":cs("",i.name+" lost connection",!0);break;case"reconnect":cs("",i.name+" reconnected",!0);break}}function j0(){return _t&&!ci&&Re("chatInput").hidden&&(zi||Oa||zh)&&ee&&ee.hp>0&&vt.phase==="playing"}const Hf=(i,e)=>!nn[e].melee&&i.ammo[e]+i.reserve[e]===0;function SS(){const i=j0();yn=Math.atan2(Math.sin(yn),Math.cos(yn)),i&&(ps||An.fire)&&ee&&Hf(ee,Rn)&&ee.reload<=0&&(Rn=Rn===0&&!Hf(ee,1)?1:2,ms(Rn===1?"Rifle empty, sidearm out":"Out of ammo, knife out",1.2));const e={seq:Ln.nextSeq(performance.now()),w:i&&Zt.has("KeyW"),s:i&&Zt.has("KeyS"),a:i&&Zt.has("KeyA"),d:i&&Zt.has("KeyD"),jump:i&&(Zt.has("Space")||An.jump),sprint:i&&(Zt.has("ShiftLeft")||Zt.has("ShiftRight")),crouch:i&&(Zt.has("ControlLeft")||Zt.has("ControlRight")||Zt.has("KeyC")),reload:i&&(Zt.has("KeyR")||An.reload),fire:i&&(ps||An.fire),aim:i&&_r,slot:Rn,yaw:Rf(yn),pitch:Rf(xt(dr,-1.5,1.5)),viewTime:Math.round(Ca()*1e3)/1e3};return An.fire=An.jump=An.reload=!1,e}function MS(){return vt.phase==="playing"?!0:vt.phase!=="countdown"||!Number.isFinite(vt.t)?!1:fn.hostNow(Ba())+(Bi?.ping||0)/1e3>=vt.t+vt.countdown}function Va(){Zt.clear(),ps=_r=Oa=!1,An.fire=An.jump=An.reload=!1,document.body.classList.remove("playing"),document.pointerLockElement===ds&&document.exitPointerLock()}async function xs(){Tt.ensure(),ci=!1,_t&&At.show(null),document.body.classList.add("playing");try{await ds.requestPointerLock({unadjustedMovement:!0})}catch{try{await ds.requestPointerLock()}catch{ms("Click the arena to lock your mouse",3)}}}function Ga(i=!1){_t&&(ci=!0,Va(),Re("pauseTitle").textContent=i?"MATCH LIVE":"PAUSED",Re("pauseText").textContent=i?"Lock your mouse to drop in.":"The match keeps running while you are here.",Re("resumeBtn").lastElementChild.textContent=i?"DROP IN":"RESUME",Re("scoreOverlay").hidden=!0,At.current!=="pause"&&!(At.current==="settings"&&At.back==="pause")&&At.show("pause"))}function ES(){_t=!0,ka=!1,$t.setMatch(!0),Ht.fov=rh(Gt.fov),Re("hud").hidden=!1,At.show(null),zi||Ga(!0)}function TS(){Va(),_t=!1,ci=!1,Re("hud").hidden=!0,Re("scoreOverlay").hidden=!0,$t.setMatch(!1);const i=Hh(),e=i.slice(0,3),t=!!be.code;Re("winner").textContent=e[0]?e[0].id===be.id?"YOU WIN":e[0].name+" wins":"MATCH OVER",$0(Re("resultRows")),Re("restartBtn").hidden=!be.isHost,Re("restartHint").hidden=be.isHost,Re("lobbyBtn").hidden=!t,Re("resultExit").textContent=t?"LEAVE ROOM":"MAIN MENU",At.show("results"),$t.showPodium(e),Re("podium").replaceChildren(...e.map((n,s)=>{const r=document.createElement("div"),o=document.createElement("i"),a=document.createElement("b"),c=document.createElement("span");return o.textContent=s+1,a.textContent=n.name,c.textContent=n.kills+(n.kills===1?" kill":" kills"),r.className="place p"+(s+1)+(n.id===be.id?" self":""),r.append(o,a,c),r}))}function Z0(){Va(),_t=!1,ci=!1,ka=!0,Re("hud").hidden=!0,$t.setMatch(!1),vr(),At.show("lobby")}function K0(i="main"){_t=!1,ci=!1,Va(),za(),Re("hud").hidden=!0,$t.setMatch(!1),At.show(i)}function Wh(){be.cleanup(),K0(),vr()}const J0=()=>(Re("name").value||"Strike One").trim().slice(0,18)||"Strike One";async function Q0(i,e){Kr={host:i,code:e},za(),Tt.ensure();try{await be.open(i,e,J0()),vr()}catch(t){Re("networkStatus").textContent=t.message}}At.onSolo=i=>{Kr=null,za(),be.practice(J0(),i),xs()};Re("hostBtn").onclick=()=>Q0(!0,"");Re("joinForm").onsubmit=i=>{if(i.preventDefault(),be.conn===rt.CONNECTING)return;const e=Re("roomCode").value;if(!/^[A-Z2-9]{6}$/.test(e)){At.fault("six-character"),Re("roomCode").focus();return}Q0(!1,e)};Re("startBtn").onclick=()=>{be.start(),xs()};Re("readyBtn").onclick=()=>be.setReady(!be.ready.has(be.id));Re("restartBtn").onclick=()=>{be.start(),xs()};Re("lobbyBtn").onclick=()=>{be.isHost?be.returnToLobby():Z0()};Re("resumeBtn").onclick=xs;Re("exitBtn").onclick=Wh;Re("resultExit").onclick=Wh;Re("leaveBtn").onclick=Wh;Re("copyCode").onclick=async()=>{let i="COPIED";try{await navigator.clipboard.writeText(be.code)}catch{getSelection().selectAllChildren(Re("codeDisplay")),i="PRESS CTRL+C"}Re("copyCode").textContent=i,setTimeout(()=>{Re("copyCode").textContent="COPY CODE"},1500)};Re("fullscreenBtn").onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{});At.onQuality=()=>{Ri=Gt.quality==="low"?1:Math.min(devicePixelRatio,Gt.quality==="high"?2:1.5),bt.shadowMap.enabled=Gt.quality!=="low",V0.setShadows(Gt.quality!=="low"),jn.traverse(i=>{i.material&&(i.material.needsUpdate=!0)}),xo()};document.addEventListener("pointerlockchange",()=>{const i=zi;zi=document.pointerLockElement===ds,i&&!zi&&_t&&Re("chatInput").hidden&&Ga()});document.addEventListener("pointerlockerror",()=>ms("This browser blocked mouse lock",3));document.addEventListener("mousemove",i=>{if(!_t||ci||!Re("chatInput").hidden||!zi&&!Oa)return;const e=xt(i.movementX||0,-400,400),t=xt(i.movementY||0,-400,400),n=ee?.aiming?nn[ee.weapon].adsSens:1,s=.00165*Gt.sensitivity*n*(Gt.fov/90);yn-=e*s,dr=xt(dr-t*s,-1.5,1.5),eh+=e,th+=t});ds.addEventListener("mousedown",i=>{if(!(!_t||ci)){if(!zi){xs();return}i.button===0&&(ps=!0,An.fire=!0),i.button===2&&(_r=!0)}});document.addEventListener("mouseup",i=>{Oa=!1,i.button===0&&(ps=!1),i.button===2&&(_r=!1)});ds.addEventListener("contextmenu",i=>i.preventDefault());document.addEventListener("wheel",i=>{j0()&&(Rn=(Rn+(i.deltaY>0?1:2))%3)},{passive:!0});document.addEventListener("keydown",i=>{if(i.target.matches("input")){i.target===Re("chatInput")&&(i.code==="Enter"&&(be.chat(i.target.value),i.target.value="",i.target.hidden=!0,xs()),i.code==="Escape"&&(i.target.hidden=!0,xs()));return}if(i.code==="F3"&&(i.preventDefault(),Re("netStats").hidden=!Re("netStats").hidden),!(!_t||ci)){if(i.code==="Enter"){Zt.clear(),ps=_r=!1,Re("chatInput").hidden=!1,document.exitPointerLock?.(),Re("chatInput").focus();return}if(["Tab","Space","ControlLeft","ControlRight","KeyW","KeyS","KeyA","KeyD"].includes(i.code)&&i.preventDefault(),i.code==="Tab"&&(Re("scoreOverlay").hidden=!1,ep()),i.code==="Escape"){i.preventDefault(),Ga();return}i.code==="KeyR"&&(An.reload=!0),i.code==="Space"&&(An.jump=!0),i.code==="Digit1"&&(Rn=0),i.code==="Digit2"&&(Rn=1),i.code==="Digit3"&&(Rn=2),i.code==="KeyQ"&&(Rn=Rn===0?1:0),Zt.add(i.code)}});document.addEventListener("keyup",i=>{Zt.delete(i.code),i.code==="Tab"&&(Re("scoreOverlay").hidden=!0)});window.addEventListener("blur",()=>{Zt.clear(),ps=_r=!1,_t&&!zh&&Ga()});window.addEventListener("beforeunload",i=>{_t&&(i.preventDefault(),i.returnValue="")});window.addEventListener("pagehide",()=>be.cleanup());document.addEventListener("fullscreenchange",()=>{document.fullscreenElement?navigator.keyboard?.lock?.(["KeyW","KeyA","KeyS","KeyD","ControlLeft","ControlRight","Space","Tab"]).catch(()=>{}):navigator.keyboard?.unlock?.()});function xo(){bt.setPixelRatio(Ri),bt.setSize(innerWidth,innerHeight),Ht.aspect=_n.camera.aspect=innerWidth/innerHeight,Ht.updateProjectionMatrix(),_n.camera.updateProjectionMatrix()}window.addEventListener("resize",xo);xo();const rh=i=>Xt.radToDeg(2*Math.atan(Math.tan(Xt.degToRad(i)/2)*.75));function CS(i){if(i.melee){_n.fire(),Tt.swing();return}const e=nn[ee.weapon];_n.fire(),Tt.shot(ee.weapon),jr+=.02*(ee.aiming?.5:1),Zr+=(Math.random()-.5)*.006;const t=Pb(i.origin,i.dir,e.range),n=[];for(const c of vt.players)if(c.id!==be.id&&c.hp>0&&c.connected!==!1){const l=fn.sample(c.id,Ca());l&&n.push(l)}const s=Lb(i.origin,i.dir,t.t,n),r=s.target?s.t:t.t,o=q0.set(i.origin.x+i.dir.x*r,i.origin.y+i.dir.y*r,i.origin.z+i.dir.z*r).clone(),a=_n.muzzleWorld(Ht);Jt.tracer(a,o,300),Jt.muzzle(a,!0),!s.target&&r<e.range-.5&&Jt.impact(o,t.normal)}function wS(i){i&&(i.fired&&CS(i),i.empty&&Tt.dry(),i.reloadStart&&Tt.reload(ee.weapon),i.swapped&&Tt.swap(),i.jumped&&(Tt.jump(),_n.jump()),i.landed&&(Tt.land(i.impact),_n.land(i.impact),sr=Math.min(.12,i.impact*.008)),i.slid&&Tt.slide())}function ep(){$0(Re("scoreRows")),yt(Re("scoreMeta"),(be.code?"Room "+be.code:"Solo training")+", "+vt.players.length+(be.code?" of 12":" players"))}function AS(){const i=be.isHost?0:Bi?.ping||0;if(B0({state:vt,me:ee,serverMe:Bi,ping:i,leader:Hh()[0],selfId:be.id,killer:{id:ls,name:Gh,weapon:W0,part:X0},telemetry:rr+" fps, "+(be.isHost?be.code?"host":"local":i+" ms")}),Re("scoreOverlay").hidden||ep(),!Re("netStats").hidden){const e=performance.now(),t=be.metrics,n=Ln.stats;if(e-mi.t>1e3){const s=(e-mi.t)/1e3;Object.assign(mi,{inRate:(t.bytesIn-mi.bytesIn)/s,outRate:(t.bytesOut-mi.bytesOut)/s,snapRate:(t.snapshots-mi.snapshots)/s,t:e,bytesIn:t.bytesIn,bytesOut:t.bytesOut,snapshots:t.snapshots})}Re("netStats").textContent=[`fps ${rr}  frame ${nh.toFixed(1)} ms  conn ${be.conn}`,`ping ${i} ms  ack delay ${n.ackDelayMs.toFixed(0)} ms  pending ${Ln.pending.length}`,`correction last ${(n.lastError*100).toFixed(1)} cm  max ${(n.maxError*100).toFixed(1)} cm  avg ${(n.samples?n.sumError/n.samples*100:0).toFixed(2)} cm  snaps ${n.snaps}`,`snapshots in ${fn.stats.accepted}  stale ${fn.stats.rejectedStale}  foreign ${fn.stats.rejectedSession}`,be.isHost?`host tick ${t.tickMs.toFixed(3)} ms (max ${t.tickMaxMs.toFixed(2)})  snapshot ${t.snapshotBytes} B  ${mi.snapRate.toFixed(0)}/s`:`state channel ${t.stateChannel?"unreliable":"reliable fallback"}`,`net out ${(mi.outRate/1024).toFixed(1)} KB/s  in ${(mi.inRate/1024).toFixed(1)} KB/s  dropped ${t.dropped}  rejected ${t.rejected}`,`gpu geo ${bt.info.memory.geometries}  tex ${bt.info.memory.textures}  calls ${bt.info.render.calls}`].join(`
`)}}const Vc=new R;function RS(){At.current==="results"&&[...Re("podium").children].forEach((i,e)=>{$t.podiumPoint(e,Vc)&&(i.style.transform=`translate(${Math.round(Vc.x*innerWidth)}px, ${Math.round(Vc.y*innerHeight)}px) translate(-50%, -100%)`)})}function tp(i){requestAnimationFrame(tp);const e=Math.max(0,(i-Gf)/1e3),t=Math.min(.05,e);Gf=i;const n=i/1e3;Jt.update(e),js+=Math.min(.25,e);let s=0;for(;js>=tr&&s<15;){if(js-=tr,s++,!_t||!ee)continue;Yr.set(ee.x,ee.y,ee.z);const c=SS();wS(Ln.step(c,MS())),Ql.push(c)}s===15&&(js=0),be.sendCommands(Ql.splice(0),Ln.pending),jr=Xt.damp(jr,0,18,t),Zr=Xt.damp(Zr,0,14,t);const r=Xn.v+Oc*Xn.x,o=Math.exp(-Oc*t);if(Xn.x=(Xn.x+r*t)*o,Xn.v=(Xn.v-Oc*r*t)*o,sr=Xt.damp(sr,0,9,t),ir.multiplyScalar(Math.exp(-14*t)),_t&&ee){ee.yaw=yn;const c=js/tr;zf.set(ee.x,ee.y,ee.z);const l=ih.lerpVectors(Yr,zf,c).add(ir);ea=Xt.damp(ea,ee.height-qt.eye,16,t);const h=Math.hypot(ee.vx,ee.vz);ee.ground&&ee.hp>0&&ee.slide<=0&&(kc+=h*t,kc>(ee.sprinting?2.6:2.2)&&(kc=0,ee.crouched||Tt.step(Math.min(1.2,h/8))));const u=ee.hp<=0,f=u?performance.now()-Vh:0,d=u?Math.min(1,f/600):0;Gr=Xt.damp(Gr,(ee.slide>0?.06:0)+(H0.matches?0:d*.5),8,t);const g=u&&ls&&ls!==be.id?vt.players.find(v=>v.id===ls):null;if(g&&g.hp>0&&f>900){const v=fn.sample(g.id,Ca())||g,S=q0.set(v.x+Math.sin(v.yaw)*3.4,v.y+2.6,v.z+Math.cos(v.yaw)*3.4);Ht.position.lerp(S,1-Math.exp(-5*t)),Ht.lookAt(v.x,v.y+1.3,v.z),Gr=0}else Ht.position.set(l.x,l.y+ea-sr-d*(ea-.35),l.z),Ht.rotation.set(xt(dr+(ee.recoil||0)+jr,-1.55,1.55),yn+(ee.recoilYaw||0)+Zr,Gr+Xn.x);const _=ee.aiming?nn[ee.weapon].adsZoom:1,m=rh(Gt.fov)/_+(ee.sprinting?3:0)+(ee.slide>0?5:0);Ht.fov=Xt.damp(Ht.fov,m,14,t),Ht.updateProjectionMatrix(),_n.setWeapon(ee.weapon);const p=ee.vx*Math.cos(yn)-ee.vz*Math.sin(yn),x=nn[ee.weapon];_n.update(t,{speed:h,ground:ee.ground,sprinting:ee.sprinting,aiming:ee.aiming,crouched:ee.crouched,swap:ee.swap,dead:u,lookDX:eh,lookDY:th,strafe:p,reloadT:ee.reload>0&&x.reload?1-ee.reload/x.reload:-1}),eh=th=0,Vf=6+Nd(ee)*520+(ee.cooldown>0?3:0)}else $t.playerFov=rh(Gt.fov),$t.update(t,n);const a=Ca();for(const c of vt.players){const l=Pn.get(c.id);if(!l)continue;const h=fn.sampleSmoothed(c.id,a)||c;l.update(h,t,n,Ht.position),(h.connected===!1||At.current==="results")&&(l.root.visible=!1)}for(const c of G0)c.visible&&(c.rotation.y=n*1.2,c.children[0].position.y=c.children[1].position.y=Math.sin(n*2.4)*.05);bt.clear(),bt.render(jn,Ht),_t&&ee&&_n.lowered<.98&&(bt.clearDepth(),bt.render(_n.scene,_n.camera)),_t||($t.renderArmory(t),RS()),k0({now:performance.now(),me:ee,yaw:yn,gap:Vf,aim:_n.aim,playing:_t}),Bc+=t,Bc>.1&&_t&&(AS(),Bc=0),zc++,ta+=e,nh=nh*.9+e*1e3*.1,ta>1&&(rr=Math.round(zc/ta),Gt.quality==="auto"&&_t&&(rr<50&&Ri>.75?(Ri=Math.max(.75,Ri-.15),xo()):rr>58&&Ri<Math.min(devicePixelRatio,1.5)&&(Ri=Math.min(Math.min(devicePixelRatio,1.5),Ri+.05),xo())),zc=0,ta=0)}At.show("main",{focus:!1});$t.update(0,0);bt.clear();bt.render(jn,Ht);Re("engineLoading").hidden=!0;document.body.dataset.engine="ready";requestAnimationFrame(tp);$t.prewarmMatch();$t.startIntro();window.blackoutDiagnostics=()=>({renderer:{...bt.info.render},memory:{...bt.info.memory},programs:bt.info.programs?.length,phase:vt.phase,room:be.code,isHost:be.isHost,fps:rr,locked:zi,effects:{tracers:Jt.t.filter(i=>i.life>0).length,emitted:Jt.tracerCount,max:Jt.maxT},conn:be.conn,sid:fn.sid,round:vt.round,soldiers:Pn.size,me:ee&&{x:ee.x,y:ee.y,z:ee.z,hp:ee.hp,ammo:ee.ammo,reserve:ee.reserve,weapon:ee.weapon,ground:ee.ground,aiming:ee.aiming,kills:Bi?.kills,height:ee.height,slide:ee.slide,protect:ee.protect},pending:Ln.pending.length,prediction:{...Ln.stats},interpolation:{...fn.stats},net:{...be.metrics},paused:ci,playing:_t,chatHidden:Re("chatInput").hidden,qaControl:zh,inLobbyView:ka,players:vt.players.map(i=>({id:i.id,name:i.name,x:i.x,y:i.y,z:i.z,hp:i.hp,kills:i.kills,deaths:i.deaths,connected:i.connected}))});
