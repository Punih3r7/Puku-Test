(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();const oc="180",Bf=0,zc=1,kf=2,yu=1,Su=2,hi=3,Ci=0,je=1,qe=2,Xe=0,Zi=1,Ri=2,Nc=3,Fc=4,wu=5,On=100,Hf=101,Vf=102,Gf=103,Wf=104,io=200,Xf=201,qf=202,Yf=203,Ya=204,Za=205,$a=206,Zf=207,ja=208,$f=209,jf=210,Kf=211,Jf=212,Qf=213,td=214,Ka=0,Ja=1,Qa=2,Is=3,tl=4,el=5,nl=6,il=7,rc=0,ed=1,nd=2,Ti=0,bu=1,Eu=2,Tu=3,ac=4,Au=5,Cu=6,Ru=7,Pu=300,Ls=301,Us=302,sl=303,ol=304,Vr=306,pi=1e3,qi=1001,rl=1002,rn=1003,id=1004,Do=1005,Kn=1006,Jr=1007,Yi=1008,Gn=1009,Du=1010,Iu=1011,go=1012,lc=1013,ji=1014,Jn=1015,Vn=1016,cc=1017,hc=1018,zs=1020,Lu=35902,Uu=35899,zu=1021,Nu=1022,Pn=1023,xo=1026,Ns=1027,uc=1028,fc=1029,Fu=1030,dc=1031,pc=1033,gr=33776,xr=33777,vr=33778,_r=33779,al=35840,ll=35841,cl=35842,hl=35843,ul=36196,fl=37492,dl=37496,pl=37808,ml=37809,gl=37810,xl=37811,vl=37812,_l=37813,Ml=37814,yl=37815,Sl=37816,wl=37817,bl=37818,El=37819,Tl=37820,Al=37821,Cl=36492,Rl=36494,Pl=36495,Dl=36283,Il=36284,Ll=36285,Ul=36286,sd=3200,od=3201,Gr=0,rd=1,ui="",sn="srgb",Fs="srgb-linear",Cr="linear",_e="srgb",os=7680,Oc=519,ad=512,ld=513,cd=514,Ou=515,hd=516,ud=517,fd=518,dd=519,Bc=35044,Bu=35048,kc="300 es",Qn=2e3,Rr=2001;class Gs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const Ye=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Hc=1234567;const co=Math.PI/180,Os=180/Math.PI;function Ji(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ye[i&255]+Ye[i>>8&255]+Ye[i>>16&255]+Ye[i>>24&255]+"-"+Ye[t&255]+Ye[t>>8&255]+"-"+Ye[t>>16&15|64]+Ye[t>>24&255]+"-"+Ye[e&63|128]+Ye[e>>8&255]+"-"+Ye[e>>16&255]+Ye[e>>24&255]+Ye[n&255]+Ye[n>>8&255]+Ye[n>>16&255]+Ye[n>>24&255]).toLowerCase()}function ae(i,t,e){return Math.max(t,Math.min(e,i))}function mc(i,t){return(i%t+t)%t}function pd(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function md(i,t,e){return i!==t?(e-i)/(t-i):0}function ho(i,t,e){return(1-e)*i+e*t}function gd(i,t,e,n){return ho(i,t,1-Math.exp(-e*n))}function xd(i,t=1){return t-Math.abs(mc(i,t*2)-t)}function vd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function _d(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Md(i,t){return i+Math.floor(Math.random()*(t-i+1))}function yd(i,t){return i+Math.random()*(t-i)}function Sd(i){return i*(.5-Math.random())}function wd(i){i!==void 0&&(Hc=i);let t=Hc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function bd(i){return i*co}function Ed(i){return i*Os}function Td(i){return(i&i-1)===0&&i!==0}function Ad(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Cd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Rd(i,t,e,n,s){const o=Math.cos,r=Math.sin,a=o(e/2),l=r(e/2),h=o((t+n)/2),c=r((t+n)/2),u=o((t-n)/2),p=r((t-n)/2),f=o((n-t)/2),x=r((n-t)/2);switch(s){case"XYX":i.set(a*c,l*u,l*p,a*h);break;case"YZY":i.set(l*p,a*c,l*u,a*h);break;case"ZXZ":i.set(l*u,l*p,a*c,a*h);break;case"XZX":i.set(a*c,l*x,l*f,a*h);break;case"YXY":i.set(l*f,a*c,l*x,a*h);break;case"ZYZ":i.set(l*x,l*f,a*c,a*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ws(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function en(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Pd={DEG2RAD:co,RAD2DEG:Os,generateUUID:Ji,clamp:ae,euclideanModulo:mc,mapLinear:pd,inverseLerp:md,lerp:ho,damp:gd,pingpong:xd,smoothstep:vd,smootherstep:_d,randInt:Md,randFloat:yd,randFloatSpread:Sd,seededRandom:wd,degToRad:bd,radToDeg:Ed,isPowerOfTwo:Td,ceilPowerOfTwo:Ad,floorPowerOfTwo:Cd,setQuaternionFromProperEuler:Rd,normalize:en,denormalize:ws};class At{constructor(t=0,e=0){At.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*s+t.x,this.y=o*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Pi{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,o,r,a){let l=n[s+0],h=n[s+1],c=n[s+2],u=n[s+3];const p=o[r+0],f=o[r+1],x=o[r+2],M=o[r+3];if(a===0){t[e+0]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u;return}if(a===1){t[e+0]=p,t[e+1]=f,t[e+2]=x,t[e+3]=M;return}if(u!==M||l!==p||h!==f||c!==x){let g=1-a;const d=l*p+h*f+c*x+u*M,m=d>=0?1:-1,_=1-d*d;if(_>Number.EPSILON){const E=Math.sqrt(_),A=Math.atan2(E,d*m);g=Math.sin(g*A)/E,a=Math.sin(a*A)/E}const v=a*m;if(l=l*g+p*v,h=h*g+f*v,c=c*g+x*v,u=u*g+M*v,g===1-a){const E=1/Math.sqrt(l*l+h*h+c*c+u*u);l*=E,h*=E,c*=E,u*=E}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,o,r){const a=n[s],l=n[s+1],h=n[s+2],c=n[s+3],u=o[r],p=o[r+1],f=o[r+2],x=o[r+3];return t[e]=a*x+c*u+l*f-h*p,t[e+1]=l*x+c*p+h*u-a*f,t[e+2]=h*x+c*f+a*p-l*u,t[e+3]=c*x-a*u-l*p-h*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,l=Math.sin,h=a(n/2),c=a(s/2),u=a(o/2),p=l(n/2),f=l(s/2),x=l(o/2);switch(r){case"XYZ":this._x=p*c*u+h*f*x,this._y=h*f*u-p*c*x,this._z=h*c*x+p*f*u,this._w=h*c*u-p*f*x;break;case"YXZ":this._x=p*c*u+h*f*x,this._y=h*f*u-p*c*x,this._z=h*c*x-p*f*u,this._w=h*c*u+p*f*x;break;case"ZXY":this._x=p*c*u-h*f*x,this._y=h*f*u+p*c*x,this._z=h*c*x+p*f*u,this._w=h*c*u-p*f*x;break;case"ZYX":this._x=p*c*u-h*f*x,this._y=h*f*u+p*c*x,this._z=h*c*x-p*f*u,this._w=h*c*u+p*f*x;break;case"YZX":this._x=p*c*u+h*f*x,this._y=h*f*u+p*c*x,this._z=h*c*x-p*f*u,this._w=h*c*u-p*f*x;break;case"XZY":this._x=p*c*u-h*f*x,this._y=h*f*u-p*c*x,this._z=h*c*x+p*f*u,this._w=h*c*u+p*f*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],o=e[8],r=e[1],a=e[5],l=e[9],h=e[2],c=e[6],u=e[10],p=n+a+u;if(p>0){const f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(c-l)*f,this._y=(o-h)*f,this._z=(r-s)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(c-l)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(o+h)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(o-h)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(l+c)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(r-s)/f,this._x=(o+h)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,o=t._z,r=t._w,a=e._x,l=e._y,h=e._z,c=e._w;return this._x=n*c+r*a+s*h-o*l,this._y=s*c+r*l+o*a-n*h,this._z=o*c+r*h+n*l-s*a,this._w=r*c-n*a-s*l-o*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,o=this._z,r=this._w;let a=r*t._w+n*t._x+s*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=s,this._z=o,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*o+e*this._z,this.normalize(),this}const h=Math.sqrt(l),c=Math.atan2(h,a),u=Math.sin((1-e)*c)/h,p=Math.sin(e*c)/h;return this._w=r*u+this._w*p,this._x=n*u+this._x*p,this._y=s*u+this._y*p,this._z=o*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class X{constructor(t=0,e=0,n=0){X.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Vc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Vc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*s,this.y=o[1]*e+o[4]*n+o[7]*s,this.z=o[2]*e+o[5]*n+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,o=t.x,r=t.y,a=t.z,l=t.w,h=2*(r*s-a*n),c=2*(a*e-o*s),u=2*(o*n-r*e);return this.x=e+l*h+r*u-a*c,this.y=n+l*c+a*h-o*u,this.z=s+l*u+o*c-r*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s,this.y=o[1]*e+o[5]*n+o[9]*s,this.z=o[2]*e+o[6]*n+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,o=t.z,r=e.x,a=e.y,l=e.z;return this.x=s*l-o*a,this.y=o*r-n*l,this.z=n*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Qr.copy(this).projectOnVector(t),this.sub(Qr)}reflect(t){return this.sub(Qr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Qr=new X,Vc=new Pi;class se{constructor(t,e,n,s,o,r,a,l,h){se.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,l,h)}set(t,e,n,s,o,r,a,l,h){const c=this.elements;return c[0]=t,c[1]=s,c[2]=a,c[3]=e,c[4]=o,c[5]=l,c[6]=n,c[7]=r,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[3],l=n[6],h=n[1],c=n[4],u=n[7],p=n[2],f=n[5],x=n[8],M=s[0],g=s[3],d=s[6],m=s[1],_=s[4],v=s[7],E=s[2],A=s[5],C=s[8];return o[0]=r*M+a*m+l*E,o[3]=r*g+a*_+l*A,o[6]=r*d+a*v+l*C,o[1]=h*M+c*m+u*E,o[4]=h*g+c*_+u*A,o[7]=h*d+c*v+u*C,o[2]=p*M+f*m+x*E,o[5]=p*g+f*_+x*A,o[8]=p*d+f*v+x*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],h=t[7],c=t[8];return e*r*c-e*a*h-n*o*c+n*a*l+s*o*h-s*r*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],h=t[7],c=t[8],u=c*r-a*h,p=a*l-c*o,f=h*o-r*l,x=e*u+n*p+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/x;return t[0]=u*M,t[1]=(s*h-c*n)*M,t[2]=(a*n-s*r)*M,t[3]=p*M,t[4]=(c*e-s*l)*M,t[5]=(s*o-a*e)*M,t[6]=f*M,t[7]=(n*l-h*e)*M,t[8]=(r*e-n*o)*M,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,o,r,a){const l=Math.cos(o),h=Math.sin(o);return this.set(n*l,n*h,-n*(l*r+h*a)+r+t,-s*h,s*l,-s*(-h*r+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ta.makeScale(t,e)),this}rotate(t){return this.premultiply(ta.makeRotation(-t)),this}translate(t,e){return this.premultiply(ta.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ta=new se;function ku(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Pr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Dd(){const i=Pr("canvas");return i.style.display="block",i}const Gc={};function vo(i){i in Gc||(Gc[i]=!0,console.warn(i))}function Id(i,t,e){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}const Wc=new se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xc=new se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ld(){const i={enabled:!0,workingColorSpace:Fs,spaces:{},convert:function(s,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===_e&&(s.r=di(s.r),s.g=di(s.g),s.b=di(s.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===_e&&(s.r=Ps(s.r),s.g=Ps(s.g),s.b=Ps(s.b))),s},workingToColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},colorSpaceToWorking:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ui?Cr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,r){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,o){return vo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,o)},toWorkingColorSpace:function(s,o){return vo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,o)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Fs]:{primaries:t,whitePoint:n,transfer:Cr,toXYZ:Wc,fromXYZ:Xc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:t,whitePoint:n,transfer:_e,toXYZ:Wc,fromXYZ:Xc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}}),i}const fe=Ld();function di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ps(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let rs;class Ud{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{rs===void 0&&(rs=Pr("canvas")),rs.width=t.width,rs.height=t.height;const s=rs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=rs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Pr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=di(o[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(di(e[n]/255)*255):e[n]=di(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let zd=0;class gc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=Ji(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(ea(s[r].image)):o.push(ea(s[r]))}else o=ea(s);n.url=o}return e||(t.images[this.uuid]=n),n}}function ea(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ud.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Nd=0;const na=new X;class Ke extends Gs{constructor(t=Ke.DEFAULT_IMAGE,e=Ke.DEFAULT_MAPPING,n=qi,s=qi,o=Kn,r=Yi,a=Pn,l=Gn,h=Ke.DEFAULT_ANISOTROPY,c=ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=Ji(),this.name="",this.source=new gc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=l,this.offset=new At(0,0),this.repeat=new At(1,1),this.center=new At(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(na).x}get height(){return this.source.getSize(na).y}get depth(){return this.source.getSize(na).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Pu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case pi:t.x=t.x-Math.floor(t.x);break;case qi:t.x=t.x<0?0:1;break;case rl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case pi:t.y=t.y-Math.floor(t.y);break;case qi:t.y=t.y<0?0:1;break;case rl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ke.DEFAULT_IMAGE=null;Ke.DEFAULT_MAPPING=Pu;Ke.DEFAULT_ANISOTROPY=1;class ye{constructor(t=0,e=0,n=0,s=1){ye.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,o;const l=t.elements,h=l[0],c=l[4],u=l[8],p=l[1],f=l[5],x=l[9],M=l[2],g=l[6],d=l[10];if(Math.abs(c-p)<.01&&Math.abs(u-M)<.01&&Math.abs(x-g)<.01){if(Math.abs(c+p)<.1&&Math.abs(u+M)<.1&&Math.abs(x+g)<.1&&Math.abs(h+f+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(h+1)/2,v=(f+1)/2,E=(d+1)/2,A=(c+p)/4,C=(u+M)/4,P=(x+g)/4;return _>v&&_>E?_<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(_),s=A/n,o=C/n):v>E?v<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(v),n=A/s,o=P/s):E<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(E),n=C/o,s=P/o),this.set(n,s,o,e),this}let m=Math.sqrt((g-x)*(g-x)+(u-M)*(u-M)+(p-c)*(p-c));return Math.abs(m)<.001&&(m=1),this.x=(g-x)/m,this.y=(u-M)/m,this.z=(p-c)/m,this.w=Math.acos((h+f+d-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Fd extends Gs{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e);const s={width:t,height:e,depth:n.depth},o=new Ke(s);this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Kn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new gc(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class yn extends Fd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Hu extends Ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Od extends Ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Qi{constructor(t=new X(1/0,1/0,1/0),e=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ln.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ln.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Ln.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,Ln):Ln.fromBufferAttribute(o,r),Ln.applyMatrix4(t.matrixWorld),this.expandByPoint(Ln);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Io.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Io.copy(n.boundingBox)),Io.applyMatrix4(t.matrixWorld),this.union(Io)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ln),Ln.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(js),Lo.subVectors(this.max,js),as.subVectors(t.a,js),ls.subVectors(t.b,js),cs.subVectors(t.c,js),vi.subVectors(ls,as),_i.subVectors(cs,ls),Ni.subVectors(as,cs);let e=[0,-vi.z,vi.y,0,-_i.z,_i.y,0,-Ni.z,Ni.y,vi.z,0,-vi.x,_i.z,0,-_i.x,Ni.z,0,-Ni.x,-vi.y,vi.x,0,-_i.y,_i.x,0,-Ni.y,Ni.x,0];return!ia(e,as,ls,cs,Lo)||(e=[1,0,0,0,1,0,0,0,1],!ia(e,as,ls,cs,Lo))?!1:(Uo.crossVectors(vi,_i),e=[Uo.x,Uo.y,Uo.z],ia(e,as,ls,cs,Lo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ln).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ln).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(oi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const oi=[new X,new X,new X,new X,new X,new X,new X,new X],Ln=new X,Io=new Qi,as=new X,ls=new X,cs=new X,vi=new X,_i=new X,Ni=new X,js=new X,Lo=new X,Uo=new X,Fi=new X;function ia(i,t,e,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){Fi.fromArray(i,o);const a=s.x*Math.abs(Fi.x)+s.y*Math.abs(Fi.y)+s.z*Math.abs(Fi.z),l=t.dot(Fi),h=e.dot(Fi),c=n.dot(Fi);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>a)return!1}return!0}const Bd=new Qi,Ks=new X,sa=new X;class Co{constructor(t=new X,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Bd.setFromPoints(t).getCenter(n);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ks.subVectors(t,this.center);const e=Ks.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ks,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(sa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ks.copy(t.center).add(sa)),this.expandByPoint(Ks.copy(t.center).sub(sa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const ri=new X,oa=new X,zo=new X,Mi=new X,ra=new X,No=new X,aa=new X;class Vu{constructor(t=new X,e=new X(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ri)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ri.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ri.copy(this.origin).addScaledVector(this.direction,e),ri.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){oa.copy(t).add(e).multiplyScalar(.5),zo.copy(e).sub(t).normalize(),Mi.copy(this.origin).sub(oa);const o=t.distanceTo(e)*.5,r=-this.direction.dot(zo),a=Mi.dot(this.direction),l=-Mi.dot(zo),h=Mi.lengthSq(),c=Math.abs(1-r*r);let u,p,f,x;if(c>0)if(u=r*l-a,p=r*a-l,x=o*c,u>=0)if(p>=-x)if(p<=x){const M=1/c;u*=M,p*=M,f=u*(u+r*p+2*a)+p*(r*u+p+2*l)+h}else p=o,u=Math.max(0,-(r*p+a)),f=-u*u+p*(p+2*l)+h;else p=-o,u=Math.max(0,-(r*p+a)),f=-u*u+p*(p+2*l)+h;else p<=-x?(u=Math.max(0,-(-r*o+a)),p=u>0?-o:Math.min(Math.max(-o,-l),o),f=-u*u+p*(p+2*l)+h):p<=x?(u=0,p=Math.min(Math.max(-o,-l),o),f=p*(p+2*l)+h):(u=Math.max(0,-(r*o+a)),p=u>0?o:Math.min(Math.max(-o,-l),o),f=-u*u+p*(p+2*l)+h);else p=r>0?-o:o,u=Math.max(0,-(r*p+a)),f=-u*u+p*(p+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(oa).addScaledVector(zo,p),f}intersectSphere(t,e){ri.subVectors(t.center,this.origin);const n=ri.dot(this.direction),s=ri.dot(ri)-n*n,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=n-r,l=n+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,o,r,a,l;const h=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,p=this.origin;return h>=0?(n=(t.min.x-p.x)*h,s=(t.max.x-p.x)*h):(n=(t.max.x-p.x)*h,s=(t.min.x-p.x)*h),c>=0?(o=(t.min.y-p.y)*c,r=(t.max.y-p.y)*c):(o=(t.max.y-p.y)*c,r=(t.min.y-p.y)*c),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),u>=0?(a=(t.min.z-p.z)*u,l=(t.max.z-p.z)*u):(a=(t.max.z-p.z)*u,l=(t.min.z-p.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ri)!==null}intersectTriangle(t,e,n,s,o){ra.subVectors(e,t),No.subVectors(n,t),aa.crossVectors(ra,No);let r=this.direction.dot(aa),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Mi.subVectors(this.origin,t);const l=a*this.direction.dot(No.crossVectors(Mi,No));if(l<0)return null;const h=a*this.direction.dot(ra.cross(Mi));if(h<0||l+h>r)return null;const c=-a*Mi.dot(aa);return c<0?null:this.at(c/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class he{constructor(t,e,n,s,o,r,a,l,h,c,u,p,f,x,M,g){he.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,l,h,c,u,p,f,x,M,g)}set(t,e,n,s,o,r,a,l,h,c,u,p,f,x,M,g){const d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=o,d[5]=r,d[9]=a,d[13]=l,d[2]=h,d[6]=c,d[10]=u,d[14]=p,d[3]=f,d[7]=x,d[11]=M,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new he().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/hs.setFromMatrixColumn(t,0).length(),o=1/hs.setFromMatrixColumn(t,1).length(),r=1/hs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),l=Math.cos(s),h=Math.sin(s),c=Math.cos(o),u=Math.sin(o);if(t.order==="XYZ"){const p=r*c,f=r*u,x=a*c,M=a*u;e[0]=l*c,e[4]=-l*u,e[8]=h,e[1]=f+x*h,e[5]=p-M*h,e[9]=-a*l,e[2]=M-p*h,e[6]=x+f*h,e[10]=r*l}else if(t.order==="YXZ"){const p=l*c,f=l*u,x=h*c,M=h*u;e[0]=p+M*a,e[4]=x*a-f,e[8]=r*h,e[1]=r*u,e[5]=r*c,e[9]=-a,e[2]=f*a-x,e[6]=M+p*a,e[10]=r*l}else if(t.order==="ZXY"){const p=l*c,f=l*u,x=h*c,M=h*u;e[0]=p-M*a,e[4]=-r*u,e[8]=x+f*a,e[1]=f+x*a,e[5]=r*c,e[9]=M-p*a,e[2]=-r*h,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){const p=r*c,f=r*u,x=a*c,M=a*u;e[0]=l*c,e[4]=x*h-f,e[8]=p*h+M,e[1]=l*u,e[5]=M*h+p,e[9]=f*h-x,e[2]=-h,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){const p=r*l,f=r*h,x=a*l,M=a*h;e[0]=l*c,e[4]=M-p*u,e[8]=x*u+f,e[1]=u,e[5]=r*c,e[9]=-a*c,e[2]=-h*c,e[6]=f*u+x,e[10]=p-M*u}else if(t.order==="XZY"){const p=r*l,f=r*h,x=a*l,M=a*h;e[0]=l*c,e[4]=-u,e[8]=h*c,e[1]=p*u+M,e[5]=r*c,e[9]=f*u-x,e[2]=x*u-f,e[6]=a*c,e[10]=M*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(kd,t,Hd)}lookAt(t,e,n){const s=this.elements;return xn.subVectors(t,e),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),yi.crossVectors(n,xn),yi.lengthSq()===0&&(Math.abs(n.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),yi.crossVectors(n,xn)),yi.normalize(),Fo.crossVectors(xn,yi),s[0]=yi.x,s[4]=Fo.x,s[8]=xn.x,s[1]=yi.y,s[5]=Fo.y,s[9]=xn.y,s[2]=yi.z,s[6]=Fo.z,s[10]=xn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[4],l=n[8],h=n[12],c=n[1],u=n[5],p=n[9],f=n[13],x=n[2],M=n[6],g=n[10],d=n[14],m=n[3],_=n[7],v=n[11],E=n[15],A=s[0],C=s[4],P=s[8],y=s[12],S=s[1],D=s[5],k=s[9],Y=s[13],w=s[2],R=s[6],z=s[10],V=s[14],I=s[3],N=s[7],Z=s[11],O=s[15];return o[0]=r*A+a*S+l*w+h*I,o[4]=r*C+a*D+l*R+h*N,o[8]=r*P+a*k+l*z+h*Z,o[12]=r*y+a*Y+l*V+h*O,o[1]=c*A+u*S+p*w+f*I,o[5]=c*C+u*D+p*R+f*N,o[9]=c*P+u*k+p*z+f*Z,o[13]=c*y+u*Y+p*V+f*O,o[2]=x*A+M*S+g*w+d*I,o[6]=x*C+M*D+g*R+d*N,o[10]=x*P+M*k+g*z+d*Z,o[14]=x*y+M*Y+g*V+d*O,o[3]=m*A+_*S+v*w+E*I,o[7]=m*C+_*D+v*R+E*N,o[11]=m*P+_*k+v*z+E*Z,o[15]=m*y+_*Y+v*V+E*O,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],o=t[12],r=t[1],a=t[5],l=t[9],h=t[13],c=t[2],u=t[6],p=t[10],f=t[14],x=t[3],M=t[7],g=t[11],d=t[15];return x*(+o*l*u-s*h*u-o*a*p+n*h*p+s*a*f-n*l*f)+M*(+e*l*f-e*h*p+o*r*p-s*r*f+s*h*c-o*l*c)+g*(+e*h*u-e*a*f-o*r*u+n*r*f+o*a*c-n*h*c)+d*(-s*a*c-e*l*u+e*a*p+s*r*u-n*r*p+n*l*c)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],h=t[7],c=t[8],u=t[9],p=t[10],f=t[11],x=t[12],M=t[13],g=t[14],d=t[15],m=u*g*h-M*p*h+M*l*f-a*g*f-u*l*d+a*p*d,_=x*p*h-c*g*h-x*l*f+r*g*f+c*l*d-r*p*d,v=c*M*h-x*u*h+x*a*f-r*M*f-c*a*d+r*u*d,E=x*u*l-c*M*l-x*a*p+r*M*p+c*a*g-r*u*g,A=e*m+n*_+s*v+o*E;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/A;return t[0]=m*C,t[1]=(M*p*o-u*g*o-M*s*f+n*g*f+u*s*d-n*p*d)*C,t[2]=(a*g*o-M*l*o+M*s*h-n*g*h-a*s*d+n*l*d)*C,t[3]=(u*l*o-a*p*o-u*s*h+n*p*h+a*s*f-n*l*f)*C,t[4]=_*C,t[5]=(c*g*o-x*p*o+x*s*f-e*g*f-c*s*d+e*p*d)*C,t[6]=(x*l*o-r*g*o-x*s*h+e*g*h+r*s*d-e*l*d)*C,t[7]=(r*p*o-c*l*o+c*s*h-e*p*h-r*s*f+e*l*f)*C,t[8]=v*C,t[9]=(x*u*o-c*M*o-x*n*f+e*M*f+c*n*d-e*u*d)*C,t[10]=(r*M*o-x*a*o+x*n*h-e*M*h-r*n*d+e*a*d)*C,t[11]=(c*a*o-r*u*o-c*n*h+e*u*h+r*n*f-e*a*f)*C,t[12]=E*C,t[13]=(c*M*s-x*u*s+x*n*p-e*M*p-c*n*g+e*u*g)*C,t[14]=(x*a*s-r*M*s-x*n*l+e*M*l+r*n*g-e*a*g)*C,t[15]=(r*u*s-c*a*s+c*n*l-e*u*l-r*n*p+e*a*p)*C,this}scale(t){const e=this.elements,n=t.x,s=t.y,o=t.z;return e[0]*=n,e[4]*=s,e[8]*=o,e[1]*=n,e[5]*=s,e[9]*=o,e[2]*=n,e[6]*=s,e[10]*=o,e[3]*=n,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),o=1-n,r=t.x,a=t.y,l=t.z,h=o*r,c=o*a;return this.set(h*r+n,h*a-s*l,h*l+s*a,0,h*a+s*l,c*a+n,c*l-s*r,0,h*l-s*a,c*l+s*r,o*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,o,r){return this.set(1,n,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,o=e._x,r=e._y,a=e._z,l=e._w,h=o+o,c=r+r,u=a+a,p=o*h,f=o*c,x=o*u,M=r*c,g=r*u,d=a*u,m=l*h,_=l*c,v=l*u,E=n.x,A=n.y,C=n.z;return s[0]=(1-(M+d))*E,s[1]=(f+v)*E,s[2]=(x-_)*E,s[3]=0,s[4]=(f-v)*A,s[5]=(1-(p+d))*A,s[6]=(g+m)*A,s[7]=0,s[8]=(x+_)*C,s[9]=(g-m)*C,s[10]=(1-(p+M))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let o=hs.set(s[0],s[1],s[2]).length();const r=hs.set(s[4],s[5],s[6]).length(),a=hs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],Un.copy(this);const h=1/o,c=1/r,u=1/a;return Un.elements[0]*=h,Un.elements[1]*=h,Un.elements[2]*=h,Un.elements[4]*=c,Un.elements[5]*=c,Un.elements[6]*=c,Un.elements[8]*=u,Un.elements[9]*=u,Un.elements[10]*=u,e.setFromRotationMatrix(Un),n.x=o,n.y=r,n.z=a,this}makePerspective(t,e,n,s,o,r,a=Qn,l=!1){const h=this.elements,c=2*o/(e-t),u=2*o/(n-s),p=(e+t)/(e-t),f=(n+s)/(n-s);let x,M;if(l)x=o/(r-o),M=r*o/(r-o);else if(a===Qn)x=-(r+o)/(r-o),M=-2*r*o/(r-o);else if(a===Rr)x=-r/(r-o),M=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return h[0]=c,h[4]=0,h[8]=p,h[12]=0,h[1]=0,h[5]=u,h[9]=f,h[13]=0,h[2]=0,h[6]=0,h[10]=x,h[14]=M,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,s,o,r,a=Qn,l=!1){const h=this.elements,c=2/(e-t),u=2/(n-s),p=-(e+t)/(e-t),f=-(n+s)/(n-s);let x,M;if(l)x=1/(r-o),M=r/(r-o);else if(a===Qn)x=-2/(r-o),M=-(r+o)/(r-o);else if(a===Rr)x=-1/(r-o),M=-o/(r-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return h[0]=c,h[4]=0,h[8]=0,h[12]=p,h[1]=0,h[5]=u,h[9]=0,h[13]=f,h[2]=0,h[6]=0,h[10]=x,h[14]=M,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const hs=new X,Un=new he,kd=new X(0,0,0),Hd=new X(1,1,1),yi=new X,Fo=new X,xn=new X,qc=new he,Yc=new Pi;class Ce{constructor(t=0,e=0,n=0,s=Ce.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],l=s[1],h=s[5],c=s[9],u=s[2],p=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(p,h),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,o),this._z=0);break;case"ZXY":this._x=Math.asin(ae(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,h)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-ae(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,h));break;case"YZX":this._z=Math.asin(ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,o)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ae(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(p,h),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-c,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return qc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(qc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Yc.setFromEuler(this),this.setFromQuaternion(Yc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ce.DEFAULT_ORDER="XYZ";class xc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Vd=0;const Zc=new X,us=new Pi,ai=new he,Oo=new X,Js=new X,Gd=new X,Wd=new Pi,$c=new X(1,0,0),jc=new X(0,1,0),Kc=new X(0,0,1),Jc={type:"added"},Xd={type:"removed"},fs={type:"childadded",child:null},la={type:"childremoved",child:null};class Fe extends Gs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=Ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Fe.DEFAULT_UP.clone();const t=new X,e=new Ce,n=new Pi,s=new X(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new he},normalMatrix:{value:new se}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=Fe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return us.setFromAxisAngle(t,e),this.quaternion.multiply(us),this}rotateOnWorldAxis(t,e){return us.setFromAxisAngle(t,e),this.quaternion.premultiply(us),this}rotateX(t){return this.rotateOnAxis($c,t)}rotateY(t){return this.rotateOnAxis(jc,t)}rotateZ(t){return this.rotateOnAxis(Kc,t)}translateOnAxis(t,e){return Zc.copy(t).applyQuaternion(this.quaternion),this.position.add(Zc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis($c,t)}translateY(t){return this.translateOnAxis(jc,t)}translateZ(t){return this.translateOnAxis(Kc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ai.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Oo.copy(t):Oo.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ai.lookAt(Js,Oo,this.up):ai.lookAt(Oo,Js,this.up),this.quaternion.setFromRotationMatrix(ai),s&&(ai.extractRotation(s.matrixWorld),us.setFromRotationMatrix(ai),this.quaternion.premultiply(us.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Jc),fs.child=t,this.dispatchEvent(fs),fs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Xd),la.child=t,this.dispatchEvent(la),la.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ai.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ai.multiply(t.parent.matrixWorld)),t.applyMatrix4(ai),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Jc),fs.child=t,this.dispatchEvent(fs),fs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Js,t,Gd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Js,Wd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){const u=l[h];o(t.shapes,u)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,h=this.material.length;l<h;l++)a.push(o(t.materials,this.material[l]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(o(t.animations,l))}}if(e){const a=r(t.geometries),l=r(t.materials),h=r(t.textures),c=r(t.images),u=r(t.shapes),p=r(t.skeletons),f=r(t.animations),x=r(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=s,n;function r(a){const l=[];for(const h in a){const c=a[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Fe.DEFAULT_UP=new X(0,1,0);Fe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const zn=new X,li=new X,ca=new X,ci=new X,ds=new X,ps=new X,Qc=new X,ha=new X,ua=new X,fa=new X,da=new ye,pa=new ye,ma=new ye;class Bn{constructor(t=new X,e=new X,n=new X){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),zn.subVectors(t,e),s.cross(zn);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,n,s,o){zn.subVectors(s,e),li.subVectors(n,e),ca.subVectors(t,e);const r=zn.dot(zn),a=zn.dot(li),l=zn.dot(ca),h=li.dot(li),c=li.dot(ca),u=r*h-a*a;if(u===0)return o.set(0,0,0),null;const p=1/u,f=(h*l-a*c)*p,x=(r*c-a*l)*p;return o.set(1-f-x,x,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ci)===null?!1:ci.x>=0&&ci.y>=0&&ci.x+ci.y<=1}static getInterpolation(t,e,n,s,o,r,a,l){return this.getBarycoord(t,e,n,s,ci)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,ci.x),l.addScaledVector(r,ci.y),l.addScaledVector(a,ci.z),l)}static getInterpolatedAttribute(t,e,n,s,o,r){return da.setScalar(0),pa.setScalar(0),ma.setScalar(0),da.fromBufferAttribute(t,e),pa.fromBufferAttribute(t,n),ma.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(da,o.x),r.addScaledVector(pa,o.y),r.addScaledVector(ma,o.z),r}static isFrontFacing(t,e,n,s){return zn.subVectors(n,e),li.subVectors(t,e),zn.cross(li).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return zn.subVectors(this.c,this.b),li.subVectors(this.a,this.b),zn.cross(li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Bn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Bn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,o){return Bn.getInterpolation(t,this.a,this.b,this.c,e,n,s,o)}containsPoint(t){return Bn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Bn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,o=this.c;let r,a;ds.subVectors(s,n),ps.subVectors(o,n),ha.subVectors(t,n);const l=ds.dot(ha),h=ps.dot(ha);if(l<=0&&h<=0)return e.copy(n);ua.subVectors(t,s);const c=ds.dot(ua),u=ps.dot(ua);if(c>=0&&u<=c)return e.copy(s);const p=l*u-c*h;if(p<=0&&l>=0&&c<=0)return r=l/(l-c),e.copy(n).addScaledVector(ds,r);fa.subVectors(t,o);const f=ds.dot(fa),x=ps.dot(fa);if(x>=0&&f<=x)return e.copy(o);const M=f*h-l*x;if(M<=0&&h>=0&&x<=0)return a=h/(h-x),e.copy(n).addScaledVector(ps,a);const g=c*x-f*u;if(g<=0&&u-c>=0&&f-x>=0)return Qc.subVectors(o,s),a=(u-c)/(u-c+(f-x)),e.copy(s).addScaledVector(Qc,a);const d=1/(g+M+p);return r=M*d,a=p*d,e.copy(n).addScaledVector(ds,r).addScaledVector(ps,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Gu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Si={h:0,s:0,l:0},Bo={h:0,s:0,l:0};function ga(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class It{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,fe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=fe.workingColorSpace){if(t=mc(t,1),e=ae(e,0,1),n=ae(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=ga(r,o,t+1/3),this.g=ga(r,o,t),this.b=ga(r,o,t-1/3)}return fe.colorSpaceToWorking(this,s),this}setStyle(t,e=sn){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=sn){const n=Gu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=di(t.r),this.g=di(t.g),this.b=di(t.b),this}copyLinearToSRGB(t){return this.r=Ps(t.r),this.g=Ps(t.g),this.b=Ps(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=sn){return fe.workingToColorSpace(Ze.copy(this),t),Math.round(ae(Ze.r*255,0,255))*65536+Math.round(ae(Ze.g*255,0,255))*256+Math.round(ae(Ze.b*255,0,255))}getHexString(t=sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.workingToColorSpace(Ze.copy(this),e);const n=Ze.r,s=Ze.g,o=Ze.b,r=Math.max(n,s,o),a=Math.min(n,s,o);let l,h;const c=(a+r)/2;if(a===r)l=0,h=0;else{const u=r-a;switch(h=c<=.5?u/(r+a):u/(2-r-a),r){case n:l=(s-o)/u+(s<o?6:0);break;case s:l=(o-n)/u+2;break;case o:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=fe.workingColorSpace){return fe.workingToColorSpace(Ze.copy(this),e),t.r=Ze.r,t.g=Ze.g,t.b=Ze.b,t}getStyle(t=sn){fe.workingToColorSpace(Ze.copy(this),t);const e=Ze.r,n=Ze.g,s=Ze.b;return t!==sn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Si),this.setHSL(Si.h+t,Si.s+e,Si.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Si),t.getHSL(Bo);const n=ho(Si.h,Bo.h,e),s=ho(Si.s,Bo.s,e),o=ho(Si.l,Bo.l,e);return this.setHSL(n,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*s,this.g=o[1]*e+o[4]*n+o[7]*s,this.b=o[2]*e+o[5]*n+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ze=new It;It.NAMES=Gu;let qd=0;class ts extends Gs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=Ji(),this.name="",this.type="Material",this.blending=Zi,this.side=Ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ya,this.blendDst=Za,this.blendEquation=On,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=Is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Oc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=os,this.stencilZFail=os,this.stencilZPass=os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Zi&&(n.blending=this.blending),this.side!==Ci&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ya&&(n.blendSrc=this.blendSrc),this.blendDst!==Za&&(n.blendDst=this.blendDst),this.blendEquation!==On&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Is&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Oc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==os&&(n.stencilFail=this.stencilFail),this.stencilZFail!==os&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==os&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const r=[];for(const a in o){const l=o[a];delete l.metadata,r.push(l)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Ne extends ts{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ce,this.combine=rc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ke=new X,ko=new At;let Yd=0;class an{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Bc,this.updateRanges=[],this.gpuType=Jn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ko.fromBufferAttribute(this,e),ko.applyMatrix3(t),this.setXY(e,ko.x,ko.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix3(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ws(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=en(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ws(e,this.array)),e}setX(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ws(e,this.array)),e}setY(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ws(e,this.array)),e}setZ(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ws(e,this.array)),e}setW(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),n=en(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),n=en(n,this.array),s=en(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),n=en(n,this.array),s=en(s,this.array),o=en(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Bc&&(t.usage=this.usage),t}}class Wu extends an{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Xu extends an{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class me extends an{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Zd=0;const An=new he,xa=new Fe,ms=new X,vn=new Qi,Qs=new Qi,We=new X;class Ge extends Gs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=Ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ku(t)?Xu:Wu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new se().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return An.makeRotationFromQuaternion(t),this.applyMatrix4(An),this}rotateX(t){return An.makeRotationX(t),this.applyMatrix4(An),this}rotateY(t){return An.makeRotationY(t),this.applyMatrix4(An),this}rotateZ(t){return An.makeRotationZ(t),this.applyMatrix4(An),this}translate(t,e,n){return An.makeTranslation(t,e,n),this.applyMatrix4(An),this}scale(t,e,n){return An.makeScale(t,e,n),this.applyMatrix4(An),this}lookAt(t){return xa.lookAt(t),xa.updateMatrix(),this.applyMatrix4(xa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ms).negate(),this.translate(ms.x,ms.y,ms.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,o=t.length;s<o;s++){const r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new me(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const o=t[s];e.setXYZ(s,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const o=e[n];vn.setFromBufferAttribute(o),this.morphTargetsRelative?(We.addVectors(this.boundingBox.min,vn.min),this.boundingBox.expandByPoint(We),We.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(We)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Co);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){const n=this.boundingSphere.center;if(vn.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];Qs.setFromBufferAttribute(a),this.morphTargetsRelative?(We.addVectors(vn.min,Qs.min),vn.expandByPoint(We),We.addVectors(vn.max,Qs.max),vn.expandByPoint(We)):(vn.expandByPoint(Qs.min),vn.expandByPoint(Qs.max))}vn.getCenter(n);let s=0;for(let o=0,r=t.count;o<r;o++)We.fromBufferAttribute(t,o),s=Math.max(s,n.distanceToSquared(We));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],l=this.morphTargetsRelative;for(let h=0,c=a.count;h<c;h++)We.fromBufferAttribute(a,h),l&&(ms.fromBufferAttribute(t,h),We.add(ms)),s=Math.max(s,n.distanceToSquared(We))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new an(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<n.count;P++)a[P]=new X,l[P]=new X;const h=new X,c=new X,u=new X,p=new At,f=new At,x=new At,M=new X,g=new X;function d(P,y,S){h.fromBufferAttribute(n,P),c.fromBufferAttribute(n,y),u.fromBufferAttribute(n,S),p.fromBufferAttribute(o,P),f.fromBufferAttribute(o,y),x.fromBufferAttribute(o,S),c.sub(h),u.sub(h),f.sub(p),x.sub(p);const D=1/(f.x*x.y-x.x*f.y);isFinite(D)&&(M.copy(c).multiplyScalar(x.y).addScaledVector(u,-f.y).multiplyScalar(D),g.copy(u).multiplyScalar(f.x).addScaledVector(c,-x.x).multiplyScalar(D),a[P].add(M),a[y].add(M),a[S].add(M),l[P].add(g),l[y].add(g),l[S].add(g))}let m=this.groups;m.length===0&&(m=[{start:0,count:t.count}]);for(let P=0,y=m.length;P<y;++P){const S=m[P],D=S.start,k=S.count;for(let Y=D,w=D+k;Y<w;Y+=3)d(t.getX(Y+0),t.getX(Y+1),t.getX(Y+2))}const _=new X,v=new X,E=new X,A=new X;function C(P){E.fromBufferAttribute(s,P),A.copy(E);const y=a[P];_.copy(y),_.sub(E.multiplyScalar(E.dot(y))).normalize(),v.crossVectors(A,y);const D=v.dot(l[P])<0?-1:1;r.setXYZW(P,_.x,_.y,_.z,D)}for(let P=0,y=m.length;P<y;++P){const S=m[P],D=S.start,k=S.count;for(let Y=D,w=D+k;Y<w;Y+=3)C(t.getX(Y+0)),C(t.getX(Y+1)),C(t.getX(Y+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new an(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);const s=new X,o=new X,r=new X,a=new X,l=new X,h=new X,c=new X,u=new X;if(t)for(let p=0,f=t.count;p<f;p+=3){const x=t.getX(p+0),M=t.getX(p+1),g=t.getX(p+2);s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,M),r.fromBufferAttribute(e,g),c.subVectors(r,o),u.subVectors(s,o),c.cross(u),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,M),h.fromBufferAttribute(n,g),a.add(c),l.add(c),h.add(c),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(g,h.x,h.y,h.z)}else for(let p=0,f=e.count;p<f;p+=3)s.fromBufferAttribute(e,p+0),o.fromBufferAttribute(e,p+1),r.fromBufferAttribute(e,p+2),c.subVectors(r,o),u.subVectors(s,o),c.cross(u),n.setXYZ(p+0,c.x,c.y,c.z),n.setXYZ(p+1,c.x,c.y,c.z),n.setXYZ(p+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)We.fromBufferAttribute(t,e),We.normalize(),t.setXYZ(e,We.x,We.y,We.z)}toNonIndexed(){function t(a,l){const h=a.array,c=a.itemSize,u=a.normalized,p=new h.constructor(l.length*c);let f=0,x=0;for(let M=0,g=l.length;M<g;M++){a.isInterleavedBufferAttribute?f=l[M]*a.data.stride+a.offset:f=l[M]*c;for(let d=0;d<c;d++)p[x++]=h[f++]}return new an(p,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ge,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],h=t(l,n);e.setAttribute(a,h)}const o=this.morphAttributes;for(const a in o){const l=[],h=o[a];for(let c=0,u=h.length;c<u;c++){const p=h[c],f=t(p,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const h=r[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const h=n[l];t.data.attributes[l]=h.toJSON(t.data)}const s={};let o=!1;for(const l in this.morphAttributes){const h=this.morphAttributes[l],c=[];for(let u=0,p=h.length;u<p;u++){const f=h[u];c.push(f.toJSON(t.data))}c.length>0&&(s[l]=c,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const h in s){const c=s[h];this.setAttribute(h,c.clone(e))}const o=t.morphAttributes;for(const h in o){const c=[],u=o[h];for(let p=0,f=u.length;p<f;p++)c.push(u[p].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let h=0,c=r.length;h<c;h++){const u=r[h];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const th=new he,Oi=new Vu,Ho=new Co,eh=new X,Vo=new X,Go=new X,Wo=new X,va=new X,Xo=new X,nh=new X,qo=new X;class ft extends Fe{constructor(t=new Ge,e=new Ne){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){Xo.set(0,0,0);for(let l=0,h=o.length;l<h;l++){const c=a[l],u=o[l];c!==0&&(va.fromBufferAttribute(u,t),r?Xo.addScaledVector(va,c):Xo.addScaledVector(va.sub(e),c))}e.add(Xo)}return e}raycast(t,e){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ho.copy(n.boundingSphere),Ho.applyMatrix4(o),Oi.copy(t.ray).recast(t.near),!(Ho.containsPoint(Oi.origin)===!1&&(Oi.intersectSphere(Ho,eh)===null||Oi.origin.distanceToSquared(eh)>(t.far-t.near)**2))&&(th.copy(o).invert(),Oi.copy(t.ray).applyMatrix4(th),!(n.boundingBox!==null&&Oi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Oi)))}_computeIntersections(t,e,n){let s;const o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,h=o.attributes.uv,c=o.attributes.uv1,u=o.attributes.normal,p=o.groups,f=o.drawRange;if(a!==null)if(Array.isArray(r))for(let x=0,M=p.length;x<M;x++){const g=p[x],d=r[g.materialIndex],m=Math.max(g.start,f.start),_=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let v=m,E=_;v<E;v+=3){const A=a.getX(v),C=a.getX(v+1),P=a.getX(v+2);s=Yo(this,d,t,n,h,c,u,A,C,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const x=Math.max(0,f.start),M=Math.min(a.count,f.start+f.count);for(let g=x,d=M;g<d;g+=3){const m=a.getX(g),_=a.getX(g+1),v=a.getX(g+2);s=Yo(this,r,t,n,h,c,u,m,_,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let x=0,M=p.length;x<M;x++){const g=p[x],d=r[g.materialIndex],m=Math.max(g.start,f.start),_=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let v=m,E=_;v<E;v+=3){const A=v,C=v+1,P=v+2;s=Yo(this,d,t,n,h,c,u,A,C,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const x=Math.max(0,f.start),M=Math.min(l.count,f.start+f.count);for(let g=x,d=M;g<d;g+=3){const m=g,_=g+1,v=g+2;s=Yo(this,r,t,n,h,c,u,m,_,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function $d(i,t,e,n,s,o,r,a){let l;if(t.side===je?l=n.intersectTriangle(r,o,s,!0,a):l=n.intersectTriangle(s,o,r,t.side===Ci,a),l===null)return null;qo.copy(a),qo.applyMatrix4(i.matrixWorld);const h=e.ray.origin.distanceTo(qo);return h<e.near||h>e.far?null:{distance:h,point:qo.clone(),object:i}}function Yo(i,t,e,n,s,o,r,a,l,h){i.getVertexPosition(a,Vo),i.getVertexPosition(l,Go),i.getVertexPosition(h,Wo);const c=$d(i,t,e,n,Vo,Go,Wo,nh);if(c){const u=new X;Bn.getBarycoord(nh,Vo,Go,Wo,u),s&&(c.uv=Bn.getInterpolatedAttribute(s,a,l,h,u,new At)),o&&(c.uv1=Bn.getInterpolatedAttribute(o,a,l,h,u,new At)),r&&(c.normal=Bn.getInterpolatedAttribute(r,a,l,h,u,new X),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));const p={a,b:l,c:h,normal:new X,materialIndex:0};Bn.getNormal(Vo,Go,Wo,p.normal),c.face=p,c.barycoord=u}return c}class Dt extends Ge{constructor(t=1,e=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const l=[],h=[],c=[],u=[];let p=0,f=0;x("z","y","x",-1,-1,n,e,t,r,o,0),x("z","y","x",1,-1,n,e,-t,r,o,1),x("x","z","y",1,1,t,n,e,s,r,2),x("x","z","y",1,-1,t,n,-e,s,r,3),x("x","y","z",1,-1,t,e,n,s,o,4),x("x","y","z",-1,-1,t,e,-n,s,o,5),this.setIndex(l),this.setAttribute("position",new me(h,3)),this.setAttribute("normal",new me(c,3)),this.setAttribute("uv",new me(u,2));function x(M,g,d,m,_,v,E,A,C,P,y){const S=v/C,D=E/P,k=v/2,Y=E/2,w=A/2,R=C+1,z=P+1;let V=0,I=0;const N=new X;for(let Z=0;Z<z;Z++){const O=Z*D-Y;for(let F=0;F<R;F++){const G=F*S-k;N[M]=G*m,N[g]=O*_,N[d]=w,h.push(N.x,N.y,N.z),N[M]=0,N[g]=0,N[d]=A>0?1:-1,c.push(N.x,N.y,N.z),u.push(F/C),u.push(1-Z/P),V+=1}}for(let Z=0;Z<P;Z++)for(let O=0;O<C;O++){const F=p+O+R*Z,G=p+O+R*(Z+1),ht=p+(O+1)+R*(Z+1),st=p+(O+1)+R*Z;l.push(F,G,st),l.push(G,ht,st),I+=6}a.addGroup(f,I,y),f+=I,p+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Dt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Bs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function nn(i){const t={};for(let e=0;e<i.length;e++){const n=Bs(i[e]);for(const s in n)t[s]=n[s]}return t}function jd(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function qu(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}const jn={clone:Bs,merge:nn};var Kd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Be extends ts{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Kd,this.fragmentShader=Jd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Bs(t.uniforms),this.uniformsGroups=jd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Yu extends Fe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=Qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const wi=new X,ih=new At,sh=new At;class on extends Yu{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Os*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(co*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Os*2*Math.atan(Math.tan(co*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(wi.x,wi.y).multiplyScalar(-t/wi.z),wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(wi.x,wi.y).multiplyScalar(-t/wi.z)}getViewSize(t,e){return this.getViewBounds(t,ih,sh),e.subVectors(sh,ih)}setViewOffset(t,e,n,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(co*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,h=r.fullHeight;o+=r.offsetX*s/l,e-=r.offsetY*n/h,s*=r.width/l,n*=r.height/h}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const gs=-90,xs=1;class Qd extends Fe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new on(gs,xs,t,e);s.layers=this.layers,this.add(s);const o=new on(gs,xs,t,e);o.layers=this.layers,this.add(o);const r=new on(gs,xs,t,e);r.layers=this.layers,this.add(r);const a=new on(gs,xs,t,e);a.layers=this.layers,this.add(a);const l=new on(gs,xs,t,e);l.layers=this.layers,this.add(l);const h=new on(gs,xs,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,o,r,a,l]=e;for(const h of e)this.remove(h);if(t===Qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Rr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,l,h,c]=this.children,u=t.getRenderTarget(),p=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;const M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,o),t.setRenderTarget(n,1,s),t.render(e,r),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,h),n.texture.generateMipmaps=M,t.setRenderTarget(n,5,s),t.render(e,c),t.setRenderTarget(u,p,f),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}}class Zu extends Ke{constructor(t=[],e=Ls,n,s,o,r,a,l,h,c){super(t,e,n,s,o,r,a,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class tp extends yn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Zu(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Dt(5,5,5),o=new Be({name:"CubemapFromEquirect",uniforms:Bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:je,blending:Xe});o.uniforms.tEquirect.value=e;const r=new ft(s,o),a=e.minFilter;return e.minFilter===Yi&&(e.minFilter=Kn),new Qd(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(o)}}class Zt extends Fe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ep={type:"move"};class _a{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,o=null,r=null;const a=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){r=!0;for(const M of t.hand.values()){const g=e.getJointPose(M,n),d=this._getHandJoint(h,M);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}const c=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],p=c.position.distanceTo(u.position),f=.02,x=.005;h.inputState.pinching&&p>f+x?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&p<=f-x&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ep)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=o!==null),h!==null&&(h.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Zt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class vc{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new It(t),this.near=e,this.far=n}clone(){return new vc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class _c extends Fe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ce,this.environmentIntensity=1,this.environmentRotation=new Ce,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Mc extends Ke{constructor(t=null,e=1,n=1,s,o,r,a,l,h=rn,c=rn,u,p){super(null,r,a,l,h,c,s,o,u,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class oh extends an{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const vs=new he,rh=new he,Zo=[],ah=new Qi,np=new he,to=new ft,eo=new Co;class Cn extends ft{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new oh(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,np)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Qi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,vs),ah.copy(t.boundingBox).applyMatrix4(vs),this.boundingBox.union(ah)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Co),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,vs),eo.copy(t.boundingSphere).applyMatrix4(vs),this.boundingSphere.union(eo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=n.length+1,r=t*o+1;for(let a=0;a<n.length;a++)n[a]=s[r+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(to.geometry=this.geometry,to.material=this.material,to.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),eo.copy(this.boundingSphere),eo.applyMatrix4(n),t.ray.intersectsSphere(eo)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,vs),rh.multiplyMatrices(n,vs),to.matrixWorld=rh,to.raycast(t,Zo);for(let r=0,a=Zo.length;r<a;r++){const l=Zo[r];l.instanceId=o,l.object=this,e.push(l)}Zo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new oh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Mc(new Float32Array(s*this.count),s,this.count,uc,Jn));const o=this.morphTexture.source.data.data;let r=0;for(let h=0;h<n.length;h++)r+=n[h];const a=this.geometry.morphTargetsRelative?1:1-r,l=s*t;o[l]=a,o.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ma=new X,ip=new X,sp=new se;class Gi{constructor(t=new X(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Ma.subVectors(n,e).cross(ip.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Ma),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||sp.getNormalMatrix(t),s=this.coplanarPoint(Ma).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Bi=new Co,op=new At(.5,.5),$o=new X;class yc{constructor(t=new Gi,e=new Gi,n=new Gi,s=new Gi,o=new Gi,r=new Gi){this.planes=[t,e,n,s,o,r]}set(t,e,n,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Qn,n=!1){const s=this.planes,o=t.elements,r=o[0],a=o[1],l=o[2],h=o[3],c=o[4],u=o[5],p=o[6],f=o[7],x=o[8],M=o[9],g=o[10],d=o[11],m=o[12],_=o[13],v=o[14],E=o[15];if(s[0].setComponents(h-r,f-c,d-x,E-m).normalize(),s[1].setComponents(h+r,f+c,d+x,E+m).normalize(),s[2].setComponents(h+a,f+u,d+M,E+_).normalize(),s[3].setComponents(h-a,f-u,d-M,E-_).normalize(),n)s[4].setComponents(l,p,g,v).normalize(),s[5].setComponents(h-l,f-p,d-g,E-v).normalize();else if(s[4].setComponents(h-l,f-p,d-g,E-v).normalize(),e===Qn)s[5].setComponents(h+l,f+p,d+g,E+v).normalize();else if(e===Rr)s[5].setComponents(l,p,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Bi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Bi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Bi)}intersectsSprite(t){Bi.center.set(0,0,0);const e=op.distanceTo(t.center);return Bi.radius=.7071067811865476+e,Bi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Bi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if($o.x=s.normal.x>0?t.max.x:t.min.x,$o.y=s.normal.y>0?t.max.y:t.min.y,$o.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint($o)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class rp extends Ke{constructor(t,e,n,s,o,r,a,l,h){super(t,e,n,s,o,r,a,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Sc extends Ke{constructor(t,e,n=ji,s,o,r,a=rn,l=rn,h,c=xo,u=1){if(c!==xo&&c!==Ns)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const p={width:t,height:e,depth:u};super(p,s,o,r,a,l,c,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new gc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class $u extends Ke{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Hn extends Ge{constructor(t=1,e=1,n=4,s=8,o=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:o},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),o=Math.max(1,Math.floor(o));const r=[],a=[],l=[],h=[],c=e/2,u=Math.PI/2*t,p=e,f=2*u+p,x=n*2+o,M=s+1,g=new X,d=new X;for(let m=0;m<=x;m++){let _=0,v=0,E=0,A=0;if(m<=n){const y=m/n,S=y*Math.PI/2;v=-c-t*Math.cos(S),E=t*Math.sin(S),A=-t*Math.cos(S),_=y*u}else if(m<=n+o){const y=(m-n)/o;v=-c+y*e,E=t,A=0,_=u+y*p}else{const y=(m-n-o)/n,S=y*Math.PI/2;v=c+t*Math.sin(S),E=t*Math.cos(S),A=t*Math.sin(S),_=u+p+y*u}const C=Math.max(0,Math.min(1,_/f));let P=0;m===0?P=.5/s:m===x&&(P=-.5/s);for(let y=0;y<=s;y++){const S=y/s,D=S*Math.PI*2,k=Math.sin(D),Y=Math.cos(D);d.x=-E*Y,d.y=v,d.z=E*k,a.push(d.x,d.y,d.z),g.set(-E*Y,A,E*k),g.normalize(),l.push(g.x,g.y,g.z),h.push(S+P,C)}if(m>0){const y=(m-1)*M;for(let S=0;S<s;S++){const D=y+S,k=y+S+1,Y=m*M+S,w=m*M+S+1;r.push(D,k,Y),r.push(k,w,Y)}}}this.setIndex(r),this.setAttribute("position",new me(a,3)),this.setAttribute("normal",new me(l,3)),this.setAttribute("uv",new me(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hn(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class Di extends Ge{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const o=[],r=[],a=[],l=[],h=new X,c=new At;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,p=3;u<=e;u++,p+=3){const f=n+u/e*s;h.x=t*Math.cos(f),h.y=t*Math.sin(f),r.push(h.x,h.y,h.z),a.push(0,0,1),c.x=(r[p]/t+1)/2,c.y=(r[p+1]/t+1)/2,l.push(c.x,c.y)}for(let u=1;u<=e;u++)o.push(u,u+1,0);this.setIndex(o),this.setAttribute("position",new me(r,3)),this.setAttribute("normal",new me(a,3)),this.setAttribute("uv",new me(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Di(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class qt extends Ge{constructor(t=1,e=1,n=1,s=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};const h=this;s=Math.floor(s),o=Math.floor(o);const c=[],u=[],p=[],f=[];let x=0;const M=[],g=n/2;let d=0;m(),r===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(c),this.setAttribute("position",new me(u,3)),this.setAttribute("normal",new me(p,3)),this.setAttribute("uv",new me(f,2));function m(){const v=new X,E=new X;let A=0;const C=(e-t)/n;for(let P=0;P<=o;P++){const y=[],S=P/o,D=S*(e-t)+t;for(let k=0;k<=s;k++){const Y=k/s,w=Y*l+a,R=Math.sin(w),z=Math.cos(w);E.x=D*R,E.y=-S*n+g,E.z=D*z,u.push(E.x,E.y,E.z),v.set(R,C,z).normalize(),p.push(v.x,v.y,v.z),f.push(Y,1-S),y.push(x++)}M.push(y)}for(let P=0;P<s;P++)for(let y=0;y<o;y++){const S=M[y][P],D=M[y+1][P],k=M[y+1][P+1],Y=M[y][P+1];(t>0||y!==0)&&(c.push(S,D,Y),A+=3),(e>0||y!==o-1)&&(c.push(D,k,Y),A+=3)}h.addGroup(d,A,0),d+=A}function _(v){const E=x,A=new At,C=new X;let P=0;const y=v===!0?t:e,S=v===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,g*S,0),p.push(0,S,0),f.push(.5,.5),x++;const D=x;for(let k=0;k<=s;k++){const w=k/s*l+a,R=Math.cos(w),z=Math.sin(w);C.x=y*z,C.y=g*S,C.z=y*R,u.push(C.x,C.y,C.z),p.push(0,S,0),A.x=R*.5+.5,A.y=z*.5*S+.5,f.push(A.x,A.y),x++}for(let k=0;k<s;k++){const Y=E+k,w=D+k;v===!0?c.push(w,w+1,Y):c.push(w+1,w,Y),P+=3}h.addGroup(d,P,v===!0?1:2),d+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ni extends qt{constructor(t=1,e=1,n=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,n,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new ni(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Wr extends Ge{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const o=[],r=[];a(s),h(n),c(),this.setAttribute("position",new me(o,3)),this.setAttribute("normal",new me(o.slice(),3)),this.setAttribute("uv",new me(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(m){const _=new X,v=new X,E=new X;for(let A=0;A<e.length;A+=3)f(e[A+0],_),f(e[A+1],v),f(e[A+2],E),l(_,v,E,m)}function l(m,_,v,E){const A=E+1,C=[];for(let P=0;P<=A;P++){C[P]=[];const y=m.clone().lerp(v,P/A),S=_.clone().lerp(v,P/A),D=A-P;for(let k=0;k<=D;k++)k===0&&P===A?C[P][k]=y:C[P][k]=y.clone().lerp(S,k/D)}for(let P=0;P<A;P++)for(let y=0;y<2*(A-P)-1;y++){const S=Math.floor(y/2);y%2===0?(p(C[P][S+1]),p(C[P+1][S]),p(C[P][S])):(p(C[P][S+1]),p(C[P+1][S+1]),p(C[P+1][S]))}}function h(m){const _=new X;for(let v=0;v<o.length;v+=3)_.x=o[v+0],_.y=o[v+1],_.z=o[v+2],_.normalize().multiplyScalar(m),o[v+0]=_.x,o[v+1]=_.y,o[v+2]=_.z}function c(){const m=new X;for(let _=0;_<o.length;_+=3){m.x=o[_+0],m.y=o[_+1],m.z=o[_+2];const v=g(m)/2/Math.PI+.5,E=d(m)/Math.PI+.5;r.push(v,1-E)}x(),u()}function u(){for(let m=0;m<r.length;m+=6){const _=r[m+0],v=r[m+2],E=r[m+4],A=Math.max(_,v,E),C=Math.min(_,v,E);A>.9&&C<.1&&(_<.2&&(r[m+0]+=1),v<.2&&(r[m+2]+=1),E<.2&&(r[m+4]+=1))}}function p(m){o.push(m.x,m.y,m.z)}function f(m,_){const v=m*3;_.x=t[v+0],_.y=t[v+1],_.z=t[v+2]}function x(){const m=new X,_=new X,v=new X,E=new X,A=new At,C=new At,P=new At;for(let y=0,S=0;y<o.length;y+=9,S+=6){m.set(o[y+0],o[y+1],o[y+2]),_.set(o[y+3],o[y+4],o[y+5]),v.set(o[y+6],o[y+7],o[y+8]),A.set(r[S+0],r[S+1]),C.set(r[S+2],r[S+3]),P.set(r[S+4],r[S+5]),E.copy(m).add(_).add(v).divideScalar(3);const D=g(E);M(A,S+0,m,D),M(C,S+2,_,D),M(P,S+4,v,D)}}function M(m,_,v,E){E<0&&m.x===1&&(r[_]=m.x-1),v.x===0&&v.z===0&&(r[_]=E/2/Math.PI+.5)}function g(m){return Math.atan2(m.z,-m.x)}function d(m){return Math.atan2(-m.y,Math.sqrt(m.x*m.x+m.z*m.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wr(t.vertices,t.indices,t.radius,t.details)}}class Xr extends Wr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Xr(t.radius,t.detail)}}class ii{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),o+=n.distanceTo(s),e.push(o),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const o=n.length;let r;e?r=e:r=t*n[o-1];let a=0,l=o-1,h;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),h=n[s]-r,h<0)a=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,n[s]===r)return s/(o-1);const c=n[s],p=n[s+1]-c,f=(r-c)/p;return(s+f)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),l=e||(r.isVector2?new At:new X);return l.copy(a).sub(r).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new X,s=[],o=[],r=[],a=new X,l=new he;for(let f=0;f<=t;f++){const x=f/t;s[f]=this.getTangentAt(x,new X)}o[0]=new X,r[0]=new X;let h=Number.MAX_VALUE;const c=Math.abs(s[0].x),u=Math.abs(s[0].y),p=Math.abs(s[0].z);c<=h&&(h=c,n.set(1,0,0)),u<=h&&(h=u,n.set(0,1,0)),p<=h&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let f=1;f<=t;f++){if(o[f]=o[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const x=Math.acos(ae(s[f-1].dot(s[f]),-1,1));o[f].applyMatrix4(l.makeRotationAxis(a,x))}r[f].crossVectors(s[f],o[f])}if(e===!0){let f=Math.acos(ae(o[0].dot(o[t]),-1,1));f/=t,s[0].dot(a.crossVectors(o[0],o[t]))>0&&(f=-f);for(let x=1;x<=t;x++)o[x].applyMatrix4(l.makeRotationAxis(s[x],f*x)),r[x].crossVectors(s[x],o[x])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class wc extends ii{constructor(t=0,e=0,n=1,s=1,o=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new At){const n=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const a=this.aStartAngle+t*o;let l=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=l-this.aX,f=h-this.aY;l=p*c-f*u+this.aX,h=p*u+f*c+this.aY}return n.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class ap extends wc{constructor(t,e,n,s,o,r){super(t,e,n,n,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function bc(){let i=0,t=0,e=0,n=0;function s(o,r,a,l){i=o,t=a,e=-3*o+3*r-2*a-l,n=2*o-2*r+a+l}return{initCatmullRom:function(o,r,a,l,h){s(r,a,h*(a-o),h*(l-r))},initNonuniformCatmullRom:function(o,r,a,l,h,c,u){let p=(r-o)/h-(a-o)/(h+c)+(a-r)/c,f=(a-r)/c-(l-r)/(c+u)+(l-a)/u;p*=c,f*=c,s(r,a,p,f)},calc:function(o){const r=o*o,a=r*o;return i+t*o+e*r+n*a}}}const jo=new X,ya=new bc,Sa=new bc,wa=new bc;class lp extends ii{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new X){const n=e,s=this.points,o=s.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:l===0&&a===o-1&&(a=o-2,l=1);let h,c;this.closed||a>0?h=s[(a-1)%o]:(jo.subVectors(s[0],s[1]).add(s[0]),h=jo);const u=s[a%o],p=s[(a+1)%o];if(this.closed||a+2<o?c=s[(a+2)%o]:(jo.subVectors(s[o-1],s[o-2]).add(s[o-1]),c=jo),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let x=Math.pow(h.distanceToSquared(u),f),M=Math.pow(u.distanceToSquared(p),f),g=Math.pow(p.distanceToSquared(c),f);M<1e-4&&(M=1),x<1e-4&&(x=M),g<1e-4&&(g=M),ya.initNonuniformCatmullRom(h.x,u.x,p.x,c.x,x,M,g),Sa.initNonuniformCatmullRom(h.y,u.y,p.y,c.y,x,M,g),wa.initNonuniformCatmullRom(h.z,u.z,p.z,c.z,x,M,g)}else this.curveType==="catmullrom"&&(ya.initCatmullRom(h.x,u.x,p.x,c.x,this.tension),Sa.initCatmullRom(h.y,u.y,p.y,c.y,this.tension),wa.initCatmullRom(h.z,u.z,p.z,c.z,this.tension));return n.set(ya.calc(l),Sa.calc(l),wa.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new X().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function lh(i,t,e,n,s){const o=(n-t)*.5,r=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+o+r)*l+(-3*e+3*n-2*o-r)*a+o*i+e}function cp(i,t){const e=1-i;return e*e*t}function hp(i,t){return 2*(1-i)*i*t}function up(i,t){return i*i*t}function uo(i,t,e,n){return cp(i,t)+hp(i,e)+up(i,n)}function fp(i,t){const e=1-i;return e*e*e*t}function dp(i,t){const e=1-i;return 3*e*e*i*t}function pp(i,t){return 3*(1-i)*i*i*t}function mp(i,t){return i*i*i*t}function fo(i,t,e,n,s){return fp(i,t)+dp(i,e)+pp(i,n)+mp(i,s)}class ju extends ii{constructor(t=new At,e=new At,n=new At,s=new At){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new At){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(fo(t,s.x,o.x,r.x,a.x),fo(t,s.y,o.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class gp extends ii{constructor(t=new X,e=new X,n=new X,s=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new X){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(fo(t,s.x,o.x,r.x,a.x),fo(t,s.y,o.y,r.y,a.y),fo(t,s.z,o.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Ku extends ii{constructor(t=new At,e=new At){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new At){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new At){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class xp extends ii{constructor(t=new X,e=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new X){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new X){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ju extends ii{constructor(t=new At,e=new At,n=new At){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new At){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(uo(t,s.x,o.x,r.x),uo(t,s.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class vp extends ii{constructor(t=new X,e=new X,n=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new X){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(uo(t,s.x,o.x,r.x),uo(t,s.y,o.y,r.y),uo(t,s.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Qu extends ii{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new At){const n=e,s=this.points,o=(s.length-1)*t,r=Math.floor(o),a=o-r,l=s[r===0?r:r-1],h=s[r],c=s[r>s.length-2?s.length-1:r+1],u=s[r>s.length-3?s.length-1:r+2];return n.set(lh(a,l.x,h.x,c.x,u.x),lh(a,l.y,h.y,c.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new At().fromArray(s))}return this}}var zl=Object.freeze({__proto__:null,ArcCurve:ap,CatmullRomCurve3:lp,CubicBezierCurve:ju,CubicBezierCurve3:gp,EllipseCurve:wc,LineCurve:Ku,LineCurve3:xp,QuadraticBezierCurve:Ju,QuadraticBezierCurve3:vp,SplineCurve:Qu});class _p extends ii{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new zl[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=n){const r=s[o]-n,a=this.curves[o],l=a.getLength(),h=l===0?0:1-r/l;return a.getPointAt(h,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,o=this.curves;s<o.length;s++){const r=o[s],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(a);for(let h=0;h<l.length;h++){const c=l[h];n&&n.equals(c)||(e.push(c),n=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new zl[s.type]().fromJSON(s))}return this}}class ch extends _p{constructor(t){super(),this.type="Path",this.currentPoint=new At,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Ku(this.currentPoint.clone(),new At(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const o=new Ju(this.currentPoint.clone(),new At(t,e),new At(n,s));return this.curves.push(o),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,o,r){const a=new ju(this.currentPoint.clone(),new At(t,e),new At(n,s),new At(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Qu(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,o,r){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,o,r),this}absarc(t,e,n,s,o,r){return this.absellipse(t,e,n,n,s,o,r),this}ellipse(t,e,n,s,o,r,a,l){const h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+h,e+c,n,s,o,r,a,l),this}absellipse(t,e,n,s,o,r,a,l){const h=new wc(t,e,n,s,o,r,a,l);if(this.curves.length>0){const u=h.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(h);const c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class tf extends ch{constructor(t){super(t),this.uuid=Ji(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new ch().fromJSON(s))}return this}}function Mp(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let o=ef(i,0,s,e,!0);const r=[];if(!o||o.next===o.prev)return r;let a,l,h;if(n&&(o=Ep(i,t,o,e)),i.length>80*e){a=1/0,l=1/0;let c=-1/0,u=-1/0;for(let p=e;p<s;p+=e){const f=i[p],x=i[p+1];f<a&&(a=f),x<l&&(l=x),f>c&&(c=f),x>u&&(u=x)}h=Math.max(c-a,u-l),h=h!==0?32767/h:0}return _o(o,r,e,a,l,h,0),r}function ef(i,t,e,n,s){let o;if(s===Np(i,t,e,n)>0)for(let r=t;r<e;r+=n)o=hh(r/n|0,i[r],i[r+1],o);else for(let r=e-n;r>=t;r-=n)o=hh(r/n|0,i[r],i[r+1],o);return o&&ks(o,o.next)&&(yo(o),o=o.next),o}function Ki(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ks(e,e.next)||ze(e.prev,e,e.next)===0)){if(yo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function _o(i,t,e,n,s,o,r){if(!i)return;!r&&o&&Pp(i,n,s,o);let a=i;for(;i.prev!==i.next;){const l=i.prev,h=i.next;if(o?Sp(i,n,s,o):yp(i)){t.push(l.i,i.i,h.i),yo(i),i=h.next,a=h.next;continue}if(i=h,i===a){r?r===1?(i=wp(Ki(i),t),_o(i,t,e,n,s,o,2)):r===2&&bp(i,t,e,n,s,o):_o(Ki(i),t,e,n,s,o,1);break}}}function yp(i){const t=i.prev,e=i,n=i.next;if(ze(t,e,n)>=0)return!1;const s=t.x,o=e.x,r=n.x,a=t.y,l=e.y,h=n.y,c=Math.min(s,o,r),u=Math.min(a,l,h),p=Math.max(s,o,r),f=Math.max(a,l,h);let x=n.next;for(;x!==t;){if(x.x>=c&&x.x<=p&&x.y>=u&&x.y<=f&&so(s,a,o,l,r,h,x.x,x.y)&&ze(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Sp(i,t,e,n){const s=i.prev,o=i,r=i.next;if(ze(s,o,r)>=0)return!1;const a=s.x,l=o.x,h=r.x,c=s.y,u=o.y,p=r.y,f=Math.min(a,l,h),x=Math.min(c,u,p),M=Math.max(a,l,h),g=Math.max(c,u,p),d=Nl(f,x,t,e,n),m=Nl(M,g,t,e,n);let _=i.prevZ,v=i.nextZ;for(;_&&_.z>=d&&v&&v.z<=m;){if(_.x>=f&&_.x<=M&&_.y>=x&&_.y<=g&&_!==s&&_!==r&&so(a,c,l,u,h,p,_.x,_.y)&&ze(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=f&&v.x<=M&&v.y>=x&&v.y<=g&&v!==s&&v!==r&&so(a,c,l,u,h,p,v.x,v.y)&&ze(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=d;){if(_.x>=f&&_.x<=M&&_.y>=x&&_.y<=g&&_!==s&&_!==r&&so(a,c,l,u,h,p,_.x,_.y)&&ze(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=m;){if(v.x>=f&&v.x<=M&&v.y>=x&&v.y<=g&&v!==s&&v!==r&&so(a,c,l,u,h,p,v.x,v.y)&&ze(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function wp(i,t){let e=i;do{const n=e.prev,s=e.next.next;!ks(n,s)&&sf(n,e,e.next,s)&&Mo(n,s)&&Mo(s,n)&&(t.push(n.i,e.i,s.i),yo(e),yo(e.next),e=i=s),e=e.next}while(e!==i);return Ki(e)}function bp(i,t,e,n,s,o){let r=i;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&Lp(r,a)){let l=of(r,a);r=Ki(r,r.next),l=Ki(l,l.next),_o(r,t,e,n,s,o,0),_o(l,t,e,n,s,o,0);return}a=a.next}r=r.next}while(r!==i)}function Ep(i,t,e,n){const s=[];for(let o=0,r=t.length;o<r;o++){const a=t[o]*n,l=o<r-1?t[o+1]*n:i.length,h=ef(i,a,l,n,!1);h===h.next&&(h.steiner=!0),s.push(Ip(h))}s.sort(Tp);for(let o=0;o<s.length;o++)e=Ap(s[o],e);return e}function Tp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Ap(i,t){const e=Cp(i,t);if(!e)return t;const n=of(e,i);return Ki(n,n.next),Ki(e,e.next)}function Cp(i,t){let e=t;const n=i.x,s=i.y;let o=-1/0,r;if(ks(i,e))return e;do{if(ks(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>o&&(o=u,r=e.x<e.next.x?e:e.next,u===n))return r}e=e.next}while(e!==t);if(!r)return null;const a=r,l=r.x,h=r.y;let c=1/0;e=r;do{if(n>=e.x&&e.x>=l&&n!==e.x&&nf(s<h?n:o,s,l,h,s<h?o:n,s,e.x,e.y)){const u=Math.abs(s-e.y)/(n-e.x);Mo(e,i)&&(u<c||u===c&&(e.x>r.x||e.x===r.x&&Rp(r,e)))&&(r=e,c=u)}e=e.next}while(e!==a);return r}function Rp(i,t){return ze(i.prev,i,t.prev)<0&&ze(t.next,i,i.next)<0}function Pp(i,t,e,n){let s=i;do s.z===0&&(s.z=Nl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Dp(s)}function Dp(i){let t,e=1;do{let n=i,s;i=null;let o=null;for(t=0;n;){t++;let r=n,a=0;for(let h=0;h<e&&(a++,r=r.nextZ,!!r);h++);let l=e;for(;a>0||l>0&&r;)a!==0&&(l===0||!r||n.z<=r.z)?(s=n,n=n.nextZ,a--):(s=r,r=r.nextZ,l--),o?o.nextZ=s:i=s,s.prevZ=o,o=s;n=r}o.nextZ=null,e*=2}while(t>1);return i}function Nl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Ip(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function nf(i,t,e,n,s,o,r,a){return(s-r)*(t-a)>=(i-r)*(o-a)&&(i-r)*(n-a)>=(e-r)*(t-a)&&(e-r)*(o-a)>=(s-r)*(n-a)}function so(i,t,e,n,s,o,r,a){return!(i===r&&t===a)&&nf(i,t,e,n,s,o,r,a)}function Lp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Up(i,t)&&(Mo(i,t)&&Mo(t,i)&&zp(i,t)&&(ze(i.prev,i,t.prev)||ze(i,t.prev,t))||ks(i,t)&&ze(i.prev,i,i.next)>0&&ze(t.prev,t,t.next)>0)}function ze(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ks(i,t){return i.x===t.x&&i.y===t.y}function sf(i,t,e,n){const s=Jo(ze(i,t,e)),o=Jo(ze(i,t,n)),r=Jo(ze(e,n,i)),a=Jo(ze(e,n,t));return!!(s!==o&&r!==a||s===0&&Ko(i,e,t)||o===0&&Ko(i,n,t)||r===0&&Ko(e,i,n)||a===0&&Ko(e,t,n))}function Ko(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Jo(i){return i>0?1:i<0?-1:0}function Up(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&sf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Mo(i,t){return ze(i.prev,i,i.next)<0?ze(i,t,i.next)>=0&&ze(i,i.prev,t)>=0:ze(i,t,i.prev)<0||ze(i,i.next,t)<0}function zp(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,o=(i.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&s<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function of(i,t){const e=Fl(i.i,i.x,i.y),n=Fl(t.i,t.x,t.y),s=i.next,o=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,o.next=n,n.prev=o,n}function hh(i,t,e,n){const s=Fl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function yo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Fl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Np(i,t,e,n){let s=0;for(let o=t,r=e-n;o<e;o+=n)s+=(i[r]-i[o])*(i[o+1]+i[r+1]),r=o;return s}class Fp{static triangulate(t,e,n=2){return Mp(t,e,n)}}class bs{static area(t){const e=t.length;let n=0;for(let s=e-1,o=0;o<e;s=o++)n+=t[s].x*t[o].y-t[o].x*t[s].y;return n*.5}static isClockWise(t){return bs.area(t)<0}static triangulateShape(t,e){const n=[],s=[],o=[];uh(t),fh(n,t);let r=t.length;e.forEach(uh);for(let l=0;l<e.length;l++)s.push(r),r+=e[l].length,fh(n,e[l]);const a=Fp.triangulate(n,s);for(let l=0;l<a.length;l+=3)o.push(a.slice(l,l+3));return o}}function uh(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function fh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Ec extends Ge{constructor(t=new tf([new At(.5,.5),new At(-.5,.5),new At(-.5,-.5),new At(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],o=[];for(let a=0,l=t.length;a<l;a++){const h=t[a];r(h)}this.setAttribute("position",new me(s,3)),this.setAttribute("uv",new me(o,2)),this.computeVertexNormals();function r(a){const l=[],h=e.curveSegments!==void 0?e.curveSegments:12,c=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:f-.1,M=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const d=e.extrudePath,m=e.UVGenerator!==void 0?e.UVGenerator:Op;let _,v=!1,E,A,C,P;d&&(_=d.getSpacedPoints(c),v=!0,p=!1,E=d.computeFrenetFrames(c,!1),A=new X,C=new X,P=new X),p||(g=0,f=0,x=0,M=0);const y=a.extractPoints(h);let S=y.shape;const D=y.holes;if(!bs.isClockWise(S)){S=S.reverse();for(let $=0,it=D.length;$<it;$++){const ot=D[$];bs.isClockWise(ot)&&(D[$]=ot.reverse())}}function Y($){const ot=10000000000000001e-36;let ct=$[0];for(let xt=1;xt<=$.length;xt++){const gt=xt%$.length,_t=$[gt],Bt=_t.x-ct.x,Ft=_t.y-ct.y,B=Bt*Bt+Ft*Ft,T=Math.max(Math.abs(_t.x),Math.abs(_t.y),Math.abs(ct.x),Math.abs(ct.y)),W=ot*T*T;if(B<=W){$.splice(gt,1),xt--;continue}ct=_t}}Y(S),D.forEach(Y);const w=D.length,R=S;for(let $=0;$<w;$++){const it=D[$];S=S.concat(it)}function z($,it,ot){return it||console.error("THREE.ExtrudeGeometry: vec does not exist"),$.clone().addScaledVector(it,ot)}const V=S.length;function I($,it,ot){let ct,xt,gt;const _t=$.x-it.x,Bt=$.y-it.y,Ft=ot.x-$.x,B=ot.y-$.y,T=_t*_t+Bt*Bt,W=_t*B-Bt*Ft;if(Math.abs(W)>Number.EPSILON){const K=Math.sqrt(T),at=Math.sqrt(Ft*Ft+B*B),lt=it.x-Bt/K,Rt=it.y+_t/K,wt=ot.x-B/at,Ut=ot.y+Ft/at,kt=((wt-lt)*B-(Ut-Rt)*Ft)/(_t*B-Bt*Ft);ct=lt+_t*kt-$.x,xt=Rt+Bt*kt-$.y;const Tt=ct*ct+xt*xt;if(Tt<=2)return new At(ct,xt);gt=Math.sqrt(Tt/2)}else{let K=!1;_t>Number.EPSILON?Ft>Number.EPSILON&&(K=!0):_t<-Number.EPSILON?Ft<-Number.EPSILON&&(K=!0):Math.sign(Bt)===Math.sign(B)&&(K=!0),K?(ct=-Bt,xt=_t,gt=Math.sqrt(T)):(ct=_t,xt=Bt,gt=Math.sqrt(T/2))}return new At(ct/gt,xt/gt)}const N=[];for(let $=0,it=R.length,ot=it-1,ct=$+1;$<it;$++,ot++,ct++)ot===it&&(ot=0),ct===it&&(ct=0),N[$]=I(R[$],R[ot],R[ct]);const Z=[];let O,F=N.concat();for(let $=0,it=w;$<it;$++){const ot=D[$];O=[];for(let ct=0,xt=ot.length,gt=xt-1,_t=ct+1;ct<xt;ct++,gt++,_t++)gt===xt&&(gt=0),_t===xt&&(_t=0),O[ct]=I(ot[ct],ot[gt],ot[_t]);Z.push(O),F=F.concat(O)}let G;if(g===0)G=bs.triangulateShape(R,D);else{const $=[],it=[];for(let ot=0;ot<g;ot++){const ct=ot/g,xt=f*Math.cos(ct*Math.PI/2),gt=x*Math.sin(ct*Math.PI/2)+M;for(let _t=0,Bt=R.length;_t<Bt;_t++){const Ft=z(R[_t],N[_t],gt);J(Ft.x,Ft.y,-xt),ct===0&&$.push(Ft)}for(let _t=0,Bt=w;_t<Bt;_t++){const Ft=D[_t];O=Z[_t];const B=[];for(let T=0,W=Ft.length;T<W;T++){const K=z(Ft[T],O[T],gt);J(K.x,K.y,-xt),ct===0&&B.push(K)}ct===0&&it.push(B)}}G=bs.triangulateShape($,it)}const ht=G.length,st=x+M;for(let $=0;$<V;$++){const it=p?z(S[$],F[$],st):S[$];v?(C.copy(E.normals[0]).multiplyScalar(it.x),A.copy(E.binormals[0]).multiplyScalar(it.y),P.copy(_[0]).add(C).add(A),J(P.x,P.y,P.z)):J(it.x,it.y,0)}for(let $=1;$<=c;$++)for(let it=0;it<V;it++){const ot=p?z(S[it],F[it],st):S[it];v?(C.copy(E.normals[$]).multiplyScalar(ot.x),A.copy(E.binormals[$]).multiplyScalar(ot.y),P.copy(_[$]).add(C).add(A),J(P.x,P.y,P.z)):J(ot.x,ot.y,u/c*$)}for(let $=g-1;$>=0;$--){const it=$/g,ot=f*Math.cos(it*Math.PI/2),ct=x*Math.sin(it*Math.PI/2)+M;for(let xt=0,gt=R.length;xt<gt;xt++){const _t=z(R[xt],N[xt],ct);J(_t.x,_t.y,u+ot)}for(let xt=0,gt=D.length;xt<gt;xt++){const _t=D[xt];O=Z[xt];for(let Bt=0,Ft=_t.length;Bt<Ft;Bt++){const B=z(_t[Bt],O[Bt],ct);v?J(B.x,B.y+_[c-1].y,_[c-1].x+ot):J(B.x,B.y,u+ot)}}}b(),H();function b(){const $=s.length/3;if(p){let it=0,ot=V*it;for(let ct=0;ct<ht;ct++){const xt=G[ct];tt(xt[2]+ot,xt[1]+ot,xt[0]+ot)}it=c+g*2,ot=V*it;for(let ct=0;ct<ht;ct++){const xt=G[ct];tt(xt[0]+ot,xt[1]+ot,xt[2]+ot)}}else{for(let it=0;it<ht;it++){const ot=G[it];tt(ot[2],ot[1],ot[0])}for(let it=0;it<ht;it++){const ot=G[it];tt(ot[0]+V*c,ot[1]+V*c,ot[2]+V*c)}}n.addGroup($,s.length/3-$,0)}function H(){const $=s.length/3;let it=0;j(R,it),it+=R.length;for(let ot=0,ct=D.length;ot<ct;ot++){const xt=D[ot];j(xt,it),it+=xt.length}n.addGroup($,s.length/3-$,1)}function j($,it){let ot=$.length;for(;--ot>=0;){const ct=ot;let xt=ot-1;xt<0&&(xt=$.length-1);for(let gt=0,_t=c+g*2;gt<_t;gt++){const Bt=V*gt,Ft=V*(gt+1),B=it+ct+Bt,T=it+xt+Bt,W=it+xt+Ft,K=it+ct+Ft;ut(B,T,W,K)}}}function J($,it,ot){l.push($),l.push(it),l.push(ot)}function tt($,it,ot){mt($),mt(it),mt(ot);const ct=s.length/3,xt=m.generateTopUV(n,s,ct-3,ct-2,ct-1);U(xt[0]),U(xt[1]),U(xt[2])}function ut($,it,ot,ct){mt($),mt(it),mt(ct),mt(it),mt(ot),mt(ct);const xt=s.length/3,gt=m.generateSideWallUV(n,s,xt-6,xt-3,xt-2,xt-1);U(gt[0]),U(gt[1]),U(gt[3]),U(gt[1]),U(gt[2]),U(gt[3])}function mt($){s.push(l[$*3+0]),s.push(l[$*3+1]),s.push(l[$*3+2])}function U($){o.push($.x),o.push($.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Bp(e,n,t)}static fromJSON(t,e){const n=[];for(let o=0,r=t.shapes.length;o<r;o++){const a=e[t.shapes[o]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new zl[s.type]().fromJSON(s)),new Ec(n,t.options)}}const Op={generateTopUV:function(i,t,e,n,s){const o=t[e*3],r=t[e*3+1],a=t[n*3],l=t[n*3+1],h=t[s*3],c=t[s*3+1];return[new At(o,r),new At(a,l),new At(h,c)]},generateSideWallUV:function(i,t,e,n,s,o){const r=t[e*3],a=t[e*3+1],l=t[e*3+2],h=t[n*3],c=t[n*3+1],u=t[n*3+2],p=t[s*3],f=t[s*3+1],x=t[s*3+2],M=t[o*3],g=t[o*3+1],d=t[o*3+2];return Math.abs(a-c)<Math.abs(r-h)?[new At(r,1-l),new At(h,1-u),new At(p,1-x),new At(M,1-d)]:[new At(a,1-l),new At(c,1-u),new At(f,1-x),new At(g,1-d)]}};function Bp(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const o=i[n];e.shapes.push(o.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Ro extends Wr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ro(t.radius,t.detail)}}class Ii extends Ge{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(n),l=Math.floor(s),h=a+1,c=l+1,u=t/a,p=e/l,f=[],x=[],M=[],g=[];for(let d=0;d<c;d++){const m=d*p-r;for(let _=0;_<h;_++){const v=_*u-o;x.push(v,-m,0),M.push(0,0,1),g.push(_/a),g.push(1-d/l)}}for(let d=0;d<l;d++)for(let m=0;m<a;m++){const _=m+h*d,v=m+h*(d+1),E=m+1+h*(d+1),A=m+1+h*d;f.push(_,v,A),f.push(v,E,A)}this.setIndex(f),this.setAttribute("position",new me(x,3)),this.setAttribute("normal",new me(M,3)),this.setAttribute("uv",new me(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ii(t.width,t.height,t.widthSegments,t.heightSegments)}}class Tc extends Ge{constructor(t=.5,e=1,n=32,s=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:o,thetaLength:r},n=Math.max(3,n),s=Math.max(1,s);const a=[],l=[],h=[],c=[];let u=t;const p=(e-t)/s,f=new X,x=new At;for(let M=0;M<=s;M++){for(let g=0;g<=n;g++){const d=o+g/n*r;f.x=u*Math.cos(d),f.y=u*Math.sin(d),l.push(f.x,f.y,f.z),h.push(0,0,1),x.x=(f.x/e+1)/2,x.y=(f.y/e+1)/2,c.push(x.x,x.y)}u+=p}for(let M=0;M<s;M++){const g=M*(n+1);for(let d=0;d<n;d++){const m=d+g,_=m,v=m+n+1,E=m+n+2,A=m+1;a.push(_,v,A),a.push(v,E,A)}}this.setIndex(a),this.setAttribute("position",new me(l,3)),this.setAttribute("normal",new me(h,3)),this.setAttribute("uv",new me(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Tc(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class xe extends Ge{constructor(t=1,e=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+a,Math.PI);let h=0;const c=[],u=new X,p=new X,f=[],x=[],M=[],g=[];for(let d=0;d<=n;d++){const m=[],_=d/n;let v=0;d===0&&r===0?v=.5/e:d===n&&l===Math.PI&&(v=-.5/e);for(let E=0;E<=e;E++){const A=E/e;u.x=-t*Math.cos(s+A*o)*Math.sin(r+_*a),u.y=t*Math.cos(r+_*a),u.z=t*Math.sin(s+A*o)*Math.sin(r+_*a),x.push(u.x,u.y,u.z),p.copy(u).normalize(),M.push(p.x,p.y,p.z),g.push(A+v,1-_),m.push(h++)}c.push(m)}for(let d=0;d<n;d++)for(let m=0;m<e;m++){const _=c[d][m+1],v=c[d][m],E=c[d+1][m],A=c[d+1][m+1];(d!==0||r>0)&&f.push(_,v,A),(d!==n-1||l<Math.PI)&&f.push(v,E,A)}this.setIndex(f),this.setAttribute("position",new me(x,3)),this.setAttribute("normal",new me(M,3)),this.setAttribute("uv",new me(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xe(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class mi extends Ge{constructor(t=1,e=.4,n=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:o},n=Math.floor(n),s=Math.floor(s);const r=[],a=[],l=[],h=[],c=new X,u=new X,p=new X;for(let f=0;f<=n;f++)for(let x=0;x<=s;x++){const M=x/s*o,g=f/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(M),u.y=(t+e*Math.cos(g))*Math.sin(M),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),c.x=t*Math.cos(M),c.y=t*Math.sin(M),p.subVectors(u,c).normalize(),l.push(p.x,p.y,p.z),h.push(x/s),h.push(f/n)}for(let f=1;f<=n;f++)for(let x=1;x<=s;x++){const M=(s+1)*f+x-1,g=(s+1)*(f-1)+x-1,d=(s+1)*(f-1)+x,m=(s+1)*f+x;r.push(M,g,m),r.push(g,d,m)}this.setIndex(r),this.setAttribute("position",new me(a,3)),this.setAttribute("normal",new me(l,3)),this.setAttribute("uv",new me(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mi(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class kp extends Be{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class St extends ts{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new It(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gr,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ce,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class So extends St{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new At(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ae(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new It(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new It(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new It(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Hp extends ts{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gr,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}}class Vp extends ts{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gr,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ce,this.combine=rc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Gp extends ts{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Wp extends ts{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Po extends Fe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Xp extends Po{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new It(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ba=new he,dh=new X,ph=new X;class Ac{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new At(512,512),this.mapType=Gn,this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yc,this._frameExtents=new At(1,1),this._viewportCount=1,this._viewports=[new ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;dh.setFromMatrixPosition(t.matrixWorld),e.position.copy(dh),ph.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ph),e.updateMatrixWorld(),ba.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ba,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ba)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class qp extends Ac{constructor(){super(new on(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,n=Os*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,o=t.distance||e.far;(n!==e.fov||s!==e.aspect||o!==e.far)&&(e.fov=n,e.aspect=s,e.far=o,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class rf extends Po{constructor(t,e,n=0,s=Math.PI/3,o=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.target=new Fe,this.distance=n,this.angle=s,this.penumbra=o,this.decay=r,this.map=null,this.shadow=new qp}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const mh=new he,no=new X,Ea=new X;class Yp extends Ac{constructor(){super(new on(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new At(4,2),this._viewportCount=6,this._viewports=[new ye(2,1,1,1),new ye(0,1,1,1),new ye(3,1,1,1),new ye(1,1,1,1),new ye(3,0,1,1),new ye(1,0,1,1)],this._cubeDirections=[new X(1,0,0),new X(-1,0,0),new X(0,0,1),new X(0,0,-1),new X(0,1,0),new X(0,-1,0)],this._cubeUps=[new X(0,1,0),new X(0,1,0),new X(0,1,0),new X(0,1,0),new X(0,0,1),new X(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),no.setFromMatrixPosition(t.matrixWorld),n.position.copy(no),Ea.copy(n.position),Ea.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ea),n.updateMatrixWorld(),s.makeTranslation(-no.x,-no.y,-no.z),mh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mh,n.coordinateSystem,n.reversedDepth)}}class ti extends Po{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Yp}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Cc extends Yu{constructor(t=-1,e=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-t,r=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=h*this.view.offsetX,r=o+h*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Zp extends Ac{constructor(){super(new Cc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ds extends Po{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.target=new Fe,this.shadow=new Zp}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class af extends Po{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class $p extends on{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class jp{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}const gh=new he;class lf{constructor(t,e,n=0,s=1/0){this.ray=new Vu(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new xc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return gh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(gh),this}intersectObject(t,e=!0,n=[]){return Ol(t,this,n,e),n.sort(xh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,o=t.length;s<o;s++)Ol(t[s],this,n,e);return n.sort(xh),n}}function xh(i,t){return i.distance-t.distance}function Ol(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const o=i.children;for(let r=0,a=o.length;r<a;r++)Ol(o[r],t,e,!0)}}function vh(i,t,e,n){const s=Kp(n);switch(e){case zu:return i*t;case uc:return i*t/s.components*s.byteLength;case fc:return i*t/s.components*s.byteLength;case Fu:return i*t*2/s.components*s.byteLength;case dc:return i*t*2/s.components*s.byteLength;case Nu:return i*t*3/s.components*s.byteLength;case Pn:return i*t*4/s.components*s.byteLength;case pc:return i*t*4/s.components*s.byteLength;case gr:case xr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case vr:case _r:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ll:case hl:return Math.max(i,16)*Math.max(t,8)/4;case al:case cl:return Math.max(i,8)*Math.max(t,8)/2;case ul:case fl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case dl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case pl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ml:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case gl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case xl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case vl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case _l:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ml:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case yl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Sl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case wl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case bl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case El:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Tl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Al:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Cl:case Rl:case Pl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Dl:case Il:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ll:case Ul:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Kp(i){switch(i){case Gn:case Du:return{byteLength:1,components:1};case go:case Iu:case Vn:return{byteLength:2,components:1};case cc:case hc:return{byteLength:2,components:4};case ji:case lc:case Jn:return{byteLength:4,components:1};case Lu:case Uu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:oc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=oc);function cf(){let i=null,t=!1,e=null,n=null;function s(o,r){e(o,r),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function Jp(i){const t=new WeakMap;function e(a,l){const h=a.array,c=a.usage,u=h.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,h,c),a.onUploadCallback();let f;if(h instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)f=i.HALF_FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=i.SHORT;else if(h instanceof Uint32Array)f=i.UNSIGNED_INT;else if(h instanceof Int32Array)f=i.INT;else if(h instanceof Int8Array)f=i.BYTE;else if(h instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,h){const c=l.array,u=l.updateRanges;if(i.bindBuffer(h,a),u.length===0)i.bufferSubData(h,0,c);else{u.sort((f,x)=>f.start-x.start);let p=0;for(let f=1;f<u.length;f++){const x=u[p],M=u[f];M.start<=x.start+x.count+1?x.count=Math.max(x.count,M.start+M.count-x.start):(++p,u[p]=M)}u.length=p+1;for(let f=0,x=u.length;f<x;f++){const M=u[f];i.bufferSubData(h,M.start*c.BYTES_PER_ELEMENT,c,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const c=t.get(a);(!c||c.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const h=t.get(a);if(h===void 0)t.set(a,e(a,l));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,a,l),h.version=a.version}}return{get:s,remove:o,update:r}}var Qp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tm=`#ifdef USE_ALPHAHASH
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
#endif`,em=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,im=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,om=`#ifdef USE_AOMAP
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
#endif`,rm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,am=`#ifdef USE_BATCHING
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
#endif`,lm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,um=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fm=`#ifdef USE_IRIDESCENCE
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
#endif`,dm=`#ifdef USE_BUMPMAP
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
#endif`,pm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,mm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,_m=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Mm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ym=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Sm=`#define PI 3.141592653589793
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
} // validated`,wm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,bm=`vec3 transformedNormal = objectNormal;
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
#endif`,Em=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Am=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Rm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Pm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Dm=`#ifdef USE_ENVMAP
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
#endif`,Im=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Lm=`#ifdef USE_ENVMAP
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
#endif`,Um=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zm=`#ifdef USE_ENVMAP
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
#endif`,Nm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Om=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,km=`#ifdef USE_GRADIENTMAP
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
}`,Hm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wm=`uniform bool receiveShadow;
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
#endif`,Xm=`#ifdef USE_ENVMAP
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
#endif`,qm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$m=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jm=`PhysicalMaterial material;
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
#endif`,Km=`struct PhysicalMaterial {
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
}`,Jm=`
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
#endif`,Qm=`#if defined( RE_IndirectDiffuse )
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
#endif`,t0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,e0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,n0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,i0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,s0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,o0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,r0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,a0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,l0=`#if defined( USE_POINTS_UV )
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
#endif`,c0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,h0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,u0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,f0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,d0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,p0=`#ifdef USE_MORPHTARGETS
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
#endif`,m0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,g0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,x0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,v0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,M0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,y0=`#ifdef USE_NORMALMAP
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
#endif`,S0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,w0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,b0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,E0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,T0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,A0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,C0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,R0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,P0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,D0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,I0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,L0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,U0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,z0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,N0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,F0=`float getShadowMask() {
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
}`,O0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,B0=`#ifdef USE_SKINNING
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
#endif`,k0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,H0=`#ifdef USE_SKINNING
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
#endif`,V0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,G0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,W0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,X0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,q0=`#ifdef USE_TRANSMISSION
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
#endif`,Y0=`#ifdef USE_TRANSMISSION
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
#endif`,Z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const J0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Q0=`uniform sampler2D t2D;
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
}`,tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ig=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sg=`#include <common>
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
}`,og=`#if DEPTH_PACKING == 3200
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
}`,rg=`#define DISTANCE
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
}`,ag=`#define DISTANCE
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
}`,lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hg=`uniform float scale;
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
}`,ug=`uniform vec3 diffuse;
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
}`,fg=`#include <common>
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
}`,dg=`uniform vec3 diffuse;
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
}`,pg=`#define LAMBERT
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
}`,mg=`#define LAMBERT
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
}`,gg=`#define MATCAP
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
}`,xg=`#define MATCAP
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
}`,vg=`#define NORMAL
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
}`,_g=`#define NORMAL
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
}`,Mg=`#define PHONG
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
}`,yg=`#define PHONG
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
}`,Sg=`#define STANDARD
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
}`,wg=`#define STANDARD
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
}`,bg=`#define TOON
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
}`,Eg=`#define TOON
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
}`,Tg=`uniform float size;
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
}`,Ag=`uniform vec3 diffuse;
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
}`,Cg=`#include <common>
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
}`,Rg=`uniform vec3 color;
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
}`,Pg=`uniform float rotation;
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
}`,Dg=`uniform vec3 diffuse;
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
}`,oe={alphahash_fragment:Qp,alphahash_pars_fragment:tm,alphamap_fragment:em,alphamap_pars_fragment:nm,alphatest_fragment:im,alphatest_pars_fragment:sm,aomap_fragment:om,aomap_pars_fragment:rm,batching_pars_vertex:am,batching_vertex:lm,begin_vertex:cm,beginnormal_vertex:hm,bsdfs:um,iridescence_fragment:fm,bumpmap_pars_fragment:dm,clipping_planes_fragment:pm,clipping_planes_pars_fragment:mm,clipping_planes_pars_vertex:gm,clipping_planes_vertex:xm,color_fragment:vm,color_pars_fragment:_m,color_pars_vertex:Mm,color_vertex:ym,common:Sm,cube_uv_reflection_fragment:wm,defaultnormal_vertex:bm,displacementmap_pars_vertex:Em,displacementmap_vertex:Tm,emissivemap_fragment:Am,emissivemap_pars_fragment:Cm,colorspace_fragment:Rm,colorspace_pars_fragment:Pm,envmap_fragment:Dm,envmap_common_pars_fragment:Im,envmap_pars_fragment:Lm,envmap_pars_vertex:Um,envmap_physical_pars_fragment:Xm,envmap_vertex:zm,fog_vertex:Nm,fog_pars_vertex:Fm,fog_fragment:Om,fog_pars_fragment:Bm,gradientmap_pars_fragment:km,lightmap_pars_fragment:Hm,lights_lambert_fragment:Vm,lights_lambert_pars_fragment:Gm,lights_pars_begin:Wm,lights_toon_fragment:qm,lights_toon_pars_fragment:Ym,lights_phong_fragment:Zm,lights_phong_pars_fragment:$m,lights_physical_fragment:jm,lights_physical_pars_fragment:Km,lights_fragment_begin:Jm,lights_fragment_maps:Qm,lights_fragment_end:t0,logdepthbuf_fragment:e0,logdepthbuf_pars_fragment:n0,logdepthbuf_pars_vertex:i0,logdepthbuf_vertex:s0,map_fragment:o0,map_pars_fragment:r0,map_particle_fragment:a0,map_particle_pars_fragment:l0,metalnessmap_fragment:c0,metalnessmap_pars_fragment:h0,morphinstance_vertex:u0,morphcolor_vertex:f0,morphnormal_vertex:d0,morphtarget_pars_vertex:p0,morphtarget_vertex:m0,normal_fragment_begin:g0,normal_fragment_maps:x0,normal_pars_fragment:v0,normal_pars_vertex:_0,normal_vertex:M0,normalmap_pars_fragment:y0,clearcoat_normal_fragment_begin:S0,clearcoat_normal_fragment_maps:w0,clearcoat_pars_fragment:b0,iridescence_pars_fragment:E0,opaque_fragment:T0,packing:A0,premultiplied_alpha_fragment:C0,project_vertex:R0,dithering_fragment:P0,dithering_pars_fragment:D0,roughnessmap_fragment:I0,roughnessmap_pars_fragment:L0,shadowmap_pars_fragment:U0,shadowmap_pars_vertex:z0,shadowmap_vertex:N0,shadowmask_pars_fragment:F0,skinbase_vertex:O0,skinning_pars_vertex:B0,skinning_vertex:k0,skinnormal_vertex:H0,specularmap_fragment:V0,specularmap_pars_fragment:G0,tonemapping_fragment:W0,tonemapping_pars_fragment:X0,transmission_fragment:q0,transmission_pars_fragment:Y0,uv_pars_fragment:Z0,uv_pars_vertex:$0,uv_vertex:j0,worldpos_vertex:K0,background_vert:J0,background_frag:Q0,backgroundCube_vert:tg,backgroundCube_frag:eg,cube_vert:ng,cube_frag:ig,depth_vert:sg,depth_frag:og,distanceRGBA_vert:rg,distanceRGBA_frag:ag,equirect_vert:lg,equirect_frag:cg,linedashed_vert:hg,linedashed_frag:ug,meshbasic_vert:fg,meshbasic_frag:dg,meshlambert_vert:pg,meshlambert_frag:mg,meshmatcap_vert:gg,meshmatcap_frag:xg,meshnormal_vert:vg,meshnormal_frag:_g,meshphong_vert:Mg,meshphong_frag:yg,meshphysical_vert:Sg,meshphysical_frag:wg,meshtoon_vert:bg,meshtoon_frag:Eg,points_vert:Tg,points_frag:Ag,shadow_vert:Cg,shadow_frag:Rg,sprite_vert:Pg,sprite_frag:Dg},Nt={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},envMapRotation:{value:new se},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new At(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new At(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},$n={basic:{uniforms:nn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:nn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new It(0)}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:nn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:nn([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:nn([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new It(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:nn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:nn([Nt.points,Nt.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:nn([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:nn([Nt.common,Nt.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:nn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:nn([Nt.sprite,Nt.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new se}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distanceRGBA:{uniforms:nn([Nt.common,Nt.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distanceRGBA_vert,fragmentShader:oe.distanceRGBA_frag},shadow:{uniforms:nn([Nt.lights,Nt.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};$n.physical={uniforms:nn([$n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new At(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new At},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new At},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};const Qo={r:0,b:0,g:0},ki=new Ce,Ig=new he;function Lg(i,t,e,n,s,o,r){const a=new It(0);let l=o===!0?0:1,h,c,u=null,p=0,f=null;function x(_){let v=_.isScene===!0?_.background:null;return v&&v.isTexture&&(v=(_.backgroundBlurriness>0?e:t).get(v)),v}function M(_){let v=!1;const E=x(_);E===null?d(a,l):E&&E.isColor&&(d(E,1),v=!0);const A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(_,v){const E=x(v);E&&(E.isCubeTexture||E.mapping===Vr)?(c===void 0&&(c=new ft(new Dt(1,1,1),new Be({name:"BackgroundCubeMaterial",uniforms:Bs($n.backgroundCube.uniforms),vertexShader:$n.backgroundCube.vertexShader,fragmentShader:$n.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,C,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),ki.copy(v.backgroundRotation),ki.x*=-1,ki.y*=-1,ki.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(ki.y*=-1,ki.z*=-1),c.material.uniforms.envMap.value=E,c.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ig.makeRotationFromEuler(ki)),c.material.toneMapped=fe.getTransfer(E.colorSpace)!==_e,(u!==E||p!==E.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=E,p=E.version,f=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):E&&E.isTexture&&(h===void 0&&(h=new ft(new Ii(2,2),new Be({name:"BackgroundMaterial",uniforms:Bs($n.background.uniforms),vertexShader:$n.background.vertexShader,fragmentShader:$n.background.fragmentShader,side:Ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=E,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.toneMapped=fe.getTransfer(E.colorSpace)!==_e,E.matrixAutoUpdate===!0&&E.updateMatrix(),h.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||p!==E.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=E,p=E.version,f=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null))}function d(_,v){_.getRGB(Qo,qu(i)),n.buffers.color.setClear(Qo.r,Qo.g,Qo.b,v,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,v=1){a.set(_),l=v,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,d(a,l)},render:M,addToRenderList:g,dispose:m}}function Ug(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null);let o=s,r=!1;function a(S,D,k,Y,w){let R=!1;const z=u(Y,k,D);o!==z&&(o=z,h(o.object)),R=f(S,Y,k,w),R&&x(S,Y,k,w),w!==null&&t.update(w,i.ELEMENT_ARRAY_BUFFER),(R||r)&&(r=!1,v(S,D,k,Y),w!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(w).buffer))}function l(){return i.createVertexArray()}function h(S){return i.bindVertexArray(S)}function c(S){return i.deleteVertexArray(S)}function u(S,D,k){const Y=k.wireframe===!0;let w=n[S.id];w===void 0&&(w={},n[S.id]=w);let R=w[D.id];R===void 0&&(R={},w[D.id]=R);let z=R[Y];return z===void 0&&(z=p(l()),R[Y]=z),z}function p(S){const D=[],k=[],Y=[];for(let w=0;w<e;w++)D[w]=0,k[w]=0,Y[w]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:k,attributeDivisors:Y,object:S,attributes:{},index:null}}function f(S,D,k,Y){const w=o.attributes,R=D.attributes;let z=0;const V=k.getAttributes();for(const I in V)if(V[I].location>=0){const Z=w[I];let O=R[I];if(O===void 0&&(I==="instanceMatrix"&&S.instanceMatrix&&(O=S.instanceMatrix),I==="instanceColor"&&S.instanceColor&&(O=S.instanceColor)),Z===void 0||Z.attribute!==O||O&&Z.data!==O.data)return!0;z++}return o.attributesNum!==z||o.index!==Y}function x(S,D,k,Y){const w={},R=D.attributes;let z=0;const V=k.getAttributes();for(const I in V)if(V[I].location>=0){let Z=R[I];Z===void 0&&(I==="instanceMatrix"&&S.instanceMatrix&&(Z=S.instanceMatrix),I==="instanceColor"&&S.instanceColor&&(Z=S.instanceColor));const O={};O.attribute=Z,Z&&Z.data&&(O.data=Z.data),w[I]=O,z++}o.attributes=w,o.attributesNum=z,o.index=Y}function M(){const S=o.newAttributes;for(let D=0,k=S.length;D<k;D++)S[D]=0}function g(S){d(S,0)}function d(S,D){const k=o.newAttributes,Y=o.enabledAttributes,w=o.attributeDivisors;k[S]=1,Y[S]===0&&(i.enableVertexAttribArray(S),Y[S]=1),w[S]!==D&&(i.vertexAttribDivisor(S,D),w[S]=D)}function m(){const S=o.newAttributes,D=o.enabledAttributes;for(let k=0,Y=D.length;k<Y;k++)D[k]!==S[k]&&(i.disableVertexAttribArray(k),D[k]=0)}function _(S,D,k,Y,w,R,z){z===!0?i.vertexAttribIPointer(S,D,k,w,R):i.vertexAttribPointer(S,D,k,Y,w,R)}function v(S,D,k,Y){M();const w=Y.attributes,R=k.getAttributes(),z=D.defaultAttributeValues;for(const V in R){const I=R[V];if(I.location>=0){let N=w[V];if(N===void 0&&(V==="instanceMatrix"&&S.instanceMatrix&&(N=S.instanceMatrix),V==="instanceColor"&&S.instanceColor&&(N=S.instanceColor)),N!==void 0){const Z=N.normalized,O=N.itemSize,F=t.get(N);if(F===void 0)continue;const G=F.buffer,ht=F.type,st=F.bytesPerElement,b=ht===i.INT||ht===i.UNSIGNED_INT||N.gpuType===lc;if(N.isInterleavedBufferAttribute){const H=N.data,j=H.stride,J=N.offset;if(H.isInstancedInterleavedBuffer){for(let tt=0;tt<I.locationSize;tt++)d(I.location+tt,H.meshPerAttribute);S.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let tt=0;tt<I.locationSize;tt++)g(I.location+tt);i.bindBuffer(i.ARRAY_BUFFER,G);for(let tt=0;tt<I.locationSize;tt++)_(I.location+tt,O/I.locationSize,ht,Z,j*st,(J+O/I.locationSize*tt)*st,b)}else{if(N.isInstancedBufferAttribute){for(let H=0;H<I.locationSize;H++)d(I.location+H,N.meshPerAttribute);S.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let H=0;H<I.locationSize;H++)g(I.location+H);i.bindBuffer(i.ARRAY_BUFFER,G);for(let H=0;H<I.locationSize;H++)_(I.location+H,O/I.locationSize,ht,Z,O*st,O/I.locationSize*H*st,b)}}else if(z!==void 0){const Z=z[V];if(Z!==void 0)switch(Z.length){case 2:i.vertexAttrib2fv(I.location,Z);break;case 3:i.vertexAttrib3fv(I.location,Z);break;case 4:i.vertexAttrib4fv(I.location,Z);break;default:i.vertexAttrib1fv(I.location,Z)}}}}m()}function E(){P();for(const S in n){const D=n[S];for(const k in D){const Y=D[k];for(const w in Y)c(Y[w].object),delete Y[w];delete D[k]}delete n[S]}}function A(S){if(n[S.id]===void 0)return;const D=n[S.id];for(const k in D){const Y=D[k];for(const w in Y)c(Y[w].object),delete Y[w];delete D[k]}delete n[S.id]}function C(S){for(const D in n){const k=n[D];if(k[S.id]===void 0)continue;const Y=k[S.id];for(const w in Y)c(Y[w].object),delete Y[w];delete k[S.id]}}function P(){y(),r=!0,o!==s&&(o=s,h(o.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:y,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfProgram:C,initAttributes:M,enableAttribute:g,disableUnusedAttributes:m}}function zg(i,t,e){let n;function s(h){n=h}function o(h,c){i.drawArrays(n,h,c),e.update(c,n,1)}function r(h,c,u){u!==0&&(i.drawArraysInstanced(n,h,c,u),e.update(c,n,u))}function a(h,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,c,0,u);let f=0;for(let x=0;x<u;x++)f+=c[x];e.update(f,n,1)}function l(h,c,u,p){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let x=0;x<h.length;x++)r(h[x],c[x],p[x]);else{f.multiDrawArraysInstancedWEBGL(n,h,0,c,0,p,0,u);let x=0;for(let M=0;M<u;M++)x+=c[M]*p[M];e.update(x,n,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Ng(i,t,e,n){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(C){return!(C!==Pn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const P=C===Vn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Gn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Jn&&!P)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp";const c=l(h);c!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);const u=e.logarithmicDepthBuffer===!0,p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),m=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=x>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:f,maxVertexTextures:x,maxTextureSize:M,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:m,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:E,maxSamples:A}}function Fg(i){const t=this;let e=null,n=0,s=!1,o=!1;const r=new Gi,a=new se,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){const f=u.length!==0||p||n!==0||s;return s=p,n=u.length,f},this.beginShadows=function(){o=!0,c(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(u,p){e=c(u,p,0)},this.setState=function(u,p,f){const x=u.clippingPlanes,M=u.clipIntersection,g=u.clipShadows,d=i.get(u);if(!s||x===null||x.length===0||o&&!g)o?c(null):h();else{const m=o?0:n,_=m*4;let v=d.clippingState||null;l.value=v,v=c(x,p,_,f);for(let E=0;E!==_;++E)v[E]=e[E];d.clippingState=v,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=m}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(u,p,f,x){const M=u!==null?u.length:0;let g=null;if(M!==0){if(g=l.value,x!==!0||g===null){const d=f+M*4,m=p.matrixWorldInverse;a.getNormalMatrix(m),(g===null||g.length<d)&&(g=new Float32Array(d));for(let _=0,v=f;_!==M;++_,v+=4)r.copy(u[_]).applyMatrix4(m,a),r.normal.toArray(g,v),g[v+3]=r.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,g}}function Og(i){let t=new WeakMap;function e(r,a){return a===sl?r.mapping=Ls:a===ol&&(r.mapping=Us),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===sl||a===ol)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const h=new tp(l.height);return h.fromEquirectangularTexture(i,r),t.set(r,h),r.addEventListener("dispose",s),e(h.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}const Es=4,_h=[.125,.215,.35,.446,.526,.582],Xi=20,Ta=new Cc,Mh=new It;let Aa=null,Ca=0,Ra=0,Pa=!1;const Wi=(1+Math.sqrt(5))/2,_s=1/Wi,yh=[new X(-Wi,_s,0),new X(Wi,_s,0),new X(-_s,0,Wi),new X(_s,0,Wi),new X(0,Wi,-_s),new X(0,Wi,_s),new X(-1,1,-1),new X(1,1,-1),new X(-1,1,1),new X(1,1,1)],Bg=new X;class Bl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,o={}){const{size:r=256,position:a=Bg}=o;Aa=this._renderer.getRenderTarget(),Ca=this._renderer.getActiveCubeFace(),Ra=this._renderer.getActiveMipmapLevel(),Pa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Aa,Ca,Ra),this._renderer.xr.enabled=Pa,t.scissorTest=!1,tr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ls||t.mapping===Us?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Aa=this._renderer.getRenderTarget(),Ca=this._renderer.getActiveCubeFace(),Ra=this._renderer.getActiveMipmapLevel(),Pa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Kn,minFilter:Kn,generateMipmaps:!1,type:Vn,format:Pn,colorSpace:Fs,depthBuffer:!1},s=Sh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Sh(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=kg(o)),this._blurMaterial=Hg(o,t,e)}return s}_compileMaterial(t){const e=new ft(this._lodPlanes[0],t);this._renderer.compile(e,Ta)}_sceneToCubeUV(t,e,n,s,o){const l=new on(90,1,e,n),h=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,p=u.autoClear,f=u.toneMapping;u.getClearColor(Mh),u.toneMapping=Ti,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const M=new Ne({name:"PMREM.Background",side:je,depthWrite:!1,depthTest:!1}),g=new ft(new Dt,M);let d=!1;const m=t.background;m?m.isColor&&(M.color.copy(m),t.background=null,d=!0):(M.color.copy(Mh),d=!0);for(let _=0;_<6;_++){const v=_%3;v===0?(l.up.set(0,h[_],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x+c[_],o.y,o.z)):v===1?(l.up.set(0,0,h[_]),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y+c[_],o.z)):(l.up.set(0,h[_],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y,o.z+c[_]));const E=this._cubeSize;tr(s,v*E,_>2?E:0,E,E),u.setRenderTarget(s),d&&u.render(g,l),u.render(t,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=p,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Ls||t.mapping===Us;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=bh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wh());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new ft(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const l=this._cubeSize;tr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,Ta)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=yh[(s-o-1)%yh.length];this._blur(t,o-1,o,r,a)}e.autoClear=n}_blur(t,e,n,s,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,s,"latitudinal",o),this._halfBlur(r,t,n,n,s,"longitudinal",o)}_halfBlur(t,e,n,s,o,r,a){const l=this._renderer,h=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const c=3,u=new ft(this._lodPlanes[s],h),p=h.uniforms,f=this._sizeLods[n]-1,x=isFinite(o)?Math.PI/(2*f):2*Math.PI/(2*Xi-1),M=o/x,g=isFinite(o)?1+Math.floor(c*M):Xi;g>Xi&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Xi}`);const d=[];let m=0;for(let C=0;C<Xi;++C){const P=C/M,y=Math.exp(-P*P/2);d.push(y),C===0?m+=y:C<g&&(m+=2*y)}for(let C=0;C<d.length;C++)d[C]=d[C]/m;p.envMap.value=t.texture,p.samples.value=g,p.weights.value=d,p.latitudinal.value=r==="latitudinal",a&&(p.poleAxis.value=a);const{_lodMax:_}=this;p.dTheta.value=x,p.mipInt.value=_-n;const v=this._sizeLods[s],E=3*v*(s>_-Es?s-_+Es:0),A=4*(this._cubeSize-v);tr(e,E,A,3*v,2*v),l.setRenderTarget(e),l.render(u,Ta)}}function kg(i){const t=[],e=[],n=[];let s=i;const o=i-Es+1+_h.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);e.push(a);let l=1/a;r>i-Es?l=_h[r-i+Es-1]:r===0&&(l=0),n.push(l);const h=1/(a-2),c=-h,u=1+h,p=[c,c,u,c,u,u,c,c,u,u,c,u],f=6,x=6,M=3,g=2,d=1,m=new Float32Array(M*x*f),_=new Float32Array(g*x*f),v=new Float32Array(d*x*f);for(let A=0;A<f;A++){const C=A%3*2/3-1,P=A>2?0:-1,y=[C,P,0,C+2/3,P,0,C+2/3,P+1,0,C,P,0,C+2/3,P+1,0,C,P+1,0];m.set(y,M*x*A),_.set(p,g*x*A);const S=[A,A,A,A,A,A];v.set(S,d*x*A)}const E=new Ge;E.setAttribute("position",new an(m,M)),E.setAttribute("uv",new an(_,g)),E.setAttribute("faceIndex",new an(v,d)),t.push(E),s>Es&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Sh(i,t,e){const n=new yn(i,t,e);return n.texture.mapping=Vr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function tr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Hg(i,t,e){const n=new Float32Array(Xi),s=new X(0,1,0);return new Be({name:"SphericalGaussianBlur",defines:{n:Xi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Rc(),fragmentShader:`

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
		`,blending:Xe,depthTest:!1,depthWrite:!1})}function wh(){return new Be({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Rc(),fragmentShader:`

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
		`,blending:Xe,depthTest:!1,depthWrite:!1})}function bh(){return new Be({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Rc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xe,depthTest:!1,depthWrite:!1})}function Rc(){return`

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
	`}function Vg(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,h=l===sl||l===ol,c=l===Ls||l===Us;if(h||c){let u=t.get(a);const p=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new Bl(i)),u=h?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return h&&f&&f.height>0||c&&f&&s(f)?(e===null&&(e=new Bl(i)),u=h?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",o),u.texture):null}}}return a}function s(a){let l=0;const h=6;for(let c=0;c<h;c++)a[c]!==void 0&&l++;return l===h}function o(a){const l=a.target;l.removeEventListener("dispose",o);const h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function Gg(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&vo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Wg(i,t,e,n){const s={},o=new WeakMap;function r(u){const p=u.target;p.index!==null&&t.remove(p.index);for(const x in p.attributes)t.remove(p.attributes[x]);p.removeEventListener("dispose",r),delete s[p.id];const f=o.get(p);f&&(t.remove(f),o.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(u,p){return s[p.id]===!0||(p.addEventListener("dispose",r),s[p.id]=!0,e.memory.geometries++),p}function l(u){const p=u.attributes;for(const f in p)t.update(p[f],i.ARRAY_BUFFER)}function h(u){const p=[],f=u.index,x=u.attributes.position;let M=0;if(f!==null){const m=f.array;M=f.version;for(let _=0,v=m.length;_<v;_+=3){const E=m[_+0],A=m[_+1],C=m[_+2];p.push(E,A,A,C,C,E)}}else if(x!==void 0){const m=x.array;M=x.version;for(let _=0,v=m.length/3-1;_<v;_+=3){const E=_+0,A=_+1,C=_+2;p.push(E,A,A,C,C,E)}}else return;const g=new(ku(p)?Xu:Wu)(p,1);g.version=M;const d=o.get(u);d&&t.remove(d),o.set(u,g)}function c(u){const p=o.get(u);if(p){const f=u.index;f!==null&&p.version<f.version&&h(u)}else h(u);return o.get(u)}return{get:a,update:l,getWireframeAttribute:c}}function Xg(i,t,e){let n;function s(p){n=p}let o,r;function a(p){o=p.type,r=p.bytesPerElement}function l(p,f){i.drawElements(n,f,o,p*r),e.update(f,n,1)}function h(p,f,x){x!==0&&(i.drawElementsInstanced(n,f,o,p*r,x),e.update(f,n,x))}function c(p,f,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,o,p,0,x);let g=0;for(let d=0;d<x;d++)g+=f[d];e.update(g,n,1)}function u(p,f,x,M){if(x===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let d=0;d<p.length;d++)h(p[d]/r,f[d],M[d]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,o,p,0,M,0,x);let d=0;for(let m=0;m<x;m++)d+=f[m]*M[m];e.update(d,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=u}function qg(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=a*(o/3);break;case i.LINES:e.lines+=a*(o/2);break;case i.LINE_STRIP:e.lines+=a*(o-1);break;case i.LINE_LOOP:e.lines+=a*o;break;case i.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Yg(i,t,e){const n=new WeakMap,s=new ye;function o(r,a,l){const h=r.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=c!==void 0?c.length:0;let p=n.get(a);if(p===void 0||p.count!==u){let S=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",S)};var f=S;p!==void 0&&p.texture.dispose();const x=a.morphAttributes.position!==void 0,M=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let v=0;x===!0&&(v=1),M===!0&&(v=2),g===!0&&(v=3);let E=a.attributes.position.count*v,A=1;E>t.maxTextureSize&&(A=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);const C=new Float32Array(E*A*4*u),P=new Hu(C,E,A,u);P.type=Jn,P.needsUpdate=!0;const y=v*4;for(let D=0;D<u;D++){const k=d[D],Y=m[D],w=_[D],R=E*A*4*D;for(let z=0;z<k.count;z++){const V=z*y;x===!0&&(s.fromBufferAttribute(k,z),C[R+V+0]=s.x,C[R+V+1]=s.y,C[R+V+2]=s.z,C[R+V+3]=0),M===!0&&(s.fromBufferAttribute(Y,z),C[R+V+4]=s.x,C[R+V+5]=s.y,C[R+V+6]=s.z,C[R+V+7]=0),g===!0&&(s.fromBufferAttribute(w,z),C[R+V+8]=s.x,C[R+V+9]=s.y,C[R+V+10]=s.z,C[R+V+11]=w.itemSize===4?s.w:1)}}p={count:u,texture:P,size:new At(E,A)},n.set(a,p),a.addEventListener("dispose",S)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let x=0;for(let g=0;g<h.length;g++)x+=h[g];const M=a.morphTargetsRelative?1:1-x;l.getUniforms().setValue(i,"morphTargetBaseInfluence",M),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:o}}function Zg(i,t,e,n){let s=new WeakMap;function o(l){const h=n.render.frame,c=l.geometry,u=t.get(l,c);if(s.get(u)!==h&&(t.update(u),s.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){const p=l.skeleton;s.get(p)!==h&&(p.update(),s.set(p,h))}return u}function r(){s=new WeakMap}function a(l){const h=l.target;h.removeEventListener("dispose",a),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:r}}const hf=new Ke,Eh=new Sc(1,1),uf=new Hu,ff=new Od,df=new Zu,Th=[],Ah=[],Ch=new Float32Array(16),Rh=new Float32Array(9),Ph=new Float32Array(4);function Ws(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let o=Th[s];if(o===void 0&&(o=new Float32Array(s),Th[s]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,i[r].toArray(o,a)}return o}function He(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ve(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function qr(i,t){let e=Ah[t];e===void 0&&(e=new Int32Array(t),Ah[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function $g(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function jg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2fv(this.addr,t),Ve(e,t)}}function Kg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(He(e,t))return;i.uniform3fv(this.addr,t),Ve(e,t)}}function Jg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4fv(this.addr,t),Ve(e,t)}}function Qg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ve(e,t)}else{if(He(e,n))return;Ph.set(n),i.uniformMatrix2fv(this.addr,!1,Ph),Ve(e,n)}}function tx(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ve(e,t)}else{if(He(e,n))return;Rh.set(n),i.uniformMatrix3fv(this.addr,!1,Rh),Ve(e,n)}}function ex(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ve(e,t)}else{if(He(e,n))return;Ch.set(n),i.uniformMatrix4fv(this.addr,!1,Ch),Ve(e,n)}}function nx(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function ix(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2iv(this.addr,t),Ve(e,t)}}function sx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;i.uniform3iv(this.addr,t),Ve(e,t)}}function ox(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4iv(this.addr,t),Ve(e,t)}}function rx(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function ax(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2uiv(this.addr,t),Ve(e,t)}}function lx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;i.uniform3uiv(this.addr,t),Ve(e,t)}}function cx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4uiv(this.addr,t),Ve(e,t)}}function hx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(Eh.compareFunction=Ou,o=Eh):o=hf,e.setTexture2D(t||o,s)}function ux(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ff,s)}function fx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||df,s)}function dx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||uf,s)}function px(i){switch(i){case 5126:return $g;case 35664:return jg;case 35665:return Kg;case 35666:return Jg;case 35674:return Qg;case 35675:return tx;case 35676:return ex;case 5124:case 35670:return nx;case 35667:case 35671:return ix;case 35668:case 35672:return sx;case 35669:case 35673:return ox;case 5125:return rx;case 36294:return ax;case 36295:return lx;case 36296:return cx;case 35678:case 36198:case 36298:case 36306:case 35682:return hx;case 35679:case 36299:case 36307:return ux;case 35680:case 36300:case 36308:case 36293:return fx;case 36289:case 36303:case 36311:case 36292:return dx}}function mx(i,t){i.uniform1fv(this.addr,t)}function gx(i,t){const e=Ws(t,this.size,2);i.uniform2fv(this.addr,e)}function xx(i,t){const e=Ws(t,this.size,3);i.uniform3fv(this.addr,e)}function vx(i,t){const e=Ws(t,this.size,4);i.uniform4fv(this.addr,e)}function _x(i,t){const e=Ws(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Mx(i,t){const e=Ws(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function yx(i,t){const e=Ws(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Sx(i,t){i.uniform1iv(this.addr,t)}function wx(i,t){i.uniform2iv(this.addr,t)}function bx(i,t){i.uniform3iv(this.addr,t)}function Ex(i,t){i.uniform4iv(this.addr,t)}function Tx(i,t){i.uniform1uiv(this.addr,t)}function Ax(i,t){i.uniform2uiv(this.addr,t)}function Cx(i,t){i.uniform3uiv(this.addr,t)}function Rx(i,t){i.uniform4uiv(this.addr,t)}function Px(i,t,e){const n=this.cache,s=t.length,o=qr(e,s);He(n,o)||(i.uniform1iv(this.addr,o),Ve(n,o));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||hf,o[r])}function Dx(i,t,e){const n=this.cache,s=t.length,o=qr(e,s);He(n,o)||(i.uniform1iv(this.addr,o),Ve(n,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||ff,o[r])}function Ix(i,t,e){const n=this.cache,s=t.length,o=qr(e,s);He(n,o)||(i.uniform1iv(this.addr,o),Ve(n,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||df,o[r])}function Lx(i,t,e){const n=this.cache,s=t.length,o=qr(e,s);He(n,o)||(i.uniform1iv(this.addr,o),Ve(n,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||uf,o[r])}function Ux(i){switch(i){case 5126:return mx;case 35664:return gx;case 35665:return xx;case 35666:return vx;case 35674:return _x;case 35675:return Mx;case 35676:return yx;case 5124:case 35670:return Sx;case 35667:case 35671:return wx;case 35668:case 35672:return bx;case 35669:case 35673:return Ex;case 5125:return Tx;case 36294:return Ax;case 36295:return Cx;case 36296:return Rx;case 35678:case 36198:case 36298:case 36306:case 35682:return Px;case 35679:case 36299:case 36307:return Dx;case 35680:case 36300:case 36308:case 36293:return Ix;case 36289:case 36303:case 36311:case 36292:return Lx}}class zx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=px(e.type)}}class Nx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ux(e.type)}}class Fx{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],n)}}}const Da=/(\w+)(\])?(\[|\.)?/g;function Dh(i,t){i.seq.push(t),i.map[t.id]=t}function Ox(i,t,e){const n=i.name,s=n.length;for(Da.lastIndex=0;;){const o=Da.exec(n),r=Da.lastIndex;let a=o[1];const l=o[2]==="]",h=o[3];if(l&&(a=a|0),h===void 0||h==="["&&r+2===s){Dh(e,h===void 0?new zx(a,i,t):new Nx(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Fx(a),Dh(e,u)),e=u}}}class Mr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=t.getActiveUniform(e,s),r=t.getUniformLocation(e,o.name);Ox(o,r,this)}}setValue(t,e,n,s){const o=this.map[e];o!==void 0&&o.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function Ih(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Bx=37297;let kx=0;function Hx(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const Lh=new se;function Vx(i){fe._getMatrix(Lh,fe.workingColorSpace,i);const t=`mat3( ${Lh.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(i)){case Cr:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Uh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),o=(i.getShaderInfoLog(t)||"").trim();if(n&&o==="")return"";const r=/ERROR: 0:(\d+)/.exec(o);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+o+`

`+Hx(i.getShaderSource(t),a)}else return o}function Gx(i,t){const e=Vx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Wx(i,t){let e;switch(t){case bu:e="Linear";break;case Eu:e="Reinhard";break;case Tu:e="Cineon";break;case ac:e="ACESFilmic";break;case Cu:e="AgX";break;case Ru:e="Neutral";break;case Au:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const er=new X;function Xx(){fe.getLuminanceCoefficients(er);const i=er.x.toFixed(4),t=er.y.toFixed(4),e=er.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oo).join(`
`)}function Yx(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Zx(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(t,s),r=o.name;let a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:i.getAttribLocation(t,r),locationSize:a}}return e}function oo(i){return i!==""}function zh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Nh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const $x=/^[ \t]*#include +<([\w\d./]+)>/gm;function kl(i){return i.replace($x,Kx)}const jx=new Map;function Kx(i,t){let e=oe[t];if(e===void 0){const n=jx.get(t);if(n!==void 0)e=oe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return kl(e)}const Jx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fh(i){return i.replace(Jx,Qx)}function Qx(i,t,e,n){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Oh(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function tv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===yu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Su?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===hi&&(t="SHADOWMAP_TYPE_VSM"),t}function ev(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ls:case Us:t="ENVMAP_TYPE_CUBE";break;case Vr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function nv(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Us&&(t="ENVMAP_MODE_REFRACTION"),t}function iv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case rc:t="ENVMAP_BLENDING_MULTIPLY";break;case ed:t="ENVMAP_BLENDING_MIX";break;case nd:t="ENVMAP_BLENDING_ADD";break}return t}function sv(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function ov(i,t,e,n){const s=i.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const l=tv(e),h=ev(e),c=nv(e),u=iv(e),p=sv(e),f=qx(e),x=Yx(o),M=s.createProgram();let g,d,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(oo).join(`
`),g.length>0&&(g+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(oo).join(`
`),d.length>0&&(d+=`
`)):(g=[Oh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oo).join(`
`),d=[Oh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ti?"#define TONE_MAPPING":"",e.toneMapping!==Ti?oe.tonemapping_pars_fragment:"",e.toneMapping!==Ti?Wx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,Gx("linearToOutputTexel",e.outputColorSpace),Xx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(oo).join(`
`)),r=kl(r),r=zh(r,e),r=Nh(r,e),a=kl(a),a=zh(a,e),a=Nh(a,e),r=Fh(r),a=Fh(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,d=["#define varying in",e.glslVersion===kc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===kc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const _=m+g+r,v=m+d+a,E=Ih(s,s.VERTEX_SHADER,_),A=Ih(s,s.FRAGMENT_SHADER,v);s.attachShader(M,E),s.attachShader(M,A),e.index0AttributeName!==void 0?s.bindAttribLocation(M,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function C(D){if(i.debug.checkShaderErrors){const k=s.getProgramInfoLog(M)||"",Y=s.getShaderInfoLog(E)||"",w=s.getShaderInfoLog(A)||"",R=k.trim(),z=Y.trim(),V=w.trim();let I=!0,N=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(I=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,M,E,A);else{const Z=Uh(s,E,"vertex"),O=Uh(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+R+`
`+Z+`
`+O)}else R!==""?console.warn("THREE.WebGLProgram: Program Info Log:",R):(z===""||V==="")&&(N=!1);N&&(D.diagnostics={runnable:I,programLog:R,vertexShader:{log:z,prefix:g},fragmentShader:{log:V,prefix:d}})}s.deleteShader(E),s.deleteShader(A),P=new Mr(s,M),y=Zx(s,M)}let P;this.getUniforms=function(){return P===void 0&&C(this),P};let y;this.getAttributes=function(){return y===void 0&&C(this),y};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(M,Bx)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=kx++,this.cacheKey=t,this.usedTimes=1,this.program=M,this.vertexShader=E,this.fragmentShader=A,this}let rv=0;class av{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new lv(t),e.set(t,n)),n}}class lv{constructor(t){this.id=rv++,this.code=t,this.usedTimes=0}}function cv(i,t,e,n,s,o,r){const a=new xc,l=new av,h=new Set,c=[],u=s.logarithmicDepthBuffer,p=s.vertexTextures;let f=s.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(y){return h.add(y),y===0?"uv":`uv${y}`}function g(y,S,D,k,Y){const w=k.fog,R=Y.geometry,z=y.isMeshStandardMaterial?k.environment:null,V=(y.isMeshStandardMaterial?e:t).get(y.envMap||z),I=V&&V.mapping===Vr?V.image.height:null,N=x[y.type];y.precision!==null&&(f=s.getMaxPrecision(y.precision),f!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));const Z=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,O=Z!==void 0?Z.length:0;let F=0;R.morphAttributes.position!==void 0&&(F=1),R.morphAttributes.normal!==void 0&&(F=2),R.morphAttributes.color!==void 0&&(F=3);let G,ht,st,b;if(N){const ue=$n[N];G=ue.vertexShader,ht=ue.fragmentShader}else G=y.vertexShader,ht=y.fragmentShader,l.update(y),st=l.getVertexShaderID(y),b=l.getFragmentShaderID(y);const H=i.getRenderTarget(),j=i.state.buffers.depth.getReversed(),J=Y.isInstancedMesh===!0,tt=Y.isBatchedMesh===!0,ut=!!y.map,mt=!!y.matcap,U=!!V,$=!!y.aoMap,it=!!y.lightMap,ot=!!y.bumpMap,ct=!!y.normalMap,xt=!!y.displacementMap,gt=!!y.emissiveMap,_t=!!y.metalnessMap,Bt=!!y.roughnessMap,Ft=y.anisotropy>0,B=y.clearcoat>0,T=y.dispersion>0,W=y.iridescence>0,K=y.sheen>0,at=y.transmission>0,lt=Ft&&!!y.anisotropyMap,Rt=B&&!!y.clearcoatMap,wt=B&&!!y.clearcoatNormalMap,Ut=B&&!!y.clearcoatRoughnessMap,kt=W&&!!y.iridescenceMap,Tt=W&&!!y.iridescenceThicknessMap,zt=K&&!!y.sheenColorMap,$t=K&&!!y.sheenRoughnessMap,Gt=!!y.specularMap,Ct=!!y.specularColorMap,Wt=!!y.specularIntensityMap,et=at&&!!y.transmissionMap,Mt=at&&!!y.thicknessMap,bt=!!y.gradientMap,Ot=!!y.alphaMap,Et=y.alphaTest>0,vt=!!y.alphaHash,Vt=!!y.extensions;let ne=Ti;y.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(ne=i.toneMapping);const ve={shaderID:N,shaderType:y.type,shaderName:y.name,vertexShader:G,fragmentShader:ht,defines:y.defines,customVertexShaderID:st,customFragmentShaderID:b,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:tt,batchingColor:tt&&Y._colorsTexture!==null,instancing:J,instancingColor:J&&Y.instanceColor!==null,instancingMorph:J&&Y.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:H===null?i.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:Fs,alphaToCoverage:!!y.alphaToCoverage,map:ut,matcap:mt,envMap:U,envMapMode:U&&V.mapping,envMapCubeUVHeight:I,aoMap:$,lightMap:it,bumpMap:ot,normalMap:ct,displacementMap:p&&xt,emissiveMap:gt,normalMapObjectSpace:ct&&y.normalMapType===rd,normalMapTangentSpace:ct&&y.normalMapType===Gr,metalnessMap:_t,roughnessMap:Bt,anisotropy:Ft,anisotropyMap:lt,clearcoat:B,clearcoatMap:Rt,clearcoatNormalMap:wt,clearcoatRoughnessMap:Ut,dispersion:T,iridescence:W,iridescenceMap:kt,iridescenceThicknessMap:Tt,sheen:K,sheenColorMap:zt,sheenRoughnessMap:$t,specularMap:Gt,specularColorMap:Ct,specularIntensityMap:Wt,transmission:at,transmissionMap:et,thicknessMap:Mt,gradientMap:bt,opaque:y.transparent===!1&&y.blending===Zi&&y.alphaToCoverage===!1,alphaMap:Ot,alphaTest:Et,alphaHash:vt,combine:y.combine,mapUv:ut&&M(y.map.channel),aoMapUv:$&&M(y.aoMap.channel),lightMapUv:it&&M(y.lightMap.channel),bumpMapUv:ot&&M(y.bumpMap.channel),normalMapUv:ct&&M(y.normalMap.channel),displacementMapUv:xt&&M(y.displacementMap.channel),emissiveMapUv:gt&&M(y.emissiveMap.channel),metalnessMapUv:_t&&M(y.metalnessMap.channel),roughnessMapUv:Bt&&M(y.roughnessMap.channel),anisotropyMapUv:lt&&M(y.anisotropyMap.channel),clearcoatMapUv:Rt&&M(y.clearcoatMap.channel),clearcoatNormalMapUv:wt&&M(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ut&&M(y.clearcoatRoughnessMap.channel),iridescenceMapUv:kt&&M(y.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&M(y.iridescenceThicknessMap.channel),sheenColorMapUv:zt&&M(y.sheenColorMap.channel),sheenRoughnessMapUv:$t&&M(y.sheenRoughnessMap.channel),specularMapUv:Gt&&M(y.specularMap.channel),specularColorMapUv:Ct&&M(y.specularColorMap.channel),specularIntensityMapUv:Wt&&M(y.specularIntensityMap.channel),transmissionMapUv:et&&M(y.transmissionMap.channel),thicknessMapUv:Mt&&M(y.thicknessMap.channel),alphaMapUv:Ot&&M(y.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(ct||Ft),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!R.attributes.uv&&(ut||Ot),fog:!!w,useFog:y.fog===!0,fogExp2:!!w&&w.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:j,skinning:Y.isSkinnedMesh===!0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:O,morphTextureStride:F,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:ne,decodeVideoTexture:ut&&y.map.isVideoTexture===!0&&fe.getTransfer(y.map.colorSpace)===_e,decodeVideoTextureEmissive:gt&&y.emissiveMap.isVideoTexture===!0&&fe.getTransfer(y.emissiveMap.colorSpace)===_e,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===qe,flipSided:y.side===je,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Vt&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&y.extensions.multiDraw===!0||tt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ve.vertexUv1s=h.has(1),ve.vertexUv2s=h.has(2),ve.vertexUv3s=h.has(3),h.clear(),ve}function d(y){const S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(const D in y.defines)S.push(D),S.push(y.defines[D]);return y.isRawShaderMaterial===!1&&(m(S,y),_(S,y),S.push(i.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function m(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapCubeUVHeight),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.morphAttributeCount),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function _(y,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),y.push(a.mask)}function v(y){const S=x[y.type];let D;if(S){const k=$n[S];D=jn.clone(k.uniforms)}else D=y.uniforms;return D}function E(y,S){let D;for(let k=0,Y=c.length;k<Y;k++){const w=c[k];if(w.cacheKey===S){D=w,++D.usedTimes;break}}return D===void 0&&(D=new ov(i,S,y,o),c.push(D)),D}function A(y){if(--y.usedTimes===0){const S=c.indexOf(y);c[S]=c[c.length-1],c.pop(),y.destroy()}}function C(y){l.remove(y)}function P(){l.dispose()}return{getParameters:g,getProgramCacheKey:d,getUniforms:v,acquireProgram:E,releaseProgram:A,releaseShaderCache:C,programs:c,dispose:P}}function hv(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function s(r,a,l){i.get(r)[a]=l}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:o}}function uv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Bh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function kh(){const i=[];let t=0;const e=[],n=[],s=[];function o(){t=0,e.length=0,n.length=0,s.length=0}function r(u,p,f,x,M,g){let d=i[t];return d===void 0?(d={id:u.id,object:u,geometry:p,material:f,groupOrder:x,renderOrder:u.renderOrder,z:M,group:g},i[t]=d):(d.id=u.id,d.object=u,d.geometry=p,d.material=f,d.groupOrder=x,d.renderOrder=u.renderOrder,d.z=M,d.group=g),t++,d}function a(u,p,f,x,M,g){const d=r(u,p,f,x,M,g);f.transmission>0?n.push(d):f.transparent===!0?s.push(d):e.push(d)}function l(u,p,f,x,M,g){const d=r(u,p,f,x,M,g);f.transmission>0?n.unshift(d):f.transparent===!0?s.unshift(d):e.unshift(d)}function h(u,p){e.length>1&&e.sort(u||uv),n.length>1&&n.sort(p||Bh),s.length>1&&s.sort(p||Bh)}function c(){for(let u=t,p=i.length;u<p;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:o,push:a,unshift:l,finish:c,sort:h}}function fv(){let i=new WeakMap;function t(n,s){const o=i.get(n);let r;return o===void 0?(r=new kh,i.set(n,[r])):s>=o.length?(r=new kh,o.push(r)):r=o[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function dv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new X,color:new It};break;case"SpotLight":e={position:new X,direction:new X,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new X,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new X,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new X,halfWidth:new X,halfHeight:new X};break}return i[t.id]=e,e}}}function pv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let mv=0;function gv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function xv(i){const t=new dv,e=pv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new X);const s=new X,o=new he,r=new he;function a(h){let c=0,u=0,p=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let f=0,x=0,M=0,g=0,d=0,m=0,_=0,v=0,E=0,A=0,C=0;h.sort(gv);for(let y=0,S=h.length;y<S;y++){const D=h[y],k=D.color,Y=D.intensity,w=D.distance,R=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)c+=k.r*Y,u+=k.g*Y,p+=k.b*Y;else if(D.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(D.sh.coefficients[z],Y);C++}else if(D.isDirectionalLight){const z=t.get(D);if(z.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const V=D.shadow,I=e.get(D);I.shadowIntensity=V.intensity,I.shadowBias=V.bias,I.shadowNormalBias=V.normalBias,I.shadowRadius=V.radius,I.shadowMapSize=V.mapSize,n.directionalShadow[f]=I,n.directionalShadowMap[f]=R,n.directionalShadowMatrix[f]=D.shadow.matrix,m++}n.directional[f]=z,f++}else if(D.isSpotLight){const z=t.get(D);z.position.setFromMatrixPosition(D.matrixWorld),z.color.copy(k).multiplyScalar(Y),z.distance=w,z.coneCos=Math.cos(D.angle),z.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),z.decay=D.decay,n.spot[M]=z;const V=D.shadow;if(D.map&&(n.spotLightMap[E]=D.map,E++,V.updateMatrices(D),D.castShadow&&A++),n.spotLightMatrix[M]=V.matrix,D.castShadow){const I=e.get(D);I.shadowIntensity=V.intensity,I.shadowBias=V.bias,I.shadowNormalBias=V.normalBias,I.shadowRadius=V.radius,I.shadowMapSize=V.mapSize,n.spotShadow[M]=I,n.spotShadowMap[M]=R,v++}M++}else if(D.isRectAreaLight){const z=t.get(D);z.color.copy(k).multiplyScalar(Y),z.halfWidth.set(D.width*.5,0,0),z.halfHeight.set(0,D.height*.5,0),n.rectArea[g]=z,g++}else if(D.isPointLight){const z=t.get(D);if(z.color.copy(D.color).multiplyScalar(D.intensity),z.distance=D.distance,z.decay=D.decay,D.castShadow){const V=D.shadow,I=e.get(D);I.shadowIntensity=V.intensity,I.shadowBias=V.bias,I.shadowNormalBias=V.normalBias,I.shadowRadius=V.radius,I.shadowMapSize=V.mapSize,I.shadowCameraNear=V.camera.near,I.shadowCameraFar=V.camera.far,n.pointShadow[x]=I,n.pointShadowMap[x]=R,n.pointShadowMatrix[x]=D.shadow.matrix,_++}n.point[x]=z,x++}else if(D.isHemisphereLight){const z=t.get(D);z.skyColor.copy(D.color).multiplyScalar(Y),z.groundColor.copy(D.groundColor).multiplyScalar(Y),n.hemi[d]=z,d++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Nt.LTC_FLOAT_1,n.rectAreaLTC2=Nt.LTC_FLOAT_2):(n.rectAreaLTC1=Nt.LTC_HALF_1,n.rectAreaLTC2=Nt.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=u,n.ambient[2]=p;const P=n.hash;(P.directionalLength!==f||P.pointLength!==x||P.spotLength!==M||P.rectAreaLength!==g||P.hemiLength!==d||P.numDirectionalShadows!==m||P.numPointShadows!==_||P.numSpotShadows!==v||P.numSpotMaps!==E||P.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=M,n.rectArea.length=g,n.point.length=x,n.hemi.length=d,n.directionalShadow.length=m,n.directionalShadowMap.length=m,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=m,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=v+E-A,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=C,P.directionalLength=f,P.pointLength=x,P.spotLength=M,P.rectAreaLength=g,P.hemiLength=d,P.numDirectionalShadows=m,P.numPointShadows=_,P.numSpotShadows=v,P.numSpotMaps=E,P.numLightProbes=C,n.version=mv++)}function l(h,c){let u=0,p=0,f=0,x=0,M=0;const g=c.matrixWorldInverse;for(let d=0,m=h.length;d<m;d++){const _=h[d];if(_.isDirectionalLight){const v=n.directional[u];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),u++}else if(_.isSpotLight){const v=n.spot[f];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),f++}else if(_.isRectAreaLight){const v=n.rectArea[x];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),r.identity(),o.copy(_.matrixWorld),o.premultiply(g),r.extractRotation(o),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(r),v.halfHeight.applyMatrix4(r),x++}else if(_.isPointLight){const v=n.point[p];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),p++}else if(_.isHemisphereLight){const v=n.hemi[M];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(g),M++}}}return{setup:a,setupView:l,state:n}}function Hh(i){const t=new xv(i),e=[],n=[];function s(c){h.camera=c,e.length=0,n.length=0}function o(c){e.push(c)}function r(c){n.push(c)}function a(){t.setup(e)}function l(c){t.setupView(e,c)}const h={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:r}}function vv(i){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new Hh(i),t.set(s,[a])):o>=r.length?(a=new Hh(i),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const _v=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Mv=`uniform sampler2D shadow_pass;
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
}`;function yv(i,t,e){let n=new yc;const s=new At,o=new At,r=new ye,a=new Gp({depthPacking:od}),l=new Wp,h={},c=e.maxTextureSize,u={[Ci]:je,[je]:Ci,[qe]:qe},p=new Be({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new At},radius:{value:4}},vertexShader:_v,fragmentShader:Mv}),f=p.clone();f.defines.HORIZONTAL_PASS=1;const x=new Ge;x.setAttribute("position",new an(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new ft(x,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yu;let d=this.type;this.render=function(A,C,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;const y=i.getRenderTarget(),S=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),k=i.state;k.setBlending(Xe),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const Y=d!==hi&&this.type===hi,w=d===hi&&this.type!==hi;for(let R=0,z=A.length;R<z;R++){const V=A[R],I=V.shadow;if(I===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;s.copy(I.mapSize);const N=I.getFrameExtents();if(s.multiply(N),o.copy(I.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(o.x=Math.floor(c/N.x),s.x=o.x*N.x,I.mapSize.x=o.x),s.y>c&&(o.y=Math.floor(c/N.y),s.y=o.y*N.y,I.mapSize.y=o.y)),I.map===null||Y===!0||w===!0){const O=this.type!==hi?{minFilter:rn,magFilter:rn}:{};I.map!==null&&I.map.dispose(),I.map=new yn(s.x,s.y,O),I.map.texture.name=V.name+".shadowMap",I.camera.updateProjectionMatrix()}i.setRenderTarget(I.map),i.clear();const Z=I.getViewportCount();for(let O=0;O<Z;O++){const F=I.getViewport(O);r.set(o.x*F.x,o.y*F.y,o.x*F.z,o.y*F.w),k.viewport(r),I.updateMatrices(V,O),n=I.getFrustum(),v(C,P,I.camera,V,this.type)}I.isPointLightShadow!==!0&&this.type===hi&&m(I,P),I.needsUpdate=!1}d=this.type,g.needsUpdate=!1,i.setRenderTarget(y,S,D)};function m(A,C){const P=t.update(M);p.defines.VSM_SAMPLES!==A.blurSamples&&(p.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new yn(s.x,s.y)),p.uniforms.shadow_pass.value=A.map.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(C,null,P,p,M,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(C,null,P,f,M,null)}function _(A,C,P,y){let S=null;const D=P.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(D!==void 0)S=D;else if(S=P.isPointLight===!0?l:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const k=S.uuid,Y=C.uuid;let w=h[k];w===void 0&&(w={},h[k]=w);let R=w[Y];R===void 0&&(R=S.clone(),w[Y]=R,C.addEventListener("dispose",E)),S=R}if(S.visible=C.visible,S.wireframe=C.wireframe,y===hi?S.side=C.shadowSide!==null?C.shadowSide:C.side:S.side=C.shadowSide!==null?C.shadowSide:u[C.side],S.alphaMap=C.alphaMap,S.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,S.map=C.map,S.clipShadows=C.clipShadows,S.clippingPlanes=C.clippingPlanes,S.clipIntersection=C.clipIntersection,S.displacementMap=C.displacementMap,S.displacementScale=C.displacementScale,S.displacementBias=C.displacementBias,S.wireframeLinewidth=C.wireframeLinewidth,S.linewidth=C.linewidth,P.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const k=i.properties.get(S);k.light=P}return S}function v(A,C,P,y,S){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===hi)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,A.matrixWorld);const Y=t.update(A),w=A.material;if(Array.isArray(w)){const R=Y.groups;for(let z=0,V=R.length;z<V;z++){const I=R[z],N=w[I.materialIndex];if(N&&N.visible){const Z=_(A,N,y,S);A.onBeforeShadow(i,A,C,P,Y,Z,I),i.renderBufferDirect(P,null,Y,Z,A,I),A.onAfterShadow(i,A,C,P,Y,Z,I)}}}else if(w.visible){const R=_(A,w,y,S);A.onBeforeShadow(i,A,C,P,Y,R,null),i.renderBufferDirect(P,null,Y,R,A,null),A.onAfterShadow(i,A,C,P,Y,R,null)}}const k=A.children;for(let Y=0,w=k.length;Y<w;Y++)v(k[Y],C,P,y,S)}function E(A){A.target.removeEventListener("dispose",E);for(const P in h){const y=h[P],S=A.target.uuid;S in y&&(y[S].dispose(),delete y[S])}}}const Sv={[Ka]:Ja,[Qa]:nl,[tl]:il,[Is]:el,[Ja]:Ka,[nl]:Qa,[il]:tl,[el]:Is};function wv(i,t){function e(){let et=!1;const Mt=new ye;let bt=null;const Ot=new ye(0,0,0,0);return{setMask:function(Et){bt!==Et&&!et&&(i.colorMask(Et,Et,Et,Et),bt=Et)},setLocked:function(Et){et=Et},setClear:function(Et,vt,Vt,ne,ve){ve===!0&&(Et*=ne,vt*=ne,Vt*=ne),Mt.set(Et,vt,Vt,ne),Ot.equals(Mt)===!1&&(i.clearColor(Et,vt,Vt,ne),Ot.copy(Mt))},reset:function(){et=!1,bt=null,Ot.set(-1,0,0,0)}}}function n(){let et=!1,Mt=!1,bt=null,Ot=null,Et=null;return{setReversed:function(vt){if(Mt!==vt){const Vt=t.get("EXT_clip_control");vt?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),Mt=vt;const ne=Et;Et=null,this.setClear(ne)}},getReversed:function(){return Mt},setTest:function(vt){vt?H(i.DEPTH_TEST):j(i.DEPTH_TEST)},setMask:function(vt){bt!==vt&&!et&&(i.depthMask(vt),bt=vt)},setFunc:function(vt){if(Mt&&(vt=Sv[vt]),Ot!==vt){switch(vt){case Ka:i.depthFunc(i.NEVER);break;case Ja:i.depthFunc(i.ALWAYS);break;case Qa:i.depthFunc(i.LESS);break;case Is:i.depthFunc(i.LEQUAL);break;case tl:i.depthFunc(i.EQUAL);break;case el:i.depthFunc(i.GEQUAL);break;case nl:i.depthFunc(i.GREATER);break;case il:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ot=vt}},setLocked:function(vt){et=vt},setClear:function(vt){Et!==vt&&(Mt&&(vt=1-vt),i.clearDepth(vt),Et=vt)},reset:function(){et=!1,bt=null,Ot=null,Et=null,Mt=!1}}}function s(){let et=!1,Mt=null,bt=null,Ot=null,Et=null,vt=null,Vt=null,ne=null,ve=null;return{setTest:function(ue){et||(ue?H(i.STENCIL_TEST):j(i.STENCIL_TEST))},setMask:function(ue){Mt!==ue&&!et&&(i.stencilMask(ue),Mt=ue)},setFunc:function(ue,ln,bn){(bt!==ue||Ot!==ln||Et!==bn)&&(i.stencilFunc(ue,ln,bn),bt=ue,Ot=ln,Et=bn)},setOp:function(ue,ln,bn){(vt!==ue||Vt!==ln||ne!==bn)&&(i.stencilOp(ue,ln,bn),vt=ue,Vt=ln,ne=bn)},setLocked:function(ue){et=ue},setClear:function(ue){ve!==ue&&(i.clearStencil(ue),ve=ue)},reset:function(){et=!1,Mt=null,bt=null,Ot=null,Et=null,vt=null,Vt=null,ne=null,ve=null}}}const o=new e,r=new n,a=new s,l=new WeakMap,h=new WeakMap;let c={},u={},p=new WeakMap,f=[],x=null,M=!1,g=null,d=null,m=null,_=null,v=null,E=null,A=null,C=new It(0,0,0),P=0,y=!1,S=null,D=null,k=null,Y=null,w=null;const R=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,V=0;const I=i.getParameter(i.VERSION);I.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(I)[1]),z=V>=1):I.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),z=V>=2);let N=null,Z={};const O=i.getParameter(i.SCISSOR_BOX),F=i.getParameter(i.VIEWPORT),G=new ye().fromArray(O),ht=new ye().fromArray(F);function st(et,Mt,bt,Ot){const Et=new Uint8Array(4),vt=i.createTexture();i.bindTexture(et,vt),i.texParameteri(et,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(et,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Vt=0;Vt<bt;Vt++)et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?i.texImage3D(Mt,0,i.RGBA,1,1,Ot,0,i.RGBA,i.UNSIGNED_BYTE,Et):i.texImage2D(Mt+Vt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Et);return vt}const b={};b[i.TEXTURE_2D]=st(i.TEXTURE_2D,i.TEXTURE_2D,1),b[i.TEXTURE_CUBE_MAP]=st(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),b[i.TEXTURE_2D_ARRAY]=st(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),b[i.TEXTURE_3D]=st(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),H(i.DEPTH_TEST),r.setFunc(Is),ot(!1),ct(zc),H(i.CULL_FACE),$(Xe);function H(et){c[et]!==!0&&(i.enable(et),c[et]=!0)}function j(et){c[et]!==!1&&(i.disable(et),c[et]=!1)}function J(et,Mt){return u[et]!==Mt?(i.bindFramebuffer(et,Mt),u[et]=Mt,et===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Mt),et===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Mt),!0):!1}function tt(et,Mt){let bt=f,Ot=!1;if(et){bt=p.get(Mt),bt===void 0&&(bt=[],p.set(Mt,bt));const Et=et.textures;if(bt.length!==Et.length||bt[0]!==i.COLOR_ATTACHMENT0){for(let vt=0,Vt=Et.length;vt<Vt;vt++)bt[vt]=i.COLOR_ATTACHMENT0+vt;bt.length=Et.length,Ot=!0}}else bt[0]!==i.BACK&&(bt[0]=i.BACK,Ot=!0);Ot&&i.drawBuffers(bt)}function ut(et){return x!==et?(i.useProgram(et),x=et,!0):!1}const mt={[On]:i.FUNC_ADD,[Hf]:i.FUNC_SUBTRACT,[Vf]:i.FUNC_REVERSE_SUBTRACT};mt[Gf]=i.MIN,mt[Wf]=i.MAX;const U={[io]:i.ZERO,[Xf]:i.ONE,[qf]:i.SRC_COLOR,[Ya]:i.SRC_ALPHA,[jf]:i.SRC_ALPHA_SATURATE,[ja]:i.DST_COLOR,[$a]:i.DST_ALPHA,[Yf]:i.ONE_MINUS_SRC_COLOR,[Za]:i.ONE_MINUS_SRC_ALPHA,[$f]:i.ONE_MINUS_DST_COLOR,[Zf]:i.ONE_MINUS_DST_ALPHA,[Kf]:i.CONSTANT_COLOR,[Jf]:i.ONE_MINUS_CONSTANT_COLOR,[Qf]:i.CONSTANT_ALPHA,[td]:i.ONE_MINUS_CONSTANT_ALPHA};function $(et,Mt,bt,Ot,Et,vt,Vt,ne,ve,ue){if(et===Xe){M===!0&&(j(i.BLEND),M=!1);return}if(M===!1&&(H(i.BLEND),M=!0),et!==wu){if(et!==g||ue!==y){if((d!==On||v!==On)&&(i.blendEquation(i.FUNC_ADD),d=On,v=On),ue)switch(et){case Zi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ri:i.blendFunc(i.ONE,i.ONE);break;case Nc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Fc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",et);break}else switch(et){case Zi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ri:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Nc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",et);break}m=null,_=null,E=null,A=null,C.set(0,0,0),P=0,g=et,y=ue}return}Et=Et||Mt,vt=vt||bt,Vt=Vt||Ot,(Mt!==d||Et!==v)&&(i.blendEquationSeparate(mt[Mt],mt[Et]),d=Mt,v=Et),(bt!==m||Ot!==_||vt!==E||Vt!==A)&&(i.blendFuncSeparate(U[bt],U[Ot],U[vt],U[Vt]),m=bt,_=Ot,E=vt,A=Vt),(ne.equals(C)===!1||ve!==P)&&(i.blendColor(ne.r,ne.g,ne.b,ve),C.copy(ne),P=ve),g=et,y=!1}function it(et,Mt){et.side===qe?j(i.CULL_FACE):H(i.CULL_FACE);let bt=et.side===je;Mt&&(bt=!bt),ot(bt),et.blending===Zi&&et.transparent===!1?$(Xe):$(et.blending,et.blendEquation,et.blendSrc,et.blendDst,et.blendEquationAlpha,et.blendSrcAlpha,et.blendDstAlpha,et.blendColor,et.blendAlpha,et.premultipliedAlpha),r.setFunc(et.depthFunc),r.setTest(et.depthTest),r.setMask(et.depthWrite),o.setMask(et.colorWrite);const Ot=et.stencilWrite;a.setTest(Ot),Ot&&(a.setMask(et.stencilWriteMask),a.setFunc(et.stencilFunc,et.stencilRef,et.stencilFuncMask),a.setOp(et.stencilFail,et.stencilZFail,et.stencilZPass)),gt(et.polygonOffset,et.polygonOffsetFactor,et.polygonOffsetUnits),et.alphaToCoverage===!0?H(i.SAMPLE_ALPHA_TO_COVERAGE):j(i.SAMPLE_ALPHA_TO_COVERAGE)}function ot(et){S!==et&&(et?i.frontFace(i.CW):i.frontFace(i.CCW),S=et)}function ct(et){et!==Bf?(H(i.CULL_FACE),et!==D&&(et===zc?i.cullFace(i.BACK):et===kf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):j(i.CULL_FACE),D=et}function xt(et){et!==k&&(z&&i.lineWidth(et),k=et)}function gt(et,Mt,bt){et?(H(i.POLYGON_OFFSET_FILL),(Y!==Mt||w!==bt)&&(i.polygonOffset(Mt,bt),Y=Mt,w=bt)):j(i.POLYGON_OFFSET_FILL)}function _t(et){et?H(i.SCISSOR_TEST):j(i.SCISSOR_TEST)}function Bt(et){et===void 0&&(et=i.TEXTURE0+R-1),N!==et&&(i.activeTexture(et),N=et)}function Ft(et,Mt,bt){bt===void 0&&(N===null?bt=i.TEXTURE0+R-1:bt=N);let Ot=Z[bt];Ot===void 0&&(Ot={type:void 0,texture:void 0},Z[bt]=Ot),(Ot.type!==et||Ot.texture!==Mt)&&(N!==bt&&(i.activeTexture(bt),N=bt),i.bindTexture(et,Mt||b[et]),Ot.type=et,Ot.texture=Mt)}function B(){const et=Z[N];et!==void 0&&et.type!==void 0&&(i.bindTexture(et.type,null),et.type=void 0,et.texture=void 0)}function T(){try{i.compressedTexImage2D(...arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function W(){try{i.compressedTexImage3D(...arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function K(){try{i.texSubImage2D(...arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function at(){try{i.texSubImage3D(...arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function lt(){try{i.compressedTexSubImage2D(...arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function Rt(){try{i.compressedTexSubImage3D(...arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function wt(){try{i.texStorage2D(...arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function Ut(){try{i.texStorage3D(...arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function kt(){try{i.texImage2D(...arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function Tt(){try{i.texImage3D(...arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function zt(et){G.equals(et)===!1&&(i.scissor(et.x,et.y,et.z,et.w),G.copy(et))}function $t(et){ht.equals(et)===!1&&(i.viewport(et.x,et.y,et.z,et.w),ht.copy(et))}function Gt(et,Mt){let bt=h.get(Mt);bt===void 0&&(bt=new WeakMap,h.set(Mt,bt));let Ot=bt.get(et);Ot===void 0&&(Ot=i.getUniformBlockIndex(Mt,et.name),bt.set(et,Ot))}function Ct(et,Mt){const Ot=h.get(Mt).get(et);l.get(Mt)!==Ot&&(i.uniformBlockBinding(Mt,Ot,et.__bindingPointIndex),l.set(Mt,Ot))}function Wt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},N=null,Z={},u={},p=new WeakMap,f=[],x=null,M=!1,g=null,d=null,m=null,_=null,v=null,E=null,A=null,C=new It(0,0,0),P=0,y=!1,S=null,D=null,k=null,Y=null,w=null,G.set(0,0,i.canvas.width,i.canvas.height),ht.set(0,0,i.canvas.width,i.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:H,disable:j,bindFramebuffer:J,drawBuffers:tt,useProgram:ut,setBlending:$,setMaterial:it,setFlipSided:ot,setCullFace:ct,setLineWidth:xt,setPolygonOffset:gt,setScissorTest:_t,activeTexture:Bt,bindTexture:Ft,unbindTexture:B,compressedTexImage2D:T,compressedTexImage3D:W,texImage2D:kt,texImage3D:Tt,updateUBOMapping:Gt,uniformBlockBinding:Ct,texStorage2D:wt,texStorage3D:Ut,texSubImage2D:K,texSubImage3D:at,compressedTexSubImage2D:lt,compressedTexSubImage3D:Rt,scissor:zt,viewport:$t,reset:Wt}}function bv(i,t,e,n,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new At,c=new WeakMap;let u;const p=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(B,T){return f?new OffscreenCanvas(B,T):Pr("canvas")}function M(B,T,W){let K=1;const at=Ft(B);if((at.width>W||at.height>W)&&(K=W/Math.max(at.width,at.height)),K<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){const lt=Math.floor(K*at.width),Rt=Math.floor(K*at.height);u===void 0&&(u=x(lt,Rt));const wt=T?x(lt,Rt):u;return wt.width=lt,wt.height=Rt,wt.getContext("2d").drawImage(B,0,0,lt,Rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+lt+"x"+Rt+")."),wt}else return"data"in B&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),B;return B}function g(B){return B.generateMipmaps}function d(B){i.generateMipmap(B)}function m(B){return B.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?i.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(B,T,W,K,at=!1){if(B!==null){if(i[B]!==void 0)return i[B];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let lt=T;if(T===i.RED&&(W===i.FLOAT&&(lt=i.R32F),W===i.HALF_FLOAT&&(lt=i.R16F),W===i.UNSIGNED_BYTE&&(lt=i.R8)),T===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(lt=i.R8UI),W===i.UNSIGNED_SHORT&&(lt=i.R16UI),W===i.UNSIGNED_INT&&(lt=i.R32UI),W===i.BYTE&&(lt=i.R8I),W===i.SHORT&&(lt=i.R16I),W===i.INT&&(lt=i.R32I)),T===i.RG&&(W===i.FLOAT&&(lt=i.RG32F),W===i.HALF_FLOAT&&(lt=i.RG16F),W===i.UNSIGNED_BYTE&&(lt=i.RG8)),T===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(lt=i.RG8UI),W===i.UNSIGNED_SHORT&&(lt=i.RG16UI),W===i.UNSIGNED_INT&&(lt=i.RG32UI),W===i.BYTE&&(lt=i.RG8I),W===i.SHORT&&(lt=i.RG16I),W===i.INT&&(lt=i.RG32I)),T===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(lt=i.RGB8UI),W===i.UNSIGNED_SHORT&&(lt=i.RGB16UI),W===i.UNSIGNED_INT&&(lt=i.RGB32UI),W===i.BYTE&&(lt=i.RGB8I),W===i.SHORT&&(lt=i.RGB16I),W===i.INT&&(lt=i.RGB32I)),T===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(lt=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(lt=i.RGBA16UI),W===i.UNSIGNED_INT&&(lt=i.RGBA32UI),W===i.BYTE&&(lt=i.RGBA8I),W===i.SHORT&&(lt=i.RGBA16I),W===i.INT&&(lt=i.RGBA32I)),T===i.RGB&&(W===i.UNSIGNED_INT_5_9_9_9_REV&&(lt=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(lt=i.R11F_G11F_B10F)),T===i.RGBA){const Rt=at?Cr:fe.getTransfer(K);W===i.FLOAT&&(lt=i.RGBA32F),W===i.HALF_FLOAT&&(lt=i.RGBA16F),W===i.UNSIGNED_BYTE&&(lt=Rt===_e?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(lt=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(lt=i.RGB5_A1)}return(lt===i.R16F||lt===i.R32F||lt===i.RG16F||lt===i.RG32F||lt===i.RGBA16F||lt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function v(B,T){let W;return B?T===null||T===ji||T===zs?W=i.DEPTH24_STENCIL8:T===Jn?W=i.DEPTH32F_STENCIL8:T===go&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ji||T===zs?W=i.DEPTH_COMPONENT24:T===Jn?W=i.DEPTH_COMPONENT32F:T===go&&(W=i.DEPTH_COMPONENT16),W}function E(B,T){return g(B)===!0||B.isFramebufferTexture&&B.minFilter!==rn&&B.minFilter!==Kn?Math.log2(Math.max(T.width,T.height))+1:B.mipmaps!==void 0&&B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?T.mipmaps.length:1}function A(B){const T=B.target;T.removeEventListener("dispose",A),P(T),T.isVideoTexture&&c.delete(T)}function C(B){const T=B.target;T.removeEventListener("dispose",C),S(T)}function P(B){const T=n.get(B);if(T.__webglInit===void 0)return;const W=B.source,K=p.get(W);if(K){const at=K[T.__cacheKey];at.usedTimes--,at.usedTimes===0&&y(B),Object.keys(K).length===0&&p.delete(W)}n.remove(B)}function y(B){const T=n.get(B);i.deleteTexture(T.__webglTexture);const W=B.source,K=p.get(W);delete K[T.__cacheKey],r.memory.textures--}function S(B){const T=n.get(B);if(B.depthTexture&&(B.depthTexture.dispose(),n.remove(B.depthTexture)),B.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(T.__webglFramebuffer[K]))for(let at=0;at<T.__webglFramebuffer[K].length;at++)i.deleteFramebuffer(T.__webglFramebuffer[K][at]);else i.deleteFramebuffer(T.__webglFramebuffer[K]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[K])}else{if(Array.isArray(T.__webglFramebuffer))for(let K=0;K<T.__webglFramebuffer.length;K++)i.deleteFramebuffer(T.__webglFramebuffer[K]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let K=0;K<T.__webglColorRenderbuffer.length;K++)T.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[K]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const W=B.textures;for(let K=0,at=W.length;K<at;K++){const lt=n.get(W[K]);lt.__webglTexture&&(i.deleteTexture(lt.__webglTexture),r.memory.textures--),n.remove(W[K])}n.remove(B)}let D=0;function k(){D=0}function Y(){const B=D;return B>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+B+" texture units while this GPU supports only "+s.maxTextures),D+=1,B}function w(B){const T=[];return T.push(B.wrapS),T.push(B.wrapT),T.push(B.wrapR||0),T.push(B.magFilter),T.push(B.minFilter),T.push(B.anisotropy),T.push(B.internalFormat),T.push(B.format),T.push(B.type),T.push(B.generateMipmaps),T.push(B.premultiplyAlpha),T.push(B.flipY),T.push(B.unpackAlignment),T.push(B.colorSpace),T.join()}function R(B,T){const W=n.get(B);if(B.isVideoTexture&&_t(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&W.__version!==B.version){const K=B.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{b(W,B,T);return}}else B.isExternalTexture&&(W.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+T)}function z(B,T){const W=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&W.__version!==B.version){b(W,B,T);return}e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+T)}function V(B,T){const W=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&W.__version!==B.version){b(W,B,T);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+T)}function I(B,T){const W=n.get(B);if(B.version>0&&W.__version!==B.version){H(W,B,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+T)}const N={[pi]:i.REPEAT,[qi]:i.CLAMP_TO_EDGE,[rl]:i.MIRRORED_REPEAT},Z={[rn]:i.NEAREST,[id]:i.NEAREST_MIPMAP_NEAREST,[Do]:i.NEAREST_MIPMAP_LINEAR,[Kn]:i.LINEAR,[Jr]:i.LINEAR_MIPMAP_NEAREST,[Yi]:i.LINEAR_MIPMAP_LINEAR},O={[ad]:i.NEVER,[dd]:i.ALWAYS,[ld]:i.LESS,[Ou]:i.LEQUAL,[cd]:i.EQUAL,[fd]:i.GEQUAL,[hd]:i.GREATER,[ud]:i.NOTEQUAL};function F(B,T){if(T.type===Jn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Kn||T.magFilter===Jr||T.magFilter===Do||T.magFilter===Yi||T.minFilter===Kn||T.minFilter===Jr||T.minFilter===Do||T.minFilter===Yi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(B,i.TEXTURE_WRAP_S,N[T.wrapS]),i.texParameteri(B,i.TEXTURE_WRAP_T,N[T.wrapT]),(B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY)&&i.texParameteri(B,i.TEXTURE_WRAP_R,N[T.wrapR]),i.texParameteri(B,i.TEXTURE_MAG_FILTER,Z[T.magFilter]),i.texParameteri(B,i.TEXTURE_MIN_FILTER,Z[T.minFilter]),T.compareFunction&&(i.texParameteri(B,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(B,i.TEXTURE_COMPARE_FUNC,O[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===rn||T.minFilter!==Do&&T.minFilter!==Yi||T.type===Jn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(B,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function G(B,T){let W=!1;B.__webglInit===void 0&&(B.__webglInit=!0,T.addEventListener("dispose",A));const K=T.source;let at=p.get(K);at===void 0&&(at={},p.set(K,at));const lt=w(T);if(lt!==B.__cacheKey){at[lt]===void 0&&(at[lt]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,W=!0),at[lt].usedTimes++;const Rt=at[B.__cacheKey];Rt!==void 0&&(at[B.__cacheKey].usedTimes--,Rt.usedTimes===0&&y(T)),B.__cacheKey=lt,B.__webglTexture=at[lt].texture}return W}function ht(B,T,W){return Math.floor(Math.floor(B/W)/T)}function st(B,T,W,K){const lt=B.updateRanges;if(lt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,W,K,T.data);else{lt.sort((Tt,zt)=>Tt.start-zt.start);let Rt=0;for(let Tt=1;Tt<lt.length;Tt++){const zt=lt[Rt],$t=lt[Tt],Gt=zt.start+zt.count,Ct=ht($t.start,T.width,4),Wt=ht(zt.start,T.width,4);$t.start<=Gt+1&&Ct===Wt&&ht($t.start+$t.count-1,T.width,4)===Ct?zt.count=Math.max(zt.count,$t.start+$t.count-zt.start):(++Rt,lt[Rt]=$t)}lt.length=Rt+1;const wt=i.getParameter(i.UNPACK_ROW_LENGTH),Ut=i.getParameter(i.UNPACK_SKIP_PIXELS),kt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let Tt=0,zt=lt.length;Tt<zt;Tt++){const $t=lt[Tt],Gt=Math.floor($t.start/4),Ct=Math.ceil($t.count/4),Wt=Gt%T.width,et=Math.floor(Gt/T.width),Mt=Ct,bt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Wt),i.pixelStorei(i.UNPACK_SKIP_ROWS,et),e.texSubImage2D(i.TEXTURE_2D,0,Wt,et,Mt,bt,W,K,T.data)}B.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,wt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ut),i.pixelStorei(i.UNPACK_SKIP_ROWS,kt)}}function b(B,T,W){let K=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(K=i.TEXTURE_3D);const at=G(B,T),lt=T.source;e.bindTexture(K,B.__webglTexture,i.TEXTURE0+W);const Rt=n.get(lt);if(lt.version!==Rt.__version||at===!0){e.activeTexture(i.TEXTURE0+W);const wt=fe.getPrimaries(fe.workingColorSpace),Ut=T.colorSpace===ui?null:fe.getPrimaries(T.colorSpace),kt=T.colorSpace===ui||wt===Ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt);let Tt=M(T.image,!1,s.maxTextureSize);Tt=Bt(T,Tt);const zt=o.convert(T.format,T.colorSpace),$t=o.convert(T.type);let Gt=_(T.internalFormat,zt,$t,T.colorSpace,T.isVideoTexture);F(K,T);let Ct;const Wt=T.mipmaps,et=T.isVideoTexture!==!0,Mt=Rt.__version===void 0||at===!0,bt=lt.dataReady,Ot=E(T,Tt);if(T.isDepthTexture)Gt=v(T.format===Ns,T.type),Mt&&(et?e.texStorage2D(i.TEXTURE_2D,1,Gt,Tt.width,Tt.height):e.texImage2D(i.TEXTURE_2D,0,Gt,Tt.width,Tt.height,0,zt,$t,null));else if(T.isDataTexture)if(Wt.length>0){et&&Mt&&e.texStorage2D(i.TEXTURE_2D,Ot,Gt,Wt[0].width,Wt[0].height);for(let Et=0,vt=Wt.length;Et<vt;Et++)Ct=Wt[Et],et?bt&&e.texSubImage2D(i.TEXTURE_2D,Et,0,0,Ct.width,Ct.height,zt,$t,Ct.data):e.texImage2D(i.TEXTURE_2D,Et,Gt,Ct.width,Ct.height,0,zt,$t,Ct.data);T.generateMipmaps=!1}else et?(Mt&&e.texStorage2D(i.TEXTURE_2D,Ot,Gt,Tt.width,Tt.height),bt&&st(T,Tt,zt,$t)):e.texImage2D(i.TEXTURE_2D,0,Gt,Tt.width,Tt.height,0,zt,$t,Tt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){et&&Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ot,Gt,Wt[0].width,Wt[0].height,Tt.depth);for(let Et=0,vt=Wt.length;Et<vt;Et++)if(Ct=Wt[Et],T.format!==Pn)if(zt!==null)if(et){if(bt)if(T.layerUpdates.size>0){const Vt=vh(Ct.width,Ct.height,T.format,T.type);for(const ne of T.layerUpdates){const ve=Ct.data.subarray(ne*Vt/Ct.data.BYTES_PER_ELEMENT,(ne+1)*Vt/Ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Et,0,0,ne,Ct.width,Ct.height,1,zt,ve)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Et,0,0,0,Ct.width,Ct.height,Tt.depth,zt,Ct.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Et,Gt,Ct.width,Ct.height,Tt.depth,0,Ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else et?bt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Et,0,0,0,Ct.width,Ct.height,Tt.depth,zt,$t,Ct.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Et,Gt,Ct.width,Ct.height,Tt.depth,0,zt,$t,Ct.data)}else{et&&Mt&&e.texStorage2D(i.TEXTURE_2D,Ot,Gt,Wt[0].width,Wt[0].height);for(let Et=0,vt=Wt.length;Et<vt;Et++)Ct=Wt[Et],T.format!==Pn?zt!==null?et?bt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Et,0,0,Ct.width,Ct.height,zt,Ct.data):e.compressedTexImage2D(i.TEXTURE_2D,Et,Gt,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):et?bt&&e.texSubImage2D(i.TEXTURE_2D,Et,0,0,Ct.width,Ct.height,zt,$t,Ct.data):e.texImage2D(i.TEXTURE_2D,Et,Gt,Ct.width,Ct.height,0,zt,$t,Ct.data)}else if(T.isDataArrayTexture)if(et){if(Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ot,Gt,Tt.width,Tt.height,Tt.depth),bt)if(T.layerUpdates.size>0){const Et=vh(Tt.width,Tt.height,T.format,T.type);for(const vt of T.layerUpdates){const Vt=Tt.data.subarray(vt*Et/Tt.data.BYTES_PER_ELEMENT,(vt+1)*Et/Tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,vt,Tt.width,Tt.height,1,zt,$t,Vt)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Tt.width,Tt.height,Tt.depth,zt,$t,Tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Gt,Tt.width,Tt.height,Tt.depth,0,zt,$t,Tt.data);else if(T.isData3DTexture)et?(Mt&&e.texStorage3D(i.TEXTURE_3D,Ot,Gt,Tt.width,Tt.height,Tt.depth),bt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Tt.width,Tt.height,Tt.depth,zt,$t,Tt.data)):e.texImage3D(i.TEXTURE_3D,0,Gt,Tt.width,Tt.height,Tt.depth,0,zt,$t,Tt.data);else if(T.isFramebufferTexture){if(Mt)if(et)e.texStorage2D(i.TEXTURE_2D,Ot,Gt,Tt.width,Tt.height);else{let Et=Tt.width,vt=Tt.height;for(let Vt=0;Vt<Ot;Vt++)e.texImage2D(i.TEXTURE_2D,Vt,Gt,Et,vt,0,zt,$t,null),Et>>=1,vt>>=1}}else if(Wt.length>0){if(et&&Mt){const Et=Ft(Wt[0]);e.texStorage2D(i.TEXTURE_2D,Ot,Gt,Et.width,Et.height)}for(let Et=0,vt=Wt.length;Et<vt;Et++)Ct=Wt[Et],et?bt&&e.texSubImage2D(i.TEXTURE_2D,Et,0,0,zt,$t,Ct):e.texImage2D(i.TEXTURE_2D,Et,Gt,zt,$t,Ct);T.generateMipmaps=!1}else if(et){if(Mt){const Et=Ft(Tt);e.texStorage2D(i.TEXTURE_2D,Ot,Gt,Et.width,Et.height)}bt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,zt,$t,Tt)}else e.texImage2D(i.TEXTURE_2D,0,Gt,zt,$t,Tt);g(T)&&d(K),Rt.__version=lt.version,T.onUpdate&&T.onUpdate(T)}B.__version=T.version}function H(B,T,W){if(T.image.length!==6)return;const K=G(B,T),at=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+W);const lt=n.get(at);if(at.version!==lt.__version||K===!0){e.activeTexture(i.TEXTURE0+W);const Rt=fe.getPrimaries(fe.workingColorSpace),wt=T.colorSpace===ui?null:fe.getPrimaries(T.colorSpace),Ut=T.colorSpace===ui||Rt===wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut);const kt=T.isCompressedTexture||T.image[0].isCompressedTexture,Tt=T.image[0]&&T.image[0].isDataTexture,zt=[];for(let vt=0;vt<6;vt++)!kt&&!Tt?zt[vt]=M(T.image[vt],!0,s.maxCubemapSize):zt[vt]=Tt?T.image[vt].image:T.image[vt],zt[vt]=Bt(T,zt[vt]);const $t=zt[0],Gt=o.convert(T.format,T.colorSpace),Ct=o.convert(T.type),Wt=_(T.internalFormat,Gt,Ct,T.colorSpace),et=T.isVideoTexture!==!0,Mt=lt.__version===void 0||K===!0,bt=at.dataReady;let Ot=E(T,$t);F(i.TEXTURE_CUBE_MAP,T);let Et;if(kt){et&&Mt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ot,Wt,$t.width,$t.height);for(let vt=0;vt<6;vt++){Et=zt[vt].mipmaps;for(let Vt=0;Vt<Et.length;Vt++){const ne=Et[Vt];T.format!==Pn?Gt!==null?et?bt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Vt,0,0,ne.width,ne.height,Gt,ne.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Vt,Wt,ne.width,ne.height,0,ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):et?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Vt,0,0,ne.width,ne.height,Gt,Ct,ne.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Vt,Wt,ne.width,ne.height,0,Gt,Ct,ne.data)}}}else{if(Et=T.mipmaps,et&&Mt){Et.length>0&&Ot++;const vt=Ft(zt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ot,Wt,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(Tt){et?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,zt[vt].width,zt[vt].height,Gt,Ct,zt[vt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,Wt,zt[vt].width,zt[vt].height,0,Gt,Ct,zt[vt].data);for(let Vt=0;Vt<Et.length;Vt++){const ve=Et[Vt].image[vt].image;et?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Vt+1,0,0,ve.width,ve.height,Gt,Ct,ve.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Vt+1,Wt,ve.width,ve.height,0,Gt,Ct,ve.data)}}else{et?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,Gt,Ct,zt[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,Wt,Gt,Ct,zt[vt]);for(let Vt=0;Vt<Et.length;Vt++){const ne=Et[Vt];et?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Vt+1,0,0,Gt,Ct,ne.image[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Vt+1,Wt,Gt,Ct,ne.image[vt])}}}g(T)&&d(i.TEXTURE_CUBE_MAP),lt.__version=at.version,T.onUpdate&&T.onUpdate(T)}B.__version=T.version}function j(B,T,W,K,at,lt){const Rt=o.convert(W.format,W.colorSpace),wt=o.convert(W.type),Ut=_(W.internalFormat,Rt,wt,W.colorSpace),kt=n.get(T),Tt=n.get(W);if(Tt.__renderTarget=T,!kt.__hasExternalTextures){const zt=Math.max(1,T.width>>lt),$t=Math.max(1,T.height>>lt);at===i.TEXTURE_3D||at===i.TEXTURE_2D_ARRAY?e.texImage3D(at,lt,Ut,zt,$t,T.depth,0,Rt,wt,null):e.texImage2D(at,lt,Ut,zt,$t,0,Rt,wt,null)}e.bindFramebuffer(i.FRAMEBUFFER,B),gt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,at,Tt.__webglTexture,0,xt(T)):(at===i.TEXTURE_2D||at>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,at,Tt.__webglTexture,lt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function J(B,T,W){if(i.bindRenderbuffer(i.RENDERBUFFER,B),T.depthBuffer){const K=T.depthTexture,at=K&&K.isDepthTexture?K.type:null,lt=v(T.stencilBuffer,at),Rt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=xt(T);gt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt,lt,T.width,T.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt,lt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,lt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Rt,i.RENDERBUFFER,B)}else{const K=T.textures;for(let at=0;at<K.length;at++){const lt=K[at],Rt=o.convert(lt.format,lt.colorSpace),wt=o.convert(lt.type),Ut=_(lt.internalFormat,Rt,wt,lt.colorSpace),kt=xt(T);W&&gt(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,kt,Ut,T.width,T.height):gt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,kt,Ut,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Ut,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function tt(B,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,B),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=n.get(T.depthTexture);K.__renderTarget=T,(!K.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),R(T.depthTexture,0);const at=K.__webglTexture,lt=xt(T);if(T.depthTexture.format===xo)gt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,at,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,at,0);else if(T.depthTexture.format===Ns)gt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,at,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,at,0);else throw new Error("Unknown depthTexture format")}function ut(B){const T=n.get(B),W=B.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==B.depthTexture){const K=B.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),K){const at=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,K.removeEventListener("dispose",at)};K.addEventListener("dispose",at),T.__depthDisposeCallback=at}T.__boundDepthTexture=K}if(B.depthTexture&&!T.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");const K=B.texture.mipmaps;K&&K.length>0?tt(T.__webglFramebuffer[0],B):tt(T.__webglFramebuffer,B)}else if(W){T.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[K]),T.__webglDepthbuffer[K]===void 0)T.__webglDepthbuffer[K]=i.createRenderbuffer(),J(T.__webglDepthbuffer[K],B,!1);else{const at=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=T.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,lt)}}else{const K=B.texture.mipmaps;if(K&&K.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),J(T.__webglDepthbuffer,B,!1);else{const at=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,lt)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function mt(B,T,W){const K=n.get(B);T!==void 0&&j(K.__webglFramebuffer,B,B.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&ut(B)}function U(B){const T=B.texture,W=n.get(B),K=n.get(T);B.addEventListener("dispose",C);const at=B.textures,lt=B.isWebGLCubeRenderTarget===!0,Rt=at.length>1;if(Rt||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=T.version,r.memory.textures++),lt){W.__webglFramebuffer=[];for(let wt=0;wt<6;wt++)if(T.mipmaps&&T.mipmaps.length>0){W.__webglFramebuffer[wt]=[];for(let Ut=0;Ut<T.mipmaps.length;Ut++)W.__webglFramebuffer[wt][Ut]=i.createFramebuffer()}else W.__webglFramebuffer[wt]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){W.__webglFramebuffer=[];for(let wt=0;wt<T.mipmaps.length;wt++)W.__webglFramebuffer[wt]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Rt)for(let wt=0,Ut=at.length;wt<Ut;wt++){const kt=n.get(at[wt]);kt.__webglTexture===void 0&&(kt.__webglTexture=i.createTexture(),r.memory.textures++)}if(B.samples>0&&gt(B)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let wt=0;wt<at.length;wt++){const Ut=at[wt];W.__webglColorRenderbuffer[wt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[wt]);const kt=o.convert(Ut.format,Ut.colorSpace),Tt=o.convert(Ut.type),zt=_(Ut.internalFormat,kt,Tt,Ut.colorSpace,B.isXRRenderTarget===!0),$t=xt(B);i.renderbufferStorageMultisample(i.RENDERBUFFER,$t,zt,B.width,B.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,W.__webglColorRenderbuffer[wt])}i.bindRenderbuffer(i.RENDERBUFFER,null),B.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),J(W.__webglDepthRenderbuffer,B,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(lt){e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),F(i.TEXTURE_CUBE_MAP,T);for(let wt=0;wt<6;wt++)if(T.mipmaps&&T.mipmaps.length>0)for(let Ut=0;Ut<T.mipmaps.length;Ut++)j(W.__webglFramebuffer[wt][Ut],B,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Ut);else j(W.__webglFramebuffer[wt],B,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0);g(T)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Rt){for(let wt=0,Ut=at.length;wt<Ut;wt++){const kt=at[wt],Tt=n.get(kt);let zt=i.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(zt=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(zt,Tt.__webglTexture),F(zt,kt),j(W.__webglFramebuffer,B,kt,i.COLOR_ATTACHMENT0+wt,zt,0),g(kt)&&d(zt)}e.unbindTexture()}else{let wt=i.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(wt=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(wt,K.__webglTexture),F(wt,T),T.mipmaps&&T.mipmaps.length>0)for(let Ut=0;Ut<T.mipmaps.length;Ut++)j(W.__webglFramebuffer[Ut],B,T,i.COLOR_ATTACHMENT0,wt,Ut);else j(W.__webglFramebuffer,B,T,i.COLOR_ATTACHMENT0,wt,0);g(T)&&d(wt),e.unbindTexture()}B.depthBuffer&&ut(B)}function $(B){const T=B.textures;for(let W=0,K=T.length;W<K;W++){const at=T[W];if(g(at)){const lt=m(B),Rt=n.get(at).__webglTexture;e.bindTexture(lt,Rt),d(lt),e.unbindTexture()}}}const it=[],ot=[];function ct(B){if(B.samples>0){if(gt(B)===!1){const T=B.textures,W=B.width,K=B.height;let at=i.COLOR_BUFFER_BIT;const lt=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=n.get(B),wt=T.length>1;if(wt)for(let kt=0;kt<T.length;kt++)e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+kt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+kt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer);const Ut=B.texture.mipmaps;Ut&&Ut.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let kt=0;kt<T.length;kt++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(at|=i.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(at|=i.STENCIL_BUFFER_BIT)),wt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[kt]);const Tt=n.get(T[kt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Tt,0)}i.blitFramebuffer(0,0,W,K,0,0,W,K,at,i.NEAREST),l===!0&&(it.length=0,ot.length=0,it.push(i.COLOR_ATTACHMENT0+kt),B.depthBuffer&&B.resolveDepthBuffer===!1&&(it.push(lt),ot.push(lt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ot)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,it))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),wt)for(let kt=0;kt<T.length;kt++){e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+kt,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[kt]);const Tt=n.get(T[kt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+kt,i.TEXTURE_2D,Tt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.resolveDepthBuffer===!1&&l){const T=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function xt(B){return Math.min(s.maxSamples,B.samples)}function gt(B){const T=n.get(B);return B.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function _t(B){const T=r.render.frame;c.get(B)!==T&&(c.set(B,T),B.update())}function Bt(B,T){const W=B.colorSpace,K=B.format,at=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||W!==Fs&&W!==ui&&(fe.getTransfer(W)===_e?(K!==Pn||at!==Gn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),T}function Ft(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(h.width=B.naturalWidth||B.width,h.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(h.width=B.displayWidth,h.height=B.displayHeight):(h.width=B.width,h.height=B.height),h}this.allocateTextureUnit=Y,this.resetTextureUnits=k,this.setTexture2D=R,this.setTexture2DArray=z,this.setTexture3D=V,this.setTextureCube=I,this.rebindTextures=mt,this.setupRenderTarget=U,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=ct,this.setupDepthRenderbuffer=ut,this.setupFrameBufferTexture=j,this.useMultisampledRTT=gt}function Ev(i,t){function e(n,s=ui){let o;const r=fe.getTransfer(s);if(n===Gn)return i.UNSIGNED_BYTE;if(n===cc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===hc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Lu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Uu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Du)return i.BYTE;if(n===Iu)return i.SHORT;if(n===go)return i.UNSIGNED_SHORT;if(n===lc)return i.INT;if(n===ji)return i.UNSIGNED_INT;if(n===Jn)return i.FLOAT;if(n===Vn)return i.HALF_FLOAT;if(n===zu)return i.ALPHA;if(n===Nu)return i.RGB;if(n===Pn)return i.RGBA;if(n===xo)return i.DEPTH_COMPONENT;if(n===Ns)return i.DEPTH_STENCIL;if(n===uc)return i.RED;if(n===fc)return i.RED_INTEGER;if(n===Fu)return i.RG;if(n===dc)return i.RG_INTEGER;if(n===pc)return i.RGBA_INTEGER;if(n===gr||n===xr||n===vr||n===_r)if(r===_e)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===gr)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===vr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===_r)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===gr)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xr)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===vr)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===_r)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===al||n===ll||n===cl||n===hl)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===al)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ll)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===cl)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===hl)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ul||n===fl||n===dl)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===ul||n===fl)return r===_e?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===dl)return r===_e?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===pl||n===ml||n===gl||n===xl||n===vl||n===_l||n===Ml||n===yl||n===Sl||n===wl||n===bl||n===El||n===Tl||n===Al)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===pl)return r===_e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ml)return r===_e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===gl)return r===_e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xl)return r===_e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===vl)return r===_e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===_l)return r===_e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ml)return r===_e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===yl)return r===_e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Sl)return r===_e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wl)return r===_e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===bl)return r===_e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===El)return r===_e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Tl)return r===_e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Al)return r===_e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Cl||n===Rl||n===Pl)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===Cl)return r===_e?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Rl)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Pl)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Dl||n===Il||n===Ll||n===Ul)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===Dl)return o.COMPRESSED_RED_RGTC1_EXT;if(n===Il)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ll)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ul)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===zs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Tv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Av=`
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

}`;class Cv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new $u(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Be({vertexShader:Tv,fragmentShader:Av,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ft(new Ii(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Rv extends Gs{constructor(t,e){super();const n=this;let s=null,o=1,r=null,a="local-floor",l=1,h=null,c=null,u=null,p=null,f=null,x=null;const M=typeof XRWebGLBinding<"u",g=new Cv,d={},m=e.getContextAttributes();let _=null,v=null;const E=[],A=[],C=new At;let P=null;const y=new on;y.viewport=new ye;const S=new on;S.viewport=new ye;const D=[y,S],k=new $p;let Y=null,w=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(b){let H=E[b];return H===void 0&&(H=new _a,E[b]=H),H.getTargetRaySpace()},this.getControllerGrip=function(b){let H=E[b];return H===void 0&&(H=new _a,E[b]=H),H.getGripSpace()},this.getHand=function(b){let H=E[b];return H===void 0&&(H=new _a,E[b]=H),H.getHandSpace()};function R(b){const H=A.indexOf(b.inputSource);if(H===-1)return;const j=E[H];j!==void 0&&(j.update(b.inputSource,b.frame,h||r),j.dispatchEvent({type:b.type,data:b.inputSource}))}function z(){s.removeEventListener("select",R),s.removeEventListener("selectstart",R),s.removeEventListener("selectend",R),s.removeEventListener("squeeze",R),s.removeEventListener("squeezestart",R),s.removeEventListener("squeezeend",R),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",V);for(let b=0;b<E.length;b++){const H=A[b];H!==null&&(A[b]=null,E[b].disconnect(H))}Y=null,w=null,g.reset();for(const b in d)delete d[b];t.setRenderTarget(_),f=null,p=null,u=null,s=null,v=null,st.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(b){o=b,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(b){a=b,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||r},this.setReferenceSpace=function(b){h=b},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return u===null&&M&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(b){if(s=b,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",R),s.addEventListener("selectstart",R),s.addEventListener("selectend",R),s.addEventListener("squeeze",R),s.addEventListener("squeezestart",R),s.addEventListener("squeezeend",R),s.addEventListener("end",z),s.addEventListener("inputsourceschange",V),m.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(C),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let j=null,J=null,tt=null;m.depth&&(tt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,j=m.stencil?Ns:xo,J=m.stencil?zs:ji);const ut={colorFormat:e.RGBA8,depthFormat:tt,scaleFactor:o};u=this.getBinding(),p=u.createProjectionLayer(ut),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),v=new yn(p.textureWidth,p.textureHeight,{format:Pn,type:Gn,depthTexture:new Sc(p.textureWidth,p.textureHeight,J,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{const j={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(s,e,j),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new yn(f.framebufferWidth,f.framebufferHeight,{format:Pn,type:Gn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),h=null,r=await s.requestReferenceSpace(a),st.setContext(s),st.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function V(b){for(let H=0;H<b.removed.length;H++){const j=b.removed[H],J=A.indexOf(j);J>=0&&(A[J]=null,E[J].disconnect(j))}for(let H=0;H<b.added.length;H++){const j=b.added[H];let J=A.indexOf(j);if(J===-1){for(let ut=0;ut<E.length;ut++)if(ut>=A.length){A.push(j),J=ut;break}else if(A[ut]===null){A[ut]=j,J=ut;break}if(J===-1)break}const tt=E[J];tt&&tt.connect(j)}}const I=new X,N=new X;function Z(b,H,j){I.setFromMatrixPosition(H.matrixWorld),N.setFromMatrixPosition(j.matrixWorld);const J=I.distanceTo(N),tt=H.projectionMatrix.elements,ut=j.projectionMatrix.elements,mt=tt[14]/(tt[10]-1),U=tt[14]/(tt[10]+1),$=(tt[9]+1)/tt[5],it=(tt[9]-1)/tt[5],ot=(tt[8]-1)/tt[0],ct=(ut[8]+1)/ut[0],xt=mt*ot,gt=mt*ct,_t=J/(-ot+ct),Bt=_t*-ot;if(H.matrixWorld.decompose(b.position,b.quaternion,b.scale),b.translateX(Bt),b.translateZ(_t),b.matrixWorld.compose(b.position,b.quaternion,b.scale),b.matrixWorldInverse.copy(b.matrixWorld).invert(),tt[10]===-1)b.projectionMatrix.copy(H.projectionMatrix),b.projectionMatrixInverse.copy(H.projectionMatrixInverse);else{const Ft=mt+_t,B=U+_t,T=xt-Bt,W=gt+(J-Bt),K=$*U/B*Ft,at=it*U/B*Ft;b.projectionMatrix.makePerspective(T,W,K,at,Ft,B),b.projectionMatrixInverse.copy(b.projectionMatrix).invert()}}function O(b,H){H===null?b.matrixWorld.copy(b.matrix):b.matrixWorld.multiplyMatrices(H.matrixWorld,b.matrix),b.matrixWorldInverse.copy(b.matrixWorld).invert()}this.updateCamera=function(b){if(s===null)return;let H=b.near,j=b.far;g.texture!==null&&(g.depthNear>0&&(H=g.depthNear),g.depthFar>0&&(j=g.depthFar)),k.near=S.near=y.near=H,k.far=S.far=y.far=j,(Y!==k.near||w!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),Y=k.near,w=k.far),k.layers.mask=b.layers.mask|6,y.layers.mask=k.layers.mask&3,S.layers.mask=k.layers.mask&5;const J=b.parent,tt=k.cameras;O(k,J);for(let ut=0;ut<tt.length;ut++)O(tt[ut],J);tt.length===2?Z(k,y,S):k.projectionMatrix.copy(y.projectionMatrix),F(b,k,J)};function F(b,H,j){j===null?b.matrix.copy(H.matrixWorld):(b.matrix.copy(j.matrixWorld),b.matrix.invert(),b.matrix.multiply(H.matrixWorld)),b.matrix.decompose(b.position,b.quaternion,b.scale),b.updateMatrixWorld(!0),b.projectionMatrix.copy(H.projectionMatrix),b.projectionMatrixInverse.copy(H.projectionMatrixInverse),b.isPerspectiveCamera&&(b.fov=Os*2*Math.atan(1/b.projectionMatrix.elements[5]),b.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(p===null&&f===null))return l},this.setFoveation=function(b){l=b,p!==null&&(p.fixedFoveation=b),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=b)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(k)},this.getCameraTexture=function(b){return d[b]};let G=null;function ht(b,H){if(c=H.getViewerPose(h||r),x=H,c!==null){const j=c.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let J=!1;j.length!==k.cameras.length&&(k.cameras.length=0,J=!0);for(let U=0;U<j.length;U++){const $=j[U];let it=null;if(f!==null)it=f.getViewport($);else{const ct=u.getViewSubImage(p,$);it=ct.viewport,U===0&&(t.setRenderTargetTextures(v,ct.colorTexture,ct.depthStencilTexture),t.setRenderTarget(v))}let ot=D[U];ot===void 0&&(ot=new on,ot.layers.enable(U),ot.viewport=new ye,D[U]=ot),ot.matrix.fromArray($.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray($.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(it.x,it.y,it.width,it.height),U===0&&(k.matrix.copy(ot.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),J===!0&&k.cameras.push(ot)}const tt=s.enabledFeatures;if(tt&&tt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){u=n.getBinding();const U=u.getDepthInformation(j[0]);U&&U.isValid&&U.texture&&g.init(U,s.renderState)}if(tt&&tt.includes("camera-access")&&M){t.state.unbindTexture(),u=n.getBinding();for(let U=0;U<j.length;U++){const $=j[U].camera;if($){let it=d[$];it||(it=new $u,d[$]=it);const ot=u.getCameraImage($);it.sourceTexture=ot}}}}for(let j=0;j<E.length;j++){const J=A[j],tt=E[j];J!==null&&tt!==void 0&&tt.update(J,H,h||r)}G&&G(b,H),H.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:H}),x=null}const st=new cf;st.setAnimationLoop(ht),this.setAnimationLoop=function(b){G=b},this.dispose=function(){}}}const Hi=new Ce,Pv=new he;function Dv(i,t){function e(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function n(g,d){d.color.getRGB(g.fogColor.value,qu(i)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function s(g,d,m,_,v){d.isMeshBasicMaterial||d.isMeshLambertMaterial?o(g,d):d.isMeshToonMaterial?(o(g,d),u(g,d)):d.isMeshPhongMaterial?(o(g,d),c(g,d)):d.isMeshStandardMaterial?(o(g,d),p(g,d),d.isMeshPhysicalMaterial&&f(g,d,v)):d.isMeshMatcapMaterial?(o(g,d),x(g,d)):d.isMeshDepthMaterial?o(g,d):d.isMeshDistanceMaterial?(o(g,d),M(g,d)):d.isMeshNormalMaterial?o(g,d):d.isLineBasicMaterial?(r(g,d),d.isLineDashedMaterial&&a(g,d)):d.isPointsMaterial?l(g,d,m,_):d.isSpriteMaterial?h(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function o(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,e(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===je&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,e(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===je&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,e(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,e(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);const m=t.get(d),_=m.envMap,v=m.envMapRotation;_&&(g.envMap.value=_,Hi.copy(v),Hi.x*=-1,Hi.y*=-1,Hi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Hi.y*=-1,Hi.z*=-1),g.envMapRotation.value.setFromMatrix4(Pv.makeRotationFromEuler(Hi)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,g.aoMapTransform))}function r(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform))}function a(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function l(g,d,m,_){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*m,g.scale.value=_*.5,d.map&&(g.map.value=d.map,e(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function h(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function c(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function u(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function p(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function f(g,d,m){g.ior.value=d.ior,d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===je&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=m.texture,g.transmissionSamplerSize.value.set(m.width,m.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,d){d.matcap&&(g.matcap.value=d.matcap)}function M(g,d){const m=t.get(d).light;g.referencePosition.value.setFromMatrixPosition(m.matrixWorld),g.nearDistance.value=m.shadow.camera.near,g.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Iv(i,t,e,n){let s={},o={},r=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(m,_){const v=_.program;n.uniformBlockBinding(m,v)}function h(m,_){let v=s[m.id];v===void 0&&(x(m),v=c(m),s[m.id]=v,m.addEventListener("dispose",g));const E=_.program;n.updateUBOMapping(m,E);const A=t.render.frame;o[m.id]!==A&&(p(m),o[m.id]=A)}function c(m){const _=u();m.__bindingPointIndex=_;const v=i.createBuffer(),E=m.__size,A=m.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,E,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,v),v}function u(){for(let m=0;m<a;m++)if(r.indexOf(m)===-1)return r.push(m),m;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(m){const _=s[m.id],v=m.uniforms,E=m.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let A=0,C=v.length;A<C;A++){const P=Array.isArray(v[A])?v[A]:[v[A]];for(let y=0,S=P.length;y<S;y++){const D=P[y];if(f(D,A,y,E)===!0){const k=D.__offset,Y=Array.isArray(D.value)?D.value:[D.value];let w=0;for(let R=0;R<Y.length;R++){const z=Y[R],V=M(z);typeof z=="number"||typeof z=="boolean"?(D.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,k+w,D.__data)):z.isMatrix3?(D.__data[0]=z.elements[0],D.__data[1]=z.elements[1],D.__data[2]=z.elements[2],D.__data[3]=0,D.__data[4]=z.elements[3],D.__data[5]=z.elements[4],D.__data[6]=z.elements[5],D.__data[7]=0,D.__data[8]=z.elements[6],D.__data[9]=z.elements[7],D.__data[10]=z.elements[8],D.__data[11]=0):(z.toArray(D.__data,w),w+=V.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(m,_,v,E){const A=m.value,C=_+"_"+v;if(E[C]===void 0)return typeof A=="number"||typeof A=="boolean"?E[C]=A:E[C]=A.clone(),!0;{const P=E[C];if(typeof A=="number"||typeof A=="boolean"){if(P!==A)return E[C]=A,!0}else if(P.equals(A)===!1)return P.copy(A),!0}return!1}function x(m){const _=m.uniforms;let v=0;const E=16;for(let C=0,P=_.length;C<P;C++){const y=Array.isArray(_[C])?_[C]:[_[C]];for(let S=0,D=y.length;S<D;S++){const k=y[S],Y=Array.isArray(k.value)?k.value:[k.value];for(let w=0,R=Y.length;w<R;w++){const z=Y[w],V=M(z),I=v%E,N=I%V.boundary,Z=I+N;v+=N,Z!==0&&E-Z<V.storage&&(v+=E-Z),k.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=v,v+=V.storage}}}const A=v%E;return A>0&&(v+=E-A),m.__size=v,m.__cache={},this}function M(m){const _={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(_.boundary=4,_.storage=4):m.isVector2?(_.boundary=8,_.storage=8):m.isVector3||m.isColor?(_.boundary=16,_.storage=12):m.isVector4?(_.boundary=16,_.storage=16):m.isMatrix3?(_.boundary=48,_.storage=48):m.isMatrix4?(_.boundary=64,_.storage=64):m.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",m),_}function g(m){const _=m.target;_.removeEventListener("dispose",g);const v=r.indexOf(_.__bindingPointIndex);r.splice(v,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete o[_.id]}function d(){for(const m in s)i.deleteBuffer(s[m]);r=[],s={},o={}}return{bind:l,update:h,dispose:d}}class pf{constructor(t={}){const{canvas:e=Dd(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;const x=new Uint32Array(4),M=new Int32Array(4);let g=null,d=null;const m=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let E=!1;this._outputColorSpace=sn;let A=0,C=0,P=null,y=-1,S=null;const D=new ye,k=new ye;let Y=null;const w=new It(0);let R=0,z=e.width,V=e.height,I=1,N=null,Z=null;const O=new ye(0,0,z,V),F=new ye(0,0,z,V);let G=!1;const ht=new yc;let st=!1,b=!1;const H=new he,j=new X,J=new ye,tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ut=!1;function mt(){return P===null?I:1}let U=n;function $(L,nt){return e.getContext(L,nt)}try{const L={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${oc}`),e.addEventListener("webglcontextlost",bt,!1),e.addEventListener("webglcontextrestored",Ot,!1),e.addEventListener("webglcontextcreationerror",Et,!1),U===null){const nt="webgl2";if(U=$(nt,L),U===null)throw $(nt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let it,ot,ct,xt,gt,_t,Bt,Ft,B,T,W,K,at,lt,Rt,wt,Ut,kt,Tt,zt,$t,Gt,Ct,Wt;function et(){it=new Gg(U),it.init(),Gt=new Ev(U,it),ot=new Ng(U,it,t,Gt),ct=new wv(U,it),ot.reversedDepthBuffer&&p&&ct.buffers.depth.setReversed(!0),xt=new qg(U),gt=new hv,_t=new bv(U,it,ct,gt,ot,Gt,xt),Bt=new Og(v),Ft=new Vg(v),B=new Jp(U),Ct=new Ug(U,B),T=new Wg(U,B,xt,Ct),W=new Zg(U,T,B,xt),Tt=new Yg(U,ot,_t),wt=new Fg(gt),K=new cv(v,Bt,Ft,it,ot,Ct,wt),at=new Dv(v,gt),lt=new fv,Rt=new vv(it),kt=new Lg(v,Bt,Ft,ct,W,f,l),Ut=new yv(v,W,ot),Wt=new Iv(U,xt,ot,ct),zt=new zg(U,it,xt),$t=new Xg(U,it,xt),xt.programs=K.programs,v.capabilities=ot,v.extensions=it,v.properties=gt,v.renderLists=lt,v.shadowMap=Ut,v.state=ct,v.info=xt}et();const Mt=new Rv(v,U);this.xr=Mt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const L=it.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){const L=it.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return I},this.setPixelRatio=function(L){L!==void 0&&(I=L,this.setSize(z,V,!1))},this.getSize=function(L){return L.set(z,V)},this.setSize=function(L,nt,dt=!0){if(Mt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=L,V=nt,e.width=Math.floor(L*I),e.height=Math.floor(nt*I),dt===!0&&(e.style.width=L+"px",e.style.height=nt+"px"),this.setViewport(0,0,L,nt)},this.getDrawingBufferSize=function(L){return L.set(z*I,V*I).floor()},this.setDrawingBufferSize=function(L,nt,dt){z=L,V=nt,I=dt,e.width=Math.floor(L*dt),e.height=Math.floor(nt*dt),this.setViewport(0,0,L,nt)},this.getCurrentViewport=function(L){return L.copy(D)},this.getViewport=function(L){return L.copy(O)},this.setViewport=function(L,nt,dt,pt){L.isVector4?O.set(L.x,L.y,L.z,L.w):O.set(L,nt,dt,pt),ct.viewport(D.copy(O).multiplyScalar(I).round())},this.getScissor=function(L){return L.copy(F)},this.setScissor=function(L,nt,dt,pt){L.isVector4?F.set(L.x,L.y,L.z,L.w):F.set(L,nt,dt,pt),ct.scissor(k.copy(F).multiplyScalar(I).round())},this.getScissorTest=function(){return G},this.setScissorTest=function(L){ct.setScissorTest(G=L)},this.setOpaqueSort=function(L){N=L},this.setTransparentSort=function(L){Z=L},this.getClearColor=function(L){return L.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor(...arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha(...arguments)},this.clear=function(L=!0,nt=!0,dt=!0){let pt=0;if(L){let rt=!1;if(P!==null){const Pt=P.texture.format;rt=Pt===pc||Pt===dc||Pt===fc}if(rt){const Pt=P.texture.type,Lt=Pt===Gn||Pt===ji||Pt===go||Pt===zs||Pt===cc||Pt===hc,Xt=kt.getClearColor(),Ht=kt.getClearAlpha(),Jt=Xt.r,Qt=Xt.g,jt=Xt.b;Lt?(x[0]=Jt,x[1]=Qt,x[2]=jt,x[3]=Ht,U.clearBufferuiv(U.COLOR,0,x)):(M[0]=Jt,M[1]=Qt,M[2]=jt,M[3]=Ht,U.clearBufferiv(U.COLOR,0,M))}else pt|=U.COLOR_BUFFER_BIT}nt&&(pt|=U.DEPTH_BUFFER_BIT),dt&&(pt|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(pt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",bt,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),kt.dispose(),lt.dispose(),Rt.dispose(),gt.dispose(),Bt.dispose(),Ft.dispose(),W.dispose(),Ct.dispose(),Wt.dispose(),K.dispose(),Mt.dispose(),Mt.removeEventListener("sessionstart",bn),Mt.removeEventListener("sessionend",Li),Wn.stop()};function bt(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Ot(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const L=xt.autoReset,nt=Ut.enabled,dt=Ut.autoUpdate,pt=Ut.needsUpdate,rt=Ut.type;et(),xt.autoReset=L,Ut.enabled=nt,Ut.autoUpdate=dt,Ut.needsUpdate=pt,Ut.type=rt}function Et(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function vt(L){const nt=L.target;nt.removeEventListener("dispose",vt),Vt(nt)}function Vt(L){ne(L),gt.remove(L)}function ne(L){const nt=gt.get(L).programs;nt!==void 0&&(nt.forEach(function(dt){K.releaseProgram(dt)}),L.isShaderMaterial&&K.releaseShaderCache(L))}this.renderBufferDirect=function(L,nt,dt,pt,rt,Pt){nt===null&&(nt=tt);const Lt=rt.isMesh&&rt.matrixWorld.determinant()<0,Xt=Zs(L,nt,dt,pt,rt);ct.setMaterial(pt,Lt);let Ht=dt.index,Jt=1;if(pt.wireframe===!0){if(Ht=T.getWireframeAttribute(dt),Ht===void 0)return;Jt=2}const Qt=dt.drawRange,jt=dt.attributes.position;let ce=Qt.start*Jt,Me=(Qt.start+Qt.count)*Jt;Pt!==null&&(ce=Math.max(ce,Pt.start*Jt),Me=Math.min(Me,(Pt.start+Pt.count)*Jt)),Ht!==null?(ce=Math.max(ce,0),Me=Math.min(Me,Ht.count)):jt!=null&&(ce=Math.max(ce,0),Me=Math.min(Me,jt.count));const Oe=Me-ce;if(Oe<0||Oe===1/0)return;Ct.setup(rt,pt,Xt,dt,Ht);let Ae,Se=zt;if(Ht!==null&&(Ae=B.get(Ht),Se=$t,Se.setIndex(Ae)),rt.isMesh)pt.wireframe===!0?(ct.setLineWidth(pt.wireframeLinewidth*mt()),Se.setMode(U.LINES)):Se.setMode(U.TRIANGLES);else if(rt.isLine){let Kt=pt.linewidth;Kt===void 0&&(Kt=1),ct.setLineWidth(Kt*mt()),rt.isLineSegments?Se.setMode(U.LINES):rt.isLineLoop?Se.setMode(U.LINE_LOOP):Se.setMode(U.LINE_STRIP)}else rt.isPoints?Se.setMode(U.POINTS):rt.isSprite&&Se.setMode(U.TRIANGLES);if(rt.isBatchedMesh)if(rt._multiDrawInstances!==null)vo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Se.renderMultiDrawInstances(rt._multiDrawStarts,rt._multiDrawCounts,rt._multiDrawCount,rt._multiDrawInstances);else if(it.get("WEBGL_multi_draw"))Se.renderMultiDraw(rt._multiDrawStarts,rt._multiDrawCounts,rt._multiDrawCount);else{const Kt=rt._multiDrawStarts,Ie=rt._multiDrawCounts,de=rt._multiDrawCount,mn=Ht?B.get(Ht).bytesPerElement:1,ss=gt.get(pt).currentProgram.getUniforms();for(let gn=0;gn<de;gn++)ss.setValue(U,"_gl_DrawID",gn),Se.render(Kt[gn]/mn,Ie[gn])}else if(rt.isInstancedMesh)Se.renderInstances(ce,Oe,rt.count);else if(dt.isInstancedBufferGeometry){const Kt=dt._maxInstanceCount!==void 0?dt._maxInstanceCount:1/0,Ie=Math.min(dt.instanceCount,Kt);Se.renderInstances(ce,Oe,Ie)}else Se.render(ce,Oe)};function ve(L,nt,dt){L.transparent===!0&&L.side===qe&&L.forceSinglePass===!1?(L.side=je,L.needsUpdate=!0,Ui(L,nt,dt),L.side=Ci,L.needsUpdate=!0,Ui(L,nt,dt),L.side=qe):Ui(L,nt,dt)}this.compile=function(L,nt,dt=null){dt===null&&(dt=L),d=Rt.get(dt),d.init(nt),_.push(d),dt.traverseVisible(function(rt){rt.isLight&&rt.layers.test(nt.layers)&&(d.pushLight(rt),rt.castShadow&&d.pushShadow(rt))}),L!==dt&&L.traverseVisible(function(rt){rt.isLight&&rt.layers.test(nt.layers)&&(d.pushLight(rt),rt.castShadow&&d.pushShadow(rt))}),d.setupLights();const pt=new Set;return L.traverse(function(rt){if(!(rt.isMesh||rt.isPoints||rt.isLine||rt.isSprite))return;const Pt=rt.material;if(Pt)if(Array.isArray(Pt))for(let Lt=0;Lt<Pt.length;Lt++){const Xt=Pt[Lt];ve(Xt,dt,rt),pt.add(Xt)}else ve(Pt,dt,rt),pt.add(Pt)}),d=_.pop(),pt},this.compileAsync=function(L,nt,dt=null){const pt=this.compile(L,nt,dt);return new Promise(rt=>{function Pt(){if(pt.forEach(function(Lt){gt.get(Lt).currentProgram.isReady()&&pt.delete(Lt)}),pt.size===0){rt(L);return}setTimeout(Pt,10)}it.get("KHR_parallel_shader_compile")!==null?Pt():setTimeout(Pt,10)})};let ue=null;function ln(L){ue&&ue(L)}function bn(){Wn.stop()}function Li(){Wn.start()}const Wn=new cf;Wn.setAnimationLoop(ln),typeof self<"u"&&Wn.setContext(self),this.setAnimationLoop=function(L){ue=L,Mt.setAnimationLoop(L),L===null?Wn.stop():Wn.start()},Mt.addEventListener("sessionstart",bn),Mt.addEventListener("sessionend",Li),this.render=function(L,nt){if(nt!==void 0&&nt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),nt.parent===null&&nt.matrixWorldAutoUpdate===!0&&nt.updateMatrixWorld(),Mt.enabled===!0&&Mt.isPresenting===!0&&(Mt.cameraAutoUpdate===!0&&Mt.updateCamera(nt),nt=Mt.getCamera()),L.isScene===!0&&L.onBeforeRender(v,L,nt,P),d=Rt.get(L,_.length),d.init(nt),_.push(d),H.multiplyMatrices(nt.projectionMatrix,nt.matrixWorldInverse),ht.setFromProjectionMatrix(H,Qn,nt.reversedDepth),b=this.localClippingEnabled,st=wt.init(this.clippingPlanes,b),g=lt.get(L,m.length),g.init(),m.push(g),Mt.enabled===!0&&Mt.isPresenting===!0){const Pt=v.xr.getDepthSensingMesh();Pt!==null&&qs(Pt,nt,-1/0,v.sortObjects)}qs(L,nt,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(N,Z),ut=Mt.enabled===!1||Mt.isPresenting===!1||Mt.hasDepthSensing()===!1,ut&&kt.addToRenderList(g,L),this.info.render.frame++,st===!0&&wt.beginShadows();const dt=d.state.shadowsArray;Ut.render(dt,L,nt),st===!0&&wt.endShadows(),this.info.autoReset===!0&&this.info.reset();const pt=g.opaque,rt=g.transmissive;if(d.setupLights(),nt.isArrayCamera){const Pt=nt.cameras;if(rt.length>0)for(let Lt=0,Xt=Pt.length;Lt<Xt;Lt++){const Ht=Pt[Lt];Ys(pt,rt,L,Ht)}ut&&kt.render(L);for(let Lt=0,Xt=Pt.length;Lt<Xt;Lt++){const Ht=Pt[Lt];is(g,L,Ht,Ht.viewport)}}else rt.length>0&&Ys(pt,rt,L,nt),ut&&kt.render(L),is(g,L,nt);P!==null&&C===0&&(_t.updateMultisampleRenderTarget(P),_t.updateRenderTargetMipmap(P)),L.isScene===!0&&L.onAfterRender(v,L,nt),Ct.resetDefaultState(),y=-1,S=null,_.pop(),_.length>0?(d=_[_.length-1],st===!0&&wt.setGlobalState(v.clippingPlanes,d.state.camera)):d=null,m.pop(),m.length>0?g=m[m.length-1]:g=null};function qs(L,nt,dt,pt){if(L.visible===!1)return;if(L.layers.test(nt.layers)){if(L.isGroup)dt=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(nt);else if(L.isLight)d.pushLight(L),L.castShadow&&d.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||ht.intersectsSprite(L)){pt&&J.setFromMatrixPosition(L.matrixWorld).applyMatrix4(H);const Lt=W.update(L),Xt=L.material;Xt.visible&&g.push(L,Lt,Xt,dt,J.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||ht.intersectsObject(L))){const Lt=W.update(L),Xt=L.material;if(pt&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),J.copy(L.boundingSphere.center)):(Lt.boundingSphere===null&&Lt.computeBoundingSphere(),J.copy(Lt.boundingSphere.center)),J.applyMatrix4(L.matrixWorld).applyMatrix4(H)),Array.isArray(Xt)){const Ht=Lt.groups;for(let Jt=0,Qt=Ht.length;Jt<Qt;Jt++){const jt=Ht[Jt],ce=Xt[jt.materialIndex];ce&&ce.visible&&g.push(L,Lt,ce,dt,J.z,jt)}}else Xt.visible&&g.push(L,Lt,Xt,dt,J.z,null)}}const Pt=L.children;for(let Lt=0,Xt=Pt.length;Lt<Xt;Lt++)qs(Pt[Lt],nt,dt,pt)}function is(L,nt,dt,pt){const rt=L.opaque,Pt=L.transmissive,Lt=L.transparent;d.setupLightsView(dt),st===!0&&wt.setGlobalState(v.clippingPlanes,dt),pt&&ct.viewport(D.copy(pt)),rt.length>0&&si(rt,nt,dt),Pt.length>0&&si(Pt,nt,dt),Lt.length>0&&si(Lt,nt,dt),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function Ys(L,nt,dt,pt){if((dt.isScene===!0?dt.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[pt.id]===void 0&&(d.state.transmissionRenderTarget[pt.id]=new yn(1,1,{generateMipmaps:!0,type:it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float")?Vn:Gn,minFilter:Yi,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:fe.workingColorSpace}));const Pt=d.state.transmissionRenderTarget[pt.id],Lt=pt.viewport||D;Pt.setSize(Lt.z*v.transmissionResolutionScale,Lt.w*v.transmissionResolutionScale);const Xt=v.getRenderTarget(),Ht=v.getActiveCubeFace(),Jt=v.getActiveMipmapLevel();v.setRenderTarget(Pt),v.getClearColor(w),R=v.getClearAlpha(),R<1&&v.setClearColor(16777215,.5),v.clear(),ut&&kt.render(dt);const Qt=v.toneMapping;v.toneMapping=Ti;const jt=pt.viewport;if(pt.viewport!==void 0&&(pt.viewport=void 0),d.setupLightsView(pt),st===!0&&wt.setGlobalState(v.clippingPlanes,pt),si(L,dt,pt),_t.updateMultisampleRenderTarget(Pt),_t.updateRenderTargetMipmap(Pt),it.has("WEBGL_multisampled_render_to_texture")===!1){let ce=!1;for(let Me=0,Oe=nt.length;Me<Oe;Me++){const Ae=nt[Me],Se=Ae.object,Kt=Ae.geometry,Ie=Ae.material,de=Ae.group;if(Ie.side===qe&&Se.layers.test(pt.layers)){const mn=Ie.side;Ie.side=je,Ie.needsUpdate=!0,In(Se,dt,pt,Kt,Ie,de),Ie.side=mn,Ie.needsUpdate=!0,ce=!0}}ce===!0&&(_t.updateMultisampleRenderTarget(Pt),_t.updateRenderTargetMipmap(Pt))}v.setRenderTarget(Xt,Ht,Jt),v.setClearColor(w,R),jt!==void 0&&(pt.viewport=jt),v.toneMapping=Qt}function si(L,nt,dt){const pt=nt.isScene===!0?nt.overrideMaterial:null;for(let rt=0,Pt=L.length;rt<Pt;rt++){const Lt=L[rt],Xt=Lt.object,Ht=Lt.geometry,Jt=Lt.group;let Qt=Lt.material;Qt.allowOverride===!0&&pt!==null&&(Qt=pt),Xt.layers.test(dt.layers)&&In(Xt,nt,dt,Ht,Qt,Jt)}}function In(L,nt,dt,pt,rt,Pt){L.onBeforeRender(v,nt,dt,pt,rt,Pt),L.modelViewMatrix.multiplyMatrices(dt.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),rt.onBeforeRender(v,nt,dt,pt,L,Pt),rt.transparent===!0&&rt.side===qe&&rt.forceSinglePass===!1?(rt.side=je,rt.needsUpdate=!0,v.renderBufferDirect(dt,nt,pt,rt,L,Pt),rt.side=Ci,rt.needsUpdate=!0,v.renderBufferDirect(dt,nt,pt,rt,L,Pt),rt.side=qe):v.renderBufferDirect(dt,nt,pt,rt,L,Pt),L.onAfterRender(v,nt,dt,pt,rt,Pt)}function Ui(L,nt,dt){nt.isScene!==!0&&(nt=tt);const pt=gt.get(L),rt=d.state.lights,Pt=d.state.shadowsArray,Lt=rt.state.version,Xt=K.getParameters(L,rt.state,Pt,nt,dt),Ht=K.getProgramCacheKey(Xt);let Jt=pt.programs;pt.environment=L.isMeshStandardMaterial?nt.environment:null,pt.fog=nt.fog,pt.envMap=(L.isMeshStandardMaterial?Ft:Bt).get(L.envMap||pt.environment),pt.envMapRotation=pt.environment!==null&&L.envMap===null?nt.environmentRotation:L.envMapRotation,Jt===void 0&&(L.addEventListener("dispose",vt),Jt=new Map,pt.programs=Jt);let Qt=Jt.get(Ht);if(Qt!==void 0){if(pt.currentProgram===Qt&&pt.lightsStateVersion===Lt)return pn(L,Xt),Qt}else Xt.uniforms=K.getUniforms(L),L.onBeforeCompile(Xt,v),Qt=K.acquireProgram(Xt,Ht),Jt.set(Ht,Qt),pt.uniforms=Xt.uniforms;const jt=pt.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(jt.clippingPlanes=wt.uniform),pn(L,Xt),pt.needsLights=jr(L),pt.lightsStateVersion=Lt,pt.needsLights&&(jt.ambientLightColor.value=rt.state.ambient,jt.lightProbe.value=rt.state.probe,jt.directionalLights.value=rt.state.directional,jt.directionalLightShadows.value=rt.state.directionalShadow,jt.spotLights.value=rt.state.spot,jt.spotLightShadows.value=rt.state.spotShadow,jt.rectAreaLights.value=rt.state.rectArea,jt.ltc_1.value=rt.state.rectAreaLTC1,jt.ltc_2.value=rt.state.rectAreaLTC2,jt.pointLights.value=rt.state.point,jt.pointLightShadows.value=rt.state.pointShadow,jt.hemisphereLights.value=rt.state.hemi,jt.directionalShadowMap.value=rt.state.directionalShadowMap,jt.directionalShadowMatrix.value=rt.state.directionalShadowMatrix,jt.spotShadowMap.value=rt.state.spotShadowMap,jt.spotLightMatrix.value=rt.state.spotLightMatrix,jt.spotLightMap.value=rt.state.spotLightMap,jt.pointShadowMap.value=rt.state.pointShadowMap,jt.pointShadowMatrix.value=rt.state.pointShadowMatrix),pt.currentProgram=Qt,pt.uniformsList=null,Qt}function cn(L){if(L.uniformsList===null){const nt=L.currentProgram.getUniforms();L.uniformsList=Mr.seqWithValue(nt.seq,L.uniforms)}return L.uniformsList}function pn(L,nt){const dt=gt.get(L);dt.outputColorSpace=nt.outputColorSpace,dt.batching=nt.batching,dt.batchingColor=nt.batchingColor,dt.instancing=nt.instancing,dt.instancingColor=nt.instancingColor,dt.instancingMorph=nt.instancingMorph,dt.skinning=nt.skinning,dt.morphTargets=nt.morphTargets,dt.morphNormals=nt.morphNormals,dt.morphColors=nt.morphColors,dt.morphTargetsCount=nt.morphTargetsCount,dt.numClippingPlanes=nt.numClippingPlanes,dt.numIntersection=nt.numClipIntersection,dt.vertexAlphas=nt.vertexAlphas,dt.vertexTangents=nt.vertexTangents,dt.toneMapping=nt.toneMapping}function Zs(L,nt,dt,pt,rt){nt.isScene!==!0&&(nt=tt),_t.resetTextureUnits();const Pt=nt.fog,Lt=pt.isMeshStandardMaterial?nt.environment:null,Xt=P===null?v.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Fs,Ht=(pt.isMeshStandardMaterial?Ft:Bt).get(pt.envMap||Lt),Jt=pt.vertexColors===!0&&!!dt.attributes.color&&dt.attributes.color.itemSize===4,Qt=!!dt.attributes.tangent&&(!!pt.normalMap||pt.anisotropy>0),jt=!!dt.morphAttributes.position,ce=!!dt.morphAttributes.normal,Me=!!dt.morphAttributes.color;let Oe=Ti;pt.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Oe=v.toneMapping);const Ae=dt.morphAttributes.position||dt.morphAttributes.normal||dt.morphAttributes.color,Se=Ae!==void 0?Ae.length:0,Kt=gt.get(pt),Ie=d.state.lights;if(st===!0&&(b===!0||L!==S)){const Je=L===S&&pt.id===y;wt.setState(pt,L,Je)}let de=!1;pt.version===Kt.__version?(Kt.needsLights&&Kt.lightsStateVersion!==Ie.state.version||Kt.outputColorSpace!==Xt||rt.isBatchedMesh&&Kt.batching===!1||!rt.isBatchedMesh&&Kt.batching===!0||rt.isBatchedMesh&&Kt.batchingColor===!0&&rt.colorTexture===null||rt.isBatchedMesh&&Kt.batchingColor===!1&&rt.colorTexture!==null||rt.isInstancedMesh&&Kt.instancing===!1||!rt.isInstancedMesh&&Kt.instancing===!0||rt.isSkinnedMesh&&Kt.skinning===!1||!rt.isSkinnedMesh&&Kt.skinning===!0||rt.isInstancedMesh&&Kt.instancingColor===!0&&rt.instanceColor===null||rt.isInstancedMesh&&Kt.instancingColor===!1&&rt.instanceColor!==null||rt.isInstancedMesh&&Kt.instancingMorph===!0&&rt.morphTexture===null||rt.isInstancedMesh&&Kt.instancingMorph===!1&&rt.morphTexture!==null||Kt.envMap!==Ht||pt.fog===!0&&Kt.fog!==Pt||Kt.numClippingPlanes!==void 0&&(Kt.numClippingPlanes!==wt.numPlanes||Kt.numIntersection!==wt.numIntersection)||Kt.vertexAlphas!==Jt||Kt.vertexTangents!==Qt||Kt.morphTargets!==jt||Kt.morphNormals!==ce||Kt.morphColors!==Me||Kt.toneMapping!==Oe||Kt.morphTargetsCount!==Se)&&(de=!0):(de=!0,Kt.__version=pt.version);let mn=Kt.currentProgram;de===!0&&(mn=Ui(pt,nt,rt));let ss=!1,gn=!1,$s=!1;const Le=mn.getUniforms(),En=Kt.uniforms;if(ct.useProgram(mn.program)&&(ss=!0,gn=!0,$s=!0),pt.id!==y&&(y=pt.id,gn=!0),ss||S!==L){ct.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),Le.setValue(U,"projectionMatrix",L.projectionMatrix),Le.setValue(U,"viewMatrix",L.matrixWorldInverse);const hn=Le.map.cameraPosition;hn!==void 0&&hn.setValue(U,j.setFromMatrixPosition(L.matrixWorld)),ot.logarithmicDepthBuffer&&Le.setValue(U,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(pt.isMeshPhongMaterial||pt.isMeshToonMaterial||pt.isMeshLambertMaterial||pt.isMeshBasicMaterial||pt.isMeshStandardMaterial||pt.isShaderMaterial)&&Le.setValue(U,"isOrthographic",L.isOrthographicCamera===!0),S!==L&&(S=L,gn=!0,$s=!0)}if(rt.isSkinnedMesh){Le.setOptional(U,rt,"bindMatrix"),Le.setOptional(U,rt,"bindMatrixInverse");const Je=rt.skeleton;Je&&(Je.boneTexture===null&&Je.computeBoneTexture(),Le.setValue(U,"boneTexture",Je.boneTexture,_t))}rt.isBatchedMesh&&(Le.setOptional(U,rt,"batchingTexture"),Le.setValue(U,"batchingTexture",rt._matricesTexture,_t),Le.setOptional(U,rt,"batchingIdTexture"),Le.setValue(U,"batchingIdTexture",rt._indirectTexture,_t),Le.setOptional(U,rt,"batchingColorTexture"),rt._colorsTexture!==null&&Le.setValue(U,"batchingColorTexture",rt._colorsTexture,_t));const Tn=dt.morphAttributes;if((Tn.position!==void 0||Tn.normal!==void 0||Tn.color!==void 0)&&Tt.update(rt,dt,mn),(gn||Kt.receiveShadow!==rt.receiveShadow)&&(Kt.receiveShadow=rt.receiveShadow,Le.setValue(U,"receiveShadow",rt.receiveShadow)),pt.isMeshGouraudMaterial&&pt.envMap!==null&&(En.envMap.value=Ht,En.flipEnvMap.value=Ht.isCubeTexture&&Ht.isRenderTargetTexture===!1?-1:1),pt.isMeshStandardMaterial&&pt.envMap===null&&nt.environment!==null&&(En.envMapIntensity.value=nt.environmentIntensity),gn&&(Le.setValue(U,"toneMappingExposure",v.toneMappingExposure),Kt.needsLights&&xi(En,$s),Pt&&pt.fog===!0&&at.refreshFogUniforms(En,Pt),at.refreshMaterialUniforms(En,pt,I,V,d.state.transmissionRenderTarget[L.id]),Mr.upload(U,cn(Kt),En,_t)),pt.isShaderMaterial&&pt.uniformsNeedUpdate===!0&&(Mr.upload(U,cn(Kt),En,_t),pt.uniformsNeedUpdate=!1),pt.isSpriteMaterial&&Le.setValue(U,"center",rt.center),Le.setValue(U,"modelViewMatrix",rt.modelViewMatrix),Le.setValue(U,"normalMatrix",rt.normalMatrix),Le.setValue(U,"modelMatrix",rt.matrixWorld),pt.isShaderMaterial||pt.isRawShaderMaterial){const Je=pt.uniformsGroups;for(let hn=0,Kr=Je.length;hn<Kr;hn++){const zi=Je[hn];Wt.update(zi,mn),Wt.bind(zi,mn)}}return mn}function xi(L,nt){L.ambientLightColor.needsUpdate=nt,L.lightProbe.needsUpdate=nt,L.directionalLights.needsUpdate=nt,L.directionalLightShadows.needsUpdate=nt,L.pointLights.needsUpdate=nt,L.pointLightShadows.needsUpdate=nt,L.spotLights.needsUpdate=nt,L.spotLightShadows.needsUpdate=nt,L.rectAreaLights.needsUpdate=nt,L.hemisphereLights.needsUpdate=nt}function jr(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(L,nt,dt){const pt=gt.get(L);pt.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,pt.__autoAllocateDepthBuffer===!1&&(pt.__useRenderToTexture=!1),gt.get(L.texture).__webglTexture=nt,gt.get(L.depthTexture).__webglTexture=pt.__autoAllocateDepthBuffer?void 0:dt,pt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,nt){const dt=gt.get(L);dt.__webglFramebuffer=nt,dt.__useDefaultFramebuffer=nt===void 0};const Ee=U.createFramebuffer();this.setRenderTarget=function(L,nt=0,dt=0){P=L,A=nt,C=dt;let pt=!0,rt=null,Pt=!1,Lt=!1;if(L){const Ht=gt.get(L);if(Ht.__useDefaultFramebuffer!==void 0)ct.bindFramebuffer(U.FRAMEBUFFER,null),pt=!1;else if(Ht.__webglFramebuffer===void 0)_t.setupRenderTarget(L);else if(Ht.__hasExternalTextures)_t.rebindTextures(L,gt.get(L.texture).__webglTexture,gt.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){const jt=L.depthTexture;if(Ht.__boundDepthTexture!==jt){if(jt!==null&&gt.has(jt)&&(L.width!==jt.image.width||L.height!==jt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");_t.setupDepthRenderbuffer(L)}}const Jt=L.texture;(Jt.isData3DTexture||Jt.isDataArrayTexture||Jt.isCompressedArrayTexture)&&(Lt=!0);const Qt=gt.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Qt[nt])?rt=Qt[nt][dt]:rt=Qt[nt],Pt=!0):L.samples>0&&_t.useMultisampledRTT(L)===!1?rt=gt.get(L).__webglMultisampledFramebuffer:Array.isArray(Qt)?rt=Qt[dt]:rt=Qt,D.copy(L.viewport),k.copy(L.scissor),Y=L.scissorTest}else D.copy(O).multiplyScalar(I).floor(),k.copy(F).multiplyScalar(I).floor(),Y=G;if(dt!==0&&(rt=Ee),ct.bindFramebuffer(U.FRAMEBUFFER,rt)&&pt&&ct.drawBuffers(L,rt),ct.viewport(D),ct.scissor(k),ct.setScissorTest(Y),Pt){const Ht=gt.get(L.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ht.__webglTexture,dt)}else if(Lt){const Ht=nt;for(let Jt=0;Jt<L.textures.length;Jt++){const Qt=gt.get(L.textures[Jt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Jt,Qt.__webglTexture,dt,Ht)}}else if(L!==null&&dt!==0){const Ht=gt.get(L.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ht.__webglTexture,dt)}y=-1},this.readRenderTargetPixels=function(L,nt,dt,pt,rt,Pt,Lt,Xt=0){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ht=gt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Lt!==void 0&&(Ht=Ht[Lt]),Ht){ct.bindFramebuffer(U.FRAMEBUFFER,Ht);try{const Jt=L.textures[Xt],Qt=Jt.format,jt=Jt.type;if(!ot.textureFormatReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ot.textureTypeReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}nt>=0&&nt<=L.width-pt&&dt>=0&&dt<=L.height-rt&&(L.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Xt),U.readPixels(nt,dt,pt,rt,Gt.convert(Qt),Gt.convert(jt),Pt))}finally{const Jt=P!==null?gt.get(P).__webglFramebuffer:null;ct.bindFramebuffer(U.FRAMEBUFFER,Jt)}}},this.readRenderTargetPixelsAsync=async function(L,nt,dt,pt,rt,Pt,Lt,Xt=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ht=gt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Lt!==void 0&&(Ht=Ht[Lt]),Ht)if(nt>=0&&nt<=L.width-pt&&dt>=0&&dt<=L.height-rt){ct.bindFramebuffer(U.FRAMEBUFFER,Ht);const Jt=L.textures[Xt],Qt=Jt.format,jt=Jt.type;if(!ot.textureFormatReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ot.textureTypeReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ce=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,ce),U.bufferData(U.PIXEL_PACK_BUFFER,Pt.byteLength,U.STREAM_READ),L.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Xt),U.readPixels(nt,dt,pt,rt,Gt.convert(Qt),Gt.convert(jt),0);const Me=P!==null?gt.get(P).__webglFramebuffer:null;ct.bindFramebuffer(U.FRAMEBUFFER,Me);const Oe=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Id(U,Oe,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,ce),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Pt),U.deleteBuffer(ce),U.deleteSync(Oe),Pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,nt=null,dt=0){const pt=Math.pow(2,-dt),rt=Math.floor(L.image.width*pt),Pt=Math.floor(L.image.height*pt),Lt=nt!==null?nt.x:0,Xt=nt!==null?nt.y:0;_t.setTexture2D(L,0),U.copyTexSubImage2D(U.TEXTURE_2D,dt,0,0,Lt,Xt,rt,Pt),ct.unbindTexture()};const Pe=U.createFramebuffer(),De=U.createFramebuffer();this.copyTextureToTexture=function(L,nt,dt=null,pt=null,rt=0,Pt=null){Pt===null&&(rt!==0?(vo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Pt=rt,rt=0):Pt=0);let Lt,Xt,Ht,Jt,Qt,jt,ce,Me,Oe;const Ae=L.isCompressedTexture?L.mipmaps[Pt]:L.image;if(dt!==null)Lt=dt.max.x-dt.min.x,Xt=dt.max.y-dt.min.y,Ht=dt.isBox3?dt.max.z-dt.min.z:1,Jt=dt.min.x,Qt=dt.min.y,jt=dt.isBox3?dt.min.z:0;else{const Tn=Math.pow(2,-rt);Lt=Math.floor(Ae.width*Tn),Xt=Math.floor(Ae.height*Tn),L.isDataArrayTexture?Ht=Ae.depth:L.isData3DTexture?Ht=Math.floor(Ae.depth*Tn):Ht=1,Jt=0,Qt=0,jt=0}pt!==null?(ce=pt.x,Me=pt.y,Oe=pt.z):(ce=0,Me=0,Oe=0);const Se=Gt.convert(nt.format),Kt=Gt.convert(nt.type);let Ie;nt.isData3DTexture?(_t.setTexture3D(nt,0),Ie=U.TEXTURE_3D):nt.isDataArrayTexture||nt.isCompressedArrayTexture?(_t.setTexture2DArray(nt,0),Ie=U.TEXTURE_2D_ARRAY):(_t.setTexture2D(nt,0),Ie=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,nt.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,nt.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,nt.unpackAlignment);const de=U.getParameter(U.UNPACK_ROW_LENGTH),mn=U.getParameter(U.UNPACK_IMAGE_HEIGHT),ss=U.getParameter(U.UNPACK_SKIP_PIXELS),gn=U.getParameter(U.UNPACK_SKIP_ROWS),$s=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Ae.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ae.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Jt),U.pixelStorei(U.UNPACK_SKIP_ROWS,Qt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,jt);const Le=L.isDataArrayTexture||L.isData3DTexture,En=nt.isDataArrayTexture||nt.isData3DTexture;if(L.isDepthTexture){const Tn=gt.get(L),Je=gt.get(nt),hn=gt.get(Tn.__renderTarget),Kr=gt.get(Je.__renderTarget);ct.bindFramebuffer(U.READ_FRAMEBUFFER,hn.__webglFramebuffer),ct.bindFramebuffer(U.DRAW_FRAMEBUFFER,Kr.__webglFramebuffer);for(let zi=0;zi<Ht;zi++)Le&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,gt.get(L).__webglTexture,rt,jt+zi),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,gt.get(nt).__webglTexture,Pt,Oe+zi)),U.blitFramebuffer(Jt,Qt,Lt,Xt,ce,Me,Lt,Xt,U.DEPTH_BUFFER_BIT,U.NEAREST);ct.bindFramebuffer(U.READ_FRAMEBUFFER,null),ct.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(rt!==0||L.isRenderTargetTexture||gt.has(L)){const Tn=gt.get(L),Je=gt.get(nt);ct.bindFramebuffer(U.READ_FRAMEBUFFER,Pe),ct.bindFramebuffer(U.DRAW_FRAMEBUFFER,De);for(let hn=0;hn<Ht;hn++)Le?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Tn.__webglTexture,rt,jt+hn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Tn.__webglTexture,rt),En?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Je.__webglTexture,Pt,Oe+hn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Je.__webglTexture,Pt),rt!==0?U.blitFramebuffer(Jt,Qt,Lt,Xt,ce,Me,Lt,Xt,U.COLOR_BUFFER_BIT,U.NEAREST):En?U.copyTexSubImage3D(Ie,Pt,ce,Me,Oe+hn,Jt,Qt,Lt,Xt):U.copyTexSubImage2D(Ie,Pt,ce,Me,Jt,Qt,Lt,Xt);ct.bindFramebuffer(U.READ_FRAMEBUFFER,null),ct.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else En?L.isDataTexture||L.isData3DTexture?U.texSubImage3D(Ie,Pt,ce,Me,Oe,Lt,Xt,Ht,Se,Kt,Ae.data):nt.isCompressedArrayTexture?U.compressedTexSubImage3D(Ie,Pt,ce,Me,Oe,Lt,Xt,Ht,Se,Ae.data):U.texSubImage3D(Ie,Pt,ce,Me,Oe,Lt,Xt,Ht,Se,Kt,Ae):L.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Pt,ce,Me,Lt,Xt,Se,Kt,Ae.data):L.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Pt,ce,Me,Ae.width,Ae.height,Se,Ae.data):U.texSubImage2D(U.TEXTURE_2D,Pt,ce,Me,Lt,Xt,Se,Kt,Ae);U.pixelStorei(U.UNPACK_ROW_LENGTH,de),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,mn),U.pixelStorei(U.UNPACK_SKIP_PIXELS,ss),U.pixelStorei(U.UNPACK_SKIP_ROWS,gn),U.pixelStorei(U.UNPACK_SKIP_IMAGES,$s),Pt===0&&nt.generateMipmaps&&U.generateMipmap(Ie),ct.unbindTexture()},this.initRenderTarget=function(L){gt.get(L).__webglFramebuffer===void 0&&_t.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?_t.setTextureCube(L,0):L.isData3DTexture?_t.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?_t.setTexture2DArray(L,0):_t.setTexture2D(L,0),ct.unbindTexture()},this.resetState=function(){A=0,C=0,P=null,ct.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}}const Yt={seed:20240617,world:{size:240,segments:160,maxHeight:26,seaLevel:0},player:{eyeHeight:1.7,radius:.4,walkSpeed:5.2,sprintSpeed:9,flySpeed:26,flyBoost:3.2,accel:12,gravity:22,jumpSpeed:7.6,coyoteTime:.12,stepHeight:1.4,slopeLimit:.62,mouseSensitivity:.0022,spawn:{x:24,z:-20},thirdPersonDistance:5.2,thirdPersonHeight:1.55},time:{dayLengthSeconds:240,startHour:8.5},interaction:{range:3.6,coneDot:.35},render:{fov:68,near:.1,far:900,fogNear:90,fogFar:340},save:{key:"ashlight.save.v1",settingsKey:"ashlight.settings.v1",lobbyKey:"ashlight.lobby.v1"}};function gi(i){let t=i>>>0;return function(){t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function nr(i,t,e){let n=Math.imul(i,374761393)^Math.imul(t,668265263)^Math.imul(e,1274126177);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}const Vh=i=>i*i*i*(i*(i*6-15)+10),Ia=(i,t,e)=>i+(t-i)*e;function mf(i,t,e=0){const n=Math.floor(i),s=Math.floor(t),o=Vh(i-n),r=Vh(t-s),a=nr(n,s,e),l=nr(n+1,s,e),h=nr(n,s+1,e),c=nr(n+1,s+1,e);return Ia(Ia(a,l,o),Ia(h,c,o),r)}function Dr(i,t,e=0,n=4,s=2,o=.5){let r=1,a=1,l=0,h=0;for(let c=0;c<n;c++)l+=mf(i*a,t*a,e+c*1013)*r,h+=r,r*=o,a*=s;return l/h}function Lv(i,t,e=0,n=4){let s=1,o=1,r=0,a=0;for(let l=0;l<n;l++){const h=1-Math.abs(mf(i*o,t*o,e+l*7919)*2-1);r+=h*h*s,a+=s,s*=.5,o*=2}return r/a}const gf=`
float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
`;function Xs(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Pc(i,t,e,n){const s=Math.floor(i),o=Math.floor(t),r=i-s,a=t-o,l=r*r*(3-2*r),h=a*a*(3-2*a),c=(M,g)=>{let d=M%e*374761393+g%e*668265263+n*1274126177;return d=(d^d>>>13)*1274126177,((d^d>>>16)>>>0)/4294967296},u=c(s,o),p=c(s+1,o),f=c(s,o+1),x=c(s+1,o+1);return u+(p-u)*l+(f-u)*h+(u-p-f+x)*l*h}function po(i,t,e,n,s=4){let o=0,r=.5,a=1,l=0;for(let h=0;h<s;h++)o+=Pc(i*e*a,t*e*a,e*a,n+h*37)*r,l+=r,r*=.5,a*=2;return o/l}function fn(i){const t=document.createElement("canvas");return t.width=i,t.height=i,t}function dn(i,{repeat:t=!0,srgb:e=!0,anisotropy:n=8}={}){const s=new rp(i);return t&&(s.wrapS=pi,s.wrapT=pi),s.colorSpace=e?sn:ui,s.anisotropy=n,s.needsUpdate=!0,s}function xf(i,t,e,n,s){for(const o of[i,t,...s||[]])o&&o.repeat.set(e,n)}function Uv(){const t=fn(512),e=fn(512),n=t.getContext("2d"),s=e.getContext("2d"),o=Xs(1001);n.fillStyle="#25262a",n.fillRect(0,0,512,512),s.fillStyle="#808080",s.fillRect(0,0,512,512);const r=n.getImageData(0,0,512,512),a=s.getImageData(0,0,512,512),l=r.data,h=a.data;for(let _=0;_<512;_++)for(let v=0;v<512;v++){const E=v/512,A=_/512,C=po(E,A,3,11,4),P=Pc(E*512*.35,A*512*.35,512,23)*.5+o()*.5,y=o()<.05?.2+o()*.24:0,S=.74+C*.3+(P-.5)*.2+y,D=(_*512+v)*4;l[D]=Math.min(255,34*S+y*62),l[D+1]=Math.min(255,34*S+y*60),l[D+2]=Math.min(255,38*S+y*54),l[D+3]=255;const k=128+(P-.5)*120+y*90+(C-.5)*40;h[D]=h[D+1]=h[D+2]=Math.max(0,Math.min(255,k)),h[D+3]=255}n.putImageData(r,0,0),s.putImageData(a,0,0);const c=(_,v,E,A,C,P)=>{let y=_,S=v,D=E;n.strokeStyle=`rgba(22,22,24,${.5+o()*.35})`,n.lineWidth=C,n.beginPath(),n.moveTo(y,S),s.strokeStyle="rgba(40,40,40,0.8)",s.lineWidth=C+.5,s.beginPath(),s.moveTo(y,S);for(let k=0;k<A;k++)D+=(o()-.5)*.7,y+=Math.cos(D)*5,S+=Math.sin(D)*5,n.lineTo(y,S),s.lineTo(y,S),P>0&&o()<.06&&(c(y,S,D+(o()<.5?1:-1)*(.7+o()*.6),A*.4,C*.7,P-1),n.beginPath(),n.moveTo(y,S),s.beginPath(),s.moveTo(y,S));n.stroke(),s.stroke()};for(let _=0;_<7;_++)c(o()*512,o()*512,o()*Math.PI*2,22+o()*34,1+o()*1.6,2);const u=fn(512),p=fn(512),f=u.getContext("2d"),x=p.getContext("2d"),M=f.createImageData(512,512),g=x.createImageData(512,512),d=M.data,m=g.data;for(let _=0;_<512;_++)for(let v=0;v<512;v++){const E=v/512,A=_/512,C=po(E,A,2,71,3),P=po(E,A,5,97,2),y=Math.min(1,Math.max(0,(C-.44)/.22)),S=.36+P*.3,D=Math.min(1,S*(1-y)+.05*y),k=(_*512+v)*4;d[k]=d[k+1]=d[k+2]=Math.round(D*255),d[k+3]=255;const Y=Math.round(y*255);m[k]=m[k+1]=m[k+2]=Y,m[k+3]=255}return f.putImageData(M,0,0),x.putImageData(g,0,0),{map:dn(t),bump:dn(e,{srgb:!1}),rough:dn(u,{srgb:!1}),puddle:dn(p,{srgb:!1})}}function zv(){const t=fn(512),e=fn(512),n=t.getContext("2d"),s=e.getContext("2d"),o=Xs(2002),r=4,a=512/r;n.fillStyle="#4c4b47",n.fillRect(0,0,512,512),s.fillStyle="#2a2a2a",s.fillRect(0,0,512,512);for(let c=0;c<r;c++)for(let u=0;u<r;u++){const p=(o()-.5)*3,f=(o()-.5)*3,x=u*a+3,M=c*a+3,g=a-6,d=a-6,m=.86+o()*.26;n.fillStyle=`rgb(${Math.round(150*m)},${Math.round(148*m)},${Math.round(142*m)})`,n.fillRect(x+p,M+f,g,d),s.fillStyle=`rgb(${Math.round(190+o()*24)},${Math.round(190+o()*24)},${Math.round(190+o()*24)})`,s.fillRect(x+p,M+f,g,d)}const l=n.getImageData(0,0,512,512),h=l.data;for(let c=0;c<h.length;c+=4){const u=(o()-.5)*16;h[c]=Math.max(0,Math.min(255,h[c]+u)),h[c+1]=Math.max(0,Math.min(255,h[c+1]+u)),h[c+2]=Math.max(0,Math.min(255,h[c+2]+u))}n.putImageData(l,0,0);for(let c=0;c<90;c++)n.fillStyle=`rgba(${o()<.5?60:200},${o()<.5?60:200},${o()<.5?58:190},0.12)`,n.beginPath(),n.arc(o()*512,o()*512,1+o()*3,0,Math.PI*2),n.fill();return{map:dn(t),bump:dn(e,{srgb:!1}),cells:r}}function Gh(i="b5634c",t=3003){const n=fn(512),s=fn(512),o=n.getContext("2d"),r=s.getContext("2d"),a=Xs(t);o.fillStyle="#8f8a80",o.fillRect(0,0,512,512),r.fillStyle="#3a3a3a",r.fillRect(0,0,512,512);const l=16,h=8,c=512/l,u=512/h,p=2.5;for(let M=0;M<l;M++){const g=M%2*(u/2);for(let d=-1;d<=h;d++){const m=d*u+g,_=M*c,v=.82+a()*.3,E=a()<.16?.72:1;o.fillStyle=`hsl(${12+a()*10}, ${28+a()*14}%, ${Math.round(34*v*E)}%)`,o.fillRect(m+p,_+p,u-p*2,c-p*2),r.fillStyle=`rgb(${Math.round(200+a()*40)},${Math.round(196+a()*40)},${Math.round(196+a()*40)})`,r.fillRect(m+p,_+p,u-p*2,c-p*2)}}const f=o.getImageData(0,0,512,512),x=f.data;for(let M=0;M<x.length;M+=4){const g=(a()-.5)*18;x[M]=Math.max(0,Math.min(255,x[M]+g)),x[M+1]=Math.max(0,Math.min(255,x[M+1]+g)),x[M+2]=Math.max(0,Math.min(255,x[M+2]+g))}return o.putImageData(f,0,0),{map:dn(n),bump:dn(s,{srgb:!1}),rows:l,cols:h}}function Wh(i=4004){const e=fn(512),n=fn(512),s=e.getContext("2d"),o=n.getContext("2d"),r=Xs(i),a=s.createImageData(512,512),l=o.createImageData(512,512),h=a.data,c=l.data;for(let u=0;u<512;u++)for(let p=0;p<512;p++){const f=p/512,x=u/512,M=po(f*2,x*2+Math.sin(f*6)*.15,3,i+5,4),g=po(f*30,x*30,30,i+9,2),d=Pc(f*5,x*5,5,i+17),m=.8+M*.3+(g-.5)*.14+(d-.5)*.12,_=(u*512+p)*4;h[_]=Math.min(255,220*m),h[_+1]=Math.min(255,214*m),h[_+2]=Math.min(255,200*m),h[_+3]=255;const v=128+(M-.5)*70+(g-.5)*80;c[_]=c[_+1]=c[_+2]=Math.max(0,Math.min(255,v)),c[_+3]=255}s.putImageData(a,0,0),o.putImageData(l,0,0);for(let u=0;u<3;u++){let p=r()*512,f=r()*512,x=r()*Math.PI*2;s.strokeStyle="rgba(150,143,128,0.5)",s.lineWidth=1,s.beginPath(),s.moveTo(p,f);for(let M=0;M<26;M++)x+=(r()-.5)*.5,p+=Math.cos(x)*5,f+=Math.sin(x)*5,s.lineTo(p,f);s.stroke()}return{map:dn(e),bump:dn(n,{srgb:!1})}}function Nv(i=5005){const e=fn(512),n=fn(512),s=e.getContext("2d"),o=n.getContext("2d"),r=Xs(i);s.fillStyle="#2a2320",s.fillRect(0,0,512,512),o.fillStyle="#181818",o.fillRect(0,0,512,512);const a=12,l=10,h=512/a,c=512/l;for(let f=a;f>=0;f--){const x=f*h,M=f%2*(c/2);for(let g=-1;g<=l;g++){const d=g*c+M,m=.75+r()*.4,_=s.createLinearGradient(0,x,0,x+h);_.addColorStop(0,`rgba(58,42,34,${.95})`),_.addColorStop(.55,`rgb(${Math.round(112*m)},${Math.round(78*m)},${Math.round(60*m)})`),_.addColorStop(1,`rgb(${Math.round(60*m)},${Math.round(44*m)},${Math.round(34*m)})`),s.fillStyle=_,s.beginPath(),s.moveTo(d+1,x),s.lineTo(d+c-1,x),s.lineTo(d+c-1,x+h-5),s.quadraticCurveTo(d+c/2,x+h+2,d+1,x+h-5),s.closePath(),s.fill();const v=o.createLinearGradient(0,x,0,x+h);v.addColorStop(0,"#6e6e6e"),v.addColorStop(.7,"#d2d2d2"),v.addColorStop(1,"#9a9a9a"),o.fillStyle=v,o.beginPath(),o.moveTo(d+1,x),o.lineTo(d+c-1,x),o.lineTo(d+c-1,x+h-5),o.quadraticCurveTo(d+c/2,x+h+2,d+1,x+h-5),o.closePath(),o.fill()}}const u=s.getImageData(0,0,512,512),p=u.data;for(let f=0;f<p.length;f+=4){const x=(r()-.5)*14;p[f]=Math.max(0,Math.min(255,p[f]+x)),p[f+1]=Math.max(0,Math.min(255,p[f+1]+x)),p[f+2]=Math.max(0,Math.min(255,p[f+2]+x))}return s.putImageData(u,0,0),{map:dn(e),bump:dn(n,{srgb:!1}),rows:a,cols:l}}function Fv(i=6006){const e=fn(256),n=fn(256),s=e.getContext("2d"),o=n.getContext("2d"),r=Xs(i);s.fillStyle="#4a6b33",s.fillRect(0,0,256,256),o.fillStyle="#808080",o.fillRect(0,0,256,256);for(let a=0;a<5200;a++){const l=r()*256,h=r()*256,c=2+r()*5,u=78+r()*26,p=22+r()*22;s.strokeStyle=`hsla(${u}, ${30+r()*26}%, ${p}%, 0.55)`,s.lineWidth=.8+r()*.9,s.beginPath(),s.moveTo(l,h),s.lineTo(l+(r()-.5)*3,h-c),s.stroke(),o.strokeStyle=`rgba(${140+r()*90},${140+r()*90},${140+r()*90},0.5)`,o.lineWidth=1,o.beginPath(),o.moveTo(l,h),o.lineTo(l+(r()-.5)*3,h-c),o.stroke()}for(let a=0;a<26;a++){const l=r()*256,h=r()*256,c=6+r()*16,u=s.createRadialGradient(l,h,0,l,h,c);u.addColorStop(0,"rgba(92,78,52,0.5)"),u.addColorStop(1,"rgba(92,78,52,0)"),s.fillStyle=u,s.fillRect(l-c,h-c,c*2,c*2)}return{map:dn(e),bump:dn(n,{srgb:!1})}}let ir=null;function vf(){if(ir)return ir;const i=Uv(),t=zv(),e=Gh("b5634c",3003),n=Gh("8e7a66",3133),s=Wh(4004),o=Wh(4244),r=Nv(),a=Fv(),l=(h,c,u)=>(xf(h.map,h.bump,c,u,[h.rough,h.puddle]),{map:h.map,bump:h.bump,rough:h.rough||null,puddle:h.puddle||null,repeat:[c,u]});return ir={asphalt:l(i,1,1),paving:l(t,1,1),brickA:l(e,1,1),brickB:l(n,1,1),plasterA:l(s,1,1),plasterB:l(o,1,1),roof:l(r,1,1),grass:l(a,1,1),cells:{paving:t.cells,brickRows:e.rows,brickCols:e.cols,roofRows:r.rows,roofCols:r.cols}},ir}function yr(i,t,e){const n=i.map.clone(),s=i.bump.clone(),o=i.rough?i.rough.clone():null,r=i.puddle?i.puddle.clone():null;return n.needsUpdate=!0,s.needsUpdate=!0,o&&(o.needsUpdate=!0),r&&(r.needsUpdate=!0),xf(n,s,t,e,[o,r]),{map:n,bump:s,rough:o,puddle:r}}function Ov(i,t,e,n){return yr(i,t/n,e/n)}const{size:Sr,segments:Xh}=Yt.world,Bv=23,Ir=Sr/2;function ee(i,t,e=Yt.seed){return Hv(kv(i,t,e),i,t)}function kv(i,t,e=Yt.seed){const n=i/Ir,s=t/Ir,o=Math.sqrt(n*n+s*s),r=Dr(n*2.2+11.3,s*2.2-4.7,e+91,3)-.5,a=o+r*.34,l=1-fi(.62,1.02,a),h=Dr(n*3.1,s*3.1,e,5),c=Lv(n*2.4+3.3,s*2.4+9.1,e+555,4),u=fi(.42,.72,a)*(1-fi(.74,.94,a));let p=l*.5+l*h*.95;return p+=u*c*.55*l,p+=qh(i,t,-26,-22,61,.62)+qh(i,t,38,30,63,.5),p-=Yh(i,t,-84,6,34)+Yh(i,t,74,-62,30),(Math.max(p,0)-fi(.86,1.3,a)*3.6)*Bv-2.4}const $e={x:40,z:-30,radius:34,skirt:26,height:21.4,halfX:32,halfZ:30};function Hv(i,t,e){const n=Math.hypot(t-$e.x,e-$e.z);if(n>=$e.radius+$e.skirt)return i;if(n<=$e.radius)return $e.height;const s=fi($e.radius,$e.radius+$e.skirt,n);return $e.height+(i-$e.height)*s}function qh(i,t,e,n,s,o){const r=Math.hypot(i-e,t-n)/s;if(r>=1)return 0;const a=1-r;return a*a*(3-2*a)*o}function Yh(i,t,e,n,s){const o=Math.hypot(i-e,t-n)/s;if(o>=1)return 0;const r=1-o;return r*r*.55}function fi(i,t,e){if(i===t)return e<i?0:1;const n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)}function Hs(i,t,e=.6){const n=ee(i-e,t),s=ee(i+e,t),o=ee(i,t-e),r=ee(i,t+e);return new X(n-s,2*e,o-r).normalize()}function Vv(){const i=new Ii(Sr,Sr,Xh,Xh);i.rotateX(-Math.PI/2);const t=i.attributes.position,e=new Float32Array(t.count*3),n=new It(14206095),s=new It(5208634),o=new It(3496234),r=new It(7038553),a=new It(15265522),l=new It;for(let g=0;g<t.count;g++){const d=t.getX(g),m=t.getZ(g),_=ee(d,m);t.setY(g,_);const E=1-Hs(d,m,1.2).y,A=(Dr(d*.06,m*.06,Yt.seed+44,2)-.5)*.5,C=_+A*2;C<1.4?l.copy(n):C<4?l.copy(n).lerp(s,fi(1.4,4,C)):C<20?l.copy(s).lerp(o,Dr(d*.1,m*.1,777,3)):C<26?l.copy(o).lerp(r,fi(20,24,C)):l.copy(r).lerp(a,fi(26.5,31,C)),l.lerp(r,fi(.28,.55,E)*.85),e[g*3]=l.r,e[g*3+1]=l.g,e[g*3+2]=l.b}i.setAttribute("color",new an(e,3)),i.computeVertexNormals();const c=vf().grass,u=c.map.clone(),p=c.bump.clone(),f=Sr/24;u.repeat.set(f,f),p.repeat.set(f,f),u.needsUpdate=!0,p.needsUpdate=!0;const x=new St({vertexColors:!0,map:u,bumpMap:p,bumpScale:.4,roughness:.95,metalness:0}),M=new ft(i,x);return M.receiveShadow=!0,M.castShadow=!0,M.name="terrain",M}function Gv(i,t,e=3,n=14){let s=null,o=1/0;for(let r=0;r<=n;r++){const a=r===0?1:r*6;for(let l=0;l<a;l++){const h=l/a*Math.PI*2,c=i+Math.cos(h)*r*2.2,u=t+Math.sin(h)*r*2.2;if(Math.abs(c)>Ir-6||Math.abs(u)>Ir-6)continue;const p=ee(c,u);if(p<e||p>30)continue;const f=Hs(c,u,1.2);if(f.y<.97)continue;let x=0;for(let g=0;g<8;g++){const d=g/8*Math.PI*2,m=c+Math.cos(d)*6,_=u+Math.sin(d)*6,v=ee(m,_),E=Hs(m,_,1.2),A=v>Yt.world.seaLevel&&1-E.y<.5,C=Math.abs(v-p)<3.5;A&&C&&x++}if(x<6)continue;const M=(1-f.y)*40+p*.12+r*.3-x*.6;M<o&&(o=M,s={x:c,z:u,h:p})}}return s}const Wv=`
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,Xv=`
precision highp float;
varying vec3 vDir;
uniform vec3 uTop;
uniform vec3 uBottom;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform float uNight;
uniform float uTime;
uniform vec3 uCloudLit;
uniform vec3 uCloudShade;
${gf}

float fbm2(vec2 p) {
  float sum = 0.0;
  float amp = 0.5;
  for (int i = 0; i < 4; i++) {
    sum += amp * vnoise(p);
    p *= 2.03;
    amp *= 0.5;
  }
  return sum;
}

void main() {
  vec3 dir = normalize(vDir);
  float h = clamp(dir.y * 0.5 + 0.5, 0.0, 1.0);
  // Three-stop gradient: a warm band right at the horizon that lifts into the
  // zenith, so the sky reads as atmosphere instead of a two-colour blend.
  float horizon = pow(1.0 - clamp(dir.y, 0.0, 1.0), 2.6);
  vec3 col = mix(uBottom, uTop, pow(h, 0.62));
  col = mix(col, uBottom * 1.06, horizon * 0.55);
  // A brighter lift just above the horizon opposite the sun (earthshine haze).
  float opp = max(-dot(normalize(vec3(dir.x, 0.0, dir.z) + 1e-5), normalize(vec3(uSunDir.x, 0.0, uSunDir.z) + 1e-5)), 0.0);
  col += uBottom * 0.12 * opp * (1.0 - uNight);

  // Sun glow and disc.
  float sd = max(dot(dir, normalize(uSunDir)), 0.0);
  col += uSunColor * pow(sd, 700.0) * 5.0;
  col += uSunColor * pow(sd, 60.0) * 1.1;
  col += uSunColor * pow(sd, 6.0) * 0.34;

  // --- clouds -------------------------------------------------------------
  // Layered fbm on the sky dome, drifting slowly. Lit from the sun direction so
  // the sunward edges glow and the far sides fall into shade.
  if (dir.y > 0.02) {
    vec2 uv = dir.xz / max(dir.y + 0.16, 0.05);
    float t = uTime * 0.004;
    float n = fbm2(uv * 1.55 + vec2(t, t * 0.6));
    n += 0.35 * fbm2(uv * 3.1 - vec2(t * 0.7, t));
    n /= 1.35;
    // Coverage: only the denser part of the field becomes cloud.
    float cover = smoothstep(0.52, 0.86, n);
    float edge = smoothstep(0.5, 0.62, n) * (1.0 - smoothstep(0.62, 0.9, n));
    // Fade out near the horizon so clouds do not pile into a hard band.
    cover *= smoothstep(0.02, 0.24, dir.y);
    edge *= smoothstep(0.02, 0.3, dir.y);
    // Cheap sun shading: the field sampled a little toward the sun.
    vec2 sunShift = normalize(uSunDir.xz + 1e-5) * 0.16;
    float nSun = fbm2((uv + sunShift) * 1.55 + vec2(t, t * 0.6));
    float litAmount = clamp((n - nSun) * 3.2 + 0.55, 0.0, 1.0);
    vec3 cloud = mix(uCloudShade, uCloudLit, litAmount);
    // Silver lining when the sun sits behind the cloud.
    cloud += uSunColor * pow(sd, 8.0) * 0.5 * (1.0 - cover);
    col = mix(col, cloud, cover * 0.9);
    col += uCloudLit * edge * 0.16;
  }

  // Stars: a cell grid in direction space, so they stay small and round
  // regardless of the camera's pitch.
  if (uNight > 0.01) {
    vec2 cell = dir.xz * 90.0 / max(abs(dir.y) + 0.25, 0.001);
    vec2 id = floor(cell);
    float s = hash21(id);
    vec2 f = fract(cell) - 0.5;
    float radius = dot(f, f);
    float star = smoothstep(0.006, 0.0, radius) * step(0.992, s);
    float above = smoothstep(0.01, 0.2, dir.y);
    col += vec3(0.9, 0.95, 1.0) * star * above * uNight;
  }

  gl_FragColor = vec4(col, 1.0);
}
`,bi=[[0,329743,725017],[5,659479,1844528],[6.5,2766404,6969932],[8,3752783,7304572],[12,4147798,8226188],[16,3818318,7764862],[18.5,2765116,7034184],[19.6,1712169,4011568],[20.5,856601,1448996],[24,329743,725017]];function Hl(i,t){const e=(i%24+24)%24;let n=bi[0],s=bi[bi.length-1];for(let a=0;a<bi.length-1;a++)if(e>=bi[a][0]&&e<=bi[a+1][0]){n=bi[a],s=bi[a+1];break}const o=s[0]-n[0]||1,r=Math.min(1,Math.max(0,(e-n[0])/o));return new It(n[t]).lerp(new It(s[t]),r)}function qv(){const i=new xe(600,32,20),t=new Be({vertexShader:Wv,fragmentShader:Xv,side:je,depthWrite:!1,uniforms:{uTop:{value:new It(4026024)},uBottom:{value:new It(10338524)},uSunDir:{value:new X(0,1,0)},uSunColor:{value:new It(16770736)},uNight:{value:0},uTime:{value:0},uCloudLit:{value:new It(16777215)},uCloudShade:{value:new It(9413307)}}}),e=new ft(i,t);return e.name="sky",e.frustumCulled=!1,e}function Yv(){const i=new Zt,t=new Ds(16771524,2.4);t.castShadow=!0,t.shadow.mapSize.set(2048,2048),t.shadow.camera.near=1,t.shadow.camera.far=320;const e=t.shadow.camera;e.left=-95,e.right=95,e.top=95,e.bottom=-95,t.shadow.bias=-5e-4,t.shadow.normalBias=.22,t.shadow.radius=3.2,t.shadow.blurSamples=12;const n=new Ds(10467048,.32);n.castShadow=!1;const s=new Xp(12376319,2763810,.55),o=new af(2241365,.25),r=new Ds(10470655,.45),a=new ft(new xe(9,16,12),new Ne({color:16774084,fog:!1}));a.castShadow=!1;const l=new ft(new xe(5.5,16,12),new Ne({color:14674175,fog:!1}));return l.castShadow=!1,i.add(t,t.target,n,n.target,r,r.target,s,o,a,l),{group:i,sunLight:t,moonLight:n,skyFill:r,hemi:s,ambient:o,sunDisc:a,moonDisc:l}}function Zv(i,t,e){const n=(e%24+24)%24,s=(n-6)/24*Math.PI*2,o=new X(Math.cos(s)*.55,Math.sin(s),Math.cos(s)*.28+.12).normalize(),r=o.clone().multiplyScalar(-1),a=Pd.clamp(o.y*2.4+.35,0,1),l=1-a,h=Hl(n,1),c=Hl(n,2),u=i.material.uniforms;u.uTop.value.copy(h),u.uBottom.value.copy(c),u.uSunDir.value.copy(o),u.uSunColor.value.setHex(16770736).lerp(new It(16751189),1-a),u.uNight.value=l;const p=new It(12173512).lerp(new It(13214593),Math.pow(1-a,2)*.5).lerp(new It(2568252),l),f=new It(5989746).lerp(new It(4865863),Math.pow(1-a,2)*.45).lerp(new It(659222),l);u.uCloudLit.value.copy(p),u.uCloudShade.value.copy(f),t.sunLight.position.copy(o).multiplyScalar(150);const x=Math.pow(1-a,1.6);return t.sunLight.intensity=1.15*a,t.sunLight.color.setHex(13222580).lerp(new It(13668456),x*.7),t.moonLight.position.copy(r).multiplyScalar(150),t.moonLight.intensity=.42*l,t.moonLight.color.setHex(9413828),t.hemi.intensity=.34+.72*a,t.hemi.color.copy(c).lerp(new It(9675956),.5),t.hemi.groundColor.setHex(1975069).lerp(new It(856086),l),t.skyFill.position.copy(o).multiplyScalar(-120),t.skyFill.position.y=Math.abs(t.skyFill.position.y)*.4+40,t.skyFill.intensity=.14+.56*a,t.skyFill.color.copy(c).lerp(new It(10465988),.45),t.ambient.intensity=.14+.3*l,t.ambient.color.setHex(1844534).lerp(new It(4019568),.55*l),t.sunDisc.position.copy(o).multiplyScalar(480),t.sunDisc.visible=o.y>-.12,t.sunDisc.scale.setScalar(1+x*.6),t.moonDisc.position.copy(r).multiplyScalar(480),t.moonDisc.visible=r.y>-.12,{sunDir:o,moonDir:r,night:l,dayAmount:a}}function $v(i,t){i?.material?.uniforms?.uTime&&(i.material.uniforms.uTime.value=t)}function jv(i){return Hl(i,2).clone()}const Kv=`
uniform float uTime;
uniform float uWaveHeight;
varying vec3 vWorld;
varying float vWave;

void main() {
  vec3 pos = position;
  float w = sin(pos.x * 0.09 + uTime * 0.85) * 0.5
          + sin(pos.z * 0.13 - uTime * 1.15) * 0.32
          + sin((pos.x + pos.z) * 0.05 + uTime * 0.6) * 0.55;
  pos.y += w * uWaveHeight;
  vWave = w;
  vec4 wp = modelMatrix * vec4(pos, 1.0);
  vWorld = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,Jv=`
precision highp float;
varying vec3 vWorld;
varying float vWave;
uniform float uTime;
uniform vec3 uShallow;
uniform vec3 uDeep;
uniform vec3 uSky;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform float uNight;
uniform float uShoreFade;
${gf}

void main() {
  vec3 viewDir = normalize(cameraPosition - vWorld);

  // Two scrolling noise layers for the surface normal.
  vec2 uv1 = vWorld.xz * 0.045 + vec2(uTime * 0.035, uTime * 0.02);
  vec2 uv2 = vWorld.xz * 0.085 - vec2(uTime * 0.028, uTime * 0.045);
  float n1 = vnoise(uv1);
  float n2 = vnoise(uv2);
  float n3 = vnoise(uv1 * 2.7 + 11.0);
  float ripple = (n1 + n2 + n3) / 3.0;

  vec3 normal = normalize(vec3(
    (n1 - n2) * 0.55,
    1.0,
    (n2 - n3) * 0.55 + 0.02
  ));

  float fresnel = pow(1.0 - max(dot(viewDir, normal), 0.0), 3.0);

  // Depth-ish shading: the geometry is flat, so use distance from shore via fog of ripples.
  vec3 col = mix(uShallow, uDeep, clamp(0.35 + ripple * 0.75, 0.0, 1.0));
  col = mix(col, uSky, fresnel * 0.82);

  // Specular glint.
  vec3 h = normalize(normalize(uSunDir) + viewDir);
  float spec = pow(max(dot(normal, h), 0.0), 140.0);
  col += uSunColor * spec * (1.0 - uNight * 0.85) * 1.6;

  // Wave crest lightening.
  col += vec3(0.9, 0.97, 1.0) * smoothstep(0.65, 1.0, vWave) * 0.16;

  // Moonlit sheen at night.
  col += vec3(0.35, 0.45, 0.65) * fresnel * uNight * 0.5;

  float alpha = mix(0.62, 0.94, fresnel);
  gl_FragColor = vec4(col, alpha);
}
`;function Qv(){const i=new Ii(1400,1400,160,160);i.rotateX(-Math.PI/2);const t=new Be({vertexShader:Kv,fragmentShader:Jv,transparent:!0,depthWrite:!1,side:qe,uniforms:{uTime:{value:0},uWaveHeight:{value:.55},uShallow:{value:new It(3120538)},uDeep:{value:new It(734544)},uSky:{value:new It(10338524)},uSunDir:{value:new X(.4,.8,.2)},uSunColor:{value:new It(16770736)},uNight:{value:0},uShoreFade:{value:1}}}),e=new ft(i,t);return e.position.y=Yt.world.seaLevel,e.renderOrder=1,e.name="water",e}function t_(i,t,e,n){const s=i.material.uniforms;s.uTime.value=t,s.uSunDir.value.copy(e.sunDir),s.uNight.value=e.night,n&&(s.uSky.value.copy(n.bottom),s.uSunColor.value.copy(n.sunColor)),s.uShallow.value.setHex(3120538).lerp(new It(867146),e.night),s.uDeep.value.setHex(734544).lerp(new It(266012),e.night)}const Zh=Yt.world.size/2;function La(i,t,{minH:e,maxH:n,maxSlope:s,avoid:o,minDist:r}){const a=[];let l=0;const h=t*60;for(;a.length<t&&l<h;){l++;const c=(i()*2-1)*(Zh-8),u=(i()*2-1)*(Zh-8),p=ee(c,u);p<e||p>n||1-Hs(c,u,1.1).y>s||o&&o.some(x=>Math.hypot(c-x.x,u-x.z)<x.r)||r&&a.some(x=>Math.hypot(c-x.x,u-x.z)<r)||a.push({x:c,z:u,h:p})}return a}const Qe=new Fe;function e_(){const i=[],t=new qt(.16,.3,2.3,7);t.translate(0,1.15,0),i.push(t);for(const[s,o,r]of[[1,0,.7],[-.6,.8,.6],[-.5,-.8,.5]]){const a=new qt(.06,.09,1.5,5);a.translate(0,.75,0),a.rotateZ(r*s),a.rotateY(o),a.translate(0,1.9,0),i.push(a)}const e=gi(334463),n=46;for(let s=0;s<n;s++){const r=1-(s+.5)/n*2,a=Math.sqrt(Math.max(0,1-r*r)),l=s*2.399963,h=1.35+e()*.35,c=Math.cos(l)*a*h,u=Math.sin(l)*a*h,p=3.1+r*1.15+e()*.2,f=new Ro(.42+e()*.24,1);f.scale(1.15,.82,1.05),f.rotateY(e()*Math.PI*2),f.translate(c,p,u),i.push(f)}return n_(i)}function n_(i){let t=0;const e=i.map(a=>{const l=a.index?a.toNonIndexed():a;return t+=l.attributes.position.count,l}),n=new Float32Array(t*3),s=new Float32Array(t*3);let o=0;for(const a of e)n.set(a.attributes.position.array,o*3),a.attributes.normal&&s.set(a.attributes.normal.array,o*3),o+=a.attributes.position.count;const r=new Ge;return r.setAttribute("position",new an(n,3)),r.setAttribute("normal",new an(s,3)),r.computeVertexNormals(),r}function i_(i=[]){const t=gi(Yt.seed^2654435769),e=new Zt;e.name="scatter";const n=La(t,620,{minH:3,maxH:24,maxSlope:.24,avoid:i,minDist:2.2}),s=new St({color:3103284,roughness:.9,metalness:0,flatShading:!0}),o={value:0};s.onBeforeCompile=m=>{m.uniforms.uWind=o,m.vertexShader=m.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      // Only the canopy moves: weight rises above the trunk.
      float sway = smoothstep(1.6, 4.6, position.y);
      float gust = sin(uWind * 1.7 + position.x * 0.35 + position.z * 0.42);
      float flutter = sin(uWind * 4.1 + position.x * 1.7 + position.z * 2.3) * 0.35;
      transformed.x += (gust * 0.13 + flutter * 0.05) * sway;
      transformed.z += (gust * 0.09 - flutter * 0.04) * sway;
      `),m.vertexShader=`uniform float uWind;
`+m.vertexShader};const r=new Cn(e_(),s,n.length);r.castShadow=!0,r.receiveShadow=!0;const a=new It;for(let m=0;m<n.length;m++){const _=n[m],v=.75+t()*.75;Qe.position.set(_.x,_.h-.1,_.z),Qe.rotation.set(0,t()*Math.PI*2,0),Qe.scale.setScalar(v),Qe.updateMatrix(),r.setMatrixAt(m,Qe.matrix);const E=t();a.setHex(3103284).lerp(new It(5012026),E),r.setColorAt(m,a)}r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),e.add(r);const l=La(t,300,{minH:1,maxH:30,maxSlope:.5,avoid:i}),h=new Xr(.9,0),c=new St({color:7827555,roughness:1,metalness:0,flatShading:!0}),u=new Cn(h,c,l.length);u.castShadow=!0,u.receiveShadow=!0;for(let m=0;m<l.length;m++){const _=l[m];Qe.position.set(_.x,_.h-.25,_.z),Qe.rotation.set(t()*3,t()*3,t()*3),Qe.scale.set(.5+t()*1.3,.4+t()*.9,.5+t()*1.3),Qe.updateMatrix(),u.setMatrixAt(m,Qe.matrix)}u.instanceMatrix.needsUpdate=!0,e.add(u);const p=La(t,2600,{minH:2.2,maxH:22,maxSlope:.3,avoid:i}),f=new ni(.09,.85,3,1,!0);f.translate(0,.42,0);const x=new St({color:7182922,roughness:1,side:qe,flatShading:!0});x.onBeforeCompile=m=>{m.uniforms.uWind=o,m.vertexShader=`uniform float uWind;
`+m.vertexShader,m.vertexShader=m.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      float tip = smoothstep(0.0, 0.85, position.y);
      float gust = sin(uWind * 2.3 + position.x * 0.9 + position.z * 1.1);
      transformed.x += gust * 0.11 * tip;
      transformed.z += cos(uWind * 1.9 + position.z * 0.8) * 0.07 * tip;
      `)};const M=new Cn(f,x,p.length*3);let g=0;for(const m of p)for(let _=0;_<3;_++){const v=(t()-.5)*.7,E=(t()-.5)*.7;Qe.position.set(m.x+v,m.h-.05,m.z+E),Qe.rotation.set((t()-.5)*.35,t()*Math.PI*2,(t()-.5)*.35),Qe.scale.setScalar(.7+t()*.9),Qe.updateMatrix(),M.setMatrixAt(g++,Qe.matrix)}M.instanceMatrix.needsUpdate=!0,e.add(M);function d(m){o.value=m}return{group:e,trees:r,rocks:u,grass:M,setWind:d,counts:{trees:n.length,rocks:l.length}}}const Ua=Yt.interaction;function za(i){return{id:i.id,kind:i.kind,x:i.x,z:i.z,y:i.y??0,radius:i.radius??1.6,prompt:i.prompt,onUse:i.onUse,object3d:null,update:null}}function s_(i,t){const e=new Zt;e.name="interactables";const n=[],s={x:18,z:-14},o=ee(s.x,s.z),r=new Zt;r.position.set(s.x,o,s.z);const a=new St({color:6971989,roughness:1,flatShading:!0});for(let F=0;F<9;F++){const G=F/9*Math.PI*2,ht=new ft(new Xr(.26,0),a);ht.position.set(Math.cos(G)*.75,.1,Math.sin(G)*.75),ht.rotation.set(F,F*2,F),ht.castShadow=!0,r.add(ht)}const l=new St({color:4008476,roughness:1});for(let F=0;F<4;F++){const G=new ft(new qt(.09,.11,1.1,5),l);G.position.set(Math.cos(F*1.6)*.16,.28,Math.sin(F*1.6)*.16),G.rotation.set(Math.PI/2.4,F*1.4,.3),G.castShadow=!0,r.add(G)}const h=new ft(new ni(.36,1.05,7),new Ne({color:16751164,transparent:!0,opacity:.92,fog:!1}));h.position.y=.85,h.visible=!1,r.add(h);const c=new ft(new ni(.2,.6,6),new Ne({color:16769162,transparent:!0,opacity:.95,fog:!1}));c.position.y=.7,c.visible=!1,r.add(c);const u=new ti(16752704,0,26,1.8);u.position.y=1.1,r.add(u),e.add(r);const p=za({id:"campfire",kind:"fire",x:s.x,z:s.z,y:o,radius:1.9,prompt:()=>i.flags.campfire?"Douse the campfire":"Light the campfire",onUse:()=>(i.flags.campfire=!i.flags.campfire,t(),i.flags.campfire?"The campfire crackles to life.":"The campfire dies down.")});p.object3d=r,p.update=F=>{const G=!!i.flags.campfire;if(h.visible=G,c.visible=G,G){const ht=.82+Math.sin(F*12.3)*.1+Math.sin(F*21.7)*.08;u.intensity=22*ht;const st=.9+Math.sin(F*9.1)*.07+Math.sin(F*17.3)*.05;h.scale.set(st,.85+Math.sin(F*7.7)*.14,st),c.scale.setScalar(.9+Math.sin(F*13.1)*.12)}else u.intensity=0},n.push(p);const f={x:-26,z:20},x=ee(f.x,f.z),M=new Zt;M.position.set(f.x,x,f.z);const g=new St({color:7031338,roughness:.85}),d=new St({color:11569724,roughness:.5,metalness:.6}),m=new ft(new Dt(1.1,.62,.8),g);m.position.y=.31,m.castShadow=!0,m.receiveShadow=!0,M.add(m);const _=new Zt;_.position.set(0,.62,-.4);const v=new ft(new Dt(1.14,.2,.84),g);v.position.set(0,.1,.4),v.castShadow=!0,_.add(v);const E=new ft(new Dt(1.16,.08,.86),d);E.position.set(0,.16,.4),_.add(E),M.add(_);const A=new ti(16765562,0,9,2);A.position.y=.7,M.add(A),e.add(M);const C=za({id:"chest",kind:"chest",x:f.x,z:f.z,y:x,radius:1.7,prompt:()=>i.flags.chest?"The chest is empty":"Open the chest",onUse:()=>i.flags.chest?"Nothing but dust.":(i.flags.chest=!0,t(),"You found the Tankard of the Drowned King.")});C.object3d=M,C.update=()=>{const F=i.flags.chest,G=F?-1.9:0;_.rotation.x+=(G-_.rotation.x)*.16,A.intensity=F?6:0},n.push(C);const P={x:8,z:34},y=ee(P.x,P.z),S=new Zt;S.position.set(P.x,y,P.z);const D=new ft(new Dt(.34,1.1,.34),a);D.position.y=.55,D.castShadow=!0,S.add(D);const k=new Zt;k.position.y=1;const Y=new ft(new qt(.06,.06,1,6),new St({color:10134445,roughness:.4,metalness:.7}));Y.position.y=.5,Y.castShadow=!0,k.add(Y);const w=new ft(new xe(.13,10,8),new St({color:13915450,roughness:.4,metalness:.3}));w.position.y=1,k.add(w),S.add(k),e.add(S);const R=za({id:"lever",kind:"lever",x:P.x,z:P.z,y,radius:1.7,prompt:()=>i.flags.lever?"Pull the lever back":"Pull the lever",onUse:()=>(i.flags.lever=!i.flags.lever,t(),i.flags.lever?"Somewhere, a beacon answers.":"The beacon falls dark.")});R.object3d=S,R.update=()=>{const F=i.flags.lever?.7:-.7;k.rotation.x+=(F-k.rotation.x)*.14},n.push(R);const z={x:62,z:-52},V=ee(z.x,z.z),I=new Zt;I.position.set(z.x,V,z.z);const N=new ft(new qt(.9,1.25,3.2,7),new St({color:6117711,roughness:1,flatShading:!0}));N.position.y=1.6,N.castShadow=!0,I.add(N);const Z=new ft(new qt(.28,.28,60,8,1,!0),new Ne({color:16767370,transparent:!0,opacity:0,fog:!1,side:qe}));Z.position.y=33,I.add(Z);const O=new ti(16764794,0,70,1.6);return O.position.y=4.5,I.add(O),e.add(I),{group:e,list:n,update(F){for(const st of n)st.update?.(F);const G=i.flags.lever,ht=G?.5:0;Z.material.opacity+=(ht-Z.material.opacity)*.1,O.intensity+=((G?40:0)-O.intensity)*.1},beaconPosition:I.position.clone()}}function o_(i,t,e){let n=null,s=-1/0;for(const o of e){const r=o.x-i.x,a=o.z-i.z,l=Math.hypot(r,a);if(l>Ua.range+o.radius)continue;const h=t.x,c=t.z,u=Math.hypot(h,c)||1,p=r/(l||1)*(h/u)+a/(l||1)*(c/u);if(p<Ua.coneDot||Math.abs(i.y-o.y)>4.5)continue;const f=p*2-l/(Ua.range+o.radius);f>s&&(s=f,n=o)}return n}const wo=[{id:"watchtower",name:"The Broken Watchtower",hint:"A stone tower stands on the northern rise.",x:-44,z:-46},{id:"tidal-arch",name:"The Tidal Arch",hint:"Something pale curves out of the western shore.",x:-86,z:12},{id:"sun-shrine",name:"The Sun Shrine",hint:"Old stones keep the sun on the eastern headland.",x:78,z:46}],r_=26;function a_(i,t){const e=new Zt;e.name="landmarks";const n=new St({color:9078135,roughness:.95,metalness:0,flatShading:!0}),s=new St({color:7301726,roughness:1,flatShading:!0}),o=[];for(const r of wo){const a=ee(r.x,r.z),l=new Zt;l.position.set(r.x,a,r.z);const h=new Zt;if(l.add(h),r.id==="watchtower"){const c=[3.2,2.6,2,1.4];let u=0;for(let f=0;f<c.length;f++){const x=3.4-f*.55,M=new ft(new qt(x,x+.25,c[f],9),f===3?s:n);M.position.y=u+c[f]/2,M.rotation.y=f*.4,M.castShadow=!0,M.receiveShadow=!0,h.add(M),u+=c[f]}const p=new ft(new qt(1.6,1.9,.9,7),s);p.position.set(.5,u+.4,.3),p.rotation.z=.35,p.castShadow=!0,h.add(p)}if(r.id==="tidal-arch"){for(const p of[-1,1]){const f=new ft(new qt(.85,1.15,5.2,8),n);f.position.set(p*3.4,2.6,0),f.castShadow=!0,f.receiveShadow=!0,h.add(f)}const c=new ft(new mi(3.4,.8,8,16,Math.PI),s);c.position.y=5.2,c.castShadow=!0,h.add(c);const u=new ft(new Di(2.6,20),new Ne({color:8382207,transparent:!0,opacity:0,side:qe,fog:!1}));u.rotation.x=-Math.PI/2,u.position.y=.15,u.name="glow",h.add(u)}if(r.id==="sun-shrine"){for(let f=0;f<8;f++){const x=f/8*Math.PI*2,M=2.6+f%3*.5,g=new ft(new Dt(.85,M,.6),n);g.position.set(Math.cos(x)*4.2,M/2,Math.sin(x)*4.2),g.rotation.y=x+Math.PI/2,g.rotation.z=(f%2?1:-1)*.06,g.castShadow=!0,h.add(g)}const c=new ft(new qt(2.2,2.6,.6,12),s);c.position.y=.3,c.receiveShadow=!0,h.add(c);const u=new ft(new xe(1.05,18,14),new Ne({color:16765034,transparent:!0,opacity:0,fog:!1}));u.position.y=2.6,u.name="sun-disc",h.add(u);const p=new ti(16762982,0,34,1.8);p.position.y=3.2,p.name="shrine-light",h.add(p)}e.add(l),o.push({def:r,root:l,marker:h,discovered:()=>!!i.found[r.id],dist:1/0})}return{group:e,entries:o,update(r,a){let l=null;for(const h of o){const c=Math.hypot(a.x-h.def.x,a.z-h.def.z);h.dist=c;const u=h.discovered(),p=h.marker.getObjectByName("glow"),f=h.marker.getObjectByName("sun-disc"),x=h.marker.getObjectByName("shrine-light");u?(p&&(p.material.opacity+=(.55-p.material.opacity)*.08),f&&(f.material.opacity+=(.9-f.material.opacity)*.08,f.position.y=2.6+Math.sin(r*1.4)*.18),x&&(x.intensity+=(18-x.intensity)*.08)):(p&&(p.material.opacity+=(0-p.material.opacity)*.08),f&&(f.material.opacity+=(0-f.material.opacity)*.08),x&&(x.intensity+=(0-x.intensity)*.08)),h.marker.rotation.y=Math.sin(r*.12+h.def.x)*.02,!u&&c<r_&&(!l||c<l.dist)&&(l=h)}return l}}}const l_=13209451,c_=4153226,h_=3488063,u_=1974566,f_=2760984,d_=["shirt","trousers","skin","hair","shoe","jacket","patch"],Nn=(i,t={})=>new St({color:i,roughness:.85,...t});function sr(i,t,e){const n=new Zt,s=new ft(new Hn(i,Math.max(.01,t-i*2),6,12),e);return s.position.y=-t/2,s.castShadow=!0,s.receiveShadow=!0,n.add(s),n}function _f(i){const t=new Zt;t.name="character";const e={shirt:c_,trousers:h_,skin:l_,hair:f_,shoe:u_},n=Nn(e.skin,{roughness:.72}),s=Nn(e.shirt,{roughness:.88}),o=Nn(e.trousers,{roughness:.9}),r=Nn(e.shoe,{roughness:.62}),a=Nn(e.hair,{roughness:.98}),l=Nn(2764083,{roughness:.7}),h=Nn(e.jacket??4863011,{roughness:.55}),c=Nn(e.patch??9206354,{roughness:.8}),u={shirt:s,trousers:o,skin:n,hair:a,shoe:r,jacket:h,patch:c},p=.82,f=.8,x=.085,M=new Zt;M.position.set(-.105,p,0),M.add(sr(x,f,o));const g=new ft(new Hn(.072,.16,4,10),r);g.rotation.x=Math.PI/2,g.position.set(0,-f+.045,.055),g.castShadow=!0,M.add(g),t.add(M);const d=new Zt;d.position.set(.105,p,0),d.add(sr(x,f,o));const m=new ft(new Hn(.072,.16,4,10),r);m.rotation.x=Math.PI/2,m.position.set(0,-f+.045,.055),m.castShadow=!0,d.add(m),t.add(d);const _=new Zt;_.position.set(0,p,0);const v=new ft(new Hn(.185,.26,6,14),s);v.scale.set(1,1,.72),v.position.y=.32,v.castShadow=!0,v.receiveShadow=!0,_.add(v);for(const U of[-1,1]){const $=new ft(new xe(.115,12,10),h);$.position.set(U*.215,.52,0),$.scale.set(1,.86,1),_.add($)}const E=new ft(new Hn(.198,.27,6,14,!1),h);E.scale.set(1,1,.74),E.position.y=.33,E.castShadow=!0,E.receiveShadow=!0,_.add(E);const A=new ft(new Dt(.09,.34,.02),s);A.position.set(0,.4,.152),_.add(A);const C=new ft(new Di(.075,10),c);C.position.set(0,.44,-.156),C.rotation.y=Math.PI,_.add(C);const P=new ft(new qt(.176,.176,.075,14),l);P.position.y=.02,P.scale.set(1,1,.76),_.add(P),t.add(_);const y=p+.62,S=.62,D=.068,k=new Zt;k.position.set(-.265,y,0),k.add(sr(D,S,s));const Y=new ft(new xe(.072,10,8),n);Y.position.y=-S-.055,Y.castShadow=!0,k.add(Y),t.add(k);const w=new Zt;w.position.set(.265,y,0),w.add(sr(D,S,s));const R=new ft(new xe(.072,10,8),n);R.position.y=-S-.055,R.castShadow=!0,w.add(R),t.add(w);const z=new Zt;z.position.set(0,y+.1,0);const V=new ft(new qt(.055,.06,.1,10),n);V.position.y=.02,V.castShadow=!0,z.add(V);const I=new ft(new xe(.145,20,16),n);I.scale.set(.94,1.06,.98),I.position.y=.21,I.castShadow=!0,I.receiveShadow=!0,z.add(I);const N=new ft(new xe(.152,20,16,0,Math.PI*2,0,Math.PI*.62),a);N.position.set(0,.235,-.012),N.castShadow=!0,z.add(N);const Z=new ft(new xe(.145,16,12,0,Math.PI*2,0,Math.PI*.34),a);Z.scale.set(.92,.9,.5),Z.position.set(0,.29,.075),z.add(Z);for(const U of[-.14,.14]){const $=new ft(new xe(.032,8,8),n);$.position.set(U,.21,0),$.scale.set(.6,1,.8),z.add($)}const O=Nn(1316378,{roughness:.25});for(const U of[-.055,.055]){const $=new ft(new xe(.021,10,8),O);$.position.set(U,.245,.125),z.add($)}const F=Nn(e.hair,{roughness:.95}),G=new ft(new Dt(.155,.018,.03),F);G.position.set(0,.283,.132),z.add(G);const ht=new ft(new ni(.026,.07,8),n);ht.rotation.x=Math.PI/2,ht.position.set(0,.225,.145),z.add(ht);const st=new ft(new Dt(.062,.014,.02),Nn(9067090,{roughness:.9}));st.position.set(0,.17,.135),z.add(st);const b=new ft(new qt(.085,.1,.05,12),s);b.position.set(0,y-.06,0),b.scale.set(1,1,.8),t.add(b);for(const U of[M,d]){const $=new ft(new qt(x*1.06,x*1.02,.06,10),o);$.position.y=-f+.1,U.add($)}t.add(z);let H=0,j=0,J=0;function tt(U,$,it){J+=U;const ot=it&&$>.4,ct=ot?Math.min(1,$/5.2):0;j+=(ct-j)*Math.min(1,U*8),ot?H+=U*(5+$*1.5):H+=U*.6;const xt=.72*j,gt=Math.sin(H);M.rotation.x=gt*xt,d.rotation.x=-gt*xt,k.rotation.x=-gt*xt*.85,w.rotation.x=gt*xt*.85,k.rotation.z=.1,w.rotation.z=-.1,k.rotation.x+=.05,w.rotation.x+=.05,M.rotation.x=Math.min(M.rotation.x,.62*j),d.rotation.x=Math.min(d.rotation.x,.62*j),_.position.y=p+Math.sin(J*1.6)*.008*(1-j),z.position.y=y+.1+Math.sin(J*1.6)*.006*(1-j),_.rotation.y=gt*.05*j}function ut(){H=0,j=0,M.rotation.x=0,d.rotation.x=0,k.rotation.x=.05,w.rotation.x=.05}ut();function mt(U){if(U)for(const $ of d_)U[$]!==void 0&&u[$]&&u[$].color.set(U[$])}return{root:t,parts:{torso:_,head:z,leftHip:M,rightHip:d,leftShoulder:k,rightShoulder:w},animate:tt,reset:ut,setOutfit:mt,height:1.78}}function ei(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),o={},r={},a=i[0].morphTargetsRelative,l=new Ge;let h=0;for(let c=0;c<i.length;++c){const u=i[c];let p=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.attributes[f]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,f,c),h+=f}}if(e){let c=0;const u=[];for(let p=0;p<i.length;++p){const f=i[p].index;for(let x=0;x<f.count;++x)u.push(f.getX(x)+c);c+=i[p].attributes.position.count}l.setIndex(u)}for(const c in o){const u=$h(o[c]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,u)}for(const c in r){const u=r[c][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let p=0;p<u;++p){const f=[];for(let M=0;M<r[c].length;++M)f.push(r[c][M][p]);const x=$h(f);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(x)}}return l}function $h(i){let t,e,n,s=-1,o=0;for(let h=0;h<i.length;++h){const c=i[h];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=c.normalized),n!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=c.gpuType),s!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=c.count*e}const r=new t(o),a=new an(r,e,n);let l=0;for(let h=0;h<i.length;++h){const c=i[h];if(c.isInterleavedBufferAttribute){const u=l/e;for(let p=0,f=c.count;p<f;p++)for(let x=0;x<e;x++){const M=c.getComponent(p,x);a.setComponent(p+u,x,M)}}else r.set(c.array,l);l+=c.count*e}return s!==void 0&&(a.gpuType=s),a}class Ei{constructor(){this.groups=new Map}add(t,e,n,s=null,o={}){const r=`${t.uuid}:${o.castShadow?1:0}${o.receiveShadow?1:0}`;let a=this.groups.get(r);a||(a={material:t,parts:[],flags:o},this.groups.set(r,a));const h=(e.index?e.toNonIndexed():e).clone();return s&&(s.isEuler?h.applyQuaternion(new Pi().setFromEuler(s)):s.isQuaternion&&h.applyQuaternion(s)),n&&h.translate(n.x,n.y,n.z),a.parts.push(h),h}build(t){const e=[];for(const{material:n,parts:s,flags:o}of this.groups.values()){if(!s.length)continue;const r=p_(s),a=s.map(c=>{if(r.position&&r.normal&&r.uv)return c;const u=new Ge;for(const p of r)u.setAttribute(p,c.getAttribute(p));return u}),l=ei(a,!1);for(const c of s)c.dispose();for(const c of a)s.includes(c)||c.dispose();if(!l)continue;const h=new ft(l,n);h.castShadow=!!o.castShadow,h.receiveShadow=!!o.receiveShadow,t.add(h),e.push(h)}return this.groups.clear(),e}}function p_(i){const t=["position","normal"];return i.every(e=>e.getAttribute("uv"))&&t.push("uv"),i.every(e=>e.getAttribute("color"))&&t.push("color"),t}function Mf(i,t,e={}){const n=ei(i,!1);for(const o of i)o.dispose();if(!n)return null;const s=new ft(n,t);return s.castShadow=!!e.castShadow,s.receiveShadow=!!e.receiveShadow,s}const Q={cx:$e.x,cz:$e.z,blocks:2,blockSize:26,roadWidth:8,sidewalk:2.2,groundLevel:$e.height};{const t=Math.min($e.halfX,$e.halfZ)*2-4,e=Q.blocks+1,n=Math.floor((t-Q.blocks*20)/e);Q.roadWidth=Math.max(5,Math.min(Q.roadWidth,n)),Q.blockSize=Math.floor((t-e*Q.roadWidth)/Q.blocks)}const _n=Q.blocks*Q.blockSize+(Q.blocks+1)*Q.roadWidth,we=_n/2;function Vl(i,t){return{x:Q.cx+i*(Q.blockSize+Q.roadWidth)-we+Q.roadWidth/2,z:Q.cz+t*(Q.blockSize+Q.roadWidth)-we+Q.roadWidth/2}}const m_=.22;function Re(i,t,e){const n=e(i,t);return g_(i,t)?Math.max(n,Q.groundLevel+m_):n}function g_(i,t){const e=Yr();for(const n of e.blocks){const s=Q.cx+n.start,o=Q.cx+n.end,r=Q.cz+n.start,a=Q.cz+n.end;if(i>=s&&i<=o&&t>=r&&t<=a)return!0}return!1}function Yr(){const i=[];for(let e=0;e<=Q.blocks;e++)i.push(-we+Q.roadWidth/2+e*(Q.blockSize+Q.roadWidth));const t=[];for(let e=0;e<Q.blocks;e++){const n=-we+Q.roadWidth+e*(Q.blockSize+Q.roadWidth);t.push({start:n,end:n+Q.blockSize})}return{cx:Q.cx,cz:Q.cz,lines:i,blocks:t,roadWidth:Q.roadWidth,sidewalk:Q.sidewalk,half:we,outer:_n,baseY:Q.groundLevel}}function x_(){const i=gi(Yt.seed^1374496523),t=new Zt;t.name="town";const e=[],n=[],s=Q.groundLevel,o=new Dt(_n+12,3.2,_n+12),r=new St({color:4868680,roughness:1,metalness:0}),a=new ft(o,r);a.position.set(Q.cx,s-1.6,Q.cz),a.receiveShadow=!0,t.add(a);const l=[];for(let W=0;W<=Q.blocks;W++){const K=-we+Q.roadWidth/2+W*(Q.blockSize+Q.roadWidth);l.push({x:Q.cx,z:Q.cz+K,halfX:_n/2,halfZ:Q.roadWidth/2+1.4}),l.push({x:Q.cx+K,z:Q.cz,halfX:Q.roadWidth/2+1.4,halfZ:_n/2})}const h=vf(),c=(W,K)=>{const at=yr(h.asphalt,Math.max(1,W/4),Math.max(1,K/4));return new St({map:at.map,bumpMap:at.bump,bumpScale:.35,roughnessMap:at.rough,roughness:1,envMapIntensity:1.35,metalness:0,color:16777215})},u=new St({color:15130820,roughness:.72,metalness:0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),p=new St({color:14472888,roughness:.74,metalness:0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),f=new St({color:15789276,roughness:.7,metalness:0,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),x=yr(h.paving,Q.blockSize/4,Q.blockSize/4),M=new St({map:x.map,bumpMap:x.bump,bumpScale:.5,roughness:.78,envMapIntensity:.8,metalness:0}),g=[],d=[],m=new Ei;for(let W=0;W<=Q.blocks;W++){const K=-we+Q.roadWidth/2+W*(Q.blockSize+Q.roadWidth),at=new ft(new Dt(_n,.12,Q.roadWidth),c(_n,Q.roadWidth));at.position.set(Q.cx,s+.06,Q.cz+K),at.receiveShadow=!0,t.add(at);const lt=new ft(new Dt(Q.roadWidth,.12,_n),c(Q.roadWidth,_n));lt.position.set(Q.cx+K,s+.06,Q.cz),lt.receiveShadow=!0,t.add(lt),jh(m,{axis:"x",offset:K,baseY:s,lineMat:u,edgeMat:p}),jh(m,{axis:"z",offset:K,baseY:s,lineMat:u,edgeMat:p})}const _=new St({color:11841702,roughness:.8}),v=.22,E=s+.1;for(let W=0;W<=Q.blocks;W++){const K=-we+Q.roadWidth/2+W*(Q.blockSize+Q.roadWidth);for(const at of[-1,1])m.add(_,new Dt(_n,.2,v),{x:Q.cx,y:E,z:Q.cz+K+at*(Q.roadWidth/2)}),m.add(_,new Dt(v,.2,_n),{x:Q.cx+K+at*(Q.roadWidth/2),y:E,z:Q.cz})}const A=new St({color:3816769,roughness:.62,metalness:.55,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),C=new St({color:2763567,roughness:.86,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),P=new qt(.42,.42,.045,12);for(let W=0;W<=Q.blocks;W++){const K=-we+Q.roadWidth/2+W*(Q.blockSize+Q.roadWidth);for(let at=0;at<Q.blocks;at++){const lt=-we+Q.roadWidth+(at+.5)*(Q.blockSize+Q.roadWidth);for(const Rt of["x","z"]){if(i()>.6)continue;const wt=Rt==="x"?Q.cx+lt:Q.cx+K+(i()<.5?-1.6:1.6),Ut=Rt==="x"?Q.cz+K+(i()<.5?-1.6:1.6):Q.cz+lt;m.add(A,P,{x:wt,y:s+.15,z:Ut})}}}for(let W=0;W<18;W++){const K=i()<.5,at=Math.floor(i()*(Q.blocks+1)),lt=-we+Q.roadWidth/2+at*(Q.blockSize+Q.roadWidth),Rt=(i()*2-1)*(_n/2-6),wt=new Dt(K?1.2+i()*2.4:.8+i()*1.6,.03,K?.8+i()*1.6:1.2+i()*2.4),Ut={x:K?Q.cx+Rt:Q.cx+lt+(i()-.5)*(Q.roadWidth-2.4),y:s+.145,z:K?Q.cz+lt+(i()-.5)*(Q.roadWidth-2.4):Q.cz+Rt};m.add(C,wt,Ut,new Ce(0,(i()-.5)*.25,0))}for(let W=0;W<=Q.blocks;W++){const K=-we+Q.roadWidth/2+W*(Q.blockSize+Q.roadWidth);for(let at=0;at<=Q.blocks;at++){const lt=-we+Q.roadWidth/2+at*(Q.blockSize+Q.roadWidth);for(const Rt of[-1,1]){const wt=Q.cz+lt+Rt*(Q.roadWidth/2+2);Kh(m,{axis:"x",x:Q.cx+K,z:wt,baseY:s,zebraMat:f,crossings:g,crosswalkStripes:d})}for(const Rt of[-1,1]){const wt=Q.cx+K+Rt*(Q.roadWidth/2+2);Kh(m,{axis:"z",x:wt,z:Q.cz+lt,baseY:s,zebraMat:f,crossings:g,crosswalkStripes:d})}}}m.build(t);const y=[{entry:h.brickA,tint:16777215,tile:1.9},{entry:h.brickB,tint:15918808,tile:1.9},{entry:h.plasterA,tint:15788248,tile:2.6},{entry:h.plasterB,tint:14870250,tile:2.6}],S=[{entry:h.roof,tint:16777215},{entry:h.roof,tint:14198920},{entry:h.roof,tint:10135736}],D=new So({color:1450542,roughness:.06,metalness:0,transparent:!0,opacity:.72,envMapIntensity:1.7,clearcoat:1,clearcoatRoughness:.03,emissive:858662,emissiveIntensity:.45}),k=new So({color:2760984,roughness:.08,metalness:0,transparent:!0,opacity:.85,envMapIntensity:1.3,clearcoat:1,clearcoatRoughness:.03,emissive:16764805,emissiveIntensity:0}),Y=new St({color:3024931,roughness:.7,metalness:.2}),w=new St({color:5913380,roughness:.8}),R=new St({color:15262420,roughness:.85}),z=new St({color:9406845,roughness:.95}),V=new St({color:2830132,roughness:.55,metalness:.55}),I=new St({color:1909288,roughness:.6,metalness:.3,emissive:16765578,emissiveIntensity:0}),N=new St({color:12172480,roughness:.7,metalness:.35}),Z=new St({color:4869973,roughness:.8}),O=new St({color:9077621,roughness:.9,metalness:.1}),F=new St({color:5922660,roughness:.8,metalness:.3}),G=[8338228,3102024,3820915,9071151,6044254].map(W=>new St({color:W,roughness:.85,side:qe})),ht=new Ei,st=Q.blocks,b=Q.blocks;for(let W=0;W<b;W++)for(let K=0;K<st;K++){const at={x:Q.cx-we+Q.roadWidth/2+(K+.5)*(Q.blockSize+Q.roadWidth),z:Q.cz-we+Q.roadWidth/2+(W+.5)*(Q.blockSize+Q.roadWidth)},lt=new ft(new Dt(Q.blockSize,.22,Q.blockSize),M);if(lt.position.set(at.x,s+.11,at.z),lt.receiveShadow=!0,t.add(lt),K===1&&W===1){__(t,at.x,at.z,s,e);continue}const wt=Q.blockSize-Q.sidewalk*2,Ut=2,kt=2,Tt=wt/Ut,zt=wt/kt;for(let $t=0;$t<kt;$t++)for(let Gt=0;Gt<Ut;Gt++){const Ct=at.x-wt/2+Tt*(Gt+.5),Wt=at.z-wt/2+zt*($t+.5);if(i()<.12)continue;const Mt=Tt*(.62+i()*.3),bt=zt*(.62+i()*.3),Ot=1+Math.floor(i()*4),Et=2.9,vt=Ot*Et,Vt=y[Math.floor(i()*y.length)],ne=S[Math.floor(i()*S.length)],ve=Ee=>{const Pe=Ov(Vt.entry,Ee,vt,Vt.tile);return new St({map:Pe.map,bumpMap:Pe.bump,bumpScale:.6,color:Vt.tint,roughness:.94,metalness:0})},ue=ve(bt),ln=ve(Mt),bn=[ue,ue,ln,ln,ln,ln],Li=new ft(new Dt(Mt,vt,bt),bn);Li.position.set(Ct,s+.22+vt/2,Wt),Li.castShadow=!0,Li.receiveShadow=!0,t.add(Li);const Wn=yr(ne.entry,(Mt+.5)/2.5,(bt+.5)/2.5),qs=new St({map:Wn.map,bumpMap:Wn.bump,bumpScale:.8,color:ne.tint,roughness:.92,metalness:.05}),is=new ft(new Dt(Mt+.5,.4,bt+.5),qs);is.position.set(Ct,s+.22+vt+.2,Wt),is.castShadow=!0,t.add(is);const Ys=Mt*.42,si=1.15,In=.09,Ui=(Ee,Pe,De,L,nt)=>{const dt=i()<.42?k:D;ht.add(dt,new Dt(nt?L:.05,si,nt?.05:L),{x:Ee,y:Pe,z:De});const pt=nt?L+In*2:.08,rt=nt?.08:L+In*2;for(const Lt of[-1,1])ht.add(Y,new Dt(pt,In,rt),{x:Ee,y:Pe+Lt*(si/2+In/2),z:De});const Pt={castShadow:!0};for(const Lt of[-1,1])ht.add(Y,new Dt(nt?In:.08,si,nt?.08:In),{x:Ee+(nt?Lt*(L/2+In/2):0),y:Pe,z:De+(nt?0:Lt*(L/2+In/2))},null,Pt);ht.add(Y,new Dt(nt?.05:.06,si,nt?.06:.05),{x:Ee,y:Pe,z:De})};for(let Ee=0;Ee<Ot;Ee++){const Pe=s+.22+Et*Ee+1.55;for(const De of[-1,1])Ui(Ct+De*Mt/2+De*.045,Pe,Wt,Ys,!1);for(const De of[-1,1])Ui(Ct,Pe,Wt+De*bt/2+De*.045,Ys,!0)}const cn=i()<.5?-1:1,pn=new ft(new Dt(1.05,2.1,.08),w);pn.position.set(Ct+(i()-.5)*Mt*.3,s+.22+1.1,Wt+cn*bt/2+cn*.04),t.add(pn);const Zs=new ft(new Dt(1.6,.18,.7),M);Zs.position.set(pn.position.x,s+.22+.06,pn.position.z+cn*.5),Zs.receiveShadow=!0,t.add(Zs);const xi={castShadow:!0},jr={receiveShadow:!0};if(ht.add(R,new Dt(Mt+.34,.3,bt+.34),{x:Ct,y:s+.22+vt-.14,z:Wt},null,xi),ht.add(z,new Dt(Mt+.12,.55,bt+.12),{x:Ct,y:s+.22+.27,z:Wt},null,jr),Ot>=2&&ht.add(R,new Dt(Mt+.16,.14,bt+.16),{x:Ct,y:s+.22+Et,z:Wt}),Ot<=2&&bt>3.4){const Ee=G[Math.floor(i()*G.length)],Pe=Math.min(Mt*.55,3.2),De={x:pn.position.x,y:s+.22+2.55,z:pn.position.z+cn*.62};ht.add(Ee,new Dt(Pe,.08,1.15),De,new Ce(cn>0?-.22:.22,0,0),xi),ht.add(Ee,new Dt(Pe,.22,.05),{x:De.x,y:De.y-.12,z:De.z+cn*.55})}if(Ot<=2&&Mt>3.2&&ht.add(I,new Dt(Math.min(Mt*.5,2.6),.42,.07),{x:pn.position.x,y:s+.22+2.95,z:pn.position.z+cn*.11}),Ot>=2){const Ee=Math.min(Mt*.42,2.6);for(const Pe of[-1,1]){if(i()<.45)continue;const De=Ct+Pe*Mt/2+Pe*.05,L=s+.22+Et+.16;ht.add(R,new Dt(.9,.12,Ee),{x:De+Pe*.42,y:L,z:Wt},null,xi),ht.add(V,new Dt(.06,.72,Ee),{x:De+Pe*.85,y:L+.42,z:Wt})}}if(i()<.55&&vt>4){const Ee=Ct+(i()-.5)*Mt*.6,Pe=Wt+cn*bt/2+cn*.2,De=s+.22+Et*1.15;ht.add(N,new Dt(.62,.44,.34),{x:Ee,y:De,z:Pe},null,xi),ht.add(Z,new qt(.16,.16,.03,10),{x:Ee,y:De,z:Pe+cn*.18},new Ce(Math.PI/2,0,0))}if(i()<.6){const Ee={x:Ct+(i()-.5)*(Mt-2.2),y:s+.22+vt+.85,z:Wt+(i()-.5)*(bt-2.2)};ht.add(O,new qt(.55,.55,1.1,12),Ee,null,xi),ht.add(O,new ni(.62,.3,12),{x:Ee.x,y:Ee.y+.68,z:Ee.z})}i()<.4&&ht.add(F,new qt(.12,.14,1.2,8),{x:Ct+(i()-.5)*(Mt-1.6),y:s+.22+vt+.9,z:Wt+(i()-.5)*(bt-1.6)},null,xi),e.push({x:Ct,z:Wt,halfX:Mt/2,halfZ:bt/2}),n.push({x:pn.position.x,z:pn.position.z,side:cn,building:{w:Mt,d:bt,h:vt}})}}ht.build(t);const H=new St({color:2830131,roughness:.7,metalness:.5}),j=new Ne({color:16770728,fog:!0}),J=new St({color:16770728,emissive:16766610,emissiveIntensity:1.4,roughness:.4}),tt=[],ut=new Ei;for(let W=0;W<=b;W++)for(let K=0;K<=st;K++){const at={x:Q.cx-we+K*(Q.blockSize+Q.roadWidth),z:Q.cz-we+W*(Q.blockSize+Q.roadWidth)};ut.add(H,new qt(.09,.12,4.4,6),{x:at.x,y:s+2.2,z:at.z},null,{castShadow:!0}),ut.add(j,new xe(.26,8,6),{x:at.x,y:s+4.5,z:at.z}),tt.push({x:at.x,y:s+4.4,z:at.z,radius:22}),e.push({x:at.x,z:at.z,halfX:.22,halfZ:.22})}for(let W=0;W<b;W++)for(let K=0;K<st;K++){const at={x:Q.cx-we+Q.roadWidth+K*(Q.blockSize+Q.roadWidth),z:Q.cz-we+Q.roadWidth+W*(Q.blockSize+Q.roadWidth)},lt=Q.blockSize/2;for(const Rt of[{x:at.x+lt,z:at.z+.7},{x:at.x+lt,z:at.z+Q.blockSize-.7},{x:at.x+.7,z:at.z+lt},{x:at.x+Q.blockSize-.7,z:at.z+lt}]){if(kn(Rt.x,Rt.z,.5,e))continue;const wt=s+.11;ut.add(H,new qt(.08,.11,3.9,6),{x:Rt.x,y:wt+1.95,z:Rt.z},null,{castShadow:!0}),ut.add(J,new xe(.22,8,6),{x:Rt.x,y:wt+4,z:Rt.z}),tt.push({x:Rt.x,y:s+3.9,z:Rt.z,radius:18}),e.push({x:Rt.x,z:Rt.z,halfX:.2,halfZ:.2})}}ut.build(t);for(let W=0;W<b;W++)for(let K=0;K<st;K++){if(K===1&&W===1)continue;const at={x:Q.cx-we+Q.roadWidth/2+(K+.5)*(Q.blockSize+Q.roadWidth),z:Q.cz-we+Q.roadWidth/2+(W+.5)*(Q.blockSize+Q.roadWidth)},lt=at.x+(i()<.5?-1:1)*(Q.blockSize/2-1),Rt=at.z+(i()<.5?-1:1)*(Q.blockSize/2-1);M_(t,lt,s,Rt,i,e)}const mt=new St({color:3817285,roughness:.55,metalness:.6}),U=new St({color:10133670,roughness:.6,metalness:.35}),$=new St({color:11810604,roughness:.55,metalness:.3}),it=new St({color:3108784,roughness:.5,metalness:.2}),ot=new St({color:1316635,roughness:.4,metalness:.2}),ct=new Ei,xt={castShadow:!0},gt=(W,K)=>{kn(W,K,.6,e)||(ct.add(mt,new qt(.28,.24,.8,8),{x:W,y:s+.62,z:K},null,xt),ct.add(U,new qt(.32,.3,.1,8),{x:W,y:s+1.06,z:K}),e.push({x:W,z:K,halfX:.3,halfZ:.3}))},_t=(W,K)=>{kn(W,K,.5,e)||(ct.add($,new qt(.14,.17,.62,8),{x:W,y:s+.42,z:K},null,xt),ct.add($,new xe(.16,8,6),{x:W,y:s+.76,z:K},null,xt),e.push({x:W,z:K,halfX:.24,halfZ:.24}))},Bt=(W,K,at)=>{kn(W,K,.4,e)||(ct.add(U,new qt(.05,.06,2.1,6),{x:W,y:s+1.16,z:K},null,xt),ct.add(it,new Dt(.62,.62,.04),{x:W,y:s+2.28,z:K},new Ce(0,at,Math.PI/4)),e.push({x:W,z:K,halfX:.16,halfZ:.16}))},Ft=new St({color:1707018,emissive:16726560,emissiveIntensity:.9,roughness:.4}),B=(W,K,at)=>{kn(W,K,.5,e)||(ct.add(mt,new qt(.07,.09,3.2,6),{x:W,y:s+1.71,z:K},null,xt),ct.add(ot,new Dt(.3,.86,.22),{x:W,y:s+3.5,z:K},new Ce(0,at,0)),ct.add(Ft,new Di(.09,8),{x:W+Math.sin(at)*.12,y:s+3.5,z:K+Math.cos(at)*.12},new Ce(0,at,0)),e.push({x:W,z:K,halfX:.18,halfZ:.18}))};for(let W=0;W<b;W++)for(let K=0;K<st;K++){const at={x:Q.cx-we+Q.roadWidth/2+(K+.5)*(Q.blockSize+Q.roadWidth),z:Q.cz-we+Q.roadWidth/2+(W+.5)*(Q.blockSize+Q.roadWidth)},lt=Q.blockSize/2-.9,Rt=[{x:at.x-lt,z:at.z-lt},{x:at.x+lt,z:at.z-lt},{x:at.x+lt,z:at.z+lt},{x:at.x-lt,z:at.z+lt}],wt=Rt[Math.floor(i()*4)];i()<.5?gt(wt.x,wt.z):_t(wt.x,wt.z);const Ut=Rt[Math.floor(i()*4)];Bt(Ut.x,Ut.z,Math.round(i()*4)*(Math.PI/2))}for(const W of[-1,1])for(const K of[-1,1])B(Q.cx+W*(Q.roadWidth/2+.7),Q.cz+K*(Q.roadWidth/2+.7),Math.atan2(-W,-K));ct.build(t);const T={group:t,colliders:e,doors:n,streetRects:l,baseY:s,spawn:w_(e)};return T.parkedCarSpots=S_(t,e,s),T.crossings=g,T.crosswalkStripes=d,T.buildings=e.filter(W=>W.halfX>=2.5&&W.halfZ>=2.5),T.streetLights=tt,T.lampGlowMat=J,T.windowLitMat=k,T.signMat=I,T.lampPool=v_(t,tt),T}function v_(i,t,e=10){const n=[];for(let l=0;l<e;l++){const h=new ti(16766610,0,22,2);h.position.set(0,-50,0),i.add(h),n.push(h)}let s=null,o=e;function r(l){o=Math.max(0,Math.min(e,Math.floor(l)));for(let h=o;h<n.length;h++)n[h].intensity=0;s=null}function a(l,h){if(h<=.001||o===0){for(const c of n)c.intensity=0;s=null;return}(!s||Math.hypot(l.x-s.x,l.z-s.z)>1.5)&&(s={x:l.x,z:l.z},t.sort((c,u)=>Math.hypot(c.x-l.x,c.z-l.z)-Math.hypot(u.x-l.x,u.z-l.z)));for(let c=0;c<o;c++){const u=t[c],p=n[c];if(!u){p.intensity=0;continue}p.position.set(u.x,u.y,u.z),p.distance=u.radius,p.intensity=2.6*h}for(let c=o;c<n.length;c++)n[c].intensity=0}return{lights:n,update:a,setMaxLights:r}}function __(i,t,e,n,s,o){const r=new St({color:10263186,roughness:1}),a=new ft(new qt(4.4,4.8,.4,16),r);a.position.set(t,n+.42,e),a.receiveShadow=!0,i.add(a);const l=new ft(new qt(3.4,3.6,.7,18),new St({color:8223346,roughness:1}));l.position.set(t,n+.9,e),l.castShadow=!0,i.add(l);const h=new ft(new qt(3.1,3.1,.12,18),new St({color:3047336,roughness:.2,metalness:.4,transparent:!0,opacity:.85}));h.position.set(t,n+1.24,e),i.add(h);const c=new ft(new qt(.42,.55,2.2,10),r);c.position.set(t,n+2.1,e),c.castShadow=!0,i.add(c);const u=new ft(new qt(.95,.5,.45,12),r);u.position.set(t,n+3.25,e),u.castShadow=!0,i.add(u),s.push({x:t,z:e,halfX:3.7,halfZ:3.7});const p=new St({color:6965806,roughness:.9}),f=[];for(let M=0;M<4;M++){const g=M/4*Math.PI*2+.6,d=t+Math.cos(g)*9,m=e+Math.sin(g)*9,_=new Dt(1.8,.16,.6);_.rotateY(-g),_.translate(d,n+.72,m),f.push(_);for(const v of[-.55,.55]){const E=new Dt(.16,.62,.5);E.rotateY(-g),E.translate(d+Math.cos(g)*v,n+.42,m+Math.sin(g)*v),f.push(E)}s.push({x:d,z:m,halfX:1,halfZ:.5})}const x=Mf(f,p,{castShadow:!0});x&&i.add(x)}function M_(i,t,e,n,s,o){const{trunkMat:r,leafMat:a}=y_(),l=new ft(new qt(.16,.22,2.4,6),r);l.position.set(t,e+1.42,n),l.castShadow=!0,i.add(l);const h=s()*Math.PI,c=[];for(let p=0;p<9;p++){const f=p/9*Math.PI*2+s()*.6,x=p===0?0:.6+s()*.5,M=new Ro(.55+s()*.3,1);M.scale(1.1,.86,1.05),M.rotateY(s()*Math.PI*2),M.rotateY(h),M.translate(t+Math.cos(f+h)*x,e+3.3+(p===0?.5:(s()-.5)*.9),n+Math.sin(f+h)*x),c.push(M)}const u=Mf(c,a,{castShadow:!0});u&&i.add(u),o.push({x:t,z:n,halfX:.35,halfZ:.35})}let Na=null;function y_(){return Na||(Na={trunkMat:new St({color:4864038,roughness:1}),leafMat:new St({color:4157242,roughness:.95,flatShading:!0})}),Na}function jh(i,{axis:t,offset:e,baseY:n,lineMat:s,edgeMat:o}){const r=t==="x",a=n+.128;for(let l=-we+2;l<we;l+=6)i.add(s,new Dt(r?2.6:.2,.02,r?.2:2.6),{x:r?Q.cx+l:Q.cx+e,y:a,z:r?Q.cz+e:Q.cz+l});for(const l of[-1,1])for(let h=-we+6;h<we-6;h+=24){const c=e+l*(Q.roadWidth/2-.55);i.add(o,new Dt(r?14:.12,.02,r?.12:14),{x:r?Q.cx+h+7:Q.cx+c,y:a,z:r?Q.cz+c:Q.cz+h+7})}}function Kh(i,{axis:t,x:e,z:n,baseY:s,zebraMat:o,crossings:r,crosswalkStripes:a}){const h=Q.roadWidth-.7,c=h/5,u=s+.148;for(let p=0;p<5;p++){const f=-h/2+c*(p+.5),x={x:t==="x"?e:e+f,y:u,z:t==="x"?n+f:n};i.add(o,new Dt(t==="x"?.42:2.6,.02,t==="x"?2.6:.42),x),a.push({x:x.x,z:x.z})}r.push({x:e,z:n,axis:t,halfLength:1.4,halfWidth:h/2})}function S_(i,t,e){const n=[],s=Q.roadWidth/2,o=[9190191,3104140,4160079,11569710,6965894,10134187];for(let r=0;r<Q.blocks;r++)for(let a=0;a<=Q.blocks;a++){const l=Vl(a,r),h=(a+r)%2===0?-1:1;n.push({x:l.x+h*(s-1.15),z:l.z+(r-.5)*5,yaw:h>0?-Math.PI/2:Math.PI/2,colour:o[(a*3+r)%o.length]})}for(let r=0;r<Q.blocks;r++){const a=Vl(r,0);n.push({x:a.x-s+1.15,z:a.z-7,yaw:Math.PI,colour:o[o.length-1-r]}),n.push({x:a.x+s-1.15,z:a.z+7,yaw:0,colour:o[(r+o.length-2)%o.length]})}return n.filter(r=>!kn(r.x,r.z,1.6,t)).map(r=>({...r,y:e+.12}))}function kn(i,t,e,n){for(const s of n)if(i+e>s.x-s.halfX&&i-e<s.x+s.halfX&&t+e>s.z-s.halfZ&&t-e<s.z+s.halfZ)return!0;return!1}function w_(i=[]){const t=Vl(1,1);let e=0,n=-1;for(const s of[0,Math.PI/2,Math.PI,-Math.PI/2]){let o=0;for(let r=3;r<=24;r+=3){const a=t.x-Math.sin(s)*r,l=t.z-Math.cos(s)*r;kn(a,l,.8,i)||o++}o>n&&(n=o,e=s)}return{x:t.x,z:t.z,yaw:e}}const Ue=Yt.player,or=Yt.world.size/2;let Dc=[];function b_(i){Dc=i||[]}function E_(i,t,e=Ue.radius){let n=i,s=t;for(let o=0;o<2;o+=1){let r=!1;for(const a of Dc){const l=a.x-a.halfX-e,h=a.x+a.halfX+e,c=a.z-a.halfZ-e,u=a.z+a.halfZ+e;if(n<=l||n>=h||s<=c||s>=u)continue;const p=n-l,f=h-n,x=s-c,M=u-s,g=Math.min(p,f,x,M);g===p?n=l:g===f?n=h:g===x?s=c:s=u,r=!0}if(!r)break}return{x:n,z:s}}function T_(i){const t={pos:new X(0,0,0),vel:new X,yaw:0,pitch:0,mode:"walk",view:"third",onGround:!1,lastGrounded:0,bob:0,speed:0},e=new Set,n=new X,s=new X,o=new X,r=new X,a=new X;new X;let l=Ue.thirdPersonDistance;const h=_f();function c(){const w=Ue.spawn.x,R=Ue.spawn.z;t.pos.set(w,Re(w,R,ee)+Ue.eyeHeight,R),t.vel.set(0,0,0),t.yaw=0,t.pitch=0,t.mode="walk",t.onGround=!0,h.reset()}function u(w,R){t.yaw-=w*Ue.mouseSensitivity,t.pitch-=R*Ue.mouseSensitivity;const z=Math.PI/2-.02;t.pitch=Math.max(-z,Math.min(z,t.pitch))}function p(w=new X){const R=Math.cos(t.pitch);return w.set(Math.sin(t.yaw)*R*-1,Math.sin(t.pitch),Math.cos(t.yaw)*R*-1).normalize()}function f(w=new X){return w.set(-Math.sin(t.yaw),0,-Math.cos(t.yaw)).normalize()}function x(w=new X){return w.set(Math.cos(t.yaw),0,-Math.sin(t.yaw)).normalize()}function M(){t.mode==="walk"?(t.mode="fly",t.vel.set(0,0,0),t.pos.y=Math.max(t.pos.y,Re(t.pos.x,t.pos.z,ee)+Ue.eyeHeight+2.5)):(t.mode="walk",t.vel.set(0,0,0))}function g(){return t.view=t.view==="third"?"first":"third",t.view}function d(w,R){const z=f(r),V=x(a);let I=0,N=0;(e.has("KeyW")||e.has("ArrowUp"))&&(N+=1),(e.has("KeyS")||e.has("ArrowDown"))&&(N-=1),(e.has("KeyD")||e.has("ArrowRight"))&&(I+=1),(e.has("KeyA")||e.has("ArrowLeft"))&&(I-=1);const Z=s.set(0,0,0).addScaledVector(z,N).addScaledVector(V,I);Z.lengthSq()>0&&Z.normalize();const F=e.has("ShiftLeft")||e.has("ShiftRight")?Ue.sprintSpeed:Ue.walkSpeed;Z.multiplyScalar(F);const G=1-Math.exp(-12*w);t.vel.x+=(Z.x-t.vel.x)*G,t.vel.z+=(Z.z-t.vel.z)*G;const ht=R-t.lastGrounded<Ue.coyoteTime;e.has("Space")&&ht&&t.vel.y<=0&&(t.vel.y=Ue.jumpSpeed,t.lastGrounded=-999,t.onGround=!1),t.vel.y-=Ue.gravity*w;const st=t.pos.x+t.vel.x*w,b=t.pos.z+t.vel.z*w,H=E_(st,b,Ue.radius);m(H.x,H.z,w)?(t.pos.x=H.x,t.pos.z=H.z):(t.vel.x*=.4,t.vel.z*=.4),t.pos.y+=t.vel.y*w;const j=Re(t.pos.x,t.pos.z,ee)+Ue.eyeHeight;t.pos.y<=j?(t.pos.y=j,t.vel.y<0&&(t.vel.y=0),t.onGround=!0,t.lastGrounded=R):t.onGround=!1;const J=t.onGround&&Math.abs(t.vel.x)+Math.abs(t.vel.z)>.6;t.bob=J?t.bob+w*9:t.bob*.9}function m(w,R,z){if(Math.abs(w)>or||Math.abs(R)>or||1-Hs(w,R,1).y>Ue.slopeLimit)return!1;const I=Re(w,R,ee);if(I<Yt.world.seaLevel-.8)return!1;if(t.onGround){const N=Re(t.pos.x,t.pos.z,ee),Z=I-N,O=Ue.stepHeight+Math.hypot(t.vel.x,t.vel.z)*Math.max(z,.016);if(Z>O)return!1}return!0}function _(w){const R=p(o),z=x(a),V=s.set(0,0,0);(e.has("KeyW")||e.has("ArrowUp"))&&V.add(R),(e.has("KeyS")||e.has("ArrowDown"))&&V.sub(R),(e.has("KeyD")||e.has("ArrowRight"))&&V.add(z),(e.has("KeyA")||e.has("ArrowLeft"))&&V.sub(z),e.has("Space")&&(V.y+=1),(e.has("ControlLeft")||e.has("KeyC"))&&(V.y-=1),V.lengthSq()>0&&V.normalize();const I=e.has("ShiftLeft")||e.has("ShiftRight")?Ue.flyBoost:1;V.multiplyScalar(Ue.flySpeed*I);const N=1-Math.exp(-8*w);t.vel.x+=(V.x-t.vel.x)*N,t.vel.y+=(V.y-t.vel.y)*N,t.vel.z+=(V.z-t.vel.z)*N,t.pos.x+=t.vel.x*w,t.pos.y+=t.vel.y*w,t.pos.z+=t.vel.z*w;const Z=or*1.6;t.pos.x=Math.max(-Z,Math.min(Z,t.pos.x)),t.pos.z=Math.max(-Z,Math.min(Z,t.pos.z)),t.pos.y=Math.max(Yt.world.seaLevel+1.2,Math.min(260,t.pos.y));const O=Re(t.pos.x,t.pos.z,ee)+1.1;t.pos.y<O&&(t.pos.y=O,t.vel.y<0&&(t.vel.y=0))}function v(w,R,z){z&&(t.mode==="walk"?d(w,R):_(w));const V=p(o);return t.speed=Math.hypot(t.vel.x,t.vel.z),h.root.position.set(t.pos.x,t.pos.y-Ue.eyeHeight,t.pos.z),h.root.rotation.y=t.yaw+Math.PI,h.animate(w,t.speed,t.onGround),h.root.visible=t.view==="third",t.view==="third"?E(w):(i.position.copy(t.pos),t.onGround&&t.mode==="walk"&&(i.position.y+=Math.sin(t.bob)*.055,i.position.x+=Math.cos(t.bob*.5)*.02),i.rotation.set(0,0,0),i.rotateY(t.yaw),i.rotateX(t.pitch)),V}function E(w){const R=Ue.thirdPersonDistance,z=Math.cos(t.pitch),V=Math.sin(t.pitch),I=-Math.sin(t.yaw)*z,N=V,Z=-Math.cos(t.yaw)*z,O=n.set(t.pos.x,t.pos.y-Ue.eyeHeight+Ue.thirdPersonHeight,t.pos.z),F=tt=>{const ut=O.x-I*tt,mt=O.z-Z*tt,U=ee(ut,mt)+.35;return!k(ut,mt)&&O.y-N*tt-U>=.2};let G=0;if(F(R))G=R;else{let tt=.4,ut=R;if(!F(tt))G=.4;else{for(let mt=0;mt<7;mt++){const U=(tt+ut)*.5;F(U)?tt=U:ut=U}G=tt}}const ht=Math.min(Math.max(w||0,0),.05),st=l<G?6.5:14;l+=(G-l)*Math.min(1,ht*st),l>G&&(l=G),l=Math.max(.4,Math.min(R,l));const b=O.x-I*l,H=O.z-Z*l,j=ee(b,H)+.35,J=Math.max(O.y-N*l,j);i.position.set(b,J,H),i.rotation.set(0,0,0),i.rotateY(t.yaw),i.rotateX(t.pitch)}function A(w,R){for(const z of Dc)if(w>z.x-z.halfX&&w<z.x+z.halfX&&R>z.z-z.halfZ&&R<z.z+z.halfZ)return!0;return!1}let C=[],P=null;function y(w){C=w||[],P=null}function S(w){P=typeof w=="function"?w:null}let D=[];function k(w,R){if(A(w,R))return!0;P?D=P()||[]:D.length&&(D=[]);const z=I=>w>I.x-I.halfX-.6&&w<I.x+I.halfX+.6&&R>I.z-I.halfZ-.6&&R<I.z+I.halfZ+.6,V=I=>t.pos.x>I.x-I.halfX&&t.pos.x<I.x+I.halfX&&t.pos.z>I.z-I.halfZ&&t.pos.z<I.z+I.halfZ;for(const I of C)if(z(I)&&!V(I))return!0;for(const I of D)if(z(I)&&!V(I))return!0;return!1}function Y(){const w=or-6;t.pos.x=Math.max(-w,Math.min(w,t.pos.x)),t.pos.z=Math.max(-w,Math.min(w,t.pos.z))}return{state:t,keys:e,character:h,spawn:c,look:u,update:v,toggleMode:M,toggleView:g,setCameraObstacles:y,setCameraObstacleGetter:S,forwardVector:p,flatForward:f,clampToWorld:Y}}function A_(){let i=null,t=null,e=null,n=null,s=!1,o=null,r=null,a=null,l=null,h=!1,c=!1,u=-1;function p(v,E=4){const A=v.sampleRate*E,C=v.createBuffer(1,A,v.sampleRate),P=C.getChannelData(0);let y=0;for(let S=0;S<A;S++){const D=Math.random()*2-1;y=(y+.02*D)/1.02,P[S]=y*3.2}return C}function f(){if(s)return;const v=window.AudioContext||window.webkitAudioContext;if(!v)return;s=!0,i=new v,t=i.createGain(),t.gain.value=.9,t.connect(i.destination);const E=p(i,5),A=i.createBufferSource();A.buffer=E,A.loop=!0;const C=i.createBiquadFilter();C.type="bandpass",C.frequency.value=320,C.Q.value=.6,e=i.createGain(),e.gain.value=0,A.connect(C).connect(e).connect(t),A.start();const P=i.createOscillator();P.frequency.value=.07;const y=i.createGain();y.gain.value=.09,P.connect(y).connect(e.gain),P.start();const S=i.createBufferSource();S.buffer=E,S.loop=!0;const D=i.createBiquadFilter();D.type="highpass",D.frequency.value=900,n=i.createGain(),n.gain.value=0,S.connect(D).connect(n).connect(t),S.start(),e.gain.setTargetAtTime(.18,i.currentTime,1.5),o=i.createGain(),o.gain.value=0;const k=i.createBiquadFilter();k.type="lowpass",k.frequency.value=620,k.Q.value=2.2,r=i.createOscillator(),r.type="sawtooth",r.frequency.value=52,a=i.createOscillator(),a.type="square",a.frequency.value=78;const Y=i.createGain();Y.gain.value=.5,r.connect(Y),a.connect(Y),Y.connect(k).connect(o).connect(t),r.start(),a.start();const w=i.createBufferSource();w.buffer=p(i,2),w.loop=!0;const R=i.createBiquadFilter();R.type="bandpass",R.frequency.value=1800,R.Q.value=5.5,l=i.createGain(),l.gain.value=0,w.connect(R).connect(l).connect(t),w.start()}function x(v,E){if(!i||!n||!e)return;const A=Math.max(0,1-v/55);n.gain.setTargetAtTime(.02+A*.2,i.currentTime,.4);const C=E==="fly"?.3:.18;e.gain.setTargetAtTime(C,i.currentTime,.6)}function M(){i&&i.state==="suspended"&&i.resume()}function g(v){t&&t.gain.setTargetAtTime(v?0:.9,i.currentTime,.2)}function d(v,E,A){if(!i||!o)return;const C=i.currentTime,P=Math.abs(v);h=!0;const y=46+P*6.4+E*16;r&&(r.frequency.setTargetAtTime(y,C,.08),a.frequency.setTargetAtTime(y*1.52,C,.08));const S=h?.05+Math.min(.16,P*.012)+E*.08:0;if(c||(c=!0,o.gain.cancelScheduledValues(C),o.gain.setValueAtTime(0,C)),o.gain.setTargetAtTime(S,C,.12),l){const D=A&&P>3?Math.min(.14,.03+P*.01):0;Math.abs(D-u)>.004&&(u=D,l.gain.setTargetAtTime(D,C,.06))}}function m(){!i||!o||(h=!1,c=!1,u=-1,o.gain.setTargetAtTime(0,i.currentTime,.18),l&&l.gain.setTargetAtTime(0,i.currentTime,.1))}function _(){h=!0,M()}return{start:f,update:x,resume:M,setMuted:g,setCar:d,startCar:_,stopCar:m,get ready(){return s}}}function C_(i,t){const e=[[1,0],[-1,0],[0,1],[0,-1],[.7,.7],[-.7,.7],[.7,-.7],[-.7,-.7]];let n=1/0;for(const[s,o]of e)for(let r=2;r<200;r+=2)if(t(i.x+s*r,i.z+o*r)<Yt.world.seaLevel){r<n&&(n=r);break}return n}function Jh(i,t){return Re(i,t,ee)}const te={length:4.2,width:1.9,height:1.35,maxSpeed:17,reverseSpeed:6,accel:9,brake:16,drag:.9,steerRate:1.5,minSteerSpeed:1.2,eyeHeight:1.15,enterRange:3.2,chaseDistance:7.2,chaseHeight:3,chasePitch:.16,handbrakeDrag:5.5,handbrakeGrip:.55,shift:.9},qn=.34;let rr=null;function yf(){return rr||(rr={glassMat:new So({color:857372,roughness:.06,metalness:0,envMapIntensity:2,clearcoat:1,clearcoatRoughness:.03}),trimMat:new St({color:2303531,roughness:.55,metalness:.6}),tyreMat:new St({color:1382170,roughness:.95}),treadMat:new St({color:987411,roughness:1}),rimMat:new St({color:12173512,roughness:.32,metalness:.9,envMapIntensity:1.4}),lightMat:new St({color:16773312,emissive:16769696,emissiveIntensity:.5,roughness:.2}),tailMat:new St({color:9183007,emissive:16724770,emissiveIntensity:.35,roughness:.3}),interiorMat:new St({color:1842980,roughness:.9}),seatMat:new St({color:2764083,roughness:.85}),dashMat:new St({color:1316378,roughness:.7}),panelMat:new St({color:1316378,roughness:.7,metalness:.2}),wheelRimMat:new St({color:1118998,roughness:.6,metalness:.3})},rr)}const Gl=new Map;function R_(i){const t=i>>>0;let e=Gl.get(t);return e||(e=new So({color:i,roughness:.32,metalness:.35,clearcoat:1,clearcoatRoughness:.08,envMapIntensity:1.2}),Gl.set(t,e)),e}let Ic=[];function P_(i){Ic=i||[]}function Qh(i,t){for(const e of Ic)if(i>e.x-e.halfX&&i<e.x+e.halfX&&t>e.z-e.halfZ&&t<e.z+e.halfZ)return!0;return!1}const D_=[[-2.05,.46],[-2.02,.34],[-1.86,.3],[-1.72,.5],[-1.16,.58],[-.92,.86],[-.34,.94],[.4,.92],[.84,.62],[1.6,.56],[1.92,.46],[2.05,.36],[2.02,.28],[1.78,.22],[-1.7,.22],[-1.94,.28]],I_=[[-.98,.62],[-.86,.86],[-.3,.9],[.34,.88],[.78,.64]];function tu(i,t,e){const n=new tf;i.forEach(([o,r],a)=>{a===0?n.moveTo(o,r):n.lineTo(o,r)}),n.closePath();const s=new Ec(n,{depth:t,bevelEnabled:!0,bevelThickness:e,bevelSize:e,bevelSegments:3,curveSegments:2});return s.translate(0,0,-t/2),s.rotateY(Math.PI/2),s}let ar=null;function L_(){if(ar)return ar;const i=[],t=[],e=new qt(qn,qn,.26,24,1,!1);e.rotateZ(Math.PI/2),i.push(e);for(let s=0;s<16;s++){const o=s/16*Math.PI*2;for(const r of[-1,1]){const a=new Dt(.045,.055,.09);a.rotateX(o),a.translate(r*.075,Math.sin(o)*qn,Math.cos(o)*qn),i.push(a)}}const n=new mi(qn*.94,.035,6,20);n.rotateY(Math.PI/2),i.push(n);for(const s of[-1,1]){const o=new qt(qn*.62,qn*.62,.02,16);o.rotateZ(Math.PI/2),o.translate(s*.132,0,0),t.push(o);const r=new mi(qn*.5,.028,6,16);r.rotateY(Math.PI/2),r.translate(s*.136,0,0),t.push(r)}ar={tyre:ei(i,!1),rim:ei(t,!1)};for(const s of[...i,...t])s.dispose();return ar}function U_(i,t,e){const n=new Zt,{tyre:s,rim:o}=L_(),r=new ft(s,e||i);r.castShadow=!0,n.add(r);const a=new ft(o,t);return n.add(a),n}function Wl(i){const t=new Zt,e=R_(i),n=yf(),s=n.glassMat,o=n.trimMat,r=n.tyreMat,a=n.rimMat,l=n.lightMat,h=n.tailMat,c=n.interiorMat,u=n.seatMat,p=n.dashMat,f=n.treadMat,x=new Ei;for(const P of[-.36,.36])x.add(u,new Dt(.42,.56,.16),{x:P,y:.66,z:-.16}),x.add(u,new Dt(.44,.14,.44),{x:P,y:.44,z:.03});x.add(u,new Dt(1.18,.5,.14),{x:0,y:.68,z:-.86}),x.add(u,new Dt(1.18,.14,.42),{x:0,y:.45,z:-.68}),x.add(p,new Dt(1.24,.18,.34),{x:0,y:.62,z:.74}),x.add(n.wheelRimMat,new mi(.16,.022,6,16),{x:.36,y:.72,z:.5},new Ce(0,.2,0)),x.add(c,new Dt(1.42,.05,1.7),{x:0,y:.36,z:-.1});const M=n.panelMat;for(const P of[-1,1]){for(const y of[-.62,.18])x.add(M,new Dt(.02,.42,.03),{x:P*(te.width/2-.315),y:.62,z:y});x.add(M,new Dt(.02,.03,3.1),{x:P*(te.width/2-.315),y:.72,z:-.2}),x.add(M,new Dt(.03,.05,.2),{x:P*(te.width/2-.305),y:.78,z:-.2})}const g=new ft(tu(D_,te.width-.62,.07),e);g.castShadow=!0,g.receiveShadow=!0,t.add(g);const d=new ft(tu(I_,te.width-.68,.03),s);d.position.y=.02,t.add(d),x.add(s,new Dt(te.width-.6,.045,.78),{x:0,y:.92,z:-.6},new Ce(-.66,0,0)),x.add(s,new Dt(te.width-.6,.045,.58),{x:0,y:.84,z:.6},new Ce(.78,0,0));const m=2.05,_=te.width/2-.31;x.add(o,new Dt(_*2-.06,.12,m*2-.5),{x:0,y:.28,z:0}),x.add(o,new Dt(_*2-.16,.18,.14),{x:0,y:.42,z:m-.24}),x.add(o,new Dt(_*2-.16,.18,.14),{x:0,y:.42,z:-m+.24}),x.add(o,new Dt(.86,.12,.05),{x:0,y:.58,z:m-.16});for(const P of[-.62,.62])x.add(l,new Dt(.34,.16,.1),{x:P,y:.64,z:m-.14}),x.add(h,new Dt(.32,.13,.1),{x:P,y:.64,z:-m+.14}),x.add(o,new mi(.1,.022,6,14),{x:P,y:.64,z:m-.1}),x.add(o,new Dt(.16,.09,.1),{x:P/.62*(te.width/2-.02),y:.92,z:-.44});const v=[];for(const P of[-.62,.62]){const y=new rf(16773327,0,26,.52,.45,1.4);y.position.set(P,.66,m-.1),y.target.position.set(P*.4,.05,m+12),t.add(y),t.add(y.target),v.push(y)}const E=new ft(new ni(1.9,7.5,12,1,!0),new Ne({color:16771512,transparent:!0,opacity:0,side:qe,depthWrite:!1,fog:!0}));E.rotation.x=-Math.PI/2,E.position.set(0,.6,m+3.7),t.add(E);const A=x.build(t);for(const P of A)P.material===e&&(P.castShadow=!0);const C=[];for(const P of[-.92,.92])for(const y of[-1.35,1.35]){const S=U_(r,a,f);S.position.set(P,qn,y),S.userData.steerable=y>0,t.add(S),C.push(S)}return t.userData.wheels=C,t.userData.tailMat=h,t.userData.bodyMat=e,t.userData.lightMat=l,t.userData.brakeLightMat=h,t.userData.headLights=v,t.userData.beamGlow=E,t}function z_(i,t){const e=i.mesh.userData;e.lightMat&&(e.lightMat.emissiveIntensity=.5+2.4*t);for(const n of e.headLights||[])n.intensity=11*t;e.beamGlow&&(e.beamGlow.material.opacity=.1*t)}function N_(i,t){const e=i.mesh.userData;for(const n of e.headLights||[])n.visible=!!t,t||(n.intensity=0)}function F_(i,t){const e=new Zt;e.name="vehicles";const n=new Ii(1,1),s=new Ne({color:14210252,transparent:!0,opacity:0,depthWrite:!1,fog:!0}),o=[],r=42;for(let w=0;w<r;w++){const R=new ft(n,s.clone());R.visible=!1,R.frustumCulled=!1,e.add(R),o.push({mesh:R,life:0,maxLife:0,vx:0,vy:0,vz:0,size:.5})}let a=0;function l(w,R,z,V){const I=o[a%r];a++,I.mesh.position.set(w,R,z),I.mesh.scale.setScalar(V||.5),I.mesh.visible=!0,I.mesh.material.opacity=.34,I.mesh.rotation.z=Math.random()*Math.PI,I.life=0,I.maxLife=.75+Math.random()*.5,I.vx=(Math.random()-.5)*.8,I.vy=.9+Math.random()*.7,I.vz=(Math.random()-.5)*.8,I.size=V||.5}function h(w){for(const R of o){if(!R.mesh.visible)continue;if(R.life+=w,R.life>=R.maxLife){R.mesh.visible=!1;continue}const z=R.life/R.maxLife;R.mesh.position.x+=R.vx*w,R.mesh.position.y+=R.vy*w,R.mesh.position.z+=R.vz*w,R.vy*=.96,R.mesh.scale.setScalar(R.size*(.6+z*2.6)),R.mesh.material.opacity=.34*(1-z)*(1-z)}}const c=[];for(const w of i){const R=Wl(w.colour);R.position.set(w.x,w.y,w.z),R.rotation.y=w.yaw,e.add(R),c.push({mesh:R,x:w.x,y:w.y,z:w.z,yaw:w.yaw,speed:0,steer:0,driver:!1,halfX:te.width/2,halfZ:te.length/2})}const u=t||[];function p(w){const R=Wl(w.colour);R.position.set(w.x,w.y,w.z),R.rotation.y=w.yaw,e.add(R);const z={mesh:R,x:w.x,y:w.y,z:w.z,yaw:w.yaw,speed:0,steer:0,driver:!1,halfX:te.width/2,halfZ:te.length/2};return c.push(z),z}function f(w,R,z=null){const V=[0,Math.PI/2,Math.PI,-Math.PI/2],I=[4.2,4.6,5,5.6,6.2,7],N=[];for(const F of I)for(const G of V){const ht=Math.sin(G),st=Math.cos(G);for(const b of[1,-1])N.push({x:w+ht*F*b,z:R+st*F*b,yaw:G,dist:F})}const Z={x:w,z:R},O=F=>{if(Math.hypot(F.x-w,F.z-R)<3.4)return!1;const ht=Math.cos(F.yaw),st=Math.sin(F.yaw),b=w-F.x,H=R-F.z,j=b*ht-H*st,J=b*st+H*ht,tt=Math.max(0,Math.abs(j)-te.width/2),ut=Math.max(0,Math.abs(J)-te.length/2);if(Math.hypot(tt,ut)<=1.2)return!1;if(z){const mt=w+Math.sin(z.yaw)*z.distance,U=R+Math.cos(z.yaw)*z.distance,$=te.width/2+1.1,it=te.length/2+1.1;for(const ot of[.55,.8,1]){const ct=w+(mt-w)*ot,xt=R+(U-R)*ot,gt=ct-F.x,_t=xt-F.z,Bt=gt*ht-_t*st,Ft=gt*st+_t*ht;if(Math.abs(Bt)<$&&Math.abs(Ft)<it)return!1}}return!0};for(const F of N)if(O(F)&&!C(Z,F.x,F.z,F.yaw))return F;return null}function x(w){const R=c.indexOf(w);R>=0&&c.splice(R,1),e.remove(w.mesh);const z=yf(),V=new Set([z.glassMat,z.trimMat,z.tyreMat,z.treadMat,z.rimMat,z.lightMat,z.tailMat,z.interiorMat,z.seatMat,z.dashMat,z.panelMat,z.wheelRimMat,...Gl.values()]);w.mesh.traverse(I=>{if(I.geometry&&I.geometry.dispose(),I.material)for(const N of Array.isArray(I.material)?I.material:[I.material])V.has(N)||N.dispose()})}function M(w,R,z,V){w.x=R,w.z=z,w.yaw=V,w.y=Jh(R,z)+.12,w.mesh.position.set(w.x,w.y,w.z),w.mesh.rotation.y=V,w.speed=0}function g(w,R){const z=A(w.x,w.z,w.yaw),V=A(R.x,R.z,R.yaw),I=Math.max(0,Math.abs(w.x-R.x)-z.halfX-V.halfX),N=Math.max(0,Math.abs(w.z-R.z)-z.halfZ-V.halfZ);return Math.hypot(I,N)}function d(w,R=null){w.x,w.z,w.yaw;const z=c.filter(V=>V!==R&&g(V,{...w})<1.4);v(z,w,R,R?{corridor:R}:{})}function m(w,R,z,V,I){const N=R+Math.sin(V)*I,Z=z+Math.cos(V)*I,O=te.width/2+1.1,F=te.length/2+1.1,G=Math.cos(w.yaw),ht=Math.sin(w.yaw);for(const st of[.4,.6,.8,1]){const b=R+(N-R)*st,H=z+(Z-z)*st,j=b-w.x,J=H-w.z,tt=j*G-J*ht,ut=j*ht+J*G;if(Math.abs(tt)<O&&Math.abs(ut)<F)return!0}return!1}function _(w,R,z,V,I=null){const N=c.filter(Z=>Z!==I&&m(Z,w,R,z,V));N.length&&v(N,{x:w,z:R,yaw:z},I,{corridor:{x:w,z:R,yaw:z,distance:V}})}function v(w,R,z,V={}){const I={x:R.x,z:R.z,yaw:R.yaw};for(const N of w){let Z=!1;for(let O=6;O<=30&&!Z;O+=2)for(const F of[R.yaw,R.yaw+Math.PI/2,R.yaw+Math.PI,R.yaw-Math.PI/2]){const G=Math.sin(F),ht=Math.cos(F);for(const st of[1,-1]){const b=R.x+G*O*st,H=R.z+ht*O*st;if(!(Math.hypot(b-R.x,H-R.z)<4.5||V.corridor&&m({x:b,z:H,yaw:F},V.corridor.x,V.corridor.z,V.corridor.yaw,V.corridor.distance)||c.some(J=>J!==N&&J!==z&&g(J,{x:b,z:H,yaw:F})<1.2))&&!C(I,b,H,F)){M(N,b,H,F),Z=!0;break}}if(Z)break}Z||x(N)}}function E(w,R){const z=w.mesh.userData.bodyMat;z&&z.color.set(R)}function A(w,R,z){const V=Math.abs(Math.cos(z)),I=Math.abs(Math.sin(z));return{halfX:V*te.width/2+I*te.length/2,halfZ:I*te.width/2+V*te.length/2}}function C(w,R,z,V){const I=A(R,z,V);if(ee(R,z)<Yt.world.seaLevel+.4||Ic.length&&!Qh(R,z))return!0;const N=Math.cos(V),Z=Math.sin(V);for(const O of u){if(Math.abs(O.x-w.x)<.6&&Math.abs(O.z-w.z)<.6)continue;const F=Math.max(I.halfX,I.halfZ)+Math.max(O.halfX,O.halfZ)+.5;if(!(Math.abs(R-O.x)>F||Math.abs(z-O.z)>F)&&P(R,z,N,Z,te.width/2,te.length/2,O))return!0}return!1}function P(w,R,z,V,I,N,Z){const O=Z.halfX+.25,F=Z.halfZ+.25,G=Z.x-w,ht=Z.z-R,st=z,b=-V,H=V,j=z,J=Math.abs(G*st+ht*b),tt=I+O*Math.abs(st)+F*Math.abs(b);if(J>tt)return!1;const ut=Math.abs(G*H+ht*j),mt=N+O*Math.abs(H)+F*Math.abs(j);return!(ut>mt||Math.abs(G)>O+I*Math.abs(z)+N*Math.abs(V)||Math.abs(ht)>F+I*Math.abs(V)+N*Math.abs(z))}function y(w,R=te.enterRange){let z=null,V=1/0;for(const I of c){const N=Math.hypot(w.x-I.x,w.z-I.z);N<R+1.6&&N<V&&(V=N,z=I)}return z}function S(w){w.driver=!0}function D(w){w.driver=!1,w.speed=0;const R=[1,-1,0];for(const z of R){const V=Math.cos(w.yaw)*(te.width/2+.9)*z,I=-Math.sin(w.yaw)*(te.width/2+.9)*z,N=w.x+V,Z=w.z+I;if(!kn(N,Z,.5,u))return{x:N,z:Z}}return{x:w.x,z:w.z}}function k(w,R,z,V,I=!1,N=null){const Z=z;if(Z>0)w.speed+=te.accel*R*Z;else if(Z<0)w.speed>0?w.speed-=te.brake*R:w.speed-=te.accel*.7*R;else{const mt=te.drag*R*(4+Math.abs(w.speed)*.6);w.speed>0?w.speed=Math.max(0,w.speed-mt):w.speed=Math.min(0,w.speed+mt)}if(I){const mt=te.handbrakeDrag*R*(1+Math.abs(w.speed)*.5);w.speed>0?w.speed=Math.max(0,w.speed-mt):w.speed=Math.min(0,w.speed+mt)}w.speed=Math.max(-te.reverseSpeed,Math.min(te.maxSpeed,w.speed));const O=Math.min(1,Math.abs(w.speed)/te.minSteerSpeed),F=w.speed>=0?1:-1;w.steer+=(V-w.steer)*Math.min(1,R*8);const G=I?te.handbrakeGrip:1,ht=te.steerRate*O*F*G;w.yaw-=w.steer*ht*R;let st=w.yaw;if(N!==null&&I&&Math.abs(w.speed)>4){let mt=N-w.yaw;for(;mt>Math.PI;)mt-=Math.PI*2;for(;mt<-Math.PI;)mt+=Math.PI*2;w.yaw+=mt*te.shift*R,st=w.yaw+mt*.5}const b=w.x+Math.sin(st)*w.speed*R,H=w.z+Math.cos(st)*w.speed*R;if(C(w,b,H,w.yaw)?w.speed*=.25:(w.x=b,w.z=H),z!==0&&Math.abs(w.speed)<.4){if(w.jam=(w.jam||0)+R,w.jam>.35)for(const mt of[1,-1]){const U=b+Math.cos(w.yaw)*mt*.35,$=H-Math.sin(w.yaw)*mt*.35;if(!C(w,U,$,w.yaw)){w.x=U,w.z=$,w.speed=.6*Math.sign(z||1),w.jam=0;break}}}else w.jam=0;w.y=Jh(w.x,w.z)+.12,w.mesh.position.set(w.x,w.y,w.z),w.mesh.rotation.y=w.yaw;const j=w.speed*R/qn;for(const mt of w.mesh.userData.wheels)mt.rotation.x+=j,mt.userData.steerable&&(mt.rotation.y=w.steer*.45);const J=z<0&&w.speed>.5||I;w.mesh.userData.braking=J,w.mesh.userData.tailMat&&(w.mesh.userData.tailMat.emissiveIntensity=J?1.6:.35);const tt=I||Math.abs(w.steer)>.55&&Math.abs(w.speed)>6,ut=z>0&&Math.abs(w.speed)<3;if((tt||ut)&&(w.smokeTimer=(w.smokeTimer||0)+R,w.smokeTimer>.055)){w.smokeTimer=0;const mt=-1.35,U=.9;for(const $ of[-1,1]){const it=w.x+Math.sin(w.yaw)*mt+Math.cos(w.yaw)*$*U,ot=w.z+Math.cos(w.yaw)*mt-Math.sin(w.yaw)*$*U;l(it,w.y+.16,ot,.55+Math.random()*.3)}}w.mesh.rotation.z=w.steer*Math.min(1,Math.abs(w.speed)/14)*.035}function Y(w){h(w)}return{group:e,cars:c,CAR:te,addCar:p,placeBeside:f,removeCar:x,moveCar:M,clearSpace:d,clearCorridor:_,carGap:g,repaintCar:E,enter:S,exit:D,drive:k,update:Y,nearestCar:y,collidesAt:C,onStreet:Qh}}const Ms={range:120,fireRate:.16,damage:1,spread:.006,recoil:.012},O_=new Ne({color:16771496,transparent:!0,opacity:.85,depthWrite:!1,blending:Ri}),B_=new Ne({color:16765562,transparent:!0,opacity:.95,depthWrite:!1,blending:Ri});function k_(){const i=new Zt;i.name="weapons";const t=new Zt;t.name="viewmodel";const e=new St({color:2830134,roughness:.45,metalness:.7}),n=new St({color:1645601,roughness:.9}),s=new ft(new Dt(.11,.13,.42),e);s.position.set(0,0,-.1),t.add(s);const o=new ft(new Dt(.07,.07,.22),e);o.position.set(0,.005,-.38),t.add(o);const r=new ft(new Dt(.1,.26,.12),n);r.position.set(0,-.17,.03),r.rotation.x=.28,t.add(r);const a=new ft(new Di(.05,10),B_);a.position.set(0,.005,-.5),a.rotation.y=Math.PI,a.visible=!1,t.add(a),t.position.set(.26,-.22,-.52),t.rotation.y=.04,t.visible=!1;const l=new ti(16766346,0,8,2);l.position.set(.22,-.1,-.8),t.add(l);const h=[];function c(A,C){const P=A.distanceTo(C),y=new qt(.012,.012,P,5,1,!0);y.translate(0,-P/2,0);const S=new ft(y,O_.clone());S.position.copy(A),S.lookAt(C),S.rotateX(Math.PI/2),i.add(S),h.push({mesh:S,life:.07,max:.07})}function u(A){const C=new ft(new xe(.09,7,6),new Ne({color:13620960,transparent:!0,opacity:.7,depthWrite:!1}));C.position.copy(A),i.add(C),h.push({mesh:C,life:.22,max:.22})}let p=0,f=0;const x=new lf;let M=[],g=!1;function d(A){M=Array.isArray(A)?A:[]}function m(A,{spread:C=!0}={}){if(p>0)return{hit:!1,cooling:!0};p=Ms.fireRate;const P=new X,y=new X;if(A.getWorldPosition(P),A.getWorldDirection(y),C){const k=Math.random;y.x+=(k()-.5)*Ms.spread*2,y.y+=(k()-.5)*Ms.spread*2,y.normalize()}const S=P.clone().addScaledVector(y,Ms.range);x.set(P,y),x.far=Ms.range;const D=x.intersectObjects(M.map(k=>k.mesh),!0);if(D.length>0){const k=D[0],Y=M.find(R=>{let z=k.object;for(;z;){if(z===R.mesh)return!0;z=z.parent}return!1}),w=k.point.clone();return c(P.clone().addScaledVector(y,.6),w),u(w),Y&&Y.onHit&&Y.onHit(w),f=.06,a.visible=!0,l.intensity=5,{hit:!0,target:Y?Y.id:null,point:w.toArray()}}return c(P.clone().addScaledVector(y,.6),S),f=.06,a.visible=!0,l.intensity=5,{hit:!1}}function _(A){p=Math.max(0,p-A),f>0&&(f-=A,f<=0&&(a.visible=!1,l.intensity=0));for(let C=h.length-1;C>=0;C--){const P=h[C];P.life-=A;const y=Math.max(0,P.life/P.max);P.mesh.material.opacity!==void 0&&(P.mesh.material.opacity=y*.85),P.life<=0&&(i.remove(P.mesh),P.mesh.geometry.dispose(),P.mesh.material.dispose(),h.splice(C,1))}t.visible&&(t.position.y=-.22+Math.sin(performance.now()*.002)*.004)}function v(A){g=!!A,t.visible=g,A||(a.visible=!1,l.intensity=0)}function E(A){t.visible=!!A&&g,t.visible||(a.visible=!1,l.intensity=0)}return{group:i,viewmodel:t,GUN:Ms,fire:m,update:_,setEquipped:v,setViewmodelVisible:E,setTargets:d,get equipped(){return g}}}const H_=12;let Fa=null;function V_(){return Fa||(Fa=new St({color:3877402,roughness:.95})),Fa}function G_(i,t,e,n){const s=new St({color:new It().setHSL(.09,.35,.34+n()*.08),roughness:.9}),o=.62+n()*.1,r=new ft(new Dt(o,o,o),s);r.position.set(i,t+o/2,e),r.rotation.y=n()*Math.PI,r.castShadow=!0,r.receiveShadow=!0;for(const a of[0,Math.PI/2]){const l=new ft(new Dt(o*1.02,.06,.06),V_());l.rotation.y=a,l.position.y=o*.28,r.add(l)}return{mesh:r,size:o}}function W_(i,t,e,n){const s=new St({color:new It().setHSL(n()*.12,.5,.55),roughness:.4,metalness:.6}),o=new ft(new qt(.16,.16,.42,10),s);return o.position.set(i,t+.21,e),o.castShadow=!0,{mesh:o,size:.42}}function X_(i){const t=new Zt;t.name="targets";const e=[],n=(()=>{let r=19088743;return()=>{r=r+1831565813>>>0;let a=r;return a=Math.imul(a^a>>>15,a|1),a^=a+Math.imul(a^a>>>7,a|61),((a^a>>>14)>>>0)/4294967296}})();i.forEach((r,a)=>{const l=ee(r.x,r.z),h=r.kind||(a%3===0?"can":"crate"),c=h==="can"?W_(r.x,l,r.z,n):G_(r.x,l,r.z,n);t.add(c.mesh),e.push({id:`${h}-${a}`,kind:h,mesh:c.mesh,home:c.mesh.position.clone(),homeRotation:c.mesh.rotation.clone(),alive:!0,deadTimer:0,tumble:0,spin:new X})});function s(r,a){return r.alive?(r.alive=!1,r.deadTimer=H_,r.tumble=.001,r.spin.set((n()-.5)*6,(n()-.5)*5,(a?a.x*3:0)+(n()-.5)*4),!0):!1}function o(r){for(const a of e){if(a.alive)continue;a.deadTimer-=r,a.tumble+=r;const l=a.mesh;l.position.y-=r*6.5*Math.min(1,a.tumble*2),l.rotation.x+=a.spin.x*r,l.rotation.z+=a.spin.z*r,l.rotation.y+=a.spin.y*r,a.tumble>1.1&&(l.visible=!1),a.deadTimer<=0&&(a.alive=!0,a.tumble=0,l.visible=!0,l.position.copy(a.home),l.rotation.copy(a.homeRotation))}}return{group:t,targets:e,knock:s,update:o}}const eu=1.35,nu=6.5,q_=4.5,Y_=7,Z_=1.9,Oa=9,Ba=4.2;te.width;const ka=te.length,iu=[13209451,9263675,14725257,7293491],su=[4153226,9190203,4160079,11569710,6965894,3108216],$_=(i,t={})=>new St({color:i,roughness:.88,...t}),ou=[3488063,2830392,4866100,3159610,3881544],ru=[2760984,1709328,4863526,6969928,9075302];function Vi(i,t,e){const n=i.mats||(i.mats=new Map),s=`${t>>>0}:${e?JSON.stringify(e):""}`;let o=n.get(s);return o||(o=$_(t,e||{}),n.set(s,o)),o}function j_(i,t){const e=new Zt,n=Vi(t,su[Math.floor(i()*su.length)]),s=Vi(t,iu[Math.floor(i()*iu.length)]),o=ou[Math.floor(i()*ou.length)],r=Vi(t,o,{roughness:.9}),a=Vi(t,1974566,{roughness:.62}),l=Vi(t,ru[Math.floor(i()*ru.length)],{roughness:.98}),h=.9+i()*.22,c=.82,u=.78,p=.085,f=c+.62,x=.58,M=.065,g=(D,k,Y)=>{const w=new Zt,R=new ft(new Hn(D,Math.max(.01,k-D*2),6,10),Y);return R.position.y=-k/2,R.castShadow=!0,R.receiveShadow=!0,w.add(R),w},d=[];for(const D of[-.105,.105]){const k=new Zt;k.position.set(D,c,0),k.add(g(p,u,r));const Y=new ft(new Hn(.07,.15,4,8),a);Y.rotation.x=Math.PI/2,Y.position.set(0,-u+.045,.05),Y.castShadow=!0,k.add(Y),e.add(k),d.push(k)}const m=new Zt;m.position.set(0,c,0);const _=new Ei,v=new Hn(.18,.26,6,12);v.scale(1,1,.72),_.add(n,v,{x:0,y:.31,z:0},null,{castShadow:!0,receiveShadow:!0});for(const D of[-1,1]){const k=new xe(.11,10,8);k.scale(1,.86,1),_.add(n,k,{x:D*.21,y:.5,z:0})}const E=new qt(.172,.172,.07,12);E.scale(1,1,.76),_.add(Vi(t,2764083,{roughness:.7}),E,{x:0,y:.02,z:0}),_.build(m),e.add(m);const A=[];for(const D of[-.255,.255]){const k=new Zt;k.position.set(D,f,0),k.add(g(M,x,n));const Y=new ft(new xe(.068,10,8),s);Y.position.y=-x-.05,Y.castShadow=!0,k.add(Y),e.add(k),A.push(k)}const C=new Zt;C.position.set(0,f+.09,0);const P=new Ei;P.add(s,new qt(.052,.058,.1,8),{x:0,y:.02,z:0});const y=new xe(.14,16,12);y.scale(.94,1.05,.98),P.add(s,y,{x:0,y:.2,z:0},null,{castShadow:!0}),P.add(l,new xe(.147,16,12,0,Math.PI*2,0,Math.PI*.62),{x:0,y:.215,z:-.012},null,{castShadow:!0});const S=Vi(t,1316378,{roughness:.25});for(const D of[-.05,.05])P.add(S,new xe(.02,8,6),{x:D,y:.225,z:.12});return P.add(s,new ni(.024,.062,8),{x:0,y:.205,z:.14},new Ce(Math.PI/2,0,0)),P.build(C),e.add(C),e.scale.setScalar(h),{root:e,body:m,head:C,arms:A,legs:d,torso:m,scale:h}}const au=[10134187,3104140,9190191,4160079,11569710,5593699];function K_(i,t){const e=au[Math.floor(i()*au.length)],n=Wl(e);n.name="traffic-car";for(const s of n.userData.headLights||[])s.visible=!1,s.intensity=0;return{root:n,wheels:n.userData.wheels,paint:e}}function J_(i,t={}){const e=Yr(),n=i.colliders||[],s=i.crossings||[],o=t.carColliders||[],r=gi(Yt.seed^2047578),a=new Zt;a.name="life";const l={},h=.75,c=e.lines.map(O=>e.cx+O),u=e.lines.map(O=>e.cz+O),p=(O,F)=>O+F*h,f=1.05,x=e.blocks.map(O=>({x0:e.cx+O.start+f,x1:e.cx+O.end-f,z0:e.cz+O.start+f,z1:e.cz+O.end-f})),M=12,g=[];for(let O=0;O<M;O++){const F=x[O%x.length],G=[{x:F.x0,z:F.z0},{x:F.x1,z:F.z0},{x:F.x1,z:F.z1},{x:F.x0,z:F.z1}],ht=j_(r,l);a.add(ht.root);const st={...ht,x:0,z:0,yaw:0,target:0,corners:G,dir:O%2===0?1:-1,phase:r()*Math.PI*2,speed:0,pause:0,baseSpeed:eu*(.8+r()*.45),crossing:null},b=O%4,H=.15+r()*.7,j=G[b],J=G[(b+1)%4];st.x=j.x+(J.x-j.x)*H,st.z=j.z+(J.z-j.z)*H,st.target=(b+1)%4,st.yaw=Math.atan2(J.x-j.x,J.z-j.z),ht.root.position.set(st.x,k(st.x,st.z),st.z),ht.root.rotation.y=st.yaw,g.push(st)}const d=6,m=[],_=[];function v(O,F,G){const ht=[O],st=[F],b=O>e.cx?O-25:O+25,H=F>e.cz?F-25:F+25;ht.push(b),st.push(H);const[j,J]=[Math.min(...ht),Math.max(...ht)],[tt,ut]=[Math.min(...st),Math.max(...st)],mt=G>0?[{x:j,z:tt},{x:j,z:ut},{x:J,z:ut},{x:J,z:tt}]:[{x:j,z:tt},{x:J,z:tt},{x:J,z:ut},{x:j,z:ut}],U=[];for(let $=0;$<mt.length;$++){const it=mt[$],ot=mt[($+1)%mt.length],ct=Math.abs(ot.x-it.x)>Math.abs(ot.z-it.z),xt=Math.sign(ct?ot.x-it.x:ot.z-it.z),gt=p(ct?it.z:it.x,xt);U.push({axis:ct?"x":"z",dir:xt,start:ct?it.x:it.z,end:ct?ot.x:ot.z,coord:gt})}return U}const E=c.length-1,A=u.length-1;for(let O=0;O<E;O++)for(let F=0;F<A;F++){const G=c[O],ht=u[F],st=v(G,ht,1),b=v(G,ht,-1);for(const H of[...st,...b])H.ring=null;for(const H of st)H.ring=st;for(const H of b)H.ring=b;_.push(st,b)}function C(O,F){const G=F?O.end:O.start;return O.axis==="x"?{x:G,z:O.coord}:{x:O.coord,z:G}}function P(O){return Math.atan2(O.axis==="x"?O.dir:0,O.axis==="z"?O.dir:0)}function y(O){const F=O.ring,G=F.indexOf(O);return F[(G+1)%F.length]}for(let O=0;O<d;O++){const F=_[O%_.length],G=F[O*2%F.length],ht=K_(r);a.add(ht.root);const st=C(G,!1),b=C(G,!0),H=.15+r()*.7,j={...ht,lane:G,x:st.x+(b.x-st.x)*H,z:st.z+(b.z-st.z)*H,yaw:P(G),speed:nu*(.55+r()*.5),cruise:nu*(.75+r()*.35),targetX:b.x,targetZ:b.z,wheelsSpin:0,stuck:0};j.targetX=b.x,j.targetZ=b.z,ht.root.position.set(j.x,k(j.x,j.z)+.12,j.z),ht.root.rotation.y=j.yaw,m.push(j)}function S(O){const F=C(O.lane,!0);O.targetX=F.x,O.targetZ=F.z}function D(O,F){Y(O),w(O,F)}function k(O,F){return Re(O,F,ee)}function Y(O){for(const F of g){if(F.pause>0)F.pause-=O,F.speed*=.85;else{const j=F.corners[F.target];let J=j.x-F.x,tt=j.z-F.z;const ut=Math.hypot(J,tt);if(ut<.35){F.target=(F.target+(F.dir>0?1:3))%4;continue}J/=ut,tt/=ut;let U=Math.atan2(J,tt)-F.yaw;for(;U>Math.PI;)U-=Math.PI*2;for(;U<-Math.PI;)U+=Math.PI*2;F.yaw+=U*Math.min(1,O*4),F.speed+=(F.baseSpeed-F.speed)*Math.min(1,O*3);let $=F.x+Math.sin(F.yaw)*F.speed*O,it=F.z+Math.cos(F.yaw)*F.speed*O;const ot=Math.sin(F.yaw),ct=Math.cos(F.yaw);for(const xt of g){if(xt===F)continue;const gt=$-xt.x,_t=it-xt.z,Bt=Math.hypot(gt,_t);if(Bt>=.9||Bt<1e-4||gt*ot+_t*ct<-.1)continue;const B=-ct,T=ot,W=gt*B+_t*T>=0?1:-1;$+=B*W*(.9-Bt)*.6,it+=T*W*(.9-Bt)*.6}F.x=$,F.z=it,r()<O*.02&&(F.pause=1.2+r()*2.2)}const G=F.root;G.position.set(F.x,k(F.x,F.z),F.z),G.rotation.y=F.yaw;const ht=2+F.speed*2.5;F.phase+=O*ht;const st=Math.min(1,F.speed/eu),b=Math.sin(F.phase)*st*.58;F.legs[0].rotation.x=b,F.legs[1].rotation.x=-b,F.arms[0].rotation.x=-b*.75,F.arms[1].rotation.x=b*.75,F.arms[0].rotation.z=.1,F.arms[1].rotation.z=-.1;const H=Math.abs(Math.sin(F.phase))*.022*st;F.torso.position.y=.82+H,F.head.position.y=1.53+H+Math.sin(F.phase*2)*.006,F.torso.rotation.y=Math.sin(F.phase)*.08*st}}function w(O,F){for(const G of m){G.heldJunction===void 0&&(G.heldJunction=null);const ht=G.targetX-G.x,st=G.targetZ-G.z;(Math.hypot(ht,st)<1.8||G.stuck>3)&&(G.lane=y(G.lane),S(G),G.stuck=0);let j=Math.atan2(G.targetX-G.x,G.targetZ-G.z)-G.yaw;for(;j>Math.PI;)j-=Math.PI*2;for(;j<-Math.PI;)j+=Math.PI*2;G.yaw+=j*Math.min(1,O*Z_);const J=Z(G,F);let tt=G.cruise;J<Ba?tt=J>1.2?G.cruise*.25:0:J<Oa&&(tt=G.cruise*(J-Ba)/(Oa-Ba));const ut=V(G.x,G.z);if(ut!==null){const $=z.get(ut);$&&$!==G&&$.speed>1.2?tt=0:(!$||$===G||$.speed<=1.2)&&z.set(ut,G)}else G.heldJunction!==null&&z.get(G.heldJunction)===G&&z.delete(G.heldJunction);G.heldJunction=ut!==null&&z.get(ut)===G?ut:null,G.speed<tt?G.speed=Math.min(tt,G.speed+q_*O):G.speed=Math.max(tt,G.speed-Y_*O);const mt=G.x+Math.sin(G.yaw)*G.speed*O,U=G.z+Math.cos(G.yaw)*G.speed*O;if(I(mt,U,G.yaw)?(G.x=mt,G.z=U):G.speed*=.2,G.speed<.4?G.stuck+=O:G.stuck=Math.max(0,G.stuck-O*2),G.stuck>2.5){const $=G.x+Math.sin(G.yaw)*1.6*O,it=G.z+Math.cos(G.yaw)*1.6*O;I($,it,G.yaw)&&(G.x=$,G.z=it,G.speed=.6)}G.root.position.set(G.x,k(G.x,G.z)+.12,G.z),G.root.rotation.y=G.yaw,G.wheelsSpin+=G.speed*O/.33;for(const $ of G.wheels)$.rotation.x=G.wheelsSpin}}const R=[];for(const O of c)for(const F of u)R.push({x:O,z:F});const z=new Map;function V(O,F){for(let G=0;G<R.length;G++)if(Math.abs(O-R[G].x)<4.6&&Math.abs(F-R[G].z)<4.6)return G;return null}function I(O,F,G){const ht=Math.sin(G)*(ka*.32),st=Math.cos(G)*(ka*.32),b=[[O+ht,F+st],[O-ht,F-st],[O,F]];for(const[H,j]of b)if(kn(H,j,.85,n)||!N(H,j))return!1;return!0}function N(O,F){const G=i.streetRects||[];if(!G.length)return!0;for(const ht of G)if(O>ht.x-ht.halfX-.35&&O<ht.x+ht.halfX+.35&&F>ht.z-ht.halfZ-.35&&F<ht.z+ht.halfZ+.35)return!0;return!1}function Z(O,F){const G=Math.sin(O.yaw),ht=Math.cos(O.yaw);let st=Oa;const b=(H,j,J)=>{const tt=H-O.x,ut=j-O.z,mt=tt*G+ut*ht;if(mt<0||Math.abs(tt*-ht+ut*G)>J+.55)return;const $=mt-J-ka/2;$<st&&(st=Math.max(0,$))};for(const H of m)H!==O&&b(H.x,H.z,1.5);for(const H of o)b(H.x,H.z,Math.max(H.halfX,H.halfZ));return F&&b(F.x,F.z,.7),st}return{group:a,pedestrians:g,traffic:m,lanes:_.flat(),rings:_,crossings:s,blocks:x,update:D,positions(){return{player:null,cars:m.map(O=>({x:O.x,z:O.z,yaw:O.yaw})),pedestrians:g.map(O=>({x:O.x,z:O.z,yaw:O.yaw}))}}}}function Q_(i,t){const e=i.root.userData;e.lightMat&&(e.lightMat.emissiveIntensity=.5+2.2*t);for(const n of e.headLights||[])n.intensity=0;e.beamGlow&&(e.beamGlow.material.opacity=.08*t)}const un={bg:"#0d1218",edge:"#22303c",road:"#4a5661",kerb:"#2b3742",sidewalk:"#1d2731",building:"#334455",crossing:"#8d9aa8",player:"#f4f6f8",playerEdge:"#1a2430",car:"#f0b429",parked:"#7c8c9a",traffic:"#5aa9e6",pedestrian:"#7ed6a5"};function tM(i,t,e={}){const n=i.getContext("2d"),s=Yr(),o=t.town,r=i.width,a=e.explored!==!1,l=s.half+6,h=l*2,c=(g,d)=>({px:(g-s.cx+l)/h*r,py:(d-s.cz+l)/h*r}),u=r/h;function p(){n.clearRect(0,0,r,r),n.fillStyle=un.bg,n.fillRect(0,0,r,r);const g=c(s.cx-s.half,s.cz-s.half);n.strokeStyle=un.edge,n.lineWidth=2,n.strokeRect(g.px,g.py,s.outer*u,s.outer*u),n.fillStyle=un.sidewalk;for(const m of o.blocks||[]){const _=c(m.x0,m.z0),v=c(m.x1,m.z1);n.fillRect(_.px,_.py,v.px-_.px,v.py-_.py)}n.fillStyle=un.road;for(const m of o.streetRects||[]){const _=c(m.x-m.halfX,m.z-m.halfZ),v=c(m.x+m.halfX,m.z+m.halfZ);n.fillRect(_.px,_.py,v.px-_.px,v.py-_.py)}n.strokeStyle=un.kerb,n.lineWidth=1,n.setLineDash([3,3]);for(const m of o.streetRects||[]){const _=c(m.x-m.halfX,m.z),v=c(m.x+m.halfX,m.z);n.beginPath(),n.moveTo(_.px,_.py),n.lineTo(v.px,v.py),n.stroke();const E=c(m.x,m.z-m.halfZ),A=c(m.x,m.z+m.halfZ);n.beginPath(),n.moveTo(E.px,E.py),n.lineTo(A.px,A.py),n.stroke()}n.setLineDash([]),n.fillStyle=un.crossing;for(const m of o.crosswalkStripes||[]){const _=c(m.x,m.z),v=Math.max(1.5,.34*u);n.fillRect(_.px-v/2,_.py-v/2,v,v)}n.fillStyle=un.building;for(const m of o.buildings||[]){const _=c(m.x-m.halfX,m.z-m.halfZ),v=c(m.x+m.halfX,m.z+m.halfZ);n.fillRect(_.px,_.py,v.px-_.px,v.py-_.py)}if(a){const m=n.createRadialGradient(r/2,r/2,r*.32,r/2,r/2,r*.7);m.addColorStop(0,"rgba(0,0,0,0)"),m.addColorStop(1,"rgba(0,0,0,0.42)"),n.fillStyle=m,n.fillRect(0,0,r,r)}f=document.createElement("canvas"),f.width=r,f.height=r,f.getContext("2d").drawImage(i,0,0)}let f=null;function x(g,d,m,_){const v=c(g,d);n.beginPath(),n.arc(v.px,v.py,m,0,Math.PI*2),n.fillStyle=_,n.fill()}function M(g){f||p(),n.clearRect(0,0,r,r),n.drawImage(f,0,0);for(const _ of t.vehicles?.cars||[])_!==e.activeCar?.()&&x(_.x,_.z,3.2,un.parked);for(const _ of t.life?.traffic||[])x(_.x,_.z,3.4,un.traffic);for(const _ of t.life?.pedestrians||[])x(_.x,_.z,2.2,un.pedestrian);const d=e.activeCar?.();d&&x(d.x,d.z,4.6,un.car);const m=c(g.x,g.z);n.save(),n.translate(m.px,m.py),n.rotate(-g.yaw),n.beginPath(),n.moveTo(0,-10),n.lineTo(7,8),n.lineTo(0,4),n.lineTo(-7,8),n.closePath(),n.fillStyle=un.player,n.strokeStyle=un.playerEdge,n.lineWidth=2,n.fill(),n.stroke(),n.restore()}return{update:M,drawBase:p,toPx:c,colors:un}}const re={length:2.15,width:.72,wheelR:.34,enterRange:2.6,maxSpeed:30,reverseSpeed:3.2,accel:15,brake:22,drag:.85,steerRate:2.05,minSteerSpeed:1,leanMax:.5,boostMul:1.55,boostDrain:.34,fuelPerMetre:.014,maxFuel:12,seatHeight:.74,eyeHeight:1.28,chaseDistance:5.6,chaseHeight:2.1};let lr=null;function eM(){return lr||(lr={tyre:new St({color:1381914,roughness:.95}),chrome:new St({color:12172998,roughness:.22,metalness:.95}),frame:new St({color:2237482,roughness:.55,metalness:.6}),engine:new St({color:4869460,roughness:.42,metalness:.85}),leather:new St({color:2760985,roughness:.85}),glass:new St({color:16773572,roughness:.15,emissive:16767130,emissiveIntensity:0}),lamp:new St({color:16773312,roughness:.2,emissive:16764807,emissiveIntensity:.4}),tail:new St({color:8002328,roughness:.4,emissive:16722458,emissiveIntensity:.3})},lr)}function lu(i){const t=re.wheelR,e=new Zt,n=[],s=new qt(t,t,.13,20,1,!1);s.rotateZ(Math.PI/2),n.push(s);for(let c=0;c<12;c++){const u=c/12*Math.PI*2;for(const p of[-1,1]){const f=new Dt(.03,.04,.07);f.rotateX(u),f.translate(p*.045,Math.sin(u)*t,Math.cos(u)*t),n.push(f)}}const o=n.map(c=>c.index?c.toNonIndexed():c),r=new ft(ei(o,!1),i.tyre);for(const c of n)c.dispose();const a=[];for(const c of[-1,1]){const u=new qt(t*.3,t*.3,.02,12);u.rotateZ(Math.PI/2),u.translate(c*.07,0,0),a.push(u);const p=new mi(t*.68,.018,5,14);p.rotateY(Math.PI/2),p.translate(c*.072,0,0),a.push(p)}for(let c=0;c<8;c++){const u=c/8*Math.PI*2,p=new Dt(.012,.012,t*.9);p.rotateX(u),a.push(p)}const l=a.map(c=>c.index?c.toNonIndexed():c),h=new ft(ei(l,!1),i.chrome);for(const c of a)c.dispose();return e.add(r,h),e.traverse(c=>{c.isMesh&&(c.castShadow=!0,c.receiveShadow=!0)}),e}function Sf(i={},t=4862756){const e=eM(),n=new Zt;n.name="bike";const s=i.length??re.length,o=i.seatHeight??re.seatHeight,r=new So({color:t,roughness:.34,metalness:.3,clearcoat:.9,clearcoatRoughness:.12,envMapIntensity:1.1}),a=new St({color:i.trim??9080726,roughness:.4,metalness:.8}),l=lu(e);l.position.set(0,re.wheelR,s*.42);const h=lu(e);h.position.set(0,re.wheelR,-s*.42),n.add(l,h);const c=[],u=(I,N=.028)=>new qt(N,N,I,7),p=.2;for(const I of[-p,p]){const N=u(s*.52);N.rotateX(Math.PI/2),N.translate(I*.35,o*.86,-s*.04),c.push(N);const Z=u(s*.56);Z.rotateX(-.8),Z.translate(I*.35,o*.5,s*.1),c.push(Z);const O=u(s*.4);O.rotateX(1.15),O.translate(I*.35,o*.62,-s*.26),c.push(O)}const f=u(.26,.04);f.rotateX(.5),f.translate(0,o*.92,s*.32),c.push(f);const x=u(s*.36,.035);x.rotateX(Math.PI/2),x.translate(0,re.wheelR*.95,-s*.28),c.push(x);const M=new ft(ei(c.map(I=>I.index?I.toNonIndexed():I),!1),e.frame);for(const I of c)I.dispose();n.add(M);const g=[];for(const I of[-.13,.13]){const N=u(s*.46,.022);N.rotateX(.42),N.translate(I,re.wheelR+s*.19,s*.37),g.push(N)}const d=new ft(ei(g.map(I=>I.index?I.toNonIndexed():I),!1),e.chrome);for(const I of g)I.dispose();n.add(d);const m=new xe(.28,14,10);m.scale(.9,.72,1.5);const _=new ft(m,r);_.position.set(0,o*1.02,s*.12),n.add(_);const v=new Dt(.3,.1,s*.34),E=new ft(v,e.leather);E.position.set(0,o*1,-s*.2),n.add(E);const A=new Dt(.32,.34,s*.24),C=new ft(A,e.engine);C.position.set(0,o*.58,-s*.02),n.add(C);for(const I of[.12,.06,0]){const N=new ft(new Dt(.4,.02,s*.22),e.engine);N.position.set(0,o*.58+I,-s*.02),n.add(N)}const P=[];for(const I of[.16,.2]){const N=new qt(.035,.045,s*.62,8);N.rotateX(Math.PI/2-.1),N.translate(I,o*.4,-s*.22),P.push(N)}const y=new ft(ei(P.map(I=>I.index?I.toNonIndexed():I),!1),e.chrome);for(const I of P)I.dispose();n.add(y);const S=new mi(re.wheelR*1.12,.05,5,12,Math.PI*.9),D=new ft(S,r);D.rotation.y=Math.PI/2,D.rotation.z=.5,D.position.set(0,re.wheelR,s*.42);const k=new ft(S,r);k.rotation.y=Math.PI/2,k.rotation.z=.9,k.position.set(0,re.wheelR,-s*.42),n.add(D,k);const Y=new ft(new qt(.11,.1,.14,12),a);Y.rotation.x=Math.PI/2,Y.position.set(0,o*.95,s*.46);const w=new ft(new Di(.1,12),e.lamp);w.position.set(0,o*.95,s*.535),n.add(Y,w);const R=new ft(new Dt(.16,.06,.05),e.tail);R.position.set(0,o*.98,-s*.46),n.add(R);const z=new ft(new qt(.018,.018,.62,6),e.frame);z.rotation.z=Math.PI/2,z.position.set(0,o*1.16,s*.34),n.add(z);const V=new rf(16769707,0,34,.55,.6,1.6);return V.position.set(0,o*.95,s*.5),V.target.position.set(0,.2,s*.5+8),n.add(V,V.target),n.traverse(I=>{I.isMesh&&(I.castShadow=!0,I.receiveShadow=!0)}),n.userData={frontWheel:l,rearWheel:h,paint:r,trim:a,lampLens:w,tail:R,beam:V,tank:_,seat:E,restPose:{tankY:_.position.y,tankZ:_.position.z},model:i},n}function nM(i,t){i?.userData?.paint&&i.userData.paint.color.setHex(t)}function iM({colliders:i=[],heightAt:t=ee}={}){const e=new Zt;e.name="bikes";const n=i;let s=[];function o(m){s=m||[]}function r(m,_){for(const v of s)if(m>v.x-v.halfX&&m<v.x+v.halfX&&_>v.z-v.halfZ&&_<v.z+v.halfZ)return!0;return!1}const a=[];let l=null;function h(m,_){return Re(m,_,t)}function c(m,_,v,E){const A=Math.abs(Math.cos(E))*re.width/2+Math.abs(Math.sin(E))*re.length/2,C=Math.abs(Math.sin(E))*re.width/2+Math.abs(Math.cos(E))*re.length/2,P=[{x:_,z:v,halfX:A,halfZ:C}];for(const y of P)if(kn(y.x,y.z,.35,n))return!0;if(s.length&&!r(_,v)){let S=!1;for(const D of s)if(_>D.x-D.halfX-2.2&&_<D.x+D.halfX+2.2&&v>D.z-D.halfZ-2.2&&v<D.z+D.halfZ+2.2){S=!0;break}if(!S)return!0}return!1}function u({x:m,z:_,yaw:v=0,model:E={},colour:A=9194031}){const C=Sf(E,A),P={mesh:C,x:m,z:_,y:h(m,_)+.02,yaw:v,speed:0,steer:0,lean:0,driver:!1,halfX:re.width/2,halfZ:re.length/2,fuel:re.maxFuel,damage:0,boosting:!1,model:E,colour:A,smokeTimer:0};return C.position.set(P.x,P.y,P.z),C.rotation.y=P.yaw,e.add(C),a.push(P),P}function p(m){const _=a.indexOf(m);_>=0&&a.splice(_,1),e.remove(m.mesh),m.mesh.traverse(v=>{v.isMesh&&(v.geometry?.dispose(),(v.material===m.mesh.userData.paint||v.material===m.mesh.userData.trim)&&v.material.dispose())}),l===m&&(l=null)}function f(m,_=re.enterRange){let v=null,E=_;for(const A of a){const C=Math.hypot(A.x-m.x,A.z-m.z);C<E&&(E=C,v=A)}return v}function x(m){l=m,m.driver=!0,m.speed=0,m.steer=0,m.lean=0}function M(m,_=null){m.driver=!1,m.speed=0,l===m&&(l=null);const v=[{ox:Math.cos(m.yaw)*1.1,oz:-Math.sin(m.yaw)*1.1},{ox:-Math.cos(m.yaw)*1.1,oz:Math.sin(m.yaw)*1.1},{ox:-Math.sin(m.yaw)*1.6,oz:-Math.cos(m.yaw)*1.6}];for(const E of v){const A=m.x+E.ox,C=m.z+E.oz;if(!kn(A,C,.45,n))return{x:A,z:C}}return{x:m.x,z:m.z}}function g(m,_,v,E,A=!1){const C=m.fuel>.02,P=C?v:Math.min(0,v),y=re.maxSpeed*(1-m.damage*.45),S=A&&C&&m.damage<.85&&P>0;if(P>0){const O=(m.model.accel??re.accel)*(S?m.model.boost??re.boostMul:1);m.speed+=O*_}else if(P<0)m.speed>0?m.speed-=re.brake*_:m.speed-=re.accel*.5*_;else{const O=re.drag*_*(5+Math.abs(m.speed)*.7);m.speed>0?m.speed=Math.max(0,m.speed-O):m.speed=Math.min(0,m.speed+O)}const D=S?y*(m.model.boost??re.boostMul):y;m.speed=Math.max(-re.reverseSpeed,Math.min(D,m.speed)),m.boosting=S;const k=Math.min(1,Math.abs(m.speed)/re.minSteerSpeed),Y=m.speed>=0?1:-1;m.steer+=(E-m.steer)*Math.min(1,_*9);const w=re.steerRate*k*Y;m.yaw-=m.steer*w*_;const R=-m.steer*re.leanMax*Math.min(1,Math.abs(m.speed)/13);m.lean+=(R-m.lean)*Math.min(1,_*6);const z=m.x+Math.sin(m.yaw)*m.speed*_,V=m.z+Math.cos(m.yaw)*m.speed*_;let I=!1;if(c(m,z,V,m.yaw)){const O=Math.abs(m.speed);m.speed*=.15,O>6&&(m.damage=Math.min(1,m.damage+O*.006)),I=!0}else{m.x=z,m.z=V;const O=Math.abs(m.speed)*_;m.fuel=Math.max(0,m.fuel-O*re.fuelPerMetre)}if(v!==0&&Math.abs(m.speed)<.4){if(m.jam=(m.jam||0)+_,m.jam>.35)for(const O of[1,-1]){const F=z+Math.cos(m.yaw)*O*.4,G=V-Math.sin(m.yaw)*O*.4;if(!c(m,F,G,m.yaw)){m.x=F,m.z=G,m.speed=.5*Math.sign(v||1),m.jam=0;break}}}else m.jam=0;m.y=h(m.x,m.z)+.02,m.mesh.position.set(m.x,m.y,m.z),m.mesh.rotation.set(0,m.yaw,0),m.mesh.rotateZ(m.lean);const N=m.speed*_/re.wheelR,Z=m.mesh.userData;return Z.frontWheel&&(Z.frontWheel.rotation.x+=N,Z.frontWheel.rotation.y=m.steer*.4),Z.rearWheel&&(Z.rearWheel.rotation.x+=N),Z.tail&&(Z.tail.emissiveIntensity=v<0&&m.speed>.5?1.8:.3),{speed:m.speed,fuel:m.fuel,damage:m.damage,boosting:S,lean:m.lean,hit:I}}function d(m,_){const v=m.mesh.userData;v.beam&&(v.beam.intensity=18*_),v.lampLens&&(v.lampLens.emissiveIntensity=.3+1.8*_)}return{group:e,bikes:a,BIKE:re,addBike:u,removeBike:p,nearestBike:f,enter:x,exit:M,drive:g,collidesAt:c,setDrivableStreets:o,onStreet:r,setLights:d,get active(){return l}}}function cu(i,t,e){const n=new pf({canvas:i,antialias:!0,alpha:!0});n.setPixelRatio(Math.min(window.devicePixelRatio,2)),n.outputColorSpace=sn;const s=new _c,o=new on(35,1,.1,60);o.position.set(0,e,t),o.lookAt(0,e*.55,0);const r=new Ds(16773853,3);r.position.set(2.5,5,5),s.add(r);const a=new Ds(9419007,1.5);a.position.set(-5,3,1),s.add(a);const l=new Ds(16767392,1.1);l.position.set(-1,4,-6),s.add(l),s.add(new af(16777215,.55));const h=new Zt;s.add(h);function c(){const u=i.clientWidth||240,p=i.clientHeight||240,f=Math.min(window.devicePixelRatio||1,2);i.width===Math.round(u*f)&&i.height===Math.round(p*f)||(n.setSize(u,p,!1),o.aspect=u/p,o.updateProjectionMatrix())}return{renderer:n,scene:s,camera:o,turntable:h,resize:c}}function sM(i){const t=cu(i.figureCanvas,4.2,1.5),e=cu(i.carCanvas,6.6,2.4),n=_f();t.turntable.add(n.root);let s=null;const o=new Zt;e.turntable.add(o);const r=new St({color:2240575,roughness:.9});for(const[m,_]of[[t,.5],[e,2.3]]){const v=new ft(new qt(_,_,.04,32),r);v.position.y=.02,m.turntable.add(v)}let a=null,l=null,h=null,c=0,u=!1;function p(m){u=!!m}function f(m){!m||m.id===a||(a=m.id,n.setOutfit(m),n.reset(),t.turntable.rotation.y=0,c=0)}function x(m,_){if(m){if(s&&m.id===l){_!==void 0&&_!==h&&(h=_,nM(s,_));return}l=m.id,h=_,s&&(o.remove(s),s.traverse(v=>{v.geometry&&v.geometry.dispose(),v.material===s.userData?.paint&&v.material.dispose()})),s=Sf(m,_??9194031),s.position.set(0,.02,0),o.add(s),e.turntable.rotation.y=0,c=0}}function M(m){x(m,m.colour)}function g(m){if(u)return;const _=Math.min(m,.1);c+=_,t.turntable.rotation.y=c*.7,e.turntable.rotation.y=c*.5+Math.PI*.72,n.animate(_,0,!0);for(const v of[t,e])v.resize(),v.renderer.render(v.scene,v.camera)}function d(){u=!0;for(const m of[t,e])m.scene.traverse(_=>{if(_.geometry&&_.geometry.dispose(),_.material)for(const v of Array.isArray(_.material)?_.material:[_.material])v.dispose()}),m.renderer.dispose();s&&(s.traverse(m=>{if(m.geometry&&m.geometry.dispose(),m.material)for(const _ of Array.isArray(m.material)?m.material:[m.material])_.dispose()}),s=null)}return{setOutfit:f,setBike:x,setCar:M,update:g,dispose:d,setPaused:p}}const Xl=[{id:"camp",name:"Survivor Camp",blurb:"Wake by the fire on the edge of the dead town.",spawn:"camp"},{id:"town",name:"Dead Town",blurb:"The plaza, the fountain and the empty main street.",spawn:"town"},{id:"harbor",name:"Harbor Road",blurb:"The drowned outer street on the north edge.",spawn:"harbor"}],ql=[{id:"dawn",name:"Dawn",hour:6.4},{id:"overcast",name:"Overcast",hour:11},{id:"dusk",name:"Dusk",hour:19},{id:"night",name:"Night",hour:23.5}],Yl=[{id:"drifter",name:"Drifter",blurb:"Worn brown leather, grey shirt.",jacket:4863011,shirt:7040886,trousers:2829619,skin:13209451,hair:2760984,shoe:1513500,patch:9206354},{id:"reaper",name:"Reaper",blurb:"Black leather, blood-red lining.",jacket:1908258,shirt:8004130,trousers:2303273,skin:13209451,hair:1709843,shoe:1052948,patch:11051162},{id:"ranger",name:"Ranger",blurb:"Olive canvas duster and khaki.",jacket:4147758,shirt:9078112,trousers:7168068,skin:12089941,hair:3811866,shoe:2761497,patch:10259294},{id:"nightowl",name:"Night Owl",blurb:"Charcoal coat, pale hair.",jacket:2369070,shirt:3817290,trousers:2040102,skin:13869444,hair:14275268,shoe:1184535,patch:7175052}],Zl=[{id:"restorer",name:"Restorer",blurb:"Long-fork cruiser. Heavy, fast in a straight line.",length:2.15,width:.72,seatHeight:.74,maxSpeed:30,accel:15,boost:1.55,tank:2763825,trim:9080726},{id:"copper",name:"Copper",blurb:"Chop-style frame, copper tank, loud pipes.",length:2.25,width:.7,seatHeight:.71,maxSpeed:32,accel:13,boost:1.62,tank:9067051,trim:4866104},{id:"scrapper",name:"Scrapper",blurb:"Short-wheelbase dirt build. Quick out of the corners.",length:2,width:.66,seatHeight:.8,maxSpeed:28,accel:18,boost:1.5,tank:4672826,trim:3093289}],$l=[{id:"rust",name:"Rust",colour:9194031},{id:"matte",name:"Matte Black",colour:2039844},{id:"olive",name:"Olive Drab",colour:5134903},{id:"bone",name:"Bone White",colour:12169890},{id:"navy",name:"Harbor Navy",colour:2833750},{id:"crimson",name:"Crimson",colour:8004649}],jl=[{id:"sidearm",name:"Sidearm",blurb:"Pistol with three spare magazines.",weapons:["pistol","bat"],ammo:{pistol:36}},{id:"scattergun",name:"Scattergun",blurb:"Shotgun, loud and short-ranged. Pistol as backup.",weapons:["shotgun","pistol","bat"],ammo:{shotgun:14,pistol:18}},{id:"hunter",name:"Hunter",blurb:"Crossbow: quiet enough to keep a horde asleep.",weapons:["crossbow","pistol","bat"],ammo:{crossbow:12,pistol:18}}],Kl=[{id:"easy",name:"Easy",damage:.55,enemyHealth:.8,loot:1.4,horde:28},{id:"normal",name:"Normal",damage:1,enemyHealth:1,loot:1,horde:40},{id:"hard",name:"Hard",damage:1.7,enemyHealth:1.35,loot:.75,horde:48}],hu={map:"camp",time:"overcast",outfit:"drifter",bike:"restorer",colour:"rust",loadout:"sidearm",difficulty:"normal"},oM=i=>Xl.find(t=>t.id===i)||Xl[0],wf=i=>ql.find(t=>t.id===i)||ql[0],Lr=i=>Yl.find(t=>t.id===i)||Yl[0],Ur=i=>Zl.find(t=>t.id===i)||Zl[0],zr=i=>$l.find(t=>t.id===i)||$l[0],bf=i=>jl.find(t=>t.id===i)||jl[0],bo=i=>Kl.find(t=>t.id===i)||Kl[1];function rM(i){try{const t=localStorage.getItem(i);if(!t)return{...hu};const e=JSON.parse(t);return{map:oM(e.map).id,time:wf(e.time).id,outfit:Lr(e.outfit).id,bike:Ur(e.bike).id,colour:zr(e.colour).id,loadout:bf(e.loadout).id,difficulty:bo(e.difficulty).id}}catch{return{...hu}}}function aM(i,t){try{localStorage.setItem(i,JSON.stringify(t))}catch{}}const uu={normal:{name:"Freaker",height:1.78,health:60,speed:2.2,sprint:6.2,damage:9,attackRange:1.5,attackRate:1.15,sight:26,hearing:18,smell:9,climb:.9,scale:1,xp:1},fast:{name:"Sprinter",height:1.66,health:42,speed:3,sprint:9,damage:7,attackRange:1.4,attackRate:.85,sight:30,hearing:22,smell:11,climb:1.1,scale:.94,xp:2},brute:{name:"Brute",height:2.15,health:190,speed:1.8,sprint:4.4,damage:22,attackRange:2,attackRate:1.7,sight:22,hearing:16,smell:8,climb:.6,scale:1.22,xp:5}},lM=.42;let cr=null;function cM(){return cr||(cr={skin:new St({color:14212306,roughness:.72}),cloth:new St({color:1710872,roughness:.99}),hair:new St({color:1184016,roughness:.96}),eye:new St({color:2757648,roughness:.6,emissive:16734762,emissiveIntensity:1.1})},cr)}function hM(i){const t=cM(),e=new Zt;e.name="freakers";const n={torso:new Dt(.5,.62,.28),head:new xe(.155,8,6),leg:new Dt(.16,.72,.18),arm:new Dt(.12,.66,.13),eye:new Dt(.05,.03,.02)};n.leg.translate(0,-.36,0),n.arm.translate(0,-.33,0);const s=new Cn(n.torso,t.cloth,i),o=new Cn(n.head,t.skin,i),r=new Cn(n.leg,t.cloth,i),a=new Cn(n.leg,t.cloth,i),l=new Cn(n.arm,t.skin,i),h=new Cn(n.arm,t.skin,i),c=new Cn(n.eye,t.eye,i),u=[s,o,r,a,l,h,c];for(const v of u)v.frustumCulled=!1,v.instanceMatrix.setUsage(Bu),v.count=0,v.castShadow=!0,v.receiveShadow=!0,e.add(v);new Fe;const p=new X,f=new Pi,x=new he,M=new he,g=new X;function d(v,E){const A=E.scale,C=E.y,P=Math.sin(E.phase)*(E.moving?.9:.05),y=Math.sin(E.phase+.4)*(E.moving?.7:.05),S=Math.abs(Math.sin(E.phase))*.045*(E.moving?1:0);f.setFromEuler(new Ce(0,E.yaw,0)),p.set(E.x,C,E.z),g.set(A,A,A),x.compose(p,f,g);const D=(R,z,V,I,N=0,Z=0)=>{M.makeRotationFromEuler(new Ce(N,0,Z)),M.setPosition(z,V,I);const O=new he().multiplyMatrices(x,M);R.setMatrixAt(v,O)},k=E.moving?.26:.12,Y=E.moving?.1:.05,w=.72+S;D(s,0,w+.28,-.04,k),D(o,0,w+.56-Y,.2,k+.16),D(r,-.13,w,0,P),D(a,.13,w,0,-P),D(l,-.31,w+.5-Y,.14,y-k,-.12),D(h,.31,w+.5-Y,.14,-y-k,.12),D(c,0,w+.56-Y+.02,.31,k+.16)}function m(v){for(const E of u)E.count=v,E.instanceMatrix.needsUpdate=!0}function _(){for(const v of u)v.geometry?.dispose(),v.dispose?.()}return{group:e,writeSlot:d,commit:m,dispose:_,capacity:i,parts:n}}function uM({colliders:i=[],nests:t=[],hordeSize:e=40,seed:n=4411,difficulty:s={enemyHealth:1,damage:1}}={}){const o=gi(n),r=150,a=hM(r),l=[],h=new Zt;h.name="freakerSystem",h.add(a.group);const c=i;let u=new X,p=0,f=0,x=0,M=null,g=null,d=s;function m(N){d=N||{enemyHealth:1,damage:1}}function _(N){u.copy(N)}function v(N){p=Math.max(0,Math.min(1,N))}function E(N){x=Math.max(0,N)}function A(N,Z,O){let F=0;for(const G of S.members)G.dead||G.state==="chase"||Math.hypot(G.x-N,G.z-Z)>O||(G.state="chase",G.alert=1,F++);return F>0&&(f=Math.min(1,f+.4)),F}function C({attack:N,kill:Z}={}){N&&(M=N),Z&&(g=Z)}function P(N,Z,O=.35){for(const F of c)if(Math.abs(N-F.x)<F.halfX+O&&Math.abs(Z-F.z)<F.halfZ+O)return!0;return!1}function y({x:N,z:Z,type:O="normal",home:F=null,sleeping:G=!1,horde:ht=!1}){const st=uu[O]||uu.normal,b={id:l.length,type:O,def:st,x:N,z:Z,y:Re(N,Z,ee),yaw:o()*Math.PI*2,health:st.health*d.enemyHealth,maxHealth:st.health*d.enemyHealth,state:G?"sleep":"wander",phase:o()*Math.PI*2,moving:!1,scale:st.scale*(.94+o()*.12),home:F||{x:N,z:Z},horde:ht,dead:!1,attackCd:0,alert:0,wanderTarget:null,wanderTimer:0,climbTimer:0};return l.push(b),b}const S={centre:new X,target:new X,timer:0,members:[]};function D(N){S.centre.copy(N),S.members=[];for(let Z=0;Z<e;Z++){const O=o()*Math.PI*2,F=2+o()*9,G=Z%14===0?"brute":Z%5===0?"fast":"normal",ht=y({x:N.x+Math.cos(O)*F,z:N.z+Math.sin(O)*F,type:G,home:{x:N.x,z:N.z},sleeping:!0,horde:!0});S.members.push(ht)}}function k(N){const Z=N.count??7,O=[];for(let F=0;F<Z;F++){const G=o()*Math.PI*2,ht=.8+o()*3.2,st=F===0?"brute":o()<.35?"fast":"normal",b=y({x:N.x+Math.cos(G)*ht,z:N.z+Math.sin(G)*ht,type:st,home:{x:N.x,z:N.z},sleeping:!0});b.nest=N,O.push(b)}return N.members=O,N.sleeping=O.length,N}function Y(N){if(!(!N||N.woken)){N.woken=!0;for(const Z of N.members||[])!Z.dead&&Z.state==="sleep"&&(Z.state="chase");N.onWake&&N.onWake()}}function w(N,Z,O,F=1){for(const G of l){if(G.dead)continue;const ht=Math.hypot(G.x-N,G.z-Z);ht<O&&(G.alert=Math.max(G.alert,F*(1-ht/O)),(G.state==="sleep"||G.state==="wander")&&(G.state="chase"))}}function R(N,Z,O=!1){return N.dead?!1:(N.health-=Z,N.alert=1,N.state!=="chase"&&(N.state="chase"),N.health<=0?(N.dead=!0,N.state="dead",N.nest&&(N.nest.alive=(N.nest.alive??N.nest.members.length)-1),g&&g(N,O),!0):!1)}function z(N,Z){const O=u.x,F=u.z;x>0&&(x=Math.max(0,x-N));const G=x>0;for(const b of S.members)b.dead||b.state!=="sleep"&&(b.state==="chase"&&(f=Math.min(1,f+N*.15)),b.alert=Math.max(b.alert,f),f>.3&&b.state==="wander"&&(b.state="chase"));if(f>.2){for(const b of S.members){if(b.dead||b.state==="sleep")continue;Math.hypot(b.x-O,b.z-F)>70&&(b.state="wander",b.alert=f*.5)}f=Math.max(0,f-N*.02)}else if(S.timer-=N,S.timer<=0){S.timer=4+o()*4;const b=o()*Math.PI*2,H=4+o()*12;S.target.set(S.centre.x+Math.cos(b)*H,0,S.centre.z+Math.sin(b)*H)}let ht=0;for(const b of l){if(b.dead)continue;ht++;const H=O-b.x,j=F-b.z,J=Math.hypot(H,j)||1e-4;if(!G){if(b.state==="sleep"){let it=Math.atan2(H,j)-b.yaw;for(;it>Math.PI;)it-=Math.PI*2;for(;it<-Math.PI;)it+=Math.PI*2;const ot=J<b.def.sight&&Math.abs(it)<1.1;(J<4.5||ot||p>.35&&J<b.def.hearing)&&(b.nest?Y(b.nest):(b.state="chase",b.alert=1))}else if(b.state!=="chase"){let it=Math.atan2(H,j)-b.yaw;for(;it>Math.PI;)it-=Math.PI*2;for(;it<-Math.PI;)it+=Math.PI*2;const ot=J<b.def.sight&&Math.abs(it)<1.1,ct=p>.25&&J<b.def.hearing*p,xt=J<b.def.smell;(ot||ct||xt)&&(b.state="chase",b.alert=1,b.nest&&Y(b.nest))}}let tt=0,ut=b.yaw;if(b.state==="chase")tt=(J<28?b.def.sprint:b.def.speed)*(b.def.climb,1),J<b.def.attackRange&&(tt=0),ut=Math.atan2(H,j);else if(b.state==="wander"){if(b.wanderTimer-=N,!b.wanderTarget||b.wanderTimer<=0){b.wanderTimer=3+o()*5;const ct=o()*Math.PI*2,xt=4+o()*10;b.wanderTarget={x:b.home.x+Math.cos(ct)*xt,z:b.home.z+Math.sin(ct)*xt}}const $=b.wanderTarget.x-b.x,it=b.wanderTarget.z-b.z;Math.hypot($,it)>.6&&(tt=b.def.speed*.55,ut=Math.atan2($,it))}let mt=ut-b.yaw;for(;mt>Math.PI;)mt-=Math.PI*2;for(;mt<-Math.PI;)mt+=Math.PI*2;const U=b.state==="chase"?6:2.2;if(b.yaw+=Math.max(-U*N,Math.min(U*N,mt)),tt>.01){const $=b.x+Math.sin(b.yaw)*tt*N,it=b.z+Math.cos(b.yaw)*tt*N;if(!P($,it,.3))b.x=$,b.z=it;else{const ot=b.id%2===0?1:-1,ct=b.x+Math.cos(b.yaw)*ot*1.2*N*6,xt=b.z-Math.sin(b.yaw)*ot*1.2*N*6;P(ct,xt,.3)?b.yaw+=ot*1.5*N:(b.x=ct,b.z=xt)}b.moving=!0,b.phase+=N*(2.2+tt*.9)}else b.moving=!1,b.phase+=N*.6;b.attackCd=Math.max(0,b.attackCd-N),b.state==="chase"&&J<b.def.attackRange&&b.attackCd<=0&&(b.attackCd=b.def.attackRate,M&&M(b.def.damage*d.damage,b)),b.y=Re(b.x,b.z,ee)}for(let b=0;b<l.length;b+=1){const H=l[b];if(!H.dead)for(let j=b+1;j<l.length;j+=1){const J=l[j];if(J.dead)continue;const tt=J.x-H.x,ut=J.z-H.z,mt=tt*tt+ut*ut,U=lM*2;if(mt>1e-4&&mt<U*U){const $=Math.sqrt(mt),it=(U-$)*.5,ot=tt/$,ct=ut/$;P(H.x-ot*it,H.z-ct*it,.2)||(H.x-=ot*it,H.z-=ct*it),P(J.x+ot*it,J.z+ct*it,.2)||(J.x+=ot*it,J.z+=ct*it)}}}let st=0;for(const b of l)b.dead||st>=r||(a.writeSlot(st,b),st++);return a.commit(st),{alive:ht,hordeAlert:f}}function V(N,Z,O=80){let F=null,G=O;for(const ht of l){if(ht.dead)continue;const st=ht.x-N.x,b=ht.y+ht.def.height*.72-N.y,H=ht.z-N.z,j=st*Z.x+b*Z.y+H*Z.z;if(j<0||j>G)continue;const J=st-Z.x*j,tt=b-Z.y*j,ut=H-Z.z*j,mt=J*J+tt*tt+ut*ut,U=.52*ht.scale;mt<U*U&&(F=ht,G=j)}return F?{freaker:F,distance:G}:null}function I(){a.dispose()}return{group:h,freakers:l,horde:S,pool:a,spawnFreaker:y,spawnHorde:D,spawnNest:k,wakeNest:Y,alertNear:w,damage:R,raycast:V,update:z,setPlayer:_,setNoise:v,setGrace:E,alertHordeByNoise:A,setCallbacks:C,setDifficulty:m,dispose:I,get hordeAlert(){return f},setHordeAlert(N){f=N}}}const fu={pistol:{name:"Pistol Ammo",cap:120,icon:"ammo",stack:!0},shotgun:{name:"Shells",cap:60,icon:"ammo",stack:!0},crossbow:{name:"Bolts",cap:40,icon:"ammo",stack:!0},scrap:{name:"Scrap",cap:200,icon:"scrap",stack:!0},fuel:{name:"Fuel",cap:12,icon:"fuel",stack:!0},bandage:{name:"Bandage",cap:10,icon:"bandage",stack:!0},medkit:{name:"Medkit",cap:5,icon:"medkit",stack:!0},food:{name:"Canned Food",cap:10,icon:"food",stack:!0},molotov:{name:"Molotov",cap:8,icon:"molotov",stack:!0},bat:{name:"Baseball Bat",cap:1,icon:"melee",stack:!1}},Xn={bat:{id:"bat",name:"Baseball Bat",ammo:null,melee:!0,damage:34,range:2.15,fireRate:.52,spread:0,recoil:.03,mag:0,reload:0,noise:4,shotPellets:1,zoom:1},pistol:{id:"pistol",name:"Pistol",ammo:"pistol",damage:26,headMult:3.2,range:90,fireRate:.19,spread:.008,recoil:.014,mag:12,reload:1.4,noise:46,shotPellets:1,zoom:1.25},shotgun:{id:"shotgun",name:"Shotgun",ammo:"shotgun",damage:13,headMult:1.6,range:42,fireRate:.78,spread:.055,recoil:.045,mag:6,reload:2.1,noise:70,shotPellets:8,zoom:1.1},crossbow:{id:"crossbow",name:"Crossbow",ammo:"crossbow",damage:95,headMult:2.4,range:70,fireRate:1.1,spread:.002,recoil:.02,mag:1,reload:1.7,noise:5,silent:!0,shotPellets:1,zoom:1.9}},Jl=[{id:"bandage",name:"Bandage",blurb:"Stop the bleeding. Heals 25 health.",cost:{scrap:2},yield:{bandage:1}},{id:"molotov",name:"Molotov",blurb:"Throw a burning bottle. Burns a crowd.",cost:{scrap:3,fuel:1},yield:{molotov:1}},{id:"bolts",name:"Crossbow Bolts",blurb:"Three bolts, fletched by hand.",cost:{scrap:2},yield:{crossbow:3}},{id:"medkit",name:"Medkit",blurb:"Full patch-up. Heals 90 health.",cost:{bandage:2,scrap:4},yield:{medkit:1}}],ro=[{id:"nest",name:"Clear the Nest",brief:"A nest of freakers is holed up in the ruined block on the south street. Burn it out.",steps:[{text:"Reach the nest",type:"reach",marker:"nest"},{text:"Clear the nest",type:"clearNest"}],reward:{scrap:12,bandage:2,pistol:18}},{id:"fuel",name:"Bring the Fuel",brief:"The camp generator is dry. Find a fuel can and carry it back to the camp.",steps:[{text:"Carry fuel back to camp",type:"carryFuel"}],reward:{medkit:1,fuel:2,shotgun:8}},{id:"horde",name:"Run for the Bridge",brief:"The horde is up. Get to the bridge and hold it long enough to lose them.",steps:[{text:"Reach the bridge",type:"reach",marker:"bridge"},{text:"Survive the horde",type:"surviveHorde"}],reward:{scrap:20,medkit:1,crossbow:6}}],du=Object.fromEntries(ro.map(i=>[i.id,i])),fM={car:[{item:"scrap",min:1,max:4,w:30},{item:"fuel",min:1,max:1,w:16},{item:"bandage",min:1,max:1,w:14},{item:"food",min:1,max:1,w:12},{item:"pistol",min:3,max:9,w:20}],crate:[{item:"scrap",min:2,max:5,w:26},{item:"pistol",min:4,max:10,w:18},{item:"shotgun",min:2,max:5,w:14},{item:"crossbow",min:2,max:4,w:12},{item:"fuel",min:1,max:2,w:16},{item:"bandage",min:1,max:2,w:14}],house:[{item:"scrap",min:1,max:6,w:24},{item:"bandage",min:1,max:2,w:22},{item:"food",min:1,max:2,w:22},{item:"medkit",min:1,max:1,w:6},{item:"pistol",min:2,max:6,w:16}],nest:[{item:"scrap",min:3,max:8,w:30},{item:"fuel",min:1,max:2,w:20},{item:"medkit",min:1,max:1,w:14},{item:"crossbow",min:4,max:8,w:18}],fuelcan:[{item:"fuel",min:2,max:3,w:100}]};function dM({camera:i,scene:t,getFreakers:e,getSurvival:n,onMessage:s,onNoise:o}){const r=new Zt;r.name="combat",t.add(r);const a=gi(7717);new lf;const l=new X,h=new X,c={weaponId:"pistol",equipped:!1,cooldown:0,reloading:0,aiming:!1,aimBlend:0,mag:{},recoil:{x:0,y:0},firing:!1};for(const b of Object.keys(Xn))c.mag[b]=Xn[b].mag||0;const u=[],p=new Ne({color:8064780,transparent:!0,opacity:.9,depthWrite:!1});new Ne({color:12105390,transparent:!0,opacity:.7,depthWrite:!1});const f=new Ne({color:16771496,transparent:!0,opacity:.85,depthWrite:!1,blending:Ri}),x=new Ne({color:16765562,transparent:!0,opacity:.95,depthWrite:!1,blending:Ri});function M(b,H){const j=b.distanceTo(H);if(j<.5)return;const J=new qt(.012,.012,j,5,1,!0);J.translate(0,-j/2,0);const tt=new ft(J,f.clone());tt.position.copy(b),tt.lookAt(H),tt.rotateX(Math.PI/2),r.add(tt),u.push({mesh:tt,life:.07,max:.07,kind:"tracer"})}function g(b){for(let H=0;H<4;H++){const j=new ft(new xe(.035+a()*.03,5,4),p.clone());j.position.copy(b);const J=new X(a()-.5,a()*.6,a()-.5).normalize();j.userData.vel=J.multiplyScalar(1.6+a()*1.6),r.add(j),u.push({mesh:j,life:.34,max:.34,kind:"blood",gravity:!0})}}let d=new ti(16766346,0,9,2);i.add(d),d.position.set(.22,-.12,-.9);const m=new ft(new Di(.06,10),x);m.visible=!1,m.position.set(.26,-.2,-.95),i.add(m);const _={},v=new St({color:2830134,roughness:.45,metalness:.7}),E=new St({color:1645601,roughness:.9}),A=new St({color:4863526,roughness:.85}),C=new St({color:9080726,roughness:.3,metalness:.9}),P=.42,y={x:.22,y:-.19,z:-.46},S={x:.1,y:-.14,z:-.42};function D(){const b=new Zt,H=new ft(new Dt(.022,.026,.082),v);H.position.set(0,0,-.02);const j=new ft(new Dt(.013,.013,.04),v);j.position.set(0,.002,-.072);const J=new ft(new Dt(.019,.05,.024),E);return J.position.set(0,-.036,.007),J.rotation.x=.28,b.add(H,j,J),b}function k(){const b=new Zt,H=new ft(new qt(.016,.016,.3,8),v);H.rotation.x=Math.PI/2,H.position.set(0,.01,-.08);const j=new ft(new Dt(.045,.07,.22),A);return j.position.set(0,-.02,.12),j.rotation.x=.16,b.add(H,j),b}function Y(){const b=new Zt,H=new ft(new Dt(.032,.04,.28),A);H.position.set(0,-.01,-.03);const j=new ft(new Dt(.28,.018,.028),C);return j.position.set(0,.01,-.14),b.add(H,j),b}function w(){const b=new Zt,H=new ft(new qt(.009,.02,.38,8),A);H.rotation.x=.6,H.position.set(0,.02,-.16);const j=new ft(new qt(.011,.011,.075,8),E);return j.rotation.x=.6,j.position.set(0,-.06,.01),b.add(H,j),b}_.bat=w(),_.pistol=D(),_.shotgun=k(),_.crossbow=Y();for(const b of Object.keys(_)){const H=_[b];H.position.set(y.x,y.y,y.z),H.scale.setScalar(P),H.visible=!1,i.add(H)}function R(b){c.equipped=!!b,V()}function z(b){Xn[b]&&(c.weaponId=b,c.reloading=0,V())}function V(){const b=!!c.riding,H=c.equipped&&(!b||c.aiming);for(const j of Object.keys(_))_[j].visible=H&&c.weaponId===j}function I(b){const H=!!b;H!==!!c.riding&&(c.riding=H,V())}function N(){const b=Xn[c.weaponId];if(!b||b.melee||c.reloading>0)return!1;const j=n().count(b.ammo);return b.mag-c.mag[c.weaponId]<=0||j<=0?!1:(c.reloading=b.reload,!0)}function Z(){const b=Xn[c.weaponId],H=n(),j=b.mag-c.mag[c.weaponId],J=Math.min(j,H.count(b.ammo));J>0&&(H.take(b.ammo,J),c.mag[c.weaponId]+=J),c.reloading=0}function O(){if(c.cooldown>0||c.reloading>0)return{hit:!1,cooling:!0};const b=Xn[c.weaponId];if(!b)return{hit:!1};if(n(),!b.melee){if(c.mag[c.weaponId]<=0)return N()?{hit:!1,reloading:!0}:(s&&s(`Out of ${b.name} ammo`),{hit:!1,empty:!0});c.mag[c.weaponId]-=1}c.cooldown=b.fireRate,c.firing=!0,c.recoil.x+=b.recoil,c.recoil.y+=(a()-.5)*b.recoil*.8,o&&o(b.noise,i.position),i.getWorldPosition(l),i.getWorldDirection(h);const H=e();let j={hit:!1};if(b.melee){let ut=null;if(H)for(const mt of H.freakers){if(mt.dead)continue;const U=mt.x-l.x,$=mt.z-l.z,it=Math.hypot(U,$);if(!(it>b.range||(U*h.x+$*h.z)/(it||1)<.35)){ut={freaker:mt,distance:it};break}}if(ut){const mt=ut.freaker,U=Math.random()<.15,$=H.damage(mt,b.damage*(U?2:1),U);g(new X(mt.x,mt.y+mt.def.height*.7,mt.z)),j={hit:!0,killed:$,target:mt.id}}return j}let J=!1,tt=!1;for(let ut=0;ut<b.shotPellets;ut++){const mt=h.clone(),U=b.spread;mt.x+=(a()-.5)*U*2,mt.y+=(a()-.5)*U*2,mt.z+=(a()-.5)*U*2,mt.normalize();const $=H?H.raycast(l,mt,b.range):null;if($){const ot=$.freaker,ct=l.y+mt.y*$.distance,xt=ot.y+ot.def.height*.78*ot.scale,gt=ct>xt,_t=b.damage*(gt?b.headMult??2:1),Bt=H.damage(ot,_t,gt),Ft=new X(ot.x,ct,ot.z);g(Ft),M(l.clone().addScaledVector(mt,.6),Ft),J=!0,Bt&&(tt=!0);continue}const it=l.clone().addScaledVector(mt,b.range);M(l.clone().addScaledVector(mt,.6),it)}return m.visible=!0,d.intensity=6,c.flashTimer=.055,j={hit:J,killed:tt},j}function F(b,H,j=12){if(!n().take("molotov",1))return!1;if(!b)return!0;const tt=new ft(new xe(.14,8,6),new St({color:4151850,emissive:16747068,emissiveIntensity:1.2,roughness:.5}));tt.position.copy(b);const ut=b.clone().addScaledVector(H,j);ut.y=Math.max(.12,ut.y+.05);const mt=new ti(16751172,4.5,12,1.8);return mt.position.copy(ut),r.add(tt,mt),u.push({mesh:tt,life:.45,max:.45,kind:"bottle",target:ut}),u.push({mesh:mt,life:4.5,max:4.5,kind:"fire",target:ut}),o&&o(70,ut),!0}function G(b){c.cooldown=Math.max(0,c.cooldown-b),c.reloading>0&&(c.reloading-=b,c.reloading<=0&&Z()),c.flashTimer>0&&(c.flashTimer-=b,c.flashTimer<=0&&(m.visible=!1,d.intensity=0,c.firing=!1)),c.recoil.x*=Math.pow(1e-4,b),c.recoil.y*=Math.pow(1e-4,b);const H=c.aiming?1:0;c.aimBlend+=(H-c.aimBlend)*Math.min(1,b*10);const j=c.aiming;j!==!!c.lastAiming&&(c.lastAiming=j,V());const J=_[c.weaponId];if(J){const tt=Xn[c.weaponId],ut=1+c.aimBlend*((tt.zoom??1.25)-1),mt=y.x+(S.x-y.x)*c.aimBlend,U=y.y+(S.y-y.y)*c.aimBlend,$=y.z+(S.z-y.z)*c.aimBlend;J.position.x=mt,J.position.y=U+Math.sin(performance.now()*.002)*.004,J.position.z=$,J.rotation.z=.05*c.aimBlend,J.userData.zoom=ut}for(let tt=u.length-1;tt>=0;tt--){const ut=u[tt];ut.life-=b;const mt=Math.max(0,ut.life/ut.max);ut.kind==="blood"&&ut.mesh.userData.vel&&(ut.mesh.position.addScaledVector(ut.mesh.userData.vel,b),ut.mesh.userData.vel.y-=6*b),ut.mesh.material&&ut.mesh.material.opacity!==void 0&&(ut.mesh.material.opacity=mt*.9),ut.kind==="fire"&&(ut.mesh.intensity=4.5*mt),ut.life<=0&&(r.remove(ut.mesh),ut.mesh.geometry&&ut.mesh.geometry.dispose(),ut.mesh.material&&ut.mesh.material.dispose&&ut.mesh.material.dispose(),u.splice(tt,1))}}function ht(){const b=Xn[c.weaponId];return{weaponId:c.weaponId,weapon:b,mag:b.melee?0:c.mag[c.weaponId],magSize:b.mag,reloading:c.reloading>0,aiming:c.aiming,aimBlend:c.aimBlend,cooldown:c.cooldown,equipped:c.equipped,recoil:c.recoil}}function st(b){c.aiming=!!b}return{group:r,state:c,viewmodels:_,setEquipped:R,setWeapon:z,setRiding:I,reload:N,fire:O,throwMolotov:F,setAiming:st,update:G,getState:ht,WEAPONS:Xn}}function pM({difficulty:i="normal"}={}){const t={};for(const g of Object.keys(fu))t[g]=0;const e={items:t,health:100,maxHealth:100,stamina:100,maxStamina:100,fuel:6,maxFuel:12,difficulty:i,lootMul:1,alive:!0,bleed:0,lastDamageAt:-999};function n(g){e.difficulty=g,e.lootMul=g?.loot??1}n(i);function s(g,d=1){const m=fu[g];if(!m)return 0;const _=m.cap-(e.items[g]||0),v=Math.max(0,Math.min(_,Math.floor(d)));return e.items[g]=(e.items[g]||0)+v,v}function o(g,d=1){const m=e.items[g]||0;return m<d?!1:(e.items[g]=m-d,!0)}const r=g=>e.items[g]||0;function a(g,d=Math.random){const m=fM[g];if(!m)return[];const _=[],v=g==="fuelcan"?1:1+(d()<.35?1:0),E=m.reduce((A,C)=>A+C.w,0);for(let A=0;A<v;A++){let C=d()*E,P=m[0];for(const k of m)if(C-=k.w,C<=0){P=k;break}if(!P)continue;const y=P.min+Math.floor(d()*(P.max-P.min+1)),S=Math.max(1,Math.round(y*e.lootMul)),D=s(P.item,S);D>0&&_.push({item:P.item,count:D})}return _}function l(g){if(!e.alive)return 0;const d=Math.max(0,g);return e.health=Math.max(0,e.health-d),e.lastDamageAt=performance.now()/1e3,e.health<=0&&(e.alive=!1),d}function h(g){e.health=Math.min(e.maxHealth,e.health+g)}function c(g){return g==="bandage"&&r("bandage")>0?e.health>=e.maxHealth?null:(o("bandage",1),h(25),e.bleed=0,"Bandaged 25 health"):g==="medkit"&&r("medkit")>0?e.health>=e.maxHealth?null:(o("medkit",1),h(90),e.bleed=0,"Medkit: 90 health restored"):g==="food"&&r("food")>0?(o("food",1),e.stamina=e.maxStamina,h(10),"Ate the can. Stamina refilled"):g==="fuel"&&r("fuel")>0?e.fuel>=e.maxFuel?null:(o("fuel",1),e.fuel=Math.min(e.maxFuel,e.fuel+3),"Fuel: 3 litres added to the tank"):null}function u(g){const d=Jl.find(m=>m.id===g);return d?Object.entries(d.cost).every(([m,_])=>r(m)>=_):!1}function p(g){const d=Jl.find(_=>_.id===g);if(!d||!u(g))return null;for(const[_,v]of Object.entries(d.cost))o(_,v);const m=[];for(const[_,v]of Object.entries(d.yield)){const E=s(_,v);E&&m.push({item:_,count:E})}return m}function f(g){return e.stamina<=0?!1:(e.stamina=Math.max(0,e.stamina-g),!0)}function x(){e.health=e.maxHealth,e.stamina=e.maxStamina,e.alive=!0,e.bleed=0}function M(){return{health:e.health,stamina:e.stamina,fuel:e.fuel,items:{...e.items},alive:e.alive}}return{state:e,add:s,take:o,count:r,rollLoot:a,damage:l,heal:h,use:c,canCraft:u,craft:p,spendStamina:f,reset:x,snapshot:M,setDifficulty:n,weapons:Xn}}function mM({onComplete:i,onObjective:t}={}){const e={activeId:ro[0].id,step:0,done:{},progress:{},complete:!1,hordeTimer:0};function n(){return du[e.activeId]||ro[0]}function s(){return n().steps[e.step]||null}function o(){if(e.complete)return"All missions complete — the island is yours";const M=n(),g=s();return g?`${M.name}: ${g.text}`:M.name}function r(M){if(e.complete)return null;const g=s();if(!g)return null;if(g.marker==="nest"&&M.nests?.length){const d=M.nests[0];return{x:d.x,z:d.z,label:"Nest"}}return g.marker==="bridge"&&M.bridge?{x:M.bridge.x,z:M.bridge.z,label:"Bridge"}:g.type==="carryFuel"&&M.camp?{x:M.camp.hotspot.x,z:M.camp.hotspot.z,label:"Camp"}:null}function a(){const M=n();e.step+1<M.steps.length?(e.step+=1,t&&t(o(),M.id)):l()}function l(){const M=n();e.done[M.id]=!0,i&&i(M);const g=ro.find(d=>!e.done[d.id]);g?(e.activeId=g.id,e.step=0,t&&t(o(),g.id)):(e.complete=!0,t&&t(o(),null))}function h(M,g,d=null){const m=s();return m&&m.type==="reach"&&m.marker===M&&d&&Math.hypot(g.x-d.x,g.z-d.z)<7?(a(),!0):!1}function c(){const M=s();return M?M.type==="reach"&&M.marker==="nest"?(a(),s()?.type==="clearNest"&&a(),!0):M.type==="clearNest"?(a(),!0):!1:!1}function u(M,g){return s()?.type==="carryFuel"&&M&&g?(a(),!0):!1}function p(M,g){return s()?.type!=="surviveHorde"?!1:(g&&(e.hordeTimer+=M),e.hordeTimer>=40?(a(),!0):!1)}function f(M){return!du[M]||e.done[M]?!1:(e.activeId=M,e.step=0,t&&t(o(),M),!0)}function x(){return{activeId:e.activeId,step:e.step,done:{...e.done},complete:e.complete,text:o(),hordeTimer:e.hordeTimer}}return{state:e,activeDef:n,currentStep:s,objectiveText:o,markerFor:r,reportReach:h,reportNestCleared:c,reportCarryFuel:u,reportHordeSurvived:p,select:f,snapshot:x,advance:a,MISSIONS:ro}}function gM({spots:i=[],nestPoints:t=[],fuelPoints:e=[],seed:n=3319}={}){const s=gi(n),o=new Zt;o.name="scavenge";const r=[],a=new Ne({color:14270586,transparent:!0,opacity:0,depthWrite:!1});function l({x:f,z:x,kind:M="crate",searched:g=!1}){const d=Re(f,x,ee),m=new ft(new Tc(.55,.72,16),a.clone());m.rotation.x=-Math.PI/2,m.position.set(f,d+.03,x),o.add(m);const _={id:r.length,x:f,z:x,y:d,kind:M,searched:g,ring:m};return r.push(_),_}for(const f of i)l(f);for(const f of t)l({x:f.x,z:f.z,kind:"nest"});for(const f of e)l({x:f.x,z:f.z,kind:"fuelcan"});function h(f,x=3.2){let M=null,g=x;for(const d of r){if(d.searched)continue;const m=Math.hypot(d.x-f.x,d.z-f.z);m<g&&(g=m,M=d)}return M}function c(f,x){return!f||f.searched?[]:(f.searched=!0,f.ring&&(f.ring.visible=!1),x.rollLoot(f.kind,s))}function u(f,x,M){const g=.16+Math.sin(x*2.2)*.08;for(const d of r)d.searched||(d.ring.material.opacity=g,d.ring.scale.setScalar(.96+Math.sin(x*2.2+d.id)*.04))}function p(){for(const f of r)f.searched=!1,f.ring&&(f.ring.visible=!0)}return{group:o,containers:r,addContainer:l,nearest:h,search:c,update:u,reset:p}}const pu=[{id:"bosco",name:"Bosco",role:"Camp boss",lines:["You look half-dead, drifter. Sit a spell before the freakers find you.","The nest on the south street is crawling. Clear it and we can breathe again.","Fuel first, always fuel. The generator will not run on prayers."]},{id:"mira",name:"Mira",role:"Mechanic",lines:["That bike of yours is held together by rust and stubbornness.","Bring me scrap and I will keep you rolling.","Push the nitro and you will get there first, and louder."]},{id:"yuri",name:"Yuri",role:"Cook",lines:["It is not much, but a can of beans beats an empty gut.","Eat. You cannot outrun a brute on an empty stomach."]}];function xM(i=5134903){const t=new Zt,e=new St({color:i,roughness:.95}),n=new St({color:4864812,roughness:.9}),s=new Dt(2.4,.06,2.2);for(const r of[-1,1]){const a=new ft(s,e);a.position.set(r*.72,.62,0),a.rotation.z=r*-.82,t.add(a)}const o=new ft(new qt(.04,.04,2.4,6),n);return o.rotation.x=Math.PI/2,o.position.set(0,1.2,0),t.add(o),t.traverse(r=>{r.isMesh&&(r.castShadow=!0,r.receiveShadow=!0)}),t}function vM(){const i=new Zt,t=new St({color:6052437,roughness:.95}),e=new St({color:3878692,roughness:.95}),n=[];for(let l=0;l<9;l++){const h=l/9*Math.PI*2,c=new xe(.14,6,5);c.translate(Math.cos(h)*.5,.1,Math.sin(h)*.5),n.push(c)}const s=new ft(ei(n.map(l=>l.index?l.toNonIndexed():l)),t);for(const l of n)l.dispose();i.add(s);for(let l=0;l<3;l++){const h=new ft(new qt(.05,.05,.8,6),e);h.rotation.set(.6,l*1.1,.4),h.position.y=.2,i.add(h)}const o=new Ne({color:16751164,transparent:!0,opacity:.85,depthWrite:!1,blending:Ri,side:qe}),r=[];for(let l=0;l<3;l++){const h=new ft(new ni(.16-l*.03,.55,6),o.clone());h.position.set((l-1)*.1,.35,l%2*.05),i.add(h),r.push(h)}const a=new ti(16747066,5.5,16,1.8);return a.position.set(0,.7,0),i.add(a),i.userData={flames:r,light:a},i.traverse(l=>{l.isMesh&&(l.castShadow=!0)}),i}function _M({colliders:i=[],hotspot:t={x:0,z:0}}={}){const e=new Zt;e.name="camp";const n=Re(t.x,t.z,ee),s=vM();s.position.set(t.x,n,t.z),e.add(s);const o=[[t.x+5.4,t.z-2.2,1.2],[t.x-5,t.z-3,-1.4],[t.x-4.4,t.z+4.2,-2.2]];for(const[v,E,A]of o){const C=xM(5134903);C.position.set(v,Re(v,E,ee),E),C.rotation.y=A,e.add(C),i.push({x:v,z:E,halfX:1.5,halfZ:1.5})}const r=new St({color:4869458,roughness:.6,metalness:.6}),a=new ft(new qt(.05,.07,5.2,6),r);a.position.set(t.x+1.6,n+2.6,t.z-3.4),e.add(a);const l=new ft(new Dt(1.5,.08,.8),new St({color:5916210,roughness:.9}));l.position.set(t.x+1,n+.72,t.z-2.6),e.add(l);const h=new ft(new Dt(1.3,.7,.08),r);h.position.set(t.x+1,n+.36,t.z-2.6),e.add(h),i.push({x:t.x+1,z:t.z-3,halfX:.9,halfZ:1});const c=new ft(new Dt(.34,.24,.2),new St({color:2895668,roughness:.5,metalness:.5,emissive:2779706,emissiveIntensity:.4}));c.position.set(t.x+1,n+.88,t.z-2.6),e.add(c);const u=new St({color:8013094,roughness:.85,metalness:.3});for(let v=0;v<3;v++){const E=new ft(new qt(.32,.32,.9,10),u),A=t.x-2.6+v*.75,C=t.z-3.2;E.position.set(A,Re(A,C,ee)+.45,C),e.add(E),i.push({x:A,z:C,halfX:.4,halfZ:.4})}const p=[],f=[new St({color:5267578,roughness:.9}),new St({color:6965818,roughness:.9}),new St({color:4872768,roughness:.9})],x=new St({color:13209451,roughness:.85});pu.forEach((v,E)=>{const A=E/pu.length*Math.PI*2+.6,C=3.2,P=t.x+Math.cos(A)*C,y=t.z+Math.sin(A)*C,S=new Zt,D=new ft(new Hn(.24,.85,4,8),f[E%f.length]);D.position.y=1;const k=new ft(new xe(.17,8,6),x);k.position.y=1.68;const Y=new ft(new Dt(.32,.72,.22),f[E%f.length]);Y.position.y=.42,S.add(D,k,Y),S.position.set(P,Re(P,y,ee),y),S.rotation.y=Math.atan2(t.x-P,t.z-y),S.traverse(w=>{w.isMesh&&(w.castShadow=!0,w.receiveShadow=!0)}),e.add(S),i.push({x:P,z:y,halfX:.4,halfZ:.4}),p.push({...v,x:P,z:y,mesh:S,talked:!1})});const M=new ft(new Dt(.1,.7,1.4),new St({color:6969914,roughness:.9}));M.position.set(t.x+6.4,n+1.5,t.z+3),M.rotation.y=.5,e.add(M);const g=new ft(new qt(.06,.06,1.6,6),r);g.position.set(t.x+6.4,n+.8,t.z+3),e.add(g);const d=27.5;function m(v,E){const A=s.userData;for(let C=0;C<A.flames.length;C++){const P=A.flames[C],y=1+Math.sin(E*(7+C*1.7)+C)*.14;P.scale.set(1/y,y,1),P.material.opacity=.7+Math.sin(E*(9+C))*.15}A.light.intensity=5.2+Math.sin(E*11)*.9+Math.sin(E*5.3)*.6}function _(v,E=3){let A=null,C=E;for(const P of p){const y=Math.hypot(P.x-v.x,P.z-v.z);y<C&&(C=y,A=P)}return A}return{group:e,hotspot:t,fire:s,radio:c,npcs:p,nearestNpc:_,update:m,HALF:d}}function MM(i=2600){const t=new Zt;t.name="rain";const e=new Ii(.012,.62),n=new Ne({color:11123916,transparent:!0,opacity:.38,depthWrite:!1,side:qe,blending:Zi}),s=new Cn(e,n,i);s.frustumCulled=!1,s.instanceMatrix.setUsage(Bu),s.visible=!1,t.add(s);const o=new Float32Array(i),r=new Float32Array(i),a=new Float32Array(i),l=new Float32Array(i),h=new Float32Array(i),c=26,u=26;function p(_){o[_]=(Math.random()*2-1)*c,r[_]=Math.random()*u,a[_]=(Math.random()*2-1)*c,l[_]=16+Math.random()*12,h[_]=.7+Math.random()*.8}for(let _=0;_<i;_++)p(_);const f=new Fe;let x=0,M=0;function g(_){x=Math.max(0,Math.min(1,_)),M=Math.round(i*x),s.visible=M>0,s.count=M}function d(_,v,E=.35){if(M<=0)return;const A=v.x,C=v.y,P=v.z;for(let y=0;y<M;y++){r[y]-=l[y]*_,o[y]+=E*l[y]*_*.16;let S=o[y]-A,D=a[y]-P;S>c?S-=c*2:S<-c&&(S+=c*2),D>c?D-=c*2:D<-c&&(D+=c*2),r[y]<C-4&&(r[y]+=u),f.position.set(A+S,r[y],P+D),f.rotation.set(0,0,-E*.22),f.scale.set(1,h[y],1),f.updateMatrix(),s.setMatrixAt(y,f.matrix)}s.instanceMatrix.needsUpdate=!0}function m(){e.dispose(),n.dispose(),s.dispose()}return{group:t,mesh:s,setIntensity:g,update:d,dispose:m,get intensity(){return x}}}function yM(i,{colliders:t=[],heightAt:e=null,seed:n=9137,keepClear:s=[]}={}){const o=gi(n),r=s||[];function a(R,z,V=4){for(const I of r)if(Math.hypot(R-I.x,z-I.z)<V)return!0;return!1}const l=new Zt;l.name="decay";const h=i.baseY??Q.groundLevel,c=Q.cx,u=Q.cz,p=27.5,f={plank:new St({color:5916210,roughness:.92}),plankDark:new St({color:4010020,roughness:.95}),rubble:new St({color:7170659,roughness:.96}),brick:new St({color:7031354,roughness:.93}),concrete:new St({color:8092276,roughness:.94}),rust:new St({color:8013094,roughness:.88,metalness:.25}),cloth:new St({color:5001536,roughness:.98}),growth:new St({color:4280371,roughness:.96}),growthDark:new St({color:3095078,roughness:.97}),bark:new St({color:4864812,roughness:.97}),leaf:new St({color:4016684,roughness:.95})},x=new Ei,M={castShadow:!0,receiveShadow:!0},g=new Ce;new X,new X;function d(R,z,V,I,N,Z=0,O=0,F=0,G=1,ht=1,st=1){const b=z.clone();b.scale(G,ht,st),g.set(Z,O,F);const H=new Pi().setFromEuler(g);b.applyQuaternion(H),b.translate(V,I,N),x.add(R,b,null,null,M),b.dispose()}const m=new Dt(1,1,1),_=new qt(.5,.5,1,8),v=new Ro(.5,0);function E(R,z,V=1.2){for(const I of t){if(I.halfX<2.5||I.halfZ<2.5){if(Math.abs(R-I.x)<I.halfX+V&&Math.abs(z-I.z)<I.halfZ+V)return!0;continue}if(Math.abs(R-I.x)<I.halfX+V&&Math.abs(z-I.z)<I.halfZ+V)return!0}return!1}const A=(i.buildings||[]).filter(R=>R.halfX>=2.5&&R.halfZ>=2.5);let C=0;for(const R of A){const z=[{nx:0,nz:1,x:R.x,z:R.z+R.halfZ,span:R.halfX,ry:0},{nx:0,nz:-1,x:R.x,z:R.z-R.halfZ,span:R.halfX,ry:Math.PI},{nx:1,nz:0,x:R.x+R.halfX,z:R.z,span:R.halfZ,ry:Math.PI/2},{nx:-1,nz:0,x:R.x-R.halfX,z:R.z,span:R.halfZ,ry:-Math.PI/2}];for(const V of z){const I=Math.max(1,Math.floor(V.span*2/4.2));for(let N=0;N<I;N++){const Z=o();if(Z>.62)continue;const O=-V.span+(N+.5)*(V.span*2/I),F=V.x+(V.nz!==0?O:0)+V.nx*.06,G=V.z+(V.nx!==0?O:0)+V.nz*.06,ht=h+1.7;if(Z<.42){d(f.plankDark,m,F,ht,G,0,V.ry,0,1.5,1.35,.09);const st=2+Math.floor(o()*2);for(let b=0;b<st;b++){const H=ht-.45+b*.42+o()*.08,j=(o()-.5)*.28;d(f.plank,m,F+V.nx*.09,H,G+V.nz*.09,0,V.ry,j,1.62,.19,.07)}C+=1}else{d(f.plankDark,m,F,ht,G,0,V.ry,0,1.5,1.35,.05);for(let st=0;st<3;st++){const b=F+(V.nz!==0?(o()-.5)*1.1:0),H=G+(V.nx!==0?(o()-.5)*1.1:0);d(f.rubble,m,b,ht+(o()-.5)*.8,H,o()*3,o()*3,o()*3,.3,.34,.06)}}}}}let P=0;for(const R of A){if(o()>.45)continue;const z=Math.floor(o()*4),V=(o()*2-1)*.6;let I=R.x,N=R.z;z===0?N+=R.halfZ:z===1?N-=R.halfZ:z===2?I+=R.halfX:I-=R.halfX,z<2?I+=V*R.halfX:N+=V*R.halfZ;const Z=.55+o()*.5,O=o()*Math.PI;d(f.concrete,m,I,h+.5,N,Z,O,0,2.2+o(),.36,2+o()),d(f.brick,m,I,h+.12,N,0,O,0,2.4,.28,2.2);for(let F=0;F<7;F++)d(f.rubble,m,I+(o()-.5)*3.4,h+.12+o()*.3,N+(o()-.5)*3.4,o()*3,o()*3,o()*3,.25+o()*.5,.18+o()*.3,.22+o()*.5);P+=1}let y=0;const S=(R,z)=>{if(E(R,z,1.6)||a(R,z,17))return;const V=o()*Math.PI*2,I=5+o()*4,N=e?e(R,z):h;for(let Z=0;Z<5;Z++){const O=(Z/4-.5)*I,F=.5-Z*.06;d(f.bark,_,R+Math.sin(V)*O,N+F*.8+.05,z+Math.cos(V)*O,Math.PI/2+(o()-.5)*.15,V,0,F*2,I/4.6,F*2)}for(let Z=0;Z<6;Z++){const O=o()*Math.PI*2,F=.6+o()*1.6;d(f.leaf,v,R+Math.cos(O)*F,N+.28+o()*.3,z+Math.sin(O)*F,o(),o(),o(),.7+o()*.6,.5+o()*.4,.7+o()*.6)}for(let Z=0;Z<5;Z++){const O=(Z/4-.5)*I*.95;t.push({x:R+Math.sin(V)*O,z:z+Math.cos(V)*O,halfX:.85,halfZ:.85})}y+=1};for(let R=0;R<26;R++){const z=o()*Math.PI*2,V=6+o()*p*1.7;S(c+Math.cos(z)*V,u+Math.sin(z)*V)}let D=0;for(let R=0;R<12;R++){const z=o()*Math.PI*2,V=8+o()*p*1.4,I=c+Math.cos(z)*V,N=u+Math.sin(z)*V;if(E(I,N,2.4)||a(I,N,13))continue;const Z=o()*Math.PI*2,O=e?e(I,N):h,F=3.2+o()*1.6;for(const G of[-1,1])d(f.plankDark,m,I+Math.cos(Z)*G*F*.45,O+.7,N-Math.sin(Z)*G*F*.45,0,Z,0,.16,1.5,.16);for(let G=0;G<4;G++)d(f.plank,m,I,O+.35+G*.34,N,(o()-.5)*.18,Z,(o()-.5)*.1,F,.2,.1);for(let G=0;G<3;G++)d(f.cloth,m,I+(o()-.5)*F*.7,O+.16,N+(o()-.5)*.5,0,Z+o()*.4,0,.6,.28,.42);t.push({x:I,z:N,halfX:F*.5,halfZ:.42}),D+=1}let k=0;for(let R=0;R<150;R++){const z=o()*Math.PI*2,V=o()*p*1.9,I=c+Math.cos(z)*V,N=u+Math.sin(z)*V;if(E(I,N,.6)||a(I,N,4.5))continue;const Z=e?e(I,N):h,O=o();if(O<.34)for(let F=0;F<5;F++)d(f.rubble,v,I+(o()-.5)*1.4,Z+.12+o()*.2,N+(o()-.5)*1.4,o()*3,o()*3,o()*3,.25+o()*.4,.2+o()*.3,.25+o()*.4);else if(O<.6)d(f.rust,m,I,Z+.06,N,(o()-.5)*.2,o()*3,(o()-.5)*.2,.9+o()*1.2,.05,.7+o()*1);else if(O<.82){const F=o()<.5;d(f.plankDark,_,I,Z+(F?.12:.36),N,F?0:Math.PI/2,o()*3,0,.9,.28,.9)}else d(f.plankDark,m,I,Z+.3,N,0,o()*3,0,.62,.62,.62);k+=1}let Y=0;for(let R=0;R<260;R++){const z=o()*Math.PI*2,V=4+o()*p*2,I=c+Math.cos(z)*V,N=u+Math.sin(z)*V;if(Math.abs(I-c)<6&&Math.abs(N-u)<6&&o()<.7||E(I,N,.4)||a(I,N,4))continue;const Z=e?e(I,N):h,O=o()<.5?f.growth:f.growthDark,F=.5+o()*.9;d(O,v,I,Z+.22*F,N,o(),o()*3,o(),F*1.3,F*.85,F*1.2),o()<.5&&d(O,v,I+(o()-.5)*.7,Z+.16*F,N+(o()-.5)*.7,o(),o()*3,o(),F*.9,F*.7,F*.9),Y+=1}const w=x.build(l);for(const R of w)R.matrixAutoUpdate=!1;return m.dispose(),_.dispose(),v.dispose(),{group:l,colliders:t,stats:{boarded:C,collapses:P,fallen:y,barricades:D,debris:k,bushes:Y,meshes:w.length}}}function SM({root:i=document}={}){const t=st=>i.getElementById(st),e=t("hud-health"),n=t("hud-health-fill"),s=t("hud-stamina-fill"),o=t("hud-fuel-fill"),r=t("hud-fuel-val"),a=t("hud-ammo"),l=t("hud-ammo-reserve"),h=t("hud-weapon"),c=t("hud-speed"),u=t("hud-mode"),p=t("hud-objective"),f=t("hud-clock"),x=t("hud-compass-cards"),M=t("hud-compass"),g=t("inventory"),d=t("inventory-list"),m=t("craft-list"),_=t("game-over"),v=t("map-screen"),E=t("map-canvas"),A=t("toast"),C=t("prompt"),P=t("prompt-text"),y=t("prompt-key");let S=null;E&&(E.width=420,E.height=420,S=E.getContext("2d"));let D=0,k=null,Y=!1,w=!1;function R(st,b=2.4){A&&(A.textContent=st,A.hidden=!1,D=b)}function z(st,b){if(C){if(!b){C.hidden=!0;return}C.hidden=!1,y&&(y.textContent=st),P&&(P.textContent=b)}}function V(st,b,H,j){const J=t("minimap");if(!J)return;const tt=J.getContext("2d"),ut=J.width,mt=J.height,U=ut/2,$=mt/2,it=1.35;tt.clearRect(0,0,ut,mt),tt.fillStyle="rgba(18, 22, 26, 0.85)",tt.fillRect(0,0,ut,mt);const ot=b.x,ct=b.z,xt=_t=>U+(_t-ot)*it,gt=_t=>$+(_t-ct)*it;if(st.town?.buildings){tt.fillStyle="rgba(70, 78, 84, 0.85)";for(const _t of st.town.buildings)tt.fillRect(xt(_t.x-_t.halfX),gt(_t.z-_t.halfZ),_t.halfX*2*it,_t.halfZ*2*it)}if(st.nests)for(const _t of st.nests){const Bt=xt(_t.x),Ft=gt(_t.z);(!_t.members||_t.members.filter(T=>!T.dead).length)&&(tt.strokeStyle="#d2402c",tt.lineWidth=2,tt.beginPath(),tt.arc(Bt,Ft,7,0,Math.PI*2),tt.stroke(),tt.fillStyle="rgba(210, 64, 44, 0.5)",tt.beginPath(),tt.arc(Bt,Ft,3,0,Math.PI*2),tt.fill())}if(st.freakers){tt.fillStyle="#e05a3a";let _t=0;for(const Bt of st.freakers.freakers){if(Bt.dead)continue;const Ft=xt(Bt.x),B=gt(Bt.z);if(!(Ft<0||Ft>ut||B<0||B>mt)&&(tt.beginPath(),tt.arc(Ft,B,2.4,0,Math.PI*2),tt.fill(),++_t>120))break}}if(j){const _t=xt(j.x),Bt=gt(j.z),Ft=I(_t,Bt,ut,mt,14);tt.fillStyle="#e8c84a",tt.beginPath(),tt.moveTo(Ft.x,Ft.y-6),tt.lineTo(Ft.x+6,Ft.y),tt.lineTo(Ft.x,Ft.y+6),tt.lineTo(Ft.x-6,Ft.y),tt.closePath(),tt.fill()}if(st.camp){const _t=xt(st.camp.hotspot.x),Bt=gt(st.camp.hotspot.z);tt.fillStyle="#6ec07a",tt.fillRect(_t-4,Bt-4,8,8)}tt.save(),tt.translate(U,$),tt.rotate(-H),tt.fillStyle="#e8f0f4",tt.beginPath(),tt.moveTo(0,-7),tt.lineTo(5,6),tt.lineTo(0,3),tt.lineTo(-5,6),tt.closePath(),tt.fill(),tt.restore()}function I(st,b,H,j,J){return{x:Math.max(J,Math.min(H-J,st)),y:Math.max(J,Math.min(j-J,b))}}function N(st,b,H,j){if(!S)return;const J=S,tt=E.width,ut=E.height;J.clearRect(0,0,tt,ut),J.fillStyle="rgba(14, 17, 21, 0.95)",J.fillRect(0,0,tt,ut);const U=tt/130,$=ot=>tt/2+(ot-40)*U,it=ot=>ut/2+(ot+30)*U;if(st.town?.buildings){J.fillStyle="#3a4249";for(const ot of st.town.buildings)J.fillRect($(ot.x-ot.halfX),it(ot.z-ot.halfZ),ot.halfX*2*U,ot.halfZ*2*U)}if(st.nests){J.strokeStyle="#d2402c",J.lineWidth=2;for(const ot of st.nests)J.beginPath(),J.arc($(ot.x),it(ot.z),8,0,Math.PI*2),J.stroke()}st.camp&&(J.fillStyle="#6ec07a",J.fillRect($(st.camp.hotspot.x)-5,it(st.camp.hotspot.z)-5,10,10)),st.bridge&&(J.fillStyle="#8a94a0",J.fillRect($(st.bridge.x)-12,it(st.bridge.z)-3,24,6)),j&&(J.fillStyle="#e8c84a",J.beginPath(),J.arc($(j.x),it(j.z),6,0,Math.PI*2),J.fill()),J.save(),J.translate($(b.x),it(b.z)),J.rotate(-H),J.fillStyle="#e8f0f4",J.beginPath(),J.moveTo(0,-8),J.lineTo(6,7),J.lineTo(-6,7),J.closePath(),J.fill(),J.restore()}function Z(st,b){if(!d)return;const H=st.state,j=[],J={pistol:"Pistol Ammo",shotgun:"Shells",crossbow:"Bolts",scrap:"Scrap",fuel:"Fuel",bandage:"Bandage",medkit:"Medkit",food:"Canned Food",molotov:"Molotov"};for(const[tt,ut]of Object.entries(H.items))ut&&j.push(`<li><span>${J[tt]||tt}</span><b>${ut}</b></li>`);j.length||j.push("<li><span>Nothing yet</span><b>0</b></li>"),d.innerHTML=j.join(""),m&&(m.innerHTML=Jl.map(tt=>{const ut=Object.entries(tt.cost).map(([U,$])=>`${$} ${J[U]||U}`).join(" + "),mt=Object.entries(tt.cost).every(([U,$])=>(H.items[U]||0)>=$);return`<li class="${mt?"can":""}"><span>${tt.name}</span><small>${ut}</small><button data-craft="${tt.id}" ${mt?"":"disabled"}>Craft</button></li>`}).join(""))}function O({survival:st,combat:b,bike:H,player:j,objective:J,world:tt,clockHour:ut,hourFmt:mt}){const U=st.state;if(n&&(n.style.width=`${U.health/U.maxHealth*100}%`),e&&(e.textContent=Math.round(U.health)),s&&(s.style.width=`${U.stamina/U.maxStamina*100}%`),o&&(o.style.width=`${U.fuel/U.maxFuel*100}%`),r&&(r.textContent=`${U.fuel.toFixed(1)} L`),b){const $=b.getState();k!==$.weaponId&&(k=$.weaponId,h&&(h.textContent=$.weapon.name.toUpperCase())),a&&(a.textContent=$.weapon.melee?"—":String($.mag),a.style.color=!$.weapon.melee&&$.mag===0?"#e05a3a":""),l&&(l.textContent=$.weapon.melee?"":String(U.items[$.weapon.ammo]??0))}if(c){const $=H?Math.round(Math.abs(H.speed)*3.6):0;c.textContent=`${$} km/h`}if(u&&(u.textContent=H?"RIDING":"ON FOOT"),p&&(p.textContent=J||""),f&&(f.textContent=mt),x&&M){const $=(-j.state.yaw*180/Math.PI%360+360)%360,it=M.clientWidth||260;x.style.backgroundPosition=`${-$*(it/360)}px 0`}D>0&&(D-=1/60,D<=0&&A&&(A.hidden=!0))}function F(st,b,H){Y=!!st,g&&(g.hidden=!Y,Y&&Z(b))}function G(st,b,H,j,J){w=!!st,v&&(v.hidden=!w,w&&N(b,H,j,J))}function ht(st,b=""){if(!_)return;_.hidden=!st;const H=t("game-over-detail");H&&(H.textContent=b)}return{toast:R,setPrompt:z,update:O,drawMinimap:V,drawMap:N,refreshInventory:Z,setInventoryOpen:F,setMapOpen:G,setGameOver:ht,get invOpen(){return Y},get mapOpen(){return w}}}class wM extends _c{constructor(){super();const t=new Dt;t.deleteAttribute("uv");const e=new St({side:je}),n=new St,s=new ti(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const o=new ft(t,e);o.position.set(-.757,13.219,.717),o.scale.set(31.713,28.305,28.591),this.add(o);const r=new Cn(t,n,6),a=new Fe;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),r.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),r.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),r.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),r.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),r.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),r.setMatrixAt(5,a.matrix),this.add(r);const l=new ft(t,ys(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);const h=new ft(t,ys(50));h.position.set(-16.109,18.021,-8.207),h.scale.set(.1,2.425,2.751),this.add(h);const c=new ft(t,ys(17));c.position.set(14.904,12.198,-1.832),c.scale.set(.15,4.265,6.331),this.add(c);const u=new ft(t,ys(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);const p=new ft(t,ys(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);const f=new ft(t,ys(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function ys(i){return new Vp({color:0,emissive:16777215,emissiveIntensity:i})}let hr=null,Ha=null;function bM(i){if(hr)return hr;Ha=new Bl(i),Ha.compileEquirectangularShader();const t=new wM;return hr=Ha.fromScene(t,.04).texture,t.dispose?.(),hr}const $i={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class es{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const EM=new Cc(-1,1,1,-1,0,1);class TM extends Ge{constructor(){super(),this.setAttribute("position",new me([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new me([0,2,0,0,2,0],2))}}const AM=new TM;class Zr{constructor(t){this._mesh=new ft(AM,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,EM)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Ef extends es{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Be?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=jn.clone(t.uniforms),this.material=new Be({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Zr(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class mu extends es{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),o=t.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),o.buffers.stencil.setFunc(s.ALWAYS,r,4294967295),o.buffers.stencil.setClear(a),o.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(s.EQUAL,1,4294967295),o.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),o.buffers.stencil.setLocked(!0)}}class CM extends es{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class RM{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new At);this._width=n.width,this._height=n.height,e=new yn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Vn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ef($i),this.copyPass.material.blending=Xe,this.clock=new jp}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,o=this.passes.length;s<o;s++){const r=this.passes[s];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),r.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}mu!==void 0&&(r instanceof mu?n=!0:r instanceof CM&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new At);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class PM extends es{constructor(t,e,n=null,s=null,o=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new It}render(t,e,n){const s=t.autoClear;t.autoClear=!1;let o,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(o=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=s}}const DM={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new It(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Vs extends es{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new At(t.x,t.y):new At(256,256),this.clearColor=new It(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new yn(o,r,{type:Vn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const u=new yn(o,r,{type:Vn});u.texture.name="UnrealBloomPass.h"+c,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const p=new yn(o,r,{type:Vn});p.texture.name="UnrealBloomPass.v"+c,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),o=Math.round(o/2),r=Math.round(r/2)}const a=DM;this.highPassUniforms=jn.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Be({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new At(1/o,1/r),o=Math.round(o/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new X(1,1,1),new X(1,1,1),new X(1,1,1),new X(1,1,1),new X(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=jn.clone($i.uniforms),this.blendMaterial=new Be({uniforms:this.copyUniforms,vertexShader:$i.vertexShader,fragmentShader:$i.fragmentShader,blending:Ri,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new It,this._oldClearAlpha=1,this._basic=new Ne,this._fsQuad=new Zr(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(n,s),this.renderTargetsVertical[o].setSize(n,s),this.separableBlurMaterials[o].uniforms.invSize.value=new At(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,o){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),o&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Vs.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Vs.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=r}_getSeparableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Be({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new At(.5,.5)},direction:{value:new At(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(t){return new Be({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Vs.BlurDirectionX=new At(1,0);Vs.BlurDirectionY=new At(0,1);const ur={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class IM extends es{constructor(){super(),this.uniforms=jn.clone(ur.uniforms),this.material=new kp({name:ur.name,uniforms:this.uniforms,vertexShader:ur.vertexShader,fragmentShader:ur.fragmentShader}),this._fsQuad=new Zr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},fe.getTransfer(this._outputColorSpace)===_e&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===bu?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Eu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Tu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ac?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Cu?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ru?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Au&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const fr={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new At},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new he},cameraProjectionMatrixInverse:{value:new he},cameraWorldMatrix:{value:new he},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new X(-1,-1,-1)},sceneBoxMax:{value:new X(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).DEPTH_SWIZZLING;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).DEPTH_SWIZZLING;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);
			if (depth >= 1.0) {
				discard;
				return;
			}
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				vec3 viewDir = normalize(-viewPos.xyz);
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},dr={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},Va={uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function LM(i=5){const t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=UM(t),n=e.length,s=new Uint8Array(n*4);for(let r=0;r<n;++r){const a=e[r],l=2*Math.PI*a/n,h=new X(Math.cos(l),Math.sin(l),0).normalize();s[r*4]=(h.x*.5+.5)*255,s[r*4+1]=(h.y*.5+.5)*255,s[r*4+2]=127,s[r*4+3]=255}const o=new Mc(s,t,t);return o.wrapS=pi,o.wrapT=pi,o.needsUpdate=!0,o}function UM(i){const t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=t*t,n=Array(e).fill(0);let s=Math.floor(t/2),o=t-1;for(let r=1;r<=e;){if(s===-1&&o===t?(o=t-2,s=0):(o===t&&(o=0),s<0&&(s=t-1)),n[s*t+o]!==0){o-=2,s++;continue}else n[s*t+o]=r++;o++,s--}return n}const pr={defines:{SAMPLES:16,SAMPLE_VECTORS:Tf(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new At},cameraProjectionMatrixInverse:{value:new he},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
		#if DEPTH_VALUE_SOURCE == 1
			return textureLod(tDepth, uv.xy, 0.0).a;
		#else
			return textureLod(tDepth, uv.xy, 0.0).r;
		#endif
		}

		float fetchDepth(const ivec2 uv) {
			#if DEPTH_VALUE_SOURCE == 1
				return texelFetch(tDepth, uv.xy, 0).a;
			#else
				return texelFetch(tDepth, uv.xy, 0).r;
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function Tf(i,t,e){const n=zM(i,t,e);let s="vec3[SAMPLES](";for(let o=0;o<i;o++){const r=n[o];s+=`vec3(${r.x}, ${r.y}, ${r.z})${o<i-1?",":")"}`}return s}function zM(i,t,e){const n=[];for(let s=0;s<i;s++){const o=2*Math.PI*t*s/i,r=Math.pow(s/(i-1),e);n.push(new X(Math.cos(o),Math.sin(o),r))}return n}class NM{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(t,e){let n,s,o;const r=.5*(Math.sqrt(3)-1),a=(t+e)*r,l=Math.floor(t+a),h=Math.floor(e+a),c=(3-Math.sqrt(3))/6,u=(l+h)*c,p=l-u,f=h-u,x=t-p,M=e-f;let g,d;x>M?(g=1,d=0):(g=0,d=1);const m=x-g+c,_=M-d+c,v=x-1+2*c,E=M-1+2*c,A=l&255,C=h&255,P=this.perm[A+this.perm[C]]%12,y=this.perm[A+g+this.perm[C+d]]%12,S=this.perm[A+1+this.perm[C+1]]%12;let D=.5-x*x-M*M;D<0?n=0:(D*=D,n=D*D*this._dot(this.grad3[P],x,M));let k=.5-m*m-_*_;k<0?s=0:(k*=k,s=k*k*this._dot(this.grad3[y],m,_));let Y=.5-v*v-E*E;return Y<0?o=0:(Y*=Y,o=Y*Y*this._dot(this.grad3[S],v,E)),70*(n+s+o)}noise3d(t,e,n){let s,o,r,a;const h=(t+e+n)*.3333333333333333,c=Math.floor(t+h),u=Math.floor(e+h),p=Math.floor(n+h),f=1/6,x=(c+u+p)*f,M=c-x,g=u-x,d=p-x,m=t-M,_=e-g,v=n-d;let E,A,C,P,y,S;m>=_?_>=v?(E=1,A=0,C=0,P=1,y=1,S=0):m>=v?(E=1,A=0,C=0,P=1,y=0,S=1):(E=0,A=0,C=1,P=1,y=0,S=1):_<v?(E=0,A=0,C=1,P=0,y=1,S=1):m<v?(E=0,A=1,C=0,P=0,y=1,S=1):(E=0,A=1,C=0,P=1,y=1,S=0);const D=m-E+f,k=_-A+f,Y=v-C+f,w=m-P+2*f,R=_-y+2*f,z=v-S+2*f,V=m-1+3*f,I=_-1+3*f,N=v-1+3*f,Z=c&255,O=u&255,F=p&255,G=this.perm[Z+this.perm[O+this.perm[F]]]%12,ht=this.perm[Z+E+this.perm[O+A+this.perm[F+C]]]%12,st=this.perm[Z+P+this.perm[O+y+this.perm[F+S]]]%12,b=this.perm[Z+1+this.perm[O+1+this.perm[F+1]]]%12;let H=.6-m*m-_*_-v*v;H<0?s=0:(H*=H,s=H*H*this._dot3(this.grad3[G],m,_,v));let j=.6-D*D-k*k-Y*Y;j<0?o=0:(j*=j,o=j*j*this._dot3(this.grad3[ht],D,k,Y));let J=.6-w*w-R*R-z*z;J<0?r=0:(J*=J,r=J*J*this._dot3(this.grad3[st],w,R,z));let tt=.6-V*V-I*I-N*N;return tt<0?a=0:(tt*=tt,a=tt*tt*this._dot3(this.grad3[b],V,I,N)),32*(s+o+r+a)}noise4d(t,e,n,s){const o=this.grad4,r=this.simplex,a=this.perm,l=(Math.sqrt(5)-1)/4,h=(5-Math.sqrt(5))/20;let c,u,p,f,x;const M=(t+e+n+s)*l,g=Math.floor(t+M),d=Math.floor(e+M),m=Math.floor(n+M),_=Math.floor(s+M),v=(g+d+m+_)*h,E=g-v,A=d-v,C=m-v,P=_-v,y=t-E,S=e-A,D=n-C,k=s-P,Y=y>S?32:0,w=y>D?16:0,R=S>D?8:0,z=y>k?4:0,V=S>k?2:0,I=D>k?1:0,N=Y+w+R+z+V+I,Z=r[N][0]>=3?1:0,O=r[N][1]>=3?1:0,F=r[N][2]>=3?1:0,G=r[N][3]>=3?1:0,ht=r[N][0]>=2?1:0,st=r[N][1]>=2?1:0,b=r[N][2]>=2?1:0,H=r[N][3]>=2?1:0,j=r[N][0]>=1?1:0,J=r[N][1]>=1?1:0,tt=r[N][2]>=1?1:0,ut=r[N][3]>=1?1:0,mt=y-Z+h,U=S-O+h,$=D-F+h,it=k-G+h,ot=y-ht+2*h,ct=S-st+2*h,xt=D-b+2*h,gt=k-H+2*h,_t=y-j+3*h,Bt=S-J+3*h,Ft=D-tt+3*h,B=k-ut+3*h,T=y-1+4*h,W=S-1+4*h,K=D-1+4*h,at=k-1+4*h,lt=g&255,Rt=d&255,wt=m&255,Ut=_&255,kt=a[lt+a[Rt+a[wt+a[Ut]]]]%32,Tt=a[lt+Z+a[Rt+O+a[wt+F+a[Ut+G]]]]%32,zt=a[lt+ht+a[Rt+st+a[wt+b+a[Ut+H]]]]%32,$t=a[lt+j+a[Rt+J+a[wt+tt+a[Ut+ut]]]]%32,Gt=a[lt+1+a[Rt+1+a[wt+1+a[Ut+1]]]]%32;let Ct=.6-y*y-S*S-D*D-k*k;Ct<0?c=0:(Ct*=Ct,c=Ct*Ct*this._dot4(o[kt],y,S,D,k));let Wt=.6-mt*mt-U*U-$*$-it*it;Wt<0?u=0:(Wt*=Wt,u=Wt*Wt*this._dot4(o[Tt],mt,U,$,it));let et=.6-ot*ot-ct*ct-xt*xt-gt*gt;et<0?p=0:(et*=et,p=et*et*this._dot4(o[zt],ot,ct,xt,gt));let Mt=.6-_t*_t-Bt*Bt-Ft*Ft-B*B;Mt<0?f=0:(Mt*=Mt,f=Mt*Mt*this._dot4(o[$t],_t,Bt,Ft,B));let bt=.6-T*T-W*W-K*K-at*at;return bt<0?x=0:(bt*=bt,x=bt*bt*this._dot4(o[Gt],T,W,K,at)),27*(c+u+p+f+x)}_dot(t,e,n){return t[0]*e+t[1]*n}_dot3(t,e,n,s){return t[0]*e+t[1]*n+t[2]*s}_dot4(t,e,n,s,o){return t[0]*e+t[1]*n+t[2]*s+t[3]*o}}class Zn extends es{constructor(t,e,n=512,s=512,o,r,a){super(),this.width=n,this.height=s,this.clear=!0,this.camera=e,this.scene=t,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=LM(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new yn(this.width,this.height,{type:Vn}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new Be({defines:Object.assign({},fr.defines),uniforms:jn.clone(fr.uniforms),vertexShader:fr.vertexShader,fragmentShader:fr.fragmentShader,blending:Xe,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Hp,this.normalMaterial.blending=Xe,this.pdMaterial=new Be({defines:Object.assign({},pr.defines),uniforms:jn.clone(pr.uniforms),vertexShader:pr.vertexShader,fragmentShader:pr.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new Be({defines:Object.assign({},dr.defines),uniforms:jn.clone(dr.uniforms),vertexShader:dr.vertexShader,fragmentShader:dr.fragmentShader,blending:Xe}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new Be({uniforms:jn.clone($i.uniforms),vertexShader:$i.vertexShader,fragmentShader:$i.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:ja,blendDst:io,blendEquation:On,blendSrcAlpha:$a,blendDstAlpha:io,blendEquationAlpha:On}),this.blendMaterial=new Be({uniforms:jn.clone(Va.uniforms),vertexShader:Va.vertexShader,fragmentShader:Va.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:wu,blendSrc:ja,blendDst:io,blendEquation:On,blendSrcAlpha:$a,blendDstAlpha:io,blendEquationAlpha:On}),this._fsQuad=new Zr(null),this._originalClearColor=new It,this.setGBuffer(o?o.depthTexture:void 0,o?o.normalTexture:void 0),r!==void 0&&this.updateGtaoMaterial(r),a!==void 0&&this.updatePdMaterial(a)}setSize(t,e){this.width=t,this.height=e,this.gtaoRenderTarget.setSize(t,e),this.normalRenderTarget.setSize(t,e),this.pdRenderTarget.setSize(t,e),this.gtaoMaterial.uniforms.resolution.value.set(t,e),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(t,e),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(t,e){t!==void 0?(this.depthTexture=t,this.normalTexture=e,this._renderGBuffer=!1):(this.depthTexture=new Sc,this.depthTexture.format=Ns,this.depthTexture.type=zs,this.normalRenderTarget=new yn(this.width,this.height,{minFilter:rn,magFilter:rn,type:Vn,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);const n=this.normalTexture?1:0,s=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=s,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=s,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(t){t?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(t.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(t.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(t){t.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=t.radius),t.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=t.distanceExponent),t.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=t.thickness),t.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=t.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),t.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=t.scale),t.samples!==void 0&&t.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=t.samples,this.gtaoMaterial.needsUpdate=!0),t.screenSpaceRadius!==void 0&&(t.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=t.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(t){let e=!1;t.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=t.lumaPhi),t.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=t.depthPhi),t.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=t.normalPhi),t.radius!==void 0&&t.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=t.radius),t.radiusExponent!==void 0&&t.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=t.radiusExponent,e=!0),t.rings!==void 0&&t.rings!==this.pdRings&&(this.pdRings=t.rings,e=!0),t.samples!==void 0&&t.samples!==this.pdSamples&&(this.pdSamples=t.samples,e=!0),e&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Tf(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,e,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case Zn.OUTPUT.Off:break;case Zn.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Xe,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case Zn.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=Xe,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case Zn.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=Xe,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case Zn.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:e);break;case Zn.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=Xe,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case Zn.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Xe,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(t,this.blendMaterial,this.renderToScreen?null:e);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(t,e,n,s,o){t.getClearColor(this._originalClearColor);const r=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s!=null&&(t.setClearColor(s),t.setClearAlpha(o||0),t.clear()),this._fsQuad.material=e,this._fsQuad.render(t),t.autoClear=a,t.setClearColor(this._originalClearColor),t.setClearAlpha(r)}_renderOverride(t,e,n,s,o){t.getClearColor(this._originalClearColor);const r=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s=e.clearColor||s,o=e.clearAlpha||o,s!=null&&(t.setClearColor(s),t.setClearAlpha(o||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=a,t.setClearColor(this._originalClearColor),t.setClearAlpha(r)}_overrideVisibility(){const t=this.scene,e=this._visibilityCache;t.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,e.push(n))})}_restoreVisibility(){const t=this._visibilityCache;for(let e=0;e<t.length;e++)t[e].visible=!0;t.length=0}_generateNoise(t=64){const e=new NM,n=t*t*4,s=new Uint8Array(n);for(let r=0;r<t;r++)for(let a=0;a<t;a++){const l=r,h=a;s[(r*t+a)*4]=(e.noise(l,h)*.5+.5)*255,s[(r*t+a)*4+1]=(e.noise(l+t,h)*.5+.5)*255,s[(r*t+a)*4+2]=(e.noise(l,h+t)*.5+.5)*255,s[(r*t+a)*4+3]=(e.noise(l+t,h+t)*.5+.5)*255}const o=new Mc(s,t,t,Pn,Gn);return o.wrapS=pi,o.wrapT=pi,o.needsUpdate=!0,o}}Zn.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};const FM={uniforms:{tDiffuse:{value:null},uAmount:{value:.42},uSoftness:{value:.55},uTint:{value:new It(329484)}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float uAmount;
    uniform float uSoftness;
    uniform vec3 uTint;
    varying vec2 vUv;
    void main() {
      vec4 tex = texture2D(tDiffuse, vUv);
      // Distance from the centre, normalised so the corners reach 1.
      vec2 d = (vUv - 0.5) * vec2(1.0, 1.0);
      float r = length(d) * 1.42;
      float v = smoothstep(1.0 - uSoftness, 1.05, r);
      // Slightly tinted falloff: a photographic vignette is not pure black.
      tex.rgb = mix(tex.rgb, tex.rgb * (1.0 - uAmount) + uTint * 0.12, v * (uAmount + 0.2));
      gl_FragColor = tex;
    }
  `};function OM(i,t,e){const n=new RM(i);n.setPixelRatio(i.getPixelRatio());const s=new PM(t,e);n.addPass(s);const o=new Zn(t,e,window.innerWidth,window.innerHeight);o.updateGtaoMaterial({radius:.62,distanceExponent:1.1,thickness:1.2,scale:1.05}),o.updatePdMaterial({lumaPhi:.01,depthPhi:.02,normalPhi:.02,radius:4,rings:2}),o.blendIntensity=.85,n.addPass(o);const r=new Vs(new At(window.innerWidth,window.innerHeight),.32,.62,.82);n.addPass(r);const a=new Ef(FM);n.addPass(a);const l=new IM;n.addPass(l);let h=!0,c=i.getPixelRatio();function u(M,g,d){d&&d!==c&&(c=d,n.setPixelRatio(d)),n.setSize(M,g),r.resolution.set(M,g),o.setSize(M,g)}function p(M){r.strength=.16+.42*M}function f(M){h=M}function x(){h?n.render():i.render(t,e)}return{composer:n,bloom:r,vignette:a,setSize:u,setNight:p,setEnabled:f,render:x,get enabled(){return h}}}const ie=i=>document.getElementById(i),Nr=ie("scene"),BM=ie("loading"),kM=ie("loading-fill"),HM=ie("loading-label"),Af=ie("hud"),Cf=ie("lobby"),Eo=Cf,Fr=ie("menu"),ao=ie("prompt"),gu=ie("prompt-key"),xu=ie("prompt-text"),Ql=ie("toast"),VM=ie("hud-pos"),GM=ie("hud-speed"),Rf=ie("hud-fps"),WM=ie("hud-mode"),XM=ie("hud-clock"),qM=ie("hud-found"),YM=ie("objective-hint"),wr=()=>({flags:{campfire:!1,chest:!1,lever:!1},found:{}});function ZM(){try{const i=localStorage.getItem(Yt.save.key);if(!i)return wr();const t=JSON.parse(i);return{flags:{...wr().flags,...t.flags||{}},found:t.found||{}}}catch{return wr()}}const Dn=ZM();function Lc(){try{localStorage.setItem(Yt.save.key,JSON.stringify(Dn))}catch{}Df()}function $M(){try{const i=localStorage.getItem(Yt.save.settingsKey);if(!i)return{shadows:!0,scale:1,dayLength:Yt.time.dayLengthSeconds,guns:!0,post:!0,quality:"medium"};const t=JSON.parse(i);return{shadows:t.shadows!==!1,scale:typeof t.scale=="number"?t.scale:1,dayLength:typeof t.dayLength=="number"?t.dayLength:Yt.time.dayLengthSeconds,guns:t.guns!==!1,post:t.post!==!1,quality:typeof t.quality=="string"?t.quality:"medium"}}catch{return{shadows:!0,scale:1,dayLength:Yt.time.dayLengthSeconds,guns:!0,post:!0,quality:"medium"}}}const le=$M();function ns(){try{localStorage.setItem(Yt.save.settingsKey,JSON.stringify(le))}catch{}}const Sn=new pf({canvas:Nr,antialias:!0,powerPreference:"high-performance"});Sn.setPixelRatio(Math.min(window.devicePixelRatio,2));Sn.outputColorSpace=sn;Sn.toneMapping=ac;Sn.toneMappingExposure=1.12;Sn.shadowMap.enabled=le.shadows;Sn.shadowMap.type=Su;const pe=new _c;pe.fog=new vc(10338524,Yt.render.fogNear,Yt.render.fogFar);const jM=bM(Sn);pe.environment=jM;pe.environmentIntensity=1;const Te=new on(Yt.render.fov,window.innerWidth/window.innerHeight,Yt.render.near,Yt.render.far),To=OM(Sn,pe,Te);try{const i=new URLSearchParams(location.search),t=i.get("quality");(t==="low"||t==="medium"||t==="high")&&(le.quality=t),i.get("post")==="0"&&(le.quality="low")}catch{}To.setEnabled(le.quality!=="low");function $r(){const i=window.innerWidth,t=window.innerHeight,e=Math.min(Math.min(window.devicePixelRatio||1,2)*le.scale,2);Sn.setPixelRatio(e),Sn.setSize(i,t,!1),Te.aspect=i/t,Te.updateProjectionMatrix(),To.setSize(i,t,e)}$r();window.addEventListener("resize",$r);const q={},yt=T_(Te),Ai=A_(),tn=(i,t)=>new Promise(e=>{kM.style.width=`${i}%`,HM.textContent=t,requestAnimationFrame(()=>requestAnimationFrame(e))});async function KM(){await tn(8,"Shaping the coastline…"),q.terrain=Vv(),pe.add(q.terrain),await tn(28,"Raising the sky…"),q.sky=qv(),pe.add(q.sky),q.celestial=Yv(),pe.add(q.celestial.group),await tn(42,"Filling the sea…"),q.water=Qv(),pe.add(q.water),await tn(58,"Planting the forest…");const i=[{x:Yt.player.spawn.x,z:Yt.player.spawn.z,r:14},...wo.map(o=>({x:o.x,z:o.z,r:12})),{x:18,z:-14,r:8},{x:-26,z:20,r:9},{x:8,z:34,r:8},{x:62,z:-52,r:10},{x:Q.cx,z:Q.cz,r:46}];q.scatter=i_(i),pe.add(q.scatter.group),await tn(70,"Laying the streets…"),q.town=x_(),pe.add(q.town.group),b_(q.town.colliders),P_(q.town.streetRects),q.vehicles=F_(q.town.parkedCarSpots,q.town.colliders),pe.add(q.vehicles.group),yt.setCameraObstacles(q.town.colliders),yt.setCameraObstacleGetter(()=>{const o=[];for(const r of q.vehicles.cars)r!==be&&o.push({x:r.x,z:r.z,halfX:Math.abs(Math.cos(r.yaw))*te.width/2+Math.abs(Math.sin(r.yaw))*te.length/2,halfZ:Math.abs(Math.sin(r.yaw))*te.width/2+Math.abs(Math.cos(r.yaw))*te.length/2});return o}),await tn(74,"Setting up the range…"),q.targets=X_(QM(q.town.colliders)),pe.add(q.targets.group),await tn(76,"Sending people into the streets…"),q.life=J_(q.town,{carColliders:q.town.colliders}),pe.add(q.life.group),q.weapons=k_(),q.combat=dM({camera:Te,scene:pe,getFreakers:()=>q.freakers,getSurvival:()=>q.survival,onMessage:o=>{typeof ge<"u"&&ge&&ge.toast(o)},onNoise:o=>{As=Math.max(As,Math.min(1,o/60))}}),pe.add(q.weapons.group),Te.add(q.weapons.viewmodel),pe.add(Te),q.weapons.setTargets(q.targets.targets.map(o=>({id:o.id,mesh:o.mesh,onHit:()=>{q.targets.knock(o,null)&&Rn(o.kind==="can"?"Can down!":"Crate smashed!",1.4)}}))),le.guns&&q.weapons.setEquipped(!0),await tn(78,"Waking the ruins…"),q.interactables=s_(Dn,Lc),pe.add(q.interactables.group),q.landmarks=a_(Dn),pe.add(q.landmarks.group),await tn(84,"Letting the town rot…"),q.decay=yM(q.town,{colliders:q.town.colliders,heightAt:ee,keepClear:[q.town.spawn,{x:Q.cx,z:Q.cz},{x:Q.cx,z:Q.cz-46}]}),pe.add(q.decay.group),q.rain=MM(2400),pe.add(q.rain.group),await tn(88,"Building the camp…"),q.camp=_M({colliders:q.town.colliders,hotspot:{x:Q.cx,z:Q.cz-46}}),pe.add(q.camp.group),await tn(90,"Parking the wrecks…"),q.bikes=iM({colliders:q.town.colliders,heightAt:ee}),q.bikes.setDrivableStreets(q.town.streetRects),pe.add(q.bikes.group),q.survival=pM({difficulty:bo(le.picks?.difficulty||"normal")}),q.missions=mM({onObjective:o=>{typeof Rn=="function"&&Rn(o)},onComplete:o=>{typeof Rn=="function"&&Rn(`Mission complete: ${o.name}`);const r=o.reward||{};for(const[a,l]of Object.entries(r))q.survival.add(a,l)}}),await tn(91,"Waking the freakers…"),q.nests=[];const t=[{x:Q.cx+40,z:Q.cz-58,count:8},{x:Q.cx-44,z:Q.cz+62,count:7}];q.bridge={x:Q.cx-10,z:Q.cz+52},q.freakers=uM({colliders:q.town.colliders,hordeSize:bo(le.picks?.difficulty||"normal").horde}),q.freakers.setCallbacks({attack:o=>ay(o)}),pe.add(q.freakers.group);for(const o of t)q.nests.push(q.freakers.spawnNest(o));q.freakers.spawnHorde(new X(Q.cx-30,0,Q.cz+62)),await tn(93,"Scattering loot…");const e=[];for(const o of q.town.parkedCarSpots||[])e.push({x:o.x,z:o.z,kind:"car"});for(let o=0;o<14;o++){const r=o/14*Math.PI*2,a=6+o%4*3;e.push({x:Q.cx+Math.cos(r)*a,z:Q.cz+Math.sin(r)*a,kind:o%3===0?"crate":"house"})}q.scavenge=gM({spots:e,nestPoints:t,fuelPoints:[{x:q.camp.hotspot.x+3.4,z:q.camp.hotspot.z-4.6}]}),pe.add(q.scavenge.group),await tn(94,"Warming the sun…");const n=Gv(Yt.player.spawn.x,Yt.player.spawn.z,3.5,14);n&&(Yt.player.spawn.x=n.x,Yt.player.spawn.z=n.z),yt.spawn(),yt.state.yaw=JM(yt.state.pos);const s=q.town.spawn;s&&(yt.state.pos.set(s.x,Re(s.x,s.z,ee)+Yt.player.eyeHeight,s.z),yt.state.vel.set(0,0,0),yt.state.yaw=s.yaw,yt.state.pitch=0),pe.add(yt.character.root),yt.character.root.position.set(yt.state.pos.x,yt.state.pos.y-Yt.player.eyeHeight,yt.state.pos.z),await tn(100,"Ready")}function JM(i){let t=0,e=-1/0;for(let n=0;n<24;n++){const s=n/24*Math.PI*2,o=-Math.sin(s),r=-Math.cos(s);let a=0;for(let l=4;l<=40;l+=4){const h=ee(i.x+o*l,i.z+r*l);a+=h<i.y?2:2-(h-i.y)*.35}a>e&&(e=a,t=s)}return t}function QM(i){const t=[],e=gi(Yt.seed^7999975);for(let n=0;n<260&&t.length<14;n++){const s=Q.cx+(e()*2-1)*26,o=Q.cz+(e()*2-1)*24;Math.abs(ee(s,o)-Q.groundLevel)>.15||i.some(a=>Math.abs(s-a.x)<a.halfX+1&&Math.abs(o-a.z)<a.halfZ+1)||t.some(a=>Math.hypot(a.x-s,a.z-o)<4.5)||t.push({x:s,z:o,kind:t.length%3===0?"can":"crate"})}return t}let Ao=Yt.time.startHour*3600;const ty=()=>le.dayLength;function Pf(){return Ao/3600%24}const ey=.05;let Or=performance.now(),Mn=0,Ga=0,Wa=performance.now(),wn=!1,br=0;function Rn(i,t=2.6){Ql.textContent=i,Ql.hidden=!1,br=t}function Df(){const i=wo.length,t=wo.filter(e=>Dn.found[e.id]).length;qM.textContent=`${t} / ${i}`}function ny(i){const t=Math.floor(i),e=Math.floor((i-t)*60);return`${String(t).padStart(2,"0")}:${String(e).padStart(2,"0")}`}let Ts=null,be=null,Br=null,lo=0,Ss=0,kr=!1;const vu=new X,iy=new X;function tc(i,t){requestAnimationFrame(tc);const e=t??(i-Or)/1e3;Or=i;const n=Math.min(e,ey);if(!wn&&t===void 0)return;Mn+=n,Ao=(Ao+n*(86400/ty()))%86400;const s=Pf(),o=Zv(q.sky,q.celestial,s);$v(q.sky,Mn);const r=Math.min(1,o.night*1.6);q.town.lampPool&&q.town.lampPool.update(Te.position,r),q.town.lampGlowMat&&(q.town.lampGlowMat.emissiveIntensity=.25+1.6*r),q.town.windowLitMat&&(q.town.windowLitMat.emissiveIntensity=.05+1.7*r),q.town.signMat&&(q.town.signMat.emissiveIntensity=.1+1.1*r);const a=jv(s);pe.fog.color.copy(a),pe.fog.near=Yt.render.fogNear,pe.fog.far=Yt.render.fogFar-o.night*40,Sn.setClearColor(a),pe.environmentIntensity=.28+.9*(1-o.night),To.setNight(o.night);const l={bottom:q.sky.material.uniforms.uBottom.value,sunColor:q.sky.material.uniforms.uSunColor.value};t_(q.water,Mn,o,l),q.scatter?.setWind&&q.scatter.setWind(Mn);let h=iy;const c=q.bikes?.active||null;if(c){const d=(yt.keys.has("KeyW")||yt.keys.has("ArrowUp")?1:0)-(yt.keys.has("KeyS")||yt.keys.has("ArrowDown")?1:0),m=(yt.keys.has("KeyD")||yt.keys.has("ArrowRight")?1:0)-(yt.keys.has("KeyA")||yt.keys.has("ArrowLeft")?1:0),_=yt.keys.has("ShiftLeft")||yt.keys.has("ShiftRight");Uc=q.bikes.drive(c,n,d,m,_),If(c,n,re),yt.state.pos.set(c.x,c.y+re.eyeHeight,c.z),yt.state.vel.set(0,0,0),yt.state.speed=Math.abs(c.speed),h=yt.forwardVector()}else h=yt.update(n,Mn,wn),yt.clampToWorld();if(q.weapons.update(n),q.targets.update(n),q.life.update(n,c?{x:c.x,z:c.z}:yt.state.pos),q.combat&&(q.combat.setRiding(!!c),q.combat.update(n)),oy(n),ry(n,c),q.camp&&q.camp.update(n,Mn),q.rain){const d=.35+Math.max(0,Math.sin(Mn*.045))*.65;q.rain.setIntensity(d),q.rain.update(n,Te.position,.35)}q.scavenge&&q.scavenge.update(n,Mn,yt.state.pos),q.sky.position.copy(Te.position),sy(q.celestial.sunLight,Te.position,o.sunDir),q.celestial.moonLight.target.position.copy(Te.position),q.celestial.moonLight.position.copy(o.moonDir).multiplyScalar(150).add(Te.position),q.celestial.skyFill.target.position.copy(Te.position),q.celestial.skyFill.position.copy(o.sunDir).multiplyScalar(-120),q.celestial.skyFill.position.y=Math.abs(q.celestial.skyFill.position.y)*.4+40,q.celestial.skyFill.position.add(Te.position),q.celestial.sunDisc.position.copy(o.sunDir).multiplyScalar(480).add(Te.position),q.celestial.moonDisc.position.copy(o.moonDir).multiplyScalar(480).add(Te.position),q.interactables.update(Mn);const u=q.landmarks.update(Mn,yt.state.pos);u&&!Dn.found[u.def.id]&&(Dn.found[u.def.id]=!0,Lc(),Rn(`Discovered: ${u.def.name}`,3.4)),Ts=o_(yt.state.pos,h,q.interactables.list);const p=be?null:q.vehicles.nearestCar(yt.state.pos);be?ao.hidden=!0:p&&!Ts?(gu.textContent="F",xu.textContent="Get in the car",ao.hidden=!1):Ts?(gu.textContent="E",xu.textContent=Ts.prompt(),ao.hidden=!1):ao.hidden=!0,window.__nearCar=p,VM.textContent=`${yt.state.pos.x.toFixed(0)}, ${yt.state.pos.y.toFixed(0)}, ${yt.state.pos.z.toFixed(0)}`;const f=(yt.state.speed*3.6).toFixed(0);GM.textContent=be&&be.speed<-.5?`R ${f} km/h`:`${f} km/h`,WM.textContent=be?"DRIVE":yt.state.mode==="fly"?"FLY":"WALK",XM.textContent=ny(s);let x="",M=1/0;for(const d of wo){if(Dn.found[d.id])continue;const m=Math.hypot(yt.state.pos.x-d.x,yt.state.pos.z-d.z);m<M&&(M=m,x=`${d.hint} (${m.toFixed(0)} m)`)}if(YM.textContent=x,Ai.update(C_(yt.state.pos,ee),yt.state.mode),be){const d=(yt.keys.has("KeyW")||yt.keys.has("ArrowUp")?1:0)-(yt.keys.has("KeyS")||yt.keys.has("ArrowDown")?1:0),m=yt.keys.has("Space")||Math.abs(be.steer)>.55&&Math.abs(be.speed)>6;Ai.setCar(be.speed,Math.max(0,d),m)}else Ai.stopCar();const g=Math.min(1,o.night*1.5);for(const d of q.vehicles.cars)z_(d,g),N_(d,d===be&&g>.05);for(const d of q.life.traffic)Q_(d,g);if(q.bikes){const d=Math.min(1,o.night*1.6);for(const m of q.bikes.bikes)q.bikes.setLights(m,m===q.bikes.active?d:0)}if(q.vehicles.update(n),br>0&&(br-=n,br<=0&&(Ql.hidden=!0)),Ga++,i-Wa>=500&&(Rf.textContent=String(Math.round(Ga*1e3/(i-Wa))),Ga=0,Wa=i),Br&&Br.update({x:be?be.x:yt.state.pos.x,z:be?be.z:yt.state.pos.z,yaw:be?be.yaw:yt.state.yaw}),ge){const d=q.missions?.markerFor(q),m=Math.floor(s),_=Math.floor((s-m)*60);ge.update({survival:q.survival,combat:q.combat,bike:c,player:yt,objective:q.missions?.objectiveText()||"",world:q,clockHour:s,hourFmt:`${String(m).padStart(2,"0")}:${String(_).padStart(2,"0")}`}),ge.invOpen&&ge.refreshInventory(q.survival,q.combat),ge.drawMinimap(q,c||yt.state.pos,c?c.yaw:yt.state.yaw,d)}To.render()}function If(i,t,e=te){let n=i.yaw-lo;for(;n>Math.PI;)n-=Math.PI*2;for(;n<-Math.PI;)n+=Math.PI*2;lo+=n*Math.min(1,t*(2.6+Math.abs(i.speed)*.35)),Math.abs(i.speed);const s=e.chaseDistance,o=e.chaseHeight,r=i.x-Math.sin(lo)*s,a=i.z-Math.cos(lo)*s,l=Re(r,a,ee)+1.2,h=Math.max(i.y+o,l);kr?(Ss+=(h-Ss)*Math.min(1,t*9),Ss<l&&(Ss=l)):(Ss=h,kr=!0),Te.position.set(r,Ss,a),vu.set(i.x,i.y+e.eyeHeight*.82,i.z),Te.lookAt(vu),Te.rotateZ(-i.steer*Math.min(1,Math.abs(i.speed)/16)*.02)}const Xa=new X;function sy(i,t,e){const n=i.shadow.camera,s=(n.right-n.left)/i.shadow.mapSize.x,o=r=>Math.round(r/s)*s;Xa.set(o(t.x),0,o(t.z)),i.target.position.copy(Xa),i.position.copy(e).multiplyScalar(150).add(Xa)}let Uc=null;function oy(i,t){const e=q.survival;if(!e)return;const n=e.state,s=q.bikes?.active,o=s&&Uc?.boosting,r=!s&&(yt.keys.has("ShiftLeft")||yt.keys.has("ShiftRight"))&&yt.state.speed>6;o?e.spendStamina(re.boostDrain*i):r||(n.stamina=Math.min(n.maxStamina,n.stamina+i*18)),n.bleed>0&&(n.bleed-=i,e.damage(i*1.8)),!n.alive&&!ec&&(ec=!0,ly());const a=yt.state.pos,l=q.camp?.hotspot,h=l?Math.hypot(a.x-l.x,a.z-l.z)<9:!1;q.missions.reportReach("nest",a,q.nests?.[0]),q.missions.reportReach("bridge",a,q.bridge),q.missions.reportCarryFuel(h,e.count("fuel")>0),q.missions.reportHordeSurvived(i,q.freakers?q.freakers.hordeAlert<.5:!0);for(const c of q.nests||[]){if(c.reported)continue;(c.members||[]).filter(p=>!p.dead).length===0&&(c.reported=!0,q.missions.reportNestCleared(),ge?.toast("Nest cleared"))}a.y<Yt.world.seaLevel+.4&&e.damage(i*20)}function ry(i,t){const e=q.freakers;if(!e)return;e.setPlayer(yt.state.pos);let n=.12;t?n=.45+Math.min(.5,Math.abs(t.speed)/30):yt.state.speed>6.5&&(n=.3),e.setNoise(Math.max(n,As)),As=Math.max(0,As-i*2.4),e.update(i,Mn),As>.6&&e.alertHordeByNoise(yt.state.pos.x,yt.state.pos.z,55),t&&Math.abs(t.speed)>8&&e.alertHordeByNoise(t.x,t.z,12)}let As=0,ec=!1,ge=null;function ay(i){q.survival&&(q.survival.damage(i),Math.random()<.35&&(q.survival.state.bleed=6),ge?.toast(`Hit for ${Math.round(i)}`))}function ly(){ge?.setGameOver(!0,"The freakers took you. Respawn at the camp?"),q.survival&&q.survival.reset()}function cy(){const i=q.bikes;if(!i)return!1;if(i.active){const e=i.exit(i.active,yt.state.pos);return yt.state.pos.set(e.x,Re(e.x,e.z,ee)+Yt.player.eyeHeight,e.z),yt.state.vel.set(0,0,0),Uc=null,ge?.toast("Dismounted"),!0}const t=i.nearestBike(yt.state.pos);return t?(i.enter(t),kr=!1,ge?.toast("Mounted"),!0):!1}function Lf(){if(document.pointerLockElement!==Nr)try{const i=Nr.requestPointerLock?.();i&&typeof i.catch=="function"&&i.catch(()=>nc())}catch{nc()}}let Er=!1;function nc(){if(Er)return;Er=!0;const i=document.getElementById("lock-hint");i&&(i.hidden=!1),setTimeout(()=>{Er=!1,i&&(i.hidden=!0)},6e3)}function hy(){Eo.hidden=!0,Fr.hidden=!0,Af.hidden=!1,q.freakers?.setGrace(10),Yn&&Yn.setPaused(!0),Ai.start(),Ai.resume(),Lf()}document.addEventListener("pointerlockchange",()=>{const i=document.pointerLockElement===Nr;wn=i,i?(Eo.hidden=!0,Fr.hidden=!0,Af.hidden=!1,document.getElementById("lock-hint").hidden=!0,Ai.resume()):Eo.hidden&&(Er||(Fr.hidden=!1,ao.hidden=!0))});document.addEventListener("pointerlockerror",()=>{!wn&&Eo.hidden&&(wn=!0,nc())});document.addEventListener("mousemove",i=>{wn&&yt.look(i.movementX||0,i.movementY||0)});document.addEventListener("mousedown",i=>{if(wn){if(i.button===2){q.combat&&q.combat.setAiming(!0);return}if(i.button===0){if(q.combat&&q.combat.state.equipped){const t=q.combat.getState().weapon;if(t&&t.id==="molotov"){const n=new X;Te.getWorldDirection(n),q.combat.throwMolotov(Te.position.clone(),n,12);return}q.combat.fire()?.empty&&ge?.toast("Out of ammo — press R to reload");return}!q.weapons||!q.weapons.equipped||q.weapons.fire(Te)}}});document.addEventListener("mouseup",i=>{i.button===2&&q.combat&&q.combat.setAiming(!1)});document.addEventListener("contextmenu",i=>{wn&&i.preventDefault()});function Uf(){if(be){const t=q.vehicles.exit(be);be=null,Ai.stopCar(),yt.state.pos.set(t.x,Re(t.x,t.z,ee)+Yt.player.eyeHeight,t.z),yt.state.vel.set(0,0,0),Rn("Out of the car.",1.4);return}const i=q.vehicles.nearestCar(yt.state.pos);i&&(q.vehicles.enter(i),be=i,lo=i.yaw,kr=!1,Ai.startCar(),Rn("W/S throttle · A/D steer · Space handbrake · F to get out",3))}const uy={pistol:"Pistol Ammo",shotgun:"Shells",crossbow:"Bolts",scrap:"Scrap",fuel:"Fuel",bandage:"Bandage",medkit:"Medkit",food:"Canned Food",molotov:"Molotov"};function fy(i){ge&&ge.setInventoryOpen(i,q.survival,q.combat)}function dy(){if(!ge)return;const i=q.missions?.markerFor(q);ge.setMapOpen(!0,q,yt.state.pos,yt.state.yaw,i)}function py(){ge?.setMapOpen(!1)}function my(){const i=!q.weapons.equipped;q.weapons.setEquipped(i),le.guns=i,ns(),Rn(i?"Pistol ready — left click to fire.":"Pistol holstered.",1.6),mo()}function mo(){const i=ie("gun-status"),t=ie("hud-gun");if(!i||!t)return;const e=q.weapons&&q.weapons.equipped;q.weapons&&q.weapons.setViewmodelVisible(e&&yt.state.view==="first"),i.hidden=!e,t.textContent=e?"ARMED":""}window.addEventListener("keydown",i=>{if(i.code!=="Escape"){if(i.code==="KeyG"&&!i.repeat&&!wn){Ff(!le.guns);return}if(wn){if(yt.keys.add(i.code),i.code==="Tab"&&!i.repeat){i.preventDefault(),fy(!ge?.invOpen);return}if(i.code==="KeyM"&&!i.repeat){ge?.mapOpen?py():dy();return}if(!(ge?.invOpen||ge?.mapOpen)){if(i.code==="KeyF"&&!i.repeat){if(cy())return;be||q.vehicles.nearestCar(yt.state.pos)?Uf():yt.toggleMode();return}if(i.code==="KeyE"&&!i.repeat){const t=q.scavenge?.nearest(yt.state.pos);if(t){const n=q.scavenge.search(t,q.survival);n.length?ge?.toast(n.map(s=>`+${s.count} ${uy[s.item]||s.item}`).join(" · ")):ge?.toast("Nothing useful");return}if(Ts&&!be){const n=Ts.onUse();typeof n=="string"&&Rn(n);return}const e=q.camp?.nearestNpc(yt.state.pos);if(e){const n=e.lines[Math.floor(Math.random()*e.lines.length)];ge?.toast(`${e.name} (${e.role}): ${n}`,4.5)}return}if(i.code==="KeyR"&&!i.repeat){q.combat?.reload();return}if(i.code.startsWith("Digit")&&!i.repeat){const t=Number(i.code.slice(5))-1,e=q.combat?Object.keys(q.combat.WEAPONS):[];e[t]&&q.combat.setWeapon(e[t]);return}if(i.code==="KeyQ"&&!i.repeat){if(q.combat){const t=Object.keys(q.combat.WEAPONS),e=t.indexOf(q.combat.state.weaponId);q.combat.setWeapon(t[(e+1)%t.length])}return}if(i.code==="KeyB"&&!i.repeat){const t=q.survival?.use("bandage");t&&ge?.toast(t);return}if(i.code==="KeyH"&&!i.repeat){const t=q.survival?.use("medkit");t&&ge?.toast(t);return}if(i.code==="KeyG"&&!i.repeat){my(),q.combat?.setEquipped(le.guns);return}i.code==="Space"&&i.preventDefault()}}}});window.addEventListener("keyup",i=>{yt.keys.delete(i.code)});window.addEventListener("blur",()=>{yt.keys.clear()});ie("btn-start").addEventListener("click",hy);const _u=ie("btn-respawn");_u&&_u.addEventListener("click",()=>{const i=q.camp?.hotspot,t=i?i.x+2.2:Yt.player.spawn.x,e=i?i.z+2:Yt.player.spawn.z;yt.state.pos.set(t,Re(t,e,ee)+Yt.player.eyeHeight,e),yt.state.vel.set(0,0,0),q.survival?.reset(),q.survival?.add("bandage",1),q.freakers?.alertNear(t,e,0),ec=!1,ge?.setGameOver(!1),ge?.toast("You come to by the camp fire")});ie("btn-resume").addEventListener("click",()=>{Fr.hidden=!0,Lf()});ie("btn-reset").addEventListener("click",()=>{const i=wr();Dn.flags=i.flags,Dn.found=i.found,Lc(),Rn("Save cleared.")});const ic=ie("opt-shadows"),Tr=ie("opt-scale"),zf=ie("opt-scale-val"),Ar=ie("opt-day"),Nf=ie("opt-day-val");ic.checked=le.shadows;Tr.value=String(Math.round(le.scale*100));zf.textContent=`${Math.round(le.scale*100)}%`;Ar.value=String(Math.round(le.dayLength/60));Nf.textContent=`${Math.round(le.dayLength/60)} min`;ic.addEventListener("change",()=>{le.shadows=ic.checked,Sn.shadowMap.enabled=le.shadows,pe.traverse(i=>{if(i.material){const t=Array.isArray(i.material)?i.material:[i.material];for(const e of t)e.needsUpdate=!0}}),ns()});Tr.addEventListener("input",()=>{le.scale=Number(Tr.value)/100,zf.textContent=`${Tr.value}%`,$r(),ns()});Ar.addEventListener("input",()=>{le.dayLength=Number(Ar.value)*60,Nf.textContent=`${Ar.value} min`,ns()});const qa={low:{post:!1,shadows:!1,lamps:0},medium:{post:!0,shadows:!0,lamps:6},high:{post:!0,shadows:!0,lamps:10}},Cs=ie("opt-quality");function Hr(i){const t=qa[i]||qa.medium;le.quality=qa[i]?i:"medium",le.post=t.post,To.setEnabled(t.post),Sn.shadowMap.enabled=t.shadows,q.town?.lampPool&&q.town.lampPool.setMaxLights(t.lamps),Cs&&(Cs.value=le.quality),$r(),pe.traverse(e=>{if(!e.material)return;const n=Array.isArray(e.material)?e.material:[e.material];for(const s of n)s.needsUpdate=!0})}Cs&&(Cs.value=le.quality||"medium",Cs.addEventListener("change",()=>{Hr(Cs.value),ns()}));const Rs=ie("opt-guns"),sc=ie("opt-guns-val");function Ff(i){le.guns=!!i,Rs&&(Rs.checked=le.guns),sc&&(sc.textContent=le.guns?"On":"Off"),q.weapons?.setEquipped(le.guns),ns(),mo(),wn&&Rn(le.guns?"Start with guns: on":"Start with guns: off",1.4)}Rs&&(Rs.checked=le.guns,sc.textContent=le.guns?"On":"Off",Rs.addEventListener("change",()=>{Ff(Rs.checked)}));const Fn=rM(Yt.save.lobbyKey);function gy(i){const t=Yr(),e=q.town.spawn,n=t.lines[t.lines.length-1];return i==="harbor"?{x:t.cx+n,z:t.cz,yaw:Math.PI}:i==="hillside"?{x:t.cx,z:t.cz+n,yaw:Math.PI}:{x:e.x,z:e.z,yaw:e.yaw}}function xy(i,t,e,n=re.length){const s=Math.abs(Math.cos(e))*re.width/2+Math.abs(Math.sin(e))*re.length/2+n,o=Math.abs(Math.sin(e))*re.width/2+Math.abs(Math.cos(e))*re.length/2+n;for(const r of q.town.colliders)if(Math.abs(i-r.x)<r.halfX+s&&Math.abs(t-r.z)<r.halfZ+o)return!0;return!1}function Of(i,t,e){const n=[3.2,3.8,4.4,5.2,6,7,8.5];for(const s of n)for(let o=0;o<8;o++){const r=o/8*Math.PI*2+Math.PI/8,a=i+Math.cos(r)*s,l=t+Math.sin(r)*s;if(xy(a,l,e))continue;const h=i+Math.sin(e)*Yt.player.thirdPersonDistance,c=t+Math.cos(e)*Yt.player.thirdPersonDistance;if(!(Math.hypot(a-h,l-c)<1.6))return{x:a,z:l,yaw:e}}return null}function vy(i){const t=gy(i);if(yt.state.pos.set(t.x,Re(t.x,t.z,ee)+Yt.player.eyeHeight,t.z),!q.town.colliders.every(n=>Math.abs(t.x-n.x)>n.halfX+.9||Math.abs(t.z-n.z)>n.halfZ+.9)){const n=Of(t.x,t.z,t.yaw);n&&yt.state.pos.set(n.x,Re(n.x,n.z,ee)+Yt.player.eyeHeight,n.z)}return yt.state.vel.set(0,0,0),yt.state.yaw=t.yaw,yt.state.pitch=0,t}function Mu(i){vy(i.map),Ao=wf(i.time).hour*3600,yt.character.setOutfit(Lr(i.outfit));const t=bf(i.loadout);if(q.survival){q.survival.setDifficulty(bo(i.difficulty));for(const a of t.weapons)q.survival.state.items[a]=1;for(const[a,l]of Object.entries(t.ammo))q.survival.state.items[a]=l;q.combat&&q.combat.setWeapon(t.weapons[0])}q.freakers&&q.freakers.setDifficulty(bo(i.difficulty)),mr&&(q.bikes.removeBike(mr),mr=null);const e=yt.state.yaw,n={x:yt.state.pos.x,z:yt.state.pos.z,yaw:e,distance:Yt.player.thirdPersonDistance};q.vehicles.clearCorridor(n.x,n.z,n.yaw,n.distance);const s=Ur(i.bike),o=zr(i.colour).colour,r=Of(yt.state.pos.x,yt.state.pos.z,e);mr=q.bikes.addBike({x:r?r.x:yt.state.pos.x+Math.cos(e)*3.2,z:r?r.z:yt.state.pos.z-Math.sin(e)*3.2,yaw:e,model:s,colour:o}),yt.state.pitch=0,yt.update(0,Mn,!1)}let mr=null,Yn=null;function _y(){const i=ie("pick-map"),t=ie("pick-time"),e=ie("pick-outfit"),n=ie("pick-bike"),s=ie("pick-colour"),o=ie("pick-loadout"),r=ie("pick-difficulty");if(!i||!t||!e)return;const a=ie("pick-quality");a&&(a.value=le.quality||"medium",a.addEventListener("change",()=>{Hr(a.value),ns()}));const l=[];function h(){Yn&&Yn.setOutfit(Lr(Fn.outfit));const g=ie("preview-outfit-name");g&&(g.textContent=Lr(Fn.outfit).name)}function c(){Yn&&Yn.setBike(Ur(Fn.bike),zr(Fn.colour).colour);const g=ie("preview-car-name");g&&(g.textContent=`${Ur(Fn.bike).name} · ${zr(Fn.colour).name}`)}function u(g,d,m,_){if(g){g.innerHTML="";for(const v of d){const E=document.createElement("button");E.type="button",E.className="pick";const A=document.createElement("strong");A.textContent=v.name;const C=document.createElement("span");if(C.textContent=_?_(v):v.blurb||"",E.append(A,C),v.colour!==void 0){const P=document.createElement("span");P.className="pick-swatch",P.style.background=`#${v.colour.toString(16).padStart(6,"0")}`,E.append(P),E.classList.add("pick-car")}E.addEventListener("click",()=>{Fn[m]=v.id,aM(Yt.save.lobbyKey,Fn);for(const{button:P,isOn:y}of l)P.setAttribute("aria-pressed",String(y()));m==="outfit"&&h(),(m==="bike"||m==="colour")&&c(),Mu(Fn)}),g.append(E),l.push({button:E,id:v.id,isOn:()=>Fn[m]===v.id})}}}u(i,Xl,"map"),u(t,ql,"time",g=>{const d=Math.floor(g.hour),m=Math.round((g.hour-d)*60);return`Starts at ${String(d).padStart(2,"0")}:${String(m).padStart(2,"0")}`}),u(e,Yl,"outfit"),u(n,Zl,"bike"),u(s,$l,"colour",()=>""),u(o,jl,"loadout"),u(r,Kl,"difficulty",g=>`${g.name} · freakers ${Math.round(g.enemyHealth*100)}% · horde ${g.horde}`);const p=ie("preview-figure"),f=ie("preview-car");if(p&&f)try{Yn=sM({figureCanvas:p,carCanvas:f})}catch{Yn=null}for(const{button:g,isOn:d}of l)g.setAttribute("aria-pressed",String(d()));h(),c(),Mu(Fn);let x=performance.now();const M=g=>{if(Eo.hidden){setTimeout(()=>M(performance.now()),250);return}const d=(g-x)/1e3;x=g,Yn&&Yn.update(d),requestAnimationFrame(M)};requestAnimationFrame(M)}KM().then(()=>{Df();const i=document.getElementById("minimap");i&&(Br=tM(i,q,{activeCar:()=>be})),BM.hidden=!0,Cf.hidden=!1,ge=SM();const t=ie("help");t&&setTimeout(()=>t.classList.add("faded"),9e3),Hr(le.quality||"medium"),_y(),Or=performance.now(),requestAnimationFrame(tc),mo(),window.__isle={spawn:{x:Yt.player.spawn.x,z:Yt.player.spawn.z},startYaw:yt.state.yaw,state:Dn,settings:le,player:yt,world:q,scene:pe,camera:Te,heightAt:ee,normalAt:Hs,clockHour:Pf,setHour(e){Ao=e*3600},teleport(e,n,s=0){yt.state.pos.set(e,Re(e,n,ee)+Yt.player.eyeHeight+s,n),yt.state.vel.set(0,0,0)},use(e){const n=q.interactables.list.find(s=>s.id===e);return n?n.onUse():null},get activeCar(){return be},get life(){return q.life},get minimap(){return Br},streetLife(){return{pedestrians:q.life.pedestrians.map(e=>({x:e.x,z:e.z,speed:e.speed,yaw:e.yaw})),traffic:q.life.traffic.map(e=>({x:e.x,z:e.z,speed:e.speed,yaw:e.yaw})),crossings:q.life.crossings.length,lamps:(q.town.streetLights||[]).length,lampIntensity:(q.town.streetLights||[]).reduce((e,n)=>e+n.intensity,0),stripes:(q.town.crosswalkStripes||[]).length}},get camera(){return Te},streetRects(){return q.town.streetRects},onStreet(e,n){return q.vehicles.onStreet(e,n)},nearCar(){return q.vehicles.nearestCar(yt.state.pos)},enterCar(){Uf()},driveCar(e,n=1,s=0,o=!1){const r=be;if(!r)return null;for(let a=0;a<Math.round(e*60);a++)q.vehicles.drive(r,1/60,n,s,o,r.yaw),If(r,1/60);return{x:r.x,z:r.z,speed:r.speed,yaw:r.yaw}},setGuns(e){q.weapons.setEquipped(!!e),le.guns=!!e,mo()},setQuality(e){Hr(e)},setRunning(e){wn=!!e,wn&&(Or=performance.now())},setView(e){return yt.state.view=e==="third"?"third":"first",mo(),yt.state.view},view(){return yt.state.view},characterVisible(){return yt.character.root.visible},fire(){return q.weapons.fire(Te,{spread:!1})},gunsEquipped(){return q.weapons.equipped},targetsAlive(){return q.targets.targets.filter(e=>e.alive).length},targetPositions(){return q.targets.targets.map(e=>e.home.toArray())},stats(){return{fps:Number(Rf.textContent),pos:yt.state.pos.toArray(),mode:yt.state.mode,trees:q.scatter.counts.trees,rocks:q.scatter.counts.rocks,found:Object.keys(Dn.found).length,flags:{...Dn.flags},driving:!!be,guns:q.weapons.equipped}},renderNow(e=1){for(let n=0;n<e;n++)tc(performance.now(),1/60)},stepWalk(e,n=["KeyW"]){const s=Math.round(e*60);for(const o of n)yt.keys.add(o);for(let o=0;o<s;o++)yt.update(1/60,Mn+o/60,!0);for(const o of n)yt.keys.delete(o);return yt.state.pos.toArray()}}});
