(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e,t,n,r,i,a,o,s,c,l=1e3,u=1001,d=1002,f=1003,p=1004,m=1005,h=1006,g=1007,_=1008,v=1009,y=1010,b=1011,x=1012,S=1013,C=1014,w=1015,T=1016,E=1017,D=1018,O=1020,k=35902,A=35899,j=1021,M=1022,N=1023,P=1026,F=1027,ee=1028,te=1029,ne=1030,re=1031,ie=1033,ae=33776,oe=33777,se=33778,I=33779,ce=35840,le=35841,ue=35842,de=35843,fe=36196,pe=37492,me=37496,he=37488,ge=37489,_e=37490,ve=37491,ye=37808,be=37809,xe=37810,Se=37811,Ce=37812,we=37813,Te=37814,Ee=37815,De=37816,Oe=37817,ke=37818,Ae=37819,je=37820,Me=37821,L=36492,Ne=36494,Pe=36495,Fe=36283,R=36284,Ie=36285,z=36286,B=2300,Le=2301,Re=2302,ze=2303,Be=2400,Ve=2401,He=2402,Ue=3200,We=`srgb`,Ge=`srgb-linear`,Ke=`linear`,qe=`srgb`,Je=7680,Ye=35044,Xe=35048,Ze=`300 es`,Qe=2e3;function $e(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function et(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function tt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function nt(){let e=tt(`canvas`);return e.style.display=`block`,e}var rt={};function it(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function at(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function V(...e){e=at(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function H(...e){e=at(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function ot(...e){let t=e.join(` `);t in rt||(rt[t]=!0,V(...e))}function st(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var ct={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},lt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},ut=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),dt=Math.PI/180,ft=180/Math.PI;function pt(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(ut[e&255]+ut[e>>8&255]+ut[e>>16&255]+ut[e>>24&255]+`-`+ut[t&255]+ut[t>>8&255]+`-`+ut[t>>16&15|64]+ut[t>>24&255]+`-`+ut[n&63|128]+ut[n>>8&255]+`-`+ut[n>>16&255]+ut[n>>24&255]+ut[r&255]+ut[r>>8&255]+ut[r>>16&255]+ut[r>>24&255]).toLowerCase()}function U(e,t,n){return Math.max(t,Math.min(n,e))}function mt(e,t){return(e%t+t)%t}function ht(e,t,n){return(1-n)*e+n*t}function gt(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function _t(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function vt(e,t){if(t.constructor===Float32Array)return e;let n=_t(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function yt(e,t){if(t.constructor===Float32Array)return e;let n=_t(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}o=Symbol.iterator;var W=class{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=U(this.x,e.x,t.x),this.y=U(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=U(this.x,e,t),this.y=U(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(U(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(U(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[o](){yield this.x,yield this.y}};e=W,e.prototype.isVector2=!0;var bt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:V(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(U(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};s=Symbol.iterator;var G=class{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(St.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(St.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=U(this.x,e.x,t.x),this.y=U(this.y,e.y,t.y),this.z=U(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=U(this.x,e,t),this.y=U(this.y,e,t),this.z=U(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(U(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return xt.copy(this).projectOnVector(e),this.sub(xt)}reflect(e){return this.sub(xt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(U(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[s](){yield this.x,yield this.y,yield this.z}};t=G,t.prototype.isVector3=!0;var xt=new G,St=new bt,K=class{constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return ot(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Ct.makeScale(e,t)),this}rotate(e){return ot(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Ct.makeRotation(-e)),this}translate(e,t){return ot(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Ct.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};n=K,n.prototype.isMatrix3=!0;var Ct=new K,wt=new K().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tt=new K().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Et(){let e={enabled:!0,workingColorSpace:Ge,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Ot(e.r),e.g=Ot(e.g),e.b=Ot(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=kt(e.r),e.g=kt(e.g),e.b=kt(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Ke:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Ge]:{primaries:t,whitePoint:r,transfer:Ke,toXYZ:wt,fromXYZ:Tt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:We},outputColorSpaceConfig:{drawingBufferColorSpace:We}},[We]:{primaries:t,whitePoint:r,transfer:qe,toXYZ:wt,fromXYZ:Tt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:We}}}),e}var Dt=Et();function Ot(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function kt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var At,jt=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{At===void 0&&(At=tt(`canvas`)),At.width=e.width,At.height=e.height;let t=At.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=At}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=tt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Ot(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Ot(t[e]/255)*255):t[e]=Ot(t[e]);return{data:t,width:e.width,height:e.height}}return V(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Mt=0,Nt=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Mt++}),this.uuid=pt(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Pt(r[t].image)):e.push(Pt(r[t]))}else e=Pt(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Pt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?jt.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(V(`Texture: Unable to serialize Texture.`),{})}var Ft=0,It=new G,Lt=class e extends lt{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=u,i=u,a=h,o=_,s=N,c=v,l=e.DEFAULT_ANISOTROPY,d=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ft++}),this.uuid=pt(),this.name=``,this.source=new Nt(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new W(0,0),this.repeat=new W(1,1),this.center=new W(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new K,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(It).x}get height(){return this.source.getSize(It).y}get depth(){return this.source.getSize(It).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){V(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?V(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case l:e.x-=Math.floor(e.x);break;case u:e.x=e.x<0?0:1;break;case d:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case l:e.y-=Math.floor(e.y);break;case u:e.y=e.y<0?0:1;break;case d:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Lt.DEFAULT_IMAGE=null,Lt.DEFAULT_MAPPING=300,Lt.DEFAULT_ANISOTROPY=1,c=Symbol.iterator;var Rt=class{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=U(this.x,e.x,t.x),this.y=U(this.y,e.y,t.y),this.z=U(this.z,e.z,t.z),this.w=U(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=U(this.x,e,t),this.y=U(this.y,e,t),this.z=U(this.z,e,t),this.w=U(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(U(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[c](){yield this.x,yield this.y,yield this.z,yield this.w}};r=Rt,r.prototype.isVector4=!0;var zt=class extends lt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:h,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Rt(0,0,e,t),this.scissorTest=!1,this.viewport=new Rt(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Lt({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:h,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Nt(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Bt=class extends zt{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Vt=class extends Lt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=f,this.minFilter=f,this.wrapR=u,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Ht=class extends Lt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=f,this.minFilter=f,this.wrapR=u,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Ut=class e{constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Wt.setFromMatrixColumn(e,0).length(),i=1/Wt.setFromMatrixColumn(e,1).length(),a=1/Wt.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Kt,e,qt)}lookAt(e,t,n){let r=this.elements;return Xt.subVectors(e,t),Xt.lengthSq()===0&&(Xt.z=1),Xt.normalize(),Jt.crossVectors(n,Xt),Jt.lengthSq()===0&&(Math.abs(n.z)===1?Xt.x+=1e-4:Xt.z+=1e-4,Xt.normalize(),Jt.crossVectors(n,Xt)),Jt.normalize(),Yt.crossVectors(Xt,Jt),r[0]=Jt.x,r[4]=Yt.x,r[8]=Xt.x,r[1]=Jt.y,r[5]=Yt.y,r[9]=Xt.y,r[2]=Jt.z,r[6]=Yt.z,r[10]=Xt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],ee=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*ee,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*ee,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*ee,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Wt.set(r[0],r[1],r[2]).length(),o=Wt.set(r[4],r[5],r[6]).length(),s=Wt.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Gt.copy(this);let c=1/a,l=1/o,u=1/s;return Gt.elements[0]*=c,Gt.elements[1]*=c,Gt.elements[2]*=c,Gt.elements[4]*=l,Gt.elements[5]*=l,Gt.elements[6]*=l,Gt.elements[8]*=u,Gt.elements[9]*=u,Gt.elements[10]*=u,t.setFromRotationMatrix(Gt),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Qe,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Qe,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};i=Ut,i.prototype.isMatrix4=!0;var Wt=new G,Gt=new Ut,Kt=new G(0,0,0),qt=new G(1,1,1),Jt=new G,Yt=new G,Xt=new G,Zt=new Ut,Qt=new bt,$t=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(U(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-U(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(U(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-U(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(U(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-U(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:V(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Zt.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Zt,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Qt.setFromEuler(this),this.setFromQuaternion(Qt,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$t.DEFAULT_ORDER=`XYZ`;var en=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},tn=0,nn=new G,rn=new bt,an=new Ut,on=new G,sn=new G,cn=new G,ln=new bt,un=new G(1,0,0),dn=new G(0,1,0),fn=new G(0,0,1),pn={type:`added`},mn={type:`removed`},hn={type:`childadded`,child:null},gn={type:`childremoved`,child:null},_n=class e extends lt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tn++}),this.uuid=pt(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new G,n=new $t,r=new bt,i=new G(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ut},normalMatrix:{value:new K}}),this.matrix=new Ut,this.matrixWorld=new Ut,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new en,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return rn.setFromAxisAngle(e,t),this.quaternion.multiply(rn),this}rotateOnWorldAxis(e,t){return rn.setFromAxisAngle(e,t),this.quaternion.premultiply(rn),this}rotateX(e){return this.rotateOnAxis(un,e)}rotateY(e){return this.rotateOnAxis(dn,e)}rotateZ(e){return this.rotateOnAxis(fn,e)}translateOnAxis(e,t){return nn.copy(e).applyQuaternion(this.quaternion),this.position.add(nn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(un,e)}translateY(e){return this.translateOnAxis(dn,e)}translateZ(e){return this.translateOnAxis(fn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(an.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?on.copy(e):on.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),sn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?an.lookAt(sn,on,this.up):an.lookAt(on,sn,this.up),this.quaternion.setFromRotationMatrix(an),r&&(an.extractRotation(r.matrixWorld),rn.setFromRotationMatrix(an),this.quaternion.premultiply(rn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(H(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(pn),hn.child=e,this.dispatchEvent(hn),hn.child=null):H(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(mn),gn.child=e,this.dispatchEvent(gn),gn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),an.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),an.multiply(e.parent.matrixWorld)),e.applyMatrix4(an),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(pn),hn.child=e,this.dispatchEvent(hn),hn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sn,e,cn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sn,ln,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};_n.DEFAULT_UP=new G(0,1,0),_n.DEFAULT_MATRIX_AUTO_UPDATE=!0,_n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var vn=class extends _n{constructor(){super(),this.isGroup=!0,this.type=`Group`}},yn={type:`move`},bn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(yn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new vn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},xn={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Sn={h:0,s:0,l:0},Cn={h:0,s:0,l:0};function wn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Tn=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=We){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Dt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Dt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Dt.workingColorSpace){if(e=mt(e,1),t=U(t,0,1),n=U(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=wn(i,r,e+1/3),this.g=wn(i,r,e),this.b=wn(i,r,e-1/3)}return Dt.colorSpaceToWorking(this,r),this}setStyle(e,t=We){function n(t){t!==void 0&&parseFloat(t)<1&&V(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:V(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);V(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=We){let n=xn[e.toLowerCase()];return n===void 0?V(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ot(e.r),this.g=Ot(e.g),this.b=Ot(e.b),this}copyLinearToSRGB(e){return this.r=kt(e.r),this.g=kt(e.g),this.b=kt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=We){return Dt.workingToColorSpace(En.copy(this),e),Math.round(U(En.r*255,0,255))*65536+Math.round(U(En.g*255,0,255))*256+Math.round(U(En.b*255,0,255))}getHexString(e=We){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Dt.workingColorSpace){Dt.workingToColorSpace(En.copy(this),t);let n=En.r,r=En.g,i=En.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Dt.workingColorSpace){return Dt.workingToColorSpace(En.copy(this),t),e.r=En.r,e.g=En.g,e.b=En.b,e}getStyle(e=We){Dt.workingToColorSpace(En.copy(this),e);let t=En.r,n=En.g,r=En.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Sn),this.setHSL(Sn.h+e,Sn.s+t,Sn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Sn),e.getHSL(Cn);let n=ht(Sn.h,Cn.h,t),r=ht(Sn.s,Cn.s,t),i=ht(Sn.l,Cn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},En=new Tn;Tn.NAMES=xn;var Dn=class extends _n{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $t,this.environmentIntensity=1,this.environmentRotation=new $t,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},On=new G,kn=new G,An=new G,jn=new G,Mn=new G,Nn=new G,Pn=new G,Fn=new G,In=new G,Ln=new G,Rn=new Rt,zn=new Rt,Bn=new Rt,Vn=class e{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),On.subVectors(e,t),r.cross(On);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){On.subVectors(r,t),kn.subVectors(n,t),An.subVectors(e,t);let a=On.dot(On),o=On.dot(kn),s=On.dot(An),c=kn.dot(kn),l=kn.dot(An),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,jn)!==null&&jn.x>=0&&jn.y>=0&&jn.x+jn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,jn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,jn.x),s.addScaledVector(a,jn.y),s.addScaledVector(o,jn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Rn.setScalar(0),zn.setScalar(0),Bn.setScalar(0),Rn.fromBufferAttribute(e,t),zn.fromBufferAttribute(e,n),Bn.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Rn,i.x),a.addScaledVector(zn,i.y),a.addScaledVector(Bn,i.z),a}static isFrontFacing(e,t,n,r){return On.subVectors(n,t),kn.subVectors(e,t),On.cross(kn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return On.subVectors(this.c,this.b),kn.subVectors(this.a,this.b),On.cross(kn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Mn.subVectors(r,n),Nn.subVectors(i,n),Fn.subVectors(e,n);let s=Mn.dot(Fn),c=Nn.dot(Fn);if(s<=0&&c<=0)return t.copy(n);In.subVectors(e,r);let l=Mn.dot(In),u=Nn.dot(In);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Mn,a);Ln.subVectors(e,i);let f=Mn.dot(Ln),p=Nn.dot(Ln);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Nn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Pn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Pn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Mn,a).addScaledVector(Nn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Hn=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Wn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Wn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Wn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Wn):Wn.fromBufferAttribute(r,t),Wn.applyMatrix4(e.matrixWorld),this.expandByPoint(Wn);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Gn.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Gn.copy(e.boundingBox)),Gn.applyMatrix4(e.matrixWorld),this.union(Gn)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Wn),Wn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Qn),$n.subVectors(this.max,Qn),Kn.subVectors(e.a,Qn),qn.subVectors(e.b,Qn),Jn.subVectors(e.c,Qn),Yn.subVectors(qn,Kn),Xn.subVectors(Jn,qn),Zn.subVectors(Kn,Jn);let t=[0,-Yn.z,Yn.y,0,-Xn.z,Xn.y,0,-Zn.z,Zn.y,Yn.z,0,-Yn.x,Xn.z,0,-Xn.x,Zn.z,0,-Zn.x,-Yn.y,Yn.x,0,-Xn.y,Xn.x,0,-Zn.y,Zn.x,0];return!nr(t,Kn,qn,Jn,$n)||(t=[1,0,0,0,1,0,0,0,1],!nr(t,Kn,qn,Jn,$n))?!1:(er.crossVectors(Yn,Xn),t=[er.x,er.y,er.z],nr(t,Kn,qn,Jn,$n))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Wn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Un)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Un=[new G,new G,new G,new G,new G,new G,new G,new G],Wn=new G,Gn=new Hn,Kn=new G,qn=new G,Jn=new G,Yn=new G,Xn=new G,Zn=new G,Qn=new G,$n=new G,er=new G,tr=new G;function nr(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){tr.fromArray(e,a);let o=i.x*Math.abs(tr.x)+i.y*Math.abs(tr.y)+i.z*Math.abs(tr.z),s=t.dot(tr),c=n.dot(tr),l=r.dot(tr);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var rr=new G,ir=new W,ar=0,or=class extends lt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ar++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Ye,this.updateRanges=[],this.gpuType=w,this.version=0,this._normalizationScale=e===void 0?void 0:_t(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ir.fromBufferAttribute(this,t),ir.applyMatrix3(e),this.setXY(t,ir.x,ir.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)rr.fromBufferAttribute(this,t),rr.applyMatrix3(e),this.setXYZ(t,rr.x,rr.y,rr.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)rr.fromBufferAttribute(this,t),rr.applyMatrix4(e),this.setXYZ(t,rr.x,rr.y,rr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)rr.fromBufferAttribute(this,t),rr.applyNormalMatrix(e),this.setXYZ(t,rr.x,rr.y,rr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)rr.fromBufferAttribute(this,t),rr.transformDirection(e),this.setXYZ(t,rr.x,rr.y,rr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?vt(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?yt(e,this.array):Math.round(e*t)}},sr=class extends or{constructor(e,t,n){super(new Uint16Array(e),t,n)}},cr=class extends or{constructor(e,t,n){super(new Uint32Array(e),t,n)}},q=class extends or{constructor(e,t,n){super(new Float32Array(e),t,n)}},lr=new Hn,ur=new G,dr=new G,fr=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?lr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ur.subVectors(e,this.center);let t=ur.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ur,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(dr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ur.copy(e.center).add(dr)),this.expandByPoint(ur.copy(e.center).sub(dr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},pr=0,mr=new Ut,hr=new _n,gr=new G,_r=new Hn,vr=new Hn,yr=new G,br=class e extends lt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pr++}),this.uuid=pt(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new($e(e)?cr:sr)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new K().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return mr.makeRotationFromQuaternion(e),this.applyMatrix4(mr),this}rotateX(e){return mr.makeRotationX(e),this.applyMatrix4(mr),this}rotateY(e){return mr.makeRotationY(e),this.applyMatrix4(mr),this}rotateZ(e){return mr.makeRotationZ(e),this.applyMatrix4(mr),this}translate(e,t,n){return mr.makeTranslation(e,t,n),this.applyMatrix4(mr),this}scale(e,t,n){return mr.makeScale(e,t,n),this.applyMatrix4(mr),this}lookAt(e){return hr.lookAt(e),hr.updateMatrix(),this.applyMatrix4(hr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gr).negate(),this.translate(gr.x,gr.y,gr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new q(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&V(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)H(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];_r.setFromBufferAttribute(n),this.morphTargetsRelative?(yr.addVectors(this.boundingBox.min,_r.min),this.boundingBox.expandByPoint(yr),yr.addVectors(this.boundingBox.max,_r.max),this.boundingBox.expandByPoint(yr)):(this.boundingBox.expandByPoint(_r.min),this.boundingBox.expandByPoint(_r.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&H(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)H(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new G,1/0);else if(e){let n=this.boundingSphere.center;if(_r.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];vr.setFromBufferAttribute(n),this.morphTargetsRelative?(yr.addVectors(_r.min,vr.min),_r.expandByPoint(yr),yr.addVectors(_r.max,vr.max),_r.expandByPoint(yr)):(_r.expandByPoint(vr.min),_r.expandByPoint(vr.max))}_r.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)yr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(yr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)yr.fromBufferAttribute(a,t),o&&(gr.fromBufferAttribute(e,t),yr.add(gr)),r=Math.max(r,n.distanceToSquared(yr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&H(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){H(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new or(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new G,s[e]=new G;let l=new G,u=new G,d=new G,f=new W,p=new W,m=new W,h=new G,g=new G;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new G,b=new G,x=new G,S=new G;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new or(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new G,i=new G,a=new G,o=new G,s=new G,c=new G,l=new G,u=new G;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)yr.fromBufferAttribute(e,t),yr.normalize(),e.setXYZ(t,yr.x,yr.y,yr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new or(a,r,i)}if(this.index===null)return V(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},xr=new G,Sr=new G,Cr=new K,wr=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=xr.subVectors(n,t).cross(Sr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(xr),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Cr.getNormalMatrix(e),r=this.coplanarPoint(xr).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Tr=0,Er=class extends lt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tr++}),this.uuid=pt(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Tn(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Je,this.stencilZFail=Je,this.stencilZPass=Je,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){V(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?V(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Tn().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new wr().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new W().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new W().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Dr=new G,Or=new G,kr=new G,Ar=new G,jr=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Dr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Dr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Dr.copy(this.origin).addScaledVector(this.direction,t),Dr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Or.copy(e).add(t).multiplyScalar(.5),kr.copy(t).sub(e).normalize(),Ar.copy(this.origin).sub(Or);let i=e.distanceTo(t)*.5,a=-this.direction.dot(kr),o=Ar.dot(this.direction),s=-Ar.dot(kr),c=Ar.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Or).addScaledVector(kr,d),f}intersectSphere(e,t){if(e.radius<0)return null;Dr.subVectors(e.center,this.origin);let n=Dr.dot(this.direction),r=Dr.dot(Dr)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Dr)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,ee=1/w,te=T-P*D,ne=E-F*D,re=O-P*A,ie=k-F*A,ae=j-P*N,oe=M-F*N,se=ae*ie-oe*re,I=te*oe-ne*ae,ce=re*ne-ie*te;if(r){if(se<0||I<0||ce<0)return null}else if((se<0||I<0||ce<0)&&(se>0||I>0||ce>0))return null;let le=se+I+ce;if(le===0)return null;let ue=ee*(se*D+I*A+ce*N);return(le>0?ue<0:ue>0)?null:this.at(ue/le,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Mr=class extends Er{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new Tn(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $t,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Nr=new Ut,Pr=new jr,Fr=new fr,Ir=new G,Lr=new G,Rr=new G,zr=new G,Br=new G,Vr=new G,Hr=new G,Ur=new G,Wr=class extends _n{constructor(e=new br,t=new Mr){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Vr.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Br.fromBufferAttribute(s,e),a?Vr.addScaledVector(Br,r):Vr.addScaledVector(Br.sub(t),r))}t.add(Vr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fr.copy(n.boundingSphere),Fr.applyMatrix4(i),Pr.copy(e.ray).recast(e.near),Fr.containsPoint(Pr.origin)===!1&&(Pr.intersectSphere(Fr,Ir)===null||Pr.origin.distanceToSquared(Ir)>(e.far-e.near)**2)||(Nr.copy(i).invert(),Pr.copy(e.ray).applyMatrix4(Nr),(n.boundingBox===null||Pr.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Pr)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=Kr(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=Kr(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=Kr(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=Kr(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Gr(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;Ur.copy(s),Ur.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Ur);return l<n.near||l>n.far?null:{distance:l,point:Ur.clone(),object:e}}function Kr(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Lr),e.getVertexPosition(c,Rr),e.getVertexPosition(l,zr);let u=Gr(e,t,n,r,Lr,Rr,zr,Hr);if(u){let e=new G;Vn.getBarycoord(Hr,Lr,Rr,zr,e),i&&(u.uv=Vn.getInterpolatedAttribute(i,s,c,l,e,new W)),a&&(u.uv1=Vn.getInterpolatedAttribute(a,s,c,l,e,new W)),o&&(u.normal=Vn.getInterpolatedAttribute(o,s,c,l,e,new G),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new G,materialIndex:0};Vn.getNormal(Lr,Rr,zr,t.normal),u.face=t,u.barycoord=e}return u}var qr=class extends Lt{constructor(e=null,t=1,n=1,r,i,a,o,s,c=f,l=f,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Jr=class extends or{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Yr=new fr,Xr=new W(.5,.5),Zr=new G,Qr=class{constructor(e=new wr,t=new wr,n=new wr,r=new wr,i=new wr,a=new wr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Qe,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Yr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Yr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Yr)}intersectsSprite(e){return Yr.center.set(0,0,0),Yr.radius=.7071067811865476+Xr.distanceTo(e.center),Yr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Yr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Zr.x=r.normal.x>0?e.max.x:e.min.x,Zr.y=r.normal.y>0?e.max.y:e.min.y,Zr.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Zr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},$r=new Ut,ei=class e{constructor(){this.coordinateSystem=Qe,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];$r.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Qr),n[e].setFromProjectionMatrix($r,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Qr),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},ti=class extends Lt{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ni=class extends Lt{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ri=class extends Lt{constructor(e,t,n=C,r,i,a,o=f,s=f,c,l=P,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Nt(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ii=class extends ri{constructor(e,t=C,n=301,r,i,a=f,o=f,s,c=P){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ai=class extends Lt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},oi=class e extends br{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new q(c,3)),this.setAttribute(`normal`,new q(l,3)),this.setAttribute(`uv`,new q(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new G;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},si=class e extends br{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new G,l=new W;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new q(a,3)),this.setAttribute(`normal`,new q(o,3)),this.setAttribute(`uv`,new q(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ci=class e extends br{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new q(u,3)),this.setAttribute(`normal`,new q(d,3)),this.setAttribute(`uv`,new q(f,2));function _(){let a=new G,_=new G,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new W,m=new G,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},li=class e extends ci{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ui=class e extends br{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new q(p,3)),this.setAttribute(`normal`,new q(m,3)),this.setAttribute(`uv`,new q(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},di=class e extends br{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new G,d=new G,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new q(p,3)),this.setAttribute(`normal`,new q(m,3)),this.setAttribute(`uv`,new q(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},fi=class e extends br{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new G,f=new G,p=new G;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new q(c,3)),this.setAttribute(`normal`,new q(l,3)),this.setAttribute(`uv`,new q(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function pi(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(hi(i))i.isRenderTargetTexture?(V(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(hi(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function mi(e){let t={};for(let n=0;n<e.length;n++){let r=pi(e[n]);for(let e in r)t[e]=r[e]}return t}function hi(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function gi(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function _i(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Dt.workingColorSpace}var vi={clone:pi,merge:mi},yi=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bi=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xi=class extends Er{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yi,this.fragmentShader=bi,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=pi(e.uniforms),this.uniformsGroups=gi(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new Tn().setHex(r.value);break;case`v2`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new G().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Rt().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new K().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Ut().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Si=class extends xi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Ci=class extends Er{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Ue,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},wi=class extends Er{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ti(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Ei(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Di=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Oi=class extends Di{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Be,endingEnd:Be}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ve:i=e,o=2*t-n;break;case He:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Ve:a=e,s=2*n-t;break;case He:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},ki=class extends Di{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Ai=class extends Di{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ji=class extends Di{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Pi(n,t,g,y,r);i[p]=Mi(x,o,_,b,m)}return i}};function Mi(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Ni(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Pi(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Mi(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Ni(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Fi=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Ti(t,this.TimeBufferType),this.values=Ti(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ti(e.times,Array),values:Ti(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Ei(e.settings)&&(n.settings={inTangents:Ti(e.settings.inTangents,Array),outTangents:Ti(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ai(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ki(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Oi(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ji(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case B:t=this.InterpolantFactoryMethodDiscrete;break;case Le:t=this.InterpolantFactoryMethodLinear;break;case Re:t=this.InterpolantFactoryMethodSmooth;break;case ze:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return V(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return B;case this.InterpolantFactoryMethodLinear:return Le;case this.InterpolantFactoryMethodSmooth:return Re;case this.InterpolantFactoryMethodBezier:return ze}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Ei(this.settings)&&(Ii(this.settings.inTangents,e),Ii(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Ei(this.settings)&&(Li(this.settings.inTangents,e),Li(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(H(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(H(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){H(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){H(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&et(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){H(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Re,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Ei(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Ii(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Li(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Fi.prototype.ValueTypeName=``,Fi.prototype.TimeBufferType=Float32Array,Fi.prototype.ValueBufferType=Float32Array,Fi.prototype.DefaultInterpolation=Le;var Ri=class extends Fi{constructor(e,t,n){super(e,t,n)}};Ri.prototype.ValueTypeName=`bool`,Ri.prototype.ValueBufferType=Array,Ri.prototype.DefaultInterpolation=B,Ri.prototype.InterpolantFactoryMethodLinear=void 0,Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var zi=class extends Fi{constructor(e,t,n,r){super(e,t,n,r)}};zi.prototype.ValueTypeName=`color`;var Bi=class extends Fi{constructor(e,t,n,r){super(e,t,n,r)}};Bi.prototype.ValueTypeName=`number`;var Vi=class extends Di{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)bt.slerpFlat(i,0,a,c-o,a,c,s);return i}},Hi=class extends Fi{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Vi(this.times,this.values,this.getValueSize(),e)}};Hi.prototype.ValueTypeName=`quaternion`,Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ui=class extends Fi{constructor(e,t,n){super(e,t,n)}};Ui.prototype.ValueTypeName=`string`,Ui.prototype.ValueBufferType=Array,Ui.prototype.DefaultInterpolation=B,Ui.prototype.InterpolantFactoryMethodLinear=void 0,Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var Wi=class extends Fi{constructor(e,t,n,r){super(e,t,n,r)}};Wi.prototype.ValueTypeName=`vector`;var Gi=new G,Ki=new bt,qi=new G,Ji=class extends _n{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Ut,this.projectionMatrix=new Ut,this.projectionMatrixInverse=new Ut,this.coordinateSystem=Qe,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Gi,Ki,qi),qi.x===1&&qi.y===1&&qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Gi,Ki,qi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Gi,Ki,qi),qi.x===1&&qi.y===1&&qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Gi,Ki,qi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Yi=new G,Xi=new W,Zi=new W,Qi=class extends Ji{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ft*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(dt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ft*2*Math.atan(Math.tan(dt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z),Yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z)}getViewSize(e,t){return this.getViewBounds(e,Xi,Zi),t.subVectors(Zi,Xi)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(dt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},$i=class extends Ji{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ea=class extends br{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},ta=-90,na=1,ra=class extends _n{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Qi(ta,na,e,t);r.layers=this.layers,this.add(r);let i=new Qi(ta,na,e,t);i.layers=this.layers,this.add(i);let a=new Qi(ta,na,e,t);a.layers=this.layers,this.add(a);let o=new Qi(ta,na,e,t);o.layers=this.layers,this.add(o);let s=new Qi(ta,na,e,t);s.layers=this.layers,this.add(s);let c=new Qi(ta,na,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ia=class extends Qi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},aa=`\\[\\]\\.:\\/`,oa=RegExp(`[\\[\\]\\.:\\/]`,`g`),sa=`[^\\[\\]\\.:\\/]`,ca=`[^`+aa.replace(`\\.`,``)+`]`,la=`((?:WC+[\\/:])*)`.replace(`WC`,sa),ua=`(WCOD+)?`.replace(`WCOD`,ca),da=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,sa),fa=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,sa),pa=RegExp(`^`+la+ua+da+fa+`$`),ma=[`material`,`materials`,`bones`,`map`],ha=class{constructor(e,t,n){let r=n||ga.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ga=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(oa,``)}static parseTrackName(e){let t=pa.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);ma.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){V(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){H(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){H(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){H(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){H(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){H(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){H(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){H(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){H(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){H(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){H(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ga.Composite=ha,ga.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ga.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ga.prototype.GetterByBindingType=[ga.prototype._getValue_direct,ga.prototype._getValue_array,ga.prototype._getValue_arrayElement,ga.prototype._getValue_toArray],ga.prototype.SetterByBindingTypeAndVersioning=[[ga.prototype._setValue_direct,ga.prototype._setValue_direct_setNeedsUpdate,ga.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ga.prototype._setValue_array,ga.prototype._setValue_array_setNeedsUpdate,ga.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ga.prototype._setValue_arrayElement,ga.prototype._setValue_arrayElement_setNeedsUpdate,ga.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ga.prototype._setValue_fromArray,ga.prototype._setValue_fromArray_setNeedsUpdate,ga.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],a=class{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},a.prototype.isMatrix2=!0;function _a(e,t,n,r){let i=va(r);switch(n){case j:return e*t;case ee:case te:return e*t/i.components*i.byteLength;case ne:case re:return e*t*2/i.components*i.byteLength;case M:return e*t*3/i.components*i.byteLength;case N:case ie:return e*t*4/i.components*i.byteLength;case ae:case oe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case se:case I:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case le:case de:return Math.max(e,16)*Math.max(t,8)/4;case ce:case ue:return Math.max(e,8)*Math.max(t,8)/2;case fe:case pe:case he:case ge:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case me:case _e:case ve:case ye:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case be:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case xe:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Se:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Ce:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case we:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Te:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Ee:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case De:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Oe:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ke:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Ae:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case je:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Me:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case L:case Ne:case Pe:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Fe:case R:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Ie:case z:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function va(e){switch(e){case v:case y:return{byteLength:1,components:1};case x:case b:case T:return{byteLength:2,components:1};case E:case D:return{byteLength:2,components:4};case C:case S:case w:return{byteLength:4,components:1};case k:case A:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?V(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function ya(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function ba(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var J={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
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
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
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
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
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
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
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
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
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
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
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
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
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
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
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
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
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
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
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
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
void main() {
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
	#include <morphinstance_vertex>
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
}`,meshlambert_frag:`#define LAMBERT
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
#include <envmap_physical_pars_fragment>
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_frag:`#define PHONG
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
#include <envmap_physical_pars_fragment>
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
}`,meshtoon_frag:`#define TOON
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
}`,shadow_frag:`uniform vec3 color;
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
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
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
}`},Y={common:{diffuse:{value:new Tn(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new K},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new K}},envmap:{envMap:{value:null},envMapRotation:{value:new K},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new K}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new K}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new K},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new K},normalScale:{value:new W(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new K},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new K}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new K}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new K}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Tn(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Tn(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0},uvTransform:{value:new K}},sprite:{diffuse:{value:new Tn(0xffffff)},opacity:{value:1},center:{value:new W(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new K},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0}}},xa={basic:{uniforms:mi([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.fog]),vertexShader:J.meshbasic_vert,fragmentShader:J.meshbasic_frag},lambert:{uniforms:mi([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new Tn(0)},envMapIntensity:{value:1}}]),vertexShader:J.meshlambert_vert,fragmentShader:J.meshlambert_frag},phong:{uniforms:mi([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new Tn(0)},specular:{value:new Tn(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:J.meshphong_vert,fragmentShader:J.meshphong_frag},standard:{uniforms:mi([Y.common,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.roughnessmap,Y.metalnessmap,Y.fog,Y.lights,{emissive:{value:new Tn(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:J.meshphysical_vert,fragmentShader:J.meshphysical_frag},toon:{uniforms:mi([Y.common,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.gradientmap,Y.fog,Y.lights,{emissive:{value:new Tn(0)}}]),vertexShader:J.meshtoon_vert,fragmentShader:J.meshtoon_frag},matcap:{uniforms:mi([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,{matcap:{value:null}}]),vertexShader:J.meshmatcap_vert,fragmentShader:J.meshmatcap_frag},points:{uniforms:mi([Y.points,Y.fog]),vertexShader:J.points_vert,fragmentShader:J.points_frag},dashed:{uniforms:mi([Y.common,Y.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:J.linedashed_vert,fragmentShader:J.linedashed_frag},depth:{uniforms:mi([Y.common,Y.displacementmap]),vertexShader:J.depth_vert,fragmentShader:J.depth_frag},normal:{uniforms:mi([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,{opacity:{value:1}}]),vertexShader:J.meshnormal_vert,fragmentShader:J.meshnormal_frag},sprite:{uniforms:mi([Y.sprite,Y.fog]),vertexShader:J.sprite_vert,fragmentShader:J.sprite_frag},background:{uniforms:{uvTransform:{value:new K},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:J.background_vert,fragmentShader:J.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new K}},vertexShader:J.backgroundCube_vert,fragmentShader:J.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:J.cube_vert,fragmentShader:J.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:J.equirect_vert,fragmentShader:J.equirect_frag},distance:{uniforms:mi([Y.common,Y.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:J.distance_vert,fragmentShader:J.distance_frag},shadow:{uniforms:mi([Y.lights,Y.fog,{color:{value:new Tn(0)},opacity:{value:1}}]),vertexShader:J.shadow_vert,fragmentShader:J.shadow_frag}};xa.physical={uniforms:mi([xa.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new K},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new K},clearcoatNormalScale:{value:new W(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new K},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new K},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new K},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new K},sheen:{value:0},sheenColor:{value:new Tn(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new K},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new K},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new K},transmissionSamplerSize:{value:new W},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new K},attenuationDistance:{value:0},attenuationColor:{value:new Tn(0)},specularColor:{value:new Tn(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new K},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new K},anisotropyVector:{value:new W},anisotropyMap:{value:null},anisotropyMapTransform:{value:new K}}]),vertexShader:J.meshphysical_vert,fragmentShader:J.meshphysical_frag};var Sa={r:0,b:0,g:0},Ca=new Ut,wa=new K;wa.set(-1,0,0,0,1,0,0,0,1);function Ta(e,t,n,r,i,a){let o=new Tn(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new Wr(new oi(1,1,1),new xi({name:`BackgroundCubeMaterial`,uniforms:pi(xa.backgroundCube.uniforms),vertexShader:xa.backgroundCube.vertexShader,fragmentShader:xa.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Ca.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(wa),l.material.toneMapped=Dt.getTransfer(i.colorSpace)!==qe,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Wr(new ui(2,2),new xi({name:`BackgroundMaterial`,uniforms:pi(xa.background.uniforms),vertexShader:xa.background.vertexShader,fragmentShader:xa.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Dt.getTransfer(i.colorSpace)!==qe,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Sa,_i(e)),n.buffers.color.setClear(Sa.r,Sa.g,Sa.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Ea(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Da(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Oa(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(V(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&V(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&V(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function ka(e){let t=this,n=null,r=0,i=!1,a=!1,o=new wr,s=new K,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Aa=class extends Bt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ti(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new oi(5,5,5),i=new xi({name:`CubemapFromEquirect`,uniforms:pi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Wr(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=h),new ra(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},ja=256,Ma=3,Na=20,Pa=256,Fa=16,Ia=3,La=new G,Ra=new Tn,za=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ra(1,10,null),this._boxMesh=new Wr(new oi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=La}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Ra));let h=new ra(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ka(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ga(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ja,gt(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?ja:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ba(e,!1,!1),n=Math.log2(e)-Ma;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ba(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ka()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ga()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ha(),this._integrationMaterial=Ua());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Fa);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Ia)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Pa*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Wa());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Ba(e,t,n){return new Aa(e,{minFilter:_,generateMipmaps:t,type:T,colorSpace:Ge,depthBuffer:n})}function Va(e,t,n){return new xi({name:e,uniforms:t,vertexShader:J.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Ha(){return Va(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Pa}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Ua(){return Va(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Fa}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Wa(){return Va(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Na}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Ga(){return Va(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Ka(){return Va(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function qa(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new Aa(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new za(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new za(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Ja(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ot(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Ya(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?cr:sr)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function Xa(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Za(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:H(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Qa(e,t,n){let r=new WeakMap,i=new Rt;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Vt(h,p,m,u);g.type=w,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new W(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function $a(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var eo={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function to(e,t,n,r,i,a){let o=new Bt(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new br;u.setAttribute(`position`,new q([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new q([0,2,0,0,2,0],2));let d=new Si({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Wr(u,d),p=new $i(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new Bt(t,n,{type:T,depthBuffer:!1,stencilBuffer:!1}),c=new Bt(t,n,{type:T,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new ri(t,n),a===!0&&(l.format=F,l.type=O)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Dt.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=eo[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var no=new Lt,ro=new ri(1,1),io=new ii(1),ao=new Vt,oo=new Ht,so=new ti,co=[],lo=[],uo=new Float32Array(16),fo=new Float32Array(9),po=new Float32Array(4);function mo(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=co[i];if(a===void 0&&(a=new Float32Array(i),co[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function ho(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function go(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function _o(e,t){let n=lo[t];n===void 0&&(n=new Int32Array(t),lo[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function vo(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function yo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ho(n,t))return;e.uniform2fv(this.addr,t),go(n,t)}}function bo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(ho(n,t))return;e.uniform3fv(this.addr,t),go(n,t)}}function xo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ho(n,t))return;e.uniform4fv(this.addr,t),go(n,t)}}function So(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ho(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),go(n,t)}else{if(ho(n,r))return;po.set(r),e.uniformMatrix2fv(this.addr,!1,po),go(n,r)}}function Co(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ho(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),go(n,t)}else{if(ho(n,r))return;fo.set(r),e.uniformMatrix3fv(this.addr,!1,fo),go(n,r)}}function wo(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ho(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),go(n,t)}else{if(ho(n,r))return;uo.set(r),e.uniformMatrix4fv(this.addr,!1,uo),go(n,r)}}function To(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Eo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ho(n,t))return;e.uniform2iv(this.addr,t),go(n,t)}}function Do(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ho(n,t))return;e.uniform3iv(this.addr,t),go(n,t)}}function Oo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ho(n,t))return;e.uniform4iv(this.addr,t),go(n,t)}}function ko(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Ao(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ho(n,t))return;e.uniform2uiv(this.addr,t),go(n,t)}}function jo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ho(n,t))return;e.uniform3uiv(this.addr,t),go(n,t)}}function Mo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ho(n,t))return;e.uniform4uiv(this.addr,t),go(n,t)}}function No(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Po(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?No(ro):no,n.setTexture2D(t||a,i)}function Fo(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||oo,i)}function Io(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?No(io):so,n.setTextureCube(t||a,i)}function Lo(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||ao,i)}function Ro(e){switch(e){case 5126:return vo;case 35664:return yo;case 35665:return bo;case 35666:return xo;case 35674:return So;case 35675:return Co;case 35676:return wo;case 5124:case 35670:return To;case 35667:case 35671:return Eo;case 35668:case 35672:return Do;case 35669:case 35673:return Oo;case 5125:return ko;case 36294:return Ao;case 36295:return jo;case 36296:return Mo;case 35678:case 36198:case 36298:case 36306:case 35682:return Po;case 35679:case 36299:case 36307:return Fo;case 35680:case 36300:case 36308:case 36293:return Io;case 36289:case 36303:case 36311:case 36292:return Lo}}function zo(e,t){e.uniform1fv(this.addr,t)}function Bo(e,t){let n=mo(t,this.size,2);e.uniform2fv(this.addr,n)}function Vo(e,t){let n=mo(t,this.size,3);e.uniform3fv(this.addr,n)}function Ho(e,t){let n=mo(t,this.size,4);e.uniform4fv(this.addr,n)}function Uo(e,t){let n=mo(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Wo(e,t){let n=mo(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Go(e,t){let n=mo(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Ko(e,t){e.uniform1iv(this.addr,t)}function qo(e,t){e.uniform2iv(this.addr,t)}function Jo(e,t){e.uniform3iv(this.addr,t)}function Yo(e,t){e.uniform4iv(this.addr,t)}function Xo(e,t){e.uniform1uiv(this.addr,t)}function Zo(e,t){e.uniform2uiv(this.addr,t)}function Qo(e,t){e.uniform3uiv(this.addr,t)}function $o(e,t){e.uniform4uiv(this.addr,t)}function es(e,t,n){let r=this.cache,i=t.length,a=_o(n,i);ho(r,a)||(e.uniform1iv(this.addr,a),go(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?No(ro):no;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function ts(e,t,n){let r=this.cache,i=t.length,a=_o(n,i);ho(r,a)||(e.uniform1iv(this.addr,a),go(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||oo,a[e])}function ns(e,t,n){let r=this.cache,i=t.length,a=_o(n,i);ho(r,a)||(e.uniform1iv(this.addr,a),go(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?No(io):so;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function rs(e,t,n){let r=this.cache,i=t.length,a=_o(n,i);ho(r,a)||(e.uniform1iv(this.addr,a),go(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||ao,a[e])}function is(e){switch(e){case 5126:return zo;case 35664:return Bo;case 35665:return Vo;case 35666:return Ho;case 35674:return Uo;case 35675:return Wo;case 35676:return Go;case 5124:case 35670:return Ko;case 35667:case 35671:return qo;case 35668:case 35672:return Jo;case 35669:case 35673:return Yo;case 5125:return Xo;case 36294:return Zo;case 36295:return Qo;case 36296:return $o;case 35678:case 36198:case 36298:case 36306:case 35682:return es;case 35679:case 36299:case 36307:return ts;case 35680:case 36300:case 36308:case 36293:return ns;case 36289:case 36303:case 36311:case 36292:return rs}}var as=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ro(t.type)}},os=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=is(t.type)}},ss=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},cs=/(\w+)(\])?(\[|\.)?/g;function ls(e,t){e.seq.push(t),e.map[t.id]=t}function us(e,t,n){let r=e.name,i=r.length;for(cs.lastIndex=0;;){let a=cs.exec(r),o=cs.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){ls(n,l===void 0?new as(s,e,t):new os(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new ss(s),ls(n,e)),n=e}}}var ds=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);us(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function fs(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var ps=37297,ms=0;function hs(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var gs=new K;function _s(e){Dt._getMatrix(gs,Dt.workingColorSpace,e);let t=`mat3( ${gs.elements.map(e=>e.toFixed(4))} )`;switch(Dt.getTransfer(e)){case Ke:return[t,`LinearTransferOETF`];case qe:return[t,`sRGBTransferOETF`];default:return V(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function vs(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+hs(e.getShaderSource(t),r)}return i}function ys(e,t){let n=_s(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var bs={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function xs(e,t){let n=bs[t];return n===void 0?(V(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Ss=new G;function Cs(){return Dt.getLuminanceCoefficients(Ss),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Ss.x.toFixed(4)}, ${Ss.y.toFixed(4)}, ${Ss.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function ws(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Ds).join(`
`)}function Ts(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Es(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Ds(e){return e!==``}function Os(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ks(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var As=/^[ \t]*#include +<([\w\d./]+)>/gm;function js(e){return e.replace(As,Ms)}function Ms(e,t){let n=J[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return js(n)}var Ns=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ps(e){return e.replace(Ns,Fs)}function Fs(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Is(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var Ls={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Rs(e){return Ls[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var zs={302:`ENVMAP_MODE_REFRACTION`};function Bs(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:zs[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Vs={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Hs(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Vs[e.combine]||`ENVMAP_BLENDING_NONE`}function Us(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Rs(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Bs(n),d=Hs(n),f=ws(n),p=Ts(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Ds).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Ds).join(`
`),g.length>0&&(g+=`
`)):(h=[Is(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Ds).join(`
`),g=[Is(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:J.tonemapping_pars_fragment,n.toneMapping===0?``:xs(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,J.colorspace_pars_fragment,ys(`linearToOutputTexel`,n.outputColorSpace),Cs(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Ds).join(`
`)),o=js(o),o=Os(o,n),o=ks(o,n),s=js(s),s=Os(s,n),s=ks(s,n),o=Ps(o),s=Ps(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=fs(i,i.VERTEX_SHADER,v),x=fs(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=vs(i,b,`vertex`),n=vs(i,x,`fragment`);H(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):V(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new ds(i,m),w=Es(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,ps)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=ms++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Ws=0,Gs=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ks(e),t.set(e,n)),n}},Ks=class{constructor(e){this.id=Ws++,this.code=e,this.usedTimes=0}};function qs(e){return e===1030||e===37490||e===36285}function Js(e,t,n,r,i,a){let o=new en,s=new Gs,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&V(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=xa[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,F=!!i.matcap,ee=!!b,te=ee&&b.isPMREMTexture===!0,ne=!!i.aoMap,re=!!i.lightMap,ie=!!i.bumpMap&&i.wireframe===!1,ae=!!i.normalMap,oe=!!i.displacementMap,se=!!i.emissiveMap,I=!!i.metalnessMap,ce=!!i.roughnessMap,le=i.anisotropy>0,ue=i.clearcoat>0,de=i.diffuseRoughness>0,fe=i.dispersion>0,pe=i.retroreflectivity>0,me=i.iridescence>0,he=i.sheen>0,ge=i.transmission>0,_e=le&&!!i.anisotropyMap,ve=ue&&!!i.clearcoatMap,ye=ue&&!!i.clearcoatNormalMap,be=ue&&!!i.clearcoatRoughnessMap,xe=de&&!!i.diffuseRoughnessMap,Se=me&&!!i.iridescenceMap,Ce=me&&!!i.iridescenceThicknessMap,we=he&&!!i.sheenColorMap,Te=he&&!!i.sheenRoughnessMap,Ee=!!i.specularMap,De=!!i.specularColorMap,Oe=!!i.specularIntensityMap,ke=ge&&!!i.transmissionMap,Ae=ge&&!!i.thicknessMap,je=!!i.gradientMap,Me=!!i.alphaMap,L=i.alphaTest>0,Ne=!!i.alphaHash,Pe=!!i.extensions,Fe=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Fe=e.toneMapping);let R=te?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Ie={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Dt.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:F,envMap:ee,envMapMode:ee&&b.mapping,envMapPMREM:te,envMapMaxLod:te?R.length-1:null,envMapSize:te?R[0].width:null,aoMap:ne,lightMap:re,bumpMap:ie,normalMap:ae,displacementMap:oe,emissiveMap:se,normalMapObjectSpace:ae&&i.normalMapType===1,normalMapTangentSpace:ae&&i.normalMapType===0,packedNormalMap:ae&&i.normalMapType===0&&qs(i.normalMap.format),metalnessMap:I,roughnessMap:ce,anisotropy:le,anisotropyMap:_e,clearcoat:ue,clearcoatMap:ve,clearcoatNormalMap:ye,clearcoatRoughnessMap:be,diffuseRoughness:de,diffuseRoughnessMap:xe,dispersion:fe,retroreflection:pe,iridescence:me,iridescenceMap:Se,iridescenceThicknessMap:Ce,sheen:he,sheenColorMap:we,sheenRoughnessMap:Te,specularMap:Ee,specularColorMap:De,specularIntensityMap:Oe,transmission:ge,transmissionMap:ke,thicknessMap:Ae,gradientMap:je,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Me,alphaTest:L,alphaHash:Ne,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:ne&&p(i.aoMap.channel),lightMapUv:re&&p(i.lightMap.channel),bumpMapUv:ie&&p(i.bumpMap.channel),normalMapUv:ae&&p(i.normalMap.channel),displacementMapUv:oe&&p(i.displacementMap.channel),emissiveMapUv:se&&p(i.emissiveMap.channel),metalnessMapUv:I&&p(i.metalnessMap.channel),roughnessMapUv:ce&&p(i.roughnessMap.channel),anisotropyMapUv:_e&&p(i.anisotropyMap.channel),clearcoatMapUv:ve&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ye&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xe&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Se&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:we&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Te&&p(i.sheenRoughnessMap.channel),specularMapUv:Ee&&p(i.specularMap.channel),specularColorMapUv:De&&p(i.specularColorMap.channel),specularIntensityMapUv:Oe&&p(i.specularIntensityMap.channel),transmissionMapUv:ke&&p(i.transmissionMap.channel),thicknessMapUv:Ae&&p(i.thicknessMap.channel),alphaMapUv:Me&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(ae||le),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(P||Me),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&ae===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Fe,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&Dt.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:se&&i.emissiveMap.isVideoTexture===!0&&Dt.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Pe&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Pe&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Ie.vertexUv1s=c.has(1),Ie.vertexUv2s=c.has(2),Ie.vertexUv3s=c.has(3),c.clear(),Ie}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=xa[t];n=vi.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Us(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function Ys(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Xs(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Zs(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Qs(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Xs),r.length>1&&r.sort(t||Zs),i.length>1&&i.sort(t||Zs)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function $s(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Qs,e.set(t,[i])):n>=r.length?(i=new Qs,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function ec(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new G,color:new Tn};break;case`SpotLight`:n={position:new G,direction:new G,color:new Tn,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new G,color:new Tn,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new G,skyColor:new Tn,groundColor:new Tn};break;case`RectAreaLight`:n={color:new Tn,position:new G,halfWidth:new G,halfHeight:new G}}return e[t.id]=n,n}}}function tc(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var nc=0;function rc(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function ic(e){let t=new ec,n=tc(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new G);let i=new G,a=new Ut,o=new Ut;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(rc);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Y.LTC_FLOAT_1,r.rectAreaLTC2=Y.LTC_FLOAT_2):(r.rectAreaLTC1=Y.LTC_HALF_1,r.rectAreaLTC2=Y.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=nc++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function ac(e){let t=new ic(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function oc(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new ac(e),t.set(n,[a])):r>=i.length?(a=new ac(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var sc=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cc=`uniform sampler2D shadow_pass;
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
}`,lc=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],uc=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],dc=new Ut,fc=new G,pc=new G;function mc(e,t,n){let r=new Qr,i=new W,a=new W,o=new Rt,s=new Ci,c=new wi,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},p=new xi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new W},radius:{value:4}},vertexShader:sc,fragmentShader:cc}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let g=new br;g.setAttribute(`position`,new or(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Wr(g,p),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let y=this.type;this.render=function(t,n,s){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||t.length===0)return;this.type===2&&(V(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let m=y!==this.type;m&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){V(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let g=d.getFrameExtents();i.multiply(g),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/g.x),i.x=a.x*g.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/g.y),i.y=a.y*g.y,d.mapSize.y=a.y));let _=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=_,d.map===null||m===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){V(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new Bt(i.x,i.y,{format:ne,type:T,minFilter:h,magFilter:h,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new ri(i.x,i.y,w),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=P,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=f,d.map.depthTexture.magFilter=f}else l.isPointLight?(d.map=new Aa(i.x),d.map.depthTexture=new ii(i.x,C)):(d.map=new Bt(i.x,i.y),d.map.depthTexture=new ri(i.x,i.y,C)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=P,this.type===1?(d.map.depthTexture.compareFunction=_?518:515,d.map.depthTexture.minFilter=h,d.map.depthTexture.magFilter=h):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=f,d.map.depthTexture.magFilter=f);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let v=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let y=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<v;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),fc.setFromMatrixPosition(l.matrixWorld),e.position.copy(fc),pc.copy(e.position),pc.add(lc[t]),e.up.copy(uc[t]),e.lookAt(pc),e.updateMatrixWorld(),n.makeTranslation(-fc.x,-fc.y,-fc.z),dc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(dc,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),p.viewport(o)}r=d.getFrustum(t),S(n,s,i,l,y,this.type)}d.isPointLightShadow!==!0&&this.type===3&&b(d,s),d.needsUpdate=!1}y=this.type,v.needsUpdate=!1,e.setRenderTarget(c,l,d)};function b(n,r){let a=t.update(_);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,m.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),n.mapPass===null?n.mapPass=new Bt(i.x,i.y,{format:ne,type:T}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,_,null),m.uniforms.shadow_pass.value=n.mapPass.texture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,m,_,null)}function x(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function S(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=x(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=x(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)S(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function hc(e,t){function n(){let t=!1,n=new Rt,r=null,i=new Rt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?I(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ct[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?I(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new Tn(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,M=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,P=0,F=e.getParameter(e.VERSION);F.indexOf(`WebGL`)===-1?F.indexOf(`OpenGL ES`)!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),N=P>=2):(P=parseFloat(/^WebGL (\d)/.exec(F)[1]),N=P>=1);let ee=null,te={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new Rt().fromArray(ne),ae=new Rt().fromArray(re);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let se={};se[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),I(e.DEPTH_TEST),o.setFunc(3),ge(!1),_e(1),I(e.CULL_FACE),me(0);function I(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function ce(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function le(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function ue(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function de(t){return h!==t&&(e.useProgram(t),h=t,!0)}let fe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};fe[103]=e.MIN,fe[104]=e.MAX;let pe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function me(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(ce(e.BLEND),g=!1);else if(g===!1&&(I(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:H(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:H(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:H(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:H(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a=a||n,o=o||r,s=s||i,(n!==v||a!==x)&&(e.blendEquationSeparate(fe[n],fe[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(pe[r],pe[i],pe[o],pe[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function he(t,n){t.side===2?ce(e.CULL_FACE):I(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ge(r),t.blending===1&&t.transparent===!1?me(0):me(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ye(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?I(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)}function ge(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function _e(t){t===0?ce(e.CULL_FACE):(I(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function ve(t){t!==k&&(N&&e.lineWidth(t),k=t)}function ye(t,n,r){t?(I(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):ce(e.POLYGON_OFFSET_FILL)}function be(t){t?I(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)}function xe(t){t===void 0&&(t=e.TEXTURE0+M-1),ee!==t&&(e.activeTexture(t),ee=t)}function Se(t,n,r){r===void 0&&(r=ee===null?e.TEXTURE0+M-1:ee);let i=te[r];i===void 0&&(i={type:void 0,texture:void 0},te[r]=i),(i.type!==t||i.texture!==n)&&(ee!==r&&(e.activeTexture(r),ee=r),e.bindTexture(t,n||se[t]),i.type=t,i.texture=n)}function Ce(){let t=te[ee];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function we(){try{e.compressedTexImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}}function Te(){try{e.compressedTexImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}}function Ee(){try{e.texSubImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}}function De(){try{e.texSubImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}}function Oe(){try{e.compressedTexSubImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}}function ke(){try{e.compressedTexSubImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}}function Ae(){try{e.texStorage2D(...arguments)}catch(e){H(`WebGLState:`,e)}}function je(){try{e.texStorage3D(...arguments)}catch(e){H(`WebGLState:`,e)}}function Me(){try{e.texImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}}function L(){try{e.texImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}}function Ne(t){return d[t]===void 0?e.getParameter(t):d[t]}function Pe(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Fe(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))}function R(t){ae.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ae.copy(t))}function Ie(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function z(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function B(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},ee=null,te={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new Tn(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ie.set(0,0,e.canvas.width,e.canvas.height),ae.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:I,disable:ce,bindFramebuffer:le,drawBuffers:ue,useProgram:de,setBlending:me,setMaterial:he,setFlipSided:ge,setCullFace:_e,setLineWidth:ve,setPolygonOffset:ye,setScissorTest:be,activeTexture:xe,bindTexture:Se,unbindTexture:Ce,compressedTexImage2D:we,compressedTexImage3D:Te,texImage2D:Me,texImage3D:L,pixelStorei:Pe,getParameter:Ne,updateUBOMapping:Ie,uniformBlockBinding:z,texStorage2D:Ae,texStorage3D:je,texSubImage2D:Ee,texSubImage3D:De,compressedTexSubImage2D:Oe,compressedTexSubImage3D:ke,scissor:Fe,viewport:R,reset:B}}function gc(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new W,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):tt(`canvas`)}function D(e,t,n){let r=1,i=ke(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),V(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&V(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.generateMipmaps}function k(t){e.generateMipmap(t)}function A(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function j(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];V(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||V(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Ke:Dt.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function M(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,V(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function N(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function P(e){let t=new WeakRef(e);r.get(e).__ref=t,C.add(t),w.register(e,t,t)}function ee(e){let t=r.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function te(e){re(e.target)}function ne(e){ie(e.target)}function re(e){e.removeEventListener(`dispose`,te),ee(e),ae(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function ie(e){e.removeEventListener(`dispose`,ne),ee(e),se(e)}function ae(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=S.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&oe(e),Object.keys(i).length===0&&S.delete(n)}r.remove(e)}function oe(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=S.get(i);delete a[n.__cacheKey],o.memory.textures--}function se(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&re(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let I=0;function ce(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function le(t,i){let a=r.get(t);if(t.isVideoTexture&&De(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)V(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)V(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ve(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ue(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?ye(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let de={[l]:e.REPEAT,[u]:e.CLAMP_TO_EDGE,[d]:e.MIRRORED_REPEAT},fe={[f]:e.NEAREST,[p]:e.NEAREST_MIPMAP_NEAREST,[m]:e.NEAREST_MIPMAP_LINEAR,[h]:e.LINEAR,[g]:e.LINEAR_MIPMAP_NEAREST,[_]:e.LINEAR_MIPMAP_LINEAR},pe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function me(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&V(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,de[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,de[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,de[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,fe[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,fe[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,pe[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function he(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,te),P(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let s=ce(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&oe(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ge(e,t,n){return Math.floor(Math.floor(e/n)/t)}function _e(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ge(n.start,r.width,4),c=ge(t.start,r.width,4);n.start<=i+1&&a===c&&ge(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function ve(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=he(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=Dt.getPrimaries(Dt.workingColorSpace),r=o.colorSpace===``?null:Dt.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=D(o.image,!1,i.maxTextureSize);t=Oe(o,t);let r=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=j(o.internalFormat,r,f,o.normalized,o.colorSpace,o.isVideoTexture);me(c,o);let m,h=o.mipmaps,g=o.isVideoTexture!==!0,_=d.__version===void 0||l===!0,v=u.dataReady,y=N(o,t);if(o.isDepthTexture)p=M(o.format===F,o.type),_&&(g?n.texStorage2D(e.TEXTURE_2D,1,p,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,f,null));else if(o.isDataTexture){if(h.length>0){g&&_&&n.texStorage2D(e.TEXTURE_2D,y,p,h[0].width,h[0].height);for(let t=0,i=h.length;t<i;t++)m=h[t],g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,f,m.data);o.generateMipmaps=!1}else g?(_&&n.texStorage2D(e.TEXTURE_2D,y,p,t.width,t.height),v&&_e(o,t,r,f)):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,f,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){g&&_&&n.texStorage3D(e.TEXTURE_2D_ARRAY,y,p,h[0].width,h[0].height,t.depth);for(let i=0,a=h.length;i<a;i++)if(m=h[i],o.format!==1023){if(r!==null){if(g){if(v){if(o.layerUpdates.size>0){let t=_a(m.width,m.height,o.format,o.type);for(let a of o.layerUpdates){let o=m.data.subarray(a*t/m.data.BYTES_PER_ELEMENT,(a+1)*t/m.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,m.width,m.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,m.width,m.height,t.depth,r,m.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,p,m.width,m.height,t.depth,0,m.data,0,0)}else V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,m.width,m.height,t.depth,r,f,m.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,p,m.width,m.height,t.depth,0,r,f,m.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{g&&_&&n.texStorage2D(e.TEXTURE_2D,y,p,h[0].width,h[0].height);for(let t=0,i=h.length;t<i;t++)m=h[t],o.format===1023?g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,f,m.data):r===null?V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,m.data):n.compressedTexImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,m.data)}}else if(o.isDataArrayTexture){if(g){if(_&&n.texStorage3D(e.TEXTURE_2D_ARRAY,y,p,t.width,t.height,t.depth),v){if(o.layerUpdates.size>0){let i=_a(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,f,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,p,t.width,t.height,t.depth,0,r,f,t.data)}else if(o.isData3DTexture)g?(_&&n.texStorage3D(e.TEXTURE_3D,y,p,t.width,t.height,t.depth),v&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)):n.texImage3D(e.TEXTURE_3D,0,p,t.width,t.height,t.depth,0,r,f,t.data);else if(o.isFramebufferTexture){if(_){if(g)n.texStorage2D(e.TEXTURE_2D,y,p,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<y;t++)n.texImage2D(e.TEXTURE_2D,t,p,i,a,0,r,f,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),b.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let t=ke(h[0]);n.texStorage2D(e.TEXTURE_2D,y,p,t.width,t.height)}for(let t=0,i=h.length;t<i;t++)m=h[t],g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,f,m):n.texImage2D(e.TEXTURE_2D,t,p,r,f,m);o.generateMipmaps=!1}else if(g){if(_){let r=ke(t);n.texStorage2D(e.TEXTURE_2D,y,p,r.width,r.height)}v&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,f,t)}else n.texImage2D(e.TEXTURE_2D,0,p,r,f,t);O(o)&&o.mipmapsAutoUpdate===!0&&k(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ye(t,o,s){if(o.image.length!==6)return;let c=he(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=Dt.getPrimaries(Dt.workingColorSpace),r=o.colorSpace===``?null:Dt.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=D(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=Oe(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=j(o.internalFormat,g,_,o.normalized,o.colorSpace),y=o.isVideoTexture!==!0,b=u.__version===void 0||c===!0,x=l.dataReady,S=N(o,h);me(e.TEXTURE_CUBE_MAP,o);let C;if(o.isDepthTexture){if(v=M(o.format===F,o.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];o.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=o.mipmaps,y&&b){C.length>0&&S++;let t=ke(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}O(o)&&o.mipmapsAutoUpdate===!0&&k(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function be(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=j(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Ee(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,Te(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function xe(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=M(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Ee(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Te(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Te(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=j(o.internalFormat,c,l,o.normalized,o.colorSpace);Ee(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Te(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Te(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Se(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ue(i.depthTexture,0):le(i.depthTexture,0);let u=c.__webglTexture,d=Te(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Ee(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)Ee(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Ce(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)Se(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?Se(i.__webglFramebuffer[0],t,0):Se(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),xe(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),xe(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let we=[];function Te(e){return Math.min(i.maxSamples,e.samples)}function Ee(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function De(e){let t=o.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function Oe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Dt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&V(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):H(`WebGLTextures: Unsupported texture color space:`,n)),t}function ke(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=I;return e>=i.maxTextures&&V(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),I+=1,e},this.resetTextureUnits=function(){I=0},this.getTextureUnits=function(){return I},this.setTextureUnits=function(e){I=e},this.setTexture2D=le,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ve(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ve(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ue,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&be(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&Ce(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,ne),P(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&Ee(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=j(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=Te(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),xe(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),me(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)be(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else be(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);O(i)?k(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),me(c,a),be(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),O(a)&&k(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),me(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)be(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else be(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);O(i)?k(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&Ce(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(O(a)&&a.mipmapsAutoUpdate===!0){let t=A(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),k(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Ee(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(we.length=0,we.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&we.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,we))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=Ce,this.setupFrameBufferTexture=be,this.useMultisampledRTT=Ee,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ie(t):re(t))}C.clear(),b.clear()}}function _c(e,t){function n(n,r=``){let i,a=Dt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var vc=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yc=`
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

}`,bc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ai(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new xi({vertexShader:vc,fragmentShader:yc,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Wr(new ui(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xc=class extends lt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new bc,g={},_=t.getContextAttributes(),y=null,b=null,x=[],S=[],w=new W,T=null,E=null,D=new Qi;D.viewport=new Rt;let k=new Qi;k.viewport=new Rt;let A=[D,k],j=new ia,M=null,ee=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=x[e];return t===void 0&&(t=new bn,x[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=x[e];return t===void 0&&(t=new bn,x[e]=t),t.getGripSpace()},this.getHand=function(e){let t=x[e];return t===void 0&&(t=new bn,x[e]=t),t.getHandSpace()};function te(e){let t=S.indexOf(e.inputSource);if(t===-1)return;let n=x[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ne(){r.removeEventListener(`select`,te),r.removeEventListener(`selectstart`,te),r.removeEventListener(`selectend`,te),r.removeEventListener(`squeeze`,te),r.removeEventListener(`squeezestart`,te),r.removeEventListener(`squeezeend`,te),r.removeEventListener(`end`,ne),r.removeEventListener(`inputsourceschange`,re);for(let e=0;e<x.length;e++){let t=S[e];t!==null&&(S[e]=null,x[e].disconnect(t))}M=null,ee=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(y),f=null,d=null,u=null,r=null,b=null,I.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(w.width,w.height,!1),E!==null){let e=E.camera;e.fov=E.fov,e.zoom=E.zoom,e.updateProjectionMatrix(),E=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&V(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&V(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(y=e.getRenderTarget(),r.addEventListener(`select`,te),r.addEventListener(`selectstart`,te),r.addEventListener(`selectend`,te),r.addEventListener(`squeeze`,te),r.addEventListener(`squeezestart`,te),r.addEventListener(`squeezeend`,te),r.addEventListener(`end`,ne),r.addEventListener(`inputsourceschange`,re),_.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(w),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?F:P,a=_.stencil?O:C);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new Bt(d.textureWidth,d.textureHeight,{format:N,type:v,depthTexture:new ri(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Bt(f.framebufferWidth,f.framebufferHeight,{format:N,type:v,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),I.setContext(r),I.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function re(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=S.indexOf(n);r>=0&&(S[r]=null,x[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=S.indexOf(n);if(r===-1){for(let e=0;e<x.length;e++)if(e>=S.length){S.push(n),r=e;break}else if(S[e]===null){S[e]=n,r=e;break}if(r===-1)break}let i=x[r];i&&i.connect(n)}}function ie(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),j.near=k.near=D.near=t,j.far=k.far=D.far=n,(M!==j.near||ee!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),M=j.near,ee=j.far),j.layers.mask=e.layers.mask|6,D.layers.mask=j.layers.mask&-5,k.layers.mask=j.layers.mask&-3;let i=e.parent,a=j.cameras;ie(j,i);for(let e=0;e<a.length;e++)ie(a[e],i);j.projectionMatrix.copy(D.projectionMatrix),j.projectionMatrixInverse.copy(D.projectionMatrixInverse),E===null&&e.isPerspectiveCamera&&(E={camera:e,fov:e.fov,zoom:e.zoom}),ae(e,j,i)};function ae(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ft*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(j)},this.getCameraTexture=function(e){return g[e]};let oe=null;function se(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let i=!1;t.length!==j.cameras.length&&(j.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(b,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(b))}let o=A[n];o===void 0&&(o=new Qi,o.layers.enable(n),o.viewport=new Rt,A[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),i===!0&&j.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new ai,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<x.length;e++){let t=S[e],n=x[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}oe&&oe(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let I=new ya;I.setAnimationLoop(se),this.setAnimationLoop=function(e){oe=e},this.dispose=function(){}}},Sc=new Ut,Cc=new K;Cc.set(-1,0,0,0,1,0,0,0,1);function wc(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,_i(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Sc.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Cc),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Tc(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?V(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):V(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var Ec=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Dc=null;function Oc(){return Dc===null&&(Dc=new qr(Ec,16,16,ne,T),Dc.name=`DFG_LUT`,Dc.minFilter=h,Dc.magFilter=h,Dc.wrapS=u,Dc.wrapT=u,Dc.generateMipmaps=!1,Dc.needsUpdate=!0),Dc}var kc=class{constructor(e={}){let{canvas:t=nt(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=v}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([ie,re,te]),g=new Set([v,C,x,O,E,D]),y=new Uint32Array(4),b=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},w=null,k=null,A=[],j=[],M=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,P=!1,F=null,ee=null,ne=null,ae=null;this._outputColorSpace=We;let oe=0,se=0,I=null,ce=-1,le=null,ue=new Rt,de=new Rt,fe=null,pe=new Tn(0),me=0,he=t.width,ge=t.height,_e=1,ve=null,ye=null,be=new Rt(0,0,he,ge),xe=new Rt(0,0,he,ge),Se=!1,Ce=new Qr,we=new ei,Te=!1,Ee=!1,De=new Ut,Oe=new G,ke=new Rt,Ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},je=!1;function Me(){return I===null?_e:1}let L=n;function Ne(e,n){return t.getContext(e,n)}let Pe,Fe,R,Ie,z,B,Le,Re,ze,Be,Ve,He,Ue,Ge,Ke,qe,Je,Ye,Xe,Ze,$e,et,tt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,ot,!1),t.addEventListener(`webglcontextrestored`,ct,!1),t.addEventListener(`webglcontextcreationerror`,lt,!1),L===null){let t=`webgl2`;if(L=Ne(t,e),L===null)throw Ne(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}rt()}catch(e){throw t.removeEventListener(`webglcontextlost`,ot,!1),t.removeEventListener(`webglcontextrestored`,ct,!1),t.removeEventListener(`webglcontextcreationerror`,lt,!1),H(`WebGLRenderer: `+e.message),e}function rt(){Pe=new Ja(L),Pe.init(),$e=new _c(L,Pe),Fe=new Oa(L,Pe,e,$e),R=new hc(L,Pe),Fe.reversedDepthBuffer&&d&&R.buffers.depth.setReversed(!0),ee=L.createFramebuffer(),ne=L.createFramebuffer(),ae=L.createFramebuffer(),Ie=new Za(L),z=new Ys,B=new gc(L,Pe,R,z,Fe,$e,Ie),Le=new qa(N),Re=new ba(L),et=new Ea(L,Re),ze=new Ya(L,Re,Ie,et),Be=new $a(L,ze,Re,et,Ie),Ye=new Qa(L,Fe,B),Ke=new ka(z),Ve=new Js(N,Le,Pe,Fe,et,Ke),He=new wc(N,z),Ue=new $s,Ge=new oc(Pe),Je=new Ta(N,Le,R,Be,p,s),qe=new mc(N,Be,Fe),tt=new Tc(L,Ie,Fe,R),Xe=new Da(L,Pe,Ie),Ze=new Xa(L,Pe,Ie),Ie.programs=Ve.programs,N.capabilities=Fe,N.extensions=Pe,N.properties=z,N.renderLists=Ue,N.shadowMap=qe,N.state=R,N.info=Ie}m!==1009&&(M=new to(m,t.width,t.height,o,r,i));let at=new xc(N,L);this.xr=at,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let e=Pe.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Pe.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(e){e!==void 0&&(_e=e,this.setSize(he,ge,!1))},this.getSize=function(e){return e.set(he,ge)},this.setSize=function(e,n,r=!0){at.isPresenting?V(`WebGLRenderer: Can't change size while VR device is presenting.`):(he=e,ge=n,t.width=Math.floor(e*_e),t.height=Math.floor(n*_e),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(he*_e,ge*_e).floor()},this.setDrawingBufferSize=function(e,n,r){he=e,ge=n,_e=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)H(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){V(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}M.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ue)},this.getViewport=function(e){return e.copy(be)},this.setViewport=function(e,t,n,r){e.isVector4?be.set(e.x,e.y,e.z,e.w):be.set(e,t,n,r),R.viewport(ue.copy(be).multiplyScalar(Me()).round())},this.getScissor=function(e){return e.copy(xe)},this.setScissor=function(e,t,n,r){e.isVector4?xe.set(e.x,e.y,e.z,e.w):xe.set(e,t,n,r),R.scissor(de.copy(xe).multiplyScalar(Me()).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(e){R.setScissorTest(Se=e)},this.setOpaqueSort=function(e){ve=e},this.setTransparentSort=function(e){ye=e},this.getClearColor=function(e){return e.copy(Je.getClearColor())},this.setClearColor=function(){Je.setClearColor(...arguments)},this.getClearAlpha=function(){return Je.getClearAlpha()},this.setClearAlpha=function(){Je.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(I!==null){let t=I.texture.format;e=h.has(t)}if(e){let e=I.texture.type,t=g.has(e),n=Je.getClearColor(),r=Je.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(y[0]=i,y[1]=a,y[2]=o,y[3]=r,L.clearBufferuiv(L.COLOR,0,y)):(b[0]=i,b[1]=a,b[2]=o,b[3]=r,L.clearBufferiv(L.COLOR,0,b))}else r|=L.COLOR_BUFFER_BIT}t&&(r|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&L.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),F=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ot,!1),t.removeEventListener(`webglcontextrestored`,ct,!1),t.removeEventListener(`webglcontextcreationerror`,lt,!1),Je.dispose(),Ue.dispose(),Ge.dispose(),B.dispose(),z.dispose(),Le.dispose(),Be.dispose(),ze.dispose(),et.dispose(),tt.dispose(),Ve.dispose(),at.dispose(),at.removeEventListener(`sessionstart`,ht),at.removeEventListener(`sessionend`,gt),_t.stop()};function ot(e){e.preventDefault(),it(`WebGLRenderer: Context Lost.`),P=!0}function ct(){it(`WebGLRenderer: Context Restored.`),P=!1;let e=Ie.autoReset,t=qe.enabled,n=qe.autoUpdate,r=qe.needsUpdate,i=qe.type;rt(),Ie.autoReset=e,qe.enabled=t,qe.autoUpdate=n,qe.needsUpdate=r,qe.type=i}function lt(e){H(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ut(e){let t=e.target;t.removeEventListener(`dispose`,ut),dt(t)}function dt(e){ft(e),z.remove(e)}function ft(e){let t=z.get(e).programs;t!==void 0&&(t.forEach(function(e){Ve.releaseProgram(e)}),e.isShaderMaterial&&Ve.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Ae);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Et(e,t,n,r,i);R.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=ze.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;et.setup(i,r,s,n,c);let h,g=Xe;if(c!==null&&(h=Re.get(c),g=Ze,g.setIndex(h)),i.isMesh)r.wireframe===!0?(R.setLineWidth(r.wireframeLinewidth*Me()),g.setMode(L.LINES)):g.setMode(L.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),R.setLineWidth(e*Me()),i.isLineSegments?g.setMode(L.LINES):i.isLineLoop?g.setMode(L.LINE_LOOP):g.setMode(L.LINE_STRIP)}else i.isPoints?g.setMode(L.POINTS):i.isSprite&&g.setMode(L.TRIANGLES);if(i.isBatchedMesh){if(Pe.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Re.get(c).bytesPerElement:1,o=z.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(L,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function pt(e,t,n,r){F!==null&&e.isNodeMaterial&&F.setObject(r,e),Te===!0&&Ke.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,K(e,t,r),e.side=0,e.needsUpdate=!0,K(e,t,r),e.side=2):K(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),F!==null&&F.renderStart(e,t,n),k=Ge.get(n),k.init(t),j.push(k),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),k.setupLights(),F!==null&&F.updateLights(k.state.lightsArray),Ee=this.localClippingEnabled,Te=Ke.init(this.clippingPlanes,Ee),Te===!0&&Ke.setGlobalState(this.clippingPlanes,t),F!==null&&qe.render(k.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];pt(o,n,t,e),r.add(o)}else pt(i,n,t,e),r.add(i)}}),k=j.pop(),F!==null&&F.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=z.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Pe.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let U=null;function mt(e){U&&U(e)}function ht(){_t.stop()}function gt(){_t.start()}let _t=new ya;_t.setAnimationLoop(mt),typeof self<`u`&&_t.setContext(self),this.setAnimationLoop=function(e){U=e,at.setAnimationLoop(e),e===null?_t.stop():_t.start()},at.addEventListener(`sessionstart`,ht),at.addEventListener(`sessionend`,gt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){H(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(P===!0)return;F!==null&&F.renderStart(e,t);let n=at.enabled===!0&&at.isPresenting===!0,r=M!==null&&(I===null||n)&&M.begin(N,I);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(t),t=at.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,I),k=Ge.get(e,j.length),k.init(t),k.state.textureUnits=B.getTextureUnits(),j.push(k),De.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?we.setFromArrayCamera(t):Ce.setFromProjectionMatrix(De,Qe,t.reversedDepth),Ee=this.localClippingEnabled,Te=Ke.init(this.clippingPlanes,Ee),w=Ue.get(e,A.length),w.init(),A.push(w),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&vt(e,t,-1/0,N.sortObjects)}vt(e,t,0,N.sortObjects),w.finish(),F!==null&&F.updateLights(k.state.lightsArray),N.sortObjects===!0&&w.sort(ve,ye),je=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,je&&Je.addToRenderList(w,e),this.info.autoReset===!0&&this.info.reset(),Te===!0&&Ke.beginShadows();let i=k.state.shadowsArray;if(qe.render(i,e,t),Te===!0&&Ke.endShadows(),(r&&M.hasRenderPass())===!1){let n=w.opaque,r=w.transmissive;if(k.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)W(n,r,e,i[t]);je&&Je.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];yt(w,e,n,n.viewport)}}else r.length>0&&W(n,r,e,t),je&&Je.render(e),yt(w,e,t)}I!==null&&se===0&&(B.updateMultisampleRenderTarget(I),B.updateRenderTargetMipmap(I)),r&&M.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),et.resetDefaultState(),ce=-1,le=null,j.pop(),j.length>0?(k=j[j.length-1],B.setTextureUnits(k.state.textureUnits),Te===!0&&Ke.setGlobalState(N.clippingPlanes,k.state.camera)):k=null,A.pop(),w=A.length>0?A[A.length-1]:null,F!==null&&F.renderEnd()};function vt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)k.pushLight(e),e.castShadow&&k.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?we:Ce;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ke.setFromMatrixPosition(e.matrixWorld).applyMatrix4(De);let i=Be.update(e),a=e.material;a.visible&&w.push(e,i,a,n,ke.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?we:Ce;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Be.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ke.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ke.copy(e.boundingSphere.center)),ke.applyMatrix4(e.matrixWorld).applyMatrix4(De)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&w.push(e,i,c,n,ke.z,s,t)}}else a.visible&&w.push(e,i,a,n,ke.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)vt(i[e],t,n,r)}function yt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;k.setupLightsView(n),Te===!0&&Ke.setGlobalState(N.clippingPlanes,n),r&&R.viewport(ue.copy(r)),i.length>0&&bt(i,t,n),a.length>0&&bt(a,t,n),o.length>0&&bt(o,t,n),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function W(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[r.id]===void 0){let e=Pe.has(`EXT_color_buffer_half_float`)||Pe.has(`EXT_color_buffer_float`);k.state.transmissionRenderTarget[r.id]=new Bt(1,1,{generateMipmaps:!0,type:e?T:v,minFilter:_,samples:Math.max(4,Fe.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Dt.workingColorSpace})}let a=k.state.transmissionRenderTarget[r.id],o=r.viewport||ue;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),c=N.getActiveCubeFace(),l=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(pe),me=N.getClearAlpha(),me<1&&N.setClearColor(0xffffff,.5),N.clear(),je&&Je.render(n);let u=N.toneMapping;N.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),k.setupLightsView(r),Te===!0&&Ke.setGlobalState(N.clippingPlanes,r),bt(e,n,r),B.updateMultisampleRenderTarget(a),B.updateRenderTargetMipmap(a),Pe.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,xt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(B.updateMultisampleRenderTarget(a),B.updateRenderTargetMipmap(a))}N.setRenderTarget(s,c,l),N.setClearColor(pe,me),d!==void 0&&(r.viewport=d),N.toneMapping=u}function bt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&xt(o,t,n,s,l,c)}}function xt(e,t,n,r,i,a){F!==null&&i.isNodeMaterial&&F.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function St(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function K(e,t,n){t.isScene!==!0&&(t=Ae);let r=z.get(e),i=k.state.lights,a=k.state.shadowsArray,o=i.state.version,s=Ve.getParameters(e,i.state,a,t,n,k.state.lightProbeGridArray),c=Ve.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Le.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ut),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Tt(e,s),d}else s.uniforms=Ve.getUniforms(e),F!==null&&e.isNodeMaterial&&F.build(e,n,s),e.onBeforeCompile(s,N),d=Ve.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ke.uniform),Tt(e,s),r.needsLights=kt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=St(k.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Ct(e,t,n,r,i){let a=z.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=K(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function wt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=ds.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Tt(e,t){let n=z.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Et(e,t,n,r,i){t.isScene!==!0&&(t=Ae),B.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=I===null?N.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Dt.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Le.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(h=N.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=z.get(r),y=k.state.lights;if(Te===!0&&(Ee===!0||e!==le)){let t=e===le&&r.id===ce;Ke.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ke.numPlanes||v.numIntersection!==Ke.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===St(k.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let C=v.currentProgram;(b===!0||x===!0)&&(C=x===!0?Ct(r,t,i,s,h):K(r,t,i),F&&r.isNodeMaterial&&F.onUpdateProgram(r,C,v));let w=!1,T=!1,E=!1,D=C.getUniforms(),O=v.uniforms;if(R.useProgram(C.program)&&(w=!0,T=!0,E=!0),r.id!==ce&&(ce=r.id,T=!0),w||le!==e){R.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),D.setValue(L,`projectionMatrix`,e.projectionMatrix),D.setValue(L,`viewMatrix`,e.matrixWorldInverse);let t=D.map.cameraPosition;t!==void 0&&t.setValue(L,Oe.setFromMatrixPosition(e.matrixWorld)),Fe.logarithmicDepthBuffer&&D.setValue(L,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&D.setValue(L,`isOrthographic`,e.isOrthographicCamera===!0),le!==e&&(le=e,T=!0,E=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&D.setValue(L,`sunShadowMap`,y.state.sunShadowMap,B),y.state.directionalShadowMap.length>0&&D.setValue(L,`directionalShadowMap`,y.state.directionalShadowMap,B),y.state.spotShadowMap.length>0&&D.setValue(L,`spotShadowMap`,y.state.spotShadowMap,B),y.state.pointShadowMap.length>0&&D.setValue(L,`pointShadowMap`,y.state.pointShadowMap,B)),i.isSkinnedMesh){D.setOptional(L,i,`bindMatrix`),D.setOptional(L,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),D.setValue(L,`boneTexture`,e.boneTexture,B))}i.isBatchedMesh&&(D.setOptional(L,i,`batchingTexture`),D.setValue(L,`batchingTexture`,i._matricesTexture,B),D.setOptional(L,i,`batchingIdTexture`),D.setValue(L,`batchingIdTexture`,i._indirectTexture,B),D.setOptional(L,i,`batchingColorTexture`),i._colorsTexture!==null&&D.setValue(L,`batchingColorTexture`,i._colorsTexture,B));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&Ye.update(i,n,C),(T||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,D.setValue(L,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=Oc()),T){if(D.setValue(L,`toneMappingExposure`,N.toneMappingExposure),v.needsLights&&Ot(O,E),a&&r.fog===!0&&He.refreshFogUniforms(O,a),He.refreshMaterialUniforms(O,r,_e,ge,k.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=S,t=0;for(let n of k.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution}ds.upload(L,wt(v),O,B)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(ds.upload(L,wt(v),O,B),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&D.setValue(L,`center`,i.center),D.setValue(L,`modelViewMatrix`,i.modelViewMatrix),D.setValue(L,`normalMatrix`,i.normalMatrix),D.setValue(L,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];tt.update(n,C),tt.bind(n,C)}}return C}function Ot(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function kt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return oe},this.getActiveMipmapLevel=function(){return se},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(e,t,n){let r=z.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),z.get(e.texture).__webglTexture=t,z.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=z.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){I=e,oe=t,se=n;let r=null,i=!1,a=!1;if(e){let o=z.get(e);if(o.__useDefaultFramebuffer!==void 0){R.bindFramebuffer(L.FRAMEBUFFER,o.__webglFramebuffer),ue.copy(e.viewport),de.copy(e.scissor),fe=e.scissorTest,R.viewport(ue),R.scissor(de),R.setScissorTest(fe),ce=-1;return}if(o.__webglFramebuffer===void 0)B.setupRenderTarget(e);else if(o.__hasExternalTextures)B.rebindTextures(e,z.get(e.texture).__webglTexture,z.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&z.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);B.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=z.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&B.useMultisampledRTT(e)===!1?z.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ue.copy(e.viewport),de.copy(e.scissor),fe=e.scissorTest}else ue.copy(be).multiplyScalar(_e).floor(),de.copy(xe).multiplyScalar(_e).floor(),fe=Se;if(n!==0&&(r=ee),R.bindFramebuffer(L.FRAMEBUFFER,r)&&R.drawBuffers(e,r),R.viewport(ue),R.scissor(de),R.setScissorTest(fe),i){let r=z.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=z.get(e.textures[t]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=z.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,t.__webglTexture,n)}ce=-1};function At(e){let t=z.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Fe.textureFormatReadable(e.format),t.__typeReadable=Fe.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){R.bindFramebuffer(L.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let u=At(o);if(u.__formatReadable===!1){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&L.readPixels(t,n,r,i,$e.convert(c),$e.convert(l),a)}finally{let e=I===null?null:z.get(I).__webglFramebuffer;R.bindFramebuffer(L.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){R.bindFramebuffer(L.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let d=At(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,f),L.bufferData(L.PIXEL_PACK_BUFFER,a.byteLength,L.STREAM_READ),L.readPixels(t,n,r,i,$e.convert(l),$e.convert(u),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null);let p=I===null?null:z.get(I).__webglFramebuffer;R.bindFramebuffer(L.FRAMEBUFFER,p);let m=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await st(L,m,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,f),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,a),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(f),L.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;B.setTexture2D(e,0),L.copyTexSubImage2D(L.TEXTURE_2D,n,0,0,o,s,i,a),R.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=$e.convert(t.format),_=$e.convert(t.type),v;t.isData3DTexture?(B.setTexture3D(t,0),v=L.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(B.setTexture2DArray(t,0),v=L.TEXTURE_2D_ARRAY):(B.setTexture2D(t,0),v=L.TEXTURE_2D),R.activeTexture(L.TEXTURE0),R.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,t.flipY),R.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),R.pixelStorei(L.UNPACK_ALIGNMENT,t.unpackAlignment);let y=R.getParameter(L.UNPACK_ROW_LENGTH),b=R.getParameter(L.UNPACK_IMAGE_HEIGHT),x=R.getParameter(L.UNPACK_SKIP_PIXELS),S=R.getParameter(L.UNPACK_SKIP_ROWS),C=R.getParameter(L.UNPACK_SKIP_IMAGES);R.pixelStorei(L.UNPACK_ROW_LENGTH,h.width),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,h.height),R.pixelStorei(L.UNPACK_SKIP_PIXELS,l),R.pixelStorei(L.UNPACK_SKIP_ROWS,u),R.pixelStorei(L.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=z.get(e),r=z.get(t),h=z.get(n.__renderTarget),g=z.get(r.__renderTarget);R.bindFramebuffer(L.READ_FRAMEBUFFER,h.__webglFramebuffer),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,z.get(e).__webglTexture,i,d+n),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,z.get(t).__webglTexture,a,m+n)),L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.DEPTH_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||z.has(e)){let n=z.get(e),r=z.get(t);R.bindFramebuffer(L.READ_FRAMEBUFFER,ne),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,ae);for(let e=0;e<c;e++)w?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,n.__webglTexture,i),T?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,r.__webglTexture,a),i===0?T?L.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):L.copyTexSubImage2D(v,a,f,p,l,u,o,s):L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.COLOR_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?L.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h);R.pixelStorei(L.UNPACK_ROW_LENGTH,y),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,b),R.pixelStorei(L.UNPACK_SKIP_PIXELS,x),R.pixelStorei(L.UNPACK_SKIP_ROWS,S),R.pixelStorei(L.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&L.generateMipmap(v),R.unbindTexture()},this.initRenderTarget=function(e){z.get(e).__webglFramebuffer===void 0&&B.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?B.setTextureCube(e,0):e.isData3DTexture?B.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?B.setTexture2DArray(e,0):B.setTexture2D(e,0),R.unbindTexture()},this.resetState=function(){oe=0,se=0,I=null,R.reset(),et.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Qe}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Dt._getUnpackColorSpace()}},Ac=12800,X=-6144,jc=6144,Z=-3840,Mc=3840,Nc=2049,Pc=1281,Fc=.0625,Ic=1025,Lc=1025,Rc=-24576,zc=-24576,Bc=.0625,Vc=1024,Hc=Vc*640,Uc=37.74,Wc=3560,Gc=2.25*Ac,Kc={zh:{title:`山河 · 缸中世界`,fall:`优胜美地瀑布`,timeScale:`时间`,paused:`已暂停`,scale:`比例`,tools:{hand:`手`,bolt:`雷`,fog:`雾`,wipe:`拭`,sun:`日`,season:`季`},hint:{dragCloud:`拖动云`,holdStill:`按住不动`,squeezeLonger:`挤久一点`,orbit:`拖动空白处环绕`,enter:`双击地面进去`,micro:`W 加速 · S 减速 · 拖动转头 · N 换路线 · Esc 出缸`,here:`你刚才在这里`,cloudDry:`这朵云挤干了，等它慢慢恢复`},story:{rain:`站到雨里去看看`,flow:`水正流向瀑布`,woke:`瀑布醒了`,peak:`进去看看`,bolt:`第一道闪电`,season:`季节变了`,weather:`天气变了`,prov:`此刻落下的水里，约 {p}% 是你 {t}在{where}挤下的那场雨`,where:{n:`北岸`,s:`南岸`,v:`谷底`},ago:{now:`刚刚`,sec:`{n} 秒前`,min:`{n} 分钟前`}},marker:{enter:`进去看看`},micro:{boost:`加速`,next:`下一条`,exit:`出缸`,ff:`快进`},pauseToast:`已暂停：移云、拖太阳、拨季节、擦玻璃仍可用`,settings:{title:`设置`,lang:`语言`,quality:`画质`,qauto:`自动`,qlow:`低`,qmedium:`中`,qhigh:`高`,fps:`帧率上限`,fpsoff:`不限`,mute:`静音`,narrative:`叙事`,narrativeOn:`开`,narrativeOff:`关`,hints:`重新显示引导`,motion:`减少动态效果`,motionOn:`开`,motionOff:`关`,about:`关于`,close:`关闭`},help:{title:`操作`,head:[`动作`,`鼠标 / 键盘`,`触屏`],rows:[[`转镜头`,`左键拖空白处`,`单指拖空白处`],[`缩放`,`滚轮（朝指向处推近）`,`双指捏合`],[`抓云`,`按住云拖动`,`按住云拖动`],[`挤雨`,`按住云不动`,`按住云不动`],[`闪电`,`抓着云快速来回摇；或选「雷」点一下`,`抓着云快速来回摇；或选「雷」点一下`],[`凝云`,`按住地面不动`,`按住地面不动`],[`吹风`,`按住地面再拖`,`按住地面再拖`],[`起雾`,`选「雾」在地面涂抹`,`选「雾」在地面涂抹`],[`擦玻璃`,`选「拭」在玻璃上擦`,`选「拭」在玻璃上擦`],[`改时刻`,`拖灯珠；或选「日」左右滑`,`拖灯珠；或选「日」左右滑`],[`拨季节`,`拖节气环；或选「季」左右滑`,`拖节气环；或选「季」左右滑`],[`进缸`,`双击地面，或 Enter`,`双点地面`],[`缸里`,`W 加速 · S 减速 · 拖动转头 · N 下一条 · 按住 T 快进 · Esc 出缸`,`按住「加速」· 拖动转头 · 「下一条」· 按住「快进」· 「出缸」`],[`其他`,`1–6 选工具 · 空格暂停 · [ ] 时间倍率 · 双击背景复位`,`工具在屏幕下方`]]},about:{title:`关于`,data:`数据`,sim:`模拟`,tech:`技术`},intro:`山河 · 缸中世界`,skip:`跳过`},en:{title:`Shanhe · A World in a Tank`,fall:`Yosemite Falls`,timeScale:`Time`,paused:`Paused`,scale:`Scale`,tools:{hand:`Hand`,bolt:`Bolt`,fog:`Fog`,wipe:`Wipe`,sun:`Sun`,season:`Season`},hint:{dragCloud:`Drag a cloud`,holdStill:`Hold still`,squeezeLonger:`Squeeze a little longer`,orbit:`Drag empty space to look around`,enter:`Double-click the ground to go in`,micro:`W faster · S slower · drag to look · N next route · Esc to leave`,here:`You were just here`,cloudDry:`This cloud is wrung out; it needs time to refill`},story:{rain:`Go and stand in the rain`,flow:`The water is making for the falls`,woke:`The falls have woken`,peak:`Go in and see`,bolt:`The first lightning`,season:`The season has turned`,weather:`The weather is changing`,prov:`About {p}% of the water falling right now is the rain you squeezed {t} over the {where}`,where:{n:`north rim`,s:`south rim`,v:`valley floor`},ago:{now:`a moment ago`,sec:`{n} seconds ago`,min:`{n} minutes ago`}},marker:{enter:`Go in and see`},micro:{boost:`Faster`,next:`Next`,exit:`Leave`,ff:`Fast`},pauseToast:`Paused: moving clouds, the sun, the season and the glass still work`,settings:{title:`Settings`,lang:`Language`,quality:`Quality`,qauto:`Auto`,qlow:`Low`,qmedium:`Medium`,qhigh:`High`,fps:`Frame cap`,fpsoff:`Off`,mute:`Mute`,narrative:`Story lines`,narrativeOn:`On`,narrativeOff:`Off`,hints:`Show the hints again`,motion:`Reduce motion`,motionOn:`On`,motionOff:`Off`,about:`About`,close:`Close`},help:{title:`Controls`,head:[`Action`,`Mouse / keyboard`,`Touch`],rows:[[`Look around`,`Left-drag empty space`,`One-finger drag on empty space`],[`Zoom`,`Wheel (towards the pointer)`,`Pinch`],[`Grab a cloud`,`Press on a cloud and drag`,`Press on a cloud and drag`],[`Squeeze rain`,`Hold a cloud still`,`Hold a cloud still`],[`Lightning`,`Shake a cloud; or pick Bolt and tap`,`Shake a cloud; or pick Bolt and tap`],[`Condense`,`Hold on the ground`,`Hold on the ground`],[`Gust`,`Hold on the ground, then drag`,`Hold on the ground, then drag`],[`Fog`,`Pick Fog and paint the ground`,`Pick Fog and paint the ground`],[`Wipe`,`Pick Wipe and rub the glass`,`Pick Wipe and rub the glass`],[`Time of day`,`Drag the bead; or pick Sun and slide`,`Drag the bead; or pick Sun and slide`],[`Season`,`Drag the ring; or pick Season and slide`,`Drag the ring; or pick Season and slide`],[`Go in`,`Double-click the ground, or Enter`,`Double-tap the ground`],[`Inside`,`W faster · S slower · drag to look · N next · hold T to fast-forward · Esc to leave`,`Hold Faster · drag to look · Next · hold Fast · Leave`],[`Other`,`1-6 tools · Space pause · [ ] time rate · double-click the hall to reset`,`Tools sit at the bottom of the screen`]]},about:{title:`About`,data:`Data`,sim:`Simulation`,tech:`Technology`},intro:`Shanhe · A World in a Tank`,skip:`Skip`}},qc=class{constructor(e){this.set(e)}set(e){this.lang=e===`en`?`en`:`zh`,this.s=Kc[this.lang]}t(e,t){let n=this.s;for(let t of e.split(`.`))n=n?n[t]:void 0;if(typeof n!=`string`)return e;if(t)for(let e of Object.keys(t))n=n.split(`{`+e+`}`).join(String(t[e]));return n}};function Jc(){try{let e=typeof navigator<`u`&&(navigator.language||navigator.languages&&navigator.languages[0])||`zh`;return/^zh/i.test(e)?`zh`:`en`}catch{return`zh`}}var Yc=Uint8Array,Xc=Uint16Array,Zc=Int32Array,Qc=new Yc([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),$c=new Yc([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),el=new Yc([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),tl=function(e,t){for(var n=new Xc(31),r=0;r<31;++r)n[r]=t+=1<<e[r-1];for(var i=new Zc(n[30]),r=1;r<30;++r)for(var a=n[r];a<n[r+1];++a)i[a]=a-n[r]<<5|r;return{b:n,r:i}},nl=tl(Qc,2),rl=nl.b,il=nl.r;rl[28]=258,il[258]=28;var al=tl($c,0),ol=al.b;al.r;for(var sl=new Xc(32768),cl=0;cl<32768;++cl){var ll=(cl&43690)>>1|(cl&21845)<<1;ll=(ll&52428)>>2|(ll&13107)<<2,ll=(ll&61680)>>4|(ll&3855)<<4,sl[cl]=((ll&65280)>>8|(ll&255)<<8)>>1}for(var ul=(function(e,t,n){for(var r=e.length,i=0,a=new Xc(t);i<r;++i)e[i]&&++a[e[i]-1];var o=new Xc(t);for(i=1;i<t;++i)o[i]=o[i-1]+a[i-1]<<1;var s;if(n){s=new Xc(1<<t);var c=15-t;for(i=0;i<r;++i)if(e[i])for(var l=i<<4|e[i],u=t-e[i],d=o[e[i]-1]++<<u,f=d|(1<<u)-1;d<=f;++d)s[sl[d]>>c]=l}else for(s=new Xc(r),i=0;i<r;++i)e[i]&&(s[i]=sl[o[e[i]-1]++]>>15-e[i]);return s}),dl=new Yc(288),cl=0;cl<144;++cl)dl[cl]=8;for(var cl=144;cl<256;++cl)dl[cl]=9;for(var cl=256;cl<280;++cl)dl[cl]=7;for(var cl=280;cl<288;++cl)dl[cl]=8;for(var fl=new Yc(32),cl=0;cl<32;++cl)fl[cl]=5;var pl=ul(dl,9,1),ml=ul(fl,5,1),hl=function(e){for(var t=e[0],n=1;n<e.length;++n)e[n]>t&&(t=e[n]);return t},gl=function(e,t,n){var r=t/8|0;return(e[r]|e[r+1]<<8)>>(t&7)&n},_l=function(e,t){var n=t/8|0;return(e[n]|e[n+1]<<8|e[n+2]<<16)>>(t&7)},vl=function(e){return(e+7)/8|0},yl=function(e,t,n){return(t==null||t<0)&&(t=0),(n==null||n>e.length)&&(n=e.length),new Yc(e.subarray(t,n))},bl=[`unexpected EOF`,`invalid block type`,`invalid length/literal`,`invalid distance`,`stream finished`,`no stream handler`,,`no callback`,`invalid UTF-8 data`,`extra field too long`,`date not in range 1980-2099`,`filename too long`,`stream finishing`,`invalid zip data`],xl=function(e,t,n){var r=Error(t||bl[e]);if(r.code=e,Error.captureStackTrace&&Error.captureStackTrace(r,xl),!n)throw r;return r},Sl=function(e,t,n,r){var i=e.length,a=r?r.length:0;if(!i||t.f&&!t.l)return n||new Yc(0);var o=!n,s=o||t.i!=2,c=t.i;o&&(n=new Yc(i*3));var l=function(e){var t=n.length;if(e>t){var r=new Yc(Math.max(t*2,e));r.set(n),n=r}},u=t.f||0,d=t.p||0,f=t.b||0,p=t.l,m=t.d,h=t.m,g=t.n,_=i*8;do{if(!p){u=gl(e,d,1);var v=gl(e,d+1,3);if(d+=3,!v){var y=vl(d)+4,b=e[y-4]|e[y-3]<<8,x=y+b;if(x>i){c&&xl(0);break}s&&l(f+b),n.set(e.subarray(y,x),f),t.b=f+=b,t.p=d=x*8,t.f=u;continue}if(v==1)p=pl,m=ml,h=9,g=5;else if(v==2){var S=gl(e,d,31)+257,C=gl(e,d+10,15)+4,w=S+gl(e,d+5,31)+1;d+=14;for(var T=new Yc(w),E=new Yc(19),D=0;D<C;++D)E[el[D]]=gl(e,d+D*3,7);d+=C*3;for(var O=hl(E),k=(1<<O)-1,A=ul(E,O,1),D=0;D<w;){var j=A[gl(e,d,k)];d+=j&15;var y=j>>4;if(y<16)T[D++]=y;else{var M=0,N=0;for(y==16?(N=3+gl(e,d,3),d+=2,M=T[D-1]):y==17?(N=3+gl(e,d,7),d+=3):y==18&&(N=11+gl(e,d,127),d+=7);N--;)T[D++]=M}}var P=T.subarray(0,S),F=T.subarray(S);h=hl(P),g=hl(F),p=ul(P,h,1),m=ul(F,g,1)}else xl(1);if(d>_){c&&xl(0);break}}s&&l(f+131072);for(var ee=(1<<h)-1,te=(1<<g)-1,ne=d;;ne=d){var M=p[_l(e,d)&ee],re=M>>4;if(d+=M&15,d>_){c&&xl(0);break}if(M||xl(2),re<256)n[f++]=re;else if(re==256){ne=d,p=null;break}else{var ie=re-254;if(re>264){var D=re-257,ae=Qc[D];ie=gl(e,d,(1<<ae)-1)+rl[D],d+=ae}var oe=m[_l(e,d)&te],se=oe>>4;oe||xl(3),d+=oe&15;var F=ol[se];if(se>3){var ae=$c[se];F+=_l(e,d)&(1<<ae)-1,d+=ae}if(d>_){c&&xl(0);break}s&&l(f+131072);var I=f+ie;if(f<F){var ce=a-F,le=Math.min(F,I);for(ce+f<0&&xl(3);f<le;++f)n[f]=r[ce+f]}for(;f<I;++f)n[f]=n[f-F]}}t.l=p,t.p=ne,t.b=f,t.f=u,p&&(u=1,t.m=h,t.d=m,t.n=g)}while(!u);return f!=n.length&&o?yl(n,0,f):n.subarray(0,f)},Cl=new Yc(0),wl=function(e){(e[0]!=31||e[1]!=139||e[2]!=8)&&xl(6,`invalid gzip data`);var t=e[3],n=10;t&4&&(n+=(e[10]|e[11]<<8)+2);for(var r=(t>>3&1)+(t>>4&1);r>0;r-=!e[n++]);return n+(t&2)},Tl=function(e){var t=e.length;return(e[t-4]|e[t-3]<<8|e[t-2]<<16|e[t-1]<<24)>>>0};function El(e,t){var n=wl(e);return n+8>e.length&&xl(6,`invalid gzip data`),Sl(e.subarray(n,-8),{i:2},t&&t.out||new Yc(Tl(e)),t&&t.dictionary)}var Dl=typeof TextDecoder<`u`&&new TextDecoder;try{Dl.decode(Cl,{stream:!0})}catch{}var Ol=826493011;function kl(e){let t=new DataView(e.buffer,e.byteOffset,e.byteLength);if(e.length<16||t.getUint32(0,!0)!==Ol)throw Error(`bad grid container`);let n=t.getUint32(4,!0),r=t.getUint32(8,!0),i=t.getUint32(12,!0),a=n*r,o=e.subarray(16),s;if(i===1){let e=new Uint16Array(a);for(let t=0;t<r;t++){let r=0,i=t*n;for(let t=0;t<n;t++){let n=o[i+t]|o[a+i+t]<<8;if(t===0){r=n,e[i]=n;continue}let s=n>>>1^-(n&1);r=r+s&65535,e[i+t]=r}}s=e}else if(i===2)s=o.slice(0,a);else if(i===3)s=new Float32Array(o.slice(0,a*4).buffer);else throw Error(`unknown grid kind `+i);return{kind:i,width:n,height:r,data:s}}function Al(e){return e.length>2&&e[0]===31&&e[1]===139}async function jl(e){if(!Al(e))return e;if(typeof DecompressionStream<`u`){let t=new Blob([e]).stream().pipeThrough(new DecompressionStream(`gzip`));return new Uint8Array(await new Response(t).arrayBuffer())}return El(e)}async function Ml(e){return kl(await jl(e))}var Nl=class{constructor(e,t){this.hq=e,this.fq=t||null}heightAt(e,t){let n=this.hq,r=(e-X)/6,i=(t-Z)/6;r<0?r=0:r>2047.9999&&(r=Nc-1.0001),i<0?i=0:i>1279.9999&&(i=Pc-1.0001);let a=r|0,o=i|0,s=r-a,c=i-o,l=o*Nc+a,u=n[l],d=n[l+1],f=n[l+Nc],p=n[l+Nc+1];return((u+(d-u)*s)*(1-c)+(f+(p-f)*s)*c)*Fc}farHeightAt(e,t){let n=this.fq;if(!n)return 0;let r=(e-Rc)/48,i=(t-zc)/48;r<0?r=0:r>1023.9999&&(r=Ic-1.0001),i<0?i=0:i>1023.9999&&(i=Lc-1.0001);let a=r|0,o=i|0,s=r-a,c=i-o,l=o*Ic+a;return((n[l]*(1-s)+n[l+1]*s)*(1-c)+(n[l+Ic]*(1-s)+n[l+Ic+1]*s)*c)*Bc}worldHeightAt(e,t){return e>=-6144&&e<=6144&&t>=-3840&&t<=3840?this.heightAt(e,t):this.farHeightAt(e,t)}extremeInDisc(e,t,n,r,i){let a=i||24,o=r?-1/0:1/0,s=Math.max(1,Math.ceil(n/a));for(let n=-s;n<=s;n++)for(let i=-s;i<=s;i++){if(i*i+n*n>s*s)continue;let c=Math.min(jc,Math.max(X,e+i*a)),l=Math.min(Mc,Math.max(Z,t+n*a)),u=this.heightAt(c,l);(r?u>o:u<o)&&(o=u)}return o}normalAt(e,t,n){let r=n||6,i=(this.heightAt(e+r,t)-this.heightAt(e-r,t))/(2*r),a=(this.heightAt(e,t+r)-this.heightAt(e,t-r))/(2*r),o=Math.sqrt(i*i+1+a*a);return[-i/o,1/o,-a/o]}},Pl=[[`meta`,`meta.json`,`json`],[`height`,`height.shc`,`grid`,Nc,Pc],[`far`,`far.shc`,`grid`,Ic,Lc],[`acc`,`acc.shc`,`grid`,Vc,640],[`d8`,`d8.shc`,`grid`,Vc,640]];async function Fl(e){let t=0,n=Pl.length,r=await Promise.all(Pl.map(async r=>{let i=await fetch(`./data/yosemite/`+r[1]);if(!i.ok)throw Error(`failed to load `+r[1]+`: `+i.status);let a=r[2]===`json`?await i.json():await Ml(new Uint8Array(await i.arrayBuffer()));return t++,e&&e(t/n),a})),i={};if(Pl.forEach((e,t)=>{i[e[0]]=e[2]===`json`?r[t]:r[t].data}),i.height.length!==2624769||i.far.length!==1050625||i.acc.length!==655360||i.d8.length!==655360)throw Error(`terrain data has unexpected dimensions`);return i.terrain=new Nl(i.height,i.far),i}var Il=1200;function Ll(e){return 14.2-10.3*Math.cos(2*Math.PI*(e-15)/365)}function Rl(e,t){return Ll(e)+5*Math.cos(2*Math.PI*(t-15)/24)}function zl(e,t){let n=e-t;for(;n>182.5;)n-=365;for(;n<-182.5;)n+=365;return n}var Bl=[[1,1500,.25],[32,1300,.34],[60,1400,.42],[91,1550,.48],[121,1850,.44],[152,2250,.3],[182,2650,.15],[213,2900,.05],[244,3e3,0],[274,3e3,0],[305,3e3,0],[335,2300,.1],[365,1500,.25]];function Vl(e){let t=3e3,n=0;for(let r=0;r<Bl.length-1;r++){let i=Bl[r],a=Bl[r+1];if(e>=i[0]&&e<=a[0]){let r=(e-i[0])/(a[0]-i[0]);t=i[1]+(a[1]-i[1])*r,n=i[2]+(a[2]-i[2])*r;break}}return{line:t,amp:n}}function Hl(e,t,n){let r=Vl(n),i=r.line,a=r.amp;if(a<=0)return 0;let o=(e-i)/1e3;if(o<=0)return 0;o>1.5&&(o=1.5);let s=1.35-2.4*t;return s>1&&(s=1),s<.1&&(s=.1),a*o*s}var Ul=[[1,.55],[60,.7],[105,.82],[135,.9],[166,.8],[196,.5],[227,.33],[258,.24],[288,.22],[320,.3],[350,.45],[365,.55]];function Wl(e){for(let t=0;t<Ul.length-1;t++){let n=Ul[t],r=Ul[t+1];if(e>=n[0]&&e<=r[0])return n[1]+(r[1]-n[1])*(e-n[0])/(r[0]-n[0])}return .55}function Gl(e){let t=zl(e,288);return t>=0?Math.min(2,1+t/80):t>-60?1+t/60:t>-150?Math.max(0,(t+150)/90):0}var Kl=`
float hash11(float p) { p = fract(p * 0.1031); p *= p + 33.33; p *= p + p; return fract(p); }
float hash12(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float hash13(vec3 p3) { p3 = fract(p3 * 0.1031); p3 += dot(p3, p3.zyx + 31.32); return fract((p3.x + p3.y) * p3.z); }
float vnoise(vec2 p) {
  vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash12(i), hash12(i + vec2(1.0, 0.0)), f.x), mix(hash12(i + vec2(0.0, 1.0)), hash12(i + vec2(1.0, 1.0)), f.x), f.y);
}
float fbm2(vec2 p) { float a = 0.5; float s = 0.0; for (int i = 0; i < 4; i++) { s += a * vnoise(p); p = p * 2.03 + 17.1; a *= 0.5; } return s; }
`,ql=`
/* Minimal AgX tone mapping (Benjamin Wrensch, MIT). Returns display-encoded
   colour; the caller writes it straight to the canvas. */
vec3 agxContrast(vec3 x) {
  vec3 x2 = x * x; vec3 x4 = x2 * x2;
  return 15.5 * x4 * x2 - 40.14 * x4 * x + 31.96 * x4 - 6.868 * x2 * x + 0.4298 * x2 + 0.1191 * x - 0.00232;
}
vec3 agx(vec3 c) {
  const mat3 m = mat3(0.842479062253094, 0.0423282422610123, 0.0423756549057051,
                      0.0784335999999992, 0.878468636469772, 0.0784336,
                      0.0792237451477643, 0.0791661274605434, 0.879142973793104);
  const mat3 mi = mat3(1.19687900512017, -0.0528968517574562, -0.0529716355144438,
                       -0.0980208811401368, 1.15190312990417, -0.0980434501171241,
                       -0.0990297440797205, -0.0989611768448433, 1.15107367264116);
  const float minEv = -12.47393; const float maxEv = 4.026069;
  c = m * max(c, vec3(1e-10));
  c = clamp(log2(c), minEv, maxEv);
  c = (c - minEv) / (maxEv - minEv);
  c = agxContrast(c);
  /* "Punchy" look: more contrast and saturation than the flat base. */
  float luma = dot(c, vec3(0.2126, 0.7152, 0.0722));
  c = pow(max(c, vec3(0.0)), vec3(1.32));
  c = luma + 1.3 * (c - luma);
  c = mi * c;
  return clamp(c, 0.0, 1.0);
}
`,Jl=`
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec3 uMoonDir;
uniform vec3 uMoonColor;
uniform vec3 uSkyAmb;
uniform vec3 uGroundAmb;
uniform vec3 uBounce;
uniform vec3 uFogColor;
uniform vec3 uFogSun;
uniform vec3 uFogAnti;
uniform vec3 uHazeSun;
uniform vec3 uHazeAnti;
uniform float uFogDensity;
uniform float uExposure;
uniform float uMacro;
uniform float uNight;
uniform float uTime;
uniform float uPixelAngle;
uniform vec4 uClouds[12];
uniform sampler2D uHorizon0;
uniform sampler2D uHorizon1;
uniform vec4 uHoriRect;
uniform vec3 uHallFill;
uniform vec3 uSkySH[9];
uniform highp sampler2DShadow uShadowMap;
uniform mat4 uShadowMat[3];
uniform vec3 uShadowSplit;
uniform vec3 uShadowTexel;
uniform vec3 uShadowBias;
uniform vec4 uShadowInfo;

// One cascade tile is half the atlas wide; the guard band keeps the 3x3 kernel out of its neighbours.
float csmTap(mat4 m, vec3 p, float bias, float texel, vec2 tile) {
  vec4 sc = m * vec4(p, 1.0);
  vec2 lo = tile - vec2(0.25 - 1.5 * texel);
  vec2 hi = tile + vec2(0.25 - 1.5 * texel);
  // No early return before the loop: a loop that can be skipped is one with a varying number of
  // iterations, and a lookup inside it then has undefined derivatives (fxc X3595).
  float inside = step(lo.x, sc.x) * step(sc.x, hi.x) * step(lo.y, sc.y) * step(sc.y, hi.y) * step(sc.z, 1.0) * step(0.0, sc.z);
  float s = 0.0;
  for (int x = -1; x <= 1; x++) {
    for (int y = -1; y <= 1; y++) {
      s += textureLod(uShadowMap, vec3(sc.xy + vec2(float(x), float(y)) * texel, sc.z - bias), 0.0);
    }
  }
  return mix(1.0, s / 9.0, inside);
}

float csmLevel(int i, vec3 wp, vec3 n, float off) {
  vec3 p = wp + n * (uShadowTexel[i] * 1.8 * off + 0.03);
  if (i == 0) return csmTap(uShadowMat[0], p, uShadowBias.x, uShadowInfo.x, vec2(0.25, 0.25));
  if (i == 1) return csmTap(uShadowMat[1], p, uShadowBias.y, uShadowInfo.x, vec2(0.75, 0.25));
  return csmTap(uShadowMat[2], p, uShadowBias.z, uShadowInfo.x, vec2(0.25, 0.75));
}

float csmShadow(vec3 wp, vec3 n) {
  if (uShadowInfo.z <= 0.0 || uMacro > 0.5) return 1.0;
  float d = length(wp - cameraPosition);
  float off = 1.0 - clamp(dot(n, uSunDir), 0.0, 1.0);
  float s = 1.0;
  if (d < uShadowSplit.x) {
    s = csmLevel(0, wp, n, off);
    s = mix(s, csmLevel(1, wp, n, off), smoothstep(uShadowSplit.x * 0.82, uShadowSplit.x, d));
  } else if (d < uShadowSplit.y) {
    s = csmLevel(1, wp, n, off);
    if (uShadowInfo.w > 2.5) s = mix(s, csmLevel(2, wp, n, off), smoothstep(uShadowSplit.y * 0.82, uShadowSplit.y, d));
    else s = mix(s, 1.0, smoothstep(uShadowSplit.y * 0.82, uShadowSplit.y, d));
  } else if (d < uShadowSplit.z) {
    s = csmLevel(2, wp, n, off);
    s = mix(s, 1.0, smoothstep(uShadowSplit.z * 0.82, uShadowSplit.z, d));
  }
  return mix(1.0, s, uShadowInfo.z);
}

// Foliage lets some light through: a tree inside a neighbour's shadow keeps a share of the sun.
float csmShadowSoft(vec3 wp, vec3 n, float through) {
  return mix(through, 1.0, csmShadow(wp, n));
}

float horizonAt(vec2 uv, float az) {
  float a = mod(az, 8.0);
  float i0 = floor(a);
  float t = a - i0;
  float i1 = mod(i0 + 1.0, 8.0);
  vec4 h0 = texture2D(uHorizon0, uv);
  vec4 h1 = texture2D(uHorizon1, uv);
  float s0 = i0 < 4.0 ? dot(h0, vec4(equal(vec4(i0), vec4(0.0, 1.0, 2.0, 3.0)))) : dot(h1, vec4(equal(vec4(i0 - 4.0), vec4(0.0, 1.0, 2.0, 3.0))));
  float s1 = i1 < 4.0 ? dot(h0, vec4(equal(vec4(i1), vec4(0.0, 1.0, 2.0, 3.0)))) : dot(h1, vec4(equal(vec4(i1 - 4.0), vec4(0.0, 1.0, 2.0, 3.0))));
  return mix(s0, s1, t) * 1.25 - 0.25;
}

/* Terrain self-shadow from the pre-baked horizon angles of eight azimuths. */
float terrainShadow(vec3 wp, vec2 uv) {
  float sun = smoothstep(-0.02, 0.06, uSunDir.y);
  if (sun <= 0.0) return 0.0;
  float az = atan(uSunDir.z, uSunDir.x) * 1.27323954;
  float hz = horizonAt(uv, az);
  float d = uSunDir.y - hz;
  return smoothstep(-0.015, 0.035, d) * sun;
}

float sunShadow(vec3 wp, vec2 uv, vec3 n) {
  float h = terrainShadow(wp, uv);
  return uMacro < 0.5 ? min(h, csmShadow(wp, n)) : h;
}

float moonShadow(vec3 wp, vec2 uv) {
  if (uMoonDir.y <= 0.0) return 0.0;
  float az = atan(uMoonDir.z, uMoonDir.x) * 1.27323954;
  return smoothstep(-0.02, 0.05, uMoonDir.y - horizonAt(uv, az));
}

/* Soft cloud shadows: each cloud is a disc at its own altitude, projected
   along the sun direction onto the ground. */
float cloudShadow(vec3 wp) {
  if (uSunDir.y <= 0.02) return 1.0;
  float s = 1.0;
  for (int i = 0; i < 12; i++) {
    vec4 c = uClouds[i];
    if (c.w <= 0.0) continue;
    float t = (c.y - wp.y) / max(uSunDir.y, 0.08);
    vec2 p = wp.xz + uSunDir.xz * t;
    float d = length(p - c.xz) / c.z;
    float k = (1.0 - smoothstep(0.55, 1.2, d)) * c.w;
    s *= 1.0 - 0.78 * k;
  }
  return s;
}

/* Light bounced off sunlit rock and trees. It reaches the faces that look towards the
   sunlit side of the valley, which are exactly the faces the sun itself cannot reach. */
vec3 bounceLight(vec3 n) {
  float f = max(dot(n.xz, uSunDir.xz / max(length(uSunDir.xz), 1e-3)), 0.0);
  return uBounce * (0.45 + 0.55 * f);
}

vec3 ambientLight(vec3 n) {
  return max(uSkySH[0] * 0.282095 + uSkySH[1] * (0.488603 * n.y) + uSkySH[2] * (0.488603 * n.z) + uSkySH[3] * (0.488603 * n.x)
    + uSkySH[4] * (1.092548 * n.x * n.y) + uSkySH[5] * (1.092548 * n.y * n.z) + uSkySH[6] * (0.315392 * (3.0 * n.z * n.z - 1.0))
    + uSkySH[7] * (1.092548 * n.x * n.z) + uSkySH[8] * (0.546274 * (n.x * n.x - n.y * n.y)), vec3(0.0)) + bounceLight(n);
}

/* Aerial perspective: distance haze that thins with altitude. */
vec3 aerial(vec3 col, vec3 wp) {
  vec3 d = wp - cameraPosition;
  float dist = length(d);
  float hAvg = (wp.y + cameraPosition.y) * 0.5;
  float dens = uFogDensity * exp(-max(hAvg - 1200.0, 0.0) / 1500.0);
  float t = exp(-dist * dens);
  vec2 dh = d.xz / max(length(d.xz), 1e-3);
  vec2 sh = uSunDir.xz / max(length(uSunDir.xz), 1e-3);
  float s = max(dot(dh, sh), 0.0);
  return mix(mix(uHazeAnti, uHazeSun, s * s), col, t);
}
`,Yl=`
vec3 bumpNormal(vec3 n, vec3 p, float h, float scale) {
  vec3 dpx = dFdx(p); vec3 dpy = dFdy(p);
  float dhx = dFdx(h) * scale; float dhy = dFdy(h) * scale;
  vec3 r1 = cross(dpy, n); vec3 r2 = cross(n, dpx);
  float det = dot(dpx, r1);
  vec3 g = sign(det) * (dhx * r1 + dhy * r2);
  return normalize(abs(det) * n - g);
}
`,Xl=`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`;function Zl(e,t){return new xi({vertexShader:Xl,fragmentShader:e,uniforms:t,depthTest:!1,depthWrite:!1})}var Ql=`
precision highp float;
varying vec2 vUv;
uniform sampler2D tSrc;
uniform vec2 uTexel;
uniform float uThreshold;
void main() {
  vec3 c = texture2D(tSrc, vUv).rgb * 0.5;
  c += texture2D(tSrc, vUv + uTexel * vec2(-1.0, -1.0)).rgb * 0.125;
  c += texture2D(tSrc, vUv + uTexel * vec2(1.0, -1.0)).rgb * 0.125;
  c += texture2D(tSrc, vUv + uTexel * vec2(-1.0, 1.0)).rgb * 0.125;
  c += texture2D(tSrc, vUv + uTexel * vec2(1.0, 1.0)).rgb * 0.125;
  float lum = dot(c, vec3(0.2126, 0.7152, 0.0722));
  if (uThreshold > 0.0) {
    float l = max(c.r, max(c.g, c.b));
    c *= max(l - uThreshold, 0.0) / max(l, 1e-4);
    c = min(c, vec3(40.0));
  }
  // Alpha carries the log-luminance of the scene for the exposure adaptation.
  gl_FragColor = vec4(c, clamp((log2(max(lum, 1e-4)) + 12.0) / 14.0, 0.0, 1.0));
}
`,$l=`
precision highp float;
varying vec2 vUv;
uniform sampler2D tSrc;
void main() {
  vec3 c = vec3(0.0);
  for (int y = 0; y < 4; y++) {
    for (int x = 0; x < 4; x++) c += texture2D(tSrc, vUv + (vec2(float(x), float(y)) - 1.5) * vec2(0.2, 0.2) / vec2(64.0, 36.0)).rgb;
  }
  c /= 16.0;
  gl_FragColor = vec4(c, clamp((log2(max(dot(c, vec3(0.2126, 0.7152, 0.0722)), 1e-4)) + 12.0) / 14.0, 0.0, 1.0));
}
`,eu=`
precision highp float;
varying vec2 vUv;
uniform sampler2D tLow;
uniform sampler2D tPrev;
uniform float uRate;
void main() {
  float s = 0.0;
  for (int y = 0; y < 4; y++) {
    for (int x = 0; x < 4; x++) s += texture2D(tLow, (vec2(float(x), float(y)) + 0.5) / 4.0).a;
  }
  s /= 16.0;
  float prev = texture2D(tPrev, vec2(0.5)).r;
  gl_FragColor = vec4(vec3(mix(prev, s, uRate)), 1.0);
}
`,tu=`
precision highp float;
varying vec2 vUv;
uniform sampler2D tLow;
uniform sampler2D tHigh;
uniform vec2 uTexel;
void main() {
  vec3 c = texture2D(tLow, vUv + uTexel * vec2(-1.0, -1.0)).rgb;
  c += texture2D(tLow, vUv + uTexel * vec2(1.0, -1.0)).rgb;
  c += texture2D(tLow, vUv + uTexel * vec2(-1.0, 1.0)).rgb;
  c += texture2D(tLow, vUv + uTexel * vec2(1.0, 1.0)).rgb;
  gl_FragColor = vec4(c * 0.25 + texture2D(tHigh, vUv).rgb, 1.0);
}
`,nu=`
uniform vec4 uProj;
float viewZ(float d) { float z = d * 2.0 - 1.0; return 2.0 * uProj.z * uProj.w / (uProj.w + uProj.z - z * (uProj.w - uProj.z)); }
`,ru=e=>`
precision highp float;
varying vec2 vUv;
uniform sampler2D tDepth;
uniform vec4 uAO;
uniform vec2 uProjScale;
uniform vec2 uTexel;
${nu}
// The lookup sits in a loop after an early return: take it at level 0, not through derivatives.
vec3 vpos(vec2 uv) { float z = viewZ(textureLod(tDepth, uv, 0.0).r); return vec3((uv * 2.0 - 1.0) * uProj.xy * z, -z); }
float ign(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
void main() {
  float d0 = texture2D(tDepth, vUv).r;
  if (d0 >= 0.99999) { gl_FragColor = vec4(1.0); return; }
  vec2 uvc = (floor(vUv / uTexel) + 0.5) * uTexel;
  vec3 P = vpos(uvc);
  vec3 Pr = vpos(uvc + vec2(uTexel.x, 0.0));
  vec3 Pl = vpos(uvc - vec2(uTexel.x, 0.0));
  vec3 Pu = vpos(uvc + vec2(0.0, uTexel.y));
  vec3 Pd = vpos(uvc - vec2(0.0, uTexel.y));
  vec3 dx = abs(Pr.z - P.z) < abs(P.z - Pl.z) ? Pr - P : P - Pl;
  vec3 dy = abs(Pu.z - P.z) < abs(P.z - Pd.z) ? Pu - P : P - Pd;
  vec3 N = normalize(cross(dx, dy));
  float z = -P.z;
  vec2 rUv = min(uAO.x * uProjScale / z, vec2(uAO.z));
  float ang = ign(gl_FragCoord.xy) * 6.2831853;
  float R2 = uAO.x * uAO.x;
  float occ = 0.0;
  for (int i = 0; i < ${e}; i++) {
    float t = (float(i) + 0.5) / float(${e});
    float a = ang + t * 15.08;
    vec2 o = vec2(cos(a), sin(a)) * rUv * sqrt(t);
    vec3 v = vpos((floor((vUv + o) / uTexel) + 0.5) * uTexel) - P;
    float dd = dot(v, v);
    float vn = dot(v, N) - uAO.w * z;
    occ += max(vn, 0.0) / (sqrt(dd) + 1e-3) * max(1.0 - dd / R2, 0.0);
  }
  float ao = clamp(1.0 - occ / float(${e}) * uAO.y, 0.0, 1.0);
  gl_FragColor = vec4(ao, 0.0, 0.0, 1.0);
}
`,iu=`
precision highp float;
varying vec2 vUv;
uniform sampler2D tAO;
uniform sampler2D tDepth;
uniform vec2 uDir;
${nu}
void main() {
  float z0 = viewZ(texture2D(tDepth, vUv).r);
  float sum = texture2D(tAO, vUv).r * 0.2;
  float w = 0.2;
  for (int i = 1; i <= 4; i++) {
    for (int s = -1; s <= 1; s += 2) {
      vec2 uv = vUv + uDir * float(i * s);
      float z = viewZ(texture2D(tDepth, uv).r);
      float wt = (1.0 - float(i) * 0.18) * max(0.0, 1.0 - abs(z - z0) / (0.03 * z0 + 0.5));
      sum += texture2D(tAO, uv).r * wt;
      w += wt;
    }
  }
  gl_FragColor = vec4(sum / w, 0.0, 0.0, 1.0);
}
`,au=`
precision highp float;
varying vec2 vUv;
uniform sampler2D tSrc;
uniform sampler2D tDepth;
uniform vec4 uDof;
uniform vec2 uTexel;
uniform mat4 uInvVP;
uniform mat4 uPrevVP;
uniform float uMotionK;
${nu}
float coc(float z) { return clamp(uDof.y * abs(1.0 - uDof.x / max(z, 1e-3)), 0.0, uDof.z); }
void main() {
  float d = texture2D(tDepth, vUv).r;
  float z = viewZ(d);
  vec3 c = texture2D(tSrc, vUv).rgb;
  if (uDof.y > 0.0) {
    float c0 = coc(z);
    float tot = 1.0;
    float radius = 0.9;
    for (int i = 0; i < 44; i++) {
      float a = float(i) * 2.39996323;
      vec2 tc = vUv + vec2(cos(a), sin(a)) * uTexel * radius;
      float zs = viewZ(texture2D(tDepth, tc).r);
      float cs = coc(zs);
      if (zs > z) cs = clamp(cs, 0.0, c0 * 2.0);
      float m = smoothstep(radius - 0.5, radius + 0.5, cs);
      c += mix(c / tot, texture2D(tSrc, tc).rgb, m);
      tot += 1.0;
      radius += uDof.w / radius;
    }
    c /= tot;
  }
  if (uMotionK > 0.0) {
    vec4 wp = uInvVP * vec4(vUv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0);
    vec4 pc = uPrevVP * vec4(wp.xyz / wp.w, 1.0);
    vec2 vel = (vUv - (pc.xy / pc.w * 0.5 + 0.5)) * uMotionK;
    vel = clamp(vel, vec2(-0.02), vec2(0.02));
    float len = length(vel / uTexel);
    if (len > 1.0) {
      vec3 acc = c;
      float wsum = 1.0;
      for (int i = 0; i < 8; i++) {
        float t = (float(i) + 0.5) / 8.0 - 0.5;
        float wgt = 1.0 - abs(t) * 1.2;
        acc += texture2D(tSrc, vUv + vel * t).rgb * wgt;
        wsum += wgt;
      }
      c = mix(c, acc / wsum, clamp(len / 3.0, 0.0, 1.0));
    }
  }
  gl_FragColor = vec4(c, 1.0);
}
`,ou=`
precision highp float;
varying vec2 vUv;
uniform sampler2D tScene;
uniform sampler2D tDepth;
uniform vec2 uSun;
void main() {
  // Light shafts: march from the pixel towards the sun, gathering the bright sky around it.
  vec2 d = uSun - vUv;
  float len = length(d);
  vec2 stp = d / 28.0 * min(1.0, 0.85 / max(len, 1e-3));
  float jit = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  vec2 p = vUv + stp * jit;
  float acc = 0.0;
  float w = 1.0;
  for (int i = 0; i < 28; i++) {
    float sky = step(0.99999, texture2D(tDepth, p).r);
    float l = dot(texture2D(tScene, p).rgb, vec3(0.3333));
    acc += sky * clamp(l - 0.7, 0.0, 3.0) * w;
    w *= 0.94;
    p += stp;
  }
  gl_FragColor = vec4(vec3(acc / 112.0), 1.0);
}
`,su=`
precision highp float;
varying vec2 vUv;
uniform sampler2D tSrc;
uniform vec2 uTexel;
void main() {
  float s = 0.0;
  for (int y = -1; y <= 1; y++) {
    for (int x = -1; x <= 1; x++) s += texture2D(tSrc, vUv + vec2(float(x), float(y)) * uTexel).r;
  }
  gl_FragColor = vec4(vec3(s / 9.0), 1.0);
}
`,cu=`
precision highp float;
varying vec2 vUv;
uniform sampler2D tScene;
uniform sampler2D tBloom;
uniform sampler2D tAO;
uniform float uBloom;
uniform float uAOK;
uniform sampler2D tAdapt;
uniform vec4 uAuto;
uniform sampler2D tShaft;
uniform float uShaftK;
uniform float uVignette;
uniform float uGrain;
uniform float uSeed;
${Kl}
${ql}
void main() {
  vec3 c = texture2D(tScene, vUv).rgb;
  if (uAOK > 0.0) {
    float ao = texture2D(tAO, vUv).r;
    float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
    c *= mix(1.0, ao, uAOK * (1.0 - 0.75 * smoothstep(0.25, 1.1, l)));
  }
  if (uAuto.y > 0.5) {
    float avg = exp2(texture2D(tAdapt, vec2(0.5)).r * 14.0 - 12.0);
    c *= clamp(pow(uAuto.x / max(avg, 1e-3), 0.5), uAuto.z, uAuto.w);
  }
  c += texture2D(tShaft, vUv).r * 4.0 * uShaftK;
  c += texture2D(tBloom, vUv).rgb * uBloom;
  c = agx(c);
  vec2 q = vUv - 0.5;
  c *= 1.0 - uVignette * dot(q, q);
  c += (hash12(gl_FragCoord.xy + uSeed) - 0.5) * uGrain;
  gl_FragColor = vec4(c, 1.0);
}
`,lu=`
precision highp float;
varying vec2 vUv;
uniform sampler2D tSrc;
uniform vec2 uTexel;
uniform vec4 uRipple;
uniform float uLensWet;
uniform float uFlash;
uniform float uFxaa;
uniform float uSeed;
uniform float uAspect;
${Kl}
vec3 fxaa(vec2 uv) {
  vec2 px = uTexel;
  vec3 nw = texture2D(tSrc, uv + vec2(-1.0, -1.0) * px).rgb;
  vec3 ne = texture2D(tSrc, uv + vec2(1.0, -1.0) * px).rgb;
  vec3 sw = texture2D(tSrc, uv + vec2(-1.0, 1.0) * px).rgb;
  vec3 se = texture2D(tSrc, uv + vec2(1.0, 1.0) * px).rgb;
  vec3 m = texture2D(tSrc, uv).rgb;
  const vec3 L = vec3(0.299, 0.587, 0.114);
  float lnw = dot(nw, L); float lne = dot(ne, L); float lsw = dot(sw, L); float lse = dot(se, L); float lm = dot(m, L);
  float lmin = min(lm, min(min(lnw, lne), min(lsw, lse)));
  float lmax = max(lm, max(max(lnw, lne), max(lsw, lse)));
  vec2 dir = vec2(-((lnw + lne) - (lsw + lse)), (lnw + lsw) - (lne + lse));
  float red = max((lnw + lne + lsw + lse) * 0.03125, 0.0078125);
  float rcp = 1.0 / (min(abs(dir.x), abs(dir.y)) + red);
  dir = clamp(dir * rcp, vec2(-8.0), vec2(8.0)) * px;
  vec3 a = 0.5 * (texture2D(tSrc, uv + dir * (1.0 / 3.0 - 0.5)).rgb + texture2D(tSrc, uv + dir * (2.0 / 3.0 - 0.5)).rgb);
  vec3 b = a * 0.5 + 0.25 * (texture2D(tSrc, uv - dir * 0.5).rgb + texture2D(tSrc, uv + dir * 0.5).rgb);
  float lb = dot(b, L);
  return (lb < lmin || lb > lmax) ? a : b;
}
void main() {
  vec2 uv = vUv;
  if (uRipple.w > 0.0) {
    vec2 d = (uv - uRipple.xy) * vec2(uAspect, 1.0);
    float r = length(d);
    float w = sin((r - uRipple.z) * 52.0) * exp(-abs(r - uRipple.z) * 8.0);
    uv += (d / max(r, 1e-4)) * w * uRipple.w;
  }
  float dropMask = 0.0;
  float dropDark = 0.0;
  float dropGlint = 0.0;
  if (uLensWet > 0.001) {
    // Beads of spray on the lens. Each is a tiny wide-angle lens that shows the scene upside down,
    // dark on the side away from the light and bright on the side towards it.
    vec2 p = uv * vec2(uAspect, 1.0) * 9.0;
    p.y -= uSeed * 0.004;
    vec2 id = floor(p);
    vec2 f = fract(p) - 0.5;
    float h = hash12(id);
    float life = fract(uSeed * 0.07 + h);
    float r = 0.05 + 0.13 * hash12(id + 7.0);
    vec2 c = vec2((hash12(id + 3.0) - 0.5) * 0.5, 0.3 - life * 0.6 + (hash12(id + 5.0) - 0.5) * 0.3);
    vec2 q = (f - c) / r;
    float ql = length(q);
    // The beads dry off one by one as uLensWet falls.
    dropMask = smoothstep(1.0, 0.8, ql) * step(1.0 - 0.3 * uLensWet, h);
    vec2 cuv = (id + 0.5 + c) / vec2(9.0 * uAspect, 9.0) + vec2(0.0, uSeed * 0.004 / 9.0);
    uv = mix(uv, cuv - (uv - cuv) * 0.5, dropMask);
    float edge = smoothstep(0.5, 0.98, ql) * dropMask;
    float lit = dot(q, vec2(-0.5, 0.87));
    dropDark = edge * clamp(0.55 - 0.75 * lit, 0.0, 1.0);
    dropGlint = edge * clamp(lit, 0.0, 1.0);
  }
  vec3 c = uFxaa > 0.5 ? fxaa(uv) : texture2D(tSrc, uv).rgb;
  c *= 1.0 - 0.45 * dropDark;
  c += vec3(0.62, 0.67, 0.72) * 0.16 * dropGlint;
  c += uFlash * vec3(0.72, 0.78, 1.0);
  gl_FragColor = vec4(c, 1.0);
}
`,uu=class{constructor(e,t){this.renderer=e,this.hdr=t.hdr,this.bloomOn=t.bloom,this.fxaaOn=t.fxaa,this.aoOn=!!t.ao;let n=this.hdr?T:v,r=(e,t)=>new Bt(4,4,{type:e,format:N,depthBuffer:!!t,stencilBuffer:!1,minFilter:h,magFilter:h,generateMipmaps:!1});this.rtScene=r(n,!0),this.depth=new ri(4,4),this.depth.type=C,this.depth.minFilter=f,this.depth.magFilter=f,this.rtScene.depthTexture=this.depth,this.rtLdr=r(v,!1),this.rtLdr2=r(v,!1),this.rtShaft=r(v,!1),this.rtShaft2=r(v,!1),this.mShaftBlur=Zl(su,{tSrc:{value:null},uTexel:{value:new W}}),this.mShaft=Zl(ou,{tScene:{value:this.rtScene.texture},tDepth:{value:this.depth},uSun:{value:new W(.5,.5)}}),this.rtLum=r(n,!1),this.rtLum.setSize(64,36),this.rtAdapt=[r(n,!1),r(n,!1)],this.rtAdapt[0].setSize(1,1),this.rtAdapt[1].setSize(1,1),this.adaptIdx=0,this.adapted=!1,this.lensOn=!1,this.motionCut=!1,this.invVP=new Ut,this.prevVP=new Ut,this.rtAO=r(v,!1),this.rtAO2=r(v,!1),this.down=[],this.up=[];for(let e=0;e<4;e++)this.down.push(r(n,!1)),e<3&&this.up.push(r(n,!1));let i=new br;i.setAttribute(`position`,new or(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),i.setAttribute(`uv`,new or(new Float32Array([0,0,2,0,0,2]),2)),this.quad=new Wr(i,null),this.quad.frustumCulled=!1,this.cam=new $i(-1,1,1,-1,0,1),this.scene=new Dn,this.scene.add(this.quad),this.mDown=Zl(Ql,{tSrc:{value:null},uTexel:{value:new W},uThreshold:{value:0}}),this.mUp=Zl(tu,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new W}});let a={value:new Rt(1,1,1,1e3)};this.mAO=Zl(ru(t.aoSamples||8),{tDepth:{value:this.depth},uProj:a,uProjScale:{value:new W(1,1)},uAO:{value:new Rt(6,2.2,.08,.004)},uTexel:{value:new W}}),this.mAOBlur=Zl(iu,{tAO:{value:null},tDepth:{value:this.depth},uProj:a,uDir:{value:new W}}),this.mComp=Zl(cu,{tScene:{value:null},tBloom:{value:null},tAO:{value:this.rtAO.texture},uBloom:{value:.55},tAdapt:{value:null},uAuto:{value:new Rt(.16,0,.7,1.9)},tShaft:{value:this.rtShaft2.texture},uShaftK:{value:0},uAOK:{value:0},uVignette:{value:.5},uGrain:{value:.012},uSeed:{value:0}}),this.mLum=Zl($l,{tSrc:{value:null}}),this.mAdapt=Zl(eu,{tLow:{value:null},tPrev:{value:null},uRate:{value:1}}),this.mLens=Zl(au,{tSrc:{value:null},tDepth:{value:this.depth},uProj:{value:new Rt(1,1,1,1e3)},uDof:{value:new Rt(1,0,9,.9)},uTexel:{value:new W},uInvVP:{value:this.invVP},uPrevVP:{value:this.prevVP},uMotionK:{value:0}}),this.mFinal=Zl(lu,{tSrc:{value:null},uTexel:{value:new W},uRipple:{value:new Rt(.5,.5,0,0)},uLensWet:{value:0},uFlash:{value:0},uFxaa:{value:1},uSeed:{value:0},uAspect:{value:1}}),this.black=new qr(new Uint8Array([0,0,0,255]),1,1),this.black.needsUpdate=!0,this.white=new qr(new Uint8Array([255,255,255,255]),1,1),this.white.needsUpdate=!0}setSize(e,t){this.w=e,this.h=t,this.rtScene.setSize(e,t),this.depth.image.width=e,this.depth.image.height=t,this.depth.needsUpdate=!0,this.rtLdr.setSize(e,t),this.rtLdr2.setSize(e,t),this.rtShaft.setSize(Math.max(2,e>>2),Math.max(2,t>>2)),this.rtShaft2.setSize(Math.max(2,e>>2),Math.max(2,t>>2)),this.rtAO.setSize(Math.max(2,e>>1),Math.max(2,t>>1)),this.rtAO2.setSize(Math.max(2,e>>1),Math.max(2,t>>1));let n=e,r=t;for(let e=0;e<4;e++)n=Math.max(2,n>>1),r=Math.max(2,r>>1),this.down[e].setSize(n,r),e<3&&this.up[e].setSize(n,r)}_draw(e,t){this.quad.material=e,this.renderer.setRenderTarget(t),this.renderer.render(this.scene,this.cam)}render(e,t){let n=this.renderer,r=e.seed||0;this.mComp.uniforms.uSeed.value=r,this.mFinal.uniforms.uSeed.value=r,this.mFinal.uniforms.uAspect.value=this.w/this.h,this.mFinal.uniforms.uFxaa.value=+!!this.fxaaOn,this.mFinal.uniforms.uRipple.value.set(e.rippleX,e.rippleY,e.rippleR,e.rippleA),this.mFinal.uniforms.uLensWet.value=e.lensWet||0,this.mFinal.uniforms.uFlash.value=e.flash||0;let i=this.white,a=this.aoOn&&t&&e.aoK||0;if(a>0){let n=t.projectionMatrix.elements,r=this.mAO.uniforms.uProj.value.set(1/n[0],1/n[5],t.near,t.far);this.mAOBlur.uniforms.uProj.value.copy(r),this.mAO.uniforms.uProjScale.value.set(.5*n[0],.5*n[5]),this.mAO.uniforms.uAO.value.set(e.aoRadius||6,e.aoStrength||2,.09,.012),this.mAO.uniforms.uTexel.value.set(1/this.w,1/this.h),this._draw(this.mAO,this.rtAO),this.mAOBlur.uniforms.tAO.value=this.rtAO.texture,this.mAOBlur.uniforms.uDir.value.set(1/this.rtAO.width,0),this._draw(this.mAOBlur,this.rtAO2),this.mAOBlur.uniforms.tAO.value=this.rtAO2.texture,this.mAOBlur.uniforms.uDir.value.set(0,1/this.rtAO.height),this._draw(this.mAOBlur,this.rtAO),i=this.rtAO.texture}let o=this.black;if(this.bloomOn&&this.hdr){let e=this.rtScene;for(let t=0;t<4;t++)this.mDown.uniforms.tSrc.value=e.texture,this.mDown.uniforms.uTexel.value.set(1/e.width,1/e.height),this.mDown.uniforms.uThreshold.value=t===0?1.6:0,this._draw(this.mDown,this.down[t]),e=this.down[t];let t=this.down[3];for(let e=2;e>=0;e--)this.mUp.uniforms.tLow.value=t.texture,this.mUp.uniforms.tHigh.value=this.down[e].texture,this.mUp.uniforms.uTexel.value.set(1/t.width,1/t.height),this._draw(this.mUp,this.up[e]),t=this.up[e];o=this.up[0].texture}if(this.hdr&&e.autoExposure!==!1&&e.day!==void 0){this.mLum.uniforms.tSrc.value=this.rtScene.texture,this._draw(this.mLum,this.rtLum);let t=this.rtAdapt[this.adaptIdx],n=this.rtAdapt[1-this.adaptIdx];this.mAdapt.uniforms.tLow.value=this.rtLum.texture,this.mAdapt.uniforms.tPrev.value=t.texture,this.mAdapt.uniforms.uRate.value=this.adapted?1-Math.exp(-Math.min(.1,e.dt||.016)*1.4):1,this._draw(this.mAdapt,n),this.adaptIdx=1-this.adaptIdx,this.adapted=!0,this.mComp.uniforms.tAdapt.value=n.texture;let r=Math.min(1,Math.max(0,e.macro||0));this.mComp.uniforms.uAuto.value.set(.045+.115*e.day,1,.7+.15*r,1.9-.65*r)}else this.mComp.uniforms.uAuto.value.set(.16,0,.7,1.9);let s=this.lensOn&&t&&e.shaftK||0;s>0&&(this.mShaft.uniforms.uSun.value.set(e.sunX,e.sunY),this._draw(this.mShaft,this.rtShaft),this.mShaftBlur.uniforms.tSrc.value=this.rtShaft.texture,this.mShaftBlur.uniforms.uTexel.value.set(1/this.rtShaft.width,1/this.rtShaft.height),this._draw(this.mShaftBlur,this.rtShaft2)),this.mComp.uniforms.uShaftK.value=s,this.mComp.uniforms.tScene.value=this.rtScene.texture,this.mComp.uniforms.tBloom.value=o,this.mComp.uniforms.tAO.value=i,this.mComp.uniforms.uAOK.value=a,this.mComp.uniforms.uBloom.value=this.bloomOn&&this.hdr?.5:0,this._draw(this.mComp,this.rtLdr);let c=this.rtLdr,l=this.lensOn&&t&&e.dofK||0,u=this.lensOn&&t&&!this.motionCut&&e.motionK||0;if(l>0||u>0){let n=t.projectionMatrix.elements,r=this.mLens.uniforms;r.tSrc.value=this.rtLdr.texture,r.uProj.value.set(1/n[0],1/n[5],t.near,t.far);let i=this.h/900,a=7*i;r.uDof.value.set(e.dofFocus||1e3,10*i*l,a,a*a/88),r.uTexel.value.set(1/this.w,1/this.h),r.uMotionK.value=u,this._draw(this.mLens,this.rtLdr2),c=this.rtLdr2}this.mFinal.uniforms.tSrc.value=c.texture,this.mFinal.uniforms.uTexel.value.set(1/this.w,1/this.h),this._draw(this.mFinal,null),n.setRenderTarget(null)}},du=()=>({value:new G}),Q={uTime:{value:0},uSunDir:du(),uSunColor:du(),uMoonDir:du(),uMoonColor:du(),uSkyAmb:du(),uGroundAmb:du(),uBounce:du(),uFogColor:du(),uFogSun:du(),uFogAnti:du(),uHazeSun:du(),uHazeAnti:du(),uRockDetail:{value:null},uGroundDetail:{value:null},uFogDensity:{value:1e-4},uExposure:{value:1},uMacro:{value:1},uNight:{value:0},uPixelAngle:{value:.001},uClouds:{value:Array.from({length:12},()=>new Rt(0,0,1,0))},uHorizon0:{value:null},uHorizon1:{value:null},uHoriRect:{value:new Rt(X,Z,1/(jc-X),1/(Mc-Z))},uHallFill:{value:new G(.014,.012,.01)},uNormalTex:{value:null},uMatTex:{value:null},uFallTex:{value:null},uSimA:{value:null},uSimB:{value:null},uAccTex:{value:null},uNoiseTex:{value:null},uTankRect:{value:new Rt(X,Z,1/(jc-X),1/(Mc-Z))},uLanding:{value:new Rt(0,0,1,0)},uFallFlow:{value:new Float32Array(12)},uAutumn:{value:1},uHallFlash:{value:0},uSkyZenith:du(),uSkyHorizon:du(),uWind:{value:new W(0,0)},uGust:{value:new Rt(0,0,0,0)},uGustK:{value:0},uHallColor:{value:new G(1,.78,.52)},uPlinthCol:{value:new G(.034,.03,.027)},uHazeCol:{value:new G(.012,.014,.019)},uRingR:{value:11008},uFlat:{value:.18},uPlinthY:{value:900},uSnowLine:{value:4e3},uSnowAmt:{value:0},uAirTemp:{value:15},uShadowMap:{value:null},uShadowMat:{value:[new Ut,new Ut,new Ut]},uShadowSplit:{value:new G(1e9,1e9,1e9)},uShadowTexel:{value:new G(1,1,1)},uShadowBias:{value:new G(0,0,0)},uShadowInfo:{value:new Rt(0,0,0,0)},uSkySH:{value:Array.from({length:9},()=>new G)}};function fu(){return{uSunDir:Q.uSunDir,uSunColor:Q.uSunColor,uMoonDir:Q.uMoonDir,uMoonColor:Q.uMoonColor,uSkyAmb:Q.uSkyAmb,uGroundAmb:Q.uGroundAmb,uBounce:Q.uBounce,uFogColor:Q.uFogColor,uFogDensity:Q.uFogDensity,uFogSun:Q.uFogSun,uFogAnti:Q.uFogAnti,uHazeSun:Q.uHazeSun,uHazeAnti:Q.uHazeAnti,uExposure:Q.uExposure,uMacro:Q.uMacro,uNight:Q.uNight,uTime:Q.uTime,uPixelAngle:Q.uPixelAngle,uAirTemp:Q.uAirTemp,uClouds:Q.uClouds,uHorizon0:Q.uHorizon0,uHorizon1:Q.uHorizon1,uHoriRect:Q.uHoriRect,uHallFill:Q.uHallFill,uShadowMap:Q.uShadowMap,uShadowMat:Q.uShadowMat,uShadowSplit:Q.uShadowSplit,uShadowTexel:Q.uShadowTexel,uShadowBias:Q.uShadowBias,uShadowInfo:Q.uShadowInfo,uSkySH:Q.uSkySH}}function pu(e,t,n,r,i){let a=new qr(e,t,n,r||1023,v);return a.minFilter=i||1006,a.magFilter=i||1006,a.wrapS=u,a.wrapT=u,a.generateMipmaps=!1,a.needsUpdate=!0,a}var mu=`
void main() { gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }
`,hu=`
attribute vec4 aPos;
attribute vec4 aVar;
attribute float aAo;
attribute float aCid;
uniform float uRange;
uniform vec3 uCamPos;
uniform float uAutumn;
varying vec2 vUv;
varying float vAo;
varying float vCid;
void main() {
  float dist = length(uCamPos - aPos.xyz);
  float fade = 1.0 - smoothstep(uRange * 0.82, uRange, dist);
  float c = cos(aVar.x);
  float s = sin(aVar.x);
  float wScale = mix(0.85, 1.25, aVar.z) * (aVar.y > 0.5 ? 1.1 : 1.0);
  vec3 lp = vec3(position.x * wScale, position.y, position.z * wScale);
  vec3 p = vec3(lp.x * c - lp.z * s, lp.y, lp.x * s + lp.z * c) * aPos.w * fade;
  vUv = uv;
  vAo = aAo;
  vCid = fract(aCid * 0.6180339 + aVar.w * 7.31);
  gl_Position = projectionMatrix * viewMatrix * vec4(aPos.xyz + p, 1.0);
}
`,gu=`
uniform sampler2D uCard;
uniform float uAutumn;
varying vec2 vUv;
varying float vAo;
varying float vCid;
void main() {
  float bare = clamp(uAutumn - 1.0, 0.0, 1.0);
  if (vAo > 0.0 && (vCid < bare * 0.72 || texture2D(uCard, vUv).a < 0.4)) discard;
  gl_FragColor = vec4(1.0);
}
`,_u=`
void main() { gl_FragColor = vec4(1.0); }
`,vu=class{constructor(e,t){this.gl=e,this.cam=new $i(-1,1,1,-1,1,100),this.cam.layers.set(1),this.matTerrain=new xi({vertexShader:mu,fragmentShader:_u,side:2,colorWrite:!1}),this.matTrees=new xi({vertexShader:hu,fragmentShader:_u,side:2,colorWrite:!1,uniforms:{uRange:{value:3e3},uCamPos:{value:new G},uCard:{value:null},uAutumn:Q.uAutumn}}),this.matrices=[new Ut,new Ut,new Ut],Q.uShadowMat.value=this.matrices,this.rt=null,this.n=0,this.res=0,this.splits=[],this._c=new G,this._lx=new G,this._ly=new G,this._lz=new G,this._t=new Ut,this.setQuality(t)}disable(){this.setQuality({shadowCascades:0,shadowRes:0})}setQuality(e){if(this.n=e.shadowCascades||0,this.res=e.shadowRes||0,this.rt&&(this.rt.depthTexture.dispose(),this.rt.dispose(),this.rt=null),Q.uShadowInfo.value.set(0,0,0,0),!this.n){let e=new ri(1,1);e.type=C,e.compareFunction=515,e.needsUpdate=!0,Q.uShadowMap.value=e;return}let t=this.res,n=new ri(t*2,t*2);n.type=C,n.minFilter=h,n.magFilter=h,n.compareFunction=515,this.rt=new Bt(t*2,t*2,{depthBuffer:!0,depthTexture:n,stencilBuffer:!1,generateMipmaps:!1,minFilter:f,magFilter:f}),Q.uShadowMap.value=n,Q.uShadowInfo.value.set(.5/t,0,0,this.n),this.gl.setRenderTarget(this.rt),this.gl.clear(!0,!0,!1),this.gl.setRenderTarget(null),this.splits=this.n===3?[42,170,320]:[70,260],Q.uShadowSplit.value.set(this.splits[0],this.splits[1],this.n===3?this.splits[2]:0),Q.uShadowTexel.value.set(1,1,1),Q.uShadowBias.value.set(0,0,0)}update(e,t,n,r,i,a){if(!this.n)return;if(n.y<.1){Q.uShadowInfo.value.z=0;return}Q.uShadowInfo.value.z=Math.min(1,(n.y-.1)/.08);let o=this.res,s=this.cam,c=t.matrixWorld.elements,l=-c[8],u=-c[9],d=-c[10],f=Math.tan(t.fov*Math.PI/360),p=f*t.aspect,m=this._lz.copy(n).normalize(),h=this._lx.set(0,1,0).cross(m).normalize(),g=this._ly.copy(m).cross(h).normalize(),_=this.gl;this.matTrees.uniforms.uRange.value=a,this.matTrees.uniforms.uCamPos.value.copy(t.position);for(let e of i){let n=e.userData.depth;n&&(n.uniforms.uRange.value=a,n.uniforms.uCamPos.value.copy(t.position))}for(let e of r)e.userData.lit=e.material;for(let e of i)e.userData.lit=e.material;let v=this.rt;v.scissorTest=!1,v.viewport.set(0,0,o*2,o*2),_.setRenderTarget(v),_.clear(!0,!0,!1),v.scissorTest=!0;let y=t.near;for(let a=0;a<this.n;a++){let c=this.splits[a],b=(y+c)/2,x=this._c.set(t.position.x+l*b,t.position.y+u*b,t.position.z+d*b),S=c*f,C=c*p,w=Math.ceil(Math.sqrt((c-y)*(c-y)*.25+S*S+C*C)*1.05),T=2*w/o,E=x.dot(h),D=x.dot(g);x.addScaledVector(h,Math.round(E/T)*T-E),x.addScaledVector(g,Math.round(D/T)*T-D);let O=Math.max(w+700,(2900-x.y)/n.y);s.position.copy(x).addScaledVector(m,O),s.up.copy(g),s.lookAt(x),s.left=-w,s.right=w,s.top=w,s.bottom=-w,s.near=Math.max(1,O-w-600),s.far=O+w+50,s.updateProjectionMatrix(),s.updateMatrixWorld(!0),s.layers.set(1),s.layers.enable(a===0?3:4);let k=a%2,A=a/2|0;v.viewport.set(k*o,A*o,o,o),v.scissor.set(k*o,A*o,o,o);for(let e of r)e.material=this.matTerrain;for(let e of i)e.material=e.userData.depth||this.matTrees;_.setRenderTarget(v),_.render(e,s);let j=this._t.set(.25,0,0,.25+.5*k,0,.25,0,.25+.5*A,0,0,.5,.5,0,0,0,1);this.matrices[a].copy(j).multiply(s.projectionMatrix).multiply(s.matrixWorldInverse),Q.uShadowTexel.value.setComponent(a,T),Q.uShadowBias.value.setComponent(a,(T*1.4+.04)/(s.far-s.near)),Q.uShadowSplit.value.setComponent(a,c),y=c}for(let e of r)e.material=e.userData.lit;for(let e of i)e.material=e.userData.lit;v.scissorTest=!1,v.viewport.set(0,0,o*2,o*2)}},yu={low:{id:`low`,macroStep:8,treeSpacing:22,treeRange:1500,normalDiv:2,farStep:4,bloom:!1,fxaa:!1,lobes:5,maxDpr:1.25,rainStreaks:500,simHz:10,lodPx:4,shadowCascades:0,shadowRes:0,ao:!1,aoSamples:0,dof:!1,motion:!1,cloudVol:0,detail:!1},medium:{id:`medium`,macroStep:4,treeSpacing:16,treeRange:2400,normalDiv:1,farStep:4,bloom:!0,fxaa:!0,lobes:7,maxDpr:1.75,rainStreaks:1200,simHz:12,lodPx:3,shadowCascades:2,shadowRes:768,ao:!0,aoSamples:8,dof:!1,motion:!1,cloudVol:1,detail:!1},high:{id:`high`,macroStep:2,treeSpacing:13,treeRange:3200,normalDiv:1,farStep:2,bloom:!0,fxaa:!0,lobes:9,maxDpr:2,rainStreaks:2e3,simHz:15,lodPx:3,shadowCascades:3,shadowRes:1024,ao:!0,aoSamples:12,dof:!0,motion:!0,cloudVol:2,detail:!0}};function bu(){let e=typeof navigator<`u`?navigator.userAgent:``,t=/Android|iPhone|iPad|iPod|Mobile/i.test(e),n=typeof navigator<`u`&&navigator.hardwareConcurrency||4;typeof navigator<`u`&&navigator.deviceMemory;let r=``;try{let e=document.createElement(`canvas`).getContext(`webgl2`),t=e&&e.getExtension(`WEBGL_debug_renderer_info`);t&&(r=String(e.getParameter(t.UNMASKED_RENDERER_WEBGL)));let n=e&&e.getExtension(`WEBGL_lose_context`);n&&n.loseContext()}catch{r=``}let i=/Intel|Mali|Adreno|PowerVR|Apple GPU|SwiftShader|llvmpipe/i.test(r)&&!/Arc|Iris Xe/i.test(r);return t?`low`:/RTX|GTX|Radeon RX|Arc|Apple M/i.test(r)?`high`:i||n<=4?`low`:`medium`}var xu=class{constructor(e,t){this.canvas=e,this.quality=yu[t]||yu.medium,this.gl=new kc({canvas:e,antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:`high-performance`}),this.gl.autoClear=!1,this.gl.info.autoReset=!1,this.gl.setPixelRatio(1);let n=this.gl.getContext();this.hdr=!!(n.getExtension(`EXT_color_buffer_float`)||n.getExtension(`EXT_color_buffer_half_float`)),this.post=new uu(this.gl,{hdr:this.hdr,bloom:this.quality.bloom,fxaa:this.quality.fxaa,ao:this.quality.ao,aoSamples:this.quality.aoSamples}),this.post.lensOn=!!(this.quality.dof||this.quality.motion),this._vp=new Ut,this._lastPos=new G,this._lastQuat=new bt,this._lastMacro=-1,this.shadows=new vu(this.gl,this.quality),this.casters={terrain:[],trees:[]},this.clouds=null,this.treeRange=3e3,this.renderScale=1,this.dynamic=!0,this.targetFps=60,this.cssW=1,this.cssH=1,this.dpr=1,this.stats={fps:0,frameMs:0,drawCalls:0,triangles:0,renderScale:1,quality:this.quality.id},this._acc=0,this._frames=0,this._slow=0,this._fast=0,this._lastScaleChange=0,this._now=0,this._lastRender=0,this.resize()}resize(){let e=Math.max(1,this.canvas.clientWidth||window.innerWidth),t=Math.max(1,this.canvas.clientHeight||window.innerHeight);this.cssW=e,this.cssH=t,this.dpr=Math.min(window.devicePixelRatio||1,this.quality.maxDpr),this.gl.setSize(Math.round(e*this.dpr),Math.round(t*this.dpr),!1),this._applyScale()}_applyScale(){let e=Math.max(2,Math.round(this.cssW*this.dpr*this.renderScale)),t=Math.max(2,Math.round(this.cssH*this.dpr*this.renderScale));this.post.setSize(e,t),this.stats.renderScale=this.renderScale}setQuality(e){this.quality=yu[e]||this.quality,this.stats.quality=this.quality.id,this.post.bloomOn=this.quality.bloom,this.post.fxaaOn=this.quality.fxaa,this.post.aoOn=this.quality.ao,this.post.lensOn=!!(this.quality.dof||this.quality.motion),this.shadows.setQuality(this.quality),this.renderScale=1,this.resize()}tick(e){return this._now=e,this.targetFps>0&&this._lastRender&&e-this._lastRender<1e3/this.targetFps-1.5?!1:(this._lastRender=e,!0)}render(e,t,n){let r=performance.now();this.gl.info.reset(),Q.uMacro.value<.5&&this.shadows.update(e,t,Q.uSunDir.value,this.casters.terrain,this.casters.trees,this.treeRange),this.gl.setRenderTarget(this.post.rtScene),this.gl.setClearColor(0,1),this.gl.clear(!0,!0,!1);let i=t.layers;this.clouds&&this.clouds.volumetric?(i.set(0),this.gl.render(e,t),this.clouds.renderVolume(this.gl,t),i.set(2),this.gl.render(e,t)):(i.enable(2),this.gl.render(e,t)),i.set(0);let a=this._vp.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),o=Q.uMacro.value,s=2*Math.acos(Math.min(1,Math.abs(this._lastQuat.dot(t.quaternion)))),c=o!==this._lastMacro||s>.35||o<.5&&t.position.distanceTo(this._lastPos)>30;this.post.invVP.copy(a).invert(),c&&this.post.prevVP.copy(a),this.post.motionCut=c,this._lastMacro=o,this._lastPos.copy(t.position),this._lastQuat.copy(t.quaternion),this.post.w;let l=this.post.h;Q.uPixelAngle.value=2*Math.tan(t.fov*Math.PI/360)/l,this.post.render(n||{},t),this.post.prevVP.copy(a);let u=performance.now()-r;this.stats.frameMs=u,this.stats.drawCalls=this.gl.info.render.calls,this.stats.triangles=this.gl.info.render.triangles,this._frames++,this._now-this._acc>=500&&(this.stats.fps=this._frames*1e3/(this._now-this._acc),this._acc=this._now,this._frames=0,this._adapt())}_adapt(){if(!this.dynamic)return;let e=1e3/Math.max(30,this.targetFps||60),t=this.stats.fps;t<e*.82?(this._slow++,this._fast=0):t>e*.97?(this._fast++,this._slow=0):(this._slow=0,this._fast=0),this._slow>=2&&this.renderScale>.5?(this.renderScale=Math.max(.5,this.renderScale-.1),this._slow=0,this._applyScale()):this._fast>=6&&this.renderScale<1&&(this.renderScale=Math.min(1,this.renderScale+.05),this._fast=0,this._applyScale())}},Su=Math.PI/180;function Cu(e){return-23.44*Math.cos(2*Math.PI*(e+10)/365)}function wu(e,t,n){let r=(n===void 0?Uc:n)*Su,i=Cu(e)*Su,a=(t-12)*15*Su;return[-Math.cos(i)*Math.sin(a),Math.sin(r)*Math.sin(i)+Math.cos(r)*Math.cos(i)*Math.cos(a),-(Math.cos(r)*Math.sin(i)-Math.sin(r)*Math.cos(i)*Math.cos(a))]}function Tu(e,t,n){let r=(n===void 0?Uc:n)*Su,i=(-Cu(e)*.6+4)*Su,a=(t-12)*15*Su+Math.PI-(e-288)*.033;return[-Math.cos(i)*Math.sin(a),Math.sin(r)*Math.sin(i)+Math.cos(r)*Math.cos(i)*Math.cos(a),-(Math.cos(r)*Math.sin(i)-Math.sin(r)*Math.cos(i)*Math.cos(a))]}var Eu=[[5,`小寒`,`Minor Cold`,`Xiaohan`],[20,`大寒`,`Major Cold`,`Dahan`],[35,`立春`,`Start of Spring`,`Lichun`],[50,`雨水`,`Rain Water`,`Yushui`],[64,`惊蛰`,`Awakening of Insects`,`Jingzhe`],[79,`春分`,`Spring Equinox`,`Chunfen`],[95,`清明`,`Pure Brightness`,`Qingming`],[110,`谷雨`,`Grain Rain`,`Guyu`],[125,`立夏`,`Start of Summer`,`Lixia`],[141,`小满`,`Grain Buds`,`Xiaoman`],[157,`芒种`,`Grain in Ear`,`Mangzhong`],[172,`夏至`,`Summer Solstice`,`Xiazhi`],[188,`小暑`,`Minor Heat`,`Xiaoshu`],[203,`大暑`,`Major Heat`,`Dashu`],[219,`立秋`,`Start of Autumn`,`Liqiu`],[235,`处暑`,`End of Heat`,`Chushu`],[250,`白露`,`White Dew`,`Bailu`],[266,`秋分`,`Autumn Equinox`,`Qiufen`],[281,`寒露`,`Cold Dew`,`Hanlu`],[296,`霜降`,`Frost Descent`,`Shuangjiang`],[311,`立冬`,`Start of Winter`,`Lidong`],[326,`小雪`,`Minor Snow`,`Xiaoxue`],[341,`大雪`,`Major Snow`,`Daxue`],[356,`冬至`,`Winter Solstice`,`Dongzhi`]];function Du(e){let t=Eu.length-1;for(let n=0;n<Eu.length;n++)e>=Eu[n][0]&&(t=n);return e<Eu[0][0]&&(t=Eu.length-1),t}var Ou=[31,28,31,30,31,30,31,31,30,31,30,31],ku=[`January`,`February`,`March`,`April`,`May`,`June`,`July`,`August`,`September`,`October`,`November`,`December`];function Au(e){let t=Math.max(1,Math.min(365,Math.round(e))),n=0;for(;t>Ou[n];)t-=Ou[n],n++;return{month:n,day:t}}function ju(e,t,n){let r=(n-e)/(t-e);return r<0?r=0:r>1&&(r=1),r*r*(3-2*r)}var Mu=(e,t,n)=>e+(t-e)*n,Nu=[3.141593,2.094395,2.094395,2.094395,.785398,.785398,.785398,.785398,.785398],Pu=[];for(let e=0;e<96;e++){let t=1-2*(e+.5)/96,n=Math.sqrt(1-t*t),r=e*2.399963229728653,i=Math.cos(r)*n,a=Math.sin(r)*n;Pu.push([i,a,t,.282095,.488603*a,.488603*t,.488603*i,1.092548*i*a,1.092548*a*t,.315392*(3*t*t-1),1.092548*i*t,.546274*(i*i-a*a)])}function Fu(){let e=Q.uSkyAmb.value,t=Q.uFogColor.value,n=Q.uGroundAmb.value,r=Q.uSunColor.value,i=Q.uSunDir.value,a=new Float64Array(27);for(let o of Pu){let s,c,l;if(o[1]>0){let n=1-Math.sqrt(o[1]),a=(e.x*.6+t.x*.12)*.394,u=(e.y*.6+t.y*.12)*.394,d=(e.z*.6+t.z*.12)*.394,f=.02*Math.max(0,o[0]*i.x+o[1]*i.y+o[2]*i.z)**6;s=e.x*.303+(a-e.x*.303)*n+r.x*f,c=e.y*.303+(u-e.y*.303)*n+r.y*f,l=e.z*.303+(d-e.z*.303)*n+r.z*f}else s=n.x/3.141593,c=n.y/3.141593,l=n.z/3.141593;for(let e=0;e<9;e++){let t=o[3+e]*Nu[e]*(12.566372/96);a[e*3]+=s*t,a[e*3+1]+=c*t,a[e*3+2]+=l*t}}let o=Q.uSkySH.value;for(let e=0;e<9;e++)o[e].set(a[e*3],a[e*3+1],a[e*3+2])}function Iu(e,t){let n=wu(e,t),r=Tu(e,t);Q.uSunDir.value.set(n[0],n[1],n[2]),Q.uMoonDir.value.set(r[0],r[1],r[2]);let i=n[1],a=ju(-.06,.14,i),o=ju(0,.45,i),s=ju(-.03,.1,i);Q.uSunColor.value.set(1,Mu(.48,.955,o),Mu(.22,.89,o)).multiplyScalar(1.15*s),Q.uBounce.value.copy(Q.uSunColor.value).multiplyScalar(.04);let c=ju(-.02,.1,r[1])*(1-a);Q.uMoonColor.value.set(.5,.62,.95).multiplyScalar(.03*c);let l=ju(-.12,.02,i)*(1-ju(.02,.3,i)),u=(1-ju(.05,.35,i))*ju(-.1,.05,i),d=1-.5*u;Q.uSkyAmb.value.set(Mu(.018,.105,a)+.045*l,Mu(.025,.119,a)+.04*l,Mu(.042,.14,a)+.035*l).multiplyScalar(1-.25*u),Q.uGroundAmb.value.set(Mu(.003,.035,a),Mu(.004,.03,a),Mu(.006,.024,a));let f=1-ju(-.14,.04,i);Q.uNight.value=f,Q.uExposure.value=Mu(1,8,f)+2.8*u,Q.uFogColor.value.set((Mu(.012,.5,a)+.05*l)*d,(Mu(.016,.6,a)+.04*l)*d,Mu(.028,.74,a)*d),Q.uSkyHorizon.value.copy(Q.uFogColor.value);let p=Q.uSunColor.value,m=Q.uFogColor.value;Q.uFogSun.value.set(m.x*1.3+p.x*.13,m.y*1.24+p.y*.11,m.z*1.12+p.z*.07),Q.uFogAnti.value.set(m.x*.8,m.y*.84,m.z*.92);let h=.6*(1-.25*u);return Q.uHazeSun.value.copy(Q.uFogSun.value).multiplyScalar(h),Q.uHazeAnti.value.copy(Q.uFogAnti.value).multiplyScalar(h),Q.uSkyZenith.value.set((Mu(.004,.17,a)+.03*l)*d,Mu(.006,.34,a)*d,(Mu(.014,.68,a)-.1*l)*d),Fu(),{sun:n,moon:r,day:a,night:f}}function Lu(e,t,n){let r=Math.imul(e,374761393)+Math.imul(t,668265263)+Math.imul(n,0x55fdc781)|0;return r=Math.imul(r^r>>>13,0x4bf19f61),((r^r>>>16)>>>0)/4294967296}function Ru(e,t,n){let r=Math.floor(e),i=Math.floor(t),a=e-r,o=t-i;a=a*a*(3-2*a),o=o*o*(3-2*o);let s=Lu(r,i,n),c=Lu(r+1,i,n),l=Lu(r,i+1,n),u=Lu(r+1,i+1,n);return(s+(c-s)*a)*(1-o)+(l+(u-l)*a)*o}function zu(e,t,n,r){let i=.5,a=0;for(let o=0;o<r;o++)a+=i*Ru(e,t,n+o*17),e=e*2.03+11.7,t=t*2.03-5.3,i*=.5;return a}function Bu(e,t,n){let r=(n-e)/(t-e);return r<0?r=0:r>1&&(r=1),r*r*(3-2*r)}function Vu(e,t){let n=(Nc-1)/t+1,r=(Pc-1)/t+1,i=new Uint8Array(n*r*4),a=new Float32Array(n*r);for(let i=0;i<r;i++)for(let r=0;r<n;r++)a[i*n+r]=e[i*t*Nc+r*t]*Fc;let o=2*t;for(let e=0;e<r;e++)for(let t=0;t<n;t++){let s=e*n+t,c=t>=o?s-o:s,l=t<n-o?s+o:s,u=e>=o?s-o*n:s,d=e<r-o?s+o*n:s,f=(a[l]-a[c])/((l-c)*6),p=(a[d]-a[u])/((d-u)/n*6),m=Math.sqrt(f*f+1+p*p),h=s*4;i[h]=-f/m*127.5+127.5,i[h+1]=1/m*127.5+127.5,i[h+2]=-p/m*127.5+127.5;let g=1-((a[c]+a[l]+a[u]+a[d])*.25-a[s])*.045;g<.55?g=.55:g>1.12&&(g=1.12),i[h+3]=g*127.5}return{data:i,width:n,height:r}}function Hu(e,t,n,r){let i=[],a=[[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1],[0,-1],[1,-1]],o=new Int32Array(Math.max(t,n)+4),s=new Int32Array(Math.max(t,n)+4);for(let c=0;c<8;c++){let l=a[c][0],u=a[c][1],d=l!==0&&u!==0?r*Math.SQRT2:r,f=new Uint8Array(t*n),p=[];if(l!==0&&u===0)for(let e=0;e<n;e++)p.push(l>0?[t-1,e]:[0,e]);else if(l===0)for(let e=0;e<t;e++)p.push(u>0?[e,n-1]:[e,0]);else{for(let e=0;e<n;e++)p.push(l>0?[t-1,e]:[0,e]);for(let e=0;e<t;e++)p.push(u>0?[e,n-1]:[e,0])}for(let r of p){let i=0,a=r[0],c=r[1],p=0;for(;a>=0&&a<t&&c>=0&&c<n;){let n=c*t+a,r=e[n];for(;i>=2;){let t=o[i-2],n=(e[o[i-1]]-r)/((p-s[i-1])*d);if((e[t]-r)/((p-s[i-2])*d)>=n)i--;else break}let m=-1;i>=1&&(m=(e[o[i-1]]-r)/((p-s[i-1])*d));let h=m/Math.sqrt(1+m*m),g=Math.round((h+.25)/1.25*255);g<0?g=0:g>255&&(g=255),f[n]=g,o[i]=n,s[i]=p,i++,a-=l,c-=u,p++}}i.push(f)}return i}function Uu(e){let t=(Nc-1)/2+1,n=(Pc-1)/2+1,r=new Float32Array(t*n);for(let i=0;i<n;i++)for(let n=0;n<t;n++)r[i*t+n]=e[i*2*Nc+n*2]*Fc;return{nodes:r,w:t,h:n}}function Wu(e,t,n){let r=(Nc-1)/2+1,i=(Pc-1)/2+1,a=new Uint8Array(r*i*4),o=new Uint8Array(r*i),s=new Float32Array(r*i);for(let t=0;t<i;t++)for(let n=0;n<r;n++)s[t*r+n]=e[t*2*Nc+n*2]*Fc;for(let e=0;e<i;e++)for(let t=0;t<r;t++){let n=e*r+t,o=t>0?n-1:n,c=t<r-1?n+1:n,l=e>0?n-r:n,u=e<i-1?n+r:n,d=(s[c]-s[o])/((c-o)*12),f=(s[u]-s[l])/((u-l)/r*12),p=Math.sqrt(d*d+f*f),m=f*(1/Math.sqrt(p*p+1)),h=s[n]-(s[o]+s[c]+s[l]+s[u])*.25,g=X+t*12,_=Z+e*12,v=s[n],y=zu(g/420,_/420,3,4),b=zu(g/95,_/95,9,3),x=zu(g/260+7.3,_/260-2.1,21,3),S=zu(g/520,_/520,33,3),C=(1-Bu(.012,.04,p))*(1-Bu(1235,1290,v))*(.3+.7*Bu(.42,.6,x)),w=1-Bu(.03,.085,p);C=Math.max(C,.75*w*Bu(.58,.72,S)*(1-Bu(2500,2700,v)));let T=1-Bu(.5,.8,p),E=1-Bu(2350,2650,v),D=.6+.22*m+.5*(y-.5)+.2*(b-.5),O=T*E*Math.min(1,Math.max(0,D));O*=1-C;let k=Bu(.55,.85,p),A=Bu(1950,2250,v)*Bu(.5,2.2,h),j=Bu(2450,2700,v),M=Math.max(k,.85*A,.6*j*(1-w)),N=n*4;a[N]=Math.round(O*255),a[N+1]=Math.round(C*255),a[N+2]=Math.round(M*255)}return n.forEach((e,t)=>{let n=e.path;for(let e=0;e<n.length-1;e++){let s=n[e][0],c=n[e][2],l=n[e+1][0],u=n[e+1][2],d=Math.max(0,Math.floor((Math.min(s,l)-70-X)/12)),f=Math.min(r-1,Math.ceil((Math.max(s,l)+70-X)/12)),p=Math.max(0,Math.floor((Math.min(c,u)-70-Z)/12)),m=Math.min(i-1,Math.ceil((Math.max(c,u)+70-Z)/12)),h=l-s,g=u-c,_=h*h+g*g||1;for(let e=p;e<=m;e++)for(let n=d;n<=f;n++){let i=X+n*12,l=Z+e*12,u=((i-s)*h+(l-c)*g)/_;u=u<0?0:u>1?1:u;let d=Math.hypot(i-(s+h*u),l-(c+g*u));if(d>=70)continue;let f=e*r+n,p=1-d/70;p*255>a[f*4+3]&&(a[f*4+3]=Math.round(p*255),o[f]=t+1)}}}),{data:a,fallIdx:o,width:r,height:i}}function Gu(e){let t=e||256,n=new Uint8Array(t*t*4),r=e=>{let t=new Float32Array(1024);for(let n=0;n<32;n++)for(let r=0;r<32;r++)t[n*32+r]=Lu(r,n,e);return t},i=[r(101),r(202),r(303),r(404)];for(let e=0;e<t;e++)for(let r=0;r<t;r++)for(let a=0;a<4;a++){let o=i[a],s=r/t*32,c=e/t*32,l=Math.floor(s),u=Math.floor(c),d=s-l,f=c-u;d=d*d*(3-2*d),f=f*f*(3-2*f);let p=(l+1)%32,m=(u+1)%32,h=o[u*32+l],g=o[u*32+p],_=o[m*32+l],v=o[m*32+p];n[(e*t+r)*4+a]=Math.round(((h+(g-h)*d)*(1-f)+(_+(v-_)*d)*f)*255)}return{data:n,width:t,height:t}}var Ku=`
varying vec3 vWorld;
void main() {
  vWorld = position;
  gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0);
}
`,qu=`
varying vec3 vWorld;
uniform sampler2D uNormalTex;
uniform sampler2D uMatTex;
uniform sampler2D uFallTex;
uniform sampler2D uSimA;
uniform sampler2D uSimB;
uniform sampler2D uAccTex;
uniform sampler2D uNoiseTex;
uniform sampler2D uRockDetail;
uniform sampler2D uGroundDetail;
uniform vec4 uTankRect;
uniform vec4 uLanding;
uniform float uFallFlow[12];
uniform float uAutumn;
uniform vec4 uGust;
uniform float uGustK;
uniform float uAirTemp;
uniform vec3 uSkyZenith;
${Kl}
${Jl}
${Yl}

vec4 cliffTex(vec2 spX, vec2 spZ, vec2 w, vec2 scale) {
  return texture2D(uNoiseTex, spX / scale) * w.x + texture2D(uNoiseTex, spZ / scale) * w.y;
}

void main() {
  vec2 uv = (vWorld.xz - uTankRect.xy) * uTankRect.zw;
  vec4 nt = texture2D(uNormalTex, uv);
  vec3 N = normalize(nt.xyz * 2.0 - 1.0);
  float cavity = nt.a * 2.0;
  vec4 mt = texture2D(uMatTex, uv);
  vec4 sA = texture2D(uSimA, uv);
  vec4 sB = texture2D(uSimB, uv);
  float acc = texture2D(uAccTex, uv).r;
  float px = max(fwidth(vWorld.x), fwidth(vWorld.z));
  float slope = 1.0 - N.y;

  /* Band limits: no detail finer than a pixel. */
  float fine = 1.0 - smoothstep(1.2, 3.0, px);
  float mid = 1.0 - smoothstep(7.0, 17.0, px);
  float big = 1.0 - smoothstep(45.0, 110.0, px);
  vec4 nA = texture2D(uNoiseTex, vWorld.xz / 5760.0);
  vec4 nB = texture2D(uNoiseTex, vWorld.xz / 896.0);
  vec4 nC = texture2D(uNoiseTex, vWorld.xz / 160.0);

  /* Weathered granite, albedo 0.20 - 0.36. */
  vec3 rock = mix(vec3(0.165, 0.158, 0.148), vec3(0.285, 0.272, 0.252), nA.r * 0.55 + nB.g * 0.45);
  rock *= 1.0 + (nC.b - 0.5) * 0.2 * fine;
  float cliff = smoothstep(0.3, 0.58, slope);
  vec2 cw = abs(N.xz);
  cw = cw * cw;
  cw /= max(cw.x + cw.y, 1e-5);
  vec2 spX = vec2(vWorld.z, vWorld.y);
  vec2 spZ = vec2(vWorld.x, vWorld.y);
  float streak = cliffTex(spX, spZ, cw, vec2(300.0, 12000.0)).b;
  float streak2 = cliffTex(spX, spZ, cw, vec2(900.0, 30000.0)).g;
  float joints = abs(cliffTex(spX, spZ, cw, vec2(1600.0, 5200.0)).r - 0.5) * 2.0;
  float joints2 = abs(cliffTex(spX, spZ, cw, vec2(520.0, 1900.0)).a - 0.5) * 2.0;
  float crack = (1.0 - smoothstep(0.0, 0.06, joints)) + 0.6 * (1.0 - smoothstep(0.0, 0.05, joints2));
  float stain = smoothstep(0.6, 0.78, streak) * 0.75 + smoothstep(0.5, 0.8, streak2) * 0.5;
  float structure = cliff * (1.0 - smoothstep(1.0, 4.0, px));
  float patchA = cliffTex(spX, spZ, cw, vec2(430.0, 310.0)).g;
  float patchB = cliffTex(spX, spZ, cw, vec2(150.0, 96.0)).a;
  float gap = smoothstep(0.42, 0.62, patchA) * smoothstep(0.3, 0.7, nC.g);
  vec4 nD = texture2D(uNoiseTex, vWorld.xz / 23.0);
  float grain = 1.0 - smoothstep(0.35, 0.9, px);
  rock *= 1.0 - structure * min(0.7, 0.5 * stain + 0.3 * crack * gap);
  rock *= 1.0 + structure * (0.26 * (patchA - 0.5) + 0.18 * (patchB - 0.5));
  rock *= 1.0 + (nD.r - 0.5) * 0.18 * grain;
  float relief = structure * (streak * 0.9 + streak2 * 1.4 - crack * gap * 1.0 + (patchB - 0.5) * 1.4 + (patchA - 0.5) * 4.5) + fine * (nC.r - 0.5) * 0.5 + grain * (nD.g - 0.5) * 0.3 + mid * (nB.a - 0.5) * 1.6 * (1.0 - cliff);
  float nearE = (1.0 - smoothstep(1.0, 2.6, px)) * (1.0 - uMacro);
  float nearF = (1.0 - smoothstep(0.18, 0.5, px)) * (1.0 - uMacro);
  vec4 nE = texture2D(uNoiseTex, vec2(vWorld.x * 0.8 + vWorld.z * 0.6, vWorld.z * 0.8 - vWorld.x * 0.6) / 96.0);
  vec4 nF = texture2D(uNoiseTex, vWorld.xz / 14.0);
  relief += nearE * (nE.g - 0.5) * 0.34 + nearF * (nF.r - 0.5) * 0.045;
  N = bumpNormal(N, vWorld, relief, 1.0);

  /* Vegetation. */
  float forest = mt.r;
  float meadow = mt.g;
  float rockM = mt.b;
  float rockW = clamp(rockM + smoothstep(0.52, 0.78, slope), 0.0, 1.0);
  float autumn = clamp(uAutumn, 0.0, 1.0);
  float winter = clamp(uAutumn - 1.0, 0.0, 1.0);
  float crown = texture2D(uNoiseTex, vWorld.xz / 192.0).a;
  float crownVis = 1.0 - smoothstep(1.5, 5.0, px);
  vec3 conifer = vec3(0.022, 0.038, 0.022) * (0.7 + 0.55 * crown * crownVis + 0.35 * (1.0 - crownVis) * nB.r);
  vec3 grass = mix(vec3(0.085, 0.115, 0.045), vec3(0.27, 0.215, 0.10), autumn);
  grass = mix(grass, vec3(0.19, 0.165, 0.11), winter);
  grass *= 0.88 + 0.24 * nB.b * mid + 0.2 * (nC.g - 0.5) * fine;
  vec3 alpine = mix(vec3(0.13, 0.14, 0.085), vec3(0.175, 0.145, 0.095), autumn);
  vec3 litter = vec3(0.085, 0.066, 0.046);
  vec3 veg = mix(litter, conifer, smoothstep(0.06, 0.42, forest));
  veg = mix(veg, grass, meadow * (1.0 - forest));
  veg = mix(veg, alpine, smoothstep(0.25, 0.6, rockM) * (1.0 - cliff));
  /* Dry stream beds: pale gravel where a channel runs. The bed is wider than the water and broken
     into bars, so the stream sits inside it rather than beside it. */
  vec2 bx = vec2(1.0 / 1024.0, 1.0 / 640.0) * mix(0.9, 2.2, smoothstep(0.93, 0.985, normalize(nt.xyz * 2.0 - 1.0).y));
  float accW = max(acc, max(max(texture2D(uAccTex, uv + bx).r, texture2D(uAccTex, uv - bx).r), max(texture2D(uAccTex, uv + vec2(bx.x, -bx.y)).r, texture2D(uAccTex, uv + vec2(-bx.x, bx.y)).r)));
  float bed = smoothstep(0.5, 0.68, accW + (nB.a - 0.5) * 0.14 + (nC.r - 0.5) * 0.1) * (1.0 - uMacro);
  bed *= 1.0 - 0.5 * smoothstep(0.55, 0.8, nE.g);
  vec3 gravel = mix(vec3(0.19, 0.175, 0.15), vec3(0.27, 0.25, 0.21), smoothstep(0.35, 0.75, nC.g)) * (0.82 + 0.36 * nD.r);
  veg = mix(veg, gravel, bed * 0.75 * (1.0 - forest));
  if (nearE > 0.001) {
    float tuft = smoothstep(0.3, 0.75, nE.r * 0.4 + nF.g * 0.3 + nC.g * 0.3);
    vec3 ground = mix(grass * 0.72, grass * 1.22, tuft);
    ground = mix(ground, litter * (0.55 + 0.9 * nE.b), forest * 0.85);
    veg = mix(veg, ground, nearE * (1.0 - rockW));
    rock *= 1.0 + nearE * (nE.r - 0.5) * 0.55 + nearF * (nF.b - 0.5) * 0.35;
  }
  vec3 albedo = mix(veg, rock, rockW);
#ifdef DETAIL
  {
    // Baked detail: gradient (RG), height (B), cavity (A). Rock is triplanar at two scales, ground top-down.
    vec3 an = abs(normalize(nt.xyz * 2.0 - 1.0));
    vec3 tw = an * an;
    tw /= tw.x + tw.y + tw.z;
    vec4 ra = texture2D(uRockDetail, vWorld.zy / 26.0) * tw.x + texture2D(uRockDetail, vWorld.xz / 26.0) * tw.y + texture2D(uRockDetail, vWorld.xy / 26.0) * tw.z;
    vec4 rb = texture2D(uRockDetail, vWorld.zy / 170.0 + 0.31) * tw.x + texture2D(uRockDetail, vWorld.xz / 170.0 + 0.31) * tw.y + texture2D(uRockDetail, vWorld.xy / 170.0 + 0.31) * tw.z;
    vec2 rg = (ra.xy * 2.0 - 1.0) + (rb.xy * 2.0 - 1.0) * 0.9;
    vec3 rpert = vec3(0.0, rg.y, rg.x) * tw.x + vec3(rg.x, 0.0, rg.y) * tw.y + vec3(rg.x, rg.y, 0.0) * tw.z;
    float rh = ra.z * 0.6 + rb.z * 0.4;
    vec4 ga = texture2D(uGroundDetail, vWorld.xz / 8.0);
    vec4 gb = texture2D(uGroundDetail, vWorld.xz / 61.0 + 0.5);
    vec2 gg = (ga.xy * 2.0 - 1.0) + (gb.xy * 2.0 - 1.0) * 0.7;
    float gh = ga.z * 0.6 + gb.z * 0.4;
    float nearK = 1.0 - smoothstep(0.35, 1.6, px);
    N = normalize(N + rpert * rockW * 1.15 + vec3(gg.x, 0.0, gg.y) * (1.0 - rockW) * 0.55 * nearK);
    albedo *= mix(1.0, (0.58 + 0.84 * rh) * (0.72 + 0.56 * ra.w), rockW);
    albedo *= mix(1.0, 0.8 + 0.4 * gh, (1.0 - rockW) * (0.45 + 0.55 * nearK));
    cavity *= mix(1.0, 0.55 + 0.9 * ra.w, rockW);
  }
#endif

  /* A gust stroke: grass and dust flatten into a bright band along it. */
  if (uGustK > 0.001) {
    vec2 ga = uGust.xy - vWorld.xz;
    vec2 gd = uGust.zw - uGust.xy;
    float gt = clamp(dot(-ga, gd) / max(dot(gd, gd), 1.0), 0.0, 1.0);
    float gk = (1.0 - smoothstep(60.0, 420.0, length(ga + gd * gt))) * uGustK;
    albedo = mix(albedo, albedo * 1.55 + 0.03, gk * 0.6);
  }

  /* Snow: plateaus and gentle ground, never the cliffs, half hidden by canopy. */
  float snow = sB.r * (1.0 - 0.55 * forest) * (1.0 - 0.8 * cliff);
  albedo = mix(albedo, vec3(0.86, 0.88, 0.92), snow);

  /* Wet ground and the dark band behind a running waterfall. */
  float wet = sA.b * (1.0 - snow);
  float fi = texture2D(uFallTex, uv).r * 255.0;
  float band = 0.0;
  if (fi > 0.5) band = mt.a * smoothstep(0.02, 0.45, uFallFlow[int(fi + 0.5) - 1]);
  albedo *= mix(1.0, 0.5, max(wet * 0.85, band));

  /* Rain on the ground: water stands in the hollows of flat ground, drops
     ring the surface, and each impact throws up a fleck of spray. Snow does
     none of this: the same field is read as snowfall when the air is cold. */
  float rainK = sB.g * smoothstep(0.0, 1.5, uAirTemp - 0.0065 * (vWorld.y - 1200.0)) * (1.0 - uMacro);
  float pud = 0.0;
  float splash = 0.0;
  float flatK = smoothstep(0.93, 0.985, normalize(nt.xyz * 2.0 - 1.0).y) * (1.0 - snow);
  if (flatK > 0.001 && wet > 0.02 && px < 14.0) {
    float hollow = nE.g * 0.55 + nC.r * 0.45;
    pud = smoothstep(0.0, 0.04, 0.06 + 0.3 * wet - hollow) * flatK * (1.0 - smoothstep(3.0, 14.0, px));
    N = normalize(mix(N, vec3(0.0, 1.0, 0.0), pud));
    if (rainK > 0.01 && px < 0.6) {
      vec2 g = vWorld.xz / 1.7;
      vec2 id = floor(g);
      vec2 f = fract(g) - 0.5;
      float h = hash12(id);
      float ph = fract(uTime * (1.2 + 0.8 * h) + h * 9.0);
      float d = length(f);
      float ring = smoothstep(0.07, 0.0, abs(d - ph * 0.46)) * (1.0 - ph) * rainK * (1.0 - smoothstep(0.12, 0.6, px));
      N = normalize(N + vec3(f.x, 0.0, f.y) / max(d, 1e-3) * ring * 0.5);
      vec2 g2 = vWorld.xz / 0.9 + 0.37;
      vec2 id2 = floor(g2);
      float h2 = hash12(id2 + 19.7);
      float ph2 = fract(uTime * (2.0 + 1.5 * h2) + h2 * 5.0);
      vec2 f2 = fract(g2) - 0.5 - (vec2(hash12(id2 + 3.1), hash12(id2 + 7.7)) - 0.5) * 0.6;
      splash = (1.0 - smoothstep(0.03, 0.1, length(f2))) * (1.0 - ph2) * (1.0 - ph2) * step(h2, rainK) * (1.0 - smoothstep(0.05, 0.22, px));
    }
    albedo = mix(albedo, albedo * 0.42 + vec3(0.004, 0.005, 0.006), pud * 0.85);
  }

  /* Running water. In the exhibit view it reads as a bright line (cool white
     for the player's own rain); inside the tank it is a wet sheen. */
  vec2 tx = vec2(1.0 / 1024.0, 1.0 / 640.0) * mix(0.85, 1.5, sA.g);
  float dmax = max(sA.a, max(max(texture2D(uSimA, uv + tx).a, texture2D(uSimA, uv - tx).a), max(texture2D(uSimA, uv + vec2(tx.x, -tx.y)).a, texture2D(uSimA, uv + vec2(-tx.x, tx.y)).a)));
  float chan = mix(sA.a, dmax, uMacro);
  float line = smoothstep(0.035, 0.12, chan) * (1.0 - snow) * (1.0 - bed * (1.0 - uMacro));
  float film = smoothstep(0.02, 0.1, sA.r) * (1.0 - snow);
  // From outside the tank the water is a bright line; inside it is the dark wet thread the ribbon runs on.
  vec3 lineCol = mix(mix(vec3(0.20, 0.235, 0.26), vec3(0.075, 0.08, 0.082), 1.0 - uMacro), vec3(0.72, 0.82, 0.96), smoothstep(0.12, 0.5, sA.g));
  // Inside the tank the sheen is for the river beds; on a cliff it only speckles behind the falling water.
  float lineK = line * mix(0.5 * (1.0 - 0.7 * cliff), 0.95, uMacro);
  albedo = mix(albedo, albedo * 0.72 + vec3(0.012, 0.014, 0.018), film * 0.7);
  albedo = mix(albedo, lineCol, lineK);

  /* Lighting. */
  float sh = sunShadow(vWorld, uv, normalize(nt.xyz * 2.0 - 1.0));
  float cs = cloudShadow(vWorld);
  float ndl = max(dot(N, uSunDir), 0.0);
  vec3 direct = uSunColor * ndl * sh * cs;
  float msh = moonShadow(vWorld, uv);
  vec3 moon = uMoonColor * max(dot(N, uMoonDir), 0.0) * msh * (1.0 - 0.6 * cs);
  vec3 amb = ambientLight(N) * mix(1.0, cavity, 0.8);
  vec3 col = albedo * (direct + amb + moon);

  /* Specular: wet rock, water films. */
  vec3 V = normalize(cameraPosition - vWorld);
  float gloss = max(max(wet * 0.3, film * 0.22), max(line * 0.8, band * 0.08)) * (1.0 - snow);
  vec3 Hh = normalize(V + uSunDir);
  col += uSunColor * sh * cs * pow(max(dot(N, Hh), 0.0), 48.0) * gloss * 1.1;
  float fres = pow(1.0 - max(dot(N, V), 0.0), 4.0);
  col += uSkyAmb * fres * gloss * 0.5;
  /* Standing water is a mirror: a tight sun glint and the sky at grazing angles. */
  if (pud > 0.001) {
    col += uSunColor * sh * cs * pow(max(dot(N, Hh), 0.0), 500.0) * pud * 2.5;
    vec3 R = reflect(-V, N);
    float sa = max(dot(normalize(R.xz + vec2(1e-4)), normalize(uSunDir.xz + vec2(1e-4))), 0.0);
    vec3 skyRefl = mix(mix(uFogAnti, uFogSun, sa * sa), uSkyZenith, pow(clamp(R.y, 0.0, 1.0), 0.6));
    col = mix(col, skyRefl * 0.85, pud * (0.03 + 0.97 * pow(1.0 - max(dot(N, V), 0.0), 5.0)));
  }
  col += vec3(0.5, 0.55, 0.6) * splash * (uSunColor * sh * cs * 0.5 + ambientLight(vec3(0.0, 1.0, 0.0)) * 1.3) * 0.6;

  /* Ground fog (the fog tool and night drainage). */
  float fog = sB.b;
  vec3 fogCol = (uSunColor * (0.25 + 0.45 * sh) + uSkyAmb * 1.4 + uMoonColor * 0.6) * 0.72;
  col = mix(col, fogCol, fog * 0.86);

  /* Where a held cloud will drop its rain. */
  float dl = length(vWorld.xz - uLanding.xy);
  float ring = (1.0 - smoothstep(0.0, uLanding.z * 0.05, abs(dl - uLanding.z))) * uLanding.w;
  col += vec3(1.0, 0.93, 0.8) * ring * 0.24;

  col += albedo * uHallFill * uMacro;
  if (uMacro < 0.5) col = aerial(col, vWorld);
  gl_FragColor = vec4(col * uExposure, 1.0);
}
`,Ju=64,Yu=[1,2,4,8,16,32],Xu=Ju*6,Zu=class{constructor(e,t){this.quality=t,this.group=new vn,this.micro=!1;let n=Vu(e.height,t.normalDiv);Q.uNormalTex.value=pu(n.data,n.width,n.height);let r=e.meta.waterfalls.list.filter(e=>e.path),i=Wu(e.height,e.acc,r);Q.uMatTex.value=pu(i.data,i.width,i.height),Q.uFallTex.value=pu(i.fallIdx,i.width,i.height,ee,f),this.matData=i;let a=new Uint8Array(Vc*640),o=Math.log10(84e7/144);for(let t=0;t<a.length;t++){let n=Math.log10(Math.max(e.acc[t],144)/144)/o;a[t]=Math.max(0,Math.min(255,Math.round(n*255)))}Q.uAccTex.value=pu(a,Vc,640,ee),Q.uSimA.value=pu(new Uint8Array(Vc*640*4),Vc,640),Q.uSimB.value=pu(new Uint8Array((Vc>>1)*320*4),Vc>>1,320);let s=Gu(256),c=pu(s.data,s.width,s.height);c.wrapS=l,c.wrapT=l,Q.uNoiseTex.value=c;let u=Uu(e.height),d=Hu(u.nodes,u.w,u.h,12),p=new Uint8Array(u.w*u.h*4),m=new Uint8Array(u.w*u.h*4);for(let e=0;e<u.w*u.h;e++)for(let t=0;t<4;t++)p[e*4+t]=d[t][e],m[e*4+t]=d[t+4][e];Q.uHorizon0.value=pu(p,u.w,u.h),Q.uHorizon1.value=pu(m,u.w,u.h),this.material=new xi({vertexShader:Ku,fragmentShader:qu,side:2,uniforms:Object.assign({uNormalTex:Q.uNormalTex,uMatTex:Q.uMatTex,uFallTex:Q.uFallTex,uSimA:Q.uSimA,uSimB:Q.uSimB,uAccTex:Q.uAccTex,uNoiseTex:Q.uNoiseTex,uTankRect:Q.uTankRect,uLanding:Q.uLanding,uRockDetail:Q.uRockDetail,uGroundDetail:Q.uGroundDetail,uFallFlow:Q.uFallFlow,uAutumn:Q.uAutumn,uGust:Q.uGust,uGustK:Q.uGustK,uSkyZenith:Q.uSkyZenith},fu()),defines:t.detail?{DETAIL:1}:{}}),this.heightQ=e.height,this.macroMesh=new Wr(this._buildMacro(t.macroStep),this.material),this.macroMesh.frustumCulled=!1,this.group.add(this.macroMesh),this.nx=(Nc-1)/Ju,this.nz=(Pc-1)/Ju,this.chunks=[];for(let t=0;t<this.nz;t++)for(let n=0;n<this.nx;n++){let r=n*Ju,i=t*Ju,a=1/0,o=-1/0;for(let t=i;t<=i+Ju;t+=8)for(let n=r;n<=r+Ju;n+=8){let r=e.height[t*Nc+n]*Fc;r<a&&(a=r),r>o&&(o=r)}this.chunks.push({cx:n,cz:t,i0:r,j0:i,lo:a,hi:o,lod:-1,mesh:null,center:new G(X+(n+.5)*Xu,(a+o)/2,Z+(t+.5)*Xu),radius:Math.sqrt(2*(Xu/2)**2+((o-a)/2)**2)})}this.indexCache=new Map,this.geoCache=new Map,this.geoOrder=[],this.chunkGroup=new vn,this.chunkGroup.visible=!1,this.group.add(this.chunkGroup)}_buildMacro(e){let t=(Nc-1)/e+1,n=(Pc-1)/e+1,r=new Float32Array(t*n*3),i=0;for(let a=0;a<n;a++)for(let n=0;n<t;n++)r[i++]=X+n*e*6,r[i++]=this.heightQ[a*e*Nc+n*e]*Fc,r[i++]=Z+a*e*6;let a=new Uint32Array((t-1)*(n-1)*6),o=0;for(let e=0;e<n-1;e++)for(let n=0;n<t-1;n++){let r=e*t+n,i=r+1,s=r+t,c=s+1;a[o++]=r,a[o++]=s,a[o++]=i,a[o++]=i,a[o++]=s,a[o++]=c}let s=new br;return s.setAttribute(`position`,new or(r,3)),s.setIndex(new or(a,1)),s.computeBoundingSphere(),s}_indexFor(e){if(this.indexCache.has(e))return this.indexCache.get(e);let t=Ju/Yu[e],n=t+1,r=new Uint16Array(t*t*6+4*t*6),i=0;for(let e=0;e<t;e++)for(let a=0;a<t;a++){let t=e*n+a,o=t+1,s=t+n,c=s+1;r[i++]=t,r[i++]=s,r[i++]=o,r[i++]=o,r[i++]=s,r[i++]=c}let a=n*n,o=e=>{for(let o=0;o<t;o++){let s=e===0?o:e===1?t*n+o:e===2?o*n:o*n+t,c=e===0?o+1:e===1?t*n+o+1:e===2?(o+1)*n:(o+1)*n+t,l=a+e*n+o,u=l+1;r[i++]=s,r[i++]=l,r[i++]=c,r[i++]=c,r[i++]=l,r[i++]=u}};o(0),o(1),o(2),o(3);let s=new or(r,1);return this.indexCache.set(e,s),s}_geometryFor(e,t){let n=(e.cz*this.nx+e.cx)*8+t,r=this.geoCache.get(n);if(r)return r;let i=Yu[t],a=Ju/i,o=a+1,s=new Float32Array((o*o+4*o)*3),c=i*6*1.2+6,l=0,u=(t,n,r)=>{s[l++]=X+(e.i0+t*i)*6,s[l++]=this.heightQ[(e.j0+n*i)*Nc+e.i0+t*i]*Fc+r,s[l++]=Z+(e.j0+n*i)*6};for(let e=0;e<=a;e++)for(let t=0;t<=a;t++)u(t,e,0);for(let e=0;e<=a;e++)u(e,0,-c);for(let e=0;e<=a;e++)u(e,a,-c);for(let e=0;e<=a;e++)u(0,e,-c);for(let e=0;e<=a;e++)u(a,e,-c);if(r=new br,r.setAttribute(`position`,new or(s,3)),r.setIndex(this._indexFor(t)),r.boundingSphere=new fr(e.center.clone(),e.radius+c),this.geoCache.set(n,r),this.geoOrder.push(n),this.geoOrder.length>900){let e=this.geoOrder.shift(),t=this.geoCache.get(e);if(t){for(let e of this.chunks)e.mesh&&e.mesh.geometry===t&&(e.lod=-1);t.dispose()}this.geoCache.delete(e)}return r}setQuality(e){this.quality=e,!!this.material.defines.DETAIL!=!!e.detail&&(this.material.defines=e.detail?{DETAIL:1}:{},this.material.needsUpdate=!0);let t=this.macroMesh.geometry;this.macroMesh.geometry=this._buildMacro(e.macroStep),t.dispose()}casters(){return this.chunkGroup.children}setMicro(e){this.micro=e,this.macroMesh.visible=!e,this.chunkGroup.visible=e}update(e){if(!this.micro)return;let t=Q.uPixelAngle.value*this.quality.lodPx/6,n=e.position;for(let e of this.chunks){let r=Math.max(Math.abs(n.x-e.center.x)-Xu/2,0),i=Math.max(Math.abs(n.z-e.center.z)-Xu/2,0),a=Math.max(n.y-e.hi,e.lo-n.y,0),o=Math.sqrt(r*r+a*a+i*i),s=Math.round(Math.log2(Math.max(1,o*t)));s<0?s=0:s>Yu.length-1&&(s=Yu.length-1),s!==e.lod&&(e.lod=s,e.mesh?e.mesh.geometry=this._geometryFor(e,s):(e.mesh=new Wr(this._geometryFor(e,s),this.material),e.mesh.matrixAutoUpdate=!1,e.mesh.layers.enable(1),this.chunkGroup.add(e.mesh)))}}setSimTextures(e,t){e&&(Q.uSimA.value.image.data.set(e),Q.uSimA.value.needsUpdate=!0),t&&(Q.uSimB.value.image.data.set(t),Q.uSimB.value.needsUpdate=!0)}forestAt(e,t){let n=this.matData.width,r=this.matData.height,i=Math.max(0,Math.min(n-1,Math.round((e-X)/12))),a=Math.max(0,Math.min(r-1,Math.round((t-Z)/12)));return this.matData.data[(a*n+i)*4]/255}materialAt(e,t){let n=this.matData.width,r=this.matData.height,i=Math.max(0,Math.min(n-1,Math.round((e-X)/12))),a=(Math.max(0,Math.min(r-1,Math.round((t-Z)/12)))*n+i)*4,o=this.matData.data;return{forest:o[a]/255,meadow:o[a+1]/255,rock:o[a+2]/255}}},Qu=`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`,$u=`
precision highp float;
varying vec2 vUv;
uniform float uKind;
uniform float uTexel;

float hash12(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float hashP(vec2 i, float per) { return hash12(mod(i, per) + 0.5); }
float vnoiseP(vec2 p, float per) {
  vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hashP(i, per), hashP(i + vec2(1.0, 0.0), per), f.x), mix(hashP(i + vec2(0.0, 1.0), per), hashP(i + vec2(1.0, 1.0), per), f.x), f.y);
}
float fbmP(vec2 p, float per, int oct) {
  float a = 0.5; float s = 0.0;
  for (int i = 0; i < 8; i++) {
    if (i >= oct) break;
    s += a * vnoiseP(p, per); p *= 2.0; per *= 2.0; a *= 0.5;
  }
  return s;
}
vec2 worleyP(vec2 p, float per) {
  vec2 i = floor(p); vec2 f = fract(p);
  float f1 = 9.0; float f2 = 9.0;
  for (int y = -1; y <= 1; y++) {
    for (int x = -1; x <= 1; x++) {
      vec2 g = vec2(float(x), float(y));
      vec2 c = mod(i + g, per) + 0.5;
      vec2 o = vec2(hash12(c + 0.13), hash12(c + 7.31));
      vec2 r = g + o - f;
      float d = dot(r, r);
      if (d < f1) { f2 = f1; f1 = d; } else if (d < f2) { f2 = d; }
    }
  }
  return sqrt(vec2(f1, f2));
}
float height(vec2 uv) {
  // One return: an early return in the branch leaves the result 'potentially uninitialized' (fxc X4000).
  float h;
  if (uKind < 0.5) {
    // Fractured granite: warped blocks, ridged veins, grain.
    vec2 warp = 0.16 * vec2(fbmP(uv * 8.0, 8.0, 3), fbmP(uv * 8.0 + 4.7, 8.0, 3));
    vec2 w = worleyP(uv * 5.0 + warp, 5.0);
    float crack = smoothstep(0.0, 0.085, w.y - w.x);
    float blocks = 1.0 - w.x * 0.55;
    float ridge = 1.0 - abs(2.0 * fbmP(uv * 12.0 + 2.3, 12.0, 5) - 1.0);
    float grain = fbmP(uv * 64.0, 64.0, 3);
    h = (blocks * 0.5 + ridge * 0.22 + grain * 0.14) * mix(0.3, 1.0, crack) + 0.12 * fbmP(uv * 3.0, 3.0, 4);
  }
  // Ground: clumps of grass and litter over broad patches.
  vec2 w = worleyP(uv * 22.0, 22.0);
  float tuft = 1.0 - smoothstep(0.0, 0.75, w.x);
  float fine = fbmP(uv * 48.0, 48.0, 4);
  float broad = fbmP(uv * 4.0, 4.0, 4);
  h = tuft * 0.45 + fine * 0.3 + broad * 0.25;
  return h;
}
void main() {
  float e = uTexel;
  float h0 = height(vUv);
  float hx = height(vUv + vec2(e, 0.0));
  float hy = height(vUv + vec2(0.0, e));
  float k = uKind < 0.5 ? 0.16 : 0.1;
  vec2 n = clamp(vec2(h0 - hx, h0 - hy) / e * k, -1.0, 1.0);
  float wd = 6.0 * e;
  float hb = 0.25 * (height(vUv + vec2(wd, 0.0)) + height(vUv - vec2(wd, 0.0)) + height(vUv + vec2(0.0, wd)) + height(vUv - vec2(0.0, wd)));
  float cav = clamp(0.5 + (h0 - hb) * 3.5, 0.0, 1.0);
  gl_FragColor = vec4(n * 0.5 + 0.5, clamp(h0, 0.0, 1.0), cav);
}
`;function ed(e,t=1024){let n=new br;n.setAttribute(`position`,new or(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),n.setAttribute(`uv`,new or(new Float32Array([0,0,2,0,0,2]),2));let r=new Wr(n,null);r.frustumCulled=!1;let i=new Dn;i.add(r);let a=new $i(-1,1,1,-1,0,1),o=new xi({vertexShader:Qu,fragmentShader:$u,depthTest:!1,depthWrite:!1,uniforms:{uKind:{value:0},uTexel:{value:1/t}}}),s={};for(let[n,c]of[[`rock`,0],[`ground`,1]]){let u=new Bt(t,t,{type:v,format:N,depthBuffer:!1,stencilBuffer:!1,minFilter:_,magFilter:h,generateMipmaps:!0,wrapS:l,wrapT:l});u.texture.anisotropy=Math.min(8,e.capabilities.getMaxAnisotropy()),o.uniforms.uKind.value=c,r.material=o,e.setRenderTarget(u),e.render(i,a),s[n]=u.texture}return e.setRenderTarget(null),o.dispose(),n.dispose(),s}var td=`
uniform float uMacro;
uniform float uFlat;
uniform float uPlinthY;
uniform float uRingR;
varying vec3 vWorld;
varying vec3 vTrue;
void main() {
  vTrue = position;
  float r = length(position.xz);
  float fadeIn = smoothstep(uRingR, uRingR * 1.6, r);
  float yFlat = uPlinthY + max(position.y - 447.0, 0.0) * uFlat * fadeIn;
  vec3 p = vec3(position.x, mix(position.y, yFlat, uMacro), position.z);
  vWorld = p;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}
`,nd=`
varying vec3 vWorld;
varying vec3 vTrue;
uniform sampler2D uFarNormalTex;
uniform sampler2D uFarH0;
uniform sampler2D uFarH1;
uniform vec4 uFarRect;
uniform vec3 uHallColor;
uniform vec3 uPlinthCol;
uniform vec3 uHazeCol;
uniform float uFlat;
uniform float uRingR;
uniform sampler2D uNoiseTex;
uniform float uSnowLine;
uniform float uSnowAmt;
uniform float uAutumn;
${Kl}
${Jl}

float farHorizon(vec2 uv, float az) {
  float a = mod(az, 8.0);
  float i0 = floor(a);
  float t = a - i0;
  float i1 = mod(i0 + 1.0, 8.0);
  vec4 h0 = texture2D(uFarH0, uv);
  vec4 h1 = texture2D(uFarH1, uv);
  float s0 = i0 < 4.0 ? dot(h0, vec4(equal(vec4(i0), vec4(0.0, 1.0, 2.0, 3.0)))) : dot(h1, vec4(equal(vec4(i0 - 4.0), vec4(0.0, 1.0, 2.0, 3.0))));
  float s1 = i1 < 4.0 ? dot(h0, vec4(equal(vec4(i1), vec4(0.0, 1.0, 2.0, 3.0)))) : dot(h1, vec4(equal(vec4(i1 - 4.0), vec4(0.0, 1.0, 2.0, 3.0))));
  return mix(s0, s1, t) * 1.25 - 0.25;
}

void main() {
  vec2 uv = (vTrue.xz - uFarRect.xy) * uFarRect.zw;
  vec3 N = normalize(texture2D(uFarNormalTex, uv).xyz * 2.0 - 1.0);
  float slope = 1.0 - N.y;
  float elev = vTrue.y;
  float px = max(fwidth(vTrue.x), fwidth(vTrue.z));
  float lod = smoothstep(25.0, 140.0, px);
  float n1 = mix(texture2D(uNoiseTex, vTrue.xz / 5760.0).r, 0.5, lod);
  float n2 = mix(texture2D(uNoiseTex, vTrue.xz / 896.0).g, 0.5, lod);

  vec3 rock = mix(vec3(0.205, 0.20, 0.19), vec3(0.31, 0.30, 0.285), n1);
  float tree = (1.0 - smoothstep(0.5, 0.8, slope)) * (1.0 - smoothstep(2300.0, 2600.0, elev)) * smoothstep(0.25, 0.6, n2 + 0.25);
  vec3 conifer = vec3(0.027, 0.042, 0.026);
  vec3 alpine = mix(vec3(0.13, 0.14, 0.085), vec3(0.175, 0.145, 0.095), clamp(uAutumn, 0.0, 1.0));
  vec3 veg = mix(alpine, conifer, tree);
  float rockW = clamp(smoothstep(0.5, 0.8, slope) + smoothstep(2350.0, 2700.0, elev) * 0.7, 0.0, 1.0);
  vec3 albedo = mix(veg, rock, rockW);
  float snow = smoothstep(uSnowLine, uSnowLine + 450.0, elev) * uSnowAmt * (1.0 - smoothstep(0.45, 0.8, slope)) * (1.0 - 0.5 * tree);
  albedo = mix(albedo, vec3(0.86, 0.88, 0.92), snow);

  /* Inside the tank: the real world. */
  float az = atan(uSunDir.z, uSunDir.x) * 1.27323954;
  float sh = smoothstep(-0.02, 0.06, uSunDir.y) * smoothstep(-0.02, 0.04, uSunDir.y - farHorizon(uv, az));
  float cs = cloudShadow(vWorld);
  vec3 col = albedo * (uSunColor * max(dot(N, uSunDir), 0.0) * sh * cs + ambientLight(N) + uMoonColor * max(dot(N, uMoonDir), 0.0));
  col = aerial(col, vWorld) * uExposure;

  /* In the hall: a dim relief under the warm pool, fading into the dark. */
  float rr = length(vWorld.xz) / ${Ac.toFixed(1)};
  vec3 pool = uHallColor * (0.55 * exp(-rr * rr / 2.2) + 0.035);
  vec3 ha = mix(vec3(dot(albedo, vec3(0.3333))), albedo, 0.6);
  vec3 hall = ha * pool * 0.26;
  hall = mix(hall, uHazeCol, smoothstep(0.75, 1.9, rr) * 0.9);
  hall = mix(uPlinthCol * pool, hall, smoothstep(0.86, 1.0, rr));
  hall = mix(uPlinthCol * pool, hall, smoothstep(uRingR / ${Ac.toFixed(1)}, uRingR / ${Ac.toFixed(1)} + 0.25, rr));
  gl_FragColor = vec4(mix(col, hall, uMacro), 1.0);
}
`,rd=class{constructor(e,t){let n=t.farStep,r=(Ic-1)/n+1,i=new Float32Array(r*r*3),a=384/n,o=640/n,s=432/n,c=592/n,l=0;for(let t=0;t<r;t++)for(let u=0;u<r;u++){let r=e.far[t*n*Ic+u*n]*Bc;u>=a&&u<=o&&t>=s&&t<=c&&(u===a||u===o||t===s||t===c)&&(r-=5),i[l++]=Rc+u*n*48,i[l++]=r,i[l++]=zc+t*n*48}let u=[];for(let e=0;e<r-1;e++)for(let t=0;t<r-1;t++){if(t>=a+1&&t<o-1&&e>=s+1&&e<c-1)continue;let n=e*r+t,i=n+1,l=n+r,d=l+1;u.push(n,l,i,i,l,d)}let d=new br;d.setAttribute(`position`,new or(i,3)),d.setIndex(new or(new Uint32Array(u),1)),d.computeBoundingSphere();let f=Vu(e.far,n),p=new Float32Array(263169);for(let t=0;t<513;t++)for(let n=0;n<513;n++)p[t*513+n]=e.far[t*2*Ic+n*2]*Bc;let m=Hu(p,513,513,96),h=new Uint8Array(1052676),g=new Uint8Array(1052676);for(let e=0;e<263169;e++)for(let t=0;t<4;t++)h[e*4+t]=m[t][e],g[e*4+t]=m[t+4][e];let _=new Rt(Rc,zc,1/(48*(Ic-1)),1/(48*(Lc-1)));this.material=new xi({vertexShader:td,fragmentShader:nd,uniforms:Object.assign({uMacro:Q.uMacro,uFlat:Q.uFlat,uPlinthY:Q.uPlinthY,uRingR:Q.uRingR,uFarNormalTex:{value:pu(f.data,f.width,f.height)},uFarH0:{value:pu(h,513,513)},uFarH1:{value:pu(g,513,513)},uFarRect:{value:_},uHallColor:Q.uHallColor,uPlinthCol:Q.uPlinthCol,uHazeCol:Q.uHazeCol,uSnowLine:Q.uSnowLine,uSnowAmt:Q.uSnowAmt,uAutumn:Q.uAutumn,uNoiseTex:Q.uNoiseTex},fu())}),this.mesh=new Wr(d,this.material),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-5}},id=860,ad=.86*Ac,od=id-ad,sd=`
varying vec3 vWorld;
varying vec3 vN;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vWorld = w.xyz;
  vN = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * w;
}
`,cd=e=>`
varying vec3 vWorld;
varying vec3 vN;
uniform vec3 uHallColor;
uniform vec3 uPlinthCol;
uniform vec3 uHazeCol;
uniform float uHallFlash;
uniform float uMacro;
void main() {
  float rr = length(vWorld.xz) / ${Ac.toFixed(1)};
  vec3 pool = uHallColor * (0.55 * exp(-rr * rr / 2.2) + 0.035);
  vec3 col;
#if KIND == 0
  /* Plinth: dark walnut, top catches the pool. */
  float top = smoothstep(0.3, 0.8, vN.y);
  float fw = max(fwidth(vWorld.x), fwidth(vWorld.z));
  float grainFade = 1.0 - smoothstep(180.0, 700.0, fw);
  float grain = 0.9 + 0.2 * grainFade * sin(vWorld.x / 2600.0 + 3.0 * sin(vWorld.z / 9000.0)) * sin(vWorld.z / 340.0);
  col = uPlinthCol * grain * pool * mix(0.25, 1.0, top);
#elif KIND == 1
  /* Floor: nearly black, a faint spill of the pool around the plinth. */
  float d = max(rr - 2.25, 0.0);
  col = vec3(0.022, 0.021, 0.02) * uHallColor * (0.5 * exp(-d * 0.9) + 0.01);
#else
  /* Walls: a dark cylinder, slightly lighter near the floor. */
  float h = clamp((vWorld.y - (${od.toFixed(1)})) / (${(6*Ac).toFixed(1)}), 0.0, 1.0);
  col = uHazeCol * (0.9 - 0.7 * h);
#endif
  col *= 1.0 + uHallFlash * 5.0;
  gl_FragColor = vec4(col * uMacro, 1.0);
}
`,ld=`
varying vec3 vWorld;
varying vec3 vN;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vWorld = w.xyz;
  vN = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * w;
}
`,ud=`
varying vec3 vWorld;
varying vec3 vN;
uniform vec3 uHallColor;
uniform float uHallFlash;
uniform float uMacro;
uniform float uConeTop;
uniform float uConeBottom;
void main() {
  vec3 V = normalize(cameraPosition - vWorld);
  float rim = pow(abs(dot(normalize(vN), V)), 1.6);
  float h = clamp((vWorld.y - uConeBottom) / (uConeTop - uConeBottom), 0.0, 1.0);
  float a = rim * (0.02 + 0.05 * h) * (1.0 - smoothstep(0.92, 1.0, h));
  gl_FragColor = vec4(uHallColor * a * (1.0 + uHallFlash * 8.0) * uMacro, 1.0);
}
`,dd=class{constructor(){this.group=new vn;let e=e=>new xi({vertexShader:sd,fragmentShader:cd(e),defines:{KIND:e},uniforms:{uHallColor:Q.uHallColor,uPlinthCol:Q.uPlinthCol,uHazeCol:Q.uHazeCol,uHallFlash:Q.uHallFlash,uMacro:Q.uMacro}}),t=Gc,n=new Wr(new oi(t*2,ad,t*2),e(0));n.position.set(0,id-ad/2,0),this.group.add(n);let r=new Wr(new si(16*Ac,48),e(1));r.rotation.x=-Math.PI/2,r.position.y=od,this.group.add(r);let i=new Wr(new ci(11*Ac,11*Ac,7*Ac,48,1,!0),e(2));i.material.side=1,i.position.y=od+3.5*Ac,this.group.add(i);let a=id+3.7*Ac,o=new Wr(new li(1.3*Ac,a-id,40,1,!0),new xi({vertexShader:ld,fragmentShader:ud,transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{uHallColor:Q.uHallColor,uHallFlash:Q.uHallFlash,uMacro:Q.uMacro,uConeTop:{value:a},uConeBottom:{value:id}}}));o.position.set(0,(a+id)/2,0),o.renderOrder=6,o.layers.set(2),this.group.add(o);for(let e of this.group.children)e.frustumCulled=!1}},fd=.86*Ac,pd=.62*Ac,md=new G(0,1900,0),hd=2*(jc-X)+2*(Mc-Z),gd=[{name:`N`,ax:X,az:Z,bx:jc,bz:Z,nx:0,nz:-1,len:jc-X},{name:`E`,ax:jc,az:Z,bx:jc,bz:Mc,nx:1,nz:0,len:Mc-Z},{name:`S`,ax:jc,az:Mc,bx:X,bz:Mc,nx:0,nz:1,len:jc-X},{name:`W`,ax:X,az:Mc,bx:X,bz:Z,nx:-1,nz:0,len:Mc-Z}];{let e=0;for(let t of gd)t.u0=e/hd,e+=t.len,t.u1=e/hd}var _d=`
varying vec3 vWorld;
varying vec2 vUv;
varying vec3 vN;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vWorld = w.xyz;
  vUv = uv;
  vN = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * w;
}
`,vd=`
varying vec3 vWorld;
varying vec2 vUv;
uniform vec3 uHallColor;
uniform float uHallFlash;
uniform float uMacro;
uniform sampler2D uNoiseTex;
float hash11(float p) { p = fract(p * 0.1031); p *= p + 33.33; p *= p + p; return fract(p); }
void main() {
  float y = vWorld.y;
  float warp = 60.0 * sin(vUv.x / 1900.0 + 1.3) + 25.0 * sin(vUv.x / 610.0);
  float d = (y + warp) / 55.0;
  float bed = floor(d);
  float f = fract(d);
  float h1 = hash11(bed);
  float h2 = hash11(bed + 17.0);
  vec3 a = mix(vec3(0.046, 0.040, 0.034), vec3(0.105, 0.090, 0.072), h1);
  a = mix(a, vec3(0.068, 0.064, 0.060), step(0.72, h2));
  a *= 0.7 + 0.3 * smoothstep(0.0, 0.08, f) * smoothstep(1.0, 0.94, f);
  a *= 0.86 + 0.28 * texture2D(uNoiseTex, vec2(vUv.x / 2600.0, y / 96.0)).r;
  float soil = smoothstep(vUv.y - 16.0, vUv.y - 2.0, y);
  a = mix(a, vec3(0.026, 0.021, 0.016), soil);
  float rr = length(vWorld.xz) / ${Ac.toFixed(1)};
  vec3 pool = uHallColor * (0.55 * exp(-rr * rr / 2.2) + 0.035);
  vec3 col = a * pool * 2.1 * (1.0 + uHallFlash * 5.0);
  gl_FragColor = vec4(col * uMacro, 1.0);
}
`,yd=`
varying vec3 vWorld;
varying vec2 vUv;
varying vec3 vN;
uniform sampler2D uCondTex;
uniform vec3 uHallColor;
uniform float uHallFlash;
uniform float uMacro;
float hash12(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
void main() {
  vec3 V = normalize(cameraPosition - vWorld);
  float nv = abs(dot(normalize(vN), V));
  float fres = pow(1.0 - nv, 3.0);
  float cond = texture2D(uCondTex, vUv).r;
  vec2 dm = vUv * vec2(${hd.toFixed(1)}, ${(Wc-900).toFixed(1)}) / 7.0;
  vec2 id = floor(dm);
  vec2 f = fract(dm) - 0.5;
  float h = hash12(id);
  vec2 jitter = (vec2(hash12(id + 3.1), hash12(id + 7.7)) - 0.5) * 0.3;
  float drop = step(0.7, h) * smoothstep(0.42, 0.2, length(f + jitter));
  drop *= 1.0 - smoothstep(0.25, 0.8, max(fwidth(dm.x), fwidth(dm.y)));
  float edge = smoothstep(0.08, 0.3, cond) * smoothstep(0.7, 0.3, cond);
  float fogged = cond * 0.7 + drop * cond * 0.45 + drop * edge * 0.6;
  float rr = length(vWorld.xz) / ${Ac.toFixed(1)};
  vec3 pool = uHallColor * (0.55 * exp(-rr * rr / 2.2) + 0.035);
  float hv = clamp((vWorld.y - ${900 .toFixed(1)}) / ${(Wc-900).toFixed(1)}, 0.0, 1.0);
  vec3 refl = uHallColor * (0.03 + 0.1 * smoothstep(0.55, 1.0, hv)) + vec3(0.02, 0.03, 0.035);
  vec3 col = mix(vec3(0.012, 0.03, 0.024), refl, fres) + pool * fogged * 0.3;
  float a = 0.03 + 0.5 * fres + 0.2 * fogged;
  gl_FragColor = vec4(col * (1.0 + uHallFlash * 4.0) * uMacro, a * uMacro);
}
`,bd=`
varying vec3 vWorld;
varying vec2 vUv;
varying vec3 vN;
uniform vec3 uHallColor;
uniform float uMacro;
uniform float uHallFlash;
uniform vec3 uTint;
uniform sampler2D uRingTex;
uniform float uRows;
void main() {
  float rr = length(vWorld.xz) / ${Ac.toFixed(1)};
  vec3 pool = uHallColor * (0.55 * exp(-rr * rr / 2.2) + 0.035);
  float lum = dot(pool, vec3(0.3, 0.6, 0.1));
  vec3 V = normalize(cameraPosition - vWorld);
  float spec = pow(max(dot(normalize(vN), V), 0.0), 6.0);
#ifdef RING
  vec4 t = texture2D(uRingTex, vUv);
  /* Engraved on the outside only; the inner face is plain brass. */
  if (!gl_FrontFacing) t.g = 0.0;
  vec3 brass = uTint * (0.55 + 0.6 * t.r);
  float row = mix(uRows, 1.0 - uRows, step(0.5, t.b));
  vec3 col = brass * (0.22 + lum * 1.5) + t.g * row * vec3(0.62, 0.5, 0.3) * (0.045 + lum * 1.4);
#else
  vec3 col = uTint * (0.25 + lum * 1.6 + 0.6 * spec);
#endif
  gl_FragColor = vec4(col * (1.0 + uHallFlash * 4.0) * uMacro, 1.0);
}
`,xd=`
varying vec3 vWorld;
varying vec3 vN;
uniform vec3 uSunColor;
uniform float uMacro;
uniform float uBeadGain;
void main() {
  gl_FragColor = vec4(uSunColor * uBeadGain * uMacro, 1.0);
}
`,Sd=`
uniform float uSize;
varying vec2 vP;
void main() {
  vP = position.xy;
  vec4 mv = viewMatrix * modelMatrix * vec4(0.0, 0.0, 0.0, 1.0);
  mv.xy += position.xy * uSize;
  gl_Position = projectionMatrix * mv;
}
`,Cd=`
varying vec2 vP;
uniform vec3 uSunColor;
uniform float uMacro;
uniform float uBeadGain;
void main() {
  float r = length(vP);
  float a = exp(-r * r * 5.0) * 0.5 + exp(-r * 22.0) * 1.2;
  a *= smoothstep(1.0, 0.7, r);
  gl_FragColor = vec4(uSunColor * a * uBeadGain * 0.12 * uMacro, 1.0);
}
`;function wd(){let e=4096,t=document.createElement(`canvas`);t.width=e,t.height=128;let n=t.getContext(`2d`);n.fillStyle=`#000`,n.fillRect(0,0,e,128),n.globalCompositeOperation=`lighter`;for(let t=0;t<900;t++){let t=Math.random()*e;n.fillStyle=`rgba(255,0,0,`+(.05+Math.random()*.2).toFixed(3)+`)`,n.fillRect(t,0,1+Math.random()*3,128)}let r=t=>t/365*e;n.fillStyle=`rgba(0,255,0,0.4)`,n.fillRect(0,2,e,2),n.fillRect(0,124,e,2),n.textAlign=`center`,n.textBaseline=`middle`;for(let e of Eu)n.fillStyle=`#00ff00`,n.fillRect(r(e[0])-1.5,0,3,22),n.font=`600 44px "Songti SC", "STSong", "SimSun", "Noto Serif CJK SC", "Microsoft YaHei", serif`,n.fillText(e[1],r(e[0]+7.6),46);let i=1,a=[31,28,31,30,31,30,31,31,30,31,30,31];for(let e=0;e<12;e++)n.fillStyle=`#00ff00`,n.fillRect(r(i)-1.5,108,3,20),n.fillStyle=`#00ff00`,n.font=`500 34px Georgia, "Times New Roman", serif`,n.fillText(ku[e],r(i+a[e]/2),92),n.fillStyle=`rgba(0,0,255,0.9)`,n.fillRect(r(i+a[e]/2)-140,104,280,12),i+=a[e];let o=new ni(t);return o.wrapS=l,o.wrapT=u,o.anisotropy=8,o.colorSpace=``,o}var Td=class{constructor(e){this.group=new vn;let t=e.height,n=(e,n)=>t[n*Nc+e]*Fc;{let e=[],t=[],r=[],i=0;for(let a of gd){let o=Math.round(a.len/12);for(let s=0;s<=o;s++){let c=a.ax+(a.bx-a.ax)*s/o,l=a.az+(a.bz-a.az)*s/o,u;if(u=a.name===`N`?n(s*2,0):a.name===`S`?n(Nc-1-s*2,Pc-1):a.name===`E`?n(Nc-1,s*2):n(0,Pc-1-s*2),e.push(c,u,l,c,900,l),t.push(s*6*2,u,s*6*2,900),s<o){let e=i+s*2;r.push(e,e+1,e+2,e+2,e+1,e+3)}}i+=(o+1)*2}let a=new br;a.setAttribute(`position`,new q(e,3)),a.setAttribute(`uv`,new q(t,2)),a.setIndex(r),this.strata=new Wr(a,new xi({vertexShader:_d,fragmentShader:vd,side:2,uniforms:{uHallColor:Q.uHallColor,uHallFlash:Q.uHallFlash,uMacro:Q.uMacro,uNoiseTex:Q.uNoiseTex}})),this.strata.frustumCulled=!1,this.strata.renderOrder=-2,this.group.add(this.strata)}this.cond=new Float32Array(32768).fill(.4),this.condData=new Uint8Array(32768);for(let e=0;e<this.cond.length;e++)this.condData[e]=Math.round(this.cond[e]*255);this.condTex=new qr(this.condData,512,64,ee,v),this.condTex.minFilter=h,this.condTex.magFilter=h,this.condTex.wrapS=l,this.condTex.needsUpdate=!0,this.condTarget=.4,this.condDirty=!0,this.glass=[];for(let e of gd){let t=new br;t.setAttribute(`position`,new q([e.ax,900,e.az,e.bx,900,e.bz,e.bx,Wc,e.bz,e.ax,Wc,e.az],3)),t.setAttribute(`uv`,new q([e.u0,0,e.u1,0,e.u1,1,e.u0,1],2)),t.setAttribute(`normal`,new q([e.nx,0,e.nz,e.nx,0,e.nz,e.nx,0,e.nz,e.nx,0,e.nz],3)),t.setIndex([0,1,2,0,2,3]);let n=new Wr(t,new xi({vertexShader:_d,fragmentShader:yd,transparent:!0,depthWrite:!1,side:2,uniforms:{uCondTex:{value:this.condTex},uHallColor:Q.uHallColor,uHallFlash:Q.uHallFlash,uMacro:Q.uMacro}}));n.frustumCulled=!1,n.layers.set(2),n.userData.wall=e,n.userData.center=new G((e.ax+e.bx)/2,2200,(e.az+e.bz)/2),this.glass.push(n),this.group.add(n)}{let e=new xi({vertexShader:_d,fragmentShader:bd,defines:{},uniforms:{uHallColor:Q.uHallColor,uMacro:Q.uMacro,uHallFlash:Q.uHallFlash,uTint:{value:new G(.035,.16,.115)},uRingTex:{value:null},uRows:{value:1}}}),t=(t,n,r,i,a,o)=>{let s=new Wr(new oi(t,n,r),e);s.position.set(i,a,o),s.frustumCulled=!1,this.group.add(s)};t(jc-X+14,14,14,0,Wc,Z),t(jc-X+14,14,14,0,Wc,Mc),t(14,14,Mc-Z+14,X,Wc,0),t(14,14,Mc-Z+14,jc,Wc,0);for(let[e,n]of[[X,Z],[jc,Z],[X,Mc],[jc,Mc]])t(14,Wc-900,14,e,(Wc+900)/2,n)}{let e=new xi({vertexShader:_d,fragmentShader:bd,uniforms:{uHallColor:Q.uHallColor,uMacro:Q.uMacro,uHallFlash:Q.uHallFlash,uTint:{value:new G(.36,.27,.13)},uRingTex:{value:null},uRows:{value:1}}});this.arc=new Wr(new fi(pd,.0034*Ac,8,180),e),this.arc.rotation.x=Uc*Math.PI/180+Math.PI,this.arc.frustumCulled=!1,this.group.add(this.arc),this.beadGain={value:1},this.bead=new Wr(new di(.019*Ac,20,14),new xi({vertexShader:_d,fragmentShader:xd,uniforms:{uSunColor:Q.uSunColor,uMacro:Q.uMacro,uBeadGain:this.beadGain}})),this.bead.frustumCulled=!1,this.group.add(this.bead);let t=new br;t.setAttribute(`position`,new q([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]),this.glow=new Wr(t,new xi({vertexShader:Sd,fragmentShader:Cd,transparent:!0,depthWrite:!1,depthTest:!1,blending:2,uniforms:{uSunColor:Q.uSunColor,uMacro:Q.uMacro,uBeadGain:this.beadGain,uSize:{value:.2*Ac}}})),this.glow.frustumCulled=!1,this.glow.renderOrder=8,this.glow.layers.set(2),this.group.add(this.glow)}{this.ringTex=wd(),this.ringRows={value:1},this.ring=new Wr(new ci(fd,fd,600,180,1,!0),new xi({vertexShader:_d,fragmentShader:bd,defines:{RING:1},side:2,uniforms:{uHallColor:Q.uHallColor,uMacro:Q.uMacro,uHallFlash:Q.uHallFlash,uTint:{value:new G(.17,.125,.065)},uRingTex:{value:this.ringTex},uRows:this.ringRows}})),this.ring.position.y=1950,this.ring.frustumCulled=!1,this.group.add(this.ring);let e=new br;e.setAttribute(`position`,new q([0,1620,fd+60,-170,1620,fd+430,170,1620,fd+430],3)),e.setAttribute(`normal`,new q([0,1,0,0,1,0,0,1,0],3)),this.index=new Wr(e,new xi({vertexShader:_d,fragmentShader:bd,side:2,uniforms:{uHallColor:Q.uHallColor,uMacro:Q.uMacro,uHallFlash:Q.uHallFlash,uTint:{value:new G(.75,.56,.26)},uRingTex:{value:null},uRows:{value:1}}})),this.index.frustumCulled=!1,this.group.add(this.index)}this.sunDir=new G(0,1,0),this.beadPos=new G}beadFor(e,t){let n=wu(this.doy,e);return t.set(md.x+pd*n[0],md.y+pd*n[1],md.z+pd*n[2])}setRingRows(e){this.ringRows.value=e?1:.45}update(e,t,n,r,i){this.doy=e;let a=Cu(e)*Math.PI/180,o=Uc*Math.PI/180,s=new G(0,Math.sin(o),-Math.cos(o));this.arc.scale.setScalar(Math.cos(a)),this.arc.position.copy(md).addScaledVector(s,pd*Math.sin(a));let c=wu(e,t);this.sunDir.set(c[0],c[1],c[2]),this.beadFor(t,this.beadPos),this.bead.position.copy(this.beadPos),this.glow.position.copy(this.beadPos);let l=Math.min(1,Math.max(0,(c[1]+.02)/.1));this.beadGain.value=l,this.bead.visible=l>.01,this.glow.visible=l>.01,this.ring.rotation.y=-(2*Math.PI*(e+7.6))/365;for(let e of this.glass){let t=e.userData.wall;e.renderOrder=(n.position.x-e.userData.center.x)*t.nx+(n.position.z-e.userData.center.z)*t.nz>0?5:1}i&&(this.condTarget=Math.min(1,.38+.3*i.rain+.22*i.night+.25*i.fog));let u=1-Math.exp(-r/22),d=!1;for(let e=0;e<this.cond.length;e++){let t=this.cond[e];if(Math.abs(this.condTarget-t)>.002){let n=t+(this.condTarget-t)*u;this.cond[e]=n,this.condData[e]=n*255,d=!0}}(d||this.condDirty)&&(this.condTex.needsUpdate=!0,this.condDirty=!1)}wipe(e,t,n,r){let i=e*512,a=t*64,o=Math.max(2,n*512),s=Math.max(1.5,r*64);for(let e=Math.max(0,Math.floor(a-s));e<=Math.min(63,Math.ceil(a+s));e++)for(let t=Math.floor(i-o);t<=Math.ceil(i+o);t++){let n=(t-i)/o,r=(e-a)/s;if(n*n+r*r>1)continue;let c=e*512+(t%512+512)%512;this.cond[c]=0,this.condData[c]=0}this.condDirty=!0}wallHit(e,t){let n=null;for(let r of gd){let i=t.x*r.nx+t.z*r.nz;if(Math.abs(i)<1e-6)continue;let a=((r.ax-e.x)*r.nx+(r.az-e.z)*r.nz)/i;if(a<=0)continue;let o=e.x+t.x*a,s=e.y+t.y*a,c=e.z+t.z*a;if(s<900||s>3560)continue;let l=r.nx===0?(o-r.ax)*Math.sign(r.bx-r.ax):(c-r.az)*Math.sign(r.bz-r.az);l<0||l>r.len||(!n||a<n.t)&&(n={t:a,wall:r,x:o,y:s,z:c,u:r.u0+l/r.len*(r.u1-r.u0),v:(s-900)/(Wc-900)})}return n}setVisible(e){this.group.visible=e}};function Ed(e){let t=e>>>0;return()=>(t=Math.imul(t,1664525)+0x3c6ef35f>>>0,t/4294967296)}function Dd(e,t,n){let r=Ed(n),i=new Float32Array(t*t*t*3);for(let e=0;e<i.length;e++)i[e]=r();let a=new Float32Array(e*e*e),o=t/e;for(let n=0;n<e;n++){let r=n*o,s=Math.floor(r);for(let c=0;c<e;c++){let l=c*o,u=Math.floor(l);for(let d=0;d<e;d++){let f=d*o,p=Math.floor(f),m=9;for(let e=-1;e<=1;e++){let n=s+e,a=(n%t+t)%t;for(let e=-1;e<=1;e++){let o=u+e,s=(o%t+t)%t;for(let e=-1;e<=1;e++){let c=p+e,u=(c%t+t)%t,d=((a*t+s)*t+u)*3,h=c+i[d]-f,g=o+i[d+1]-l,_=n+i[d+2]-r,v=h*h+g*g+_*_;v<m&&(m=v)}}}a[(n*e+c)*e+d]=1-Math.min(1,Math.sqrt(m))}}}return a}function Od(e,t,n){let r=Ed(n),i=new Float32Array(t*t*t*3);for(let e=0;e<t*t*t;e++){let t=r()*2-1,n=r()*6.2831853,a=Math.sqrt(1-t*t);i[e*3]=a*Math.cos(n),i[e*3+1]=a*Math.sin(n),i[e*3+2]=t}let a=new Float32Array(e*e*e),o=t/e;for(let n=0;n<e;n++){let r=n*o,s=Math.floor(r),c=r-s;(s+1)%t;for(let r=0;r<e;r++){let l=r*o,u=Math.floor(l),d=l-u;(u+1)%t;for(let l=0;l<e;l++){let f=l*o,p=Math.floor(f),m=f-p;(p+1)%t;let h=0;for(let e=0;e<8;e++){let n=e&1,r=e&2?1:0,a=e&4?1:0,o=((s+a)%t*t+(u+r)%t)*t+(p+n)%t,l=i[o*3]*(n-m)+i[o*3+1]*(r-d)+i[o*3+2]*(a-c);h+=l*(n?m:1-m)*(r?d:1-d)*(a?c:1-c)}a[(n*e+r)*e+l]=h}}}return a}function kd(e=64){let t=Dd(e,4,11),n=Dd(e,8,12),r=Dd(e,16,13),i=Dd(e,32,14),a=Od(e,4,21),o=Od(e,8,22),s=Od(e,16,23),c=Od(e,32,24),u=e*e*e,d=new Uint8Array(u*4),f=e=>e<0?0:e>1?1:e;for(let e=0;e<u;e++){let l=f(.5+.9*(a[e]*.55+o[e]*.3+s[e]*.15)),u=t[e]*.625+n[e]*.25+r[e]*.125;d[e*4]=f((l+1-u)/(2-u))*255,d[e*4+1]=(n[e]*.625+r[e]*.25+i[e]*.125)*255,d[e*4+2]=(r[e]*.625+i[e]*.375)*255,d[e*4+3]=f(.5+.9*(o[e]*.5+s[e]*.3+c[e]*.2))*255}let p=new Ht(d,e,e,e);return p.format=N,p.type=v,p.minFilter=h,p.magFilter=h,p.wrapS=l,p.wrapT=l,p.wrapR=l,p.unpackAlignment=1,p.needsUpdate=!0,p}var Ad=`
precision highp float;
in vec3 position;
in vec2 uv;
out vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`,jd=`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`,Md=`
uniform vec4 uProj;
uniform vec3 uCamPos;
uniform vec3 uCamFwd;
uniform vec3 uCamRight;
uniform vec3 uCamUp;
float viewZ(float d) { float z = d * 2.0 - 1.0; return 2.0 * uProj.z * uProj.w / (uProj.w + uProj.z - z * (uProj.w - uProj.z)); }
vec3 viewRay(vec2 ndc) { return normalize(uCamFwd + uCamRight * ndc.x + uCamUp * ndc.y); }
`,Nd=`
precision highp float;
precision highp sampler3D;
in vec2 vUv;
layout(location = 0) out vec4 oColor;
layout(location = 1) out vec4 oAux;
uniform sampler2D tDepth;
uniform sampler3D uNoise3D;
uniform vec4 uLobeA[96];
uniform vec4 uLobeB[96];
uniform vec4 uCloudS[12];
uniform vec4 uCloudP[12];
uniform vec4 uCloudQ[12];
uniform vec4 uCloudR[12];
uniform float uTime;
uniform float uMacro;
uniform float uNight;
uniform float uExposure;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec3 uSkyAmb;
uniform vec3 uGroundAmb;
uniform vec3 uMoonColor;
uniform vec3 uFogSun;
uniform vec3 uFogAnti;
uniform vec3 uHazeSun;
uniform vec3 uHazeAnti;
uniform float uFogDensity;
${Md}

const float SIGMA = 0.016;
const float FAR = 5.0e4;

float hg(float mu, float g) { return (1.0 - g * g) / pow(1.0 + g * g - 2.0 * g * mu, 1.5); }
float ign(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }

// The cloud's coarse shape at a point: the largest lobe falloff there, 1 at a
// lobe centre and 0 at its surface, cut by the flat base. hf is the height in
// the cloud, 0 at the base and 1 at the top.
float shape(vec3 p, int row0, int cnt, float baseY, float topY, out float hf) {
  float f = 0.0;
  hf = clamp((p.y - baseY) / max(topY - baseY, 1.0), 0.0, 1.0);
  for (int j = 0; j < cnt; j++) {
    vec4 a = uLobeA[row0 + j];
    vec4 b = uLobeB[row0 + j];
    vec3 q = (p - a.xyz) * b.xyz;
    // The whole ellipsoid, cut by the flat base: the walls lean in below the equator.
    float r2 = dot(q, q);
    if (r2 < 1.0 && q.y > a.w) {
      float h = (q.y - a.w) / max(b.w - a.w, 0.05);
      f = max(f, (1.0 - r2) * smoothstep(0.0, 0.1, h) * (1.0 - smoothstep(0.7, 1.0, h)));
    }
  }
  return f;
}

// Billows: the shape eroded by large Perlin-Worley lumps and small Worley cells.
float density(float f, float hf, vec3 p, float seed) {
  vec3 w = p + vec3(uTime * 3.0, uTime * 0.8, uTime * 1.6) + seed * 977.0;
  vec4 n = texture(uNoise3D, w / 1500.0);
  vec4 m = texture(uNoise3D, w / 420.0 + 0.37);
  float det = m.g * 0.6 + m.b * 0.4;
  float e = (1.0 - smoothstep(0.15, 0.85, n.g)) * 0.45 + (1.0 - n.r) * 0.3 + (1.0 - det) * 0.22 * (0.4 + 0.6 * hf);
  return clamp((f - e) / max(1.0 - e, 0.05) * 1.6, 0.0, 1.0);
}

// Rain under a cloud: a soft-edged column down to the ground, streaked by a noise stretched
// along the fall, with its leading edge at 'fall' of the way down.
float rainDensity(vec3 p, vec2 cxz, vec4 cr, float baseY, float seed) {
  float radial = 1.0 - smoothstep(0.5, 1.0, length(p.xz - cxz) / cr.y);
  if (radial <= 0.0) return 0.0;
  float hf = clamp((p.y - cr.x) / max(baseY - cr.x, 1.0), 0.0, 1.0);
  float front = 1.0 - smoothstep(cr.z - 0.08, cr.z + 0.02, 1.0 - hf);
  float n = texture(uNoise3D, vec3(p.x / 420.0, p.y / 2400.0 + uTime * 0.2, p.z / 420.0) + seed * 13.0).g;
  float n2 = texture(uNoise3D, vec3(p.x / 150.0, p.y / 1500.0 + uTime * 0.3, p.z / 150.0) + seed * 7.0).b;
  float streak = smoothstep(0.2, 0.8, n * 0.65 + n2 * 0.35);
  return radial * front * (0.3 + 0.7 * streak) * cr.w;
}

// Marches one ray segment through a rain column.
void marchRain(vec3 ro, vec3 rd, float t0, float t1, float jitter, vec2 cxz, vec4 cr, float baseY, float seed, inout vec3 acc, inout float Tf, inout float front) {
  float dt = (t1 - t0) / 14.0;
  float t = t0 + dt * jitter;
  for (int i = 0; i < 14; i++) {
    vec3 p = ro + rd * t;
    float dn = rainDensity(p, cxz, cr, baseY, seed);
    if (dn > 0.002) {
      if (t < front) front = t;
      float hf = clamp((p.y - cr.x) / max(baseY - cr.x, 1.0), 0.0, 1.0);
      vec3 rc = (uSkyAmb * 1.5 + uSunColor * 0.16 * (0.35 + 0.65 * hf) + uMoonColor * 0.6) * vec3(0.46, 0.48, 0.52);
      float al = 1.0 - exp(-dn * dt * 5.5e-4);
      acc += Tf * al * rc;
      Tf *= 1.0 - al;
    }
    t += dt;
  }
}

// Distance haze for a cloud of opacity 'cover' and colour 'col' (not premultiplied).
vec3 aerial(vec3 col, vec3 wp, float cover) {
  vec3 d = wp - uCamPos;
  float dist = length(d);
  float hAvg = (wp.y + uCamPos.y) * 0.5;
  float dens = uFogDensity * exp(-max(hAvg - 1200.0, 0.0) / 1500.0);
  float t = exp(-dist * dens);
  vec2 dh = d.xz / max(length(d.xz), 1e-3);
  vec2 sh = uSunDir.xz / max(length(uSunDir.xz), 1e-3);
  float s = max(dot(dh, sh), 0.0);
  return mix(mix(uHazeAnti, uHazeSun, s * s), col, t) * cover;
}

void main() {
  vec3 rd = viewRay(vUv * 2.0 - 1.0);
  vec3 ro = uCamPos;
  float d = texture(tDepth, vUv).r;
  float tMax = d >= 0.99999 ? FAR : viewZ(d) / max(dot(rd, uCamFwd), 0.05);
  float invY = 1.0 / (abs(rd.y) < 1e-4 ? 1e-4 : rd.y);

  // The clouds this ray meets, nearest first (at most four).
  float tA[4];
  float tB[4];
  int idx[4];
  int n = 0;
  for (int i = 0; i < 12; i++) {
    vec4 s = uCloudS[i];
    if (s.z <= 0.0) continue;
    vec2 oc = ro.xz - s.xy;
    float a = max(dot(rd.xz, rd.xz), 1e-6);
    float b = dot(oc, rd.xz);
    float c = dot(oc, oc) - s.z * s.z;
    float disc = b * b - a * c;
    if (disc <= 0.0) continue;
    float sq = sqrt(disc);
    float ta = max((-b - sq) / a, 0.0);
    float tb = (-b + sq) / a;
    // A raining cloud's column reaches down to the ground.
    float yb = uCloudR[i].w > 0.001 ? min(s.w, uCloudR[i].x) : s.w;
    float y0 = (yb - ro.y) * invY;
    float y1 = (uCloudP[i].x - ro.y) * invY;
    ta = max(ta, min(y0, y1));
    tb = min(min(tb, max(y0, y1)), tMax);
    if (tb <= ta) continue;
    int m = n;
    if (n < 4) n++;
    else if (ta >= tA[3]) continue;
    else m = 3;
    int k = m;
    while (k > 0 && tA[k - 1] > ta) {
      tA[k] = tA[k - 1];
      tB[k] = tB[k - 1];
      idx[k] = idx[k - 1];
      k--;
    }
    tA[k] = ta;
    tB[k] = tb;
    idx[k] = i;
  }

  vec3 col = vec3(0.0);
  float T = 1.0;
  float front = FAR;
  float jitter = ign(gl_FragCoord.xy);
  float mu = dot(rd, uSunDir);
  float phase = min(mix(hg(mu, 0.72), hg(mu, -0.2), 0.55), 3.0);
  for (int ci = 0; ci < 4; ci++) {
    if (ci >= n) break;
    int c = idx[ci];
    vec4 cp = uCloudP[c];
    vec4 cq = uCloudQ[c];
    vec4 cr = uCloudR[c];
    int row0 = int(cp.y + 0.5);
    int cnt = int(cp.z + 0.5);
    float baseY = uCloudS[c].w;
    float topY = cp.x;
    float R = uCloudS[c].z;
    // The ray is in the rain column below the base and in the cloud above it.
    float tBase = (baseY - ro.y) * invY;
    float tc0 = rd.y > 0.0 ? max(tA[ci], tBase) : tA[ci];
    float tc1 = rd.y > 0.0 ? tB[ci] : min(tB[ci], tBase);
    float tr0 = rd.y > 0.0 ? tA[ci] : max(tA[ci], tBase);
    float tr1 = rd.y > 0.0 ? min(tB[ci], tBase) : tB[ci];
    vec3 acc = vec3(0.0);
    float Tf = 1.0;
    // Looking up, the rain is in front of the cloud.
    if (rd.y > 0.0 && cr.w > 0.001 && tr1 > tr0) marchRain(ro, rd, tr0, tr1, jitter, uCloudS[c].xy, cr, baseY, cq.z, acc, Tf, front);
    if (tc1 > tc0) {
    float dt = (tc1 - tc0) / float(STEPS);
    float t = tc0 + dt * jitter;
    for (int i = 0; i < STEPS; i++) {
      vec3 p = ro + rd * t;
      float hf;
      float f = shape(p, row0, cnt, baseY, topY, hf);
      if (f > 0.0) {
        float dn = density(f, hf, p, cq.z) * cp.w;
        if (dn > 0.004) {
          if (t < front) front = t;
          // Sun: optical depth through the same cloud towards the sun.
          float tau = 0.0;
          float hl;
          for (int k = 1; k <= 3; k++) {
            float s = float(k) * 0.2 * R;
            tau += shape(p + uSunDir * s, row0, cnt, baseY, topY, hl) * s;
          }
          tau *= SIGMA * 0.5;
          float sunT = 0.4 * exp(-tau) + 0.4 * exp(-tau * 0.2) + 0.2 * exp(-tau * 0.04);
          float under = mix(0.35, 1.0, smoothstep(0.0, 0.5, hf));
          vec3 amb = mix(uGroundAmb * 1.5 + uSkyAmb * 0.4, uSkyAmb * 1.55, hf) * (0.55 + 0.45 * hf) * mix(1.0, 0.2, uNight);
          float load = cq.x;
          vec3 lit = uSunColor * sunT * phase * 0.8 * under * (1.0 - 0.45 * load * (1.0 - hf));
          // At night the top of a cloud catches the moon; its base stays dark.
          vec3 c0 = vec3(0.9, 0.905, 0.91) * (lit + amb * (1.0 - 0.35 * load * (1.0 - hf)) + uMoonColor * 0.35 * (0.15 + 0.85 * hf * hf));
          c0 += vec3(0.7, 0.78, 1.0) * cq.y * (0.6 + hf) * 3.0;
          float al = 1.0 - exp(-dn * SIGMA * dt * 2.4);
          acc += Tf * al * c0;
          Tf *= 1.0 - al;
          if (Tf < 0.03) break;
        }
      }
      t += dt;
    }
    }
    // Looking down, the rain is behind the cloud.
    if (rd.y <= 0.0 && cr.w > 0.001 && tr1 > tr0) marchRain(ro, rd, tr0, tr1, jitter, uCloudS[c].xy, cr, baseY, cq.z, acc, Tf, front);
    if (uMacro < 0.5 && Tf < 0.999) acc = aerial(acc / (1.0 - Tf), vec3(uCloudS[c].x, baseY + 0.5 * (topY - baseY), uCloudS[c].y), 1.0 - Tf);
    col += T * acc;
    T *= Tf;
    if (T < 0.03) break;
  }
  oColor = vec4(col * uExposure, T);
  oAux = vec4(tMax, front, 0.0, 1.0);
}
`,Pd=`
precision highp float;
varying vec2 vUv;
uniform sampler2D tDepth;
${Md}
void main() {
  vec3 rd = viewRay(vUv * 2.0 - 1.0);
  float d = texture2D(tDepth, vUv).r;
  gl_FragColor = vec4(d >= 0.99999 ? 5.0e4 : viewZ(d) / max(dot(rd, uCamFwd), 0.05), 0.0, 0.0, 1.0);
}
`,Fd=`
precision highp float;
varying vec2 vUv;
uniform sampler2D tCloud;
uniform sampler2D tAux;
uniform sampler2D tLin;
uniform vec2 uTexel;
void main() {
  float zs = texture2D(tLin, vUv).r;
  vec2 st = vUv / uTexel - 0.5;
  vec2 f = fract(st);
  vec2 base = (floor(st) + 0.5) * uTexel;
  vec4 acc = vec4(0.0);
  float w = 0.0;
  for (int j = 0; j < 2; j++) {
    for (int i = 0; i < 2; i++) {
      vec2 uv = base + vec2(float(i), float(j)) * uTexel;
      vec4 a = texture2D(tAux, uv);
      float bw = (i == 0 ? 1.0 - f.x : f.x) * (j == 0 ? 1.0 - f.y : f.y);
      float rel = abs(zs - a.r) / max(min(zs, a.r), 1.0);
      float wt = bw * (a.g < zs ? 1.0 : 1.0 / (1.0 + 64.0 * rel * rel));
      acc += texture2D(tCloud, uv) * wt;
      w += wt;
    }
  }
  if (w > 1e-4) acc /= w;
  gl_FragColor = vec4(acc.rgb, 1.0 - acc.a);
}
`,Id=class{constructor(e,t,n){this.post=e,this.lobeA=new Float32Array(384),this.lobeB=new Float32Array(384),this.cloudS=new Float32Array(48),this.cloudP=new Float32Array(48),this.cloudQ=new Float32Array(48),this.cloudR=new Float32Array(48);let r={type:T,format:N,depthBuffer:!1,stencilBuffer:!1,minFilter:f,magFilter:f,generateMipmaps:!1};this.rt=new Bt(4,4,Object.assign({count:2},r)),this.rtLin=new Bt(4,4,r),this.cam={uProj:{value:new Rt(1,1,1,1e3)},uCamPos:{value:new G},uCamFwd:{value:new G(0,0,-1)},uCamRight:{value:new G(1,0,0)},uCamUp:{value:new G(0,1,0)}},this.noise=kd(64),this.mLin=new xi({vertexShader:jd,fragmentShader:Pd,depthTest:!1,depthWrite:!1,uniforms:Object.assign({tDepth:{value:e.depth}},this.cam)}),this.mComp=new xi({vertexShader:jd,fragmentShader:Fd,depthTest:!1,depthWrite:!1,transparent:!0,premultipliedAlpha:!0,uniforms:{tCloud:{value:this.rt.textures[0]},tAux:{value:this.rt.textures[1]},tLin:{value:this.rtLin.texture},uTexel:{value:new W}}}),this.mVol=null,this.configure(t,n)}configure(e,t){this.div=t,this.mVol&&this.mVol.dispose(),this.mVol=new Si({glslVersion:Ze,vertexShader:Ad,fragmentShader:Nd,defines:{STEPS:e},depthTest:!1,depthWrite:!1,blending:0,uniforms:Object.assign({tDepth:{value:this.post.depth},uNoise3D:{value:this.noise},uLobeA:{value:this.lobeA},uLobeB:{value:this.lobeB},uCloudS:{value:this.cloudS},uCloudP:{value:this.cloudP},uCloudQ:{value:this.cloudQ},uCloudR:{value:this.cloudR},uTime:Q.uTime,uMacro:Q.uMacro,uNight:Q.uNight,uExposure:Q.uExposure,uSunDir:Q.uSunDir,uSunColor:Q.uSunColor,uSkyAmb:Q.uSkyAmb,uGroundAmb:Q.uGroundAmb,uMoonColor:Q.uMoonColor,uFogSun:Q.uFogSun,uFogAnti:Q.uFogAnti,uHazeSun:Q.uHazeSun,uHazeAnti:Q.uHazeAnti,uFogDensity:Q.uFogDensity},this.cam)})}render(e,t){let n=this.post,r=n.w,i=n.h,a=Math.max(2,Math.round(r/this.div)),o=Math.max(2,Math.round(i/this.div));(this.rt.width!==a||this.rt.height!==o)&&this.rt.setSize(a,o),(this.rtLin.width!==r||this.rtLin.height!==i)&&this.rtLin.setSize(r,i);let s=t.matrixWorld.elements,c=t.projectionMatrix.elements,l=Math.tan(t.fov*Math.PI/360);this.cam.uProj.value.set(1/c[0],1/c[5],t.near,t.far),this.cam.uCamPos.value.setFromMatrixPosition(t.matrixWorld),this.cam.uCamFwd.value.set(-s[8],-s[9],-s[10]),this.cam.uCamRight.value.set(s[0],s[1],s[2]).multiplyScalar(l*t.aspect),this.cam.uCamUp.value.set(s[4],s[5],s[6]).multiplyScalar(l),this.mComp.uniforms.uTexel.value.set(1/a,1/o),n._draw(this.mLin,this.rtLin),n._draw(this.mVol,this.rt),n._draw(this.mComp,n.rtScene)}},Ld=`
attribute vec3 aCenter;
attribute vec3 aRadii;
attribute vec4 aParams;
attribute vec4 aMisc;
varying vec3 vCenter;
varying vec3 vRadii;
varying vec4 vParams;
varying vec4 vMisc;
varying vec3 vView;
void main() {
  vCenter = aCenter;
  vRadii = aRadii;
  vParams = aParams;
  vMisc = aMisc;
  float rmax = max(aRadii.x, max(aRadii.y, aRadii.z));
  vec4 mv = viewMatrix * vec4(aCenter, 1.0);
  mv.xy += position.xy * rmax * 1.04;
  vView = mv.xyz;
  gl_Position = projectionMatrix * mv;
}
`,Rd=`
varying vec3 vCenter;
varying vec3 vRadii;
varying vec4 vParams;
varying vec4 vMisc;
varying vec3 vView;
${Kl}
${Jl}
${Yl}
float vnoise3(vec3 p) {
  vec3 i = floor(p); vec3 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  float a = mix(mix(hash13(i), hash13(i + vec3(1.0, 0.0, 0.0)), f.x), mix(hash13(i + vec3(0.0, 1.0, 0.0)), hash13(i + vec3(1.0, 1.0, 0.0)), f.x), f.y);
  float b = mix(mix(hash13(i + vec3(0.0, 0.0, 1.0)), hash13(i + vec3(1.0, 0.0, 1.0)), f.x), mix(hash13(i + vec3(0.0, 1.0, 1.0)), hash13(i + vec3(1.0, 1.0, 1.0)), f.x), f.y);
  return mix(a, b, f.z);
}
void main() {
  vec3 ro = cameraPosition - vCenter;
  vec3 rd = normalize((vec4(vView, 0.0) * viewMatrix).xyz);
  vec3 inv = 1.0 / vRadii;
  vec3 o = ro * inv;
  vec3 d = rd * inv;
  float a = dot(d, d);
  float b = dot(o, d);
  /* A bumpy silhouette: the ellipsoid swells and shrinks with a 3D noise. */
  vec3 q = (o - d * (b / a)) * 3.1 + vMisc.y * 13.0;
  float nz = vnoise3(q) * 0.6 + vnoise3(q * 2.7) * 0.4;
  float c = dot(o, o) - 1.0 + (nz - 0.5) * 0.85;
  float disc = b * b - a * c;
  if (disc < 0.0) discard;
  float sq = sqrt(disc);
  float t0 = (-b - sq) / a;
  float t1 = (-b + sq) / a;
  if (t1 < 0.0) discard;
  vec3 p0 = ro + rd * t0;
  /* Base and top are relative to the lobe centre. */
  float base = vParams.x;
  float top = vParams.y;
  vec3 p;
  vec3 n;
  float flatBase = 0.0;
  if (p0.y >= base) {
    p = p0;
    n = normalize(p0 * inv * inv);
  } else {
    float tb = (base - ro.y) / rd.y;
    if (rd.y > 0.0 && tb > t0 && tb < t1) {
      p = ro + rd * tb;
      n = vec3(0.0, -1.0, 0.0);
      flatBase = 1.0;
    } else {
      discard;
    }
  }
  float h = clamp((p.y - base) / max(top - base, 1.0), 0.0, 1.0);
  float ndl = dot(n, uSunDir);
  float wrap = clamp((ndl + 0.45) / 1.45, 0.0, 1.0) * (0.82 + 0.36 * nz);
  float under = mix(0.3, 1.0, smoothstep(0.0, 0.55, h));
  float rainDark = 1.0 - 0.5 * vParams.w * (1.0 - h);
  vec3 lit = uSunColor * wrap * vParams.z * under * rainDark;
  float rimF = 0.0;
  if (flatBase > 0.5) {
    float cut = clamp(base * inv.y, -0.98, 0.98);
    rimF = clamp(length(p.xz * inv.xz) / max(sqrt(1.0 - cut * cut), 0.2), 0.0, 1.0);
  }
  float rag = vnoise3(vec3(p.xz / 260.0, vMisc.y * 9.0));
  float lowK = (1.0 - smoothstep(0.0, 0.6, h)) * (1.0 - uMacro);
  vec3 amb = mix(uGroundAmb * 1.4 + uSkyAmb * 0.3, uSkyAmb * 1.35, n.y * 0.5 + 0.5) * mix(0.5, 1.0, h) * mix(1.0, 0.2, uNight);
  amb *= 1.0 + lowK * (0.3 + 0.6 * rag);
  lit += uSunColor * vParams.z * 0.06 * lowK * (0.6 + 0.8 * rag);
  vec3 col = vec3(0.8, 0.805, 0.81) * (lit + amb + uMoonColor * max(ndl, 0.0) * 0.55);
  col += vec3(0.7, 0.78, 1.0) * vMisc.z * (0.5 + nz) * 3.0;
  float edge = 1.0 - abs(dot(n, -rd));
  float alpha = (1.0 - smoothstep(0.7, 1.0, edge)) * vMisc.x;
  if (flatBase > 0.5) alpha = vMisc.x * (0.82 + 0.18 * nz) * (1.0 - smoothstep(0.3, 0.96, rimF + (rag - 0.5) * 0.5));
  if (alpha < 0.004) discard;
  if (uMacro < 0.5) col = aerial(col, p + vCenter);
  gl_FragColor = vec4(col * uExposure * alpha, alpha);
}
`,zd=`
attribute vec4 aBase;
attribute vec4 aTop;
varying vec3 vWorld;
varying vec3 vN;
varying float vH;
varying float vAng;
varying vec4 vTop;
void main() {
  float ang = atan(position.z, position.x);
  float wob = 1.0 + 0.06 * sin(ang * 3.0 + aTop.w * 40.0) + 0.04 * sin(ang * 7.0 + aTop.w * 17.0);
  float r = aBase.w * (1.0 + 0.12 * (1.0 - position.y)) * wob;
  vWorld = vec3(aBase.x + cos(ang) * r, mix(aBase.y, aTop.x, position.y), aBase.z + sin(ang) * r);
  vN = normalize(vec3(cos(ang), 0.0, sin(ang)));
  vH = position.y;
  vAng = ang / 6.2831853;
  vTop = aTop;
  gl_Position = projectionMatrix * viewMatrix * vec4(vWorld, 1.0);
}
`,Bd=`
varying vec3 vWorld;
varying vec3 vN;
varying float vH;
varying float vAng;
varying vec4 vTop;
uniform sampler2D uNoiseTex;
${Kl}
${Jl}
void main() {
  vec3 V = normalize(cameraPosition - vWorld);
  float rim = abs(dot(normalize(vN), V));
  float soft = smoothstep(0.0, mix(0.75, 0.95, 1.0 - uMacro), rim);
  float fall = vTop.z;
  float vis = smoothstep(1.0 - fall - 0.06, 1.0 - fall + 0.04, vH);
  float streak = texture2D(uNoiseTex, vec2(vAng * 2.0 + vTop.w, vH * 0.03 + uTime * 0.02)).r;
  float fine = texture2D(uNoiseTex, vec2(vAng * 5.0 + vTop.w * 3.0, vH * 0.08 + uTime * 0.04)).g;
  float a = vTop.y * soft * vis * (0.16 + 0.6 * streak + 0.24 * fine) * smoothstep(0.0, 0.22, vH) * (1.0 - smoothstep(0.7, 1.0, vH));
  a *= mix(0.6, 1.0, smoothstep(1200.0, 4500.0, length(cameraPosition - vWorld)));
  vec3 col = (uSkyAmb * 1.8 + uSunColor * 0.2 + uMoonColor) * vec3(0.5, 0.52, 0.56);
  if (uMacro < 0.5) col = aerial(col, vWorld);
  gl_FragColor = vec4(col * uExposure, a);
}
`,Vd=`
attribute vec3 aNext;
attribute vec2 aSide;
uniform float uPixelAngle;
varying float vSide;
void main() {
  vec3 p = position;
  vec3 dir = normalize(aNext - position);
  vec3 toCam = normalize(cameraPosition - position);
  vec3 side = normalize(cross(dir, toCam));
  float dist = length(cameraPosition - position);
  float w = max(aSide.y, dist * uPixelAngle * 1.3);
  p += side * aSide.x * w;
  vSide = aSide.x;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}
`,Hd=`
varying float vSide;
uniform float uGain;
void main() {
  float core = 1.0 - abs(vSide);
  gl_FragColor = vec4(vec3(0.75, 0.82, 1.0) * uGain * (0.35 + 0.65 * core), 1.0);
}
`,Ud=.6,Wd=1.45,Gd=class{constructor(e,t,n){this.post=t,this.hdr=!!n,this.maxLobes=e.lobes,this.max=12*e.lobes;let r=new ea;r.setAttribute(`position`,new q([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),r.setIndex([0,1,2,0,2,3]),this.aCenter=new Jr(new Float32Array(this.max*3),3),this.aRadii=new Jr(new Float32Array(this.max*3),3),this.aParams=new Jr(new Float32Array(this.max*4),4),this.aMisc=new Jr(new Float32Array(this.max*4),4);for(let e of[this.aCenter,this.aRadii,this.aParams,this.aMisc])e.setUsage(Xe);r.setAttribute(`aCenter`,this.aCenter),r.setAttribute(`aRadii`,this.aRadii),r.setAttribute(`aParams`,this.aParams),r.setAttribute(`aMisc`,this.aMisc),r.instanceCount=0,this.volumetric=!1,this.volume=null,this.volumeActive=!1,this._lobes=[],this.mesh=new Wr(r,new xi({vertexShader:Ld,fragmentShader:Rd,transparent:!0,depthWrite:!1,premultipliedAlpha:!0,uniforms:Object.assign({uNoiseTex:Q.uNoiseTex},fu())})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=3,this.items=[];let i=new ea,a=[],o=[];for(let e=0;e<=24;e++){let t=e/24*Math.PI*2;if(a.push(Math.cos(t),0,Math.sin(t),Math.cos(t),1,Math.sin(t)),e<24){let t=e*2;o.push(t,t+1,t+2,t+2,t+1,t+3)}}i.setAttribute(`position`,new q(a,3)),i.setIndex(o),this.sBase=new Jr(new Float32Array(48),4),this.sTop=new Jr(new Float32Array(48),4),this.sBase.setUsage(Xe),this.sTop.setUsage(Xe),i.setAttribute(`aBase`,this.sBase),i.setAttribute(`aTop`,this.sTop),i.instanceCount=0,this.shafts=new Wr(i,new xi({vertexShader:zd,fragmentShader:Bd,transparent:!0,depthWrite:!1,side:2,uniforms:Object.assign({uNoiseTex:Q.uNoiseTex},fu())})),this.shafts.frustumCulled=!1,this.shafts.renderOrder=2,this.shafts.layers.set(2),this.boltMax=96;let s=new br;this.bPos=new or(new Float32Array(this.boltMax*4*3),3),this.bNext=new or(new Float32Array(this.boltMax*4*3),3),this.bSide=new or(new Float32Array(this.boltMax*4*2),2),this.bPos.setUsage(Xe),this.bNext.setUsage(Xe),this.bSide.setUsage(Xe),s.setAttribute(`position`,this.bPos),s.setAttribute(`aNext`,this.bNext),s.setAttribute(`aSide`,this.bSide);let c=[];for(let e=0;e<this.boltMax;e++)c.push(e*4,e*4+1,e*4+2,e*4+2,e*4+1,e*4+3);s.setIndex(c),s.setDrawRange(0,0),this.boltGain={value:0},this.bolt=new Wr(s,new xi({vertexShader:Vd,fragmentShader:Hd,transparent:!0,depthWrite:!1,blending:2,side:2,uniforms:{uGain:this.boltGain,uPixelAngle:Q.uPixelAngle}})),this.bolt.frustumCulled=!1,this.bolt.renderOrder=7,this.bolt.layers.set(2),this.boltAge=99,this.group=new vn,this.group.add(this.shafts,this.mesh,this.bolt),this._fwd=new G,this.setQuality(e)}setQuality(e){let t=e.cloudVol>1?40:24,n=e.cloudVol>1?2:3;this.volumetric=!!e.cloudVol&&this.hdr,this.volumetric&&!this.volume?this.volume=new Id(this.post,t,n):this.volume&&this.volume.configure(t,n),this.mesh.visible=!this.volumetric,this.shafts.visible=!this.volumetric}renderVolume(e,t){this.volume&&this.volumeActive&&this.volume.render(e,t)}_fillVolume(e){let t=this.volume,n=t.lobeA,r=t.lobeB,i=t.cloudS,a=t.cloudP,o=t.cloudQ,s=t.cloudR,c=0;for(let t=0;t<e.clouds.length&&t<12;t++){let l=e.clouds[t],u=this.lobesOf(l,this._lobes),d=Math.min(u.length,8),f=0,p=1/0,m=-1/0;for(let e=0;e<d;e++){let i=u[e],a=(t*8+e)*4,o=Math.min(1,Math.hypot(i.x-l.x,i.z-l.z)/(l.r*.7)),s=l.x+(i.x-l.x)*Ud,c=l.z+(i.z-l.z)*Ud,d=i.rx*Ud,h=i.rz*Ud,g=Math.max(i.ry*Wd*(1-.5*o),.42*d);n[a]=s,n[a+1]=i.y,n[a+2]=c,n[a+3]=i.base/g,r[a]=1/d,r[a+1]=1/g,r[a+2]=1/h,r[a+3]=1,f=Math.max(f,Math.hypot(s-l.x,c-l.z)+Math.max(d,h)),p=Math.min(p,i.y+i.base),m=Math.max(m,i.y+g)}let h=Math.min(1,l.rain/12e-6+.35*l.squeeze),g=l.charge>.15||l.shake>.2?Math.min(1,l.charge*.6+l.shake*.5)*(.5+.5*Math.sin(Q.uTime.value*31+l.seed)):0,_=l.fade>.02?l.fade:0,v=l.rain>1e-7&&_>.05?Math.min(1,(l.rain/23e-6)**.6)*_:0,y=v>0?Math.min(p-60,e.terrain.extremeInDisc(l.x,l.z,l.foot,!1,96)-30):p;s[t*4]=y,s[t*4+1]=l.foot,s[t*4+2]=l.fall,s[t*4+3]=v,i[t*4]=l.x,i[t*4+1]=l.z,i[t*4+2]=_>0?Math.max(f,v>0?l.foot:0):0,i[t*4+3]=p,a[t*4]=Math.min(m,3530),a[t*4+1]=t*8,a[t*4+2]=d,a[t*4+3]=_,o[t*4]=h,o[t*4+1]=g,o[t*4+2]=l.seed%1e3/1e3,o[t*4+3]=0,_>0&&c++}for(let t=e.clouds.length;t<12;t++)i[t*4+2]=0,s[t*4+3]=0;this.volumeActive=c>0}lobesOf(e,t){t.length=0;let n=Math.min(e.lobes.length,this.maxLobes),r=1-.03*e.squeeze-.035*e.grab*(.5+.5*Math.sin(Q.uTime.value*5)),i=140*e.squeeze,a=e.base-i,o=e.thick*(1-.12*e.squeeze)*(1+.12*e.shake);for(let i=0;i<n;i++){let n=e.lobes[i];t.push({x:e.x+n.x*e.r*r,y:a+n.y*o,z:e.z+n.z*e.r*r,rx:n.rx*e.r*r,ry:n.ry*o,rz:n.rz*e.r*r,shade:n.shade,base:-n.y*o,top:o*.95-n.y*o})}return t}update(e,t,n){this.volumetric&&this._fillVolume(e);let r=this.items;r.length=0;let i=t.getWorldDirection(this._fwd),a=0,o=Q.uSunDir.value;for(let n=0;n<e.clouds.length;n++){let s=e.clouds[n],c=this.lobesOf(s,[]),l=Math.min(1,s.rain/12e-6+.35*s.squeeze);for(let e of c){let n=(e.x-s.x)/s.r,a=(e.y-s.base)/Math.max(s.thick,1)-.3,c=(e.z-s.z)/s.r,u=Math.hypot(n,a,c)||1,d=(n*o.x+a*o.y+c*o.z)/u,f=e.shade*(.34+.66*Math.min(1,Math.max(0,d*.9+.5))),p=(e.x-t.position.x)*i.x+(e.y-t.position.y)*i.y+(e.z-t.position.z)*i.z;r.push({l:e,depth:p,shade:f,load:l,c:s})}if(Q.uClouds.value[n].set(s.x,s.base+s.thick*.4,s.r*.95,s.fade*Math.min(1,.55+l)),s.rain>1e-7&&s.fade>.05){let t=Math.min(s.base-60,e.terrain.extremeInDisc(s.x,s.z,s.foot,!1,96)-30);this.sBase.setXYZW(a,s.x,t,s.z,s.foot);let n=Math.min(1,(s.rain/23e-6)**.6);this.sTop.setXYZW(a,s.base-140*s.squeeze+30,n*s.fade,s.fall,s.seed%97/97),a++}}for(let t=e.clouds.length;t<12;t++)Q.uClouds.value[t].w=0;this.sBase.needsUpdate=!0,this.sTop.needsUpdate=!0,this.shafts.geometry.instanceCount=a,r.sort((e,t)=>t.depth-e.depth);let s=Math.min(r.length,this.max);for(let e=0;e<s;e++){let t=r[e],n=t.l;this.aCenter.setXYZ(e,n.x,n.y,n.z),this.aRadii.setXYZ(e,n.rx,n.ry,n.rz),this.aParams.setXYZW(e,n.base,n.top,t.shade,t.load);let i=t.c.charge>.15||t.c.shake>.2?Math.min(1,t.c.charge*.6+t.c.shake*.5)*(.5+.5*Math.sin(Q.uTime.value*31+t.c.seed)):0;this.aMisc.setXYZW(e,t.c.fade,t.c.seed%1e3/1e3,i,0)}if(this.aCenter.needsUpdate=!0,this.aRadii.needsUpdate=!0,this.aParams.needsUpdate=!0,this.aMisc.needsUpdate=!0,this.mesh.geometry.instanceCount=s,this.boltAge<.5){this.boltAge+=n;let e=this.boltAge/.5;this.boltGain.value=26*(e<.15?1:Math.max(0,1-(e-.15)/.85))*(.6+.4*Math.sin(this.boltAge*90))}else this.boltGain.value=0,this.bolt.geometry.setDrawRange(0,0)}pick(e,t,n){let r=null,i=1/0,a=[];for(let o of n.clouds){this.lobesOf(o,a);for(let n of a){let a=(e.x-n.x)/n.rx,s=(e.y-n.y)/n.ry,c=(e.z-n.z)/n.rz,l=t.x/n.rx,u=t.y/n.ry,d=t.z/n.rz,f=l*l+u*u+d*d,p=a*l+s*u+c*d,m=a*a+s*s+c*c-1,h=p*p-f*m;if(h<0)continue;let g=(-p-Math.sqrt(h))/f;g>0&&g<i&&(i=g,r=o)}}return r?{cloud:r,t:i}:null}strike(e,t,n,r,i,a,o){let s=o*0x9e3779b1>>>0,c=()=>{s=s+0x6d2b79f5>>>0;let e=s;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296},l=0,u=this.bPos.array,d=this.bNext.array,f=this.bSide.array,p=(e,t,n,r,i,a,o,s)=>{if(l>=this.boltMax)return;let c=l*12,p=l*8;u[c]=e,u[c+1]=t,u[c+2]=n,u[c+3]=e,u[c+4]=t,u[c+5]=n,u[c+6]=r,u[c+7]=i,u[c+8]=a,u[c+9]=r,u[c+10]=i,u[c+11]=a;for(let o=0;o<4;o++)d[c+o*3]=o<2?r:e+(r-e)*1.001,d[c+o*3+1]=o<2?i:t+(i-t)*1.001,d[c+o*3+2]=o<2?a:n+(a-n)*1.001;f[p]=-1,f[p+1]=o,f[p+2]=1,f[p+3]=o,f[p+4]=-1,f[p+5]=s,f[p+6]=1,f[p+7]=s,l++},m=(e,t,n,r,i,a,o,s)=>{let l=e,u=t,d=n,f=Math.hypot(r-e,i-t,a-n);for(let h=1;h<=12;h++){let g=h/12,_=(1-Math.abs(2*g-1))*f*.06,v=e+(r-e)*g+(c()-.5)*_,y=t+(i-t)*g+(c()-.5)*_*.4,b=n+(a-n)*g+(c()-.5)*_,x=s*(1-.5*g)+1;if(p(l,u,d,v,y,b,x,x*.96),o>0&&h>2&&h<11&&c()<.22){let e=f*(.12+.2*c());m(v,y,b,v+(c()-.5)*e,y-e*(.5+.5*c()),b+(c()-.5)*e,o-1,x*.5)}l=v,u=y,d=b}};m(e,t,n,r,i,a,2,9),this.bPos.needsUpdate=!0,this.bNext.needsUpdate=!0,this.bSide.needsUpdate=!0,this.bolt.geometry.setDrawRange(0,l*6),this.boltAge=0}},Kd=`
varying vec3 vDir;
void main() {
  vDir = position;
  vec4 p = projectionMatrix * viewMatrix * vec4(position + cameraPosition, 1.0);
  gl_Position = p.xyww;
}
`,qd=`
varying vec3 vDir;
uniform vec3 uSkyZenith;
uniform vec3 uSkyHorizon;
uniform vec3 uFogSun;
uniform vec3 uFogAnti;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec3 uMoonDir;
uniform vec3 uMoonColor;
uniform float uNight;
uniform float uMacro;
uniform float uTime;
uniform float uExposure;
${Kl}
void main() {
  vec3 d = normalize(vDir);
  float t = pow(1.0 - max(d.y, 0.0), 2.6);
  vec2 dh = d.xz / max(length(d.xz), 1e-3);
  vec2 sh = uSunDir.xz / max(length(uSunDir.xz), 1e-3);
  float sa = max(dot(dh, sh), 0.0);
  vec3 hor = mix(uFogAnti, uFogSun, sa * sa);
  vec3 col = mix(uSkyZenith, hor, t);
  col = mix(col, hor * 0.82, smoothstep(0.0, -0.12, d.y));
  float sd = dot(d, uSunDir);
  col += uSunColor * (smoothstep(0.99965, 0.99985, sd) * 26.0 + pow(max(sd, 0.0), 380.0) * 1.1 + pow(max(sd, 0.0), 22.0) * 0.1);
  float md = dot(d, uMoonDir);
  col += uMoonColor * (smoothstep(0.9994, 0.9997, md) * 240.0 + pow(max(md, 0.0), 300.0) * 5.0);
  vec3 sp = d * 190.0;
  vec3 id = floor(sp);
  vec3 f = fract(sp) - 0.5;
  float h = hash13(id);
  float star = step(0.9962, h) * smoothstep(0.38, 0.0, length(f)) * (0.55 + 0.45 * sin(uTime * 1.7 + h * 120.0));
  col += vec3(0.8, 0.86, 1.0) * star * uNight * 0.45 * smoothstep(-0.02, 0.25, d.y);
  gl_FragColor = vec4(col * uExposure * (1.0 - uMacro), 1.0);
}
`,Jd=class{constructor(){this.mesh=new Wr(new di(1,32,16),new xi({vertexShader:Kd,fragmentShader:qd,side:1,depthWrite:!1,depthTest:!0,uniforms:{uSkyZenith:Q.uSkyZenith,uSkyHorizon:Q.uSkyHorizon,uFogSun:Q.uFogSun,uFogAnti:Q.uFogAnti,uSunDir:Q.uSunDir,uSunColor:Q.uSunColor,uMoonDir:Q.uMoonDir,uMoonColor:Q.uMoonColor,uNight:Q.uNight,uMacro:Q.uMacro,uTime:Q.uTime,uExposure:Q.uExposure}})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-10}};function Yd(e,t,n,r){let i=0,a=0,o=0;for(let r=0;r<n.length;r++){let s=n[r],c=1-s.age/s.dur;if(c<=0)continue;let l=s.x1-s.x0,u=s.z1-s.z0,d=l*l+u*u||1,f=((e-s.x0)*l+(t-s.z0)*u)/d;f<0?f=0:f>1&&(f=1);let p=s.x0+l*f-e,m=s.z0+u*f-t,h=Math.exp(-(p*p+m*m)/(2*s.sigma*s.sigma))*c*c;i+=s.ux*h,a+=s.uz*h,h>o&&(o=h)}return r.u=i,r.v=a,r.mag=o,r}var Xd=40960,Zd={u:0,v:0,mag:0},Qd=class{constructor(e){this.f=new Float32Array(Xd),this.tmp=new Float32Array(Xd),this.elev=new Float32Array(Xd),this.gx=new Float32Array(Xd),this.gz=new Float32Array(Xd);for(let t=0;t<160;t++)for(let n=0;n<256;n++)this.elev[t*256+n]=e[(8*t+4)*Nc+8*n+4]*Fc;for(let e=0;e<160;e++)for(let t=0;t<256;t++){let n=e*256+t,r=t>0?n-1:n,i=t<255?n+1:n,a=e>0?n-256:n,o=e<159?n+256:n;this.gx[n]=(this.elev[i]-this.elev[r])/((i-r)*48),this.gz[n]=(this.elev[o]-this.elev[a])/((o-a)/256*48)}}clear(){this.f.fill(0)}add(e,t,n,r){let i=this.f,a=Math.max(0,Math.floor((e-n-X)/48)),o=Math.min(255,Math.floor((e+n-X)/48)),s=Math.max(0,Math.floor((t-n-Z)/48)),c=Math.min(159,Math.floor((t+n-Z)/48)),l=n*n;for(let n=s;n<=c;n++){let s=Z+(n+.5)*48-t;for(let t=a;t<=o;t++){let a=X+(t+.5)*48-e,o=(a*a+s*s)/l;if(o>=1)continue;let c=n*256+t,u=i[c]+r*(1-o)*(1-o);i[c]=u>1?1:u}}}step(e,t,n){let r=this.f,i=this.tmp,a=t.sun||0,o=a<.05,s=o?1/0:1500/(.3+.7*a),c=o?1:Math.exp(-e/s),l=o?.5:0,u=t.windX||0,d=t.windZ||0;for(let t=0;t<160;t++){let a=Z+(t+.5)*48;for(let o=0;o<256;o++){let s=t*256+o,f=X+(o+.5)*48,p=u,m=d,h=0;if(n&&n.length&&(Yd(f,a,n,Zd),p+=Zd.u,m+=Zd.v,h=Zd.mag),l>0){let e=-l*this.gx[s],t=-l*this.gz[s],n=Math.sqrt(e*e+t*t);n>1.2&&(e*=1.2/n,t*=1.2/n),p+=e,m+=t}let g=o-p*e/48,_=t-m*e/48;g<0?g=0:g>254.999&&(g=254.999),_<0?_=0:_>158.999&&(_=158.999);let v=g|0,y=_|0,b=g-v,x=_-y,S=y*256+v,C=(r[S]*(1-b)+r[S+1]*b)*(1-x)+(r[S+256]*(1-b)+r[S+256+1]*b)*x;C*=c,h>0&&(C*=1-.5*h),i[s]=C}}for(let e=0;e<160;e++)for(let t=0;t<256;t++){let n=e*256+t,a=i[n],o=t>0?i[n-1]:a,s=t<255?i[n+1]:a,c=e>0?i[n-256]:a,l=e<159?i[n+256]:a,u=a+.03*((o+s+c+l)*.25-a);r[n]=u>1?1:u<.001?0:u}}sample(e,t){let n=(e-X)/48-.5,r=(t-Z)/48-.5;n<0?n=0:n>254.999&&(n=254.999),r<0?r=0:r>158.999&&(r=158.999);let i=n|0,a=r|0,o=n-i,s=r-a,c=this.f,l=a*256+i;return(c[l]*(1-o)+c[l+1]*o)*(1-s)+(c[l+256]*(1-o)+c[l+256+1]*o)*s}total(){let e=0,t=this.f;for(let n=0;n<Xd;n++)e+=t[n];return e*48*48}},$d=.55;function ef(e){if(e>=1)return 0;if(e<=.55*.55)return 1;let t=(Math.sqrt(e)-$d)/.44999999999999996,n=1-t*t;return n*n}function tf(e){return Math.PI*e*e*.634}var nf=12*Math.SQRT2,rf={nHill:.06,nChan:.035,vMin:.03,vHill:1.2,vSlow:.02,quickFrac:.2,slopeMin:.002,slopeMax:4,fcapRock:15e-7,fcapSoil:6e-6,soilCapMin:.02,soilCapMax:.3,fieldCap:.5,kDrain:1/518400,meltK:.0025/86400,lapse:.0065,snowT:.5,qBase:4e-10,elevRef:2548,elevH:201,wetTauDay:10800,wetTauNight:28800,flowRef:.05,qRef:.05,qMax:40,rainRef:3e-5,probeTau:30},af=[1,1,0,-1,-1,-1,0,1],of=[0,1,1,1,0,-1,-1,-1];function sf(e,t){let n=e-135;for(;n>182.5;)n-=365;for(;n<-182.5;)n+=365;return t*(1+11.4*Math.exp(n/40*-.5*(n/40)))}function cf(e,t,n){let r=(n-e)/(t-e);return r<0?r=0:r>1&&(r=1),r*r*(3-2*r)}var lf=class{constructor(e){this.p=Object.assign({},rf,e.params||{});let t=Hc;this.dt=2,this.time=0,this.stepCount=0,this.d8=e.d8,this.elev=new Float32Array(t),this.down=new Int32Array(t),this.sqrtS=new Float32Array(t),this.rough=new Float32Array(t),this.vBase=new Float32Array(t),this.vSlowK=new Float32Array(t),this.soilNorm=new Float32Array(t),this.snowHold=new Uint8Array(t),this.chan=new Uint8Array(t),this.order=new Int32Array(t),this.snow=new Float32Array(t),this.godSnow=new Float32Array(t),this.soil=new Float32Array(t),this.godSoil=new Float32Array(t),this.surf=new Float32Array(t),this.godSurf=new Float32Array(t),this.slow=new Float32Array(t),this.godSlow=new Float32Array(t),this.rain=new Float32Array(t),this.godRain=new Float32Array(t),this.wetT=new Float32Array(t).fill(-1),this.q=new Float32Array(t),this.flags=new Uint8Array(t),this.rowAct=new Uint8Array(640),this.active=new Int32Array(t),this.out=new Float32Array(t),this.gout=new Float32Array(t),this.outS=new Float32Array(t),this.goutS=new Float32Array(t),this.touched=new Int32Array(t),this.touchFlag=new Uint8Array(t),this.nTouched=0,this.wetList=new Int32Array(t),this.nWet=0,this.snowList=new Int32Array(t),this.nSnow=0,this.snowFlag=new Uint8Array(t),this.drainList=new Int32Array(t),this.nDrain=0,this.drainFlag=new Uint8Array(t),this.packPrev=new Int32Array(t),this.packCur=new Int32Array(t),this.nPackPrev=0,this.packFlag=new Uint8Array(t),this.packMark=new Uint8Array(t),this.extIdx=new Int32Array,this.extScale=new Float64Array,this.extQ=new Float32Array(t),this._qAcc=new Float32Array(t),this.falls=[],this.blend=null,this.fog=new Qd(e.height),this.inflowVolume=0,this.outflowVolume=0,this.rainVolume=0,this.godRainVolume=0,this._build(e)}_build(e){let{d8:t,acc:n,height:r}=e,i=Hc,a=Vc,o=this.p,s=this.elev,c=this.down,l=r;for(let e=0;e<640;e++)for(let t=0;t<a;t++){let n=2*t+1,r=2*e+1,i=0;for(let e=-1;e<=1;e++){let t=e===0?2:1,a=(r+e)*Nc+n;i+=(l[a-1]+2*l[a]+l[a+1])*t}s[e*a+t]=i/16*Fc}let u=new Uint8Array(i);for(let e=0;e<i;e++){let n=t[e];if(c[e]=-1,n>=1&&n<=8){let t=e%a,r=(e-t)/a,i=t+af[n-1],o=r+of[n-1];i>=0&&o>=0&&i<a&&o<640&&(c[e]=o*a+i,u[c[e]]++)}}let d=this.order,f=0,p=0;for(let e=0;e<i;e++)u[e]===0&&(d[p++]=e);for(;f<p;){let e=c[d[f++]];e>=0&&--u[e]===0&&(d[p++]=e)}if(p!==i)throw Error(`D8 network contains a cycle`);let m=new Float64Array(i),h=new Float64Array(i),g=[],_=[];for(let e=0;e<i;e++){let t=d[e];m[t]+=144;let r=c[t];r>=0&&(m[r]+=m[t]);let i=n[t]-m[t]-h[t],a=i>1e3?i:0;a>0&&(g.push(t),_.push(a)),r>=0&&(h[r]+=h[t]+a)}this.extIdx=Int32Array.from(g),this.extArea=Float64Array.from(_),this.extTotalArea=_.reduce((e,t)=>e+t,0);let v=e.inflows||[],y=new Float64Array(g.length);for(let e=0;e<g.length;e++){let t=g[e],n=t%a,r=(t-n)/a,i=1e18,c=s[t]+350;for(let e of v){let a=e.at?e.at.sim:e.sim,o=a[0]-n,l=a[1]-r,u=o*o+l*l;u<i&&(i=u,c=Number.isFinite(e.meanElev_m)?e.meanElev_m:s[t]+350)}y[e]=_[e]*Math.exp((c-o.elevRef)/o.elevH)}this.extScale=y;for(let e=0;e<640;e++)for(let r=0;r<a;r++){let i=e*a+r,l=r>0?i-1:i,u=r<a-1?i+1:i,d=e>0?i-a:i,f=e<639?i+a:i,p=(s[u]-s[l])/((u-l)*12),m=(s[f]-s[d])/((f-d)/a*12),h=Math.sqrt(p*p+m*m),g=1.25-3.2*h;g>1&&(g=1),s[i]>2300&&(g*=.6),(h>.7||g<0)&&(g=0),this.soilNorm[i]=g;let _=1.35-2.4*h;_>1?_=1:_<.1&&(_=.1),this.snowHold[i]=Math.round(_*255);let v=c[i],y=o.slopeMin;v>=0&&(y=(s[i]-s[v])/(t[i]&1?12:nf),y<o.slopeMin?y=o.slopeMin:y>o.slopeMax&&(y=o.slopeMax));let b=Math.sqrt(y);this.sqrtS[i]=b;let x=n[i]*1e-6,S=+(x>=.02);this.chan[i]=S;let C=cf(Math.log10(.03),Math.log10(.4),Math.log10(x>1e-6?x:1e-6));this.rough[i]=o.nHill+(o.nChan-o.nHill)*C,this.vBase[i]=S?o.vMin:o.vHill*Math.min(2,Math.max(.5,b/.35)),this.vSlowK[i]=o.vSlow*(.6+.4*Math.min(2,b/.3))}for(let e=0;e<this.extIdx.length;e++){let t=this.extIdx[e];this.chan[t]=1,this.rough[t]=o.nChan,this.vBase[t]=o.vMin}}_depthFor(e,t){if(e<=0)return 0;let n=this.p,r=this.sqrtS[t],i=this.rough[t],a=(e*i/(12*r))**.6;for(let t=0;t<2;t++)a=e/(12*(n.vMin+Math.cbrt(a*a)*r/i));return a}_steadyBaseflow(e,t){let n=this._qAcc;n.fill(0);let r=this.order,i=this.chan,a=this.down,o=this.extQ;for(let t=0;t<this.extIdx.length;t++)o[this.extIdx[t]]=e*this.extScale[t];for(let e=0;e<Hc;e++){let s=r[e];if(i[s]===0)continue;let c=n[s]+o[s];t[s]=this._depthFor(c,s);let l=a[s];l>=0&&(n[l]+=c)}}setSeason(e,t){let n=Hc,r=Vc,i=this.elev,a=new Float32Array(n),o=new Float32Array(n),s=Wl(e);for(let t=0;t<640;t++)for(let n=0;n<r;n++){let c=t*r+n,l=n>0?c-1:c,u=n<r-1?c+1:c,d=t>0?c-r:c,f=t<639?c+r:c,p=(i[u]-i[l])/((u-l)*12),m=(i[f]-i[d])/((f-d)/r*12);a[c]=Hl(i[c],Math.sqrt(p*p+m*m),e),o[c]=s*(this.p.soilCapMin+(this.p.soilCapMax-this.p.soilCapMin)*this.soilNorm[c])}let c=new Float32Array(n);if(this._steadyBaseflow(sf(e,this.p.qBase),c),this.doy=e,t>0)this.blend={t:0,dur:t,snowT:a,soilT:o,baseT:c};else{this.blend=null;for(let e=0;e<n;e++)if(this.snow[e]=a[e],this.godSnow[e]=0,this.soil[e]=o[e],this.godSoil[e]=0,this.chan[e]){this.surf[e]=c[e],this.godSurf[e]=0;let t=c[e];this.q[e]=t>0?t*(this.p.vMin+Math.cbrt(t*t)*this.sqrtS[e]/this.rough[e])*12:0,c[e]>0&&(this.flags[e]=1,this.rowAct[e/r|0]=1)}this._rebuildSnowList();for(let e of this.falls)e.q=this.q[e.brink],e.qRaw=e.q,e.foot>=0&&(e.qFoot=this.q[e.foot],e.qFootRaw=e.qFoot)}}_rebuildSnowList(){let e=0,t=this.snow;for(let n=0;n<Hc;n++)t[n]>0?(this.snowList[e++]=n,this.snowFlag[n]=1):(this.snowFlag[n]=0,this.godSnow[n]=0);this.nSnow=e}setFalls(e){let t=Vc;this.falls=e.map(e=>({id:e.id,brink:e.brink.sim[1]*t+e.brink.sim[0],foot:e.foot?e.foot.sim[1]*t+e.foot.sim[0]:-1,q:0,god:0,qFoot:0,godFoot:0,qRaw:0,qFootRaw:0}))}addFog(e,t,n,r){this.fog.add(e,t,n,r)}step(e,t){let n=this.dt,r=this.p,i=Vc,a=this.elev,o=this.down,s=this.d8,c=this.sqrtS,l=this.rough,u=this.vBase,d=this.vSlowK,f=this.chan,p=this.soilNorm,m=this.snow,h=this.godSnow,g=this.soil,_=this.godSoil,v=this.surf,y=this.godSurf,b=this.slow,x=this.godSlow,S=this.rain,C=this.godRain,w=this.wetT,T=this.flags,E=this.rowAct,D=this.active,O=this.out,k=this.gout,A=this.outS,j=this.goutS,M=this.q,N=this.touched,P=this.touchFlag,F=this.wetList,ee=this.snowList,te=this.snowFlag,ne=this.drainList,re=this.drainFlag,ie=this.time+=n;this.stepCount++;let ae=!(this.stepCount&3),oe=n*4;for(let e=0;e<this.nTouched;e++){let t=N[e];S[t]=0,C[t]=0,P[t]=0}let se=0;if(e)for(let t=0;t<e.length;t++){let n=e[t];if(!(n.rate>0))continue;let r=n.r,a=r*r,o=Math.max(0,Math.floor((n.x-r-X)/12)),s=Math.min(i-1,Math.floor((n.x+r-X)/12)),c=Math.max(0,Math.floor((n.z-r-Z)/12)),l=Math.min(639,Math.floor((n.z+r-Z)/12));for(let e=c;e<=l;e++){let t=Z+(e+.5)*12-n.z;for(let r=o;r<=s;r++){let o=X+(r+.5)*12-n.x,s=(o*o+t*t)/a;if(s>=1)continue;let c=ef(s),l=e*i+r;S[l]+=n.rate*c,C[l]+=n.rate*n.god*c,T[l]=1,E[e]=1,P[l]===0&&(P[l]=1,N[se++]=l)}}}this.nTouched=se;let I=t.t1200,ce=r.meltK*n,le=r.snowT,ue=r.soilCapMin,de=r.soilCapMax-r.soilCapMin,fe=r.fcapRock,pe=r.fcapSoil,me=r.fieldCap,he=r.lapse,ge=r.quickFrac,_e=this.nWet,ve=this.nSnow,ye=this.nDrain,be=0,xe=0,Se=0;for(let e=0;e<640;e++){if(E[e]===0)continue;E[e]=0;let t=e*i;for(let e=0;e<i;e++){let r=t+e;if(T[r]===0)continue;let i=S[r],E=v[r],N=b[r];if(i===0&&E===0&&(N===0&&(T[r]=0),N===0||!ae))continue;D[be++]=r;let P=0,se=0;i>0&&(xe+=i*n,Se+=C[r]*n);let Ce=I-he*(a[r]-Il),we=m[r];if(i>0||we>0){if(Ce<le)i>0&&(P=i*n,se=C[r]*n,h[r]=(h[r]*we+se)/(we+P),we+=P,m[r]=we,te[r]===0&&(te[r]=1,ee[ve++]=r));else if(i>0&&(P=i*n,se=C[r]*n),we>0){let e=ce*Ce;e>we&&(e=we);let t=h[r]*e;we-=e,m[r]=we,we<=1e-7&&(m[r]=0,h[r]=0),P+=e,se+=t}}if(P>0){let e=p[r],t=ue+de*e,i=g[r],a=(fe+pe*e)*n*(1-i/t*.6);a>P&&(a=P);let o=a/P;g[r]=i+a,_[r]+=se*o,P-=a,se*=1-o,f[r]?(E+=P,y[r]+=se):(E+=P*ge,y[r]+=se*ge,N+=P*(1-ge),x[r]+=se*(1-ge)),g[r]>me*t&&re[r]===0&&(re[r]=1,ne[ye++]=r)}i>0&&(w[r]<0&&(F[_e++]=r),w[r]=ie),v[r]=E,b[r]=N;let Te=0,Ee=0,De=0,Oe=0,ke=o[r];if(E>1e-9){if(ke>=0){let e=s[r]&1?12:nf,t=(u[r]+Math.cbrt(E*E)*c[r]/l[r])*n/e;t>1&&(t=1),Te=E*t,Ee=y[r]*t}else Te=E,Ee=y[r]}if(N>1e-9&&ae){if(ke>=0){let e=s[r]&1?12:nf,t=d[r]*oe/e;t>1&&(t=1),De=N*t,Oe=x[r]*t}else De=N,Oe=x[r]}O[r]=Te,k[r]=Ee,A[r]=De,j[r]=Oe,M[r]=(Te+De)*(144/n)}}this.nWet=_e,this.nSnow=ve,this.nDrain=ye,this.rainVolume+=xe*144,this.godRainVolume+=Se*144;for(let e=0;e<be;e++){let t=D[e],n=o[t],r=O[t],a=A[t],s=v[t],c=y[t],l=b[t],u=x[t];r>0&&(s-=r,c-=k[t],s<=1e-9?(s=0,c=0):c<0&&(c=0),v[t]=s,y[t]=c,n>=0?(v[n]+=r,y[n]+=k[t]):this.outflowVolume+=r*144),a>0&&(l-=a,u-=j[t],l<=1e-9?(l=0,u=0):u<0&&(u=0),b[t]=l,x[t]=u,n>=0?f[n]?(v[n]+=a,y[n]+=j[t]):(b[n]+=a,x[n]+=j[t]):this.outflowVolume+=a*144),n>=0&&(r>0||a>0)&&(T[n]=1,E[n/i|0]=1),s===0&&l===0&&S[t]===0&&(T[t]=0)}let Ce=t.qFactor,we=this.extIdx,Te=this.extScale;for(let e=0;e<we.length;e++){let t=we[e],r=Ce*Te[e]*n/144;v[t]+=r,T[t]=1,E[t/i|0]=1,this.inflowVolume+=r*144}if(this.stepCount%30==0){let e=n*30;this._sweepSnow(e,I),this._sweepDrain(e)}let Ee=this.blend;if(Ee&&this.stepCount%3==0){Ee.t+=n*3;let e=Ee.t>=Ee.dur,t=e?1:1-Math.exp(-n*3*5/Ee.dur);for(let e=0;e<Hc;e++){let n=Ee.snowT[e];if(n>0||m[e]>0){let r=m[e]+(n-m[e])*t;r<1e-6&&(r=0),m[e]=r,h[e]=0}g[e]+=(Ee.soilT[e]-g[e])*t,_[e]=0,f[e]&&(v[e]+=(Ee.baseT[e]-v[e])*t,y[e]*=1-t)}if(e){for(let e=0;e<Hc;e++)f[e]&&Ee.baseT[e]>0&&(T[e]=1,E[e/i|0]=1);this._rebuildSnowList(),this.blend=null}}if(this.stepCount%4==0&&this.fog.step(n*4,t,t.gusts),this.falls.length){let e=1-Math.exp(-n/r.probeTau);for(let t=0;t<this.falls.length;t++){let n=this.falls[t],r=n.brink,i=M[r],a=O[r]>0?k[r]/O[r]:0;if(n.qRaw=i,n.q+=(i-n.q)*e,n.god+=(a-n.god)*e,n.foot>=0){let t=n.foot,r=M[t],i=O[t]>0?k[t]/O[t]:0;n.qFootRaw=r,n.qFoot+=(r-n.qFoot)*e,n.godFoot+=(i-n.godFoot)*e}}}}_addSurface(e,t,n){if(this.chan[e])this.surf[e]+=t,this.godSurf[e]+=n;else{let r=this.p.quickFrac;this.surf[e]+=t*r,this.godSurf[e]+=n*r,this.slow[e]+=t*(1-r),this.godSlow[e]+=n*(1-r)}this.flags[e]=1,this.rowAct[e/Vc|0]=1}_sweepSnow(e,t){let n=this.snow,r=this.godSnow,i=this.snowList,a=this.nSnow,o=this.elev,s=this.p.lapse,c=this.p.meltK*e,l=this.p.snowT,u=0;for(let e=0;e<a;e++){let a=i[e],d=n[a];if(d<=0)continue;let f=t-s*(o[a]-Il);if(f>l){let e=c*(f-l);e>d&&(e=d);let t=r[a]*e,i=d-e;i<=1e-7?(n[a]=0,r[a]=0):n[a]=i,this._addSurface(a,e,t)}n[a]>0?i[u++]=a:this.snowFlag[a]=0}this.nSnow=u}_sweepDrain(e){let t=this.soil,n=this.godSoil,r=this.drainList,i=this.nDrain,a=this.soilNorm,o=this.p,s=o.soilCapMax-o.soilCapMin,c=0;for(let l=0;l<i;l++){let i=r[l],u=o.fieldCap*(o.soilCapMin+s*a[i]),d=t[i];if(d>u){let a=o.kDrain*(d-u)*e;a>d-u&&(a=d-u);let s=n[i]/d;t[i]=d-a,this._addSurface(i,a,a*s),t[i]>u+1e-9?r[c++]=i:this.drainFlag[i]=0}else this.drainFlag[i]=0}this.nDrain=c}pack(e,t,n){let r=this.p,i=this.time,a=(n.sun||0)>.05?r.wetTauDay:r.wetTauNight,o=this.surf,s=this.godSurf,c=this.slow,l=this.godSlow,u=this.q,d=this.wetT,f=this.flags,p=this.packFlag,m=this.packMark,h=this.packPrev,g=this.packCur,_=1/Math.log(1+r.qMax/r.qRef),v=1/r.flowRef,y=r.soilCapMin,b=r.soilCapMax-r.soilCapMin,x=this.wetList,S=this.nWet,C=0,w=0;for(let t=0;t<S;t++){let n=x[t],r=i-d[n];if(r>=a){d[n]=-1;continue}x[C++]=n;let o=1-r/a,s=n*4;e[s+2]=o*255,p[n]=1,m[n]===0&&(m[n]=1,g[w++]=n)}this.nWet=C;for(let t=0;t<640;t++)for(let n=0;n<Vc;n++){let i=t*Vc+n;if(f[i]===0)continue;let a=o[i]+c[i],d=i*4,h=0;if(a>0){let t=Math.sqrt(a*v);e[d]=t>=1?255:t*255;let n=(s[i]+l[i])/a;e[d+1]=(n>=1?1:n)*255,e[d]>0&&(h=1)}else e[d]=0,e[d+1]=0;let y=u[i];if(y>0){let t=Math.log(1+y/r.qRef)*_;e[d+3]=(t>=1?1:t)*255,e[d+3]>0&&(h=1)}else e[d+3]=0;e[d+2]>0&&(h=1),p[i]=h,m[i]===0&&(m[i]=1,g[w++]=i)}for(let t=0;t<this.nPackPrev;t++){let n=h[t];if(m[n]===0&&p[n]===1){let t=n*4;e[t]=0,e[t+1]=0,e[t+2]=0,e[t+3]=0,p[n]=0}}for(let e=0;e<w;e++)m[g[e]]=0;this.packCur=h,this.packPrev=g,this.nPackPrev=w;let T=this.snow,E=this.rain,D=this.soil,O=this.soilNorm,k=this.snowHold,A=this.fog.f,j=1/r.rainRef,M=Vc>>1;for(let e=0;e<320;e++)for(let n=0;n<M;n++){let r=2*e*Vc+2*n,i=(e*M+n)*4,a=((T[r]+T[r+1]+T[r+Vc]+T[r+Vc+1])*.25-.003)/.027;a=a<0?0:a>1?1:a,a=a*a*(3-2*a),t[i]=a*k[r];let o=(E[r]+E[r+1]+E[r+Vc]+E[r+Vc+1])*.25,s=Math.sqrt(o*j);t[i+1]=(s>=1?1:s)*255;let c=(n+.5)*.5-.5,l=(e+.5)*.5-.5,u=c|0,d=l|0;u>254&&(u=254),d>158&&(d=158);let f=c-u,p=l-d,m=d*256+u;t[i+2]=((A[m]*(1-f)+A[m+1]*f)*(1-p)+(A[m+256]*(1-f)+A[m+257]*f)*p)*255;let h=y+b*O[r],g=h>0?D[r]/h:0;t[i+3]=(g>=1?1:g<0?0:g)*255}}totals(){let e=0,t=0,n=0,r=0;for(let i=0;i<Hc;i++)e+=this.snow[i],t+=this.soil[i],n+=this.surf[i]+this.slow[i],r+=this.godSurf[i]+this.godSlow[i];return{snow:e*144,soil:t*144,surf:n*144,godSurf:r*144,inflow:this.inflowVolume,outflow:this.outflowVolume,rain:this.rainVolume,godRain:this.godRainVolume,time:this.time}}probeFalls(){let e={};for(let t of this.falls)e[t.id]={q:t.q,godShare:t.god,qFoot:t.qFoot,godShareFoot:t.godFoot,qRaw:t.qRaw,qFootRaw:t.qFootRaw};return e}},uf=8,df=5;function ff(e,t,n,r){let i=Math.floor(t/r)*r,a=Math.floor(n/r)*r,o=(t-i)/r,s=(n-a)/r,c=Math.min(Nc-1,i+r),l=Math.min(Pc-1,a+r),u=e[a*Nc+i]*Fc,d=e[a*Nc+c]*Fc,f=e[l*Nc+i]*Fc,p=e[l*Nc+c]*Fc;return o+s<=1?u+(d-u)*o+(f-u)*s:p+(f-p)*(1-o)+(d-p)*(1-s)}function pf(e,t,n){let r=e.length,i=new Float32Array(r);for(let n=0;n<r;n++){let a=-1/0;for(let i=Math.max(0,n-t);i<=Math.min(r-1,n+t);i++)a=Math.max(a,e[i]);i[n]=a}let a=new Float32Array(r);for(let e=0;e<r;e++){let t=0,o=0;for(let a=Math.max(0,e-n);a<=Math.min(r-1,e+n);a++)t+=i[a],o++;a[e]=t/o}return a}var mf=`
attribute vec3 aTangent;
attribute vec4 aInfo;
attribute float aLayer;
attribute vec2 aDrop;
uniform float uFlow[12];
uniform float uPixelAngle;
uniform float uMacro;
varying vec3 vWorld;
varying vec3 vTangent;
varying vec4 vInfo;
varying float vQ;
varying float vLayer;
varying vec3 vFall;
varying vec2 vDrop;
void main() {
  int fi = int(aInfo.w + 0.5);
  float q = uFlow[fi];
  float strength = smoothstep(0.015, 0.25, q);
  float wPhys = clamp(4.2 * sqrt(q), 0.6, 26.0);
  vec3 toCam = cameraPosition - position;
  float dist = length(toCam);
  float wMin = dist * uPixelAngle * (1.5 + 3.3 * strength) * mix(0.7, 1.0, uMacro);
  vec3 side = cross(aTangent, toCam);
  float sl = length(side);
  side = sl > 1e-4 ? side / sl : vec3(1.0, 0.0, 0.0);
  // Layer 0 is the body of the fall, 1 a fast narrow core in front, 2 a wide soft veil against the rock.
  // Every layer spreads on the way down: narrow and glassy at the brink, a broad plume at the foot.
  float f = clamp(aDrop.x, 0.0, 1.0);
  float wk = aLayer < 0.5 ? mix(0.78, 1.3, f) : (aLayer < 1.5 ? mix(0.4, 0.72, f) : mix(1.0, 2.8, f));
  float body = 0.5 * max(wPhys, wMin);
  vec3 p = position + side * aInfo.x * body * wk;
  p += vec3(aTangent.x, 0.0, aTangent.z) * (aLayer < 0.5 ? 0.0 : (aLayer < 1.5 ? 1.6 : -0.8));
  vWorld = p;
  vTangent = aTangent;
  vInfo = aInfo;
  vQ = q;
  vLayer = aLayer;
  // Half-width of this layer, half-width of the body, distance to the camera.
  vFall = vec3(body * wk, body, dist);
  vDrop = aDrop;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}
`,hf=`
varying vec3 vWorld;
varying vec3 vTangent;
varying vec4 vInfo;
varying float vQ;
varying float vLayer;
varying vec3 vFall;
varying vec2 vDrop;
uniform vec4 uTankRect;
uniform sampler2D uNoiseTex;
${Kl}
${Jl}
void main() {
  float strength = smoothstep(0.015, 0.25, vQ);
  float core = step(0.5, vLayer) * (1.0 - step(1.5, vLayer));
  float veil = step(1.5, vLayer);
  float u = vInfo.x;
  float px = vFall.z * uPixelAngle;
  float rel = vFall.x / max(vFall.y, 1e-3);
  float bodyW = 2.0 * vFall.y;
  // Time of free fall from the brink of this drop: the strands stretch as the water accelerates.
  float tau = sqrt(max(vDrop.y, 0.0) * 0.204);
  float t = uTime * (0.5 + 0.5 * strength) * (1.0 + 0.6 * core) * (1.0 - 0.45 * veil);
  float sx = u * rel * 0.14 + 0.11 + vLayer * 0.37;
  float s1 = texture2D(uNoiseTex, vec2(sx, (tau - t) * 0.045)).r;
  float s2 = texture2D(uNoiseTex, vec2(sx * 3.6 + 0.5, (tau - t) * 0.16)).g;
  // Strands finer than a pixel melt into their mean, so a distant fall is a clean white ribbon.
  // The noise lattice is 1/32 of the texture wide; the body spans 9 cells of s1 and 32 of s2.
  float a1 = smoothstep(0.2, 0.6, px / (bodyW * 0.11));
  float a2 = smoothstep(0.2, 0.6, px / (bodyW * 0.03));
  s1 = mix(s1, 0.62, a1);
  s2 = mix(s2, 0.5, a2);
  float strands = smoothstep(0.2 + 0.5 * (1.0 - strength), 0.78, s1 * 0.6 + s2 * 0.4);
  // Glassy sheet at the brink, breaking into strands below it.
  strands = mix(mix(0.9, strands, smoothstep(0.0, 0.15, vDrop.x)), 0.9, a1 * strength);
  float edge = 1.0 - smoothstep(0.3 + 0.3 * s1, 1.0, abs(u));
  float reach = mix(0.5, 1.0, smoothstep(0.03, 0.6, vQ));
  float breakup = 1.0 - smoothstep(reach - 0.3, reach, vInfo.z) * (1.0 - strength) * 0.9;
  float alpha = strands * edge * breakup * mix(0.5, 0.97, strength);
  alpha = mix(alpha, strands * edge * breakup * mix(0.3, 0.85, strength), core);
  alpha = mix(alpha, edge * breakup * mix(0.1, 0.42, strength) * (0.55 + 0.45 * s1) * smoothstep(0.0, 0.12, vDrop.x), veil);
  if (alpha < 0.01) discard;
  vec2 uv = (vWorld.xz - uTankRect.xy) * uTankRect.zw;
  vec3 toCam = normalize(cameraPosition - vWorld);
  // A plume scatters light from every side: it is sunlit when the cliff it falls down faces the sun.
  vec3 F = normalize(vec3(vTangent.x, 0.0, vTangent.z) + vec3(1e-4, 0.0, 0.0));
  float ndl = 0.35 + 0.65 * clamp(dot(F, uSunDir) * 0.6 + 0.5, 0.0, 1.0);
  float back = pow(max(dot(-toCam, uSunDir), 0.0), 4.0);
  float sh = sunShadow(vWorld, uv, vec3(0.0, 1.0, 0.0));
  float cs = cloudShadow(vWorld);
  vec3 col = vec3(0.84, 0.87, 0.9) * (uSunColor * (ndl + 0.6 * back) * sh * cs + ambientLight(vec3(0.0, 0.4, 0.0)) * 2.3 + uMoonColor * 1.6);
  if (uMacro < 0.5) col = aerial(col, vWorld);
  gl_FragColor = vec4(col * uExposure, alpha);
}
`,gf=`
attribute vec3 aBase;
attribute vec4 aSeed;
attribute float aFall;
attribute float aScale;
uniform float uFlow[12];
uniform float uPixelAngle;
uniform float uMacro;
uniform float uTime;
varying vec2 vUv;
varying float vA;
varying vec3 vWorld;
void main() {
  int fi = int(aFall + 0.5);
  float strength = smoothstep(0.04, 1.1, uFlow[fi]);
  float life = fract(uTime * (0.035 + 0.03 * aSeed.x) + aSeed.y);
  float ang = aSeed.z * 6.2831853;
  // The spray of a tall drop billows higher and wider than that of a short step.
  float spread = (4.0 + 10.0 * aSeed.w) * (0.3 + life) * aScale;
  vec3 c = aBase + vec3(cos(ang), 0.0, sin(ang)) * spread;
  c.y += 2.0 + 16.0 * life * (0.5 + aSeed.x) * aScale;
  float size = (4.0 + 13.0 * life) * (0.7 + 0.6 * aSeed.w) * mix(1.0, aScale, 0.75);
  vec3 toCam = cameraPosition - c;
  float dist = length(toCam);
  float s = max(size, dist * uPixelAngle * (2.0 + 5.0 * strength));
  vec3 dir = toCam / max(dist, 1e-3);
  vec3 right = normalize(cross(vec3(0.0, 1.0, 0.0), dir));
  vec3 up = cross(dir, right);
  vec3 p = c + (right * position.x + up * position.y) * s;
  vUv = position.xy;
  vWorld = p;
  vA = strength * smoothstep(0.0, 0.12, life) * (1.0 - life) * mix(0.3, 0.4, uMacro) / aScale;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}
`,_f=`
varying vec2 vUv;
varying float vA;
varying vec3 vWorld;
uniform vec4 uTankRect;
uniform sampler2D uNoiseTex;
${Kl}
${Jl}
void main() {
  float d = length(vUv);
  float n = texture2D(uNoiseTex, vUv * 0.21 + vec2(vWorld.x, vWorld.z) * 0.004 + uTime * 0.01).r;
  float a = (1.0 - smoothstep(0.15, 1.0, d)) * (0.55 + 0.45 * n) * vA;
  if (a < 0.004) discard;
  vec2 uv = (vWorld.xz - uTankRect.xy) * uTankRect.zw;
  float sh = sunShadow(vWorld, uv, vec3(0.0, 1.0, 0.0));
  float cs = cloudShadow(vWorld);
  vec3 col = vec3(0.8, 0.82, 0.85) * (uSunColor * 0.55 * sh * cs + ambientLight(vec3(0.0, 1.0, 0.0)) * 1.7 + uMoonColor * 1.4);
  if (uMacro < 0.5) col = aerial(col, vWorld);
  gl_FragColor = vec4(col * uExposure, a);
}
`,vf=`
attribute vec3 aCenter;
attribute vec3 aDir;
attribute vec3 aSide;
attribute float aSlope;
uniform sampler2D uSimA;
uniform float uLogMax;
uniform float uQRef;
varying vec3 vWorld;
varying float vSide;
varying float vQ;
varying vec2 vFlow;
varying float vSlope;
void main() {
  float lq = texture2D(uSimA, aSide.yz).a;
  float q = (exp(lq * uLogMax) - 1.0) * uQRef;
  float w = clamp(6.0 * sqrt(q), 0.0, 30.0) * 0.5;
  vec3 p = aCenter + vec3(-aDir.z, 0.0, aDir.x) * aSide.x * w + vec3(0.0, 0.35, 0.0);
  vWorld = p;
  vSide = aSide.x;
  vQ = q;
  vFlow = aDir.xz;
  vSlope = aSlope;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}
`,yf=`
varying vec3 vWorld;
varying float vSide;
varying float vQ;
varying vec2 vFlow;
varying float vSlope;
uniform vec4 uTankRect;
uniform sampler2D uSimB;
uniform sampler2D uNoiseTex;
uniform vec3 uSkyZenith;
uniform vec3 uSkyHorizon;
uniform float uAirTemp;
${Kl}
${Jl}
void main() {
  // A trickle is left to the wet sheen on the ground; the ribbon starts where there is a stream.
  float edge = (1.0 - smoothstep(0.55, 1.0, abs(vSide))) * smoothstep(0.03, 0.35, vQ);
  if (edge < 0.01) discard;
  vec2 uv = (vWorld.xz - uTankRect.xy) * uTankRect.zw;
  vec3 V = normalize(cameraPosition - vWorld);
  vec2 fd = normalize(vFlow + vec2(1e-4));
  vec2 fp = vec2(dot(vWorld.xz, fd), dot(vWorld.xz, vec2(-fd.y, fd.x)));
  float speed = 0.2 + 0.25 * min(1.0, sqrt(vQ) * 0.4);
  float px = length(cameraPosition - vWorld) * uPixelAngle;
  float rip = 1.0 - smoothstep(0.05, 0.5, px);
  float n1 = texture2D(uNoiseTex, fp / vec2(15.0, 9.0) + vec2(-uTime * speed, 0.0)).r;
  // Foam is drawn out along the current, and melts into its mean when it is finer than a pixel.
  float n2 = mix(0.5, texture2D(uNoiseTex, fp / vec2(7.0, 2.2) + vec2(-uTime * speed * 2.0, 0.3)).g, 1.0 - smoothstep(0.5, 2.0, px / 2.2));
  vec3 N = normalize(vec3(((n1 - 0.5) * 0.4 + (n2 - 0.5) * 0.25) * rip, 1.0, (n2 - 0.5) * 0.4 * rip));
  float fres = 0.02 + 0.98 * pow(1.0 - max(dot(N, V), 0.0), 5.0);
  vec3 R = reflect(-V, N);
  float sa = max(dot(normalize(R.xz + vec2(1e-4)), normalize(uSunDir.xz + vec2(1e-4))), 0.0);
  vec3 skyRefl = mix(mix(uFogAnti, uFogSun, sa * sa), uSkyZenith, pow(clamp(R.y, 0.0, 1.0), 0.6));
  float sh = sunShadow(vWorld, uv, vec3(0.0, 1.0, 0.0));
  float cs = cloudShadow(vWorld);
  vec3 Hh = normalize(V + uSunDir);
  float spec = pow(max(dot(N, Hh), 0.0), 240.0) * sh * cs;
  vec3 body = vec3(0.012, 0.024, 0.02) * (uSunColor * 0.5 * sh * cs + ambientLight(vec3(0.0, 1.0, 0.0)));
  float foam = smoothstep(0.6, 0.9, n1 * 0.6 + n2 * 0.5) * smoothstep(0.5, 3.0, vQ) * 0.45;
  // Whitewater where the channel is steep and the discharge is high: streaks with dark water between them.
  float rapid = smoothstep(0.035, 0.11, vSlope) * smoothstep(0.25, 1.6, vQ);
  foam = clamp(foam + rapid * smoothstep(0.3, 0.75, n2 * 0.75 + n1 * 0.35), 0.0, 1.0);
  vec3 col = mix(body, skyRefl * 0.85, fres * 0.7) + uSunColor * spec * 7.0 + vec3(0.62, 0.65, 0.68) * foam * (uSunColor * sh * cs * 0.7 + ambientLight(vec3(0.0, 1.0, 0.0)) * 1.4);
  /* Rain rings on the surface. */
  float rain = texture2D(uSimB, uv).g * smoothstep(0.0, 1.5, uAirTemp - 0.0065 * (vWorld.y - 1200.0));
  if (rain > 0.02) {
    vec2 g = vWorld.xz / 2.2;
    vec2 id = floor(g);
    vec2 f = fract(g) - 0.5;
    float ph = fract(uTime * 1.3 + hash12(id) * 7.0);
    float ring = smoothstep(0.06, 0.0, abs(length(f) - ph * 0.45)) * (1.0 - ph);
    col += vec3(0.5, 0.55, 0.6) * ring * rain * 0.35 * (uSunColor * sh + ambientLight(vec3(0.0, 1.0, 0.0)));
  }
  col = aerial(col, vWorld);
  gl_FragColor = vec4(col * uExposure, edge);
}
`,bf=`
attribute vec3 aSeed;
uniform float uTime;
uniform vec3 uBox;
uniform float uSpeed;
uniform float uLength;
uniform float uPixelAngle;
uniform vec2 uWind;
varying float vA;
void main() {
  vec3 p = aSeed * uBox;
  p.y -= uTime * uSpeed * (0.85 + 0.3 * aSeed.x);
  p.xz += uWind * uTime;
  p = mod(p - cameraPosition, uBox) - uBox * 0.5 + cameraPosition;
  vec3 fall = normalize(vec3(uWind.x, -uSpeed, uWind.y));
  vec3 toCam = cameraPosition - p;
  vec3 side = normalize(cross(fall, toCam));
  float dist = length(toCam);
  float w = max(0.012, dist * uPixelAngle * 0.7);
  vec3 q = p - fall * position.y * uLength * (0.7 + 0.6 * aSeed.z) + side * position.x * w;
  vA = (1.0 - smoothstep(uBox.x * 0.3, uBox.x * 0.5, dist)) * (0.5 + 0.5 * aSeed.y) * smoothstep(0.8, 3.5, dist);
  gl_Position = projectionMatrix * viewMatrix * vec4(q, 1.0);
}
`,xf=`
varying float vA;
uniform vec3 uTint;
uniform float uGain;
void main() {
  gl_FragColor = vec4(uTint, vA * uGain);
}
`,Sf=class{constructor(e,t){this.group=new vn;let n=e.meta.waterfalls.list.filter(e=>e.path);this.fallIds=n.map(e=>e.id),this.flow=new Float32Array(12);{let t=[],r=[],i=[],a=[],o=[],s=[],c=0,l=e.terrain,u=l.hq,d=(e,t)=>{let n=(e-X)/6,r=(t-Z)/6;return n<0?n=0:n>2047.9999&&(n=Nc-1.0001),r<0?r=0:r>1279.9999&&(r=Pc-1.0001),Math.max(l.heightAt(e,t),ff(u,n,r,1),ff(u,n,r,2))};n.forEach((e,n)=>{let u=e.path.map(e=>new G(e[0],e[1],e[2])),f=[],p=[];for(let e=0;e<u.length-1;e++){let t=u[e],n=u[e+1],r=new G().subVectors(n,t),i=Math.max(1,Math.ceil(r.length()/uf));r.normalize();let a=r.x,o=r.z,s=Math.hypot(a,o);s>.12?(a/=s,o/=s):p.length?(a=p[p.length-1][0],o=p[p.length-1][1]):(a=0,o=1);for(let e=0;e<i;e++)f.push(new G().lerpVectors(t,n,e/i)),p.push([a,o])}f.push(u[u.length-1].clone()),p.push(p[p.length-1]);let m=f.length,h=new Float32Array(m),g=new Float32Array(m);for(let e=0;e<m;e++){let t=f[e],n=p[e][0],r=p[e][1],i=3.5,a=0,o=1,s=-1/0;for(;;){let e=t.x+n*i,c=t.z+r*i;o=Math.max(.25,l.normalAt(e,c,6)[1]),a=1/0;for(let i=0;i<=8;i+=4)a=Math.min(a,t.y+2.5-d(e+n*i,c+r*i));if(a*o>=df||i>=14||a-s<.4)break;s=a,i+=1}h[e]=i,g[e]=a*o>=df?2.5:Math.max(2.5,df/o+2.5-a)}let _=pf(h,3,2),v=pf(g,3,2),y=f.map((e,t)=>new G(e.x+p[t][0]*_[t],e.y+v[t],e.z+p[t][1]*_[t])),b=new Float32Array(m);for(let e=1;e<m;e++)b[e]=b[e-1]+y[e].distanceTo(y[e-1]);let x=[];e.brink&&e.base&&x.push([new G(e.brink.x,e.brink.y,e.brink.z),new G(e.base.x,e.base.y,e.base.z)]);for(let t of e.lowerSteps||[])x.push([new G(t.brink.x,t.brink.y,t.brink.z),new G(t.base.x,t.base.y,t.base.z)]);e.foot&&x.push([u[Math.max(0,u.length-4)],new G(e.foot.x,e.foot.y,e.foot.z)]);let S=e=>{let t=0,n=1/0;for(let r=0;r<m;r++){let i=y[r].distanceTo(e);i<n&&(n=i,t=r)}return t},C=new Float32Array(m),w=new Float32Array(m),T=-1;for(let[e,t]of x){let n=S(e),r=Math.min(m-1,Math.max(n+1,S(t)));for(let e=Math.max(0,T+1);e<n;e++){let t=T>=0&&e<=(T+n)/2;C[e]=+!!t,w[e]=t?b[e]-b[T]:0}for(let e=n;e<=r;e++)C[e]=(e-n)/(r-n),w[e]=b[e]-b[n];T=r}for(let e=Math.max(0,T+1);e<m;e++)C[e]=1,w[e]=b[e]-b[T];let E=pf(C,0,2),D=new G;for(let e=0;e<m;e++){D.subVectors(y[Math.min(m-1,e+1)],y[Math.max(0,e-1)]).normalize();for(let l=0;l<3;l++){for(let s of[-1,1])t.push(y[e].x,y[e].y,y[e].z),r.push(D.x,D.y,D.z),i.push(s,b[e],e/(m-1),n),a.push(l),o.push(E[e],w[e]);if(e<m-1){let t=c+(e*3+l)*2;s.push(t,t+1,t+6,t+6,t+1,t+7)}}}c+=m*6});let f=new br;f.setAttribute(`position`,new q(t,3)),f.setAttribute(`aTangent`,new q(r,3)),f.setAttribute(`aInfo`,new q(i,4)),f.setAttribute(`aLayer`,new q(a,1)),f.setAttribute(`aDrop`,new q(o,2)),f.setIndex(s),this.fallMesh=new Wr(f,new xi({vertexShader:mf,fragmentShader:hf,transparent:!0,depthWrite:!1,side:2,uniforms:Object.assign({uFlow:{value:this.flow},uTankRect:Q.uTankRect,uNoiseTex:Q.uNoiseTex},fu())})),this.fallMesh.frustumCulled=!1,this.fallMesh.renderOrder=1,this.fallMesh.layers.set(2),this.group.add(this.fallMesh)}{let e=[],t=[],r=[],i=[],a=987654321,o=()=>(a=Math.imul(a,1664525)+0x3c6ef35f>>>0,a/4294967296),s=[];n.forEach((n,a)=>{let c=n.path.map(e=>new G(e[0],e[1],e[2])),l=(e,t)=>{let n=new G(t.x-e.x,0,t.z-e.z);return n.lengthSq()>1?n.normalize():new G(0,0,1)},u=[];n.brink&&n.base&&u.push([new G(n.brink.x,n.brink.y,n.brink.z),new G(n.base.x,n.base.y,n.base.z)]);for(let e of n.lowerSteps||[])u.push([new G(e.brink.x,e.brink.y,e.brink.z),new G(e.base.x,e.base.y,e.base.z)]);n.foot&&u.push([c[Math.max(0,c.length-4)],new G(n.foot.x,n.foot.y,n.foot.z)]);for(let[n,c]of u){let u=Math.min(3,Math.max(.6,(n.y-c.y)/150)),d=c.clone().addScaledVector(l(n,c),7+4*u);d.y+=2;for(let n=0;n<Math.round(5*u);n++)e.push(d.x,d.y,d.z),t.push(o(),o(),o(),o()),r.push(a),i.push(u);s.push({fi:a,p:d.clone()})}}),this.mistSpots=s;let c=new ea;c.setAttribute(`position`,new q([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),c.setIndex([0,1,2,0,2,3]),c.setAttribute(`aBase`,new Jr(new Float32Array(e),3)),c.setAttribute(`aSeed`,new Jr(new Float32Array(t),4)),c.setAttribute(`aFall`,new Jr(new Float32Array(r),1)),c.setAttribute(`aScale`,new Jr(new Float32Array(i),1)),c.instanceCount=r.length,this.mist=new Wr(c,new xi({vertexShader:gf,fragmentShader:_f,transparent:!0,depthWrite:!1,uniforms:Object.assign({uFlow:{value:this.flow},uTankRect:Q.uTankRect,uNoiseTex:Q.uNoiseTex},fu())})),this.mist.frustumCulled=!1,this.mist.renderOrder=2,this.mist.layers.set(2),this.group.add(this.mist)}{let t=e.d8,n=e.acc,r=e.terrain,i=Vc*640,a=new Uint8Array(i),o=new Uint8Array(i),s=new Int32Array(i).fill(-1),c=new Int32Array(i).fill(-1),l=[1,1,0,-1,-1,-1,0,1],u=[0,1,1,1,0,-1,-1,-1];for(let e=0;e<i;e++){if(n[e]<2e5)continue;a[e]=1;let r=t[e];if(r>=1&&r<=8){let t=e%Vc,n=((e-t)/Vc+u[r-1])*Vc+t+l[r-1];n>=0&&n<i&&a[n]&&(c[e]=n,s[n]=e,o[n]++)}}let d=new Float32Array(i),f=new Float32Array(i),p=e=>X+(e%Vc+.5)*12,m=e=>Z+(Math.floor(e/Vc)+.5)*12;for(let e=0;e<i;e++)d[e]=p(e),f[e]=m(e);for(let e=0;e<3;e++){let e=d.slice(),t=f.slice();for(let n=0;n<i;n++){if(!a[n])continue;let r=o[n]===1?s[n]:-1,i=c[n];if(r<0&&i<0)continue;let l=0,u=0,p=0;r>=0&&(l+=e[r],u+=t[r],p++),i>=0&&(l+=e[i],u+=t[i],p++),d[n]=e[n]*.5+l/p*.5,f[n]=t[n]*.5+u/p*.5}}let h=[],g=[],_=[],v=[],y=[],b=[],x=0,S=(e,t)=>{let n=Math.hypot(r.heightAt(e+6,t)-r.heightAt(e-6,t),r.heightAt(e,t+6)-r.heightAt(e,t-6))/12,i=7*Math.max(0,1-Math.min(1,Math.max(0,(n-.03)/.12)));return[e+i*Math.sin(t/43+e/71),t+i*Math.sin(e/37-t/59)]};for(let e=0;e<i;e++){let t=c[e];if(!a[e]||t<0)continue;let n=o[e]===1?s[e]:-1,i=n>=0?d[n]:d[e],l=n>=0?f[n]:f[e],u=c[t]>=0?d[t]:p(t),C=c[t]>=0?f[t]:m(t),w=u-i,T=C-l,E=Math.hypot(w,T)||1,D=w/E,O=T/E,k=(e%Vc+.5)/Vc,A=(Math.floor(e/Vc)+.5)/640,j=S(d[e],f[e]),M=S(p(t),m(t)),N=S(u,C),P=Math.min(r.heightAt(j[0],j[1]),r.heightAt(M[0],M[1])),F=Math.min(r.heightAt(M[0],M[1]),r.heightAt(N[0],N[1])),ee=Math.max(0,(P-F)/(Math.hypot(M[0]-j[0],M[1]-j[1])||1));for(let[e,t,n,r]of[[j[0],P,j[1],-1],[j[0],P,j[1],1],[M[0],F,M[1],-1],[M[0],F,M[1],1]])h.push(e,t,n),g.push(e,t,n),_.push(D,0,O),v.push(r,k,A),y.push(ee);b.push(x,x+1,x+2,x+2,x+1,x+3),x+=4}let C=new br;C.setAttribute(`position`,new q(h,3)),C.setAttribute(`aCenter`,new q(g,3)),C.setAttribute(`aDir`,new q(_,3)),C.setAttribute(`aSide`,new q(v,3)),C.setAttribute(`aSlope`,new q(y,1)),C.setIndex(b);let w=rf;this.rivers=new Wr(C,new xi({vertexShader:vf,fragmentShader:yf,transparent:!0,depthWrite:!1,side:2,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,uniforms:Object.assign({uSimA:Q.uSimA,uSimB:Q.uSimB,uTankRect:Q.uTankRect,uNoiseTex:Q.uNoiseTex,uLogMax:{value:Math.log(1+w.qMax/w.qRef)},uQRef:{value:w.qRef},uSkyZenith:Q.uSkyZenith,uSkyHorizon:Q.uSkyHorizon},fu())})),this.rivers.frustumCulled=!1,this.rivers.renderOrder=0,this.rivers.layers.set(2),this.rivers.visible=!1,this.group.add(this.rivers)}{let e=t.rainStreaks,n=new ea;n.setAttribute(`position`,new q([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),n.setIndex([0,1,2,0,2,3]);let r=new Float32Array(e*3),i=12345;for(let e=0;e<r.length;e++)i=Math.imul(i,1664525)+0x3c6ef35f>>>0,r[e]=i/4294967296;n.setAttribute(`aSeed`,new Jr(r,3)),n.instanceCount=e,this.rainU={uTime:Q.uTime,uBox:{value:new G(60,40,60)},uSpeed:{value:9},uLength:{value:1.3},uPixelAngle:Q.uPixelAngle,uWind:Q.uWind,uTint:{value:new G(.5,.53,.58)},uGain:{value:0}},this.rain=new Wr(n,new xi({vertexShader:bf,fragmentShader:xf,transparent:!0,depthWrite:!1,side:2,uniforms:this.rainU})),this.rain.frustumCulled=!1,this.rain.renderOrder=4,this.rain.layers.set(2),this.rain.visible=!1,this.group.add(this.rain)}}update(e,t,n,r,i,a){let o=1-Math.exp(-t*2.5);for(let t=0;t<this.fallIds.length&&t<12;t++){let n=e[this.fallIds[t]],r=n?n.q:0;this.flow[t]+=(r-this.flow[t])*o,Q.uFallFlow.value[t]=Math.min(1,this.flow[t]/2)}let s=0;if(a)for(let e of this.mistSpots){let t=this.flow[e.fi];if(t<.05)continue;let n=a.position.distanceTo(e.p);s=Math.max(s,Math.min(1,t/1.5)*Math.max(0,1-n/(70+30*Math.sqrt(t))))}this.mistHere=s,this.rivers.visible=n>.5;let c=Math.max(r,i);if(this.rain.visible=n>.5&&c>.02,this.rain.visible){let e=i>r;this.rainU.uSpeed.value=e?1.6:9,this.rainU.uLength.value=e?.12:1.3,this.rainU.uTint.value.set(e?.85:.5,e?.87:.53,e?.9:.58),this.rainU.uGain.value=Math.min(1,c)*(e?.8:.32)}}};function Cf(e){let t=e>>>0;return()=>(t=Math.imul(t,1664525)+0x3c6ef35f>>>0,t/4294967296)}function wf(e,t){let n=document.createElement(`canvas`),r=document.createElement(`canvas`);n.width=r.width=e,n.height=r.height=e;let i=n.getContext(`2d`),a=r.getContext(`2d`);t(i,!1,e),t(a,!0,e);let o=i.getImageData(0,0,e,e).data,s=a.getImageData(0,0,e,e).data,c=new Uint8Array(e*e*4);for(let t=0;t<e*e;t++)c[t*4]=o[t*4],c[t*4+1]=o[t*4+1],c[t*4+2]=o[t*4+2],c[t*4+3]=s[t*4+3];let l=new qr(c,e,e,N,v);return l.minFilter=_,l.magFilter=h,l.generateMipmaps=!0,l.wrapS=u,l.wrapT=u,l.needsUpdate=!0,l}var Tf=(e,t,n)=>e?`#fff`:`rgb(`+Math.round(t*255)+`,`+Math.round(n*255)+`,`+Math.round(t*255)+`)`;function Ef(e,t,n){e.fillStyle=Tf(t,.3,.5),e.fillRect(0,0,n*.03,n*.03)}function Df(e=256){return wf(e,(e,t,n)=>{let r=Cf(9137);t||(e.fillStyle=`rgb(120,128,120)`,e.fillRect(0,0,n,n)),Ef(e,t,n),e.lineCap=`round`;let i=e=>e*n,a=e=>e*n,o=[],s=[],c=[];for(let e=0;e<13;e++){let t=.08+.86*(e/12)**.9,n=e%2?1:-1,i=(.42*(1-t)**.7+.05)*(.85+.3*r()),a=(.62+.2*r())*n,l=.5+Math.sin(a)*i,u=t+Math.cos(a)*i;o.push([.5,t,l,u,1]),(n<0?s:c).push([l,u]);let d=2+Math.floor(r()*3);for(let e=0;e<d;e++){let n=.25+.6*(e+r()*.6)/d,s=.5+(l-.5)*n,c=t+(u-t)*n,f=a+(e%2?1:-1)*(.45+.3*r()),p=i*(.35+.3*r())*(1-.5*n);o.push([s,c,s+Math.sin(f)*p,c+Math.cos(f)*p,.8])}}o.push([.5,.06,.5,.98,1]);let l=(e,t)=>[.5+(e[0]-.5)*.7,t+(e[1]-t)*.7];e.beginPath(),e.moveTo(i(.5),a(.07)),s.forEach((t,n)=>{let r=l(t,.08+.86*n/s.length);e.lineTo(i(r[0]),a(r[1]))}),e.lineTo(i(.5),a(.96));for(let t=c.length-1;t>=0;t--){let n=l(c[t],.08+.86*t/c.length);e.lineTo(i(n[0]),a(n[1]))}e.closePath(),e.fillStyle=t?`rgba(255,255,255,0.66)`:`rgb(64,84,64)`,e.fill();for(let[n,r,s,c,l]of o)e.strokeStyle=Tf(t,.2,.5),e.lineWidth=Math.max(1,2.4*l),e.beginPath(),e.moveTo(i(n),a(r)),e.lineTo(i(s),a(c)),e.stroke();for(let[s,c,l,u,d]of o){let o=l-s,f=u-c,p=Math.hypot(o,f),m=Math.max(2,Math.floor(p*n/2.3)),h=o/p,g=f/p;for(let n=0;n<m;n++){let l=(n+r())/m,u=s+o*l,p=c+f*l;for(let n of[-1,1]){let o=(.55+.5*r())*n,s=(.028+.02*r())*(.7+.3*d),c=h*Math.cos(o)-g*Math.sin(o),l=h*Math.sin(o)+g*Math.cos(o);e.strokeStyle=Tf(t,.45+.55*r(),r()),e.lineWidth=1.25,e.beginPath(),e.moveTo(i(u),a(p)),e.lineTo(i(u+c*s),a(p+l*s)),e.stroke()}}}})}function Of(e=256){return wf(e,(e,t,n)=>{let r=Cf(4421);t||(e.fillStyle=`rgb(150,150,150)`,e.fillRect(0,0,n,n)),Ef(e,t,n);let i=[[.52,.52,.25]];for(let e=0;e<7;e++){let e=r()*6.2832,t=.1+.15*r();i.push([.52+Math.cos(e)*t,.52+Math.sin(e)*t,.16+.07*r()])}e.fillStyle=t?`rgba(255,255,255,0.5)`:`rgb(62,70,62)`;for(let[t,r,a]of i)e.beginPath(),e.arc(t*n,r*n,a*n*.72,0,6.2832),e.fill();e.lineCap=`round`;for(let i=0;i<6;i++){let i=r()*6.2832,a=.2+.18*r();e.strokeStyle=Tf(t,.2,.5),e.lineWidth=1.8,e.beginPath(),e.moveTo(.52*n,.52*n),e.lineTo((.52+Math.cos(i)*a)*n,(.52+Math.sin(i)*a)*n),e.stroke()}let a=[];for(let e=0;e<320;e++){let e=i[Math.floor(r()*i.length)],t=r()*6.2832,n=Math.sqrt(r())*e[2];a.push([e[0]+Math.cos(t)*n,e[1]+Math.sin(t)*n,r()*3.1416,.7+.5*r(),.5+.5*r(),r()])}for(let[r,i,o,s,c,l]of a)e.save(),e.translate(r*n,i*n),e.rotate(o),e.fillStyle=Tf(t,c,l),e.beginPath(),e.ellipse(0,0,8.5*s,4.2*s,0,0,6.2832),e.fill(),e.restore()})}var kf=`
attribute vec4 aPos;
attribute vec4 aVar;
attribute float aAo;
attribute float aCid;
attribute float aKeep;
uniform float uRange;
uniform vec2 uThin;
uniform float uThinK;
uniform float uGrow;
uniform vec2 uWind;
uniform vec3 uLodFade;
uniform vec4 uTankRect;
uniform float uSnowLine;
uniform float uSnowAmt;
uniform float uAirTemp;
uniform sampler2D uSimA;
uniform sampler2D uSimB;
varying vec3 vWorld;
varying vec3 vN;
varying vec2 vUv;
varying vec4 vVar;
varying float vLit;
varying float vAo;
varying float vCid;
varying vec3 vWx;
varying float vFade;
${Jl}
void main() {
  float dist = length(cameraPosition - aPos.xyz);
  // Around the first level boundary both near levels are drawn: each tree thins out through its own stipple.
  float lf = smoothstep(uLodFade.x, uLodFade.y, dist);
  vFade = uLodFade.z > 0.5 ? lf : (uLodFade.z < -0.5 ? 1.0 - lf : 1.0);
  float fade = 1.0 - smoothstep(uRange * 0.82, uRange, dist);
  // Before the far level takes over, every other tree shrinks away and the rest grow to keep the canopy closed.
  float farK = smoothstep(uThin.x, uThin.y, dist) * uThinK;
  fade *= mix(1.0, farK, 1.0 - aKeep);
  float grow = 1.0 + (uGrow - 1.0) * farK * aKeep;
  float c = cos(aVar.x);
  float s = sin(aVar.x);
  float wScale = mix(0.85, 1.25, aVar.z) * (aVar.y > 0.5 ? 1.1 : 1.0);
  vec3 lp = vec3(position.x * wScale, position.y, position.z * wScale);
  vec3 p = vec3(lp.x * c - lp.z * s, lp.y, lp.x * s + lp.z * c) * aPos.w * fade * grow;
  float sway = sin(uTime * 1.4 + aPos.x * 0.013 + aPos.z * 0.017) * 0.5 + 0.5;
  p.xz += uWind * sway * lp.y * lp.y * aPos.w * 0.03;
  // Foliage flutters a little along the card's own normal; wood does not.
  float leaf = step(0.0, aAo);
  p += normal * sin(uTime * 2.9 + aPos.x * 0.21 + aPos.z * 0.17 + position.x * 31.0 + position.z * 17.0) * 0.004 * aPos.w * fade * leaf;
  vec3 w = aPos.xyz + p;
  vWorld = w;
  vN = normalize(vec3(normal.x * c - normal.z * s, normal.y, normal.x * s + normal.z * c));
  vUv = uv;
  vVar = aVar;
  vAo = aAo;
  vCid = fract(aCid * 0.6180339 + aVar.w * 7.31);
  vec2 suv = (aPos.xz - uTankRect.xy) * uTankRect.zw;
  vLit = terrainShadow(aPos.xyz + vec3(0.0, aPos.w * 0.5, 0.0), suv) * cloudShadow(aPos.xyz);
  // Weather on this tree: snow pack and wetness where the simulation has them.
  vec4 sb = texture2D(uSimB, suv);
  float wet = texture2D(uSimA, suv).b;
  float alt = uSnowAmt * smoothstep(uSnowLine - 250.0, uSnowLine + 250.0, aPos.y);
  // Rain wets the foliage; snow settles on it where the simulation has a pack.
  float rainK = smoothstep(0.0, 1.5, uAirTemp - 0.0065 * (aPos.y - 1200.0));
  vWx = vec3(max(alt, smoothstep(0.1, 0.7, sb.r)), max(wet, sb.g * rainK), sb.g);
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
  // A tree this level no longer draws is moved out of the clip volume, so it costs no fill.
  if (vFade <= 0.0) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
}
`,Af=`
varying vec3 vWorld;
varying vec3 vN;
varying vec2 vUv;
varying vec4 vVar;
varying float vLit;
varying float vAo;
varying float vCid;
varying vec3 vWx;
varying float vFade;
uniform float uAutumn;
uniform sampler2D uCard;
uniform float uKind;
${Jl}
void main() {
  // One stipple cell per pixel, fixed to the card. Taken before any branch: derivatives want that.
  float stip = fract(52.9829189 * fract(dot(floor(vUv / max(fwidth(vUv), vec2(1e-6))), vec2(0.06711056, 0.00583715))));
  if (stip >= vFade) discard;
  float leaf = step(0.0, vAo);
  float winter = clamp(uAutumn - 1.0, 0.0, 1.0);
  float bare = winter * uKind;
  // A broadleaf crown in winter sheds most of its cards, card by card, so the limbs show through.
  if (leaf > 0.5 && bare > 0.02 && vCid < bare * 0.72) discard;
  vec4 t = texture2D(uCard, vUv);
  float px = length(cameraPosition - vWorld) * uPixelAngle;
  // The cut-out thins out with distance as the mip chain averages it; ask for more of it there.
  float cut = mix(0.4, 0.52, bare) / (1.0 + 0.6 * smoothstep(0.06, 0.6, px));
  // A one- or two-pixel band of ordered dither along the edge of a card, so the cut-out is not a stair.
  float fw = clamp(fwidth(t.a), 0.0, 0.22) * 1.3;
  float ign = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  if (t.a < cut - fw + 2.0 * fw * ign) discard;
  vec3 N = normalize(vN);
  float autumn = clamp(uAutumn, 0.0, 1.0);
  vec3 conifer = mix(vec3(0.022, 0.040, 0.022), vec3(0.036, 0.052, 0.026), vVar.z);
  vec3 broad = mix(vec3(0.06, 0.10, 0.03), mix(vec3(0.32, 0.21, 0.045), vec3(0.36, 0.13, 0.035), vVar.z), autumn);
  broad = mix(broad, vec3(0.10, 0.085, 0.07), winter);
  // Far away a crown is part of the forest's texture: pull its colour towards the canopy's mean, so a
  // hillside of aspens reads as a warm haze instead of a field of bright dots.
  broad = mix(broad, vec3(0.105, 0.09, 0.048), 0.74 * smoothstep(350.0, 1700.0, length(cameraPosition - vWorld)));
  vec3 alb = mix(conifer, broad, uKind) * (0.4 + 1.2 * t.r) * (0.82 + 0.36 * t.g);
  alb = mix(vec3(0.045, 0.035, 0.028) * (0.6 + 1.5 * t.r), alb, leaf);
  // Snow settles on whatever faces up: the top of a bough, not its underside.
  // Rain darkens the foliage and gives it a sheen.
  float top = mix(gl_FrontFacing ? 1.0 : 0.12, 1.0, uKind);
  float up = N.y * 0.65 + t.g * 0.5;
  float snow = vWx.x * leaf * top * smoothstep(0.42, 0.75, up) * (1.0 - 0.6 * winter * uKind);
  alb = mix(alb, vec3(0.86, 0.88, 0.92), snow * 0.82);
  float wet = vWx.y * leaf;
  alb *= 1.0 - 0.32 * wet;
  vec3 V = normalize(cameraPosition - vWorld);
  float ndl = clamp(dot(N, uSunDir) * 0.6 + 0.4, 0.0, 1.0);
  float ao = mix(0.4, 1.0, clamp(vAo, 0.0, 1.0)) * (0.8 + 0.4 * t.g);
  float cs = csmShadowSoft(vWorld, N, 0.3);
  float back = pow(clamp(dot(V, -uSunDir), 0.0, 1.0), 2.0) * (1.0 - cs) * 0.6;
  float rim = pow(1.0 - max(dot(N, V), 0.0), 3.0);
  vec3 col = alb * (uSunColor * vLit * (ndl * cs + back) + ambientLight(N) * ao * (1.25 + 0.9 * rim) + uMoonColor * ndl);
  vec3 Hh = normalize(V + uSunDir);
  col += (uSunColor * vLit * pow(max(dot(N, Hh), 0.0), 32.0) * 0.35 + uSkyAmb * rim * 0.8) * wet * 0.22;
  col = aerial(col, vWorld);
  gl_FragColor = vec4(col * uExposure, 1.0);
}
`,jf=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],Mf=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],Nf=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],Pf=e=>{let t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]},Ff=.015,If=.06,Lf=.98,Rf=.05,zf=1;function Bf(e){let t=e>>>0;return()=>(t=Math.imul(t,1664525)+0x3c6ef35f>>>0,t/4294967296)}function Vf(){let e=[],t=[],n=[],r=[],i=[],a=[],o=0;return{card(e){o=e},vert(a,s,c,l,u){return e.push(a[0],a[1],a[2]),t.push(s[0],s[1],s[2]),n.push(c,l),r.push(u),i.push(o),e.length/3-1},quad(e,t,n,r){a.push(e,t,n,e,n,r)},done(){return{pos:new Float32Array(e),nor:new Float32Array(t),uv:new Float32Array(n),ao:new Float32Array(r),cid:new Float32Array(i),idx:new Uint16Array(a)}}}}function Hf(e,t,n,r,i,a){let o=Pf([n[0]-t[0],n[1]-t[1],n[2]-t[2]]),s=Pf(Nf(o,Math.abs(o[1])>.9?[1,0,0]:[0,1,0])),c=Nf(o,s),l=e.done().pos.length/3;for(let o=0;o<=a;o++){let l=o/a*2*Math.PI,u=Math.cos(l),d=Math.sin(l),f=[s[0]*u+c[0]*d,s[1]*u+c[1]*d,s[2]*u+c[2]*d];e.vert(jf(t,Mf(f,r)),f,Ff,Ff,-1),e.vert(jf(n,Mf(f,i)),f,Ff,Ff,-1)}for(let t=0;t<a;t++){let n=l+t*2;e.quad(n,n+2,n+1,n+3)}}function Uf(e,t,n){let r=Vf(),i=Bf(7001);Hf(r,[0,0,0],[0,.97,0],.02,.004,n?6:5);for(let a=0;a<e;a++){let o=a/(e-1),s=.11+.82*o**.92,c=.27*(1-.85*o**1.05),l=a*2.39996;for(let e=0;e<t;e++){let u=l+(e+.35*(i()-.5))*(2*Math.PI/t),d=c*(.8+.4*i()),f=.48-.36*o+.14*(i()-.5),p=.8*(i()-.5),m=Math.cos(u),h=Math.sin(u),g=[-h,0,m],_=e=>[m*Math.cos(e),-Math.sin(e),h*Math.cos(e)],v=_(f),y=_(f-.4),b=Nf(g,v),x=Nf(g,y),S=jf(Mf(g,Math.cos(p)),Mf(b,Math.sin(p))),C=Pf(jf(Mf(jf(Mf(b,Math.cos(p)),Mf(g,-Math.sin(p))),.5),[m*.55,.55,h*.55])),w=Pf(jf(Mf(jf(Mf(x,Math.cos(p)),Mf(g,-Math.sin(p))),.5),[m*.55,.55,h*.55])),T=d*(n?.5:.62),E=[m*.012,s,h*.012];r.card(1+a*t+e);let D=r.vert(jf(E,Mf(S,-T)),C,If,Rf,.3),O=r.vert(jf(E,Mf(S,T)),C,Lf,Rf,.3);if(n){let e=jf(E,Mf(v,d*.55)),t=jf(e,Mf(y,d*.45)),n=r.vert(jf(e,Mf(S,T)),C,Lf,.55,.7),i=r.vert(jf(e,Mf(S,-T)),C,If,.55,.7),a=r.vert(jf(t,Mf(S,T)),w,Lf,zf,1),o=r.vert(jf(t,Mf(S,-T)),w,If,zf,1);r.quad(D,O,n,i),r.quad(i,n,a,o)}else{let e=jf(E,Mf(v,d)),t=r.vert(jf(e,Mf(S,T)),C,Lf,zf,1),n=r.vert(jf(e,Mf(S,-T)),C,If,zf,1);r.quad(D,O,t,n)}}}for(let n=0;n<2;n++){let i=n*Math.PI*.5+.4,a=Math.cos(i)*.055,o=Math.sin(i)*.055,s=Pf([Math.cos(i+1.57)*.6,.7,Math.sin(i+1.57)*.6]);r.card(1+e*t+n);let c=r.vert([-a,.86,-o],s,If,Rf,.6),l=r.vert([a,.86,o],s,Lf,Rf,.6),u=r.vert([a,1.03,o],s,Lf,zf,1),d=r.vert([-a,1.03,-o],s,If,zf,1);r.quad(c,l,u,d)}return r.done()}function Wf(e,t,n,r){let i=Vf(),a=Bf(8101);Hf(i,[0,0,0],[0,.46,0],.038,.026,6),Hf(i,[0,.44,0],[0,.84,0],.026,.008,5);let o=[[0,.8,0,.15*r]];for(let t=0;t<e;t++){let n=t/e*2*Math.PI+.5+.5*(a()-.5),s=(.17+.09*a())*r,c=.2+.1*a(),l=[Math.cos(n)*s,c+.26+.12*a(),Math.sin(n)*s];Hf(i,[0,c,0],l,.02,.007,4),o.push([l[0],l[1]+.05,l[2],(.13+.04*a())*r])}let s=[0,.6,0],c=1;return o.forEach((e,o)=>{let l=o===0?n:t;for(let t=0;t<l;t++){let n=1-2*(t+a())/l,o=Math.sqrt(Math.max(0,1-n*n)),u=t*2.39996+a()*.8,d=Math.cos(u)*o,f=Math.sin(u)*o;n<0&&(n*=.6);let p=.45+.55*Math.sqrt(a()),m=[e[0]+d*e[3]*p,e[1]+n*e[3]*p*.9,e[2]+f*e[3]*p],h=Pf([d,n+.2,f]),g=Pf([m[0]-s[0],m[1]-s[1]+.15,m[2]-s[2]]),_=Pf(jf(jf(Mf(h,.6),Mf(g,.45)),[0,.3,0])),v=Pf(Nf(_,Math.abs(_[1])>.85?[1,0,0]:[0,1,0])),y=Nf(_,v),b=a()*Math.PI,x=jf(Mf(v,Math.cos(b)),Mf(y,Math.sin(b))),S=Pf(jf(jf(Mf(y,Math.cos(b)),Mf(v,-Math.sin(b))),Mf(_,(a()-.5)*.9))),C=(.095+.04*a())*r,w=Math.min(1,.3+.7*(Math.hypot(m[0]-s[0],m[1]-s[1],m[2]-s[2])/.4)**1.5);i.card(c++);let T=i.vert(jf(jf(m,Mf(x,-C)),Mf(S,-C)),_,If,Rf,w),E=i.vert(jf(jf(m,Mf(x,C)),Mf(S,-C)),_,Lf,Rf,w),D=i.vert(jf(jf(m,Mf(x,C)),Mf(S,C)),_,Lf,zf,w),O=i.vert(jf(jf(m,Mf(x,-C)),Mf(S,C)),_,If,zf,w);i.quad(T,E,D,O)}}),i.done()}var Gf={low:[{conifer:[10,5,!1],broadleaf:[3,4,5,1.15]}],medium:[{conifer:[10,4,!0],broadleaf:[4,5,7,1.1]},{conifer:[7,3,!1],broadleaf:[3,3,4,1.4]}],high:[{conifer:[17,6,!0],broadleaf:[5,9,12,1]},{conifer:[10,4,!0],broadleaf:[4,5,7,1.1]},{conifer:[7,3,!1],broadleaf:[3,3,4,1.4]}]},Kf=[.1,.3],qf=2,Jf=1.25,Yf=320;function Xf(e){return{conifer:Uf(...e.conifer),broadleaf:Wf(...e.broadleaf)}}function Zf(e,t,n){let r=Math.imul(e,374761393)+Math.imul(t,668265263)+Math.imul(n,0x55fdc781)|0;return r=Math.imul(r^r>>>13,0x4bf19f61),((r^r>>>16)>>>0)/4294967296}var Qf=class{constructor(e,t,n){this.group=new vn,this.group.visible=!1,this.terrain=t,this.world=e,this.range=n.treeRange,this.spacing=n.treeSpacing,this.cards={conifer:Df(256),broadleaf:Of(256)};let r=e=>new xi({vertexShader:hu,fragmentShader:gu,side:2,colorWrite:!1,uniforms:{uRange:{value:this.range},uCamPos:{value:new G},uCard:{value:this.cards[e]},uAutumn:Q.uAutumn}});this.depths={conifer:r(`conifer`),broadleaf:r(`broadleaf`)},this.base=[],this.lit=[],this.levels=1,this._shapes(n),this.shadowGroup=new vn,this.group.add(this.shadowGroup),this.shadowOn=n.shadowCascades>0,this.chunks=t.chunks.map(e=>({c:e,built:!1,lv:null,dual:!1,meshes:[],meshesB:[],shadowMeshes:[],data:null}))}_shapes(e){let t=Gf[e.id]||Gf.medium;this.levels=t.length,this.base=t.map(Xf);for(let e of this.lit)e.conifer.dispose(),e.broadleaf.dispose();let n=this.range*(this.levels>2?Kf[1]:Kf[0]),r=this.range*Kf[0]*.94,i=this.range*Kf[0]*1.06;this.fadeEnd=i,this.lit=t.map((e,t)=>{let a=+(this.levels>1&&t===this.levels-2),o=e=>new xi({vertexShader:kf,fragmentShader:Af,side:2,uniforms:Object.assign({uRange:{value:this.range},uWind:Q.uWind,uTankRect:Q.uTankRect,uAutumn:Q.uAutumn,uSnowLine:Q.uSnowLine,uSnowAmt:Q.uSnowAmt,uSimA:Q.uSimA,uSimB:Q.uSimB,uCard:{value:this.cards[e]},uKind:{value:+(e===`broadleaf`)},uThin:{value:new W(n*.55,n*.98)},uThinK:{value:a},uGrow:{value:Jf},uLodFade:{value:new G(r,i,this.levels<2?0:t===0?-1:+(t===1))}},fu())});return{conifer:o(`conifer`),broadleaf:o(`broadleaf`)}})}_mesh(e,t,n,r,i,a,o,s){let c=Math.ceil(t.length/8/i),l=new ea;l.setAttribute(`position`,new or(e.pos,3)),l.setAttribute(`normal`,new or(e.nor,3)),l.setAttribute(`uv`,new or(e.uv,2)),l.setAttribute(`aAo`,new or(e.ao,1)),l.setAttribute(`aCid`,new or(e.cid,1)),l.setIndex(new or(e.idx,1));let u=new Float32Array(c*4),d=new Float32Array(c*4);for(let e=0;e<c;e++){let n=e*i*8;u[e*4]=t[n],u[e*4+1]=t[n+1],u[e*4+2]=t[n+2],u[e*4+3]=t[n+3]*a,d[e*4]=t[n+4],d[e*4+1]=t[n+5],d[e*4+2]=t[n+6],d[e*4+3]=t[n+7]}l.setAttribute(`aPos`,new Jr(u,4)),l.setAttribute(`aVar`,new Jr(d,4));let f=new Float32Array(c);for(let e=0;e<c;e++)f[e]=+(e*i%2==0);l.setAttribute(`aKeep`,new Jr(f,1)),l.instanceCount=c,l.boundingSphere=new fr(n.c.center.clone(),n.c.radius+60);let p=new Wr(l,o?this.depths[r]:s);return p.userData.depth=this.depths[r],p.matrixAutoUpdate=!1,p.layers.set(o),(o?this.shadowGroup:this.group).add(p),p}_build(e){let t=e.c,n=this.spacing,r=Math.floor(384/n),i=X+t.cx*384,a=Z+t.cz*384,o=[],s=[],c=this.world.acc;for(let e=0;e<r;e++)for(let l=0;l<r;l++){let r=Zf(t.cx*131+l,t.cz*197+e,1),u=Zf(t.cx*131+l,t.cz*197+e,2),d=Zf(t.cx*131+l,t.cz*197+e,3),f=Zf(t.cx*131+l,t.cz*197+e,4),p=i+(l+.15+.7*r)*n,m=a+(e+.15+.7*u)*n,h=this.terrain.materialAt(p,m);if(h.rock>.65||d>h.forest*.95)continue;let g=Math.min(Vc-1,Math.floor((p-X)/12));if(c[Math.min(639,Math.floor((m- -3840)/12))*1024+g]>3e4)continue;let _=this.world.terrain.heightAt(p,m),v=_<1300&&h.meadow>.15&&f<.6,y=v?8+9*u:(13+30*u)*(.55+.45*h.forest);(v?s:o).push(p,_-.6,m,y,r*6.2832,+!!v,d,f)}e.data={conifer:o.length?Float32Array.from(o):null,broadleaf:s.length?Float32Array.from(s):null},e.built=!0}_rebuild(e,t,n){for(let t of e.meshes.concat(e.meshesB))this.group.remove(t),t.geometry.dispose();for(let t of e.shadowMeshes)this.shadowGroup.remove(t),t.geometry.dispose();e.meshes=[],e.meshesB=[],e.shadowMeshes=[];let r=this.levels-1;if(this._fill(e,t,e.meshes),n&&this._fill(e,+(t===0),e.meshesB),this.shadowOn){let t=this.base[Math.min(1,r)];for(let n of[`conifer`,`broadleaf`]){let i=e.data[n];i&&(e.shadowMeshes.push(this._mesh(t[n],i,e,n,1,1,3)),r>0&&e.shadowMeshes.push(this._mesh(this.base[r][n],i,e,n,qf,Jf,4)))}}e.lv=t,e.dual=n}_fill(e,t,n){let r=this.base[t],i=this.levels>1&&t===this.levels-1;for(let a of[`conifer`,`broadleaf`]){let o=e.data[a];o&&n.push(this._mesh(r[a],o,e,a,i?qf:1,i?Jf:1,0,this.lit[t][a]))}}setQuality(e){this.range=e.treeRange,this.spacing=e.treeSpacing;for(let e of[`conifer`,`broadleaf`])this.depths[e].uniforms.uRange.value=this.range;this.shadowOn=e.shadowCascades>0,this._shapes(e);for(let e of this.chunks){for(let t of e.meshes.concat(e.meshesB))this.group.remove(t),t.geometry.dispose();for(let t of e.shadowMeshes)this.shadowGroup.remove(t),t.geometry.dispose();e.meshes=[],e.meshesB=[],e.shadowMeshes=[],e.built=!1,e.lv=null,e.dual=!1}}casters(){return this.shadowGroup.children}update(e){let t=this.range;for(let n of this.chunks){let r=e.position.distanceTo(n.c.center)-n.c.radius,i=r<t;i&&!n.built&&this._build(n);let a=0;this.levels>1&&r>t*Kf[0]&&(a=1),this.levels>2&&r>t*Kf[1]&&(a=2);let o=this.levels>1&&r<this.fadeEnd;i&&(n.lv!==a||n.dual!==o)&&this._rebuild(n,a,o);for(let e of n.meshes)e.visible=i;for(let e of n.meshesB)e.visible=i;let s=i&&r<Yf;for(let e of n.shadowMeshes)e.visible=s}}},$f={low:{grass:0,shrub:18,rock:0,grassRange:0,shrubRange:220,rockRange:0},medium:{grass:4.2,shrub:11,rock:15,grassRange:90,shrubRange:340,rockRange:450},high:{grass:2.6,shrub:8,rock:12,grassRange:130,shrubRange:420,rockRange:600}},ep=[`grass`,`shrub`,`rock`],tp=`
attribute vec4 aPos;
attribute vec4 aVar;
uniform float uRange;
uniform vec2 uWind;
uniform vec4 uTankRect;
uniform float uSnowLine;
uniform float uSnowAmt;
uniform sampler2D uSimB;
varying vec3 vWorld;
varying vec3 vN;
varying vec2 vUv;
varying vec4 vVar;
varying float vLit;
varying float vSnow;
varying float vH;
${Jl}
void main() {
  float dist = length(cameraPosition - aPos.xyz);
  float fade = 1.0 - smoothstep(uRange * 0.7, uRange, dist);
  float c = cos(aVar.x);
  float s = sin(aVar.x);
  vec3 lp = position * aPos.w * fade;
  // Grass and shrubs lean with the wind; a boulder does not.
  float soft = 1.0 - step(1.5, aVar.y);
  float sway = sin(uTime * 1.9 + aPos.x * 0.05 + aPos.z * 0.07 + aVar.w * 6.2832) * 0.5 + 0.5;
  lp.xz += uWind * (0.012 + 0.024 * sway) * position.y * position.y * aPos.w * fade * soft;
  vec3 w = aPos.xyz + vec3(lp.x * c - lp.z * s, lp.y, lp.x * s + lp.z * c);
  vWorld = w;
  vN = normalize(vec3(normal.x * c - normal.z * s, normal.y, normal.x * s + normal.z * c));
  vUv = uv;
  vVar = aVar;
  vH = position.y;
  vec2 suv = (aPos.xz - uTankRect.xy) * uTankRect.zw;
  vLit = terrainShadow(aPos.xyz + vec3(0.0, 1.5, 0.0), suv) * cloudShadow(aPos.xyz);
  vec4 sb = texture2D(uSimB, suv);
  vSnow = max(uSnowAmt * smoothstep(uSnowLine - 250.0, uSnowLine + 250.0, aPos.y), smoothstep(0.1, 0.7, sb.r));
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
}
`,np=`
varying vec3 vWorld;
varying vec3 vN;
varying vec2 vUv;
varying vec4 vVar;
varying float vLit;
varying float vSnow;
varying float vH;
uniform float uAutumn;
uniform sampler2D uCard;
${Jl}
void main() {
  vec4 t = texture2D(uCard, vUv);
  float px = length(cameraPosition - vWorld) * uPixelAngle;
  float cut = 0.42 / (1.0 + 0.6 * smoothstep(0.02, 0.3, px));
  float fw = clamp(fwidth(t.a), 0.0, 0.22) * 1.3;
  float ign = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  if (t.a < cut - fw + 2.0 * fw * ign) discard;
  float autumn = clamp(uAutumn, 0.0, 1.0);
  float winter = clamp(uAutumn - 1.0, 0.0, 1.0);
  float shrub = step(0.5, vVar.y);
  // Grass takes the meadow's own colour, lighter at the tips; a shrub is dark green that turns in autumn.
  vec3 grass = mix(vec3(0.085, 0.115, 0.045), vec3(0.27, 0.215, 0.10), autumn) * mix(0.7, 1.3, vH) * (0.8 + 0.4 * vVar.z);
  grass = mix(grass, vec3(0.19, 0.165, 0.11) * mix(0.7, 1.2, vH), winter);
  // Most shrubs stay green; a share of them turn with the season.
  vec3 bush = mix(vec3(0.05, 0.078, 0.034), mix(vec3(0.2, 0.15, 0.04), vec3(0.22, 0.09, 0.03), vVar.w), autumn * (0.12 + 0.6 * vVar.z)) * (0.7 + 0.6 * t.r);
  bush = mix(bush, vec3(0.09, 0.075, 0.06), winter);
  vec3 alb = mix(grass, bush, shrub) * (0.78 + 0.44 * t.g);
  alb = mix(alb, vec3(0.86, 0.88, 0.92), vSnow * 0.6 * (0.3 + 0.7 * vH) * (1.0 - 0.7 * winter * shrub));
  vec3 N = normalize(vN);
  float ndl = clamp(dot(N, uSunDir) * 0.5 + 0.5, 0.0, 1.0);
  float cs = csmShadowSoft(vWorld, N, 0.35);
  // Darker at the root, where the neighbours shade it.
  float ao = mix(0.5, 1.0, vH);
  vec3 col = alb * (uSunColor * vLit * ndl * cs + ambientLight(N) * ao * 1.2 + uMoonColor * ndl);
  col = aerial(col, vWorld);
  gl_FragColor = vec4(col * uExposure, 1.0);
}
`,rp=`
varying vec3 vWorld;
varying vec3 vN;
varying float vLit;
varying float vSnow;
uniform sampler2D uNoiseTex;
${Jl}
void main() {
  vec3 N = normalize(vN);
  float n = texture2D(uNoiseTex, vWorld.xz / 3.1 + vWorld.y * 0.37).r;
  float n2 = texture2D(uNoiseTex, vWorld.xz / 0.9 + vWorld.y * 0.61).g;
  vec3 alb = mix(vec3(0.165, 0.158, 0.148), vec3(0.285, 0.272, 0.252), n) * (0.85 + 0.3 * n2);
  alb = mix(alb, vec3(0.86, 0.88, 0.92), vSnow * smoothstep(0.3, 0.7, N.y) * 0.85);
  float cs = csmShadow(vWorld, N);
  vec3 col = alb * (uSunColor * vLit * max(dot(N, uSunDir), 0.0) * cs + ambientLight(N) + uMoonColor * max(dot(N, uMoonDir), 0.0));
  col = aerial(col, vWorld);
  gl_FragColor = vec4(col * uExposure, 1.0);
}
`;function ip(e=128){return wf(e,(e,t,n)=>{let r=Cf(5521);t||(e.fillStyle=`rgb(140,140,140)`,e.fillRect(0,0,n,n)),e.lineCap=`round`;let i=[];for(let e=0;e<46;e++){let e=.5+(r()-.5)*.34,t=r()-.5,n=.45+.52*r();i.push([e,t,n,1.6+2.6*r(),.45+.55*r(),r()])}i.sort((e,t)=>e[2]-t[2]);for(let[r,a,o,s,c,l]of i)e.strokeStyle=Tf(t,c,l),e.lineWidth=s,e.beginPath(),e.moveTo(r*n,n),e.quadraticCurveTo((r+a*.25)*n,(1-o*.6)*n,(r+a*o)*n,(1-o)*n),e.stroke()})}function ap(e=128){return wf(e,(e,t,n)=>{let r=Cf(7741);t||(e.fillStyle=`rgb(150,150,150)`,e.fillRect(0,0,n,n));let i=[];for(let e=0;e<11;e++)i.push([.15+.7*r(),.16+.58*r(),.085+.075*r()]);e.fillStyle=t?`rgba(255,255,255,0.45)`:`rgb(58,66,58)`;for(let[t,r,a]of i)e.beginPath(),e.arc(t*n,r*n,a*n,0,6.2832),e.fill();e.lineCap=`round`;for(let i=0;i<7;i++){let i=.5+(r()-.5)*.6;e.strokeStyle=Tf(t,.2,.5),e.lineWidth=1.6,e.beginPath(),e.moveTo(.5*n,n),e.lineTo(i*n,(.3+.35*r())*n),e.stroke()}for(let a=0;a<280;a++){let a=i[Math.floor(r()*i.length)],o=r()*6.2832,s=Math.sqrt(r())*a[2],c=.7+.5*r();e.save(),e.translate((a[0]+Math.cos(o)*s)*n,(a[1]+Math.sin(o)*s)*n),e.rotate(r()*3.1416),e.fillStyle=Tf(t,.5+.5*r(),r()),e.beginPath(),e.ellipse(0,0,6.5*c,3.2*c,0,0,6.2832),e.fill(),e.restore()}})}function op(e){let t=[],n=[],r=[],i=[];for(let[a,o,s,c]of e){let e=Math.cos(a),l=Math.sin(a),u=t.length/3;for(let[i,a]of[[0,o],[1,o],[1,s],[0,s]]){let o=(i*2-1)*c;t.push(-l*o,a,e*o),n.push(e*.25,.95,l*.25),r.push(i,a===s?0:1)}i.push(u,u+1,u+2,u,u+2,u+3)}return{pos:new Float32Array(t),nor:new Float32Array(n),uv:new Float32Array(r),idx:new Uint16Array(i)}}function sp(){let e=(1+Math.sqrt(5))/2,t=[[-1,e,0],[1,e,0],[-1,-e,0],[1,-e,0],[0,-1,e],[0,1,e],[0,-1,-e],[0,1,-e],[e,0,-1],[e,0,1],[-e,0,-1],[-e,0,1]],n=[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]],r=Cf(3301),i=t.map(e=>{let t=(.78+.36*r())/Math.hypot(e[0],e[1],e[2]);return[e[0]*t,Math.max(-.35,e[1]*t*.72)+.25,e[2]*t]}),a=i.map(()=>[0,0,0]);for(let[e,t,r]of n){let n=[i[t][0]-i[e][0],i[t][1]-i[e][1],i[t][2]-i[e][2]],o=[i[r][0]-i[e][0],i[r][1]-i[e][1],i[r][2]-i[e][2]],s=[n[1]*o[2]-n[2]*o[1],n[2]*o[0]-n[0]*o[2],n[0]*o[1]-n[1]*o[0]],c=[(i[e][0]+i[t][0]+i[r][0])/3,(i[e][1]+i[t][1]+i[r][1])/3-.25,(i[e][2]+i[t][2]+i[r][2])/3],l=s[0]*c[0]+s[1]*c[1]+s[2]*c[2]<0?-1:1;for(let n of[e,t,r])a[n][0]+=s[0]*l,a[n][1]+=s[1]*l,a[n][2]+=s[2]*l}let o=[];for(let e of a){let t=Math.hypot(e[0],e[1],e[2])||1;o.push(e[0]/t,e[1]/t,e[2]/t)}let s=[];for(let e of i)s.push(e[0],e[1],e[2]);return{pos:new Float32Array(s),nor:new Float32Array(o),uv:new Float32Array(i.length*2),idx:new Uint16Array(n.flat())}}function cp(e,t,n){let r=Math.imul(e,374761393)+Math.imul(t,668265793)+Math.imul(n,0x55fdc781)|0;return r=Math.imul(r^r>>>13,0x4bf19f61),((r^r>>>16)>>>0)/4294967296}var lp=class{constructor(e,t,n){this.group=new vn,this.group.visible=!1,this.world=e,this.terrain=t;let r=(e,t)=>new xi({vertexShader:tp,fragmentShader:e,side:2,uniforms:Object.assign({uRange:{value:100},uWind:Q.uWind,uTankRect:Q.uTankRect,uSnowLine:Q.uSnowLine,uSnowAmt:Q.uSnowAmt,uSimB:Q.uSimB,uAutumn:Q.uAutumn},t,fu())});this.tex={grass:ip(128),shrub:ap(128)},this.mats={grass:r(np,{uCard:{value:this.tex.grass}}),shrub:r(np,{uCard:{value:this.tex.shrub}}),rock:r(rp,{uNoiseTex:Q.uNoiseTex})};let i=Math.PI/3;this.base={grass:op([[0,0,1,.5],[i,0,1,.5],[2*i,0,1,.5]]),shrub:op([[0,0,1,.75],[i,0,1,.75],[2*i,0,1,.75],[i/2,.2,1.1,.55],[1.5*i,.2,1.1,.55],[2.5*i,.2,1.1,.55]]),rock:sp()},this.chunks=t.chunks.map(e=>({c:e,mesh:{grass:null,shrub:null,rock:null}})),this.setQuality(n)}setQuality(e){this.t=$f[e.id]||$f.medium;for(let e of ep)this.mats[e].uniforms.uRange.value=this.t[e+`Range`];this._dispose()}_dispose(){for(let e of this.chunks)for(let t of ep){let n=e.mesh[t];n&&(this.group.remove(n),n.geometry.dispose(),e.mesh[t]=null)}}_build(e,t){let n=e.c,r=this.t[t],i=Math.floor(384/r),a=X+n.cx*384,o=Z+n.cz*384,s=[],c=this.world.acc,l=t===`grass`?11:t===`shrub`?23:37;for(let e=0;e<i;e++)for(let u=0;u<i;u++){let i=cp(n.cx*131+u,n.cz*197+e,l),d=cp(n.cx*131+u,n.cz*197+e,l+1),f=cp(n.cx*131+u,n.cz*197+e,l+2),p=cp(n.cx*131+u,n.cz*197+e,l+3),m=a+(u+.15+.7*i)*r,h=o+(e+.15+.7*d)*r,g=this.terrain.materialAt(m,h);if(g.rock>.62)continue;let _=Math.min(Vc-1,Math.floor((m-X)/12)),v=Math.min(639,Math.floor((h-Z)/12));if(c[v*1024+_]>3e4)continue;let y=this.world.terrain.heightAt(m,h);if(t===`grass`){let e=g.meadow>.25&&g.forest<.55;if(!(e?f<.3+.6*g.meadow:g.forest>.5&&f<.16))continue;s.push(m,y-.06,h,e?.45+.6*p:.6+.6*p,i*6.2832,0,e?f:.2,p)}else if(t===`shrub`){let e=c[v*1024+Math.min(1023,_+2)]>3e4||c[v*1024+Math.max(0,_-2)]>3e4||c[Math.min(639,v+2)*1024+_]>3e4||c[Math.max(0,v-2)*1024+_]>3e4,t=g.forest>.12&&g.forest<.62;if(f>=(e||t?.45:g.forest>=.62?.08:g.meadow>.3?.02:0))continue;s.push(m,y-.15,h,1.5+2.2*p,i*6.2832,1,e?.1:f,p)}else{if(f>.14+.5*g.rock)continue;let e=.45+2.4*p*p;s.push(m,y-.12*e,h,e,i*6.2832,2,f,p)}}if(!s.length)return;let u=this.base[t],d=s.length/8,f=new ea;f.setAttribute(`position`,new or(u.pos,3)),f.setAttribute(`normal`,new or(u.nor,3)),f.setAttribute(`uv`,new or(u.uv,2)),f.setIndex(new or(u.idx,1));let p=new Float32Array(d*4),m=new Float32Array(d*4);for(let e=0;e<d;e++)p.set(s.slice(e*8,e*8+4),e*4),m.set(s.slice(e*8+4,e*8+8),e*4);f.setAttribute(`aPos`,new Jr(p,4)),f.setAttribute(`aVar`,new Jr(m,4)),f.instanceCount=d,f.boundingSphere=new fr(n.center.clone(),n.radius+12);let h=new Wr(f,this.mats[t]);h.matrixAutoUpdate=!1,this.group.add(h),e.mesh[t]=h}update(e){for(let t of this.chunks){let n=e.position.distanceTo(t.c.center)-t.c.radius;for(let e of ep){let r=this.t[e+`Range`];r<=0||(!t.mesh[e]&&n<r+80?this._build(t,e):t.mesh[e]&&n>r+900&&(this.group.remove(t.mesh[e]),t.mesh[e].geometry.dispose(),t.mesh[e]=null))}}}},up=(e,t,n)=>e<t?t:e>n?n:e,dp=e=>e<.5?4*e*e*e:1-(-2*e+2)**3/2,fp={overview:{target:[0,1750,150],az:.36,el:.5,dist:1.75},falls:{target:[-594,1520,-1480],az:.16,el:.3,dist:.34},low:{target:[0,1650,0],az:-.5,el:.13,dist:1.55},hall:{target:[0,1500,0],az:.7,el:.34,dist:3.3}},pp=class{constructor(e){this.camera=e,this.target=new G,this.az=0,this.el=.5,this.dist=1.75*Ac,this.goal={target:new G,az:0,el:.5,dist:1.75*Ac},this.minDist=.42*Ac,this.maxDist=3.6*Ac,this.tween=null,this.idle=0,this.autoOrbit=!0,this.setPreset(`overview`,!0)}setPreset(e,t){let n=fp[e]||fp.overview;this.goal.target.set(n.target[0],n.target[1],n.target[2]),this.goal.az=n.az,this.goal.el=n.el,this.goal.dist=n.dist*Ac,this.tween=null,t&&(this.target.copy(this.goal.target),this.az=this.goal.az,this.el=this.goal.el,this.dist=this.goal.dist)}flyTo(e,t){let n=fp[e]||fp.overview,r=n.az;for(;r-this.az>Math.PI;)r-=2*Math.PI;for(;r-this.az<-Math.PI;)r+=2*Math.PI;this.tween={t:0,dur:t,from:{target:this.target.clone(),az:this.az,el:this.el,dist:this.dist},to:{target:new G(n.target[0],n.target[1],n.target[2]),az:r,el:n.el,dist:n.dist*Ac}}}note(){this.idle=0;let e=this.tween;e&&(this.goal.target.copy(e.to.target),this.goal.az=e.to.az,this.goal.el=e.to.el,this.goal.dist=e.to.dist,this.tween=null)}orbit(e,t){this.note(),this.goal.az-=e*.0052,this.goal.el=up(this.goal.el+t*.0045,.1,1.45)}zoom(e,t){this.note();let n=up(this.goal.dist*e,this.minDist,this.maxDist),r=1-n/this.goal.dist;t&&r>0&&(this.goal.target.lerp(t,Math.min(.6,r*2.2)),this.goal.target.x=up(this.goal.target.x,X,jc),this.goal.target.z=up(this.goal.target.z,Z,Mc),this.goal.target.y=up(this.goal.target.y,900,3e3)),this.goal.dist=n}update(e){let t=this.tween;if(t){t.t=Math.min(1,t.t+e/t.dur);let n=dp(t.t);this.target.lerpVectors(t.from.target,t.to.target,n),this.az=t.from.az+(t.to.az-t.from.az)*n,this.el=t.from.el+(t.to.el-t.from.el)*n,this.dist=t.from.dist+(t.to.dist-t.from.dist)*n,this.goal.target.copy(t.to.target),this.goal.az=t.to.az,this.goal.el=t.to.el,this.goal.dist=t.to.dist,t.t>=1&&(this.tween=null),this.idle=0}else{let t=1-Math.exp(-e*(this.rate||9));if(this.target.lerp(this.goal.target,t),this.az+=(this.goal.az-this.az)*t,this.el+=(this.goal.el-this.el)*t,this.dist+=(this.goal.dist-this.dist)*t,this.idle+=e,this.autoOrbit&&this.idle>14){let t=Math.min(1,(this.idle-14)/6)*.016*e;this.goal.az+=t,this.az+=t}}let n=Math.cos(this.el),r=this.dist*Math.max(1,1.3/this.camera.aspect);this.camera.position.set(this.target.x+r*Math.sin(this.az)*n,this.target.y+r*Math.sin(this.el),this.target.z+r*Math.cos(this.az)*n),this.camera.lookAt(this.target),this.camera.near=.1*Ac,this.camera.far=14*Ac,this.camera.fov=35,this.camera.updateProjectionMatrix()}normalise(){for(;this.az-this.goal.az>Math.PI;)this.az-=2*Math.PI;for(;this.az-this.goal.az<-Math.PI;)this.az+=2*Math.PI}},mp=[{id:`falls`,zh:`瀑布俯冲`,en:`Waterfall dive`,gaze:[`yosemite-falls`],pts:[[-1380,-3350,90],[-1150,-2950,80],[-900,-2500,70],[-680,-2100,55],[-600,-1840,38,1.6],[-594,-1700,30,1.6],[-596,-1560,28,1.6],[-600,-1400,30,1.6],[-604,-1230,30,1.6],[-590,-1090,24,1.6],[-578,-1004,22],[-300,-960,40],[150,-880,45],[700,-760,50],[1300,-640,55],[1900,-560,60]]},{id:`mirror`,zh:`镜湖与半穹顶`,en:`Mirror Lake and Half Dome`,gaze:[[5022,-570,90,1,1700]],pts:[[2500,1e3,70],[2900,800,60],[3250,400,45],[3450,-100,35],[3560,-520,18],[3620,-800,12],[3760,-900,14],[4050,-860,40],[4400,-760,70,3.6],[4700,-680,90,3.6],[4900,-610,70,3.6],[5022,-570,45,3.6],[5180,-470,60],[5400,-330,80]]},{id:`glacier`,zh:`冰川点跳崖`,en:`Glacier Point drop`,gaze:[`vernal-fall`,`nevada-fall`,[1500,700,60,.8,1500]],pts:[[1476,1236,30],[1460,1180,24,6],[1470,1060,30,6],[1500,900,60,6],[1560,760,90],[1750,760,80],[2150,830,60],[2560,900,45],[2900,1e3,50],[3250,1260,55],[3650,1440,45],[3950,1490,35],[4098,1494,22,1.6],[4250,1560,30],[4500,1680,40],[4800,1760,40],[4998,1782,22,1.6],[5150,1840,40],[5350,1950,70]]},{id:`corridor`,zh:`山谷长廊`,en:`Valley corridor`,gaze:[`bridalveil-fall`,`sentinel-fall`],pts:[[-5850,1750,60,2.2],[-5500,1850,60,2.2],[-5100,1950,70,2.2],[-4700,2e3,90],[-4300,1950,70],[-3800,1900,55],[-3200,1850,45],[-2500,1700,40],[-1800,1500,40],[-1100,1250,45],[-400,1e3,45],[300,800,45],[1e3,650,50],[1700,650,55],[2400,800,60],[2900,950,70]]},{id:`elcap`,zh:`酋长岩贴壁`,en:`Up the face of El Capitan`,gaze:[`ribbon-fall`],pts:[[-3377,1908,40],[-3550,1700,45],[-3750,1450,40],[-3900,1250,30,2.8],[-4e3,1050,26,2.8],[-4100,900,24,2.8],[-4180,800,22,2.8],[-4212,768,30,2.8],[-4400,700,50],[-4700,620,50],[-4950,560,40],[-5082,522,24,2.8],[-5120,580,26,2.8],[-5150,660,30,2.8],[-5100,850,45,2.8],[-4900,1100,60],[-4600,1350,60]]}];function hp(e,t,n,r,i){let a=i*i,o=a*i;return .5*(2*t+(-e+n)*i+(2*e-5*t+4*n-r)*a+(-e+3*t-3*n+r)*o)}var gp=26;function _p(e,t,n,r){let i=e.pts,a=[];for(let n of e.gaze||[])if(typeof n==`string`){let e=(r||[]).find(e=>e.id===n);e&&e.base&&a.push({x:e.base.x,y:e.base.y+(e.drop_m||300)*.5,z:e.base.z,w:1,range:1500})}else a.push({x:n[0],y:t.heightAt(n[0],n[1])+n[2],z:n[1],w:n[3]||1,range:n[4]||1500});let o=[],s=[],c=[],l=[];for(let e=0;e<i.length-1;e++){let t=i[Math.max(0,e-1)],n=i[e],r=i[e+1],a=i[Math.min(i.length-1,e+2)],u=Math.max(2,Math.ceil(Math.hypot(r[0]-n[0],r[1]-n[1])/18));for(let e=0;e<u;e++){let i=e/u;o.push(hp(t[0],n[0],r[0],a[0],i)),s.push(hp(t[1],n[1],r[1],a[1],i)),c.push(n[2]+(r[2]-n[2])*i),l.push(Math.max(n[3]||.7,r[3]||.7))}}let u=i[i.length-1];o.push(u[0]),s.push(u[1]),c.push(u[2]),l.push(u[3]||.7);let d=o.length,f=new Float32Array(d),p=new Float32Array(d);for(let e=0;e<d;e++){let r=t.extremeInDisc(o[e],s[e],gp,!0,13),i=n?Math.max(.6,n(o[e],s[e]))*46:46;f[e]=r+c[e]+i,p[e]=f[e]}let m=new Float32Array(d);for(let e=1;e<d;e++)m[e]=Math.hypot(o[e]-o[e-1],s[e]-s[e-1])||1;let h=new Float32Array(d);for(let e=0;e<d;e++){let t=0,n=0;for(let r=e+1;r<=Math.min(d-1,e+5);r++)n+=m[r],t=Math.max(t,Math.abs(f[r]-f[e])/n);n=0;for(let r=e-1;r>=Math.max(0,e-5);r--)n+=m[r+1],t=Math.max(t,Math.abs(f[r]-f[e])/n);h[e]=Math.min(20,Math.max(l[e],t*1.05+.03))}for(let e=0;e<d;e++){let t=e>0?h[e-1]:0,n=e<d-1?h[e+1]:0;h[e]=Math.max(h[e],t,n)}let g=()=>{for(let e=0;e<80;e++){let e=!1;for(let t=1;t<d;t++){let n=Math.max(f[t],p[t-1]-h[t]*m[t]);n>p[t]+1e-4&&(p[t]=n,e=!0)}for(let t=d-2;t>=0;t--){let n=Math.max(p[t],p[t+1]-h[t+1]*m[t]);n>p[t]+1e-4&&(p[t]=n,e=!0)}if(!e)break}};g();for(let e=0;e<4;e++){let e=p.slice();for(let t=1;t<d-1;t++)p[t]=Math.max(f[t],(e[t-1]+2*e[t]+e[t+1])/4);g()}let _=0;for(let e=1;e<d;e++)_+=Math.hypot(o[e]-o[e-1],p[e]-p[e-1],s[e]-s[e-1]);let v=1/0,y=0,b=null;for(let e=0;e<d;e++){let n=t.extremeInDisc(o[e],s[e],gp,!0,13);if(p[e]-n<v&&(v=p[e]-n),e>0){let t=Math.abs(p[e]-p[e-1])/m[e];t/h[e]>y&&(y=t/h[e],b={i:e,s:t,lim:h[e],x:o[e],z:s[e],y:p[e]})}}return{id:e.id,zh:e.zh,en:e.en,n:d,len:_,x:Float32Array.from(o),y:p,z:Float32Array.from(s),minClear:v,maxSlope:y,worst:b,gaze:a}}function vp(e,t,n){let r=e.n;if(t<=0)return n.set(e.x[0],e.y[0],e.z[0]),n;let i=0;for(let a=1;a<r;a++){let o=Math.hypot(e.x[a]-e.x[a-1],e.y[a]-e.y[a-1],e.z[a]-e.z[a-1]);if(i+o>=t||a===r-1){let r=o>0?Math.min(1,(t-i)/o):0;return n.set(e.x[a-1]+(e.x[a]-e.x[a-1])*r,e.y[a-1]+(e.y[a]-e.y[a-1])*r,e.z[a-1]+(e.z[a]-e.z[a-1])*r),n}i+=o}return n}var yp=(e,t,n)=>e<t?t:e>n?n:e,bp=(e,t,n)=>{let r=yp((n-e)/(t-e),0,1);return r*r*(3-2*r)},xp=class{constructor(e){this.camera=e,this.route=null,this.s=0,this.speed=32,this.yaw=0,this.pitch=0,this.yawGoal=0,this.pitchGoal=0,this.roll=0,this.fov=62,this.gazeW=0,this.userHold=0,this.time=0,this.motion=!0,this.rumble=[],this.thunder=0,this.pos=new G,this.look=new G,this._m=new Ut,this._q=new bt,this._qr=new bt,this._up=new G(0,1,0),this._e=new $t(0,0,0,`YXZ`),this._dir=new G,this._v=new G,this._a=new G,this._b=new G,this._hx=0,this._hz=1,this._pitch0=0,this.entry=null,this.freeze=!1,this.faceHold=0,this.snap=!0}setRoute(e,t){this.route=e,this.s=t||0,this.snap=!0,this.entry=null}land(e,t,n,r){this.entry={pos:new G(e,t,n),t:0,dur:r||3}}lookAround(e,t){this.yawGoal=yp(this.yawGoal-e*.0045,-2.6,2.6),this.pitchGoal=yp(this.pitchGoal-t*.004,-1.1,1.1),this.userHold=3}face(e,t,n,r){let i=e-this.pos.x,a=t-this.pos.y,o=n-this.pos.z,s=Math.hypot(i,a,o)||1,c=Math.sin(this._pitch0),l=Math.cos(this._pitch0),u=this._hx,d=this._hz,f=(-u*c*i+l*a-d*c*o)/s,p=(u*l*i+c*a+d*l*o)/s,m=(-d*i+u*o)/s;this.yaw=this.yawGoal=yp(-Math.atan2(m,p),-3,3),this.pitch=this.pitchGoal=yp(Math.asin(yp(f,-1,1)),-1.1,1.1),this.faceHold=r||0,this.gazeW=0}nearest(e,t){let n=0,r=1/0,i=0,a=this.route;for(let o=0;o<a.n;o++){o>0&&(i+=Math.hypot(a.x[o]-a.x[o-1],a.y[o]-a.y[o-1],a.z[o]-a.z[o-1]));let s=Math.hypot(a.x[o]-e,a.z[o]-t);s<r&&(r=s,n=i)}return n}_gaze(e){let t=this.route;if(!t.gaze||this.faceHold>0||this.entry)return 0;let n=0;for(let r of t.gaze){let t=r.x-this.pos.x,i=r.y-this.pos.y,a=r.z-this.pos.z,o=Math.hypot(t,i,a)||1,s=(t*this._hx+a*this._hz)/(Math.hypot(t,a)||1),c=r.w*(1-bp(r.range*.35,r.range,o))*bp(-.25,.55,s);c>n&&(n=c,e.set(t/o,yp(i/o,-.62,.62),a/o).normalize())}return n}update(e,t,n){if(!this.route)return;let r=this.route,i=this.snap;this.userHold>0&&(this.userHold-=e),vp(r,this.s,this.pos),vp(r,this.s+250,this._a),vp(r,this.s-150,this._b);let a=this._a.x-this._b.x,o=this._a.z-this._b.z,s=Math.hypot(a,o);s>5&&(this._hx=a/s,this._hz=o/s),vp(r,this.s+110,this._a);let c=Math.hypot(this._a.x-this.pos.x,this._a.y-this.pos.y,this._a.z-this.pos.z)||1,l=yp(Math.asin(yp((this._a.y-this.pos.y)/c,-1,1)),-1,.8);this._pitch0=l;let u=this._gaze(this._dir)*(1-bp(0,3,this.userHold));this.gazeW+=(u-this.gazeW)*(i?1:1-Math.exp(-e*1.8));let d=yp(-l*1.5,0,1),f=(this.freeze?0:n?12:t?74:32)*(1-.5*this.gazeW)*(1+.45*d);if(this.speed+=(f-this.speed)*(1-Math.exp(-e*2.5)),this.freeze||(this.s+=this.speed*e),this.s>r.len-60&&(this.s=0),vp(r,this.s,this.pos),this.entry){this.entry.t+=e;let t=Math.min(1,this.entry.t/this.entry.dur);this.pos.lerpVectors(this.entry.pos,this.pos,t*t*(3-2*t)),t>=1&&(this.entry=null)}let p=Math.cos(l),m=this.gazeW*.85,h=this._hx*p+(this._dir.x-this._hx*p)*m,g=Math.sin(l)+(this._dir.y-Math.sin(l))*m,_=this._hz*p+(this._dir.z-this._hz*p)*m,v=Math.hypot(h,g,_)||1;this.look.set(this.pos.x+h/v*100,this.pos.y+g/v*100,this.pos.z+_/v*100),vp(r,this.s+40,this._a),vp(r,this.s+120,this._b);let y=Math.atan2(this._b.x-this._a.x,this._b.z-this._a.z)-Math.atan2(this._a.x-this.pos.x,this._a.z-this.pos.z);for(;y>Math.PI;)y-=2*Math.PI;for(;y<-Math.PI;)y+=2*Math.PI;let b=this.motion?yp(y/80*this.speed*.6,-.36,.36):0;this.roll+=(b-this.roll)*(i?1:1-Math.exp(-e*2));let x=this.motion?62+13*bp(34,80,this.speed)-5*this.gazeW:62;this.fov+=(x-this.fov)*(i?1:1-Math.exp(-e*2.2));let S=0,C=0,w=0,T=0;if(this.motion){this.time+=e;let t=this.time,n=.6+.9*yp(this.speed/74,0,1);S=(Math.sin(t*.83)+.6*Math.sin(t*1.37+1.3))*.0022*n,C=(Math.sin(t*.97+2.1)+.5*Math.sin(t*1.71))*.0018*n,w=Math.sin(t*.61+.7)*.003*n,T=Math.sin(t*1.13)*.07*n,this.thunder*=Math.exp(-e*2.4);let r=this.thunder;for(let e of this.rumble){let t=Math.hypot(e.x-this.pos.x,e.y-this.pos.y,e.z-this.pos.z);r=Math.max(r,e.k*(1-bp(90,900,t)))}r>.002&&(C+=r*.0035*Math.sin(t*23),S+=r*.003*Math.sin(t*31.7+.5),w+=r*.002*Math.sin(t*27.3))}let E=i?1:1-Math.exp(-e*5);this.yaw+=(this.yawGoal-this.yaw)*(i?1:1-Math.exp(-e*4)),this.pitch+=(this.pitchGoal-this.pitch)*(i?1:1-Math.exp(-e*4)),this._m.lookAt(this.pos,this.look,this._up),this._q.setFromRotationMatrix(this._m),this._e.set(this.pitch+C,this.yaw+S,this.roll+w),this._q.multiply(this._qr.setFromEuler(this._e)),this.camera.position.copy(this.pos),this.camera.position.y+=T,i?this.camera.quaternion.copy(this._q):this.camera.quaternion.slerp(this._q,E),this.camera.fov=this.fov,this.camera.near=1.5,this.camera.far=95e3,this.camera.updateProjectionMatrix(),this.snap=!1,this._v}},Sp=e=>e<.5?4*e*e*e:1-(-2*e+2)**3/2,Cp=class{constructor(e){this.camera=e,this._qr=new bt,this._z=new G(0,0,1),this.active=!1,this.t=0,this.dir=1,this.ripple=0,this.rippleR=0,this.scale=Ac,this.crossed=!1,this.rollK=1,this.e=0,this.dof=0}start(e,t,n,r,i,a,o){this.p0=e.pos.clone(),this.p3=t.pos.clone(),this.p1=n.clone(),this.q0=e.quat.clone(),this.q1=t.quat.clone(),this.f0=e.fov,this.f1=t.fov,this.n0=e.near,this.n1=t.near,this.r0=e.far,this.r1=t.far,this.duration=r,this.entering=i,this.onCross=a,this.onDone=o,this.t=0,this.active=!0,this.crossed=!1;let s=new G,c=.5;for(let e=1;e<=200;e++){let t=e/200;this.point(t,s);let n=s.x>-6144&&s.x<6144&&s.z>-3840&&s.z<3840&&s.y<3560;if(i&&n||!i&&!n){c=t;break}}this.tCross=c}point(e,t){let n=Sp(e),r=(1-n)*(1-n),i=2*(1-n)*n,a=n*n;return t.set(this.p0.x*r+this.p1.x*i+this.p3.x*a,this.p0.y*r+this.p1.y*i+this.p3.y*a,this.p0.z*r+this.p1.z*i+this.p3.z*a)}update(e){if(!this.active)return;this.t=Math.min(1,this.t+e/this.duration);let t=Sp(this.t);this.e=t,this.point(this.t,this.camera.position),this.camera.quaternion.slerpQuaternions(this.q0,this.q1,t);let n=Math.sin(Math.PI*t)*.2*(this.entering?1:-1)*this.rollK;n!==0&&this.camera.quaternion.multiply(this._qr.setFromAxisAngle(this._z,n)),this.dof=this.entering?1-t:t,this.camera.fov=this.f0+(this.f1-this.f0)*t,this.camera.near=Math.exp(Math.log(this.n0)+(Math.log(this.n1)-Math.log(this.n0))*t),this.camera.far=Math.exp(Math.log(this.r0)+(Math.log(this.r1)-Math.log(this.r0))*t),this.camera.updateProjectionMatrix(),this.scale=Ac**+(this.entering?1-t:t);let r=(this.t-this.tCross)*this.duration;r>=0?(this.crossed||(this.crossed=!0,this.onCross&&this.onCross()),this.ripple=Math.exp(-r*3.2),this.rippleR=r*1.3):this.ripple=0,this.t>=1&&(this.active=!1,this.ripple=0,this.onDone&&this.onDone())}},wp=class{constructor(){this.worker=null,this.kernel=null,this.ready=!1,this.local=!1,this.queue=[],this.seq=0,this.waiters=[],this.onFrame=null,this.lastProbes={},this.lastTotals=null,this.time=0,this.error=null,this.frames=0,this._pair=null,this._totalsWaiter=null}init(e){let{d8:t,acc:n,height:r,inflows:i,falls:a,doy:o,params:s}=e;return new Promise(c=>{if(!(e.forceLocal||typeof Worker>`u`))try{let e=new Worker(new URL(new URL(`worker-DU1Ec-w5.js`,import.meta.url).href,``+import.meta.url),{type:`module`});e.onmessage=e=>this._onMessage(e.data,c),e.onerror=l=>{this.ready?this.error=l.message||`worker error`:(e.terminate(),this.worker=null,this._initLocal({d8:t,acc:n,height:r,inflows:i,falls:a,doy:o,params:s},c))};let l=t.slice(),u=n.slice(),d=r.slice();e.postMessage({type:`init`,d8:l,acc:u,height:d,inflows:i,falls:a,doy:o,params:s},[l.buffer,u.buffer,d.buffer]),this.worker=e;return}catch(e){this.error=String(e)}this._initLocal({d8:t,acc:n,height:r,inflows:i,falls:a,doy:o,params:s},c)})}_initLocal(e,t){this.local=!0,this.kernel=new lf(e),this.kernel.setFalls(e.falls),this.kernel.setSeason(e.doy,0),this.ready=!0,this.lastProbes=this.kernel.probeFalls(),t({local:!0})}_onMessage(e,t){if(e.type===`ready`)this.ready=!0,t&&t({local:!1,extArea:e.extArea});else if(e.type===`frame`){this.time=e.time,this.lastProbes=e.probes,e.totals&&(this.lastTotals=e.totals),this.frames++,this.onFrame&&this.onFrame(e.A,e.B,e.probes,e.time),this.worker&&e.A&&this.worker.postMessage({type:`recycle`,A:e.A,B:e.B},[e.A.buffer,e.B.buffer]);for(let t=this.waiters.length-1;t>=0;t--)this.waiters[t].seq<=e.seq&&(this.waiters[t].resolve(e),this.waiters.splice(t,1))}else if(e.type===`totals`){if(this.lastTotals=e.totals,this._totalsWaiter){let t=this._totalsWaiter;this._totalsWaiter=null,t(e.totals)}}else e.type===`error`&&(this.error=e.message,console.error(`[sim worker]`,e.message))}step(e,t){this.queue.push({stamps:e?e.map(e=>({x:e.x,z:e.z,r:e.r,rate:e.rate,god:e.god})):null,env:t})}get pending(){return this.queue.length}flush(e){if(this.local){let e=this.kernel,t=null;for(let n of this.queue)e.step(n.stamps,n.env),t=n.env;return this.queue.length=0,this.time=e.time,this.lastProbes=e.probeFalls(),this.frames++,this.onFrame&&t&&(this._pair||(this._pair={A:new Uint8Array(2621440),B:new Uint8Array(655360)}),e.pack(this._pair.A,this._pair.B,t),this.onFrame(this._pair.A,this._pair.B,this.lastProbes,e.time)),Promise.resolve()}if(!this.queue.length)return Promise.resolve();let t=++this.seq,n=this.queue;return this.queue=[],new Promise(r=>{this.waiters.push({seq:t,resolve:r}),this.worker.postMessage({type:`step`,seq:t,steps:n,wantTotals:!!e})})}addFog(e,t,n,r){this.local?this.kernel.addFog(e,t,n,r):this.worker&&this.worker.postMessage({type:`fog`,x:e,z:t,r:n,amount:r})}setSeason(e,t){this.local?this.kernel.setSeason(e,t):this.worker&&this.worker.postMessage({type:`season`,doy:e,blend:t})}totals(){return this.local?Promise.resolve(this.kernel.totals()):new Promise(e=>{this._totalsWaiter=e,this.worker.postMessage({type:`totals`})})}};function Tp(e){let t=e>>>0;return function(){t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Ep(e,t,n){return e<t?t:e>n?n:e}var Dp={rainMax:23e-6,fallReal:2.6,rainExp:1,rainOnset:0,squeezeTau:1.45,squeezeDelay:.25,squeezeOffReal:1.8,glideReal:3,graceReal:8,throwMax:600,natRain:6e-6,natRainStorm:16e-6,recoverWorld:10800,capacitySqueezes:2.6,fullSqueezeSeconds:393,footFrac:.85,hero:{x:-1750,z:-2850,r:1500},wind0:{x:.3,z:.08}};function Op(e,t){let n=t||Dp;if(e<=n.squeezeDelay)return 0;let r=1-Math.exp(-e/n.squeezeTau);return r<n.rainOnset?0:(r-n.rainOnset)/(1-n.rainOnset)}function kp(e){let t=[{x:0,y:.3,z:0,rx:.62,ry:.42,rz:.62,shade:1}],n=5+Math.floor(e()*4);for(let r=1;r<n;r++){let n=e()*Math.PI*2,r=.3+e()*.42,i=.26+e()*.26;t.push({x:Math.cos(n)*r,y:i*.55+e()*.18,z:Math.sin(n)*r,rx:i*(.9+e()*.3),ry:i*(.62+e()*.25),rz:i*(.9+e()*.3),shade:.8+e()*.2})}return t}var Ap=class{constructor(e){this.p=Object.assign({},Dp,e.params||{}),this.rng=Tp(e.seed===void 0?20261017:e.seed),this.terrain=e.terrain,this.clouds=[],this.gusts=[],this.events=[],this.time=0,this.nextId=1,this.regime=`clear`,this.regimeT=15e3,this.regimeCount=0,this.wind={x:this.p.wind0.x,z:this.p.wind0.z},this.windGoal={x:this.p.wind0.x,z:this.p.wind0.z},this.windAngle=Math.atan2(this.p.wind0.z,this.p.wind0.x),this.stormTimer=0,this._g={u:0,v:0,mag:0},this._stamps=[],this._open()}_open(){let e=this.p.hero,t=this._spawn(e.x,e.z,e.r);t.hero=!0,t.fade=1;for(let e of[[-4300,-600,620],[2300,-2300,760],[3600,1700,560],[-1200,2500,700]]){let t=this._spawn(e[0],e[1],e[2]);t.fade=1}}_baseFor(e,t,n){return Ep(this.terrain.extremeInDisc(e,t,n*.8,!0,96)+320,2650,3200)}_spawn(e,t,n){if(this.clouds.length>=12)return null;let r=this.p,i=n*r.footFrac,a=tf(i),o=r.capacitySqueezes*r.rainMax*a*r.fullSqueezeSeconds,s={id:this.nextId++,x:e,z:t,vx:0,vz:0,r:n,foot:i,areaEff:a,base:this._baseFor(e,t,n),thick:Math.min(n*(.42+this.rng()*.2),3480-this._baseFor(e,t,n)),water:o,cap:o,squeeze:0,squeezeTarget:0,natRate:0,rain:0,landed:0,godFrac:0,fall:0,charge:0,boltAt:-1,shake:0,age:0,fade:0,dying:!1,hero:!1,held:!1,grab:0,grace:0,dryTold:!1,seed:this.rng()*1e9|0,lobes:kp(this.rng)};return this.clouds.push(s),s}cloudAt(e,t,n){let r=null,i=1/0;for(let a of this.clouds){let o=Math.hypot(a.x-e,a.z-t)-a.r*(1+(n||0));o<0&&o<i&&(i=o,r=a)}return r}setSqueeze(e,t){e.squeezeTarget=Ep(t,0,1)}shake(e,t){e.charge+=t,e.shake=1}moveTo(e,t,n,r,i){let a=e.r*.55;e.x=Ep(t,X+a,jc-a),e.z=Ep(n,Z+a,Mc-a);let o=Math.hypot(r,i),s=this.p.throwMax;e.vx=o>s?r*s/o:r,e.vz=o>s?i*s/o:i,e.grace=this.p.graceReal,e.base=this._baseFor(e.x,e.z,e.r)}condense(e,t,n){let r=420+620*Ep(n,0,1),i=this.cloudAt(e,t,.2);return i&&!i.hero?(i.r=Math.min(1500,Math.max(i.r,r)),i.foot=i.r*this.p.footFrac,i.areaEff=tf(i.foot),i.cap=this.p.capacitySqueezes*this.p.rainMax*i.areaEff*this.p.fullSqueezeSeconds,i.water=i.cap,i.dying=!1,i.fade=.25,i):(i=this._spawn(e,t,r),i&&(i.fade=.25),i)}addGust(e,t,n,r,i){let a=n-e,o=r-t,s=Math.hypot(a,o);if(s<1)return;let c=14*Ep(s/600,.6,1);this.gusts.push({x0:e,z0:t,x1:n,z1:r,ux:a/s*c,uz:o/s*c,sigma:240,age:0,dur:15*Math.max(i,1)}),this.gusts.length>8&&this.gusts.shift()}strike(e,t){let n=null,r=2500;for(let i of this.clouds){let a=Math.hypot(i.x-e,i.z-t);a<r&&(r=a,n=i)}this.events.push({type:`bolt`,x:e,z:t,y:this.terrain.heightAt(e,t),cloud:n?n.id:-1,t:this.time})}step(e,t){let n=this.p,r=Math.max(t,1e-6);this.time+=e,this.regimeT-=e,this.regimeT<=0&&this._nextRegime();let i=1-Math.exp(-e/(20*r));this.wind.x+=(this.windGoal.x-this.wind.x)*i,this.wind.z+=(this.windGoal.z-this.wind.z)*i;for(let t=this.gusts.length-1;t>=0;t--)this.gusts[t].age+=e,this.gusts[t].age>=this.gusts[t].dur&&this.gusts.splice(t,1);let a=1-Math.exp(-e/(n.glideReal*r)),o=1-Math.exp(-e/(n.squeezeOffReal*r)),s=e/(3*r),c=e/(2*r),l=0;for(let t=this.clouds.length-1;t>=0;t--){let i=this.clouds[t];if(i.age+=e,i.squeezeTarget>=i.squeeze?i.squeeze=i.squeezeTarget:i.squeeze+=(i.squeezeTarget-i.squeeze)*o,i.shake=Math.max(0,i.shake-e/(.4*r)),!i.held){let t=this.wind.x,n=this.wind.z;this.gusts.length&&(Yd(i.x,i.z,this.gusts,this._g),t+=this._g.u*1.4,n+=this._g.v*1.4),i.vx+=(t-i.vx)*a,i.vz+=(n-i.vz)*a,i.x+=i.vx*e,i.z+=i.vz*e}let u=i.water/i.cap/.12,d=u<1e-4?0:Math.min(1,u),f=i.squeeze>.01&&d>0?n.rainMax*i.squeeze**+n.rainExp*d:0,p=f+i.natRate*d;i.fall=p>0?Math.min(1,i.fall+e/(n.fallReal*r)):Math.max(0,i.fall-e/(.6*r));let m=p*i.fall*i.fall*(3-2*i.fall);i.rain=p,i.landed=m,i.godFrac=p>0?f/p:0,m>0&&l++,i.water=Math.max(0,i.water-m*i.areaEff*e);let h=i.squeeze>.01;h&&i.water<i.cap*1e-4&&!i.dryTold&&(i.dryTold=!0,this.events.push({type:`dry`,cloud:i.id,t:this.time})),h||(i.water=Math.min(i.cap,i.water+i.cap*e/n.recoverWorld),i.water>i.cap*.2&&(i.dryTold=!1));let g=i.r*.55,_=i.x<-6144+g||i.x>6144-g||i.z<-3840+g||i.z>3840-g;if(_&&(i.held||i.grace>0)){let e=Ep(i.x,X+g,jc-g),t=Ep(i.z,Z+g,Mc-g);e!==i.x&&(i.vx=0),t!==i.z&&(i.vz=0),i.x=e,i.z=t}else!i.dying&&_&&(i.dying=!0);if(i.grace>0&&(i.grace-=e/r),i.fade=i.dying?i.fade-c:Math.min(1,i.fade+s),i.fade<=0)this.clouds.splice(t,1);else if(i.charge>=1&&i.boltAt<0&&(i.boltAt=this.time+(3+3*this.rng())*r),i.boltAt>=0&&this.time>=i.boltAt){i.charge=0,i.boltAt=-1;let e=i.x+(this.rng()-.5)*i.r*.8,t=i.z+(this.rng()-.5)*i.r*.8;this.events.push({type:`bolt`,x:e,z:t,y:this.terrain.heightAt(e,t),cloud:i.id,t:this.time})}}if(this.regime===`storm`&&(this.stormTimer-=e,this.stormTimer<=0)){this.stormTimer=(4+5*this.rng())*r;let e=this.clouds.filter(e=>e.natRate>0&&e.charge<.2);e.length&&(e[Math.floor(this.rng()*e.length)].charge=1)}this._balance(r)}_nextRegime(){let e=this.rng(),t;t=this.regime===`clear`?e<.6?`showers`:`clear`:this.regime===`showers`?e<.55?`clear`:`storm`:e<.6?`showers`:`clear`,this.regime=t,this.regimeCount++;let n=this.rng();this.regimeT=t===`clear`?9e3+6e3*n:t===`showers`?5e3+3e3*n:4e3+3e3*n,this.windAngle+=(this.rng()-.5)*1.6;let r=t===`clear`?.8:t===`showers`?2.2:3.4;this.windGoal.x=Math.cos(this.windAngle)*r,this.windGoal.z=Math.sin(this.windAngle)*r*.6;for(let e of this.clouds)e.natRate=this._natFor();this.events.push({type:`regime`,regime:t,t:this.time})}_natFor(){if(this.regime===`clear`)return 0;let e=this.rng();return this.regime===`showers`?e<.45?this.p.natRain*(.5+e):0:e<.8?this.p.natRainStorm*(.5+e*.6):0}_balance(e){let t=this.regime===`clear`?5:this.regime===`showers`?9:12,n=this.clouds.filter(e=>!e.dying);if(n.length>t){let e=n.find(e=>!e.hero&&!e.held&&e.squeeze<.05&&e.natRate===0)||n.find(e=>!e.hero&&!e.held);e&&(e.dying=!0)}else if(n.length<t&&this.rng()<1-Math.exp(-1/(4*e))){let e=480+520*this.rng(),t=this.windGoal.x,n=this.windGoal.z,r=X+e+this.rng()*(jc-X-2*e),i=Z+e+this.rng()*(Mc-Z-2*e);Math.abs(t)>.3?r=t>0?X+e*.9:jc-e*.9:Math.abs(n)>.3&&(i=n>0?Z+e*.9:Mc-e*.9);let a=this._spawn(r,i,e);a&&(a.natRate=this._natFor())}}rainStamps(){let e=this._stamps;e.length=0;for(let t of this.clouds)t.landed>0&&t.fade>.05&&e.push({x:t.x,z:t.z,r:t.foot,rate:t.landed,god:t.godFrac});return e}totalRainRate(){let e=0;for(let t of this.clouds)e+=t.landed*t.areaEff;return e}},jp=.6,Mp=class{constructor(e){this.h=e||{},this.tool=`hand`,this.w=1e9,this.hgt=1e9,this.pointers=new Map,this.mode=`none`,this.mainId=null,this.ignore=null,this.pick=null,this.tDown=0,this.engageT=0,this.stillT=0,this.squeezeT=null,this.anchor={x:0,y:0},this.shakeDir=0,this.shakeTimes=[],this.lastShake=-9,this.lastTap=null,this.pinch=null}setViewport(e,t){this.w=e,this.hgt=t}setTool(e){this.tool=e}_call(e,t,n,r,i){let a=this.h[e];a&&a(t,n,r,i)}_p(){return this.pointers.get(this.mainId)}down(e,t,n,r,i,a){if(this.pointers.size===0&&(t<20||n<20||t>this.w-20||n>this.hgt-20)){this.ignore=e;return}if(this.pointers.set(e,{x:t,y:n,x0:t,y0:n,t0:r,prevX:t,vx:0,vy:0,lastT:r}),this.pointers.size===2){this._cancelTool();let[e,t]=Array.from(this.pointers.values());this.pinch={d:Math.hypot(e.x-t.x,e.y-t.y)||1,cx:(e.x+t.x)/2,cy:(e.y+t.y)/2},this.mode=`pinch`,this.mainId=null;return}if(this.pointers.size>2)return;this.mainId=e,this.pick=i||{kind:`none`},this.tDown=r,this.stillT=r,this.squeezeT=null,this.anchor={x:t,y:n},this.shakeDir=0,this.shakeTimes.length=0;let o=this.pick.kind;a===2||a===1?this.mode=`orbit`:o===`bead`?this.mode=`bead`:o===`ring`?this.mode=`ring`:this.tool===`sun`||this.tool===`season`?this.mode=`slide`:this.tool===`bolt`?this.mode=`tap`:this.tool===`fog`&&o===`ground`||this.tool===`wipe`&&o===`glass`?(this.mode=`paint`,this._call(`paint`,this.pick,t,n)):this.tool===`hand`&&o===`cloud`?(this.mode=`cloud`,this._call(`grab`,this.pick.cloud,t,n)):this.mode=`pending`}move(e,t,n,r){let i=this.pointers.get(e);if(!i)return;let a=t-i.x,o=n-i.y,s=Math.max(.001,r-i.lastT);if(i.vx=i.vx*.6+a/s*.4,i.vy=i.vy*.6+o/s*.4,i.x=t,i.y=n,i.lastT=r,this.mode===`pinch`){if(this.pointers.size<2)return;let[e,t]=Array.from(this.pointers.values()),n=Math.hypot(e.x-t.x,e.y-t.y)||1,r=(e.x+t.x)/2,i=(e.y+t.y)/2;this._call(`camera2`,r-this.pinch.cx,i-this.pinch.cy,n/this.pinch.d),this.pinch={d:n,cx:r,cy:i}}else if(e===this.mainId){switch(this.mode){case`pending`:Math.hypot(t-i.x0,n-i.y0)>6&&(this.mode=`orbit`,this._call(`orbit`,a,o));break;case`orbit`:this._call(`orbit`,a,o);break;case`cloud`:{if(this.squeezeT!==null){if(Math.hypot(t-this.anchor.x,n-this.anchor.y)>12)this.squeezeT=null,this._call(`squeeze`,this.pick.cloud,0),this.stillT=r,this.anchor={x:t,y:n};else break}else Math.hypot(t-this.anchor.x,n-this.anchor.y)>8&&(this.stillT=r,this.anchor={x:t,y:n});this._call(`drag`,this.pick.cloud,t,n,i);let e=t-i.prevX;if(Math.abs(e)>3){let t=Math.sign(e);this.shakeDir!==0&&t!==this.shakeDir&&this.shakeTimes.push(r),this.shakeDir=t}for(;this.shakeTimes.length&&r-this.shakeTimes[0]>2;)this.shakeTimes.shift();this.shakeTimes.length>=6&&r-this.lastShake>.5&&(this.lastShake=r,this.shakeTimes.length=0,this._call(`shake`,this.pick.cloud));break}case`hold`:Math.hypot(t-i.x0,n-i.y0)>10&&(this.mode=`stroke`,this._call(`stroke`,t,n,!0));break;case`stroke`:this._call(`stroke`,t,n,!1);break;case`paint`:this._call(`paint`,this.pick,t,n);break;case`bead`:this._call(`bead`,t,n);break;case`ring`:this._call(`ring`,a);break;case`slide`:this._call(`slide`,a,this.tool)}i.prevX=t}}up(e,t,n,r){if(this.ignore===e){this.ignore=null;return}let i=this.pointers.get(e);if(!i)return;if(this.pointers.delete(e),this.mode===`pinch`){this.pointers.size<2&&(this.mode=`none`,this.mainId=null);return}if(e!==this.mainId)return;let a=Math.hypot(t-i.x0,n-i.y0),o=r-i.t0<.3;switch(this.mode){case`cloud`:this._call(`squeeze`,this.pick.cloud,0),this._call(`release`,this.pick.cloud,i.vx,i.vy,a<8&&o),a<8&&o&&this._tap(t,n,r,this.pick);break;case`hold`:this._call(`holdEnd`,!0);break;case`stroke`:this._call(`strokeEnd`);break;case`paint`:this._call(`paintEnd`);break;case`ring`:this._call(`ringEnd`,!0);break;case`slide`:this._call(`slideEnd`,this.tool);break;case`tap`:a<8&&this._call(`strike`,this.pick);break;case`pending`:case`orbit`:a<8&&r-i.t0<.35&&this._tap(t,n,r,this.pick)}this.mode=`none`,this.mainId=null,this.pick=null,this.squeezeT=null}_tap(e,t,n,r){let i=this.lastTap;i&&n-i.t<.32&&Math.hypot(e-i.x,t-i.y)<30?(this.lastTap=null,this._call(`doubleTap`,e,t,r&&r.kind!==`none`?r:i.pick)):this.lastTap={x:e,y:t,t:n,pick:r}}_cancelTool(){switch(this.mode){case`cloud`:this._call(`squeeze`,this.pick.cloud,0),this._call(`release`,this.pick.cloud,0,0,!1);break;case`hold`:this._call(`holdEnd`,!1);break;case`stroke`:this._call(`strokeEnd`);break;case`paint`:this._call(`paintEnd`);break;case`ring`:this._call(`ringEnd`,!1);break;case`slide`:this._call(`slideEnd`,null)}this.squeezeT=null}cancel(){this._cancelTool(),this.pointers.clear(),this.mode=`none`,this.mainId=null,this.ignore=null,this.pick=null}update(e){let t=this._p();t&&(this.mode===`pending`&&e-this.tDown>=.3&&(this.mode=`hold`,this.engageT=e,this._call(`engage`,this.pick,t.x,t.y)),this.mode===`hold`&&this._call(`holding`,this.pick,t.x,t.y,e-this.engageT),this.mode===`cloud`&&(this.squeezeT===null&&e-this.stillT>=.25&&(this.squeezeT=this.stillT),this.squeezeT!==null&&this._call(`squeeze`,this.pick.cloud,Op(e-this.squeezeT))))}},Np=[`hand`,`bolt`,`fog`,`wipe`,`sun`,`season`],Pp=class{constructor(e){this.g=e,this.tool=`hand`,this.arc={kind:null,value:0,x:0,y:0},this.pausedTold=!1,this.preview=null,this.gustA=new W,this.gustB=new W,this.gustK=0,this.lastGust=null,this.lastFog=null,this.lastPaint=0,this.condensed=null,this.dragPrev=null,this.slideStart=null,this._o=new G,this._d=new G,this.gest=new Mp({orbit:(e,t)=>this.g.macro.orbit(e,t),camera2:(e,t,n)=>{this.g.macro.orbit(e,t),this.g.macro.zoom(1/n,null)},grab:e=>this._grab(e),drag:(e,t,n,r)=>this._drag(e,t,n,r),release:(e,t,n,r)=>this._release(e,t,n,r),squeeze:(e,t)=>this._squeeze(e,t),shake:e=>this._shake(e),engage:(e,t,n)=>this._engage(e,t,n),holding:(e,t,n,r)=>this._holding(e,t,n,r),holdEnd:e=>this._holdEnd(e),stroke:(e,t,n)=>this._stroke(e,t,n),strokeEnd:()=>{this.lastGust=null},paint:(e,t,n)=>this._paint(e,t,n),paintEnd:()=>{this.lastFog=null},strike:e=>this._strike(e),bead:(e,t)=>this._bead(e,t),ring:e=>this._ring(e),ringEnd:e=>this._ringEnd(e),slide:(e,t)=>this._slide(e,t),slideEnd:e=>this._slideEnd(e),doubleTap:(e,t,n)=>this._doubleTap(e,t,n)})}setTool(e){Np.includes(e)&&(this.tool=e,this.gest.setTool(e),this.g.emit(`tool`,e))}ray(e,t){let n=this.g.camera,r=this.g.canvas.getBoundingClientRect();return this._o.copy(n.position),this._d.set((e-r.left)/r.width*2-1,(1-(t-r.top)/r.height)*2-1,.5).unproject(n).sub(n.position).normalize(),{o:this._o,d:this._d}}_rayBox(e,t){let n=0,r=1/0,i=[X,1e3,Z],a=[jc,2900,Mc],o=[e.x,e.y,e.z],s=[t.x,t.y,t.z];for(let e=0;e<3;e++){if(Math.abs(s[e])<1e-9){if(o[e]<i[e]||o[e]>a[e])return null;continue}let t=(i[e]-o[e])/s[e],c=(a[e]-o[e])/s[e];if(t>c&&([t,c]=[c,t]),t>n&&(n=t),c<r&&(r=c),n>r)return null}return[n,r]}groundHit(e,t){let n=this._rayBox(e,t);if(!n)return null;let r=this.g.world.terrain,i=Math.max(2,(n[1]-n[0])/900),a=n[0];for(let o=n[0];o<=n[1]+i;o+=i){let n=e.x+t.x*o,i=e.y+t.y*o,s=e.z+t.z*o;if(i<r.heightAt(n,s)){let n=a,i=o;for(let a=0;a<12;a++){let a=(n+i)/2;e.y+t.y*a<r.heightAt(e.x+t.x*a,e.z+t.z*a)?i=a:n=a}let s=e.x+t.x*i,c=e.z+t.z*i;return{t:i,x:s,y:r.heightAt(s,c),z:c}}a=o}return null}planePoint(e,t,n){let{o:r,d:i}=this.ray(e,t);if(Math.abs(i.y)<1e-5)return null;let a=(n-r.y)/i.y;return a<=0?null:{x:r.x+i.x*a,z:r.z+i.z*a,t:a}}pick(e,t){let{o:n,d:r}=this.ray(e,t),i=this.g.tank.beadPos,a=(i.x-n.x)*r.x+(i.y-n.y)*r.y+(i.z-n.z)*r.z;if(a>0&&this.g.tank.bead.visible){let e=n.x+r.x*a-i.x,t=n.y+r.y*a-i.y,o=n.z+r.z*a-i.z;if(Math.sqrt(e*e+t*t+o*o)<640)return{kind:`bead`}}let o=r.x*r.x+r.z*r.z;if(o>1e-9){let e=n.x*r.x+n.z*r.z,t=n.x*n.x+n.z*n.z-fd*fd,i=e*e-o*t;if(i>0){let t=(-e-Math.sqrt(i))/o,a=n.y+r.y*t;if(t>0&&a>1590&&a<2310)return{kind:`ring`}}}let s=this.g.clouds.pick(n,r,this.g.weather);if(s)return{kind:`cloud`,cloud:s.cloud};let c=this.g.tank.wallHit(n,r),l=this.groundHit(n,r);return l&&(!c||l.t<c.t)?{kind:`ground`,x:l.x,y:l.y,z:l.z}:c?{kind:`glass`,wall:c}:{kind:`none`}}_blocked(){return this.g.paused?(this.pausedTold||(this.pausedTold=!0,this.g.emit(`toast`,`pauseToast`)),!0):(this.pausedTold=!1,!1)}_grab(e){e.held=!0,e.grab=1,this.dragPrev=null,this.g.heldCloud=e,this.g.vibrate(8),this.g.emit(`grab`,e)}_drag(e,t,n,r){let i=this.planePoint(t,n,e.base);if(!i)return;let a=performance.now()/1e3,o=0,s=0;if(this.dragPrev&&a>this.dragPrev.t){let e=a-this.dragPrev.t;o=(i.x-this.dragPrev.x)/e,s=(i.z-this.dragPrev.z)/e}this.dragPrev={x:i.x,z:i.z,t:a},this.g.weather.moveTo(e,i.x,i.z,o,s),this.arc.kind=null}_release(e,t,n,r){e.held=!1,e.grab=0,(r||Math.hypot(t,n)<250)&&(e.vx*=.3,e.vz*=.3),this.arc.kind=null,this.g.heldCloud=null,this.g.emit(`release`,e)}_squeeze(e,t){t>0&&this._blocked()?this.g.weather.setSqueeze(e,0):(this.g.weather.setSqueeze(e,t),t>0?(this.arc.kind=`squeeze`,this.arc.value=t,this.arc.x=this.g.inputX,this.arc.y=this.g.inputY,this.g.emit(`squeeze`,{cloud:e,level:t})):this.arc.kind===`squeeze`&&(this.arc.kind=null,this.g.emit(`squeezeEnd`,e)))}_shake(e){this._blocked()||(this.g.weather.shake(e,.55),this.g.vibrate(12),this.g.emit(`shake`,e))}_engage(e,t,n){e.kind!==`ground`||this._blocked()||(this.condensed=null,this.arc.kind=`condense`,this.arc.value=0,this.arc.x=t,this.arc.y=n,this.g.emit(`engage`,e))}_holding(e,t,n,r){if(!(e.kind!==`ground`||this._blocked())&&(this.arc.x=t,this.arc.y=n,this.arc.value=Math.min(1,Math.max(0,(r-jp)/(3-jp))),r>=3)){let t=Math.min(1,(r-3)/3),n=this.g.weather.condense(e.x,e.z,t);this.condensed=n,this.g.emit(`condense`,n)}}_holdEnd(){this.arc.kind=null,this.condensed=null}_stroke(e,t,n){if(this._blocked())return;let r=this.pick(e,t);r.kind===`ground`&&(n||!this.lastGust?this.lastGust={x:r.x,z:r.z}:Math.hypot(r.x-this.lastGust.x,r.z-this.lastGust.z)<140||(this.g.weather.addGust(this.lastGust.x,this.lastGust.z,r.x,r.z,this.g.timeScale),this.gustA.set(this.lastGust.x,this.lastGust.z),this.gustB.set(r.x,r.z),this.gustK=1,this.lastGust={x:r.x,z:r.z},this.g.emit(`gust`,{x:r.x,z:r.z})))}_paint(e,t,n){let r=performance.now()/1e3;if(this.tool===`fog`){if(this._blocked())return;let i=e.kind===`ground`?e:this.pick(t,n);if(i.kind!==`ground`||this.lastFog&&Math.hypot(i.x-this.lastFog.x,i.z-this.lastFog.z)<110&&r-this.lastPaint<.12)return;this.g.sim.addFog(i.x,i.z,400,.3),this.lastFog={x:i.x,z:i.z},this.lastPaint=r,this.g.emit(`fog`,i)}else if(this.tool===`wipe`){let{o:e,d:r}=this.ray(t,n),i=this.g.tank.wallHit(e,r);if(!i)return;this.g.tank.wipe(i.u,i.v,420/39936,420/(Wc-900)),this.g.emit(`wipe`,i)}}_strike(e){if(this._blocked())return;let t,n;if(e.kind===`ground`)t=e.x,n=e.z;else if(e.kind===`cloud`)t=e.cloud.x,n=e.cloud.z,this.g.weather.shake(e.cloud,.55);else return;this.g.weather.strike(t,n)}_bead(e,t){let{o:n,d:r}=this.ray(e,t),i=this.g.hour,a=1/0,o=new G;for(let e=0;e<24;e+=.1){this.g.tank.beadFor(e,o);let t=(o.x-n.x)*r.x+(o.y-n.y)*r.y+(o.z-n.z)*r.z;if(t<=0)continue;let s=Math.hypot(n.x+r.x*t-o.x,n.y+r.y*t-o.y,n.z+r.z*t-o.z);s<a&&(a=s,i=e)}this.g.setHour(i)}_ring(e){this.preview===null&&(this.preview=this.g.doy),this.preview=(this.preview+e*.25-1+365)%365+1,this.g.setPreview(this.preview),this.g.emit(`dateTip`,{doy:this.preview,x:this.g.inputX,y:this.g.inputY})}_ringEnd(e){this.preview!==null&&e&&this.g.setSeason(this.preview),this.preview=null,this.g.setPreview(null),this.g.emit(`dateTip`,null)}_slide(e,t){this.slideStart||(this.slideStart={hour:this.g.hour,doy:this.g.doy,sum:0}),this.slideStart.sum+=e,t===`sun`?this.g.setHour(this.slideStart.hour-this.slideStart.sum*.02):(this.preview=(this.slideStart.doy+this.slideStart.sum*.25-1+365)%365+1,this.g.setPreview(this.preview),this.g.emit(`dateTip`,{doy:this.preview,x:this.g.inputX,y:this.g.inputY}))}_slideEnd(e){e===`season`&&this.preview!==null&&this.g.setSeason(this.preview),this.preview=null,this.slideStart=null,this.g.setPreview(null),this.g.emit(`dateTip`,null)}_doubleTap(e,t,n){n.kind===`ground`?this.g.emit(`wantEnter`,n):n.kind===`none`&&this.g.macro.setPreset(`overview`,!1)}update(e,t){this.gest.update(t),this.gustK>0&&(this.gustK=Math.max(0,this.gustK-e/3),Q.uGust.value.set(this.gustA.x,this.gustA.y,this.gustB.x,this.gustB.y)),Q.uGustK.value=this.gustK;let n=this.arc.kind===`squeeze`||this.arc.kind===`condense`?this._arcCloud():this.g.heldCloud;n?Q.uLanding.value.set(n.x,n.z,n.foot,Math.min(1,Math.max(.6,this.arc.value*2))):this.debugHold?Q.uLanding.value.set(this.debugHold.x,this.debugHold.z,this.debugHold.foot,1):Q.uLanding.value.w=0}_arcCloud(){let e=this.gest.pick;return e&&e.kind===`cloud`?e.cloud:this.condensed}},Fp=e=>`<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">`+e+`</svg>`,Ip={hand:Fp(`<path d="M8 12V6.5a1.5 1.5 0 0 1 3 0V11"/><path d="M11 10.5V5a1.5 1.5 0 0 1 3 0v5.5"/><path d="M14 10.5V6.5a1.5 1.5 0 0 1 3 0V13"/><path d="M17 11.5a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-1.5a6 6 0 0 1-5-2.7L4.6 14a1.4 1.4 0 0 1 2.3-1.6L8 14"/>`),bolt:Fp(`<path d="M13 2 5 13.5h5.5L10 22l9-12.5h-5.5L13 2z"/>`),fog:Fp(`<path d="M4 8h13"/><path d="M7 12h13"/><path d="M4 16h11"/><path d="M8 20h9"/>`),wipe:Fp(`<rect x="3" y="5" width="18" height="14" rx="1.5"/><path d="M7 15c2-3 4-3 6 0s4 3 5 0"/>`),sun:Fp(`<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8"/>`),season:Fp(`<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5V7M12 17v3.5M3.5 12H7M17 12h3.5"/><circle cx="12" cy="12" r="2"/>`),help:Fp(`<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.6 2.2c-.8.5-1.1 1-1.1 1.8"/><path d="M12 17h.01"/>`),gear:Fp(`<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>`),close:Fp(`<path d="M6 6l12 12M18 6 6 18"/>`),next:Fp(`<path d="M5 6l7 6-7 6zM13 6l7 6-7 6z"/>`),exit:Fp(`<path d="M10 4H5v16h5"/><path d="M14 8l4 4-4 4M9 12h9"/>`),fast:Fp(`<path d="M4 6l6 6-6 6zM11 6l6 6-6 6z"/><path d="M19 6v12"/>`),up:Fp(`<path d="M12 5l6 8H6z"/>`),down:Fp(`<path d="M12 19l6-8H6z"/>`),flat:Fp(`<path d="M5 12h14"/>`),person:Fp(`<circle cx="12" cy="6" r="2.5"/><path d="M12 9v7M8 12h8M9.5 21l2.5-5 2.5 5"/>`)},$=e=>document.getElementById(e),Lp=e=>String(e).replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]),Rp=class{constructor(e){this.g=e,this.i18n=e.i18n,this.cache={},this.trayShown=!1,this.lineTimer=0,this.hintTimer=0,this.toastTimer=0,this.tipOn=!1,this.enterPos=null,this.herePos=null,this.hereTimer=0,this.qHist=[],this._v=new G;let t=$(`ui`);t.innerHTML=`<div id="label" class="card fade"><div class="date" id="l-date"></div><div class="row"><span id="l-time"></span><span id="l-rate"></span></div><div class="flow"><span class="name" id="l-fall"></span><span class="q" id="l-q"></span><span class="unit">m³/s</span><span id="l-trend"></span></div></div><div id="corner" class="fade"><button id="b-help">`+Ip.help+`</button><button id="b-gear">`+Ip.gear+`</button></div><div id="tray" class="card fade">`+Np.map(e=>`<button data-tool="`+e+`">`+Ip[e]+`<span></span></button>`).join(``)+`</div><div id="line" class="fade"></div><div id="hint" class="card fade"></div><div id="scale" class="fade"></div><div id="tip" class="card fade"></div><div id="toast" class="card fade"></div><div id="marker-enter" class="marker hidden"><span></span><i class="dot"></i></div><div id="marker-here" class="marker hidden">`+Ip.person+`<span></span></div><div id="micro" class="card hidden"><span class="route" id="m-route"></span><button id="m-boost">`+Ip.fast+`<span></span></button><button id="m-ff">`+Ip.next+`<span></span></button><button id="m-next">`+Ip.next+`<span></span></button><button id="m-exit">`+Ip.exit+`<span></span></button></div><svg id="arc" class="hidden" viewBox="0 0 46 46"><circle class="bg" cx="23" cy="23" r="19"/><circle class="fg" cx="23" cy="23" r="19" stroke-dasharray="119.4" stroke-dashoffset="119.4"/></svg><div id="panel" class="hidden"><div class="box card"><button class="close" id="p-close">`+Ip.close+`</button><div id="p-body"></div></div></div><div id="debug" class="hidden"></div><div id="intro" class="hidden"></div>`,$(`b-help`).addEventListener(`click`,()=>this.panel(`help`)),$(`b-gear`).addEventListener(`click`,()=>this.panel(`settings`)),$(`p-close`).addEventListener(`click`,()=>this.closePanel()),$(`panel`).addEventListener(`click`,e=>{e.target===$(`panel`)&&this.closePanel()});for(let e of t.querySelectorAll(`#tray button`))e.addEventListener(`click`,()=>this.g.tools.setTool(e.dataset.tool));$(`marker-enter`).addEventListener(`click`,()=>{this.enterPos&&this.g.emit(`wantEnter`,this.enterPos)});let n=(e,t,n)=>{let r=$(e),i=e=>{e.preventDefault(),t()},a=()=>n();r.addEventListener(`pointerdown`,i),r.addEventListener(`pointerup`,a),r.addEventListener(`pointerleave`,a),r.addEventListener(`pointercancel`,a)};n(`m-boost`,()=>this.g.boost=!0,()=>this.g.boost=!1),n(`m-ff`,()=>this.g.fastForward=!0,()=>this.g.fastForward=!1),$(`m-next`).addEventListener(`click`,()=>this.g.nextRoute()),$(`m-exit`).addEventListener(`click`,()=>this.g.exitMicro()),$(`line`).addEventListener(`click`,()=>{this.lineAction&&this.lineAction()}),this.relabel(),this._show(`label`,!0),this.g.params.has(`debug`)&&$(`debug`).classList.remove(`hidden`)}_set(e,t){this.cache[e]!==t&&(this.cache[e]=t,$(e).innerHTML=t)}_show(e,t){let n=$(e);n.classList.contains(`on`)!==t&&n.classList.toggle(`on`,t)}dateText(e){let t=Au(e),n=Eu[Du(e)];return this.i18n.lang===`zh`?t.month+1+`月`+t.day+`日 · `+n[1]:ku[t.month]+` `+t.day+` · `+n[2]}relabel(){let e=e=>this.i18n.t(e);document.documentElement.lang=this.i18n.lang===`zh`?`zh-CN`:`en`,document.title=e(`title`),$(`l-fall`).textContent=e(`fall`);for(let t of $(`tray`).querySelectorAll(`button`))t.querySelector(`span`).textContent=e(`tools.`+t.dataset.tool),t.setAttribute(`aria-label`,e(`tools.`+t.dataset.tool));$(`b-help`).setAttribute(`aria-label`,e(`help.title`)),$(`b-gear`).setAttribute(`aria-label`,e(`settings.title`)),$(`marker-enter`).querySelector(`span`).textContent=e(`marker.enter`),$(`marker-here`).querySelector(`span`).textContent=e(`hint.here`),$(`m-boost`).querySelector(`span`).textContent=e(`micro.boost`),$(`m-ff`).querySelector(`span`).textContent=e(`micro.ff`),$(`m-next`).querySelector(`span`).textContent=e(`micro.next`),$(`m-exit`).querySelector(`span`).textContent=e(`micro.exit`),this.cache={},this.panelKind&&this.panel(this.panelKind),this.hintKey&&($(`hint`).textContent=e(`hint.`+this.hintKey)),this.lineKey&&this.line(this.lineKey,this.lineVars,this.lineAction),this.toastKey&&($(`toast`).textContent=e(this.toastKey))}showTray(){this.trayShown||(this.trayShown=!0,this._show(`tray`,!0),this._show(`corner`,!0))}setTool(e){for(let t of $(`tray`).querySelectorAll(`button`))t.classList.toggle(`on`,t.dataset.tool===e)}line(e,t,n){this.lineKey=e,this.lineVars=t,this.lineAction=n||null;let r=$(`line`);r.textContent=this.i18n.t(e,t),r.style.pointerEvents=n?`auto`:`none`,r.style.cursor=n?`pointer`:`default`,this._show(`line`,!0),this.lineTimer=e===`story.prov`?9:6}hint(e,t,n,r){this.hintKey=e;let i=$(`hint`);i.textContent=this.i18n.t(`hint.`+e),i.style.left=t+`px`,i.style.top=n+`px`,this._show(`hint`,!0),this.hintTimer=r||5}toast(e){this.toastKey=e,$(`toast`).textContent=this.i18n.t(e),this._show(`toast`,!0),this.toastTimer=3.5}dateTip(e){let t=$(`tip`);e?(this.tipOn=!0,t.textContent=this.dateText(e.doy),t.style.left=e.x+`px`,t.style.top=Math.max(70,e.y)+`px`,this._show(`tip`,!0)):(this.tipOn=!1,this._show(`tip`,!1))}showEnter(e){this.enterPos=e,$(`marker-enter`).classList.remove(`hidden`)}hideEnter(){this.enterPos=null,$(`marker-enter`).classList.add(`hidden`)}showHere(e){this.herePos=e,this.hereTimer=18,$(`marker-here`).classList.remove(`hidden`)}_project(e){let t=this._v.set(e.x,e.y,e.z).project(this.g.camera),n=this.g.renderer.cssW,r=this.g.renderer.cssH;return{x:(t.x*.5+.5)*n,y:(1-(t.y*.5+.5))*r,ok:t.z<1&&t.z>-1}}update(e){let t=this.g,n=e=>this.i18n.t(e),r=t.previewDoy||t.doy;this._set(`l-date`,Lp(this.dateText(r)));let i=Math.floor(t.hour),a=Math.floor((t.hour-i)*60);this._set(`l-time`,(i<10?`0`:``)+i+`:`+(a<10?`0`:``)+a),this._set(`l-rate`,t.paused?n(`paused`):`×`+t.timeScale),$(`label`).classList.toggle(`paused`,t.paused);let o=t.probes&&t.probes[`yosemite-falls`],s=o?o.q:0;for(this._set(`l-q`,s>=10?s.toFixed(1):s.toFixed(2)),this.qHist.push({t:t.realTime,q:s});this.qHist.length&&t.realTime-this.qHist[0].t>2;)this.qHist.shift();let c=this.qHist[0].q,l=s>c*1.08+.01?`up`:s<c*.92-.01?`down`:`flat`;this._set(`l-trend`,Ip[l]),this.lineTimer>0&&(this.lineTimer-=e)<=0&&this._show(`line`,!1),this.hintTimer>0&&(this.hintTimer-=e)<=0&&(this._show(`hint`,!1),this.hintKey=null),this.toastTimer>0&&(this.toastTimer-=e)<=0&&this._show(`toast`,!1);for(let[e,n]of[[`marker-enter`,this.enterPos],[`marker-here`,this.herePos]]){if(!n)continue;let r=this._project(n),i=$(e);i.style.left=r.x+`px`,i.style.top=r.y+`px`,i.style.visibility=r.ok&&t.view===`macro`?`visible`:`hidden`}this.hereTimer>0&&(this.hereTimer-=e)<=0&&(this.herePos=null,$(`marker-here`).classList.add(`hidden`));let u=t.tools.arc,d=$(`arc`);if(u.kind&&u.value>.01?(d.classList.remove(`hidden`),d.style.left=u.x+`px`,d.style.top=u.y-79+`px`,d.querySelector(`.fg`).setAttribute(`stroke-dashoffset`,(119.4*(1-u.value)).toFixed(1))):d.classList.contains(`hidden`)||d.classList.add(`hidden`),$(`scale`),t.trans.active){let e=Math.max(1,Math.round(t.trans.scale));this._set(`scale`,`1 : `+(e>=1e3?Math.floor(e/1e3)+` `+String(e%1e3).padStart(3,`0`):String(e))),this._show(`scale`,!0)}else this._show(`scale`,!1);let f=t.view===`micro`;if($(`micro`).classList.toggle(`hidden`,!f),f){let e=t.routes.find(e=>e.id===t.routeId);this._set(`m-route`,Lp(this.i18n.lang===`zh`?e.zh:e.en))}if(this.trayShown&&($(`tray`).style.visibility=f?`hidden`:`visible`),t.params.has(`debug`)){let e=t.renderer.stats;this._set(`debug`,e.fps.toFixed(0)+` fps  `+e.frameMs.toFixed(1)+` ms
`+e.drawCalls+` calls  `+(e.triangles/1e3).toFixed(0)+`k tris
scale `+e.renderScale.toFixed(2)+`  `+e.quality+`
sim `+t.sim.pending+` pending`)}}closePanel(){this.panelKind=null,$(`panel`).classList.add(`hidden`)}panel(e){this.panelKind=e;let t=e=>this.i18n.t(e),n=this.g.settings,r=``;if(e===`settings`){let e=(e,t)=>`<div class="seg" data-key="`+e+`">`+t.map(t=>`<button data-v="`+t[0]+`"`+(String(n[e])===String(t[0])?` class="on"`:``)+`>`+Lp(t[1])+`</button>`).join(``)+`</div>`;r=`<h2>`+Lp(t(`settings.title`))+`</h2><div class="opt"><span>`+Lp(t(`settings.lang`))+`</span>`+e(`lang`,[[`zh`,`中文`],[`en`,`English`]])+`</div><div class="opt"><span>`+Lp(t(`settings.quality`))+`</span>`+e(`quality`,[[`auto`,t(`settings.qauto`)],[`low`,t(`settings.qlow`)],[`medium`,t(`settings.qmedium`)],[`high`,t(`settings.qhigh`)]])+`</div><div class="opt"><span>`+Lp(t(`settings.fps`))+`</span>`+e(`fps`,[[0,t(`settings.fpsoff`)],[30,`30`],[60,`60`]])+`</div><div class="opt"><span>`+Lp(t(`settings.mute`))+`</span>`+e(`mute`,[[0,t(`settings.narrativeOff`)],[1,t(`settings.narrativeOn`)]])+`</div><div class="opt"><span>`+Lp(t(`settings.narrative`))+`</span>`+e(`narrative`,[[1,t(`settings.narrativeOn`)],[0,t(`settings.narrativeOff`)]])+`</div><div class="opt"><span>`+Lp(t(`settings.motion`))+`</span>`+e(`motion`,[[0,t(`settings.motionOff`)],[1,t(`settings.motionOn`)]])+`</div><div class="opt"><span></span><div class="seg"><button class="act" data-act="hints">`+Lp(t(`settings.hints`))+`</button><button class="act" data-act="about">`+Lp(t(`settings.about`))+`</button></div></div>`}else if(e===`help`){let e=this.i18n.s.help.rows;r=`<h2>`+Lp(t(`help.title`))+`</h2><table><tr><th>`+this.i18n.s.help.head.map(Lp).join(`</th><th>`)+`</th></tr>`+e.map(e=>`<tr><td>`+e.map(Lp).join(`</td><td>`)+`</td></tr>`).join(``)+`</table>`}else{let e=this.g.world.meta,n=this.i18n.lang,i=e.attribution[n]||e.attribution.en;r=`<h2>`+Lp(t(`about.title`))+`</h2><p><b>`+Lp(t(`about.data`))+`</b><br>`+Lp(i)+`</p><p><b>`+Lp(t(`about.sim`))+`</b><br>`+Lp(n===`zh`?`降水、积雪、下渗与汇流在 Web Worker 里按真实高程和 D8 流向计算；同一套常数用于所有降雨。`:`Rain, snow, infiltration and runoff are computed in a Web Worker on the real elevations and D8 flow directions; every rain uses the same constants.`)+`</p><p><b>`+Lp(t(`about.tech`))+`</b><br>`+Lp(n===`zh`?`Vite · three.js · WebGL2 · Web Audio。运行时不请求任何外部资源。`:`Vite, three.js, WebGL2, Web Audio. No external requests at run time.`)+`</p>`}$(`p-body`).innerHTML=r,$(`panel`).classList.remove(`hidden`);for(let t of $(`p-body`).querySelectorAll(`.seg[data-key] button`))t.addEventListener(`click`,()=>{let n=t.parentElement.dataset.key,r=t.dataset.v;(n===`fps`||n===`mute`||n===`narrative`||n===`motion`)&&(r=Number(r)),this.g.setSetting(n,r),this.panel(e)});for(let e of $(`p-body`).querySelectorAll(`button[data-act]`))e.addEventListener(`click`,()=>{e.dataset.act===`about`?this.panel(`about`):(this.g.story.resetHints(),this.closePanel())})}intro(e){let t=$(`intro`);if(this.g.params.has(`nointro`)){e();return}t.classList.remove(`hidden`),t.addEventListener(`pointerdown`,()=>r(),{once:!0});let n=!1,r=()=>{n||(n=!0,t.classList.add(`lift`),setTimeout(()=>t.classList.add(`hidden`),2600),e())};setTimeout(()=>t.classList.add(`lift`),1400),setTimeout(r,3200)}},zp=`shanhe.seen.v1`,Bp=class{constructor(e){this.g=e,this.seen={};try{this.seen=JSON.parse(window.localStorage.getItem(zp)||`{}`)||{}}catch{this.seen={}}this.enabled=!e.params.has(`nointro`),this.narrative=!0,this.start=0,this.idle=0,this.lastLine=-99,this.lineTimes=[],this.hintBusy=0,this.grabbed=!1,this.grabT=0,this.squeezed=!1,this.squeezeT=0,this.releasedAt=-99,this.orbited=!1,this.everEntered=!1,this.microT=0,this.peakQ=0,this.peakDone=!1,this.peakPending=!1,this.squeezeInfo=null,this.cloud=null,this.rainTold=!1,e.on((e,t)=>this._on(e,t))}_save(){try{window.localStorage.setItem(zp,JSON.stringify(this.seen))}catch{}}resetHints(){this.seen={},this._save(),this.enabled=!0,this.idle=0,this.start=this.g.realTime}_screen(e){let t=this.g.hud._project(e);return{x:Math.min(this.g.renderer.cssW-90,Math.max(90,t.x)),y:Math.min(this.g.renderer.cssH-60,Math.max(110,t.y-46))}}_hint(e,t,n,r){let i=this.g.realTime;if(!this.enabled||this.seen[e]||!r&&i<this.hintBusy)return!1;this.seen[e]=1,this._save(),this.hintBusy=i+(n||5)+1;let a=t?this._screen(t):{x:this.g.renderer.cssW/2,y:this.g.renderer.cssH*.4};return this.g.hud.hint(e,a.x,a.y,n),!0}_line(e,t,n){if(!this.narrative)return!1;let r=this.g.realTime;return r-this.lastLine<5||(this.lineTimes=this.lineTimes.filter(e=>r-e<30),this.lineTimes.length>=3)?!1:(this.lastLine=r,this.lineTimes.push(r),this.g.hud.line(e,t,n),!0)}_ago(e){let t=this.g.i18n.s.story.ago;return e<5?t.now:e<90?t.sec.replace(`{n}`,String(Math.round(e))):t.min.replace(`{n}`,String(Math.round(e/60)))}_on(e,t){let n=this.g;if(e===`input`)this.idle=0,t===`orbit`&&(this.orbited=!0);else if(e===`grab`)this.grabbed=!0,this.grabT=n.realTime,this.squeezed=!1,this.cloud=t,this.idle=0;else if(e===`squeeze`)t.level>.02&&!this.squeezed&&(this.squeezed=!0,this.squeezeT=n.realTime,this.peakQ=0,this.peakDone=!1,this.rainTold=!1,this.squeezeInfo={t:n.realTime,z:t.cloud.z});else if(e===`squeezeEnd`){let e=n.realTime-this.squeezeT;this.squeezed&&e>.4&&e<8&&t&&this._hint(`squeezeLonger`,{x:t.x,y:t.base+t.thick,z:t.z},5),this.squeezed=!1,this.grabbed=!1,this.releasedAt=n.realTime}else e===`release`?(this.grabbed=!1,this.releasedAt=n.realTime):e===`bolt`?this._line(`story.bolt`):e===`season`?this._line(`story.season`):e===`regime`?this._line(`story.weather`):e===`dry`?this._hint(`cloudDry`,null,5):e===`view`?t===`micro`&&(this.microT=0,this.everEntered=!0,this._hint(`micro`,null,7,!0)):e===`exit`&&this._hint(`here`,t,6,!0)}update(e){let t=this.g,n=t.realTime;if(this.start||(this.start=n),this.idle+=e,t.view===`macro`){if(this.idle>6&&!this.grabbed){let e=t.weather.clouds.find(e=>e.hero)||t.weather.clouds[0];e&&this._hint(`dragCloud`,{x:e.x,y:e.base+e.thick*.5,z:e.z},5),this.seen.dragCloud&&(this.idle=0)}if(this.grabbed&&!this.squeezed&&n-this.grabT>4){let e=this.cloud;e&&this._hint(`holdStill`,{x:e.x,y:e.base+e.thick*.6,z:e.z},5),this.grabT=n+8}!this.orbited&&n-this.releasedAt>3&&n-this.releasedAt<6&&this._hint(`orbit`,null,5),!this.everEntered&&n-this.start>150&&this.idle>2&&this._hint(`enter`,{x:0,y:1900,z:0},7)}let r=t.probes&&t.probes[`yosemite-falls`],i=this.cloud;if(i&&this.squeezed&&!this.rainTold&&i.fall>=.98&&(this.rainTold=!0,this._line(`story.rain`)),r&&this.squeezeInfo&&n-this.squeezeInfo.t<400){let e=r.q;if(e>this.peakQ&&(this.peakQ=e),!this.seen.flow&&e>.25&&e<1&&this._line(`story.flow`,null,()=>t.macro.setPreset(`falls`,!1))&&(this.seen.flow=1,this._save()),!this.seen.woke&&e>=1&&this._line(`story.woke`)&&(this.seen.woke=1,this._save()),!this.peakDone&&this.peakQ>=2.5&&e<this.peakQ*.97){this.peakDone=!0,this.peakQ=-1;let e=t.world.meta.waterfalls.list.find(e=>e.id===`yosemite-falls`).foot;t.hud.showEnter({x:e.x,y:e.y+30,z:e.z}),this.peakPending=!0}}if(this.peakPending&&this._line(`story.peak`)&&(this.peakPending=!1),t.view===`micro`&&(this.microT+=e,this.microT>5&&!this.seen.prov&&r&&this.squeezeInfo)){let e=r.godShareFoot;if(e>.15){let r=this.squeezeInfo.z<-1200?`n`:this.squeezeInfo.z>1200?`s`:`v`,i=t.i18n.s.story.where[r];this._line(`story.prov`,{p:Math.round(e*100),t:this._ago(n-this.squeezeInfo.t),where:i})&&(this.seen.prov=1,this._save())}}}},Vp=class{constructor(){this.ctx=null,this.muted=!1,this.ready=!1}unlock(){if(this.ctx){this.ctx.state===`suspended`&&this.ctx.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(e)try{let t=this.ctx=new e;this.master=t.createGain(),this.master.gain.value=this.muted?0:.8,this.master.connect(t.destination);let n=t.sampleRate*2,r=t.createBuffer(1,n,t.sampleRate),i=r.getChannelData(0),a=22222;for(let e=0;e<n;e++)a=Math.imul(a,1664525)+0x3c6ef35f>>>0,i[e]=a/0x80000000-1;this.noise=r;let o=(e,n,i)=>{let a=t.createBufferSource();a.buffer=r,a.loop=!0;let o=t.createBiquadFilter();o.type=e,o.frequency.value=n,o.Q.value=i;let s=t.createGain();return s.gain.value=0,a.connect(o).connect(s).connect(this.master),a.start(),{f:o,g:s}};this.amb=o(`lowpass`,160,.5),this.rain=o(`bandpass`,1400,.4),this.water=o(`bandpass`,520,.6),this.wind=o(`bandpass`,320,.8),this.tone=t.createOscillator(),this.tone.type=`triangle`,this.tone.frequency.value=180,this.toneGain=t.createGain(),this.toneGain.gain.value=0,this.tone.connect(this.toneGain).connect(this.master),this.tone.start(),this.ready=!0}catch{this.ctx=null}}setMuted(e){this.muted=e,this.master&&this.master.gain.setTargetAtTime(e?0:.8,this.ctx.currentTime,.05)}update(e){if(!this.ready)return;let t=this.ctx.currentTime,n=(e,n)=>e.setTargetAtTime(Number.isFinite(n)?n:0,t,.12),r=1-e.macro;n(this.amb.g.gain,.03*e.macro),n(this.rain.g.gain,e.rain*(.05*e.macro+.16*r)),n(this.rain.f.frequency,500*e.macro+1700*r);let i=Math.min(1,Math.sqrt(Math.max(0,e.flow))*.45);n(this.water.g.gain,i*(.05*e.macro+.2*r)),n(this.water.f.frequency,330*e.macro+560*r),n(this.wind.g.gain,r*(.025+.012*Math.min(6,e.wind))),n(this.toneGain.gain,.045*e.squeeze),n(this.tone.frequency,170+320*e.squeeze)}whoosh(){if(!this.ready)return;let e=this.ctx,t=e.currentTime,n=e.createBufferSource();n.buffer=this.noise;let r=e.createBiquadFilter();r.type=`bandpass`,r.Q.value=1.2,r.frequency.setValueAtTime(350,t),r.frequency.exponentialRampToValueAtTime(1500,t+.22);let i=e.createGain();i.gain.setValueAtTime(0,t),i.gain.linearRampToValueAtTime(.14,t+.05),i.gain.exponentialRampToValueAtTime(.001,t+.4),n.connect(r).connect(i).connect(this.master),n.start(t,Math.random()),n.stop(t+.45)}thunder(e,t){if(!this.ready)return;let n=this.ctx,r=n.currentTime+Math.max(0,e),i=(e,t,r,i)=>{let a=n.createBufferSource();a.buffer=this.noise,a.loop=!0;let o=n.createBiquadFilter();o.type=`lowpass`,o.frequency.value=e;let s=n.createGain();s.gain.setValueAtTime(0,i),s.gain.linearRampToValueAtTime(t,i+.03),s.gain.exponentialRampToValueAtTime(.001,i+r),a.connect(o).connect(s).connect(this.master),a.start(i,Math.random()),a.stop(i+r+.1)};t>.5?i(150,.55,1.7,r):(i(3200,.5,.3,r),i(240,.6,2.4,r+.05))}},Hp=`shanhe.settings.v1`,Up=[1,10,60,240],Wp=new class{constructor(e){this.canvas=e,this.params=new URLSearchParams(window.location.search),this.settings={lang:null,quality:`auto`,fps:60,mute:0,narrative:1,motion:0};try{Object.assign(this.settings,JSON.parse(window.localStorage.getItem(Hp)||`{}`)||{})}catch{}this.i18n=new qc(this.params.get(`lang`)||this.settings.lang||Jc()),this.ready=!1,this.error=null,this.doy=Number(this.params.get(`season`)||288),this.hour=Number(this.params.get(`t`)||14),this.previewDoy=null,this.timeScale=60,this.macroScale=60,this.paused=!1,this.boost=!1,this.slow=!1,this.fastForward=!1,this.reduceMotion=!!this.settings.motion,this.worldTime=0,this.accum=0,this.realTime=0,this.stepMs=Number(this.params.get(`step`)||0),this.frame=0,this.view=`macro`,this.last=0,this.flash=0,this.lensWet=0,this.autumnVis=Gl(this.doy),this.rainHere=0,this.snowHere=0,this.inputX=0,this.inputY=0,this.heldCloud=null,this.looking=!1,this._flushBusy=!1,this._lastFlush=0,this._advancing=!1,this._frameWaiters=[],this._frameBound=e=>this._frame(e),this.listeners=[]}on(e){this.listeners.push(e)}emit(e,t){for(let n of this.listeners)n(e,t)}async start(){let e=this.settings.quality,t=this.params.get(`q`)||(e&&e!==`auto`?e:bu());this.renderer=new xu(this.canvas,yu[t]?t:`medium`),this.renderer.targetFps=Number(this.settings.fps)||0,this.scene=new Dn,this.camera=new Qi(35,this.renderer.cssW/this.renderer.cssH,1,1e6),this.world=await Fl();let n=this.renderer.quality;if(n.detail){let e=ed(this.renderer.gl,1024);Q.uRockDetail.value=e.rock,Q.uGroundDetail.value=e.ground}this.terrain=new Zu(this.world,n),this.far=new rd(this.world,n),this.hall=new dd,this.tank=new Td(this.world),this.tank.setRingRows(this.i18n.lang===`zh`),this.clouds=new Gd(n,this.renderer.post,this.renderer.hdr),this.renderer.clouds=this.clouds,this.sky=new Jd,this.sky.mesh.visible=!1,this.water=new Sf(this.world,n),this.trees=new Qf(this.world,this.terrain,n),this.trees.group.visible=!1,this.cover=new lp(this.world,this.terrain,n),this.cover.group.visible=!1,this.renderer.casters={terrain:this.terrain.casters(),trees:this.trees.casters()},this.renderer.treeRange=n.treeRange,this.params.get(`shadow`)===`0`&&this.renderer.shadows.disable(),this.scene.add(this.far.mesh,this.hall.group,this.tank.group,this.terrain.group,this.trees.group,this.cover.group,this.sky.mesh,this.clouds.group,this.water.group),this.macro=new pp(this.camera),this.micro=new xp(this.camera),this.trans=new Cp(this.camera);let r=this.world.meta.waterfalls.list.filter(e=>e.path);this.routes=mp.map(e=>_p(e,this.world.terrain,(e,t)=>this.terrain.forestAt(e,t),r)),this.micro.rumble=r.map((e,t)=>({x:e.base.x,y:e.base.y+80,z:e.base.z,i:t,k:0})),this.sim=new wp,this.sim.onFrame=(e,t,n)=>{this.terrain.setSimTextures(e,t),this.probes=n},await this.sim.init({d8:this.world.d8,acc:this.world.acc,height:this.world.height,inflows:this.world.meta.hydrology.inflows,falls:this.world.meta.waterfalls.list.filter(e=>e.brink),doy:this.doy,forceLocal:this.params.get(`sim`)===`local`}),this.weather=new Ap({terrain:this.world.terrain,seed:Number(this.params.get(`seed`)||20261017)}),this.tools=new Pp(this),this.hud=new Rp(this),this.story=new Bp(this),this.sound=new Vp,this.sound.muted=!!this.settings.mute,this.story.narrative=!!this.settings.narrative,this.hud.setTool(this.tools.tool),this._bindInput(),window.addEventListener(`resize`,()=>this._resize()),this._resize();try{this.renderer.gl.getContext().getExtension(`KHR_parallel_shader_compile`)?await this.renderer.gl.compileAsync(this.scene,this.camera):this.renderer.gl.compile(this.scene,this.camera)}catch{}this.ready=!0;let i=document.getElementById(`boot`);i&&(this.params.has(`nointro`)?i.remove():i.classList.add(`done`));let a=this.params.get(`view`);a&&a.startsWith(`micro:`)?this.enterMicro(a.slice(6),{instant:!0}):a&&this.macro.setPreset(a,!0),this.hud.intro(()=>{this.params.has(`nointro`)||a?this.hud.showTray():this.macro.flyTo(`overview`,10),this._introEnd=this.realTime+10}),!this.params.has(`nointro`)&&!a&&this.macro.setPreset(`hall`,!0),this.last=performance.now(),requestAnimationFrame(this._frameBound)}_resize(){this.renderer.resize(),this.camera.aspect=this.renderer.cssW/this.renderer.cssH,this.camera.updateProjectionMatrix(),this.tools&&this.tools.gest.setViewport(window.innerWidth,window.innerHeight)}_bindInput(){let e=this.canvas,t=()=>performance.now()/1e3;e.addEventListener(`pointerdown`,n=>{this.sound.unlock(),this.emit(`input`,`down`),this.inputX=n.clientX,this.inputY=n.clientY;try{e.setPointerCapture(n.pointerId)}catch{}this.view===`micro`?(this.looking=!0,this.lookId=n.pointerId,this.lookX=n.clientX,this.lookY=n.clientY):this.view===`macro`&&this.tools.gest.down(n.pointerId,n.clientX,n.clientY,t(),this.tools.pick(n.clientX,n.clientY),n.button)}),e.addEventListener(`pointermove`,e=>{this.inputX=e.clientX,this.inputY=e.clientY,this.view===`micro`?this.looking&&e.pointerId===this.lookId&&(this.micro.lookAround(e.clientX-this.lookX,e.clientY-this.lookY),this.lookX=e.clientX,this.lookY=e.clientY):this.view===`macro`&&(e.buttons&&this.emit(`input`,this.tools.gest.mode===`orbit`?`orbit`:`move`),this.tools.gest.move(e.pointerId,e.clientX,e.clientY,t()))});let n=(e,n)=>{this.view===`micro`?this.looking=!1:n?this.tools.gest.cancel():this.tools.gest.up(e.pointerId,e.clientX,e.clientY,t())};e.addEventListener(`pointerup`,e=>n(e,!1)),e.addEventListener(`pointercancel`,e=>n(e,!0)),e.addEventListener(`contextmenu`,e=>e.preventDefault()),e.addEventListener(`wheel`,e=>{if(e.preventDefault(),this.view!==`macro`)return;let t=this.tools.pick(e.clientX,e.clientY);this.macro.zoom(Math.exp(Math.max(-120,Math.min(120,e.deltaY))*.0014),t.kind===`ground`?new G(t.x,t.y,t.z):null)},{passive:!1});for(let e of[`gesturestart`,`gesturechange`,`dblclick`])document.addEventListener(e,e=>e.preventDefault(),{passive:!1});window.addEventListener(`keydown`,e=>{if(e.metaKey||e.ctrlKey||e.altKey)return;this.sound.unlock(),this.emit(`input`,`key`);let t=e.key;if(t>=`1`&&t<=`6`)this.tools.setTool(Np[Number(t)-1]),this.hud.showTray();else if(t===` `)e.preventDefault(),this.togglePause();else if(t===`[`||t===`]`){if(this.view!==`macro`)return;let e=Up.indexOf(this.timeScale);this.setTimeScale(Up[Math.max(0,Math.min(Up.length-1,e+(t===`]`?1:-1)))])}else t===`Enter`?this.view===`macro`&&this.emit(`wantEnter`,{x:-558,z:-1014}):t===`Escape`||t===`Tab`?(e.preventDefault(),this.hud.panelKind?this.hud.closePanel():this.view===`micro`&&this.exitMicro()):t===`w`||t===`W`||t===`ArrowUp`?this.boost=!0:t===`s`||t===`S`||t===`ArrowDown`?this.slow=!0:t===`n`||t===`N`?this.nextRoute():t===`t`||t===`T`?this.fastForward=!0:t===`?`&&this.hud.panel(`help`)}),window.addEventListener(`keyup`,e=>{let t=e.key;t===`w`||t===`W`||t===`ArrowUp`?this.boost=!1:t===`s`||t===`S`||t===`ArrowDown`?this.slow=!1:(t===`t`||t===`T`)&&(this.fastForward=!1)}),this.on((e,t)=>{e===`wantEnter`?this._enterNear(t):e===`toast`?this.hud.toast(t):e===`tool`?this.hud.setTool(t):e===`dateTip`?this.hud.dateTip(t):e===`exit`?this.hud.showHere(t):e===`squeezeEnd`||e===`condense`?this.hud.showTray():e===`grab`&&this.sound.whoosh()})}_enterNear(e){if(this.view!==`macro`)return;let t=this.routes[0],n=1/0;for(let r of this.routes)for(let i=0;i<r.n;i+=4){let a=Math.hypot(r.x[i]-e.x,r.z[i]-e.z);a<n&&(n=a,t=r)}let r=this.world.meta.waterfalls.list.find(e=>e.id===`yosemite-falls`).foot,i=Math.hypot(e.x-r.x,e.z-r.z)<160;this.enterMicro(t.id,i?{near:[e.x,e.z],at:[-585,-880],clear:24,face:[-594,1570,-1730],hold:7}:{near:[e.x,e.z]})}vibrate(e){try{navigator.vibrate&&navigator.vibrate(e)}catch{}}setSetting(e,t){this.settings[e]=t;try{window.localStorage.setItem(Hp,JSON.stringify(this.settings))}catch{}if(e===`lang`)this.i18n.set(t),this.hud.relabel(),this.tank.setRingRows(t===`zh`);else if(e===`quality`){let e=t===`auto`?bu():t;if(this.renderer.setQuality(e),this.renderer.quality.detail&&!Q.uRockDetail.value){let e=ed(this.renderer.gl,1024);Q.uRockDetail.value=e.rock,Q.uGroundDetail.value=e.ground}this.terrain.setQuality(this.renderer.quality),this.trees.setQuality(this.renderer.quality),this.cover.setQuality(this.renderer.quality),this.clouds.setQuality(this.renderer.quality),this.renderer.treeRange=this.renderer.quality.treeRange}else e===`fps`?this.renderer.targetFps=Number(t)||0:e===`mute`?this.sound.setMuted(!!t):e===`narrative`?this.story.narrative=!!t:e===`motion`&&(this.reduceMotion=!!t)}setHour(e){this.hour=(e%24+24)%24}setPreview(e){this.previewDoy=e}togglePause(){this.paused=!this.paused,this.emit(`pause`,this.paused)}setTimeScale(e){this.timeScale=e,this.view===`macro`&&(this.macroScale=e),this.emit(`timescale`,e)}env(){return{t1200:Rl(this.doy,this.hour),qFactor:sf(this.doy,rf.qBase),sun:Q.uSunDir.value.y,windX:this.weather.wind.x,windZ:this.weather.wind.z,gusts:this.weather.gusts}}_stepWorld(){this.weather.step(2,this.timeScale),this.sim.step(this.weather.rainStamps(),this.env()),this.worldTime+=2}_setMicro(e){this.terrain.setMicro(e),this.sky.mesh.visible=e,this.hall.group.visible=!e,this.tank.setVisible(!e),this.trees.group.visible=e,this.cover.group.visible=e,Q.uMacro.value=+!e}_glassPoint(e,t,n){let r=new G,i=null;for(let a=1;a<=400;a++){let o=a/400;r.lerpVectors(e,t,o);let s=r.x>-6144&&r.x<6144&&r.z>-3840&&r.z<3840&&r.y<3560;if(n&&s||!n&&!s){i=o;break}}return i===null?r.lerpVectors(e,t,.5):r.lerpVectors(e,t,Math.min(.995,Math.max(.005,i+(n?-.01:.01))))}enterMicro(e,t){if(this.view!==`macro`)return Promise.resolve();let n=this.routes.find(t=>t.id===e)||this.routes[0],r=t||{};this.macroState={target:this.macro.target.clone(),az:this.macro.az,el:this.macro.el,dist:this.macro.dist,goal:{target:this.macro.goal.target.clone(),az:this.macro.goal.az,el:this.macro.goal.el,dist:this.macro.goal.dist}};let i={pos:this.camera.position.clone(),quat:this.camera.quaternion.clone(),fov:this.camera.fov,near:this.camera.near,far:this.camera.far};if(this.trans.focus0=i.pos.distanceTo(this.macro.target),this.micro.setRoute(n,0),r.near&&(this.micro.s=this.micro.nearest(r.near[0],r.near[1])),this.micro.update(0,!1,!1),r.at){let e=this.world.terrain.extremeInDisc(r.at[0],r.at[1],26,!0,13);this.micro.land(r.at[0],e+(r.clear||24)+40,r.at[1],r.glide||3.5),this.micro.snap=!0,this.micro.update(0,!1,!1)}r.face&&(this.micro.snap=!0,this.micro.face(r.face[0],r.face[1],r.face[2],r.hold===void 0?6:r.hold),this.micro.update(0,!1,!1));let a={pos:this.camera.position.clone(),quat:this.camera.quaternion.clone(),fov:this.camera.fov,near:this.camera.near,far:this.camera.far};return this.macroScale=this.timeScale,this.timeScale=1,this.routeId=n.id,this.hud.hideEnter(),this.tools.gest.cancel(),r.instant?(this._setMicro(!0),this.view=`micro`,this.emit(`view`,`micro`),Promise.resolve()):(this.camera.position.copy(i.pos),this.camera.quaternion.copy(i.quat),this.view=`entering`,this.emit(`view`,`entering`),new Promise(e=>{this.trans.start(i,a,this._glassPoint(i.pos,a.pos,!0),this.reduceMotion?1.5:4,!0,()=>{this._setMicro(!0),this.emit(`cross`,`in`)},()=>{this.view=`micro`,this.emit(`view`,`micro`),e()})}))}exitMicro(e){if(this.view!==`micro`)return Promise.resolve();let t={pos:this.camera.position.clone(),quat:this.camera.quaternion.clone(),fov:this.camera.fov,near:this.camera.near,far:this.camera.far};this.lastMicroPos=this.micro.pos.clone();let n=this.macroState,r={pos:new G,quat:new bt,fov:35,near:.1*Ac,far:14*Ac};return this.macro.target.copy(n.target),this.macro.az=n.az,this.macro.el=n.el,this.macro.dist=n.dist,this.macro.goal.target.copy(n.goal.target),this.macro.goal.az=n.goal.az,this.macro.goal.el=n.goal.el,this.macro.goal.dist=n.goal.dist,this.macro.update(0),r.pos.copy(this.camera.position),r.quat.copy(this.camera.quaternion),this.trans.focus0=r.pos.distanceTo(this.macro.target),this.timeScale=this.macroScale,this.boost=!1,this.slow=!1,this.fastForward=!1,this.emit(`exit`,this.lastMicroPos),e&&e.instant?(this._setMicro(!1),this.view=`macro`,this.emit(`view`,`macro`),Promise.resolve()):(this.view=`exiting`,this.emit(`view`,`exiting`),new Promise(e=>{this.trans.start(t,r,this._glassPoint(t.pos,r.pos,!1),this.reduceMotion?1.2:3.2,!1,()=>{this._setMicro(!1),this.emit(`cross`,`out`)},()=>{this.view=`macro`,this.emit(`view`,`macro`),e()})}))}nextRoute(){if(this.view!==`micro`)return;let e=this.routes.findIndex(e=>e.id===this.routeId),t=this.routes[(e+1)%this.routes.length];this.micro.setRoute(t,0),this.routeId=t.id,this.emit(`route`,t)}setSeason(e,t){this.doy=(Math.round(e)-1+365)%365+1,this.sim.setSeason(this.doy,t?0:1.5*this.timeScale),this.emit(`season`,this.doy)}_frame(e){requestAnimationFrame(this._frameBound);let t;if(this.stepMs)t=this.stepMs/1e3;else if(t=Math.min(.1,(e-this.last)/1e3),!this.renderer.tick(e))return;if(this.last=e,this.frameDt=t,this.update(t),this.render(),this.frame++,this._frameWaiters.length){let e=this._frameWaiters;this._frameWaiters=[];for(let t of e)t()}}update(e){this.realTime+=e,Q.uTime.value=this.realTime;let t=this.view===`micro`&&this.fastForward?60:this.timeScale;if(!this.paused&&!this._advancing){this.accum+=e*t;let n=0;for(;this.accum>=2&&n++<40;)this.accum-=2,this._stepWorld();this.hour=(this.hour+e*t/3600)%24}this.sim.pending&&!this._flushBusy&&(this.realTime-this._lastFlush>=1/this.renderer.quality.simHz||this.sim.pending>30)&&(this._flushBusy=!0,this._lastFlush=this.realTime,this.sim.flush().then(()=>{this._flushBusy=!1})),this.light=Iu(this.doy,this.hour),this.autumnVis+=(Gl(this.doy)-this.autumnVis)*(1-Math.exp(-e/.45)),Q.uAutumn.value=this.autumnVis;let n=Vl(this.doy);if(Q.uSnowLine.value=n.line,Q.uSnowAmt.value=Math.min(1,n.amp*4),Q.uAirTemp.value=Rl(this.doy,this.hour),this._introEnd&&this.realTime>this._introEnd&&(this._introEnd=0,this.macro.rate=9),this.trans.rollK=+!this.reduceMotion,this.macro.autoOrbit=!this.reduceMotion&&!this.params.has(`nointro`),this.view===`macro`)this.macro.update(e);else if(this.view===`micro`){if(this.micro.faceHold>0)this.micro.faceHold-=e;else if(!this.looking){let t=Math.exp(-e/1.4);this.micro.yawGoal*=t,this.micro.pitchGoal*=t}this.micro.motion=!this.reduceMotion;let t=Q.uFallFlow.value;for(let e of this.micro.rumble)e.k=Math.min(1,(t[e.i]||0)/4);this.micro.update(e,this.boost,this.slow),this.terrain.update(this.camera),this.trees.update(this.camera),this.cover.update(this.camera)}else this.trans.update(e),Q.uMacro.value<.5&&(this.terrain.update(this.camera),this.trees.update(this.camera),this.cover.update(this.camera));this.tools.update(e,performance.now()/1e3),this._weatherEvents(),this.clouds.update(this.weather,this.camera,e),this._localWeather(e,Q.uMacro.value<.5),this.water.update(this.probes||{},e,+(Q.uMacro.value<.5),this.rainHere,this.snowHere,this.camera),this.flash=Math.max(0,this.flash-e*3.2),Q.uHallFlash.value=this.reduceMotion?0:this.flash;let r=Math.min(1,this.weather.totalRainRate()/20);this.tank.update(this.previewDoy||this.doy,this.hour,this.camera,e,{rain:r,night:Q.uNight.value,fog:0}),Q.uWind.value.set(this.weather.wind.x,this.weather.wind.z);let i=this.probes&&this.probes[`yosemite-falls`];this.sound.update({macro:Q.uMacro.value,squeeze:this.tools.arc.kind===`squeeze`?this.tools.arc.value:0,flow:i?i.q:0,rain:Q.uMacro.value>.5?r:Math.max(this.rainHere,this.snowHere),wind:Math.hypot(this.weather.wind.x,this.weather.wind.z)}),this.story.update(e),this.hud.update(e),!this.hud.trayShown&&this.realTime>30&&this.hud.showTray()}_localWeather(e,t){let n=0;if(t){let e=this.camera.position;for(let t of this.weather.clouds){if(!(t.landed>0))continue;let r=((e.x-t.x)**2+(e.z-t.z)**2)/(t.foot*t.foot);n=Math.max(n,Math.min(1,t.landed/6e-6)*ef(r))}}let r=Rl(this.doy,this.hour)-.0065*(this.camera.position.y-1200)<.5?n:0;this.rainHere=n-r,this.snowHere=r;let i=Math.max(+(this.rainHere>.05),this.water.mistHere||0);this.lensWet+=(i-this.lensWet)*(1-Math.exp(-e*(i>.05?1.2:.12)))}_weatherEvents(){let e=this.weather.events;for(let t=0;t<e.length;t++){let n=e[t];if(n.type===`bolt`){let e=this.weather.clouds.find(e=>e.id===n.cloud),t=e?e.base+e.thick*.45:n.y+1400;this.clouds.strike(e?e.x:n.x+260,t,e?e.z:n.z+120,n.x,n.y,n.z,Math.round(n.t*1e3)+7),this.flash=1;let r=Q.uMacro.value>.5;!r&&!this.reduceMotion&&(this.micro.thunder=Math.max(this.micro.thunder,Math.min(1,2200/Math.max(Math.hypot(this.camera.position.x-n.x,this.camera.position.y-n.y,this.camera.position.z-n.z),300))));let i=Math.hypot(this.camera.position.x-n.x,this.camera.position.y-n.y,this.camera.position.z-n.z);this.sound.thunder(r?.1+.5*(Math.round(n.t)%7/7):Math.min(6,i/340),+!!r),this.emit(`bolt`,n)}else this.emit(n.type,n)}e.length=0}_sunScreen(){let e=Q.uSunDir.value;if(e.y<.02)return 0;let t=new G().copy(this.camera.position).addScaledVector(e,1e3).applyMatrix4(this.camera.matrixWorldInverse);return t.z>-1?0:(t.applyMatrix4(this.camera.projectionMatrix),this._sunUv=[t.x*.5+.5,t.y*.5+.5],1-Math.min(1,Math.max(0,(Math.hypot(t.x,t.y)-.7)/1.1)))}render(){this.renderer.render(this.scene,this.camera,{seed:this.frame%1024,flash:this.reduceMotion?0:this.flash*(Q.uMacro.value>.5?.5:.9),rippleA:this.trans.active?this.trans.ripple*.035:0,rippleR:this.trans.rippleR,rippleX:.5,rippleY:.5,lensWet:Q.uMacro.value<.5?this.lensWet:0,aoK:this.params.has(`ao`)?Number(this.params.get(`ao`)):Q.uMacro.value<.5?.85:.6,aoRadius:Q.uMacro.value<.5?7:260,dofK:this.reduceMotion||this.view===`micro`?0:this.view===`macro`?1:this.trans.dof,dofFocus:this.view===`macro`?this.camera.position.distanceTo(this.macro.target):Math.max(60,this.trans.focus0*(400/this.trans.focus0)**this.trans.e),motionK:this.reduceMotion||this.view!==`micro`?0:.8,dt:this.frameDt||.016,day:this.light?this.light.day:1,autoExposure:!this.params.has(`noauto`),macro:Q.uMacro.value,shaftK:Q.uMacro.value<.5&&!this.reduceMotion?this._sunScreen()*.45:0,sunX:this._sunUv?this._sunUv[0]:.5,sunY:this._sunUv?this._sunUv[1]:.5})}async advance(e){this._advancing=!0;try{let t=Math.max(0,Math.round(e/2));for(let e=0;e<t;e++)this._stepWorld();await this.sim.flush(!0)}finally{this._advancing=!1,this.accum=0}return this.sim.lastProbes}waitFrames(e){return new Promise(t=>{let n=Math.max(1,e),r=()=>{--n<=0?t(this.frame):this._frameWaiters.push(r)};this._frameWaiters.push(r)})}debugApi(){let e=this;return{get ready(){return e.ready},get stats(){return e.renderer?e.renderer.stats:null},get probes(){return e.sim?e.sim.lastProbes:{}},get error(){return e.error||e.sim&&e.sim.error||null},get view(){return e.view},get scale(){return e.trans.active?e.trans.scale:e.view===`micro`?1:Ac},setView(t){e.view===`macro`&&e.macro.setPreset(t,!1)},macro(t){let n=e.macro;t.target&&n.goal.target.set(t.target[0],t.target[1],t.target[2]),t.az!==void 0&&(n.goal.az=t.az),t.el!==void 0&&(n.goal.el=t.el),t.dist!==void 0&&(n.goal.dist=t.dist*Ac),t.snap&&(n.target.copy(n.goal.target),n.az=n.goal.az,n.el=n.goal.el,n.dist=n.goal.dist)},setTime(t){e.setHour(t)},setSeason(t){e.setSeason(t,!0)},setTool(t){e.tools.setTool(t)},enterMicro(t,n){return e.enterMicro(t,n)},exitMicro(t){return e.exitMicro(t)},advance(t){return e.advance(t)},god:{async squeeze(t,n,r){let i=e.weather.clouds[t];if(!i)throw Error(`no cloud `+t);let a=2/e.timeScale,o=Math.round(n/a);e._advancing=!0;try{let t=r||0,n=!1;for(let r=0;r<o;r++){let o=Op(t+r*a);e.weather.setSqueeze(i,o),!n&&o>.02&&(n=!0,e.emit(`squeeze`,{cloud:i,level:o})),e._stepWorld()}e.weather.setSqueeze(i,0),e.tools.debugHold=null,n&&e.emit(`squeezeEnd`,i),await e.sim.flush(!0)}finally{e._advancing=!1,e.accum=0}return e.sim.lastProbes},hold(t,n){let r=e.weather.clouds[t];r&&(e.weather.setSqueeze(r,n),e.tools.debugHold=n>0?r:null)},bolt(t,n){e.weather.strike(t===void 0?0:t,n===void 0?0:n)},gust(t,n,r,i){e.weather.addGust(t,n,r,i,e.timeScale)},fog(t,n){e.sim.addFog(t,n,420,.8)},condense(t,n){e.weather.condense(t,n,.6)}},waitFrames(t){return e.waitFrames(t)},debugTex(){let t=e.terrain.material.uniforms,n=e=>{let t=e.image.data,n=[0,0,0,0];for(let e=0;e<t.length;e+=4)for(let r=0;r<4;r++)n[r]+=t[e+r];return n.map(e=>+(e/(t.length/4)).toFixed(2))};return{A:n(t.uSimA.value),B:n(t.uSimB.value),macro:t.uMacro.value,autumn:t.uAutumn.value}},_game:e}}}(document.getElementById(`stage`));window.__game=Wp.debugApi(),Wp.start().catch(e=>{console.error(e);let t=document.getElementById(`boot`);t&&(t.classList.remove(`done`),t.style.opacity=`1`,t.textContent=String(e&&e.message||e))});