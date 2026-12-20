(()=>{var Cu=Object.defineProperty;var Ru=n=>{throw TypeError(n)};var s0=(n,e,t)=>e in n?Cu(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var o0=(n,e)=>{for(var t in e)Cu(n,t,{get:e[t],enumerable:!0})};var rn=(n,e,t)=>s0(n,typeof e!="symbol"?e+"":e,t),Iu=(n,e,t)=>e.has(n)||Ru("Cannot "+t);var Zn=(n,e,t)=>(Iu(n,e,"read from private field"),t?t.call(n):e.get(n)),Pu=(n,e,t)=>e.has(n)?Ru("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(n):e.set(n,t),Lu=(n,e,t,i)=>(Iu(n,e,"write to private field"),i?i.call(n,t):e.set(n,t),t);var rd=0,eh=1,sd=2;var hr=1,od=2,ss=3,xi=0,Qt=1,wt=2,ti=0,ir=1,so=2,th=3,nh=4,ad=5,Ni=100,ld=101,cd=102,hd=103,ud=104,dd=200,fd=201,pd=202,md=203,oa=204,aa=205,gd=206,xd=207,_d=208,yd=209,vd=210,bd=211,Md=212,Sd=213,wd=214,Oa=0,Ba=1,ka=2,rr=3,za=4,Va=5,Ga=6,Ha=7,ih=0,Ad=1,Ed=2,Hn=0,rh=1,sh=2,oh=3,oo=4,ah=5,lh=6,ch=7;var hh=300,Vi=301,ur=302,Wa=303,Xa=304,ao=306,Xr=1e3,jn=1001,la=1002,Gt=1003,Td=1004;var lo=1005;var Ht=1006,$a=1007;var Gi=1008;var sn=1009,uh=1010,dh=1011,os=1012,qa=1013,Wn=1014,Xn=1015,ni=1016,Ya=1017,Ja=1018,as=1020,fh=35902,ph=35899,mh=1021,gh=1022,Tn=1023,Qn=1026,Hi=1027,xh=1028,Ka=1029,dr=1030,Za=1031;var ja=1033,co=33776,ho=33777,uo=33778,fo=33779,Qa=35840,el=35841,tl=35842,nl=35843,il=36196,rl=37492,sl=37496,ol=37488,al=37489,ll=37490,cl=37491,hl=37808,ul=37809,dl=37810,fl=37811,pl=37812,ml=37813,gl=37814,xl=37815,_l=37816,yl=37817,vl=37818,bl=37819,Ml=37820,Sl=37821,wl=36492,Al=36494,El=36495,Tl=36283,Cl=36284,Rl=36285,Il=36286;var Is=2300,ca=2301,ra=2302,Xc=2400,$c=2401,qc=2402;var Cd=3200;var _h=0,Rd=1,bi="",Nt="srgb",sr="srgb-linear",Ps="linear",lt="srgb";var nr=7680;var Yc=519,Id=512,Pd=513,Ld=514,Pl=515,Dd=516,Ud=517,Ll=518,Nd=519,ha=35044;var yh="300 es",zn=2e3,Ls=2001;function vh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function a0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function $r(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Fd(){let n=$r("canvas");return n.style.display="block",n}var Du={},qr=null;function Ds(...n){let e="THREE."+n.shift();qr?qr("log",e,...n):console.log(e,...n)}function ke(...n){let e="THREE."+n.shift();qr?qr("warn",e,...n):console.warn(e,...n)}function Be(...n){let e="THREE."+n.shift();qr?qr("error",e,...n):console.error(e,...n)}function Yr(...n){let e=n.join(" ");e in Du||(Du[e]=!0,ke(...n))}function Od(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var _i=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Xt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Uu=1234567,Es=Math.PI/180,or=180/Math.PI;function mi(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Xt[n&255]+Xt[n>>8&255]+Xt[n>>16&255]+Xt[n>>24&255]+"-"+Xt[e&255]+Xt[e>>8&255]+"-"+Xt[e>>16&15|64]+Xt[e>>24&255]+"-"+Xt[t&63|128]+Xt[t>>8&255]+"-"+Xt[t>>16&255]+Xt[t>>24&255]+Xt[i&255]+Xt[i>>8&255]+Xt[i>>16&255]+Xt[i>>24&255]).toLowerCase()}function Qe(n,e,t){return Math.max(e,Math.min(t,n))}function bh(n,e){return(n%e+e)%e}function l0(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function c0(n,e,t){return n!==e?(t-n)/(e-n):0}function Ts(n,e,t){return(1-t)*n+t*e}function h0(n,e,t,i){return Ts(n,e,1-Math.exp(-t*i))}function u0(n,e=1){return e-Math.abs(bh(n,e*2)-e)}function d0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function f0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function p0(n,e){return n+Math.floor(Math.random()*(e-n+1))}function m0(n,e){return n+Math.random()*(e-n)}function g0(n){return n*(.5-Math.random())}function x0(n){n!==void 0&&(Uu=n);let e=Uu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function _0(n){return n*Es}function y0(n){return n*or}function v0(n){return(n&n-1)===0&&n!==0}function b0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function M0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function S0(n,e,t,i,r){let s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+i)/2),h=o((e+i)/2),u=s((e-i)/2),d=o((e-i)/2),f=s((i-e)/2),g=o((i-e)/2);switch(r){case"XYX":n.set(a*h,c*u,c*d,a*l);break;case"YZY":n.set(c*d,a*h,c*u,a*l);break;case"ZXZ":n.set(c*u,c*d,a*h,a*l);break;case"XZX":n.set(a*h,c*g,c*f,a*l);break;case"YXY":n.set(c*f,a*h,c*g,a*l);break;case"ZYZ":n.set(c*g,c*f,a*h,a*l);break;default:ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function kn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ft(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ii={DEG2RAD:Es,RAD2DEG:or,generateUUID:mi,clamp:Qe,euclideanModulo:bh,mapLinear:l0,inverseLerp:c0,lerp:Ts,damp:h0,pingpong:u0,smoothstep:d0,smootherstep:f0,randInt:p0,randFloat:m0,randFloatSpread:g0,seededRandom:x0,degToRad:_0,radToDeg:y0,isPowerOfTwo:v0,ceilPowerOfTwo:b0,floorPowerOfTwo:M0,setQuaternionFromProperEuler:S0,normalize:ft,denormalize:kn},Se=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},yi=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let c=i[r+0],l=i[r+1],h=i[r+2],u=i[r+3],d=s[o+0],f=s[o+1],g=s[o+2],x=s[o+3];if(a<=0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a>=1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=x;return}if(u!==x||c!==d||l!==f||h!==g){let m=c*d+l*f+h*g+u*x;m<0&&(d=-d,f=-f,g=-g,x=-x,m=-m);let p=1-a;if(m<.9995){let A=Math.acos(m),w=Math.sin(A);p=Math.sin(p*A)/w,a=Math.sin(a*A)/w,c=c*p+d*a,l=l*p+f*a,h=h*p+g*a,u=u*p+x*a}else{c=c*p+d*a,l=l*p+f*a,h=h*p+g*a,u=u*p+x*a;let A=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=A,l*=A,h*=A,u*=A}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],c=i[r+1],l=i[r+2],h=i[r+3],u=s[o],d=s[o+1],f=s[o+2],g=s[o+3];return e[t]=a*g+h*u+c*f-l*d,e[t+1]=c*g+h*d+l*u-a*f,e[t+2]=l*g+h*f+a*d-c*u,e[t+3]=h*g-a*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(r/2),u=a(s/2),d=c(i/2),f=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:ke("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(s-l)*f,this._z=(o-r)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(s-l)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-r)/f,this._x=(s+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+o*a+r*l-s*c,this._y=r*h+o*c+s*a-i*l,this._z=s*h+o*l+i*c-r*a,this._w=o*h-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Nu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Nu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*i),h=2*(a*t-s*r),u=2*(s*i-o*t);return this.x=t+c*l+o*u-a*h,this.y=i+c*h+a*l-s*u,this.z=r+c*u+s*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return yc.copy(this).projectOnVector(e),this.sub(yc)}reflect(e){return this.sub(yc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yc=new F,Nu=new yi,qe=class n{constructor(e,t,i,r,s,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l)}set(e,t,i,r,s,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],x=r[0],m=r[3],p=r[6],A=r[1],w=r[4],S=r[7],T=r[2],b=r[5],M=r[8];return s[0]=o*x+a*A+c*T,s[3]=o*m+a*w+c*b,s[6]=o*p+a*S+c*M,s[1]=l*x+h*A+u*T,s[4]=l*m+h*w+u*b,s[7]=l*p+h*S+u*M,s[2]=d*x+f*A+g*T,s[5]=d*m+f*w+g*b,s[8]=d*p+f*S+g*M,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-i*s*h+i*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*s,f=l*s-o*c,g=t*u+i*d+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(r*l-h*i)*x,e[2]=(a*i-r*o)*x,e[3]=d*x,e[4]=(h*t-r*c)*x,e[5]=(r*s-a*t)*x,e[6]=f*x,e[7]=(i*c-l*t)*x,e[8]=(o*t-i*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(vc.makeScale(e,t)),this}rotate(e){return this.premultiply(vc.makeRotation(-e)),this}translate(e,t){return this.premultiply(vc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},vc=new qe,Fu=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ou=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function w0(){let n={enabled:!0,workingColorSpace:sr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===lt&&(r.r=gi(r.r),r.g=gi(r.g),r.b=gi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===lt&&(r.r=Wr(r.r),r.g=Wr(r.g),r.b=Wr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===bi?Ps:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Yr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Yr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[sr]:{primaries:e,whitePoint:i,transfer:Ps,toXYZ:Fu,fromXYZ:Ou,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Nt},outputColorSpaceConfig:{drawingBufferColorSpace:Nt}},[Nt]:{primaries:e,whitePoint:i,transfer:lt,toXYZ:Fu,fromXYZ:Ou,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Nt}}}),n}var it=w0();function gi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Wr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Tr,ua=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Tr===void 0&&(Tr=$r("canvas")),Tr.width=e.width,Tr.height=e.height;let r=Tr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Tr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=$r("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=gi(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(gi(t[i]/255)*255):t[i]=gi(t[i]);return{data:t,width:e.width,height:e.height}}else return ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},A0=0,Jr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:A0++}),this.uuid=mi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(bc(r[o].image)):s.push(bc(r[o]))}else s=bc(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function bc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ua.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ke("Texture: Unable to serialize Texture."),{})}var E0=0,Mc=new F,Yt=class n extends _i{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=jn,r=jn,s=Ht,o=Gi,a=Tn,c=sn,l=n.DEFAULT_ANISOTROPY,h=bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:E0++}),this.uuid=mi(),this.name="",this.source=new Jr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Se(0,0),this.repeat=new Se(1,1),this.center=new Se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Mc).x}get height(){return this.source.getSize(Mc).y}get depth(){return this.source.getSize(Mc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){ke(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==hh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Xr:e.x=e.x-Math.floor(e.x);break;case jn:e.x=e.x<0?0:1;break;case la:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Xr:e.y=e.y-Math.floor(e.y);break;case jn:e.y=e.y<0?0:1;break;case la:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Yt.DEFAULT_IMAGE=null;Yt.DEFAULT_MAPPING=hh;Yt.DEFAULT_ANISOTROPY=1;var Et=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(l+1)/2,S=(f+1)/2,T=(p+1)/2,b=(h+d)/4,M=(u+x)/4,C=(g+m)/4;return w>S&&w>T?w<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(w),r=b/i,s=M/i):S>T?S<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),i=b/r,s=C/r):T<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),i=M/s,r=C/s),this.set(i,r,s,t),this}let A=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(A)<.001&&(A=1),this.x=(m-g)/A,this.y=(u-x)/A,this.z=(d-h)/A,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},da=class extends _i{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ht,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Et(0,0,e,t),this.scissorTest=!1,this.viewport=new Et(0,0,e,t);let r={width:e,height:t,depth:i.depth},s=new Yt(r);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:Ht,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Jr(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},mn=class extends da{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Us=class extends Yt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var fa=class extends Yt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ei=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Fn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Fn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Fn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Fn):Fn.fromBufferAttribute(s,o),Fn.applyMatrix4(e.matrixWorld),this.expandByPoint(Fn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Fo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Fo.copy(i.boundingBox)),Fo.applyMatrix4(e.matrixWorld),this.union(Fo)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Fn),Fn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ys),Oo.subVectors(this.max,ys),Cr.subVectors(e.a,ys),Rr.subVectors(e.b,ys),Ir.subVectors(e.c,ys),Ri.subVectors(Rr,Cr),Ii.subVectors(Ir,Rr),ji.subVectors(Cr,Ir);let t=[0,-Ri.z,Ri.y,0,-Ii.z,Ii.y,0,-ji.z,ji.y,Ri.z,0,-Ri.x,Ii.z,0,-Ii.x,ji.z,0,-ji.x,-Ri.y,Ri.x,0,-Ii.y,Ii.x,0,-ji.y,ji.x,0];return!Sc(t,Cr,Rr,Ir,Oo)||(t=[1,0,0,0,1,0,0,0,1],!Sc(t,Cr,Rr,Ir,Oo))?!1:(Bo.crossVectors(Ri,Ii),t=[Bo.x,Bo.y,Bo.z],Sc(t,Cr,Rr,Ir,Oo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Fn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Fn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ci),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ci=[new F,new F,new F,new F,new F,new F,new F,new F],Fn=new F,Fo=new ei,Cr=new F,Rr=new F,Ir=new F,Ri=new F,Ii=new F,ji=new F,ys=new F,Oo=new F,Bo=new F,Qi=new F;function Sc(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Qi.fromArray(n,s);let a=r.x*Math.abs(Qi.x)+r.y*Math.abs(Qi.y)+r.z*Math.abs(Qi.z),c=e.dot(Qi),l=t.dot(Qi),h=i.dot(Qi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var T0=new ei,vs=new F,wc=new F,Kr=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):T0.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;vs.subVectors(e,this.center);let t=vs.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(vs,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(vs.copy(e.center).add(wc)),this.expandByPoint(vs.copy(e.center).sub(wc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},hi=new F,Ac=new F,ko=new F,Pi=new F,Ec=new F,zo=new F,Tc=new F,Ns=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=hi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hi.copy(this.origin).addScaledVector(this.direction,t),hi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Ac.copy(e).add(t).multiplyScalar(.5),ko.copy(t).sub(e).normalize(),Pi.copy(this.origin).sub(Ac);let s=e.distanceTo(t)*.5,o=-this.direction.dot(ko),a=Pi.dot(this.direction),c=-Pi.dot(ko),l=Pi.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*c-a,d=o*a-c,g=s*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*s+a)),d=u>0?-s:Math.min(Math.max(-s,-c),s),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-s,-c),s),f=d*(d+2*c)+l):(u=Math.max(0,-(o*s+a)),d=u>0?s:Math.min(Math.max(-s,-c),s),f=-u*u+d*(d+2*c)+l);else d=o>0?-s:s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Ac).addScaledVector(ko,d),f}intersectSphere(e,t){hi.subVectors(e.center,this.origin);let i=hi.dot(this.direction),r=hi.dot(hi)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),h>=0?(s=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,hi)!==null}intersectTriangle(e,t,i,r,s){Ec.subVectors(t,e),zo.subVectors(i,e),Tc.crossVectors(Ec,zo);let o=this.direction.dot(Tc),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Pi.subVectors(this.origin,e);let c=a*this.direction.dot(zo.crossVectors(Pi,zo));if(c<0)return null;let l=a*this.direction.dot(Ec.cross(Pi));if(l<0||c+l>o)return null;let h=-a*Pi.dot(Tc);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},St=class n{constructor(e,t,i,r,s,o,a,c,l,h,u,d,f,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l,h,u,d,f,g,x,m)}set(e,t,i,r,s,o,a,c,l,h,u,d,f,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();let t=this.elements,i=e.elements,r=1/Pr.setFromMatrixColumn(e,0).length(),s=1/Pr.setFromMatrixColumn(e,1).length(),o=1/Pr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=o*h,f=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+g*l,t[5]=d-x*l,t[9]=-a*c,t[2]=x-d*l,t[6]=g+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,g=l*h,x=l*u;t[0]=d+x*a,t[4]=g*a-f,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=x+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,g=l*h,x=l*u;t[0]=d-x*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=x-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,f=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=g*l-f,t[8]=d*l+x,t[1]=c*u,t[5]=x*l+d,t[9]=f*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=x-d*u,t[8]=g*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*u+g,t[10]=d-x*u}else if(e.order==="XZY"){let d=o*c,f=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+x,t[5]=o*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(C0,e,R0)}lookAt(e,t,i){let r=this.elements;return dn.subVectors(e,t),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),Li.crossVectors(i,dn),Li.lengthSq()===0&&(Math.abs(i.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),Li.crossVectors(i,dn)),Li.normalize(),Vo.crossVectors(dn,Li),r[0]=Li.x,r[4]=Vo.x,r[8]=dn.x,r[1]=Li.y,r[5]=Vo.y,r[9]=dn.y,r[2]=Li.z,r[6]=Vo.z,r[10]=dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],x=i[6],m=i[10],p=i[14],A=i[3],w=i[7],S=i[11],T=i[15],b=r[0],M=r[4],C=r[8],_=r[12],y=r[1],R=r[5],I=r[9],L=r[13],U=r[2],B=r[6],N=r[10],H=r[14],K=r[3],te=r[7],ie=r[11],fe=r[15];return s[0]=o*b+a*y+c*U+l*K,s[4]=o*M+a*R+c*B+l*te,s[8]=o*C+a*I+c*N+l*ie,s[12]=o*_+a*L+c*H+l*fe,s[1]=h*b+u*y+d*U+f*K,s[5]=h*M+u*R+d*B+f*te,s[9]=h*C+u*I+d*N+f*ie,s[13]=h*_+u*L+d*H+f*fe,s[2]=g*b+x*y+m*U+p*K,s[6]=g*M+x*R+m*B+p*te,s[10]=g*C+x*I+m*N+p*ie,s[14]=g*_+x*L+m*H+p*fe,s[3]=A*b+w*y+S*U+T*K,s[7]=A*M+w*R+S*B+T*te,s[11]=A*C+w*I+S*N+T*ie,s[15]=A*_+w*L+S*H+T*fe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],x=e[7],m=e[11],p=e[15],A=c*f-l*d,w=a*f-l*u,S=a*d-c*u,T=o*f-l*h,b=o*d-c*h,M=o*u-a*h;return t*(x*A-m*w+p*S)-i*(g*A-m*T+p*b)+r*(g*w-x*T+p*M)-s*(g*S-x*b+m*M)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],x=e[13],m=e[14],p=e[15],A=u*m*l-x*d*l+x*c*f-a*m*f-u*c*p+a*d*p,w=g*d*l-h*m*l-g*c*f+o*m*f+h*c*p-o*d*p,S=h*x*l-g*u*l+g*a*f-o*x*f-h*a*p+o*u*p,T=g*u*c-h*x*c-g*a*d+o*x*d+h*a*m-o*u*m,b=t*A+i*w+r*S+s*T;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let M=1/b;return e[0]=A*M,e[1]=(x*d*s-u*m*s-x*r*f+i*m*f+u*r*p-i*d*p)*M,e[2]=(a*m*s-x*c*s+x*r*l-i*m*l-a*r*p+i*c*p)*M,e[3]=(u*c*s-a*d*s-u*r*l+i*d*l+a*r*f-i*c*f)*M,e[4]=w*M,e[5]=(h*m*s-g*d*s+g*r*f-t*m*f-h*r*p+t*d*p)*M,e[6]=(g*c*s-o*m*s-g*r*l+t*m*l+o*r*p-t*c*p)*M,e[7]=(o*d*s-h*c*s+h*r*l-t*d*l-o*r*f+t*c*f)*M,e[8]=S*M,e[9]=(g*u*s-h*x*s-g*i*f+t*x*f+h*i*p-t*u*p)*M,e[10]=(o*x*s-g*a*s+g*i*l-t*x*l-o*i*p+t*a*p)*M,e[11]=(h*a*s-o*u*s-h*i*l+t*u*l+o*i*f-t*a*f)*M,e[12]=T*M,e[13]=(h*x*r-g*u*r+g*i*d-t*x*d-h*i*m+t*u*m)*M,e[14]=(g*a*r-o*x*r-g*i*c+t*x*c+o*i*m-t*a*m)*M,e[15]=(o*u*r-h*a*r+h*i*c-t*u*c-o*i*d+t*a*d)*M,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,c=e.z,l=s*o,h=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,h*a+i,h*c-r*o,0,l*c-r*a,h*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,h=o+o,u=a+a,d=s*l,f=s*h,g=s*u,x=o*h,m=o*u,p=a*u,A=c*l,w=c*h,S=c*u,T=i.x,b=i.y,M=i.z;return r[0]=(1-(x+p))*T,r[1]=(f+S)*T,r[2]=(g-w)*T,r[3]=0,r[4]=(f-S)*b,r[5]=(1-(d+p))*b,r[6]=(m+A)*b,r[7]=0,r[8]=(g+w)*M,r[9]=(m-A)*M,r[10]=(1-(d+x))*M,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;if(e.x=r[12],e.y=r[13],e.z=r[14],this.determinant()===0)return i.set(1,1,1),t.identity(),this;let s=Pr.set(r[0],r[1],r[2]).length(),o=Pr.set(r[4],r[5],r[6]).length(),a=Pr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),On.copy(this);let l=1/s,h=1/o,u=1/a;return On.elements[0]*=l,On.elements[1]*=l,On.elements[2]*=l,On.elements[4]*=h,On.elements[5]*=h,On.elements[6]*=h,On.elements[8]*=u,On.elements[9]*=u,On.elements[10]*=u,t.setFromRotationMatrix(On),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=zn,c=!1){let l=this.elements,h=2*s/(t-e),u=2*s/(i-r),d=(t+e)/(t-e),f=(i+r)/(i-r),g,x;if(c)g=s/(o-s),x=o*s/(o-s);else if(a===zn)g=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===Ls)g=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=zn,c=!1){let l=this.elements,h=2/(t-e),u=2/(i-r),d=-(t+e)/(t-e),f=-(i+r)/(i-r),g,x;if(c)g=1/(o-s),x=o/(o-s);else if(a===zn)g=-2/(o-s),x=-(o+s)/(o-s);else if(a===Ls)g=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Pr=new F,On=new St,C0=new F(0,0,0),R0=new F(1,1,1),Li=new F,Vo=new F,dn=new F,Bu=new St,ku=new yi,Vn=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],h=r[9],u=r[2],d=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Bu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ku.setFromEuler(this),this.setFromQuaternion(ku,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vn.DEFAULT_ORDER="XYZ";var Zr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},I0=0,zu=new F,Lr=new yi,ui=new St,Go=new F,bs=new F,P0=new F,L0=new yi,Vu=new F(1,0,0),Gu=new F(0,1,0),Hu=new F(0,0,1),Wu={type:"added"},D0={type:"removed"},Dr={type:"childadded",child:null},Cc={type:"childremoved",child:null},Rt=class n extends _i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:I0++}),this.uuid=mi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new F,t=new Vn,i=new yi,r=new F(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new St},normalMatrix:{value:new qe}}),this.matrix=new St,this.matrixWorld=new St,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Lr.setFromAxisAngle(e,t),this.quaternion.multiply(Lr),this}rotateOnWorldAxis(e,t){return Lr.setFromAxisAngle(e,t),this.quaternion.premultiply(Lr),this}rotateX(e){return this.rotateOnAxis(Vu,e)}rotateY(e){return this.rotateOnAxis(Gu,e)}rotateZ(e){return this.rotateOnAxis(Hu,e)}translateOnAxis(e,t){return zu.copy(e).applyQuaternion(this.quaternion),this.position.add(zu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Vu,e)}translateY(e){return this.translateOnAxis(Gu,e)}translateZ(e){return this.translateOnAxis(Hu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ui.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Go.copy(e):Go.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ui.lookAt(bs,Go,this.up):ui.lookAt(Go,bs,this.up),this.quaternion.setFromRotationMatrix(ui),r&&(ui.extractRotation(r.matrixWorld),Lr.setFromRotationMatrix(ui),this.quaternion.premultiply(Lr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Be("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wu),Dr.child=e,this.dispatchEvent(Dr),Dr.child=null):Be("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(D0),Cc.child=e,this.dispatchEvent(Cc),Cc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ui.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ui.multiply(e.parent.matrixWorld)),e.applyMatrix4(ui),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wu),Dr.child=e,this.dispatchEvent(Dr),Dr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bs,e,P0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bs,L0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};Rt.DEFAULT_UP=new F(0,1,0);Rt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Bn=new F,di=new F,Rc=new F,fi=new F,Ur=new F,Nr=new F,Xu=new F,Ic=new F,Pc=new F,Lc=new F,Dc=new Et,Uc=new Et,Nc=new Et,pi=class n{constructor(e=new F,t=new F,i=new F){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Bn.subVectors(e,t),r.cross(Bn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Bn.subVectors(r,t),di.subVectors(i,t),Rc.subVectors(e,t);let o=Bn.dot(Bn),a=Bn.dot(di),c=Bn.dot(Rc),l=di.dot(di),h=di.dot(Rc),u=o*l-a*a;if(u===0)return s.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,g=(o*h-a*c)*d;return s.set(1-f-g,g,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,fi)===null?!1:fi.x>=0&&fi.y>=0&&fi.x+fi.y<=1}static getInterpolation(e,t,i,r,s,o,a,c){return this.getBarycoord(e,t,i,r,fi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,fi.x),c.addScaledVector(o,fi.y),c.addScaledVector(a,fi.z),c)}static getInterpolatedAttribute(e,t,i,r,s,o){return Dc.setScalar(0),Uc.setScalar(0),Nc.setScalar(0),Dc.fromBufferAttribute(e,t),Uc.fromBufferAttribute(e,i),Nc.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Dc,s.x),o.addScaledVector(Uc,s.y),o.addScaledVector(Nc,s.z),o}static isFrontFacing(e,t,i,r){return Bn.subVectors(i,t),di.subVectors(e,t),Bn.cross(di).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Bn.subVectors(this.c,this.b),di.subVectors(this.a,this.b),Bn.cross(di).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;Ur.subVectors(r,i),Nr.subVectors(s,i),Ic.subVectors(e,i);let c=Ur.dot(Ic),l=Nr.dot(Ic);if(c<=0&&l<=0)return t.copy(i);Pc.subVectors(e,r);let h=Ur.dot(Pc),u=Nr.dot(Pc);if(h>=0&&u<=h)return t.copy(r);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(i).addScaledVector(Ur,o);Lc.subVectors(e,s);let f=Ur.dot(Lc),g=Nr.dot(Lc);if(g>=0&&f<=g)return t.copy(s);let x=f*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(Nr,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Xu.subVectors(s,r),a=(u-h)/(u-h+(f-g)),t.copy(r).addScaledVector(Xu,a);let p=1/(m+x+d);return o=x*p,a=d*p,t.copy(i).addScaledVector(Ur,o).addScaledVector(Nr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Bd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},Ho={h:0,s:0,l:0};function Fc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var et=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Nt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=it.workingColorSpace){return this.r=e,this.g=t,this.b=i,it.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=it.workingColorSpace){if(e=bh(e,1),t=Qe(t,0,1),i=Qe(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Fc(o,s,e+1/3),this.g=Fc(o,s,e),this.b=Fc(o,s,e-1/3)}return it.colorSpaceToWorking(this,r),this}setStyle(e,t=Nt){function i(s){s!==void 0&&parseFloat(s)<1&&ke("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:ke("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Nt){let i=Bd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gi(e.r),this.g=gi(e.g),this.b=gi(e.b),this}copyLinearToSRGB(e){return this.r=Wr(e.r),this.g=Wr(e.g),this.b=Wr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Nt){return it.workingToColorSpace($t.copy(this),e),Math.round(Qe($t.r*255,0,255))*65536+Math.round(Qe($t.g*255,0,255))*256+Math.round(Qe($t.b*255,0,255))}getHexString(e=Nt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace($t.copy(this),t);let i=$t.r,r=$t.g,s=$t.b,o=Math.max(i,r,s),a=Math.min(i,r,s),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(r-s)/u+(r<s?6:0);break;case r:c=(s-i)/u+2;break;case s:c=(i-r)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace($t.copy(this),t),e.r=$t.r,e.g=$t.g,e.b=$t.b,e}getStyle(e=Nt){it.workingToColorSpace($t.copy(this),e);let t=$t.r,i=$t.g,r=$t.b;return e!==Nt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Di),this.setHSL(Di.h+e,Di.s+t,Di.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Di),e.getHSL(Ho);let i=Ts(Di.h,Ho.h,t),r=Ts(Di.s,Ho.s,t),s=Ts(Di.l,Ho.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$t=new et;et.NAMES=Bd;var U0=0,vi=class extends _i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:U0++}),this.uuid=mi(),this.name="",this.type="Material",this.blending=ir,this.side=xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oa,this.blendDst=aa,this.blendEquation=Ni,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=nr,this.stencilZFail=nr,this.stencilZPass=nr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){ke(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ir&&(i.blending=this.blending),this.side!==xi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==oa&&(i.blendSrc=this.blendSrc),this.blendDst!==aa&&(i.blendDst=this.blendDst),this.blendEquation!==Ni&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==rr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Yc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==nr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==nr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==nr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.allowOverride===!1&&(i.allowOverride=!1),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Fi=class extends vi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=ih,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Lt=new F,Wo=new Se,N0=0,qt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:N0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ha,this.updateRanges=[],this.gpuType=Xn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Wo.fromBufferAttribute(this,t),Wo.applyMatrix3(e),this.setXY(t,Wo.x,Wo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix3(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix4(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.applyNormalMatrix(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.transformDirection(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=kn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ft(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=kn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=kn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=kn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=kn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),i=ft(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),i=ft(i,this.array),r=ft(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),i=ft(i,this.array),r=ft(r,this.array),s=ft(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ha&&(e.usage=this.usage),e}};var Fs=class extends qt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Os=class extends qt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var gt=class extends qt{constructor(e,t,i){super(new Float32Array(e),t,i)}},F0=0,Sn=new St,Oc=new Rt,Fr=new F,fn=new ei,Ms=new ei,zt=new F,Ft=class n extends _i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:F0++}),this.uuid=mi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(vh(e)?Os:Fs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new qe().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Sn.makeRotationFromQuaternion(e),this.applyMatrix4(Sn),this}rotateX(e){return Sn.makeRotationX(e),this.applyMatrix4(Sn),this}rotateY(e){return Sn.makeRotationY(e),this.applyMatrix4(Sn),this}rotateZ(e){return Sn.makeRotationZ(e),this.applyMatrix4(Sn),this}translate(e,t,i){return Sn.makeTranslation(e,t,i),this.applyMatrix4(Sn),this}scale(e,t,i){return Sn.makeScale(e,t,i),this.applyMatrix4(Sn),this}lookAt(e){return Oc.lookAt(e),Oc.updateMatrix(),this.applyMatrix4(Oc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fr).negate(),this.translate(Fr.x,Fr.y,Fr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new gt(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ei);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Be("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];fn.setFromBufferAttribute(s),this.morphTargetsRelative?(zt.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(zt),zt.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(zt)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Be('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Be("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let i=this.boundingSphere.center;if(fn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Ms.setFromBufferAttribute(a),this.morphTargetsRelative?(zt.addVectors(fn.min,Ms.min),fn.expandByPoint(zt),zt.addVectors(fn.max,Ms.max),fn.expandByPoint(zt)):(fn.expandByPoint(Ms.min),fn.expandByPoint(Ms.max))}fn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)zt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(zt));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)zt.fromBufferAttribute(a,l),c&&(Fr.fromBufferAttribute(e,l),zt.add(Fr)),r=Math.max(r,i.distanceToSquared(zt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Be('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Be("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<i.count;C++)a[C]=new F,c[C]=new F;let l=new F,h=new F,u=new F,d=new Se,f=new Se,g=new Se,x=new F,m=new F;function p(C,_,y){l.fromBufferAttribute(i,C),h.fromBufferAttribute(i,_),u.fromBufferAttribute(i,y),d.fromBufferAttribute(s,C),f.fromBufferAttribute(s,_),g.fromBufferAttribute(s,y),h.sub(l),u.sub(l),f.sub(d),g.sub(d);let R=1/(f.x*g.y-g.x*f.y);isFinite(R)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(R),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(R),a[C].add(x),a[_].add(x),a[y].add(x),c[C].add(m),c[_].add(m),c[y].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let C=0,_=A.length;C<_;++C){let y=A[C],R=y.start,I=y.count;for(let L=R,U=R+I;L<U;L+=3)p(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let w=new F,S=new F,T=new F,b=new F;function M(C){T.fromBufferAttribute(r,C),b.copy(T);let _=a[C];w.copy(_),w.sub(T.multiplyScalar(T.dot(_))).normalize(),S.crossVectors(b,_);let R=S.dot(c[C])<0?-1:1;o.setXYZW(C,w.x,w.y,w.z,R)}for(let C=0,_=A.length;C<_;++C){let y=A[C],R=y.start,I=y.count;for(let L=R,U=R+I;L<U;L+=3)M(e.getX(L+0)),M(e.getX(L+1)),M(e.getX(L+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new qt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let r=new F,s=new F,o=new F,a=new F,c=new F,l=new F,h=new F,u=new F;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)zt.fromBufferAttribute(e,t),zt.normalize(),e.setXYZ(t,zt.x,zt.y,zt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new qt(d,h,u)}if(this.index===null)return ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,i);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,i);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(r[c]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let l in r){let h=r[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],u=s[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},$u=new St,er=new Ns,Xo=new Kr,qu=new F,$o=new F,qo=new F,Yo=new F,Bc=new F,Jo=new F,Yu=new F,Ko=new F,jt=class extends Rt{constructor(e=new Ft,t=new Fi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Jo.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=a[c],u=s[c];h!==0&&(Bc.fromBufferAttribute(u,e),o?Jo.addScaledVector(Bc,h):Jo.addScaledVector(Bc.sub(t),h))}t.add(Jo)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Xo.copy(i.boundingSphere),Xo.applyMatrix4(s),er.copy(e.ray).recast(e.near),!(Xo.containsPoint(er.origin)===!1&&(er.intersectSphere(Xo,qu)===null||er.origin.distanceToSquared(qu)>(e.far-e.near)**2))&&($u.copy(s).invert(),er.copy(e.ray).applyMatrix4($u),!(i.boundingBox!==null&&er.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,er)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],A=Math.max(m.start,f.start),w=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let S=A,T=w;S<T;S+=3){let b=a.getX(S),M=a.getX(S+1),C=a.getX(S+2);r=Zo(this,p,e,i,l,h,u,b,M,C),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let A=a.getX(m),w=a.getX(m+1),S=a.getX(m+2);r=Zo(this,o,e,i,l,h,u,A,w,S),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],A=Math.max(m.start,f.start),w=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let S=A,T=w;S<T;S+=3){let b=S,M=S+1,C=S+2;r=Zo(this,p,e,i,l,h,u,b,M,C),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let A=m,w=m+1,S=m+2;r=Zo(this,o,e,i,l,h,u,A,w,S),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function O0(n,e,t,i,r,s,o,a){let c;if(e.side===Qt?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,e.side===xi,a),c===null)return null;Ko.copy(a),Ko.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Ko);return l<t.near||l>t.far?null:{distance:l,point:Ko.clone(),object:n}}function Zo(n,e,t,i,r,s,o,a,c,l){n.getVertexPosition(a,$o),n.getVertexPosition(c,qo),n.getVertexPosition(l,Yo);let h=O0(n,e,t,i,$o,qo,Yo,Yu);if(h){let u=new F;pi.getBarycoord(Yu,$o,qo,Yo,u),r&&(h.uv=pi.getInterpolatedAttribute(r,a,c,l,u,new Se)),s&&(h.uv1=pi.getInterpolatedAttribute(s,a,c,l,u,new Se)),o&&(h.normal=pi.getInterpolatedAttribute(o,a,c,l,u,new F),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new F,materialIndex:0};pi.getNormal($o,qo,Yo,d.normal),h.face=d,h.barycoord=u}return h}var Gn=class n extends Ft{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new gt(l,3)),this.setAttribute("normal",new gt(h,3)),this.setAttribute("uv",new gt(u,2));function g(x,m,p,A,w,S,T,b,M,C,_){let y=S/M,R=T/C,I=S/2,L=T/2,U=b/2,B=M+1,N=C+1,H=0,K=0,te=new F;for(let ie=0;ie<N;ie++){let fe=ie*R-L;for(let Ge=0;Ge<B;Ge++){let pe=Ge*y-I;te[x]=pe*A,te[m]=fe*w,te[p]=U,l.push(te.x,te.y,te.z),te[x]=0,te[m]=0,te[p]=b>0?1:-1,h.push(te.x,te.y,te.z),u.push(Ge/M),u.push(1-ie/C),H+=1}}for(let ie=0;ie<C;ie++)for(let fe=0;fe<M;fe++){let Ge=d+fe+B*ie,pe=d+fe+B*(ie+1),Pe=d+(fe+1)+B*(ie+1),Ee=d+(fe+1)+B*ie;c.push(Ge,pe,Ee),c.push(pe,Pe,Ee),K+=6}a.addGroup(f,K,_),f+=K,d+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function fr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Jt(n){let e={};for(let t=0;t<n.length;t++){let i=fr(n[t]);for(let r in i)e[r]=i[r]}return e}function B0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Mh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}var kd={clone:fr,merge:Jt},k0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,z0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gn=class extends vi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=k0,this.fragmentShader=z0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fr(e.uniforms),this.uniformsGroups=B0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Bs=class extends Rt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new St,this.projectionMatrix=new St,this.projectionMatrixInverse=new St,this.coordinateSystem=zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ui=new F,Ju=new Se,Ku=new Se,Vt=class extends Bs{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=or*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Es*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return or*2*Math.atan(Math.tan(Es*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ui.x,Ui.y).multiplyScalar(-e/Ui.z),Ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ui.x,Ui.y).multiplyScalar(-e/Ui.z)}getViewSize(e,t){return this.getViewBounds(e,Ju,Ku),t.subVectors(Ku,Ju)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Es*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Or=-90,Br=1,pa=class extends Rt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Vt(Or,Br,e,t);r.layers=this.layers,this.add(r);let s=new Vt(Or,Br,e,t);s.layers=this.layers,this.add(s);let o=new Vt(Or,Br,e,t);o.layers=this.layers,this.add(o);let a=new Vt(Or,Br,e,t);a.layers=this.layers,this.add(a);let c=new Vt(Or,Br,e,t);c.layers=this.layers,this.add(c);let l=new Vt(Or,Br,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===zn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ls)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},ks=class extends Yt{constructor(e=[],t=Vi,i,r,s,o,a,c,l,h){super(e,t,i,r,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},zs=class extends mn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new ks(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Gn(5,5,5),s=new gn({name:"CubemapFromEquirect",uniforms:fr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Qt,blending:ti});s.uniforms.tEquirect.value=t;let o=new jt(r,s),a=t.minFilter;return t.minFilter===Gi&&(t.minFilter=Ht),new pa(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},pn=class extends Rt{constructor(){super(),this.isGroup=!0,this.type="Group"}},V0={type:"move"},jr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(V0)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new pn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var Vs=class extends Rt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vn,this.environmentIntensity=1,this.environmentRotation=new Vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Gs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ha,this.updateRanges=[],this.version=0,this.uuid=mi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Zt=new F,Qr=class n{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=kn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ft(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=kn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=kn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=kn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=kn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),i=ft(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),i=ft(i,this.array),r=ft(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),i=ft(i,this.array),r=ft(r,this.array),s=ft(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Ds("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new qt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ds("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},es=class extends vi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new et(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},kr,Ss=new F,zr=new F,Vr=new F,Gr=new Se,ws=new Se,zd=new St,jo=new F,As=new F,Qo=new F,Zu=new Se,kc=new Se,ju=new Se,Hs=class extends Rt{constructor(e=new es){if(super(),this.isSprite=!0,this.type="Sprite",kr===void 0){kr=new Ft;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Gs(t,5);kr.setIndex([0,1,2,0,2,3]),kr.setAttribute("position",new Qr(i,3,0,!1)),kr.setAttribute("uv",new Qr(i,2,3,!1))}this.geometry=kr,this.material=e,this.center=new Se(.5,.5),this.count=1}raycast(e,t){e.camera===null&&Be('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),zr.setFromMatrixScale(this.matrixWorld),zd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Vr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&zr.multiplyScalar(-Vr.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let o=this.center;ea(jo.set(-.5,-.5,0),Vr,o,zr,r,s),ea(As.set(.5,-.5,0),Vr,o,zr,r,s),ea(Qo.set(.5,.5,0),Vr,o,zr,r,s),Zu.set(0,0),kc.set(1,0),ju.set(1,1);let a=e.ray.intersectTriangle(jo,As,Qo,!1,Ss);if(a===null&&(ea(As.set(-.5,.5,0),Vr,o,zr,r,s),kc.set(0,1),a=e.ray.intersectTriangle(jo,Qo,As,!1,Ss),a===null))return;let c=e.ray.origin.distanceTo(Ss);c<e.near||c>e.far||t.push({distance:c,point:Ss.clone(),uv:pi.getInterpolation(Ss,jo,As,Qo,Zu,kc,ju,new Se),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function ea(n,e,t,i,r,s){Gr.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(ws.x=s*Gr.x-r*Gr.y,ws.y=r*Gr.x+s*Gr.y):ws.copy(Gr),n.copy(e),n.x+=ws.x,n.y+=ws.y,n.applyMatrix4(zd)}var ma=class extends Yt{constructor(e=null,t=1,i=1,r,s,o,a,c,l=Gt,h=Gt,u,d){super(null,o,a,c,l,h,r,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zc=new F,G0=new F,H0=new qe,wn=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=zc.subVectors(i,t).cross(G0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(zc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||H0.getNormalMatrix(e),r=this.coplanarPoint(zc).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},tr=new Kr,W0=new Se(.5,.5),ta=new F,ts=class{constructor(e=new wn,t=new wn,i=new wn,r=new wn,s=new wn,o=new wn){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=zn,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],h=s[4],u=s[5],d=s[6],f=s[7],g=s[8],x=s[9],m=s[10],p=s[11],A=s[12],w=s[13],S=s[14],T=s[15];if(r[0].setComponents(l-o,f-h,p-g,T-A).normalize(),r[1].setComponents(l+o,f+h,p+g,T+A).normalize(),r[2].setComponents(l+a,f+u,p+x,T+w).normalize(),r[3].setComponents(l-a,f-u,p-x,T-w).normalize(),i)r[4].setComponents(c,d,m,S).normalize(),r[5].setComponents(l-c,f-d,p-m,T-S).normalize();else if(r[4].setComponents(l-c,f-d,p-m,T-S).normalize(),t===zn)r[5].setComponents(l+c,f+d,p+m,T+S).normalize();else if(t===Ls)r[5].setComponents(c,d,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),tr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),tr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(tr)}intersectsSprite(e){tr.center.set(0,0,0);let t=W0.distanceTo(e.center);return tr.radius=.7071067811865476+t,tr.applyMatrix4(e.matrixWorld),this.intersectsSphere(tr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(ta.x=r.normal.x>0?e.max.x:e.min.x,ta.y=r.normal.y>0?e.max.y:e.min.y,ta.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ta)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ws=class extends Yt{constructor(e,t,i,r,s,o,a,c,l){super(e,t,i,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Oi=class extends Yt{constructor(e,t,i=Wn,r,s,o,a=Gt,c=Gt,l,h=Qn,u=1){if(h!==Qn&&h!==Hi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,r,s,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Jr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ga=class extends Oi{constructor(e,t=Wn,i=Vi,r,s,o=Gt,a=Gt,c,l=Qn){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,r,s,o,a,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Xs=class extends Yt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var $s=class n extends Ft{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],d=[],f=[],g=0,x=[],m=i/2,p=0;A(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new gt(u,3)),this.setAttribute("normal",new gt(d,3)),this.setAttribute("uv",new gt(f,2));function A(){let S=new F,T=new F,b=0,M=(t-e)/i;for(let C=0;C<=s;C++){let _=[],y=C/s,R=y*(t-e)+e;for(let I=0;I<=r;I++){let L=I/r,U=L*c+a,B=Math.sin(U),N=Math.cos(U);T.x=R*B,T.y=-y*i+m,T.z=R*N,u.push(T.x,T.y,T.z),S.set(B,M,N).normalize(),d.push(S.x,S.y,S.z),f.push(L,1-y),_.push(g++)}x.push(_)}for(let C=0;C<r;C++)for(let _=0;_<s;_++){let y=x[_][C],R=x[_+1][C],I=x[_+1][C+1],L=x[_][C+1];(e>0||_!==0)&&(h.push(y,R,L),b+=3),(t>0||_!==s-1)&&(h.push(R,I,L),b+=3)}l.addGroup(p,b,0),p+=b}function w(S){let T=g,b=new Se,M=new F,C=0,_=S===!0?e:t,y=S===!0?1:-1;for(let I=1;I<=r;I++)u.push(0,m*y,0),d.push(0,y,0),f.push(.5,.5),g++;let R=g;for(let I=0;I<=r;I++){let U=I/r*c+a,B=Math.cos(U),N=Math.sin(U);M.x=_*N,M.y=m*y,M.z=_*B,u.push(M.x,M.y,M.z),d.push(0,y,0),b.x=B*.5+.5,b.y=N*.5*y+.5,f.push(b.x,b.y),g++}for(let I=0;I<r;I++){let L=T+I,U=R+I;S===!0?h.push(U,U+1,L):h.push(U+1,U,L),C+=3}l.addGroup(p,C,S===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var An=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ke("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,o;t?o=t:o=e*i[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=i[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,i[r]===o)return r/(s-1);let h=i[r],d=i[r+1]-h,f=(o-h)/d;return(r+f)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new Se:new F);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new F,r=[],s=[],o=[],a=new F,c=new St;for(let f=0;f<=e;f++){let g=f/e;r[f]=this.getTangentAt(g,new F)}s[0]=new F,o[0]=new F;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(r[f-1],r[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Qe(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(Qe(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(f=-f);for(let g=1;g<=e;g++)s[g].applyMatrix4(c.makeRotationAxis(r[g],f*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},qs=class extends An{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Se){let i=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},xa=class extends qs{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Sh(){let n=0,e=0,t=0,i=0;function r(s,o,a,c){n=s,e=a,t=-3*s+3*o-2*a-c,i=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,h,u){let d=(o-s)/l-(a-s)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,r(o,a,d,f)},calc:function(s){let o=s*s,a=o*s;return n+e*s+t*o+i*a}}}var na=new F,Vc=new Sh,Gc=new Sh,Hc=new Sh,Bi=class extends An{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new F){let i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,h;this.closed||a>0?l=r[(a-1)%s]:(na.subVectors(r[0],r[1]).add(r[0]),l=na);let u=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(na.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=na),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Vc.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,x,m),Gc.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,x,m),Hc.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Vc.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Gc.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Hc.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return i.set(Vc.calc(c),Gc.calc(c),Hc.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new F().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Qu(n,e,t,i,r){let s=(i-e)*.5,o=(r-t)*.5,a=n*n,c=n*a;return(2*t-2*i+s+o)*c+(-3*t+3*i-2*s-o)*a+s*n+t}function X0(n,e){let t=1-n;return t*t*e}function $0(n,e){return 2*(1-n)*n*e}function q0(n,e){return n*n*e}function Cs(n,e,t,i){return X0(n,e)+$0(n,t)+q0(n,i)}function Y0(n,e){let t=1-n;return t*t*t*e}function J0(n,e){let t=1-n;return 3*t*t*n*e}function K0(n,e){return 3*(1-n)*n*n*e}function Z0(n,e){return n*n*n*e}function Rs(n,e,t,i,r){return Y0(n,e)+J0(n,t)+K0(n,i)+Z0(n,r)}var _a=class extends An{constructor(e=new Se,t=new Se,i=new Se,r=new Se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Se){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Rs(e,r.x,s.x,o.x,a.x),Rs(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ya=class extends An{constructor(e=new F,t=new F,i=new F,r=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new F){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Rs(e,r.x,s.x,o.x,a.x),Rs(e,r.y,s.y,o.y,a.y),Rs(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},va=class extends An{constructor(e=new Se,t=new Se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Se){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ba=class extends An{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ma=class extends An{constructor(e=new Se,t=new Se,i=new Se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Se){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Cs(e,r.x,s.x,o.x),Cs(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ys=class extends An{constructor(e=new F,t=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new F){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Cs(e,r.x,s.x,o.x),Cs(e,r.y,s.y,o.y),Cs(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sa=class extends An{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Se){let i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],h=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return i.set(Qu(a,c.x,l.x,h.x,u.x),Qu(a,c.y,l.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new Se().fromArray(r))}return this}},j0=Object.freeze({__proto__:null,ArcCurve:xa,CatmullRomCurve3:Bi,CubicBezierCurve:_a,CubicBezierCurve3:ya,EllipseCurve:qs,LineCurve:va,LineCurve3:ba,QuadraticBezierCurve:Ma,QuadraticBezierCurve3:Ys,SplineCurve:Sa});var ar=class n extends Ft{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),c=Math.floor(r),l=a+1,h=c+1,u=e/a,d=t/c,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let A=p*d-o;for(let w=0;w<l;w++){let S=w*u-s;g.push(S,-A,0),x.push(0,0,1),m.push(w/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let A=0;A<a;A++){let w=A+l*p,S=A+l*(p+1),T=A+1+l*(p+1),b=A+1+l*p;f.push(w,S,b),f.push(S,T,b)}this.setIndex(f),this.setAttribute("position",new gt(g,3)),this.setAttribute("normal",new gt(x,3)),this.setAttribute("uv",new gt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Js=class n extends Ft{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new F,d=new F,f=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){let A=[],w=p/i,S=0;p===0&&o===0?S=.5/t:p===i&&c===Math.PI&&(S=-.5/t);for(let T=0;T<=t;T++){let b=T/t;u.x=-e*Math.cos(r+b*s)*Math.sin(o+w*a),u.y=e*Math.cos(o+w*a),u.z=e*Math.sin(r+b*s)*Math.sin(o+w*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(b+S,1-w),A.push(l++)}h.push(A)}for(let p=0;p<i;p++)for(let A=0;A<t;A++){let w=h[p][A+1],S=h[p][A],T=h[p+1][A],b=h[p+1][A+1];(p!==0||o>0)&&f.push(w,S,b),(p!==i-1||c<Math.PI)&&f.push(S,T,b)}this.setIndex(f),this.setAttribute("position",new gt(g,3)),this.setAttribute("normal",new gt(x,3)),this.setAttribute("uv",new gt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ks=class n extends Ft{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let o=[],a=[],c=[],l=[],h=new F,u=new F,d=new F;for(let f=0;f<=i;f++)for(let g=0;g<=r;g++){let x=g/r*s,m=f/i*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(x),u.y=(e+t*Math.cos(m))*Math.sin(x),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/r),l.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=r;g++){let x=(r+1)*f+g-1,m=(r+1)*(f-1)+g-1,p=(r+1)*(f-1)+g,A=(r+1)*f+g;o.push(x,m,A),o.push(m,p,A)}this.setIndex(o),this.setAttribute("position",new gt(a,3)),this.setAttribute("normal",new gt(c,3)),this.setAttribute("uv",new gt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Zs=class n extends Ft{constructor(e=new Ys(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new F,c=new F,l=new Se,h=new F,u=[],d=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new gt(u,3)),this.setAttribute("normal",new gt(d,3)),this.setAttribute("uv",new gt(f,2));function x(){for(let w=0;w<t;w++)m(w);m(s===!1?t:0),A(),p()}function m(w){h=e.getPointAt(w/t,h);let S=o.normals[w],T=o.binormals[w];for(let b=0;b<=r;b++){let M=b/r*Math.PI*2,C=Math.sin(M),_=-Math.cos(M);c.x=_*S.x+C*T.x,c.y=_*S.y+C*T.y,c.z=_*S.z+C*T.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+i*c.x,a.y=h.y+i*c.y,a.z=h.z+i*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let w=1;w<=t;w++)for(let S=1;S<=r;S++){let T=(r+1)*(w-1)+(S-1),b=(r+1)*w+(S-1),M=(r+1)*w+S,C=(r+1)*(w-1)+S;g.push(T,b,C),g.push(b,M,C)}}function A(){for(let w=0;w<=t;w++)for(let S=0;S<=r;S++)l.x=w/t,l.y=S/r,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new j0[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var wa=class extends gn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},js=class extends vi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_h,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Aa=class extends vi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ea=class extends vi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ia(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}var lr=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ta=class extends lr{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xc,endingEnd:Xc}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case $c:s=e,a=2*t-i;break;case qc:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case $c:o=e,c=2*i-t;break;case qc:o=1,c=i+r[1]-r[0];break;default:o=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-t)/(r-t),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,A=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,w=(-1-f)*m+(1.5+f)*x+.5*g,S=f*m-f*x;for(let T=0;T!==a;++T)s[T]=p*o[h+T]+A*o[l+T]+w*o[c+T]+S*o[u+T];return s}},Ca=class extends lr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(i-t)/(r-t),u=1-h;for(let d=0;d!==a;++d)s[d]=o[l+d]*u+o[c+d]*h;return s}},Ra=class extends lr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},xn=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ia(t,this.TimeBufferType),this.values=ia(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ia(e.times,Array),values:ia(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ra(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ca(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ta(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Is:t=this.InterpolantFactoryMethodDiscrete;break;case ca:t=this.InterpolantFactoryMethodLinear;break;case ra:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ke("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Is;case this.InterpolantFactoryMethodLinear:return ca;case this.InterpolantFactoryMethodSmooth:return ra}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Be("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(Be("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){Be("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){Be("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&a0(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){Be("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===ra,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(r)c=!0;else{let u=a*i,d=u-i,f=u+i;for(let g=0;g!==i;++g){let x=t[u+g];if(x!==t[d+g]||x!==t[f+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};xn.prototype.ValueTypeName="";xn.prototype.TimeBufferType=Float32Array;xn.prototype.ValueBufferType=Float32Array;xn.prototype.DefaultInterpolation=ca;var ki=class extends xn{constructor(e,t,i){super(e,t,i)}};ki.prototype.ValueTypeName="bool";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=Is;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Ia=class extends xn{constructor(e,t,i,r){super(e,t,i,r)}};Ia.prototype.ValueTypeName="color";var Pa=class extends xn{constructor(e,t,i,r){super(e,t,i,r)}};Pa.prototype.ValueTypeName="number";var La=class extends lr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(r-t),l=e*a;for(let h=l+a;l!==h;l+=4)yi.slerpFlat(s,0,o,l-a,o,l,c);return s}},Qs=class extends xn{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new La(this.times,this.values,this.getValueSize(),e)}};Qs.prototype.ValueTypeName="quaternion";Qs.prototype.InterpolantFactoryMethodSmooth=void 0;var zi=class extends xn{constructor(e,t,i){super(e,t,i)}};zi.prototype.ValueTypeName="string";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=Is;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Da=class extends xn{constructor(e,t,i,r){super(e,t,i,r)}};Da.prototype.ValueTypeName="vector";var sa={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Ua=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Vd=new Ua,ns=class{constructor(e){this.manager=e!==void 0?e:Vd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ns.DEFAULT_MATERIAL_NAME="__DEFAULT";var Hr=new WeakMap,Na=class extends ns{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=sa.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let u=Hr.get(o);u===void 0&&(u=[],Hr.set(o,u)),u.push({onLoad:t,onError:r})}return o}let a=$r("img");function c(){h(),t&&t(this);let u=Hr.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}Hr.delete(this),s.manager.itemEnd(e)}function l(u){h(),r&&r(u),sa.remove(`image:${e}`);let d=Hr.get(this)||[];for(let f=0;f<d.length;f++){let g=d[f];g.onError&&g.onError(u)}Hr.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),sa.add(`image:${e}`,a),s.manager.itemStart(e),a.src=e,a}};var eo=class extends ns{constructor(e){super(e)}load(e,t,i,r){let s=new Yt,o=new Na(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}},cr=class extends Rt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new et(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},to=class extends cr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new et(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Wc=new St,ed=new F,td=new F,no=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Se(512,512),this.mapType=sn,this.map=null,this.mapPass=null,this.matrix=new St,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ts,this._frameExtents=new Se(1,1),this._viewportCount=1,this._viewports=[new Et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;ed.setFromMatrixPosition(e.matrixWorld),t.position.copy(ed),td.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(td),t.updateMatrixWorld(),Wc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Wc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Jc=class extends no{constructor(){super(new Vt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=or*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(i!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},io=class extends cr{constructor(e,t,i=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.distance=i,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new Jc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Kc=class extends no{constructor(){super(new Vt(90,1,.5,500)),this.isPointLightShadow=!0}},En=class extends cr{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Kc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},is=class extends Bs{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Zc=class extends no{constructor(){super(new is(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},rs=class extends cr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.shadow=new Zc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Fa=class extends Vt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var wh="\\[\\]\\.:\\/",Q0=new RegExp("["+wh+"]","g"),Ah="[^"+wh+"]",em="[^"+wh.replace("\\.","")+"]",tm=/((?:WC+[\/:])*)/.source.replace("WC",Ah),nm=/(WCOD+)?/.source.replace("WCOD",em),im=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ah),rm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ah),sm=new RegExp("^"+tm+nm+im+rm+"$"),om=["material","materials","bones","map"],jc=class{constructor(e,t,i){let r=i||Mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Mt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Q0,"")}static parseTrackName(e){let t=sm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);om.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){Be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Be("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Be("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Be("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Be("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){Be("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;Be("PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){Be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Mt.Composite=jc;Mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Mt.prototype.GetterByBindingType=[Mt.prototype._getValue_direct,Mt.prototype._getValue_array,Mt.prototype._getValue_arrayElement,Mt.prototype._getValue_toArray];Mt.prototype.SetterByBindingTypeAndVersioning=[[Mt.prototype._setValue_direct,Mt.prototype._setValue_direct_setNeedsUpdate,Mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_array,Mt.prototype._setValue_array_setNeedsUpdate,Mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_arrayElement,Mt.prototype._setValue_arrayElement_setNeedsUpdate,Mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_fromArray,Mt.prototype._setValue_fromArray_setNeedsUpdate,Mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var h1=new Float32Array(1);var nd=new St,ro=class{constructor(e,t,i=0,r=1/0){this.ray=new Ns(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Zr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Be("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return nd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(nd),this}intersectObject(e,t=!0,i=[]){return Qc(e,this,i,t),i.sort(id),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)Qc(e[r],this,i,t);return i.sort(id),i}};function id(n,e){return n.distance-e.distance}function Qc(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let o=0,a=s.length;o<a;o++)Qc(s[o],e,t,!0)}}function Eh(n,e,t,i){let r=am(i);switch(t){case mh:return n*e;case xh:return n*e/r.components*r.byteLength;case Ka:return n*e/r.components*r.byteLength;case dr:return n*e*2/r.components*r.byteLength;case Za:return n*e*2/r.components*r.byteLength;case gh:return n*e*3/r.components*r.byteLength;case Tn:return n*e*4/r.components*r.byteLength;case ja:return n*e*4/r.components*r.byteLength;case co:case ho:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case uo:case fo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case el:case nl:return Math.max(n,16)*Math.max(e,8)/4;case Qa:case tl:return Math.max(n,8)*Math.max(e,8)/2;case il:case rl:case ol:case al:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case sl:case ll:case cl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case hl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ul:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case dl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case fl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case pl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ml:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case gl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case xl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case _l:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case yl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case vl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case bl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ml:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Sl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case wl:case Al:case El:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Tl:case Cl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Rl:case Il:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function am(n){switch(n){case sn:case uh:return{byteLength:1,components:1};case os:case dh:case ni:return{byteLength:2,components:1};case Ya:case Ja:return{byteLength:2,components:4};case Wn:case qa:case Xn:return{byteLength:4,components:1};case fh:case ph:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"182"}}));typeof window<"u"&&(window.__THREE__?ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="182");function uf(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function fm(n){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let x=u[f];n.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var pm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mm=`#ifdef USE_ALPHAHASH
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
#endif`,gm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_m=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ym=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vm=`#ifdef USE_AOMAP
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
#endif`,bm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mm=`#ifdef USE_BATCHING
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
#endif`,Sm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Am=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Em=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Tm=`#ifdef USE_IRIDESCENCE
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
#endif`,Cm=`#ifdef USE_BUMPMAP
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
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Um=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Nm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Fm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Om=`#define PI 3.141592653589793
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
} // validated`,Bm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,km=`vec3 transformedNormal = objectNormal;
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
#endif`,zm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$m=`#ifdef USE_ENVMAP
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
#endif`,qm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Ym=`#ifdef USE_ENVMAP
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
#endif`,Jm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Km=`#ifdef USE_ENVMAP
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
#endif`,Zm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,eg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tg=`#ifdef USE_GRADIENTMAP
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
}`,ng=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ig=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sg=`uniform bool receiveShadow;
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
#endif`,og=`#ifdef USE_ENVMAP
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
#endif`,ag=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ug=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,dg=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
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
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
		return v;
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
	vec3 f0 = material.specularColorBlended;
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( vec3( 1.0 ) - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,fg=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#endif`,pg=`#if defined( RE_IndirectDiffuse )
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
#endif`,mg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_g=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Sg=`#if defined( USE_POINTS_UV )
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
#endif`,wg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ag=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Eg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Cg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rg=`#ifdef USE_MORPHTARGETS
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
#endif`,Ig=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Lg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Dg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ug=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ng=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Fg=`#ifdef USE_NORMALMAP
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
#endif`,Og=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,kg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$g=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * 6.28318530718;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * 6.28318530718;
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 0, 5, phi ).x + bitangent * vogelDiskSample( 0, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 1, 5, phi ).x + bitangent * vogelDiskSample( 1, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 2, 5, phi ).x + bitangent * vogelDiskSample( 2, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 3, 5, phi ).x + bitangent * vogelDiskSample( 3, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 4, 5, phi ).x + bitangent * vogelDiskSample( 4, 5, phi ).y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadow = step( depth, dp );
			#else
				shadow = step( dp, depth );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Kg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jg=`float getShadowMask() {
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,Qg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ex=`#ifdef USE_SKINNING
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
#endif`,tx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nx=`#ifdef USE_SKINNING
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
#endif`,ix=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ox=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ax=`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,lx=`#ifdef USE_TRANSMISSION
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
#endif`,cx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ux=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,px=`uniform sampler2D t2D;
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
}`,mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,xx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_x=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yx=`#include <common>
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
}`,vx=`#if DEPTH_PACKING == 3200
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
}`,bx=`#define DISTANCE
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
}`,Mx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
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
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ax=`uniform float scale;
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
}`,Ex=`uniform vec3 diffuse;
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
}`,Tx=`#include <common>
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
}`,Cx=`uniform vec3 diffuse;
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
}`,Rx=`#define LAMBERT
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
}`,Ix=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,Px=`#define MATCAP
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
}`,Lx=`#define MATCAP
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
}`,Dx=`#define NORMAL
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
}`,Ux=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Nx=`#define PHONG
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
}`,Fx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
}`,Ox=`#define STANDARD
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
}`,Bx=`#define STANDARD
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,kx=`#define TOON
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
}`,zx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,Vx=`uniform float size;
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
}`,Gx=`uniform vec3 diffuse;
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
}`,Hx=`#include <common>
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
}`,Wx=`uniform vec3 color;
uniform float opacity;
#include <common>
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
}`,Xx=`uniform float rotation;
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
}`,$x=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:pm,alphahash_pars_fragment:mm,alphamap_fragment:gm,alphamap_pars_fragment:xm,alphatest_fragment:_m,alphatest_pars_fragment:ym,aomap_fragment:vm,aomap_pars_fragment:bm,batching_pars_vertex:Mm,batching_vertex:Sm,begin_vertex:wm,beginnormal_vertex:Am,bsdfs:Em,iridescence_fragment:Tm,bumpmap_pars_fragment:Cm,clipping_planes_fragment:Rm,clipping_planes_pars_fragment:Im,clipping_planes_pars_vertex:Pm,clipping_planes_vertex:Lm,color_fragment:Dm,color_pars_fragment:Um,color_pars_vertex:Nm,color_vertex:Fm,common:Om,cube_uv_reflection_fragment:Bm,defaultnormal_vertex:km,displacementmap_pars_vertex:zm,displacementmap_vertex:Vm,emissivemap_fragment:Gm,emissivemap_pars_fragment:Hm,colorspace_fragment:Wm,colorspace_pars_fragment:Xm,envmap_fragment:$m,envmap_common_pars_fragment:qm,envmap_pars_fragment:Ym,envmap_pars_vertex:Jm,envmap_physical_pars_fragment:og,envmap_vertex:Km,fog_vertex:Zm,fog_pars_vertex:jm,fog_fragment:Qm,fog_pars_fragment:eg,gradientmap_pars_fragment:tg,lightmap_pars_fragment:ng,lights_lambert_fragment:ig,lights_lambert_pars_fragment:rg,lights_pars_begin:sg,lights_toon_fragment:ag,lights_toon_pars_fragment:lg,lights_phong_fragment:cg,lights_phong_pars_fragment:hg,lights_physical_fragment:ug,lights_physical_pars_fragment:dg,lights_fragment_begin:fg,lights_fragment_maps:pg,lights_fragment_end:mg,logdepthbuf_fragment:gg,logdepthbuf_pars_fragment:xg,logdepthbuf_pars_vertex:_g,logdepthbuf_vertex:yg,map_fragment:vg,map_pars_fragment:bg,map_particle_fragment:Mg,map_particle_pars_fragment:Sg,metalnessmap_fragment:wg,metalnessmap_pars_fragment:Ag,morphinstance_vertex:Eg,morphcolor_vertex:Tg,morphnormal_vertex:Cg,morphtarget_pars_vertex:Rg,morphtarget_vertex:Ig,normal_fragment_begin:Pg,normal_fragment_maps:Lg,normal_pars_fragment:Dg,normal_pars_vertex:Ug,normal_vertex:Ng,normalmap_pars_fragment:Fg,clearcoat_normal_fragment_begin:Og,clearcoat_normal_fragment_maps:Bg,clearcoat_pars_fragment:kg,iridescence_pars_fragment:zg,opaque_fragment:Vg,packing:Gg,premultiplied_alpha_fragment:Hg,project_vertex:Wg,dithering_fragment:Xg,dithering_pars_fragment:$g,roughnessmap_fragment:qg,roughnessmap_pars_fragment:Yg,shadowmap_pars_fragment:Jg,shadowmap_pars_vertex:Kg,shadowmap_vertex:Zg,shadowmask_pars_fragment:jg,skinbase_vertex:Qg,skinning_pars_vertex:ex,skinning_vertex:tx,skinnormal_vertex:nx,specularmap_fragment:ix,specularmap_pars_fragment:rx,tonemapping_fragment:sx,tonemapping_pars_fragment:ox,transmission_fragment:ax,transmission_pars_fragment:lx,uv_pars_fragment:cx,uv_pars_vertex:hx,uv_vertex:ux,worldpos_vertex:dx,background_vert:fx,background_frag:px,backgroundCube_vert:mx,backgroundCube_frag:gx,cube_vert:xx,cube_frag:_x,depth_vert:yx,depth_frag:vx,distance_vert:bx,distance_frag:Mx,equirect_vert:Sx,equirect_frag:wx,linedashed_vert:Ax,linedashed_frag:Ex,meshbasic_vert:Tx,meshbasic_frag:Cx,meshlambert_vert:Rx,meshlambert_frag:Ix,meshmatcap_vert:Px,meshmatcap_frag:Lx,meshnormal_vert:Dx,meshnormal_frag:Ux,meshphong_vert:Nx,meshphong_frag:Fx,meshphysical_vert:Ox,meshphysical_frag:Bx,meshtoon_vert:kx,meshtoon_frag:zx,points_vert:Vx,points_frag:Gx,shadow_vert:Hx,shadow_frag:Wx,sprite_vert:Xx,sprite_frag:$x},ue={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new Se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new Se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},si={basic:{uniforms:Jt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:Jt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new et(0)}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:Jt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:Jt([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:Jt([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new et(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:Jt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:Jt([ue.points,ue.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:Jt([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:Jt([ue.common,ue.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:Jt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:Jt([ue.sprite,ue.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distance:{uniforms:Jt([ue.common,ue.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distance_vert,fragmentShader:Je.distance_frag},shadow:{uniforms:Jt([ue.lights,ue.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};si.physical={uniforms:Jt([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new Se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new Se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new Se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};var Dl={r:0,b:0,g:0},pr=new Vn,qx=new St;function Yx(n,e,t,i,r,s,o){let a=new et(0),c=s===!0?0:1,l,h,u=null,d=0,f=null;function g(w){let S=w.isScene===!0?w.background:null;return S&&S.isTexture&&(S=(w.backgroundBlurriness>0?t:e).get(S)),S}function x(w){let S=!1,T=g(w);T===null?p(a,c):T&&T.isColor&&(p(T,1),S=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(w,S){let T=g(S);T&&(T.isCubeTexture||T.mapping===ao)?(h===void 0&&(h=new jt(new Gn(1,1,1),new gn({name:"BackgroundCubeMaterial",uniforms:fr(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:Qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,M,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),pr.copy(S.backgroundRotation),pr.x*=-1,pr.y*=-1,pr.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(pr.y*=-1,pr.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(qx.makeRotationFromEuler(pr)),h.material.toneMapped=it.getTransfer(T.colorSpace)!==lt,(u!==T||d!==T.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=T,d=T.version,f=n.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new jt(new ar(2,2),new gn({name:"BackgroundMaterial",uniforms:fr(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=it.getTransfer(T.colorSpace)!==lt,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||d!==T.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=T,d=T.version,f=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function p(w,S){w.getRGB(Dl,Mh(n)),i.buffers.color.setClear(Dl.r,Dl.g,Dl.b,S,o)}function A(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,S=1){a.set(w),c=S,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,p(a,c)},render:x,addToRenderList:m,dispose:A}}function Jx(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null),s=r,o=!1;function a(y,R,I,L,U){let B=!1,N=u(L,I,R);s!==N&&(s=N,l(s.object)),B=f(y,L,I,U),B&&g(y,L,I,U),U!==null&&e.update(U,n.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,S(y,R,I,L),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function c(){return n.createVertexArray()}function l(y){return n.bindVertexArray(y)}function h(y){return n.deleteVertexArray(y)}function u(y,R,I){let L=I.wireframe===!0,U=i[y.id];U===void 0&&(U={},i[y.id]=U);let B=U[R.id];B===void 0&&(B={},U[R.id]=B);let N=B[L];return N===void 0&&(N=d(c()),B[L]=N),N}function d(y){let R=[],I=[],L=[];for(let U=0;U<t;U++)R[U]=0,I[U]=0,L[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:I,attributeDivisors:L,object:y,attributes:{},index:null}}function f(y,R,I,L){let U=s.attributes,B=R.attributes,N=0,H=I.getAttributes();for(let K in H)if(H[K].location>=0){let ie=U[K],fe=B[K];if(fe===void 0&&(K==="instanceMatrix"&&y.instanceMatrix&&(fe=y.instanceMatrix),K==="instanceColor"&&y.instanceColor&&(fe=y.instanceColor)),ie===void 0||ie.attribute!==fe||fe&&ie.data!==fe.data)return!0;N++}return s.attributesNum!==N||s.index!==L}function g(y,R,I,L){let U={},B=R.attributes,N=0,H=I.getAttributes();for(let K in H)if(H[K].location>=0){let ie=B[K];ie===void 0&&(K==="instanceMatrix"&&y.instanceMatrix&&(ie=y.instanceMatrix),K==="instanceColor"&&y.instanceColor&&(ie=y.instanceColor));let fe={};fe.attribute=ie,ie&&ie.data&&(fe.data=ie.data),U[K]=fe,N++}s.attributes=U,s.attributesNum=N,s.index=L}function x(){let y=s.newAttributes;for(let R=0,I=y.length;R<I;R++)y[R]=0}function m(y){p(y,0)}function p(y,R){let I=s.newAttributes,L=s.enabledAttributes,U=s.attributeDivisors;I[y]=1,L[y]===0&&(n.enableVertexAttribArray(y),L[y]=1),U[y]!==R&&(n.vertexAttribDivisor(y,R),U[y]=R)}function A(){let y=s.newAttributes,R=s.enabledAttributes;for(let I=0,L=R.length;I<L;I++)R[I]!==y[I]&&(n.disableVertexAttribArray(I),R[I]=0)}function w(y,R,I,L,U,B,N){N===!0?n.vertexAttribIPointer(y,R,I,U,B):n.vertexAttribPointer(y,R,I,L,U,B)}function S(y,R,I,L){x();let U=L.attributes,B=I.getAttributes(),N=R.defaultAttributeValues;for(let H in B){let K=B[H];if(K.location>=0){let te=U[H];if(te===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(te=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(te=y.instanceColor)),te!==void 0){let ie=te.normalized,fe=te.itemSize,Ge=e.get(te);if(Ge===void 0)continue;let pe=Ge.buffer,Pe=Ge.type,Ee=Ge.bytesPerElement,$=Pe===n.INT||Pe===n.UNSIGNED_INT||te.gpuType===qa;if(te.isInterleavedBufferAttribute){let Y=te.data,se=Y.stride,be=te.offset;if(Y.isInstancedInterleavedBuffer){for(let re=0;re<K.locationSize;re++)p(K.location+re,Y.meshPerAttribute);y.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let re=0;re<K.locationSize;re++)m(K.location+re);n.bindBuffer(n.ARRAY_BUFFER,pe);for(let re=0;re<K.locationSize;re++)w(K.location+re,fe/K.locationSize,Pe,ie,se*Ee,(be+fe/K.locationSize*re)*Ee,$)}else{if(te.isInstancedBufferAttribute){for(let Y=0;Y<K.locationSize;Y++)p(K.location+Y,te.meshPerAttribute);y.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let Y=0;Y<K.locationSize;Y++)m(K.location+Y);n.bindBuffer(n.ARRAY_BUFFER,pe);for(let Y=0;Y<K.locationSize;Y++)w(K.location+Y,fe/K.locationSize,Pe,ie,fe*Ee,fe/K.locationSize*Y*Ee,$)}}else if(N!==void 0){let ie=N[H];if(ie!==void 0)switch(ie.length){case 2:n.vertexAttrib2fv(K.location,ie);break;case 3:n.vertexAttrib3fv(K.location,ie);break;case 4:n.vertexAttrib4fv(K.location,ie);break;default:n.vertexAttrib1fv(K.location,ie)}}}}A()}function T(){C();for(let y in i){let R=i[y];for(let I in R){let L=R[I];for(let U in L)h(L[U].object),delete L[U];delete R[I]}delete i[y]}}function b(y){if(i[y.id]===void 0)return;let R=i[y.id];for(let I in R){let L=R[I];for(let U in L)h(L[U].object),delete L[U];delete R[I]}delete i[y.id]}function M(y){for(let R in i){let I=i[R];if(I[y.id]===void 0)continue;let L=I[y.id];for(let U in L)h(L[U].object),delete L[U];delete I[y.id]}}function C(){_(),o=!0,s!==r&&(s=r,l(s.object))}function _(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:C,resetDefaultState:_,dispose:T,releaseStatesOfGeometry:b,releaseStatesOfProgram:M,initAttributes:x,enableAttribute:m,disableUnusedAttributes:A}}function Kx(n,e,t){let i;function r(l){i=l}function s(l,h){n.drawArrays(i,l,h),t.update(h,i,1)}function o(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),t.update(h,i,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,i,1)}function c(l,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Zx(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let M=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(M){return!(M!==Tn&&i.convert(M)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(M){let C=M===ni&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(M!==sn&&i.convert(M)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&M!==Xn&&!C)}function c(M){if(M==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(ke("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),A=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:A,maxVaryings:w,maxFragmentUniforms:S,maxSamples:T,samples:b}}function jx(n){let e=this,t=null,i=0,r=!1,s=!1,o=new wn,a=new qe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||r;return r=d,i=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!r||g===null||g.length===0||s&&!m)s?h(null):l();else{let A=s?0:i,w=A*4,S=p.clippingState||null;c.value=S,S=h(g,d,w,f);for(let T=0;T!==w;++T)S[T]=t[T];p.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=A}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=f+x*4,A=d.matrixWorldInverse;a.getNormalMatrix(A),(m===null||m.length<p)&&(m=new Float32Array(p));for(let w=0,S=f;w!==x;++w,S+=4)o.copy(u[w]).applyMatrix4(A,a),o.normal.toArray(m,S),m[S+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function Qx(n){let e=new WeakMap;function t(o,a){return a===Wa?o.mapping=Vi:a===Xa&&(o.mapping=ur),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Wa||a===Xa)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new zs(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var Wi=4,Gd=[.125,.215,.35,.446,.526,.582],gr=20,e_=256,po=new is,Hd=new et,Th=null,Ch=0,Rh=0,Ih=!1,t_=new F,Nl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=t_}=s;Th=this._renderer.getRenderTarget(),Ch=this._renderer.getActiveCubeFace(),Rh=this._renderer.getActiveMipmapLevel(),Ih=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,r,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$d(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Th,Ch,Rh),this._renderer.xr.enabled=Ih,e.scissorTest=!1,ls(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Vi||e.mapping===ur?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Th=this._renderer.getRenderTarget(),Ch=this._renderer.getActiveCubeFace(),Rh=this._renderer.getActiveMipmapLevel(),Ih=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Ht,minFilter:Ht,generateMipmaps:!1,type:ni,format:Tn,colorSpace:sr,depthBuffer:!1},r=Wd(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Wd(e,t,i);let{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=n_(s)),this._blurMaterial=r_(s,e,t),this._ggxMaterial=i_(s,e,t)}return r}_compileMaterial(e){let t=new jt(new Ft,e);this._renderer.compile(t,po)}_sceneToCubeUV(e,t,i,r,s){let c=new Vt(90,1,t,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Hd),u.toneMapping=Hn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new jt(new Gn,new Fi({name:"PMREM.Background",side:Qt,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,m=x.material,p=!1,A=e.background;A?A.isColor&&(m.color.copy(A),e.background=null,p=!0):(m.color.copy(Hd),p=!0);for(let w=0;w<6;w++){let S=w%3;S===0?(c.up.set(0,l[w],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[w],s.y,s.z)):S===1?(c.up.set(0,0,l[w]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[w],s.z)):(c.up.set(0,l[w],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[w]));let T=this._cubeSize;ls(r,S*T,w>2?T:0,T,T),u.setRenderTarget(r),p&&u.render(x,c),u.render(e,c)}u.toneMapping=f,u.autoClear=d,e.background=A}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===Vi||e.mapping===ur;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=$d()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Xd());let s=r?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=s;let a=s.uniforms;a.envMap.value=e;let c=this._cubeSize;ls(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,po)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(e,s-1,s);t.autoClear=i}_applyGGXFilter(e,t,i){let r=this._renderer,s=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[i];a.material=o;let c=o.uniforms,l=i/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),u=Math.sqrt(l*l-h*h),d=0+l*1.25,f=u*d,{_lodMax:g}=this,x=this._sizeLods[i],m=3*x*(i>g-Wi?i-g+Wi:0),p=4*(this._cubeSize-x);c.envMap.value=e.texture,c.roughness.value=f,c.mipInt.value=g-t,ls(s,m,p,3*x,2*x),r.setRenderTarget(s),r.render(a,po),c.envMap.value=s.texture,c.roughness.value=0,c.mipInt.value=g-i,ls(e,m,p,3*x,2*x),r.setRenderTarget(e),r.render(a,po)}_blur(e,t,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&Be("blur direction must be either latitudinal or longitudinal!");let h=3,u=this._lodMeshes[r];u.material=l;let d=l.uniforms,f=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*gr-1),x=s/g,m=isFinite(s)?1+Math.floor(h*x):gr;m>gr&&ke(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${gr}`);let p=[],A=0;for(let M=0;M<gr;++M){let C=M/x,_=Math.exp(-C*C/2);p.push(_),M===0?A+=_:M<m&&(A+=2*_)}for(let M=0;M<p.length;M++)p[M]=p[M]/A;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:w}=this;d.dTheta.value=g,d.mipInt.value=w-i;let S=this._sizeLods[r],T=3*S*(r>w-Wi?r-w+Wi:0),b=4*(this._cubeSize-S);ls(t,T,b,3*S,2*S),c.setRenderTarget(t),c.render(u,po)}};function n_(n){let e=[],t=[],i=[],r=n,s=n-Wi+1+Gd.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);e.push(a);let c=1/a;o>n-Wi?c=Gd[o-n+Wi-1]:o===0&&(c=0),t.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,m=2,p=1,A=new Float32Array(x*g*f),w=new Float32Array(m*g*f),S=new Float32Array(p*g*f);for(let b=0;b<f;b++){let M=b%3*2/3-1,C=b>2?0:-1,_=[M,C,0,M+2/3,C,0,M+2/3,C+1,0,M,C,0,M+2/3,C+1,0,M,C+1,0];A.set(_,x*g*b),w.set(d,m*g*b);let y=[b,b,b,b,b,b];S.set(y,p*g*b)}let T=new Ft;T.setAttribute("position",new qt(A,x)),T.setAttribute("uv",new qt(w,m)),T.setAttribute("faceIndex",new qt(S,p)),i.push(new jt(T,null)),r>Wi&&r--}return{lodMeshes:i,sizeLods:e,sigmas:t}}function Wd(n,e,t){let i=new mn(n,e,t);return i.texture.mapping=ao,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ls(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function i_(n,e,t){return new gn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:e_,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Ol(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function r_(n,e,t){let i=new Float32Array(gr),r=new F(0,1,0);return new gn({name:"SphericalGaussianBlur",defines:{n:gr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Ol(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Xd(){return new gn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ol(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function $d(){return new gn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ol(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Ol(){return`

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
	`}function s_(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Wa||c===Xa,h=c===Vi||c===ur;if(l||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Nl(n)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&r(f)?(t===null&&(t=new Nl(n)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function o_(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Yr("WebGLRenderer: "+i+" extension not supported."),r}}}function a_(n,e,t,i){let r={},s=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete r[d.id];let f=s.get(d);f&&(e.remove(f),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let f in d)e.update(d[f],n.ARRAY_BUFFER)}function l(u){let d=[],f=u.index,g=u.attributes.position,x=0;if(f!==null){let A=f.array;x=f.version;for(let w=0,S=A.length;w<S;w+=3){let T=A[w+0],b=A[w+1],M=A[w+2];d.push(T,b,b,M,M,T)}}else if(g!==void 0){let A=g.array;x=g.version;for(let w=0,S=A.length/3-1;w<S;w+=3){let T=w+0,b=w+1,M=w+2;d.push(T,b,b,M,M,T)}}else return;let m=new(vh(d)?Os:Fs)(d,1);m.version=x;let p=s.get(u);p&&e.remove(p),s.set(u,m)}function h(u){let d=s.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return s.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function l_(n,e,t){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function c(d,f){n.drawElements(i,f,s,d*o),t.update(f,i,1)}function l(d,f,g){g!==0&&(n.drawElementsInstanced(i,f,s,d*o,g),t.update(f,i,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,i,1)}function u(d,f,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,s,d,0,x,0,g);let p=0;for(let A=0;A<g;A++)p+=f[A]*x[A];t.update(p,i,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function c_(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:Be("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function h_(n,e,t){let i=new WeakMap,r=new Et;function s(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let _=function(){M.dispose(),i.delete(a),a.removeEventListener("dispose",_)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],A=a.morphAttributes.color||[],w=0;f===!0&&(w=1),g===!0&&(w=2),x===!0&&(w=3);let S=a.attributes.position.count*w,T=1;S>e.maxTextureSize&&(T=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let b=new Float32Array(S*T*4*u),M=new Us(b,S,T,u);M.type=Xn,M.needsUpdate=!0;let C=w*4;for(let y=0;y<u;y++){let R=m[y],I=p[y],L=A[y],U=S*T*4*y;for(let B=0;B<R.count;B++){let N=B*C;f===!0&&(r.fromBufferAttribute(R,B),b[U+N+0]=r.x,b[U+N+1]=r.y,b[U+N+2]=r.z,b[U+N+3]=0),g===!0&&(r.fromBufferAttribute(I,B),b[U+N+4]=r.x,b[U+N+5]=r.y,b[U+N+6]=r.z,b[U+N+7]=0),x===!0&&(r.fromBufferAttribute(L,B),b[U+N+8]=r.x,b[U+N+9]=r.y,b[U+N+10]=r.z,b[U+N+11]=L.itemSize===4?r.w:1)}}d={count:u,texture:M,size:new Se(S,T)},i.set(a,d),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function u_(n,e,t,i){let r=new WeakMap;function s(c){let l=i.render.frame,h=c.geometry,u=e.get(c,h);if(r.get(u)!==l&&(e.update(u),r.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==l&&(d.update(),r.set(d,l))}return u}function o(){r=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}var d_={[rh]:"LINEAR_TONE_MAPPING",[sh]:"REINHARD_TONE_MAPPING",[oh]:"CINEON_TONE_MAPPING",[oo]:"ACES_FILMIC_TONE_MAPPING",[lh]:"AGX_TONE_MAPPING",[ch]:"NEUTRAL_TONE_MAPPING",[ah]:"CUSTOM_TONE_MAPPING"};function f_(n,e,t,i,r){let s=new mn(e,t,{type:n,depthBuffer:i,stencilBuffer:r}),o=new mn(e,t,{type:ni,depthBuffer:!1,stencilBuffer:!1}),a=new Ft;a.setAttribute("position",new gt([-1,3,0,-1,-1,0,3,-1,0],3)),a.setAttribute("uv",new gt([0,2,0,0,2,0],2));let c=new wa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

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

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),l=new jt(a,c),h=new is(-1,1,1,-1,0,1),u=null,d=null,f=!1,g,x=null,m=[],p=!1;this.setSize=function(A,w){s.setSize(A,w),o.setSize(A,w);for(let S=0;S<m.length;S++){let T=m[S];T.setSize&&T.setSize(A,w)}},this.setEffects=function(A){m=A,p=m.length>0&&m[0].isRenderPass===!0;let w=s.width,S=s.height;for(let T=0;T<m.length;T++){let b=m[T];b.setSize&&b.setSize(w,S)}},this.begin=function(A,w){if(f||A.toneMapping===Hn&&m.length===0)return!1;if(x=w,w!==null){let S=w.width,T=w.height;(s.width!==S||s.height!==T)&&this.setSize(S,T)}return p===!1&&A.setRenderTarget(s),g=A.toneMapping,A.toneMapping=Hn,!0},this.hasRenderPass=function(){return p},this.end=function(A,w){A.toneMapping=g,f=!0;let S=s,T=o;for(let b=0;b<m.length;b++){let M=m[b];if(M.enabled!==!1&&(M.render(A,T,S,w),M.needsSwap!==!1)){let C=S;S=T,T=C}}if(u!==A.outputColorSpace||d!==A.toneMapping){u=A.outputColorSpace,d=A.toneMapping,c.defines={},it.getTransfer(u)===lt&&(c.defines.SRGB_TRANSFER="");let b=d_[d];b&&(c.defines[b]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=S.texture,A.setRenderTarget(x),A.render(l,h),x=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){s.dispose(),o.dispose(),a.dispose(),c.dispose()}}var df=new Yt,Dh=new Oi(1,1),ff=new Us,pf=new fa,mf=new ks,qd=[],Yd=[],Jd=new Float32Array(16),Kd=new Float32Array(9),Zd=new Float32Array(4);function hs(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=qd[r];if(s===void 0&&(s=new Float32Array(r),qd[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Ot(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Bt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Bl(n,e){let t=Yd[e];t===void 0&&(t=new Int32Array(e),Yd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function p_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function m_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;n.uniform2fv(this.addr,e),Bt(t,e)}}function g_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ot(t,e))return;n.uniform3fv(this.addr,e),Bt(t,e)}}function x_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;n.uniform4fv(this.addr,e),Bt(t,e)}}function __(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ot(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,i))return;Zd.set(i),n.uniformMatrix2fv(this.addr,!1,Zd),Bt(t,i)}}function y_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ot(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,i))return;Kd.set(i),n.uniformMatrix3fv(this.addr,!1,Kd),Bt(t,i)}}function v_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ot(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,i))return;Jd.set(i),n.uniformMatrix4fv(this.addr,!1,Jd),Bt(t,i)}}function b_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function M_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;n.uniform2iv(this.addr,e),Bt(t,e)}}function S_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;n.uniform3iv(this.addr,e),Bt(t,e)}}function w_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;n.uniform4iv(this.addr,e),Bt(t,e)}}function A_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function E_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;n.uniform2uiv(this.addr,e),Bt(t,e)}}function T_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;n.uniform3uiv(this.addr,e),Bt(t,e)}}function C_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;n.uniform4uiv(this.addr,e),Bt(t,e)}}function R_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Dh.compareFunction=t.isReversedDepthBuffer()?Ll:Pl,s=Dh):s=df,t.setTexture2D(e||s,r)}function I_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||pf,r)}function P_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||mf,r)}function L_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||ff,r)}function D_(n){switch(n){case 5126:return p_;case 35664:return m_;case 35665:return g_;case 35666:return x_;case 35674:return __;case 35675:return y_;case 35676:return v_;case 5124:case 35670:return b_;case 35667:case 35671:return M_;case 35668:case 35672:return S_;case 35669:case 35673:return w_;case 5125:return A_;case 36294:return E_;case 36295:return T_;case 36296:return C_;case 35678:case 36198:case 36298:case 36306:case 35682:return R_;case 35679:case 36299:case 36307:return I_;case 35680:case 36300:case 36308:case 36293:return P_;case 36289:case 36303:case 36311:case 36292:return L_}}function U_(n,e){n.uniform1fv(this.addr,e)}function N_(n,e){let t=hs(e,this.size,2);n.uniform2fv(this.addr,t)}function F_(n,e){let t=hs(e,this.size,3);n.uniform3fv(this.addr,t)}function O_(n,e){let t=hs(e,this.size,4);n.uniform4fv(this.addr,t)}function B_(n,e){let t=hs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function k_(n,e){let t=hs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function z_(n,e){let t=hs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function V_(n,e){n.uniform1iv(this.addr,e)}function G_(n,e){n.uniform2iv(this.addr,e)}function H_(n,e){n.uniform3iv(this.addr,e)}function W_(n,e){n.uniform4iv(this.addr,e)}function X_(n,e){n.uniform1uiv(this.addr,e)}function $_(n,e){n.uniform2uiv(this.addr,e)}function q_(n,e){n.uniform3uiv(this.addr,e)}function Y_(n,e){n.uniform4uiv(this.addr,e)}function J_(n,e,t){let i=this.cache,r=e.length,s=Bl(t,r);Ot(i,s)||(n.uniform1iv(this.addr,s),Bt(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=Dh:o=df;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function K_(n,e,t){let i=this.cache,r=e.length,s=Bl(t,r);Ot(i,s)||(n.uniform1iv(this.addr,s),Bt(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||pf,s[o])}function Z_(n,e,t){let i=this.cache,r=e.length,s=Bl(t,r);Ot(i,s)||(n.uniform1iv(this.addr,s),Bt(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||mf,s[o])}function j_(n,e,t){let i=this.cache,r=e.length,s=Bl(t,r);Ot(i,s)||(n.uniform1iv(this.addr,s),Bt(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||ff,s[o])}function Q_(n){switch(n){case 5126:return U_;case 35664:return N_;case 35665:return F_;case 35666:return O_;case 35674:return B_;case 35675:return k_;case 35676:return z_;case 5124:case 35670:return V_;case 35667:case 35671:return G_;case 35668:case 35672:return H_;case 35669:case 35673:return W_;case 5125:return X_;case 36294:return $_;case 36295:return q_;case 36296:return Y_;case 35678:case 36198:case 36298:case 36306:case 35682:return J_;case 35679:case 36299:case 36307:return K_;case 35680:case 36300:case 36308:case 36293:return Z_;case 36289:case 36303:case 36311:case 36292:return j_}}var Uh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=D_(t.type)}},Nh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Q_(t.type)}},Fh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},Ph=/(\w+)(\])?(\[|\.)?/g;function jd(n,e){n.seq.push(e),n.map[e.id]=e}function ey(n,e,t){let i=n.name,r=i.length;for(Ph.lastIndex=0;;){let s=Ph.exec(i),o=Ph.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){jd(t,l===void 0?new Uh(a,n,e):new Nh(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new Fh(a),jd(t,u)),t=u}}}var cs=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);ey(a,c,this)}let r=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function Qd(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var ty=37297,ny=0;function iy(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var ef=new qe;function ry(n){it._getMatrix(ef,it.workingColorSpace,n);let e=`mat3( ${ef.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(n)){case Ps:return[e,"LinearTransferOETF"];case lt:return[e,"sRGBTransferOETF"];default:return ke("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function tf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+iy(n.getShaderSource(e),a)}else return s}function sy(n,e){let t=ry(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var oy={[rh]:"Linear",[sh]:"Reinhard",[oh]:"Cineon",[oo]:"ACESFilmic",[lh]:"AgX",[ch]:"Neutral",[ah]:"Custom"};function ay(n,e){let t=oy[e];return t===void 0?(ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ul=new F;function ly(){it.getLuminanceCoefficients(Ul);let n=Ul.x.toFixed(4),e=Ul.y.toFixed(4),t=Ul.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(go).join(`
`)}function hy(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function uy(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function go(n){return n!==""}function nf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function rf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var dy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Oh(n){return n.replace(dy,py)}var fy=new Map;function py(n,e){let t=Je[e];if(t===void 0){let i=fy.get(e);if(i!==void 0)t=Je[i],ke('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Oh(t)}var my=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sf(n){return n.replace(my,gy)}function gy(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function of(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var xy={[hr]:"SHADOWMAP_TYPE_PCF",[ss]:"SHADOWMAP_TYPE_VSM"};function _y(n){return xy[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var yy={[Vi]:"ENVMAP_TYPE_CUBE",[ur]:"ENVMAP_TYPE_CUBE",[ao]:"ENVMAP_TYPE_CUBE_UV"};function vy(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":yy[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var by={[ur]:"ENVMAP_MODE_REFRACTION"};function My(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":by[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Sy={[ih]:"ENVMAP_BLENDING_MULTIPLY",[Ad]:"ENVMAP_BLENDING_MIX",[Ed]:"ENVMAP_BLENDING_ADD"};function wy(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Sy[n.combine]||"ENVMAP_BLENDING_NONE"}function Ay(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Ey(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=_y(t),l=vy(t),h=My(t),u=wy(t),d=Ay(t),f=cy(t),g=hy(s),x=r.createProgram(),m,p,A=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(go).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(go).join(`
`),p.length>0&&(p+=`
`)):(m=[of(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(go).join(`
`),p=[of(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Hn?"#define TONE_MAPPING":"",t.toneMapping!==Hn?Je.tonemapping_pars_fragment:"",t.toneMapping!==Hn?ay("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,sy("linearToOutputTexel",t.outputColorSpace),ly(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(go).join(`
`)),o=Oh(o),o=nf(o,t),o=rf(o,t),a=Oh(a),a=nf(a,t),a=rf(a,t),o=sf(o),a=sf(a),t.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===yh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===yh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let w=A+m+o,S=A+p+a,T=Qd(r,r.VERTEX_SHADER,w),b=Qd(r,r.FRAGMENT_SHADER,S);r.attachShader(x,T),r.attachShader(x,b),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function M(R){if(n.debug.checkShaderErrors){let I=r.getProgramInfoLog(x)||"",L=r.getShaderInfoLog(T)||"",U=r.getShaderInfoLog(b)||"",B=I.trim(),N=L.trim(),H=U.trim(),K=!0,te=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(K=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,T,b);else{let ie=tf(r,T,"vertex"),fe=tf(r,b,"fragment");Be("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+B+`
`+ie+`
`+fe)}else B!==""?ke("WebGLProgram: Program Info Log:",B):(N===""||H==="")&&(te=!1);te&&(R.diagnostics={runnable:K,programLog:B,vertexShader:{log:N,prefix:m},fragmentShader:{log:H,prefix:p}})}r.deleteShader(T),r.deleteShader(b),C=new cs(r,x),_=uy(r,x)}let C;this.getUniforms=function(){return C===void 0&&M(this),C};let _;this.getAttributes=function(){return _===void 0&&M(this),_};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=r.getProgramParameter(x,ty)),y},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ny++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=b,this}var Ty=0,Bh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new kh(e),t.set(e,i)),i}},kh=class{constructor(e){this.id=Ty++,this.code=e,this.usedTimes=0}};function Cy(n,e,t,i,r,s,o){let a=new Zr,c=new Bh,l=new Set,h=[],u=new Map,d=r.logarithmicDepthBuffer,f=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,y,R,I,L){let U=I.fog,B=L.geometry,N=_.isMeshStandardMaterial?I.environment:null,H=(_.isMeshStandardMaterial?t:e).get(_.envMap||N),K=H&&H.mapping===ao?H.image.height:null,te=g[_.type];_.precision!==null&&(f=r.getMaxPrecision(_.precision),f!==_.precision&&ke("WebGLProgram.getParameters:",_.precision,"not supported, using",f,"instead."));let ie=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,fe=ie!==void 0?ie.length:0,Ge=0;B.morphAttributes.position!==void 0&&(Ge=1),B.morphAttributes.normal!==void 0&&(Ge=2),B.morphAttributes.color!==void 0&&(Ge=3);let pe,Pe,Ee,$;if(te){let ut=si[te];pe=ut.vertexShader,Pe=ut.fragmentShader}else pe=_.vertexShader,Pe=_.fragmentShader,c.update(_),Ee=c.getVertexShaderID(_),$=c.getFragmentShaderID(_);let Y=n.getRenderTarget(),se=n.state.buffers.depth.getReversed(),be=L.isInstancedMesh===!0,re=L.isBatchedMesh===!0,Ue=!!_.map,Ye=!!_.matcap,Ie=!!H,He=!!_.aoMap,$e=!!_.lightMap,Le=!!_.bumpMap,Ze=!!_.normalMap,D=!!_.displacementMap,ht=!!_.emissiveMap,nt=!!_.metalnessMap,yt=!!_.roughnessMap,we=_.anisotropy>0,P=_.clearcoat>0,v=_.dispersion>0,k=_.iridescence>0,J=_.sheen>0,j=_.transmission>0,q=we&&!!_.anisotropyMap,Te=P&&!!_.clearcoatMap,ae=P&&!!_.clearcoatNormalMap,Me=P&&!!_.clearcoatRoughnessMap,Ve=k&&!!_.iridescenceMap,ee=k&&!!_.iridescenceThicknessMap,ce=J&&!!_.sheenColorMap,ve=J&&!!_.sheenRoughnessMap,Ae=!!_.specularMap,le=!!_.specularColorMap,Ke=!!_.specularIntensityMap,O=j&&!!_.transmissionMap,me=j&&!!_.thicknessMap,ne=!!_.gradientMap,ge=!!_.alphaMap,Q=_.alphaTest>0,Z=!!_.alphaHash,oe=!!_.extensions,Xe=Hn;_.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Xe=n.toneMapping);let vt={shaderID:te,shaderType:_.type,shaderName:_.name,vertexShader:pe,fragmentShader:Pe,defines:_.defines,customVertexShaderID:Ee,customFragmentShaderID:$,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:f,batching:re,batchingColor:re&&L._colorsTexture!==null,instancing:be,instancingColor:be&&L.instanceColor!==null,instancingMorph:be&&L.morphTexture!==null,outputColorSpace:Y===null?n.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:sr,alphaToCoverage:!!_.alphaToCoverage,map:Ue,matcap:Ye,envMap:Ie,envMapMode:Ie&&H.mapping,envMapCubeUVHeight:K,aoMap:He,lightMap:$e,bumpMap:Le,normalMap:Ze,displacementMap:D,emissiveMap:ht,normalMapObjectSpace:Ze&&_.normalMapType===Rd,normalMapTangentSpace:Ze&&_.normalMapType===_h,metalnessMap:nt,roughnessMap:yt,anisotropy:we,anisotropyMap:q,clearcoat:P,clearcoatMap:Te,clearcoatNormalMap:ae,clearcoatRoughnessMap:Me,dispersion:v,iridescence:k,iridescenceMap:Ve,iridescenceThicknessMap:ee,sheen:J,sheenColorMap:ce,sheenRoughnessMap:ve,specularMap:Ae,specularColorMap:le,specularIntensityMap:Ke,transmission:j,transmissionMap:O,thicknessMap:me,gradientMap:ne,opaque:_.transparent===!1&&_.blending===ir&&_.alphaToCoverage===!1,alphaMap:ge,alphaTest:Q,alphaHash:Z,combine:_.combine,mapUv:Ue&&x(_.map.channel),aoMapUv:He&&x(_.aoMap.channel),lightMapUv:$e&&x(_.lightMap.channel),bumpMapUv:Le&&x(_.bumpMap.channel),normalMapUv:Ze&&x(_.normalMap.channel),displacementMapUv:D&&x(_.displacementMap.channel),emissiveMapUv:ht&&x(_.emissiveMap.channel),metalnessMapUv:nt&&x(_.metalnessMap.channel),roughnessMapUv:yt&&x(_.roughnessMap.channel),anisotropyMapUv:q&&x(_.anisotropyMap.channel),clearcoatMapUv:Te&&x(_.clearcoatMap.channel),clearcoatNormalMapUv:ae&&x(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Me&&x(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Ve&&x(_.iridescenceMap.channel),iridescenceThicknessMapUv:ee&&x(_.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&x(_.sheenColorMap.channel),sheenRoughnessMapUv:ve&&x(_.sheenRoughnessMap.channel),specularMapUv:Ae&&x(_.specularMap.channel),specularColorMapUv:le&&x(_.specularColorMap.channel),specularIntensityMapUv:Ke&&x(_.specularIntensityMap.channel),transmissionMapUv:O&&x(_.transmissionMap.channel),thicknessMapUv:me&&x(_.thicknessMap.channel),alphaMapUv:ge&&x(_.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Ze||we),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!B.attributes.uv&&(Ue||ge),fog:!!U,useFog:_.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:se,skinning:L.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:Ge,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:Xe,decodeVideoTexture:Ue&&_.map.isVideoTexture===!0&&it.getTransfer(_.map.colorSpace)===lt,decodeVideoTextureEmissive:ht&&_.emissiveMap.isVideoTexture===!0&&it.getTransfer(_.emissiveMap.colorSpace)===lt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===wt,flipSided:_.side===Qt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:oe&&_.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(oe&&_.extensions.multiDraw===!0||re)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return vt.vertexUv1s=l.has(1),vt.vertexUv2s=l.has(2),vt.vertexUv3s=l.has(3),l.clear(),vt}function p(_){let y=[];if(_.shaderID?y.push(_.shaderID):(y.push(_.customVertexShaderID),y.push(_.customFragmentShaderID)),_.defines!==void 0)for(let R in _.defines)y.push(R),y.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(A(y,_),w(y,_),y.push(n.outputColorSpace)),y.push(_.customProgramCacheKey),y.join()}function A(_,y){_.push(y.precision),_.push(y.outputColorSpace),_.push(y.envMapMode),_.push(y.envMapCubeUVHeight),_.push(y.mapUv),_.push(y.alphaMapUv),_.push(y.lightMapUv),_.push(y.aoMapUv),_.push(y.bumpMapUv),_.push(y.normalMapUv),_.push(y.displacementMapUv),_.push(y.emissiveMapUv),_.push(y.metalnessMapUv),_.push(y.roughnessMapUv),_.push(y.anisotropyMapUv),_.push(y.clearcoatMapUv),_.push(y.clearcoatNormalMapUv),_.push(y.clearcoatRoughnessMapUv),_.push(y.iridescenceMapUv),_.push(y.iridescenceThicknessMapUv),_.push(y.sheenColorMapUv),_.push(y.sheenRoughnessMapUv),_.push(y.specularMapUv),_.push(y.specularColorMapUv),_.push(y.specularIntensityMapUv),_.push(y.transmissionMapUv),_.push(y.thicknessMapUv),_.push(y.combine),_.push(y.fogExp2),_.push(y.sizeAttenuation),_.push(y.morphTargetsCount),_.push(y.morphAttributeCount),_.push(y.numDirLights),_.push(y.numPointLights),_.push(y.numSpotLights),_.push(y.numSpotLightMaps),_.push(y.numHemiLights),_.push(y.numRectAreaLights),_.push(y.numDirLightShadows),_.push(y.numPointLightShadows),_.push(y.numSpotLightShadows),_.push(y.numSpotLightShadowsWithMaps),_.push(y.numLightProbes),_.push(y.shadowMapType),_.push(y.toneMapping),_.push(y.numClippingPlanes),_.push(y.numClipIntersection),_.push(y.depthPacking)}function w(_,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),_.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),_.push(a.mask)}function S(_){let y=g[_.type],R;if(y){let I=si[y];R=kd.clone(I.uniforms)}else R=_.uniforms;return R}function T(_,y){let R=u.get(y);return R!==void 0?++R.usedTimes:(R=new Ey(n,y,_,s),h.push(R),u.set(y,R)),R}function b(_){if(--_.usedTimes===0){let y=h.indexOf(_);h[y]=h[h.length-1],h.pop(),u.delete(_.cacheKey),_.destroy()}}function M(_){c.remove(_)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:S,acquireProgram:T,releaseProgram:b,releaseShaderCache:M,programs:h,dispose:C}}function Ry(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function Iy(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function af(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function lf(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(u,d,f,g,x,m){let p=n[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},n[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),e++,p}function a(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?i.push(p):f.transparent===!0?r.push(p):t.push(p)}function c(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?i.unshift(p):f.transparent===!0?r.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||Iy),i.length>1&&i.sort(d||af),r.length>1&&r.sort(d||af)}function h(){for(let u=e,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:c,finish:h,sort:l}}function Py(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new lf,n.set(i,[o])):r>=s.length?(o=new lf,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Ly(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new et};break;case"SpotLight":t={position:new F,direction:new F,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new et,groundColor:new et};break;case"RectAreaLight":t={color:new et,position:new F,halfWidth:new F,halfHeight:new F};break}return n[e.id]=t,t}}}function Dy(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Uy=0;function Ny(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Fy(n){let e=new Ly,t=Dy(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new F);let r=new F,s=new St,o=new St;function a(l){let h=0,u=0,d=0;for(let _=0;_<9;_++)i.probe[_].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,A=0,w=0,S=0,T=0,b=0,M=0;l.sort(Ny);for(let _=0,y=l.length;_<y;_++){let R=l[_],I=R.color,L=R.intensity,U=R.distance,B=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===dr?B=R.shadow.map.texture:B=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=I.r*L,u+=I.g*L,d+=I.b*L;else if(R.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(R.sh.coefficients[N],L);M++}else if(R.isDirectionalLight){let N=e.get(R);if(N.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let H=R.shadow,K=t.get(R);K.shadowIntensity=H.intensity,K.shadowBias=H.bias,K.shadowNormalBias=H.normalBias,K.shadowRadius=H.radius,K.shadowMapSize=H.mapSize,i.directionalShadow[f]=K,i.directionalShadowMap[f]=B,i.directionalShadowMatrix[f]=R.shadow.matrix,A++}i.directional[f]=N,f++}else if(R.isSpotLight){let N=e.get(R);N.position.setFromMatrixPosition(R.matrixWorld),N.color.copy(I).multiplyScalar(L),N.distance=U,N.coneCos=Math.cos(R.angle),N.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),N.decay=R.decay,i.spot[x]=N;let H=R.shadow;if(R.map&&(i.spotLightMap[T]=R.map,T++,H.updateMatrices(R),R.castShadow&&b++),i.spotLightMatrix[x]=H.matrix,R.castShadow){let K=t.get(R);K.shadowIntensity=H.intensity,K.shadowBias=H.bias,K.shadowNormalBias=H.normalBias,K.shadowRadius=H.radius,K.shadowMapSize=H.mapSize,i.spotShadow[x]=K,i.spotShadowMap[x]=B,S++}x++}else if(R.isRectAreaLight){let N=e.get(R);N.color.copy(I).multiplyScalar(L),N.halfWidth.set(R.width*.5,0,0),N.halfHeight.set(0,R.height*.5,0),i.rectArea[m]=N,m++}else if(R.isPointLight){let N=e.get(R);if(N.color.copy(R.color).multiplyScalar(R.intensity),N.distance=R.distance,N.decay=R.decay,R.castShadow){let H=R.shadow,K=t.get(R);K.shadowIntensity=H.intensity,K.shadowBias=H.bias,K.shadowNormalBias=H.normalBias,K.shadowRadius=H.radius,K.shadowMapSize=H.mapSize,K.shadowCameraNear=H.camera.near,K.shadowCameraFar=H.camera.far,i.pointShadow[g]=K,i.pointShadowMap[g]=B,i.pointShadowMatrix[g]=R.shadow.matrix,w++}i.point[g]=N,g++}else if(R.isHemisphereLight){let N=e.get(R);N.skyColor.copy(R.color).multiplyScalar(L),N.groundColor.copy(R.groundColor).multiplyScalar(L),i.hemi[p]=N,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ue.LTC_FLOAT_1,i.rectAreaLTC2=ue.LTC_FLOAT_2):(i.rectAreaLTC1=ue.LTC_HALF_1,i.rectAreaLTC2=ue.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let C=i.hash;(C.directionalLength!==f||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==A||C.numPointShadows!==w||C.numSpotShadows!==S||C.numSpotMaps!==T||C.numLightProbes!==M)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.pointShadow.length=w,i.pointShadowMap.length=w,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=A,i.pointShadowMatrix.length=w,i.spotLightMatrix.length=S+T-b,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=M,C.directionalLength=f,C.pointLength=g,C.spotLength=x,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=A,C.numPointShadows=w,C.numSpotShadows=S,C.numSpotMaps=T,C.numLightProbes=M,i.version=Uy++)}function c(l,h){let u=0,d=0,f=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,A=l.length;p<A;p++){let w=l[p];if(w.isDirectionalLight){let S=i.directional[u];S.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(m),u++}else if(w.isSpotLight){let S=i.spot[f];S.position.setFromMatrixPosition(w.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(m),f++}else if(w.isRectAreaLight){let S=i.rectArea[g];S.position.setFromMatrixPosition(w.matrixWorld),S.position.applyMatrix4(m),o.identity(),s.copy(w.matrixWorld),s.premultiply(m),o.extractRotation(s),S.halfWidth.set(w.width*.5,0,0),S.halfHeight.set(0,w.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),g++}else if(w.isPointLight){let S=i.point[d];S.position.setFromMatrixPosition(w.matrixWorld),S.position.applyMatrix4(m),d++}else if(w.isHemisphereLight){let S=i.hemi[x];S.direction.setFromMatrixPosition(w.matrixWorld),S.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:i}}function cf(n){let e=new Fy(n),t=[],i=[];function r(h){l.camera=h,t.length=0,i.length=0}function s(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function Oy(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new cf(n),e.set(r,[a])):s>=o.length?(a=new cf(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var By=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ky=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,zy=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],Vy=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],hf=new St,mo=new F,Lh=new F;function Gy(n,e,t){let i=new ts,r=new Se,s=new Se,o=new Et,a=new Aa,c=new Ea,l={},h=t.maxTextureSize,u={[xi]:Qt,[Qt]:xi,[wt]:wt},d=new gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Se},radius:{value:4}},vertexShader:By,fragmentShader:ky}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Ft;g.setAttribute("position",new qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new jt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hr;let p=this.type;this.render=function(b,M,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;b.type===od&&(ke("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),b.type=hr);let _=n.getRenderTarget(),y=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),I=n.state;I.setBlending(ti),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let L=p!==this.type;L&&M.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(B=>B.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,B=b.length;U<B;U++){let N=b[U],H=N.shadow;if(H===void 0){ke("WebGLShadowMap:",N,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);let K=H.getFrameExtents();if(r.multiply(K),s.copy(H.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/K.x),r.x=s.x*K.x,H.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/K.y),r.y=s.y*K.y,H.mapSize.y=s.y)),H.map===null||L===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===ss){if(N.isPointLight){ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new mn(r.x,r.y,{format:dr,type:ni,minFilter:Ht,magFilter:Ht,generateMipmaps:!1}),H.map.texture.name=N.name+".shadowMap",H.map.depthTexture=new Oi(r.x,r.y,Xn),H.map.depthTexture.name=N.name+".shadowMapDepth",H.map.depthTexture.format=Qn,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Gt,H.map.depthTexture.magFilter=Gt}else{N.isPointLight?(H.map=new zs(r.x),H.map.depthTexture=new ga(r.x,Wn)):(H.map=new mn(r.x,r.y),H.map.depthTexture=new Oi(r.x,r.y,Wn)),H.map.depthTexture.name=N.name+".shadowMap",H.map.depthTexture.format=Qn;let ie=n.state.buffers.depth.getReversed();this.type===hr?(H.map.depthTexture.compareFunction=ie?Ll:Pl,H.map.depthTexture.minFilter=Ht,H.map.depthTexture.magFilter=Ht):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Gt,H.map.depthTexture.magFilter=Gt)}H.camera.updateProjectionMatrix()}let te=H.map.isWebGLCubeRenderTarget?6:1;for(let ie=0;ie<te;ie++){if(H.map.isWebGLCubeRenderTarget)n.setRenderTarget(H.map,ie),n.clear();else{ie===0&&(n.setRenderTarget(H.map),n.clear());let fe=H.getViewport(ie);o.set(s.x*fe.x,s.y*fe.y,s.x*fe.z,s.y*fe.w),I.viewport(o)}if(N.isPointLight){let fe=H.camera,Ge=H.matrix,pe=N.distance||fe.far;pe!==fe.far&&(fe.far=pe,fe.updateProjectionMatrix()),mo.setFromMatrixPosition(N.matrixWorld),fe.position.copy(mo),Lh.copy(fe.position),Lh.add(zy[ie]),fe.up.copy(Vy[ie]),fe.lookAt(Lh),fe.updateMatrixWorld(),Ge.makeTranslation(-mo.x,-mo.y,-mo.z),hf.multiplyMatrices(fe.projectionMatrix,fe.matrixWorldInverse),H._frustum.setFromProjectionMatrix(hf,fe.coordinateSystem,fe.reversedDepth)}else H.updateMatrices(N);i=H.getFrustum(),S(M,C,H.camera,N,this.type)}H.isPointLightShadow!==!0&&this.type===ss&&A(H,C),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(_,y,R)};function A(b,M){let C=e.update(x);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new mn(r.x,r.y,{format:dr,type:ni})),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(M,null,C,d,x,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(M,null,C,f,x,null)}function w(b,M,C,_){let y=null,R=C.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(R!==void 0)y=R;else if(y=C.isPointLight===!0?c:a,n.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let I=y.uuid,L=M.uuid,U=l[I];U===void 0&&(U={},l[I]=U);let B=U[L];B===void 0&&(B=y.clone(),U[L]=B,M.addEventListener("dispose",T)),y=B}if(y.visible=M.visible,y.wireframe=M.wireframe,_===ss?y.side=M.shadowSide!==null?M.shadowSide:M.side:y.side=M.shadowSide!==null?M.shadowSide:u[M.side],y.alphaMap=M.alphaMap,y.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,y.map=M.map,y.clipShadows=M.clipShadows,y.clippingPlanes=M.clippingPlanes,y.clipIntersection=M.clipIntersection,y.displacementMap=M.displacementMap,y.displacementScale=M.displacementScale,y.displacementBias=M.displacementBias,y.wireframeLinewidth=M.wireframeLinewidth,y.linewidth=M.linewidth,C.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let I=n.properties.get(y);I.light=C}return y}function S(b,M,C,_,y){if(b.visible===!1)return;if(b.layers.test(M.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&y===ss)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,b.matrixWorld);let L=e.update(b),U=b.material;if(Array.isArray(U)){let B=L.groups;for(let N=0,H=B.length;N<H;N++){let K=B[N],te=U[K.materialIndex];if(te&&te.visible){let ie=w(b,te,_,y);b.onBeforeShadow(n,b,M,C,L,ie,K),n.renderBufferDirect(C,null,L,ie,b,K),b.onAfterShadow(n,b,M,C,L,ie,K)}}}else if(U.visible){let B=w(b,U,_,y);b.onBeforeShadow(n,b,M,C,L,B,null),n.renderBufferDirect(C,null,L,B,b,null),b.onAfterShadow(n,b,M,C,L,B,null)}}let I=b.children;for(let L=0,U=I.length;L<U;L++)S(I[L],M,C,_,y)}function T(b){b.target.removeEventListener("dispose",T);for(let C in l){let _=l[C],y=b.target.uuid;y in _&&(_[y].dispose(),delete _[y])}}}var Hy={[Oa]:Ba,[ka]:Ga,[za]:Ha,[rr]:Va,[Ba]:Oa,[Ga]:ka,[Ha]:za,[Va]:rr};function Wy(n,e){function t(){let O=!1,me=new Et,ne=null,ge=new Et(0,0,0,0);return{setMask:function(Q){ne!==Q&&!O&&(n.colorMask(Q,Q,Q,Q),ne=Q)},setLocked:function(Q){O=Q},setClear:function(Q,Z,oe,Xe,vt){vt===!0&&(Q*=Xe,Z*=Xe,oe*=Xe),me.set(Q,Z,oe,Xe),ge.equals(me)===!1&&(n.clearColor(Q,Z,oe,Xe),ge.copy(me))},reset:function(){O=!1,ne=null,ge.set(-1,0,0,0)}}}function i(){let O=!1,me=!1,ne=null,ge=null,Q=null;return{setReversed:function(Z){if(me!==Z){let oe=e.get("EXT_clip_control");Z?oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.ZERO_TO_ONE_EXT):oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.NEGATIVE_ONE_TO_ONE_EXT),me=Z;let Xe=Q;Q=null,this.setClear(Xe)}},getReversed:function(){return me},setTest:function(Z){Z?Y(n.DEPTH_TEST):se(n.DEPTH_TEST)},setMask:function(Z){ne!==Z&&!O&&(n.depthMask(Z),ne=Z)},setFunc:function(Z){if(me&&(Z=Hy[Z]),ge!==Z){switch(Z){case Oa:n.depthFunc(n.NEVER);break;case Ba:n.depthFunc(n.ALWAYS);break;case ka:n.depthFunc(n.LESS);break;case rr:n.depthFunc(n.LEQUAL);break;case za:n.depthFunc(n.EQUAL);break;case Va:n.depthFunc(n.GEQUAL);break;case Ga:n.depthFunc(n.GREATER);break;case Ha:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ge=Z}},setLocked:function(Z){O=Z},setClear:function(Z){Q!==Z&&(me&&(Z=1-Z),n.clearDepth(Z),Q=Z)},reset:function(){O=!1,ne=null,ge=null,Q=null,me=!1}}}function r(){let O=!1,me=null,ne=null,ge=null,Q=null,Z=null,oe=null,Xe=null,vt=null;return{setTest:function(ut){O||(ut?Y(n.STENCIL_TEST):se(n.STENCIL_TEST))},setMask:function(ut){me!==ut&&!O&&(n.stencilMask(ut),me=ut)},setFunc:function(ut,Kn,li){(ne!==ut||ge!==Kn||Q!==li)&&(n.stencilFunc(ut,Kn,li),ne=ut,ge=Kn,Q=li)},setOp:function(ut,Kn,li){(Z!==ut||oe!==Kn||Xe!==li)&&(n.stencilOp(ut,Kn,li),Z=ut,oe=Kn,Xe=li)},setLocked:function(ut){O=ut},setClear:function(ut){vt!==ut&&(n.clearStencil(ut),vt=ut)},reset:function(){O=!1,me=null,ne=null,ge=null,Q=null,Z=null,oe=null,Xe=null,vt=null}}}let s=new t,o=new i,a=new r,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,A=null,w=null,S=null,T=null,b=null,M=new et(0,0,0),C=0,_=!1,y=null,R=null,I=null,L=null,U=null,B=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,H=0,K=n.getParameter(n.VERSION);K.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(K)[1]),N=H>=1):K.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),N=H>=2);let te=null,ie={},fe=n.getParameter(n.SCISSOR_BOX),Ge=n.getParameter(n.VIEWPORT),pe=new Et().fromArray(fe),Pe=new Et().fromArray(Ge);function Ee(O,me,ne,ge){let Q=new Uint8Array(4),Z=n.createTexture();n.bindTexture(O,Z),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let oe=0;oe<ne;oe++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(me,0,n.RGBA,1,1,ge,0,n.RGBA,n.UNSIGNED_BYTE,Q):n.texImage2D(me+oe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Q);return Z}let $={};$[n.TEXTURE_2D]=Ee(n.TEXTURE_2D,n.TEXTURE_2D,1),$[n.TEXTURE_CUBE_MAP]=Ee(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[n.TEXTURE_2D_ARRAY]=Ee(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),$[n.TEXTURE_3D]=Ee(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Y(n.DEPTH_TEST),o.setFunc(rr),Le(!1),Ze(eh),Y(n.CULL_FACE),He(ti);function Y(O){h[O]!==!0&&(n.enable(O),h[O]=!0)}function se(O){h[O]!==!1&&(n.disable(O),h[O]=!1)}function be(O,me){return u[O]!==me?(n.bindFramebuffer(O,me),u[O]=me,O===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=me),O===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=me),!0):!1}function re(O,me){let ne=f,ge=!1;if(O){ne=d.get(me),ne===void 0&&(ne=[],d.set(me,ne));let Q=O.textures;if(ne.length!==Q.length||ne[0]!==n.COLOR_ATTACHMENT0){for(let Z=0,oe=Q.length;Z<oe;Z++)ne[Z]=n.COLOR_ATTACHMENT0+Z;ne.length=Q.length,ge=!0}}else ne[0]!==n.BACK&&(ne[0]=n.BACK,ge=!0);ge&&n.drawBuffers(ne)}function Ue(O){return g!==O?(n.useProgram(O),g=O,!0):!1}let Ye={[Ni]:n.FUNC_ADD,[ld]:n.FUNC_SUBTRACT,[cd]:n.FUNC_REVERSE_SUBTRACT};Ye[hd]=n.MIN,Ye[ud]=n.MAX;let Ie={[dd]:n.ZERO,[fd]:n.ONE,[pd]:n.SRC_COLOR,[oa]:n.SRC_ALPHA,[vd]:n.SRC_ALPHA_SATURATE,[_d]:n.DST_COLOR,[gd]:n.DST_ALPHA,[md]:n.ONE_MINUS_SRC_COLOR,[aa]:n.ONE_MINUS_SRC_ALPHA,[yd]:n.ONE_MINUS_DST_COLOR,[xd]:n.ONE_MINUS_DST_ALPHA,[bd]:n.CONSTANT_COLOR,[Md]:n.ONE_MINUS_CONSTANT_COLOR,[Sd]:n.CONSTANT_ALPHA,[wd]:n.ONE_MINUS_CONSTANT_ALPHA};function He(O,me,ne,ge,Q,Z,oe,Xe,vt,ut){if(O===ti){x===!0&&(se(n.BLEND),x=!1);return}if(x===!1&&(Y(n.BLEND),x=!0),O!==ad){if(O!==m||ut!==_){if((p!==Ni||S!==Ni)&&(n.blendEquation(n.FUNC_ADD),p=Ni,S=Ni),ut)switch(O){case ir:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case so:n.blendFunc(n.ONE,n.ONE);break;case th:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case nh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Be("WebGLState: Invalid blending: ",O);break}else switch(O){case ir:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case so:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case th:Be("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case nh:Be("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Be("WebGLState: Invalid blending: ",O);break}A=null,w=null,T=null,b=null,M.set(0,0,0),C=0,m=O,_=ut}return}Q=Q||me,Z=Z||ne,oe=oe||ge,(me!==p||Q!==S)&&(n.blendEquationSeparate(Ye[me],Ye[Q]),p=me,S=Q),(ne!==A||ge!==w||Z!==T||oe!==b)&&(n.blendFuncSeparate(Ie[ne],Ie[ge],Ie[Z],Ie[oe]),A=ne,w=ge,T=Z,b=oe),(Xe.equals(M)===!1||vt!==C)&&(n.blendColor(Xe.r,Xe.g,Xe.b,vt),M.copy(Xe),C=vt),m=O,_=!1}function $e(O,me){O.side===wt?se(n.CULL_FACE):Y(n.CULL_FACE);let ne=O.side===Qt;me&&(ne=!ne),Le(ne),O.blending===ir&&O.transparent===!1?He(ti):He(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),s.setMask(O.colorWrite);let ge=O.stencilWrite;a.setTest(ge),ge&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),ht(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?Y(n.SAMPLE_ALPHA_TO_COVERAGE):se(n.SAMPLE_ALPHA_TO_COVERAGE)}function Le(O){y!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),y=O)}function Ze(O){O!==rd?(Y(n.CULL_FACE),O!==R&&(O===eh?n.cullFace(n.BACK):O===sd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):se(n.CULL_FACE),R=O}function D(O){O!==I&&(N&&n.lineWidth(O),I=O)}function ht(O,me,ne){O?(Y(n.POLYGON_OFFSET_FILL),(L!==me||U!==ne)&&(n.polygonOffset(me,ne),L=me,U=ne)):se(n.POLYGON_OFFSET_FILL)}function nt(O){O?Y(n.SCISSOR_TEST):se(n.SCISSOR_TEST)}function yt(O){O===void 0&&(O=n.TEXTURE0+B-1),te!==O&&(n.activeTexture(O),te=O)}function we(O,me,ne){ne===void 0&&(te===null?ne=n.TEXTURE0+B-1:ne=te);let ge=ie[ne];ge===void 0&&(ge={type:void 0,texture:void 0},ie[ne]=ge),(ge.type!==O||ge.texture!==me)&&(te!==ne&&(n.activeTexture(ne),te=ne),n.bindTexture(O,me||$[O]),ge.type=O,ge.texture=me)}function P(){let O=ie[te];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function v(){try{n.compressedTexImage2D(...arguments)}catch(O){Be("WebGLState:",O)}}function k(){try{n.compressedTexImage3D(...arguments)}catch(O){Be("WebGLState:",O)}}function J(){try{n.texSubImage2D(...arguments)}catch(O){Be("WebGLState:",O)}}function j(){try{n.texSubImage3D(...arguments)}catch(O){Be("WebGLState:",O)}}function q(){try{n.compressedTexSubImage2D(...arguments)}catch(O){Be("WebGLState:",O)}}function Te(){try{n.compressedTexSubImage3D(...arguments)}catch(O){Be("WebGLState:",O)}}function ae(){try{n.texStorage2D(...arguments)}catch(O){Be("WebGLState:",O)}}function Me(){try{n.texStorage3D(...arguments)}catch(O){Be("WebGLState:",O)}}function Ve(){try{n.texImage2D(...arguments)}catch(O){Be("WebGLState:",O)}}function ee(){try{n.texImage3D(...arguments)}catch(O){Be("WebGLState:",O)}}function ce(O){pe.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),pe.copy(O))}function ve(O){Pe.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),Pe.copy(O))}function Ae(O,me){let ne=l.get(me);ne===void 0&&(ne=new WeakMap,l.set(me,ne));let ge=ne.get(O);ge===void 0&&(ge=n.getUniformBlockIndex(me,O.name),ne.set(O,ge))}function le(O,me){let ge=l.get(me).get(O);c.get(me)!==ge&&(n.uniformBlockBinding(me,ge,O.__bindingPointIndex),c.set(me,ge))}function Ke(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},te=null,ie={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,A=null,w=null,S=null,T=null,b=null,M=new et(0,0,0),C=0,_=!1,y=null,R=null,I=null,L=null,U=null,pe.set(0,0,n.canvas.width,n.canvas.height),Pe.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:Y,disable:se,bindFramebuffer:be,drawBuffers:re,useProgram:Ue,setBlending:He,setMaterial:$e,setFlipSided:Le,setCullFace:Ze,setLineWidth:D,setPolygonOffset:ht,setScissorTest:nt,activeTexture:yt,bindTexture:we,unbindTexture:P,compressedTexImage2D:v,compressedTexImage3D:k,texImage2D:Ve,texImage3D:ee,updateUBOMapping:Ae,uniformBlockBinding:le,texStorage2D:ae,texStorage3D:Me,texSubImage2D:J,texSubImage3D:j,compressedTexSubImage2D:q,compressedTexSubImage3D:Te,scissor:ce,viewport:ve,reset:Ke}}function Xy(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Se,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,v){return f?new OffscreenCanvas(P,v):$r("canvas")}function x(P,v,k){let J=1,j=we(P);if((j.width>k||j.height>k)&&(J=k/Math.max(j.width,j.height)),J<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let q=Math.floor(J*j.width),Te=Math.floor(J*j.height);u===void 0&&(u=g(q,Te));let ae=v?g(q,Te):u;return ae.width=q,ae.height=Te,ae.getContext("2d").drawImage(P,0,0,q,Te),ke("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+q+"x"+Te+")."),ae}else return"data"in P&&ke("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){n.generateMipmap(P)}function A(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(P,v,k,J,j=!1){if(P!==null){if(n[P]!==void 0)return n[P];ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let q=v;if(v===n.RED&&(k===n.FLOAT&&(q=n.R32F),k===n.HALF_FLOAT&&(q=n.R16F),k===n.UNSIGNED_BYTE&&(q=n.R8)),v===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(q=n.R8UI),k===n.UNSIGNED_SHORT&&(q=n.R16UI),k===n.UNSIGNED_INT&&(q=n.R32UI),k===n.BYTE&&(q=n.R8I),k===n.SHORT&&(q=n.R16I),k===n.INT&&(q=n.R32I)),v===n.RG&&(k===n.FLOAT&&(q=n.RG32F),k===n.HALF_FLOAT&&(q=n.RG16F),k===n.UNSIGNED_BYTE&&(q=n.RG8)),v===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(q=n.RG8UI),k===n.UNSIGNED_SHORT&&(q=n.RG16UI),k===n.UNSIGNED_INT&&(q=n.RG32UI),k===n.BYTE&&(q=n.RG8I),k===n.SHORT&&(q=n.RG16I),k===n.INT&&(q=n.RG32I)),v===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(q=n.RGB8UI),k===n.UNSIGNED_SHORT&&(q=n.RGB16UI),k===n.UNSIGNED_INT&&(q=n.RGB32UI),k===n.BYTE&&(q=n.RGB8I),k===n.SHORT&&(q=n.RGB16I),k===n.INT&&(q=n.RGB32I)),v===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(q=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(q=n.RGBA16UI),k===n.UNSIGNED_INT&&(q=n.RGBA32UI),k===n.BYTE&&(q=n.RGBA8I),k===n.SHORT&&(q=n.RGBA16I),k===n.INT&&(q=n.RGBA32I)),v===n.RGB&&(k===n.UNSIGNED_INT_5_9_9_9_REV&&(q=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&(q=n.R11F_G11F_B10F)),v===n.RGBA){let Te=j?Ps:it.getTransfer(J);k===n.FLOAT&&(q=n.RGBA32F),k===n.HALF_FLOAT&&(q=n.RGBA16F),k===n.UNSIGNED_BYTE&&(q=Te===lt?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT_4_4_4_4&&(q=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(q=n.RGB5_A1)}return(q===n.R16F||q===n.R32F||q===n.RG16F||q===n.RG32F||q===n.RGBA16F||q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function S(P,v){let k;return P?v===null||v===Wn||v===as?k=n.DEPTH24_STENCIL8:v===Xn?k=n.DEPTH32F_STENCIL8:v===os&&(k=n.DEPTH24_STENCIL8,ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Wn||v===as?k=n.DEPTH_COMPONENT24:v===Xn?k=n.DEPTH_COMPONENT32F:v===os&&(k=n.DEPTH_COMPONENT16),k}function T(P,v){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==Gt&&P.minFilter!==Ht?Math.log2(Math.max(v.width,v.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?v.mipmaps.length:1}function b(P){let v=P.target;v.removeEventListener("dispose",b),C(v),v.isVideoTexture&&h.delete(v)}function M(P){let v=P.target;v.removeEventListener("dispose",M),y(v)}function C(P){let v=i.get(P);if(v.__webglInit===void 0)return;let k=P.source,J=d.get(k);if(J){let j=J[v.__cacheKey];j.usedTimes--,j.usedTimes===0&&_(P),Object.keys(J).length===0&&d.delete(k)}i.remove(P)}function _(P){let v=i.get(P);n.deleteTexture(v.__webglTexture);let k=P.source,J=d.get(k);delete J[v.__cacheKey],o.memory.textures--}function y(P){let v=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(v.__webglFramebuffer[J]))for(let j=0;j<v.__webglFramebuffer[J].length;j++)n.deleteFramebuffer(v.__webglFramebuffer[J][j]);else n.deleteFramebuffer(v.__webglFramebuffer[J]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[J])}else{if(Array.isArray(v.__webglFramebuffer))for(let J=0;J<v.__webglFramebuffer.length;J++)n.deleteFramebuffer(v.__webglFramebuffer[J]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let J=0;J<v.__webglColorRenderbuffer.length;J++)v.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[J]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let k=P.textures;for(let J=0,j=k.length;J<j;J++){let q=i.get(k[J]);q.__webglTexture&&(n.deleteTexture(q.__webglTexture),o.memory.textures--),i.remove(k[J])}i.remove(P)}let R=0;function I(){R=0}function L(){let P=R;return P>=r.maxTextures&&ke("WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+r.maxTextures),R+=1,P}function U(P){let v=[];return v.push(P.wrapS),v.push(P.wrapT),v.push(P.wrapR||0),v.push(P.magFilter),v.push(P.minFilter),v.push(P.anisotropy),v.push(P.internalFormat),v.push(P.format),v.push(P.type),v.push(P.generateMipmaps),v.push(P.premultiplyAlpha),v.push(P.flipY),v.push(P.unpackAlignment),v.push(P.colorSpace),v.join()}function B(P,v){let k=i.get(P);if(P.isVideoTexture&&nt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&k.__version!==P.version){let J=P.image;if(J===null)ke("WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)ke("WebGLRenderer: Texture marked for update but image is incomplete");else{$(k,P,v);return}}else P.isExternalTexture&&(k.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+v)}function N(P,v){let k=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&k.__version!==P.version){$(k,P,v);return}else P.isExternalTexture&&(k.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+v)}function H(P,v){let k=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&k.__version!==P.version){$(k,P,v);return}t.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+v)}function K(P,v){let k=i.get(P);if(P.isCubeDepthTexture!==!0&&P.version>0&&k.__version!==P.version){Y(k,P,v);return}t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+v)}let te={[Xr]:n.REPEAT,[jn]:n.CLAMP_TO_EDGE,[la]:n.MIRRORED_REPEAT},ie={[Gt]:n.NEAREST,[Td]:n.NEAREST_MIPMAP_NEAREST,[lo]:n.NEAREST_MIPMAP_LINEAR,[Ht]:n.LINEAR,[$a]:n.LINEAR_MIPMAP_NEAREST,[Gi]:n.LINEAR_MIPMAP_LINEAR},fe={[Id]:n.NEVER,[Nd]:n.ALWAYS,[Pd]:n.LESS,[Pl]:n.LEQUAL,[Ld]:n.EQUAL,[Ll]:n.GEQUAL,[Dd]:n.GREATER,[Ud]:n.NOTEQUAL};function Ge(P,v){if(v.type===Xn&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===Ht||v.magFilter===$a||v.magFilter===lo||v.magFilter===Gi||v.minFilter===Ht||v.minFilter===$a||v.minFilter===lo||v.minFilter===Gi)&&ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,te[v.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,te[v.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,te[v.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,ie[v.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,ie[v.minFilter]),v.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,fe[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Gt||v.minFilter!==lo&&v.minFilter!==Gi||v.type===Xn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,r.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function pe(P,v){let k=!1;P.__webglInit===void 0&&(P.__webglInit=!0,v.addEventListener("dispose",b));let J=v.source,j=d.get(J);j===void 0&&(j={},d.set(J,j));let q=U(v);if(q!==P.__cacheKey){j[q]===void 0&&(j[q]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,k=!0),j[q].usedTimes++;let Te=j[P.__cacheKey];Te!==void 0&&(j[P.__cacheKey].usedTimes--,Te.usedTimes===0&&_(v)),P.__cacheKey=q,P.__webglTexture=j[q].texture}return k}function Pe(P,v,k){return Math.floor(Math.floor(P/k)/v)}function Ee(P,v,k,J){let q=P.updateRanges;if(q.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,k,J,v.data);else{q.sort((ee,ce)=>ee.start-ce.start);let Te=0;for(let ee=1;ee<q.length;ee++){let ce=q[Te],ve=q[ee],Ae=ce.start+ce.count,le=Pe(ve.start,v.width,4),Ke=Pe(ce.start,v.width,4);ve.start<=Ae+1&&le===Ke&&Pe(ve.start+ve.count-1,v.width,4)===le?ce.count=Math.max(ce.count,ve.start+ve.count-ce.start):(++Te,q[Te]=ve)}q.length=Te+1;let ae=n.getParameter(n.UNPACK_ROW_LENGTH),Me=n.getParameter(n.UNPACK_SKIP_PIXELS),Ve=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let ee=0,ce=q.length;ee<ce;ee++){let ve=q[ee],Ae=Math.floor(ve.start/4),le=Math.ceil(ve.count/4),Ke=Ae%v.width,O=Math.floor(Ae/v.width),me=le,ne=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ke),n.pixelStorei(n.UNPACK_SKIP_ROWS,O),t.texSubImage2D(n.TEXTURE_2D,0,Ke,O,me,ne,k,J,v.data)}P.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ae),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Me),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ve)}}function $(P,v,k){let J=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(J=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(J=n.TEXTURE_3D);let j=pe(P,v),q=v.source;t.bindTexture(J,P.__webglTexture,n.TEXTURE0+k);let Te=i.get(q);if(q.version!==Te.__version||j===!0){t.activeTexture(n.TEXTURE0+k);let ae=it.getPrimaries(it.workingColorSpace),Me=v.colorSpace===bi?null:it.getPrimaries(v.colorSpace),Ve=v.colorSpace===bi||ae===Me?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve);let ee=x(v.image,!1,r.maxTextureSize);ee=yt(v,ee);let ce=s.convert(v.format,v.colorSpace),ve=s.convert(v.type),Ae=w(v.internalFormat,ce,ve,v.colorSpace,v.isVideoTexture);Ge(J,v);let le,Ke=v.mipmaps,O=v.isVideoTexture!==!0,me=Te.__version===void 0||j===!0,ne=q.dataReady,ge=T(v,ee);if(v.isDepthTexture)Ae=S(v.format===Hi,v.type),me&&(O?t.texStorage2D(n.TEXTURE_2D,1,Ae,ee.width,ee.height):t.texImage2D(n.TEXTURE_2D,0,Ae,ee.width,ee.height,0,ce,ve,null));else if(v.isDataTexture)if(Ke.length>0){O&&me&&t.texStorage2D(n.TEXTURE_2D,ge,Ae,Ke[0].width,Ke[0].height);for(let Q=0,Z=Ke.length;Q<Z;Q++)le=Ke[Q],O?ne&&t.texSubImage2D(n.TEXTURE_2D,Q,0,0,le.width,le.height,ce,ve,le.data):t.texImage2D(n.TEXTURE_2D,Q,Ae,le.width,le.height,0,ce,ve,le.data);v.generateMipmaps=!1}else O?(me&&t.texStorage2D(n.TEXTURE_2D,ge,Ae,ee.width,ee.height),ne&&Ee(v,ee,ce,ve)):t.texImage2D(n.TEXTURE_2D,0,Ae,ee.width,ee.height,0,ce,ve,ee.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){O&&me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ge,Ae,Ke[0].width,Ke[0].height,ee.depth);for(let Q=0,Z=Ke.length;Q<Z;Q++)if(le=Ke[Q],v.format!==Tn)if(ce!==null)if(O){if(ne)if(v.layerUpdates.size>0){let oe=Eh(le.width,le.height,v.format,v.type);for(let Xe of v.layerUpdates){let vt=le.data.subarray(Xe*oe/le.data.BYTES_PER_ELEMENT,(Xe+1)*oe/le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,Xe,le.width,le.height,1,ce,vt)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,0,le.width,le.height,ee.depth,ce,le.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Q,Ae,le.width,le.height,ee.depth,0,le.data,0,0);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?ne&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,0,le.width,le.height,ee.depth,ce,ve,le.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Q,Ae,le.width,le.height,ee.depth,0,ce,ve,le.data)}else{O&&me&&t.texStorage2D(n.TEXTURE_2D,ge,Ae,Ke[0].width,Ke[0].height);for(let Q=0,Z=Ke.length;Q<Z;Q++)le=Ke[Q],v.format!==Tn?ce!==null?O?ne&&t.compressedTexSubImage2D(n.TEXTURE_2D,Q,0,0,le.width,le.height,ce,le.data):t.compressedTexImage2D(n.TEXTURE_2D,Q,Ae,le.width,le.height,0,le.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?ne&&t.texSubImage2D(n.TEXTURE_2D,Q,0,0,le.width,le.height,ce,ve,le.data):t.texImage2D(n.TEXTURE_2D,Q,Ae,le.width,le.height,0,ce,ve,le.data)}else if(v.isDataArrayTexture)if(O){if(me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ge,Ae,ee.width,ee.height,ee.depth),ne)if(v.layerUpdates.size>0){let Q=Eh(ee.width,ee.height,v.format,v.type);for(let Z of v.layerUpdates){let oe=ee.data.subarray(Z*Q/ee.data.BYTES_PER_ELEMENT,(Z+1)*Q/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Z,ee.width,ee.height,1,ce,ve,oe)}v.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,ce,ve,ee.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ae,ee.width,ee.height,ee.depth,0,ce,ve,ee.data);else if(v.isData3DTexture)O?(me&&t.texStorage3D(n.TEXTURE_3D,ge,Ae,ee.width,ee.height,ee.depth),ne&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,ce,ve,ee.data)):t.texImage3D(n.TEXTURE_3D,0,Ae,ee.width,ee.height,ee.depth,0,ce,ve,ee.data);else if(v.isFramebufferTexture){if(me)if(O)t.texStorage2D(n.TEXTURE_2D,ge,Ae,ee.width,ee.height);else{let Q=ee.width,Z=ee.height;for(let oe=0;oe<ge;oe++)t.texImage2D(n.TEXTURE_2D,oe,Ae,Q,Z,0,ce,ve,null),Q>>=1,Z>>=1}}else if(Ke.length>0){if(O&&me){let Q=we(Ke[0]);t.texStorage2D(n.TEXTURE_2D,ge,Ae,Q.width,Q.height)}for(let Q=0,Z=Ke.length;Q<Z;Q++)le=Ke[Q],O?ne&&t.texSubImage2D(n.TEXTURE_2D,Q,0,0,ce,ve,le):t.texImage2D(n.TEXTURE_2D,Q,Ae,ce,ve,le);v.generateMipmaps=!1}else if(O){if(me){let Q=we(ee);t.texStorage2D(n.TEXTURE_2D,ge,Ae,Q.width,Q.height)}ne&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ce,ve,ee)}else t.texImage2D(n.TEXTURE_2D,0,Ae,ce,ve,ee);m(v)&&p(J),Te.__version=q.version,v.onUpdate&&v.onUpdate(v)}P.__version=v.version}function Y(P,v,k){if(v.image.length!==6)return;let J=pe(P,v),j=v.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+k);let q=i.get(j);if(j.version!==q.__version||J===!0){t.activeTexture(n.TEXTURE0+k);let Te=it.getPrimaries(it.workingColorSpace),ae=v.colorSpace===bi?null:it.getPrimaries(v.colorSpace),Me=v.colorSpace===bi||Te===ae?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);let Ve=v.isCompressedTexture||v.image[0].isCompressedTexture,ee=v.image[0]&&v.image[0].isDataTexture,ce=[];for(let Z=0;Z<6;Z++)!Ve&&!ee?ce[Z]=x(v.image[Z],!0,r.maxCubemapSize):ce[Z]=ee?v.image[Z].image:v.image[Z],ce[Z]=yt(v,ce[Z]);let ve=ce[0],Ae=s.convert(v.format,v.colorSpace),le=s.convert(v.type),Ke=w(v.internalFormat,Ae,le,v.colorSpace),O=v.isVideoTexture!==!0,me=q.__version===void 0||J===!0,ne=j.dataReady,ge=T(v,ve);Ge(n.TEXTURE_CUBE_MAP,v);let Q;if(Ve){O&&me&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ge,Ke,ve.width,ve.height);for(let Z=0;Z<6;Z++){Q=ce[Z].mipmaps;for(let oe=0;oe<Q.length;oe++){let Xe=Q[oe];v.format!==Tn?Ae!==null?O?ne&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,oe,0,0,Xe.width,Xe.height,Ae,Xe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,oe,Ke,Xe.width,Xe.height,0,Xe.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,oe,0,0,Xe.width,Xe.height,Ae,le,Xe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,oe,Ke,Xe.width,Xe.height,0,Ae,le,Xe.data)}}}else{if(Q=v.mipmaps,O&&me){Q.length>0&&ge++;let Z=we(ce[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ge,Ke,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(ee){O?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,ce[Z].width,ce[Z].height,Ae,le,ce[Z].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Ke,ce[Z].width,ce[Z].height,0,Ae,le,ce[Z].data);for(let oe=0;oe<Q.length;oe++){let vt=Q[oe].image[Z].image;O?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,oe+1,0,0,vt.width,vt.height,Ae,le,vt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,oe+1,Ke,vt.width,vt.height,0,Ae,le,vt.data)}}else{O?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Ae,le,ce[Z]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Ke,Ae,le,ce[Z]);for(let oe=0;oe<Q.length;oe++){let Xe=Q[oe];O?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,oe+1,0,0,Ae,le,Xe.image[Z]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,oe+1,Ke,Ae,le,Xe.image[Z])}}}m(v)&&p(n.TEXTURE_CUBE_MAP),q.__version=j.version,v.onUpdate&&v.onUpdate(v)}P.__version=v.version}function se(P,v,k,J,j,q){let Te=s.convert(k.format,k.colorSpace),ae=s.convert(k.type),Me=w(k.internalFormat,Te,ae,k.colorSpace),Ve=i.get(v),ee=i.get(k);if(ee.__renderTarget=v,!Ve.__hasExternalTextures){let ce=Math.max(1,v.width>>q),ve=Math.max(1,v.height>>q);j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?t.texImage3D(j,q,Me,ce,ve,v.depth,0,Te,ae,null):t.texImage2D(j,q,Me,ce,ve,0,Te,ae,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),ht(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,j,ee.__webglTexture,0,D(v)):(j===n.TEXTURE_2D||j>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,J,j,ee.__webglTexture,q),t.bindFramebuffer(n.FRAMEBUFFER,null)}function be(P,v,k){if(n.bindRenderbuffer(n.RENDERBUFFER,P),v.depthBuffer){let J=v.depthTexture,j=J&&J.isDepthTexture?J.type:null,q=S(v.stencilBuffer,j),Te=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ht(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,D(v),q,v.width,v.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,D(v),q,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,q,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Te,n.RENDERBUFFER,P)}else{let J=v.textures;for(let j=0;j<J.length;j++){let q=J[j],Te=s.convert(q.format,q.colorSpace),ae=s.convert(q.type),Me=w(q.internalFormat,Te,ae,q.colorSpace);ht(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,D(v),Me,v.width,v.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,D(v),Me,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,Me,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function re(P,v,k){let J=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=i.get(v.depthTexture);if(j.__renderTarget=v,(!j.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),J){if(j.__webglInit===void 0&&(j.__webglInit=!0,v.depthTexture.addEventListener("dispose",b)),j.__webglTexture===void 0){j.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture),Ge(n.TEXTURE_CUBE_MAP,v.depthTexture);let Ve=s.convert(v.depthTexture.format),ee=s.convert(v.depthTexture.type),ce;v.depthTexture.format===Qn?ce=n.DEPTH_COMPONENT24:v.depthTexture.format===Hi&&(ce=n.DEPTH24_STENCIL8);for(let ve=0;ve<6;ve++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,ce,v.width,v.height,0,Ve,ee,null)}}else B(v.depthTexture,0);let q=j.__webglTexture,Te=D(v),ae=J?n.TEXTURE_CUBE_MAP_POSITIVE_X+k:n.TEXTURE_2D,Me=v.depthTexture.format===Hi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(v.depthTexture.format===Qn)ht(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Me,ae,q,0,Te):n.framebufferTexture2D(n.FRAMEBUFFER,Me,ae,q,0);else if(v.depthTexture.format===Hi)ht(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Me,ae,q,0,Te):n.framebufferTexture2D(n.FRAMEBUFFER,Me,ae,q,0);else throw new Error("Unknown depthTexture format")}function Ue(P){let v=i.get(P),k=P.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==P.depthTexture){let J=P.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),J){let j=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,J.removeEventListener("dispose",j)};J.addEventListener("dispose",j),v.__depthDisposeCallback=j}v.__boundDepthTexture=J}if(P.depthTexture&&!v.__autoAllocateDepthBuffer)if(k)for(let J=0;J<6;J++)re(v.__webglFramebuffer[J],P,J);else{let J=P.texture.mipmaps;J&&J.length>0?re(v.__webglFramebuffer[0],P,0):re(v.__webglFramebuffer,P,0)}else if(k){v.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[J]),v.__webglDepthbuffer[J]===void 0)v.__webglDepthbuffer[J]=n.createRenderbuffer(),be(v.__webglDepthbuffer[J],P,!1);else{let j=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,q=v.__webglDepthbuffer[J];n.bindRenderbuffer(n.RENDERBUFFER,q),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,q)}}else{let J=P.texture.mipmaps;if(J&&J.length>0?t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),be(v.__webglDepthbuffer,P,!1);else{let j=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,q=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,q),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,q)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ye(P,v,k){let J=i.get(P);v!==void 0&&se(J.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&Ue(P)}function Ie(P){let v=P.texture,k=i.get(P),J=i.get(v);P.addEventListener("dispose",M);let j=P.textures,q=P.isWebGLCubeRenderTarget===!0,Te=j.length>1;if(Te||(J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture()),J.__version=v.version,o.memory.textures++),q){k.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(v.mipmaps&&v.mipmaps.length>0){k.__webglFramebuffer[ae]=[];for(let Me=0;Me<v.mipmaps.length;Me++)k.__webglFramebuffer[ae][Me]=n.createFramebuffer()}else k.__webglFramebuffer[ae]=n.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){k.__webglFramebuffer=[];for(let ae=0;ae<v.mipmaps.length;ae++)k.__webglFramebuffer[ae]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(Te)for(let ae=0,Me=j.length;ae<Me;ae++){let Ve=i.get(j[ae]);Ve.__webglTexture===void 0&&(Ve.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&ht(P)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ae=0;ae<j.length;ae++){let Me=j[ae];k.__webglColorRenderbuffer[ae]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[ae]);let Ve=s.convert(Me.format,Me.colorSpace),ee=s.convert(Me.type),ce=w(Me.internalFormat,Ve,ee,Me.colorSpace,P.isXRRenderTarget===!0),ve=D(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,ve,ce,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ae,n.RENDERBUFFER,k.__webglColorRenderbuffer[ae])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),be(k.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(q){t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),Ge(n.TEXTURE_CUBE_MAP,v);for(let ae=0;ae<6;ae++)if(v.mipmaps&&v.mipmaps.length>0)for(let Me=0;Me<v.mipmaps.length;Me++)se(k.__webglFramebuffer[ae][Me],P,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Me);else se(k.__webglFramebuffer[ae],P,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);m(v)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let ae=0,Me=j.length;ae<Me;ae++){let Ve=j[ae],ee=i.get(Ve),ce=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ce=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ce,ee.__webglTexture),Ge(ce,Ve),se(k.__webglFramebuffer,P,Ve,n.COLOR_ATTACHMENT0+ae,ce,0),m(Ve)&&p(ce)}t.unbindTexture()}else{let ae=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ae=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ae,J.__webglTexture),Ge(ae,v),v.mipmaps&&v.mipmaps.length>0)for(let Me=0;Me<v.mipmaps.length;Me++)se(k.__webglFramebuffer[Me],P,v,n.COLOR_ATTACHMENT0,ae,Me);else se(k.__webglFramebuffer,P,v,n.COLOR_ATTACHMENT0,ae,0);m(v)&&p(ae),t.unbindTexture()}P.depthBuffer&&Ue(P)}function He(P){let v=P.textures;for(let k=0,J=v.length;k<J;k++){let j=v[k];if(m(j)){let q=A(P),Te=i.get(j).__webglTexture;t.bindTexture(q,Te),p(q),t.unbindTexture()}}}let $e=[],Le=[];function Ze(P){if(P.samples>0){if(ht(P)===!1){let v=P.textures,k=P.width,J=P.height,j=n.COLOR_BUFFER_BIT,q=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Te=i.get(P),ae=v.length>1;if(ae)for(let Ve=0;Ve<v.length;Ve++)t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ve,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ve,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer);let Me=P.texture.mipmaps;Me&&Me.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let Ve=0;Ve<v.length;Ve++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(j|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(j|=n.STENCIL_BUFFER_BIT)),ae){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Te.__webglColorRenderbuffer[Ve]);let ee=i.get(v[Ve]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ee,0)}n.blitFramebuffer(0,0,k,J,0,0,k,J,j,n.NEAREST),c===!0&&($e.length=0,Le.length=0,$e.push(n.COLOR_ATTACHMENT0+Ve),P.depthBuffer&&P.resolveDepthBuffer===!1&&($e.push(q),Le.push(q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Le)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,$e))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ae)for(let Ve=0;Ve<v.length;Ve++){t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ve,n.RENDERBUFFER,Te.__webglColorRenderbuffer[Ve]);let ee=i.get(v[Ve]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ve,n.TEXTURE_2D,ee,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let v=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function D(P){return Math.min(r.maxSamples,P.samples)}function ht(P){let v=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function nt(P){let v=o.render.frame;h.get(P)!==v&&(h.set(P,v),P.update())}function yt(P,v){let k=P.colorSpace,J=P.format,j=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||k!==sr&&k!==bi&&(it.getTransfer(k)===lt?(J!==Tn||j!==sn)&&ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Be("WebGLTextures: Unsupported texture color space:",k)),v}function we(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=I,this.setTexture2D=B,this.setTexture2DArray=N,this.setTexture3D=H,this.setTextureCube=K,this.rebindTextures=Ye,this.setupRenderTarget=Ie,this.updateRenderTargetMipmap=He,this.updateMultisampleRenderTarget=Ze,this.setupDepthRenderbuffer=Ue,this.setupFrameBufferTexture=se,this.useMultisampledRTT=ht,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function $y(n,e){function t(i,r=bi){let s,o=it.getTransfer(r);if(i===sn)return n.UNSIGNED_BYTE;if(i===Ya)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ja)return n.UNSIGNED_SHORT_5_5_5_1;if(i===fh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ph)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===uh)return n.BYTE;if(i===dh)return n.SHORT;if(i===os)return n.UNSIGNED_SHORT;if(i===qa)return n.INT;if(i===Wn)return n.UNSIGNED_INT;if(i===Xn)return n.FLOAT;if(i===ni)return n.HALF_FLOAT;if(i===mh)return n.ALPHA;if(i===gh)return n.RGB;if(i===Tn)return n.RGBA;if(i===Qn)return n.DEPTH_COMPONENT;if(i===Hi)return n.DEPTH_STENCIL;if(i===xh)return n.RED;if(i===Ka)return n.RED_INTEGER;if(i===dr)return n.RG;if(i===Za)return n.RG_INTEGER;if(i===ja)return n.RGBA_INTEGER;if(i===co||i===ho||i===uo||i===fo)if(o===lt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===co)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ho)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===uo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===fo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===co)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ho)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===uo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===fo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Qa||i===el||i===tl||i===nl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Qa)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===el)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===tl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===nl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===il||i===rl||i===sl||i===ol||i===al||i===ll||i===cl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===il||i===rl)return o===lt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===sl)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===ol)return s.COMPRESSED_R11_EAC;if(i===al)return s.COMPRESSED_SIGNED_R11_EAC;if(i===ll)return s.COMPRESSED_RG11_EAC;if(i===cl)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===hl||i===ul||i===dl||i===fl||i===pl||i===ml||i===gl||i===xl||i===_l||i===yl||i===vl||i===bl||i===Ml||i===Sl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===hl)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ul)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===dl)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===fl)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===pl)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ml)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===gl)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===xl)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===_l)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===yl)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===vl)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===bl)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ml)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Sl)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===wl||i===Al||i===El)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===wl)return o===lt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Al)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===El)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Tl||i===Cl||i===Rl||i===Il)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Tl)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Cl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Rl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Il)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===as?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var qy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Yy=`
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

}`,zh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Xs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new gn({vertexShader:qy,fragmentShader:Yy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new jt(new ar(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vh=class extends _i{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null,x=typeof XRWebGLBinding<"u",m=new zh,p={},A=t.getContextAttributes(),w=null,S=null,T=[],b=[],M=new Se,C=null,_=new Vt;_.viewport=new Et;let y=new Vt;y.viewport=new Et;let R=[_,y],I=new Fa,L=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let Y=T[$];return Y===void 0&&(Y=new jr,T[$]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function($){let Y=T[$];return Y===void 0&&(Y=new jr,T[$]=Y),Y.getGripSpace()},this.getHand=function($){let Y=T[$];return Y===void 0&&(Y=new jr,T[$]=Y),Y.getHandSpace()};function B($){let Y=b.indexOf($.inputSource);if(Y===-1)return;let se=T[Y];se!==void 0&&(se.update($.inputSource,$.frame,l||o),se.dispatchEvent({type:$.type,data:$.inputSource}))}function N(){r.removeEventListener("select",B),r.removeEventListener("selectstart",B),r.removeEventListener("selectend",B),r.removeEventListener("squeeze",B),r.removeEventListener("squeezestart",B),r.removeEventListener("squeezeend",B),r.removeEventListener("end",N),r.removeEventListener("inputsourceschange",H);for(let $=0;$<T.length;$++){let Y=b[$];Y!==null&&(b[$]=null,T[$].disconnect(Y))}L=null,U=null,m.reset();for(let $ in p)delete p[$];e.setRenderTarget(w),f=null,d=null,u=null,r=null,S=null,Ee.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(M.width,M.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){s=$,i.isPresenting===!0&&ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,i.isPresenting===!0&&ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function($){if(r=$,r!==null){if(w=e.getRenderTarget(),r.addEventListener("select",B),r.addEventListener("selectstart",B),r.addEventListener("selectend",B),r.addEventListener("squeeze",B),r.addEventListener("squeezestart",B),r.addEventListener("squeezeend",B),r.addEventListener("end",N),r.addEventListener("inputsourceschange",H),A.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(M),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,be=null,re=null;A.depth&&(re=A.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=A.stencil?Hi:Qn,be=A.stencil?as:Wn);let Ue={colorFormat:t.RGBA8,depthFormat:re,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(Ue),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new mn(d.textureWidth,d.textureHeight,{format:Tn,type:sn,depthTexture:new Oi(d.textureWidth,d.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:A.stencil,colorSpace:e.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let se={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,se),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new mn(f.framebufferWidth,f.framebufferHeight,{format:Tn,type:sn,colorSpace:e.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),Ee.setContext(r),Ee.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function H($){for(let Y=0;Y<$.removed.length;Y++){let se=$.removed[Y],be=b.indexOf(se);be>=0&&(b[be]=null,T[be].disconnect(se))}for(let Y=0;Y<$.added.length;Y++){let se=$.added[Y],be=b.indexOf(se);if(be===-1){for(let Ue=0;Ue<T.length;Ue++)if(Ue>=b.length){b.push(se),be=Ue;break}else if(b[Ue]===null){b[Ue]=se,be=Ue;break}if(be===-1)break}let re=T[be];re&&re.connect(se)}}let K=new F,te=new F;function ie($,Y,se){K.setFromMatrixPosition(Y.matrixWorld),te.setFromMatrixPosition(se.matrixWorld);let be=K.distanceTo(te),re=Y.projectionMatrix.elements,Ue=se.projectionMatrix.elements,Ye=re[14]/(re[10]-1),Ie=re[14]/(re[10]+1),He=(re[9]+1)/re[5],$e=(re[9]-1)/re[5],Le=(re[8]-1)/re[0],Ze=(Ue[8]+1)/Ue[0],D=Ye*Le,ht=Ye*Ze,nt=be/(-Le+Ze),yt=nt*-Le;if(Y.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(yt),$.translateZ(nt),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),re[10]===-1)$.projectionMatrix.copy(Y.projectionMatrix),$.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{let we=Ye+nt,P=Ie+nt,v=D-yt,k=ht+(be-yt),J=He*Ie/P*we,j=$e*Ie/P*we;$.projectionMatrix.makePerspective(v,k,J,j,we,P),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function fe($,Y){Y===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(Y.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(r===null)return;let Y=$.near,se=$.far;m.texture!==null&&(m.depthNear>0&&(Y=m.depthNear),m.depthFar>0&&(se=m.depthFar)),I.near=y.near=_.near=Y,I.far=y.far=_.far=se,(L!==I.near||U!==I.far)&&(r.updateRenderState({depthNear:I.near,depthFar:I.far}),L=I.near,U=I.far),I.layers.mask=$.layers.mask|6,_.layers.mask=I.layers.mask&3,y.layers.mask=I.layers.mask&5;let be=$.parent,re=I.cameras;fe(I,be);for(let Ue=0;Ue<re.length;Ue++)fe(re[Ue],be);re.length===2?ie(I,_,y):I.projectionMatrix.copy(_.projectionMatrix),Ge($,I,be)};function Ge($,Y,se){se===null?$.matrix.copy(Y.matrixWorld):($.matrix.copy(se.matrixWorld),$.matrix.invert(),$.matrix.multiply(Y.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(Y.projectionMatrix),$.projectionMatrixInverse.copy(Y.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=or*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function($){c=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function($){return p[$]};let pe=null;function Pe($,Y){if(h=Y.getViewerPose(l||o),g=Y,h!==null){let se=h.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let be=!1;se.length!==I.cameras.length&&(I.cameras.length=0,be=!0);for(let Ie=0;Ie<se.length;Ie++){let He=se[Ie],$e=null;if(f!==null)$e=f.getViewport(He);else{let Ze=u.getViewSubImage(d,He);$e=Ze.viewport,Ie===0&&(e.setRenderTargetTextures(S,Ze.colorTexture,Ze.depthStencilTexture),e.setRenderTarget(S))}let Le=R[Ie];Le===void 0&&(Le=new Vt,Le.layers.enable(Ie),Le.viewport=new Et,R[Ie]=Le),Le.matrix.fromArray(He.transform.matrix),Le.matrix.decompose(Le.position,Le.quaternion,Le.scale),Le.projectionMatrix.fromArray(He.projectionMatrix),Le.projectionMatrixInverse.copy(Le.projectionMatrix).invert(),Le.viewport.set($e.x,$e.y,$e.width,$e.height),Ie===0&&(I.matrix.copy(Le.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),be===!0&&I.cameras.push(Le)}let re=r.enabledFeatures;if(re&&re.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let Ie=u.getDepthInformation(se[0]);Ie&&Ie.isValid&&Ie.texture&&m.init(Ie,r.renderState)}if(re&&re.includes("camera-access")&&x){e.state.unbindTexture(),u=i.getBinding();for(let Ie=0;Ie<se.length;Ie++){let He=se[Ie].camera;if(He){let $e=p[He];$e||($e=new Xs,p[He]=$e);let Le=u.getCameraImage(He);$e.sourceTexture=Le}}}}for(let se=0;se<T.length;se++){let be=b[se],re=T[se];be!==null&&re!==void 0&&re.update(be,Y,l||o)}pe&&pe($,Y),Y.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Y}),g=null}let Ee=new uf;Ee.setAnimationLoop(Pe),this.setAnimationLoop=function($){pe=$},this.dispose=function(){}}},mr=new Vn,Jy=new St;function Ky(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Mh(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,A,w,S){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,S)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),x(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,A,w):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Qt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Qt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let A=e.get(p),w=A.envMap,S=A.envMapRotation;w&&(m.envMap.value=w,mr.copy(S),mr.x*=-1,mr.y*=-1,mr.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(mr.y*=-1,mr.z*=-1),m.envMapRotation.value.setFromMatrix4(Jy.makeRotationFromEuler(mr)),m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,A,w){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*A,m.scale.value=w*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,A){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Qt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=A.texture,m.transmissionSamplerSize.value.set(A.width,A.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let A=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(A.matrixWorld),m.nearDistance.value=A.shadow.camera.near,m.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Zy(n,e,t,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(A,w){let S=w.program;i.uniformBlockBinding(A,S)}function l(A,w){let S=r[A.id];S===void 0&&(g(A),S=h(A),r[A.id]=S,A.addEventListener("dispose",m));let T=w.program;i.updateUBOMapping(A,T);let b=e.render.frame;s[A.id]!==b&&(d(A),s[A.id]=b)}function h(A){let w=u();A.__bindingPointIndex=w;let S=n.createBuffer(),T=A.__size,b=A.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,T,b),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,w,S),S}function u(){for(let A=0;A<a;A++)if(o.indexOf(A)===-1)return o.push(A),A;return Be("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(A){let w=r[A.id],S=A.uniforms,T=A.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let b=0,M=S.length;b<M;b++){let C=Array.isArray(S[b])?S[b]:[S[b]];for(let _=0,y=C.length;_<y;_++){let R=C[_];if(f(R,b,_,T)===!0){let I=R.__offset,L=Array.isArray(R.value)?R.value:[R.value],U=0;for(let B=0;B<L.length;B++){let N=L[B],H=x(N);typeof N=="number"||typeof N=="boolean"?(R.__data[0]=N,n.bufferSubData(n.UNIFORM_BUFFER,I+U,R.__data)):N.isMatrix3?(R.__data[0]=N.elements[0],R.__data[1]=N.elements[1],R.__data[2]=N.elements[2],R.__data[3]=0,R.__data[4]=N.elements[3],R.__data[5]=N.elements[4],R.__data[6]=N.elements[5],R.__data[7]=0,R.__data[8]=N.elements[6],R.__data[9]=N.elements[7],R.__data[10]=N.elements[8],R.__data[11]=0):(N.toArray(R.__data,U),U+=H.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,I,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(A,w,S,T){let b=A.value,M=w+"_"+S;if(T[M]===void 0)return typeof b=="number"||typeof b=="boolean"?T[M]=b:T[M]=b.clone(),!0;{let C=T[M];if(typeof b=="number"||typeof b=="boolean"){if(C!==b)return T[M]=b,!0}else if(C.equals(b)===!1)return C.copy(b),!0}return!1}function g(A){let w=A.uniforms,S=0,T=16;for(let M=0,C=w.length;M<C;M++){let _=Array.isArray(w[M])?w[M]:[w[M]];for(let y=0,R=_.length;y<R;y++){let I=_[y],L=Array.isArray(I.value)?I.value:[I.value];for(let U=0,B=L.length;U<B;U++){let N=L[U],H=x(N),K=S%T,te=K%H.boundary,ie=K+te;S+=te,ie!==0&&T-ie<H.storage&&(S+=T-ie),I.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=S,S+=H.storage}}}let b=S%T;return b>0&&(S+=T-b),A.__size=S,A.__cache={},this}function x(A){let w={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(w.boundary=4,w.storage=4):A.isVector2?(w.boundary=8,w.storage=8):A.isVector3||A.isColor?(w.boundary=16,w.storage=12):A.isVector4?(w.boundary=16,w.storage=16):A.isMatrix3?(w.boundary=48,w.storage=48):A.isMatrix4?(w.boundary=64,w.storage=64):A.isTexture?ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ke("WebGLRenderer: Unsupported uniform value type.",A),w}function m(A){let w=A.target;w.removeEventListener("dispose",m);let S=o.indexOf(w.__bindingPointIndex);o.splice(S,1),n.deleteBuffer(r[w.id]),delete r[w.id],delete s[w.id]}function p(){for(let A in r)n.deleteBuffer(r[A]);o=[],r={},s={}}return{bind:c,update:l,dispose:p}}var jy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ri=null;function Qy(){return ri===null&&(ri=new ma(jy,16,16,dr,ni),ri.name="DFG_LUT",ri.minFilter=Ht,ri.magFilter=Ht,ri.wrapS=jn,ri.wrapT=jn,ri.generateMipmaps=!1,ri.needsUpdate=!0),ri}var Fl=class{constructor(e={}){let{canvas:t=Fd(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=sn}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;let x=f,m=new Set([ja,Za,Ka]),p=new Set([sn,Wn,os,as,Ya,Ja]),A=new Uint32Array(4),w=new Int32Array(4),S=null,T=null,b=[],M=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,y=!1;this._outputColorSpace=Nt;let R=0,I=0,L=null,U=-1,B=null,N=new Et,H=new Et,K=null,te=new et(0),ie=0,fe=t.width,Ge=t.height,pe=1,Pe=null,Ee=null,$=new Et(0,0,fe,Ge),Y=new Et(0,0,fe,Ge),se=!1,be=new ts,re=!1,Ue=!1,Ye=new St,Ie=new F,He=new Et,$e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Le=!1;function Ze(){return L===null?pe:1}let D=i;function ht(E,z){return t.getContext(E,z)}try{let E={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"182"}`),t.addEventListener("webglcontextlost",Xe,!1),t.addEventListener("webglcontextrestored",vt,!1),t.addEventListener("webglcontextcreationerror",ut,!1),D===null){let z="webgl2";if(D=ht(z,E),D===null)throw ht(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw Be("WebGLRenderer: "+E.message),E}let nt,yt,we,P,v,k,J,j,q,Te,ae,Me,Ve,ee,ce,ve,Ae,le,Ke,O,me,ne,ge,Q;function Z(){nt=new o_(D),nt.init(),ne=new $y(D,nt),yt=new Zx(D,nt,e,ne),we=new Wy(D,nt),yt.reversedDepthBuffer&&d&&we.buffers.depth.setReversed(!0),P=new c_(D),v=new Ry,k=new Xy(D,nt,we,v,yt,ne,P),J=new Qx(_),j=new s_(_),q=new fm(D),ge=new Jx(D,q),Te=new a_(D,q,P,ge),ae=new u_(D,Te,q,P),Ke=new h_(D,yt,k),ve=new jx(v),Me=new Cy(_,J,j,nt,yt,ge,ve),Ve=new Ky(_,v),ee=new Py,ce=new Oy(nt),le=new Yx(_,J,j,we,ae,g,c),Ae=new Gy(_,ae,yt),Q=new Zy(D,P,yt,we),O=new Kx(D,nt,P),me=new l_(D,nt,P),P.programs=Me.programs,_.capabilities=yt,_.extensions=nt,_.properties=v,_.renderLists=ee,_.shadowMap=Ae,_.state=we,_.info=P}Z(),x!==sn&&(C=new f_(x,t.width,t.height,r,s));let oe=new Vh(_,D);this.xr=oe,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let E=nt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=nt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(E){E!==void 0&&(pe=E,this.setSize(fe,Ge,!1))},this.getSize=function(E){return E.set(fe,Ge)},this.setSize=function(E,z,X=!0){if(oe.isPresenting){ke("WebGLRenderer: Can't change size while VR device is presenting.");return}fe=E,Ge=z,t.width=Math.floor(E*pe),t.height=Math.floor(z*pe),X===!0&&(t.style.width=E+"px",t.style.height=z+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,E,z)},this.getDrawingBufferSize=function(E){return E.set(fe*pe,Ge*pe).floor()},this.setDrawingBufferSize=function(E,z,X){fe=E,Ge=z,pe=X,t.width=Math.floor(E*X),t.height=Math.floor(z*X),this.setViewport(0,0,E,z)},this.setEffects=function(E){if(x===sn){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let z=0;z<E.length;z++)if(E[z].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(N)},this.getViewport=function(E){return E.copy($)},this.setViewport=function(E,z,X,W){E.isVector4?$.set(E.x,E.y,E.z,E.w):$.set(E,z,X,W),we.viewport(N.copy($).multiplyScalar(pe).round())},this.getScissor=function(E){return E.copy(Y)},this.setScissor=function(E,z,X,W){E.isVector4?Y.set(E.x,E.y,E.z,E.w):Y.set(E,z,X,W),we.scissor(H.copy(Y).multiplyScalar(pe).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(E){we.setScissorTest(se=E)},this.setOpaqueSort=function(E){Pe=E},this.setTransparentSort=function(E){Ee=E},this.getClearColor=function(E){return E.copy(le.getClearColor())},this.setClearColor=function(){le.setClearColor(...arguments)},this.getClearAlpha=function(){return le.getClearAlpha()},this.setClearAlpha=function(){le.setClearAlpha(...arguments)},this.clear=function(E=!0,z=!0,X=!0){let W=0;if(E){let G=!1;if(L!==null){let he=L.texture.format;G=m.has(he)}if(G){let he=L.texture.type,xe=p.has(he),de=le.getClearColor(),ye=le.getClearAlpha(),Ce=de.r,ze=de.g,Ne=de.b;xe?(A[0]=Ce,A[1]=ze,A[2]=Ne,A[3]=ye,D.clearBufferuiv(D.COLOR,0,A)):(w[0]=Ce,w[1]=ze,w[2]=Ne,w[3]=ye,D.clearBufferiv(D.COLOR,0,w))}else W|=D.COLOR_BUFFER_BIT}z&&(W|=D.DEPTH_BUFFER_BIT),X&&(W|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Xe,!1),t.removeEventListener("webglcontextrestored",vt,!1),t.removeEventListener("webglcontextcreationerror",ut,!1),le.dispose(),ee.dispose(),ce.dispose(),v.dispose(),J.dispose(),j.dispose(),ae.dispose(),ge.dispose(),Q.dispose(),Me.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",bu),oe.removeEventListener("sessionend",Mu),Ki.stop()};function Xe(E){E.preventDefault(),Ds("WebGLRenderer: Context Lost."),y=!0}function vt(){Ds("WebGLRenderer: Context Restored."),y=!1;let E=P.autoReset,z=Ae.enabled,X=Ae.autoUpdate,W=Ae.needsUpdate,G=Ae.type;Z(),P.autoReset=E,Ae.enabled=z,Ae.autoUpdate=X,Ae.needsUpdate=W,Ae.type=G}function ut(E){Be("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Kn(E){let z=E.target;z.removeEventListener("dispose",Kn),li(z)}function li(E){Zp(E),v.remove(E)}function Zp(E){let z=v.get(E).programs;z!==void 0&&(z.forEach(function(X){Me.releaseProgram(X)}),E.isShaderMaterial&&Me.releaseShaderCache(E))}this.renderBufferDirect=function(E,z,X,W,G,he){z===null&&(z=$e);let xe=G.isMesh&&G.matrixWorld.determinant()<0,de=Qp(E,z,X,W,G);we.setMaterial(W,xe);let ye=X.index,Ce=1;if(W.wireframe===!0){if(ye=Te.getWireframeAttribute(X),ye===void 0)return;Ce=2}let ze=X.drawRange,Ne=X.attributes.position,je=ze.start*Ce,mt=(ze.start+ze.count)*Ce;he!==null&&(je=Math.max(je,he.start*Ce),mt=Math.min(mt,(he.start+he.count)*Ce)),ye!==null?(je=Math.max(je,0),mt=Math.min(mt,ye.count)):Ne!=null&&(je=Math.max(je,0),mt=Math.min(mt,Ne.count));let Tt=mt-je;if(Tt<0||Tt===1/0)return;ge.setup(G,W,de,X,ye);let Ct,_t=O;if(ye!==null&&(Ct=q.get(ye),_t=me,_t.setIndex(Ct)),G.isMesh)W.wireframe===!0?(we.setLineWidth(W.wireframeLinewidth*Ze()),_t.setMode(D.LINES)):_t.setMode(D.TRIANGLES);else if(G.isLine){let Fe=W.linewidth;Fe===void 0&&(Fe=1),we.setLineWidth(Fe*Ze()),G.isLineSegments?_t.setMode(D.LINES):G.isLineLoop?_t.setMode(D.LINE_LOOP):_t.setMode(D.LINE_STRIP)}else G.isPoints?_t.setMode(D.POINTS):G.isSprite&&_t.setMode(D.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)Yr("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),_t.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(nt.get("WEBGL_multi_draw"))_t.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Fe=G._multiDrawStarts,dt=G._multiDrawCounts,st=G._multiDrawCount,hn=ye?q.get(ye).bytesPerElement:1,Er=v.get(W).currentProgram.getUniforms();for(let un=0;un<st;un++)Er.setValue(D,"_gl_DrawID",un),_t.render(Fe[un]/hn,dt[un])}else if(G.isInstancedMesh)_t.renderInstances(je,Tt,G.count);else if(X.isInstancedBufferGeometry){let Fe=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,dt=Math.min(X.instanceCount,Fe);_t.renderInstances(je,Tt,dt)}else _t.render(je,Tt)};function vu(E,z,X){E.transparent===!0&&E.side===wt&&E.forceSinglePass===!1?(E.side=Qt,E.needsUpdate=!0,No(E,z,X),E.side=xi,E.needsUpdate=!0,No(E,z,X),E.side=wt):No(E,z,X)}this.compile=function(E,z,X=null){X===null&&(X=E),T=ce.get(X),T.init(z),M.push(T),X.traverseVisible(function(G){G.isLight&&G.layers.test(z.layers)&&(T.pushLight(G),G.castShadow&&T.pushShadow(G))}),E!==X&&E.traverseVisible(function(G){G.isLight&&G.layers.test(z.layers)&&(T.pushLight(G),G.castShadow&&T.pushShadow(G))}),T.setupLights();let W=new Set;return E.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let he=G.material;if(he)if(Array.isArray(he))for(let xe=0;xe<he.length;xe++){let de=he[xe];vu(de,X,G),W.add(de)}else vu(he,X,G),W.add(he)}),T=M.pop(),W},this.compileAsync=function(E,z,X=null){let W=this.compile(E,z,X);return new Promise(G=>{function he(){if(W.forEach(function(xe){v.get(xe).currentProgram.isReady()&&W.delete(xe)}),W.size===0){G(E);return}setTimeout(he,10)}nt.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let gc=null;function jp(E){gc&&gc(E)}function bu(){Ki.stop()}function Mu(){Ki.start()}let Ki=new uf;Ki.setAnimationLoop(jp),typeof self<"u"&&Ki.setContext(self),this.setAnimationLoop=function(E){gc=E,oe.setAnimationLoop(E),E===null?Ki.stop():Ki.start()},oe.addEventListener("sessionstart",bu),oe.addEventListener("sessionend",Mu),this.render=function(E,z){if(z!==void 0&&z.isCamera!==!0){Be("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;let X=oe.enabled===!0&&oe.isPresenting===!0,W=C!==null&&(L===null||X)&&C.begin(_,L);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(z),z=oe.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,z,L),T=ce.get(E,M.length),T.init(z),M.push(T),Ye.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),be.setFromProjectionMatrix(Ye,zn,z.reversedDepth),Ue=this.localClippingEnabled,re=ve.init(this.clippingPlanes,Ue),S=ee.get(E,b.length),S.init(),b.push(S),oe.enabled===!0&&oe.isPresenting===!0){let xe=_.xr.getDepthSensingMesh();xe!==null&&xc(xe,z,-1/0,_.sortObjects)}xc(E,z,0,_.sortObjects),S.finish(),_.sortObjects===!0&&S.sort(Pe,Ee),Le=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,Le&&le.addToRenderList(S,E),this.info.render.frame++,re===!0&&ve.beginShadows();let G=T.state.shadowsArray;if(Ae.render(G,E,z),re===!0&&ve.endShadows(),this.info.autoReset===!0&&this.info.reset(),(W&&C.hasRenderPass())===!1){let xe=S.opaque,de=S.transmissive;if(T.setupLights(),z.isArrayCamera){let ye=z.cameras;if(de.length>0)for(let Ce=0,ze=ye.length;Ce<ze;Ce++){let Ne=ye[Ce];wu(xe,de,E,Ne)}Le&&le.render(E);for(let Ce=0,ze=ye.length;Ce<ze;Ce++){let Ne=ye[Ce];Su(S,E,Ne,Ne.viewport)}}else de.length>0&&wu(xe,de,E,z),Le&&le.render(E),Su(S,E,z)}L!==null&&I===0&&(k.updateMultisampleRenderTarget(L),k.updateRenderTargetMipmap(L)),W&&C.end(_),E.isScene===!0&&E.onAfterRender(_,E,z),ge.resetDefaultState(),U=-1,B=null,M.pop(),M.length>0?(T=M[M.length-1],re===!0&&ve.setGlobalState(_.clippingPlanes,T.state.camera)):T=null,b.pop(),b.length>0?S=b[b.length-1]:S=null};function xc(E,z,X,W){if(E.visible===!1)return;if(E.layers.test(z.layers)){if(E.isGroup)X=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(z);else if(E.isLight)T.pushLight(E),E.castShadow&&T.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||be.intersectsSprite(E)){W&&He.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ye);let xe=ae.update(E),de=E.material;de.visible&&S.push(E,xe,de,X,He.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||be.intersectsObject(E))){let xe=ae.update(E),de=E.material;if(W&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),He.copy(E.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),He.copy(xe.boundingSphere.center)),He.applyMatrix4(E.matrixWorld).applyMatrix4(Ye)),Array.isArray(de)){let ye=xe.groups;for(let Ce=0,ze=ye.length;Ce<ze;Ce++){let Ne=ye[Ce],je=de[Ne.materialIndex];je&&je.visible&&S.push(E,xe,je,X,He.z,Ne)}}else de.visible&&S.push(E,xe,de,X,He.z,null)}}let he=E.children;for(let xe=0,de=he.length;xe<de;xe++)xc(he[xe],z,X,W)}function Su(E,z,X,W){let{opaque:G,transmissive:he,transparent:xe}=E;T.setupLightsView(X),re===!0&&ve.setGlobalState(_.clippingPlanes,X),W&&we.viewport(N.copy(W)),G.length>0&&Uo(G,z,X),he.length>0&&Uo(he,z,X),xe.length>0&&Uo(xe,z,X),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function wu(E,z,X,W){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[W.id]===void 0){let je=nt.has("EXT_color_buffer_half_float")||nt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[W.id]=new mn(1,1,{generateMipmaps:!0,type:je?ni:sn,minFilter:Gi,samples:yt.samples,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:it.workingColorSpace})}let he=T.state.transmissionRenderTarget[W.id],xe=W.viewport||N;he.setSize(xe.z*_.transmissionResolutionScale,xe.w*_.transmissionResolutionScale);let de=_.getRenderTarget(),ye=_.getActiveCubeFace(),Ce=_.getActiveMipmapLevel();_.setRenderTarget(he),_.getClearColor(te),ie=_.getClearAlpha(),ie<1&&_.setClearColor(16777215,.5),_.clear(),Le&&le.render(X);let ze=_.toneMapping;_.toneMapping=Hn;let Ne=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),T.setupLightsView(W),re===!0&&ve.setGlobalState(_.clippingPlanes,W),Uo(E,X,W),k.updateMultisampleRenderTarget(he),k.updateRenderTargetMipmap(he),nt.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let mt=0,Tt=z.length;mt<Tt;mt++){let Ct=z[mt],{object:_t,geometry:Fe,material:dt,group:st}=Ct;if(dt.side===wt&&_t.layers.test(W.layers)){let hn=dt.side;dt.side=Qt,dt.needsUpdate=!0,Au(_t,X,W,Fe,dt,st),dt.side=hn,dt.needsUpdate=!0,je=!0}}je===!0&&(k.updateMultisampleRenderTarget(he),k.updateRenderTargetMipmap(he))}_.setRenderTarget(de,ye,Ce),_.setClearColor(te,ie),Ne!==void 0&&(W.viewport=Ne),_.toneMapping=ze}function Uo(E,z,X){let W=z.isScene===!0?z.overrideMaterial:null;for(let G=0,he=E.length;G<he;G++){let xe=E[G],{object:de,geometry:ye,group:Ce}=xe,ze=xe.material;ze.allowOverride===!0&&W!==null&&(ze=W),de.layers.test(X.layers)&&Au(de,z,X,ye,ze,Ce)}}function Au(E,z,X,W,G,he){E.onBeforeRender(_,z,X,W,G,he),E.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),G.onBeforeRender(_,z,X,W,E,he),G.transparent===!0&&G.side===wt&&G.forceSinglePass===!1?(G.side=Qt,G.needsUpdate=!0,_.renderBufferDirect(X,z,W,G,E,he),G.side=xi,G.needsUpdate=!0,_.renderBufferDirect(X,z,W,G,E,he),G.side=wt):_.renderBufferDirect(X,z,W,G,E,he),E.onAfterRender(_,z,X,W,G,he)}function No(E,z,X){z.isScene!==!0&&(z=$e);let W=v.get(E),G=T.state.lights,he=T.state.shadowsArray,xe=G.state.version,de=Me.getParameters(E,G.state,he,z,X),ye=Me.getProgramCacheKey(de),Ce=W.programs;W.environment=E.isMeshStandardMaterial?z.environment:null,W.fog=z.fog,W.envMap=(E.isMeshStandardMaterial?j:J).get(E.envMap||W.environment),W.envMapRotation=W.environment!==null&&E.envMap===null?z.environmentRotation:E.envMapRotation,Ce===void 0&&(E.addEventListener("dispose",Kn),Ce=new Map,W.programs=Ce);let ze=Ce.get(ye);if(ze!==void 0){if(W.currentProgram===ze&&W.lightsStateVersion===xe)return Tu(E,de),ze}else de.uniforms=Me.getUniforms(E),E.onBeforeCompile(de,_),ze=Me.acquireProgram(de,ye),Ce.set(ye,ze),W.uniforms=de.uniforms;let Ne=W.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ne.clippingPlanes=ve.uniform),Tu(E,de),W.needsLights=t0(E),W.lightsStateVersion=xe,W.needsLights&&(Ne.ambientLightColor.value=G.state.ambient,Ne.lightProbe.value=G.state.probe,Ne.directionalLights.value=G.state.directional,Ne.directionalLightShadows.value=G.state.directionalShadow,Ne.spotLights.value=G.state.spot,Ne.spotLightShadows.value=G.state.spotShadow,Ne.rectAreaLights.value=G.state.rectArea,Ne.ltc_1.value=G.state.rectAreaLTC1,Ne.ltc_2.value=G.state.rectAreaLTC2,Ne.pointLights.value=G.state.point,Ne.pointLightShadows.value=G.state.pointShadow,Ne.hemisphereLights.value=G.state.hemi,Ne.directionalShadowMap.value=G.state.directionalShadowMap,Ne.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ne.spotShadowMap.value=G.state.spotShadowMap,Ne.spotLightMatrix.value=G.state.spotLightMatrix,Ne.spotLightMap.value=G.state.spotLightMap,Ne.pointShadowMap.value=G.state.pointShadowMap,Ne.pointShadowMatrix.value=G.state.pointShadowMatrix),W.currentProgram=ze,W.uniformsList=null,ze}function Eu(E){if(E.uniformsList===null){let z=E.currentProgram.getUniforms();E.uniformsList=cs.seqWithValue(z.seq,E.uniforms)}return E.uniformsList}function Tu(E,z){let X=v.get(E);X.outputColorSpace=z.outputColorSpace,X.batching=z.batching,X.batchingColor=z.batchingColor,X.instancing=z.instancing,X.instancingColor=z.instancingColor,X.instancingMorph=z.instancingMorph,X.skinning=z.skinning,X.morphTargets=z.morphTargets,X.morphNormals=z.morphNormals,X.morphColors=z.morphColors,X.morphTargetsCount=z.morphTargetsCount,X.numClippingPlanes=z.numClippingPlanes,X.numIntersection=z.numClipIntersection,X.vertexAlphas=z.vertexAlphas,X.vertexTangents=z.vertexTangents,X.toneMapping=z.toneMapping}function Qp(E,z,X,W,G){z.isScene!==!0&&(z=$e),k.resetTextureUnits();let he=z.fog,xe=W.isMeshStandardMaterial?z.environment:null,de=L===null?_.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:sr,ye=(W.isMeshStandardMaterial?j:J).get(W.envMap||xe),Ce=W.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,ze=!!X.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ne=!!X.morphAttributes.position,je=!!X.morphAttributes.normal,mt=!!X.morphAttributes.color,Tt=Hn;W.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Tt=_.toneMapping);let Ct=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,_t=Ct!==void 0?Ct.length:0,Fe=v.get(W),dt=T.state.lights;if(re===!0&&(Ue===!0||E!==B)){let Kt=E===B&&W.id===U;ve.setState(W,E,Kt)}let st=!1;W.version===Fe.__version?(Fe.needsLights&&Fe.lightsStateVersion!==dt.state.version||Fe.outputColorSpace!==de||G.isBatchedMesh&&Fe.batching===!1||!G.isBatchedMesh&&Fe.batching===!0||G.isBatchedMesh&&Fe.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Fe.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Fe.instancing===!1||!G.isInstancedMesh&&Fe.instancing===!0||G.isSkinnedMesh&&Fe.skinning===!1||!G.isSkinnedMesh&&Fe.skinning===!0||G.isInstancedMesh&&Fe.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Fe.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Fe.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Fe.instancingMorph===!1&&G.morphTexture!==null||Fe.envMap!==ye||W.fog===!0&&Fe.fog!==he||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==ve.numPlanes||Fe.numIntersection!==ve.numIntersection)||Fe.vertexAlphas!==Ce||Fe.vertexTangents!==ze||Fe.morphTargets!==Ne||Fe.morphNormals!==je||Fe.morphColors!==mt||Fe.toneMapping!==Tt||Fe.morphTargetsCount!==_t)&&(st=!0):(st=!0,Fe.__version=W.version);let hn=Fe.currentProgram;st===!0&&(hn=No(W,z,G));let Er=!1,un=!1,_s=!1,bt=hn.getUniforms(),tn=Fe.uniforms;if(we.useProgram(hn.program)&&(Er=!0,un=!0,_s=!0),W.id!==U&&(U=W.id,un=!0),Er||B!==E){we.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),bt.setValue(D,"projectionMatrix",E.projectionMatrix),bt.setValue(D,"viewMatrix",E.matrixWorldInverse);let nn=bt.map.cameraPosition;nn!==void 0&&nn.setValue(D,Ie.setFromMatrixPosition(E.matrixWorld)),yt.logarithmicDepthBuffer&&bt.setValue(D,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&bt.setValue(D,"isOrthographic",E.isOrthographicCamera===!0),B!==E&&(B=E,un=!0,_s=!0)}if(Fe.needsLights&&(dt.state.directionalShadowMap.length>0&&bt.setValue(D,"directionalShadowMap",dt.state.directionalShadowMap,k),dt.state.spotShadowMap.length>0&&bt.setValue(D,"spotShadowMap",dt.state.spotShadowMap,k),dt.state.pointShadowMap.length>0&&bt.setValue(D,"pointShadowMap",dt.state.pointShadowMap,k)),G.isSkinnedMesh){bt.setOptional(D,G,"bindMatrix"),bt.setOptional(D,G,"bindMatrixInverse");let Kt=G.skeleton;Kt&&(Kt.boneTexture===null&&Kt.computeBoneTexture(),bt.setValue(D,"boneTexture",Kt.boneTexture,k))}G.isBatchedMesh&&(bt.setOptional(D,G,"batchingTexture"),bt.setValue(D,"batchingTexture",G._matricesTexture,k),bt.setOptional(D,G,"batchingIdTexture"),bt.setValue(D,"batchingIdTexture",G._indirectTexture,k),bt.setOptional(D,G,"batchingColorTexture"),G._colorsTexture!==null&&bt.setValue(D,"batchingColorTexture",G._colorsTexture,k));let Mn=X.morphAttributes;if((Mn.position!==void 0||Mn.normal!==void 0||Mn.color!==void 0)&&Ke.update(G,X,hn),(un||Fe.receiveShadow!==G.receiveShadow)&&(Fe.receiveShadow=G.receiveShadow,bt.setValue(D,"receiveShadow",G.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(tn.envMap.value=ye,tn.flipEnvMap.value=ye.isCubeTexture&&ye.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&z.environment!==null&&(tn.envMapIntensity.value=z.environmentIntensity),tn.dfgLUT!==void 0&&(tn.dfgLUT.value=Qy()),un&&(bt.setValue(D,"toneMappingExposure",_.toneMappingExposure),Fe.needsLights&&e0(tn,_s),he&&W.fog===!0&&Ve.refreshFogUniforms(tn,he),Ve.refreshMaterialUniforms(tn,W,pe,Ge,T.state.transmissionRenderTarget[E.id]),cs.upload(D,Eu(Fe),tn,k)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(cs.upload(D,Eu(Fe),tn,k),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&bt.setValue(D,"center",G.center),bt.setValue(D,"modelViewMatrix",G.modelViewMatrix),bt.setValue(D,"normalMatrix",G.normalMatrix),bt.setValue(D,"modelMatrix",G.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let Kt=W.uniformsGroups;for(let nn=0,_c=Kt.length;nn<_c;nn++){let Zi=Kt[nn];Q.update(Zi,hn),Q.bind(Zi,hn)}}return hn}function e0(E,z){E.ambientLightColor.needsUpdate=z,E.lightProbe.needsUpdate=z,E.directionalLights.needsUpdate=z,E.directionalLightShadows.needsUpdate=z,E.pointLights.needsUpdate=z,E.pointLightShadows.needsUpdate=z,E.spotLights.needsUpdate=z,E.spotLightShadows.needsUpdate=z,E.rectAreaLights.needsUpdate=z,E.hemisphereLights.needsUpdate=z}function t0(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(E,z,X){let W=v.get(E);W.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),v.get(E.texture).__webglTexture=z,v.get(E.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:X,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,z){let X=v.get(E);X.__webglFramebuffer=z,X.__useDefaultFramebuffer=z===void 0};let n0=D.createFramebuffer();this.setRenderTarget=function(E,z=0,X=0){L=E,R=z,I=X;let W=null,G=!1,he=!1;if(E){let de=v.get(E);if(de.__useDefaultFramebuffer!==void 0){we.bindFramebuffer(D.FRAMEBUFFER,de.__webglFramebuffer),N.copy(E.viewport),H.copy(E.scissor),K=E.scissorTest,we.viewport(N),we.scissor(H),we.setScissorTest(K),U=-1;return}else if(de.__webglFramebuffer===void 0)k.setupRenderTarget(E);else if(de.__hasExternalTextures)k.rebindTextures(E,v.get(E.texture).__webglTexture,v.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let ze=E.depthTexture;if(de.__boundDepthTexture!==ze){if(ze!==null&&v.has(ze)&&(E.width!==ze.image.width||E.height!==ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");k.setupDepthRenderbuffer(E)}}let ye=E.texture;(ye.isData3DTexture||ye.isDataArrayTexture||ye.isCompressedArrayTexture)&&(he=!0);let Ce=v.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ce[z])?W=Ce[z][X]:W=Ce[z],G=!0):E.samples>0&&k.useMultisampledRTT(E)===!1?W=v.get(E).__webglMultisampledFramebuffer:Array.isArray(Ce)?W=Ce[X]:W=Ce,N.copy(E.viewport),H.copy(E.scissor),K=E.scissorTest}else N.copy($).multiplyScalar(pe).floor(),H.copy(Y).multiplyScalar(pe).floor(),K=se;if(X!==0&&(W=n0),we.bindFramebuffer(D.FRAMEBUFFER,W)&&we.drawBuffers(E,W),we.viewport(N),we.scissor(H),we.setScissorTest(K),G){let de=v.get(E.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+z,de.__webglTexture,X)}else if(he){let de=z;for(let ye=0;ye<E.textures.length;ye++){let Ce=v.get(E.textures[ye]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+ye,Ce.__webglTexture,X,de)}}else if(E!==null&&X!==0){let de=v.get(E.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,de.__webglTexture,X)}U=-1},this.readRenderTargetPixels=function(E,z,X,W,G,he,xe,de=0){if(!(E&&E.isWebGLRenderTarget)){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=v.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&xe!==void 0&&(ye=ye[xe]),ye){we.bindFramebuffer(D.FRAMEBUFFER,ye);try{let Ce=E.textures[de],ze=Ce.format,Ne=Ce.type;if(!yt.textureFormatReadable(ze)){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!yt.textureTypeReadable(Ne)){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=E.width-W&&X>=0&&X<=E.height-G&&(E.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+de),D.readPixels(z,X,W,G,ne.convert(ze),ne.convert(Ne),he))}finally{let Ce=L!==null?v.get(L).__webglFramebuffer:null;we.bindFramebuffer(D.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(E,z,X,W,G,he,xe,de=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=v.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&xe!==void 0&&(ye=ye[xe]),ye)if(z>=0&&z<=E.width-W&&X>=0&&X<=E.height-G){we.bindFramebuffer(D.FRAMEBUFFER,ye);let Ce=E.textures[de],ze=Ce.format,Ne=Ce.type;if(!yt.textureFormatReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!yt.textureTypeReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let je=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,je),D.bufferData(D.PIXEL_PACK_BUFFER,he.byteLength,D.STREAM_READ),E.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+de),D.readPixels(z,X,W,G,ne.convert(ze),ne.convert(Ne),0);let mt=L!==null?v.get(L).__webglFramebuffer:null;we.bindFramebuffer(D.FRAMEBUFFER,mt);let Tt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Od(D,Tt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,je),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,he),D.deleteBuffer(je),D.deleteSync(Tt),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,z=null,X=0){let W=Math.pow(2,-X),G=Math.floor(E.image.width*W),he=Math.floor(E.image.height*W),xe=z!==null?z.x:0,de=z!==null?z.y:0;k.setTexture2D(E,0),D.copyTexSubImage2D(D.TEXTURE_2D,X,0,0,xe,de,G,he),we.unbindTexture()};let i0=D.createFramebuffer(),r0=D.createFramebuffer();this.copyTextureToTexture=function(E,z,X=null,W=null,G=0,he=null){he===null&&(G!==0?(Yr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),he=G,G=0):he=0);let xe,de,ye,Ce,ze,Ne,je,mt,Tt,Ct=E.isCompressedTexture?E.mipmaps[he]:E.image;if(X!==null)xe=X.max.x-X.min.x,de=X.max.y-X.min.y,ye=X.isBox3?X.max.z-X.min.z:1,Ce=X.min.x,ze=X.min.y,Ne=X.isBox3?X.min.z:0;else{let Mn=Math.pow(2,-G);xe=Math.floor(Ct.width*Mn),de=Math.floor(Ct.height*Mn),E.isDataArrayTexture?ye=Ct.depth:E.isData3DTexture?ye=Math.floor(Ct.depth*Mn):ye=1,Ce=0,ze=0,Ne=0}W!==null?(je=W.x,mt=W.y,Tt=W.z):(je=0,mt=0,Tt=0);let _t=ne.convert(z.format),Fe=ne.convert(z.type),dt;z.isData3DTexture?(k.setTexture3D(z,0),dt=D.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(k.setTexture2DArray(z,0),dt=D.TEXTURE_2D_ARRAY):(k.setTexture2D(z,0),dt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,z.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,z.unpackAlignment);let st=D.getParameter(D.UNPACK_ROW_LENGTH),hn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Er=D.getParameter(D.UNPACK_SKIP_PIXELS),un=D.getParameter(D.UNPACK_SKIP_ROWS),_s=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Ct.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ct.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ce),D.pixelStorei(D.UNPACK_SKIP_ROWS,ze),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ne);let bt=E.isDataArrayTexture||E.isData3DTexture,tn=z.isDataArrayTexture||z.isData3DTexture;if(E.isDepthTexture){let Mn=v.get(E),Kt=v.get(z),nn=v.get(Mn.__renderTarget),_c=v.get(Kt.__renderTarget);we.bindFramebuffer(D.READ_FRAMEBUFFER,nn.__webglFramebuffer),we.bindFramebuffer(D.DRAW_FRAMEBUFFER,_c.__webglFramebuffer);for(let Zi=0;Zi<ye;Zi++)bt&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,v.get(E).__webglTexture,G,Ne+Zi),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,v.get(z).__webglTexture,he,Tt+Zi)),D.blitFramebuffer(Ce,ze,xe,de,je,mt,xe,de,D.DEPTH_BUFFER_BIT,D.NEAREST);we.bindFramebuffer(D.READ_FRAMEBUFFER,null),we.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(G!==0||E.isRenderTargetTexture||v.has(E)){let Mn=v.get(E),Kt=v.get(z);we.bindFramebuffer(D.READ_FRAMEBUFFER,i0),we.bindFramebuffer(D.DRAW_FRAMEBUFFER,r0);for(let nn=0;nn<ye;nn++)bt?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Mn.__webglTexture,G,Ne+nn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Mn.__webglTexture,G),tn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Kt.__webglTexture,he,Tt+nn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Kt.__webglTexture,he),G!==0?D.blitFramebuffer(Ce,ze,xe,de,je,mt,xe,de,D.COLOR_BUFFER_BIT,D.NEAREST):tn?D.copyTexSubImage3D(dt,he,je,mt,Tt+nn,Ce,ze,xe,de):D.copyTexSubImage2D(dt,he,je,mt,Ce,ze,xe,de);we.bindFramebuffer(D.READ_FRAMEBUFFER,null),we.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else tn?E.isDataTexture||E.isData3DTexture?D.texSubImage3D(dt,he,je,mt,Tt,xe,de,ye,_t,Fe,Ct.data):z.isCompressedArrayTexture?D.compressedTexSubImage3D(dt,he,je,mt,Tt,xe,de,ye,_t,Ct.data):D.texSubImage3D(dt,he,je,mt,Tt,xe,de,ye,_t,Fe,Ct):E.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,he,je,mt,xe,de,_t,Fe,Ct.data):E.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,he,je,mt,Ct.width,Ct.height,_t,Ct.data):D.texSubImage2D(D.TEXTURE_2D,he,je,mt,xe,de,_t,Fe,Ct);D.pixelStorei(D.UNPACK_ROW_LENGTH,st),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,hn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Er),D.pixelStorei(D.UNPACK_SKIP_ROWS,un),D.pixelStorei(D.UNPACK_SKIP_IMAGES,_s),he===0&&z.generateMipmaps&&D.generateMipmap(dt),we.unbindTexture()},this.initRenderTarget=function(E){v.get(E).__webglFramebuffer===void 0&&k.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?k.setTextureCube(E,0):E.isData3DTexture?k.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?k.setTexture2DArray(E,0):k.setTexture2D(E,0),we.unbindTexture()},this.resetState=function(){R=0,I=0,L=null,we.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}};var xo=new F;function Cn(n,e,t,i,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),c=Math.PI/4;xo.copy(e),xo[i]=0,xo.normalize();let l=.5*o/(o+a),h=1-xo.angleTo(n)/c;return Math.sign(xo[t])===1?h*l:a/(o+a)+l+l*(1-h)}var kl=class n extends Gn{constructor(e=1,t=1,i=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(e/2,t/2,i/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new F,l=new F,h=new F(e,t,i).divideScalar(2).subScalar(s),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=u.length/6,x=new F,m=.5/o;for(let p=0,A=0;p<u.length;p+=3,A+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*s,u[p+1]=h.y*Math.sign(c.y)+l.y*s,u[p+2]=h.z*Math.sign(c.z)+l.z*s,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/g)){case 0:x.set(1,0,0),f[A+0]=Cn(x,l,"z","y",s,i),f[A+1]=1-Cn(x,l,"y","z",s,t);break;case 1:x.set(-1,0,0),f[A+0]=1-Cn(x,l,"z","y",s,i),f[A+1]=1-Cn(x,l,"y","z",s,t);break;case 2:x.set(0,1,0),f[A+0]=1-Cn(x,l,"x","z",s,e),f[A+1]=Cn(x,l,"z","x",s,i);break;case 3:x.set(0,-1,0),f[A+0]=1-Cn(x,l,"x","z",s,e),f[A+1]=1-Cn(x,l,"z","x",s,i);break;case 4:x.set(0,0,1),f[A+0]=1-Cn(x,l,"x","y",s,e),f[A+1]=1-Cn(x,l,"y","x",s,t);break;case 5:x.set(0,0,-1),f[A+0]=Cn(x,l,"x","y",s,e),f[A+1]=1-Cn(x,l,"y","x",s,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};function xf(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,c=new Ft,l=0;for(let h=0;h<n.length;++h){let u=n[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!r.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(t){let h=0,u=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=n[d].attributes.position.count}c.setIndex(u)}for(let h in s){let u=gf(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);let g=gf(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function gf(n){let e,t,i,r=-1,s=0;for(let l=0;l<n.length;++l){let h=n[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}let o=new e(s),a=new qt(o,t,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<t;g++){let x=h.getComponent(d,g);a.setComponent(d+u,g,x)}}else o.set(h.array,c);c+=h.count*t}return r!==void 0&&(a.gpuType=r),a}var _f=731097,De=()=>(_f=1664525*_f+1013904223>>>0)/4294967296,Mi=n=>n[Math.floor(De()*n.length)];function rt(n,e,t,i){let r=document.createElement("canvas");r.width=n,r.height=e;let s=r.getContext("2d");t(s,n,e);let o=new Ws(r);return o.colorSpace=Nt,o.anisotropy=4,i&&(o.wrapS=o.wrapT=Xr,o.repeat.set(...i)),o}function $i(n,e,t,i){let r=n.getImageData(0,0,e,t),s=r.data;for(let o=0;o<s.length;o+=4){let a=(De()-.5)*i;s[o]+=a,s[o+1]+=a,s[o+2]+=a}n.putImageData(r,0,0)}function _o(n,e=20){return rt(256,256,(t,i,r)=>{t.fillStyle=n,t.fillRect(0,0,i,r),$i(t,i,r,e)})}function yf(){return rt(1536,768,(n,e,t)=>{let i=n.createLinearGradient(0,0,0,t);["#9a5e3a","#a86540","#a36138","#ac6943","#7f472b"].forEach((r,s)=>i.addColorStop(s/4,r)),n.fillStyle=i,n.fillRect(0,0,e,t);for(let r=0;r<3300;r++){let s=De()*e-180,o=De()*t,a=140+De()*720;n.beginPath(),n.moveTo(s,o);let c=Math.sin(o*.024)*9+Math.cos(o*.05)*3;n.bezierCurveTo(s+a*.35,o+c,s+a*.64,o-c,s+a,o-3),n.lineWidth=r%8===0?De()*4:.2+De()*1.25,n.strokeStyle=De()>.45?"rgba(65,19,6,"+(.04+De()*.15)+")":"rgba(251,192,108,"+(.02+De()*.09)+")",n.stroke()}for(let r=0;r<5;r++){let s=De()*e,o=De()*t;for(let a=0;a<18;a++)n.beginPath(),n.ellipse(s,o,5+De()*70,1+De()*9,.025,0,Math.PI*2),n.strokeStyle="rgba(60,22,7,.07)",n.stroke()}$i(n,e,t,15)})}function vf(){return rt(1024,512,(n,e,t)=>{n.fillStyle="#24413f",n.fillRect(0,0,e,t),n.lineWidth=2,n.strokeStyle="#8b9275",n.setLineDash([5,5]),n.strokeRect(9,9,e-18,t-18),n.setLineDash([]),n.fillStyle="#c8b993",n.font="600 12px monospace",n.fillText("C O R N E R   /   0 8",e-184,33),$i(n,e,t,27)})}function bf(){return rt(1536,960,(n,e,t)=>{let i=n.createLinearGradient(0,0,0,t);i.addColorStop(0,"#0c142a"),i.addColorStop(.48,"#264968"),i.addColorStop(.76,"#4f8d9c"),i.addColorStop(1,"#ac8175"),n.fillStyle=i,n.fillRect(0,0,e,t);let r=(o,a,c,l)=>{let h=n.createRadialGradient(o,a,1,o,a,c);h.addColorStop(0,l),h.addColorStop(1,"#b8ecf400"),n.fillStyle=h,n.fillRect(o-c,a-c,c*2,c*2)};r(437,394,361,"#a9eeff27"),r(424,317,100,"#f0f5e327"),n.fillStyle="#cbe2df",n.beginPath(),n.arc(424,317,31,0,Math.PI*2),n.fill();for(let o=0;o<220;o++)n.fillStyle=Mi(["#d0edff66","#edf5f777","#447fac"]),n.fillRect(De()*e,De()*560,1+De()*2,1);for(let o=0;o<72;o++){let a=De()*e,c=220+De()*420;n.fillStyle=Mi(["#6b9bb412","#0c2d4215","#b5cbcc0c"]),n.beginPath(),n.ellipse(a,c,20+De()*210,5+De()*28,-.06,0,Math.PI*2),n.fill()}for(let o=0;o<4;o++)for(let a=-24;a<e;){let c=(.6+De())*(36+o*25),l=430+o*115+(De()-.58)*190,h=["#32546c","#1f394f","#132739","#0b1726"][o];n.fillStyle=h,n.fillRect(a,l,c,t-l),n.fillRect(a+.24*c,l-15,c*.52,16),n.fillStyle="#06131f40",n.fillRect(a,l,c*.29,t-l),De()>.46&&(n.fillStyle=h,n.fillRect(a+c*.36,l-55,2,45),n.fillStyle="#ff9c84",n.fillRect(a+c*.36-1,l-55,4,3),r(a+c*.36,l-55,8,"#fc563887"));let u=9+o*6,d=12+o*6;for(let f=l+10;f<t;f+=d)for(let g=a+6;g<a+c-u;g+=u)De()<.6||(n.fillStyle=Mi(["#85c8dacc","#8fc6ce66","#41739399","#5088a1","#f2c285","#f7b669","#ebd7b2","#f39e70ab"]),n.fillRect(g,f,u*.58,d*.38),De()>.55&&r(g+u*.26,f+d*.17,d*.9,"#ffd69830"));a+=c+2}for(let o=0;o<3;o++)n.strokeStyle="#071926ad",n.lineWidth=3,n.beginPath(),n.moveTo(0,338+o*19),n.quadraticCurveTo(900,715+o*40,e,225+o*14),n.stroke();let s=document.createElement("canvas");s.width=e,s.height=t,s.getContext("2d").drawImage(n.canvas,0,0),n.filter="blur(3px)",n.drawImage(s,0,0),n.filter="none";for(let o=0;o<730;o++){let a=De()*e,c=De()*t,l=.7+De()*2;n.fillStyle="#0e203441",n.beginPath(),n.ellipse(a,c,l,1.4*l,.11,0,Math.PI*2),n.fill(),n.fillStyle="#c3e1ed4a",n.fillRect(a-1,c+l,l,1),De()>.92&&(n.strokeStyle="#d6eff70d",n.lineWidth=1,n.beginPath(),n.moveTo(a,c),n.lineTo(a+3,c-35-De()*50),n.stroke())}$i(n,e,t,8)})}function yo(n){return rt(1024,600,(e,t,i)=>{let r=e.createLinearGradient(0,0,0,i);if(n)r.addColorStop(0,"#0e2021"),r.addColorStop(1,"#182d2b"),e.fillStyle=r,e.fillRect(0,0,t,i),e.fillStyle="#89dfbe",e.font="bold 33px monospace",e.fillText("CORNER  /  R-03",68,95),e.font="24px monospace",e.fillStyle="#cdf6cc",e.fillText("PAPER TAPE READER    [ READY ]",68,148),e.fillStyle="#e6cb92",e.fillText("press $  _",68,220);else{r.addColorStop(0,"#0f2132"),r.addColorStop(.52,"#3b5863"),r.addColorStop(.9,"#f78a58"),r.addColorStop(1,"#fda55c"),e.fillStyle=r,e.fillRect(0,0,t,i);for(let s=0;s<175;s++)e.fillStyle=Mi(["#ffeaafaa","#88cbcbaa","#74addbbb"]),e.fillRect(De()*t,De()*330,2,2);e.fillStyle="#ffd192",e.beginPath(),e.arc(510,398,77,0,Math.PI*2),e.fill();for(let s=0;s<4;s++){e.fillStyle=["#46606a","#2d4858","#233844","#101f2b"][s];let o=(De()-.5)*20;for(let a=0;a<t;a+=4){o=Math.max(-14,Math.min(14,o+(De()-.5)*11));let c=390+Math.sin(a*.0131+s*2)*29+Math.sin(a*.0256-s*2)*13+s*49-Math.abs(a-512)*.145+o;e.fillRect(a,Math.round(c/4)*4,4,i)}}e.textAlign="center",e.fillStyle="#f7e5bd",e.font="600 52px Georgia,serif",e.fillText("C O R N E R",512,220),e.fillStyle="#ffd795",e.font="22px monospace",e.fillText("\u2022   S T A N D B Y   \u2022",512,274),e.fillStyle="#ffd69f88",e.fillRect(425,300,174,2),e.fillStyle="#ffffff06",e.beginPath(),e.moveTo(0,0),e.lineTo(512,0),e.lineTo(282,600),e.lineTo(0,600),e.fill()}e.fillStyle="#05192325";for(let s=0;s<i;s+=4)e.fillRect(0,s,t,1);$i(e,t,i,6)})}function Si(n,e,t,i=512){return rt(i,128,(r,s,o)=>{e&&(r.fillStyle=e,r.fillRect(0,0,s,o)),r.fillStyle=t,r.textAlign="center",r.textBaseline="middle",r.font="bold "+Math.floor(Math.min(82,1.37*s/n.length))+"px monospace",r.fillText(n,s/2,o/2)})}function Mf(){return rt(448,672,(n,e,t)=>{n.fillStyle="#fff5d8",n.fillRect(0,0,e,t),n.fillStyle="#453c31",n.font="bold 30px monospace",n.fillText("R-03 / TEST",48,74),n.fillStyle="#614f43",n.fillRect(48,94,e-96,4),n.textAlign="center",n.font="bold 31px monospace",document.querySelector("[data-test-proof]").textContent.trim().split(/\n/).forEach((r,s)=>n.fillText(r,e/2,153+s*63)),n.fillRect(48,513,e-96,3),n.font="24px monospace",n.fillText("CORNER   *   2023",e/2,567);for(let r=0;r<65;r++){let s=54+4.9*r;n.fillRect(s,591,De()*4,34)}for(let r=23;r<t;r+=38)for(let s of[14,e-14])n.fillStyle="#6a482b",n.beginPath(),n.arc(s,r,6,0,Math.PI*2),n.fill();$i(n,e,t,18)})}function Sf(){return rt(384,336,(n,e,t)=>{n.fillStyle="#ffe37c",n.fillRect(0,0,e,t),n.fillStyle="#ecc567",n.fillRect(0,0,e,46),n.translate(35,60),n.rotate(-.087),n.fillStyle="#5c4121",n.font='600 40px "Microsoft JhengHei", sans-serif',n.fillText("\u4E0B\u79AE\u62DC\u4E09",10,64),n.font="500 32px sans-serif",n.fillText("\u5370\u5B8C\u5C31\u8D70\uFF01",12,202),n.strokeStyle="#a43d2e",n.lineWidth=6,n.beginPath(),n.moveTo(6,83),n.lineTo(181,78),n.stroke(),n.strokeStyle="#65442e",n.lineWidth=5,n.beginPath(),n.arc(220,136,50,0,Math.PI*2),n.stroke(),n.beginPath(),n.moveTo(220,96),n.lineTo(220,136),n.lineTo(242,144),n.stroke(),n.beginPath(),n.arc(190,84,15,2.85,5.84),n.stroke(),n.beginPath(),n.arc(256,87,16,3.4,6.45),n.stroke(),$i(n,e,t,18)})}function wf(){return rt(512,672,(n,e,t)=>{n.fillStyle="#ebe4d4",n.fillRect(0,0,e,t),n.fillStyle="#9baaa3";for(let i=65;i<650;i+=31)n.fillRect(22,i,460,1.6);n.fillStyle="#bd8a6f",n.fillRect(72,25,2,615),n.fillStyle="#554b40",n.font="bold 25px monospace",n.fillText("CORNER / index",95,110);for(let i=186;i<559;i+=62){let r=86;n.strokeStyle="#655348",n.lineWidth=1.4;for(let s=0;s<3;s++){n.beginPath(),n.moveTo(r,i);for(let o=0;o<8+De()*10;o++)r+=3+De()*5,n.lineTo(r,i-15*De());n.stroke(),r+=18}}$i(n,e,t,16)})}function Gh(n,e=0){return rt(128,128,(t,i,r)=>{let s=t.createRadialGradient(64,64,e*64,64,64,64);s.addColorStop(0,n),s.addColorStop(1,n.substring(0,7)+"00"),t.fillStyle=s,t.fillRect(0,0,i,r)})}var tt=(n,e,t)=>new F(n,e,t),xr=Math.PI/2,Wt=Math.PI*2,kt=(n,e={})=>new js({color:n,roughness:.72,...e}),xt=(n,e=16777215,t={})=>new Fi({map:n,color:e,toneMapped:!1,...t}),ot=(n,e=16777215,t={})=>kt(e,{map:n,...t});function zl(n){let e=new pn;n.add(e);let t=new Map,i=[],r=new Map,s=yf(),o=Gh("#190c09fb",.34),a={desktop:ot(s,16773088,{roughness:.57}),walnut:ot(s,9989980),oak:ot(s,15521453),ivory:kt(13946541),black:kt(1382679),enamel:kt(1594184,{roughness:.33,metalness:.26}),brass:kt(12944705,{metalness:.65,roughness:.4}),steel:kt(8752777,{metalness:.5,roughness:.34}),porcelain:kt(16772307,{roughness:.25})};function c(M,C,_=0,y=0,R=0){return M.add(C),C.position.set(_,y,R),C}function l(M,C,_,y,R=0){let I=c(M,new pn,C,_,y);return I.rotation.y=R,I}function h(M,C,_,y,R,I,L=!0){_.isMaterial||(r.has(_)||r.set(_,kt(_)),_=r.get(_));let U=c(M,new jt(C,_),y,R,I);return U.castShadow=L&&!_.transparent&&!_.isMeshBasicMaterial,U.receiveShadow=!_.transparent&&!_.isMeshBasicMaterial,U}function u(M,C,_,y,R,I,L,U,B=0,N=!0){let H=B?new kl(R,I,L,1,Math.min(B,R/2,I/2,L/2)):new Gn(R,I,L);return h(M,H,U,C,_,y,N)}function d(M,C,_,y,R,I,L,U=!1){let B=h(M,new ar(R,I),L,C,_,y,!1);return U&&(B.rotation.x=-xr),B}function f(M,C,_,y,R,I,L,U=R,B=32,N=!1){return h(M,new $s(R,U,I,B,1,N),L,C,_,y)}function g(M,C,_,y,R,I,L,U){let B=f(M,C,_,y,R,I,L,R,U);return B.rotation.x=xr,B}function x(M,C,_,y,R,I,L,U=!1){let B=h(M,new Ks(R,I,8,40),L,C,_,y);return U&&(B.rotation.x=xr),B}function m(M,C,_,y,R,I,L,U){let B=h(M,new Js(1,22,14),U,C,_,y);return B.scale.set(R,I,L),B}function p(M,C,_,y,R,I=14){let L=tt(...C),U=tt(..._),B=U.clone().sub(L),N=L.clone().addScaledVector(B,.5),H=f(M,N.x,N.y,N.z,y,B.length(),R,y,I);return H.quaternion.setFromUnitVectors(tt(0,1,0),B.normalize()),H}function A(M,C,_,y,R=28){let I=new Bi(C.map(L=>tt(...L)));return h(M,new Zs(I,R,_,8,!1),y,0,0,0)}function w(M,C,_,y,R,I,L=.75){let U=xt(o,16777215,{transparent:!0,opacity:L,depthWrite:!1}),B=d(M,C,_+.002,y,R,I,U,!0);return B.renderOrder=1,B}function S(M,C,_,y,R,I,L){let U=new es({map:Gh("#fffffffa"),color:I,blending:so,opacity:L,depthWrite:!1,transparent:!0,toneMapped:!1}),B=c(M,new Hs(U),C,_,y);return B.scale.setScalar(R),B.renderOrder=5,B}function T(M,C,_,y,R){M.updateWorldMatrix(!0,!1);let I=new jt(new Gn(...y),new Fi({side:wt}));I.position.set(..._),I.updateMatrix(),I.matrixWorld.multiplyMatrices(M.matrixWorld,I.matrix),I.name=C,i.push(I),R&&t.set(C,tt(...R).applyMatrix4(M.matrixWorld))}function b(){e.updateMatrixWorld(!0);let M=new Map;e.traverse(C=>{if(!C.isMesh)return;let _=C.material.uuid+"/"+C.castShadow;M.has(_)||M.set(_,[]),M.get(_).push(C)});for(let C of M.values()){if(C.length<2)continue;let _=C.map(I=>{let L=I.geometry.index?I.geometry.toNonIndexed():I.geometry;return L.applyMatrix4(I.matrixWorld),L}),y=xf(_);if(!y)continue;let R=C[0];h(e,y,R.material,0,0,0,R.castShadow);for(let I of C)I.removeFromParent();for(let I of _)I.dispose()}}return{scene:n,fixed:e,objects:t,hits:i,palette:a,add:c,group:l,mesh:h,box:u,panel:d,cyl:f,face:g,ring:x,oval:m,rod:p,tube:A,contact:w,glow:S,pick:T,bake:b}}function Af(n){let{scene:e,fixed:t,palette:i,add:r,group:s,box:o,panel:a,cyl:c,face:l,ring:h,tube:u,contact:d,glow:f,pick:g}=n,x=i.black,m=2501933,p=kt(3356210,{metalness:.38,roughness:.42}),A=ot(vf(),16777215,{roughness:.9});o(t,.042,.012,.368,2.45,.024,1.42,1517350,.012),a(t,.042,.025,.368,2.422,1.389,A,!0);let w=s(t,-.065,0,-.345,-.028),S=s(w,0,.906,.05);d(w,0,.026,.1,1.16,.87,.92),d(w,0,.027,.07,.99,.62,.88),o(w,0,.061,.09,.81,.064,.48,p,.031),o(w,0,.099,.084,.74,.015,.404,m,.004),o(w,0,.356,-.053,.15,.552,.136,x,.026),o(w,0,.36,-.003,.096,.51,.068,p,.015),h(w,0,.184,.04,.032,.009,i.brass),o(S,0,0,-.11,1.51,.837,.175,x,.075),o(S,0,0,-.008,1.954,1.224,.114,m,.042),o(S,0,.015,.043,1.891,1.133,.04,x,.02);let T=n.book?.screens??[yo(!1),yo(!0)],b=xt(T[0],15065818);a(S,0,.015,.065,1.827,1.075,b);let M=ot(Si("C O R N E R","#292d2d","#e3e5da"),16777215);a(S,0,-.57,.052,.17,.042,M);let C=xt(null,16760675);l(S,.877,-.57,.052,.009,.009,C);for(let N=.575;N<.8;N+=.05)o(S,N,-.61,.027,.031,.008,.021,x,.003);g(S,"monitor",[0,0,0],[1.95,1.22,.18]);let _=s(S,.709,-.412,.093);_.rotation.z=-.095,_.rotation.x=-.145,o(_,0,0,0,.369,.335,.004,16768626),a(_,0,0,.003,.369,.335,ot(n.book?.note??Sf())),g(_,"note",[0,0,.02],[.396,.355,.09],[.087,.04,.07]);let y=s(t,1.551,0,-.162,.115),R=kt(14472887,{metalness:.12,roughness:.45}),I=8682857;d(y,0,0,0,1.35,1.81,.88),d(y,0,.004,.05,.98,1.56,.96);for(let N of[-.23,.23])for(let H of[-.36,.36])c(y,N,.042,H,.07,.084,x);o(y,0,.763,0,.694,1.386,1.05,10263433,.045),o(y,-.347,.762,-.021,.012,1.26,.935,7237733,.005),o(y,-.357,.766,-.022,.017,1.242,.92,12171426,.008);for(let N=0;N<17;N++)o(y,-.368,.272+N*.035,-.247,.008,.015,.33,x,.004);for(let N of[.19,1.337])for(let H of[-.424,.384])c(y,-.372,N,H,.015,.008,p).rotation.z=xr;o(y,0,.761,.49,.708,1.412,.143,I,.031),o(y,0,.769,.534,.705,1.395,.126,R,.035),o(y,0,1.299,.599,.573,.174,.023,6578516,.01),o(y,0,1.306,.612,.558,.145,.01,12960682,.004),o(y,-.007,1.325,.62,.494,.016,.008,x,.004),o(y,.192,1.27,.621,.073,.023,.013,8486253,.005),l(y,-.209,1.272,.622,.006,.006,x);for(let N=0;N<2;N++){let H=-.19+N*.112;o(y,H,1.116,.6,.073,.037,.016,p,.005),o(y,H,1.115,.61,.062,.021,.008,x),o(y,H,1.113,.614,.05,.006,.005,8230537)}for(let N of[.162,.231])h(y,N,1.116,.604,.019,.005,i.steel),l(y,N,1.116,.602,.016,.007,x);a(y,0,.999,.6,.545,.046,ot(Si("CORNER  \u2022  R03","#494e46","#f1d8a3",750))),o(y,0,.545,.598,.552,.7,.022,9076841,.01),o(y,0,.545,.607,.528,.675,.014,3291956,.005);let L=rt(384,512,(N,H,K)=>{N.fillStyle="#7e7969",N.fillRect(0,0,H,K),N.fillStyle="#161c1a";for(let te=0;te<44;te++)for(let ie=0;ie<30;ie++)N.beginPath(),N.arc(6+ie*13+te%2*6.5,4+te*12,4.6,0,Wt),N.fill()});a(y,0,.545,.617,.508,.656,ot(L));for(let N=0;N<5;N++)o(y,0,.301+.076*N,.625,.53,.009,.013,10130040,.004);l(y,0,.774,.628,.109,.039,p),h(y,0,.774,.655,.081,.012,C),l(y,0,.774,.649,.068,.024,3818555),h(y,0,.77,.665,.032,.0035,C),o(y,0,.807,.668,.017,.037,.004,3554612),o(y,0,.806,.67,.008,.039,.005,C),l(y,.069,.134,.605,.009,.01,xt(null,7853736)),l(y,.115,.134,.605,.009,.01,C);let U=f(e,1.63,.78,.56,.47,15440700,.22),B=r(e,new En(9030634,.48,1.78,2),-.1,.64,.096);return g(y,"tower",[0,.75,.055],[.75,1.48,1.185],[-.127,.971,.667]),u(t,[[-.11,.65,-.511],[-.11,.13,-.635],[.52,.045,-.63],[1.03,.1,-.728],[1.42,.33,-.737]],.017,x),u(t,[[1.36,.56,-.71],[1.04,.25,-.645],[.92,.078,-.556],[.544,.03,-.657],[.255,.03,-.97]],.018,x),u(t,[[-1.54,.177,-.42],[-1.01,.098,-.57],[-.56,.04,-.557],[-.5,.05,-.92]],.016,x),n.book||ev(n),tv(n),N=>{b.map=T[+N],C.color.set(N?10155732:16757853),U.material.color.set(N?6881217:15440700),B.color.set(N?6093260:8040921),B.intensity=N?.46:.255}}function ev(n){let{fixed:e,group:t,box:i,oval:r,panel:s,tube:o,contact:a,pick:c}=n,l=t(e,-.166,.03,.703,-.064);a(l,0,0,.023,1.85,.92,.85),a(l,0,.001,0,1.7,.73,.9),i(l,0,.038,0,1.48,.069,.558,11382687,.027),i(l,0,.074,0,1.42,.02,.505,2370086,.01);let h=[[1,1,1,1,1,1,1,1,1,1,1,1,1,2],[1.5,1,1,1,1,1,1,1,1,1,1,1,1,1.5],[1.75,1,1,1,1,1,1,1,1,1,1,1,2.25],[2.25,1,1,1,1,1,1,1,1,1,1,2.75],[1.25,1.25,1.25,6.25,1.25,1,1,1.75]],u=[["ESC",..."1234567890-=","DEL"],["TAB",..."QWERTYUIOP[]","|"],["CAPS",..."ASDFGHJKL;","'","ENTER"],["SHIFT",..."ZXCVBNM,./","SHIFT"],["CTRL","WIN","ALT","","ALT","\u25C0","\u25BC","\u25B6"]],d=[];h.forEach((x,m)=>{let p=-.6975;x.forEach((A,w)=>{let S=A*.093,T=p+S*.5,b=-.19+m*.095;p+=S;let M=m===0&&!w||m===2&&w===x.length-1?13858886:A>1&&A<5||m===4&&w>4?5471090:14868173;i(l,T,.106,b,S-.009,.051,.083,M,.012),d.push({text:u[m][w],x:T,z:b,accent:M!==14868173})})});let f=rt(1440,530,(x,m,p)=>{x.textAlign="center",x.textBaseline="middle";for(let{text:A,x:w,z:S,accent:T}of d)x.fillStyle=T?"#fff3db":"#2b3937",x.font="bold "+(A.length>1?23:34)+"px monospace",x.fillText(A,m/2+w*1e3,p/2+S*1e3)});s(l,0,.1325,0,1.44,.53,ot(f,16777215,{transparent:!0,depthWrite:!1}),!0),c(l,"monitor",[0,.08,0],[1.51,.16,.59]),o(e,[[-.436,.104,.442],[-.549,.055,.32],[-.494,.046,.14],[-.702,.046,.05],[-.682,.046,-.586]],.011,2106402);let g=t(e,.877,.026,.637,-.116);a(g,0,0,.01,.44,.61,.87),r(g,0,.062,.011,.128,.076,.204,1909024),r(g,0,.078,.021,.129,.077,.202,12239275),i(g,0,.132,-.082,.007,.04,.135,3488050,.003,!1),r(g,0,.158,-.052,.016,.014,.033,3159089),o(e,[[.897,.102,.45],[.9,.061,.33],[.809,.043,.222],[.837,.048,.043],[.994,.046,-.166],[1.05,.052,-.582]],.009,2105886),c(g,"monitor",[0,.07,0],[.27,.17,.414])}function tv(n){let{fixed:e,palette:t,group:i,box:r,cyl:s,face:o,panel:a,ring:c,contact:l,pick:h,rod:u}=n,d=i(e,-1.484,0,-.272,.158);l(d,0,0,0,1.22,.92,.72),r(d,0,.172,0,.799,.313,.513,2572348,.045),r(d,0,.324,-.009,.821,.075,.543,10920076,.03),r(d,0,.375,-.015,.742,.033,.415,3818559,.014);for(let m=0;m<3;m++){let p=(m-1)*.233;s(d,p,.41,-.041,.102,.04,[14982740,6661011,11032124][m]),c(d,p,.431,-.041,.083,.008,14931886,!0),s(d,p,.437,-.041,.038,.025,t.black),s(d,p,.454,-.041,.017,.014,t.steel),a(d,p,.395,.115,.108,.063,ot(Si("ABC"[m],"#343d35","#f5e6c1",188)),!0)}r(d,0,.223,.259,.621,.056,.02,1516317,.009),r(d,0,.198,.295,.591,.014,.088,5200461,.006),n.book?n.book.slot=d:r(d,-.029,.204,.329,.414,.003,.118,15657945).rotation.x=.08,a(d,-.101,.102,.26,.32,.084,ot(Si("R-03","#213530","#e1dbb9")));for(let m of[.196,.27])o(d,m,.104,.261,.025,.018,m>.21?13137225:8497044);h(d,"printer",[0,.222,0],[.88,.46,.61],[.29,.48,.042]);let f=i(e,-1.56,.005,.57,.192);l(f,.07,0,.03,1.19,1.25,.47);let g=i(f,-.15,0,.014,.09);r(g,0,.019,.027,.612,.035,.787,4348498,.014),r(g,0,.049,.026,.584,.028,.759,14207927,.005),a(g,0,.064,.026,.578,.755,ot(wf()),!0);for(let m=0;m<10;m++)c(g,-.283,.05,-.27+.064*m,.033,.006,t.steel);if(n.book){n.book.paper=f;return}let x=i(f,.034,.067,0,-.19);r(x,0,.006,0,.475,.012,.741,16772559,.004),a(x,0,.013,0,.475,.741,ot(Mf()),!0),u(f,[-.477,.064,.389],[-.282,.092,-.22],.018,3105114),u(f,[-.495,.061,.441],[-.473,.064,.38],.009,t.brass),h(x,"sample",[0,.01,0],[.619,.097,.831],[0,.05,.125])}function Vl(n,e,t,i,r,s){let{group:o,mesh:a,cyl:c,ring:l,tube:h,contact:u}=n,d=o(e,t,i,r);d.scale.setScalar(s),u(d,0,0,0,.68,.55),c(d,0,.183,0,.228,.339,12348229,.15),c(d,0,.354,0,.244,.066,13532500),c(d,0,.39,0,.225,.012,3943202),l(d,0,.114,0,.178,.012,14993820,!0);let f=[3040571,4096085,6459714,4883778,9611871,3367244];for(let g=0;g<25;g++){let x=g*2.399,m=.1+De()*.45,p=.47+De()*.27+(.55-m)*.56,A=.21+De()*.24,w=[Math.cos(x)*m,p,Math.sin(x)*m],S=[w[0]*.48,.42+(p-.42)*.68,w[2]*.48];h(d,[[0,.34,0],[S[0]*.4,.52,S[2]*.4],S],.007,6518595,8);let T=o(d,...S);T.rotation.y=-x,T.rotation.z=1.25-m*3+De()*.43;let b=[],M=[],C=[],_=A*(De()*.13+.2);for(let I=0;I<=7;I++){let L=I/7,U=Math.pow(Math.sin(L*Math.PI),.72);if(b.push(L*A,U*.07-L*L*.034,-U*_,L*A,U*.1-L*L*.034,0,L*A,U*.07-L*L*.034,U*_),C.push(L,0,L,.5,L,1),I)for(let B=0;B<2;B++){let N=(I-1)*3+B;M.push(N,N+1,N+3,N+1,N+4,N+3)}}let y=new Ft;y.setAttribute("position",new gt(b,3)),y.setAttribute("uv",new gt(C,2)),y.setIndex(M),y.computeVertexNormals();let R=kt(Mi(f),{side:wt});a(T,y,R,0,0,0)}}function nv(n){let{fixed:e,palette:t,group:i,panel:r,box:s,rod:o,tube:a,add:c,scene:l}=n,h=ot(_o("#9a987a",27));s(e,0,1.15,-1.257,13,8.5,.15,h,0,!1);let u=i(e,-1.129,.424,-1.144),d=3222053;r(u,0,1.578,.016,4.07,3.16,xt(bf(),15005439));for(let S of[0,3.2])s(u,0,S,.04,4.25,.106,.225,t.walnut,.012,!1),s(u,0,S+.016,.16,4.3,.05,.055,d);s(u,0,-.036,.128,4.387,.1,.462,t.oak,.016);for(let S of[-2.064,-.72,.716,2.064])s(u,S,1.6,.048,.093,3.22,.196,t.walnut,.009,!1),s(u,S,1.6,.15,.058,3.22,.04,d);for(let S of[.372,2.585])s(u,0,S,.061,4.07,.054,.119,t.walnut,.009,!1);for(let S=0;S<10;S++){let T=s(u,0,3.1-S*.121,.178,4.131,.035,.163,5653816,.005,!1);T.rotation.x=.37}for(let S of[-1.75,.065,1.764])o(u,[S,2.01,.255],[S,3.178,.255],.007,12951926);a(u,[[-1.65,2.868,.237],[-1.66,1.452,.255],[-1.64,.889,.261],[-1.59,1.572,.231],[-1.58,2.688,.22]],.007,11969929);let f=c(l,new En(10868991,1.15,4.6),-1.342,1.786,-.78);f.decay=2;let g=i(e,1.773,1.92,-1.135);s(g,0,0,0,1.487,1.367,.08,t.walnut,.023),s(g,0,0,.046,1.385,1.266,.026,ot(_o("#936040",108)));for(let S of[-.674,.674])for(let T of[-.606,.606])n.face(g,S,T,.065,.017,.016,t.brass);let x=(S,T,b,M)=>n.oval(g,S,T,b,.029,.029,.034,M),m=i(g,.325,.237,.074);n.book&&(m.position.set(-.373,-.306,.167),m.scale.setScalar(.77)),m.rotation.z=-.07,s(m,0,0,0,.536,.56,.013,15589570),n.book||r(m,0,.232,.01,.536,.1,ot(Si("NOV  \u2022  2023","#97482e","#ffead0")));let p=rt(340,240,(S,T,b)=>{S.fillStyle="#f5ecd0",S.fillRect(0,0,T,b),S.font="bold 25px monospace",S.textAlign="center";for(let M=3;M<33;M++)S.fillStyle=M%7===0?"#ab5344":"#4c4a3a",S.fillText(M-2,29+M%7*47,30+Math.floor(M/7)*44);S.strokeStyle="#9b392c",S.lineWidth=4,S.beginPath(),S.ellipse(29,110,20,17,.13,0,Wt),S.stroke()});n.book?(r(m,0,0,.009,.536,.56,ot(n.book.pin)),n.book.pinboard=m):r(m,0,-.049,.008,.515,.392,ot(p)),n.book?x(-.373,-.127,.196,14854460):x(.331,.468,.118,14854460);let A=(S,T,b,M,C,_)=>{let y=i(g,S,T,b);y.rotation.z=M,s(y,0,0,0,.444,.53,.009,16772555,.002);let R=new eo().load("/photos/"+C+".webp",()=>w());R.colorSpace=Nt,R.repeat.set(1,.755),R.offset.set(0,.116),R.anisotropy=4,r(y,0,.028,.007,.389,.391,ot(R,16777215,{emissiveMap:R,emissive:6902596})),r(y,0,-.213,.007,.282,.055,ot(Si(_,"#fff1d4","#432919"))),x(S,T+.231,b+.037,11485993)},w=()=>l.dispatchEvent({type:"repaint"});A(-.345,.155,.086,.145,"0815-cafe-corner","08 / 15"),A(.044,-.237,.124,-.138,"0828-cat","404"),s(g,-.435,-.36,.072,.284,.232,.014,14991742).rotation.z=-.23,x(-.414,-.294,.105,5400404),n.pick(g,"photos",[-.1,0,.14],[1.28,1.22,.15],[.036,-.219,.201])}function iv(n){let{fixed:e,scene:t,palette:i,group:r,cyl:s,ring:o,face:a,rod:c,oval:l,glow:h,tube:u,contact:d,add:f}=n,g=r(e,-2.11,0,-.246),x=kt(1716270,{metalness:.4,roughness:.37});d(g,0,0,0,.968,.828,.86),s(g,0,.056,0,.269,.108,x,.303),o(g,0,.095,0,.269,.011,i.brass,!0),s(g,0,.143,0,.096,.099,i.enamel,.161);let m=[[0,.16,.001],[-.17,1.06,-.08],[.466,1.617,.208]];for(let[T,b,M]of m)a(g,T,b,M,.077,.15,x),a(g,T,b,M+.082,.042,.031,i.brass);for(let T of[-.039,.039])c(g,[T,.166,0],[-.17+T,1.081,-.085],.02,x),c(g,[-.191,1.066+T,-.08],[.47,1.615+T,.21],.016,x);u(g,[[.013,.219,0],[-.307,.73,-.097],[-.226,1.091,-.095],[.067,1.385,.03],[.4,1.69,.217],[.509,1.56,.24]],.012,2368804);let p=r(g,.516,1.418,.241);p.rotation.z=.33,p.rotation.x=-.292,s(p,0,.155,0,.113,.228,i.enamel,.111),s(p,0,.187,0,.119,.044,i.brass),s(p,0,-.014,0,.133,.311,i.enamel,.344,48,!0).material.side=wt,o(p,0,-.167,0,.34,.012,i.brass,!0);let A=xt(null,16767633,{side:wt});s(p,0,-.03,0,.118,.284,A,.329,48,!0),s(p,0,-.14,0,.305,.013,xt(null,16768915)),l(p,0,-.133,0,.129,.117,.126,xt(null,16776153)),h(p,0,-.236,.082,.97,16755780,.28);let w=f(t,new io(16760167,10.5,5.6,1.18,.79,2),-1.526,1.199,.059);w.target=f(t,new Rt,-.954,.034,.633),w.castShadow=!0,w.shadow.mapSize.set(1024,1024),w.shadow.camera.near=.095,w.shadow.camera.far=5.2,w.shadow.bias=-19e-5,w.shadow.normalBias=.004,w.shadow.radius=3,f(t,new En(16755029,1.15,2.72),-1.46,1.125,.162);let S=f(t,new En(16759416,1.2,4.5),2.12,1.9,1.51);S.decay=1.85}function rv(n){let{fixed:e,palette:t,group:i,cyl:r,ring:s,tube:o,contact:a,pick:c,panel:l}=n,h=i(e,1.678,0,.872,.21);a(h,.084,0,.016,.966,.644,.83),r(h,0,.021,0,.282,.038,7950650),s(h,0,.043,0,.246,.011,11834990,!0);let u=n.book?i(n.scene,1.678,.013,.872,.21):h;n.book&&(n.book.mug=u,l(h,0,.045,0,.408,.408,ot(n.book.coaster,16777215,{transparent:!0}),!0)),r(u,0,.054,0,.148,.039,t.porcelain),r(u,0,.223,0,.199,.308,t.porcelain,.168,48,!0).material.side=wt,s(u,0,.376,0,.197,.011,t.porcelain,!0),s(u,0,.131,0,.176,.011,4485740,!0),s(u,0,.158,0,.179,.005,4485740,!0),o(u,[[.172,.31,0],[.311,.297,0],[.342,.218,0],[.261,.121,0],[.159,.134,0]],.024,t.porcelain),r(u,0,.312,0,.189,.008,kt(3020297,{roughness:.22})),s(u,0,.315,0,.184,.006,7158301,!0),c(u,"cup",[.038,.195,0],[.534,.396,.39],[-.042,.279,.16]);let d=ot(Si("C.","#ffecd3","#34554e",168));l(u,0,.237,.19,.081,.071,d).rotation.x=.085}function sv(n){let{fixed:e,palette:t,group:i,box:r,panel:s,face:o,contact:a,cyl:c}=n;r(e,0,-.084,.04,5.818,.158,2.601,t.oak,.038),s(e,0,0,.04,5.764,2.545,t.desktop,!0);for(let x=1;x<5;x++)r(e,0,1e-4,-1.233+x*.507,5.772,.001,.003,6370849,0,!1);r(e,0,-.126,.046,5.836,.059,2.605,t.walnut,.012),r(e,0,-.269,.779,5.577,.217,.244,t.walnut);for(let x of[-2.231,2.231]){r(e,x,-1.059,.044,1.126,1.851,2.125,t.walnut,.028);for(let m=0;m<3;m++){let p=-.491-m*.603;r(e,x,p,1.111,1.023,.568,.091,t.oak,.018),r(e,x,p+.101,1.189,.372,.043,.122,t.brass,.016)}}r(e,0,-2.06,-.225,12,.1,12,t.walnut,0,!1),r(e,.2,-2.004,1,3.427,.012,2.553,2373427,0,!1),r(e,0,-1.856,-1.125,7,.293,.151,t.walnut,0,!1);let l=i(e,2.581,.003,-.662,-.17);r(l,0,1.574,-.282,1.141,3.156,.086,t.walnut);for(let x of[-.532,.542])r(l,x,1.59,0,.066,3.18,.613,t.oak,.01);for(let x=0;x<4;x++){r(l,0,x*.894+.048,.015,1.04,.083,.65,t.oak,.013);let m=-.49;for(let p=0;p<11;p++){let A=.047+De()*.105,w=.392+De()*.368;if(m+A>.485)break;let S=m+A*.5,T=x*.894+.093,b=i(l,S,T,.03+De()*.062);r(b,0,w*.5,0,A,w,.395,Mi([3429717,11830094,9592906,11049086,3428676,7358531,3884369]),.006),r(b,0,w-.008,0,A*.77,.022,.352,13547925);for(let M of[.061,.079,w-.102])r(b,0,M,.2,A,.007,.005,12095571);p%2===0&&r(b,0,w*.57,.203,A*.41,.115,.004,13418914),m+=A+.006}}let h=i(e,2.437,0,.338,-.135);a(h,0,0,0,1.21,1.07,.68);for(let x=0;x<3;x++){let m=i(h,0,.05+.106*x,0,(De()-.5)*.3),p=[3560532,9655610,11897941][x];r(m,0,0,0,.676,.088,.472,13482392,.009),r(m,0,-.047,0,.695,.016,.485,p,.006),r(m,0,.047,0,.695,.016,.485,p,.006),r(m,0,0,.238,.69,.1,.021,p,.009);for(let A of[-.28,.28])r(m,A,0,.25,.008,.089,.004,t.brass)}Vl(n,e,2.462,.322,.344,.957),Vl(n,e,-2.567,0,-.428,1.37),Vl(n,e,-2.576,.441,-.904,.87);let u=i(e,1.855,2.724,-1.003);r(u,0,0,0,1.84,.082,.486,t.oak,.012),Vl(n,u,-.471,.041,0,.783);let d=i(e,-2.395,0,.551);c(d,0,.211,0,.163,.417,5861477,.136),c(d,0,.425,0,.15,.006,2697502);for(let x=0;x<11;x++){let m=De()*.216-.108,p=De()*.2-.1,A=.564+De()*.209;n.rod(d,[m,.175,p],[m*1.82,A,p*1.75],.018,Mi([2435123,12347191,13802828,4547922,11452854]),8)}a(d,0,0,0,.571,.431,.8);let f=i(e,-1.448,.45,-.922,.06);for(let x=0;x<3;x++){let m=i(f,0,.032+x*.076,0,De()*.086);r(m,0,0,0,.952,.073,.352,Mi([6703164,6980445,11305058])),r(m,0,0,.182,.9,.054,.015,14338473)}let g=i(e,-1.263,.043,-.754);r(g,0,.24,0,.46,.412,.12,t.walnut,.023),o(g,0,.278,.093,.119,.053,t.brass)}function Ef(n){nv(n),sv(n),rv(n),iv(n)}function _r(n,e,t,i,r,s,o=2.6){if(e?.length){n.save(),n.translate(t,i),n.scale(r/100,r/100),n.strokeStyle=n.fillStyle=s,n.lineJoin=n.lineCap="round",n.lineWidth=o,n.beginPath(),e.forEach(([a,c],l)=>l?n.lineTo(a,c):n.moveTo(a,c)),n.stroke();for(let[a,c]of e)n.beginPath(),n.arc(a,c,o*.76,0,Math.PI*2),n.fill();n.restore()}}function Tf(n,e,t){let i=n.canvas.width,r=n.canvas.height;n.fillStyle="#102726",n.fillRect(0,0,i,r),n.font="bold 27px monospace",n.textAlign="left",n.fillStyle="#a3dabd",n.fillText("R\u201303   /   "+t,54,62),n.strokeStyle="#28514a",n.lineWidth=2,n.strokeRect(53,96,460,460),n.fillStyle="#3a6156";for(let s=0;s<11;s++)for(let o=0;o<11;o++)n.fillRect(71+42*s,115+42*o,3,3);_r(n,e,72,116,420,"#ffd590",1.46),e.length||(n.fillStyle="#e5c88d",n.font="bold 34px monospace",n.fillText("queue.jwe",187,335)),n.fillStyle="#d2e5c7",n.font="23px monospace",n.fillText("JWE   dir / A256GCM",584,150),n.fillText("HKDF  SHA-256",584,198),n.fillStyle="#90c5b7",n.fillText("SALT  16 bytes",584,262),n.fillText("KEY   32 bytes",584,303),n.fillStyle="#f3d489",n.fillText("PEN",584,405),n.font="bold 48px monospace",n.fillText(String(e.length).padStart(2,"0"),584,469),n.fillStyle="#1422212e";for(let s=0;s<r;s+=4)n.fillRect(0,s,i,1)}var Rn=[{id:"printer",letter:"A",title:"\u51FA\u7D19\u53E3",ink:"#237669",quote:"\u4F60\u660E\u660E\u4F4F\u53CD\u65B9\u5411",who:"\u5C0F\u82B8"},{id:"cup",letter:"B",title:"\u676F\u588A",ink:"#a04b32",quote:"\u7B2C\u4E00\u500B\u9031\u4E09 \u2705",who:"\u5C0F\u82B8"},{id:"photos",letter:"C",title:"\u4F48\u544A\u6B04",ink:"#584982",quote:"\u4F60\u660E\u660E\u6709\u6253\u547C \u{1F602}",who:"\u5C0F\u82B8"}],vo=["\u4E09\u5F35\u7968\u6839","\u53C8\u5FD8\u4E86\u5BEB\u65E5\u671F\u3002","\u5979\u90A3\u5E7E\u53E5\u8A71\uFF0C","\u6211\u5012\u662F\u8A18\u5F97\u3002"],ov='Georgia, "Corner Serif", "Noto Serif CJK TC", serif';function at(n,e,t,i,r,s,o=ov){n.font="600 "+r+"px "+o,n.fillStyle=s,n.textAlign="center",n.fillText(e,t,i)}function Hh(n,e=!1){return rt(512,512,(t,i,r)=>{t.fillStyle="#f4e5c4",e?(t.beginPath(),t.arc(256,256,256,0,2*Math.PI),t.fill(),t.clip()):t.fillRect(0,0,i,r),t.fillStyle=n.ink,t.fillRect(0,0,i,88),at(t,"C O R N E R    /    R \u2013 03",256,62,25,"#fff1d2"),at(t,n.letter,256,242,142,n.ink),at(t,n.quote.replace(" \u2705",""),256,316,41,"#382b25"),t.fillStyle=n.ink;for(let s=0;s<24;s++)t.fillRect(65+16*s,365,9,3);at(t,"M M   /   D D",256,432,30,n.ink)})}function Cf(){return{screens:[yo(!1),rt(1024,600,(n,e,t)=>{n.fillStyle="#102c2c",n.fillRect(0,0,e,t),at(n,"C O R N E R    /    R \u2013 0 3",312,102,30,"#92e2bc","monospace"),at(n,"A        B        C",506,290,62,"#fff2c8","monospace"),at(n,"MMDD       MMDD       MMDD",506,362,40,"#99d3c8","monospace"),at(n,"print  _",186,502,38,"#ecb86a","monospace"),n.fillStyle="#04132634";for(let i=0;i<t;i+=4)n.fillRect(0,i,e,1)})],note:rt(472,428,(n,e,t)=>{n.fillStyle="#f9d576",n.fillRect(0,0,e,t),at(n,vo[0],236,90,55,"#694119"),n.fillStyle="#bf643a",n.fillRect(50,119,370,5);for(let[i,r]of vo.slice(1).entries())at(n,r,236,200+83*i,49,"#423328")}),pin:Hh(Rn[2]),coaster:Hh(Rn[1],!0)}}function Rf(n){let{book:e,box:t,group:i,scene:r,fixed:s,panel:o,pick:a,contact:c,face:l,glow:h,palette:u}=n,d=i(e.paper,-.1,.085,.034,.11);c(d,0,-.022,0,.75,1,.82),t(d,0,.01,0,.365,.049,.716,12486233,.023),t(d,0,.021,0,.36,.042,.71,727067,.021);let f=rt(400,800,(I,L,U)=>{let B=I.createLinearGradient(0,0,0,U);B.addColorStop(0,"#294757"),B.addColorStop(1,"#b65335"),I.fillStyle=B,I.fillRect(0,0,L,U),at(I,"19:51",200,196,112,"#ffe9bf"),at(I,"9 \u6708 25 \u65E5\u3000\u661F\u671F\u4E00",200,250,28,"#f5e2c9"),I.fillStyle="#fff9e7ee",I.beginPath(),I.roundRect(15,328,370,154,16),I.fill(),at(I,"\u5C0F\u82B8",84,385,38,"#2b4849"),at(I,"\u597D \u8F9B\u82E6\u4E86 \u2764\uFE0F",156,446,34,"#2a2821"),I.fillStyle="#fff3d7",I.fillRect(124,768,152,7)});o(d,0,.043,0,.332,.666,xt(f),!0),t(d,0,.044,-.307,.094,.003,.022,u.black,.001),a(d,"phone",[0,.044,0],[.46,.126,.776],[0,.068,.095]);let g=e.pinboard;a(g,"photos",[0,0,0],[.54,.58,.08],[0,0,.02]);let x=e.slot,m=i(x,-.042,.209,.351);m.rotation.x=.62,t(m,0,0,.051,.289,.003,.275,15721673),o(m,0,.002,.05,.285,.27,ot(Hh(Rn[0])),!0),a(x,"printer",[-.02,.156,.421],[.4,.19,.281],[.185,.415,.112]);let p=i(r,-1.484,0,-.272,.158),A=i(p,0,.23,.272);A.rotation.x=.123;let w=rt(640,420,(I,L,U)=>{I.fillStyle="#fff6de",I.fillRect(0,0,L,U),I.strokeStyle="#645333",I.lineWidth=2,I.strokeRect(10,10,L-20,U-20);for(let B=0;B<4;B++){let N=B%2?445:195,H=B>1?303:117;I.beginPath(),I.arc(N,H,72,0,2*Math.PI),I.stroke(),at(I,"ABC\u2605"[B],N,H+23,63,"#965130")}});o(A,0,0,.21,.555,.42,xt(w,16772525,{transparent:!0,opacity:.88,side:wt}),!0);let S=h(x,.22,.22,.35,.28,16761438,.36),T=i(s,.935,0,.477,-.19);t(T,0,.1,0,.15,.033,.43,kt(2311232),.006),t(T,0,.12,0,.118,.006,.366,16046228);for(let I=0;I<3;I++){let L=i(T,0,.124,-.106+I*.104);L.rotation.x=-xr,l(L,0,0,0,.032,.007,[3765870,13395518,9268124][I])}a(T,"book",[0,.12,0],[.17,.12,.46]);let b=e.screens[1],M=b.image.getContext("2d").getImageData(0,0,1024,600),C=w.image.getContext("2d"),_=C.getImageData(0,0,640,420),y="";return{sheet:A,beam:S,refresh:I=>{let L=["bench","press"].includes(I.view)||I.printed,U=I.ink||[],B=I.printed?"PRINTED":I.view==="press"?"SPOOL":"PLOT",N=L?B+JSON.stringify(U):"";if(N===y)return;y=N;let H=b.image.getContext("2d");L?Tf(H,U,B):H.putImageData(M,0,0),b.needsUpdate=!0,C.putImageData(_,0,0),I.printed&&_r(C,U,251,141,138,"#ad3927",4.3),w.needsUpdate=!0}}}var on=["\u5496\u5561\u5EF3","\u5BBF\u820D","\u8D85\u5546","\u516C\u53F8","\u6377\u904B\u7AD9","\u96FB\u5F71\u9662","\u98F2\u6599\u5E97","\u5B78\u6821\u9580\u53E3","\u963F\u54F2\u5BB6"],Gl=.508,Ao=.346,_n=(n,e=0)=>tt(((n-1)%3-1)*Gl,e,(Math.floor((n-1)/3)-1)*Ao),Hl=["A","B","C","\u2605"],qi=13193521,en=1732711,In=2701891,bo=16771251,Pn=16774360,Mo=14062393,So=7252912,wo=8664619,Wh=xt(null,16768131),If=kt(3164502,{roughness:.24}),Pf=(n,e="#214449",t="#fff2c5")=>xt(rt(384,112,(i,r,s)=>{i.fillStyle=e,i.fillRect(0,0,r,s),at(i,n,192,84,74,t)}));function av(n,e){let{group:t,box:i,panel:r,face:s,ring:o,cyl:a,oval:c,rod:l,fixed:h}=n,u=t(h,_n(e).x,.012,0);function d(b,M,C,_,y,R,I,L=0){return i(u,b,M,C,_,y,R,I,L)}function f(b,M,C,_,y,R){d(b,M,C,_,.019,y,R,.003),d(b,M+.01,C,_-.024,.011,y-.024,bo)}function g(b,M,C,_=.026,y=.026,R=!1){d(b,M,C,_,y,.006,R?Wh:If),d(b,M-y*.5,C,_+.003,.004,.009,Pn)}function x(b,M,C){d(b,.036,M,.045,.073,.008,C),g(b,.048,M+.004,.031,.033,!0),s(u,b+.013,.024,M+.006,.003,.003,Mo,7)}function m(b,M,C,_,y,R){for(let I=0;I<9;I++){let L=I%2?y:R,U=b+(I-4)*_/9;d(U,M,C,_/9,.007,.058,L).rotation.x=.43,d(U,M-.021,C+.026,_/9,.019,.005,L,.002)}}function p(b,M,C,_){a(u,b,C*.33,M,.006,C*.65,wo,.009,7),a(u,b,C*.7,M,.005,C*.92,_,C*.31,7),a(u,b,C*.93,M,.001,C*.63,_,C*.25,7)}function A(b,M,C,_,y){d(0,b,M,C,_,.004,y)}function w(b,M,C,_,y,R,I){r(u,0,b,M,C,_,Pf(y,R,I))}function S(b,M){a(u,b,.052,M,.005,.104,In,.007,8),a(u,b,.105,M,.011,.026,Wh,.009,8),a(u,b,.122,M,.004,.013,en,.018,8)}switch(d(0,0,0,.413,.011,.236,[11646852,10860192,14340507][e%3],.005),d(0,.005,.09,.379,.005,.035,bo),e){case 1:{d(0,.065,-.025,.237,.13,.132,14587997),f(0,.135,-.025,.255,.155,wo),x(-.064,.042,en),g(.04,.055,.042,.1,.067,!0),d(.04,.05,.048,.005,.072,.005,en),m(0,.102,.065,.24,qi,Pn),a(u,0,.174,-.025,.046,.056,Pn,.031,20),a(u,0,.202,-.025,.039,.004,5518632,.039,20),o(u,.043,.178,-.025,.019,.006,Pn),p(-.158,.006,.145,en),S(.128,.055);break}case 2:{d(0,.093,-.015,.243,.18,.132,13075816),f(0,.186,-.015,.258,.15,In);for(let b=0;b<5;b++)for(let M=0;M<3;M++)g((b-2)*.045,.038+M*.052,.053,.025,.034,(b+2*M)%3===0);for(let b=0;b<2;b++)d(0,.06+.05*b,.058,.257,.009,.019,Pn);x(-.01,.064,en),a(u,.059,.225,-.024,.027,.054,So,.027,16),a(u,.059,.256,-.024,.002,.017,In,.032,16),p(.151,.012,.14,6723427),p(-.149,-.034,.086,5997163);break}case 3:{d(-.018,.064,-.017,.249,.125,.138,Pn);for(let b=0;b<5;b++)g(-.108+b*.045,.046,.054,.041,.074,b===1||b===3);A(.112,.06,.3,.043,en),A(.099,.065,.3,.01,qi),d(0,.137,-.016,.296,.014,.175,en),w(.114,.069,.127,.032,"2 4 H","#227a6b"),p(-.166,.029,.108,7770445),S(.152,.036);break}case 4:{d(-.043,.113,-.017,.143,.221,.143,4482938),d(.069,.063,-.014,.083,.125,.147,So),f(-.043,.225,-.017,.154,.158,In);for(let b=0;b<3;b++)for(let M=0;M<5;M++)g(-.086+b*.041,.029+M*.041,.055,.026,.023,(b+M)%3===1);for(let b=0;b<5;b++)d(-.043,.046+b*.041,-.017,.147,.004,.146,So);for(let b=0;b<2;b++)g(.065,.046+b*.051,.062,.051,.032,!0);a(u,-.065,.253,-.034,.003,.059,In,.004,7),p(.145,.033,.131,en),S(-.149,.054);break}case 5:{d(0,.023,-.025,.251,.038,.157,13744263);for(let b=0;b<4;b++)d(0,.032-b*.008,.042+b*.012,.171,.012,.036,In);for(let b of[-.11,.11])for(let M of[-.075,.044])d(b,.077,M,.014,.132,.016,So);d(0,.138,-.018,.297,.024,.183,en,.011);for(let b=0;b<5;b++)d(0,.148,-.078+b*.029,.272,.008,.009,So);w(.124,.079,.16,.044,"M  2","#126362"),S(.154,.046),p(-.163,.012,.116,6788465);break}case 6:{d(0,.085,-.021,.237,.169,.127,wo);for(let b of[-.106,.106])d(b,.098,.049,.015,.199,.024,Mo);for(let b of[-.064,0,.064])x(b,.055,qi);d(0,.119,.062,.247,.065,.077,qi,.005),w(.118,.103,.202,.049,"CINE","#ffe5ad","#802e23");for(let b=0;b<11;b++)for(let M of[.092,.146])s(u,(b-5)*.022,M,.103,.004,.002,Wh,8);for(let b of[-.038,.038]){s(u,b,.192,.013,.036,.025,In,16);for(let M=0;M<5;M++)s(u,b+.021*Math.cos(M*Wt/5),.192+.021*Math.sin(M*Wt/5),.027,.008,.005,bo,8)}p(-.16,.004,.126,en),S(.139,.057);break}case 7:{d(0,.057,-.013,.183,.112,.133,5809299),g(0,.057,.055,.14,.052,!0),d(0,.031,.067,.18,.01,.031,bo),m(0,.102,.072,.214,en,Pn),a(u,0,.159,0,.042,.086,Mo,.03,16),a(u,0,.201,0,.046,.013,Pn,.046,16),l(u,[.011,.184,0],[.038,.246,0],.005,qi,8);for(let b=0;b<4;b++)c(u,-.024+b*.016,.13,.029,.006,.006,.005,In);p(.15,-.011,.144,6130019),S(-.142,.056);break}case 8:{for(let b of[-.114,.114]){d(b,.066,.013,.036,.134,.074,qi),d(b,.137,.013,.048,.012,.085,Pn),d(b,.077,.051,.014,.066,.005,Mo),d(b,.089,-.072,.09,.182,.059,14262385);for(let M=0;M<3;M++)g(b,.045+M*.051,-.04,.055,.021,M===2)}d(0,.146,0,.29,.041,.071,bo),d(0,.168,0,.297,.011,.084,In),w(.146,.037,.113,.033,"\u5927 \u5B78","#f4dbac","#2c554c"),s(u,0,.2,-.016,.038,.038,en,22),s(u,0,.2,.004,.03,.007,Pn,22),l(u,[0,.201,.01],[0,.224,.01],.0025,In,6),l(u,[0,.201,.01],[.017,.192,.01],.0025,In,6),p(-.17,.039,.151,en);break}case 9:{d(-.017,.077,-.022,.222,.152,.148,15250035),x(-.079,.056,en);for(let b of[-.103,.058])d(.028,.077,b,.102,.076,.009,wo),d(.028,.076,b+(b>0?.007:-.007),.087,.063,.004,If);for(let b of[-1,1])d(-.018+b*.065,.176,-.023,.158,.021,.186,qi).rotation.z=-b*.443;d(-.082,.198,-.048,.032,.091,.03,wo),p(.12,-.024,.143,5865046),S(-.151,.054);break}}if(e===5)T("M 2",-.081,.109,0,.12);else if(e===8){for(let b of[-.114,.114])for(let M=0;M<3;M++)g(b,.037+.052*M,-.104,.048,.022,M===0);T("\u6821 \u9580",-.043,.145,0,.115)}else if(e===9)d(-.077,.062,-.103,.05,.102,.012,en),g(-.077,.084,-.112,.036,.032,!0),d(-.077,.016,-.122,.061,.012,.032,Pn),d(-.025,.153,-.112,.205,.009,.023,Pn);else{let[b,M,C,_,y]={1:[-.096,0,.19,1,3],2:[-.089,0,.213,3,5],3:[-.09,-.018,.213,1,5],4:[-.096,-.043,.121,5,3],6:[-.091,0,.202,1,4],7:[-.087,0,.149,1,3]}[e];for(let R=0;R<_;R++)for(let I=0;I<y;I++)g(M+(I-(y-1)/2)*C/y,.032+(e===4?.039:.053)*R,b,C/y*.63,_>1?.024:.045,(I+2*R+e)%3!==1);if(e===4){for(let R=0;R<2;R++)g(.068,.04+R*.05,-.091,.043,.028,R===0);d(.07,.127,-.017,.1,.006,.155,In)}else if(e!==2){let R={1:"CAFE",3:"24 H",6:"CINE",7:"TEA"}[e];T(R,b-.008,e===6?.117:.087,M,e===6?.196:.116),d(M,.065,b-.01,C+.014,.008,.04,e===6?Mo:qi)}}function T(b,M,C,_,y){let R=r(u,_,C,M,y,.034,Pf(b,e===6?"#ffde8a":"#244953",e===6?"#6c2918":"#fff0ca"));R.rotation.y=Math.PI}}function Lf(n){let e=[];for(let t=0;t<3;t++){let i=new pn,r=zl(i);for(let o=1;o<=3;o++)av(r,o+3*t);r.bake();let s=new pn;n.add(s),s.position.set(0,0,(t-1)*Ao+.082),i.position.z=-.082,s.add(i),e.push(s)}return e}function lv(){return rt(1400,1e3,(n,e,t)=>{n.fillStyle="#185454",n.fillRect(0,0,e,t),n.strokeStyle="#e7bd76",n.lineWidth=4;for(let i of[39,55])n.strokeRect(i,i,e-i*2,t-i*2);n.fillStyle="#ffffff09";for(let i=0;i<e;i+=8)n.fillRect(i,0,2,t);at(n,"C   O   R   N   E   R",700,224,48,"#ffd796"),n.lineWidth=4,n.beginPath(),n.arc(700,500,258,0,Wt),n.stroke();for(let i=0;i<12;i++)n.save(),n.translate(700,500),n.rotate(Wt*i/12),n.fillStyle="#edca8b",n.fillRect(-3,-238,6,18),n.restore();at(n,"19:51",700,539,146,"#ffdf9f"),at(n,"\u4E5D \u6708 \u4E8C \u5341 \u4E94 \u65E5",700,884,56,"#ffd796");for(let i of[-1,1])for(let r=0;r<4;r++){let s=i===1?976:120,o=s+r*78,a=530-(r+i+2)*87%180;n.strokeRect(o,a,70,693-a),n.fillStyle="#d4ad67";for(let c=0;c<4;c++)for(let l=0;l<2;l++)(c+r*2+l)%4!==1&&n.fillRect(o+13+l*28,a+21+c*33,14,20)}})}function cv(){return rt(1536,1100,(n,e,t)=>{n.fillStyle="#e9ca92",n.fillRect(0,0,e,t),n.strokeStyle="#986946",n.lineWidth=3,n.strokeRect(14,14,e-28,t-28);for(let i=0;i<4;i++){n.fillStyle="#bf9967";let r=e/2+(i-1.5)*490,s=t/2+(i-1.5)*339;n.fillRect(r-21,17,42,t-34),n.fillRect(17,s-21,e-34,42),n.strokeStyle="#fff1cc",n.setLineDash([20,12]),n.lineWidth=3,n.beginPath(),n.moveTo(r,20),n.lineTo(r,t-20),n.stroke(),n.beginPath(),n.moveTo(20,s),n.lineTo(e-20,s),n.stroke()}n.setLineDash([]);for(let i=1;i<=9;i++){let r=_n(i),s=e/2+r.x*963,o=t/2+r.z*975;n.strokeStyle="#9c7950",n.lineWidth=2,n.strokeRect(s-208,o-122,416,245);for(let a=0;a<5;a++)n.fillStyle="#f8eac9",n.fillRect(s-147+a*12,o+153,8,32)}n.fillStyle="#8756341e";for(let i=0;i<t;i+=7)n.fillRect(0,i,e,1)})}function Df(n,e,t){let{group:i,box:r,panel:s,cyl:o}=n,a=i(e,0,.02,0),c=t?"#b64932":"#134a53",l="#fff1c6",h="#f9b96d",u="#30292a",d=rt(240,400,g=>{function x(p,A,w,S){g.fillStyle=S,g.beginPath(),g.arc(p,A,w,0,Wt),g.fill()}function m(p,A,w,S,T,b){g.fillStyle=b,g.beginPath(),g.roundRect(p,A,w,S,T),g.fill()}if(x(120,109,102,l),m(43,151,154,229,47,l),m(50,326,142,61,16,l),m(75,273,37,97,8,u),m(126,273,37,97,8,u),m(55,181,130,106,37,c),t&&m(39,63,162,149,64,u),x(120,111,88,u),x(120,120,67,h),x(83,69,35,u),x(152,56,47,u),x(120,54,40,u),x(96,126,6,u),x(146,126,6,u),!t){g.lineWidth=4,g.strokeStyle=u;for(let p of[94,147])g.beginPath(),g.arc(p,127,21,0,Wt),g.stroke();g.fillStyle=u,g.fillRect(115,124,11,4)}m(104,210,55,66,6,u),m(109,216,45,47,4,"#87ded2"),x(100,254,17,h),x(158,254,17,h),t&&x(178,64,13,"#ffba3c")}),f=s(a,0,.102,0,.116,.192,xt(d,16777215,{side:wt,alphaTest:.42}));return f.castShadow=!0,o(a,0,.006,0,.053,.011,t?13131578:1923420,.055,24),r(a,0,.016,0,.061,.012,.017,13147472,.002),a}function hv(n,e){let{group:t,panel:i}=n,r=t(e,0,.012,0),s=rt(1040,1040,(u,d,f)=>{u.fillStyle="#fff6baae",u.beginPath(),u.roundRect(8,8,d-16,f-16,72);for(let g=0;g<4;g++)u.moveTo(g%2*520+494,Math.floor(g/2)*520+260),u.ellipse(g%2*520+260,Math.floor(g/2)*520+260,234,234,0,0,Wt);u.fill("evenodd"),u.strokeStyle="#773e1e",u.lineWidth=5,u.stroke(),u.strokeStyle="#ffeabc",u.lineWidth=5,u.setLineDash([20,14]),u.strokeRect(30,30,d-60,f-60)});i(r,0,0,0,Gl*2,Ao*2,xt(s,16777215,{side:wt,transparent:!0,depthWrite:!1}),!0);let o=Hl.map((u,d)=>{let f=rt(512,512,(x,m,p)=>{let A=["#146959","#bd4c27","#694684","#9b3c1e"][d];x.beginPath(),x.arc(m/2,p/2,236,0,Wt),x.strokeStyle=A,x.lineWidth=15,x.stroke(),x.beginPath(),x.arc(m/2,424,70,0,Wt),x.fillStyle=A,x.fill(),x.lineWidth=6,x.strokeStyle="#ffe8a7",x.stroke(),at(x,u,256,456,87,"#fff3dc")}),g=i(r,0,.002,0,Gl,Ao,xt(f,16777215,{side:wt,transparent:!0,depthWrite:!1}),!0);return g.renderOrder=2,g}),a=rt(196,196,()=>{}),c=i(r,0,.008,0,.181,.17,xt(a,16777215,{side:wt,transparent:!0,depthWrite:!1}),!0);c.renderOrder=3;let l="";function h(u){if(!u?.length||l===String(u))return;l=String(u);let d=a.image.getContext("2d");d.clearRect(0,0,196,196),d.fillStyle="#fff1c9",d.beginPath(),d.arc(98,98,94,0,Wt),d.fill(),_r(d,u,11,11,174,"#a74730",5.6),a.needsUpdate=!0}return{film:r,marks:o,imprint:h}}function uv(n,e){let t=n.group(e,0,0,0);return n.oval(t,0,.035,0,.023,.023,.023,xt(null,16773076)),n.ring(t,0,.02,0,.052,.006,xt(null,16292416),!0),n.glow(t,0,.036,0,.206,16755785,.84),t}function Uf(n){let{group:e,box:t,panel:i,scene:r,contact:s,pick:o}=n,a=e(r,-.045,.04,.633),c=e(a,0,0,0);s(c,0,-.014,0,2.32,1.617,.96),t(c,0,.009,0,1.671,.023,1.171,1524029,.012),t(c,0,.043,0,1.632,.061,1.13,ot(_o("#edddbc")),.006);for(let L=0;L<5;L++)t(c,0,.024+L*.01,.567,1.6,.002,.001,11437914);i(c,0,.075,0,1.594,1.13,ot(cv()),!0),o(c,"book",[0,.08,0],[1.638,.144,1.15],[0,.113,.064]);let l=e(a,0,.076,0),h=e(l,0,.013,-.571);t(h,0,0,.574,1.664,.023,1.157,1460293,.011),i(h,0,.0122,.574,1.61,1.135,ot(lv()),!0);let u=Lf(l),d=Df(n,l,!1),f=Df(n,l,!0),{film:g,marks:x,imprint:m}=hv(n,l),p=uv(n,l),A=i(l,0,.028,0,.157,.115,xt(rt(200,200,L=>{L.strokeStyle="#ffe6a1",L.setLineDash([20,9]),L.lineWidth=6,L.beginPath(),L.ellipse(100,100,89,86,.15,0,Wt),L.stroke()}),16777215,{transparent:!0}),!0),w=e(l,_n(9).x+.028,.1,_n(9).z);for(let L of[1,-1]){let U=e(w,0,0,L>0?.071:-.116,L>0?0:Math.PI),B=7615776,N=xt(null,16769953),H=7880994;t(U,0,0,0,.108,.081,.005,B),i(U,0,0,.0027,.101,.074,N);for(let te of[-.051,.051])t(U,te,0,.012,.005,.078,.024,B),t(U,te,.011,.025,.004,.053,.006,13870437);for(let te of[-.039,.04])t(U,0,te,.013,.111,.005,.03,B);t(U,0,-.026,.013,.104,.004,.025,H),t(U,0,-.013,.009,.005,.022,.003,2564897),t(U,0,.001,.011,.039,.028,.003,2435113),i(U,0,.001,.0127,.035,.024,xt(n.book.screens[0])),t(U,0,-.023,.019,.031,.003,.01,3551531),t(U,.032,-.005,.012,.016,.038,.013,15191202),t(U,.032,-.011,.019,.013,.021,.002,4864810),n.face(U,.032,-.005,.02,.0021,.001,N,10);let K=1659986;n.cyl(U,-.037,-.023,.014,.008,.002,K,.008,12),n.rod(U,[-.037,-.023,.013],[-.043,.001,.013],.0012,K,6),n.rod(U,[-.043,.001,.013],[-.03,.02,.013],.0012,K,6),n.cyl(U,-.03,.012,.013,.003,.009,K,.011,12).rotation.z=.21,n.oval(U,-.029,.008,.013,.005,.005,.005,xt(null,16774605)),n.cyl(U,.022,-.018,.022,.004,.009,16446165,.003,12),n.cyl(U,.022,-.019,.022,.0041,.0017,K,.004,12)}let S=n.glow(w,0,.002,.104,.202,16759628,.21),T=n.glow(w,0,.002,-.15,.201,16759628,.3),b=e(l,0,.016,.538),M=ot(rt(640,128,(L,U,B)=>{L.fillStyle="#ad4029",L.fillRect(0,0,U,B),at(L,"\u25C0\u3000 0 9  /  1 8\u3000 \u25B6",320,86,56,"#fff1c1")}));i(b,0,0,0,.52,.077,M,!0);let C=e(l,0,.016,-.54,Math.PI);i(C,0,0,0,.52,.077,ot(rt(640,128,(L,U,B)=>{L.fillStyle="#ad4029",L.fillRect(0,0,U,B),at(L,"\u25C0\u3000 0 9  /  2 5\u3000 \u25B6",320,86,56,"#fff1c1")})),!0);let _=[];for(let L=0;L<13;L++)_.push(n.cyl(l,0,.025,0,.01,.006,xt(null,16758099),.01,10));let y=new Bi([tt(.152,.024,.39),tt(.248,.024,.341),tt(.252,.024,.176),tt(.25,.024,-.172),tt(.243,.024,-.293),tt(.143,.024,-.299)]),R=L=>_n(L,.023).add(tt(.151,0,.068));function I(L,U){let{step:B,walk:N,opposite:H,pawn:K,guess:te,pins:ie,stamped:fe}=L,{open:Ge,flip:pe,shift:Pe,land:Ee,travel:$,turn:Y}=U;a.rotation.y=-Math.PI*Y,a.position.y=.04+.17*Math.sin(Y*Math.PI),h.rotation.x=Ge*3.07,h.visible=Ge<.67,h.position.y=.013+.105*Math.sin(Ge*Math.PI);let se=B==="reverse"||B==="end";u.forEach((Ye,Ie)=>{let He=se&&Ie<2?1-ii.smoothstep(H,.18+Ie*.15,.58+Ie*.2):1,$e=ii.clamp((Ge-.13-Ie*.084)*1.6,0,1)*He;Ye.visible=$e>.025,Ye.rotation.x=-1.37*(1-$e),Ye.scale.y=.15+.85*$e});let be=B==="pull",re=Ge>.78;d.visible=!!K&&re&&!be&&(!se||H>.35),d.position.copy(R(K||1)),d.position.y+=Ee*.145,se?(d.position.z-=.161*Y,d.position.x+=.048*Y,d.scale.setScalar(ii.smoothstep(H,.35,.67))):d.scale.setScalar(1),d.rotation.y=Y*Math.PI-.105,A.visible=re&&!!te&&te!==K&&!be,A.position.copy(R(te||1)),A.position.y=.031,g.visible=re&&B==="align",g.visible&&m(L.ink);let Ue=_n(ie[0]).lerp(_n(ie[3]),.5);g.position.copy(Ue),g.position.y=.023+.307*Pe,g.rotation.z=pe,g.rotation.y=$,x.forEach((Ye,Ie)=>{Ye.position.copy(_n(ie[Ie]).sub(Ue)),Ye.position.y=.003}),w.visible=fe&&(!se||H>.35)&&!be,S.material.opacity=se?.12:.22,T.material.opacity=.2,b.visible=re&&be,b.position.x=-.46+N*.92,C.visible=re&&se,C.position.x=.46-H*.92,f.visible=re&&be,f.position.copy(y.getPointAt(N)),f.rotation.y=-.404+.64*N,p.visible=re&&(be||se&&H>.33),p.position.copy(be?f.position:d.position),p.position.y=be?.235:.241,p.scale.setScalar(be?1:ii.smoothstep(H,.33,.64)),_.forEach((Ye,Ie)=>{Ye.visible=re&&be&&Ie/13<N,Ye.position.copy(y.getPointAt(Ie/13))})}return{surface:l,room:w,update:I}}var Nf={desk:{w:1440,h:900,points:{tower:[1203,404],book:[718,669],phone:[218,686],cup:[1295,677],photos:[1052,125],note:[912,455],printer:[378,487]}},square:{w:1040,h:1040,points:{tower:[883,497],book:[518,697],phone:[141,710],cup:[954,703],photos:[769,289],note:[665,536],printer:[262,560]}},portrait:{w:748,h:1496,points:{tower:[635,772],book:[373,918],phone:[100,925],cup:[680,916],photos:[572,611],note:[487,805],printer:[173,824]}},town:{w:1040,h:820,points:{"1":[277,326],"2":[520,326],"3":[763,326],"4":[257,471],"5":[520,471],"6":[783,471],"7":[232,644],"8":[520,644],"9":[808,644],lit:[841,531],point:[953,453]}},window:{w:1040,h:820,points:{"1":[277,326],"2":[520,326],"3":[763,326],"4":[257,471],"5":[520,471],"6":[783,471],"7":[232,644],"8":[520,644],"9":[808,644],lit:[841,531],point:[953,453]}},draft:{w:1040,h:820,points:{}},back:{w:1040,h:820,points:{"1":[795,510],"2":[520,510],"3":[245,510],"4":[766,376],"5":[520,376],"6":[274,376],"7":[743,267],"8":[520,267],"9":[297,267],lit:[260,231],point:[155,220]}},close:{w:1040,h:820,points:{"1":[4076,1629],"2":[2352,1629],"3":[629,1629],"4":[2334,767],"5":[1455,767],"6":[575,767],"7":[1738,472],"8":[1147,472],"9":[557,472],lit:[526,305],point:[223,195]}},cup:{w:1040,h:820,points:{}},lift:{w:1040,h:820,points:{}},photos:{w:1040,h:820,points:{}},printer:{w:1040,h:820,points:{}},sheet:{w:1040,h:820,points:{}},note:{w:1040,h:820,points:{}},phone:{w:1040,h:820,points:{}},console:{w:1040,h:820,points:{}}};function fv(n,e){switch(n.view){case"desk":return e>1.23?"desk":e>.69?"square":"portrait";case"thread":return"phone";case"press":case"bench":return"console";case"cup":return n.lifted?"lift":"cup";case"printer":return n.printed?"sheet":"printer";case"reverse":return n.opposite>.57?"close":"back";case"compare":case"end":return"close";case"align":case"book":case"pull":return"town";default:return n.view}}function Ff(n,e,t){let i,r,s=[],o=document.querySelector("#still"),a=(h,u,d)=>{let f=document.createElement("i");return f.className=h,f.style.left=u+"px",f.style.top=d+"px",o.append(f),f};function c(){if(!i)return;let h=n.clientWidth,u=n.clientHeight,d=fv(i,h/u),{w:f,h:g,points:x}=Nf[d],m=Math.min(h/f,u/g),p=(h-f*m)/2,A=(u-g*m)/2,w='url("/stills/'+d+'.jpg")';d!==r&&o.style.setProperty("--frame",w),r=d,o.style.width=h+"px",o.style.height=u+"px",o.replaceChildren();let S=a("poster",p,A);S.style.width=f*m+"px",S.style.height=g*m+"px";let T=M=>{let[C,_]=x[M]||[f/2,g/2];return[p+m*C,A+m*_]};s=[];for(let M of e.querySelectorAll("[data-spot]")){let C=M.dataset.spot,[_,y]=T(C);t(M,_,y),s.push({key:C,x:_,y:y-(/^[1-9]$/.test(C)?m*83:0)})}if(d!=="town")return;let b=Math.round(122*m);if(o.style.setProperty("--size",b+"px"),i.view==="align"&&i.pins.forEach((M,C)=>{let[_,y]=T(M);a("ink ring"+C,_,y-b*.59)}),i.view==="pull"){let[M,C]=T(8),[,_]=T(2);a("tracker",M+b*.69,C+b*-.56+i.walk*(_-C))}else if(i.pawn){let[M,C]=T(i.pawn),_=a("cutout",M+b*.67,C-b*.78);_.textContent="\u54F2"}}function l(h){let u,d=1/0;for(let{x:f,y:g,key:x}of s){let m=Math.hypot(h.clientX-f,h.clientY-g);m<d&&m<Math.max(36,n.clientWidth/10)&&(d=m,u=x)}return u}return{resize:c,hit:l,refresh(h){i=h,c()}}}var oi=ii.clamp,Eo=ii.lerp,pv=n=>n*n*(3-2*n),Of=matchMedia("(prefers-reduced-motion: reduce)"),yn=document.querySelector("#desk"),Ln=document.querySelector("#viewport"),Wl=document.querySelector("#targets"),Bf=n=>["book","align","window","pull","reverse","compare","end","draft"].includes(n),Xh=n=>["reverse","compare","end"].includes(n);function kf(n,e,t){let i,r,s=()=>{r?.stop&&r.stop(),r=Ff(Ln,Wl,zf),document.body.dataset.scene="still",i&&r.refresh(i)},o;try{o=yn.getContext("webgl2",{alpha:!1,antialias:!0,powerPreference:"low-power"})}catch{}if(o)try{r=mv(o),yn.addEventListener("webglcontextlost",f=>{f.preventDefault(),s()},{once:!0})}catch(f){console.warn("Using the illustrated view.",f),s()}else s();let a;function c(f){if(!i)return;let g=i.view==="window"||i.view==="cup"&&!i.lifted;yn.style.cursor=f||g?"pointer":i.view==="desk"?"grab":i.view==="align"?"move":l()?"ew-resize":"default";for(let x of Wl.querySelectorAll("[data-item]"))x.classList.toggle("hover",x.dataset.item===f)}function l(){return i?.view==="pull"||i?.view==="reverse"}function h(f){!i||a||f.button!==0||!["align","desk","book","cup","window","pull","reverse"].includes(i.view)||(a={x:f.clientX,y:f.clientY,id:f.pointerId,moved:!1,view:i.view,aim:r.hit(f),progress:i.view==="pull"?i.walk:i.opposite},r.anchor?.(),f.currentTarget.setPointerCapture(f.pointerId))}function u(f){if(!a){f.pointerType==="mouse"&&c(r.hit(f));return}if(f.pointerId!==a.id)return;let g=f.clientX-a.x,x=f.clientY-a.y;if(!(Math.hypot(g,x)<7&&!a.moved)&&(a.moved=!0,yn.style.cursor="grabbing",a.view==="desk"&&r.orbit?.(g,x),l())){let m=Math.min(Ln.clientWidth*.487,Ln.clientHeight*.693);t(oi(a.progress+g/Math.max(80,m),0,1))}}function d(f){if(!a||f.pointerId!==a.id)return;let{moved:g,x,y:m,aim:p,view:A}=a;if(a=null,c(),A===i.view){if(A==="window"){n("draft");return}if(A==="cup"&&!i.lifted){n("lift");return}if(!l()){if(!g){p&&n(p);return}if(A==="align"){let w=f.clientX-x,S=f.clientY-m;Math.max(Math.abs(w),Math.abs(S))>16&&e(Math.abs(w)>Math.abs(S)?w>0?"right":"left":S>0?"down":"up")}else A==="book"&&r.hit(f)&&n(r.hit(f))}}}return yn.addEventListener("pointerdown",h),yn.addEventListener("pointermove",u),yn.addEventListener("pointerup",d),yn.addEventListener("pointercancel",()=>{a=null,c()}),yn.addEventListener("pointerleave",()=>c()),yn.addEventListener("wheel",f=>{i?.view!=="desk"||f.ctrlKey||!r.zoom||(f.preventDefault(),r.zoom(f.deltaY*(f.deltaMode?16:1)))},{passive:!1}),window.addEventListener("resize",()=>r.resize()),new ResizeObserver(()=>r.resize()).observe(Ln),{refresh(f,g){i=f,r.refresh(f,g),c()},reset(){r.reset?.()},project(){r.resize()}}}function mv(n){let e=new Fl({canvas:yn,context:n,antialias:!0});e.outputColorSpace=Nt,e.toneMapping=oo,e.toneMappingExposure=1.074,e.shadowMap.enabled=!0,e.shadowMap.type=hr,e.shadowMap.autoUpdate=!1,e.shadowMap.needsUpdate=!0;let t=new Vs;t.background=new et(1449769);let i=new Vt(38,1,.015,32),r=zl(t);r.book=Cf();let s=new to(12836351,13726813,.63);t.add(s),r.add(t,new rs(8437755,.85),-3,3,-3),r.add(t,new rs(16768940,.48),3,2,3);let o=Af(r);Ef(r);let{sheet:a,beam:c,refresh:l}=Rf(r),h=Uf(r),u=r.add(t,new En(16767661,.1,2),0,1.15,.7),d=r.add(t,new En(16752456,0,.55),.48,.37,1.095);r.bake();let f=new ro,g=new Se,x=new wn(tt(0,1,0),-.155),m={yaw:-.053,pitch:.411,near:1,pan:0},p={...m},A,w,S,T=0,b=!1,M,C,_,y,R=null,I=0,L=0;function U(){let pe=Ln.clientWidth,Pe=Ln.clientHeight,Ee=pe/Pe,$={w:pe,h:Pe};function Y(re,Ue,Ye,Ie={}){return{...$,eye:re.clone().add(Ue),look:re,fov:Ye,...Ie}}if(M.view==="desk"){let{yaw:re,pitch:Ue,near:Ye,pan:Ie}=p,He=oi((1.11-Ee)/.66,0,1),$e=5.074-.59*He,Le=Math.max(4.36,$e/(1.175*Ee))/Ye,Ze=tt(Ie,.615+.38*He,-.016),D=Ue-.097*He,ht=tt(Math.sin(re)*Math.cos(D),Math.sin(D),Math.cos(re)*Math.cos(D)),nt=oi(2*Math.atan($e/(2*4.36*Ee))*180/Math.PI,41,62);return Y(Ze,ht.multiplyScalar(Le),nt)}if(Bf(M.view)){if(M.view==="draft"){let $e=h.room.getWorldPosition(tt(0,0,0)).add(tt(0,0,.066));return Y($e,tt(.031,.077,.357).multiplyScalar(Math.max(1,.94/Ee)),40)}let re=tt(-.045,.18,.645),Ue=Xh(M.view),Ye=Ue?ii.smoothstep(M.opposite,.065,.96):0,Ie=Eo(Math.max(2.07,2.71/Ee),Math.max(.716,.915/Ee),Ye),He=Eo(M.view==="pull"?.89:Ue?.831:1.018,.458,Ye);return Ue&&re.lerp(tt(-.585,.282,.339),Ye),Y(re,tt(0,Math.sin(He)*Ie,Math.cos(He)*Ie),41,{map:!0,d:Ie,tilt:He})}let se=["bench","press"].includes(M.view)?"console":M.view,be={phone:[[-1.61,.134,.59],[.196,1.189,.65]],note:[[.643,.524,-.161],[.055,.094,.998]],cup:[[1.772,.096,.816],[-.12,1.15,.426]],photos:[[1.448,1.64,-.966],[-.418,.205,1.12]],printer:[[-1.418,.241,.057],[.178,.627,1.08]],console:[[-.047,.892,-.25],[.026,.273,2.177]],thread:[[-1.61,.134,.59],[.196,1.189,.65]]}[se]||[[0,.74,0],[0,1.6,3.9]];return Y(tt(...be[0]),tt(...be[1]).multiplyScalar(Math.max(1,1.16/Ee)),40)}function B(){let pe=Xh(M.view);return{...U(),open:+Bf(M.view),lift:+M.lifted,print:+M.printed,turn:+pe,dark:pe?.96:M.view==="pull"?.58:0}}function N(pe,Pe){if(!M||!w||!S)return;let Ee=B();!_||!pe||Of.matches||L>=2?(_=Ee,C=null):C={start:performance.now(),ms:pe,from:_,to:Ee,operation:Pe},te()}function H(pe,Pe){let Ee=M;M=pe,o(M.powered),l(M),Ee?.view!=="desk"&&M.view==="desk"&&(p={...m}),y=Pe;let $=Ee?.view!==M.view;if($&&(e.shadowMap.needsUpdate=!0),!$&&Pe==="live"){N(0);return}N($?M.view==="draft"?1040:M.view==="reverse"?1250:600:Pe==="flip"||Pe==="turn"?505:340,Pe)}function K(){if(b)return;let pe=yn.clientWidth,Pe=yn.clientHeight;!pe||!Pe||(pe!==w||Pe!==S?(w=pe,S=Pe,e.setPixelRatio(Math.min(devicePixelRatio||1,1.86,Math.sqrt(308e4/(pe*Pe)))),e.setSize(pe,Pe,!1),N(0)):M&&(!C||C.to.w!==Ln.clientWidth||C.to.h!==Ln.clientHeight)&&(_?.w!==Ln.clientWidth||_?.h!==Ln.clientHeight?N(0):te()))}function te(){!T&&!b&&(T=requestAnimationFrame(ie))}function ie(pe){if(T=0,!M||!_||b)return;if(R){let $e=n.clientWaitSync(R,0,0),Le=performance.now()-I;if($e===n.TIMEOUT_EXPIRED&&Le<1400){Le>190&&C&&(L=Math.max(L,1)),te();return}n.deleteSync(R),R=null,C&&Le>250&&pe-C.start>200&&(L=Math.min(2,L+1))}let Pe=1,Ee=1;if(C){let{start:$e,ms:Le,from:Ze,to:D}=C;Pe=oi((pe-$e)/Le,0,1),Ee=pv(Pe),_={...D,eye:Ze.eye.clone().lerp(D.eye,Ee),look:Ze.look.clone().lerp(D.look,Ee)};for(let ht of["fov","w","h","open","lift","print","turn","dark"])_[ht]=Eo(Ze[ht],D[ht],Ee);if(Ze.map&&D.map){let ht=Eo(Ze.d,D.d,Ee),nt=Eo(Ze.tilt,D.tilt,Ee);_.eye=_.look.clone().add(tt(0,ht*Math.sin(nt),ht*Math.cos(nt)))}Pe<1?te():(_=D,C=null,e.shadowMap.needsUpdate=!0)}let $=Math.sin(Ee*Math.PI),{lift:Y,open:se,turn:be}=_;i.position.copy(_.eye),i.lookAt(_.look),i.fov=_.fov,i.setViewOffset(_.w,_.h,0,0,w,S);let{mug:re}=r.book;re.position.set(1.678+Y*.414,.013+Y*.068+Math.sin(Y*Math.PI)*.186,.872-Y*.019),re.rotation.y=.21-Y*.17,a.scale.z=.008+.992*_.print,a.visible=_.print>.002,c.material.opacity=_.print*.61,s.intensity=.63+se*.48-_.dark*.89,u.intensity=se*(1-_.dark)*.97;let Ue=Xh(M.view);d.position.set(Ue?-.617:.48,.367,Ue?.537:1.095),d.intensity=M.stamped&&M.view!=="pull"?Ue?.086*M.opposite:.033:0,e.toneMappingExposure=1.074-_.dark*.394;let Ye=y==="turn"||y==="flip"||y==="slide";h.update(M,{open:se,land:y==="place"?$:0,shift:Ye?$:0,travel:y==="turn"?fe(Ee):0,flip:y==="flip"?Math.PI*(1-Ee):0,turn:be});let Ie=Math.min(w,Math.ceil(_.w)+18),He=Math.min(S,Math.ceil(_.h)+18);e.setScissorTest(Ie<w||He<S),e.setScissor(0,S-He,Ie,He),e.render(t,i),Of.matches||(I=performance.now(),R=n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE,0),n.flush()),document.body.dataset.scene="live",Wl.classList.toggle("animating",!!C&&C.from.w!==C.to.w&&Ee<.72);for(let $e of Wl.querySelectorAll("[data-spot]")){let Le=$e.dataset.spot,Ze;/^\d+$/.test(Le)?Ze=h.surface.localToWorld(_n(+Le,.02).add(tt(0,0,.124))):Le==="lit"?Ze=h.room.getWorldPosition(tt(0,0,0)).add(tt(0,.12,0)):Le==="point"?Ze=h.surface.localToWorld(_n(9,.321).add(tt(.199,0,-.093))):Ze=r.objects.get(Le)?.clone(),Ze&&(Ze.project(i),zf($e,(Ze.x+1)*w/2,(1-Ze.y)*S/2))}}function fe(pe){return Math.PI*.5*(1-pe)}function Ge(pe){if(!(!M||!w||!S)){if(g.set(pe.clientX/w*2-1,1-pe.clientY/S*2),f.setFromCamera(g,i),M.view==="desk"){let Pe=f.intersectObjects(r.hits,!1)[0]?.object.name;return Pe==="monitor"?"tower":Pe}if(M.view==="book"||M.view==="align"){let Pe=h.surface.getWorldPosition(tt(0,0,0)),Ee=tt(0,0,0),$=1/0,Y;for(let Ue=1;Ue<=9;Ue++){let Ye=_n(Ue,.1).add(Pe),Ie=new ei().setFromCenterAndSize(Ye,tt(.31,.194,.21));if(f.ray.intersectBox(Ie,Ee)){let He=Ee.distanceTo(i.position);He<$&&(Y=String(Ue),$=He)}}if(Y)return Y;let se=f.ray.intersectPlane(x,tt(0,0,0));if(!se)return;h.surface.worldToLocal(se);let be=Math.round(se.x/.508)+1,re=Math.round(se.z/.346)+1;if(Math.max(be,re)<3&&Math.min(be,re)>=0)return String(1+be+3*re)}}}return t.addEventListener("repaint",te),K(),{refresh:H,resize:K,hit:Ge,stop(){b=!0,cancelAnimationFrame(T)},reset(){p={...m},N(380)},anchor(){A={...p}},orbit(pe,Pe){let Ee=oi(w,450,1720);p.yaw=oi(A.yaw-pe*1.45/Ee,-.56,.56),p.pitch=oi(A.pitch+Pe*.77/S,.148,.824),p.pan=oi(A.pan-pe*2.41/Ee,-1.03,1.03),N(0)},zoom(pe){p.near=oi(p.near-Math.sign(pe)*Math.min(.133,Math.abs(pe)*.001),.82,1.66),N(0)}}}function zf(n,e,t){let i=Ln.clientWidth,r=Ln.clientHeight;n.style.left=Math.round(e)+"px",n.style.top=Math.round(t)+"px",n.style.setProperty("--offset",oi(e,45,i-45)-e+"px"),n.hidden=e<2||e>i-2||t<4||t>r-3}var Vf=()=>({x:0,y:0,marks:[0,1,2,3]});function Gf(n,e){let t={...n};switch(e){case"left":t.x=0;break;case"right":t.x=1;break;case"up":t.y=0;break;case"down":t.y=1;break;case"turn":t.marks=n.marks.map(i=>[1,3,0,2][i]);break;case"flip":t.marks=n.marks.map(i=>[1,0,3,2][i]);break}return t}function wi(n){return n.marks.map(e=>1+e%2+n.x+3*(Math.floor(e/2)+n.y))}function Hf(n){return!!n&&[0,1].includes(n.x)&&[0,1].includes(n.y)&&Array.isArray(n.marks)&&[...n.marks].sort().join(",")==="0,1,2,3"&&n.marks[0]+n.marks[3]===3}var vn;function Wf(n){try{let t=function(r,s,o,a,c="sine",l=r){let h=vn.createOscillator(),u=vn.createGain(),d=e+s;h.type=c,h.frequency.setValueAtTime(r,d),h.frequency.exponentialRampToValueAtTime(l,d+o),u.gain.setValueAtTime(1e-4,d),u.gain.exponentialRampToValueAtTime(a,d+.006),u.gain.exponentialRampToValueAtTime(1e-4,d+o),h.connect(u).connect(vn.destination),h.start(d),h.stop(d+o+.02)},i=function(r,s,o){let a=Math.floor(r*vn.sampleRate),c=vn.createBuffer(1,a,vn.sampleRate),l=c.getChannelData(0);for(let d=0;d<a;d++)l[d]=(Math.random()*2-1)*s*Math.sin(d/a*Math.PI)**3*(.61+.39*Math.sin(d/768));let h=vn.createBufferSource(),u=vn.createBiquadFilter();u.frequency.value=o,h.buffer=c,h.connect(u).connect(vn.destination),h.start(e)};vn??(vn=new AudioContext),vn.state==="suspended"&&vn.resume().catch(()=>{});let e=vn.currentTime;switch(n){case"paper":i(.34,.094,2800);break;case"lift":t(909,0,.22,.04),t(1327,.077,.35,.026);break;case"stamp":t(175,0,.21,.18,"triangle",48),i(.14,.14,1100),t(428,.14,.075,.047);break;case"print":i(.85,.12,2600);for(let r=0;r<13;r++)t(147+r*3,r*.05,.084,.031,"triangle",337);break;case"turn":i(.66,.09,2400),t(220,.41,.8,.04),t(330,.61,1,.03);break;case"phone":t(622,0,.52,.051),t(830,.13,.46,.026);break;case"end":for(let[r,s]of[[220,0],[329.6,.26],[392,.51],[493.9,.94],[440,1.52]])t(r,s,2.42,.031);break;default:t(446,0,.054,.052,"triangle",158)}}catch{}}var Oe=n=>document.querySelector(n),We=n=>String(n).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),us=n=>n.slice(0,2)+" / "+n.slice(2),Xl=(n,e,t)=>{let i=s=>Number(s.slice(0,2))*60+Number(s.slice(3)),r=Math.round(i(n)+(i(e)-i(n))*t);return String(Math.floor(r/60)).padStart(2,"0")+":"+String(r%60).padStart(2,"0")};function It(n){return`<svg width="19" height="19" viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"><path d="${{x:"M5 5l14 14M5 19L19 5",left:"M20 12H4m7-7-7 7 7 7",right:"M4 12h16m-7-7 7 7-7 7",up:"M12 20V4m-7 7 7-7 7 7",down:"M12 4v16m-7-7 7 7 7-7",sound:"M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8m3-11q7 7 0 14",mute:"M3 9h4l5-5v16l-5-5H3zM16 9l6 6m-6 0 6-6",menu:"M4 6h16M4 12h16M4 18h16",flip:"M10 3v18L3 7zM14 3v18l7-14z",turn:"M20 9a8 8 0 1 0 0 6M20 3v6h-6",search:"M16 10a6 6 0 1 1-12 0 6 6 0 0 1 12 0M15 15l6 6",phone:"M7 2h10q2 0 2 2v16q0 2-2 2H7q-2 0-2-2V4q0-2 2-2M10 18h4",book:"M12 6q-5-3-10-2v15q6-1 10 2 4-3 10-2V4q-5-1-10 2v15",save:"M12 2v13m-5-5 5 5 5-5M3 16v5h18v-5",tick:"M3 12l6 6L21 5"}[n]}"/></svg>`}var Re=(n,e,t="alt",i="")=>`<button class="${t}" data-action="${n}" ${i}>${e}</button>`,pt=(n,e,t="")=>Re(n,e+It("right"),"primary",t),$h=(n="desk",e="\u653E\u56DE\u684C\u4E0A")=>Re(n,It("x"),"round",`aria-label="${e}" title="${e}"`),Dt=(n,e,t)=>`<div class="bar"><div><small>${n}</small><h2>${e}</h2></div>${$h(t)}</div>`,Dn=n=>`<p class="tip">${n}</p>`,gv={phone:"\u624B\u6A5F",book:"\u7ACB\u9AD4\u66F8",tower:"\u4E3B\u6A5F",printer:"\u5370\u8868\u6A5F",cup:"\u5496\u5561\u676F",photos:"\u4F48\u544A\u6B04",note:"\u4FBF\u689D\u7D19"};function Xf(n){let{view:e}=n;if(e==="desk")return Object.entries(gv).map(([t,i])=>`<button data-item="${t}" data-spot="${t}" class="object ${t===$l(n)[1]?"lead":""}" aria-label="${i}"><b></b><span>${i}</span></button>`).join("");if(e==="book"||e==="align"){let t=wi(n.film);return on.map((i,r)=>{let s=r+1,o=n.pawn===s,a=e==="align"?t.indexOf(s):-1,c=a>=0?Hl[a]:"";return`<button class="cell ${o?"selected":""}" data-spot="${s}" data-item="${s}" data-pin="${a}" aria-label="${c}${i}" aria-pressed="${o}">${c?"<b>"+c+"</b>":""}${i}</button>`}).join("")}return e==="window"?'<button class="cell window" data-spot="lit" data-action="draft">\u63A8\u958B\u7A97\u6236</button>':["reverse","compare","end"].includes(e)?'<span class="cell halo" data-spot="point">\u963F\u54F2\u3000\xB7\u3000\u5BB6</span>':""}function $l(n){switch(n.page.stage){case"read":return n.seen?["\u963F\u54F2\u56DE\u8A0A\u606F\u7684\u6642\u5019\uFF0C\u4EBA\u5728\u54EA\u88E1\uFF1F","book","\u6524\u958B\u7ACB\u9AD4\u66F8"]:["\u8981\u88DC\u5B8C\u6700\u5F8C\u4E00\u9801\uFF0C\u5148\u770B\u770B\u963F\u54F2\u7684\u624B\u6A5F\u3002","phone","\u8B80\u8A0A\u606F"];case"find":return n.found.length===Rn.length?["\u4E09\u5F35\u7968\u6839\u90FD\u9084\u6C92\u586B\u65E5\u671F\u3002","tower","\u770B\u4E3B\u6A5F"]:["\u627E\u9F4A\u5370\u9019\u4E00\u9801\u8981\u7528\u7684\u7968\u6839\u3002"];case"press":return["\u5370\u8868\u6A5F\u9084\u5728\u7B49\u5217\u5370\u6A94\u3002","tower","\u770B\u5217\u5370\u4F47\u5217"];case"align":return["\u900F\u660E\u7247\u5370\u597D\u4E86\u3002\u628A\u5B83\u5957\u56DE\u4E5D\u6708\u4E8C\u5341\u4E94\u65E5\u90A3\u9801\u3002","book","\u6524\u958B\u7ACB\u9AD4\u66F8"];case"window":return["\u7D19\u5C4B\u88E1\u4EAE\u4E86\u4E00\u76DE\u71C8\u3002","book","\u770B\u770B\u90A3\u6247\u7A97"];case"thread":return["\u62C9\u9801\u4E0A\u9084\u7F3A\u5169\u53E5\u8A71\u3002","phone","\u7FFB\u820A\u8A0A\u606F"];case"pull":return["\u62C9\u9801\u88DD\u597D\u4E86\u3002","book","\u8A66\u62C9\u770B\u770B"];case"reverse":return["\u66F8\u8F49\u904E\u4F86\u4E86\u3002","book","\u63A5\u8457\u770B"];case"compare":return["\u5C0F\u82B8\u5F8C\u4F86\u6709\u6C92\u6709\u63D0\u904E\u9019\u4EF6\u4E8B\uFF1F","book","\u7FFB\u5F8C\u4F86\u7684\u79C1\u8A0A"];default:return["\u6700\u5F8C\u4E00\u9801\u5B8C\u6210\u4E86\u3002","book","\u7FFB\u5230\u6700\u5F8C\u4E00\u9801"]}}function $f(n){let[e,t,i]=$l(n),r=t?pt(t,i):`<span class="count" aria-label="\u5DF2\u627E\u5230 ${n.found.length} \u5F35\u7968\u6839">${n.found.length} / ${Rn.length}</span>`,s=n.step==="find"?Re("search",It("phone")+"\u7FFB\u820A\u8A0A\u606F","under"):"";return`<div class="objective"><span>${e}</span>${r}</div>
    <div class="shortcuts">${s}${Re("objects","\u684C\u4E0A\u7269\u4EF6","under")}${document.body.dataset.scene!=="still"?Re("reset","\u91CD\u8A2D\u8996\u89D2","under"):""}</div>`}function Un(n,{other:e=!1,choices:t=[],selectable:i=!1,limit:r=1/0,match:s=""}={}){let o=n.lines.slice(0,r);return`<div class="conversation"><time class="date">2023 / ${us(n.date)}</time>${o.map((a,c)=>{let l=a.who===(e?"\u5C0F\u82B8":"\u963F\u54F2"),h=t.indexOf(a.id),u=a.who!==o[c-1]?.who||a.time!==o[c-1]?.time,d=i?"button":"div";return`<${d} class="line ${l?"from-me":"from-them"} ${u?"first":""} ${h>=0?"chosen":""} ${s&&a.text?.includes(s)?"matched":""}" data-id="${a.id}" ${i?'data-action="choose" aria-pressed="'+(h>=0)+'"':""}>
      <span class="sender">${a.who}</span>${a.image?Re("image",`<img loading="lazy" src="/photos/${We(a.image)}" alt="${We(a.alt)}">`,"photo",`data-photo="${We(a.image)}"`):`<span class="words">${We(a.text)}</span>`}
      <time>${a.time}</time>${i?"<i>"+(h>=0?h+1:"")+"</i>":""}
    </${d}>`}).join("")}</div>`}function qh(n,e){return n.found.includes(e.id)?e.quote:"\u5C1A\u672A\u627E\u5230"}function ai(n,e=!1){return`<div class="records ${e?"compact":""}">${Rn.map((t,i)=>{let r=n.found.includes(t.id),s=r&&n.proof.dates?"<code>"+us(n.proof.dates[i])+"</code>":"",o=`<b style="--ink:${t.ink}">${t.letter}</b><span>${We(qh(n,t))}</span>${s}`;return r?n.printed||t.id===n.view?`<div class="record">${o}</div>`:Re(t.id,o,"record"):`<div class="record missing">${o}</div>`}).join("")}</div>`}function Yh(n,e){let t=e.trim(),i=n.days?.flatMap(r=>r.lines.filter(s=>s.text?.includes(t)||s.alt?.includes(t)).map(s=>({m:s,day:r})))||[];return t&&i.length===0?Dn("\u627E\u4E0D\u5230\u9019\u5E7E\u500B\u5B57\u3002\u8A66\u8A66\u770B\u53EA\u6253\u5169\u4E09\u500B\u5B57\u3002"):t?i.map(({m:r,day:s})=>Re("match",`<code>${us(s.date)}\u3000${r.time}</code><span>${r.who}\u3000${We(r.text||r.alt)}</span>`,"result",`data-date="${s.date}" data-line="${r.id}"`)).join(""):(n.days||[]).map(r=>Re("match",`<code>${us(r.date)}</code><span>${We(r.lines[0].text)}</span>`,"result",`data-date="${r.date}"`)).join("")}function qf(n){let{page:e}=n;if(n.searching&&e.days)return Dt("\u963F\u54F2\u7684\u624B\u6A5F","\u5C0F\u82B8")+`<div class="search">
    <label>${It("search")}<input id="search" type="search" placeholder="\u641C\u5C0B\u79C1\u8A0A" maxlength="48" aria-label="\u641C\u5C0B\u79C1\u8A0A" value="${We(n.query)}" autocomplete="off"></label>
    ${ai(n,!0)}</div><div id="hits" class="scroll">${Yh(e,n.query)}</div>
    <footer>${Re("latest","9 \u6708 25 \u65E5")}${pt(n.printed?"book":"tower",n.printed?"\u56DE\u7ACB\u9AD4\u66F8":"\u7528\u4E3B\u6A5F\u5217\u5370")}</footer>`;let t=e.days?.find(r=>r.date===n.day)||e.start,i=t!==e.start;return Dt("\u963F\u54F2\u7684\u624B\u6A5F","\u5C0F\u82B8")+`<div class="scroll messages">${Un(t,{match:i?n.query:""})}</div>
  <footer>${e.days?Re("search",It("search")+" \u7FFB\u820A\u8A0A\u606F"):""}
  ${i&&!n.printed?pt("tower","\u7528\u4E3B\u6A5F\u5217\u5370"):pt("book","\u6524\u958B\u7ACB\u9AD4\u66F8")}</footer>`}function Jh(n){let e=Rn.find(t=>t.id===n.view);return n.view==="note"?Dt("\u87A2\u5E55\u53F3\u4E0B\u89D2","\u4FBF\u689D\u7D19")+`<div class="scroll prose">
    <div class="memo"><strong>${vo[0]}</strong><p>${vo.slice(1).join("<br>")}</p></div>${ai(n)}</div>
    <footer>${Re("desk","\u56DE\u66F8\u684C")}${pt("tower","\u770B\u4E3B\u6A5F")}</footer>`:e.id==="cup"&&!n.lifted?Dt("\u66F8\u684C\u53F3\u908A","\u5496\u5561\u676F")+`<div class="scroll prose"><p>\u5496\u5561\u90FD\u6DBC\u4E86\uFF0C\u676F\u5B50\u9084\u662F\u6EFF\u7684\u3002</p></div><footer>${pt("lift","\u628A\u676F\u5B50\u62FF\u8D77\u4F86")}</footer>`:Dt("R \u2013 03\u3000/\u3000"+e.title,"\u7968\u6839 "+e.letter)+`<div class="scroll prose">
    <div class="ticket" style="--ink:${e.ink}"><small>\uFF23 \uFF2F \uFF32 \uFF2E \uFF25 \uFF32\u3000 /\u3000 ${e.letter}</small>
    <strong>${e.quote}</strong><span>${e.who}\u3000\u3000\u6708\u3000\u3000\u3000\u65E5</span></div>
    ${ai(n)}
    </div><footer>${Re("desk","\u56DE\u66F8\u684C")}${n.page.stage==="read"?pt("phone","\u770B\u624B\u6A5F"):pt("search","\u7FFB\u820A\u8A0A\u606F")}</footer>`}function Yf(n){let e=document.createElement("canvas");e.width=1360,e.height=800;let t=e.getContext("2d"),i=t.createLinearGradient(0,0,1360,800);i.addColorStop(0,"#203e42"),i.addColorStop(1,"#101922"),t.fillStyle=i,t.fillRect(0,0,1360,800),t.fillStyle="#efe2c0",t.beginPath(),t.roundRect(71,80,1218,640,21),t.fill(),t.fillStyle="#1a3236";for(let l=0;l<21;l++)for(let h of[70,1290])t.beginPath(),t.arc(h,100+l*30,9,0,Math.PI*2),t.fill();t.setLineDash([9,12]),t.strokeStyle="#b9976c",t.lineWidth=3,t.beginPath(),t.moveTo(900,80),t.lineTo(900,720),t.stroke(),t.setLineDash([]);let r="#244240",s="#a9472f",o="#556b74",a="monospace";at(t,"C O R N E R    /    2 0 2 3 . 0 9 . 2 5",482,171,27,r,a),at(t,"19:51",486,347,161,r),_r(t,n.page.ink,710,244,90,s,3.7),at(t,n.page.start.lines[4].text,486,447,62,s),at(t,"\u925B\u7B46\u3000"+on[n.proof.guess-1]+"\u3000\u3000\u3000\u58D3\u5370\u3000"+on[n.pawn-1],484,550,33,o),at(t,n.page.ticket,484,640,31,r,a);for(let l=0;l<3;l++){let h=224+l*181;t.strokeStyle=[r,s,o][l],t.lineWidth=4;for(let u of[68,76])t.beginPath(),t.arc(1095,h,u,0,Math.PI*2),t.stroke();at(t,"ABC"[l],1095,h-4,52,t.strokeStyle),at(t,us(n.proof.dates[l]),1095,h+34,22,t.strokeStyle,a)}let c=document.createElement("a");c.href=e.toDataURL("image/png"),c.download="corner-1951.png",c.click()}var Zh=new TextEncoder,Yl=new TextDecoder,Jf=new TextDecoder("utf-8",{fatal:!0}),ql=2**32;function $n(...n){let e=n.reduce((r,{length:s})=>r+s,0),t=new Uint8Array(e),i=0;for(let r of n)t.set(r,i),i+=r.length;return t}function Kh(n,e,t){if(e<0||e>=ql)throw new RangeError(`value must be >= 0 and <= ${ql-1}. Received ${e}`);n.set([e>>>24,e>>>16,e>>>8,e&255],t)}function jh(n){let e=Math.floor(n/ql),t=n%ql,i=new Uint8Array(8);return Kh(i,e,0),Kh(i,t,4),i}function Jl(n){let e=new Uint8Array(4);return Kh(e,n),e}var xv=/[^\x00-\x7f]/;function yr(n){if(typeof n=="string"&&n.length>=128){if(xv.test(n))throw new TypeError("non-ASCII string encountered in encode()");return Zh.encode(n)}let e=new Uint8Array(n.length);for(let t=0;t<n.length;t++){let i=n.charCodeAt(t);if(i>127)throw new TypeError("non-ASCII string encountered in encode()");e[t]=i}return e}function Kf(n,e=!1){if(Uint8Array.prototype.toBase64)return n.toBase64({alphabet:e?"base64url":"base64",omitPadding:e});let t=32768,i=[];for(let s=0;s<n.length;s+=t)i.push(String.fromCharCode.apply(null,n.subarray(s,s+t)));let r=btoa(i.join(""));return e?r.replace(/=/g,"").replace(/\+/g,"-").replace(/\//g,"_"):r}function Zf(n,e=!1){if(Uint8Array.fromBase64)return Uint8Array.fromBase64(n,{alphabet:e?"base64url":"base64"});if(e){if(n.includes("+")||n.includes("/"))throw new TypeError("Invalid base64url");n=n.replace(/-/g,"+").replace(/_/g,"/")}let t=atob(n),i=new Uint8Array(t.length);for(let r=0;r<t.length;r++)i[r]=t.charCodeAt(r);return i}async function jf(n,e){return new Uint8Array(await crypto.subtle.digest(n,e))}var Yi=class extends Error{constructor(t,i){super(t,i);rn(this,"code","ERR_JOSE_GENERIC");this.name=this.constructor.name,Error.captureStackTrace?.(this,this.constructor)}};rn(Yi,"code","ERR_JOSE_GENERIC");var ds=class extends Yi{constructor(){super(...arguments);rn(this,"code","ERR_JOSE_ALG_NOT_ALLOWED")}};rn(ds,"code","ERR_JOSE_ALG_NOT_ALLOWED");var Pt=class extends Yi{constructor(){super(...arguments);rn(this,"code","ERR_JOSE_NOT_SUPPORTED")}};rn(Pt,"code","ERR_JOSE_NOT_SUPPORTED");var fs=class extends Yi{constructor(t="decryption operation failed",i){super(t,i);rn(this,"code","ERR_JWE_DECRYPTION_FAILED")}};rn(fs,"code","ERR_JWE_DECRYPTION_FAILED");var _e=class extends Yi{constructor(){super(...arguments);rn(this,"code","ERR_JWE_INVALID")}};rn(_e,"code","ERR_JWE_INVALID");var Qf,ep,Qh=class extends(ep=Yi,Qf=Symbol.asyncIterator,ep){constructor(t="multiple matching keys found in the JSON Web Key Set",i){super(t,i);rn(this,Qf,async function*(){});rn(this,"code","ERR_JWKS_MULTIPLE_MATCHING_KEYS")}};rn(Qh,"code","ERR_JWKS_MULTIPLE_MATCHING_KEYS");var To={};o0(To,{decode:()=>ps,encode:()=>an});var _v="The input to be decoded is not correctly encoded.";function ps(n){try{return Zf(typeof n=="string"?n:Yl.decode(n),!0)}catch(e){throw new TypeError(_v,{cause:e})}}function an(n){return Kf(typeof n=="string"?Zh.encode(n):n,!0)}function Ai(n,e){if(!(n instanceof Uint8Array))throw new TypeError(`${e} must be an instance of Uint8Array`)}function Ei(n){if(typeof n!="object"||n===null||Object.prototype.toString.call(n)!=="[object Object]")return!1;let e=Object.getPrototypeOf(n);return e===null||Object.getPrototypeOf(e)===null}function Kl(...n){let e=new Set;for(let t of n)if(t)for(let i of Object.keys(t)){if(e.has(i))return!1;e.add(i)}return!0}function Co(n,e){if(n!==void 0)throw new TypeError(`${e} can only be called once`)}function qn(n,e,t){try{return ps(n)}catch(i){throw new t(`Failed to base64url decode the ${e}`,{cause:i})}}function tp(n,e,t){try{return yr(n)}catch(i){throw new t(`The ${e} is not a valid base64url string`,{cause:i})}}function np(n,e,t){let i;try{i=JSON.parse(Jf.decode(ps(n)))}catch(r){throw new e(t,{cause:r})}if(!Ei(i))throw new e(t);return i}var Zl={__proto__:null};function eu(n,e){if(e!==void 0&&(!Array.isArray(e)||e.some(t=>typeof t!="string")))throw new TypeError(`"${n}" option must be an array of strings`);return e===void 0?void 0:new Set(e)}function ip(n,e){let{crit:t}=e??{};if(Array.isArray(t)&&new Set(t).size!==t.length)throw new n('"crit" (Critical) Header Parameter MUST NOT contain duplicate values')}function jl(n,e,t,i,r){if(r.crit!==void 0&&i?.crit===void 0)throw new n('"crit" (Critical) Header Parameter MUST be integrity protected');if(!i||i.crit===void 0)return[];if(!Array.isArray(i.crit)||i.crit.length===0||i.crit.some(o=>typeof o!="string"||o.length===0))throw new n('"crit" (Critical) Header Parameter MUST be an array of non-empty strings when present');let s=t===void 0?e:{__proto__:null,...t,...e};for(let o of i.crit){if(!(o in s))throw new Pt(`Extension Header Parameter "${o}" is not recognized`);if(!Object.hasOwn(r,o)||r[o]===void 0)throw new n(`Extension Header Parameter "${o}" is missing`);if(s[o]&&(!Object.hasOwn(i,o)||i[o]===void 0))throw new n(`Extension Header Parameter "${o}" MUST be integrity protected`)}return i.crit}function Ql(n,e){let t,i;try{t=JSON.stringify(e),i=JSON.parse(t)}catch(r){throw new n("JOSE Header is not valid JSON",{cause:r})}if(!Ei(i))throw new n("JOSE Header is not a JSON object");return[i,t]}var yv=n=>n[Symbol.toStringTag],vv=(n,e,t)=>{let{alg:i}=n;if(e.use!==void 0){let r=t==="sign"||t==="verify"?"sig":"enc";if(e.use!==r)throw new TypeError(`Invalid key for this operation, its "use" must be "${r}" when present`)}if(e.kty==="AKP"&&e.alg===void 0)throw new TypeError('missing "alg" (Algorithm) Parameter value');if(e.alg!==void 0&&e.alg!==i)throw new TypeError(`Invalid key for this operation, its "alg" must be "${i}" when present`);if(Array.isArray(e.key_ops)){let r=t==="encrypt"||t==="decrypt"?n.ops?.[t==="encrypt"?0:1]:t;if(r&&!e.key_ops.includes(r))throw new TypeError(`Invalid key for this operation, its "key_ops" must include "${r}" when present`)}};async function vr(n,e,t){let{alg:i,secret:r}=n,s=t==="decrypt"||t==="sign";if(r&&e instanceof Uint8Array)return e;let o,a;if(Ei(e)){if(o=Av(e),typeof o.kty!="string")throw rp(i,e,r);if(!(r?o.kty==="oct"&&typeof o.k=="string":o.kty!=="oct"&&(s?o.kty==="AKP"&&typeof o.priv=="string"||typeof o.d=="string":o.d===void 0&&o.priv===void 0)))throw new TypeError(r?'JSON Web Key for symmetric algorithms must have JWK "kty" (Key Type) equal to "oct" and the JWK "k" (Key Value) present':`JSON Web Key for this operation must be a ${s?"private":"public"} JWK`);if(vv(n,o,t),o.kty==="oct")return ps(o.k);if(!Object.isFrozen(e)){let{key_ops:h}=e;Array.isArray(h)&&Object.freeze(h),Object.freeze(e)}}else{if(!Sv(e))throw rp(i,e,r);let h=r?"secret":s?"private":"public";if(e.type!==h&&(r||["secret","public","private"].includes(e.type)))throw new TypeError(`${yv(e)} instances must be of type "${h}" for the ${i} algorithm`);if(ms(e))return e;if(a=e,a.type==="secret")return a.export()}tu||(tu=new WeakMap);let c=e,l=tu.get(c);if(l?.[i])return l[i];if(l||tu.set(c,l={}),a&&typeof a.toCryptoKey=="function"){let h=a.type==="public",u=bv[a.asymmetricKeyDetails?.namedCurve],d=n.resolve?.({crv:u,asymmetricKeyType:a.asymmetricKeyType})??n.subtle;return l[i]=a.toCryptoKey(d,h,n.usages[h?0:1])}return o??(o=a.export({format:"jwk"})),o.alg=i,l[i]=await ru(n,o)}var tu,bv={__proto__:null,prime256v1:"P-256",secp384r1:"P-384",secp521r1:"P-521"};function tc(n){if(!ms(n))throw new Error("CryptoKey instance expected")}var ms=n=>{if(n?.[Symbol.toStringTag]==="CryptoKey")return!0;try{return n instanceof CryptoKey}catch{return!1}},Mv=n=>n?.[Symbol.toStringTag]==="KeyObject",Sv=n=>ms(n)||Mv(n);function sp(n,e,...t){if(t.length>2){let i=t.pop();n+=`one of type ${t.join(", ")}, or ${i}.`}else t.length===2?n+=`one of type ${t[0]} or ${t[1]}.`:n+=`of type ${t[0]}.`;return e==null?n+=` Received ${e}`:typeof e=="function"&&e.name?n+=` Received function ${e.name}`:typeof e=="object"&&e!=null&&e.constructor?.name&&(n+=` Received an instance of ${e.constructor.name}`),n}var nc=(n,...e)=>sp("Key must be ",n,...e);function rp(n,e,t){let i=["CryptoKey","KeyObject","JSON Web Key"];return t&&i.push("Uint8Array"),new TypeError(sp(`Key for the ${n} algorithm must be `,e,...i))}var ec=(n,e="algorithm.name")=>new TypeError(`CryptoKey does not support this operation, its ${e} must be ${n}`);function nu(n,e){if(e&&!n.usages.includes(e))throw new TypeError(`CryptoKey does not support this operation, its usages must include ${e}.`)}function op(n,e){let{modulusLength:t}=e.algorithm;if(typeof t!="number"||t<2048)throw new TypeError(`${n} requires key modulusLength to be 2048 bits or larger`)}function iu(n,e,t){let i=n.algorithm;if(i.name!==e.name)throw ec(e.name);if(e.hash&&i.hash?.name!==e.hash)throw ec(e.hash,"algorithm.hash");if(e.namedCurve&&i.namedCurve!==e.namedCurve)throw ec(e.namedCurve,"algorithm.namedCurve");if(e.length!==void 0&&i.length!==e.length)throw ec(e.length,"algorithm.length");nu(n,t)}function wv(n){return{__proto__:null,...n}}function Av(n){let e=wv(n);if(e.ext!==void 0&&typeof e.ext!="boolean")throw new TypeError('"ext" (Extractable) Parameter must be a boolean');if(e.key_ops!==void 0){let t=e.key_ops,i=Array.isArray(t)?[...t]:void 0;if(!i||i.some(r=>typeof r!="string")||new Set(i).size!==i.length)throw new TypeError('"key_ops" (Key Operations) Parameter must be an array of unique strings');e.key_ops=i}return e}async function ru(n,e,t){if(!n.kty.includes(e.kty))throw new Pt('Invalid or unsupported JWK "alg" (Algorithm) Parameter value');let i=n.resolve?.({kty:e.kty,crv:e.crv})??n.subtle,r=!!(e.d||e.priv),s={...e,ext:t??e.ext};return s.kty!=="AKP"&&delete s.alg,delete s.use,crypto.subtle.importKey("jwk",s,i,s.ext??!r,e.key_ops??n.usages[r?1:0])}async function br(n,e,t,i=!1){return n instanceof Uint8Array&&(n=await crypto.subtle.importKey("raw",n,e,i,[t])),iu(n,e,t),n}var Ro=n=>crypto.getRandomValues(new Uint8Array(n.cekBits>>3));function ic(n,e){let t=n.byteLength<<3;if(t!==e)throw new _e(`Invalid Content Encryption Key length. Expected ${e} bits, got ${t} bits`)}var Ev=n=>crypto.getRandomValues(new Uint8Array(n.ivBits>>3));function ap(n,e){if(e.length<<3!==n.ivBits)throw new _e("Invalid Initialization Vector length")}async function lp(n,e,t){if(!(e instanceof Uint8Array))throw new TypeError(nc(e,"Uint8Array"));let i=n.cekBits>>1,r=await crypto.subtle.importKey("raw",e.subarray(i>>3),"AES-CBC",!1,[t]),s=await crypto.subtle.importKey("raw",e.subarray(0,i>>3),{hash:`SHA-${i<<1}`,name:"HMAC"},!1,["sign"]);return[r,s,i]}async function cp(n,e,t){return new Uint8Array((await crypto.subtle.sign("HMAC",n,e)).slice(0,t>>3))}async function Tv(n,e,t,i,r){let[s,o,a]=await lp(n,t,"encrypt"),c=new Uint8Array(await crypto.subtle.encrypt({iv:i,name:"AES-CBC"},s,e)),l=jh(r.length*8),h=$n(r,i,c,l),u=await cp(o,h,a);return{ciphertext:c,tag:u,iv:i}}async function Cv(n,e){let t={name:"HMAC",hash:"SHA-256"},i=await crypto.subtle.generateKey(t,!1,["sign","verify"]),r=await crypto.subtle.sign(t,i,n);return crypto.subtle.verify(t,i,r,e)}async function Rv(n,e,t,i,r,s){let[o,a,c]=await lp(n,e,"decrypt"),l=jh(s.length*8),h=$n(s,i,t,l),u=await cp(a,h,c);try{if(await Cv(r,u))return new Uint8Array(await crypto.subtle.decrypt({iv:i,name:"AES-CBC"},o,t))}catch{}throw new fs}async function rc(n,e,t,i,r){if(!ms(t)&&!(t instanceof Uint8Array))throw new TypeError(nc(t,"CryptoKey","KeyObject","Uint8Array","JSON Web Key"));if(i?ap(n,i):i=Ev(n),t instanceof Uint8Array&&ic(t,n.cekBits),n.cbc)return Tv(n,e,t,i,r);let s=await br(t,n.subtle,"encrypt"),o=new Uint8Array(await crypto.subtle.encrypt({additionalData:r,iv:i,name:"AES-GCM",tagLength:128},s,e));return{ciphertext:o.subarray(0,-16),tag:o.subarray(-16),iv:i}}async function sc(n,e,t,i,r,s){if(!ms(e)&&!(e instanceof Uint8Array))throw new TypeError(nc(e,"CryptoKey","KeyObject","Uint8Array","JSON Web Key"));if(!i)throw new _e("JWE Initialization Vector missing");if(!r)throw new _e("JWE Authentication Tag missing");if(!n.cbc&&r.length!==16)throw new _e("Invalid Authentication Tag length");if(ap(n,i),e instanceof Uint8Array&&ic(e,n.cekBits),n.cbc)return Rv(n,e,t,i,r,s);let o=await br(e,n.subtle,"decrypt");try{return new Uint8Array(await crypto.subtle.decrypt({additionalData:s,iv:i,name:"AES-GCM",tagLength:128},o,$n(t,r)))}catch{throw new fs}}function su(n){let e={__proto__:null};for(let t in n)e[t]={...n[t],alg:t};return e}var Iv=[["encrypt","wrapKey"],["decrypt","unwrapKey"]],Pv=[[],["deriveBits"]],lc=[[],[]];function oc(n){return{kty:["RSA"],mode:"key-encryption",subtle:{name:"RSA-OAEP",hash:`SHA-${n}`},usages:Iv,ops:["wrapKey","unwrapKey"]}}function ac(n){return{kty:["EC","OKP"],rawKeyFormats:["raw"],mode:n,subtle:{name:"ECDH"},resolve:({kty:e,crv:t,asymmetricKeyType:i})=>{if(t==="X25519"||i==="x25519")return{name:"X25519"};if(e==="OKP")throw new Pt('Invalid or unsupported JWK "alg" (Algorithm) Parameter value');return{name:"ECDH",namedCurve:t}},usages:Pv,ops:[void 0,"deriveBits"]}}function gs(n,e=!1){return{kty:["oct"],mode:"key-wrapping",secret:!0,subtle:{name:e?"AES-GCM":"AES-KW",length:n},usages:lc,ops:e?["encrypt","decrypt"]:["wrapKey","unwrapKey"]}}function ou(){return{kty:["oct"],mode:"key-wrapping",secret:!0,subtle:{name:"PBKDF2"},usages:lc,ops:["deriveBits","deriveBits"]}}var Io=su({dir:{kty:["oct"],mode:"direct-encryption",secret:!0,subtle:{name:"AES-GCM"},usages:lc,ops:["encrypt","decrypt"]},"RSA-OAEP":oc(1),"RSA-OAEP-256":oc(256),"RSA-OAEP-384":oc(384),"RSA-OAEP-512":oc(512),"ECDH-ES":ac("direct-key-agreement"),"ECDH-ES+A128KW":ac("key-agreement-with-key-wrapping"),"ECDH-ES+A192KW":ac("key-agreement-with-key-wrapping"),"ECDH-ES+A256KW":ac("key-agreement-with-key-wrapping"),A128KW:gs(128),A192KW:gs(192),A256KW:gs(256),A128GCMKW:gs(128,!0),A192GCMKW:gs(192,!0),A256GCMKW:gs(256,!0),"PBES2-HS256+A128KW":ou(),"PBES2-HS384+A192KW":ou(),"PBES2-HS512+A256KW":ou()}),Lv=["encrypt","decrypt"];function xs(n,e=!1){return{kty:["oct"],secret:!0,subtle:{name:e?"AES-CBC":"AES-GCM",length:n},usages:lc,ops:Lv,cekBits:n,ivBits:e?128:96,cbc:e}}var Dv=su({A128GCM:xs(128),A192GCM:xs(192),A256GCM:xs(256),"A128CBC-HS256":xs(256,!0),"A192CBC-HS384":xs(384,!0),"A256CBC-HS512":xs(512,!0)});function hp(n,e){throw new Pt(`Invalid or unsupported "${n}" (JWE ${e}) header value`)}function Ti(n){return(typeof n=="string"?Io[n]:void 0)??hp("alg","Algorithm")}function Mr(n){return n.mode==="key-wrapping"||n.mode==="key-encryption"||n.mode==="key-agreement-with-key-wrapping"}function Sr(n){return(typeof n=="string"?Dv[n]:void 0)??hp("enc","Encryption Algorithm")}function up(n,e){if(n.algorithm.name!=="ECDH"&&n.algorithm.name!=="X25519")throw new TypeError("CryptoKey does not support this operation, its algorithm.name must be ECDH or X25519");nu(n,e)}async function Uv(n,e,t){let i=await br(e,Ti(n).subtle,"wrapKey",!0),r=await crypto.subtle.importKey("raw",t,{hash:"SHA-256",name:"HMAC"},!0,["sign"]);return new Uint8Array(await crypto.subtle.wrapKey("raw",r,i,"AES-KW"))}async function Nv(n,e,t){let i=await br(e,Ti(n).subtle,"unwrapKey",!0),r=await crypto.subtle.unwrapKey("raw",t,i,"AES-KW",{hash:"SHA-256",name:"HMAC"},!0,["sign"]);return new Uint8Array(await crypto.subtle.exportKey("raw",r))}function fp(n,e,t){iu(e,Ti(n).subtle,t),op(n,e)}async function pp(n,e,t,i){if(!(n instanceof Uint8Array)||n.length<8)throw new _e("PBES2 Salt Input must be 8 or more octets");if(!Number.isSafeInteger(t)||Math.sign(t)!==1)throw new _e("PBES2 Count Input must be a positive integer");let r=$n(yr(e),Uint8Array.of(0),n),s=parseInt(e.slice(13,16),10),o={hash:`SHA-${e.slice(8,11)}`,iterations:t,name:"PBKDF2",salt:r},a=await br(i,Ti(e).subtle,"deriveBits");return new Uint8Array(await crypto.subtle.deriveBits(o,a,s))}function au(n){return $n(Jl(n.length),n)}async function Fv(n,e,t){let i=e>>3,r=32,s=Math.ceil(i/r),o=new Uint8Array(s*r);for(let a=1;a<=s;a++){let c=await jf("SHA-256",$n(Jl(a),n,t));o.set(c,(a-1)*r)}return o.slice(0,i)}async function mp(n,e,t,i,r=new Uint8Array,s=new Uint8Array){up(n),up(e,"deriveBits");let o=$n(au(yr(t)),au(r),au(s),Jl(i)),a=new Uint8Array(await crypto.subtle.deriveBits({name:n.algorithm.name,public:n},e,n.algorithm.name==="X25519"?256:Math.ceil(parseInt(n.algorithm.namedCurve.slice(-3),10)/8)<<3));return Fv(a,i,o)}function gp(n){tc(n);let e=n.algorithm.namedCurve;if(e!=="P-256"&&e!=="P-384"&&e!=="P-521"&&n.algorithm.name!=="X25519")throw new Pt("ECDH with the provided key is not allowed or not supported by your javascript runtime")}function cc(n,e){let t=n[e];if(t!==void 0){if(typeof t!="string")throw new _e(`JOSE Header "${e}" (Agreement Party${e==="apu"?"U":"V"}Info) invalid`);return qn(t,e,_e)}}function xp(n,e){if(!(n===void 0||e===void 0||n.byteLength!==e.byteLength)){for(let t=0;t<n.byteLength;t++)if(n[t]!==e[t])return;throw new _e('JOSE Header "apu" and "apv" values must be distinct')}}function Ov(n){if(n===void 0)throw new _e("JWE Encrypted Key missing")}function dp(n){if(n!==void 0)throw new _e("Encountered unexpected JWE Encrypted Key")}function _p(n){if(n!==void 0&&n!==1/0&&(!Number.isSafeInteger(n)||n<1))throw new TypeError("maxPBES2Count must be a positive safe integer or Infinity")}async function yp(n,e,t,i,r,s){let{alg:o}=n,a=n.mode;if(a==="direct-encryption")return dp(i),t;let c=a==="direct-key-agreement";switch(c?dp(i):Ov(i),n.subtle.name){case"ECDH":{let{epk:l}=r;if(!Ei(l)||["d","k","p","q","dp","dq","qi","oth","priv"].some(g=>Object.hasOwn(l,g)))throw new _e('JOSE Header "epk" (Ephemeral Public Key) missing or invalid');gp(t);let h=await ru(n,l),u=cc(r,"apu"),d=cc(r,"apv");xp(u,d);let f=await mp(h,t,c?e.alg:o,c?e.cekBits:parseInt(o.slice(-5,-2),10),u,d);if(c)return f;t=f;break}case"RSA-OAEP":return tc(t),fp(o,t,"decrypt"),new Uint8Array(await crypto.subtle.decrypt("RSA-OAEP",t,i));case"PBKDF2":{if(typeof r.p2c!="number")throw new _e('JOSE Header "p2c" (PBES2 Count) missing or invalid');let l=s??1e4;if(r.p2c>l)throw new _e('JOSE Header "p2c" (PBES2 Count) out is of acceptable bounds');if(typeof r.p2s!="string")throw new _e('JOSE Header "p2s" (PBES2 Salt) missing or invalid');let h=qn(r.p2s,"p2s",_e);t=await pp(h,o,r.p2c,t);break}case"AES-GCM":{if(typeof r.iv!="string")throw new _e('JOSE Header "iv" (Initialization Vector) missing or invalid');if(typeof r.tag!="string")throw new _e('JOSE Header "tag" (Authentication Tag) missing or invalid');let l=qn(r.iv,"iv",_e),h=qn(r.tag,"tag",_e);if(l.byteLength!==12)throw new _e("Invalid Initialization Vector length");if(h.byteLength!==16)throw new _e("Invalid Authentication Tag length");return sc(Sr(o.slice(0,-2)),t,i,l,h,new Uint8Array)}}return Nv(o.slice(-6),t,i)}async function vp(n,e,t,i,r,s={}){let{alg:o,mode:a}=n,c=Mr(n);if(r!==void 0&&!c)throw new TypeError(`setContentEncryptionKey cannot be called with JWE "alg" (Algorithm) Header ${o}`);let l=await vr(a==="direct-encryption"?e:n,t,"encrypt");if(a==="direct-encryption")return[l,void 0,void 0];let h=c?r??Ro(e):void 0;h&&ic(h,e.cekBits);let u,d;switch(n.subtle.name){case"ECDH":{gp(l);let{apu:f,apv:g}=s;f!==void 0&&Ai(f,'"apu"'),g!==void 0&&Ai(g,'"apv"');let x=f??cc(i,"apu"),m=g??cc(i,"apv");xp(x,m);let p;s.epk!==void 0?p=await vr(n,s.epk,"decrypt"):p=(await crypto.subtle.generateKey(l.algorithm,!0,["deriveBits"])).privateKey;let A=crypto.subtle,w=p;if(!w.extractable){if(typeof A.getPublicKey!="function")throw new TypeError('CryptoKey for "epk" must be extractable');w=await A.getPublicKey(p,[])}let{x:S,y:T,crv:b,kty:M}=await A.exportKey("jwk",w),C=a==="direct-key-agreement",_=await mp(l,p,C?e.alg:o,C?e.cekBits:parseInt(o.slice(-5,-2),10),x,m),y={x:S,crv:b,kty:M};if(M==="EC"&&(y.y=T),d={epk:y},f!==void 0&&(d.apu=an(f)),g!==void 0&&(d.apv=an(g)),C)return[_,void 0,d];l=_;break}case"RSA-OAEP":{tc(l),fp(o,l,"encrypt"),u=new Uint8Array(await crypto.subtle.encrypt("RSA-OAEP",l,h));break}case"PBKDF2":{let{p2c:f=2048,p2s:g=crypto.getRandomValues(new Uint8Array(16))}=s;l=await pp(g,o,f,l),d={p2c:f,p2s:an(g)};break}case"AES-GCM":{let f=s.iv===void 0?crypto.getRandomValues(new Uint8Array(12)):s.iv;if(!(f instanceof Uint8Array))throw new TypeError('"iv" must be an instance of Uint8Array');let g=await rc(Sr(o.slice(0,-2)),h,l,f,new Uint8Array);u=g.ciphertext,d={iv:an(g.iv),tag:an(g.tag)}}}if(u??(u=await Uv(o.slice(-6),l,h)),!(u instanceof Uint8Array)||!u.byteLength)throw new TypeError("JWE key management algorithm did not produce an Encrypted Key");return[h,u,d]}function hc(n,e){if(n.zip!==void 0&&n.zip!=="DEF")throw new Pt('Unsupported JWE "zip" (Compression Algorithm) Header Parameter value.');if(n.zip!==void 0&&!e?.zip)throw new _e('JWE "zip" (Compression Algorithm) Header Parameter MUST be in a protected header.')}function bp(n){if(typeof globalThis[n]>"u")throw new Pt(`JWE "zip" (Compression Algorithm) Header Parameter requires the ${n} API.`)}async function Mp(n,e,t=1/0){let i=n.writable.getWriter();i.write(e).catch(()=>{}),i.close().catch(()=>{});let r=[],s=0,o=n.readable.getReader();for(;;){let{value:a,done:c}=await o.read();if(c)break;if(r.push(a),s+=a.byteLength,t!==1/0&&s>t)throw await o.cancel().catch(()=>{}),new _e("Decompressed plaintext exceeded the configured limit")}return $n(...r)}async function Sp(n){return bp("CompressionStream"),Mp(new CompressionStream("deflate-raw"),n)}async function wp(n,e){return bp("DecompressionStream"),Mp(new DecompressionStream("deflate-raw"),n,e)}function Bv(n){let{protected:e,ciphertext:t,iv:i,tag:r,aad:s}=n,o;return e!==void 0&&(o=np(e,_e,"JWE Protected Header is invalid")),[o,qn(t,"ciphertext",_e),i!==void 0?qn(i,"iv",_e):void 0,r!==void 0?qn(r,"tag",_e):void 0,tp((e??"")+(s!==void 0?`.${s}`:""),"aad",_e)]}function Ap(n){let e=n&&eu("keyManagementAlgorithms",n.keyManagementAlgorithms),t=n&&eu("contentEncryptionAlgorithms",n.contentEncryptionAlgorithms),{crit:i,maxPBES2Count:r,maxDecompressedLength:s}=n??{};_p(r);let o=s??25e4;if(o!==0&&o!==1/0&&(!Number.isSafeInteger(o)||o<1))throw new TypeError("maxDecompressedLength must be 0, a positive safe integer, or Infinity");return[e,t,i,r,s]}async function kv(n,e,t,i=Bv(n)){let[r,s,o,a,c]=i,{header:l,unprotected:h,aad:u}=n,d;if(l!==void 0||h!==void 0){if(!Kl(r,l,h))throw new _e("JWE Protected, JWE Unprotected Header, and JWE Per-Recipient Unprotected Header Parameter names must be disjoint");d={...r,...l,...h}}else d=r??{};let[f,g,x,m,p]=e,{encrypted_key:A}=n;jl(_e,Zl,x,r,d),hc(d,r);let{alg:w,enc:S}=d;if(typeof w!="string"||!w)throw new _e("missing JWE Algorithm (alg) in JWE Header");let T=Io[w];if(A===""&&(!T||!Mr(T)))throw new _e("JWE Encrypted Key incorrect type");let b=T?.mode==="integrated-encryption";if(!b&&(typeof S!="string"||!S))throw new _e("missing JWE Encryption Algorithm (enc) in JWE Header");if(f&&!f.has(w)||!f&&w.startsWith("PBES2"))throw new ds('"alg" (Algorithm) Header Parameter value not allowed');let M;if(b){if(S!==void 0)throw new _e('JWE "enc" (Encryption Algorithm) Header Parameter must not be present for integrated encryption');if(o?.byteLength)throw new _e("JWE Initialization Vector must be empty for integrated encryption");if(a?.byteLength)throw new _e("JWE Authentication Tag must be empty for integrated encryption")}else{if(g&&!g.has(S))throw new ds('"enc" (Encryption Algorithm) Header Parameter value not allowed');M=Sr(S)}let C;if(A!==void 0)try{C=qn(A,"encrypted_key",_e)}catch(L){if(!T||!Mr(T))throw L;C=new Uint8Array}let _=!1;typeof t=="function"&&(t=await t(structuredClone(r),structuredClone(n)),_=!0);let y=T??Ti(w);Mr(y)&&C===void 0&&(C=new Uint8Array);let R=await vr(y.mode==="direct-encryption"?M:y,t,"decrypt"),I;if(y.mode==="integrated-encryption")I=await y.decrypt(R,C,s,c,r,d);else{let L=M,U;try{U=await yp(y,L,R,C,d,m),Mr(y)&&U instanceof Uint8Array&&U.byteLength<<3!==L.cekBits&&(U=Ro(L))}catch(B){if(B instanceof TypeError||B instanceof _e||B instanceof Pt)throw B;U=Ro(L)}I=await sc(L,U,s,o,a,c)}if(d.zip==="DEF"){let L=p??25e4;if(L===0)throw new Pt('JWE "zip" (Compression Algorithm) Header Parameter is not supported.');I=await wp(I,L).catch(U=>{throw U instanceof _e||U instanceof Pt?U:new _e("Failed to decompress plaintext",{cause:U})})}return{plaintext:I,...r&&{protectedHeader:r},...u!==void 0&&{additionalAuthenticatedData:qn(u,"aad",_e)},...h&&{sharedUnprotectedHeader:h},...l&&{unprotectedHeader:l},..._&&{key:R}}}async function Ep(n,e,t){if(n instanceof Uint8Array&&(n=Yl.decode(n)),typeof n!="string")throw new _e("Compact JWE must be a string or Uint8Array");let{0:i,1:r,2:s,3:o,4:a,length:c}=n.split(".");if(c!==5)throw new _e("Invalid Compact JWE");return kv({ciphertext:o,iv:s||void 0,protected:i,tag:a||void 0,encrypted_key:r||void 0},e,t)}async function lu(n,e,t){return Ep(n,Ap(t),e)}function Tp(n,e,t){if(!Kl(n,e,t))throw new _e("JWE Protected, JWE Shared Unprotected and JWE Per-Recipient Header Parameter names must be disjoint")}function zv(n,e,t=!1){if(!n[1]&&!n[2]&&!n[3])throw new _e("either setProtectedHeader, setUnprotectedHeader, or sharedUnprotectedHeader must be called before #encrypt()");e!==void 0&&(n[8]=e?.crit);let[,i,r,s,o,a,c,l,h]=n;if(o!==void 0&&Ai(o,"JWE Additional Authenticated Data"),a!==void 0&&Ai(a,"JWE Content Encryption Key"),c!==void 0&&Ai(c,"JWE Initialization Vector"),!t&&i!==void 0&&(i=Ql(_e,i)[0],n[1]=i),r!==void 0&&(r=Ql(_e,r)[0],n[2]=r),!t&&s!==void 0&&(s=Ql(_e,s)[0],n[3]=s),l!==void 0&&!Ei(l))throw new TypeError("JWE Key Management Parameters must be an object");Tp(i,r,s);let u={...i,...r,...s};ip(_e,i),jl(_e,Zl,h,i,u),hc(u,i);let{alg:d,enc:f}=u;if(typeof d!="string"||!d)throw new _e('JWE "alg" (Algorithm) Header Parameter missing or invalid');let g=Io[d];if(g?.mode==="integrated-encryption"){if(f!==void 0)throw new _e('JWE "enc" (Encryption Algorithm) Header Parameter must not be present for integrated encryption');if(a!==void 0)throw new TypeError(`setContentEncryptionKey cannot be called with JWE "alg" (Algorithm) Header ${d}`);if(c!==void 0)throw new TypeError(`setInitializationVector cannot be called with JWE "alg" (Algorithm) Header ${d}`);return[u,void 0,g]}if(typeof f!="string"||!f)throw new _e('JWE "enc" (Encryption Algorithm) Header Parameter missing or invalid');return[u,Sr(f),g]}async function Vv(n,e,t){let[i,r,s]=e,[o,a,c,l,h,u,d,f,,g]=n,x=a,m=c,p=s??Ti(i.alg),A,w,S;p.mode==="integrated-encryption"?S=await vr(p,t,"encrypt"):[S,A,w]=await vp(p,r,t,i,u,f),w&&(g?m=m?{...m,...w}:w:x=x?{...x,...w}:w,Tp(x,m,l));let T=x?an(JSON.stringify(x)):"",b=h?.byteLength?an(h):void 0,M=yr(b?`${T}.${b}`:T),C=o;i.zip==="DEF"&&(C=await Sp(C).catch(L=>{throw L instanceof Pt?L:new _e("Failed to compress plaintext",{cause:L})}));let _,y,R;p.mode==="integrated-encryption"?[A,_]=await p.encrypt(S,C,M,x,i,f):{ciphertext:_,tag:y,iv:R}=await rc(r,C,S,d,M);let I={ciphertext:an(_)};return R&&(I.iv=an(R)),y&&(I.tag=an(y)),A?.byteLength&&(I.encrypted_key=an(A)),b&&(I.aad=b),x&&(I.protected=T),l&&(I.unprotected=l),m&&(I.header=m),I}async function Cp(n,e,t){return Vv(n,zv(n,t),e)}function Rp(n){return[n.protected,n.encrypted_key,n.iv,n.ciphertext,n.tag].join(".")}var bn,Po=class{constructor(e){Pu(this,bn);Ai(e,"plaintext"),Lu(this,bn,[e])}setContentEncryptionKey(e){return Co(Zn(this,bn)[5],"setContentEncryptionKey"),Zn(this,bn)[5]=e,this}setInitializationVector(e){return Co(Zn(this,bn)[6],"setInitializationVector"),Zn(this,bn)[6]=e,this}setProtectedHeader(e){return Co(Zn(this,bn)[1],"setProtectedHeader"),Zn(this,bn)[1]=e,this}setKeyManagementParameters(e){return Co(Zn(this,bn)[7],"setKeyManagementParameters"),Zn(this,bn)[7]=e,this}async encrypt(e,t){return Rp(await Cp([...Zn(this,bn)],e,t))}};bn=new WeakMap;var Ip=new TextEncoder,Gv={alg:"dir",enc:"A256GCM"},cu=16*1024,hu=()=>({selected:[],info:"",sample:!1,rows:[],order:"",reply:""});async function Pp(n){let e=await fetch("/kit",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(n)});if(!e.ok)throw Error("\u7121\u6CD5\u6253\u5305\u9019\u4EFD\u5217\u5370\u6A94\u3002");uu(await e.blob(),"corner-R03.zip")}function uu(n,e){let t=document.createElement("a");t.href=URL.createObjectURL(n),t.download=e,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),3e4)}async function Lp(n,e){if(n.proof.web)throw Error("\u5BE6\u4F5C\u7248\u8ACB\u4F7F\u7528\u6821\u6A23\u548C\u81EA\u5DF1\u7684\u7A0B\u5F0F\u3002");let t=n.lab,i=n.proof.job;if(!globalThis.crypto?.subtle)throw Error("\u700F\u89BD\u5668\u6C92\u6709\u63D0\u4F9B Web Crypto\u3002\u53EF\u4EE5\u4E0B\u8F09\u6750\u6599\u5305\uFF0C\u6539\u7528\u81EA\u5DF1\u7684\u7A0B\u5F0F\u3002");if(t.selected.length!==3)throw Error("\u8ACB\u9078\u6EFF\u4E09\u5377\u7D19\u3002");let r=t.info.trim();if(!r)throw Error("\u8ACB\u586B\u5165 info\u3002\u683C\u5F0F\u53EF\u4EE5\u67E5\u300C\u6A94\u6848\u898F\u683C\u300D\u3002");let s=new Uint8Array(48);t.selected.forEach((u,d)=>s.set(To.decode(i.reels[u]),16*d));let o=await crypto.subtle.importKey("raw",s,"HKDF",!1,["deriveKey"]),a=await crypto.subtle.deriveKey({name:"HKDF",hash:"SHA-256",salt:To.decode(i.salt),info:Ip.encode(r)},o,{name:"AES-GCM",length:256},!1,["encrypt","decrypt"]);if(e==="seal"){let u=wr(t);if(!t.rows.length||u.length!==t.rows.length||new Set(u).size!==u.length)throw Error("\u6BCF\u4E00\u7B46\u7DE8\u865F\u90FD\u8981\u7528\u4E00\u6B21\u3002");let d=u.map(g=>t.rows.find(x=>x[0]===g));if(d.some(g=>!g))throw Error("\u6709\u500B\u7DE8\u865F\u4E0D\u5728\u539F\u7A3F\u88E1\u3002\u8ACB\u6838\u5C0D id\u3002");let f=`id,next,x,y
`+d.map(g=>g.join(",")).join(`
`)+`
`;t.reply=await new Po(Ip.encode(f)).setProtectedHeader(Gv).encrypt(a);return}let c;try{let u=await lu(e==="sample"?i.sample:i.queue,a,{keyManagementAlgorithms:["dir"],contentEncryptionAlgorithms:["A256GCM"]});c=new TextDecoder("utf-8",{fatal:!0}).decode(u.plaintext)}catch{throw Error("GCM \u9A57\u8B49\u5931\u6557\u3002\u8ACB\u6838\u5C0D\u8B80\u6A94\u8A2D\u5B9A\u3002")}if(e==="sample"){if(c!==`R-03 READY
`)throw Error("\u8A66\u5370\u55AE\u548C\u539F\u7A3F\u4E0D\u7B26\u3002");t.sample=!0;return}let[l,...h]=c.trimEnd().split(/\r?\n/);if(l!=="id,next,x,y"||!h.length||h.some(u=>!/^(?:[A-Z]{2}|START),(?:[A-Z]{2})?,\d{1,2},\d{1,2}$/.test(u)))throw Error("\u5217\u5370\u6A94\u7684\u6B04\u4F4D\u4E0D\u9F4A\u3002");t.rows=h.map(u=>u.split(",")),t.order="",t.info=""}var wr=n=>n.order.trim().toUpperCase().split(/[\s,，]+/).filter(Boolean);function uc(n){if(n.page.ink)return n.page.ink;if(n.view!=="bench"||!n.lab.rows.length)return[];let{lab:e}=n,t=wr(e);return(t.length?t.map(r=>e.rows.find(s=>s[0]===r)).filter(Boolean):e.rows).map(r=>[Number(r[2]),Number(r[3])])}function Lo(n){return`<svg viewBox="0 0 100 100" aria-label="\u5370\u982D\u8DEF\u7DDA" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round"><polyline pathLength="1" stroke-width="2.4" points="${n.map(e=>e.join(",")).join(" ")}"/><g fill="currentColor">${n.map(([e,t])=>`<circle cx="${e}" cy="${t}" r="1.6"/>`).join("")}</g></svg>`}function Hv(n){let{dates:e,job:t}=n.proof,i=We(JSON.stringify({web:!0,dates:e,job:t}));return`<div class="webproof">
    <div class="proof-label"><span>WordPress\u3000\uFF0F\u3000\u6587\u7AE0\u6821\u6A23</span><code>${We(t.layout.slice(0,7))}</code></div>
    <h3>\u6709\u4F86\u6709\u56DE</h3>
    <p>\u6211\u628A\u6211\u5011\u7684\u5C0D\u8A71\u5370\u6210\u4E86\u7968\u6839\u3002\u4E00\u4EBA\u7559\u4E00\u534A\u3002</p>
    <div class="turns">
      <form id="proof" method="post" action="/proof" target="_blank" rel="noopener">
        <input type="hidden" name="proof" value="${i}">
        <button type="submit" class="primary" title="\u5728\u65B0\u5206\u9801\u958B\u555F\u6821\u6A23">\u6253\u958B\u6821\u6A23 ${It("right")}</button>
      </form>
      ${Re("kit",It("save")+" \u4E0B\u8F09 ZIP")}
    </div>
    </div>
    ${Dn("\u6253\u958B\u6821\u6A23\u5F8C\uFF0C\u53EF\u4EE5\u7528\u700F\u89BD\u5668\u7684\u958B\u767C\u8005\u5DE5\u5177\u5BEB\u7A0B\u5F0F\u3002ZIP \u88E1\u53E6\u9644 JavaScript \u548C Python \u8D77\u59CB\u7A0B\u5F0F\u3002")}`}function Dp(n){let e=We(n.lab.reply),t=n.proof.web,i=t?Hv(n):`<div class="choice"><strong>\u81EA\u5DF1\u5BEB\u7A0B\u5F0F</strong>
    ${Dn("\u6750\u6599\u5305\u5167\u6709\u5169\u4EFD JWE\u3001\u683C\u5F0F\u8AAA\u660E\u548C Python \u8D77\u59CB\u7A0B\u5F0F\u3002\u4E5F\u53EF\u4EE5\u7528\u5225\u7684\u8A9E\u8A00\u3002")}
    <div class="turns">${Re("kit",It("save")+" \u4E0B\u8F09 ZIP")}${Re("spec","\u6A94\u6848\u898F\u683C")}</div></div>`;return Dt(t?"R\u201303\u3000/\u3000WEB":"R\u201303\u3000/\u3000JWE","\u5217\u5370\u4F47\u5217")+`<div class="scroll prose press">
    <p>\u5217\u5370\u6A94\u88E1\u7684\u5EA7\u6A19\u9806\u5E8F\u4E82\u4E86\u3002\u8ACB\u9084\u539F\u5370\u982D\u8D70\u904E\u7684\u8DEF\u7DDA\uFF0C\u52A0\u5BC6\u5F8C\u4EA4\u56DE\u4F86\u3002</p>
    ${i}
    ${ai(n,!0)}
    <div class="choice"><label for="reply">\u4EA4\u56DE reply.jwe</label>
    <textarea id="reply" spellcheck="false" maxlength="${cu}" placeholder="\u8CBC\u4E0A\u52A0\u5BC6\u5F8C\u7684 JWE\uFF0C\u6216\u5F9E\u4E0B\u65B9\u9078\u64C7\u6A94\u6848\u3002" rows="3">${e}</textarea>
    <div class="turns">${Re("import-job","\u9078\u64C7 .jwe \u6A94")}${e?Re("save-job","\u53E6\u5B58\u56DE\u50B3\u6A94"):""}</div>
    <input id="replyFile" type="file" accept=".jwe" hidden>
    </div>
    ${t?"":Dn("\u5DE5\u4F5C\u53F0\u53EF\u4EE5\u76F4\u63A5\u89E3\u5BC6\u3001\u6392\u5217\u5EA7\u6A19\u548C\u52A0\u5BC6\u3002")}
    </div><footer>${t?Re("spec","\u6A94\u6848\u898F\u683C"):Re("bench","\u958B\u5DE5\u4F5C\u53F0")}${pt("send-job","\u4EA4\u7D66\u5370\u8868\u6A5F",e?"":"disabled")}</footer>`}function Up(n){return`<div class="prose spec">
    ${n?`<p>\u6BCF\u5F35\u7968\u6839\u7684\u7D19\u689D\u4E0A\u6709 16 \u500B <code>&lt;data&gt;</code> \u5143\u7D20\u3002\u6BCF\u500B <code>value</code> \u90FD\u662F\u5341\u9032\u4F4D\u7684\u4E00\u500B\u4F4D\u5143\u7D44\u3002\u6309\u7D19\u672C\u7684\u7248\u9762\u5F9E\u5DE6\u5230\u53F3\u8B80\uFF0C\u4F9D\u7968\u6839 A\u3001B\u3001C \u7684\u9806\u5E8F\u63A5\u6210 48 bytes \u7684 IKM\u3002</p>
    <p>\u6821\u6A23\u88E1\u7684 <code>#job</code> \u548C\u4E0B\u8F09\u5305\u7684 <code>job.json</code> \u5B58\u6709\u540C\u4E00\u4EFD\u8CC7\u6599\u3002\u53EF\u5728\u6821\u6A23\u5206\u9801\u7684\u958B\u767C\u8005\u5DE5\u5177\u88E1\u4F7F\u7528 <code>window.R03</code>\uFF0C\u6216\u89E3\u58D3\u7E2E\u5F8C\u7DE8\u8F2F <code>starter.js</code>\uFF0C\u91CD\u65B0\u6574\u7406 <code>proof.html</code>\u3002</p>`:"<p>\u5728 <code>job.json</code> \u7684 <code>reels</code> \u88E1\uFF0C\u4F9D\u7968\u6839 A\u3001B\u3001C \u7684\u65E5\u671F\u5404\u53D6\u4E00\u6BB5\u3002\u4E09\u6BB5\u5206\u5225\u505A Base64url \u89E3\u78BC\uFF0C\u518D\u628A\u4F4D\u5143\u7D44\u63A5\u6210 48 bytes \u7684 IKM\u3002</p>"}
    <p>\u4E3B\u6A5F\u63A1\u7528 <strong>JWE Compact</strong>\u3002\u8B80\u6A94\u548C\u56DE\u50B3\u90FD\u9078 <code>alg=dir</code>\u3001<code>enc=A256GCM</code>\u3002</p>
    <p>\u7528 <strong>HKDF-SHA-256</strong> \u884D\u751F 32 bytes\u3002salt \u8981\u5148\u505A Base64url \u89E3\u78BC\uFF0Cinfo \u53D6\u4E0B\u8868\u5B57\u4E32\u7684 UTF-8 \u4F4D\u5143\u7D44\u3002</p>
    <table><tbody><tr><th>\u8B80\u6A94</th><td><code>R03/read</code></td></tr><tr><th>\u56DE\u50B3</th><td><code>R03/print</code></td></tr></tbody></table>
    <p>\u8A66\u5370\u55AE <code>sample.jwe</code> \u7684\u660E\u6587\u662F <code>R-03 READY</code> \u52A0\u4E0A\u4E00\u500B LF\u3002\u5217\u5370\u6A94 <code>queue.jwe</code> \u7684\u660E\u6587\u662F UTF-8 CSV\u3002</p>
    <p>\u6BCF\u4E00\u5217\u8A18\u9304\u4E00\u500B\u843D\u7B46\u9EDE\u3002<code>id</code> \u662F\u7DE8\u865F\uFF0C<code>next</code> \u662F\u4E0B\u4E00\u9EDE\u7684\u7DE8\u865F\uFF0C\u7D42\u9EDE\u7559\u7A7A\u3002<code>x</code> \u548C <code>y</code> \u662F\u5EA7\u6A19\u3002</p>
    <p>\u56DE\u50B3\u7684 CSV \u5FC5\u9808\u4FDD\u7559\u6A19\u984C\u5217\u548C\u5168\u90E8\u8CC7\u6599\uFF0C\u53EA\u8ABF\u6574\u5404\u5217\u7684\u9806\u5E8F\u3002\u8ACB\u7528\u65B0\u7684\u96A8\u6A5F IV \u52A0\u5BC6\uFF0C\u8F38\u51FA\u4E00\u884C JWE\u3002</p>
    ${n?Dn("\u4E0A\u50B3 reply.jwe\uFF0C\u6216\u8CBC\u4E0A\u6574\u884C JWE\u3002\u8A66\u5370\u55AE\u53EA\u7528\u4F86\u6838\u5C0D\u8B80\u6A94\u7D50\u679C\u3002"):Dn("\u5DE5\u4F5C\u53F0\u6703\u8655\u7406 Base64url\u3001CSV \u683C\u5F0F\u3001IV \u548C JWE \u6A19\u982D\u3002")}
  </div><footer>${pt("close","\u95DC\u9589\u898F\u683C")}</footer>`}function Np(n){let{selected:e,sample:t,rows:i,info:r,order:s}=n.lab,o=n.proof.job,a=`<label class="info">info<input id="info" maxlength="64" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="\u5340\u5206\u5927\u5C0F\u5BEB" value="${We(r)}"></label>`,c=i.length?`
    <p>\u9EDE\u9078\u8868\u683C\u88E1\u7684\u7DE8\u865F\uFF0C\u6216\u76F4\u63A5\u8F38\u5165\u6392\u5217\u9806\u5E8F\u3002\u6BCF\u7B46\u8CC7\u6599\u90FD\u8981\u7528\u4E00\u6B21\u3002</p>
    <div class="trail"><div id="path">${Lo(uc(n))}</div><div><label for="order">\u5370\u982D\u9806\u5E8F\u3000<output id="total">${wr(n.lab).length} / ${i.length}</output></label>
    <textarea id="order" spellcheck="false" maxlength="130" rows="2" placeholder="\u7DE8\u865F\u4E4B\u9593\u7528\u7A7A\u683C\u9694\u958B">${We(s)}</textarea></div></div>
    <div class="turns">${Re("undo","\u9000\u4E00\u7B46")}${Re("empty","\u6E05\u9664\u9806\u5E8F")}</div>
    <div class="csv"><div class="csvrow"><span>id</span><span>next</span><span>x</span><span>y</span></div>
    ${i.map(([l,h,u,d])=>Re("point",`<span>${We(l)}</span><span>${We(h)}</span><span>${We(u)}</span><span>${We(d)}</span>`,"csvrow",`data-row="${We(l)}" aria-pressed="${wr(n.lab).includes(l)}"`)).join("")}</div>
    ${a}${Re("decrypt-again","\u56DE\u5230\u89E3\u5BC6\u8A2D\u5B9A","under")}
    `:`
    <p>\u9EDE\u9078\u4E09\u5377\u7D19\u4F86\u8A2D\u5B9A\u9806\u5E8F\u3002\u518D\u9EDE\u4E00\u6B21\u53EF\u4EE5\u53D6\u6D88\u3002</p>
    ${ai(n,!0)}
    <div class="spools">
    ${Object.keys(o.reels).sort().map(l=>Re("reel",`<strong>${We(l)}</strong><samp>${We(o.reels[l])}</samp><b>${"ABC"[e.indexOf(l)]||"\uFF0B"}</b>`,"reel",`data-date="${We(l)}" aria-pressed="${e.includes(l)}"`)).join("")}
    </div>
    <div class="salt"><code>salt</code> <samp>${We(o.salt)}</samp></div>
    <p>HKDF-SHA-256\u3000\uFF0F\u300032 bytes</p>
    ${a}
    ${Re("sample",t?"\u2713\u3000R-03 READY":"\u9A57\u8B49 sample.jwe")}
    `;return Dt("WEB CRYPTO\u3000/\u3000A256GCM",i.length?"\u63A5\u56DE\u5370\u982D\u8DEF\u7DDA":"\u89E3\u958B\u5217\u5370\u6A94","press")+`<div class="scroll prose work">${c}</div>
      <footer>${Re("spec","\u6A94\u6848\u898F\u683C")}${i.length?pt("seal","\u52A0\u5BC6\u56DE\u50B3\u6A94"):pt("unseal","\u89E3\u958B queue.jwe")}</footer>`}function dc(n){let e=n.view==="desk"&&n.step==="read"&&!n.seen,t=n.page.start.lines[1],i=n.page.ticket?"\u6700\u5F8C\u4E00\u9801\u5B8C\u6210\u4E86":"\u88DC\u5B8C\u6700\u5F8C\u4E00\u9801",r=n.page.draft?`\u7D19\u4EBA\u653E\u5728\u4E86\u300C${on[n.proof.pawn-1]}\u300D\u3002${n.page.ticket?"\u7FFB\u5230\u6700\u5F8C\u4E00\u9801\uFF0C\u5C31\u80FD\u53D6\u4E0B\u7968\u6839\u3002":$l(n)[0]}`:"\u963F\u54F2\u56DE\u8A0A\u606F\u6642\uFF0C\u4EBA\u5728\u54EA\u88E1\uFF1F\u627E\u51FA\u90A3\u500B\u5730\u65B9\uFF0C\u628A\u4ED6\u7684\u7D19\u4EBA\u653E\u4E0A\u53BB\u3002";return`<article class="booklet ${e?"opening":""}">
    <header>
      <div class="dateline"><span>\u4E5D\u6708\u4E8C\u5341\u4E94\u65E5</span><time>19:51</time></div>
      <h2 id="dialogTitle">\u90A3\u901A\u6C92\u8B1B\u6210\u7684\u96FB\u8A71</h2>
      <svg class="skyline" viewBox="0 0 420 59" preserveAspectRatio="none" aria-hidden="true">
        <circle cx="293" cy="27" r="16" fill="#f8cd86"/>
        <path fill="#456361" d="M0 29l52 8 40-19 59 20 54-9 32 5 50-14 29 7 40-12 64 17v27H0z"/>
        <path fill="#284d4b" d="M0 37l80-4 39 12 67-17 62 15 55-12 35 3 53-13 29 3v35H0z"/>
        <path fill="#122e30" stroke="#dfb779" stroke-width=".85" d="M-1 22h18v13h11V9h25v31h15V29h19v16h29V34h13v7h18V26h14v18h11V18h24v32h28V37h15V24h20v19h11V33h11v17h31V29h16V15h22v28h10V32h17V5h22v32h22v24H-1z"/>
        <path stroke="#face8a" stroke-width="3" stroke-dasharray="3 4" d="M5 30h9m20-14h15m-15 7h5m0 7h10m25 6h9m69-3h4m23-8h14m-7 7h6m-13 7h8m42 5h6m10-13h12m-10 6h6m82-15h12m-5 7h4m-30 6h6m61-23h8m-8 7h12m-5 8h5m-12 7h5m-22 5h9"/>
      </svg>
    </header>
    <div class="leaf">
      <div class="excerpt"><span>${We(t.who)} <time>${We(t.time)}</time></span><q>${We(t.text)}</q></div>
      <p>\u963F\u54F2\u9694\u4E86\u5341\u4E5D\u5206\u9418\u624D\u56DE\u5979\u3002\u90A3\u665A\u7684\u5C0D\u8A71\u5370\u5728\u684C\u4E0A\u7684\u7ACB\u9AD4\u66F8\u88E1\uFF0C\u963F\u54F2\u7684\u7D19\u4EBA\u9084\u593E\u5728\u66F8\u9801\u9593\u3002</p>
      <h3>${It("book")}${i}</h3>
      <p>${r}</p>
    </div>
    <footer>${e?Re("close","\u5148\u770B\u66F8\u684C")+pt("phone","\u62FF\u8D77\u624B\u6A5F","autofocus"):pt("close","\u7E7C\u7E8C\u73A9","autofocus")}</footer>
  </article>`}function Op(n){return`<div class="imprint-places"><span>\u925B\u7B46\u8A18\u865F<strong>${on[n.proof.guess-1]}</strong></span>
    <span>\u6700\u5F8C\u58D3\u5370<strong>${on[n.proof.pawn-1]}</strong></span></div>`}function Fp(n){return n.printed?Dt("CORNER  /  R\u201303","\u5370\u8868\u6A5F")+`<div class="scroll prose">${ai(n)}
    <samp class="printout">print ${n.proof.dates.join(" ")}<br>\u900F\u660E\u7247\u5DF2\u9001\u5230\u51FA\u7D19\u53E3\u3002</samp>
    <div class="imprint">${Lo(n.page.ink)}<small>\u5370\u982D\u8DEF\u7DDA\u3000${n.page.ink.length} \u500B\u843D\u7B46\u9EDE</small></div>
    </div><footer>${pt("book","\u628A\u900F\u660E\u7247\u653E\u5230\u66F8\u4E0A")}</footer>`:Dt("CORNER  /  R\u201303","\u4E3B\u6A5F")+`<div class="scroll prose terminal">
    ${ai(n,!0)}
    <p>\u4F9D\u7968\u6839 A\u3001B\u3001C \u7684\u9806\u5E8F\u8F38\u5165\u65E5\u671F\uFF0C\u6708\u548C\u65E5\u5404\u5BEB\u5169\u78BC\u3002</p>
    <samp>print MMDD MMDD MMDD</samp>
    <div id="log" aria-live="polite">${n.log.map(e=>"<samp>"+We(e)+"</samp>").join("")}</div>
    <form id="shell"><label><span>\u203A</span><input id="cmd" placeholder="help" maxlength="64" aria-label="\u8F38\u5165\u5370\u8868\u6A5F\u6307\u4EE4" spellcheck="false" autocorrect="off" autocapitalize="off" autocomplete="off" value="${We(n.cmd)}"></label>
    <button type="submit" class="primary" aria-label="\u57F7\u884C">\u57F7\u884C</button></form>
    ${Dn("\u8F38\u5165 help \u53EF\u4EE5\u67E5\u770B\u6307\u4EE4\u3002")}
  </div><footer>${Re("desk","\u56DE\u66F8\u684C")}${pt(n.page.stage==="read"?"phone":"search","\u770B\u624B\u6A5F")}</footer>`}function Wv(n){if(n.view==="window")return Dt("09 / 25\u3000\u300019:50","\u7A97\u88E1\u6709\u5149")+`<div class="scroll prose">
    ${n.proof.guess!==n.pawn?`<div class="pencil">\u925B\u7B46\u8A18\u865F\u3000<s>${on[n.proof.guess-1]}</s></div>`:""}
    <div class="stamp">\u2605\u3000${on[n.pawn-1]}</div>
    </div>
    <footer>${pt("draft","\u63A8\u958B\u7A97\u6236")}</footer>`;if(n.view==="align"){let t=(r,s,o)=>Re(r,It(r),"tool",`aria-label="${s}" title="${s}" ${o?"disabled":""}`),i=n.film;return Dt("09 / 25\u3000\u3000\u900F\u660E\u7247","\u4E09\u6B21\u78B0\u9762")+`<div class="scroll prose alignment">
    ${ai(n,!0)}
    <p>\u6BCF\u5F35\u7968\u6839\u5C0D\u61C9\u4E00\u500B\u78B0\u9762\u7684\u5730\u9EDE\u3002\u661F\u865F\u7559\u7D66\u963F\u54F2\u3002</p>
    <div class="turns">${Re("turn",It("turn")+" \u8F49\u4E5D\u5341\u5EA6")}${Re("flip",It("flip")+" \u7FFB\u9762")}</div>
    <div class="directions">${t("left","\u5F80\u5DE6\u79FB",!i.x)}${t("up","\u5F80\u4E0A\u79FB",!i.y)}${t("down","\u5F80\u4E0B\u79FB",!!i.y)}${t("right","\u5F80\u53F3\u79FB",!!i.x)}</div>
    <p class="position">\u7D19\u4EBA\u3000<strong>${on[n.pawn-1]}</strong>\u3000\u3000\u2605\u3000<strong>${on[wi(n.film)[3]-1]}</strong></p>
    ${Dn("\u9EDE\u5730\u540D\u79FB\u52D5\u7D19\u4EBA\u3002\u62D6\u66F3\u900F\u660E\u7247\u6216\u6309\u65B9\u5411\u9375\u53EF\u4EE5\u632A\u52D5\u6574\u5F35\u3002")}
    </div><footer>${Re("search",It("phone")+" \u7FFB\u820A\u8A0A\u606F")}${pt("stamp","\u58D3\u5370")}</footer>`}let e=n.page.stage==="read";return Dt("09 / 25\u3000\u300019:50","\u963F\u54F2\u5728\u54EA\u88E1\u56DE\u8A0A\u606F\uFF1F")+`<div class="scroll prose">
    <div class="snippet">${Un(n.page.start)}</div>
    <p>${e?"\u5148\u731C\u731C\u770B\u3002\u9EDE\u4E00\u4E0B\u5730\u540D\uFF0C\u628A\u963F\u54F2\u7684\u7D19\u4EBA\u653E\u4E0A\u53BB\u3002\u7528\u925B\u7B46\u505A\u7684\u8A18\u865F\uFF0C\u4E4B\u5F8C\u9084\u80FD\u6539\u3002":"\u9EDE\u4E00\u4E0B\u5730\u540D\uFF0C\u5C31\u80FD\u632A\u52D5\u963F\u54F2\u7684\u7D19\u4EBA\u3002"}</p>
    <div class="position">\u7D19\u4EBA\u3000<strong>${n.pawn?on[n.pawn-1]:"\u9084\u5728\u624B\u4E0A"}</strong></div>
    </div>
    <footer>${e?Re("phone","\u770B\u624B\u6A5F"):Re("search","\u7FFB\u820A\u8A0A\u606F")}
    ${e?pt("guess","\u7528\u925B\u7B46\u8A18\u4E0B\u4F86",n.pawn?"":"disabled"):pt("note","\u770B\u4FBF\u689D")}</footer>`}function Xv(n){let{At:e,Title:t,Body:i,Opening:r}=n.page.draft,s=n.page.record;return Dt("WordPress\u3000/\u3000\u89D2\u843D","\u7DE8\u8F2F\u6587\u7AE0")+`<div class="scroll prose article">
    <div class="wpstatus">\u8349\u7A3F\u3000\u3000\u4E0A\u6B21\u5132\u5B58\u65BC ${We(e)}</div>
    <h3>${We(t)}</h3>
    <p>${We(r)}</p>${i.split(`

`).map(o=>"<p>"+We(o)+"</p>").join("")}
    <div class="history">${We(s.At.slice(5).replace("-","/"))}\u3000${We(s.What)}\u3000${We(s.Note)}</div>
    </div><footer>${pt("thread","\u62BD\u51FA\u66F8\u88E1\u7684\u62C9\u9801")}</footer>`}function $v(n){return Dt("09 / 18\u3000\u3000\u62C9\u9801","\u5C0F\u82B8\u56DE\u5BB6\u7684\u8DEF")+`<div class="instructions">\u963F\u54F2\u966A\u5979\u8D70\u4E86\u591A\u4E45\uFF1F\u9078\u5169\u53E5\u8A0A\u606F\uFF0C\u6A19\u51FA\u9019\u6BB5\u8DEF\u7684\u8D77\u9EDE\u548C\u7D42\u9EDE\u3002</div>
    <div class="scroll messages">${Un(n.page.monday,{choices:n.lines,selectable:!0})}</div>
    <footer><span id="rangeText">${du(n)}</span>${pt("attach","\u88DD\u4E0A\u62C9\u9801",n.lines.length===2?"":"disabled")}</footer>`}function du(n){let e=n.lines.map(t=>n.page.monday.lines.find(i=>i.id===t)?.time||"\u2014");return(e[0]||"--:--")+"\u3000\u2192\u3000"+(e[1]||"--:--")}function Bp(n,e){let t=Math.round((n?e.opposite:e.walk)*100),i=n?["19:50","19:51"]:e.proof.lines.map(r=>e.page.monday.lines.find(s=>s.id===r).time);return`<div class="mechanism">
   <label for="handle">${n?"\u628A\u5C0F\u82B8\u9019\u4E00\u9762\u7684\u7D19\u689D\u62C9\u51FA\u4F86\u3002":"\u628A\u7D19\u689D\u5F80\u53F3\u62C9\uFF0C\u966A\u5979\u8D70\u56DE\u53BB\u3002"}</label>
   <output id="clock">${Xl(...i,t/100)}</output>
   <input id="handle" type="range" min="0" max="100" value="${t}" aria-label="${n?"\u5C0F\u82B8\u90A3\u4E00\u9762":"\u5C0F\u82B8\u8D70\u56DE\u53BB\u7684\u8DEF"}" data-from="${i[0]}" data-to="${i[1]}" style="--value:${t}%">
   <div class="ends"><time>${i[0]}</time><time>${i[1]}</time></div></div>`}function qv(n){let e=n.page.monday;return Dt("09 / 18\u3000\u3000\u963F\u54F2\u9019\u4E00\u9762","\u5C0F\u82B8")+`<div class="scroll messages">
    <div class="liveChat">${Un({...e,lines:e.lines.slice(7)},{limit:n.walk>=.99?7:4})}</div></div>
    ${Bp(!1,n)}
    <footer>${Re("reread","\u4E5D\u6708\u5341\u516B\u65E5")}${pt("reverse","\u628A\u66F8\u8F49\u904E\u4F86",n.walk>=.99?"":"disabled")}</footer>`}function Yv(n){return Dt("09 / 25\u3000\u3000\u5C0F\u82B8\u9019\u4E00\u9762","\u963F\u54F2")+`<div class="scroll messages">
    <div class="liveChat">${Un(n.page.start,{other:!0,limit:n.opposite>=.99?6:4})}</div></div>
    ${Bp(!0,n)}
    <footer>${Re("again","\u8F49\u56DE\u53BB")}${pt("finish","\u7FFB\u5F8C\u4F86\u7684\u79C1\u8A0A",n.opposite>=.99?"":"disabled")}</footer>`}function fu(n){if(!n.lookup)return"";let e=n.page.results||[];return e.length?Dn("\u9EDE\u4E00\u4E0B\u8A0A\u606F\uFF0C\u628A\u5B83\u593E\u9032\u66F8\u88E1\u3002")+e.map(t=>Re("link",`<code>${We(t.time.replace("-","/"))}</code><span>${We(t.text)}</span>`,"result",`data-index="${t.id}"`)).join(""):Dn("\u5F8C\u4F86\u5C0F\u82B8\u6C92\u7528\u904E\u9019\u5169\u500B\u5B57\u3002\u63DB\u500B\u8A5E\u627E\u627E\u770B\u3002")}function Jv(n){return Dt("\u5C0F\u82B8\u7684\u624B\u6A5F\u3000/\u30009 \u6708 25 \u65E5\u4EE5\u5F8C","\u5979\u5F8C\u4F86\u6709\u63D0\u8D77\u9019\u4EF6\u4E8B\u55CE\uFF1F")+`
    <div class="lookup">
      <label for="pair">\u5F9E\u963F\u54F2\u7576\u665A\u7684\u56DE\u8986\u88E1\u6311\u5169\u500B\u9023\u5728\u4E00\u8D77\u7684\u5B57\uFF0C\u641C\u5C0B\u5C0F\u82B8\u5F8C\u4F86\u7684\u8A0A\u606F\u3002</label>
      <form id="lookup"><input id="pair" maxlength="12" value="${We(n.lookup||"")}" autocomplete="off" placeholder="\u8F38\u5165\u5169\u500B\u5B57"><button class="primary" type="submit">${It("search")}\u641C\u5C0B</button></form>
    </div>
    <div class="scroll" id="answers">${fu(n)}</div>
    <footer>${Re("back-side","\u518D\u770B\u4E5D\u6708\u4E8C\u5341\u4E94\u65E5")}</footer>`}function Kv(n){return Dt("\u5C0F\u82B8\u9019\u4E00\u9762","\u963F\u54F2")+`<div class="scroll messages last">
    ${Un(n.page.start,{other:!0})}
    <div class="gap"></div>${Un(n.page.later,{other:!0})}
    </div><footer>${Re("again","\u518D\u770B\u4E00\u6B21")}${pt("reward","\u53D6\u4E0B\u7968\u6839")}</footer>`}function pu(n){switch(n.view){case"phone":return qf(n);case"console":return Fp(n);case"press":return Dp(n);case"bench":return Np(n);case"printer":return n.printed?Fp(n):Jh(n);case"book":case"align":case"window":return Wv(n);case"draft":return Xv(n);case"thread":return $v(n);case"pull":return qv(n);case"reverse":return Yv(n);case"compare":return Jv(n);case"end":return Kv(n);default:return Jh(n)}}var Jn=new URLSearchParams(location.search).get("mode")!=="story",fc=Jn?"Web \u5BE6\u4F5C\u7248":"\u6545\u4E8B\u7248",Gp=Jn?"corner.book.web.v1":"corner.book.v2",ln=Oe("#modal"),Nn=Oe("#panel"),Zv=Oe("#head"),kp=Oe("#tray"),Hp=()=>({proof:{web:Jn},step:"read",view:"desk",film:Vf(),seen:!1,found:[],pawn:0,lab:hu(),cmd:"print ",log:[],lines:[],walk:0,opposite:0,lifted:!1,sound:!1,searching:!1,query:"",day:"",powered:!1,printed:!1}),V=Hp(),xu,cn=!1,mu=!0,zp;function Yn(){let n={...V,page:void 0,log:void 0};try{localStorage.setItem(Gp,JSON.stringify(n))}catch{mu&&Ut("\u700F\u89BD\u5668\u7121\u6CD5\u4FDD\u5B58\u9032\u5EA6\u3002\u95DC\u6389\u9019\u9801\u4E4B\u524D\uFF0C\u53EF\u4EE5\u7E7C\u7E8C\u73A9\u3002"),mu=!1}}function Ut(n){clearTimeout(zp);let e=Oe("#notice");e.textContent=n,e.hidden=!n,n&&(zp=setTimeout(()=>e.hidden=!0,4600))}var At=n=>{V.sound&&Wf(n)};async function Do(n){let e=await fetch("/page",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(n)});if(!e.ok)throw Error("Cannot open page");return e.json()}async function Ci(n,e){if(cn)return!1;let t={...V.proof,...n};cn=!0;try{let i=await Do(t);if(i.stage!==e){let r=i.problem||"\u5148\u7FFB\u958B\u4E5D\u6708\u4E8C\u5341\u4E94\u65E5\u90A3\u4E00\u9801\uFF0C\u653E\u4E0B\u7D19\u4EBA\u3002";return V.view==="console"?Ar(r):Ut(r),!1}return i.job&&(t.job=i.job),V.proof=t,V.page=i,V.step=e,!0}catch{return Ut("\u66F8\u684C\u66AB\u6642\u6C92\u56DE\u61C9\u3002\u8ACB\u78BA\u8A8D\u904A\u6232\u9084\u958B\u8457\uFF0C\u518D\u8A66\u4E00\u6B21\u3002"),!1}finally{cn=!1}}function mc(n){let e={view:V.view,step:["reverse","compare","end"].includes(V.view)?"reverse":V.view,pins:wi(V.film),pawn:V.pawn,guess:V.proof.guess,stamped:!!V.page.draft,opposite:["compare","end"].includes(V.view)?1:V.opposite,walk:V.walk,ink:uc(V),lifted:V.lifted,printed:V.printed,powered:V.powered},t=Oe(".halo");t&&(t.style.opacity=e.opposite>=.58?"1":"0"),xu.refresh(e,n),Yn()}function Wp(){Oe("#targets").innerHTML=Xf(V)}function Xp(){document.title="\u89D2\u843D\u300019:51\u3000\uFF0F\u3000"+fc,document.body.dataset.edition=Jn?"web":"story",Oe("#edition").textContent=fc;let n=Oe("[data-action=sound]");n.innerHTML=It(V.sound?"sound":"mute"),n.setAttribute("aria-label",V.sound?"\u95DC\u9589\u97F3\u6548":"\u958B\u555F\u97F3\u6548"),n.title=n.getAttribute("aria-label"),n.setAttribute("aria-pressed",V.sound),Oe("[data-action=menu]").innerHTML=It("menu")}function ct(n,e="open",t=!0){let i=n==="desk";if(Ut(""),n!==V.view&&V.view==="console"&&(V.cmd=Oe("#cmd")?.value??V.cmd),n!==V.view&&V.view==="cup"&&(V.lifted=!1),V.view=n,document.body.dataset.view=n,document.body.dataset.stage=V.step,Nn.hidden=i,Zv.classList.toggle("inside",!i),kp.hidden=!i,kp.innerHTML=i?$f(V):"",Nn.innerHTML=i?"":pu(V),Wp(),mc(e),!i&&t&&Nn.focus({preventScroll:!0}),n==="console"){let r=Oe("#cmd");r&&(matchMedia("(pointer:fine)").matches&&r.focus({preventScroll:!0}),r.setSelectionRange(r.value.length,r.value.length),Oe(".scroll").scrollTop=Oe(".scroll").scrollHeight)}if(n==="phone"&&V.searching&&t&&matchMedia("(pointer:fine)").matches&&Oe("#search")?.focus({preventScroll:!0}),n==="press"&&V.lab.reply&&Oe("#reply").scrollIntoView({block:"nearest"}),n==="end"){let r=Oe(".last");r.scrollHeight>r.clientHeight&&(r.scrollTop=r.scrollHeight)}}function $p(n,e){let t=Oe(".scroll")?.scrollTop||0,i=document.activeElement,r=e||i?.dataset?.action;Nn.innerHTML=pu(V),Oe(".scroll")&&(Oe(".scroll").scrollTop=t),Wp(),mc(n),r&&/^[a-z0-9]+$/.test(r)&&(Nn.querySelector('[data-action="'+r+'"]:not(:disabled)')||Oe('#targets [data-item="'+r+'"]'))?.focus({preventScroll:!0})}function qp(n){if((V.view==="desk"||n!==V.view)&&At("paper"),n==="phone"){if(V.step==="thread"){ct("thread");return}V.seen=!0,V.searching=V.step==="find"&&V.found.length===3,V.day="",ct("phone");return}if(n==="book"){V.seen=!0,ct({read:"book",find:"book",press:"press",align:"align",window:"window",thread:"draft",pull:"pull",reverse:"reverse",compare:"compare",end:"end"}[V.step]);return}if(n==="tower"){V.powered=!0,ct(V.step==="press"?"press":"console");return}if(n==="printer"&&V.printed){ct("console");return}Rn.some(e=>e.id===n)&&!V.found.includes(n)&&n!=="cup"&&V.found.push(n),ct(n)}function Yp(n){if(!cn){if(n==="draft"||n==="lift"){yu(n);return}if(!/^[1-9]$/.test(n)){qp(n);return}["book","align"].includes(V.view)&&(V.pawn=Number(n),At("tick"),$p("place",n))}}function _u(n){if(V.view!=="align")return;let e=Gf(V.film,n);wi(e).join()!==wi(V.film).join()&&(V.film=e,At("paper"),Ut(""),$p(["turn","flip"].includes(n)?n:"slide"))}function Ar(n){V.log.push(n),V.log.length>6&&V.log.splice(0,V.log.length-6);let e=Oe("#log");e&&(e.innerHTML=V.log.map(t=>"<samp>"+We(t)+"</samp>").join(""),Oe(".scroll").scrollTop=Oe(".scroll").scrollHeight,Oe("#cmd").focus({preventScroll:!0}))}async function jv(){let n=Oe("#cmd");if(!n||cn)return;let e=n.value.normalize("NFKC").trim();if(!e)return;let[t,...i]=e.toLowerCase().split(/\s+/);switch(V.previous=e,Ar("\u203A "+e),n.value="",V.cmd="",At("tick"),t){case"clear":V.log=[],Oe("#log").innerHTML="";break;case"ls":Ar(Rn.map(r=>r.letter+"  "+qh(V,r)).join(`
`));break;case"help":Ar(`ls\u3000\u67E5\u7968\u6839
print\u3000\u5F8C\u9762\u63A5\u4E09\u500B\u56DB\u78BC\u65E5\u671F
clear\u3000\u6E05\u7A7A\u756B\u9762
\u2191\u3000\u5E36\u56DE\u4E0A\u6B21\u7684\u6307\u4EE4`);break;case"print":if(i.length!==3||!i.every(r=>/^\d{4}$/.test(r))){Ar("\u8ACB\u5728 print \u5F8C\u9762\u586B\u4E09\u500B\u56DB\u78BC\u65E5\u671F\uFF0C\u4E2D\u9593\u7559\u4E00\u683C\u3002");break}if(!V.proof.guess){Ar("\u5148\u5728\u7ACB\u9AD4\u66F8\u88E1\u653E\u597D\u7D19\u4EBA\u3002");break}await Ci({dates:i},"press")&&(V.cmd=e,V.found=Rn.map(r=>r.id),At("tick"),ct("press"));break;default:Ar("\u5370\u8868\u6A5F\u6C92\u6709\u9019\u500B\u6307\u4EE4\u3002\u8F38\u5165 help \u53EF\u4EE5\u67E5\u7528\u6CD5\u3002")}Yn()}function Qv(n){let e=Number(n.dataset.id);V.lines.includes(e)?V.lines=V.lines.filter(i=>i!==e):(V.lines.length>=2&&(V.lines=[]),V.lines.push(e),V.lines.sort((i,r)=>i-r));for(let i of Nn.querySelectorAll("[data-action=choose]")){let r=V.lines.indexOf(Number(i.dataset.id));i.classList.toggle("chosen",r>=0),i.setAttribute("aria-pressed",r>=0),i.querySelector("i").textContent=r>=0?String(r+1):""}Oe("#rangeText").textContent=du(V),Oe("[data-action=attach]").disabled=V.lines.length!==2,At("tick"),Ut(""),Yn()}function Jp(n){let e=V.view==="reverse",t=e?"opposite":"walk",i=V[t]>=.99,r=+n.value/100;if(V[t]=r,n.style.setProperty("--value",n.value+"%"),Oe("#clock").textContent=Xl(n.dataset.from,n.dataset.to,r),i!==r>=.99){let s=Oe(".liveChat");e?s.innerHTML=Un(V.page.start,{other:!0,limit:r>=.99?6:4}):s.innerHTML=Un({...V.page.monday,lines:V.page.monday.lines.slice(7)},{limit:r>=.99?7:4});let o=s.parentNode;o.scrollTop=o.scrollHeight,Nn.querySelector("footer .primary").disabled=r<.99,r>=.99&&At("phone")}mc("live")}var gu;function pc(n){ln.open||(gu=document.activeElement),ln.innerHTML=n,ln.open||ln.showModal(),ln.scrollTop=0}function Ji(n,e){pc(`<div class="bar"><h2 id="dialogTitle">${n}</h2>${$h("close","\u95DC\u9589")}</div>${e}`)}function e1(){let n=[["phone","\u963F\u54F2\u7684\u624B\u6A5F"],["book","\u7ACB\u9AD4\u66F8"],["tower","\u4E3B\u6A5F"],["note","\u4FBF\u689D\u7D19"],["printer","\u5370\u8868\u6A5F"],["cup","\u5496\u5561\u676F"],["photos","\u4F48\u544A\u6B04"]];V.page.draft&&n.push(["draft","\u672A\u767C\u8868\u7684\u8349\u7A3F"]),V.page.monday&&n.push(["reread","\u4E5D\u6708\u5341\u516B\u65E5\u7684\u79C1\u8A0A"]),V.page.ticket&&n.push(["reward","\u6700\u5F8C\u4E00\u5F35\u7968\u6839"]),Ji("\u684C\u4E0A\u7269\u4EF6",'<div class="items">'+n.map(([e,t])=>Re(e,t+It("right"))).join("")+"</div>")}function Vp(n=!1){let e=V.view==="pull"||V.view==="reverse"?V.view:V.step,t={read:["\u770B\u770B\u624B\u6A5F\u3002\u5C0F\u82B8\u60F3\u8DDF\u963F\u54F2\u8B1B\u96FB\u8A71\uFF0C\u4ED6\u600E\u9EBC\u56DE\u5979\uFF1F","\u6191\u7B2C\u4E00\u500B\u5370\u8C61\u628A\u7D19\u4EBA\u653E\u5728\u66F8\u4E0A\u3002\u925B\u7B46\u505A\u7684\u8A18\u865F\u9084\u80FD\u6539\u3002"],find:["\u627E\u627E\u684C\u4E0A\u5370\u8457 CORNER \u7684\u5C0F\u7D19\u7247\u3002\u6709\u4E00\u5F35\u53EA\u9732\u51FA\u4E00\u5708\u7D19\u908A\u3002","\u7968\u6839\u4E0A\u53EA\u6709\u5C0F\u82B8\u8AAA\u904E\u7684\u8A71\u3002\u9019\u4E9B\u8A71\u9084\u5728\u54EA\u88E1\u51FA\u73FE\u904E\uFF1F"],press:Jn?["\u6821\u6A23\u4E0A\u6709\u5169\u7A2E\u7248\u9762\u3002\u963F\u54F2\u8AAA\u4E00\u4EBA\u7559\u4E00\u534A\uFF0C\u53E6\u4E00\u534A\u5462\uFF1F","\u7D19\u4E0A\u8B80\u5F97\u901A\u7684\u90A3\u53E5\u8A71\uFF0C\u5728 HTML \u88E1\u4E5F\u7167\u9019\u500B\u9806\u5E8F\u6392\u55CE\uFF1F"]:["\u898F\u683C\u8868\u628A\u8B80\u6A94\u548C\u56DE\u50B3\u5206\u6210\u5169\u5217\u3002\u8A66\u5370\u55AE\u80FD\u5E6B\u4F60\u78BA\u8A8D\u54EA\u4E00\u5217\uFF1F","\u5370\u982D\u53EF\u4EE5\u5169\u6B21\u7D93\u904E\u540C\u4E00\u500B\u5EA7\u6A19\u3002\u5149\u770B\u5EA7\u6A19\uFF0C\u5206\u5F97\u51FA\u54EA\u4E00\u6B21\u5148\u5230\u55CE\uFF1F"],align:["\u7FFB\u7FFB\u90A3\u4E09\u5929\u7684\u79C1\u8A0A\u3002\u6BCF\u6B21\u90FD\u662F\u8AB0\u5148\u8AAA\u81EA\u5DF1\u5230\u4E86\uFF1F","\u5C0F\u82B8\u8AAA\u51FA\u7D19\u4E0A\u90A3\u53E5\u8A71\u7684\u6642\u5019\uFF0C\u5169\u500B\u4EBA\u9084\u5728\u525B\u78B0\u9762\u7684\u5730\u65B9\u55CE\uFF1F"],window:["\u770B\u770B\u7D19\u5C4B\u88E1\u4EAE\u8457\u71C8\u7684\u90A3\u6247\u7A97\u3002"],thread:["\u770B\u6700\u5F8C\u5169\u53E5\u3002\u963F\u54F2\u8AAA\u4ED6\u4E00\u8DEF\u4E0A\u90FD\u5728\u505A\u4EC0\u9EBC\uFF1F","\u963F\u54F2\u7B54\u61C9\u7684\u6642\u5019\uFF0C\u5DF2\u7D93\u770B\u5F97\u898B\u5979\u4E86\u55CE\uFF1F"],pull:["\u628A\u5E95\u4E0B\u7684\u62C9\u689D\u5F80\u53F3\u62C9\u5230\u5E95\u3002\u4E5F\u53EF\u4EE5\u7528\u9375\u76E4\u9078\u5230\u62C9\u689D\uFF0C\u518D\u6309 End\u3002"],reverse:["\u6162\u6162\u628A\u7D19\u689D\u62C9\u51FA\u4F86\u3002\u6CE8\u610F\u5979\u56DE\u8A0A\u606F\u4EE5\u524D\uFF0C\u66F8\u4E0A\u6709\u4EC0\u9EBC\u8B8A\u5316\u3002"],compare:["\u628A\u66F8\u7FFB\u56DE\u53BB\uFF0C\u8B80\u8B80\u963F\u54F2\u90A3\u665A\u50B3\u7684\u8A0A\u606F\u3002","\u4ED6\u5728\u624B\u6A5F\u4E0A\u7D66\u7684\u7406\u7531\uFF0C\u8DDF\u4ED6\u5BEB\u5728\u8349\u7A3F\u88E1\u7684\u8A71\uFF0C\u54EA\u88E1\u5C0D\u4E0D\u4E0A\uFF1F"],end:["\u9EDE\u300C\u53D6\u4E0B\u7968\u6839\u300D\u53EF\u4EE5\u5E36\u8D70\u9019\u4E00\u9801\uFF0C\u4E5F\u80FD\u518D\u5F9E\u5169\u908A\u5404\u770B\u4E00\u6B21\u3002"]}[e],i=n?t.length:1;Ji(t.length>1?`\u63D0\u793A\u3000${i} / ${t.length}`:"\u63D0\u793A",`<div class="prose">${t.slice(0,i).map(r=>"<p>"+r+"</p>").join("")}</div>
    <footer>${i<t.length?Re("more","\u518D\u770B\u4E00\u5247"):""}${pt("close","\u7E7C\u7E8C\u73A9")}</footer>`),n&&ln.querySelector("footer button").focus({preventScroll:!0})}function t1(){Ji("19:51\u3000\uFF0F\u3000"+fc,`<div class="prose"><p>\u6309\u4F4F\u7A7A\u767D\u8655\u62D6\u66F3\uFF0C\u53EF\u4EE5\u8F49\u52D5\u8996\u89D2\u3002\u6ED1\u9F20\u6EFE\u8F2A\u80FD\u62C9\u8FD1\u6216\u62C9\u9060\u3002\u4E5F\u53EF\u4EE5\u5F9E\u300C\u684C\u4E0A\u7269\u4EF6\u300D\u76F4\u63A5\u9078\u3002</p>
   <p>Web \u5BE6\u4F5C\u7248\u9700\u8981\u5BEB\u7A0B\u5F0F\u3002\u6545\u4E8B\u7248\u6709\u5167\u5EFA\u5DE5\u4F5C\u53F0\u3002${mu?"\u5169\u7248\u5404\u81EA\u5B58\u6A94\uFF0C\u5207\u63DB\u5F8C\u53EF\u4EE5\u518D\u56DE\u4F86\u3002":"\u9019\u6B21\u7121\u6CD5\u5132\u5B58\u9032\u5EA6\u3002"}</p></div>
   <div class="items">${Re("objects","\u684C\u4E0A\u7269\u4EF6")+Re("hint","\u63D0\u793A")+Re("desk","\u56DE\u5230\u66F8\u684C")+Re("edition",Jn?"\u5207\u63DB\u5230\u6545\u4E8B\u7248":"\u5207\u63DB\u5230 Web \u5BE6\u4F5C\u7248")+Re("restart","\u91CD\u65B0\u958B\u59CB")}</div>`)}function n1(){Ji("\u6700\u5F8C\u4E00\u9801\u5B8C\u6210\u4E86",`<div class="prose">
    ${Op(V)}
    <div class="final-ticket"><small>\uFF23 \uFF2F \uFF32 \uFF2E \uFF25 \uFF32</small><strong>19:51</strong>
    <code>${We(V.page.ticket)}</code></div>
    <p>${Re("download",It("save")+" \u7559\u4E0B\u7968\u6839","primary")} ${Re("copy","\u8907\u88FD Flag")}</p></div>
    <footer>${Re("again","\u518D\u770B\u4E00\u6B21")}${Re("desk","\u56DE\u66F8\u684C")}</footer>`)}async function yu(n,e){if(!cn)switch(!["hint","menu","more","objects","restart","reward","copy","download","reread","image"].includes(n)&&ln.open&&ln.close(),n){case"home":case"desk":ct("desk");return;case"menu":t1();return;case"goal":pc(dc(V));return;case"objects":e1();return;case"edition":location.assign(Jn?"/?mode=story":"/?mode=web");return;case"restart":Ji("\u8981\u91CD\u65B0\u958B\u59CB\u55CE\uFF1F",`<div class="prose"><p>\u9019\u6703\u6E05\u6389${fc}\u7684\u9032\u5EA6\u3002\u5176\u4ED6\u7248\u672C\u6703\u4FDD\u7559\u3002</p></div><footer>`+Re("close","\u53D6\u6D88")+Re("restart-confirm","\u91CD\u65B0\u958B\u59CB","primary")+"</footer>");return;case"restart-confirm":await i1()&&(At("paper"),ct("desk"),pc(dc(V)));return;case"sound":V.sound=!V.sound,Xp(),At("phone"),Yn();return;case"hint":Vp();return;case"more":Vp(!0);return;case"close":return;case"reset":xu.reset();return;case"image":{let t=V.page.days.flatMap(i=>i.lines).find(i=>i.image===e.dataset.photo);t&&Ji(We(t.alt),`<img class="enlarge" src="/photos/${We(t.image)}" alt="${We(t.alt)}">`);return}case"phone":case"tower":case"book":case"printer":case"cup":case"photos":case"note":qp(n);return;case"kit":case"bench":case"press":case"import-job":case"save-job":case"send-job":case"spec":case"reel":case"sample":case"unseal":case"seal":case"point":case"undo":case"empty":case"decrypt-again":await l1(n,e);return;case"lift":V.found.includes("cup")||V.found.push("cup"),V.lifted=!0,At("lift"),ct("cup","lift");return;case"latest":V.searching=!1,V.day="",ct("phone");return;case"search":V.searching=!!V.page.days,V.day="",ct("phone");return;case"match":{V.searching=!1,V.day=e.dataset.date,ct("phone");let t=e.dataset.line;t&&Oe('[data-id="'+t+'"]')?.scrollIntoView({block:"center",behavior:"instant"});return}case"guess":V.pawn&&await Ci({guess:V.pawn},"find")&&(At("paper"),ct("desk"));return;case"left":case"up":case"right":case"down":case"flip":case"turn":_u(n);return;case"stamp":await Ci({pins:wi(V.film),pawn:V.pawn},"window")&&(At("stamp"),ct("window"));return;case"draft":At("paper"),ct("draft");return;case"thread":if(V.proof.lines?.length){yu("reread");return}(V.proof.opened||await Ci({opened:!0},"thread"))&&(At("paper"),ct("thread"));return;case"choose":Qv(e);return;case"attach":V.lines.length===2&&await Ci({lines:V.lines},"pull")&&(At("stamp"),ct("pull"));return;case"reread":Ji("\u4E5D\u6708\u5341\u516B\u65E5",'<div class="messages">'+Un(V.page.monday)+"</div>");return;case"reverse":V.walk>=.99&&(V.proof.reverse||await Ci({reverse:!0},"reverse"))&&(V.opposite=0,At("turn"),ct("reverse"));return;case"finish":V.opposite>=.99&&(V.proof.finish||await Ci({finish:!0},"compare"))&&(At("paper"),ct(V.proof.match?"end":"compare"));return;case"back-side":V.opposite=1,ct("reverse");return;case"link":await Ci({search:V.lookup,match:Number(e.dataset.index)},"end")&&(At("end"),ct("end"));return;case"again":V.walk=0,V.opposite=0,At("paper"),ct("pull");return;case"reward":n1();return;case"download":Yf(V);return;case"copy":try{await navigator.clipboard.writeText(V.page.ticket),e.textContent="\u5DF2\u8907\u88FD"}catch{let t=document.createRange();t.selectNodeContents(Oe(".final-ticket code")),getSelection().removeAllRanges(),getSelection().addRange(t),e.textContent="\u8ACB\u624B\u52D5\u8907\u88FD"}return}}async function i1(){try{let n=await Do({});return V={...Hp(),page:n,sound:V.sound},!0}catch{return Ut("\u66F8\u684C\u66AB\u6642\u6C92\u56DE\u61C9\u3002\u539F\u4F86\u7684\u9032\u5EA6\u6703\u4FDD\u7559\u3002"),!1}}async function r1(){if(cn)return;let n=Oe("#pair").value.trim();if(Ut(""),!n){Ut("\u8F38\u5165\u5169\u500B\u5B57\u518D\u641C\u5C0B\u3002");return}cn=!0;try{let e=await Do({...V.proof,search:n});if(e.problem){Ut(e.problem);return}if(V.view!=="compare")return;At("tick"),V.page=e,V.lookup=n,V.proof.search=n,Oe("#answers").innerHTML=fu(V),Oe("#answers").scrollTop=0,Oe("#pair").blur(),Yn()}catch{Ut("\u624B\u6A5F\u66AB\u6642\u6C92\u56DE\u61C9\u3002\u518D\u8A66\u4E00\u6B21\u3002")}finally{cn=!1}}function s1(){document.addEventListener("click",n=>{let e=n.target.closest("button");!e||e.disabled||cn||(e.dataset.action?yu(e.dataset.action,e):e.dataset.item&&Yp(e.dataset.item))}),document.addEventListener("keydown",n=>{if(!(ln.open||cn||n.isComposing)){if(n.key==="Escape"&&V.view!=="desk"){ct("desk");return}if(n.target.id==="cmd"&&n.key==="ArrowUp"&&V.previous){n.preventDefault(),n.target.value=V.previous;return}if(V.view==="align"&&!n.metaKey&&!n.altKey&&!n.ctrlKey){let e={ArrowLeft:"left",ArrowRight:"right",ArrowUp:"up",ArrowDown:"down",r:"turn",f:"flip"}[n.key];e&&(n.preventDefault(),_u(e))}}}),Nn.addEventListener("submit",n=>{n.target.id!=="proof"&&(n.preventDefault(),n.target.id==="shell"&&jv(),n.target.id==="lookup"&&r1())}),Nn.addEventListener("input",n=>{switch(n.target.id){case"reply":V.lab.reply=n.target.value.trim(),Oe("[data-action=send-job]").disabled=!V.lab.reply,Yn();break;case"info":V.lab.info=n.target.value,V.lab.sample=!1,Oe("[data-action=sample]")&&(Oe("[data-action=sample]").textContent="\u9A57\u8B49 sample.jwe"),Yn();break;case"order":V.lab.order=n.target.value,Kp();break;case"search":V.query=n.target.value,Oe("#hits").innerHTML=Yh(V.page,V.query),Oe("#hits").scrollTop=0,Yn();break;case"cmd":V.cmd=n.target.value,Yn();break;case"handle":Jp(n.target);break}}),Nn.addEventListener("change",n=>{n.target.id==="replyFile"&&a1(n.target.files[0])}),ln.addEventListener("click",n=>{n.target===ln&&n.target.getBoundingClientRect().left>n.clientX&&ln.close()}),ln.addEventListener("close",()=>{!ln.open&&document.activeElement===document.body&&gu?.isConnected&&gu.focus({preventScroll:!0})})}async function o1(){let n;try{n=JSON.parse(localStorage.getItem(Gp))}catch{}if(n&&Hf(n.film)&&Array.isArray(n.found)&&Array.isArray(n.lines)&&n.proof&&!!n.proof.web===Jn&&!(Jn&&n.view==="bench")&&typeof n.cmd=="string"){let i=await Do(n.proof).catch(()=>null);i&&i.stage===n.step&&!i.problem&&(V={...V,...n,page:i})}let e=!V.page;V.page??(V.page=await Do({})),await Promise.race([document.fonts.load('600 16px "Corner Serif"').catch(()=>{}),new Promise(i=>setTimeout(i,800))]),xu=kf(Yp,_u,i=>{let r=Oe("#handle");r&&!cn&&(r.value=Math.round(i*100),Jp(r))}),s1(),Xp();let t=V.view;ct(t,"start",!1),Oe("#loading").hidden=!0,e&&pc(dc(V))}o1().catch(n=>{console.error(n),Oe("#loading").innerHTML="\u66F8\u684C\u6C92\u6709\u6253\u958B\u3002"+Re("reload","\u91CD\u65B0\u8F09\u5165"),Oe("#loading button").onclick=()=>location.reload()});function Kp(){let n=wr(V.lab);Oe("#total").textContent=n.length+" / "+V.lab.rows.length;for(let e of Nn.querySelectorAll("[data-action=point]"))e.setAttribute("aria-pressed",n.includes(e.dataset.row));Oe("#path").innerHTML=Lo(uc(V)),mc("live")}async function a1(n){if(n){if(!/\.jwe$/i.test(n.name)||n.size>cu){Ut("\u8ACB\u9078\u64C7 16 KB \u4EE5\u5167\u7684 .jwe \u56DE\u50B3\u6A94\u3002");return}try{let e=(await n.text()).trim();if(V.view!=="press")return;if(!/^[\w-]+\.\.[\w-]+\.[\w-]+\.[\w-]+$/.test(e)){Ut("\u9019\u4EFD\u6A94\u6848\u6C92\u6709\u5B8C\u6574\u7684\u4E94\u6BB5 JWE\u3002");return}V.lab.reply=e,ct("press")}catch{Ut("\u700F\u89BD\u5668\u8B80\u4E0D\u5230\u9019\u4EFD\u6A94\u6848\u3002\u4E5F\u53EF\u4EE5\u76F4\u63A5\u8CBC\u4E0A JWE\u3002")}}}async function l1(n,e){let t=V.lab;switch(n){case"kit":try{await Pp(V.proof)}catch{Ut("\u7121\u6CD5\u4E0B\u8F09\u6750\u6599\u5305\u3002\u8ACB\u6AA2\u67E5\u904A\u6232\u4E3B\u6A5F\u662F\u5426\u9084\u958B\u8457\u3002")}return;case"spec":Ji("R\u201303\u3000\u6A94\u6848\u898F\u683C",Up(Jn));return;case"press":case"bench":if(Jn&&n==="bench")return;ct(n);return;case"import-job":Oe("#replyFile").click();return;case"save-job":uu(new Blob([t.reply],{type:"text/plain"}),"reply.jwe");return;case"send-job":if(!t.reply){Ut("\u8ACB\u5148\u4EA4\u56DE\u4E00\u4EFD JWE\u3002");return}await Ci({reply:t.reply.trim()},"align")&&(V.printed=!0,V.lab=hu(),At("print"),ct("printer","print"));return;case"reel":{let i=e.dataset.date;t.selected=t.selected.includes(i)?t.selected.filter(r=>r!==i):t.selected.concat(i),t.sample=!1,e.setAttribute("aria-pressed",t.selected.includes(i));for(let r of Nn.querySelectorAll(".reel"))r.querySelector("b").textContent="ABC"[t.selected.indexOf(r.dataset.date)]||"\uFF0B";Oe("[data-action=sample]").textContent="\u9A57\u8B49 sample.jwe",At("tick"),Yn();return}case"decrypt-again":t.rows=[],t.info="",t.order="",t.sample=!1,ct("bench");return;case"sample":case"unseal":case"seal":cn=!0;try{await Lp(V,n),At("tick"),n==="sample"?(e.textContent="\u2713\u3000R-03 READY",Ut("\u8A66\u5370\u55AE\u9A57\u8B49\u901A\u904E\u3002\u73FE\u5728\u53EF\u4EE5\u89E3\u958B queue.jwe\u3002"),Yn()):ct(n==="unseal"?"bench":"press")}catch(i){Ut(i.message||"\u9019\u6B21\u64CD\u4F5C\u6C92\u6709\u5B8C\u6210\u3002")}finally{cn=!1}return;case"point":case"undo":case"empty":{let i=wr(t);if(n==="undo"&&i.pop(),n==="empty"&&(i.length=0),n==="point"){if(i.includes(e.dataset.row)){Ut("\u9019\u4E00\u7B46\u5DF2\u7D93\u63A5\u904E\u4E86\u3002\u53EF\u4EE5\u76F4\u63A5\u4FEE\u6539\u4E0A\u9762\u7684\u9806\u5E8F\u3002");return}i.push(e.dataset.row)}Ut(""),t.order=i.join(" "),Oe("#order").value=t.order,Kp(),At("tick");return}}}})();
