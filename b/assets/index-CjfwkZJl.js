(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e,t,n,r,i,a,o,s,c,l=1e3,u=1001,d=1002,f=1003,p=1004,m=1005,h=1006,g=1007,_=1008,v=1009,y=1010,b=1011,x=1012,S=1013,C=1014,w=1015,T=1016,E=1017,D=1018,O=1020,k=35902,A=35899,j=1021,ee=1022,M=1023,te=1026,ne=1027,re=1028,ie=1029,ae=1030,oe=1031,se=1033,ce=33776,le=33777,ue=33778,N=33779,de=35840,fe=35841,pe=35842,me=35843,he=36196,ge=37492,_e=37496,ve=37488,ye=37489,be=37490,xe=37491,Se=37808,Ce=37809,we=37810,Te=37811,Ee=37812,De=37813,Oe=37814,ke=37815,Ae=37816,je=37817,Me=37818,Ne=37819,Pe=37820,Fe=37821,P=36492,Ie=36494,Le=36495,Re=36283,F=36284,ze=36285,I=36286,Be=2300,Ve=2301,He=2302,Ue=2303,We=2400,Ge=2401,Ke=2402,qe=3200,Je=`srgb`,Ye=`srgb-linear`,Xe=`linear`,Ze=`srgb`,Qe=7680,$e=35044,et=2e3;function tt(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function nt(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function rt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function it(){let e=rt(`canvas`);return e.style.display=`block`,e}var at={};function ot(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function st(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function L(...e){e=st(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function R(...e){e=st(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function ct(...e){let t=e.join(` `);t in at||(at[t]=!0,L(...e))}function lt(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var ut={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},dt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},ft=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),pt=Math.PI/180,mt=180/Math.PI;function ht(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(ft[e&255]+ft[e>>8&255]+ft[e>>16&255]+ft[e>>24&255]+`-`+ft[t&255]+ft[t>>8&255]+`-`+ft[t>>16&15|64]+ft[t>>24&255]+`-`+ft[n&63|128]+ft[n>>8&255]+`-`+ft[n>>16&255]+ft[n>>24&255]+ft[r&255]+ft[r>>8&255]+ft[r>>16&255]+ft[r>>24&255]).toLowerCase()}function gt(e,t,n){return Math.max(t,Math.min(n,e))}function _t(e,t){return(e%t+t)%t}function vt(e,t,n){return(1-n)*e+n*t}function yt(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function bt(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function xt(e,t){if(t.constructor===Float32Array)return e;let n=bt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function St(e,t){if(t.constructor===Float32Array)return e;let n=bt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}o=Symbol.iterator;var z=class{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[o](){yield this.x,yield this.y}};e=z,e.prototype.isVector2=!0;var Ct=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:L(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(gt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};s=Symbol.iterator;var B=class{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Tt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Tt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return wt.copy(this).projectOnVector(e),this.sub(wt)}reflect(e){return this.sub(wt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[s](){yield this.x,yield this.y,yield this.z}};t=B,t.prototype.isVector3=!0;var wt=new B,Tt=new Ct,V=class{constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return ct(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Et.makeScale(e,t)),this}rotate(e){return ct(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Et.makeRotation(-e)),this}translate(e,t){return ct(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Et.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};n=V,n.prototype.isMatrix3=!0;var Et=new V,Dt=new V().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ot=new V().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function kt(){let e={enabled:!0,workingColorSpace:Ye,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=jt(e.r),e.g=jt(e.g),e.b=jt(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Mt(e.r),e.g=Mt(e.g),e.b=Mt(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Xe:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Ye]:{primaries:t,whitePoint:r,transfer:Xe,toXYZ:Dt,fromXYZ:Ot,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Je},outputColorSpaceConfig:{drawingBufferColorSpace:Je}},[Je]:{primaries:t,whitePoint:r,transfer:Ze,toXYZ:Dt,fromXYZ:Ot,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Je}}}),e}var At=kt();function jt(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Mt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Nt,Pt=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Nt===void 0&&(Nt=rt(`canvas`)),Nt.width=e.width,Nt.height=e.height;let t=Nt.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Nt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=rt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=jt(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(jt(t[e]/255)*255):t[e]=jt(t[e]);return{data:t,width:e.width,height:e.height}}return L(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Ft=0,It=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ft++}),this.uuid=ht(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Lt(r[t].image)):e.push(Lt(r[t]))}else e=Lt(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Lt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Pt.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(L(`Texture: Unable to serialize Texture.`),{})}var Rt=0,zt=new B,Bt=class e extends dt{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=u,i=u,a=h,o=_,s=M,c=v,l=e.DEFAULT_ANISOTROPY,d=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rt++}),this.uuid=ht(),this.name=``,this.source=new It(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new z(0,0),this.repeat=new z(1,1),this.center=new z(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new V,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(zt).x}get height(){return this.source.getSize(zt).y}get depth(){return this.source.getSize(zt).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){L(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case l:e.x-=Math.floor(e.x);break;case u:e.x=e.x<0?0:1;break;case d:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case l:e.y-=Math.floor(e.y);break;case u:e.y=e.y<0?0:1;break;case d:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Bt.DEFAULT_IMAGE=null,Bt.DEFAULT_MAPPING=300,Bt.DEFAULT_ANISOTROPY=1,c=Symbol.iterator;var Vt=class{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this.w=gt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this.w=gt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[c](){yield this.x,yield this.y,yield this.z,yield this.w}};r=Vt,r.prototype.isVector4=!0;var Ht=class extends dt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:h,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Vt(0,0,e,t),this.scissorTest=!1,this.viewport=new Vt(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Bt({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:h,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new It(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Ut=class extends Ht{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Wt=class extends Bt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=f,this.minFilter=f,this.wrapR=u,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Gt=class extends Bt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=f,this.minFilter=f,this.wrapR=u,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Kt=class e{constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/qt.setFromMatrixColumn(e,0).length(),i=1/qt.setFromMatrixColumn(e,1).length(),a=1/qt.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Yt,e,Xt)}lookAt(e,t,n){let r=this.elements;return $t.subVectors(e,t),$t.lengthSq()===0&&($t.z=1),$t.normalize(),Zt.crossVectors(n,$t),Zt.lengthSq()===0&&(Math.abs(n.z)===1?$t.x+=1e-4:$t.z+=1e-4,$t.normalize(),Zt.crossVectors(n,$t)),Zt.normalize(),Qt.crossVectors($t,Zt),r[0]=Zt.x,r[4]=Qt.x,r[8]=$t.x,r[1]=Zt.y,r[5]=Qt.y,r[9]=$t.y,r[2]=Zt.z,r[6]=Qt.z,r[10]=$t.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],te=r[7],ne=r[11],re=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*te,i[8]=a*C+o*D+s*j+c*ne,i[12]=a*w+o*O+s*ee+c*re,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*te,i[9]=l*C+u*D+d*j+f*ne,i[13]=l*w+u*O+d*ee+f*re,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*te,i[10]=p*C+m*D+h*j+g*ne,i[14]=p*w+m*O+h*ee+g*re,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*te,i[11]=_*C+v*D+y*j+b*ne,i[15]=_*w+v*O+y*ee+b*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=qt.set(r[0],r[1],r[2]).length(),o=qt.set(r[4],r[5],r[6]).length(),s=qt.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Jt.copy(this);let c=1/a,l=1/o,u=1/s;return Jt.elements[0]*=c,Jt.elements[1]*=c,Jt.elements[2]*=c,Jt.elements[4]*=l,Jt.elements[5]*=l,Jt.elements[6]*=l,Jt.elements[8]*=u,Jt.elements[9]*=u,Jt.elements[10]*=u,t.setFromRotationMatrix(Jt),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=et,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=et,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};i=Kt,i.prototype.isMatrix4=!0;var qt=new B,Jt=new Kt,Yt=new B(0,0,0),Xt=new B(1,1,1),Zt=new B,Qt=new B,$t=new B,en=new Kt,tn=new Ct,nn=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-gt(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(gt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-gt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(gt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:L(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return en.makeRotationFromQuaternion(e),this.setFromRotationMatrix(en,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return tn.setFromEuler(this),this.setFromQuaternion(tn,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};nn.DEFAULT_ORDER=`XYZ`;var rn=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},an=0,on=new B,sn=new Ct,cn=new Kt,ln=new B,un=new B,dn=new B,fn=new Ct,pn=new B(1,0,0),mn=new B(0,1,0),hn=new B(0,0,1),gn={type:`added`},_n={type:`removed`},vn={type:`childadded`,child:null},yn={type:`childremoved`,child:null},bn=class e extends dt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:an++}),this.uuid=ht(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new B,n=new nn,r=new Ct,i=new B(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Kt},normalMatrix:{value:new V}}),this.matrix=new Kt,this.matrixWorld=new Kt,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new rn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return sn.setFromAxisAngle(e,t),this.quaternion.multiply(sn),this}rotateOnWorldAxis(e,t){return sn.setFromAxisAngle(e,t),this.quaternion.premultiply(sn),this}rotateX(e){return this.rotateOnAxis(pn,e)}rotateY(e){return this.rotateOnAxis(mn,e)}rotateZ(e){return this.rotateOnAxis(hn,e)}translateOnAxis(e,t){return on.copy(e).applyQuaternion(this.quaternion),this.position.add(on.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(pn,e)}translateY(e){return this.translateOnAxis(mn,e)}translateZ(e){return this.translateOnAxis(hn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(cn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ln.copy(e):ln.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),un.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?cn.lookAt(un,ln,this.up):cn.lookAt(ln,un,this.up),this.quaternion.setFromRotationMatrix(cn),r&&(cn.extractRotation(r.matrixWorld),sn.setFromRotationMatrix(cn),this.quaternion.premultiply(sn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(R(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gn),vn.child=e,this.dispatchEvent(vn),vn.child=null):R(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(_n),yn.child=e,this.dispatchEvent(yn),yn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),cn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),cn.multiply(e.parent.matrixWorld)),e.applyMatrix4(cn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gn),vn.child=e,this.dispatchEvent(vn),vn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(un,e,dn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(un,fn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};bn.DEFAULT_UP=new B(0,1,0),bn.DEFAULT_MATRIX_AUTO_UPDATE=!0,bn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var H=class extends bn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},xn={type:`move`},Sn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new H,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new H,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new H,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(xn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new H;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Cn={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},wn={h:0,s:0,l:0},Tn={h:0,s:0,l:0};function En(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var U=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Je){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,At.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=At.workingColorSpace){return this.r=e,this.g=t,this.b=n,At.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=At.workingColorSpace){if(e=_t(e,1),t=gt(t,0,1),n=gt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=En(i,r,e+1/3),this.g=En(i,r,e),this.b=En(i,r,e-1/3)}return At.colorSpaceToWorking(this,r),this}setStyle(e,t=Je){function n(t){t!==void 0&&parseFloat(t)<1&&L(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:L(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);L(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Je){let n=Cn[e.toLowerCase()];return n===void 0?L(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=jt(e.r),this.g=jt(e.g),this.b=jt(e.b),this}copyLinearToSRGB(e){return this.r=Mt(e.r),this.g=Mt(e.g),this.b=Mt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Je){return At.workingToColorSpace(Dn.copy(this),e),Math.round(gt(Dn.r*255,0,255))*65536+Math.round(gt(Dn.g*255,0,255))*256+Math.round(gt(Dn.b*255,0,255))}getHexString(e=Je){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=At.workingColorSpace){At.workingToColorSpace(Dn.copy(this),t);let n=Dn.r,r=Dn.g,i=Dn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=At.workingColorSpace){return At.workingToColorSpace(Dn.copy(this),t),e.r=Dn.r,e.g=Dn.g,e.b=Dn.b,e}getStyle(e=Je){At.workingToColorSpace(Dn.copy(this),e);let t=Dn.r,n=Dn.g,r=Dn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(wn),this.setHSL(wn.h+e,wn.s+t,wn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(wn),e.getHSL(Tn);let n=vt(wn.h,Tn.h,t),r=vt(wn.s,Tn.s,t),i=vt(wn.l,Tn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dn=new U;U.NAMES=Cn;var On=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new U(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},kn=class extends bn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new nn,this.environmentIntensity=1,this.environmentRotation=new nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},An=new B,jn=new B,Mn=new B,Nn=new B,Pn=new B,Fn=new B,In=new B,Ln=new B,Rn=new B,zn=new B,Bn=new Vt,Vn=new Vt,Hn=new Vt,Un=class e{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),An.subVectors(e,t),r.cross(An);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){An.subVectors(r,t),jn.subVectors(n,t),Mn.subVectors(e,t);let a=An.dot(An),o=An.dot(jn),s=An.dot(Mn),c=jn.dot(jn),l=jn.dot(Mn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Nn)!==null&&Nn.x>=0&&Nn.y>=0&&Nn.x+Nn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Nn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Nn.x),s.addScaledVector(a,Nn.y),s.addScaledVector(o,Nn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Bn.setScalar(0),Vn.setScalar(0),Hn.setScalar(0),Bn.fromBufferAttribute(e,t),Vn.fromBufferAttribute(e,n),Hn.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Bn,i.x),a.addScaledVector(Vn,i.y),a.addScaledVector(Hn,i.z),a}static isFrontFacing(e,t,n,r){return An.subVectors(n,t),jn.subVectors(e,t),An.cross(jn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return An.subVectors(this.c,this.b),jn.subVectors(this.a,this.b),An.cross(jn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Pn.subVectors(r,n),Fn.subVectors(i,n),Ln.subVectors(e,n);let s=Pn.dot(Ln),c=Fn.dot(Ln);if(s<=0&&c<=0)return t.copy(n);Rn.subVectors(e,r);let l=Pn.dot(Rn),u=Fn.dot(Rn);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Pn,a);zn.subVectors(e,i);let f=Pn.dot(zn),p=Fn.dot(zn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Fn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return In.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(In,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Pn,a).addScaledVector(Fn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Wn=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Kn):Kn.fromBufferAttribute(r,t),Kn.applyMatrix4(e.matrixWorld),this.expandByPoint(Kn);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),qn.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),qn.copy(e.boundingBox)),qn.applyMatrix4(e.matrixWorld),this.union(qn)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Kn),Kn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(er),tr.subVectors(this.max,er),Jn.subVectors(e.a,er),Yn.subVectors(e.b,er),Xn.subVectors(e.c,er),Zn.subVectors(Yn,Jn),Qn.subVectors(Xn,Yn),$n.subVectors(Jn,Xn);let t=[0,-Zn.z,Zn.y,0,-Qn.z,Qn.y,0,-$n.z,$n.y,Zn.z,0,-Zn.x,Qn.z,0,-Qn.x,$n.z,0,-$n.x,-Zn.y,Zn.x,0,-Qn.y,Qn.x,0,-$n.y,$n.x,0];return!ir(t,Jn,Yn,Xn,tr)||(t=[1,0,0,0,1,0,0,0,1],!ir(t,Jn,Yn,Xn,tr))?!1:(nr.crossVectors(Zn,Qn),t=[nr.x,nr.y,nr.z],ir(t,Jn,Yn,Xn,tr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Gn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Gn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Gn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Gn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Gn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Gn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Gn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Gn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Gn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Gn=[new B,new B,new B,new B,new B,new B,new B,new B],Kn=new B,qn=new Wn,Jn=new B,Yn=new B,Xn=new B,Zn=new B,Qn=new B,$n=new B,er=new B,tr=new B,nr=new B,rr=new B;function ir(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){rr.fromArray(e,a);let o=i.x*Math.abs(rr.x)+i.y*Math.abs(rr.y)+i.z*Math.abs(rr.z),s=t.dot(rr),c=n.dot(rr),l=r.dot(rr);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var ar=new B,or=new z,sr=0,cr=class extends dt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sr++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=$e,this.updateRanges=[],this.gpuType=w,this.version=0,this._normalizationScale=e===void 0?void 0:bt(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)or.fromBufferAttribute(this,t),or.applyMatrix3(e),this.setXY(t,or.x,or.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ar.fromBufferAttribute(this,t),ar.applyMatrix3(e),this.setXYZ(t,ar.x,ar.y,ar.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ar.fromBufferAttribute(this,t),ar.applyMatrix4(e),this.setXYZ(t,ar.x,ar.y,ar.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ar.fromBufferAttribute(this,t),ar.applyNormalMatrix(e),this.setXYZ(t,ar.x,ar.y,ar.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ar.fromBufferAttribute(this,t),ar.transformDirection(e),this.setXYZ(t,ar.x,ar.y,ar.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?xt(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?St(e,this.array):Math.round(e*t)}},lr=class extends cr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ur=class extends cr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},dr=class extends cr{constructor(e,t,n){super(new Float32Array(e),t,n)}},fr=new Wn,pr=new B,mr=new B,hr=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?fr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;pr.subVectors(e,this.center);let t=pr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(pr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(mr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(pr.copy(e.center).add(mr)),this.expandByPoint(pr.copy(e.center).sub(mr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},gr=0,_r=new Kt,vr=new bn,yr=new B,br=new Wn,xr=new Wn,Sr=new B,Cr=class e extends dt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gr++}),this.uuid=ht(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(tt(e)?ur:lr)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new V().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return _r.makeRotationFromQuaternion(e),this.applyMatrix4(_r),this}rotateX(e){return _r.makeRotationX(e),this.applyMatrix4(_r),this}rotateY(e){return _r.makeRotationY(e),this.applyMatrix4(_r),this}rotateZ(e){return _r.makeRotationZ(e),this.applyMatrix4(_r),this}translate(e,t,n){return _r.makeTranslation(e,t,n),this.applyMatrix4(_r),this}scale(e,t,n){return _r.makeScale(e,t,n),this.applyMatrix4(_r),this}lookAt(e){return vr.lookAt(e),vr.updateMatrix(),this.applyMatrix4(vr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yr).negate(),this.translate(yr.x,yr.y,yr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new dr(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&L(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];br.setFromBufferAttribute(n),this.morphTargetsRelative?(Sr.addVectors(this.boundingBox.min,br.min),this.boundingBox.expandByPoint(Sr),Sr.addVectors(this.boundingBox.max,br.max),this.boundingBox.expandByPoint(Sr)):(this.boundingBox.expandByPoint(br.min),this.boundingBox.expandByPoint(br.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&R(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new B,1/0);else if(e){let n=this.boundingSphere.center;if(br.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];xr.setFromBufferAttribute(n),this.morphTargetsRelative?(Sr.addVectors(br.min,xr.min),br.expandByPoint(Sr),Sr.addVectors(br.max,xr.max),br.expandByPoint(Sr)):(br.expandByPoint(xr.min),br.expandByPoint(xr.max))}br.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Sr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Sr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Sr.fromBufferAttribute(a,t),o&&(yr.fromBufferAttribute(e,t),Sr.add(yr)),r=Math.max(r,n.distanceToSquared(Sr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&R(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){R(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new cr(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new B,s[e]=new B;let l=new B,u=new B,d=new B,f=new z,p=new z,m=new z,h=new B,g=new B;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new B,b=new B,x=new B,S=new B;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new cr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new B,i=new B,a=new B,o=new B,s=new B,c=new B,l=new B,u=new B;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Sr.fromBufferAttribute(e,t),Sr.normalize(),e.setXYZ(t,Sr.x,Sr.y,Sr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new cr(a,r,i)}if(this.index===null)return L(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},wr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=$e,this.updateRanges=[],this.version=0,this.uuid=ht()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Tr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Tr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Tr(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=ht()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var Er=new B,Dr=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:bt(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Er.fromBufferAttribute(this,t),Er.applyMatrix4(e),this.setXYZ(t,Er.x,Er.y,Er.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Er.fromBufferAttribute(this,t),Er.applyNormalMatrix(e),this.setXYZ(t,Er.x,Er.y,Er.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Er.fromBufferAttribute(this,t),Er.transformDirection(e),this.setXYZ(t,Er.x,Er.y,Er.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){ot(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new cr(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ot(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?xt(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?St(e,this.data.array):Math.round(e*t)}},Or=new B,kr=new B,Ar=new V,jr=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Or.subVectors(n,t).cross(kr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Or),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ar.getNormalMatrix(e),r=this.coplanarPoint(Or).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Mr=0,Nr=class extends dt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mr++}),this.uuid=ht(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new U(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qe,this.stencilZFail=Qe,this.stencilZPass=Qe,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){L(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new U().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new jr().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new z().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new z().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Pr=class extends Nr{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new U(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Fr,Ir=new B,Lr=new B,Rr=new B,zr=new z,Br=new z,Vr=new Kt,Hr=new B,Ur=new B,Wr=new B,Gr=new z,Kr=new z,qr=new z,Jr=class extends bn{constructor(e=new Pr){if(super(),this.isSprite=!0,this.type=`Sprite`,Fr===void 0){Fr=new Cr;let e=new wr(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);Fr.setIndex([0,1,2,0,2,3]),Fr.setAttribute(`position`,new Dr(e,3,0,!1)),Fr.setAttribute(`uv`,new Dr(e,2,3,!1))}this.geometry=Fr,this.material=e,this.center=new z(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&R(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),Lr.setFromMatrixScale(this.matrixWorld),Vr.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Rr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Lr.multiplyScalar(-Rr.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;Yr(Hr.set(-.5,-.5,0),Rr,a,Lr,r,i),Yr(Ur.set(.5,-.5,0),Rr,a,Lr,r,i),Yr(Wr.set(.5,.5,0),Rr,a,Lr,r,i),Gr.set(0,0),Kr.set(1,0),qr.set(1,1);let o=e.ray.intersectTriangle(Hr,Ur,Wr,!1,Ir);if(o===null&&(Yr(Ur.set(-.5,.5,0),Rr,a,Lr,r,i),Kr.set(0,1),o=e.ray.intersectTriangle(Hr,Wr,Ur,!1,Ir),o===null))return;let s=e.ray.origin.distanceTo(Ir);s<e.near||s>e.far||t.push({distance:s,point:Ir.clone(),uv:Un.getInterpolation(Ir,Hr,Ur,Wr,Gr,Kr,qr,new z),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Yr(e,t,n,r,i,a){zr.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?Br.copy(zr):(Br.x=a*zr.x-i*zr.y,Br.y=i*zr.x+a*zr.y),e.copy(t),e.x+=Br.x,e.y+=Br.y,e.applyMatrix4(Vr)}var Xr=new B,Zr=new B,Qr=new B,$r=new B,ei=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Xr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Xr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Xr.copy(this.origin).addScaledVector(this.direction,t),Xr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Zr.copy(e).add(t).multiplyScalar(.5),Qr.copy(t).sub(e).normalize(),$r.copy(this.origin).sub(Zr);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Qr),o=$r.dot(this.direction),s=-$r.dot(Qr),c=$r.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Zr).addScaledVector(Qr,d),f}intersectSphere(e,t){if(e.radius<0)return null;Xr.subVectors(e.center,this.origin);let n=Xr.dot(this.direction),r=Xr.dot(Xr)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Xr)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let te=S/w,ne=C/w,re=1/w,ie=T-te*D,ae=E-ne*D,oe=O-te*A,se=k-ne*A,ce=j-te*M,le=ee-ne*M,ue=ce*se-le*oe,N=ie*le-ae*ce,de=oe*ae-se*ie;if(r){if(ue<0||N<0||de<0)return null}else if((ue<0||N<0||de<0)&&(ue>0||N>0||de>0))return null;let fe=ue+N+de;if(fe===0)return null;let pe=re*(ue*D+N*A+de*M);return(fe>0?pe<0:pe>0)?null:this.at(pe/fe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ti=class extends Nr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new U(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ni=new Kt,ri=new ei,ii=new hr,ai=new B,oi=new B,si=new B,ci=new B,li=new B,ui=new B,di=new B,fi=new B,W=class extends bn{constructor(e=new Cr,t=new ti){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){ui.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(li.fromBufferAttribute(s,e),a?ui.addScaledVector(li,r):ui.addScaledVector(li.sub(t),r))}t.add(ui)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ii.copy(n.boundingSphere),ii.applyMatrix4(i),ri.copy(e.ray).recast(e.near),ii.containsPoint(ri.origin)===!1&&(ri.intersectSphere(ii,ai)===null||ri.origin.distanceToSquared(ai)>(e.far-e.near)**2)||(ni.copy(i).invert(),ri.copy(e.ray).applyMatrix4(ni),(n.boundingBox===null||ri.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ri)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=mi(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=mi(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=mi(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=mi(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function pi(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;fi.copy(s),fi.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(fi);return l<n.near||l>n.far?null:{distance:l,point:fi.clone(),object:e}}function mi(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,oi),e.getVertexPosition(c,si),e.getVertexPosition(l,ci);let u=pi(e,t,n,r,oi,si,ci,di);if(u){let e=new B;Un.getBarycoord(di,oi,si,ci,e),i&&(u.uv=Un.getInterpolatedAttribute(i,s,c,l,e,new z)),a&&(u.uv1=Un.getInterpolatedAttribute(a,s,c,l,e,new z)),o&&(u.normal=Un.getInterpolatedAttribute(o,s,c,l,e,new B),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new B,materialIndex:0};Un.getNormal(oi,si,ci,t.normal),u.face=t,u.barycoord=e}return u}var hi=class extends Bt{constructor(e=null,t=1,n=1,r,i,a,o,s,c=f,l=f,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},gi=class extends cr{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},_i=new Kt,vi=new Kt,yi=[],bi=new Wn,xi=new Kt,Si=new W,Ci=new hr,wi=class extends W{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new gi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,xi)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Wn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_i),bi.copy(e.boundingBox).applyMatrix4(_i),this.boundingBox.union(bi)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new hr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_i),Ci.copy(e.boundingSphere).applyMatrix4(_i),this.boundingSphere.union(Ci)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Si.geometry=this.geometry,Si.material=this.material,Si.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ci.copy(this.boundingSphere),Ci.applyMatrix4(n),e.ray.intersectsSphere(Ci)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,_i),vi.multiplyMatrices(n,_i),Si.matrixWorld=vi,Si.raycast(e,yi);for(let e=0,n=yi.length;e<n;e++){let n=yi[e];n.instanceId=i,n.object=this,t.push(n)}yi.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new gi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new hi(new Float32Array(r*this.count),r,this.count,re,w));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ti=new hr,Ei=new z(.5,.5),Di=new B,Oi=class{constructor(e=new jr,t=new jr,n=new jr,r=new jr,i=new jr,a=new jr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=et,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ti.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ti.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ti)}intersectsSprite(e){return Ti.center.set(0,0,0),Ti.radius=.7071067811865476+Ei.distanceTo(e.center),Ti.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ti)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Di.x=r.normal.x>0?e.max.x:e.min.x,Di.y=r.normal.y>0?e.max.y:e.min.y,Di.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Di)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ki=new Kt,Ai=class e{constructor(){this.coordinateSystem=et,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];ki.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Oi),n[e].setFromProjectionMatrix(ki,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Oi),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},ji=class extends Nr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new U(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Mi=new B,Ni=new B,Pi=new Kt,Fi=new ei,Ii=new hr,Li=new B,Ri=new B,zi=class extends bn{constructor(e=new Cr,t=new ji){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)Mi.fromBufferAttribute(t,e-1),Ni.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=Mi.distanceTo(Ni);e.setAttribute(`lineDistance`,new dr(n,1))}else L(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ii.copy(n.boundingSphere),Ii.applyMatrix4(r),Ii.radius+=i,e.ray.intersectsSphere(Ii)===!1)return;Pi.copy(r).invert(),Fi.copy(e.ray).applyMatrix4(Pi);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=Bi(this,e,Fi,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=Bi(this,e,Fi,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=Bi(this,e,Fi,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=Bi(this,e,Fi,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Bi(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(Mi.fromBufferAttribute(s,i),Ni.fromBufferAttribute(s,a),n.distanceSqToSegment(Mi,Ni,Li,Ri)>r)return;Li.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Li);if(!(c<t.near||c>t.far))return{distance:c,point:Ri.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var Vi=class extends Nr{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new U(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Hi=new Kt,Ui=new ei,Wi=new hr,Gi=new B,Ki=class extends bn{constructor(e=new Cr,t=new Vi){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wi.copy(n.boundingSphere),Wi.applyMatrix4(r),Wi.radius+=i,e.ray.intersectsSphere(Wi)===!1)return;Hi.copy(r).invert(),Ui.copy(e.ray).applyMatrix4(Hi);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Gi.fromBufferAttribute(l,n),qi(Gi,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Gi.fromBufferAttribute(l,a),qi(Gi,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function qi(e,t,n,r,i,a,o){let s=Ui.distanceSqToPoint(e);if(s<n){let n=new B;Ui.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ji=class extends Bt{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Yi=class extends Bt{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Xi=class extends Bt{constructor(e,t,n=C,r,i,a,o=f,s=f,c,l=te,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new It(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Zi=class extends Xi{constructor(e,t=C,n=301,r,i,a=f,o=f,s,c=te){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Qi=class extends Bt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},$i=class e extends Cr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new dr(c,3)),this.setAttribute(`normal`,new dr(l,3)),this.setAttribute(`uv`,new dr(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new B;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ea=class e extends Cr{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new B,l=new z;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new dr(a,3)),this.setAttribute(`normal`,new dr(o,3)),this.setAttribute(`uv`,new dr(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},G=class e extends Cr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new dr(u,3)),this.setAttribute(`normal`,new dr(d,3)),this.setAttribute(`uv`,new dr(f,2));function _(){let a=new B,_=new B,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new z,m=new B,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ta=class e extends G{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},na=class e extends Cr{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new dr(i,3)),this.setAttribute(`normal`,new dr(i.slice(),3)),this.setAttribute(`uv`,new dr(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new B,r=new B,i=new B;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new B;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new B;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new B,t=new B,n=new B,r=new B,o=new z,s=new z,c=new z;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},ra=class e extends na{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},ia=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){L(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new z:new B);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new B,r=[],i=[],a=[],o=new B,s=new Kt;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new B)}i[0]=new B,a[0]=new B;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(gt(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(gt(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function aa(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var oa=new B,sa=new B,ca=new aa,la=new aa,ua=new aa,da=class extends ia{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new B){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(sa.subVectors(r[0],r[1]).add(r[0]),c=sa);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(oa.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=oa),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),ca.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),la.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),ua.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(ca.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),la.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),ua.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(ca.calc(s),la.calc(s),ua.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new B().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}},fa=class e extends na{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},pa=class e extends na{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},ma=class e extends Cr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new dr(p,3)),this.setAttribute(`normal`,new dr(m,3)),this.setAttribute(`uv`,new dr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},ha=class e extends Cr{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new B,p=new z;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new dr(s,3)),this.setAttribute(`normal`,new dr(c,3)),this.setAttribute(`uv`,new dr(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ga=class e extends Cr{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new B,d=new B,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new dr(p,3)),this.setAttribute(`normal`,new dr(m,3)),this.setAttribute(`uv`,new dr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},_a=class e extends Cr{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new B,f=new B,p=new B;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new dr(c,3)),this.setAttribute(`normal`,new dr(l,3)),this.setAttribute(`uv`,new dr(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function va(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(ba(i))i.isRenderTargetTexture?(L(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(ba(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function ya(e){let t={};for(let n=0;n<e.length;n++){let r=va(e[n]);for(let e in r)t[e]=r[e]}return t}function ba(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function xa(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Sa(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:At.workingColorSpace}var Ca={clone:va,merge:ya},wa=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ta=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ea=class extends Nr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wa,this.fragmentShader=Ta,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=va(e.uniforms),this.uniformsGroups=xa(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new U().setHex(r.value);break;case`v2`:this.uniforms[n].value=new z().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Vt().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new V().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Kt().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Da=class extends Ea{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Oa=class extends Nr{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:``},this.type=`MeshToonMaterial`,this.color=new U(0xffffff),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new U(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new z(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ka=class extends Nr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new U(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new U(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new z(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Aa=class extends Nr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=qe,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ja=class extends Nr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ma(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Na(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Pa=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Fa=class extends Pa{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:We,endingEnd:We}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ge:i=e,o=2*t-n;break;case Ke:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Ge:a=e,s=2*n-t;break;case Ke:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Ia=class extends Pa{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},La=class extends Pa{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ra=class extends Pa{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Va(n,t,g,y,r);i[p]=za(x,o,_,b,m)}return i}};function za(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Ba(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Va(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=za(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Ba(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Ha=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Ma(t,this.TimeBufferType),this.values=Ma(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ma(e.times,Array),values:Ma(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Na(e.settings)&&(n.settings={inTangents:Ma(e.settings.inTangents,Array),outTangents:Ma(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new La(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ia(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Fa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ra(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Be:t=this.InterpolantFactoryMethodDiscrete;break;case Ve:t=this.InterpolantFactoryMethodLinear;break;case He:t=this.InterpolantFactoryMethodSmooth;break;case Ue:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return L(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Be;case this.InterpolantFactoryMethodLinear:return Ve;case this.InterpolantFactoryMethodSmooth:return He;case this.InterpolantFactoryMethodBezier:return Ue}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Na(this.settings)&&(Ua(this.settings.inTangents,e),Ua(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Na(this.settings)&&(Wa(this.settings.inTangents,e),Wa(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(R(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(R(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){R(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){R(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&nt(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){R(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===He,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Na(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Ua(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Wa(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Ha.prototype.ValueTypeName=``,Ha.prototype.TimeBufferType=Float32Array,Ha.prototype.ValueBufferType=Float32Array,Ha.prototype.DefaultInterpolation=Ve;var Ga=class extends Ha{constructor(e,t,n){super(e,t,n)}};Ga.prototype.ValueTypeName=`bool`,Ga.prototype.ValueBufferType=Array,Ga.prototype.DefaultInterpolation=Be,Ga.prototype.InterpolantFactoryMethodLinear=void 0,Ga.prototype.InterpolantFactoryMethodSmooth=void 0;var Ka=class extends Ha{constructor(e,t,n,r){super(e,t,n,r)}};Ka.prototype.ValueTypeName=`color`;var qa=class extends Ha{constructor(e,t,n,r){super(e,t,n,r)}};qa.prototype.ValueTypeName=`number`;var Ja=class extends Pa{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Ct.slerpFlat(i,0,a,c-o,a,c,s);return i}},Ya=class extends Ha{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Ja(this.times,this.values,this.getValueSize(),e)}};Ya.prototype.ValueTypeName=`quaternion`,Ya.prototype.InterpolantFactoryMethodSmooth=void 0;var Xa=class extends Ha{constructor(e,t,n){super(e,t,n)}};Xa.prototype.ValueTypeName=`string`,Xa.prototype.ValueBufferType=Array,Xa.prototype.DefaultInterpolation=Be,Xa.prototype.InterpolantFactoryMethodLinear=void 0,Xa.prototype.InterpolantFactoryMethodSmooth=void 0;var Za=class extends Ha{constructor(e,t,n,r){super(e,t,n,r)}};Za.prototype.ValueTypeName=`vector`;var Qa=class extends bn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new U(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},$a=class extends Qa{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(bn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new U(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},eo=new Kt,to=new B,no=new B,ro=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new z(512,512),this.mapType=v,this.map=null,this.mapPass=null,this.matrix=new Kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Oi,this._frameExtents=new z(1,1),this._viewportCount=1,this._viewports=[new Vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;to.setFromMatrixPosition(e.matrixWorld),t.position.copy(to),no.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(no),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){eo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(eo,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(eo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},io=new B,ao=new Ct,oo=new B,so=class extends bn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Kt,this.projectionMatrix=new Kt,this.projectionMatrixInverse=new Kt,this.coordinateSystem=et,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(io,ao,oo),oo.x===1&&oo.y===1&&oo.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(io,ao,oo.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(io,ao,oo),oo.x===1&&oo.y===1&&oo.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(io,ao,oo.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},co=new B,lo=new z,uo=new z,fo=class extends so{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=mt*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(pt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return mt*2*Math.atan(Math.tan(pt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){co.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(co.x,co.y).multiplyScalar(-e/co.z),co.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(co.x,co.y).multiplyScalar(-e/co.z)}getViewSize(e,t){return this.getViewBounds(e,lo,uo),t.subVectors(uo,lo)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(pt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},po=class extends ro{constructor(){super(new fo(90,1,.5,500)),this.isPointLightShadow=!0}},mo=class extends Qa{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new po}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ho=class extends so{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},go=class extends ro{constructor(){super(new ho(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_o=class extends Qa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(bn.DEFAULT_UP),this.updateMatrix(),this.target=new bn,this.shadow=new go}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},vo=class extends Qa{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type=`AmbientLight`}},yo=-90,bo=1,xo=class extends bn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new fo(yo,bo,e,t);r.layers=this.layers,this.add(r);let i=new fo(yo,bo,e,t);i.layers=this.layers,this.add(i);let a=new fo(yo,bo,e,t);a.layers=this.layers,this.add(a);let o=new fo(yo,bo,e,t);o.layers=this.layers,this.add(o);let s=new fo(yo,bo,e,t);s.layers=this.layers,this.add(s);let c=new fo(yo,bo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},So=class extends fo{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Co=`\\[\\]\\.:\\/`,wo=RegExp(`[\\[\\]\\.:\\/]`,`g`),To=`[^\\[\\]\\.:\\/]`,Eo=`[^`+Co.replace(`\\.`,``)+`]`,Do=`((?:WC+[\\/:])*)`.replace(`WC`,To),Oo=`(WCOD+)?`.replace(`WCOD`,Eo),ko=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,To),Ao=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,To),jo=RegExp(`^`+Do+Oo+ko+Ao+`$`),Mo=[`material`,`materials`,`bones`,`map`],No=class{constructor(e,t,n){let r=n||Po.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Po=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(wo,``)}static parseTrackName(e){let t=jo.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Mo.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){L(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){R(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){R(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){R(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){R(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){R(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){R(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Po.Composite=No,Po.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Po.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Po.prototype.GetterByBindingType=[Po.prototype._getValue_direct,Po.prototype._getValue_array,Po.prototype._getValue_arrayElement,Po.prototype._getValue_toArray],Po.prototype.SetterByBindingTypeAndVersioning=[[Po.prototype._setValue_direct,Po.prototype._setValue_direct_setNeedsUpdate,Po.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Po.prototype._setValue_array,Po.prototype._setValue_array_setNeedsUpdate,Po.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Po.prototype._setValue_arrayElement,Po.prototype._setValue_arrayElement_setNeedsUpdate,Po.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Po.prototype._setValue_fromArray,Po.prototype._setValue_fromArray_setNeedsUpdate,Po.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],a=class{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},a.prototype.isMatrix2=!0;function Fo(e,t,n,r){let i=Io(r);switch(n){case j:return e*t;case re:case ie:return e*t/i.components*i.byteLength;case ae:case oe:return e*t*2/i.components*i.byteLength;case ee:return e*t*3/i.components*i.byteLength;case M:case se:return e*t*4/i.components*i.byteLength;case ce:case le:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ue:case N:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case fe:case me:return Math.max(e,16)*Math.max(t,8)/4;case de:case pe:return Math.max(e,8)*Math.max(t,8)/2;case he:case ge:case ve:case ye:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case _e:case be:case xe:case Se:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Ce:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case we:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Te:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Ee:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case De:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Oe:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ke:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Ae:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case je:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Me:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Ne:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Pe:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Fe:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case P:case Ie:case Le:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Re:case F:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ze:case I:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Io(e){switch(e){case v:case y:return{byteLength:1,components:1};case x:case b:case T:return{byteLength:2,components:1};case E:case D:return{byteLength:2,components:4};case C:case S:case w:return{byteLength:4,components:1};case k:case A:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?L(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function Lo(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Ro(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var zo={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},K={common:{diffuse:{value:new U(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new V},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new V}},envmap:{envMap:{value:null},envMapRotation:{value:new V},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new V}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new V}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new V},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new V},normalScale:{value:new z(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new V},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new V}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new V}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new V}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new U(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new U(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0},uvTransform:{value:new V}},sprite:{diffuse:{value:new U(0xffffff)},opacity:{value:1},center:{value:new z(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new V},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0}}},Bo={basic:{uniforms:ya([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.fog]),vertexShader:zo.meshbasic_vert,fragmentShader:zo.meshbasic_frag},lambert:{uniforms:ya([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new U(0)},envMapIntensity:{value:1}}]),vertexShader:zo.meshlambert_vert,fragmentShader:zo.meshlambert_frag},phong:{uniforms:ya([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new U(0)},specular:{value:new U(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:zo.meshphong_vert,fragmentShader:zo.meshphong_frag},standard:{uniforms:ya([K.common,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.roughnessmap,K.metalnessmap,K.fog,K.lights,{emissive:{value:new U(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:zo.meshphysical_vert,fragmentShader:zo.meshphysical_frag},toon:{uniforms:ya([K.common,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.gradientmap,K.fog,K.lights,{emissive:{value:new U(0)}}]),vertexShader:zo.meshtoon_vert,fragmentShader:zo.meshtoon_frag},matcap:{uniforms:ya([K.common,K.bumpmap,K.normalmap,K.displacementmap,K.fog,{matcap:{value:null}}]),vertexShader:zo.meshmatcap_vert,fragmentShader:zo.meshmatcap_frag},points:{uniforms:ya([K.points,K.fog]),vertexShader:zo.points_vert,fragmentShader:zo.points_frag},dashed:{uniforms:ya([K.common,K.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:zo.linedashed_vert,fragmentShader:zo.linedashed_frag},depth:{uniforms:ya([K.common,K.displacementmap]),vertexShader:zo.depth_vert,fragmentShader:zo.depth_frag},normal:{uniforms:ya([K.common,K.bumpmap,K.normalmap,K.displacementmap,{opacity:{value:1}}]),vertexShader:zo.meshnormal_vert,fragmentShader:zo.meshnormal_frag},sprite:{uniforms:ya([K.sprite,K.fog]),vertexShader:zo.sprite_vert,fragmentShader:zo.sprite_frag},background:{uniforms:{uvTransform:{value:new V},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:zo.background_vert,fragmentShader:zo.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new V}},vertexShader:zo.backgroundCube_vert,fragmentShader:zo.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:zo.cube_vert,fragmentShader:zo.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:zo.equirect_vert,fragmentShader:zo.equirect_frag},distance:{uniforms:ya([K.common,K.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:zo.distance_vert,fragmentShader:zo.distance_frag},shadow:{uniforms:ya([K.lights,K.fog,{color:{value:new U(0)},opacity:{value:1}}]),vertexShader:zo.shadow_vert,fragmentShader:zo.shadow_frag}};Bo.physical={uniforms:ya([Bo.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new V},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new V},clearcoatNormalScale:{value:new z(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new V},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new V},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new V},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new V},sheen:{value:0},sheenColor:{value:new U(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new V},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new V},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new V},transmissionSamplerSize:{value:new z},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new V},attenuationDistance:{value:0},attenuationColor:{value:new U(0)},specularColor:{value:new U(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new V},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new V},anisotropyVector:{value:new z},anisotropyMap:{value:null},anisotropyMapTransform:{value:new V}}]),vertexShader:zo.meshphysical_vert,fragmentShader:zo.meshphysical_frag};var Vo={r:0,b:0,g:0},Ho=new Kt,Uo=new V;Uo.set(-1,0,0,0,1,0,0,0,1);function Wo(e,t,n,r,i,a){let o=new U(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new W(new $i(1,1,1),new Ea({name:`BackgroundCubeMaterial`,uniforms:va(Bo.backgroundCube.uniforms),vertexShader:Bo.backgroundCube.vertexShader,fragmentShader:Bo.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Ho.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Uo),l.material.toneMapped=At.getTransfer(i.colorSpace)!==Ze,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new W(new ma(2,2),new Ea({name:`BackgroundMaterial`,uniforms:va(Bo.background.uniforms),vertexShader:Bo.background.vertexShader,fragmentShader:Bo.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=At.getTransfer(i.colorSpace)!==Ze,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Vo,Sa(e)),n.buffers.color.setClear(Vo.r,Vo.g,Vo.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Go(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Ko(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function qo(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(L(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&L(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&L(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Jo(e){let t=this,n=null,r=0,i=!1,a=!1,o=new jr,s=new V,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Yo=class extends Ut{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Ji(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new $i(5,5,5),i=new Ea({name:`CubemapFromEquirect`,uniforms:va(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new W(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=h),new xo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Xo=256,Zo=3,Qo=20,$o=256,es=16,ts=3,ns=new B,rs=new U,is=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new xo(1,10,null),this._boxMesh=new W(new $i(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=ns}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(rs));let h=new xo(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ds(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=us(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Xo,yt(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Xo:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=as(e,!1,!1),n=Math.log2(e)-Zo;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=as(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=ds()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=us()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ss(),this._integrationMaterial=cs());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/es);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-ts)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/($o*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ls());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function as(e,t,n){return new Yo(e,{minFilter:_,generateMipmaps:t,type:T,colorSpace:Ye,depthBuffer:n})}function os(e,t,n){return new Ea({name:e,uniforms:t,vertexShader:zo.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function ss(){return os(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${$o}u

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
	`)}function cs(){return os(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:es}},`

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
	`)}function ls(){return os(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Qo}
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
	`)}function us(){return os(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function ds(){return os(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function fs(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new Yo(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new is(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new is(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function ps(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ct(`WebGLRenderer: `+e+` extension not supported.`),t}}}function ms(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?ur:lr)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function hs(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function gs(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:R(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function _s(e,t,n){let r=new WeakMap,i=new Vt;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Wt(h,p,m,u);g.type=w,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new z(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function vs(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var ys={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function bs(e,t,n,r,i,a){let o=new Ut(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Cr;u.setAttribute(`position`,new dr([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new dr([0,2,0,0,2,0],2));let d=new Da({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new W(u,d),p=new ho(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new Ut(t,n,{type:T,depthBuffer:!1,stencilBuffer:!1}),c=new Ut(t,n,{type:T,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Xi(t,n),a===!0&&(l.format=ne,l.type=O)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},At.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=ys[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var xs=new Bt,Ss=new Xi(1,1),Cs=new Zi(1),ws=new Wt,Ts=new Gt,Es=new Ji,Ds=[],Os=[],ks=new Float32Array(16),As=new Float32Array(9),js=new Float32Array(4);function Ms(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Ds[i];if(a===void 0&&(a=new Float32Array(i),Ds[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Ns(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Ps(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Fs(e,t){let n=Os[t];n===void 0&&(n=new Int32Array(t),Os[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Is(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Ls(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ns(n,t))return;e.uniform2fv(this.addr,t),Ps(n,t)}}function Rs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Ns(n,t))return;e.uniform3fv(this.addr,t),Ps(n,t)}}function zs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ns(n,t))return;e.uniform4fv(this.addr,t),Ps(n,t)}}function Bs(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ns(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Ps(n,t)}else{if(Ns(n,r))return;js.set(r),e.uniformMatrix2fv(this.addr,!1,js),Ps(n,r)}}function Vs(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ns(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Ps(n,t)}else{if(Ns(n,r))return;As.set(r),e.uniformMatrix3fv(this.addr,!1,As),Ps(n,r)}}function Hs(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ns(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Ps(n,t)}else{if(Ns(n,r))return;ks.set(r),e.uniformMatrix4fv(this.addr,!1,ks),Ps(n,r)}}function Us(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Ws(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ns(n,t))return;e.uniform2iv(this.addr,t),Ps(n,t)}}function Gs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ns(n,t))return;e.uniform3iv(this.addr,t),Ps(n,t)}}function Ks(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ns(n,t))return;e.uniform4iv(this.addr,t),Ps(n,t)}}function qs(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Js(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ns(n,t))return;e.uniform2uiv(this.addr,t),Ps(n,t)}}function Ys(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ns(n,t))return;e.uniform3uiv(this.addr,t),Ps(n,t)}}function Xs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ns(n,t))return;e.uniform4uiv(this.addr,t),Ps(n,t)}}function Zs(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Qs(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Zs(Ss):xs,n.setTexture2D(t||a,i)}function $s(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Ts,i)}function ec(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Zs(Cs):Es,n.setTextureCube(t||a,i)}function tc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||ws,i)}function nc(e){switch(e){case 5126:return Is;case 35664:return Ls;case 35665:return Rs;case 35666:return zs;case 35674:return Bs;case 35675:return Vs;case 35676:return Hs;case 5124:case 35670:return Us;case 35667:case 35671:return Ws;case 35668:case 35672:return Gs;case 35669:case 35673:return Ks;case 5125:return qs;case 36294:return Js;case 36295:return Ys;case 36296:return Xs;case 35678:case 36198:case 36298:case 36306:case 35682:return Qs;case 35679:case 36299:case 36307:return $s;case 35680:case 36300:case 36308:case 36293:return ec;case 36289:case 36303:case 36311:case 36292:return tc}}function rc(e,t){e.uniform1fv(this.addr,t)}function ic(e,t){let n=Ms(t,this.size,2);e.uniform2fv(this.addr,n)}function ac(e,t){let n=Ms(t,this.size,3);e.uniform3fv(this.addr,n)}function oc(e,t){let n=Ms(t,this.size,4);e.uniform4fv(this.addr,n)}function sc(e,t){let n=Ms(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function cc(e,t){let n=Ms(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function lc(e,t){let n=Ms(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function uc(e,t){e.uniform1iv(this.addr,t)}function dc(e,t){e.uniform2iv(this.addr,t)}function fc(e,t){e.uniform3iv(this.addr,t)}function pc(e,t){e.uniform4iv(this.addr,t)}function mc(e,t){e.uniform1uiv(this.addr,t)}function hc(e,t){e.uniform2uiv(this.addr,t)}function gc(e,t){e.uniform3uiv(this.addr,t)}function _c(e,t){e.uniform4uiv(this.addr,t)}function vc(e,t,n){let r=this.cache,i=t.length,a=Fs(n,i);Ns(r,a)||(e.uniform1iv(this.addr,a),Ps(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Zs(Ss):xs;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function yc(e,t,n){let r=this.cache,i=t.length,a=Fs(n,i);Ns(r,a)||(e.uniform1iv(this.addr,a),Ps(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Ts,a[e])}function bc(e,t,n){let r=this.cache,i=t.length,a=Fs(n,i);Ns(r,a)||(e.uniform1iv(this.addr,a),Ps(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Zs(Cs):Es;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function xc(e,t,n){let r=this.cache,i=t.length,a=Fs(n,i);Ns(r,a)||(e.uniform1iv(this.addr,a),Ps(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||ws,a[e])}function Sc(e){switch(e){case 5126:return rc;case 35664:return ic;case 35665:return ac;case 35666:return oc;case 35674:return sc;case 35675:return cc;case 35676:return lc;case 5124:case 35670:return uc;case 35667:case 35671:return dc;case 35668:case 35672:return fc;case 35669:case 35673:return pc;case 5125:return mc;case 36294:return hc;case 36295:return gc;case 36296:return _c;case 35678:case 36198:case 36298:case 36306:case 35682:return vc;case 35679:case 36299:case 36307:return yc;case 35680:case 36300:case 36308:case 36293:return bc;case 36289:case 36303:case 36311:case 36292:return xc}}var Cc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=nc(t.type)}},wc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Sc(t.type)}},Tc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Ec=/(\w+)(\])?(\[|\.)?/g;function Dc(e,t){e.seq.push(t),e.map[t.id]=t}function Oc(e,t,n){let r=e.name,i=r.length;for(Ec.lastIndex=0;;){let a=Ec.exec(r),o=Ec.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Dc(n,l===void 0?new Cc(s,e,t):new wc(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Tc(s),Dc(n,e)),n=e}}}var kc=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Oc(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Ac(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var jc=37297,Mc=0;function Nc(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Pc=new V;function Fc(e){At._getMatrix(Pc,At.workingColorSpace,e);let t=`mat3( ${Pc.elements.map(e=>e.toFixed(4))} )`;switch(At.getTransfer(e)){case Xe:return[t,`LinearTransferOETF`];case Ze:return[t,`sRGBTransferOETF`];default:return L(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Ic(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Nc(e.getShaderSource(t),r)}return i}function Lc(e,t){let n=Fc(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var Rc={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function zc(e,t){let n=Rc[t];return n===void 0?(L(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Bc=new B;function Vc(){return At.getLuminanceCoefficients(Bc),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Bc.x.toFixed(4)}, ${Bc.y.toFixed(4)}, ${Bc.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Hc(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Gc).join(`
`)}function Uc(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Wc(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Gc(e){return e!==``}function Kc(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function qc(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Jc=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yc(e){return e.replace(Jc,Xc)}function Xc(e,t){let n=zo[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Yc(n)}var Zc=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qc(e){return e.replace(Zc,$c)}function $c(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function el(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var tl={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function nl(e){return tl[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var rl={302:`ENVMAP_MODE_REFRACTION`};function il(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:rl[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var al={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function ol(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:al[e.combine]||`ENVMAP_BLENDING_NONE`}function sl(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=nl(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=il(n),d=ol(n),f=Hc(n),p=Uc(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Gc).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Gc).join(`
`),g.length>0&&(g+=`
`)):(h=[el(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Gc).join(`
`),g=[el(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:zo.tonemapping_pars_fragment,n.toneMapping===0?``:zc(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,zo.colorspace_pars_fragment,Lc(`linearToOutputTexel`,n.outputColorSpace),Vc(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Gc).join(`
`)),o=Yc(o),o=Kc(o,n),o=qc(o,n),s=Yc(s),s=Kc(s,n),s=qc(s,n),o=Qc(o),s=Qc(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Ac(i,i.VERTEX_SHADER,v),x=Ac(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Ic(i,b,`vertex`),n=Ic(i,x,`fragment`);R(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):L(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new kc(i,m),w=Wc(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,jc)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Mc++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var cl=0,ll=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ul(e),t.set(e,n)),n}},ul=class{constructor(e){this.id=cl++,this.code=e,this.usedTimes=0}};function dl(e){return e===1030||e===37490||e===36285}function fl(e,t,n,r,i,a){let o=new rn,s=new ll,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&L(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=Bo[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),ee=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,te=!!i.map,ne=!!i.matcap,re=!!b,ie=re&&b.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,le=!!i.displacementMap,ue=!!i.emissiveMap,N=!!i.metalnessMap,de=!!i.roughnessMap,fe=i.anisotropy>0,pe=i.clearcoat>0,me=i.diffuseRoughness>0,he=i.dispersion>0,ge=i.retroreflectivity>0,_e=i.iridescence>0,ve=i.sheen>0,ye=i.transmission>0,be=fe&&!!i.anisotropyMap,xe=pe&&!!i.clearcoatMap,Se=pe&&!!i.clearcoatNormalMap,Ce=pe&&!!i.clearcoatRoughnessMap,we=me&&!!i.diffuseRoughnessMap,Te=_e&&!!i.iridescenceMap,Ee=_e&&!!i.iridescenceThicknessMap,De=ve&&!!i.sheenColorMap,Oe=ve&&!!i.sheenRoughnessMap,ke=!!i.specularMap,Ae=!!i.specularColorMap,je=!!i.specularIntensityMap,Me=ye&&!!i.transmissionMap,Ne=ye&&!!i.thicknessMap,Pe=!!i.gradientMap,Fe=!!i.alphaMap,P=i.alphaTest>0,Ie=!!i.alphaHash,Le=!!i.extensions,Re=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Re=e.toneMapping);let F=ie?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,ze={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:ee,instancingColor:ee&&m.instanceColor!==null,instancingMorph:ee&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:At.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:ne,envMap:re,envMapMode:re&&b.mapping,envMapPMREM:ie,envMapMaxLod:ie?F.length-1:null,envMapSize:ie?F[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:le,emissiveMap:ue,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&dl(i.normalMap.format),metalnessMap:N,roughnessMap:de,anisotropy:fe,anisotropyMap:be,clearcoat:pe,clearcoatMap:xe,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ce,diffuseRoughness:me,diffuseRoughnessMap:we,dispersion:he,retroreflection:ge,iridescence:_e,iridescenceMap:Te,iridescenceThicknessMap:Ee,sheen:ve,sheenColorMap:De,sheenRoughnessMap:Oe,specularMap:ke,specularColorMap:Ae,specularIntensityMap:je,transmission:ye,transmissionMap:Me,thicknessMap:Ne,gradientMap:Pe,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Fe,alphaTest:P,alphaHash:Ie,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:ce&&p(i.normalMap.channel),displacementMapUv:le&&p(i.displacementMap.channel),emissiveMapUv:ue&&p(i.emissiveMap.channel),metalnessMapUv:N&&p(i.metalnessMap.channel),roughnessMapUv:de&&p(i.roughnessMap.channel),anisotropyMapUv:be&&p(i.anisotropyMap.channel),clearcoatMapUv:xe&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Se&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Te&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:De&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&p(i.sheenRoughnessMap.channel),specularMapUv:ke&&p(i.specularMap.channel),specularColorMapUv:Ae&&p(i.specularColorMap.channel),specularIntensityMapUv:je&&p(i.specularIntensityMap.channel),transmissionMapUv:Me&&p(i.transmissionMap.channel),thicknessMapUv:Ne&&p(i.thicknessMap.channel),alphaMapUv:Fe&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(ce||fe),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(te||Fe),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Re,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&At.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&i.emissiveMap.isVideoTexture===!0&&At.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Le&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Le&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ze.vertexUv1s=c.has(1),ze.vertexUv2s=c.has(2),ze.vertexUv3s=c.has(3),c.clear(),ze}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=Bo[t];n=Ca.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new sl(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function pl(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function ml(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function hl(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function gl(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||ml),r.length>1&&r.sort(t||hl),i.length>1&&i.sort(t||hl)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function _l(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new gl,e.set(t,[i])):n>=r.length?(i=new gl,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function vl(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new B,color:new U};break;case`SpotLight`:n={position:new B,direction:new B,color:new U,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new B,color:new U,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new B,skyColor:new U,groundColor:new U};break;case`RectAreaLight`:n={color:new U,position:new B,halfWidth:new B,halfHeight:new B}}return e[t.id]=n,n}}}function yl(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var bl=0;function xl(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Sl(e){let t=new vl,n=yl(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new B);let i=new B,a=new Kt,o=new Kt;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(xl);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=K.LTC_FLOAT_1,r.rectAreaLTC2=K.LTC_FLOAT_2):(r.rectAreaLTC1=K.LTC_HALF_1,r.rectAreaLTC2=K.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=bl++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Cl(e){let t=new Sl(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function wl(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Cl(e),t.set(n,[a])):r>=i.length?(a=new Cl(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Tl=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,El=`uniform sampler2D shadow_pass;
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
}`,Dl=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],Ol=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],kl=new Kt,Al=new B,jl=new B;function Ml(e,t,n){let r=new Oi,i=new z,a=new z,o=new Vt,s=new Aa,c=new ja,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},p=new Ea({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new z},radius:{value:4}},vertexShader:Tl,fragmentShader:El}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let g=new Cr;g.setAttribute(`position`,new cr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new W(g,p),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let y=this.type;this.render=function(t,n,s){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||t.length===0)return;this.type===2&&(L(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let m=y!==this.type;m&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){L(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let g=d.getFrameExtents();i.multiply(g),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/g.x),i.x=a.x*g.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/g.y),i.y=a.y*g.y,d.mapSize.y=a.y));let _=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=_,d.map===null||m===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){L(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new Ut(i.x,i.y,{format:ae,type:T,minFilter:h,magFilter:h,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new Xi(i.x,i.y,w),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=te,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=f,d.map.depthTexture.magFilter=f}else l.isPointLight?(d.map=new Yo(i.x),d.map.depthTexture=new Zi(i.x,C)):(d.map=new Ut(i.x,i.y),d.map.depthTexture=new Xi(i.x,i.y,C)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=te,this.type===1?(d.map.depthTexture.compareFunction=_?518:515,d.map.depthTexture.minFilter=h,d.map.depthTexture.magFilter=h):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=f,d.map.depthTexture.magFilter=f);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let v=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let y=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<v;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Al.setFromMatrixPosition(l.matrixWorld),e.position.copy(Al),jl.copy(e.position),jl.add(Dl[t]),e.up.copy(Ol[t]),e.lookAt(jl),e.updateMatrixWorld(),n.makeTranslation(-Al.x,-Al.y,-Al.z),kl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(kl,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),p.viewport(o)}r=d.getFrustum(t),S(n,s,i,l,y,this.type)}d.isPointLightShadow!==!0&&this.type===3&&b(d,s),d.needsUpdate=!1}y=this.type,v.needsUpdate=!1,e.setRenderTarget(c,l,d)};function b(n,r){let a=t.update(_);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,m.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),n.mapPass===null?n.mapPass=new Ut(i.x,i.y,{format:ae,type:T}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,_,null),m.uniforms.shadow_pass.value=n.mapPass.texture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,m,_,null)}function x(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function S(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=x(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=x(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)S(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Nl(e,t){function n(){let t=!1,n=new Vt,r=null,i=new Vt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?N(e.DEPTH_TEST):de(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ut[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?N(e.STENCIL_TEST):de(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new U(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),M=!1,te=0,ne=e.getParameter(e.VERSION);ne.indexOf(`WebGL`)===-1?ne.indexOf(`OpenGL ES`)!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),M=te>=2):(te=parseFloat(/^WebGL (\d)/.exec(ne)[1]),M=te>=1);let re=null,ie={},ae=e.getParameter(e.SCISSOR_BOX),oe=e.getParameter(e.VIEWPORT),se=new Vt().fromArray(ae),ce=new Vt().fromArray(oe);function le(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ue={};ue[e.TEXTURE_2D]=le(e.TEXTURE_2D,e.TEXTURE_2D,1),ue[e.TEXTURE_CUBE_MAP]=le(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[e.TEXTURE_2D_ARRAY]=le(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ue[e.TEXTURE_3D]=le(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),N(e.DEPTH_TEST),o.setFunc(3),ye(!1),be(1),N(e.CULL_FACE),_e(0);function N(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function de(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function fe(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function pe(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function me(t){return h!==t&&(e.useProgram(t),h=t,!0)}let he={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};he[103]=e.MIN,he[104]=e.MAX;let ge={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function _e(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(de(e.BLEND),g=!1);else if(g===!1&&(N(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:R(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:R(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:R(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:R(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a=a||n,o=o||r,s=s||i,(n!==v||a!==x)&&(e.blendEquationSeparate(he[n],he[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(ge[r],ge[i],ge[o],ge[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function ve(t,n){t.side===2?de(e.CULL_FACE):N(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ye(r),t.blending===1&&t.transparent===!1?_e(0):_e(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),Se(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?N(e.SAMPLE_ALPHA_TO_COVERAGE):de(e.SAMPLE_ALPHA_TO_COVERAGE)}function ye(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function be(t){t===0?de(e.CULL_FACE):(N(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function xe(t){t!==k&&(M&&e.lineWidth(t),k=t)}function Se(t,n,r){t?(N(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):de(e.POLYGON_OFFSET_FILL)}function Ce(t){t?N(e.SCISSOR_TEST):de(e.SCISSOR_TEST)}function we(t){t===void 0&&(t=e.TEXTURE0+ee-1),re!==t&&(e.activeTexture(t),re=t)}function Te(t,n,r){r===void 0&&(r=re===null?e.TEXTURE0+ee-1:re);let i=ie[r];i===void 0&&(i={type:void 0,texture:void 0},ie[r]=i),(i.type!==t||i.texture!==n)&&(re!==r&&(e.activeTexture(r),re=r),e.bindTexture(t,n||ue[t]),i.type=t,i.texture=n)}function Ee(){let t=ie[re];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function De(){try{e.compressedTexImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}}function Oe(){try{e.compressedTexImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}}function ke(){try{e.texSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}}function Ae(){try{e.texSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}}function je(){try{e.compressedTexSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}}function Me(){try{e.compressedTexSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}}function Ne(){try{e.texStorage2D(...arguments)}catch(e){R(`WebGLState:`,e)}}function Pe(){try{e.texStorage3D(...arguments)}catch(e){R(`WebGLState:`,e)}}function Fe(){try{e.texImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}}function P(){try{e.texImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}}function Ie(t){return d[t]===void 0?e.getParameter(t):d[t]}function Le(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Re(t){se.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),se.copy(t))}function F(t){ce.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ce.copy(t))}function ze(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function I(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Be(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},re=null,ie={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new U(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,se.set(0,0,e.canvas.width,e.canvas.height),ce.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:N,disable:de,bindFramebuffer:fe,drawBuffers:pe,useProgram:me,setBlending:_e,setMaterial:ve,setFlipSided:ye,setCullFace:be,setLineWidth:xe,setPolygonOffset:Se,setScissorTest:Ce,activeTexture:we,bindTexture:Te,unbindTexture:Ee,compressedTexImage2D:De,compressedTexImage3D:Oe,texImage2D:Fe,texImage3D:P,pixelStorei:Le,getParameter:Ie,updateUBOMapping:ze,uniformBlockBinding:I,texStorage2D:Ne,texStorage3D:Pe,texSubImage2D:ke,texSubImage3D:Ae,compressedTexSubImage2D:je,compressedTexSubImage3D:Me,scissor:Re,viewport:F,reset:Be}}function Pl(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new z,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):rt(`canvas`)}function D(e,t,n){let r=1,i=Me(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),L(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&L(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.generateMipmaps}function k(t){e.generateMipmap(t)}function A(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function j(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];L(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||L(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Xe:At.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function ee(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,L(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function M(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=new WeakRef(e);r.get(e).__ref=t,C.add(t),w.register(e,t,t)}function re(e){let t=r.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function ie(e){oe(e.target)}function ae(e){se(e.target)}function oe(e){e.removeEventListener(`dispose`,ie),re(e),ce(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function se(e){e.removeEventListener(`dispose`,ae),re(e),ue(e)}function ce(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=S.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&le(e),Object.keys(i).length===0&&S.delete(n)}r.remove(e)}function le(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=S.get(i);delete a[n.__cacheKey],o.memory.textures--}function ue(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&oe(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let N=0;function de(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function fe(t,i){let a=r.get(t);if(t.isVideoTexture&&Ae(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)L(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)L(`WebGLRenderer: Texture marked for update but image is incomplete`);else{xe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function pe(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?Se(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let me={[l]:e.REPEAT,[u]:e.CLAMP_TO_EDGE,[d]:e.MIRRORED_REPEAT},he={[f]:e.NEAREST,[p]:e.NEAREST_MIPMAP_NEAREST,[m]:e.NEAREST_MIPMAP_LINEAR,[h]:e.LINEAR,[g]:e.LINEAR_MIPMAP_NEAREST,[_]:e.LINEAR_MIPMAP_LINEAR},ge={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function _e(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&L(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,me[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,me[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,me[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,he[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,he[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ge[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ve(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ie),te(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let s=de(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&le(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ye(e,t,n){return Math.floor(Math.floor(e/n)/t)}function be(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ye(n.start,r.width,4),c=ye(t.start,r.width,4);n.start<=i+1&&a===c&&ye(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function xe(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ve(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=At.getPrimaries(At.workingColorSpace),r=o.colorSpace===``?null:At.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=D(o.image,!1,i.maxTextureSize);t=je(o,t);let r=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=j(o.internalFormat,r,f,o.normalized,o.colorSpace,o.isVideoTexture);_e(c,o);let m,h=o.mipmaps,g=o.isVideoTexture!==!0,_=d.__version===void 0||l===!0,v=u.dataReady,y=M(o,t);if(o.isDepthTexture)p=ee(o.format===ne,o.type),_&&(g?n.texStorage2D(e.TEXTURE_2D,1,p,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,f,null));else if(o.isDataTexture){if(h.length>0){g&&_&&n.texStorage2D(e.TEXTURE_2D,y,p,h[0].width,h[0].height);for(let t=0,i=h.length;t<i;t++)m=h[t],g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,f,m.data);o.generateMipmaps=!1}else g?(_&&n.texStorage2D(e.TEXTURE_2D,y,p,t.width,t.height),v&&be(o,t,r,f)):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,f,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){g&&_&&n.texStorage3D(e.TEXTURE_2D_ARRAY,y,p,h[0].width,h[0].height,t.depth);for(let i=0,a=h.length;i<a;i++)if(m=h[i],o.format!==1023){if(r!==null){if(g){if(v){if(o.layerUpdates.size>0){let t=Fo(m.width,m.height,o.format,o.type);for(let a of o.layerUpdates){let o=m.data.subarray(a*t/m.data.BYTES_PER_ELEMENT,(a+1)*t/m.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,m.width,m.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,m.width,m.height,t.depth,r,m.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,p,m.width,m.height,t.depth,0,m.data,0,0)}else L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,m.width,m.height,t.depth,r,f,m.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,p,m.width,m.height,t.depth,0,r,f,m.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{g&&_&&n.texStorage2D(e.TEXTURE_2D,y,p,h[0].width,h[0].height);for(let t=0,i=h.length;t<i;t++)m=h[t],o.format===1023?g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,f,m.data):r===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,m.data):n.compressedTexImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,m.data)}}else if(o.isDataArrayTexture){if(g){if(_&&n.texStorage3D(e.TEXTURE_2D_ARRAY,y,p,t.width,t.height,t.depth),v){if(o.layerUpdates.size>0){let i=Fo(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,f,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,p,t.width,t.height,t.depth,0,r,f,t.data)}else if(o.isData3DTexture)g?(_&&n.texStorage3D(e.TEXTURE_3D,y,p,t.width,t.height,t.depth),v&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)):n.texImage3D(e.TEXTURE_3D,0,p,t.width,t.height,t.depth,0,r,f,t.data);else if(o.isFramebufferTexture){if(_){if(g)n.texStorage2D(e.TEXTURE_2D,y,p,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<y;t++)n.texImage2D(e.TEXTURE_2D,t,p,i,a,0,r,f,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),b.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let t=Me(h[0]);n.texStorage2D(e.TEXTURE_2D,y,p,t.width,t.height)}for(let t=0,i=h.length;t<i;t++)m=h[t],g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,f,m):n.texImage2D(e.TEXTURE_2D,t,p,r,f,m);o.generateMipmaps=!1}else if(g){if(_){let r=Me(t);n.texStorage2D(e.TEXTURE_2D,y,p,r.width,r.height)}v&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,f,t)}else n.texImage2D(e.TEXTURE_2D,0,p,r,f,t);O(o)&&o.mipmapsAutoUpdate===!0&&k(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function Se(t,o,s){if(o.image.length!==6)return;let c=ve(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=At.getPrimaries(At.workingColorSpace),r=o.colorSpace===``?null:At.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=D(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=je(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=j(o.internalFormat,g,_,o.normalized,o.colorSpace),y=o.isVideoTexture!==!0,b=u.__version===void 0||c===!0,x=l.dataReady,S=M(o,h);_e(e.TEXTURE_CUBE_MAP,o);let C;if(o.isDepthTexture){if(v=ee(o.format===ne,o.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];o.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=o.mipmaps,y&&b){C.length>0&&S++;let t=Me(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}O(o)&&o.mipmapsAutoUpdate===!0&&k(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function Ce(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=j(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ke(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,Oe(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function we(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=ee(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ke(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Oe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Oe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=j(o.internalFormat,c,l,o.normalized,o.colorSpace);ke(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Oe(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Oe(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Te(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?pe(i.depthTexture,0):fe(i.depthTexture,0);let u=c.__webglTexture,d=Oe(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ke(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)ke(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Ee(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)Te(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?Te(i.__webglFramebuffer[0],t,0):Te(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),we(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),we(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let De=[];function Oe(e){return Math.min(i.maxSamples,e.samples)}function ke(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Ae(e){let t=o.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function je(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(At.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&L(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):R(`WebGLTextures: Unsupported texture color space:`,n)),t}function Me(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=N;return e>=i.maxTextures&&L(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),N+=1,e},this.resetTextureUnits=function(){N=0},this.getTextureUnits=function(){return N},this.setTextureUnits=function(e){N=e},this.setTexture2D=fe,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?xe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?xe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=pe,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&Ce(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&Ee(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,ae),te(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&ke(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=j(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=Oe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),we(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),_e(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)Ce(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else Ce(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);O(i)?k(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),_e(c,a),Ce(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),O(a)&&k(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),_e(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)Ce(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else Ce(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);O(i)?k(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&Ee(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(O(a)&&a.mipmapsAutoUpdate===!0){let t=A(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),k(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ke(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(De.length=0,De.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&De.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,De))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=ke,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?se(t):oe(t))}C.clear(),b.clear()}}function Fl(e,t){function n(n,r=``){let i,a=At.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Il=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ll=`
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

}`,Rl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Qi(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ea({vertexShader:Il,fragmentShader:Ll,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new W(new ma(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zl=class extends dt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new Rl,g={},_=t.getContextAttributes(),y=null,b=null,x=[],S=[],w=new z,T=null,E=null,D=new fo;D.viewport=new Vt;let k=new fo;k.viewport=new Vt;let A=[D,k],j=new So,ee=null,re=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=x[e];return t===void 0&&(t=new Sn,x[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=x[e];return t===void 0&&(t=new Sn,x[e]=t),t.getGripSpace()},this.getHand=function(e){let t=x[e];return t===void 0&&(t=new Sn,x[e]=t),t.getHandSpace()};function ie(e){let t=S.indexOf(e.inputSource);if(t===-1)return;let n=x[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ae(){r.removeEventListener(`select`,ie),r.removeEventListener(`selectstart`,ie),r.removeEventListener(`selectend`,ie),r.removeEventListener(`squeeze`,ie),r.removeEventListener(`squeezestart`,ie),r.removeEventListener(`squeezeend`,ie),r.removeEventListener(`end`,ae),r.removeEventListener(`inputsourceschange`,oe);for(let e=0;e<x.length;e++){let t=S[e];t!==null&&(S[e]=null,x[e].disconnect(t))}ee=null,re=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(y),f=null,d=null,u=null,r=null,b=null,N.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(w.width,w.height,!1),E!==null){let e=E.camera;e.fov=E.fov,e.zoom=E.zoom,e.updateProjectionMatrix(),E=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(y=e.getRenderTarget(),r.addEventListener(`select`,ie),r.addEventListener(`selectstart`,ie),r.addEventListener(`selectend`,ie),r.addEventListener(`squeeze`,ie),r.addEventListener(`squeezestart`,ie),r.addEventListener(`squeezeend`,ie),r.addEventListener(`end`,ae),r.addEventListener(`inputsourceschange`,oe),_.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(w),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?ne:te,a=_.stencil?O:C);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new Ut(d.textureWidth,d.textureHeight,{format:M,type:v,depthTexture:new Xi(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Ut(f.framebufferWidth,f.framebufferHeight,{format:M,type:v,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),N.setContext(r),N.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function oe(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=S.indexOf(n);r>=0&&(S[r]=null,x[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=S.indexOf(n);if(r===-1){for(let e=0;e<x.length;e++)if(e>=S.length){S.push(n),r=e;break}else if(S[e]===null){S[e]=n,r=e;break}if(r===-1)break}let i=x[r];i&&i.connect(n)}}function se(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),j.near=k.near=D.near=t,j.far=k.far=D.far=n,(ee!==j.near||re!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),ee=j.near,re=j.far),j.layers.mask=e.layers.mask|6,D.layers.mask=j.layers.mask&-5,k.layers.mask=j.layers.mask&-3;let i=e.parent,a=j.cameras;se(j,i);for(let e=0;e<a.length;e++)se(a[e],i);j.projectionMatrix.copy(D.projectionMatrix),j.projectionMatrixInverse.copy(D.projectionMatrixInverse),E===null&&e.isPerspectiveCamera&&(E={camera:e,fov:e.fov,zoom:e.zoom}),ce(e,j,i)};function ce(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=mt*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(j)},this.getCameraTexture=function(e){return g[e]};let le=null;function ue(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let i=!1;t.length!==j.cameras.length&&(j.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(b,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(b))}let o=A[n];o===void 0&&(o=new fo,o.layers.enable(n),o.viewport=new Vt,A[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),i===!0&&j.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new Qi,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<x.length;e++){let t=S[e],n=x[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}le&&le(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let N=new Lo;N.setAnimationLoop(ue),this.setAnimationLoop=function(e){le=e},this.dispose=function(){}}},Bl=new Kt,Vl=new V;Vl.set(-1,0,0,0,1,0,0,0,1);function Hl(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Sa(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Bl.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Vl),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Ul(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?L(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):L(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var Wl=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Gl=null;function Kl(){return Gl===null&&(Gl=new hi(Wl,16,16,ae,T),Gl.name=`DFG_LUT`,Gl.minFilter=h,Gl.magFilter=h,Gl.wrapS=u,Gl.wrapT=u,Gl.generateMipmaps=!1,Gl.needsUpdate=!0),Gl}var ql=class{constructor(e={}){let{canvas:t=it(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=v}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([se,oe,ie]),g=new Set([v,C,x,O,E,D]),y=new Uint32Array(4),b=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},w=null,k=null,A=[],j=[],ee=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,te=!1,ne=null,re=null,ae=null,ce=null;this._outputColorSpace=Je;let le=0,ue=0,N=null,de=-1,fe=null,pe=new Vt,me=new Vt,he=null,ge=new U(0),_e=0,ve=t.width,ye=t.height,be=1,xe=null,Se=null,Ce=new Vt(0,0,ve,ye),we=new Vt(0,0,ve,ye),Te=!1,Ee=new Oi,De=new Ai,Oe=!1,ke=!1,Ae=new Kt,je=new B,Me=new Vt,Ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pe=!1;function Fe(){return N===null?be:1}let P=n;function Ie(e,n){return t.getContext(e,n)}let Le,Re,F,ze,I,Be,Ve,He,Ue,We,Ge,Ke,qe,Ye,Xe,Ze,Qe,$e,tt,nt,rt,at,st;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,dt,!1),t.addEventListener(`webglcontextrestored`,ft,!1),t.addEventListener(`webglcontextcreationerror`,pt,!1),P===null){let t=`webgl2`;if(P=Ie(t,e),P===null)throw Ie(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ct()}catch(e){throw t.removeEventListener(`webglcontextlost`,dt,!1),t.removeEventListener(`webglcontextrestored`,ft,!1),t.removeEventListener(`webglcontextcreationerror`,pt,!1),R(`WebGLRenderer: `+e.message),e}function ct(){Le=new ps(P),Le.init(),rt=new Fl(P,Le),Re=new qo(P,Le,e,rt),F=new Nl(P,Le),Re.reversedDepthBuffer&&d&&F.buffers.depth.setReversed(!0),re=P.createFramebuffer(),ae=P.createFramebuffer(),ce=P.createFramebuffer(),ze=new gs(P),I=new pl,Be=new Pl(P,Le,F,I,Re,rt,ze),Ve=new fs(M),He=new Ro(P),at=new Go(P,He),Ue=new ms(P,He,ze,at),We=new vs(P,Ue,He,at,ze),$e=new _s(P,Re,Be),Xe=new Jo(I),Ge=new fl(M,Ve,Le,Re,at,Xe),Ke=new Hl(M,I),qe=new _l,Ye=new wl(Le),Qe=new Wo(M,Ve,F,We,p,s),Ze=new Ml(M,We,Re),st=new Ul(P,ze,Re,F),tt=new Ko(P,Le,ze),nt=new hs(P,Le,ze),ze.programs=Ge.programs,M.capabilities=Re,M.extensions=Le,M.properties=I,M.renderLists=qe,M.shadowMap=Ze,M.state=F,M.info=ze}m!==1009&&(ee=new bs(m,t.width,t.height,o,r,i));let ut=new zl(M,P);this.xr=ut,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=Le.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Le.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(e){e!==void 0&&(be=e,this.setSize(ve,ye,!1))},this.getSize=function(e){return e.set(ve,ye)},this.setSize=function(e,n,r=!0){ut.isPresenting?L(`WebGLRenderer: Can't change size while VR device is presenting.`):(ve=e,ye=n,t.width=Math.floor(e*be),t.height=Math.floor(n*be),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ee!==null&&ee.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ve*be,ye*be).floor()},this.setDrawingBufferSize=function(e,n,r){ve=e,ye=n,be=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)R(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){L(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ee.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(pe)},this.getViewport=function(e){return e.copy(Ce)},this.setViewport=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),F.viewport(pe.copy(Ce).multiplyScalar(Fe()).round())},this.getScissor=function(e){return e.copy(we)},this.setScissor=function(e,t,n,r){e.isVector4?we.set(e.x,e.y,e.z,e.w):we.set(e,t,n,r),F.scissor(me.copy(we).multiplyScalar(Fe()).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(e){F.setScissorTest(Te=e)},this.setOpaqueSort=function(e){xe=e},this.setTransparentSort=function(e){Se=e},this.getClearColor=function(e){return e.copy(Qe.getClearColor())},this.setClearColor=function(){Qe.setClearColor(...arguments)},this.getClearAlpha=function(){return Qe.getClearAlpha()},this.setClearAlpha=function(){Qe.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=Qe.getClearColor(),r=Qe.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(y[0]=i,y[1]=a,y[2]=o,y[3]=r,P.clearBufferuiv(P.COLOR,0,y)):(b[0]=i,b[1]=a,b[2]=o,b[3]=r,P.clearBufferiv(P.COLOR,0,b))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ne=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,dt,!1),t.removeEventListener(`webglcontextrestored`,ft,!1),t.removeEventListener(`webglcontextcreationerror`,pt,!1),Qe.dispose(),qe.dispose(),Ye.dispose(),Be.dispose(),I.dispose(),Ve.dispose(),We.dispose(),Ue.dispose(),at.dispose(),st.dispose(),Ge.dispose(),ut.dispose(),ut.removeEventListener(`sessionstart`,bt),ut.removeEventListener(`sessionend`,xt),St.stop()};function dt(e){e.preventDefault(),ot(`WebGLRenderer: Context Lost.`),te=!0}function ft(){ot(`WebGLRenderer: Context Restored.`),te=!1;let e=ze.autoReset,t=Ze.enabled,n=Ze.autoUpdate,r=Ze.needsUpdate,i=Ze.type;ct(),ze.autoReset=e,Ze.enabled=t,Ze.autoUpdate=n,Ze.needsUpdate=r,Ze.type=i}function pt(e){R(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function mt(e){let t=e.target;t.removeEventListener(`dispose`,mt),ht(t)}function ht(e){gt(e),I.remove(e)}function gt(e){let t=I.get(e).programs;t!==void 0&&(t.forEach(function(e){Ge.releaseProgram(e)}),e.isShaderMaterial&&Ge.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Ne);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Mt(e,t,n,r,i);F.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ue.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;at.setup(i,r,s,n,c);let h,g=tt;if(c!==null&&(h=He.get(c),g=nt,g.setIndex(h)),i.isMesh)r.wireframe===!0?(F.setLineWidth(r.wireframeLinewidth*Fe()),g.setMode(P.LINES)):g.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),F.setLineWidth(e*Fe()),i.isLineSegments?g.setMode(P.LINES):i.isLineLoop?g.setMode(P.LINE_LOOP):g.setMode(P.LINE_STRIP)}else i.isPoints?g.setMode(P.POINTS):i.isSprite&&g.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(Le.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?He.get(c).bytesPerElement:1,o=I.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function _t(e,t,n,r){ne!==null&&e.isNodeMaterial&&ne.setObject(r,e),Oe===!0&&Xe.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Dt(e,t,r),e.side=0,e.needsUpdate=!0,Dt(e,t,r),e.side=2):Dt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),ne!==null&&ne.renderStart(e,t,n),k=Ye.get(n),k.init(t),j.push(k),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),k.setupLights(),ne!==null&&ne.updateLights(k.state.lightsArray),ke=this.localClippingEnabled,Oe=Xe.init(this.clippingPlanes,ke),Oe===!0&&Xe.setGlobalState(this.clippingPlanes,t),ne!==null&&Ze.render(k.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];_t(o,n,t,e),r.add(o)}else _t(i,n,t,e),r.add(i)}}),k=j.pop(),ne!==null&&ne.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=I.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Le.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let vt=null;function yt(e){vt&&vt(e)}function bt(){St.stop()}function xt(){St.start()}let St=new Lo;St.setAnimationLoop(yt),typeof self<`u`&&St.setContext(self),this.setAnimationLoop=function(e){vt=e,ut.setAnimationLoop(e),e===null?St.stop():St.start()},ut.addEventListener(`sessionstart`,bt),ut.addEventListener(`sessionend`,xt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){R(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(te===!0)return;ne!==null&&ne.renderStart(e,t);let n=ut.enabled===!0&&ut.isPresenting===!0,r=ee!==null&&(N===null||n)&&ee.begin(M,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(ee===null||ee.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(t),t=ut.getCamera()),e.isScene===!0&&e.onBeforeRender(M,e,t,N),k=Ye.get(e,j.length),k.init(t),k.state.textureUnits=Be.getTextureUnits(),j.push(k),Ae.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?De.setFromArrayCamera(t):Ee.setFromProjectionMatrix(Ae,et,t.reversedDepth),ke=this.localClippingEnabled,Oe=Xe.init(this.clippingPlanes,ke),w=qe.get(e,A.length),w.init(),A.push(w),this.info.render.frame++,ut.enabled===!0&&ut.isPresenting===!0){let e=M.xr.getDepthSensingMesh();e!==null&&z(e,t,-1/0,M.sortObjects)}z(e,t,0,M.sortObjects),w.finish(),ne!==null&&ne.updateLights(k.state.lightsArray),M.sortObjects===!0&&w.sort(xe,Se),Pe=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,Pe&&Qe.addToRenderList(w,e),this.info.autoReset===!0&&this.info.reset(),Oe===!0&&Xe.beginShadows();let i=k.state.shadowsArray;if(Ze.render(i,e,t),Oe===!0&&Xe.endShadows(),(r&&ee.hasRenderPass())===!1){let n=w.opaque,r=w.transmissive;if(k.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)wt(n,r,e,i[t]);Pe&&Qe.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Ct(w,e,n,n.viewport)}}else r.length>0&&wt(n,r,e,t),Pe&&Qe.render(e),Ct(w,e,t)}N!==null&&ue===0&&(Be.updateMultisampleRenderTarget(N),Be.updateRenderTargetMipmap(N)),r&&ee.end(M),e.isScene===!0&&e.onAfterRender(M,e,t),at.resetDefaultState(),de=-1,fe=null,j.pop(),j.length>0?(k=j[j.length-1],Be.setTextureUnits(k.state.textureUnits),Oe===!0&&Xe.setGlobalState(M.clippingPlanes,k.state.camera)):k=null,A.pop(),w=A.length>0?A[A.length-1]:null,ne!==null&&ne.renderEnd()};function z(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)k.pushLight(e),e.castShadow&&k.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?De:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Me.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Ae);let i=We.update(e),a=e.material;a.visible&&w.push(e,i,a,n,Me.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?De:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=We.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Me.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Me.copy(e.boundingSphere.center)),Me.applyMatrix4(e.matrixWorld).applyMatrix4(Ae)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&w.push(e,i,c,n,Me.z,s,t)}}else a.visible&&w.push(e,i,a,n,Me.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)z(i[e],t,n,r)}function Ct(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;k.setupLightsView(n),Oe===!0&&Xe.setGlobalState(M.clippingPlanes,n),r&&F.viewport(pe.copy(r)),i.length>0&&Tt(i,t,n),a.length>0&&Tt(a,t,n),o.length>0&&Tt(o,t,n),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function wt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[r.id]===void 0){let e=Le.has(`EXT_color_buffer_half_float`)||Le.has(`EXT_color_buffer_float`);k.state.transmissionRenderTarget[r.id]=new Ut(1,1,{generateMipmaps:!0,type:e?T:v,minFilter:_,samples:Math.max(4,Re.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:At.workingColorSpace})}let a=k.state.transmissionRenderTarget[r.id],o=r.viewport||pe;a.setSize(o.z*M.transmissionResolutionScale,o.w*M.transmissionResolutionScale);let s=M.getRenderTarget(),c=M.getActiveCubeFace(),l=M.getActiveMipmapLevel();M.setRenderTarget(a),M.getClearColor(ge),_e=M.getClearAlpha(),_e<1&&M.setClearColor(0xffffff,.5),M.clear(),Pe&&Qe.render(n);let u=M.toneMapping;M.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),k.setupLightsView(r),Oe===!0&&Xe.setGlobalState(M.clippingPlanes,r),Tt(e,n,r),Be.updateMultisampleRenderTarget(a),Be.updateRenderTargetMipmap(a),Le.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,V(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Be.updateMultisampleRenderTarget(a),Be.updateRenderTargetMipmap(a))}M.setRenderTarget(s,c,l),M.setClearColor(ge,_e),d!==void 0&&(r.viewport=d),M.toneMapping=u}function Tt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&V(o,t,n,s,l,c)}}function V(e,t,n,r,i,a){ne!==null&&i.isNodeMaterial&&ne.setObject(e,i),e.onBeforeRender(M,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(M,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=2):M.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(M,t,n,r,i,a)}function Et(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Dt(e,t,n){t.isScene!==!0&&(t=Ne);let r=I.get(e),i=k.state.lights,a=k.state.shadowsArray,o=i.state.version,s=Ge.getParameters(e,i.state,a,t,n,k.state.lightProbeGridArray),c=Ge.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ve.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,mt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return jt(e,s),d}else s.uniforms=Ge.getUniforms(e),ne!==null&&e.isNodeMaterial&&ne.build(e,n,s),e.onBeforeCompile(s,M),d=Ge.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Xe.uniform),jt(e,s),r.needsLights=Pt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Et(k.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Ot(e,t,n,r,i){let a=I.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Dt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function kt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=kc.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function jt(e,t){let n=I.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Mt(e,t,n,r,i){t.isScene!==!0&&(t=Ne),Be.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?M.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:At.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ve.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=M.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=I.get(r),y=k.state.lights;if(Oe===!0&&(ke===!0||e!==fe)){let t=e===fe&&r.id===de;Xe.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Xe.numPlanes||v.numIntersection!==Xe.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Et(k.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let C=v.currentProgram;(b===!0||x===!0)&&(C=x===!0?Ot(r,t,i,s,h):Dt(r,t,i),ne&&r.isNodeMaterial&&ne.onUpdateProgram(r,C,v));let w=!1,T=!1,E=!1,D=C.getUniforms(),O=v.uniforms;if(F.useProgram(C.program)&&(w=!0,T=!0,E=!0),r.id!==de&&(de=r.id,T=!0),w||fe!==e){F.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),D.setValue(P,`projectionMatrix`,e.projectionMatrix),D.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=D.map.cameraPosition;t!==void 0&&t.setValue(P,je.setFromMatrixPosition(e.matrixWorld)),Re.logarithmicDepthBuffer&&D.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&D.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),fe!==e&&(fe=e,T=!0,E=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&D.setValue(P,`sunShadowMap`,y.state.sunShadowMap,Be),y.state.directionalShadowMap.length>0&&D.setValue(P,`directionalShadowMap`,y.state.directionalShadowMap,Be),y.state.spotShadowMap.length>0&&D.setValue(P,`spotShadowMap`,y.state.spotShadowMap,Be),y.state.pointShadowMap.length>0&&D.setValue(P,`pointShadowMap`,y.state.pointShadowMap,Be)),i.isSkinnedMesh){D.setOptional(P,i,`bindMatrix`),D.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),D.setValue(P,`boneTexture`,e.boneTexture,Be))}i.isBatchedMesh&&(D.setOptional(P,i,`batchingTexture`),D.setValue(P,`batchingTexture`,i._matricesTexture,Be),D.setOptional(P,i,`batchingIdTexture`),D.setValue(P,`batchingIdTexture`,i._indirectTexture,Be),D.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&D.setValue(P,`batchingColorTexture`,i._colorsTexture,Be));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&$e.update(i,n,C),(T||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,D.setValue(P,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=Kl()),T){if(D.setValue(P,`toneMappingExposure`,M.toneMappingExposure),v.needsLights&&Nt(O,E),a&&r.fog===!0&&Ke.refreshFogUniforms(O,a),Ke.refreshMaterialUniforms(O,r,be,ye,k.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=S,t=0;for(let n of k.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution}kc.upload(P,kt(v),O,Be)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(kc.upload(P,kt(v),O,Be),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&D.setValue(P,`center`,i.center),D.setValue(P,`modelViewMatrix`,i.modelViewMatrix),D.setValue(P,`normalMatrix`,i.normalMatrix),D.setValue(P,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];st.update(n,C),st.bind(n,C)}}return C}function Nt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Pt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return le},this.getActiveMipmapLevel=function(){return ue},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=I.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),I.get(e.texture).__webglTexture=t,I.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=I.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,le=t,ue=n;let r=null,i=!1,a=!1;if(e){let o=I.get(e);if(o.__useDefaultFramebuffer!==void 0){F.bindFramebuffer(P.FRAMEBUFFER,o.__webglFramebuffer),pe.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest,F.viewport(pe),F.scissor(me),F.setScissorTest(he),de=-1;return}if(o.__webglFramebuffer===void 0)Be.setupRenderTarget(e);else if(o.__hasExternalTextures)Be.rebindTextures(e,I.get(e.texture).__webglTexture,I.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&I.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Be.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=I.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Be.useMultisampledRTT(e)===!1?I.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,pe.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest}else pe.copy(Ce).multiplyScalar(be).floor(),me.copy(we).multiplyScalar(be).floor(),he=Te;if(n!==0&&(r=re),F.bindFramebuffer(P.FRAMEBUFFER,r)&&F.drawBuffers(e,r),F.viewport(pe),F.scissor(me),F.setScissorTest(he),i){let r=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=I.get(e.textures[t]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}de=-1};function Ft(e){let t=I.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Re.textureFormatReadable(e.format),t.__typeReadable=Re.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){F.bindFramebuffer(P.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let u=Ft(o);if(u.__formatReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&P.readPixels(t,n,r,i,rt.convert(c),rt.convert(l),a)}finally{let e=N===null?null:I.get(N).__webglFramebuffer;F.bindFramebuffer(P.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){F.bindFramebuffer(P.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let d=Ft(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,f),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),P.readPixels(t,n,r,i,rt.convert(l),rt.convert(u),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null);let p=N===null?null:I.get(N).__webglFramebuffer;F.bindFramebuffer(P.FRAMEBUFFER,p);let m=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await lt(P,m,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,f),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(f),P.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Be.setTexture2D(e,0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),F.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=rt.convert(t.format),_=rt.convert(t.type),v;t.isData3DTexture?(Be.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Be.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(Be.setTexture2D(t,0),v=P.TEXTURE_2D),F.activeTexture(P.TEXTURE0),F.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),F.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),F.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=F.getParameter(P.UNPACK_ROW_LENGTH),b=F.getParameter(P.UNPACK_IMAGE_HEIGHT),x=F.getParameter(P.UNPACK_SKIP_PIXELS),S=F.getParameter(P.UNPACK_SKIP_ROWS),C=F.getParameter(P.UNPACK_SKIP_IMAGES);F.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),F.pixelStorei(P.UNPACK_SKIP_PIXELS,l),F.pixelStorei(P.UNPACK_SKIP_ROWS,u),F.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=I.get(e),r=I.get(t),h=I.get(n.__renderTarget),g=I.get(r.__renderTarget);F.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.DEPTH_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||I.has(e)){let n=I.get(e),r=I.get(t);F.bindFramebuffer(P.READ_FRAMEBUFFER,ae),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,ce);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.COLOR_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);F.pixelStorei(P.UNPACK_ROW_LENGTH,y),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),F.pixelStorei(P.UNPACK_SKIP_PIXELS,x),F.pixelStorei(P.UNPACK_SKIP_ROWS,S),F.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&P.generateMipmap(v),F.unbindTexture()},this.initRenderTarget=function(e){I.get(e).__webglFramebuffer===void 0&&Be.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Be.setTextureCube(e,0):e.isData3DTexture?Be.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Be.setTexture2DArray(e,0):Be.setTexture2D(e,0),F.unbindTexture()},this.resetState=function(){le=0,ue=0,N=null,F.reset(),at.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return et}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=At._getDrawingBufferColorSpace(e),t.unpackColorSpace=At._getUnpackColorSpace()}},Jl=class{constructor(e){this.dom=e,this.keys=new Set,this.pressed=new Set,this.mouse={left:!1,right:!1,middle:!1},this.mousePressed={left:!1,right:!1,middle:!1},this.mouseDX=0,this.mouseDY=0,this.wheel=0,this.pointerLocked=!1,this.enabled=!0,this.canvasFocused=!1,this._ignoreFirstClick=!0,this._bind()}_bind(){window.addEventListener(`keydown`,e=>{let t=(e.target?.tagName||``).toLowerCase();t!==`input`&&t!==`textarea`&&t!==`select`&&([`Tab`,`Space`,`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,`ControlLeft`,`ControlRight`,`ShiftLeft`,`ShiftRight`].includes(e.code)&&e.preventDefault(),this.enabled&&(this.keys.has(e.code)||this.pressed.add(e.code),this.keys.add(e.code)))}),window.addEventListener(`keyup`,e=>{this.keys.delete(e.code)}),window.addEventListener(`blur`,()=>{this.keys.clear(),this.mouse.left=this.mouse.right=this.mouse.middle=!1}),this.dom.addEventListener(`mousedown`,e=>{if(!this.enabled)return;this.canvasFocused=!0;let t=e.button===0?`left`:e.button===1?`middle`:e.button===2?`right`:null;t&&(t===`left`&&!this.pointerLocked&&this._ignoreFirstClick?(this._ignoreFirstClick=!1,this.requestPointerLock()):(this.mouse[t]||(this.mousePressed[t]=!0),this.mouse[t]=!0))}),window.addEventListener(`mouseup`,e=>{let t=e.button===0?`left`:e.button===1?`middle`:e.button===2?`right`:null;t&&(this.mouse[t]=!1)}),this.dom.addEventListener(`contextmenu`,e=>e.preventDefault()),window.addEventListener(`mousemove`,e=>{this.enabled&&(this.pointerLocked||this.mouse.middle||this.mouse.right&&!this.mouse.left)&&(this.mouseDX+=e.movementX||0,this.mouseDY+=e.movementY||0)}),this.dom.addEventListener(`wheel`,e=>{this.enabled&&(this.wheel+=Math.sign(e.deltaY),e.preventDefault())},{passive:!1}),document.addEventListener(`pointerlockchange`,()=>{this.pointerLocked=document.pointerLockElement===this.dom}),document.addEventListener(`pointerlockerror`,()=>{this.pointerLocked=!1,this._ignoreFirstClick=!1}),this.dom.addEventListener(`click`,()=>{this.canvasFocused=!0,this.pointerLocked||this.requestPointerLock()})}requestPointerLock(){if(this.dom?.requestPointerLock)try{let e=this.dom.requestPointerLock();e&&typeof e.catch==`function`&&e.catch(()=>{})}catch{}}exitPointerLock(){if(document.pointerLockElement)try{document.exitPointerLock()}catch{}this.pointerLocked=!1,this._ignoreFirstClick=!1}isDown(e){return this.enabled&&this.keys.has(e)}isAnyDown(...e){return e.some(e=>this.isDown(e))}wasPressed(e){return this.enabled&&this.pressed.has(e)}consume(e){return this.pressed.has(e)?(this.pressed.delete(e),!0):!1}consumeMouse(e){return this.mousePressed[e]?(this.mousePressed[e]=!1,!0):!1}endFrame(){this.pressed.clear(),this.mousePressed.left=this.mousePressed.right=this.mousePressed.middle=!1,this.mouseDX=0,this.mouseDY=0,this.wheel=0}clearAll(){this.keys.clear(),this.pressed.clear(),this.mouse.left=this.mouse.right=this.mouse.middle=!1,this.mousePressed.left=this.mousePressed.right=this.mousePressed.middle=!1,this.mouseDX=this.mouseDY=0,this.wheel=0}setEnabled(e){this.enabled=e,e||this.clearAll()}},Yl=(e,t,n)=>Math.max(t,Math.min(n,e)),Xl=(e,t,n)=>e+(t-e)*n,Zl=(e,t,n)=>{let r=Yl((n-e)/(t-e),0,1);return r*r*(3-2*r)},Ql=(e,t,n,r)=>Xl(e,t,1-Math.exp(-n*r)),$l=(e,t,n)=>{let r=(t-e+Math.PI)%(Math.PI*2)-Math.PI;return r<-Math.PI&&(r+=Math.PI*2),e+r*n};function eu(e){let t=e>>>0;return function(){t|=0,t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function tu(e,t){let n=Math.sin(e*127.1+t*311.7)*43758.5453123;return n-Math.floor(n)}function nu(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a),c=tu(n,r),l=tu(n+1,r),u=tu(n,r+1),d=tu(n+1,r+1);return Xl(Xl(c,l,o),Xl(u,d,o),s)}function ru(e,t,n=4,r=2.02,i=.5){let a=0,o=.5,s=1;for(let c=0;c<n;c++)a+=o*nu(e*s,t*s),s*=r,o*=i;return a}function iu(e){let t=(e%24+24)%24,n=Math.floor(t),r=Math.floor((t-n)*60);return`${String(n).padStart(2,`0`)}:${String(r).padStart(2,`0`)}`}function au(e){return e>=1e3?`${(e/1e3).toFixed(1)} km`:`${Math.round(e)} m`}function ou(e,t){let n=document.createElement(`canvas`);return n.width=e,n.height=t,n}function su(e){return e<.5?2*e*e:1-(-2*e+2)**2/2}var cu=e=>440*2**((e-69)/12),lu=class{constructor(){this.ctx=null,this.master=null,this.musicGain=null,this.sfxGain=null,this.ambientGain=null,this.noiseBuffer=null,this.state=`explore`,this.step=0,this.timer=0,this.padTimer=0,this.muted=!1,this.settings={master:.7,music:.55,sfx:.8},this.chordIndex=0,this.enabled=!1,this._ambientStarted=!1,this._birdTimer=6,this._thunderTimer=10}async init(){if(this.ctx){this.ctx.state===`suspended`&&await this.ctx.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(e&&(this.ctx=new e,this.master=this.ctx.createGain(),this.master.gain.value=this.muted?0:this.settings.master,this.master.connect(this.ctx.destination),this.musicGain=this.ctx.createGain(),this.musicGain.gain.value=this.settings.music,this.musicGain.connect(this.master),this.sfxGain=this.ctx.createGain(),this.sfxGain.gain.value=this.settings.sfx,this.sfxGain.connect(this.master),this.ambientGain=this.ctx.createGain(),this.ambientGain.gain.value=.28,this.ambientGain.connect(this.master),this.noiseBuffer=this._makeNoise(2.5),this._startAmbient(),this.enabled=!0,this.ctx.state===`suspended`))try{await this.ctx.resume()}catch{}}_makeNoise(e){let t=Math.floor(this.ctx.sampleRate*e),n=this.ctx.createBuffer(1,t,this.ctx.sampleRate),r=n.getChannelData(0),i=0;for(let e=0;e<t;e++){let t=Math.random()*2-1;i=i*.72+t*.28,r[e]=i}return n}_startAmbient(){if(this._ambientStarted)return;this._ambientStarted=!0;let e=this.ctx.createBufferSource();e.buffer=this.noiseBuffer,e.loop=!0;let t=this.ctx.createBiquadFilter();t.type=`lowpass`,t.frequency.value=620,t.Q.value=.3;let n=this.ctx.createGain();n.gain.value=.16,e.connect(t).connect(n).connect(this.ambientGain),e.start();let r=this.ctx.createBufferSource();r.buffer=this.noiseBuffer,r.loop=!0,r.playbackRate.value=.43;let i=this.ctx.createBiquadFilter();i.type=`bandpass`,i.frequency.value=180,i.Q.value=.5;let a=this.ctx.createGain();a.gain.value=.09,r.connect(i).connect(a).connect(this.ambientGain),r.start()}setSettings(e){this.settings={...this.settings,...e},this.master&&this.master.gain.setTargetAtTime(this.muted?0:this.settings.master,this.ctx.currentTime,.05),this.musicGain&&this.musicGain.gain.setTargetAtTime(this.settings.music,this.ctx.currentTime,.05),this.sfxGain&&this.sfxGain.gain.setTargetAtTime(this.settings.sfx,this.ctx.currentTime,.05)}toggleMute(){return this.muted=!this.muted,this.master&&this.master.gain.setTargetAtTime(this.muted?0:this.settings.master,this.ctx.currentTime,.03),this.muted}_tone(e,t,n=`sine`,r=.08,i=0,a=this.sfxGain,o=0){if(!this.ctx||!a)return;let s=this.ctx.currentTime+i,c=this.ctx.createOscillator(),l=this.ctx.createGain();c.type=n,c.frequency.setValueAtTime(e,s),c.detune.setValueAtTime(o,s),l.gain.setValueAtTime(1e-4,s),l.gain.exponentialRampToValueAtTime(Math.max(2e-4,r),s+.012),l.gain.exponentialRampToValueAtTime(1e-4,s+t),c.connect(l).connect(a),c.start(s),c.stop(s+t+.03)}_piano(e,t=.1,n=0,r=2.2,i=this.musicGain){if(!this.ctx)return;let a=this.ctx.currentTime+n,o=cu(e),s=this.ctx.createGain();s.gain.setValueAtTime(1e-4,a),s.gain.exponentialRampToValueAtTime(t,a+.015),s.gain.exponentialRampToValueAtTime(1e-4,a+r);let c=this.ctx.createBiquadFilter();c.type=`lowpass`,c.frequency.setValueAtTime(4200,a),c.frequency.exponentialRampToValueAtTime(900,a+r);for(let[e,t,n]of[[`triangle`,1,.7],[`sine`,2,.25]]){let i=this.ctx.createOscillator();i.type=e,i.frequency.value=o*t;let s=this.ctx.createGain();s.gain.value=n,i.connect(s).connect(c),i.start(a),i.stop(a+r+.05)}c.connect(s).connect(i)}_pad(e,t=.03,n=7){if(!this.ctx)return;let r=this.ctx.currentTime,i=this.ctx.createBiquadFilter();i.type=`lowpass`,i.frequency.value=900;let a=this.ctx.createGain();a.gain.setValueAtTime(1e-4,r),a.gain.linearRampToValueAtTime(t,r+1.5),a.gain.linearRampToValueAtTime(1e-4,r+n),i.connect(a).connect(this.musicGain);for(let t of e)for(let e of[-5,5]){let a=this.ctx.createOscillator();a.type=`sawtooth`,a.frequency.value=cu(t),a.detune.value=e;let o=this.ctx.createGain();o.gain.value=.16,a.connect(o).connect(i),a.start(r),a.stop(r+n+.1)}}_noiseBurst(e=.3,t=.1,n=900,r=`lowpass`,i=0){if(!this.ctx)return;let a=this.ctx.currentTime+i,o=this.ctx.createBufferSource();o.buffer=this.noiseBuffer,o.playbackRate.value=1;let s=this.ctx.createBiquadFilter();s.type=r,s.frequency.setValueAtTime(n,a),s.frequency.exponentialRampToValueAtTime(Math.max(80,n*.22),a+e);let c=this.ctx.createGain();c.gain.setValueAtTime(1e-4,a),c.gain.exponentialRampToValueAtTime(t,a+.01),c.gain.exponentialRampToValueAtTime(1e-4,a+e),o.connect(s).connect(c).connect(this.sfxGain),o.start(a),o.stop(a+e+.03)}setMusicState(e){e!==this.state&&(this.state=e,this.timer=0,this.step=0,this.padTimer=0,this.chordIndex=0)}update(e){if(!this.ctx||!this.enabled)return;this.timer+=e,this.padTimer+=e,this._birdTimer-=e;let t=this.state,n=t===`boss`?.36:t===`combat`?.5:t===`title`?2.4:1.9;if(this.timer>=n){if(this.timer%=n,this.step++,t===`title`){let e=[[57,64,69,71],[55,62,67,71],[52,59,64,67],[53,60,65,69]];if(this.step%2==1){let t=e[this.chordIndex%e.length];this._pad(t,.022,6.5),this._piano(t[2]+12,.055,.6,3.8),this.chordIndex++}else this._piano(69+this.step*5%12,.045,.2,3.2)}else if(t===`explore`){let e=[60,62,64,67,69,71,74,76,79];if(this.step%4==0){let e=[[48,55,60,64],[45,52,57,60],[50,57,62,65],[43,50,55,59]];this._pad(e[this.chordIndex%e.length],.018,8),this.chordIndex++}this.step%2==1&&this._piano(e[(this.step*3+this.chordIndex)%e.length]+12,.042,.3,2.8)}else if(t===`dungeon`){let e=[[45,52,57,60],[43,50,55,58],[41,48,53,57],[43,50,55,60]];this.step%3==0&&(this._pad(e[this.chordIndex%e.length],.018,7),this.chordIndex++),this.step%2==0&&this._piano(57+[0,7,3,10][this.step%4],.03,.2,3.6)}else if(t===`combat`||t===`boss`){let e=t===`boss`?41:45,n=t===`boss`?[0,0,3,0,5,3,7,5]:[0,3,5,3],r=n[this.step%n.length];this._noiseBurst(.09,t===`boss`?.055:.038,130,`lowpass`),this._tone(cu(e+r),.18,`triangle`,t===`boss`?.055:.035,0,this.musicGain),this.step%4==0&&this._noiseBurst(.16,.035,2600,`highpass`),t===`boss`&&this.step%2==0&&this._piano(e+24+r,.035,0,1.4)}}if(t!==`combat`&&t!==`boss`&&this._birdTimer<=0){this._birdTimer=8+Math.random()*12;let e=2100+Math.random()*900;this._tone(e,.1,`sine`,.012,0,this.ambientGain),this._tone(e*1.2,.12,`sine`,.009,.12,this.ambientGain)}}ui(e=!1){this.ctx&&(this._tone(e?620:440,.08,`sine`,.035),this._tone(e?930:330,.06,`triangle`,.02,.03))}pickup(e=!0){if(!this.ctx)return;let t=e?880:320;this._tone(t,.1,`sine`,.05),this._tone(t*1.25,.16,`sine`,.035,.07),this._tone(t*1.5,.2,`triangle`,.025,.13)}footstep(e=`grass`){if(!this.ctx)return;let t=e===`stone`?400:e===`water`?700:250;this._noiseBurst(.08,.024,t,`lowpass`)}attack(e=`sword`){this.ctx&&(this._noiseBurst(.15,.065,e===`axe`?550:1600,`bandpass`),this._tone(e===`axe`?120:300,.12,`triangle`,.03))}hit(e=!1){this.ctx&&(this._noiseBurst(.1,.1,e?2300:1200,`bandpass`),this._tone(e?780:300,.08,`square`,.035))}hurt(){this.ctx&&(this._noiseBurst(.18,.1,600,`lowpass`),this._tone(160,.25,`sawtooth`,.05),this._tone(110,.35,`sine`,.06,.03))}block(){this.ctx&&(this._noiseBurst(.12,.09,2400,`bandpass`),this._tone(680,.16,`triangle`,.05),this._tone(880,.25,`sine`,.025,.03))}parry(){this.ctx&&([660,990,1320].forEach((e,t)=>this._tone(e,.5,`sine`,.06,t*.035)),this._noiseBurst(.4,.05,3200,`highpass`))}bow(){this.ctx&&(this._noiseBurst(.16,.045,1700,`bandpass`),this._tone(520,.08,`triangle`,.025))}explosion(){if(this.ctx){this._noiseBurst(.8,.2,700,`lowpass`),this._tone(52,.7,`sine`,.14),this._tone(85,.45,`triangle`,.08);for(let e=0;e<4;e++)this._noiseBurst(.2,.03,1600+e*700,`bandpass`,e*.06)}}magic(e=`rune`){if(!this.ctx)return;let t=e===`cryo`?900:e===`stasis`?240:e===`magnesis`?330:620;this._tone(t,.45,`sine`,.05),this._tone(t*1.5,.6,`triangle`,.025,.05),this._noiseBurst(.4,.025,2600,`bandpass`)}shrineStart(){this.ctx&&([392,494,587,784].forEach((e,t)=>this._tone(e,1.2,`sine`,.04,t*.12)),this._pad([57,64,69],.018,5))}shrineComplete(){this.ctx&&([523,659,784,1046,1318].forEach((e,t)=>this._tone(e,1.4,`sine`,.055,t*.1)),this._tone(261,2.2,`sine`,.035,.1))}heal(){this.ctx&&(this._tone(420,.35,`sine`,.045),this._tone(630,.5,`sine`,.035,.08),this._tone(840,.6,`triangle`,.02,.16))}cook(){this.ctx&&(this._noiseBurst(.5,.035,900,`bandpass`),[392,523,659].forEach((e,t)=>this._tone(e,.5,`sine`,.03,.2+t*.06)))}levelUp(){this.ctx&&([523,659,784,1046].forEach((e,t)=>this._tone(e,.7,`triangle`,.05,t*.09)),this._tone(131,1.3,`sine`,.05))}memory(){this.ctx&&([220,277,330,440,554].forEach((e,t)=>this._piano(Math.round(12*Math.log2(e/440)+69),.055,t*.22,4,this.sfxGain)),this._noiseBurst(2.2,.02,1300,`bandpass`))}thunder(){this.ctx&&(this._noiseBurst(1.5,.18,480,`lowpass`),this._tone(40,1.2,`sine`,.1))}splash(){this.ctx&&(this._noiseBurst(.3,.06,1400,`bandpass`),this._tone(280,.25,`sine`,.025))}horse(){this.ctx&&(this._tone(220,.12,`sawtooth`,.02),this._tone(180,.16,`sawtooth`,.018,.12))}death(){this.ctx&&([220,196,174,130].forEach((e,t)=>this._tone(e,1.2,`sine`,.06,t*.22)),this._noiseBurst(1.5,.06,380,`lowpass`))}victory(){this.ctx&&([262,330,392,523,659,784,1046].forEach((e,t)=>this._tone(e,1.8,`sine`,.055,t*.18)),this._pad([48,55,60,64,67],.03,8))}setAmbientIntensity(e){this.ambientGain&&this.ambientGain.gain.setTargetAtTime(Yl(e,0,1)*.4,this.ctx.currentTime,.2)}},q={size:900,half:450,waterLevel:0,start:{x:0,z:238},castle:{x:0,z:-92},dayLength:600},uu={meadow:{id:`meadow`,name:`南风草原`,short:`草原`,center:{x:0,z:160},radius:130,color:8829023,color2:6130755,rock:9344120,sky:0x9fd5d2,tree:`broadleaf`,temp:18,tempLabel:`宜人`,desc:`风吹过齐膝的草海，旧日的道路仍指向王都。`,enemy:`scavenger`,resource:`apple`},forest:{id:`forest`,name:`低语森林`,short:`森林`,center:{x:-250,z:-20},radius:135,color:5080144,color2:3235388,rock:6911075,sky:7973275,tree:`broadleaf`,temp:15,tempLabel:`清凉`,desc:`巨木在风中低语，林间藏着一座呼吸着的遗迹。`,enemy:`archer`,resource:`mushroom`},wetland:{id:`wetland`,name:`镜沼湿地`,short:`湿地`,center:{x:-265,z:245},radius:125,color:7312481,color2:4157019,rock:7107948,sky:9418926,tree:`willow`,temp:14,tempLabel:`潮湿`,desc:`浅水倒映着破碎的天空，木筏划过沉睡的祭坛。`,enemy:`wisp`,resource:`fish`},coast:{id:`coast`,name:`潮声海岸`,short:`海岸`,center:{x:282,z:232},radius:120,color:0xcbbd8c,color2:0x9bb088,rock:9080959,sky:9161681,tree:`palm`,temp:22,tempLabel:`海风`,desc:`盐雾扑打礁石，远处的潮汐塔仍亮着古老的光。`,enemy:`archer`,resource:`fish`},desert:{id:`desert`,name:`赤沙荒漠`,short:`荒漠`,center:{x:20,z:360},radius:125,color:0xc9a85f,color2:0xa88546,rock:0x9b805b,sky:0xe0c590,tree:`palm`,temp:38,tempLabel:`炎热`,desc:`风蚀岩柱指向干涸的河床，正午的沙粒灼热刺眼。`,enemy:`brute`,resource:`pepper`},canyon:{id:`canyon`,name:`裂谷高地`,short:`裂谷`,center:{x:305,z:25},radius:125,color:0xb2734d,color2:8276793,rock:9330502,sky:0xd7b088,tree:`dead`,temp:30,tempLabel:`干热`,desc:`赤色断崖切开大地，金属的回声在裂隙间碰撞。`,enemy:`brute`,resource:`ore`},snow:{id:`snow`,name:`霜冠雪原`,short:`雪原`,center:{x:0,z:-330},radius:135,color:0xd7e5e4,color2:0xa8c5c8,rock:8097685,sky:0xc8dce2,tree:`pine`,temp:-18,tempLabel:`严寒`,desc:`风雪抹去了足迹，唯有蓝白色的塔尖刺破白昼。`,enemy:`ice_wisp`,resource:`warmMushroom`},lava:{id:`lava`,name:`灼岩山地`,short:`熔岩`,center:{x:275,z:-250},radius:120,color:5720387,color2:3484714,rock:5061944,sky:0xc1765a,tree:`dead`,temp:50,tempLabel:`灼热`,desc:`火山灰遮蔽太阳，地底传来有节奏的金属心跳。`,enemy:`fire_wisp`,resource:`ore`}},du=[`meadow`,`forest`,`wetland`,`coast`,`desert`,`canyon`,`snow`,`lava`],fu=[{id:`tower-meadow`,name:`晨风塔`,region:`meadow`,x:94,z:252,h:34,order:1},{id:`tower-forest`,name:`古木塔`,region:`forest`,x:-238,z:25,h:38,order:2},{id:`tower-wetland`,name:`雾沼塔`,region:`wetland`,x:-276,z:210,h:35,order:3},{id:`tower-coast`,name:`潮汐塔`,region:`coast`,x:300,z:250,h:36,order:4},{id:`tower-desert`,name:`沙丘塔`,region:`desert`,x:48,z:350,h:37,order:5},{id:`tower-canyon`,name:`裂谷塔`,region:`canyon`,x:318,z:8,h:40,order:6},{id:`tower-snow`,name:`霜脊塔`,region:`snow`,x:22,z:-296,h:42,order:7},{id:`tower-lava`,name:`熔火塔`,region:`lava`,x:250,z:-220,h:39,order:8}],pu=[{id:`ruin-roots`,name:`根脉遗迹`,region:`forest`,x:-298,z:-52,type:`roots`,color:6674339,title:`被巨木吞没的守望之厅`,boss:`根脉守卫 · 厄尔`,bossType:`roots`,guardian:`根脉庇护`,guardianDesc:`最大生命 +1，古木替你承受伤痛。`,intro:`盘根缠绕着仍在运转的古代终端。让三道能量重新流回中央。`},{id:`ruin-magnet`,name:`裂谷遗迹`,region:`canyon`,x:296,z:56,type:`magnet`,color:0xe6a15d,title:`悬在裂谷上的磁力之厅`,boss:`裂谷守卫 · 泰罗`,bossType:`magnet`,guardian:`裂谷之力`,guardianDesc:`攻击力提升，磁力抓取范围扩大。`,intro:`失重的金属块悬浮在断裂的厅堂里。将能量导回中央。`},{id:`ruin-cryo`,name:`霜冠遗迹`,region:`snow`,x:-22,z:-338,type:`cryo`,color:0x9be7ff,title:`冻结在冰川下的守望之厅`,boss:`霜冠守卫 · 卡伊`,bossType:`cryo`,guardian:`霜冠之息`,guardianDesc:`获得严寒抗性，游泳耐力消耗降低。`,intro:`古代水渠冻结成镜。让三道霜蓝能量重新汇入核心。`},{id:`ruin-stasis`,name:`炉心遗迹`,region:`lava`,x:286,z:-246,type:`stasis`,color:0xff9a5c,title:`沉入熔岩的炉心之厅`,boss:`炉心守卫 · 沃尔`,bossType:`stasis`,guardian:`炉心余温`,guardianDesc:`获得高温抗性，停滞持续时间延长。`,intro:`巨大的齿轮在停滞力场里呻吟。让炉心的能量重新定向。`}],mu=[{id:`village-meadow`,name:`南风村`,region:`meadow`,x:64,z:184,size:1,subtitle:`草原上的旅人驿站`,npc:`莉亚`,questId:`q-apples`,shopName:`苔叶杂货`,stableName:`南风马厩`},{id:`village-forest`,name:`苔径村`,region:`forest`,x:-224,z:68,size:.9,subtitle:`林间猎人的落脚处`,npc:`守林人 洛恩`,questId:`q-scavengers`,shopName:`松果铺`,stableName:`苔径马厩`},{id:`village-coast`,name:`潮汐镇`,region:`coast`,x:280,z:230,size:.95,subtitle:`靠海而生的旧渔村`,npc:`渔夫 阿澈`,questId:`q-fish`,shopName:`潮声集市`,stableName:`潮汐马厩`},{id:`village-desert`,name:`沙铃驿`,region:`desert`,x:4,z:322,size:.85,subtitle:`风沙中的商队驿站`,npc:`旅商 弥拉`,questId:`q-ore`,shopName:`沙铃货栈`,stableName:`沙丘马厩`},{id:`village-snow`,name:`霜灯哨站`,region:`snow`,x:40,z:-264,size:.8,subtitle:`雪线尽头的守夜人小屋`,npc:`医师 诺娅`,questId:`q-mushrooms`,shopName:`霜灯补给`,stableName:`雪原马厩`}],hu=[{id:`camp-meadow-a`,name:`草原掠夺者营地`,region:`meadow`,x:128,z:156,count:3},{id:`camp-meadow-b`,name:`旧桥伏击点`,region:`meadow`,x:146,z:282,count:3},{id:`camp-forest-a`,name:`林间营地`,region:`forest`,x:-176,z:-8,count:4},{id:`camp-forest-b`,name:`腐木哨站`,region:`forest`,x:-306,z:98,count:4},{id:`camp-wetland`,name:`浅滩掠夺者营地`,region:`wetland`,x:-206,z:278,count:4},{id:`camp-coast`,name:`礁石瞭望营`,region:`coast`,x:318,z:192,count:3},{id:`camp-desert-a`,name:`赤沙劫掠营`,region:`desert`,x:-76,z:362,count:4},{id:`camp-desert-b`,name:`风蚀岩营地`,region:`desert`,x:114,z:334,count:4},{id:`camp-canyon-a`,name:`裂谷哨塔`,region:`canyon`,x:226,z:94,count:4},{id:`camp-canyon-b`,name:`断桥营地`,region:`canyon`,x:338,z:-38,count:5},{id:`camp-snow`,name:`雪原猎手营地`,region:`snow`,x:-82,z:-286,count:4},{id:`camp-lava`,name:`灰烬熔炉营`,region:`lava`,x:202,z:-286,count:5}],gu=[{id:`mem-1`,name:`第一段回忆 · 登基之日`,x:18,z:202,region:`meadow`,text:`钟声穿过尚未枯萎的草原。你站在人群最后，看见王冠被举向天空。那一天，没有人知道地底的东西也在醒来。`},{id:`mem-2`,name:`第二段回忆 · 守望誓言`,x:-208,z:-44,region:`forest`,text:`“无论王座是否记得我们，我们都要记得这片土地。”你的手按在石板上，绿光沿着誓言刻下的纹路流淌。`},{id:`mem-3`,name:`第三段回忆 · 潮汐撤离`,x:300,z:235,region:`coast`,text:`最后一艘船离岸时，海面升起了不合季节的雾。你答应过会回来。那是你第一次对幸存者说谎。`},{id:`mem-4`,name:`第四段回忆 · 裂谷之战`,x:268,z:114,region:`canyon`,text:`金属与雷暴一同坠落。裂谷守卫在最后一刻将核心交给你，说：“不要相信王都里的光。”`},{id:`mem-5`,name:`第五段回忆 · 沙中的名字`,x:-42,z:342,region:`desert`,text:`沙暴掩埋了整支商队。你在残破的旗子上写下逝者的名字，直到手指流血。石碑记住了他们。`},{id:`mem-6`,name:`第六段回忆 · 霜下的沉睡`,x:-72,z:-326,region:`snow`,text:`你主动走进冰层，把记忆拆成八片藏进荒野。灾厄会寻找完整的你，所以你必须先忘记自己。`},{id:`mem-7`,name:`第七段回忆 · 炉心的选择`,x:300,z:-250,region:`lava`,text:`封印只够一百年。你把石板留在祭坛上，回头看了一眼王都的尖塔。你从未打算被后人称为英雄。`},{id:`mem-8`,name:`第八段回忆 · 第一百次日出`,x:-28,z:242,region:`meadow`,text:`“如果有一天你醒来，不必急着记起我。先去看看这片土地还剩下什么。”她的声音像风一样掠过草叶。`}],_u={attune:{name:`共鸣试炼`,verb:`与符文共鸣`,desc:`依次唤醒三枚悬浮符文。`},combat:{name:`战斗试炼`,verb:`击退影蚀`,desc:`击败被灾厄吸引而来的影蚀。`},magnesis:{name:`磁力试炼`,verb:`移动金属`,desc:`用磁力将古代金属块放上压力板。`},stasis:{name:`停滞试炼`,verb:`锁定齿轮`,desc:`用停滞冻结旋转的齿轮，再击中它。`},cryo:{name:`冰柱试炼`,verb:`升起冰柱`,desc:`在冰蓝色水面上生成冰柱，激活符文。`},observe:{name:`观察试炼`,verb:`点亮石碑`,desc:`在附近找到并击亮三块隐蔽的符文石。`}},vu={apple:{id:`apple`,name:`苹果`,tags:[`fruit`,`sweet`],color:0xef6a4d,desc:`草原上随处可见的红果。清甜多汁。`,heal:1},mushroom:{id:`mushroom`,name:`森之菇`,tags:[`mushroom`,`umami`],color:0xd6a46e,desc:`带着木香的伞菌，适合炖煮。`,heal:1},meat:{id:`meat`,name:`兽肉`,tags:[`meat`,`rich`],color:0xc86f60,desc:`新鲜猎物肉，烤过后能补充体力。`,heal:1},fish:{id:`fish`,name:`河鱼`,tags:[`fish`,`umami`],color:8964303,desc:`银鳞河鱼，鱼肉细嫩。`,heal:1},pepper:{id:`pepper`,name:`火焰椒`,tags:[`pepper`,`spice`],color:0xe45c38,desc:`入口灼热，能在寒夜中保持体温。`,heal:0},herb:{id:`herb`,name:`耐力草`,tags:[`herb`,`green`],color:8443774,desc:`嚼碎后让呼吸变得平稳。`,heal:0},insect:{id:`insect`,name:`铠甲虫`,tags:[`insect`,`protein`],color:9149271,desc:`外壳坚硬，蛋白质丰富。`,heal:0},warmMushroom:{id:`warmMushroom`,name:`暖菇`,tags:[`mushroom`,`spice`,`warm`],color:0xe8b06e,desc:`雪原洞穴中的温热菌类。`,heal:1},chillBerry:{id:`chillBerry`,name:`霜莓`,tags:[`fruit`,`cool`],color:8898543,desc:`入口清凉，能抵御酷热。`,heal:1},ore:{id:`ore`,name:`岩铁矿石`,tags:[`mineral`],color:0x9da6a2,desc:`可以出售的矿石，也能用来强化装备。`,heal:0},wood:{id:`wood`,name:`干柴`,tags:[`wood`],color:0xa77d4e,desc:`生火和制作都需要它。`,heal:0},rupee:{id:`rupee`,name:`卢比`,tags:[`currency`],color:6019489,desc:`古王国通行的结晶货币。`,heal:0},horn:{id:`horn`,name:`掠夺者之角`,tags:[`monster`],color:0x9e775c,desc:`从敌人身上取下的角，可用于交易。`,heal:0},guardianCore:{id:`guardianCore`,name:`守护者核心`,tags:[`ancient`],color:7399378,desc:`古代守护者留下的能量核心。`,heal:0}},yu={traveler_sword:{id:`traveler_sword`,name:`旅人短剑`,type:`sword`,damage:15,range:2.55,arc:1.7,dur:42,speed:.42,color:0xbfc7c0,desc:`百年前留下的旧剑，握柄仍缠着褪色的布。`},woodcutter_axe:{id:`woodcutter_axe`,name:`樵夫重斧`,type:`axe`,damage:32,range:2.9,arc:2.2,dur:28,speed:.72,color:0x9c8a70,desc:`沉重而可靠，适合破开木箱与骨甲。`},soldier_spear:{id:`soldier_spear`,name:`卫兵长枪`,type:`spear`,damage:22,range:3.9,arc:.7,dur:32,speed:.55,color:0xc9c0a5,desc:`王都卫队的制式长枪，枪尖依旧锋利。`},ancient_blade:{id:`ancient_blade`,name:`古文明长剑`,type:`sword`,damage:28,range:2.9,arc:1.9,dur:55,speed:.36,color:7924439,desc:`刃口的蓝绿纹路会随着攻击亮起。`},knight_sword:{id:`knight_sword`,name:`骑士银剑`,type:`sword`,damage:24,range:2.7,arc:1.8,dur:48,speed:.4,color:0xd9ded7,desc:`沙铃驿商队从旧战场收来的银剑。`},boko_club:{id:`boko_club`,name:`掠夺者木棒`,type:`axe`,damage:11,range:2.35,arc:2,dur:16,speed:.58,color:0x9a7d58,desc:`粗糙但趁手。耐久很低。`}},bu={hunter_bow:{id:`hunter_bow`,name:`猎弓`,damage:14,chargeDamage:26,dur:36,desc:`轻便的旅行猎弓。`},ancient_bow:{id:`ancient_bow`,name:`古代弓`,damage:22,chargeDamage:40,dur:48,desc:`弓臂内嵌着共鸣石，箭矢更快。`}},xu={wood_shield:{id:`wood_shield`,name:`旧木盾`,defense:.72,dur:34,desc:`挡得住箭，挡不住巨斧。`},knight_shield:{id:`knight_shield`,name:`骑士圆盾`,defense:.86,dur:52,desc:`打磨过的铁盾，边缘有王徽。`},ancient_shield:{id:`ancient_shield`,name:`守望者之盾`,defense:.94,dur:70,desc:`古代守望者的制式盾牌，能吸收冲击。`}},Su={traveler:{id:`traveler`,name:`旅人旧衣`,defense:2,cold:0,heat:0,stealth:0,desc:`醒來时穿着的衣服。`,cost:0},ranger:{id:`ranger`,name:`苔径游侠装`,defense:4,cold:1,heat:0,stealth:1,desc:`轻便的森林猎装，降低被发现的概率。`,cost:90},snowcoat:{id:`snowcoat`,name:`霜原大衣`,defense:5,cold:2,heat:0,stealth:0,desc:`厚实的毛皮大衣，抵御严寒。`,cost:130},ember:{id:`ember`,name:`熔岩护甲`,defense:7,cold:0,heat:2,stealth:0,desc:`火山岩与金属编成的护甲，抵御高温。`,cost:170},coastwear:{id:`coastwear`,name:`潮声轻装`,defense:3,cold:0,heat:1,stealth:1,desc:`浸过海盐的轻便皮甲，适合涉水。`,cost:70}},Cu={normal:{id:`normal`,name:`木箭`,color:0xd8c79a,damage:1,desc:`普通的猎箭。`},fire:{id:`fire`,name:`火焰箭`,color:0xff8a42,damage:1.15,desc:`命中后点燃草地、木箱与敌人。`},ice:{id:`ice`,name:`寒霜箭`,color:0x9bdcff,damage:1.1,desc:`命中后短暂冻住敌人。`}},wu={scavenger:{id:`scavenger`,name:`掠夺者`,hp:44,speed:3.3,damage:8,detect:17,attackRange:2.25,cooldown:1.9,windup:.55,color:0x9f4d3d,scale:1,ranged:!1,height:1.75,xp:0},archer:{id:`archer`,name:`掠夺者弓手`,hp:34,speed:2.8,damage:7,detect:23,attackRange:15,cooldown:2.6,windup:.9,color:8802372,scale:.96,ranged:!0,height:1.7,xp:0},brute:{id:`brute`,name:`掠夺者巨兽`,hp:126,speed:2.15,damage:18,detect:18,attackRange:3.1,cooldown:2.9,windup:1.1,color:7685176,scale:1.45,ranged:!1,height:2.3,xp:0},wisp:{id:`wisp`,name:`影蚀游魂`,hp:28,speed:3.8,damage:6,detect:20,attackRange:11,cooldown:2.4,windup:.8,color:8146600,scale:1,ranged:!0,flying:!0,height:1.1,xp:0},shadow:{id:`shadow`,name:`影蚀`,hp:20,speed:3.4,damage:5,detect:18,attackRange:2.1,cooldown:1.8,windup:.5,color:5125480,scale:.86,ranged:!1,height:1.45,xp:0},ice_wisp:{id:`ice_wisp`,name:`霜噬游魂`,hp:52,speed:3.5,damage:9,detect:22,attackRange:13,cooldown:2.5,windup:.85,color:7186632,scale:1.08,ranged:!0,flying:!0,element:`ice`,height:1.2,xp:0},fire_wisp:{id:`fire_wisp`,name:`烬火游魂`,hp:58,speed:3.2,damage:11,detect:22,attackRange:12,cooldown:2.2,windup:.8,color:0xc95b32,scale:1.08,ranged:!0,flying:!0,element:`fire`,height:1.2,xp:0},guardian_roots:{id:`guardian_roots`,name:`根脉守卫 · 厄尔`,hp:240,speed:2,damage:18,detect:40,attackRange:4.3,cooldown:2.1,windup:.9,color:4164710,scale:2.6,ranged:!1,height:4.5,boss:!0},guardian_magnet:{id:`guardian_magnet`,name:`裂谷守卫 · 泰罗`,hp:260,speed:2.4,damage:20,detect:40,attackRange:4.4,cooldown:1.9,windup:.8,color:0xa6723d,scale:2.4,ranged:!1,height:4.2,boss:!0},guardian_cryo:{id:`guardian_cryo`,name:`霜冠守卫 · 卡伊`,hp:250,speed:2.1,damage:17,detect:40,attackRange:4,cooldown:2,windup:.85,color:5213861,scale:2.5,ranged:!1,height:4.4,boss:!0},guardian_stasis:{id:`guardian_stasis`,name:`炉心守卫 · 沃尔`,hp:270,speed:2.2,damage:21,detect:40,attackRange:4.2,cooldown:1.8,windup:.8,color:0x9a5539,scale:2.7,ranged:!1,height:4.7,boss:!0},calamity:{id:`calamity`,name:`灾厄之核`,hp:620,speed:2.5,damage:26,detect:50,attackRange:5,cooldown:1.6,windup:.75,color:3873597,scale:3.4,ranged:!1,height:6.2,boss:!0,final:!0}},Tu=[{id:`deer`,name:`草原鹿`,hp:24,meat:2,color:0xb58b62,scale:1.1},{id:`boar`,name:`野猪`,hp:45,meat:3,color:7559755,scale:.95},{id:`crane`,name:`湿地鹤`,hp:12,meat:1,color:0xdfe4d4,scale:.8}],Eu={"q-apples":{id:`q-apples`,title:`给孩子的甜果`,giver:`莉亚`,village:`village-meadow`,desc:`南风村的孩子想念苹果的味道。采集 3 枚苹果交给莉亚。`,type:`gather`,item:`apple`,count:3,rewardRupees:40,rewardText:`卢比 ×40`,short:`采集苹果`},"q-scavengers":{id:`q-scavengers`,title:`林间的回声`,giver:`守林人 洛恩`,village:`village-forest`,desc:`掠夺者正在砍伐低语森林的古木。击败 4 名掠夺者。`,type:`kill`,target:`scavenger`,count:4,rewardRupees:70,rewardWeapon:`knight_sword`,rewardText:`骑士银剑`,short:`击败掠夺者`},"q-fish":{id:`q-fish`,title:`潮汐的晚餐`,giver:`渔夫 阿澈`,village:`village-coast`,desc:`海风太大，阿澈的网空了。带回 3 条河鱼。`,type:`gather`,item:`fish`,count:3,rewardRupees:50,rewardText:`卢比 ×50`,short:`收集河鱼`},"q-ore":{id:`q-ore`,title:`商队的铁料`,giver:`旅商 弥拉`,village:`village-desert`,desc:`商队需要修补车轴。带回 2 块岩铁矿石。`,type:`gather`,item:`ore`,count:2,rewardRupees:55,rewardText:`卢比 ×55`,short:`开采矿石`},"q-mushrooms":{id:`q-mushrooms`,title:`雪夜的炉火`,giver:`医师 诺娅`,village:`village-snow`,desc:`暖菇能救回发烧的旅人。采集 3 朵暖菇。`,type:`gather`,item:`warmMushroom`,count:3,rewardRupees:65,rewardText:`卢比 ×65`,short:`寻找暖菇`}},Du=[{title:`苏醒于无名台地`,desc:`与身边的苏醒石碑共鸣，唤醒古代石板。`},{title:`第一道回声`,desc:`完成营地附近的试炼祠，取回第一枚灵魂符文。`},{title:`荒野的滋味`,desc:`在营火旁烹饪一份料理，为远行做准备。`},{title:`四座沉默的遗迹`,desc:`寻找四座巨型遗迹，解除区域控制。`},{title:`王都核心`,desc:`灾厄屏障已经衰弱。进入王都，终结百年低语。`},{title:`新的黎明`,desc:`灾厄已经止息。继续探索荒野，找回剩余的回忆。`}],Ou={stone:`石碑上的蓝绿纹路随着你的呼吸亮起。四道古老的回路在石板上展开：炸弹、磁力、停滞、冰柱。
“守望者，你醒得比预言更早。四座遗迹仍在维持封印，王都深处的灾厄也在等待。”`,intro:`百年之后，风再次吹过这片土地。
你不记得自己的名字，只记得必须向北走。`,shrineFirst:`符文的光顺着指尖流进身体。远处似乎有一道沉睡的声音睁开了眼睛。`,cookHint:`把携带的素材放进锅里。不同的组合会产生不同的效果。`,towerReveal:`高塔上的风撕开云层，荒野的轮廓在石板地图上浮现。`,redMoon:`天边升起不祥的红月。荒野深处，倒下的敌人重新站了起来。`,guardianPowers:`每解除一座遗迹，王都核心的灾厄就会衰弱一分。`},ku=`shrine-tutorial`;function Au(e,t){if(!e.length)return null;let n=e.map(e=>t[e]).filter(Boolean);if(!n.length)return null;let r=new Set(n.flatMap(e=>e.tags)),i=n.reduce((e,t)=>e+(t.heal||0),0),a=`荒野杂烩`,o=`朴素的野外料理，能恢复少量生命。`,s=[],c=Math.max(1,Math.min(8,i+1));if(r.has(`meat`)&&r.has(`pepper`)?(a=`火焰椒烤兽肉`,o=`辛辣的油脂在舌尖炸开，短时间内提升攻击力并抵御寒冷。`,c=4,s.push({type:`attack`,name:`攻击提升`,mult:1.35,duration:150}),s.push({type:`cold`,name:`温暖`,value:2,duration:240})):r.has(`fish`)&&r.has(`mushroom`)?(a=`鲜菇河鱼汤`,o=`温热的汤让身体变得轻巧，脚步更难被察觉。`,c=3,s.push({type:`stealth`,name:`潜行提升`,value:1,duration:180}),s.push({type:`stamina`,name:`耐力恢复`,value:1,duration:1})):r.has(`mushroom`)&&(r.has(`spice`)||r.has(`warm`))?(a=`暖身蘑菇锅`,o=`雪原旅人最信赖的料理，长时间抵御严寒。`,c=3,s.push({type:`cold`,name:`耐寒`,value:2,duration:300})):r.has(`fruit`)&&r.has(`cool`)?(a=`霜莓果盘`,o=`清凉的果香驱散酷暑，也能让耐力更快恢复。`,c=3,s.push({type:`heat`,name:`耐热`,value:2,duration:300})):r.has(`meat`)&&r.has(`insect`)?(a=`酥脆铠甲虫肉串`,o=`高蛋白的荒野快餐，提升移动速度与攻击力。`,c=3,s.push({type:`attack`,name:`攻击提升`,mult:1.25,duration:150}),s.push({type:`speed`,name:`疾行`,value:1,duration:150})):r.has(`fruit`)?(a=`蜜烤野果`,o=`甜香柔软，恢复生命并补满耐力。`,c=3,s.push({type:`stamina`,name:`耐力恢复`,value:1,duration:1})):r.has(`fish`)?(a=`盐烤河鱼`,o=`简单却鲜美，让人保持警觉。`,c=2,s.push({type:`stealth`,name:`潜行提升`,value:1,duration:120})):r.has(`herb`)?(a=`耐力草茶`,o=`青草香气充盈肺部，大幅恢复耐力。`,c=1,s.push({type:`stamina`,name:`耐力恢复`,value:2,duration:1})):r.has(`meat`)&&(a=`炙烤兽肉`,o=`肉汁被火焰锁住，恢复大量生命。`,c=4,s.push({type:`attack`,name:`攻击提升`,mult:1.2,duration:120})),e.length>=3){c+=1;for(let e of s)e.duration>1&&(e.duration+=60);a=`丰盛`+a}return{id:`meal-`+Date.now()+`-`+Math.floor(Math.random()*9999),name:a,desc:o,heal:c,effects:s,ingredients:e.slice(),kind:`meal`}}var ju=[{id:`arrows`,name:`木箭 ×10`,desc:`普通的猎箭。`,price:18,kind:`arrows`,count:10},{id:`fire-arrows`,name:`火焰箭 ×5`,desc:`可以点燃草地与木制物。`,price:30,kind:`fireArrows`,count:5},{id:`ice-arrows`,name:`寒霜箭 ×5`,desc:`命中后短暂冻结目标。`,price:30,kind:`iceArrows`,count:5},{id:`apple`,name:`苹果 ×3`,desc:`烹饪素材。`,price:12,kind:`ingredient`,item:`apple`,count:3},{id:`mushroom`,name:`森之菇 ×3`,desc:`烹饪素材。`,price:15,kind:`ingredient`,item:`mushroom`,count:3},{id:`pepper`,name:`火焰椒 ×2`,desc:`烹饪素材，可用于御寒。`,price:22,kind:`ingredient`,item:`pepper`,count:2},{id:`ranger`,name:`苔径游侠装`,desc:`防御 +4，寒冷抗性 +1，潜行提升。`,price:90,kind:`armor`,item:`ranger`},{id:`snowcoat`,name:`霜原大衣`,desc:`防御 +5，严寒抗性 +2。`,price:130,kind:`armor`,item:`snowcoat`},{id:`ember`,name:`熔岩护甲`,desc:`防御 +7，高温抗性 +2。`,price:170,kind:`armor`,item:`ember`},{id:`coastwear`,name:`潮声轻装`,desc:`防御 +3，高温抗性 +1，潜行提升。`,price:70,kind:`armor`,item:`coastwear`},{id:`knight_shield`,name:`骑士圆盾`,desc:`格挡 86%，耐久 52。`,price:85,kind:`shield`,item:`knight_shield`},{id:`hunter_bow`,name:`猎弓`,desc:`备用猎弓。`,price:60,kind:`bow`,item:`hunter_bow`}],Mu={ingredients:{apple:2,mushroom:2,meat:1,pepper:1},arrows:24,fireArrows:4,iceArrows:2,rupees:35,weapons:[{id:`traveler_sword`,durability:42}],bows:[{id:`hunter_bow`,durability:36}],shields:[{id:`wood_shield`,durability:34}],armors:[`traveler`],foods:[]},J=e=>document.querySelector(e),Nu=e=>Array.from(document.querySelectorAll(e));function Pu(e=1,t=``){let n=`hg`+t,r=`M12 21.2C9.6 19.3 4 15.1 4 9.9 4 7.2 6 5 8.6 5c1.5 0 2.8.7 3.4 1.8C12.6 5.7 13.9 5 15.4 5 18 5 20 7.2 20 9.9c0 5.2-5.6 9.4-8 11.3z`;return e>=.99?`<svg class="heart full" viewBox="0 0 24 24" aria-hidden="true"><path class="fill" d="${r}" fill="#ff7263" stroke="#ffd0c9" stroke-width="0.8"/></svg>`:e<=.01?`<svg class="heart empty" viewBox="0 0 24 24" aria-hidden="true"><path d="${r}" fill="#2c3d37" stroke="#798e85" stroke-width="0.8"/></svg>`:`<svg class="heart half" viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="${n}"><stop offset="50%" stop-color="#ff7263"/><stop offset="50%" stop-color="#2c3d37"/></linearGradient></defs><path d="${r}" fill="url(#${n})" stroke="#ffd0c9" stroke-width="0.8"/></svg>`}var Fu={sword:`<svg viewBox="0 0 24 24"><path d="M5 19l2.4-.6 9.9-9.9 1.4-3.8-3.8 1.4-9.9 9.9L4.4 18z" fill="#cfd8d1"/><path d="M4.2 18.5l1.5 1.5M7.8 15.6l1.2 1.2" stroke="#e7b45a" stroke-width="1.5"/></svg>`,spear:`<svg viewBox="0 0 24 24"><path d="M5 20L18 7" stroke="#d7c9a8" stroke-width="2"/><path d="M17 3l4 4-4.5.7L15.2 5z" fill="#dce7dd"/><path d="M8 14l2 2" stroke="#e7b45a" stroke-width="1.4"/></svg>`,axe:`<svg viewBox="0 0 24 24"><path d="M6 20l9-12" stroke="#9c7b50" stroke-width="2.2"/><path d="M13.5 5.5c2.5-1.2 5.5.2 6.5 2.6-2 1.3-4.5 1.2-6.3-.2z" fill="#cbd5cd"/><path d="M5 19l2 2" stroke="#e7b45a" stroke-width="1.5"/></svg>`,bow:`<svg viewBox="0 0 24 24"><path d="M6 4c6 2.5 8.5 8.5 7 16" fill="none" stroke="#c7a06c" stroke-width="2"/><path d="M6 4l7 8-7 8" fill="none" stroke="#e7ddc3" stroke-width="1"/><path d="M5 12h13" stroke="#d6d7c8" stroke-width="1.2"/><path d="M18 12l-3-1.5V13.5z" fill="#d6d7c8"/></svg>`,shield:`<svg viewBox="0 0 24 24"><path d="M12 3l7 2.5v5.2c0 4.2-3.2 7.7-7 9.3-3.8-1.6-7-5.1-7-9.3V5.5z" fill="#8e7554" stroke="#d1b274" stroke-width="1"/><path d="M12 7v8M8 11h8" stroke="#e7d6a8" stroke-width="1.4"/></svg>`,food:`<svg viewBox="0 0 24 24"><path d="M4 13h16c0 4.4-3.6 7-8 7s-8-2.6-8-7z" fill="#c8874c"/><path d="M6 11c0-2 1.5-3 3-3M11 10c0-2.5 1.5-4 3.5-4" stroke="#e6ddc5" stroke-width="1.2" fill="none"/></svg>`,heart:`<svg viewBox="0 0 24 24"><path d="M12 21.2C9.6 19.3 4 15.1 4 9.9 4 7.2 6 5 8.6 5c1.5 0 2.8.7 3.4 1.8C12.6 5.7 13.9 5 15.4 5 18 5 20 7.2 20 9.9c0 5.2-5.6 9.4-8 11.3z" fill="#ff7263"/></svg>`,stamina:`<svg viewBox="0 0 24 24"><path d="M13 2L5 14h6l-1 8 8-12h-6z" fill="#6ce6cf"/></svg>`,orb:`<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="7" fill="none" stroke="#6ce6cf" stroke-width="1.4"/><circle cx="12" cy="12" r="3" fill="#6ce6cf"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3" stroke="#a8f2e5" stroke-width="1"/></svg>`,lock:`<svg viewBox="0 0 24 24"><rect x="5" y="10" width="14" height="10" rx="1.5" fill="none" stroke="#e7b45a" stroke-width="1.5"/><path d="M8 10V7a4 4 0 018 0v3" fill="none" stroke="#e7b45a" stroke-width="1.5"/></svg>`},Iu={clear:`晴朗`,cloudy:`多云`,rain:`降雨`,storm:`雷雨`,snow:`飘雪`},Lu=class{constructor(e){this.game=e,this.modalOpen=!1,this.dialogueOpen=!1,this.dialogues=[],this.toastTimers=[],this.contextTimer=null,this.subtitleTimer=null,this.introTimers=[],this.lastHudUpdate=0,this.lastMinimap=0,this.lastHearts=``,this.lastStamina=-1,this.bossEnemy=null,this.bossShown=!1,this.photoFlashTimer=null,this.titleModal=null,this.mapState={selected:null,canvas:null,ctx:null,rect:null,dpr:1},this.inventoryTab=`weapons`,this.cookSelected=[],this.deathVisible=!1,this.endingVisible=!1,this.questOverride=null,this.lastEffectsKey=``,this.bind(),this.setupHearts(6),this.setupQuickIcons(),this.setCompassHeading(0),this.renderCompass(0)}bind(){J(`#btn-new`)?.addEventListener(`click`,()=>this.game.startNewGame()),J(`#btn-continue`)?.addEventListener(`click`,()=>this.game.continueGame()),J(`#btn-guide`)?.addEventListener(`click`,()=>this.openTitleGuide()),J(`#btn-title-settings`)?.addEventListener(`click`,()=>this.openTitleSettings()),J(`#modal-close`)?.addEventListener(`click`,()=>this.closeModal()),J(`.modal-backdrop`)?.addEventListener(`click`,()=>this.closeModal()),J(`#dialogue-skip`)?.addEventListener(`click`,()=>this.closeDialogue()),J(`#btn-respawn`)?.addEventListener(`click`,()=>this.game.respawnPlayer()),J(`#btn-ending-continue`)?.addEventListener(`click`,()=>this.game.continueAfterEnding()),J(`#btn-ending-title`)?.addEventListener(`click`,()=>this.game.returnToTitle()),J(`#slot-weapon`)?.addEventListener(`click`,()=>this.game.cycleWeapon()),J(`#slot-bow`)?.addEventListener(`click`,()=>this.game.cycleArrowType()),J(`#slot-shield`)?.addEventListener(`click`,()=>this.game.cycleShield()),J(`#slot-food`)?.addEventListener(`click`,()=>this.game.eatFood()),Nu(`.rune-slot`).forEach(e=>e.addEventListener(`click`,()=>this.game.selectRune(e.dataset.rune))),window.addEventListener(`keydown`,e=>{e.code===`Escape`&&(this.modalOpen?(e.preventDefault(),this.closeModal()):this.dialogueOpen?(e.preventDefault(),this.closeDialogue()):this.deathVisible||this.endingVisible||this.game.active&&(e.preventDefault(),this.openPause()))})}setupHearts(e){let t=J(`#hearts`);if(!t)return;let n=``;for(let t=0;t<e;t++)n+=Pu(1,String(t));t.innerHTML=n}setupQuickIcons(){let e=(e,t)=>{let n=J(e);n&&(n.innerHTML=Fu[t])};e(`#weapon-icon`,`sword`),e(`#bow-icon`,`bow`),e(`#shield-icon`,`shield`),e(`#food-icon`,`food`)}setLoading(e){let t=J(`#loading-fill`);t&&(t.style.width=`${Math.round(e*100)}%`)}hideLoading(){let e=J(`#loading-screen`);e&&e.classList.remove(`active`)}showTitle(e){let t=J(`#title-screen`);t&&t.classList.add(`active`),J(`#loading-screen`)?.classList.remove(`active`);let n=J(`#btn-continue`);n&&(n.hidden=!e),e?(J(`#continue-meta`).textContent=`试炼 ${e.stats?.shrinesDone?.length||0} · 遗迹 ${e.stats?.ruinsCleared?.length||0} · ${Math.floor((e.stats?.playTime||0)/60)} 分钟`,J(`#tp-hearts`).textContent=`${e.maxHearts} 颗心`,J(`#tp-shrines`).textContent=`${e.stats?.shrinesDone?.length||0} / 108`,J(`#tp-ruins`).textContent=`${e.stats?.ruinsCleared?.length||0} / 4`,J(`#tp-memories`).textContent=`${e.stats?.memories?.length||0} / 8`):(J(`#tp-hearts`).textContent=`—`,J(`#tp-shrines`).textContent=`—`,J(`#tp-ruins`).textContent=`—`,J(`#tp-memories`).textContent=`—`),J(`#title-progress`)?.classList.remove(`hidden`)}hideTitle(){J(`#title-screen`)?.classList.remove(`active`),J(`#game`)?.classList.remove(`hidden`)}showGame(){J(`#game`)?.classList.remove(`hidden`),J(`#title-screen`)?.classList.remove(`active`),J(`#hud`)?.classList.remove(`hidden`)}setHearts(e,t){t!==this.lastMaxHearts&&(this.lastMaxHearts=t,this.setupHearts(t));let n=J(`#hearts`);if(!n)return;let r=Math.floor(e),i=e-r>=.45,a=``;for(let e=0;e<t;e++)a+=Pu(e<r?1:e===r&&i?.5:0,String(e));a!==this.lastHearts&&(n.innerHTML=a,this.lastHearts=a);let o=J(`#heart-count`);o&&(o.textContent=`${Math.ceil(e*2)/2} / ${t}`)}setStamina(e,t){let n=J(`#stamina-arc`);if(!n)return;let r=Yl(e/t,0,1);n.style.strokeDashoffset=String(163.36*(1-r)),n.style.stroke=r<.22?`#ff7263`:r<.5?`#e7b45a`:`#6ce6cf`,J(`#stamina-num`).textContent=String(Math.round(e))}setDamageFlash(e){let t=J(`#damage-vignette`);t&&(t.style.opacity=String(Yl(e,0,.9)))}setLowHealth(e){let t=J(`#low-health`);t&&t.classList.toggle(`hidden`,!e)}setContextHint(e){let t=J(`#context-hint`);t&&(t.textContent=e||``,this.contextTimer&&clearTimeout(this.contextTimer),e&&(this.contextTimer=setTimeout(()=>{t.textContent=``},4800)))}toast(e,t=``){if(!e)return;let n=J(`#toasts`);if(!n)return;for(;n.children.length>=4;)n.removeChild(n.firstElementChild);let r=document.createElement(`div`);r.className=`toast `+t,r.innerHTML=e,n.appendChild(r);let i=setTimeout(()=>{r.remove()},t===`bad`?3600:3900);this.toastTimers.push(i)}showSubtitle(e,t=4200){let n=J(`#subtitle`);n&&(n.textContent=e,n.classList.remove(`hidden`),this.subtitleTimer&&clearTimeout(this.subtitleTimer),this.subtitleTimer=setTimeout(()=>n.classList.add(`hidden`),t))}playIntro(){this.clearIntro(),J(`#cinematic-bars`)?.classList.add(`hidden`),this.showSubtitle(`百年之后，风再次吹过这片土地。你不记得自己的名字，只记得必须向北走。`,3800),this.introTimers.push(setTimeout(()=>{this.showSubtitle(`按 E 与苏醒石碑共鸣 · 完成试炼祠 · 在营火旁烹饪`,3200)},3900))}clearIntro(){for(let e of this.introTimers)clearTimeout(e);this.introTimers=[],J(`#cinematic-bars`)?.classList.add(`hidden`),J(`#subtitle`)?.classList.add(`hidden`)}showInteractPrompt(e,t){let n=J(`#interact-prompt`);if(!n)return;J(`#interact-label`).textContent=e||``;let r=J(`#interact-sub`);r.textContent=t||``,r.style.display=t?``:`none`,n.classList.remove(`hidden`)}hideInteractPrompt(){J(`#interact-prompt`)?.classList.add(`hidden`)}setCrosshair(e){J(`#crosshair`)?.classList.toggle(`hidden`,!e)}setReticle(e,t){let n=J(`#lock-reticle`);n&&(n.classList.toggle(`hidden`,!e),e&&t&&(n.style.left=`${t.x}px`,n.style.top=`${t.y}px`))}setReticleHint(e){let t=J(`#reticle-hint`);t&&(e?(t.textContent=e,t.classList.remove(`hidden`)):t.classList.add(`hidden`))}setEffects(e,t=[]){let n=J(`#effects-row`);if(!n)return;let r=JSON.stringify(e.map(e=>[e.name,Math.ceil(e.remaining||e.duration||0)]))+JSON.stringify(t);if(r===this.lastEffectsKey)return;this.lastEffectsKey=r;let i=``;for(let e of t)e&&(i+=`<span class="effect-pill ${e.bad?`bad`:``}">${e.icon||``}${e.name}${e.value?` <b>${e.value}</b>`:``}</span>`);for(let t of e.slice(0,4)){let e=Math.ceil(t.remaining??t.duration??0);i+=`<span class="effect-pill">${t.name} <b>${e}s</b></span>`}n.innerHTML=i}setEquipment(e){let t=e.state,n=t.inventory.weapons[t.equipped.weapon],r=n?yu[n.id]:null,i=J(`#weapon-name`);i&&(i.textContent=r?r.name:`徒手`);let a=J(`#weapon-dur`);if(a){let e=n?Yl(n.durability/r.dur,0,1):0;a.style.width=`${e*100}%`,a.classList.toggle(`low`,e<.25)}let o=t.inventory.shields[t.equipped.shield],s=o?xu[o.id]:null;J(`#shield-name`).textContent=s?s.name:`无盾`;let c=J(`#shield-dur`);if(c){let e=o?Yl(o.durability/s.dur,0,1):0;c.style.width=`${e*100}%`,c.classList.toggle(`low`,e<.25)}let l=t.equipped.arrow||`normal`,u=l===`normal`?t.inventory.arrows:l===`fire`?t.inventory.fireArrows:t.inventory.iceArrows;J(`#arrow-count`).textContent=`×${u}`;let d=J(`#slot-bow .quick-name`);d&&(d.textContent=Cu[l]?.name||`弓`);let f=t.inventory.foods[t.equipped.food]||t.inventory.foods[0];J(`#food-name`).textContent=f?f.name:`无料理`,J(`#food-count`).textContent=`×${t.inventory.foods.length}`,J(`#rupee-count`).textContent=`◆ ${t.rupees}`;let p=t.equipped.rune;Nu(`.rune-slot`).forEach(e=>e.classList.toggle(`active`,e.dataset.rune===p));let m=r?.type||`sword`,h=J(`#weapon-icon`);h&&(h.innerHTML=Fu[m]||Fu.sword)}setStatus(e){e&&(J(`#weather-icon`).textContent=e.weatherLabel||Iu[e.weather]||`晴`,J(`#time-label`).textContent=iu(e.timeHours),J(`#temp-label`).textContent=`${e.tempLabel} ${Math.round(e.temp)}°C`,J(`#region-label`).textContent=e.regionName||`荒野`,J(`#minimap-region`).textContent=e.regionName||`荒野`)}setCoords(e,t){let n=J(`#minimap-coords`);n&&(n.textContent=`${Math.round(e)}, ${Math.round(t)}`)}renderCompass(e){let t=J(`#compass-strip`);if(!t)return;let n=(-e*180/Math.PI%360+360)%360,r=[[0,`N`],[45,`NE`],[90,`E`],[135,`SE`],[180,`S`],[225,`SW`],[270,`W`],[315,`NW`]],i=``;for(let[e,t]of r){let r=(e-n+540)%360-180;if(Math.abs(r)>59)continue;let a=50+r/130*100;i+=`<span class="cardinal" style="left:${a}%">${t}</span>`}for(let e=0;e<360;e+=15){if(e%45==0)continue;let t=(e-n+540)%360-180;if(Math.abs(t)>60)continue;let r=50+t/130*100;i+=`<span class="minor" style="left:${r}%">·</span>`}t.innerHTML=i,t.dataset.heading=String(n)}setCompassHeading(e){this.renderCompass(e)}drawMinimap(e){let t=J(`#minimap`);if(!t||!e.world)return;let n=t.getContext(`2d`),r=t.width,i=t.height,a=e.world.mapTexture;if(!a)return;let o=e.player.position,s=a.width/q.size,c=180*s,l=i/r*c,u=(o.x+q.half)*s-c/2,d=(o.z+q.half)*s-l/2;n.clearRect(0,0,r,i),n.fillStyle=`#1b3d32`,n.fillRect(0,0,r,i),n.drawImage(a,u,d,c,l,0,0,r,i),n.fillStyle=`rgba(8,24,20,0.16)`,n.fillRect(0,0,r,i);let f=(e,t)=>[r/2+(e-o.x)/180*r,i/2+(t-o.z)/(180*i/r)*i],p=e.world;for(let e of p.pois){if(e.type===`camp`||e.type===`memory`)continue;let t=e.x-o.x,r=e.z-o.z;if(Math.hypot(t,r)>180*.52||!p.revealed.has(e.region)&&e.type!==`castle`)continue;let[i,a]=f(e.x,e.z);this.drawPoiDot(n,i,a,e,1,!1)}for(let t of e.currentEnemies||[]){if(!t.alive||Math.hypot(t.group.position.x-o.x,t.group.position.z-o.z)>42)continue;let[e,r]=f(t.group.position.x,t.group.position.z);n.fillStyle=t.isBoss?`#ff5e68`:`#ff8a6a`,n.beginPath(),n.arc(e,r,t.isBoss?5:3.2,0,Math.PI*2),n.fill()}if(e.state.waypoint){let[t,r]=f(e.state.waypoint.x,e.state.waypoint.z);n.strokeStyle=`#f4d79d`,n.lineWidth=2,n.beginPath(),n.arc(t,r,6,0,Math.PI*2),n.stroke(),n.beginPath(),n.moveTo(t-9,r),n.lineTo(t+9,r),n.moveTo(t,r-9),n.lineTo(t,r+9),n.stroke()}let m=(-e.player.cameraYaw*180/Math.PI%360+360)%360;n.save(),n.translate(r/2,i/2),n.rotate(m*Math.PI/180),n.fillStyle=`#f6f0df`,n.strokeStyle=`#13231f`,n.lineWidth=1.4,n.beginPath(),n.moveTo(0,-9),n.lineTo(6.5,7),n.lineTo(0,3.5),n.lineTo(-6.5,7),n.closePath(),n.fill(),n.stroke(),n.restore(),n.fillStyle=`#e7b45a`,n.font=`bold 20px "Wild Sans", sans-serif`,n.fillText(`N`,10,25);let h=J(`#quest-marker-dist`);h&&(e.state.waypoint?(h.classList.remove(`hidden`),h.textContent=`标记 ${au(Math.hypot(e.state.waypoint.x-o.x,e.state.waypoint.z-o.z))}`):h.classList.add(`hidden`))}drawPoiDot(e,t,n,r,i=1,a=!1){if(e.fillStyle={village:`#f0d090`,tower:`#6ce6cf`,shrine:`#7be4d0`,ruin:`#ff9a6a`,castle:`#ff6b7c`,camp:`#ff8a6a`,memory:`#9be7ff`}[r.type]||`#f6f0df`,e.strokeStyle=`rgba(8,24,21,0.9)`,e.lineWidth=2,r.type===`village`?(e.beginPath(),e.moveTo(t,n-5*i),e.lineTo(t+5*i,n+3*i),e.lineTo(t-5*i,n+3*i),e.closePath(),e.fill(),e.stroke()):r.type===`tower`||r.type===`shrine`?(e.beginPath(),e.arc(t,n,4.5*i,0,Math.PI*2),e.fill(),e.stroke(),e.fillStyle=`#10231d`,e.beginPath(),e.arc(t,n,1.7*i,0,Math.PI*2),e.fill()):r.type===`ruin`||r.type===`castle`?(e.beginPath(),e.moveTo(t,n-6*i),e.lineTo(t+5*i,n),e.lineTo(t,n+6*i),e.lineTo(t-5*i,n),e.closePath(),e.fill(),e.stroke()):r.type===`camp`?(e.beginPath(),e.moveTo(t,n-5*i),e.lineTo(t+5*i,n+4*i),e.lineTo(t-5*i,n+4*i),e.closePath(),e.fill()):(e.beginPath(),e.arc(t,n,3.2*i,0,Math.PI*2),e.fill()),a){e.font=`16px "Wild Sans", sans-serif`,e.fillStyle=`rgba(8,24,21,0.9)`;let i=e.measureText(r.name).width;e.fillRect(t+9,n-14,i+8,20),e.fillStyle=`#f6f0df`,e.fillText(r.name,t+13,n+1)}}updateHUD(e,t){this.lastHudUpdate+=t;let n=e.player;if(!n)return;this.setHearts(n.health,n.maxHearts),this.setStamina(n.stamina,n.maxStamina);let r=e.getEnvironmentInfo();if(this.setStatus(r),this.setCoords(n.position.x,n.position.z),this.lastHudUpdate>.15){this.setEquipment(e);let t=[];r.cold&&t.push({name:r.cold?`寒冷`:``,bad:!0,icon:`❄ `}),r.hot&&t.push({name:r.hot?`炎热`:``,bad:!0,icon:`☀ `}),r.slippery&&t.push({name:`岩壁湿滑`,bad:!0}),n.crouching&&t.push({name:`潜行`,icon:`◐ `}),e.redMoon&&t.push({name:`红月`,bad:!0,icon:`● `}),e.state.stats.spiritOrbs>0&&t.push({name:`灵魂符文`,value:e.state.stats.spiritOrbs}),this.setEffects(n.effectTimers,t),this.setCrosshair(n.aiming&&!n.scoping);let i=e.getQuestInfo();i&&(J(`#quest-title`).textContent=i.title,J(`#quest-desc`).textContent=i.desc,J(`#quest-count`).textContent=i.count||``),this.lastHudUpdate>.18&&(this.drawMinimap(e),this.lastHudUpdate=0)}if(this.renderCompass(n.cameraYaw),!this.modalOpen&&!this.dialogueOpen&&!this.deathVisible&&!this.endingVisible){let t=e.getInteractPrompt();t?this.showInteractPrompt(t.label,t.sub):this.hideInteractPrompt()}else this.hideInteractPrompt();let i=n.lockTarget;if(i&&i.alive){let t=e.worldToScreen(i.getCenter?i.getCenter():i.group.position),n=t&&t.z<1&&t.x>=0&&t.x<=window.innerWidth&&t.y>=0&&t.y<=window.innerHeight;this.setReticle(n,n?{x:t.x,y:t.y}:null),this.setReticleHint(n?`${i.config?.name||`目标`} · ${Math.max(0,Math.ceil(i.hp))} / ${i.maxHp}`:``)}else this.setReticle(!1),this.setReticleHint(``);if(this.bossEnemy&&this.bossEnemy.alive&&this.setBossHealth(this.bossEnemy),n.scoping){J(`#scope-overlay`)?.classList.remove(`hidden`);let t=e.getScopeInfo();t&&(J(`#scope-dist`).textContent=t.distance,J(`#scope-label`).textContent=t.label||``)}else J(`#scope-overlay`)?.classList.add(`hidden`)}showBoss(e){this.bossEnemy=e,this.bossShown=!0,J(`#boss-wrap`)?.classList.remove(`hidden`),document.body.classList.add(`boss-active`),J(`#boss-name`).textContent=e.config.name,J(`#boss-phase`).textContent=`第一阶段`,this.setBossHealth(e)}hideBoss(){this.bossShown=!1,this.bossEnemy=null,J(`#boss-wrap`)?.classList.add(`hidden`),document.body.classList.remove(`boss-active`)}setBossHealth(e){if(!e)return;let t=Yl(e.hp/e.maxHp,0,1);J(`#boss-fill`).style.transform=`scaleX(${t})`,J(`#boss-ghost`).style.transform=`scaleX(${t})`;let n=e.phaseTwo?`第二阶段`:`第一阶段`;J(`#boss-phase`).textContent!==n&&(J(`#boss-phase`).textContent=n)}setTrialObjective(e){this.questOverride=e?{title:`试炼 · ${e.shrine?.name||``}`,desc:this.trialObjectiveText(e),count:``}:null}trialObjectiveText(e){return e?e.type===`attune`?`与石碑共鸣 ${e.step}/3`:e.type===`combat`?`击败影蚀 · 剩余 ${e.combatRemaining}`:e.type===`magnesis`?`用磁力将金属块移动到压力板`:e.type===`stasis`?`停滞冻结齿轮，再攻击它`:e.type===`cryo`?`升起冰柱激活符文 ${e.socketsLit}/3`:e.type===`observe`?`击亮隐藏符文石 ${e.stonesLit}/3`:``:``}showTrialBanner(e){this.toast(`试炼开始 · ${e.name} · ${_u[e.type]?.name||``}`,`gold`),this.setContextHint(_u[e.type]?.desc||`完成试炼以获得灵魂符文`)}updateTrialHUD(){let e=this.game.activeTrial;e?(this.setTrialObjective(e),this.setContextHint(this.trialObjectiveText(e))):this.setTrialObjective(null)}setDungeonObjective(e,t){this.questOverride={title:e,desc:t,count:``},this.game.dungeonObjective={title:e,desc:t}}openDialogue(e,t,n=[],r=null){this.modalOpen&&this.closeModal(),this.dialogueOpen=!0,document.body.classList.add(`dialogue-open`),J(`#dialogue`).classList.remove(`hidden`),J(`#dialogue-name`).textContent=e,J(`#dialogue-portrait`).firstElementChild.textContent=r||e.charAt(0),J(`#dialogue-text`).textContent=t;let i=J(`#dialogue-options`);i.innerHTML=``;let a=n.length?n:[{label:`结束交谈`,action:null}];for(let e of a){let t=document.createElement(`button`);t.className=`dialogue-option`,t.textContent=e.label,t.addEventListener(`click`,()=>{let t=e.action;this.closeDialogue(),t&&t()}),i.appendChild(t)}this.game.onDialogueOpen()}closeDialogue(){this.dialogueOpen&&(this.dialogueOpen=!1,document.body.classList.remove(`dialogue-open`),J(`#dialogue`)?.classList.add(`hidden`),this.game.onDialogueClose())}openModal({id:e=``,kicker:t=`古代石板`,title:n=``,content:r=``,footer:i=``,onReady:a=null,onClose:o=null,wide:s=!1}){let c=this.modalOpen;this.modalOpen=!0,document.body.classList.add(`modal-open`),J(`#modal-root`).classList.remove(`hidden`),J(`#modal-kicker`).textContent=t,J(`#modal-title`).textContent=n,J(`#modal-content`).innerHTML=r,J(`#modal-footer`).innerHTML=i;let l=J(`.modal-shell`);return l.style.width=s?`min(1120px, calc(100vw - 40px))`:`min(1050px, calc(100vw - 48px))`,this.modalCloseHandler=o,c||this.game.onModalOpen(),this.game.audio.ui(!0),a&&requestAnimationFrame(()=>a()),{content:J(`#modal-content`),footer:J(`#modal-footer`)}}closeModal(){if(!this.modalOpen)return;this.modalOpen=!1,document.body.classList.remove(`modal-open`),J(`#modal-root`).classList.add(`hidden`),J(`#modal-content`).innerHTML=``,J(`#modal-footer`).innerHTML=``;let e=this.modalCloseHandler;this.modalCloseHandler=null,this.game.onModalClose(),e&&e(),this.game.audio.ui(!1)}openExternalModal({title:e,kicker:t=`旅途手册`,content:n=``,footer:r=``}){this.closeExternalModal();let i=document.createElement(`div`);return i.className=`modal-root external-modal`,i.style.zIndex=`80`,i.innerHTML=`<div class="modal-backdrop"></div><div class="modal-shell"><div class="modal-head"><div><div class="modal-kicker">${t}</div><h2>${e}</h2></div><button class="icon-btn external-close" aria-label="关闭">✕</button></div><div class="modal-content">${n}</div><div class="modal-footer">${r}</div></div>`,document.querySelector(`#app`).appendChild(i),this.titleModal=i,i.querySelector(`.external-close`).addEventListener(`click`,()=>this.closeExternalModal()),i.querySelector(`.modal-backdrop`).addEventListener(`click`,()=>this.closeExternalModal()),this.game.audio.ui(!0),i}closeExternalModal(){this.titleModal&&(this.titleModal.remove(),this.titleModal=null)}guideHTML(){return`<div class="guide-grid">
      <div class="guide-card"><h3>行走与穿越</h3>
        <div class="key-row"><kbd>W A S D</kbd><span>移动，朝向由镜头决定</span></div>
        <div class="key-row"><kbd>Shift</kbd><span>疾跑，持续消耗耐力</span></div>
        <div class="key-row"><kbd>空格</kbd><span>跳跃；空中再按一次展开滑翔伞</span></div>
        <div class="key-row"><kbd>Ctrl</kbd><span>闪避，短暂无敌</span></div>
        <div class="key-row"><kbd>C</kbd><span>潜行，降低敌人感知</span></div>
        <div class="key-row"><kbd>G</kbd><span>盾牌滑行（需要盾）</span></div>
        <div class="key-row"><kbd>鼠标 / 方向键</kbd><span>旋转镜头</span></div>
        <p>靠近陡坡并前进会自动攀爬；进入深水会自动游泳。雨天的岩壁会变滑，风会推动滑翔伞。</p>
      </div>
      <div class="guide-card"><h3>战斗与锁定</h3>
        <div class="key-row"><kbd>左键</kbd><span>轻攻击；长按蓄力后松开重击</span></div>
        <div class="key-row"><kbd>右键</kbd><span>举弓瞄准，左键射箭</span></div>
        <div class="key-row"><kbd>Q</kbd><span>举盾格挡；完美格挡会令敌人失衡</span></div>
        <div class="key-row"><kbd>Z</kbd><span>锁定附近的敌人</span></div>
        <div class="key-row"><kbd>R</kbd><span>切换近战武器</span></div>
        <div class="key-row"><kbd>X</kbd><span>切换箭矢类型</span></div>
        <p>武器与盾牌有耐久，耗尽会碎裂。攻击头部、从背后潜行突袭、利用火焰与寒霜都会造成额外优势。</p>
      </div>
      <div class="guide-card"><h3>古代石板</h3>
        <div class="key-row"><kbd>1 / 2 / 3 / 4</kbd><span>选择炸弹、磁力、停滞、冰柱</span></div>
        <div class="key-row"><kbd>F</kbd><span>使用当前石板能力</span></div>
        <div class="key-row"><kbd>V</kbd><span>望远镜；左键标记方向，P 拍照</span></div>
        <div class="key-row"><kbd>E</kbd><span>互动、拾取、启动机关</span></div>
        <p>炸弹可滚动与远程引爆；磁力可移动金属块；停滞会冻结物体并积蓄冲击；冰柱能在水面生成立足点。谜题往往不止一种解法。</p>
      </div>
      <div class="guide-card"><h3>荒野生存</h3>
        <div class="key-row"><kbd>H</kbd><span>食用当前料理</span></div>
        <div class="key-row"><kbd>Tab</kbd><span>行囊、装备与图鉴</span></div>
        <div class="key-row"><kbd>M</kbd><span>地图、标记与快速旅行</span></div>
        <div class="key-row"><kbd>T</kbd><span>召唤马匹（在村外）</span></div>
        <div class="key-row"><kbd>Esc</kbd><span>暂停与设置</span></div>
        <p>营火可以烹饪、休息与保存。四枚灵魂符文可在祈愿像换取一颗心或一格耐力。高塔会揭示区域地图，试炼祠与高塔会成为快速旅行点。</p>
      </div>
    </div>`}settingsHTML(){let e=this.game.settings;return`<div style="max-width:620px">
      <div class="settings-row"><span>主音量</span><input type="range" min="0" max="100" value="${Math.round((e.master??.7)*100)}" data-setting="master"></div>
      <div class="settings-row"><span>音乐</span><input type="range" min="0" max="100" value="${Math.round((e.music??.55)*100)}" data-setting="music"></div>
      <div class="settings-row"><span>音效</span><input type="range" min="0" max="100" value="${Math.round((e.sfx??.8)*100)}" data-setting="sfx"></div>
      <div class="settings-row"><span>镜头灵敏度</span><input type="range" min="20" max="200" value="${Math.round((e.sensitivity??1)*100)}" data-setting="sensitivity"></div>
      <div class="settings-row"><span>静音</span><input class="settings-check" type="checkbox" ${e.muted?`checked`:``} data-setting="muted"></div>
      <p style="font-size:10px;color:#c5d2c4;line-height:1.7;margin-top:12px">设置会即时生效并保存在本地。当前为无边框全屏第三人称视角，点击画面锁定鼠标；也可以按住鼠标中键或使用方向键旋转镜头。</p>
    </div>`}bindSettings(e){e.querySelectorAll(`[data-setting]`).forEach(e=>{e.addEventListener(`input`,()=>{let t=e.dataset.setting;if(t===`muted`)this.game.setMuted(e.checked);else{let n=Number(e.value)/100;t===`sensitivity`?(this.game.settings.sensitivity=n,this.game.player&&(this.game.player.mouseSensitivity=.0023*n)):this.game.settings[t]=n,this.game.audio.setSettings({master:this.game.settings.master,music:this.game.settings.music,sfx:this.game.settings.sfx}),this.game.saveSettings()}})})}openTitleGuide(){this.openExternalModal({title:`操作与规则`,kicker:`THE WATCHER’S HANDBOOK`,content:this.guideHTML(),footer:`<span class="foot-note">所有系统都可以在暂停菜单中再次查阅。</span><button class="btn primary external-ok">明白了</button>`}).querySelector(`.external-ok`).addEventListener(`click`,()=>this.closeExternalModal())}openTitleSettings(){let e=this.openExternalModal({title:`设置`,kicker:`SOUND & CAMERA`,content:this.settingsHTML(),footer:`<span class="foot-note">音频在首次开始旅程后启用。</span><button class="btn primary external-ok">完成</button>`});this.bindSettings(e),e.querySelector(`.external-ok`).addEventListener(`click`,()=>this.closeExternalModal())}openGuide(){this.openModal({title:`操作与规则`,kicker:`THE WATCHER’S HANDBOOK`,content:this.guideHTML(),footer:`<span class="foot-note">世界不会停下等你，但试炼与遗迹会。</span><button class="btn primary" id="guide-close">返回游戏</button>`,onReady:()=>J(`#guide-close`)?.addEventListener(`click`,()=>this.closeModal())})}openSettings(){this.openModal({title:`设置`,kicker:`SOUND & CAMERA`,content:this.settingsHTML(),footer:`<span class="foot-note">音频设置会即时生效。</span><button class="btn primary" id="settings-close">完成</button>`,onReady:()=>{this.bindSettings(J(`#modal-content`)),J(`#settings-close`)?.addEventListener(`click`,()=>this.closeModal())}})}openPause(){if(this.modalOpen||this.deathVisible||this.endingVisible)return;let e=this.game,t=e.player,n=e.state,r=`<div class="pause-layout">
      <div class="pause-menu">
        <button class="btn primary" id="pause-resume">继续旅程</button>
        <button class="btn" id="pause-map">打开地图</button>
        <button class="btn" id="pause-inventory">行囊与装备</button>
        <button class="btn" id="pause-guide">操作与规则</button>
        <button class="btn" id="pause-settings">设置</button>
        <button class="btn" id="pause-save">保存进度</button>
        <button class="btn danger" id="pause-title">返回标题</button>
      </div>
      <div class="pause-summary">
        <h3>${n.stats.visitedVillages.length?`旅途仍在继续`:`荒野的守望者`}</h3>
        <p style="font-size:10px;color:#c5d2c4;line-height:1.7;margin-top:0">当前位置：${e.getEnvironmentInfo().regionName} · 游戏时间 ${iu(e.timeHours)}</p>
        <div class="stat-row"><span>生命容器</span><b>${t.maxHearts} 颗心 · ${Math.ceil(t.health*2)/2} / ${t.maxHearts}</b></div>
        <div class="stat-row"><span>耐力上限</span><b>${t.maxStamina}</b></div>
        <div class="stat-row"><span>灵魂符文</span><b>${n.stats.spiritOrbs}</b></div>
        <div class="stat-row"><span>试炼祠完成</span><b>${n.stats.shrinesDone.length} / 108</b></div>
        <div class="stat-row"><span>巨型遗迹</span><b>${n.stats.ruinsCleared.length} / 4</b></div>
        <div class="stat-row"><span>回忆碎片</span><b>${n.stats.memories.length} / 8</b></div>
        <div class="stat-row"><span>击败敌人</span><b>${n.stats.kills}</b></div>
        <div class="stat-row"><span>最近保存</span><b>${n.savePoint?.name||`苏醒台地`}</b></div>
      </div>
    </div>`;this.openModal({title:`暂停`,kicker:`A MOMENT OF STILLNESS`,content:r,footer:`<span class="foot-note">Esc 返回游戏 · 进度也会在营火、试炼与传送时自动保存。</span><button class="btn" id="pause-close">返回游戏</button>`,onReady:()=>{J(`#pause-close`)?.addEventListener(`click`,()=>this.closeModal()),J(`#pause-resume`)?.addEventListener(`click`,()=>this.closeModal()),J(`#pause-map`)?.addEventListener(`click`,()=>{this.closeModal(),this.openMap()}),J(`#pause-inventory`)?.addEventListener(`click`,()=>{this.closeModal(),this.openInventory()}),J(`#pause-guide`)?.addEventListener(`click`,()=>{this.openGuide()}),J(`#pause-settings`)?.addEventListener(`click`,()=>{this.openSettings()}),J(`#pause-save`)?.addEventListener(`click`,()=>{e.saveGame(!0),this.toast(`进度已保存`,`gold`)}),J(`#pause-title`)?.addEventListener(`click`,()=>{e.saveGame(!0),e.returnToTitle()})}})}openMap(){let e=this.game;if(e.inDungeon){this.toast(`遗迹内部无法查看荒野地图`,`bad`);return}this.mapState.selected=null;let t=`<div class="map-layout">
      <div class="map-canvas-wrap"><canvas id="map-canvas"></canvas><div class="map-legend"><span><i style="background:#f0d090"></i>村落</span><span><i style="background:#6ce6cf"></i>高塔</span><span><i style="background:#7be4d0"></i>试炼祠</span><span><i style="background:#ff9a6a"></i>遗迹</span><span><i style="background:#ff6b7c"></i>王都</span><span><i style="background:#ff8a6a"></i>敌营</span></div></div>
      <div class="map-side">
        <div class="map-side-section">
          <div class="map-side-title"><span>快速旅行点</span><span>${e.world.travelPoints.length}</span></div>
          <div class="map-list" id="map-travel-list"></div>
        </div>
        <div class="map-detail" id="map-detail"><h3>荒野地图</h3><p>点击地图设置标记；点击地标查看详情。已解锁的高塔、试炼祠与到访村落可快速旅行。</p></div>
      </div>
    </div>`;this.openModal({title:`荒野地图`,kicker:`ANCIENT SLATE · CARTOGRAPHY`,content:t,wide:!0,footer:`<span class="foot-note">点击空白处设置标记 · 点击地标查看详情 · 高塔揭示区域地图</span><button class="btn" id="map-clear">清除标记</button><button class="btn primary" id="map-close">收起地图</button>`,onReady:()=>this.setupMap()})}setupMap(){let e=this.game,t=J(`#map-canvas`),n=t?.parentElement;if(!t||!n)return;let r=n.getBoundingClientRect(),i=Math.min(2,window.devicePixelRatio||1);t.width=Math.max(400,Math.floor(r.width*i)),t.height=Math.max(300,Math.floor(r.height*i)),this.mapState.canvas=t,this.mapState.ctx=t.getContext(`2d`),this.mapState.rect=r,this.mapState.dpr=i,this.drawFullMap(),this.renderTravelList(),t.addEventListener(`click`,n=>{let r=t.getBoundingClientRect(),i=(n.clientX-r.left)/r.width,a=(n.clientY-r.top)/r.height,o=this.mapPadX||0,s=this.mapPadY||0,c=this.mapDrawSize||1,l=(i*t.width-o)/c,u=(a*t.height-s)/c,d=l-q.half,f=u-q.half,p=null,m=18;for(let t of e.world.pois){let e=Math.hypot(t.x-d,t.z-f);e<m&&(p=t,m=e)}p?(this.mapState.selected=p,this.renderMapDetail(p),this.drawFullMap()):(e.setWaypoint(d,f,`自定义标记`),this.drawFullMap(),this.toast(`已在地图上设置标记`))}),J(`#map-close`)?.addEventListener(`click`,()=>this.closeModal()),J(`#map-clear`)?.addEventListener(`click`,()=>{e.setWaypoint(null),this.drawFullMap(),this.toast(`已清除地图标记`)})}drawFullMap(){let e=this.game,t=this.mapState.canvas,n=this.mapState.ctx;if(!t||!n||!e.world)return;let r=t.width,i=t.height;n.clearRect(0,0,r,i),n.fillStyle=`#0b1f1a`,n.fillRect(0,0,r,i);let a=Math.min(r,i)*.94,o=(r-a)/2,s=(i-a)/2;this.mapPadX=o,this.mapPadY=s,this.mapDrawSize=a/q.size,n.drawImage(e.world.mapTexture,o,s,a,a);let c=ou(r,i),l=c.getContext(`2d`);l.fillStyle=`rgba(4,13,11,0.9)`,l.fillRect(0,0,r,i),l.globalCompositeOperation=`destination-out`;for(let t of e.world.revealed){let e=uu[t];if(!e)continue;let n=o+(e.center.x+q.half)*(a/q.size),r=s+(e.center.z+q.half)*(a/q.size),i=a*(e.radius/q.size)*1.08,c=l.createRadialGradient(n,r,i*.45,n,r,i);c.addColorStop(0,`rgba(0,0,0,1)`),c.addColorStop(.8,`rgba(0,0,0,0.92)`),c.addColorStop(1,`rgba(0,0,0,0)`),l.fillStyle=c,l.beginPath(),l.arc(n,r,i,0,Math.PI*2),l.fill()}l.globalCompositeOperation=`source-over`,n.drawImage(c,0,0),n.strokeStyle=`rgba(108,230,207,0.08)`,n.lineWidth=1;for(let e=0;e<=8;e++){let t=o+e/8*a;n.beginPath(),n.moveTo(t,s),n.lineTo(t,s+a),n.stroke();let r=s+e/8*a;n.beginPath(),n.moveTo(o,r),n.lineTo(o+a,r),n.stroke()}for(let t of e.world.revealed){let e=uu[t];if(!e)continue;let r=o+(e.center.x+q.half)*(a/q.size),i=s+(e.center.z+q.half)*(a/q.size);n.font=`600 12px "Wild Sans", sans-serif`,n.fillStyle=`rgba(246,240,223,0.5)`,n.textAlign=`center`,n.fillText(e.name,r,i-4)}n.textAlign=`left`;for(let t of e.world.pois){if(!(e.world.revealed.has(t.region)||t.type===`castle`||t.type===`wake`))continue;let r=o+(t.x+q.half)*(a/q.size),i=s+(t.z+q.half)*(a/q.size);this.mapState.selected?.id===t.id&&(n.strokeStyle=`#f4d79d`,n.lineWidth=2,n.beginPath(),n.arc(r,i,12,0,Math.PI*2),n.stroke()),this.drawPoiDot(n,r,i,t,1.2,[`village`,`tower`,`ruin`,`castle`].includes(t.type))}let u=o+(e.player.position.x+q.half)*(a/q.size),d=s+(e.player.position.z+q.half)*(a/q.size);if(n.save(),n.translate(u,d),n.rotate((-e.player.cameraYaw*180/Math.PI+360)%360*Math.PI/180),n.fillStyle=`#ffffff`,n.strokeStyle=`#0a1b18`,n.lineWidth=1.5,n.beginPath(),n.moveTo(0,-8),n.lineTo(6,6),n.lineTo(0,3),n.lineTo(-6,6),n.closePath(),n.fill(),n.stroke(),n.restore(),e.state.waypoint){let t=o+(e.state.waypoint.x+q.half)*(a/q.size),r=s+(e.state.waypoint.z+q.half)*(a/q.size);n.strokeStyle=`#e7b45a`,n.lineWidth=2,n.beginPath(),n.arc(t,r,7,0,Math.PI*2),n.stroke(),n.beginPath(),n.moveTo(t-11,r),n.lineTo(t+11,r),n.moveTo(t,r-11),n.lineTo(t,r+11),n.stroke()}n.fillStyle=`#0a1b18`,n.fillRect(10,i-32,166,23),n.fillStyle=`#e7b45a`,n.font=`12px "Wild Sans", sans-serif`,n.fillText(`点击地图设置标记`,18,i-16)}renderTravelList(){let e=this.game,t=J(`#map-travel-list`);if(!t)return;let n=[...e.world.travelPoints].sort((e,t)=>e.name.localeCompare(t.name,`zh`));n.length?(t.innerHTML=n.map(t=>{let n=Math.hypot(t.x-e.player.position.x,t.z-e.player.position.z);return`<button class="map-list-item" data-travel="${t.id}"><span>${t.name}</span><small>${au(n)}</small></button>`}).join(``),t.querySelectorAll(`[data-travel]`).forEach(t=>{t.addEventListener(`click`,()=>{let n=e.world.travelPoints.find(e=>e.id===t.dataset.travel);if(!n)return;let r={id:n.id,name:n.name,x:n.x,z:n.z,type:n.type,region:n.region,travel:!0};this.mapState.selected=r,this.renderMapDetail(r),this.drawFullMap()})})):t.innerHTML=`<div class="inv-empty">尚未解锁快速旅行点</div>`}renderMapDetail(e){let t=this.game,n=J(`#map-detail`);if(!n)return;let r=t.world.travelPoints.some(t=>t.id===e.id),i=Math.hypot(e.x-t.player.position.x,e.z-t.player.position.z);n.innerHTML=`<h3>${e.name}</h3><p>${e.desc||``}</p>
      <div class="stat-row"><span>类型</span><b>${{village:`村落`,tower:`高塔`,ruin:`巨型遗迹`,shrine:`试炼祠`,camp:`敌营`,castle:`王都核心`,wake:`苏醒台地`}[e.type]||`地标`}</b></div>
      <div class="stat-row"><span>距离</span><b>${au(i)}</b></div>
      <div class="map-actions">
        ${r?`<button class="btn primary" id="map-travel-go">快速旅行</button>`:`<button class="btn" disabled>尚未解锁旅行</button>`}
        <button class="btn" id="map-set-waypoint">设为标记</button>
      </div>`,J(`#map-set-waypoint`)?.addEventListener(`click`,()=>{t.setWaypoint(e.x,e.z,e.name),this.toast(`已标记 ${e.name}`),this.drawFullMap()}),J(`#map-travel-go`)?.addEventListener(`click`,()=>{t.fastTravelTo(e),this.closeModal()})}openInventory(e=this.inventoryTab){this.inventoryTab=e,this.renderInventory()}renderInventory(){let e=this.game,t=e.state,n=this.inventoryTab,r=[[`weapons`,`武器`],[`bows`,`弓与盾`],[`armor`,`服装`],[`foods`,`料理`],[`materials`,`素材`],[`photos`,`图鉴`]],i=``;if(n===`weapons`)i=t.inventory.weapons.length?`<div class="inv-grid">${t.inventory.weapons.map((e,n)=>{let r=yu[e.id];return r?`<button class="inv-card ${n===t.equipped.weapon?`equipped`:``}" data-weapon="${n}">
          <span class="inv-name">${r.name}</span>
          <span class="inv-meta">伤害 ${r.damage} · 范围 ${r.range} · 耐久 ${Math.ceil(e.durability)}/${r.dur}</span>
          <span class="inv-tag">${r.type===`sword`?`短剑`:r.type===`spear`?`长枪`:`重斧`}${n===t.equipped.weapon?` · 已装备`:``}</span>
          ${n===t.equipped.weapon?`<span class="inv-badge">使用中</span>`:``}
        </button>`:``}).join(``)}</div>`:`<div class="inv-empty">没有可用的武器。荒野中的宝箱与敌人会掉落装备。</div>`,i+=`<p style="font-size:10px;color:#c5d2c4;line-height:1.6;margin-top:10px">携带栏 ${t.inventory.weapons.length} / ${4+(t.stats.capacity||0)}。耐久耗尽时武器会碎裂。装备不同武器会改变攻击范围与节奏。</p>`;else if(n===`bows`)i=`<div class="inv-grid">
        ${t.inventory.bows.map((e,n)=>{let r=bu[e.id];return r?`<button class="inv-card ${n===t.equipped.bow?`equipped`:``}" data-bow="${n}"><span class="inv-name">${r.name}</span><span class="inv-meta">伤害 ${r.damage} · 蓄力 ${r.chargeDamage} · 耐久 ${Math.ceil(e.durability)}/${r.dur}</span><span class="inv-tag">${n===t.equipped.bow?`已装备`:`点击装备`}</span></button>`:``}).join(``)}
        ${t.inventory.shields.map((e,n)=>{let r=xu[e.id];return r?`<button class="inv-card ${n===t.equipped.shield?`equipped`:``}" data-shield="${n}"><span class="inv-name">${r.name}</span><span class="inv-meta">格挡 ${Math.round(r.defense*100)}% · 耐久 ${Math.ceil(e.durability)}/${r.dur}</span><span class="inv-tag">${n===t.equipped.shield?`已装备`:`点击装备`}</span></button>`:``}).join(``)}
      </div>
      <div class="inv-side" style="margin-top:10px"><h3>箭袋</h3>
        <div class="stat-row"><span>木箭</span><b>${t.inventory.arrows}</b></div>
        <div class="stat-row"><span>火焰箭</span><b>${t.inventory.fireArrows}</b></div>
        <div class="stat-row"><span>寒霜箭</span><b>${t.inventory.iceArrows}</b></div>
        <p>X 键切换箭矢类型。火焰箭能点燃草地与木箱，寒霜箭能短暂冻结敌人。</p>
      </div>`;else if(n===`armor`)i=`<div class="inv-grid">${Object.values(Su).map(e=>{let n=t.inventory.armors.includes(e.id),r=t.armorLevels?.[e.id]||0;return`<button class="inv-card ${t.equipped.armor===e.id?`equipped`:``}" ${n?`data-armor="${e.id}"`:`disabled`}>
          <span class="inv-name">${e.name}${r?` +${r}`:``}</span><span class="inv-meta">防御 ${e.defense+r} · 耐寒 ${e.cold+Math.floor(r/2)} · 耐热 ${e.heat+Math.floor(r/2)} · 潜行 ${e.stealth}</span>
          <span class="inv-tag">${n?t.equipped.armor===e.id?`已装备`:`点击装备`:`未拥有 · 可在商店购买`}</span>
          ${n&&t.equipped.armor===e.id?`<span class="inv-badge">使用中</span>`:``}
        </button>`}).join(``)}</div>`;else if(n===`foods`)i=t.inventory.foods.length?`<div class="inv-grid">${t.inventory.foods.map((e,n)=>`<button class="inv-card ${n===t.equipped.food?`equipped`:``}" data-food="${n}"><span class="inv-name">${e.name}</span><span class="inv-meta">${e.desc}</span><span class="inv-tag">恢复 ${e.heal} 颗心${e.effects?.length?` · `+e.effects.map(e=>e.name).join(` / `):``}</span></button>`).join(``)}</div>`:`<div class="inv-empty">还没有料理。在营火旁把素材放进锅里。</div>`,i+=`<p style="font-size:10px;color:#c5d2c4;line-height:1.6;margin-top:10px">点击料理立即食用；H 键会食用当前料理。最多携带 `+(8+(t.stats.capacity||0))+` 份料理。</p>`;else if(n===`materials`){let e=Object.keys(t.inventory.ingredients).filter(e=>t.inventory.ingredients[e]>0);i=`<div class="inv-grid">${e.length?e.map(e=>`<div class="inv-card"><span class="inv-name">${vu[e]?.name||e} ×${t.inventory.ingredients[e]}</span><span class="inv-meta">${vu[e]?.desc||``}</span><span class="inv-tag">${(vu[e]?.tags||[]).join(` · `)}</span></div>`).join(``):`<div class="inv-empty">素材袋是空的。采集植物、蘑菇与矿石，或者狩猎野生动物。</div>`}</div>`,i+=`<div class="stat-row" style="margin-top:10px"><span>岩铁矿石</span><b>${t.inventory.ingredients.ore||0}</b></div><div class="stat-row"><span>怪物素材</span><b>${t.inventory.ingredients.horn||0}</b></div><div class="stat-row"><span>卢比</span><b>◆ ${t.rupees}</b></div>`}else{let t=e.photoAlbum||[];i=t.length?`<div class="inv-grid">${t.map(e=>`<div class="inv-card"><img src="${e.dataUrl}" alt="${e.title}" style="width:100%;height:80px;object-fit:cover;border:1px solid rgba(159,220,199,.3)"><span class="inv-name">${e.title}</span><span class="inv-meta">${e.region} · ${e.time}</span></div>`).join(``)}</div>`:`<div class="inv-empty">图鉴还是空的。举起望远镜（V），将镜头对准地标后按 P 拍照。</div>`,i+=`<p style="font-size:10px;color:#c5d2c4;line-height:1.6;margin-top:10px">拍照会收录当前区域的地标名称，并记录在本次旅程中。</p>`}let a=`<div class="inv-side"><h3>守望者</h3>
      <div class="stat-row"><span>生命</span><b>${Math.ceil(e.player.health*2)/2} / ${e.player.maxHearts}</b></div>
      <div class="stat-row"><span>耐力</span><b>${Math.ceil(e.player.stamina)} / ${e.player.maxStamina}</b></div>
      <div class="stat-row"><span>防御</span><b>${e.player.getTotalDefense()}</b></div>
      <div class="stat-row"><span>灵魂符文</span><b>${t.stats.spiritOrbs}</b></div>
      <div class="stat-row"><span>武器携带</span><b>${t.inventory.weapons.length} / ${4+(t.stats.capacity||0)}</b></div>
      <div class="stat-row"><span>探索行囊</span><b>${t.stats.capacity||0}</b></div>
      <div class="stat-row"><span>试炼祠</span><b>${t.stats.shrinesDone.length} / 108</b></div>
      <div class="stat-row"><span>巨型遗迹</span><b>${t.stats.ruinsCleared.length} / 4</b></div>
      <div class="stat-row"><span>回忆碎片</span><b>${t.stats.memories.length} / 8</b></div>
      <div class="stat-row"><span>卢比</span><b>◆ ${t.rupees}</b></div>
      <p style="margin-top:12px">服装提供防御与环境抗性。升级来自探索、试炼与遗迹，而不是经验等级。</p>
      <div class="stat-row" style="margin-top:8px"><span>当前服装强化</span><b>+${t.armorLevels?.[t.equipped.armor]||0} / +3</b></div>
      <button class="btn small" id="armor-upgrade" style="width:100%;margin-top:8px" ${(t.inventory.ingredients.ore||0)<2||t.rupees<30||(t.armorLevels?.[t.equipped.armor]||0)>=3?`disabled`:``}>强化当前服装 · 矿石 ×2 + 30 卢比</button>
    </div>`,o=`<div class="inv-tabs">${r.map(([e,t])=>`<button class="inv-tab ${e===n?`active`:``}" data-tab="${e}">${t}</button>`).join(``)}</div>
      <div class="inv-layout"><div>${i}</div>${a}</div>`;this.openModal({title:`行囊与装备`,kicker:`ANCIENT SLATE · INVENTORY`,content:o,footer:`<span class="foot-note">Tab 打开行囊 · H 食用料理 · 装备碎裂后会自动切换。</span><button class="btn primary" id="inv-close">返回游戏</button>`,onReady:()=>{Nu(`.inv-tab`).forEach(e=>e.addEventListener(`click`,()=>{this.inventoryTab=e.dataset.tab,this.renderInventory()})),Nu(`[data-weapon]`).forEach(t=>t.addEventListener(`click`,()=>{let n=Number(t.dataset.weapon);e.state.equipped.weapon=n,e.player.updateWeaponVisual(),e.ui.toast(`已装备 `+(yu[e.state.inventory.weapons[n]?.id]?.name||`武器`)),e.requestSave(),this.renderInventory()})),Nu(`[data-bow]`).forEach(t=>t.addEventListener(`click`,()=>{e.state.equipped.bow=Number(t.dataset.bow),this.toast(`已更换弓`),e.requestSave(),this.renderInventory()})),Nu(`[data-shield]`).forEach(t=>t.addEventListener(`click`,()=>{e.state.equipped.shield=Number(t.dataset.shield),this.toast(`已装备盾牌`),e.requestSave(),this.renderInventory()})),Nu(`[data-armor]`).forEach(t=>t.addEventListener(`click`,()=>{e.state.equipped.armor=t.dataset.armor,e.player.applyArmor(),this.toast(`已更换服装 · `+Su[t.dataset.armor].name),e.requestSave(),this.renderInventory()})),Nu(`[data-food]`).forEach(t=>t.addEventListener(`click`,()=>{let n=Number(t.dataset.food);e.state.equipped.food=n,e.eatFood(),this.renderInventory()})),J(`#armor-upgrade`)?.addEventListener(`click`,()=>{e.upgradeArmor()&&this.renderInventory()}),J(`#inv-close`)?.addEventListener(`click`,()=>this.closeModal())}})}openCampfire(e){let t=this.game,n=`<div class="statue-banner"><div><div class="modal-kicker">营火</div><h3 style="margin:4px 0 2px;font-family:var(--serif);font-size:22px;color:var(--cream)">${e.name||`营火`}</h3><div style="font-size:10px;color:#c5d2c4">火光把荒野的寒意挡在几步之外。</div></div><div class="orb-count">${t.state.inventory.foods.length}<small> 份料理</small></div></div>
      <div class="choice-grid">
        <button class="choice-card" id="camp-cook"><h3>烹饪</h3><p>把最多三种素材放进锅里，组合出恢复生命、耐力或获得抗性/攻击加成的料理。</p><span class="cost">打开烹饪锅</span></button>
        <button class="choice-card" id="camp-rest"><h3>休息</h3><p>坐到天亮或入夜，恢复生命与耐力。时间流逝，荒野中的敌人也会重新分布。</p><span class="cost">推进 6 小时</span></button>
        <button class="choice-card" id="camp-save"><h3>保存</h3><p>把当前旅途写入本地存档。也可以在营火处反复调整装备与料理。</p><span class="cost">保存当前进度</span></button>
        <button class="choice-card" id="camp-leave"><h3>离开</h3><p>火堆还在燃烧。继续向北，或者先去周围看看。</p><span class="cost">回到荒野</span></button>
      </div>`;this.openModal({title:`营火`,kicker:`A MOMENT BY THE FIRE`,content:n,footer:`<span class="foot-note">营火是安全的保存点。休息会推进游戏时间。</span><button class="btn primary" id="camp-close">离开营火</button>`,onReady:()=>{J(`#camp-cook`)?.addEventListener(`click`,()=>this.openCook(e)),J(`#camp-rest`)?.addEventListener(`click`,()=>{t.restAtCampfire(),this.closeModal()}),J(`#camp-save`)?.addEventListener(`click`,()=>{t.saveGame(!0),this.toast(`进度已保存`,`gold`)}),J(`#camp-leave`)?.addEventListener(`click`,()=>this.closeModal()),J(`#camp-close`)?.addEventListener(`click`,()=>this.closeModal())}})}openCook(e){this.cookSelected=[],this.renderCook(e)}renderCook(e){let t=this.game,n=t.state.inventory.ingredients,r=Object.keys(vu).filter(e=>(n[e]||0)>0&&![`ore`,`wood`].includes(e));this.cookSelected.map(e=>vu[e].name);let i=Au(this.cookSelected,vu),a=[0,1,2].map(e=>this.cookSelected[e]?`<div class="cook-slot filled">${vu[this.cookSelected[e]].name}<br><small>点击移除</small></div>`:`<div class="cook-slot">素材 ${e+1}</div>`).join(``),o=`<div class="cook-layout"><div>
      <div class="modal-kicker" style="margin-bottom:6px">素材袋</div>
      <div class="ingredient-grid">${r.length?r.map(e=>{let t=n[e]||0,r=this.cookSelected.filter(t=>t===e).length,i=this.cookSelected.length>=3||t-r<=0;return`<button class="ingredient ${r?`selected`:``}" data-ing="${e}" ${i&&!r?`disabled`:``}><span>${vu[e].name} ×${t}</span><small>${vu[e].tags.join(` · `)}</small></button>`}).join(``):`<div class="inv-empty">没有可烹饪的素材。去野外采集一些。</div>`}</div>
      <p class="recipe-hint" style="margin-top:10px">提示：肉类提升攻击，蘑菇和火焰椒适合御寒，鱼类提升潜行，水果恢复耐力。最多选择 3 种素材。</p>
    </div>
    <div class="cook-pot">
      <div class="modal-kicker">烹饪锅</div>
      <div class="cook-slots" id="cook-slots">${a}</div>
      <div class="cook-result">${i?`<h4>${i.name}</h4><p>${i.desc}<br>恢复 ${i.heal} 颗心${i.effects?.length?` · `+i.effects.map(e=>e.name).join(` / `):``}</p>`:`<h4>等待素材</h4><p>选择素材后，这里会显示即将做出的料理。</p>`}</div>
      <div class="cook-actions"><button class="btn primary" id="cook-do" ${i?``:`disabled`}>开始烹饪</button><button class="btn" id="cook-clear" ${this.cookSelected.length?``:`disabled`}>清空</button></div>
      <p class="recipe-hint">“${t.state.inventory.foods.length?`锅里的香气让荒野变得不那么冷。`:`火舌舔着锅底，耐心是荒野料理的一部分。`}”</p>
    </div></div>`;this.openModal({title:`营火烹饪`,kicker:`COOKING · WILDERNESS RECIPES`,content:o,footer:`<span class="foot-note">食材组合会影响效果。多余的料理会存入行囊。</span><button class="btn" id="cook-back">返回营火</button>`,onReady:()=>{Nu(`.ingredient`).forEach(t=>t.addEventListener(`click`,()=>{let n=t.dataset.ing;this.cookSelected.length<3&&this.cookSelected.push(n),this.renderCook(e)})),Nu(`.cook-slot.filled`).forEach((t,n)=>t.addEventListener(`click`,()=>{this.cookSelected.splice(n,1),this.renderCook(e)})),J(`#cook-clear`)?.addEventListener(`click`,()=>{this.cookSelected=[],this.renderCook(e)}),J(`#cook-back`)?.addEventListener(`click`,()=>this.openCampfire(e)),J(`#cook-do`)?.addEventListener(`click`,()=>{let r=Au(this.cookSelected,vu);if(r){for(let e of this.cookSelected)n[e]=Math.max(0,(n[e]||0)-1);t.state.inventory.foods.push(r),t.state.equipped.food=t.state.inventory.foods.length-1,t.state.flags.cooked=!0,t.audio.cook(),this.cookSelected=[],t.onCooked(),t.requestSave(),this.toast(`烹饪完成 · ${r.name}`,`gold`),this.renderCook(e)}})}})}openShop(e){let t=this.game,n=()=>{let r=ju.map(e=>{let n=e.kind===`armor`&&t.state.inventory.armors.includes(e.item),r=t.state.rupees<e.price||n;return`<div class="shop-item"><div class="si-main"><div class="si-name">${e.name}${n?` · 已拥有`:``}</div><div class="si-desc">${e.desc}</div></div><span class="si-price">◆ ${e.price}</span><button class="btn small" data-buy="${e.id}" ${r?`disabled`:``}>${n?`已拥有`:`购买`}</button></div>`}).join(``),i=`<div class="shop-layout"><div><div class="modal-kicker" style="margin-bottom:7px">${e.shopName||`商店`}</div><div class="shop-list">${r}</div></div>
        <div class="shop-wallet"><h3>${e.shopName||`杂货铺`}</h3><p>“荒野里的东西，能用卢比换就别用命换。”</p><div class="stat-row"><span>持有卢比</span><b>◆ ${t.state.rupees}</b></div><div class="stat-row"><span>木箭</span><b>${t.state.inventory.arrows}</b></div><div class="stat-row"><span>火焰箭</span><b>${t.state.inventory.fireArrows}</b></div><div class="stat-row"><span>寒霜箭</span><b>${t.state.inventory.iceArrows}</b></div><p style="margin-top:10px">购买服装后可以在行囊中装备。箭矢会自动存入箭袋。</p></div></div>`;this.openModal({title:`商店`,kicker:`TRADING POST`,content:i,footer:`<span class="foot-note">商人只收卢比。宝箱、敌人与探索都会带来收入。</span><button class="btn" id="shop-close">离开商店</button>`,onReady:()=>{Nu(`[data-buy]`).forEach(e=>e.addEventListener(`click`,()=>{let r=ju.find(t=>t.id===e.dataset.buy);!r||t.state.rupees<r.price||(t.state.rupees-=r.price,r.kind===`arrows`?t.state.inventory.arrows+=r.count:r.kind===`fireArrows`?t.state.inventory.fireArrows+=r.count:r.kind===`iceArrows`?t.state.inventory.iceArrows+=r.count:r.kind===`ingredient`?t.state.inventory.ingredients[r.item]=(t.state.inventory.ingredients[r.item]||0)+r.count:r.kind===`armor`?t.state.inventory.armors.push(r.item):r.kind===`shield`?t.state.inventory.shields.push({id:r.item,durability:xu[r.item].dur}):r.kind===`bow`&&t.state.inventory.bows.push({id:r.item,durability:bu[r.item].dur}),t.audio.pickup(!0),this.toast(`购买 ${r.name}`,`gold`),t.requestSave(),n())})),J(`#shop-close`)?.addEventListener(`click`,()=>this.closeModal())}})};n()}openStatue(e){let t=this.game,n=()=>{let r=t.state.stats.spiritOrbs,i=`<div class="statue-banner"><div><div class="modal-kicker">祈愿像</div><h3 style="margin:4px 0 2px;font-family:var(--serif);font-size:22px;color:var(--cream)">${e.name}的守望之像</h3><div style="font-size:10px;color:#c5d2c4">石像的眼睛里流动着四枚符文的微光。</div></div><div class="orb-count">${r}<small> 枚符文</small></div></div>
        <div class="choice-grid">
          <button class="choice-card" id="statue-heart" ${r<4?`disabled`:``}><h3>生命容器</h3><p>永久增加一颗心，并完全恢复生命。生命耗尽时，你会回到最近一次保存点。</p><span class="cost">消耗 4 枚灵魂符文</span></button>
          <button class="choice-card" id="statue-stamina" ${r<4?`disabled`:``}><h3>耐力容器</h3><p>永久增加一格耐力，让攀爬、游泳和滑翔持续更久。</p><span class="cost">消耗 4 枚灵魂符文</span></button>
        </div>
        <p style="font-size:10px;color:#c5d2c4;margin-top:12px">你已通过 ${t.state.stats.shrinesDone.length} 座试炼祠。荒野中还有更多沉睡的试炼。</p>`;this.openModal({title:`向祈愿像祈愿`,kicker:`OFFERING TO THE WATCHERS`,content:i,footer:`<span class="foot-note">每完成一座试炼祠获得一枚灵魂符文。</span><button class="btn" id="statue-close">离开</button>`,onReady:()=>{J(`#statue-heart`)?.addEventListener(`click`,()=>{t.state.stats.spiritOrbs<4||(t.state.stats.spiritOrbs-=4,t.state.stats.orbsSpent+=4,t.player.addHeartContainer(1),t.state.maxHearts=t.player.maxHearts,t.audio.levelUp(),this.toast(`生命容器增加了一颗心`,`gold`),t.requestSave(),n())}),J(`#statue-stamina`)?.addEventListener(`click`,()=>{t.state.stats.spiritOrbs<4||(t.state.stats.spiritOrbs-=4,t.state.stats.orbsSpent+=4,t.player.addStaminaContainer(15),t.state.maxStamina=t.player.maxStamina,t.audio.levelUp(),this.toast(`耐力容器增加了 15 点耐力上限`,`gold`),t.requestSave(),n())}),J(`#statue-close`)?.addEventListener(`click`,()=>this.closeModal())}})};n()}openStable(e){let t=this.game,n=t.getNearestHorse(),r=`<div class="shop-layout"><div><div class="modal-kicker" style="margin-bottom:7px">${e.stableName||`马厩`}</div>
      <div class="shop-list">
        <div class="shop-item"><div class="si-main"><div class="si-name">召唤坐骑到附近</div><div class="si-desc">马匹会出现在你的身边。无法在遗迹内部召唤。</div></div><span class="si-price">免费</span><button class="btn small" id="stable-summon">召唤</button></div>
        <div class="shop-item"><div class="si-main"><div class="si-name">骑乘</div><div class="si-desc">骑上马匹，用 Shift 疾驰。骑乘时无法攀爬或游泳。</div></div><span class="si-price">—</span><button class="btn small" id="stable-mount" ${n?``:`disabled`}>骑乘</button></div>
      </div></div>
      <div class="shop-wallet"><h3>${e.stableName||`马厩`}</h3><p>“马比人更懂风的方向。别在深水里骑它。”</p><div class="stat-row"><span>附近坐骑</span><b>${n?n.name:`未召唤`}</b></div><div class="stat-row"><span>持有卢比</span><b>◆ ${t.state.rupees}</b></div><p style="margin-top:10px">在荒野中按 T 可以在一定距离内召唤已驯服的马匹。马匹能大幅缩短赶路时间。</p></div></div>`;this.openModal({title:`马厩`,kicker:`STABLES`,content:r,footer:`<span class="foot-note">骑乘时 E 下马。马匹不愿进入深水。</span><button class="btn" id="stable-close">离开马厩</button>`,onReady:()=>{J(`#stable-summon`)?.addEventListener(`click`,()=>{t.summonHorse(),this.toast(`马匹已来到附近`),this.closeModal()}),J(`#stable-mount`)?.addEventListener(`click`,()=>{let e=t.getNearestHorse();e&&(this.closeModal(),t.mountHorse(e))}),J(`#stable-close`)?.addEventListener(`click`,()=>this.closeModal())}})}openNpcDialogue(e,t,n){let r=this.game;if(n===`active`){let n=r.getQuestProgress(t);this.openDialogue(e.npc,`“${t.desc}”\n\n当前进度：${n.current} / ${t.count}。${n.current>=t.count?`看来你已经准备好了。`:`荒野会给你答案，只是别太久。”`}`,[{label:n.current>=t.count?`交付委托`:`我会继续寻找`,action:()=>{n.current>=t.count&&r.completeQuest(t.id)}},{label:`先告辞`,action:null}])}else n===`completed`?this.openDialogue(e.npc,`“多亏了你，${e.name}又能多撑过一个季节。路上小心。”`,[{label:`再见`,action:null}]):this.openDialogue(e.npc,`“守望者……你真的醒了。\n${t.desc}\n\n如果你愿意，带回我要的东西，我会给你报酬。”`,[{label:`接受委托`,action:()=>r.acceptQuest(t.id)},{label:`以后再说`,action:null}])}showMemory(e){this.game.audio.memory(),this.openModal({title:e.name,kicker:`MEMORY · 百年前的残响`,content:`<div style="max-width:720px;margin:0 auto;padding:20px 10px 10px;text-align:center">
        <div style="width:62px;height:62px;margin:0 auto 18px;border:1px solid rgba(155,231,255,.5);transform:rotate(45deg);display:flex;align-items:center;justify-content:center;background:rgba(32,86,86,.35)"><span style="transform:rotate(-45deg);color:#9be7ff;font-size:26px">◇</span></div>
        <p style="font-family:var(--serif);font-size:17px;line-height:2.1;color:#f6f0df;margin:0 0 20px">${e.text}</p>
        <p style="font-size:10px;color:#9bb5a9;letter-spacing:.14em">回忆碎片 · ${this.game.state.stats.memories.length} / 8</p>
      </div>`,footer:`<span class="foot-note">记忆碎片会补全灾厄发生前的历史。</span><button class="btn primary" id="memory-close">记住这段回忆</button>`,onReady:()=>J(`#memory-close`)?.addEventListener(`click`,()=>this.closeModal())})}showPhotoToast(){let e=J(`#photo-toast`);e&&(e.classList.remove(`hidden`),clearTimeout(this.photoFlashTimer),this.photoFlashTimer=setTimeout(()=>e.classList.add(`hidden`),2600))}flashPhoto(){let e=J(`#photo-flash`);e&&(e.classList.remove(`flash`),e.offsetWidth,e.classList.add(`flash`))}showDeath(e,t,n){this.deathVisible=!0,document.body.classList.add(`game-over`),J(`#death-cause`).textContent=e||`荒野吞没了你的脚步。`,J(`#death-distance`).textContent=au(t.distance||0),J(`#death-kills`).textContent=String(t.kills||0),J(`#death-save`).textContent=n||`苏醒台地`,J(`#death-screen`).classList.remove(`hidden`),this.hideInteractPrompt(),this.setReticle(!1),this.setCrosshair(!1),this.hideBoss()}hideDeath(){this.deathVisible=!1,document.body.classList.remove(`game-over`),J(`#death-screen`).classList.add(`hidden`)}showEnding(e){this.endingVisible=!0,document.body.classList.add(`game-over`),J(`#ending-stats`).innerHTML=`<div><span>试炼祠</span><b>${e.shrinesDone.length} / 108</b></div><div><span>回忆碎片</span><b>${e.memories.length} / 8</b></div><div><span>击败敌人</span><b>${e.kills}</b></div><div><span>探索距离</span><b>${au(e.distance)}</b></div>`,J(`#ending-screen`).classList.remove(`hidden`),this.hideBoss()}hideEnding(){this.endingVisible=!1,document.body.classList.remove(`game-over`),J(`#ending-screen`).classList.add(`hidden`)}setScopeInfo(e){let t=J(`#scope-dist`);t&&(t.textContent=e?.distance||`—`);let n=J(`#scope-label`);n&&(n.textContent=e?.label||``)}getTimeLabel(){return iu(this.game.timeHours)}},Ru=du.map(e=>({id:e,...uu[e].center}));function zu(e,t){let n=[],r=0;for(let i of Ru){let a=Math.hypot(e-i.x,t-i.z),o=nu(e*.012+i.x*.01,t*.012-i.z*.01)*.18,s=1/(a+36+o*45)**2.15;n.push({id:i.id,s}),r+=s}n.sort((e,t)=>t.s-e.s);for(let e of n)e.w=e.s/r;return n}function Bu(e,t){return zu(e,t)[0].id}function Vu(e,t,n,r,i,a,o=2){let s=Math.hypot(e-n,t-r);return s>i?0:(1-s/i)**o*a}function Y(e,t){let n=Math.hypot(e,t),r=2.6+ru(e*.0085+12.3,t*.0085-4.8,4)*8.4+ru(e*.031-2.1,t*.031+9.7,3)*1.7+Math.sin(e*.021+t*.014)*.9,i=Bu(e,t);if(i===`meadow`)r+=3+ru(e*.02+8,t*.02+3,3)*3.2,r+=Vu(e,t,0,238,118,14.5,1.9),r+=Vu(e,t,64,184,48,2.4,2);else if(i===`forest`)r+=4.5+ru(e*.015-7,t*.015+5,4)*7.2,r+=Vu(e,t,-224,68,45,1.4,2);else if(i===`wetland`){let n=ru(e*.026+2,t*.026-8,3);r=1.8+ru(e*.017,t*.017,3)*4.2-Zl(.43,.62,n)*4.8,r+=Vu(e,t,-224,68,20,1.8,2),r+=Vu(e,t,0,238,60,2,2)}else if(i===`coast`){let n=Zl(.42,.67,ru(e*.018-4,t*.018+6,4));r=4.5+ru(e*.016+3,t*.016,3)*7-n*9.2,r+=Vu(e,t,280,230,52,3.4,2),r+=Vu(e,t,300,250,38,2.2,2)}else if(i===`desert`)r=6+Math.sin(e*.028+t*.018)*3.2+Math.sin(t*.045-e*.01)*2.1+ru(e*.012,t*.012,3)*5.5,r+=Vu(e,t,4,322,48,2.4,2);else if(i===`canyon`){r=8.5+Math.abs(Math.sin((e+t*.3)*.016))*6.5+ru(e*.02-8,t*.02+2,4)*8.5;let n=Math.exp(-(((e-215-Math.sin(t*.028)*28)/24)**2));r-=n*13.5,r+=Vu(e,t,296,56,42,4.2,2)}else if(i===`snow`)r=11.5+ru(e*.011+7,t*.011-2,4)*19+ru(e*.006-2,t*.006+4,3)**1.6*26,r+=Vu(e,t,40,-264,40,3.2,2),r+=Vu(e,t,22,-296,34,2.8,2);else if(i===`lava`){let n=Math.hypot(e-275,t+250);r=7.5+ru(e*.019+5,t*.019-1,4)*9,r+=Math.exp(-n/78)*26,r-=Zl(26,8,n)*8,r+=Vu(e,t,286,-246,34,3,2),r+=Vu(e,t,250,-220,32,2.4,2)}if(r+=Vu(e,t,q.castle.x,q.castle.z,105,16.5,2.3),n>398){let i=Zl(398,474,n);r+=i**1.5*52+ru(e*.02,t*.02,3)*18*i}if(Math.abs(e)<46&&t<90&&t>-150){let n=Zl(46,8,Math.abs(e))*Zl(90,20,t)*Zl(-150,-90,t);r=Xl(r,r*.72,n*.35)}return r}function Hu(e,t,n=.7){let r=Y(e-n,t),i=Y(e+n,t),a=Y(e,t-n),o=Y(e,t+n);return new B(r-i,2*n,a-o).normalize()}function Uu(e,t,n,r,i){let a=new U(uu[r[0].id].color),o=new U(uu[r[0].id].color2),s=new U(uu[r[0].id].rock),c=ru(e*.045+3,t*.045-2,3),l=nu(e*.23,t*.23);if(a.lerp(o,Yl(c*.9+l*.18,0,1)),r[1]&&r[1].w>.22){let e=new U(uu[r[1].id].color);a.lerp(e,Yl((r[1].w-.2)*.9,0,.38))}let u=1-i;u>.23&&a.lerp(s,Yl((u-.23)*1.9,0,.7)),n<.8&&r[0].id!==`lava`&&a.lerp(new U(0xb7ad82),Yl((.8-n)*.35,0,.35)),r[0].id===`snow`&&(n>28&&a.lerp(new U(0xf2f6f2),Yl((n-28)/32,0,.6)),u>.42&&a.lerp(new U(9149858),Yl((u-.42)*1.6,0,.5))),r[0].id===`lava`&&(u>.35&&a.lerp(new U(2958627),Yl((u-.35)*1.4,0,.55)),c>.72&&a.lerp(new U(0x9e482a),(c-.72)*1.5)),r[0].id===`coast`&&n<.2&&a.lerp(new U(0x9dbb9e),.2);let d=.92+l*.16;return a.multiplyScalar(d),a}function Wu(){let e=ou(256,256),t=e.getContext(`2d`),n=t.createImageData(256,256);for(let e=0;e<65536;e++){let t=e%256,r=Math.floor(e/256),i=nu(t*.16,r*.16)*.55+nu(t*.05,r*.05)*.45,a=Math.floor(205+i*50);n.data[e*4]=a,n.data[e*4+1]=a,n.data[e*4+2]=a,n.data[e*4+3]=255}t.putImageData(n,0,0);let r=new Yi(e);return r.wrapS=r.wrapT=l,r.repeat.set(120,120),r.colorSpace=Je,r.anisotropy=4,r}function Gu(){let e=new hi(new Uint8Array([48,112,190,255]),4,1,re);return e.needsUpdate=!0,e.minFilter=f,e.magFilter=f,e}function Ku(e,t=`high`){let n=q.size,r=t===`low`?128:196,i=new Cr,a=new Float32Array((r+1)*(r+1)*3),o=new Float32Array((r+1)*(r+1)*3),s=new Float32Array((r+1)*(r+1)*2),c=0,l=0;for(let e=0;e<=r;e++){let t=-n/2+e/r*n;for(let i=0;i<=r;i++){let u=-n/2+i/r*n,d=Y(u,t);a[c]=u,a[c+1]=d,a[c+2]=t;let f=Hu(u,t,3.2),p=Uu(u,t,d,zu(u,t),f.y);o[c]=p.r,o[c+1]=p.g,o[c+2]=p.b,s[l]=i/r,s[l+1]=e/r,c+=3,l+=2}}let u=[];for(let e=0;e<r;e++)for(let t=0;t<r;t++){let n=e*(r+1)+t,i=n+1,a=n+r+1,o=a+1;u.push(n,a,i,i,a,o)}i.setAttribute(`position`,new cr(a,3)),i.setAttribute(`color`,new cr(o,3)),i.setAttribute(`uv`,new cr(s,2)),i.setIndex(u),i.computeVertexNormals();let d=new Oa({vertexColors:!0,map:Wu(),gradientMap:Gu()}),f=new W(i,d);f.receiveShadow=!0,f.castShadow=!1,f.name=`terrain`,e.add(f);let p=qu();return e.add(p),{mesh:f,water:p,material:d}}function qu(){let e=new ma(q.size+80,q.size+80,1,1);e.rotateX(-Math.PI/2);let t=new W(e,new Ea({transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0},uDeep:{value:new U(2055014)},uShallow:{value:new U(7321781)},uSky:{value:new U(0xbfe4dd)},uAlpha:{value:.82}},vertexShader:`
      varying vec3 vWorld;
      varying vec2 vUv;
      uniform float uTime;
      void main(){
        vUv = uv;
        vec3 p = position;
        p.y += sin(p.x * 0.045 + uTime * 0.75) * 0.12 + cos(p.z * 0.06 + uTime * 0.6) * 0.1;
        vec4 wp = modelMatrix * vec4(p, 1.0);
        vWorld = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      varying vec3 vWorld;
      varying vec2 vUv;
      uniform float uTime;
      uniform vec3 uDeep;
      uniform vec3 uShallow;
      uniform vec3 uSky;
      uniform float uAlpha;
      void main(){
        float ripple = sin(vWorld.x * 0.22 + uTime * 1.3) * 0.5 + 0.5;
        ripple *= sin(vWorld.z * 0.18 - uTime * 1.1) * 0.5 + 0.5;
        float bands = smoothstep(0.38, 0.62, ripple);
        vec3 col = mix(uDeep, uShallow, 0.36 + bands * 0.28);
        col = mix(col, uSky, 0.13 + bands * 0.08);
        float sparkle = smoothstep(0.87, 1.0, ripple) * 0.22;
        col += sparkle;
        gl_FragColor = vec4(col, uAlpha);
      }
    `}));return t.position.y=q.waterLevel,t.renderOrder=1,t.name=`water`,t}function Ju(e){let t={uTop:{value:new U(5017499)},uHorizon:{value:new U(0xd8d7b6)},uBottom:{value:new U(8493693)},uSunDir:{value:new B(.4,.7,.3).normalize()},uSunColor:{value:new U(0xffe7b0)},uNight:{value:0}},n=new Ea({side:1,depthWrite:!1,uniforms:t,vertexShader:`
      varying vec3 vWorld;
      void main(){
        vWorld = (modelMatrix * vec4(position, 1.0)).xyz;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      varying vec3 vWorld;
      uniform vec3 uTop;
      uniform vec3 uHorizon;
      uniform vec3 uBottom;
      uniform vec3 uSunDir;
      uniform vec3 uSunColor;
      uniform float uNight;
      void main(){
        vec3 dir = normalize(vWorld);
        float h = dir.y;
        vec3 col = h > 0.0 ? mix(uHorizon, uTop, smoothstep(0.0, 0.8, h)) : mix(uHorizon, uBottom, smoothstep(0.0, -0.35, h));
        float sun = max(dot(dir, normalize(uSunDir)), 0.0);
        col += uSunColor * pow(sun, 380.0) * (1.0 - uNight * 0.35);
        col += uSunColor * pow(sun, 9.0) * 0.12;
        float band = sin(dir.y * 32.0 + uNight * 4.0) * 0.5 + 0.5;
        col *= 0.985 + band * 0.015;
        gl_FragColor = vec4(col, 1.0);
      }
    `}),r=new W(new ga(780,32,20),n);r.name=`sky`,e.add(r);let i=new W(new ga(9,16,10),new ti({color:0xffe6ac,fog:!1}));i.position.set(260,320,150),e.add(i);let a=new Cr,o=new Float32Array(1260);for(let e=0;e<420;e++){let t=Math.random()*Math.PI*2,n=.15+Math.random()*.85,r=Math.sqrt(1-n*n);o[e*3]=Math.cos(t)*r*700,o[e*3+1]=n*700,o[e*3+2]=Math.sin(t)*r*700}a.setAttribute(`position`,new cr(o,3));let s=new Vi({color:0xdfeee8,size:1.8,transparent:!0,opacity:0,depthWrite:!1,fog:!1}),c=new Ki(a,s);e.add(c);let l=Yu(),u=[];for(let t=0;t<10;t++){let t=new Jr(new Pr({map:l,color:0xffffff,transparent:!0,opacity:.55,depthWrite:!1,fog:!1})),n=Math.random()*Math.PI*2,r=160+Math.random()*360;t.position.set(Math.cos(n)*r,92+Math.random()*42,Math.sin(n)*r),t.scale.set(90+Math.random()*130,32+Math.random()*30,1),t.userData.speed=.7+Math.random()*1.2,e.add(t),u.push(t)}let d=new $a(0xd7f0e8,3360047,1.05);e.add(d);let f=new vo(0xb9d6c3,.25);e.add(f);let p=new _o(0xffe3b3,2);return p.position.set(80,140,55),p.castShadow=!0,p.shadow.mapSize.set(1024,1024),p.shadow.camera.near=1,p.shadow.camera.far=280,p.shadow.camera.left=-70,p.shadow.camera.right=70,p.shadow.camera.top=70,p.shadow.camera.bottom=-70,p.shadow.bias=-4e-4,p.shadow.normalBias=.02,e.add(p),e.add(p.target),e.fog=new On(0xb8cfbf,.0017),{sky:r,sun:i,stars:c,starMat:s,clouds:u,uniforms:t,sunLight:p,hemi:d,ambient:f,skyMat:n}}function Yu(){let e=ou(256,128),t=e.getContext(`2d`);t.clearRect(0,0,256,128);for(let e=0;e<10;e++){let e=40+Math.random()*176,n=48+Math.random()*38,r=20+Math.random()*38,i=t.createRadialGradient(e,n,0,e,n,r);i.addColorStop(0,`rgba(255,255,248,0.38)`),i.addColorStop(.55,`rgba(255,255,248,0.18)`),i.addColorStop(1,`rgba(255,255,248,0)`),t.fillStyle=i,t.beginPath(),t.ellipse(e,n,r*1.6,r*.62,0,0,Math.PI*2),t.fill()}let n=new Yi(e);return n.colorSpace=Je,n}function Xu(e,t,n,r,i){let a=Yl((Math.sin((t-6)/24*Math.PI*2)+.16)/.7,0,1),o=1-a,s=Math.max(0,1-Math.abs(t-18.1)/2.4)*a,c=Math.max(0,1-Math.abs(t-6.2)/2)*a,l=new U().setHSL(.52-a*.05,.3+(1-a)*.2,.13+a*.42),u=new U().setHSL(.14+a*.03,.35,.18+a*.58);s>0&&u.lerp(new U(0xe8a169),s*.5),c>0&&u.lerp(new U(0xd9d9bd),c*.35),(n===`rain`||n===`storm`)&&(l.lerp(new U(4085592),.5),u.lerp(new U(7571332),.45)),e.uniforms.uTop.value.copy(l),e.uniforms.uHorizon.value.copy(u),e.uniforms.uBottom.value.copy(u).multiplyScalar(.55),e.uniforms.uNight.value=o,e.starMat.opacity=o*(n===`clear`?.9:.22);let d=(t-6)/24*Math.PI*2,f=new B(Math.cos(d)*.8,Math.sin(d),.25).normalize();e.uniforms.uSunDir.value.copy(f),e.sun.position.copy(f).multiplyScalar(620).add(new B(0,0,0)),e.sun.visible=a>.02,e.sun.material.color.set(s>.2?0xffb069:0xfff0c2),e.sunLight.position.copy(f).multiplyScalar(150).add(r.position),e.sunLight.target.position.set(r.position.x,0,r.position.z),e.sunLight.target.updateMatrixWorld(),e.sunLight.intensity=.12+a*2,e.sunLight.color.set(s>.2?0xffc58a:0xfff0d4),e.hemi.intensity=.22+a*.85,e.hemi.color.set(n===`rain`?0x9bb8b0:0xd7f0e8),e.hemi.groundColor.set(2833194),e.ambient.intensity=.12+a*.18,e.fog=null;let p=e.sky.parent;p&&p.fog&&(p.fog.color.copy(u),p.fog.density=n===`storm`?.0025:n===`rain`?.0022:.00155),e.sky.position.copy(r.position);for(let t of e.clouds)t.position.x+=i*t.userData.speed,t.position.x>480&&(t.position.x=-480),t.position.z+=i*.15,t.material.opacity=.26+a*.42,t.material.color.set(n===`rain`||n===`storm`?0x9aa7a3:0xffffff);e.stars.position.copy(r.position)}function Zu(){let e=ou(384,384),t=e.getContext(`2d`),n=t.createImageData(384,384);for(let e=0;e<384;e++)for(let t=0;t<384;t++){let r=(t/383-.5)*q.size,i=(e/383-.5)*q.size,a=Y(r,i),o=zu(r,i),s=new U(uu[o[0].id].color),c=new U(uu[o[0].id].color2);s.lerp(c,ru(r*.02,i*.02,2)*.5),a<q.waterLevel&&s.lerp(new U(3830656),.85);let l=Yl(.78+(a+5)/150,.72,1.1);s.multiplyScalar(l),a>35&&s.lerp(new U(0xe4e8df),Yl((a-35)/80,0,.5));let u=(e*384+t)*4;n.data[u]=Math.round(Yl(s.r,0,1)*255),n.data[u+1]=Math.round(Yl(s.g,0,1)*255),n.data[u+2]=Math.round(Yl(s.b,0,1)*255),n.data[u+3]=255}t.putImageData(n,0,0),t.globalAlpha=.12;for(let e=0;e<700;e++){let e=Math.random()*384,n=Math.random()*384;t.fillStyle=Math.random()>.5?`#ffffff`:`#1d3a2f`,t.fillRect(e,n,1+Math.random()*3,1+Math.random()*2)}return t.globalAlpha=1,e}function Qu(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new Cr;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=$u(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=$u(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function $u(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new cr(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var ed=(()=>{let e=new hi(new Uint8Array([38,105,178,232,255]),5,1,re);return e.minFilter=f,e.magFilter=f,e.needsUpdate=!0,e})();function X(e,t={}){return new Oa({color:e,gradientMap:ed,...t})}function td(e,t=.7){return new ti({color:e,transparent:!0,opacity:t,blending:2,depthWrite:!1,side:2})}var nd=new Kt,rd=new Ct,id=new nn,ad=new B,od=new B;function Z(e,t,n=0,r=0,i=0,a=0,o=0,s=0,c=1,l=1,u=1){return{geo:e,color:t,x:n,y:r,z:i,rx:a,ry:o,rz:s,sx:c,sy:l,sz:u}}function sd(e){let t=[];for(let n of e){let e=n.geo.clone();id.set(n.rx||0,n.ry||0,n.rz||0),rd.setFromEuler(id),ad.set(n.sx||1,n.sy||1,n.sz||1),od.set(n.x||0,n.y||0,n.z||0),nd.compose(od,rd,ad),e.applyMatrix4(nd),e.index&&(e=e.toNonIndexed());let r=e.attributes.position.count,i=new U(n.color),a=new Float32Array(r*3);for(let e=0;e<r;e++)a[e*3]=i.r,a[e*3+1]=i.g,a[e*3+2]=i.b;if(e.setAttribute(`color`,new cr(a,3)),!e.attributes.uv){let t=new Float32Array(r*2);e.setAttribute(`uv`,new cr(t,2))}t.push(e)}let n=Qu(t,!1);return n.computeVertexNormals(),n}function cd(e,t={}){let n=new W(sd(e),X(0xffffff,{vertexColors:!0,...t}));return n.castShadow=!0,n.receiveShadow=!0,n}function Q(e,t,n,r=7){return new G(e,t,n,r)}function ld(e,t=10){return new ga(e,t,Math.max(6,Math.floor(t*.7)))}function $(e,t,n){return new $i(e,t,n)}function ud(e,t,n=7){return new ta(e,t,n)}function dd(e,t=0){return new fa(e,t)}function fd(){let e=new H,t=new H;e.add(t);let n=0xd7a57e,r=2567465,i=3110500,a=6177330,o=cd([Z(Q(.28,.33,.68,7),i,0,1.24,0),Z($(.58,.2,.34),a,0,1.02,0),Z($(.12,.58,.35),0xd8c9a0,0,1.28,.01),Z($(.64,.12,.37),i,0,1.48,0),Z(ld(.17,8),n,0,1.63,.02),Z($(.08,.1,.05),0xb9c7be,.24,1.17,.17),Z($(.26,.18,.12),2907986,0,1.14,-.24),Z($(.23,.16,.07),2247747,0,1.33,-.29),Z($(.18,.06,.025),7136975,.23,1.18,.2)]);t.add(o);let s=new W(o.geometry,new ti({color:660753,side:1}));s.scale.setScalar(1.028),t.add(s);let c=new H;c.position.set(0,1.72,.02),t.add(c);let l=cd([Z(ld(.27,12),n,0,.06,0,0,0,0,1,1.03,.96),Z(ld(.285,10),r,0,.17,-.02,0,0,0,1.01,.75,1.02),Z($(.12,.18,.12),r,-.24,.1,-.08,0,0,.18),Z($(.12,.18,.12),r,.24,.1,-.08,0,0,-.18),Z($(.3,.07,.06),r,0,.22,.23,.1,0,0),Z(ld(.034,6),1714468,-.095,.06,.245,0,0,0,1,1.2,.4),Z(ld(.034,6),1714468,.095,.06,.245,0,0,0,1,1.2,.4),Z($(.06,.025,.02),0xb37f66,0,-.035,.265)]);l.castShadow=!0,c.add(l);let u=new W(l.geometry,new ti({color:660753,side:1}));u.scale.setScalar(1.03),c.add(u);let d=new H;d.position.set(0,1.56,-.02),t.add(d);let f=cd([Z($(.5,.12,.16),0xd6a24d,0,0,0),Z($(.18,.5,.08),0xc79343,-.12,-.25,-.12,.18,0,.15),Z($(.16,.34,.07),0xe0b365,.1,-.17,-.15,.1,0,-.12)]);d.add(f);let p=[Z(Q(.105,.09,.64,6),4864814,0,-.32,0),Z(Q(.1,.085,.32,6),3099196,0,-.68,.02),Z($(.23,.14,.34),3157031,0,-.84,.08)],m=p.map(e=>({...e})),h=new H;h.position.set(-.16,.9,0),h.add(cd(p)),t.add(h);let g=new H;g.position.set(.16,.9,0),g.add(cd(m)),t.add(g);let _=[Z(Q(.09,.075,.58,6),n,0,-.3,0),Z(Q(.095,.085,.22,6),i,0,-.12,0),Z($(.16,.12,.17),a,0,-.6,0)],v=new H;v.position.set(-.35,1.5,0),v.add(cd(_)),t.add(v);let y=new H;y.position.set(.35,1.5,0);let b=_.map(e=>({...e}));y.add(cd(b)),t.add(y);let x=new H;x.position.set(0,-.62,.04),y.add(x);let S=new H;S.add(cd([Z($(.075,.74,.035),0xcbd5cd,0,-.46,0),Z(ud(.055,.18,4),0xdce8de,0,-.91,0,Math.PI,0,0),Z($(.26,.06,.09),0xc99d50,0,-.08,0),Z(Q(.045,.05,.22,6),6111277,0,.06,0),Z(ld(.06,6),0xe2b966,0,.18,0)])),x.add(S);let C=new H;C.add(cd([Z(Q(.035,.04,1.75,6),9203278,0,-.55,0),Z(ud(.11,.34,5),0xcbd5cd,0,-1.58,0,Math.PI,0,0),Z(ud(.12,.13,5),0xd8c9a0,0,-1.35,0,Math.PI,0,0),Z($(.16,.06,.06),0xc99d50,0,.28,0)])),x.add(C);let w=new H;w.add(cd([Z(Q(.05,.055,.9,6),7623478,0,-.48,0),Z($(.42,.32,.06),0xaeb8b1,.2,-.86,0,0,0,.18),Z(ud(.2,.26,4),0xd5ded6,.4,-.84,0,0,0,1.57),Z($(.12,.09,.1),5191719,0,-.06,0)])),x.add(w);let T=new H;T.position.set(0,-.57,.09),T.rotation.set(Math.PI/2,0,0),T.add(cd([Z(Q(.36,.36,.08,8),9203278,0,0,0,0,0,0),Z(Q(.31,.31,.09,8),0x9c7b52,0,0,0,0,0,0),Z(Q(.2,.2,.1,8),5664354,0,0,0,0,0,0),Z($(.08,.28,.12),0xd5a85e,0,0,.02),Z($(.28,.07,.12),0xd5a85e,0,0,.02)])),v.add(T);let E=new H;E.position.set(0,-.62,.04),E.rotation.set(0,0,0);let D=new _a(.46,.025,4,16,Math.PI*1.12);D.rotateZ(-Math.PI*.56);let O=new W(D,X(9068348));O.position.set(0,0,0),E.add(O);let k=new Cr().setFromPoints([new B(.02,-.46,0),new B(.02,.46,0)]);E.add(new zi(k,new ji({color:0xeadfc4}))),E.visible=!1,v.add(E);let A=new H;A.position.set(0,2.05,0);let j=X(0xc5823f,{side:2}),ee=X(3833713,{side:2}),M=new W(new ta(1.35,.5,4,1,!0),j);M.rotation.set(Math.PI/2,0,Math.PI/2),M.scale.set(1,1.5,.16),M.position.x=-1.1,A.add(M);let te=M.clone();te.material=ee,te.position.x=1.1,te.rotation.z=-Math.PI/2,A.add(te);let ne=new W(new G(.035,.035,3.1,5),X(5849388));ne.rotation.z=Math.PI/2,A.add(ne),A.visible=!1,t.add(A);let re=cd([Z($(.32,.45,.055),1586478,0,0,0),Z($(.24,.34,.06),2847848,0,0,.005),Z($(.14,.2,.065),8186068,0,.02,.01)]);return re.position.set(-.31,1.1,.22),re.rotation.set(.1,.1,-.12),t.add(re),{root:e,visual:t,torso:o,headGroup:c,head:l,leftArm:v,rightArm:y,leftLeg:h,rightLeg:g,weaponRoot:x,swordGroup:S,spearGroup:C,axeGroup:w,shieldGroup:T,bowGroup:E,glider:A,scarfPivot:d,slate:re,animTime:0,currentWeapon:`sword`,aiming:!1,gliding:!1,blocking:!1,tunicColor:i,update(e,t){this.animTime+=e;let n=this.animTime,r=t.speed>.35,i=Yl(t.speed/8,0,1.4),a=Math.sin(n*(r?9.5+i*3:1.6)),o=Math.sin(n*(r?9.5+i*3:1.6)+Math.PI),s=r?a*(.55+i*.25):0,c=r?o*(.55+i*.25):0,l=r?o*(.45+i*.3):.04+Math.sin(n*1.6)*.03,u=r?a*(.45+i*.3):.04+Math.sin(n*1.6+1)*.03,d=r?-.06-i*.08:Math.sin(n*1.4)*.012,f=r?Math.abs(Math.sin(n*8))*.04:Math.sin(n*1.6)*.018,p=0;if(this.visual.position.y=f,this.visual.rotation.z=r?Math.sin(n*8)*.018:0,this.visual.rotation.x=d,this.scarfPivot.rotation.x=-.1+(r?.35+Math.sin(n*8)*.12:Math.sin(n*1.8)*.08),this.scarfPivot.rotation.z=r?Math.sin(n*5)*.08:0,t.mounted&&(s=-1.15,c=-1.15,l=-.35,u=-.3,d=.03,this.visual.position.y=.15),t.swimming&&(d=.9,this.visual.position.y=.25+Math.sin(n*3)*.06,l=-2.1+Math.sin(n*5)*.6,u=-2.1+Math.sin(n*5+2.2)*.6,s=Math.sin(n*6)*.35,c=Math.sin(n*6+Math.PI)*.35),t.climbing&&(d=-.15,l=-2.5+Math.sin(n*5)*.5,u=-2.5+Math.sin(n*5+Math.PI)*.5,s=.5+Math.sin(n*5+1.2)*.3,c=.5+Math.sin(n*5+4.2)*.3,f=Math.sin(n*5)*.05),t.gliding&&(d=-.48,l=-1.15,u=-1.15,s=.25,c=-.12,f=.05,this.visual.position.y=.55),t.crouching&&(s=-.7,c=.7,d=.15,this.visual.position.y=-.22),t.attack>0){let e=1-Yl(t.attack/t.attackDuration,0,1),n=Math.sin(e*Math.PI),r=t.attackIndex%2==0?1:-1;u=-1.3-n*1.7*r,this.rightArm.rotation.y=-n*.8*r,this.rightArm.rotation.z=n*.25,d+=n*.16,p=n*.1*r}else this.rightArm.rotation.y=Ql(this.rightArm.rotation.y,0,12,e),this.rightArm.rotation.z=Ql(this.rightArm.rotation.z,0,12,e);t.blocking?(l=-1.35,this.leftArm.rotation.y=.7,this.leftArm.rotation.z=.2,d+=.12,s=-.2,c=.4):(this.leftArm.rotation.y=Ql(this.leftArm.rotation.y,0,12,e),this.leftArm.rotation.z=Ql(this.leftArm.rotation.z,0,12,e)),t.aiming&&(l=-1.4,this.leftArm.rotation.y=.18,this.leftArm.rotation.z=.12,u=-1.3,this.rightArm.rotation.y=-.55,d+=.02,p=0,s=-.1,c=.22),this.leftLeg.rotation.x=Ql(this.leftLeg.rotation.x,s,12,e),this.rightLeg.rotation.x=Ql(this.rightLeg.rotation.x,c,12,e),this.leftArm.rotation.x=Ql(this.leftArm.rotation.x,l,12,e),this.rightArm.rotation.x=Ql(this.rightArm.rotation.x,u,12,e),this.headGroup.rotation.y=Ql(this.headGroup.rotation.y,p+(t.lookYaw||0)*.12,8,e),this.headGroup.rotation.x=Ql(this.headGroup.rotation.x,t.aiming?-.08:0,8,e),this.swordGroup.visible=this.currentWeapon===`sword`,this.spearGroup.visible=this.currentWeapon===`spear`,this.axeGroup.visible=this.currentWeapon===`axe`,this.bowGroup.visible=!!t.aiming,this.shieldGroup.visible=!t.aiming&&this.currentWeapon!==`spear`,this.glider.visible=!!t.gliding,this.slate.visible=!t.gliding,this.scarfPivot.visible=!t.gliding},setWeapon(e){this.currentWeapon=e||`sword`},setArmor(e){this.tunicColor=e,this.torso.material.color.set(0xffffff),this.tunicColor=e}}}function pd(e=1,t=null){let n=t=>Math.abs(Math.sin(e*12.9898+t*78.233))%1,r=t?.tunic??[9198654,4681048,7693125,5004154,8342090][Math.floor(n(1)*5)],i=t?.skin??[0xd8a77f,0xb98362,0xe0b48d][Math.floor(n(2)*3)],a=t?.hair??[3287586,5982002,8088141,2959914][Math.floor(n(3)*4)],o=t?.cloth??[0xcbbd9c,9281150,0xd4b88a][Math.floor(n(4)*3)],s=new H,c=new H;s.add(c);let l=cd([Z(Q(.24,.31,.82,7),r,0,.85,0),Z($(.48,.1,.32),5061420,0,.48,0),Z(Q(.28,.25,.3,7),o,0,.3,0),Z(Q(.1,.09,.54,6),3945515,-.13,.2,0),Z(Q(.1,.09,.54,6),3945515,.13,.2,0),Z(Q(.08,.07,.46,6),i,-.31,.95,.02),Z(Q(.08,.07,.46,6),i,.31,.95,.02),Z(ld(.23,9),i,0,1.48,.02),Z(ld(.235,8),a,0,1.58,-.02,0,0,0,1.01,.65,1.01),Z($(.08,.04,.03),2826525,-.08,1.5,.23),Z($(.08,.04,.03),2826525,.08,1.5,.23),Z($(.24,.12,.05),o,0,1.34,.2)]);l.castShadow=!0,c.add(l);let u=new W(l.geometry,new ti({color:1120275,side:1}));u.scale.setScalar(1.025),c.add(u);let d=null;return n(5)>.4&&(d=new W(new ta(.4,.32,8),X(6771002)),d.position.y=1.78,d.rotation.z=.06,c.add(d)),s.userData={visual:c,body:l,phase:n(6)*6},s}function md(e){let t=new H,n=new H;t.add(n);let r=e.flying,i=e.boss,a=e.scale||1,o=e.color||0x9a4f3c,s=r?9269160:9268048,c=r?3220798:3483423,l=e.element===`ice`?0x9bdcff:e.element===`fire`?0xff8a4c:e.boss?7136975:0xcf6651,u,d,f=null,p=null,m=[];if(r){m.push(Z(dd(.52,1),2826805,0,1.25,0,0,0,0,1.15,.8,1.15)),m.push(Z(dd(.35,1),o,0,1.26,.02,0,0,0,1,.9,1)),m.push(Z(dd(.18,0),l,0,1.26,.28));for(let e=0;e<5;e++){let t=e*Math.PI*2/5;m.push(Z(ud(.12,.6,4),c,Math.cos(t)*.5,.98+Math.sin(e*2)*.12,Math.sin(t)*.5,Math.PI,t,0))}m.push(Z(ud(.1,.32,4),l,0,.78,.2,Math.PI,0,0))}else if(i){let r=e.id===`guardian_cryo`?6126467:e.id===`guardian_stasis`?6044466:e.id===`calamity`?2825264:5200203;m.push(Z(Q(.7,.95,2.2,7),r,0,2,0)),m.push(Z(dd(.68,0),r,0,3.3,0,0,0,0,1.1,.9,.95)),m.push(Z(dd(.35,0),r,0,3.85,.06)),m.push(Z($(.45,.18,.2),l,0,3.45,.64)),m.push(Z(dd(.24,0),l,0,3.5,.73)),m.push(Z(dd(.32,0),l,0,2.1,.56)),m.push(Z(Q(.28,.4,1.1,6),r,-.8,2.3,0)),m.push(Z(Q(.28,.4,1.1,6),r,.8,2.3,0)),m.push(Z(Q(.24,.34,.9,6),r,-.48,.6,0)),m.push(Z(Q(.24,.34,.9,6),r,.48,.6,0));for(let e=0;e<4;e++){let t=e*Math.PI/2+Math.PI/4;m.push(Z(ud(.2,.8,4),l,Math.cos(t)*.65,2.4+Math.sin(e)*.3,Math.sin(t)*.65,0,t,.3))}m.push(Z(ud(.16,.5,5),r,-.3,4.15,0,0,0,-.3)),m.push(Z(ud(.16,.5,5),r,.3,4.15,0,0,0,.3)),u=X(0xffffff,{vertexColors:!0});let i=new W(sd(m),u);i.castShadow=!0,n.add(i);let a=new W(i.geometry,new ti({color:791568,side:1}));a.scale.setScalar(1.02),n.add(a),f=new H,f.position.set(-.95,2.9,0),f.add(cd([Z(Q(.23,.3,1.1,6),r,0,-.45,0),Z(dd(.33,0),r,0,-1.05,0),Z(dd(.17,0),l,0,-1.05,.25)])),n.add(f),p=new H,p.position.set(.95,2.9,0),p.add(cd([Z(Q(.23,.3,1.1,6),r,0,-.45,0),Z(dd(.33,0),r,0,-1.05,0),Z(dd(.17,0),l,0,-1.05,.25)])),n.add(p),d=new ti({color:l});let o=new W(new _a(1.05,.035,5,28),d);o.rotation.x=Math.PI/2,o.position.y=2.2,n.add(o),t.userData.aura=o}else{let t=e.id===`brute`?5519407:o;m.push(Z(Q(.34,.42,.9,6),t,0,1.05,0)),m.push(Z($(.58,.16,.4),c,0,.68,0)),m.push(Z(Q(.17,.14,.55,6),s,0,1.52,.01)),m.push(Z(ld(.25,9),s,0,1.79,.01)),m.push(Z($(.44,.18,.25),c,0,1.89,-.04)),m.push(Z(ud(.09,.34,5),0xc8bda2,-.24,1.97,.02,0,0,.5)),m.push(Z(ud(.09,.34,5),0xc8bda2,.24,1.97,.02,0,0,-.5)),m.push(Z($(.4,.13,.2),2957596,0,1.76,.19)),m.push(Z(ld(.04,6),l,-.1,1.8,.24)),m.push(Z(ld(.04,6),l,.1,1.8,.24)),m.push(Z(Q(.13,.11,.6,6),s,-.34,1.3,.02)),m.push(Z(Q(.13,.11,.6,6),s,.34,1.3,.02)),m.push(Z(Q(.12,.1,.7,6),4929836,-.18,.32,0)),m.push(Z(Q(.12,.1,.7,6),4929836,.18,.32,0)),m.push(Z($(.26,.13,.4),2958624,-.18,0,.06)),m.push(Z($(.26,.13,.4),2958624,.18,0,.06)),m.push(Z(Q(.38,.4,.16,7),5916471,0,1.36,0,0,0,Math.PI/2)),u=X(0xffffff,{vertexColors:!0});let r=new W(sd(m),u);r.castShadow=!0,n.add(r);let i=new W(r.geometry,new ti({color:1054224,side:1}));i.scale.setScalar(1.025),n.add(i),p=new H,p.position.set(.38,1.5,0);let a=[];if(e.ranged){let e=new _a(.34,.022,4,12,Math.PI*1.05);e.rotateZ(-Math.PI*.525);let t=new W(e,X(7360566));t.position.set(0,-.4,.06),p.add(t),p.add(cd([Z(Q(.075,.065,.54,6),s,0,-.28,0)]))}else{a.push(Z(Q(.05,.055,.9,5),7229752,0,-.45,.1)),e.id===`brute`?(a.push(Z($(.5,.32,.12),0x9a8b75,.2,-.82,.1,0,0,.2)),a.push(Z(ud(.16,.28,4),0xc5c9bc,.45,-.84,.1,0,0,1.57))):(a.push(Z($(.09,.6,.05),0xc4c7b7,.05,-.85,.14)),a.push(Z($(.22,.06,.1),0x9b7b4d,0,-.55,.1)));let t=cd([Z(Q(.08,.07,.5,6),s,0,-.27,0),...a]);p.add(t)}n.add(p),f=new H,f.position.set(-.38,1.5,0),f.add(cd([Z(Q(.08,.07,.5,6),s,0,-.27,0)])),n.add(f),e.id===`brute`&&(f.scale.setScalar(1.2),p.scale.setScalar(1.2))}return n.scale.setScalar(a),t.userData={visual:n,armL:f,armR:p,coreMat:d,bodyMat:u,config:e,phase:Math.random()*10},t}function hd(e=8214073){let t=new H,n=new H;t.add(n);let r=4008478,i=cd([Z(Q(.42,.48,1.45,8),e,0,1.18,0,Math.PI/2,0,0),Z(ld(.44,9),e,0,1.24,-.72),Z(ld(.4,8),e,0,1.16,.7),Z(Q(.2,.26,.9,7),e,0,1.65,.86,.55,0,0),Z(ld(.26,9),e,0,1.99,1.17,0,0,0,.82,1.1,1.35),Z($(.35,.18,.48),e,0,1.9,1.42),Z($(.05,.22,.1),3023644,-.15,1.96,1.53),Z($(.05,.22,.1),3023644,.15,1.96,1.53),Z(ld(.04,5),1643536,-.1,2.05,1.38),Z(ld(.04,5),1643536,.1,2.05,1.38),Z($(.42,.1,.5),r,0,1.63,.08),Z($(.34,.16,.26),0xcbb98e,0,1.72,.06),Z(Q(.07,.1,.9,6),r,0,1.3,-1.02,.45,0,0),Z(ud(.12,.5,5),r,0,.98,-1.38,Math.PI*.2,0,0)]);i.castShadow=!0,n.add(i);let a=new W(i.geometry,new ti({color:1119246,side:1}));a.scale.setScalar(1.02),n.add(a);let o=[];for(let t of[[-.3,.82,-.55],[.3,.82,-.55],[-.3,.82,.52],[.3,.82,.52]]){let i=new H;i.position.set(...t),i.add(cd([Z(Q(.09,.07,.6,5),e,0,-.3,0),Z(Q(.07,.06,.35,5),r,0,-.75,0),Z($(.18,.1,.23),2760987,0,-.93,.04)])),n.add(i),o.push(i)}return t.userData={visual:n,legs:o,body:i,phase:Math.random()*10},t}function gd(e,t=0xb58b62){let n=new H,r=new H;n.add(r);let i=1.4;e===`deer`?(r.add(cd([Z(Q(.3,.36,.9,7),t,0,.95,0,Math.PI/2,0,0),Z(Q(.14,.18,.65,6),t,0,1.3,.42,.4,0,0),Z(ld(.2,8),t,0,1.56,.64,0,0,0,.85,1.05,1.15),Z(ud(.05,.4,4),7163444,-.12,1.78,.62,0,0,.3),Z(ud(.05,.4,4),7163444,.12,1.78,.62,0,0,-.3),Z(ud(.03,.24,4),7163444,-.24,1.82,.6,0,0,.7),Z(ud(.03,.24,4),7163444,.24,1.82,.6,0,0,-.7),Z(Q(.06,.045,.62,5),5126954,-.2,.31,-.25),Z(Q(.06,.045,.62,5),5126954,.2,.31,-.25),Z(Q(.06,.045,.62,5),5126954,-.2,.31,.28),Z(Q(.06,.045,.62,5),5126954,.2,.31,.28),Z($(.22,.18,.06),0xe7ddc8,0,1.06,.42,0,0,0)])),i=1.5):e===`boar`?(r.add(cd([Z(dd(.55,1),t,0,.8,0,0,0,0,1.25,.9,1.55),Z(dd(.3,1),6178618,0,.9,.75,0,0,0,1,.9,1.1),Z($(.2,.14,.18),4534825,0,.74,1.04),Z(ud(.05,.22,4),0xe4d7bb,-.12,.8,.98,0,0,.5),Z(ud(.05,.22,4),0xe4d7bb,.12,.8,.98,0,0,-.5),Z(ud(.06,.2,4),6178618,-.2,1.08,.6),Z(ud(.06,.2,4),6178618,.2,1.08,.6),Z(Q(.08,.06,.42,5),4075303,-.32,.2,-.32),Z(Q(.08,.06,.42,5),4075303,.32,.2,-.32),Z(Q(.08,.06,.42,5),4075303,-.32,.2,.36),Z(Q(.08,.06,.42,5),4075303,.32,.2,.36)])),i=1):(r.add(cd([Z(dd(.3,1),t,0,.95,0,0,0,0,.9,.9,1.2),Z(Q(.07,.06,.65,5),t,0,1.35,.22,.25,0,0),Z(ld(.15,7),t,0,1.68,.3),Z(ud(.05,.3,4),0xd6b25e,0,1.7,.46,Math.PI/2,0,0),Z(Q(.035,.025,.72,4),3879465,-.12,.36,0),Z(Q(.035,.025,.72,4),3879465,.12,.36,0)])),i=1.3);let a=r.children[0];return a.castShadow=!0,n.userData={visual:r,phase:Math.random()*10,headY:i},n}function _d(e){let t=[];if(e===`broadleaf`)t.push(Z(Q(.26,.42,3.2,6),6309167,0,1.6,0)),t.push(Z(Q(.12,.2,1.5,5),7163701,.35,2.7,.15,0,0,-.55)),t.push(Z(dd(1.5,1),5147214,0,4,0,0,0,0,1.15,.9,1.05)),t.push(Z(dd(1.1,1),6200151,-.9,3.65,.2,0,0,0,1,.8,.95)),t.push(Z(dd(1,1),4357196,.95,3.85,-.3,0,0,0,1.05,.8,1)),t.push(Z(dd(.8,1),7579998,.1,4.85,.1));else if(e===`pine`)t.push(Z(Q(.2,.36,3,6),4929065,0,1.5,0)),t.push(Z(ud(1.5,2.4,7),3103304,0,3.2,0)),t.push(Z(ud(1.25,2.1,7),3894099,0,4.4,0)),t.push(Z(ud(.9,1.8,7),4684380,0,5.5,0)),t.push(Z(ud(.55,1.2,7),5671784,0,6.5,0));else if(e===`willow`){t.push(Z(Q(.25,.4,3,6),6047795,0,1.5,0)),t.push(Z(dd(1.4,1),5078356,0,3.6,0,0,0,0,1.2,.75,1.1));for(let e=0;e<7;e++){let n=e*Math.PI*2/7;t.push(Z(ud(.22,2,4),7182178,Math.cos(n)*1.1,2.6,Math.sin(n)*1.1,Math.PI,n,.2))}}else if(e===`palm`){t.push(Z(Q(.16,.28,4.2,6),8872765,0,2.1,0,0,0,.08));for(let e=0;e<6;e++){let n=e*Math.PI*2/6;t.push(Z(ud(.22,2.1,4),6261840,Math.cos(n)*.8,4.3,Math.sin(n)*.8,Math.PI/2.3,n,.45))}t.push(Z(ld(.28,6),0xb1884f,.1,4,.1))}else t.push(Z(Q(.18,.36,3.4,5),5326136,0,1.7,0)),t.push(Z(Q(.1,.16,1.8,4),5326136,.55,2.7,.1,0,0,-.7)),t.push(Z(Q(.08,.13,1.4,4),5326136,-.5,2.9,-.1,0,0,.65));let n=sd(t);return n.computeBoundingSphere(),n}function vd(){return sd([Z(dd(1,0),9079674,0,.55,0,.2,.4,.1,1.4,.8,1.1),Z(dd(.6,0),7829865,.8,.35,.2,0,0,.3,1.1,.7,.9),Z(dd(.45,0),0x989a86,-.7,.28,-.3,.2,.6,0,1,.6,.8)])}function yd(){let e=[],t=[],n=(n,r,i,a,o,s)=>{let c=Math.cos(o)*a,l=Math.sin(o)*a,u=new U(s);e.push(n-c,0,r-l,n+c,0,r+l,n,i,r);for(let e=0;e<3;e++)t.push(u.r,u.g,u.b)};n(0,0,.65,.04,.2,9419361),n(.12,.05,.48,.035,1.3,7709522),n(-.1,.08,.55,.04,2.5,0x9bc46b);let r=new Cr;return r.setAttribute(`position`,new dr(e,3)),r.setAttribute(`color`,new dr(t,3)),r.computeVertexNormals(),r}function bd(e=0xf0cf6a){let t=new G(.015,.02,.35,4);t.translate(0,.175,0);let n=new ga(.07,5,4);return n.translate(0,.37,0),sd([Z(t,6195791),Z(n,e),Z(new ga(.03,4,3),0xf3e6ae,0,.4,.03)])}function xd(e=7136975,t=1.5){let n=document.createElement(`canvas`);n.width=n.height=64;let r=n.getContext(`2d`),i=r.createRadialGradient(32,32,0,32,32,32),a=new U(e);i.addColorStop(0,`rgba(${Math.round(a.r*255)},${Math.round(a.g*255)},${Math.round(a.b*255)},0.9)`),i.addColorStop(.25,`rgba(${Math.round(a.r*255)},${Math.round(a.g*255)},${Math.round(a.b*255)},0.35)`),i.addColorStop(1,`rgba(${Math.round(a.r*255)},${Math.round(a.g*255)},${Math.round(a.b*255)},0)`),r.fillStyle=i,r.fillRect(0,0,64,64);let o=new Yi(n);o.colorSpace=Je;let s=new Jr(new Pr({map:o,transparent:!0,blending:2,depthWrite:!1}));return s.scale.setScalar(t),s}var Sd=class{constructor(e,t,n,r,i={}){this.game=e,this.type=t,this.config=wu[t]||wu.scavenger,this.id=i.id||`enemy-${Math.random().toString(36).slice(2,9)}`,this.campId=i.campId||null,this.trialId=i.trialId||null,this.isBoss=!!this.config.boss,this.maxHp=i.hp||this.config.hp,this.hp=this.maxHp,this.damage=this.config.damage,this.alive=!0,this.aggro=!1,this.home=new B(n,0,r),this.group=md(this.config),this.group.position.set(n,e.env.heightAt(n,r),r),this.visual=this.group.userData.visual,this.bodyMat=this.group.userData.bodyMat,this.armL=this.group.userData.armL,this.armR=this.group.userData.armR,this.coreMat=this.group.userData.coreMat,this.state=`idle`,this.windup=0,this.cooldown=1+Math.random()*1.6,this.stunTimer=0,this.flashTimer=0,this.hitFlash=0,this.phase=Math.random()*10,this.wanderAngle=Math.random()*Math.PI*2,this.wanderTimer=2+Math.random()*4,this.desiredYaw=Math.random()*Math.PI*2,this.speed=this.config.speed,this.leash=i.leash||38,this.spawnPoint=this.home.clone(),this.headY=(this.config.height||1.7)*(this.config.scale||1),this.bodyRadius=.55*(this.config.scale||1),this.lastGround=0,this.stasisTimer=0,this.stasisImpulse=0,this.burnTimer=0,this.burnTick=0,this.frozenTimer=0,this.spawnDelay=i.spawnDelay||0,this.deadTimer=0,this.aggroShown=!1,this.bossPattern=null,this.patternCooldown=2.5,this.phaseTwo=!1,this.telegraphs=[],this.chargeTimer=0,this.chargeDir=new B,this.introTimer=this.isBoss?1.1:0,this.arenaCenter=i.arenaCenter||null,this.arenaRadius=i.arenaRadius||26,this.final=!!this.config.final,this.arena=i.arena,this.group.traverse(e=>{e.isMesh&&(e.castShadow=!0)}),this.snapToGround(),e.scene.add(this.group)}snapToGround(){let e=this.game.env.heightAt(this.group.position.x,this.group.position.z);this.lastGround=e,this.config.flying?this.group.position.y=e+1.75+Math.sin(this.phase)*.3:this.group.position.y=e}get position(){return this.group.position}getCenter(){return new B(this.group.position.x,this.group.position.y+(this.headY||1.5)*.55,this.group.position.z)}update(e){if(!this.alive){this.deadTimer>0&&(this.deadTimer-=e,this.visual.position.y+=e*.7,this.visual.scale.multiplyScalar(Math.max(.9,1-e*1.2)),this.group.rotation.z+=e*.7,this.deadTimer<=0&&this.remove());return}if(this.game.paused)return;let t=this.game.player;if(!t||t.dead){this.updateIdle(e);return}if(this.spawnDelay>0){this.spawnDelay-=e;return}if(this.introTimer>0){this.introTimer-=e,this.visual.rotation.y=Math.sin(performance.now()*.02)*.1,this.isBoss&&this.updateBossVisual(e);return}if(this.flashTimer=Math.max(0,this.flashTimer-e),this.bodyMat&&(this.flashTimer>0?this.bodyMat.emissive.setHex(8004120):this.bodyMat.emissive.setHex(0)),this.stunTimer>0){this.stunTimer-=e,this.visual.rotation.z=Math.sin(performance.now()*.02)*.08,this.updateFlying(e);return}if(this.visual.rotation.z=Ql(this.visual.rotation.z,0,10,e),this.burnTimer>0&&(this.burnTimer-=e,this.burnTick+=e,this.burnTick>.8&&(this.burnTick=0,this.takeDamage(2.4,{element:`fire`,noAggro:!1}),this.game.spawnFireBurst(this.group.position,.35))),this.frozenTimer>0&&(this.frozenTimer-=e),this.stasisTimer>0){this.stasisTimer-=e,this.stasisTimer<=0&&(this.takeDamage(this.stasisImpulse*.35+2,{}),this.group.position.x+=this.chargeDir.x*Math.min(8,this.stasisImpulse*.5),this.group.position.z+=this.chargeDir.z*Math.min(8,this.stasisImpulse*.5),this.stasisImpulse=0,this.game.spawnHitBurst(this.group.position,0x9bdcff)),this.updateFlying(e);return}let n=this.group.position.distanceTo(t.position),r=t.crouching?.48:1,i=1-Math.min(.45,t.stealthBuff*.25),a=this.game.isNight&&this.game.isNight()?1.22:1,o=this.config.detect*r*i*a;!this.aggro&&n<o&&!this.isBoss&&(this.aggro=!0,this.aggroShown||(this.aggroShown=!0,this.game.onEnemyAggro(this))),this.isBoss&&(this.aggro=!0),this.aggro&&n>this.leash&&!this.isBoss&&(this.aggro=!1,this.state=`idle`),this.isBoss?this.updateBoss(e,n):this.aggro?this.updateCombat(e,n):this.updateIdle(e),this.updateFlying(e),this.updateAnimation(e),(this.final||this.isBoss)&&this.game.ui.setBossHealth(this)}updateFlying(e){if(this.config.flying){let e=this.game.env.heightAt(this.group.position.x,this.group.position.z);this.group.position.y=e+1.75+Math.sin(performance.now()*.002+this.phase)*.35}else if(!this.isBoss)this.snapToGround();else{let t=this.game.env.heightAt(this.group.position.x,this.group.position.z);this.group.position.y=Ql(this.group.position.y,t,15,e)}}updateIdle(e){if(this.wanderTimer-=e,this.wanderTimer<=0&&(this.wanderTimer=2.5+Math.random()*4,this.wanderAngle=Math.random()*Math.PI*2,this.state=Math.random()>.45?`wander`:`idle`),this.state===`wander`){let t=this.config.speed*.25,n=this.group.position.x+Math.sin(this.wanderAngle)*t*e,r=this.group.position.z+Math.cos(this.wanderAngle)*t*e;Math.hypot(n-this.home.x,r-this.home.z)<8&&!this.game.isWaterAt(n,r)?(this.group.position.x=n,this.group.position.z=r,this.desiredYaw=this.wanderAngle):this.state=`idle`}this.group.rotation.y=$l(this.group.rotation.y,this.desiredYaw,1-Math.exp(-3*e)),this.updateAnimation(e),this.visual.position.y=Math.sin(performance.now()*.0015+this.phase)*.03}updateCombat(e,t){let n=this.game.player,r=new B(n.position.x-this.group.position.x,0,n.position.z-this.group.position.z),i=Math.atan2(r.x,r.z);this.desiredYaw=i,this.cooldown-=e;let a=this.config.ranged,o=this.config.attackRange;if(this.windup>0){this.windup-=e,this.group.rotation.y=$l(this.group.rotation.y,i,1-Math.exp(-12*e)),this.windup<=0&&this.executeAttack(t);return}let s=0,c=this.config.speed;if(a){if(s=t>o*.78?1:t<o*.34?-.7:0,t<o&&this.cooldown<=0){this.startWindup(.7+Math.random()*.3);return}}else if(t>o-.4?s=1:t<o-1.2&&(s=-.2),t<=o+.6&&this.cooldown<=0){this.startWindup(this.config.windup);return}if(s!==0){let n=this.group.position.x+r.x/(t||1)*c*s*e,i=this.group.position.z+r.z/(t||1)*c*s*e;(!this.game.isWaterAt(n,i)||this.config.flying)&&(this.group.position.x=n,this.group.position.z=i)}else if(t<o+2){let t=Math.sin(performance.now()*.001+this.phase)*.4,n=this.group.position.x+Math.cos(i)*t*e,r=this.group.position.z-Math.sin(i)*t*e;(!this.game.isWaterAt(n,r)||this.config.flying)&&(this.group.position.x=n,this.group.position.z=r)}this.group.rotation.y=$l(this.group.rotation.y,i,1-Math.exp(-8*e))}startWindup(e){this.windup=e,this.state=`windup`,this.game.audio.attack(this.type===`brute`?`axe`:`sword`)}executeAttack(e){let t=this.game.player;if(this.cooldown=this.config.cooldown*(.8+Math.random()*.4),this.config.ranged)this.game.spawnEnemyProjectile(this,this.config.element||`normal`),this.game.audio.bow();else{let e=this.group.position.distanceTo(t.position),n=new B(t.position.x-this.group.position.x,0,t.position.z-this.group.position.z).normalize(),r=new B(Math.sin(this.group.rotation.y),0,Math.cos(this.group.rotation.y));e<=this.config.attackRange+.9&&r.dot(n)>-.2&&(t.takeDamage(this.damage/10,this,`${this.config.name}的攻击`),this.game.spawnHitBurst(t.position.clone().add(new B(0,1.2,0)),0xff7263))}this.state=`combat`,this.visual.rotation.z=0}takeDamage(e,t={}){if(!this.alive)return;let n=e;this.frozenTimer>0&&(n*=1.35),t.element===`fire`&&this.config.element===`ice`&&(n*=1.35),t.element===`ice`&&this.config.element===`fire`&&(n*=1.35),this.isBoss&&(n*=.72),this.hp-=n,this.stasisTimer>0&&(this.stasisImpulse+=e*.7),this.flashTimer=.12,t.noAggro||(this.aggro=!0),t.stasis&&(this.stasisTimer=3.2,this.stasisImpulse+=e*.8,this.chargeDir.set(Math.sin(this.group.rotation.y),0,Math.cos(this.group.rotation.y))),t.ice&&(this.frozenTimer=1.4),t.fire&&(this.burnTimer=Math.max(this.burnTimer||0,3.2)),t.stagger&&!this.isBoss&&this.stagger(t.stagger),this.game.spawnHitBurst(this.getCenter(),t.color||0xffd39a),this.hp<=0?this.die():this.isBoss&&this.game.ui.setBossHealth(this),!this.aggro&&!this.isBoss&&this.game.onEnemyAggro(this)}stagger(e){this.alive&&(this.stunTimer=Math.max(this.stunTimer,e*(this.isBoss?.4:1)),this.windup=0)}die(){this.alive&&(this.alive=!1,this.hp=0,this.deadTimer=1.25,this.aggro=!1,this.game.audio.hit(!0),this.game.spawnDeathBurst(this.group.position.clone().add(new B(0,1.2,0)),this.config.color||0xffffff),this.game.onEnemyKilled(this),this.isBoss&&this.game.onBossDefeated(this))}remove(){this.game.scene.remove(this.group),this.group.traverse(e=>{e.geometry&&e.geometry.dispose?.(),e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.dispose?.()):e.material.dispose?.())}),this.game.removeEnemy(this)}updateAnimation(e){let t=performance.now()*.001+this.phase,n=this.aggro||this.state===`wander`;if(this.config.flying)this.visual.rotation.y+=e*.7,this.visual.position.y=Math.sin(t*1.4)*.14;else if(this.visual.position.y=n?Math.abs(Math.sin(t*7))*.05:Math.sin(t*1.3)*.02,this.armL&&this.armR){let r=n?Math.sin(t*7)*.35:Math.sin(t*1.4)*.03;this.armL.rotation.x=r,this.armR.rotation.x=-r,this.windup>0?(this.armR.rotation.x=-2.1,this.armR.rotation.z=.35):this.armR.rotation.z=Ql(this.armR.rotation.z,0,8,e)}this.coreMat&&this.coreMat.color.setHSL(t*.05%1,.6,.6),this.group.userData.aura&&(this.group.userData.aura.rotation.z+=e*.4)}updateBossVisual(e){this.group.userData.aura&&(this.group.userData.aura.rotation.z+=e*.7),this.visual.position.y=Math.sin(performance.now()*.002)*.08}updateBoss(e,t){let n=this.game.player,r=new B(n.position.x-this.group.position.x,0,n.position.z-this.group.position.z),i=Math.atan2(r.x,r.z);if(this.desiredYaw=i,this.group.rotation.y=$l(this.group.rotation.y,i,1-Math.exp(-5*e)),this.updateTelegraphs(e),!this.phaseTwo&&this.hp<this.maxHp*.5&&(this.phaseTwo=!0,this.speed*=1.2,this.game.ui.toast(`${this.config.name} 进入了狂暴状态`,`bad`),this.game.audio.thunder()),this.chargeTimer>0){this.chargeTimer-=e;let t=this.group.position.x+this.chargeDir.x*10*e,r=this.group.position.z+this.chargeDir.z*10*e;this.arenaCenter?Math.hypot(t-this.arenaCenter.x,r-this.arenaCenter.z)<this.arenaRadius&&(this.group.position.x=t,this.group.position.z=r):(this.group.position.x=t,this.group.position.z=r),this.group.position.distanceTo(n.position)<2.3&&!this.chargeHit&&(this.chargeHit=!0,n.takeDamage(this.damage/8,this,`${this.config.name}的冲撞`)),this.updateAnimation(e)}else if(this.patternCooldown-=e,this.patternCooldown<=0)this.chooseBossPattern(t,r);else{if(t>this.config.attackRange-.2){let n=this.group.position.x+r.x/(t||1)*this.speed*e,i=this.group.position.z+r.z/(t||1)*this.speed*e;this.arenaCenter?Math.hypot(n-this.arenaCenter.x,i-this.arenaCenter.z)<this.arenaRadius-1.5&&(this.group.position.x=n,this.group.position.z=i):(this.group.position.x=n,this.group.position.z=i)}else this.cooldown<=0&&(this.cooldown=2.4,this.game.bossSlam(this,n));this.cooldown-=e,this.updateAnimation(e)}}chooseBossPattern(e,t){let n=Math.random();if(this.patternCooldown=(this.phaseTwo?1.8:2.8)+Math.random()*.7,n<.34){let e=this.game.player.position.clone(),t=this.phaseTwo?5.5:4.4;this.game.bossSlamAt(this,e,t,1.05),this.cooldown=2.2}else n<.68?(this.game.bossRadial(this,this.phaseTwo?10:7),this.cooldown=2.2):(this.chargeDir.copy(t).normalize(),this.chargeTimer=.65,this.chargeHit=!1,this.game.bossTelegraphLine(this,this.chargeDir,10),this.cooldown=2.4)}updateTelegraphs(e){for(let t of this.telegraphs)t.life-=e,t.mesh.scale.setScalar(1+(1-t.life/t.max)*.15),t.mesh.material&&(t.mesh.material.opacity=Math.max(0,t.life/t.max)*.5),t.life<=0&&(this.game.scene.remove(t.mesh),t.mesh.geometry?.dispose(),t.mesh.material?.dispose());this.telegraphs=this.telegraphs.filter(e=>e.life>0)}},Cd=class{constructor(e,t,n,r){this.game=e,this.kind=t,this.config=Tu.find(e=>e.id===t)||Tu[0],this.group=gd(this.kind,this.config.color),this.group.scale.setScalar(this.config.scale),this.group.position.set(n,e.env.heightAt(n,r),r),this.hp=this.config.hp,this.maxHp=this.hp,this.alive=!0,this.fleeing=!1,this.speed=this.kind===`boar`?3.1:4.6,this.home=new B(n,0,r),this.wanderAngle=Math.random()*Math.PI*2,this.wanderTimer=1+Math.random()*3,this.phase=Math.random()*10,this.flashTimer=0,this.deadTimer=0,this.desiredYaw=this.wanderAngle,this.headY=(this.group.userData.headY||1.2)*this.config.scale,this.id=`animal-`+Math.random().toString(36).slice(2,8),this.group.traverse(e=>{e.isMesh&&(e.castShadow=!0)}),e.scene.add(this.group)}get position(){return this.group.position}update(e){if(!this.alive){this.deadTimer>0&&(this.deadTimer-=e,this.group.rotation.z+=e*.8,this.deadTimer<=0&&this.remove());return}if(this.game.paused)return;let t=this.game.player;if((t?this.group.position.distanceTo(t.position):999)<11||this.fleeing){this.fleeing=!0;let n=new B(this.group.position.x-t.position.x,0,this.group.position.z-t.position.z).normalize(),r=this.group.position.x+n.x*this.speed*e,i=this.group.position.z+n.z*this.speed*e;this.game.isWaterAt(r,i)||(this.group.position.x=r,this.group.position.z=i,this.desiredYaw=Math.atan2(n.x,n.z))}else{this.wanderTimer-=e,this.wanderTimer<=0&&(this.wanderTimer=2+Math.random()*4,this.wanderAngle=Math.random()*Math.PI*2);let t=this.group.position.x+Math.sin(this.wanderAngle)*.5*e,n=this.group.position.z+Math.cos(this.wanderAngle)*.5*e;Math.hypot(t-this.home.x,n-this.home.z)<14&&!this.game.isWaterAt(t,n)&&(this.group.position.x=t,this.group.position.z=n,this.desiredYaw=this.wanderAngle)}this.group.position.y=this.game.env.heightAt(this.group.position.x,this.group.position.z),this.group.rotation.y=$l(this.group.rotation.y,this.desiredYaw,1-Math.exp(-5*e));let n=performance.now()*.001+this.phase;this.group.userData.visual.position.y=Math.abs(Math.sin(n*7))*.06,this.flashTimer>0&&(this.flashTimer-=e)}takeDamage(e,t={}){this.alive&&(this.hp-=e,this.flashTimer=.15,this.fleeing=!0,this.game.spawnHitBurst(new B(this.group.position.x,this.group.position.y+this.headY*.7,this.group.position.z),0xd4a373),this.hp<=0&&(this.alive=!1,this.deadTimer=1.1,this.game.onAnimalKilled(this)))}remove(){this.game.scene.remove(this.group),this.game.removeAnimal(this)}},wd=class{constructor(e,t,n,r=8214073){this.game=e,this.group=hd(r),this.group.position.set(t,e.env.heightAt(t,n),n),this.home=new B(t,0,n),this.mounted=!1,this.phase=Math.random()*10,this.wanderAngle=Math.random()*Math.PI*2,this.wanderTimer=2,this.id=`horse-`+Math.random().toString(36).slice(2,7),this.name=`马匹`,this.group.traverse(e=>{e.isMesh&&(e.castShadow=!0)}),e.scene.add(this.group)}updateIdle(e){if(this.mounted)return;let t=this.game.player;if((t?this.group.position.distanceTo(t.position):999)<5)return;this.wanderTimer-=e,this.wanderTimer<=0&&(this.wanderTimer=3+Math.random()*5,this.wanderAngle=Math.random()*Math.PI*2);let n=this.group.position.x+Math.sin(this.wanderAngle)*.6*e,r=this.group.position.z+Math.cos(this.wanderAngle)*.6*e;Math.hypot(n-this.home.x,r-this.home.z)<12&&!this.game.isWaterAt(n,r)&&(this.group.position.x=n,this.group.position.z=r,this.group.rotation.y=$l(this.group.rotation.y,this.wanderAngle,1-Math.exp(-2*e))),this.group.position.y=this.game.env.heightAt(this.group.position.x,this.group.position.z),this.group.userData.visual.position.y=Math.sin(performance.now()*.001+this.phase)*.02,this.group.userData.legs.forEach(e=>{e.rotation.x=0})}updateRidden(e,t){this.mounted=!0,this.group.position.set(t.position.x,t.position.y-1.48,t.position.z),this.group.rotation.y=t.yaw;let n=Math.hypot(t.velocity.x,t.velocity.z),r=performance.now()*.001+this.phase;this.group.userData.legs.forEach((e,t)=>{e.rotation.x=Math.sin(r*(6+n)+(t%2==0?0:Math.PI))*Yl(n/9,0,.8)}),this.group.userData.visual.position.y=n>1?Math.abs(Math.sin(r*8))*.08:0}placeNear(e,t){let n=this.game.env.heightAt(e,t);this.group.position.set(e,n,t),this.home.set(e,0,t),this.mounted=!1}},Td=(e,t,n)=>new B(e,t,n),Ed=class{constructor(){this.parts=[],this.glowParts=[]}add(e,t,n=0,r=0,i=0,a=0,o=0,s=0,c=1,l=1,u=1,d=!1){(d?this.glowParts:this.parts).push(Z(e,t,n,r,i,a,o,s,c,l,u))}box(e,t,n,r,i,a,o,s=0,c=!1){this.add(new $i(e,t,n),r,i,a,o,0,s,0,1,1,1,c)}cyl(e,t,n,r,i,a,o,s,c=0,l=0,u=0,d=!1){this.add(new G(e,t,n,r),i,a,o,s,c,l,u,1,1,1,d)}cone(e,t,n,r,i,a,o,s=0,c=0,l=0,u=!1){this.add(new ta(e,t,n),r,i,a,o,s,c,l,1,1,1,u)}sphere(e,t,n,r,i,a=1,o=1,s=1,c=!1){this.add(new ga(e,8,6),t,n,r,i,0,0,0,a,o,s,c)}torus(e,t,n,r,i,a,o=0,s=0,c=0,l=!1){this.add(new _a(e,t,5,20),n,r,i,a,o,s,c,1,1,1,l)}finish(e){let t=null;this.parts.length&&(t=new W(sd(this.parts),X(0xffffff,{vertexColors:!0})),t.castShadow=!0,t.receiveShadow=!0,t.name=`static-world`,e.add(t));let n=null;return this.glowParts.length&&(n=new W(sd(this.glowParts),new ti({vertexColors:!0,toneMapped:!1})),n.name=`static-glow`,e.add(n)),{mesh:t,glow:n}}};function Dd(e,t,n=9403222,r=2.4){let i=new da(t.map(e=>Td(e[0],0,e[1])),!1,`catmullrom`,.35),a=[],o=[],s=[],c=new U(n);for(let e=0;e<=150;e++){let t=e/150,n=i.getPoint(t),s=i.getPoint(Math.min(1,t+.01)),l=new B(s.x-n.x,0,s.z-n.z).normalize(),u=new B(-l.z,0,l.x).multiplyScalar(r*.5);for(let e of[-1,1]){let t=n.x+u.x*e,r=n.z+u.z*e,i=Y(t,r)+.08;a.push(t,i,r);let s=.86+nu(t*.15,r*.15)*.2;o.push(c.r*s,c.g*s,c.b*s)}}for(let e=0;e<150;e++){let t=e*2;s.push(t,t+2,t+1,t+1,t+2,t+3)}let l=new Cr;l.setAttribute(`position`,new dr(a,3)),l.setAttribute(`color`,new dr(o,3)),l.setIndex(s),l.computeVertexNormals();let u=new W(l,new Oa({vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));return u.receiveShadow=!0,e.add(u),u}function Od(e,t){let n={meadow:[`apple`,`apple`,`herb`,`mushroom`,`wood`],forest:[`mushroom`,`mushroom`,`apple`,`herb`,`wood`,`wood`],wetland:[`fish`,`fish`,`herb`,`mushroom`,`wood`],coast:[`fish`,`fish`,`apple`,`herb`,`chillBerry`],desert:[`pepper`,`pepper`,`ore`,`herb`,`chillBerry`],canyon:[`ore`,`ore`,`pepper`,`wood`,`herb`],snow:[`warmMushroom`,`warmMushroom`,`ore`,`herb`,`chillBerry`],lava:[`ore`,`ore`,`pepper`,`warmMushroom`,`herb`]},r=n[e]||n.meadow;return r[Math.floor(t()*r.length)]}function kd(e){return sd(e===`apple`?[Z(new G(.03,.035,.4,4),6178096,0,.2,0),Z(new ga(.15,7,5),0xe45843,-.08,.45,.02),Z(new ga(.13,7,5),0xef7650,.1,.4,-.02),Z(new $i(.18,.02,.09),5738053,.05,.56,.02,0,.4,0)]:e===`mushroom`?[Z(new G(.06,.08,.24,5),0xe4d2ac,0,.12,0),Z(new ta(.21,.18,7),0xb66f48,0,.3,0),Z(new ga(.05,5,3),0xeadbb6,.08,.36,.08)]:e===`herb`?[Z(new ta(.05,.55,4),7321946,-.08,.27,0,0,0,-.25),Z(new ta(.05,.65,4),8834403,.04,.32,0,0,0,.1),Z(new ta(.04,.45,4),6004304,.12,.22,.03,0,0,.3),Z(new ga(.07,5,3),0xe4d06f,.05,.6,0)]:e===`ore`?[Z(new ra(.34,0),7830390,0,.28,0),Z(new ta(.13,.3,4),0x9bd5cf,-.14,.5,.08,.2,0,-.25),Z(new ta(.1,.22,4),0xd7b06c,.15,.46,-.05,-.2,0,.3),Z(new ra(.18,0),6515043,.24,.18,.1)]:e===`wood`?[Z(new G(.11,.13,.9,6),7952443,0,.2,0,0,0,Math.PI/2),Z(new G(.08,.1,.7,5),9267013,.1,.34,.12,.2,.5,1.35),Z(new ta(.14,.2,5),6244146,-.43,.2,0,0,0,Math.PI/2)]:e===`fish`?[Z(new ga(.17,7,5),0x9ccad0,0,.1,0,0,0,0,1.8,.65,.7),Z(new ta(.12,.2,3),7910848,-.28,.1,0,0,0,Math.PI/2),Z(new ga(.025,4,3),2244160,.2,.14,.06)]:e===`pepper`?[Z(new G(.025,.035,.4,4),6261317,0,.2,0),Z(new ta(.1,.36,5),0xd94d33,0,.4,0,0,0,.18),Z(new ta(.09,.3,5),0xeb6942,.13,.32,.02,0,0,-.4),Z(new ta(.07,.24,5),0xc93f2d,-.11,.3,.04,0,0,.45)]:e===`warmMushroom`?[Z(new G(.06,.08,.24,5),0xe6d6b0,0,.12,0),Z(new ta(.22,.19,7),0xe39b5c,0,.3,0),Z(new ga(.04,5,3),0xffd8a0,.08,.36,.08),Z(new ga(.03,5,3),0xffd8a0,-.07,.33,.1)]:[Z(new G(.03,.04,.36,4),6191693,0,.18,0),Z(new ga(.11,6,4),9357284,-.06,.38,0),Z(new ga(.09,6,4),0xa2d8ed,.08,.33,.02),Z(new ga(.075,6,4),8370905,.02,.45,-.02)])}var Ad=class{constructor(e){this.game=e,this.scene=new kn,e.scene=this.scene,this.colliders=[],this.platforms=[],this.interactables=[],this.shrines=[],this.towers=[],this.villages=[],this.camps=[],this.memories=[],this.pickups=[],this.chests=[],this.horses=[],this.rafts=[],this.npcs=[],this.animals=[],this.enemies=[],this.metalObjects=[],this.breakables=[],this.trialStones=[],this.fires=[],this.campfireFlames=[],this.weatherParticles=null,this.fireflyPoints=null,this.activeTrial=null,this.time=0,this.travelPoints=[],this.pois=[],this.shrineMeshes=null,this.revealed=new Set([`meadow`]),this.env={heightAt:(e,t)=>Y(e,t),colliders:this.colliders,platforms:this.platforms,waterLevel:q.waterLevel,bounds:430,isDungeon:!1,name:`荒野`},e.env=this.env,this.terrain=Ku(this.scene,e.lowPower?`low`:`high`),this.sky=Ju(this.scene),this.mapTexture=Zu(),this.builder=new Ed,this.buildStartCamp(),this.buildVillages(),this.buildTowers(),this.buildRuins(),this.buildCastle(),this.generateShrines(),this.buildShrineInstances(),this.generatePickups(),this.buildCapacityPuzzles(),this.buildMemories(),this.buildCamps(),this.buildAnimals(),this.buildRafts(),this.buildRoads(),this.buildVegetation(),this.buildLavaPools(),this.buildWeather(),this.builder.finish(this.scene),this.buildTravelPoints(),this.applyState(e.state)}addInteractable(e){return this.interactables.push(e),e}groundY(e,t){return Y(e,t)}addCollider(e){return this.colliders.push(e),e}buildStartCamp(){q.start.x;let e=q.start.z,t=2.5,n=e-5.5,r=Y(t,n),i=this.builder;i.box(2,.3,1.5,7304297,t,r+.15,n),i.box(1.1,2.1,.34,5464411,t,r+1.2,n,.08),i.add(new $i(.72,1.5,.06),4948087,t,r+1.25,n+.2,0,.08,0,1,1,1,!0),i.add(new $i(.5,.05,.08),8119504,t,r+1.55,n+.24,0,.08,0,1,1,1,!0),i.add(new $i(.5,.05,.08),8119504,t,r+1.25,n+.24,0,.08,0,1,1,1,!0),i.add(new $i(.32,.05,.08),8119504,2.65,r+.98,n+.24,0,.08,0,1,1,1,!0),this.addCollider({x:t,z:n,r:1.1,maxY:r+2.4}),this.wakeStone={x:t,z:n,y:r},this.addInteractable({id:`wake-stone`,type:`wakeStone`,label:`苏醒石碑`,sub:`与守望者的记忆共鸣`,pos:Td(t,r+1,n),radius:7.5,prompt:()=>this.game.state.flags.stoneAwakened?`触摸苏醒石碑`:`与苏醒石碑共鸣`,action:()=>this.game.interactWakeStone()}),this.makeCampfire(-5,e-12,`苏醒营地`,()=>this.game.openCampfire({id:`wake-camp`,name:`苏醒营地`}));let a=e-4,o=Y(-14,a);i.add(new ta(3.1,3,4),7693125,-14,o+1.5,a,0,Math.PI/4,0),i.box(4.4,.12,4.4,5129014,-14,o+.15,a),i.add(new ta(3,2.8,4),9074775,-14,o+1.7,a,0,Math.PI/4,0),i.box(1.5,1.5,.12,4076329,-14,o+.9,a+2.2),this.addCollider({x:-14,z:a,r:2.6,maxY:o+3}),i.box(.8,.8,.8,9071689,-1,Y(-1,e-2)+.4,e-2,.2),i.box(.6,.6,.6,7559224,-2.2,Y(-2.2,e-3)+.3,e-3,-.3);let s=e+4,c=Y(18,s);i.cyl(1.1,1.7,3.2,7,6974815,18,c+1.6,s),i.cyl(2.6,2.6,.25,8,8750968,18,c+3.2,s),this.addCollider({x:18,z:s,r:1.4,maxY:c+3.4}),this.addInteractable({id:`wake-overlook`,type:`overlook`,label:`眺望荒野`,sub:`观察王都与四座遗迹的方位`,pos:Td(18,c+1,s),radius:4,prompt:()=>`眺望远方`,action:()=>this.game.overlookFromStart()});let l=e+7,u=Y(4,l);i.cyl(.06,.09,2.2,5,7098424,4,u+1.1,l),i.box(1.4,.5,.1,9071948,4.5,u+1.8,l,-.12),i.box(.8,.06,.11,0xd9cba9,4.5,u+1.8,l+.06,-.12,!0),this.addInteractable({id:`wake-sign`,type:`sign`,label:`旧路牌`,sub:`「北 · 王都遗迹」`,pos:Td(4,u+1,l),radius:2.8,prompt:()=>`查看路牌`,action:()=>this.game.ui.toast(`路牌：北 · 王都遗迹 · 四座守望塔仍在沉睡`)})}makeCampfire(e,t,n,r,i=!1){let a=Y(e,t),o=this.builder;for(let n=0;n<7;n++){let r=n*Math.PI*2/7;o.add(new ra(.3,0),7828585,e+Math.cos(r)*.85,a+.16,t+Math.sin(r)*.85)}o.cyl(.12,.15,1.15,5,6046256,e-.2,a+.22,t,Math.PI/2,.6,0),o.cyl(.1,.13,1.1,5,7031860,e+.15,a+.24,t,Math.PI/2,-.5,0);let s=new H;s.position.set(e,a+.25,t);let c=new W(new ta(.33,1.1,5),td(0xff9a42,.92));c.position.y=.5;let l=new W(new ta(.2,.8,5),td(0xffd46c,.9));if(l.position.y=.44,s.add(c,l,xd(0xff9a42,3.2)),this.scene.add(s),this.campfireFlames.push({group:s,phase:Math.random()*5,light:null}),n===`苏醒营地`||n===`南风村`){let n=new mo(0xff9b55,1.2,14,2);n.position.set(e,a+2,t),this.scene.add(n),this.campfireFlames[this.campfireFlames.length-1].light=n}return this.addInteractable({id:`fire-`+n,type:`campfire`,label:n+`的营火`,sub:`烹饪 · 休息 · 保存`,pos:Td(e,a+.7,t),radius:3.2,prompt:()=>`使用营火`,action:r}),{x:e,z:t,y:a}}buildVillages(){for(let e=0;e<mu.length;e++){let t=mu[e],n=t.x,r=t.z,i=Y(n,r),a={...t,y:i,center:Td(n,i,r)},o=this.builder,s=[[0xe1d4b4,9330499],[0xd8c7a2,0x9b6b45],[0xe6dac0,8280386]];[.4,1.5,2.7,4,5.2].forEach((e,t)=>{let i=15+t%2*4.2,a=n+Math.cos(e)*i,c=r+Math.sin(e)*i,l=Y(a,c),u=5.2+t%2*.8,d=4.2,f=3.1+ +(t===2),p=s[t%s.length];o.box(u+.8,1.2,5,7961198,a,l+.4,c,e),o.box(u,f,d,p[0],a,l+1.4+f/2,c,e),o.box(.8,.9,.1,4864043,a+Math.sin(e)*2.16,l+1.35,c+Math.cos(e)*2.16,e),o.add(new ta(u*.78,2,4),p[1],a,l+f+2.1,c,0,e+Math.PI/4,0),o.box(.36,1.6,.36,7295800,a+Math.cos(e)*1.5,l+f+2.8,c+Math.sin(e)*1.5);for(let t of[-1,1])o.box(.6,.55,.08,0xf0be68,a+u*.27*Math.cos(e)*t+Math.sin(e)*2.16,l+2.2,c+u*.27*Math.sin(e)*t+Math.cos(e)*2.16,e,!0);this.addCollider({x:a,z:c,r:Math.max(u,d)*.56,maxY:l+f+4})});let c=n+10,l=r+6,u=Y(c,l);o.box(4.6,.25,2.6,8281920,c,u+.9,l,.18);for(let e of[-1,1])o.cyl(.09,.11,2.8,5,7295031,c+e*2,u+1.6,l+e*.9),o.cyl(.07,.08,2.6,5,7295031,c+e*2,u+1.6,l-e*.9);o.box(5,.14,3.2,0xb88952,c,u+3,l,.18),o.box(4.6,.1,2.8,0xd2aa68,c,u+3.12,l,.18),o.box(.6,.6,.6,9528894,c-1.2,u+1.2,l-.2,.2),o.box(.5,.5,.5,9199672,c+.7,u+1.2,l+.3,-.2);let d=n-8.5,f=r+3.5,p=Y(d,f);o.cyl(1.5,1.9,.5,8,7961200,d,p+.25,f),o.cyl(.6,.9,2.3,7,6778211,d,p+1.6,f),o.add(new _a(.9,.09,5,18),7136975,d,p+2.85,f,Math.PI/2,0,0,!0),o.sphere(.42,8186068,d,p+2.85,f,1,1,1,!0),this.addCollider({x:d,z:f,r:1.7,maxY:p+4});let m=xd(7136975,2.6);m.position.set(d,p+2.9,f),this.scene.add(m),this.addInteractable({id:`statue-`+t.id,type:`statue`,label:`祈愿像`,sub:`以四枚灵魂符文换取生命或耐力`,pos:Td(d,p+1.5,f),radius:3.6,prompt:()=>`向祈愿像祈愿`,action:()=>this.game.openStatue(t)});let h=n-15,g=r-7,_=Y(h,g);for(let e of[-2.7,2.7])for(let t of[-1.8,1.8])o.cyl(.14,.18,3,5,7163186,h+e,_+1.5,g+t);o.box(6.4,.22,4.4,9266496,h,_+3.1,g,.04),o.box(6,.1,4,7228722,h,_+3.25,g,.04),o.box(5.2,.8,.8,0xa7804b,h,_+.9,g+2),o.box(1,.35,.55,0xcbb27a,h-1.5,_+.5,g+2.1,.1),this.addCollider({x:h,z:g,r:2.9,maxY:_+3.5});for(let e=0;e<18;e++){let t=e*Math.PI*2/18+.2,i=n+Math.cos(t)*25,a=r+Math.sin(t)*25;if(Math.abs(t-Math.PI*1.5)<.36)continue;let s=Y(i,a);o.cyl(.07,.09,1.1,4,7755578,i,s+.55,a),o.box(1.5,.08,.08,9136456,i+Math.cos(t+Math.PI/2)*.7,s+.82,a+Math.sin(t+Math.PI/2)*.7,-t)}this.makeCampfire(n+2.5,r+8.5,t.name,()=>this.game.openCampfire(t)),this.makeNpc(t.npc,n+.5,r-2.5,0,{type:`quest`,color:0xe7b45a,action:()=>this.game.openNpcDialogue(t)}),this.makeNpc(t.shopName.split(`·`)[0]||`杂货商`,c+.2,l+1.8,2.8,{type:`shop`,color:7136975,action:()=>this.game.openShop(t)}),this.makeNpc(t.stableName.replace(`马厩`,`马夫`)||`马夫`,h+2,g+2.4,2.2,{type:`stable`,color:0xe39b5c,action:()=>this.game.openStable(t)});let v=new wd(this.game,h+4.5,g+1,[8214073,0x9d7d58,5980209][e%3]);v.home.set(h+4.5,0,g+1),this.horses.push(v),this.addInteractable({id:`horse-`+t.id,type:`horse`,label:`马匹`,sub:`骑乘 · 可快速穿越荒野`,pos:v.group.position.clone().add(Td(0,1,0)),radius:3.5,dynamicPos:()=>v.group.position.clone().add(Td(0,1,0)),prompt:()=>`骑乘马匹`,action:()=>this.game.mountHorse(v)}),this.addInteractable({id:`stable-`+t.id,type:`stable`,label:t.stableName,sub:`召唤与照料坐骑`,pos:Td(h,_+1,g),radius:4.5,prompt:()=>`使用马厩`,action:()=>this.game.openStable(t)}),a.shop={x:c,z:l,y:u},a.stable={x:h,z:g,y:_},a.statue={x:d,z:f,y:p},a.horse=v,this.villages.push(a),this.addCollider({x:c,z:l,r:2.6,maxY:u+3.2}),this.pois.push({id:t.id,type:`village`,name:t.name,x:n,z:r,region:t.region,desc:t.subtitle,travel:!0})}}makeNpc(e,t,n,r,i){let a=Y(t,n),o=pd(e.length*7.1+t+n);o.position.set(t,a,n),o.rotation.y=r,this.scene.add(o);let s=new H,c=new W(new pa(.15,0),td(i.color,.95));s.add(c);let l=xd(i.color,.9);s.add(l),s.position.set(t,a+2.4,n),this.scene.add(s);let u={name:e,x:t,z:n,y:a,group:o,marker:s,phase:Math.random()*6,opts:i};return this.npcs.push(u),i.action&&this.addInteractable({id:`npc-`+e+`-`+t.toFixed(0),type:i.type||`npc`,label:e,sub:i.type===`quest`?`有委托想交给你`:i.type===`shop`?`查看货物`:i.type===`stable`?`管理坐骑`:`交谈`,pos:Td(t,a+1.2,n),radius:3.2,prompt:()=>i.type===`shop`?`与商人交谈`:i.type===`stable`?`与马夫交谈`:`交谈`,action:i.action}),u}buildTowers(){for(let e of fu){let t=Y(e.x,e.z),n=t+e.h+.6,r=this.builder;r.cyl(6.2,7.4,1.2,8,6975588,e.x,t+.6,e.z),r.cyl(3.8,4.5,e.h,8,6187360,e.x,t+e.h/2+.8,e.z),r.cyl(5.4,5.8,.8,8,7370346,e.x,n,e.z),r.cyl(4.8,5.1,.5,8,8225652,e.x,n+.3,e.z);for(let n=0;n<16;n++){let i=n*.58,a=3+n*(e.h-4)/16;r.box(2.4,.22,1,7567723,e.x+Math.sin(i)*4.1,t+a,e.z+Math.cos(i)*4.1,i),r.box(.12,.7,.12,5068108,e.x+Math.sin(i)*4.8,t+a+.5,e.z+Math.cos(i)*4.8)}for(let n=0;n<5;n++)r.torus(4.6,.11,5082498,e.x,t+4+n*(e.h-6)/5,e.z,Math.PI/2,0,0,!0);r.cyl(1.1,1.5,1.6,6,6056032,e.x,n+1.1,e.z),r.add(new _a(1,.08,5,18),7136975,e.x,n+2,e.z,Math.PI/2,0,0,!0);let i=new ti({color:6677456,transparent:!0,opacity:.2,blending:2,depthWrite:!1}),a=new W(new G(.12,.3,48,6,1,!0),i);a.position.set(e.x,n+25,e.z),this.scene.add(a);let o=new W(new _a(5.5,.08,5,32),td(7136975,.6));o.rotation.x=Math.PI/2,o.position.set(e.x,n+2.3,e.z),this.scene.add(o);let s={...e,baseY:t,topY:n,beam:a,ring:o,climbRadius:5.7,activated:!1,topPlatform:{x:e.x,z:e.z,r:6,top:n+.55}};this.platforms.push(s.topPlatform),this.addCollider({x:e.x,z:e.z,r:4.8,maxY:n}),this.addInteractable({id:e.id,type:`tower`,label:e.name,sub:`攀上高塔，揭示这片区域`,pos:Td(e.x,t+1.2,e.z),radius:9,prompt:()=>s.activated?`再次攀上高塔`:`攀上高塔`,action:()=>this.game.climbTower(s)}),this.towers.push(s),this.pois.push({id:e.id,type:`tower`,name:e.name,x:e.x,z:e.z,region:e.region,desc:`高塔的蓝光能揭示区域地图。`,travel:!0})}}buildRuins(){for(let e of pu){let t=Y(e.x,e.z),n=this.builder,r=5332308;if(n.cyl(12,14,1.6,10,6712672,e.x,t+.8,e.z),n.cyl(9,10.5,2,10,5858651,e.x,t+2,e.z),e.type===`roots`){n.sphere(8.2,r,e.x,t+8.5,e.z,1.2,.9,1.2);for(let r=0;r<7;r++){let i=r*Math.PI*2/7+.3;n.cyl(.9,1.8,8+r%2*4,6,6968888,e.x+Math.cos(i)*9,t+4,e.z+Math.sin(i)*9,Math.sin(i)*.4,0,Math.cos(i)*.4),n.cyl(.2,.5,14,6,4092504,e.x+Math.cos(i+.2)*7,t+9,e.z+Math.sin(i+.2)*7,Math.sin(i)*.5,0,Math.cos(i)*.5)}n.torus(6.2,.18,e.color,e.x,t+11.5,e.z,Math.PI/2,0,0,!0),n.box(3.6,6,.8,4083526,e.x,t+5,e.z+11)}else if(e.type===`magnet`){for(let i=0;i<4;i++){let a=i*Math.PI/2+.4;n.box(4,16+i%2*5,4,r,e.x+Math.cos(a)*9,t+8,e.z+Math.sin(a)*9,a),n.box(5.2,.6,1.2,e.color,e.x+Math.cos(a)*6.5,t+13+i,e.z+Math.sin(a)*6.5,a+.4,!0)}n.cyl(3,4,18,7,5985868,e.x,t+9,e.z),n.add(new _a(6.8,.22,6,32),e.color,e.x,t+14,e.z,Math.PI/2,0,0,!0),n.box(3.6,6,.8,5919043,e.x,t+5,e.z+11)}else if(e.type===`cryo`){for(let r=0;r<7;r++){let i=r*Math.PI*2/7,a=12+r%3*7;n.cone(2.2,a,5,0x9acbd5,e.x+Math.cos(i)*8.5,t+a/2+2,e.z+Math.sin(i)*8.5,Math.sin(i)*.1,i,Math.cos(i)*.08)}n.cyl(4.2,5,16,6,7177355,e.x,t+8,e.z),n.add(new _a(6,.16,5,28),e.color,e.x,t+15,e.z,Math.PI/2,0,0,!0),n.box(3.6,6,.8,6321531,e.x,t+5,e.z+11)}else{n.cyl(8.5,9.5,9,6,4931897,e.x,t+5.5,e.z),n.cyl(5.8,6.4,9,6,5850940,e.x,t+14,e.z),n.torus(7.6,.32,e.color,e.x,t+9.5,e.z,Math.PI/2,0,0,!0),n.torus(5.2,.24,0xffc06a,e.x,t+15.5,e.z,Math.PI/2,0,0,!0);for(let r=0;r<4;r++){let i=r*Math.PI/2;n.box(2.2,12,2.2,4930354,e.x+Math.cos(i)*8.8,t+7,e.z+Math.sin(i)*8.8,i)}n.box(3.6,6,.8,5193525,e.x,t+5,e.z+11)}let i=new ti({color:e.color,transparent:!0,opacity:.13,blending:2,depthWrite:!1}),a=new W(new G(.3,1.4,68,7,1,!0),i);a.position.set(e.x,t+34,e.z),this.scene.add(a);let o=xd(e.color,14);o.position.set(e.x,t+16,e.z),this.scene.add(o),this.addCollider({x:e.x,z:e.z,r:11,maxY:t+24});let s={x:e.x,z:e.z+12.5,y:Y(e.x,e.z+12.5)},c=new W(new _a(2.2,.12,6,24),td(e.color,.8));c.position.set(s.x,s.y+2.1,s.z),this.scene.add(c);let l={...e,baseY:t,beam:a,gate:s,portal:c,cleared:!1};this.addInteractable({id:e.id,type:`ruin`,label:e.name,sub:e.title,pos:Td(s.x,s.y+1.5,s.z),radius:6.5,prompt:()=>l.cleared?`进入已净化的遗迹`:`进入巨型遗迹`,action:()=>this.game.enterRuin(l)}),this.ruins=this.ruins||[],this.ruins.push(l),this.pois.push({id:e.id,type:`ruin`,name:e.name,x:e.x,z:e.z,region:e.region,desc:e.title,travel:!1})}}buildCastle(){let e=q.castle,t=Y(e.x,e.z),n=this.builder;n.cyl(28,34,5,10,5067079,e.x,t+2.5,e.z),n.cyl(20,24,5,10,5593936,e.x,t+7,e.z);for(let t=0;t<8;t++){let r=t*Math.PI/4,i=e.x+Math.cos(r)*22,a=e.z+Math.sin(r)*22,o=Y(i,a);n.cyl(3.4,4.2,18+t%2*8,7,3620153,i,o+10,a),n.cone(4.3,5,7,5063227,i,o+21+t%2*4,a),n.add(new $i(.5,1.2,.5),0xc25c59,i+Math.cos(r)*3,o+12,a+Math.sin(r)*3,0,0,0,1,1,1,!0)}n.cyl(8,11,32,7,3883581,e.x,t+16,e.z),n.cyl(4.2,6,26,6,4541251,e.x,t+43,e.z),n.cone(7,15,6,4866105,e.x,t+63,e.z);for(let r=0;r<5;r++)n.torus(7.5+r*1.6,.2,0xa94f5a,e.x,t+22+r*6,e.z,Math.PI/2,0,0,!0);n.box(9,8,1.2,3093553,e.x,t+7,e.z+28),n.box(5,4,1.4,8275271,e.x,t+8,e.z+28.7,0,0,0,!0);let r=new ti({color:0xb84e63,transparent:!0,opacity:.22,side:2,depthWrite:!1,blending:2}),i=new W(new ga(38,24,14,0,Math.PI*2,0,Math.PI/2),r);i.position.set(e.x,t+2,e.z),this.scene.add(i);let a=new W(new G(.5,2,100,6,1,!0),new ti({color:0xbb4a61,transparent:!0,opacity:.13,blending:2,depthWrite:!1}));a.position.set(e.x,t+55,e.z),this.scene.add(a);let o={x:e.x,z:e.z+33,y:Y(e.x,e.z+33)};this.addCollider({x:e.x,z:e.z,r:26.5,maxY:t+20}),this.castle={x:e.x,z:e.z,y:t,gate:o,barrier:i,beam:a,cleared:!1},this.addInteractable({id:`castle-gate`,type:`castle`,label:`王都核心`,sub:this.game.state.flags.endingSeen?`荒野重新归于寂静`:`灾厄的低语从门后传来`,pos:Td(o.x,o.y+1.5,o.z),radius:8,prompt:()=>this.game.state.flags.endingSeen?`王都核心已净化`:this.game.state.stats.ruinsCleared.length>=4?`进入王都决战`:`灾厄屏障仍强 (${this.game.state.stats.ruinsCleared.length}/4)`,action:()=>this.game.tryEnterCastle()}),this.pois.push({id:`castle`,type:`castle`,name:`王都核心`,x:e.x,z:e.z,region:`meadow`,desc:`灾厄被暂时封印在王都核心。`,travel:!1})}generateShrines(){let e=eu(93451),t=[{id:ku,name:`初醒试炼祠`,region:`meadow`,x:16,z:221,type:`attune`,difficulty:1,tutorial:!0}],n=[{x:q.start.x,z:q.start.z,r:28},...mu.map(e=>({x:e.x,z:e.z,r:26})),...fu.map(e=>({x:e.x,z:e.z,r:20})),...pu.map(e=>({x:e.x,z:e.z,r:24})),...hu.map(e=>({x:e.x,z:e.z,r:16})),{x:q.castle.x,z:q.castle.z,r:50}],r=[`combat`,`magnesis`,`stasis`,`cryo`,`observe`,`combat`,`cryo`,`observe`,`stasis`,`magnesis`,`combat`,`observe`],i=1;for(let a=0;a<du.length;a++){let o=du[a],s=uu[o],c=0,l=0;for(;c<12&&l<200;){l++;let u=e()*Math.PI*2,d=46+Math.sqrt(e())*(s.radius-35),f=s.center.x+Math.cos(u)*d,p=s.center.z+Math.sin(u)*d;if(Math.hypot(f,p)>400||Y(f,p)<1||Hu(f,p).y<.55)continue;let m=!1;for(let e of n)if(Math.hypot(f-e.x,p-e.z)<e.r){m=!0;break}if(m)continue;for(let e of t)if(Math.hypot(f-e.x,p-e.z)<15){m=!0;break}if(m)continue;let h=r[(a*3+c)%r.length];h===`cryo`&&c%4!=1&&(h=`combat`);let g=a<1?1:a<3?2:a<5?3:4;t.push({id:`shrine-`+o+`-`+c,name:`${s.short}试炼 · ${c+1}`,region:o,x:f,z:p,type:h,difficulty:g}),c++,i++}}let a=[],o=0;for(;t.length+a.length<108&&o<1e3;){o++;let i=e()*Math.PI*2,s=70+e()*300,c=Math.cos(i)*s,l=Math.sin(i)*s;if(Y(c,l)<1||Hu(c,l).y<.58)continue;let u=!1;for(let e of n)if(Math.hypot(c-e.x,l-e.z)<e.r){u=!0;break}for(let e of[...t,...a])if(Math.hypot(c-e.x,l-e.z)<14){u=!0;break}u||a.push({id:`shrine-wild-`+a.length,name:`荒野试炼 · ${a.length+1}`,region:Bu(c,l),x:c,z:l,type:r[a.length*5%r.length],difficulty:3})}for(let e of[...t,...a])e.y=Y(e.x,e.z),e.done=this.game.state.stats.shrinesDone.includes(e.id),this.shrines.push(e),this.pois.push({id:e.id,type:`shrine`,name:e.name,x:e.x,z:e.z,region:e.region,desc:_u[e.type].desc,travel:!0}),this.addInteractable({id:e.id,type:`shrine`,label:e.name,sub:_u[e.type].desc,pos:Td(e.x,e.y+1.4,e.z),radius:4.2,prompt:()=>e.done?`已完成的试炼祠`:this.activeTrial&&this.activeTrial.shrine.id===e.id?this.activeTrial.type===`attune`?`共鸣符文 (${this.activeTrial.step}/3)`:`继续试炼`:`开始试炼`,action:()=>this.interactShrine(e)})}buildShrineInstances(){let e=new wi(sd([Z(new G(1.8,2.3,.55,6),6910313,0,.27,0),Z(new G(1.3,1.6,.35,6),8094326,0,.65,0),Z(new G(.18,.28,1.5,5),7042411,0,1.3,0),Z(new $i(.5,.65,.08),6124907,0,1.85,.22,0,0,.08),Z(new _a(.75,.06,3,10),5141610,0,.72,0,Math.PI/2,0,0)]),X(0xffffff,{vertexColors:!0}),this.shrines.length);e.castShadow=!0,e.receiveShadow=!0;let t=new wi(new fa(.33,1),new ti({color:0xffffff,toneMapped:!1}),this.shrines.length),n=new wi(new G(.055,.13,8,5,1,!0),new ti({color:0xffffff,transparent:!0,opacity:.32,blending:2,depthWrite:!1,side:2}),this.shrines.length),r=new bn,i=new U(8228742),a=new U(6546384),o=new U(0xffc86a);for(let o=0;o<this.shrines.length;o++){let s=this.shrines[o];r.position.set(s.x,s.y+.05,s.z),r.rotation.set(0,o*.77%(Math.PI*2),0),r.scale.setScalar(1),r.updateMatrix(),e.setMatrixAt(o,r.matrix),r.position.set(s.x,s.y+2.15+Math.sin(o)*.05,s.z),r.rotation.set(0,0,0),r.scale.setScalar(s.done?.62:1),r.updateMatrix(),t.setMatrixAt(o,r.matrix),t.setColorAt(o,s.done?i:a),r.position.set(s.x,s.y+6,s.z),r.scale.setScalar(s.done?.15:1),r.updateMatrix(),n.setMatrixAt(o,r.matrix),n.setColorAt(o,s.done?i:a),s.instanceIndex=o,s.orbColor=s.done?i.clone():a.clone(),s.baseOrbY=s.y+2.15}e.instanceMatrix.needsUpdate=!0,t.instanceMatrix.needsUpdate=!0,n.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0),n.instanceColor&&(n.instanceColor.needsUpdate=!0),this.scene.add(e,t,n),this.shrineMeshes={base:e,orb:t,beam:n,colorDone:i,colorIdle:a,colorActive:o};let s=new W(new _a(3.4,.07,4,30),td(0xffc86a,.6));s.rotation.x=Math.PI/2,s.visible=!1,this.scene.add(s),this.trialRing=s}updateShrineColor(e){let t=this.shrineMeshes;if(!t||e.instanceIndex===void 0)return;let n=e.done?t.colorDone:this.activeTrial?.shrine.id===e.id?t.colorActive:t.colorIdle;t.orb.setColorAt(e.instanceIndex,n),t.beam.setColorAt(e.instanceIndex,n),t.orb.instanceColor&&(t.orb.instanceColor.needsUpdate=!0),t.beam.instanceColor&&(t.beam.instanceColor.needsUpdate=!0);let r=new bn;r.position.set(e.x,e.y+2.15,e.z),r.scale.setScalar(e.done?.62:1),r.updateMatrix(),t.orb.setMatrixAt(e.instanceIndex,r.matrix),t.orb.instanceMatrix.needsUpdate=!0,r.position.set(e.x,e.y+6,e.z),r.scale.setScalar(e.done?.15:1),r.updateMatrix(),t.beam.setMatrixAt(e.instanceIndex,r.matrix),t.beam.instanceMatrix.needsUpdate=!0}interactShrine(e){e.done?this.game.ui.toast(`这座试炼祠的符文已经归于你。`):this.activeTrial?this.activeTrial.shrine.id===e.id?this.activeTrial.type===`attune`?(this.activeTrial.step++,this.game.audio.magic(`rune`),this.game.spawnRuneBurst(Td(e.x,e.y+2.2,e.z),7136975),this.activeTrial.step>=3?this.completeTrial():this.game.ui.toast(`符文共鸣 ${this.activeTrial.step} / 3`),this.game.ui.updateTrialHUD()):this.game.ui.toast(`试炼正在进行，完成目标后再回来。`):this.game.ui.toast(`荒野中已有一座试炼正在进行。`,`bad`):this.startTrial(e)}startTrial(e){let t={shrine:e,type:e.type,step:0,elapsed:0,objects:[],complete:!1,combatRemaining:0,socketsLit:0,stonesLit:0};if(this.activeTrial=t,this.game.activeTrial=t,this.updateShrineColor(e),this.trialRing.visible=!0,this.trialRing.position.set(e.x,e.y+.55,e.z),this.trialRing.material.color.set(0xffc86a),this.game.audio.shrineStart(),this.game.ui.showTrialBanner(e),e.y,e.type===`combat`){let n=1+Math.min(3,e.difficulty);for(let t=0;t<n;t++){let r=t*Math.PI*2/n+Math.random()*.5,i=4.5+Math.random()*3,a=new Sd(this.game,`shadow`,e.x+Math.cos(r)*i,e.z+Math.sin(r)*i,{trialId:e.id,hp:16+e.difficulty*5,leash:28});a.aggro=!0,this.enemies.push(a)}t.combatRemaining=n}else if(e.type===`magnesis`){let n=Math.random()*Math.PI*2,r={x:e.x+Math.cos(n)*5.5,z:e.z+Math.sin(n)*5.5},i=Y(r.x,r.z),a=new H,o=new W(new $i(1.3,1.3,1.3),X(8093817));o.castShadow=!0,a.add(o);let s=new W(new $i(1.38,1.38,1.38),new ti({color:6871242,wireframe:!0,transparent:!0,opacity:.7}));a.add(s),a.position.set(r.x,i+.7,r.z),this.scene.add(a);let c={id:`trial-cube-`+e.id,group:a,radius:1,isMetal:!0,type:`trialCube`,baseY:i,held:!1,vy:0,stasisTimer:0,spin:0,trialId:e.id};this.metalObjects.push(c);let l=new W(new G(1.4,1.4,.15,12),td(7136975,.55)),u=e.x+Math.cos(n+Math.PI)*4.5,d=e.z+Math.sin(n+Math.PI)*4.5,f=Y(u,d);l.position.set(u,f+.1,d),this.scene.add(l),t.plate={x:u,z:d,y:f,mesh:l},t.objects.push(a,l),this.game.ui.toast(`用磁力把金属块移动到发光的压力板上`)}else if(e.type===`stasis`){let n=Math.random()*Math.PI*2,r=e.x+Math.cos(n)*4.6,i=e.z+Math.sin(n)*4.6,a=Y(r,i),o=new H,s=new H,c=new W(new _a(1.2,.18,5,14),X(0x9a7b53));s.add(c);for(let e=0;e<8;e++){let t=new W(new $i(.36,.42,.38),X(8941647)),n=e*Math.PI/4;t.position.set(Math.cos(n)*1.35,Math.sin(n)*1.35,0),t.rotation.z=n,s.add(t)}let l=new W(new G(.35,.35,.5,8),td(7136975,.8));l.rotation.x=Math.PI/2,s.add(l),o.add(s),o.position.set(r,a+1.7,i),o.rotation.y=Math.atan2(e.x-r,e.z-i),this.scene.add(o);let u={id:`trial-gear-`+e.id,group:o,gear:s,radius:1.5,isMetal:!0,isGear:!0,type:`trialGear`,baseY:a,held:!1,vy:0,stasisTimer:0,spin:1.2,trialId:e.id};this.metalObjects.push(u),t.gear=u,t.objects.push(o),this.game.ui.toast(`用时间停滞冻结齿轮，再攻击它`)}else if(e.type===`cryo`){let n=new W(new G(5.5,6.2,.18,20),new ti({color:5021614,transparent:!0,opacity:.8})),r=Y(e.x,e.z);n.position.set(e.x,r+.12,e.z),this.scene.add(n),t.basin={x:e.x,z:e.z,r:5.6,y:r+.2};let i=[];for(let n=0;n<3;n++){let a=n*Math.PI*2/3+.4,o=e.x+Math.cos(a)*3.4,s=e.z+Math.sin(a)*3.4,c=new W(new _a(.65,.07,4,16),td(0x9bdcff,.8));c.rotation.x=Math.PI/2,c.position.set(o,r+.3,s),this.scene.add(c),i.push({x:o,z:s,lit:!1,mesh:c}),t.objects.push(c)}t.sockets=i,t.objects.push(n),this.game.ui.toast(`在水面生成三根冰柱，让符文亮起`)}else if(e.type===`observe`){let n=[];for(let r=0;r<3;r++){let i=r*Math.PI*2/3+Math.random()*.5,a=8+Math.random()*7,o=e.x+Math.cos(i)*a,s=e.z+Math.sin(i)*a,c=Y(o,s),l=new H,u=new W(new ta(.35,1.3,5),X(7173741));u.position.y=.65;let d=new W(new pa(.18,0),td(7136975,.8));d.position.y=1.4,l.add(u,d),l.position.set(o,c,s),this.scene.add(l);let f={group:l,x:o,z:s,y:c,hp:1,lit:!1,trialId:e.id};this.trialStones.push(f),n.push(f),t.objects.push(l)}t.stones=n,this.game.ui.toast(`在附近找到并击亮三块隐蔽的符文石`)}else this.game.ui.toast(`与石碑共鸣三次，唤醒沉睡的符文`);this.game.ui.updateTrialHUD()}updateTrial(e){let t=this.activeTrial;if(!t)this.trialRing&&(this.trialRing.visible=!1);else{if(t.elapsed+=e,this.trialRing.visible=!0,this.trialRing.rotation.z+=e*.45,this.trialRing.material.opacity=.35+Math.sin(t.elapsed*2)*.15,t.type===`magnesis`&&t.plate){let e=this.metalObjects.find(e=>e.trialId===t.shrine.id);e&&Math.hypot(e.group.position.x-t.plate.x,e.group.position.z-t.plate.z)<1.35&&this.completeTrial()}t.type===`stasis`&&t.gear&&(!t.gear.stasisTimer||t.gear.stasisTimer<=0)&&t.gear.gear&&(t.gear.gear.rotation.z+=e*t.gear.spin),t.type===`cryo`&&t.sockets}}onTrialEnemyKilled(e){this.activeTrial&&this.activeTrial.type===`combat`&&e.trialId===this.activeTrial.shrine.id&&(this.activeTrial.combatRemaining--,this.game.ui.updateTrialHUD(),this.activeTrial.combatRemaining<=0&&this.completeTrial())}onPlayerMeleeHit(e,t,n){let r=this.activeTrial;if(!r)return;let i=e.position;if(r.type===`stasis`&&r.gear&&Math.hypot(r.gear.group.position.x-i.x,r.gear.group.position.z-i.z)<t+1.2&&(r.gear.stasisTimer>0?(r.gear.stasisTimer=0,r.gear.gear.position.z+=.5,this.completeTrial()):this.game.ui.toast(`齿轮仍在转动 · 先用停滞冻结它`,`bad`)),r.type===`observe`&&r.stones)for(let e of r.stones)e.lit||Math.hypot(e.x-i.x,e.z-i.z)<t+1&&(e.lit=!0,e.hp=0,e.group.visible=!1,r.stonesLit++,this.game.audio.magic(`rune`),this.game.spawnRuneBurst(Td(e.x,e.y+1.4,e.z),7136975),this.game.ui.updateTrialHUD(),r.stonesLit>=3&&this.completeTrial())}notifyIcePillar(e){let t=this.activeTrial;if(t&&t.type===`cryo`&&t.sockets){for(let n of t.sockets)if(!n.lit&&Math.hypot(n.x-e.x,n.z-e.z)<2.1){n.lit=!0,n.mesh.material.color.set(0xffffff),n.mesh.material.opacity=1,t.socketsLit++,this.game.ui.updateTrialHUD(),this.game.audio.magic(`cryo`),t.socketsLit>=3&&this.completeTrial();break}}}completeTrial(){let e=this.activeTrial;if(!e||e.complete)return;e.complete=!0;let t=e.shrine;t.done=!0,this.game.state.stats.shrinesDone.push(t.id),this.game.state.stats.spiritOrbs+=1,this.game.audio.shrineComplete(),this.game.spawnRuneBurst(Td(t.x,t.y+2.4,t.z),0xffc86a,24),this.game.ui.toast(`试炼完成 · 获得灵魂符文 (${this.game.state.stats.spiritOrbs})`,`gold`),this.game.ui.setTrialObjective(null),this.game.onShrineCompleted(t),this.cleanupTrial(),this.updateShrineColor(t),this.game.requestSave()}cleanupTrial(){let e=this.activeTrial;if(e){for(let t of e.objects)this.scene.remove(t),t.traverse?.(e=>{e.geometry?.dispose?.(),e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.dispose?.()):e.material.dispose?.())});for(let t of[...this.metalObjects])t.trialId===e.shrine.id&&this.metalObjects.splice(this.metalObjects.indexOf(t),1);for(let t of[...this.trialStones])t.trialId===e.shrine.id&&(this.scene.remove(t.group),this.trialStones.splice(this.trialStones.indexOf(t),1));this.activeTrial=null,this.game.activeTrial=null,this.trialRing&&(this.trialRing.visible=!1),this.game.ui.updateTrialHUD();for(let e of this.shrines)this.activeTrial===null&&this.updateShrineColor(e)}}cancelTrial(){if(!this.activeTrial)return;this.game.ui.toast(`试炼中断了。`,`bad`);let e=this.activeTrial.shrine;for(let t of[...this.enemies])t.trialId===e.id&&(t.alive=!1,this.scene.remove(t.group),this.removeEnemy(t));this.cleanupTrial(),this.updateShrineColor(e)}generatePickups(){let e=eu(55012),t={},n=[{x:q.start.x,z:q.start.z,r:18},...mu.map(e=>({x:e.x,z:e.z,r:18})),...fu.map(e=>({x:e.x,z:e.z,r:13})),...pu.map(e=>({x:e.x,z:e.z,r:17})),...hu.map(e=>({x:e.x,z:e.z,r:10}))],r=new Set(this.game.state.stats.collected||[]),i=0;for(let a=0;a<du.length;a++){let o=uu[du[a]],s=0,c=0;for(;s<18&&c<250;){c++;let l=e()*Math.PI*2,u=35+Math.sqrt(e())*(o.radius-10),d=o.center.x+Math.cos(l)*u,f=o.center.z+Math.sin(l)*u;if(Math.hypot(d,f)>410)continue;let p=Y(d,f),m=Od(o.id,e);if(m===`fish`){if(p>.4)continue}else if(p<1.2||Hu(d,f).y<.55)continue;let h=!1;for(let e of n)if(Math.hypot(d-e.x,f-e.z)<e.r){h=!0;break}if(h)continue;let g=`pick-${a}-${s}`,_=m===`fish`?Math.max(p+.05,q.waterLevel+.08):p,v={id:g,type:m,item:m,x:d,z:f,y:_,region:o.id,collected:r.has(g),meshIndex:null,name:vu[m]?.name||m};this.pickups.push(v),t[m]||(t[m]=[]),t[m].push(v),v.collected||this.addInteractable({id:g,type:`pickup`,label:`采集 ${v.name}`,sub:vu[m]?.desc||``,pos:Td(d,_+.4,f),radius:2.6,prompt:()=>`采集 ${v.name}`,action:()=>this.game.collectPickup(v)}),s++,i++}}let a=new bn;for(let e of Object.keys(t)){let n=t[e],r=new wi(kd(e),X(0xffffff,{vertexColors:!0}),n.length);r.castShadow=!1,r.receiveShadow=!0,n.forEach((e,t)=>{e.meshIndex=t,e.mesh=r,a.position.set(e.x,e.y+.02,e.z),a.rotation.set(0,(e.x+e.z)*.13,0),a.scale.setScalar(+!e.collected),a.updateMatrix(),r.setMatrixAt(t,a.matrix),e.collected&&(e.hidden=!0)}),r.instanceMatrix.needsUpdate=!0,this.scene.add(r)}this.pickupMeshes=t}hidePickup(e){if(e.collected=!0,!e.mesh)return;let t=new bn;t.position.set(e.x,e.y,e.z),t.scale.setScalar(0),t.updateMatrix(),e.mesh.setMatrixAt(e.meshIndex,t.matrix),e.mesh.instanceMatrix.needsUpdate=!0}buildCapacityPuzzles(){let e=[{id:`cap-1`,name:`牧风人的遗囊`,x:30,z:60,region:`meadow`,desc:`在草原的旧风车下找到一只褪色行囊。`},{id:`cap-2`,name:`猎手的遗囊`,x:-180,z:-140,region:`forest`,desc:`古木根部挂着一只被藤蔓包住的背囊。`},{id:`cap-3`,name:`潮汐拾荒者`,x:246,z:300,region:`coast`,desc:`退潮后露出的礁石上有什么在闪光。`},{id:`cap-4`,name:`雪原的邮包`,x:-10,z:-210,region:`snow`,desc:`雪层下埋着一位守望者留下的行囊。`}],t=new Set(this.game.state.stats.collected||[]);for(let n of e){if(t.has(n.id))continue;let e=Y(n.x,n.z),r=new H,i=new W(new $i(.8,.65,.5),X(9071173));i.position.y=.35;let a=new W(new _a(.65,.06,4,16),td(7136975,.75));a.rotation.x=Math.PI/2,a.position.y=.9,r.add(i,a),r.position.set(n.x,e,n.z),this.scene.add(r),this.capacityPuzzles=this.capacityPuzzles||[],this.capacityPuzzles.push({...n,group:r,y:e,collected:!1}),this.addInteractable({id:n.id,type:`capacity`,label:n.name,sub:`探索谜题 · 扩充携带栏`,pos:Td(n.x,e+.7,n.z),radius:3.2,prompt:()=>`搜寻行囊`,action:()=>{this.game.state.stats.capacity=(this.game.state.stats.capacity||0)+1,this.game.state.stats.collected.push(n.id),r.visible=!1,this.removeInteractable(n.id),this.game.audio.pickup(!0),this.game.ui.toast(`发现探索行囊 · 装备携带栏 +1`,`gold`),this.game.requestSave()}})}}removeInteractable(e){let t=this.interactables.findIndex(t=>t.id===e);t>=0&&this.interactables.splice(t,1)}buildMemories(){let e=new Set(this.game.state.stats.memories||[]);for(let t of gu){if(e.has(t.id))continue;let n=Y(t.x,t.z),r=new H,i=new W(new fa(.3,1),td(0x9be7ff,.9));i.position.y=1.5;let a=new W(new _a(.7,.035,4,22),td(0x9be7ff,.55));a.rotation.x=Math.PI/2,a.position.y=1.5;let o=a.clone();o.rotation.z=Math.PI/2;let s=xd(0x9be7ff,3.2);s.position.y=1.5,r.add(i,a,o,s),r.position.set(t.x,n,t.z),this.scene.add(r);let c={...t,y:n,group:r,phase:Math.random()*5};this.memories.push(c),this.addInteractable({id:t.id,type:`memory`,label:t.name,sub:`触碰这段记忆`,pos:Td(t.x,n+1.4,t.z),radius:3.4,prompt:()=>`触碰记忆碎片`,action:()=>this.game.showMemory(c)})}}buildCamps(){let e=eu(88121);for(let t of hu){let n=Y(t.x,t.z),r=this.builder,i={...t,y:n,enemies:[],chest:null,barrels:[]};r.box(7.5,.12,6.5,7101250,t.x,n+.08,t.z,.15);for(let e=0;e<2;e++){let n=t.x+(e===0?-4.2:3.2),i=t.z+(e===0?-2.2:2.8),a=Y(n,i);r.add(new ta(2.8,2.7,4),6110770,n,a+1.35,i,0,Math.PI/4+e,0),r.box(.8,1,.08,3484195,n,a+.6,i+1.55,e),this.addCollider({x:n,z:i,r:2.1,maxY:a+2.5})}for(let e=0;e<22;e++){let n=e*Math.PI*2/22;if(Math.abs(n-Math.PI/2)<.36)continue;let i=t.x+Math.cos(n)*9.2,a=t.z+Math.sin(n)*9.2,o=Y(i,a);r.cyl(.16,.23,2.4+e%3*.3,5,6178096,i,o+1.2,a,.04,n,.05)}let a=t.x-5.5,o=t.z+5,s=Y(a,o);for(let e of[-1.2,1.2])for(let t of[-1.2,1.2])r.cyl(.11,.15,6.2,5,6046256,a+e,s+3.1,o+t);r.box(3.2,.22,3.2,7557946,a,s+6.2,o,.05),r.box(3.4,.15,.15,5980719,a,s+7,o+1.5,.05),this.addCollider({x:a,z:o,r:1.8,maxY:s+6.3});for(let n=0;n<3;n++){let i=t.x+2.4+n*.9,a=t.z-3.4+n%2*.8;r.box(.75,.75,.75,8150077,i,Y(i,a)+.38,a,e()*2)}this.makeCampfire(t.x+1,t.z-.8,t.name,()=>this.game.ui.toast(`掠夺者的火堆发出呛人的烟。`)),i.chest=this.makeChest(t.x+5,t.z-3,`camp`,t.region);for(let e=0;e<2;e++){let n=t.x-1.8+e*2.2,r=t.z+4.8-+e,a=Y(n,r),o=new H,s=new W(new G(.45,.5,1,8),X(9065784));s.position.y=.5;let c=new W(new _a(.48,.045,4,10),X(5326651));c.rotation.x=Math.PI/2,c.position.y=.25;let l=c.clone();l.position.y=.75;let u=new W(new G(.02,.02,.3,4),X(3352866));u.position.y=1.1,o.add(s,c,l,u),o.position.set(n,a,r),this.scene.add(o);let d={group:o,x:n,z:r,y:a,hp:26,alive:!0,explosive:!0,id:`barrel-`+t.id+`-`+e};this.breakables.push(d),i.barrels.push(d)}let c={meadow:[`scavenger`,`scavenger`,`archer`],forest:[`archer`,`scavenger`,`scavenger`,`archer`],wetland:[`wisp`,`scavenger`,`archer`],coast:[`archer`,`scavenger`,`scavenger`],desert:[`brute`,`scavenger`,`archer`],canyon:[`brute`,`archer`,`scavenger`],snow:[`ice_wisp`,`brute`,`scavenger`],lava:[`fire_wisp`,`brute`,`archer`]},l=c[t.region]||c.meadow;for(let n=0;n<t.count;n++){let r=n/t.count*Math.PI*2+e(),a=3.4+e()*4.5,o=l[n%l.length],s=new Sd(this.game,o,t.x+Math.cos(r)*a,t.z+Math.sin(r)*a,{campId:t.id,leash:34});i.enemies.push(s),this.enemies.push(s)}this.camps.push(i),this.pois.push({id:t.id,type:`camp`,name:t.name,x:t.x,z:t.z,region:t.region,desc:`掠夺者营地 · ${t.count} 名敌人`,travel:!1})}}makeChest(e,t,n,r){let i=Y(e,t),a=new H,o=new W(new $i(1.2,.6,.8),X(8083253));o.position.y=.3;let s=new H;s.position.set(0,.6,-.4);let c=new W(new $i(1.2,.25,.8),X(9266752));c.position.set(0,.12,.4);let l=new W(new $i(1.26,.08,.12),X(0xd2a35d));l.position.set(0,.18,.82),s.add(c,l);let u=xd(0xe7b45a,1.4);u.position.y=.8,a.add(o,s,u),a.position.set(e,i,t),this.scene.add(a);let d=`chest-`+n+`-`+e.toFixed(0)+`-`+t.toFixed(0),f={id:d,group:a,lidPivot:s,glow:u,x:e,z:t,y:i,region:r,opened:(this.game.state.stats.openedChests||[]).includes(d),kind:n};return this.chests.push(f),f.opened&&(s.rotation.x=-1.1,u.visible=!1),this.addInteractable({id:d,type:`chest`,label:f.opened?`空宝箱`:`宝箱`,sub:f.opened?`已经被打开过`:`里面有什么？`,pos:Td(e,i+.7,t),radius:2.8,prompt:()=>f.opened?`已打开`:`打开宝箱`,action:()=>this.game.openChest(f)}),f}buildAnimals(){let e=eu(441);for(let[t,n,r]of[[`deer`,45,150],[`deer`,-80,130],[`deer`,-160,10],[`boar`,120,240],[`deer`,-220,110],[`crane`,-190,210],[`crane`,240,260],[`deer`,-40,290],[`boar`,160,80],[`deer`,30,-200],[`boar`,-100,-180],[`deer`,240,200],[`crane`,100,300],[`deer`,-280,-120]]){if(Y(n,r)<.3)continue;let i=new Cd(this.game,t,n+e()*8-4,r+e()*8-4);this.animals.push(i)}}buildRafts(){for(let e of[{x:-238,z:288,name:`镜沼木筏`},{x:258,z:246,name:`潮汐木筏`}]){let t=null;for(let n=0;n<80;n++){let r=n*2.399,i=n*.8,a=e.x+Math.cos(r)*i,o=e.z+Math.sin(r)*i;if(Y(a,o)<q.waterLevel-.5&&Math.hypot(a,o)<410){t={x:a,z:o};break}}t||(t={x:e.x,z:e.z});let n=new H;for(let e=0;e<6;e++){let t=new W(new G(.16,.18,3.6,5),X(7493435));t.rotation.z=Math.PI/2,t.position.set(0,.1,(e-2.5)*.34),n.add(t)}let r=new W(new G(.06,.08,2.3,5),X(5980974));r.position.y=1.15;let i=new W(new ma(1.7,1.5),X(0xd4c39a,{side:2}));i.position.set(0,1.65,.1),i.rotation.y=.2,n.add(r,i),n.position.set(t.x,q.waterLevel+.15,t.z),this.scene.add(n);let a={group:n,x:t.x,z:t.z,name:e.name};this.rafts.push(a),this.addInteractable({id:`raft-`+this.rafts.length,type:`raft`,label:e.name,sub:`登上木筏，划过水面`,pos:n.position.clone().add(Td(0,.6,0)),radius:4,prompt:()=>`登上木筏`,action:()=>this.game.boardRaft(a)})}}buildRoads(){Dd(this.scene,[[0,238],[20,220],[52,198],[64,184],[72,150],[60,80],[28,10],[8,-60],[0,-64]],0x9a835c,2.8),Dd(this.scene,[[64,184],[20,160],[-60,140],[-130,120],[-190,90],[-224,68]],9403739,2.2),Dd(this.scene,[[0,238],[-90,270],[-170,285],[-230,280],[-250,240]],9075033,2.1),Dd(this.scene,[[64,184],[120,210],[190,225],[240,230],[280,230]],0x9b8661,2.1),Dd(this.scene,[[0,238],[20,290],[10,320],[-20,350]],9994586,1.9),Dd(this.scene,[[0,-64],[30,-140],[60,-200],[40,-264]],8225391,1.8),Dd(this.scene,[[64,184],[150,120],[220,90],[270,60],[296,56]],9401426,1.9)}buildVegetation(){let e=eu(20917),t=[{x:q.start.x,z:q.start.z,r:34},...mu.map(e=>({x:e.x,z:e.z,r:26})),...fu.map(e=>({x:e.x,z:e.z,r:14})),...pu.map(e=>({x:e.x,z:e.z,r:22})),...hu.map(e=>({x:e.x,z:e.z,r:13})),{x:q.castle.x,z:q.castle.z,r:58}],n=(e,n,r=0)=>{if(Math.hypot(e,n)>405)return!0;for(let i of t)if(Math.hypot(e-i.x,n-i.z)<i.r+r)return!0;return!1},r={},i=this.game.lowPower?{meadow:22,forest:54,wetland:18,coast:14,desert:8,canyon:12,snow:26,lava:5}:{meadow:34,forest:92,wetland:28,coast:22,desert:12,canyon:18,snow:40,lava:7};for(let t of du){let a=uu[t],o=a.tree,s=0,c=0;for(;s<i[t]&&c<500;){c++;let t=e()*Math.PI*2,i=22+Math.sqrt(e())*(a.radius-6),l=a.center.x+Math.cos(t)*i,u=a.center.z+Math.sin(t)*i;if(n(l,u))continue;let d=Y(l,u);if(d<.8||Hu(l,u).y<.48||this.shrines.some(e=>Math.hypot(l-e.x,u-e.z)<5))continue;r[o]||(r[o]=[]);let f=(o===`pine`?.75:.72)+e()*(o===`pine`?.7:.55);r[o].push({x:l,z:u,y:d,scale:f,rot:e()*Math.PI*2}),s%3==0&&this.addCollider({x:l,z:u,r:.38*f,maxY:d+6*f}),s++}}for(let[t,n]of Object.entries(r)){let r=new wi(_d(t),X(0xffffff,{vertexColors:!0}),n.length),i=new bn;n.forEach((n,a)=>{i.position.set(n.x,n.y-.08,n.z),i.rotation.set(0,n.rot,0),i.scale.setScalar(n.scale),i.updateMatrix(),r.setMatrixAt(a,i.matrix),t===`broadleaf`?r.setColorAt(a,new U().setHSL(.28+(e()-.5)*.04,.32,.84+e()*.16)):t===`pine`?r.setColorAt(a,new U().setHSL(.36+(e()-.5)*.03,.26,.8+e()*.16)):r.setColorAt(a,new U(0xffffff))}),r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),r.castShadow=!1,r.receiveShadow=!1,this.scene.add(r)}let a=[];for(let t=0;t<(this.game.lowPower?120:210);t++){let t=e()*Math.PI*2,r=35+Math.sqrt(e())*350,i=Math.cos(t)*r,o=Math.sin(t)*r;if(n(i,o,2))continue;let s=Y(i,o);s<.2||a.push({x:i,z:o,y:s,scale:.4+e()*1.5,rot:e()*Math.PI*2})}let o=new wi(vd(),X(0xffffff,{vertexColors:!0}),a.length),s=new bn;a.forEach((e,t)=>{s.position.set(e.x,e.y-.15,e.z),s.rotation.set(0,e.rot,0),s.scale.setScalar(e.scale),s.updateMatrix(),o.setMatrixAt(t,s.matrix),o.setColorAt(t,new U(0xffffff))}),o.instanceMatrix.needsUpdate=!0,o.instanceColor&&(o.instanceColor.needsUpdate=!0),this.scene.add(o);let c=[];for(let t=0;t<(this.game.lowPower?1500:3200);t++){let t=e()*Math.PI*2,r=18+Math.sqrt(e())*380,i=Math.cos(t)*r,a=Math.sin(t)*r,o=Bu(i,a);if(![`meadow`,`forest`,`wetland`,`coast`,`snow`].includes(o)||n(i,a,-4))continue;let s=Y(i,a);s<.5||Hu(i,a).y<.58||c.push({x:i,z:a,y:s,scale:.6+e()*.9,rot:e()*Math.PI*2,biome:o})}let l=yd(),u=new ka({vertexColors:!0,side:2});u.onBeforeCompile=e=>{e.uniforms.uTime={value:0},e.vertexShader=`uniform float uTime;
`+e.vertexShader,e.vertexShader=e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
        transformed.x += sin(uTime * 1.7 + instanceMatrix[3].x * 0.35 + instanceMatrix[3].z * 0.22) * position.y * 0.32;
        transformed.z += cos(uTime * 1.35 + instanceMatrix[3].z * 0.3) * position.y * 0.14;`),u.userData.shader=e};let d=new wi(l,u,c.length);c.forEach((t,n)=>{s.position.set(t.x,t.y-.03,t.z),s.rotation.set(0,t.rot,0),s.scale.set(t.scale,t.scale*(.8+e()*.5),t.scale),s.updateMatrix(),d.setMatrixAt(n,s.matrix);let r=t.biome===`snow`?[0xacc5bc,0xc8d9d0,0x9bb6ae]:t.biome===`wetland`?[8036199,6196069,9547892]:t.biome===`forest`?[5671501,4158536,7118171]:[9419103,0xa9c96e,7642960];d.setColorAt(n,new U(r[n%r.length]))}),d.instanceMatrix.needsUpdate=!0,d.instanceColor&&(d.instanceColor.needsUpdate=!0),d.frustumCulled=!0,this.scene.add(d),this.grassMesh=d,this.grassMaterial=u;let f=[0xf2cf68,0xdf8e83,9422056,0xe3b0d4],p=[];for(let t=0;t<(this.game.lowPower?220:480);t++){let r=e()*Math.PI*2,i=25+Math.sqrt(e())*300,a=Math.cos(r)*i,o=Math.sin(r)*i,s=Bu(a,o);if(![`meadow`,`forest`,`wetland`,`coast`].includes(s)||n(a,o,-3))continue;let c=Y(a,o);c<.6||Hu(a,o).y<.6||p.push({x:a,z:o,y:c,rot:e()*Math.PI*2,color:f[t%f.length]})}let m=new wi(bd(0xffffff),X(0xffffff,{vertexColors:!0}),p.length);p.forEach((t,n)=>{s.position.set(t.x,t.y,t.z),s.rotation.set(0,t.rot,0),s.scale.setScalar(.7+e()*.5),s.updateMatrix(),m.setMatrixAt(n,s.matrix),m.setColorAt(n,new U(t.color))}),m.instanceMatrix.needsUpdate=!0,m.instanceColor&&(m.instanceColor.needsUpdate=!0),this.scene.add(m)}buildLavaPools(){let e=eu(9917),t=[];for(let n=0;n<26;n++){let n=e()*Math.PI*2,r=30+Math.sqrt(e())*105,i=275+Math.cos(n)*r,a=-250+Math.sin(n)*r;Y(i,a)<2||t.push({x:i,z:a,r:1.2+e()*3.5,rot:e()*Math.PI})}this.lavaPools=[];for(let e of t){let t=new W(new ea(e.r,10),new ti({color:0xff6d30,transparent:!0,opacity:.82,side:2,depthWrite:!1}));t.rotation.x=-Math.PI/2,t.rotation.z=e.rot,t.position.set(e.x,Y(e.x,e.z)+.08,e.z),this.scene.add(t);let n=xd(0xff6d30,e.r*2.2);n.position.set(e.x,Y(e.x,e.z)+.5,e.z),this.scene.add(n),this.lavaPools.push({...e,mesh:t,glow:n,y:Y(e.x,e.z)})}}buildWeather(){let e=1e3,t=new Cr,n=new Float32Array(e*3);for(let t=0;t<e;t++)n[t*3]=(Math.random()-.5)*60,n[t*3+1]=Math.random()*35,n[t*3+2]=(Math.random()-.5)*60;t.setAttribute(`position`,new cr(n,3));let r=new Ki(t,new Vi({color:0xa9d7df,size:.11,transparent:!0,opacity:0,depthWrite:!1}));r.visible=!1,this.scene.add(r),this.weatherParticles={points:r,positions:n,count:e,speed:0};let i=new Cr,a=new Float32Array(540);for(let e=0;e<180;e++){let t=Math.random()*Math.PI*2,n=30+Math.random()*220,r=Math.cos(t)*n,i=Math.sin(t)*n+60;a[e*3]=r,a[e*3+1]=Y(r,i)+.8+Math.random()*2.5,a[e*3+2]=i}i.setAttribute(`position`,new cr(a,3));let o=new Ki(i,new Vi({color:0xffdf8a,size:.22,transparent:!0,opacity:0,depthWrite:!1,blending:2}));this.scene.add(o),this.fireflyPoints=o}buildTravelPoints(){this.travelPoints=[{id:`wake`,name:`苏醒台地`,x:0,z:238,region:`meadow`,type:`wake`},...this.villages.map(e=>({id:e.id,name:e.name,x:e.x,z:e.z,region:e.region,type:`village`})),...this.towers.map(e=>({id:e.id,name:e.name,x:e.x,z:e.z,region:e.region,type:`tower`})),...this.shrines.filter(e=>e.done).map(e=>({id:e.id,name:e.name,x:e.x,z:e.z,region:e.region,type:`shrine`}))]}applyState(e){let t=new Set(e.stats.shrinesDone||[]);for(let e of this.shrines)e.done=t.has(e.id),e.instanceIndex!==void 0&&this.updateShrineColor(e);let n=new Set(e.stats.openedChests||[]);for(let e of this.chests)e.opened=n.has(e.id),e.opened&&(e.lidPivot.rotation.x=-1.1,e.glow.visible=!1);let r=new Set(e.stats.collected||[]);for(let e of this.pickups)r.has(e.id)&&(this.hidePickup(e),this.removeInteractable(e.id));let i=new Set(e.stats.memories||[]);for(let e of[...this.memories])i.has(e.id)&&(e.group.visible=!1,this.removeInteractable(e.id),this.memories=this.memories.filter(t=>t!==e));if(this.capacityPuzzles)for(let e of this.capacityPuzzles)r.has(e.id)&&(e.group.visible=!1,this.removeInteractable(e.id));let a=new Set(e.stats.towersActivated||[]);for(let e of this.towers)e.activated=a.has(e.id),e.beam.material.color.set(e.activated?0xffd27b:6677456),e.beam.material.opacity=e.activated?.34:.18,e.ring.material.color.set(e.activated?0xffd27b:7136975),e.activated&&this.revealed.add(e.region);let o=new Set(e.stats.ruinsCleared||[]);for(let e of this.ruins||[])e.cleared=o.has(e.id),e.cleared&&(e.beam.material.color.set(7136975),e.beam.material.opacity=.08,e.portal.material.color.set(9169368));if(this.castle.cleared=o.size>=4,this.castle.barrier.visible=!this.castle.cleared,this.castle.beam.material.color.set(this.castle.cleared?7136975:0xbb4a61),e.revealedRegions)for(let t of e.revealedRegions)this.revealed.add(t);this.rebuildTravelPoints()}rebuildTravelPoints(){let e=this.game.state,t=new Set(e.stats.visitedVillages||[]);this.travelPoints=[{id:`wake`,name:`苏醒台地`,x:0,z:238,region:`meadow`,type:`wake`},...this.villages.filter(e=>t.has(e.id)).map(e=>({id:e.id,name:e.name,x:e.x,z:e.z,region:e.region,type:`village`})),...this.towers.filter(e=>e.activated).map(e=>({id:e.id,name:e.name,x:e.x,z:e.z,region:e.region,type:`tower`})),...this.shrines.filter(e=>e.done).map(e=>({id:e.id,name:e.name,x:e.x,z:e.z,region:e.region,type:`shrine`}))]}discoverVillage(e){let t=this.game.state;t.stats.visitedVillages.includes(e.id)||(t.stats.visitedVillages.push(e.id),this.game.ui.toast(`发现村落 · ${e.name}`,`gold`),this.game.audio.pickup(!0),this.rebuildTravelPoints(),this.game.requestSave())}onTowerActivated(e){let t=this.game.state;e.activated=!0,t.stats.towersActivated.includes(e.id)||t.stats.towersActivated.push(e.id),t.revealedRegions||(t.revealedRegions=[`meadow`]),t.revealedRegions.includes(e.region)||t.revealedRegions.push(e.region),this.revealed.add(e.region),e.beam.material.color.set(0xffd27b),e.beam.material.opacity=.34,e.ring.material.color.set(0xffd27b),this.rebuildTravelPoints(),this.game.requestSave()}onRuinCleared(e){e.cleared=!0,e.beam.material.color.set(7136975),e.beam.material.opacity=.08,e.portal.material.color.set(9169368),this.game.state.stats.ruinsCleared.length>=4&&(this.castle.cleared=!0,this.castle.barrier.visible=!1,this.castle.beam.material.color.set(7136975))}respawnCamp(e){if(e.enemies.some(e=>e.alive))return;let t={meadow:[`scavenger`,`archer`],forest:[`archer`,`scavenger`,`brute`],wetland:[`wisp`,`scavenger`],coast:[`archer`,`scavenger`],desert:[`brute`,`archer`],canyon:[`brute`,`archer`],snow:[`ice_wisp`,`brute`],lava:[`fire_wisp`,`brute`]},n=t[e.region]||t.meadow;e.enemies=e.enemies.filter(e=>e.alive);for(let t=0;t<e.count;t++){let r=t/e.count*Math.PI*2+Math.random(),i=3.4+Math.random()*4.5,a=new Sd(this.game,n[t%n.length],e.x+Math.cos(r)*i,e.z+Math.sin(r)*i,{campId:e.id,leash:34});e.enemies.push(a),this.enemies.push(a)}this.game.ui.toast(`${e.name} 的敌人因红月复苏`,`bad`)}igniteAt(e){if(this.fires.length>=14)return;if(this.game.weatherState===`rain`||this.game.weatherState===`storm`){this.game.spawnHitBurst(e,7310985);return}let t=Y(e.x,e.z);if(e.y-t>4||this.fires.some(t=>Math.hypot(t.x-e.x,t.z-e.z)<1.5))return;let n=new H,r=new W(new ta(.5,1.6,5),td(0xff8a3c,.8));r.position.y=.8;let i=new W(new ta(.28,1,5),td(0xffd16c,.9));i.position.y=.6;let a=xd(0xff8a3c,3.6);a.position.y=.8,n.add(r,i,a),n.position.set(e.x,t+.1,e.z),this.scene.add(n);let o={x:e.x,z:e.z,y:t,group:n,life:8+Math.random()*5,spread:0,damageCd:0,phase:Math.random()*5};return this.fires.push(o),o}spawnRaftSplash(){}update(e,t){this.time+=e,Xu(this.sky,t.timeHours,t.weatherState,t.camera,e),this.terrain.water.material.uniforms.uTime.value=this.time,this.grassMaterial?.userData?.shader&&(this.grassMaterial.userData.shader.uniforms.uTime.value=this.time);for(let e of this.lavaPools||[])e.mesh.material.opacity=.72+Math.sin(this.time*1.7+e.x)*.1,e.glow.material.opacity=.55+Math.sin(this.time*1.3+e.z)*.12;for(let e of this.campfireFlames){let t=this.time*7+e.phase;e.group.children[0].scale.y=.85+Math.sin(t)*.12,e.group.children[1].scale.y=.8+Math.cos(t*1.3)*.14,e.light&&(e.light.intensity=1+Math.sin(t*1.7)*.18)}for(let n of[...this.fires]){n.life-=e,n.damageCd-=e;let r=this.time*9+n.phase;if(n.group.children[0].scale.setScalar(.9+Math.sin(r)*.12),n.group.children[1].scale.setScalar(.85+Math.cos(r*1.4)*.1),n.group.children[2].material.opacity=.65+Math.sin(r*1.2)*.15,n.damageCd<=0){n.damageCd=.8;let e=t.player;e&&Math.hypot(e.position.x-n.x,e.position.z-n.z)<2.3&&e.takeDamage(.22,null,`火焰灼烧`);for(let e of this.enemies)e.alive&&Math.hypot(e.group.position.x-n.x,e.group.position.z-n.z)<2.4&&e.takeDamage(2.2,{fire:!0,noAggro:!0})}if((t.weatherState===`rain`||t.weatherState===`storm`)&&(n.life-=e*3),n.life<=0)this.scene.remove(n.group),n.group.traverse(e=>{e.geometry?.dispose?.(),e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.dispose?.()):e.material.dispose?.())}),this.fires.splice(this.fires.indexOf(n),1);else if(n.spread+=e,n.spread>1.8&&this.fires.length<10&&Math.random()<.5){n.spread=0;let e=Math.random()*Math.PI*2,t=n.x+Math.cos(e)*(2+Math.random()*3),r=n.z+Math.sin(e)*(2+Math.random()*3),i=Bu(t,r);[`meadow`,`forest`,`wetland`].includes(i)&&this.igniteAt(Td(t,Y(t,r),r))}}this.shrineMeshes&&(this.shrineMeshes.orb.material.color.setScalar(1),this.shrineMeshes.beam.material.opacity=.24+Math.sin(this.time*2.2)*.08,this.shrineMeshes.base.material.emissive?.setHex(0)),this.activeTrial&&this.updateTrial(e);for(let t of this.metalObjects)if(t.isGear)t.stasisTimer>0&&(t.stasisTimer-=e),t.group.rotation.y+=e*.2,t.group.children[0]&&(t.group.children[0].rotation.z+=e*(t.stasisTimer>0?.05:t.spin));else if(!t.held){t.vy-=20*e,t.group.position.y+=t.vy*e;let n=Y(t.group.position.x,t.group.position.z)+.7;t.group.position.y<n&&(t.group.position.y=n,t.vy=0)}let n=t.player?.position,r=(e,t,r)=>!n||Math.hypot(n.x-e,n.z-t)<r;for(let t of this.npcs){let n=r(t.x,t.z,78);if(t.group.visible=n,t.marker.visible=n,n){let n=this.time+t.phase;t.group.userData.visual.position.y=Math.sin(n*1.4)*.02,t.marker.position.y=t.y+2.4+Math.sin(n*2)*.08,t.marker.rotation.y+=e*1.2}}for(let t of this.memories){let n=r(t.x,t.z,95);t.group.visible=n,n&&(t.group.rotation.y+=e*.6,t.group.children[1].rotation.z+=e*.5,t.group.children[2].rotation.x+=e*.4,t.group.position.y=t.y+Math.sin(this.time*1.6+t.phase)*.18)}for(let e of this.chests){let t=r(e.x,e.z,55);e.group.visible=t,t&&!e.opened&&(e.glow.material.opacity=.45+Math.sin(this.time*2+e.x)*.16)}for(let e of this.campfireFlames){let t=r(e.group.position.x,e.group.position.z,70);e.group.visible=t,e.light&&(e.light.visible=r(e.group.position.x,e.group.position.z,35))}for(let e of this.breakables)e.group.visible=r(e.x,e.z,70);for(let e of this.capacityPuzzles||[])e.group.visible=r(e.x,e.z,60);for(let e of this.towers){let t=n?Math.hypot(n.x-e.x,n.z-e.z):999;e.ring.visible=t<230,e.beam.visible=t<460}for(let e of this.ruins||[]){let t=n?Math.hypot(n.x-e.x,n.z-e.z):999;e.portal.visible=t<230,e.beam.visible=t<520}if(this.castle){let e=n?Math.hypot(n.x-q.castle.x,n.z-q.castle.z):999;this.castle.barrier.visible=this.castle.barrier.visible&&e<260&&!this.castle.cleared,this.castle.beam.visible=e<600}for(let e of this.lavaPools||[]){let t=n?Math.hypot(n.x-e.x,n.z-e.z):999;e.mesh.visible=t<160,e.glow.visible=t<120}if(this.fireflyPoints&&(this.fireflyPoints.visible=r(0,200,280)),this.weatherParticles){let n=this.weatherParticles,r=t.camera.position,i=t.weatherState===`rain`||t.weatherState===`storm`||t.biomeAt(t.player?.position.x,t.player?.position.z)===`snow`;if(n.points.visible=i&&!this.env.isDungeon,n.points.visible){let i=t.biomeAt(t.player?.position.x,t.player?.position.z)===`snow`;n.points.material.color.set(i?0xe8f3f3:0xa9d7df),n.points.material.size=i?.16:.08,n.points.material.opacity=i?.85:.55,n.points.position.set(r.x,0,r.z);let a=n.positions,o=i?2.4:t.weatherState===`storm`?22:15;for(let t=0;t<n.count;t++)a[t*3+1]-=o*e,i?(a[t*3]+=Math.sin(this.time*1.3+t)*e*.5,a[t*3+2]+=Math.cos(this.time*1.1+t)*e*.3):a[t*3]+=e*2.2,a[t*3+1]<0&&(a[t*3+1]=32+Math.random()*10,a[t*3]=(Math.random()-.5)*58,a[t*3+2]=(Math.random()-.5)*58);n.points.geometry.attributes.position.needsUpdate=!0}}if(this.fireflyPoints){let n=t.isNight?t.isNight():!1;this.fireflyPoints.material.opacity=n?.85:0,n&&(this.fireflyPoints.rotation.y+=e*.005)}for(let t of this.towers)t.ring.rotation.z+=e*.25,t.ring.position.y=t.topY+2.3+Math.sin(this.time*1.4+t.x)*.12;for(let t of this.ruins||[])t.portal.rotation.z+=e*.6;this.castle&&(this.castle.barrier.rotation.y+=e*.03)}getCryoSurfaces(){let e=[];if(this.env.waterLevel>-900){let t=this.game.player;e.push({type:`water`,x:t.position.x,z:t.position.z,r:20,y:this.env.waterLevel})}return this.activeTrial?.type===`cryo`&&this.activeTrial.basin&&e.push({type:`basin`,...this.activeTrial.basin}),e}tryHitBreakable(e,t,n){for(let n of this.breakables)if(n.alive&&Math.hypot(e.x-n.x,e.z-n.z)<1.2&&Math.abs(e.y-(n.y+.6))<1.6)return n.hp-=t,this.game.spawnHitBurst(e,0xffc06a),n.hp<=0&&(n.alive=!1,this.scene.remove(n.group),this.game.explodeAt(Td(n.x,n.y+.5,n.z),5.5,28)),!0;if(this.activeTrial?.type===`observe`&&this.activeTrial.stones){for(let t of this.activeTrial.stones)if(!t.lit&&Math.hypot(e.x-t.x,e.z-t.z)<1)return t.lit=!0,t.group.visible=!1,this.activeTrial.stonesLit++,this.game.spawnRuneBurst(Td(t.x,t.y+1.4,t.z),7136975),this.game.audio.magic(`rune`),this.game.ui.updateTrialHUD(),this.activeTrial.stonesLit>=3&&this.completeTrial(),!0}if(this.activeTrial?.type===`stasis`&&this.activeTrial.gear){let t=this.activeTrial.gear;if(Math.hypot(e.x-t.group.position.x,e.z-t.group.position.z)<2.2)return t.stasisTimer>0?this.completeTrial():this.game.ui.toast(`齿轮仍在转动 · 先用停滞冻结它`,`bad`),!0}return!1}getUpdraftAt(e){for(let t of this.fires)if(Math.hypot(e.x-t.x,e.z-t.z)<4.2)return 1.5;return 0}getMapPOIs(){return this.pois}},jd=.42,Md=class{constructor(e){this.game=e,this.model=fd(),this.group=this.model.root,e.scene.add(this.group),this.position=new B(0,10,238),this.velocity=new B,this.vy=0,this.yaw=Math.PI,this.grounded=!0,this.mode=`ground`,this.groundOffset=0,this.maxHearts=6,this.health=6,this.maxStamina=100,this.stamina=100,this.staminaDelay=0,this.invuln=0,this.dodgeInvuln=0,this.dodgeTimer=0,this.dodgeCooldown=0,this.dead=!1,this.crouching=!1,this.shieldSurfing=0,this.blocking=!1,this.blockStart=0,this.blockHeldTime=0,this.aiming=!1,this.bowDraw=0,this.attackCharging=!1,this.attackCharge=0,this.attackTimer=0,this.attackDuration=.42,this.attackHitAt=0,this.attackIndex=0,this.attackHitDone=!1,this.attackCooldown=0,this.comboTimer=0,this.scoping=!1,this.photoMode=!1,this.lockTarget=null,this.mounted=null,this.raft=null,this.cutscene=!1,this.cutsceneType=null,this.cutsceneData=null,this.distanceTravelled=0,this.stepAccum=0,this.footstepPhase=0,this.cameraYaw=0,this.cameraPitch=.27,this.cameraDistance=6.6,this.cameraFov=60,this.cameraShake=0,this.cameraTarget=new B,this.cameraPosition=new B,this.cameraInitialized=!1,this.mouseSensitivity=.0023,this.arrowType=`normal`,this.env={heightAt:()=>0,colliders:[],platforms:[],waterLevel:-999,bounds:430,isDungeon:!1,name:`荒野`},this.stealth=!1,this.lastSafePosition=this.position.clone(),this.lastSurface=`grass`,this.effectTimers=[],this.attackBuff=1,this.defenseBuff=0,this.speedBuff=1,this.stealthBuff=0,this.coldBuff=0,this.heatBuff=0,this.pendingAttackHit=!1,this._initFromState()}_initFromState(){let e=this.game.state;this.maxHearts=e.maxHearts,this.health=Yl(e.hearts??e.player.health??e.maxHearts,0,this.maxHearts),this.maxStamina=e.maxStamina,this.stamina=Yl(e.stamina,0,this.maxStamina),this.position.x=e.player.x,this.position.z=e.player.z,this.yaw=e.player.yaw??Math.PI,this.arrowType=e.equipped.arrow||`normal`,this.cameraYaw=0,this.snapToGround(),this.updateWeaponVisual(),this.applyArmor(),this.snapCamera()}setEnvironment(e){this.env={...this.env,...e},this.snapToGround(),this.cameraInitialized=!1,this.snapCamera()}restoreEnvironment(e){this.setEnvironment(e)}getArmor(){let e=this.game.state.equipped.armor,t=Su[e]||Su.traveler,n=this.game.state.armorLevels?.[e]||0;return{...t,defense:t.defense+n,cold:t.cold+Math.floor(n/2),heat:t.heat+Math.floor(n/2),level:n}}getWeapon(){let e=this.game.state.inventory.weapons,t=this.game.state.equipped.weapon,n=e[t];return n?{...yu[n.id],durability:n.durability,index:t}:null}getBow(){let e=this.game.state.inventory.bows,t=this.game.state.equipped.bow,n=e[t];return n?{...bu[n.id],durability:n.durability,index:t}:{...bu.hunter_bow,durability:0,index:0}}getShield(){let e=this.game.state.inventory.shields,t=this.game.state.equipped.shield,n=e[t];return n?{...xu[n.id],durability:n.durability,index:t}:null}applyArmor(){let e=this.getArmor();this.defense=e.defense,this.model.setArmor()}updateWeaponVisual(){let e=this.getWeapon();e?this.model.setWeapon(e.type):this.model.setWeapon(`sword`)}baseGroundAt(e,t,n=this.position.y){let r=this.env.heightAt(e,t);if(this.env.platforms&&this.env.platforms.length)for(let i of this.env.platforms)i.active!==!1&&Math.hypot(e-i.x,t-i.z)<=i.r&&n>=(i.top??i.y)-1.35&&(r=Math.max(r,i.top??i.y));return r}groundWithOffset(e,t,n=this.position.y){return this.baseGroundAt(e,t,n)+this.groundOffset}snapToGround(){this.groundOffset=this.mounted?1.48:this.raft?.55:0,this.position.y=this.baseGroundAt(this.position.x,this.position.z,this.position.y)+this.groundOffset,this.vy=0,this.grounded=!0,this.mode=`ground`}isOverWater(){return this.env.waterLevel>-900&&this.baseGroundAt(this.position.x,this.position.z,this.position.y)<this.env.waterLevel-.3}getCameraForward(){return new B(-Math.sin(this.cameraYaw),0,-Math.cos(this.cameraYaw))}getCameraRight(){return new B(Math.cos(this.cameraYaw),0,-Math.sin(this.cameraYaw))}update(e){if(this.dead){this.updateCamera(e);return}let t=this.game;t.paused||t.cutsceneLock?this.updateCamera(e):(e=Math.min(e,.05),this._updateTimers(e),this.cutscene?(this._updateCutscene(e),this.updateCamera(e)):(this.mounted?this._updateMounted(e):this.raft?this._updateRaft(e):this._updateNormal(e),this._updateEffects(e),this.updateCamera(e),this._syncVisual(e),this.group.position.copy(this.position),this.group.rotation.y=this.yaw))}_updateTimers(e){if(this.invuln=Math.max(0,this.invuln-e),this.dodgeInvuln=Math.max(0,this.dodgeInvuln-e),this.dodgeTimer=Math.max(0,this.dodgeTimer-e),this.dodgeCooldown=Math.max(0,this.dodgeCooldown-e),this.shieldSurfing=Math.max(0,this.shieldSurfing-e),this.attackCooldown=Math.max(0,this.attackCooldown-e),this.comboTimer=Math.max(0,this.comboTimer-e),this.comboTimer<=0&&(this.attackIndex=0),this.attackTimer>0){this.attackTimer=Math.max(0,this.attackTimer-e);let t=this.attackDuration-this.attackTimer;if(!this.attackHitDone&&t>=this.attackHitAt){this.attackHitDone=!0;let e=this.getWeapon();this.game.performMeleeHit(this,e,this.attackIndex,this.attackDuration,this.heavyAttack)}}this.blocking&&(this.blockHeldTime+=e),this.aiming&&(this.bowDraw=Math.min(1.25,this.bowDraw+e)),this.staminaDelay>0&&(this.staminaDelay-=e),this.invuln<=0&&!this.dead&&this.game.ui.setDamageFlash(0)}_updateNormal(e){let t=this.game.input,n=this.getCameraForward(),r=this.getCameraRight(),i=0,a=0;t.isDown(`KeyW`)&&(i+=n.x,a+=n.z),t.isDown(`KeyS`)&&(i-=n.x,a-=n.z),t.isDown(`KeyD`)&&(i+=r.x,a+=r.z),t.isDown(`KeyA`)&&(i-=r.x,a-=r.z);let o=Math.hypot(i,a)>.01;if(o){let e=Math.hypot(i,a);i/=e,a/=e}let s=+!!t.isDown(`ArrowLeft`)-!!t.isDown(`ArrowRight`),c=+!!t.isDown(`ArrowDown`)-!!t.isDown(`ArrowUp`);if(s&&(this.cameraYaw+=s*e*1.8),c&&(this.cameraPitch=Yl(this.cameraPitch+c*e*1.1,-.12,.95)),this.aiming=!!t.mouse.right&&!this.blocking,this.blocking=t.isDown(`KeyQ`)&&!this.aiming&&!!this.getShield()&&this.getShield().durability>0,this.blocking?this.crouching=!1:this.blockHeldTime=0,this.aiming?t.consumeMouse(`left`)&&this.attackCooldown<=0&&(this.game.fireBow(this),this.attackCooldown=.3):t.consumeMouse(`left`)&&!this.blocking&&(this.attackCharging=!0,this.attackCharge=0),this.attackCharging&&(this.attackCharge+=e,t.mouse.left||(this.attackCharging=!1,this.blocking||this.startAttack(this.attackCharge>.58))),t.consume(`Space`)&&(this.grounded?(this.vy=6.7,this.grounded=!1,this.mode=`air`,this.game.audio.footstep(`grass`)):this.mode===`air`&&this.stamina>8&&(this.mode=`glide`,this.vy=Math.max(this.vy,-1.2),this.game.ui.toast(`滑翔伞展开 · 按住方向控制 · 消耗耐力`),this.game.audio.magic(`rune`))),(t.consume(`ControlLeft`)||t.consume(`ControlRight`))&&this.dodgeCooldown<=0&&this.stamina>=18){let e=o?new B(i,0,a):n.clone();this.velocity.set(e.x*12.5,0,e.z*12.5),this.dodgeTimer=.3,this.dodgeCooldown=.75,this.dodgeInvuln=.42,this.invuln=Math.max(this.invuln,.42),this.stamina-=18,this.staminaDelay=.6,this.yaw=Math.atan2(e.x,e.z),this.game.audio.attack(`sword`),this.game.ui.setContextHint(`闪避中 · 无敌时间 0.4 秒`)}if(this.dodgeTimer>0){this.position.x+=this.velocity.x*e,this.position.z+=this.velocity.z*e,this.velocity.multiplyScalar(Math.exp(-5.5*e)),this._resolveWorldCollisions();let t=this.groundWithOffset(this.position.x,this.position.z);this.position.y<=t+.4&&(this.position.y=t),this.yaw=Math.atan2(this.velocity.x,this.velocity.z),this._updateFootsteps(e,this.velocity.length(),!1),this._updateCameraFromTarget();return}let l=this._slopeAt(this.position.x,this.position.z),u=4.6;if(this.aiming?u=2.8:this.blocking?u=2.15:this.crouching?u=2:t.isAnyDown(`ShiftLeft`,`ShiftRight`)&&this.stamina>.5&&(u=7.7),u*=this.speedBuff,this.attackTimer>0&&(u*=.35),this.mode===`climb`&&(u=1.9),this.mode===`swim`&&(u=2.9),this.mode===`glide`&&(u=9.2),!o&&(this.grounded||this.mode===`climb`||this.mode===`swim`)&&(u=0),this.shieldSurfing>0&&(u=Math.max(u,8.4)),t.isAnyDown(`ShiftLeft`,`ShiftRight`)&&o&&this.grounded&&!this.aiming&&!this.blocking&&!this.crouching&&(this.stamina-=12.5*e,this.staminaDelay=.6,this.stamina<=0&&(this.stamina=0,this.game.ui.toast(`耐力耗尽`,`bad`))),!this.grounded&&this.mode!==`glide`&&(this.mode=`air`),this.grounded&&o){let t=this.position.x+i*.8,n=this.position.z+a*.8,r=this.env.heightAt(t,n);(l>.47||r-this.env.heightAt(this.position.x,this.position.z)>.9)&&this.stamina>0&&!this.aiming&&!this.blocking&&!this.mounted?(this.mode=`climb`,this.stamina-=(this.slippery?20:10.5)*e,this.staminaDelay=.55):this.mode===`climb`&&(l<.32||this.stamina<=0)&&(this.mode=this.isOverWater()?`swim`:`ground`)}else this.grounded&&(this.mode=this.isOverWater()?`swim`:`ground`);this.mode===`climb`&&this.stamina<=0&&(this.stamina=0,this.mode=`air`,this.grounded=!1,this.vy=-1.5,this.game.ui.toast(`耐力耗尽，从岩壁滑落`,`bad`));let d=u;this.mode===`climb`&&(d=Math.min(d,1.9));let f=o?i*d:0,p=o?a*d:0,m=this.grounded?o?14:18:3.2;this.velocity.x=Ql(this.velocity.x,f,m,e),this.velocity.z=Ql(this.velocity.z,p,m,e),this.mode===`glide`&&o&&(this.velocity.x=Ql(this.velocity.x,i*d,3.2,e),this.velocity.z=Ql(this.velocity.z,a*d,3.2,e)),this.position.x+=this.velocity.x*e,this.position.z+=this.velocity.z*e,this._resolveWorldCollisions();let h=this.env.heightAt(this.position.x,this.position.z),g=this.env.waterLevel>-900&&h<this.env.waterLevel-.3,_=this.baseGroundAt(this.position.x,this.position.z,this.position.y);if(g&&_>this.env.waterLevel+.25&&_<=this.position.y+1.5){this.mode=`ground`,this.grounded=!0,this.groundOffset=0,this.position.y=_,this.vy=0,this._updateVerticalTargetYaw(e,i,a,o),this._updateFootsteps(e,Math.hypot(this.velocity.x,this.velocity.z),!1);return}if(g&&this.position.y<=this.env.waterLevel+.45&&this.mode!==`glide`){this.mode=`swim`,this.grounded=!1,this.groundOffset=0,this.position.y=this.env.waterLevel-.45+Math.sin(performance.now()*.003)*.05,this.vy=0,o&&(this.stamina-=5.2*e,this.staminaDelay=.6),this.stamina<=0?(this.drownTimer=(this.drownTimer||0)+e,this.drownTimer>1.4&&(this.drownTimer=0,this.takeDamage(.5,null,`溺水`))):this.drownTimer=0,this._updateFootsteps(e,this.velocity.length(),!0),this._updateVerticalTargetYaw(e,i,a,o),this._updateEffects(e);return}this.mode===`swim`&&!g&&(this.mode=`ground`,this.grounded=!0);let v=this.baseGroundAt(this.position.x,this.position.z,this.position.y)+this.groundOffset;if(this.mode===`glide`){this.stamina-=3.4*e,this.staminaDelay=.4;let t=this.game.getUpdraftAt?this.game.getUpdraftAt(this.position):0;this.vy=t>0?2.8+t:-1.75;let n=this.game.getWindVector?this.game.getWindVector():{x:0,z:0};this.position.x+=n.x*e,this.position.z+=n.z*e,this.position.y+=this.vy*e,this.grounded=!1,this.stamina<=0&&(this.stamina=0,this.mode=`air`,this.game.ui.toast(`耐力耗尽，滑翔伞收起`,`bad`)),this.position.y<=v&&(this.position.y=v,this._land())}else this.grounded?(v>this.position.y+.04?this.position.y=Ql(this.position.y,v,22,e):v<this.position.y-.65?(this.grounded=!1,this.mode=`air`,this.vy=0):this.position.y=v,this.mode===`climb`&&(this.position.y=Ql(this.position.y,v,14,e))):(this.vy-=20*e,this.position.y+=this.vy*e,this.position.y<=v&&(this.position.y=v,this._land()));this._updateVerticalTargetYaw(e,i,a,o),this._updateFootsteps(e,Math.hypot(this.velocity.x,this.velocity.z),!1),this.distanceTravelled+=Math.hypot(this.velocity.x,this.velocity.z)*e,this.game.state.stats.distance+=Math.hypot(this.velocity.x,this.velocity.z)*e,this.health>0&&this.health<this.maxHearts*.34?this.game.ui.setLowHealth(!0):this.game.ui.setLowHealth(!1)}_updateVerticalTargetYaw(e,t,n,r){let i=this.yaw;if(this.lockTarget&&this.lockTarget.alive){let e=this.lockTarget.group.position.clone().sub(this.position);i=Math.atan2(e.x,e.z)}else this.aiming?i=Math.atan2(-Math.sin(this.cameraYaw),-Math.cos(this.cameraYaw)):r&&(i=Math.atan2(t,n));this.mode===`climb`&&(i=Math.atan2(-Math.sin(this.cameraYaw),-Math.cos(this.cameraYaw))),(r||this.aiming||this.lockTarget&&this.lockTarget.alive||this.mode===`climb`)&&(this.yaw=$l(this.yaw,i,1-Math.exp(-12*e))),this.aiming&&!this.lockTarget&&(this.yaw=$l(this.yaw,i,1-Math.exp(-20*e)))}_updateFootsteps(e,t,n){if(t<.8){this.stepAccum=0;return}this.stepAccum+=e*t;let r=n?1.5:t>6?2.2:1.7;if(this.stepAccum>r){this.stepAccum=0;let e=this.game.biomeAt?this.game.biomeAt(this.position.x,this.position.z):`meadow`,t=this.env.isDungeon?`stone`:e===`coast`||e===`wetland`?`water`:e===`snow`?`snow`:`grass`;this.lastSurface=t,this.game.audio.footstep(t),t===`water`&&!n&&this.game.spawnSplash(this.position)}}_land(){let e=-this.vy,t=this.mode===`glide`;this.vy=0,this.grounded=!0,this.mode=`ground`,this.game.audio.footstep(this.env.isDungeon?`stone`:`grass`),e>16&&!t?(this.takeDamage(Math.min(4.2,(e-14)*.55),null,`坠落冲击`),this.game.shakeCamera(.5)):e>10&&!t&&this.takeDamage((e-9)*.18,null,`坠落`)}_slopeAt(e,t){let n=.7,r=this.env.heightAt(e-n,t),i=this.env.heightAt(e+n,t),a=this.env.heightAt(e,t-n),o=this.env.heightAt(e,t+n),s=r-i,c=a-o,l=2*n;return 1-l/Math.hypot(s,l,c)}_resolveWorldCollisions(){let e=this.env.colliders||[];for(let t of e)if(!(t.maxY!==void 0&&this.position.y>t.maxY)&&!(t.minY!==void 0&&this.position.y+1.8<t.minY)){if(t.r!==void 0){let e=this.position.x-t.x,n=this.position.z-t.z,r=Math.hypot(e,n),i=t.r+jd;r<i&&(r<.001?this.position.x+=i:(this.position.x=t.x+e/r*i,this.position.z=t.z+n/r*i))}else{let e=t.minX,n=t.maxX,r=t.minZ,i=t.maxZ,a=Yl(this.position.x,e,n),o=Yl(this.position.z,r,i),s=this.position.x-a,c=this.position.z-o,l=Math.hypot(s,c);if(l<jd){if(l<1e-4){let t=this.position.x-e,a=n-this.position.x,o=this.position.z-r,s=i-this.position.z,c=Math.min(t,a,o,s);c===t?this.position.x=e-jd:c===a?this.position.x=n+jd:c===o?this.position.z=r-jd:this.position.z=i+jd}else this.position.x+=s/l*(jd-l),this.position.z+=c/l*(jd-l)}}}let t=this.env.bounds??430;this.position.x=Yl(this.position.x,-t,t),this.position.z=Yl(this.position.z,-t,t)}_updateMounted(e){let t=this.game.input,n=this.getCameraForward(),r=this.getCameraRight(),i=0,a=0;t.isDown(`KeyW`)&&(i+=n.x,a+=n.z),t.isDown(`KeyS`)&&(i-=n.x,a-=n.z),t.isDown(`KeyD`)&&(i+=r.x,a+=r.z),t.isDown(`KeyA`)&&(i-=r.x,a-=r.z);let o=Math.hypot(i,a)>.01;if(o){let e=Math.hypot(i,a);i/=e,a/=e}let s=+!!t.isDown(`ArrowLeft`)-!!t.isDown(`ArrowRight`);s&&(this.cameraYaw+=s*e*1.8);let c=(t.isAnyDown(`ShiftLeft`,`ShiftRight`)?12.5:8.2)*this.speedBuff,l=o?i*c:0,u=o?a*c:0;this.velocity.x=Ql(this.velocity.x,l,o?5.5:7,e),this.velocity.z=Ql(this.velocity.z,u,o?5.5:7,e);let d=this.position.x,f=this.position.z;this.position.x+=this.velocity.x*e,this.position.z+=this.velocity.z*e,this.env.heightAt(this.position.x,this.position.z)<this.env.waterLevel-.35&&(this.position.x=d,this.position.z=f,this.velocity.set(0,0,0),this.mountWarned||(this.game.ui.toast(`马匹不愿踏入深水`,`bad`),this.mountWarned=!0)),this._resolveWorldCollisions();let p=this.baseGroundAt(this.position.x,this.position.z,this.position.y)+1.48;this.position.y=Ql(this.position.y,p,15,e),o&&(this.yaw=$l(this.yaw,Math.atan2(i,a),1-Math.exp(-7*e))),this._updateFootsteps(e,this.velocity.length(),!1),this.game.updateHorse(e,this),t.consume(`Space`)&&this.grounded&&(this.vy=5.2,this.grounded=!1,this.position.y+=.1,this.game.audio.horse()),this.mode=this.grounded?`ground`:`air`,this.groundOffset=1.48,this.position.y>p+.15?(this.vy-=18*e,this.position.y+=this.vy*e,this.position.y<=p&&(this.position.y=p,this.vy=0,this.grounded=!0)):(this.position.y=p,this.vy=0,this.grounded=!0),this._updateVerticalTargetYaw(e,i,a,o)}_updateRaft(e){let t=this.game.input,n=this.getCameraForward(),r=this.getCameraRight(),i=0,a=0;t.isDown(`KeyW`)&&(i+=n.x,a+=n.z),t.isDown(`KeyS`)&&(i-=n.x,a-=n.z),t.isDown(`KeyD`)&&(i+=r.x,a+=r.z),t.isDown(`KeyA`)&&(i-=r.x,a-=r.z);let o=Math.hypot(i,a)>.01;if(o){let e=Math.hypot(i,a);i/=e,a/=e}this.velocity.x=Ql(this.velocity.x,i*3.8,3,e),this.velocity.z=Ql(this.velocity.z,a*3.8,3,e),this.position.x+=this.velocity.x*e,this.position.z+=this.velocity.z*e,this.position.y=this.env.waterLevel+.35,this.groundOffset=.55,o&&(this.yaw=$l(this.yaw,Math.atan2(i,a),1-Math.exp(-3*e))),this.grounded=!1,this.mode=`raft`,this.game.updateRaft(e,this)}_updateEffects(e){if(this.effectTimers.length){for(let t of this.effectTimers)t.remaining-=e,t.remaining<=0&&(t.done=!0,this.game.ui.toast(`${t.name}效果结束`));this.effectTimers=this.effectTimers.filter(e=>!e.done),this._recomputeBuffs()}this.staminaDelay<=0&&!this.dead&&this.mode!==`climb`&&this.mode!==`glide`&&this.mode!==`swim`&&(this.stamina=Math.min(this.maxStamina,this.stamina+22*e)),this.stamina<=0&&(this.stamina=0),this.attackBuff>1&&(this.attackBuff=Math.max(1,this.attackBuff-e*1e-4))}_recomputeBuffs(){this.attackBuff=1,this.stealthBuff=0,this.coldBuff=0,this.heatBuff=0,this.speedBuff=1,this.defenseBuff=0;for(let e of this.effectTimers)e.type===`attack`&&(this.attackBuff=Math.max(this.attackBuff,e.mult||1.25)),e.type===`stealth`&&(this.stealthBuff=Math.max(this.stealthBuff,e.value||1)),e.type===`cold`&&(this.coldBuff=Math.max(this.coldBuff,e.value||1)),e.type===`heat`&&(this.heatBuff=Math.max(this.heatBuff,e.value||1)),e.type===`speed`&&(this.speedBuff=Math.max(this.speedBuff,1.18))}applyFoodEffects(e){if(e){e.heal&&this.heal(e.heal);for(let t of e.effects||[]){if(t.type===`stamina`){this.stamina=Math.min(this.maxStamina,this.maxStamina*(t.value>=2?1:.65));continue}let e=this.effectTimers.find(e=>e.type===t.type);e?(e.remaining=Math.max(e.remaining,t.duration),e.value=Math.max(e.value||0,t.value||0),e.mult=Math.max(e.mult||1,t.mult||1)):this.effectTimers.push({...t,remaining:t.duration})}this._recomputeBuffs(),this.game.ui.toast(`食用 ${e.name} · 恢复 ${e.heal} 颗心`),this.game.audio.heal()}}startAttack(e=!1){if(this.attackCooldown>0||this.attackTimer>0||this.aiming||this.blocking||this.mounted)return;let t=this.getWeapon(),n=t?yu[t.id].speed:.36;if(this.attackDuration=n*(e?1.6:1),this.attackTimer=this.attackDuration,this.attackHitAt=this.attackDuration*(e?.56:.44),this.attackHitDone=!1,this.heavyAttack=e,this.attackIndex=(this.attackIndex+1)%3,this.comboTimer=.9,this.attackCooldown=e?.55:.12,e){if(this.stamina<18){this.attackTimer=0,this.game.ui.toast(`耐力不足，无法重击`,`bad`);return}this.stamina-=18,this.staminaDelay=.5}if(this.game.audio.attack(t?.type||`sword`),this.lockTarget&&this.lockTarget.alive){let e=this.lockTarget.group.position.clone().sub(this.position);this.yaw=Math.atan2(e.x,e.z)}else{let e=this.game.findNearestEnemy(this.position,5.5,this.yaw);if(e){let t=e.group.position.clone().sub(this.position);this.yaw=Math.atan2(t.x,t.z)}}}fireBowCharge(){return Yl(this.bowDraw/1.1,.25,1)}onBowFired(){this.bowDraw=0}blockDamage(e,t){let n=this.getShield();if(!n)return e;let r=e*(1-n.defense),i=2+e*4,a=this.game.state.inventory.shields[this.game.state.equipped.shield];return a&&(a.durability=Math.max(0,a.durability-i),a.durability<=0&&(this.game.state.inventory.shields.splice(this.game.state.equipped.shield,1),this.game.state.equipped.shield=0,this.game.ui.toast(`盾牌碎裂了！`,`bad`),this.blocking=!1,this.game.audio.block())),this.stamina=Math.max(0,this.stamina-8),this.game.shakeCamera(.18),this.game.audio.block(),r}takeDamage(e,t=null,n=`受到攻击`,r={}){if(this.dead||this.game.godmode)return;if(this.invuln>0){this.dodgeInvuln>0&&t&&!this.perfectDodgeDone&&(this.perfectDodgeDone=!0,this.game.onPerfectDodge(t),this.stamina=Math.min(this.maxStamina,this.stamina+16));return}let i=this.getArmor(),a=Math.min(.45,i.defense*.035),o=t?.group?.position||t?.position,s=!1;if(this.blocking&&o){let n=new B(o.x-this.position.x,0,o.z-this.position.z).normalize();if(new B(Math.sin(this.yaw),0,Math.cos(this.yaw)).dot(n)>.25){if(s=!0,this.blockHeldTime<.34&&t?.stagger){t.stagger(1.7),this.game.onPerfectParry(t),this.game.audio.parry(),this.stamina=Math.min(this.maxStamina,this.stamina+24),this.game.ui.toast(`完美格挡 · 敌人失衡`,`gold`),this.invuln=.3;return}e=this.blockDamage(e,t)}}e*=1-a,this.health=Math.max(0,this.health-e),this.invuln=.75,this.game.ui.setDamageFlash(s?.35:.8),this.game.shakeCamera(s?.2:.48),this.game.audio.hurt(),this.game.ui.setHearts(this.health,this.maxHearts),this.game.ui.setContextHint(s?`格挡了 ${Math.round(e*100)/100} 颗心的伤害`:`${n} · -${Math.round(e*10)/10} 颗心`),this.health<=0&&(this.dead=!0,this.game.onPlayerDeath(n))}heal(e){this.health=Yl(this.health+e,0,this.maxHearts),this.game.ui.setHearts(this.health,this.maxHearts),this.game.ui.toast(`恢复 ${e} 颗心`)}addHeartContainer(e=1){this.maxHearts+=e,this.health=this.maxHearts,this.game.ui.setHearts(this.health,this.maxHearts)}addStaminaContainer(e=15){this.maxStamina+=e,this.stamina=this.maxStamina,this.game.ui.toast(`耐力上限提升至 ${this.maxStamina}`)}reviveAt(e,t,n){this.dead=!1,this.health=this.maxHearts,this.stamina=this.maxStamina,this.invuln=2,this.position.set(e,0,t),this.velocity.set(0,0,0),this.vy=0,this.snapToGround(),this.lockTarget=null,this.game.ui.setHearts(this.health,this.maxHearts),this.game.ui.setLowHealth(!1),this.game.ui.setDamageFlash(0),this.game.ui.toast(`在 ${n} 复苏`),this.cameraInitialized=!1,this.snapCamera()}dismount(){if(!this.mounted)return;let e=this.mounted;this.mounted=null,this.groundOffset=0,this.snapToGround(),e&&this.game.placeHorseNearby(e,this.position),this.game.ui.toast(`已下马`)}mount(e){e&&(this.mounted=e,this.groundOffset=1.48,this.raft=null,this.snapToGround(),this.game.audio.horse(),this.game.ui.toast(`骑乘中 · E 下马 · Shift 疾驰`))}boardRaft(e){this.raft=e,this.mounted=null,this.groundOffset=.55,this.position.set(e.group.position.x,this.env.waterLevel+.35,e.group.position.z),this.game.ui.toast(`木筏已离岸 · WASD 划行 · E 上岸`)}leaveRaft(){this.raft=null,this.groundOffset=0,this.snapToGround()}startShieldSurf(){return!this.getShield()||!this.grounded||this.mounted||this.mode!==`ground`||this.stamina<14?!1:(this.shieldSurfing=2.4,this.stamina-=14,this.staminaDelay=.5,this.velocity.x*=1.25,this.velocity.z*=1.25,this.game.audio.footstep(`stone`),this.game.ui.toast(`盾牌滑行 · 速度提升，持续消耗耐力`),!0)}beginTowerClimb(e,t){this.cutscene=!0,this.cutsceneType=`towerClimb`,this.cutsceneData={tower:e,start:this.position.clone(),topY:t,t:0,duration:2.8,angle:Math.atan2(this.position.x-e.x,this.position.z-e.z),radius:e.climbRadius||5.5},this.grounded=!1,this.mode=`climb`,this.vy=0,this.velocity.set(0,0,0),this.game.ui.toast(`开始攀爬高塔 · 消耗耐力`),this.game.audio.magic(`rune`)}_updateCutscene(e){if(this.cutsceneType===`towerClimb`){let t=this.cutsceneData;t.t=Math.min(1,t.t+e/t.duration);let n=su(t.t),r=t.angle+n*Math.PI*3.6,i=t.radius*(1-n*.25);this.position.x=t.tower.x+Math.sin(r)*i,this.position.z=t.tower.z+Math.cos(r)*i,this.position.y=Xl(t.start.y,t.topY,n)+Math.sin(n*Math.PI*6)*.18,this.yaw=Math.atan2(t.tower.x-this.position.x,t.tower.z-this.position.z),this.stamina=Math.max(10,this.stamina-e*4),t.t>=1&&(this.cutscene=!1,this.cutsceneType=null,this.position.x=t.tower.x,this.position.z=t.tower.z+1.2,this.position.y=t.topY,this.grounded=!0,this.mode=`ground`,this.game.onTowerTopReached(t.tower))}}updateCamera(e){let t=this.game.camera;if(!t)return;if(!this.game.paused&&!this.game.ui.modalOpen){let e=this.game.input.mouseDX,t=this.game.input.mouseDY;this.cutscene||(this.cameraYaw-=e*this.mouseSensitivity,this.cameraPitch=Yl(this.cameraPitch+t*this.mouseSensitivity*.8,-.12,.92))}if(this.lockTarget&&this.lockTarget.alive&&!this.scoping&&!this.cutscene){let t=this.lockTarget.group.position.clone().sub(this.position),n=Math.atan2(-t.x,-t.z);this.cameraYaw=$l(this.cameraYaw,n,1-Math.exp(-1.8*e))}let n=1.5,r=this.cameraDistance,i=60;this.scoping?(r=1.65,i=25,n=1.75):this.aiming?(r=3.3,i=48,n=1.6):this.mode===`glide`?(r=7.6,i=68,n=1.7):this.mounted?(r=8,i=62,n=2.35):this.mode===`swim`&&(n=1.2),(this.mode===`glide`||this.aiming||this.scoping)&&(r*=1);let a=this.cameraShake;this.cameraShake=Math.max(0,this.cameraShake-e*1.9);let o=new B(this.position.x,this.position.y+n,this.position.z),s=Math.cos(this.cameraPitch),c=new B(o.x+Math.sin(this.cameraYaw)*r*s,o.y+Math.sin(this.cameraPitch)*r+.3,o.z+Math.cos(this.cameraYaw)*r*s),l=r;if(this.env.heightAt){for(let e=1;e<=6;e++){let t=e/6,n=Xl(o.x,c.x,t),i=Xl(o.z,c.z,t);if(Xl(o.y,c.y,t)<this.env.heightAt(n,i)+.55){l=Math.max(1.2,r*(t-.18));break}}let e=l*s;c.x=o.x+Math.sin(this.cameraYaw)*e,c.z=o.z+Math.cos(this.cameraYaw)*e,c.y=o.y+Math.sin(this.cameraPitch)*l+.3;let t=this.env.heightAt(c.x,c.z);c.y<t+.6&&(c.y=t+.6)}if(this.mounted){let e=this.env.heightAt(c.x,c.z);c.y<e+1.2&&(c.y=e+1.2)}if(!this.cameraInitialized)this.cameraPosition.copy(c),this.cameraTarget.copy(o),this.cameraInitialized=!0;else{let t=this.cutscene?2.2:this.mode===`glide`?5.2:9.5;this.cameraPosition.x=Ql(this.cameraPosition.x,c.x,t,e),this.cameraPosition.y=Ql(this.cameraPosition.y,c.y,t,e),this.cameraPosition.z=Ql(this.cameraPosition.z,c.z,t,e),this.cameraTarget.x=Ql(this.cameraTarget.x,o.x,13,e),this.cameraTarget.y=Ql(this.cameraTarget.y,o.y,13,e),this.cameraTarget.z=Ql(this.cameraTarget.z,o.z,13,e)}a>.01&&(this.cameraPosition.x+=(Math.random()-.5)*a*.55,this.cameraPosition.y+=(Math.random()-.5)*a*.45,this.cameraPosition.z+=(Math.random()-.5)*a*.55),t.position.copy(this.cameraPosition),t.lookAt(this.cameraTarget),t.fov=Ql(t.fov,i,6,e),t.updateProjectionMatrix(),this.model.root.visible=!this.scoping&&!this.game.hidePlayerModel}snapCamera(){this.cameraInitialized=!1,this.cameraTarget.set(this.position.x,this.position.y+1.5,this.position.z),this.cameraPosition.set(this.cameraTarget.x+Math.sin(this.cameraYaw)*this.cameraDistance,this.cameraTarget.y+Math.sin(this.cameraPitch)*this.cameraDistance+.3,this.cameraTarget.z+Math.cos(this.cameraYaw)*this.cameraDistance),this.updateCamera(1/60)}_syncVisual(e){let t=Math.hypot(this.velocity.x,this.velocity.z);this.model.update(e,{speed:t,attack:this.attackTimer,attackDuration:this.attackDuration,attackIndex:this.attackIndex,blocking:this.blocking,aiming:this.aiming,climbing:this.mode===`climb`,gliding:this.mode===`glide`,swimming:this.mode===`swim`,mounted:!!this.mounted,crouching:this.crouching,lookYaw:0})}getForwardVector(){return new B(Math.sin(this.yaw),0,Math.cos(this.yaw))}getAimRay(){let e=this.game.camera,t=new B;return e.getWorldDirection(t),{origin:e.position.clone().add(t.clone().multiplyScalar(1.2)),dir:t}}getCurrentBiome(){return this.game.biomeAt?this.game.biomeAt(this.position.x,this.position.z):`meadow`}getTotalDefense(){return this.getArmor().defense+(this.blocking?(this.getShield()?.defense||0)*5:0)}},Nd=(e,t,n)=>new B(e,t,n),Pd=class{constructor(e,t,n=!1){this.game=e,this.ruin=t,this.isFinal=n,this.scene=new kn,this.scene.background=new U(n?1182227:463375),this.scene.fog=new On(n?1445143:464658,.018),this.colliders=[],this.platforms=[],this.interactables=[],this.metalObjects=[],this.rootTargets=[],this.terminals=[],this.boss=null,this.bossActive=!1,this.cleared=!1,this.time=0,this.energyBeams=[],this.sceneLights=[],this.env={heightAt:()=>0,colliders:this.colliders,platforms:this.platforms,waterLevel:-999,bounds:43,isDungeon:!0,name:n?`王都核心`:t.name},this.buildRoom(),this.buildTerminals(),this.buildConsole(),this.buildExit(),this.buildLighting(),n&&this.buildFinalChains(),this.uiObjective()}addCollider(e){this.colliders.push(e)}addInteractable(e){return this.interactables.push(e),e}addWall(e,t,n,r,i=14){this.addCollider({minX:e,maxX:t,minZ:n,maxZ:r,maxY:i})}buildRoom(){let e=this.scene,t=X(3687999),n=X(2239784),r=X(2964277),i=6019524,a=new W(new $i(90,.5,84),r);a.position.set(0,-.26,-4),a.receiveShadow=!0,e.add(a);let o=new ti({color:2784624,transparent:!0,opacity:.5});for(let t=-3;t<=3;t++){let n=new W(new $i(.08,.02,34),o);n.position.set(t*5.5,.005,3),e.add(n);let r=new W(new $i(34,.02,.08),o);r.position.set(0,.006,t*5+4),e.add(r)}let s=new W(new G(6.5,7.5,.6,10),t);s.position.set(0,.15,4),s.receiveShadow=!0,e.add(s),this.platforms.push({x:0,z:4,r:6.3,top:.45});for(let[n,r,i,a]of[[-45,45,-46.5,-45.5],[-45,-4,36.5,37.5],[4,45,36.5,37.5],[-46.5,-45.5,-46,37],[45.5,46.5,-46,37]]){let o=new W(new $i(r-n,14,a-i),t);o.position.set((n+r)/2,7,(i+a)/2),o.receiveShadow=!0,o.castShadow=!0,e.add(o),this.addWall(n,r,i,a,14)}for(let[t,r,i,a]of[[-15,-14,-45,-24],[14,15,-45,-24],[-44,-4,-25,-24],[4,44,-25,-24],[-44,-25,-15,-14],[-44,-25,14,15],[-25,-24,-14,-4],[-25,-24,4,14],[25,44,-15,-14],[25,44,14,15],[24,25,-14,-4],[24,25,4,14]]){let o=new W(new $i(r-t,14,a-i),n);o.position.set((t+r)/2,7,(i+a)/2),o.receiveShadow=!0,e.add(o),this.addWall(t,r,i,a,14)}for(let r=0;r<6;r++){let a=r*Math.PI/3+Math.PI/6,o=Math.cos(a)*16,s=Math.sin(a)*12+8,c=new W(new G(.75,1,12,7),t);c.position.set(o,6,s),c.castShadow=!0,e.add(c);let l=new W(new $i(2.4,.5,2.4),n);l.position.set(o,12.2,s),e.add(l),this.addCollider({x:o,z:s,r:1.1,maxY:12});let u=new W(new $i(.1,3.2,.12),new ti({color:i,transparent:!0,opacity:.45}));u.position.set(o+Math.cos(a)*.8,5,s+Math.sin(a)*.8),e.add(u)}for(let t=0;t<5;t++){let r=new W(new $i(90,.5,.5),n);r.position.set(0,13.4,-34+t*17),e.add(r)}for(let[t,n]of[[0,-34],[-34,0],[34,0]]){let r=new W(new _a(3,.08,5,24),new ti({color:i,transparent:!0,opacity:.5}));r.rotation.x=Math.PI/2,r.position.set(t,.02,n),e.add(r)}let c=X(5595994);for(let t of[-1,1]){let n=new W(new $i(1,7.5,1.2),c);n.position.set(t*4.3,3.75,35.5),e.add(n),this.addCollider({x:t*4.3,z:35.5,r:.8,maxY:7.5})}let l=new W(new $i(9.5,1.2,1.2),c);l.position.set(0,7.3,35.5),e.add(l),this.exitPos=Nd(0,1,33.2)}buildTerminals(){let e=[{x:0,z:-34,name:`北方终端`,room:`north`},{x:-34,z:0,name:`西方终端`,room:`west`},{x:34,z:0,name:`东方终端`,room:`east`}];for(let t=0;t<e.length;t++){let n=e[t],r=new H,i=new W(new G(1.6,2,.7,8),X(5070164));i.position.y=.35;let a=new W(new G(.55,.8,2.1,6),X(5925728));a.position.y=1.55;let o=new W(new fa(.45,1),td(3562325,.9));o.position.y=2.85;let s=new W(new _a(.9,.05,4,20),td(3562325,.6));s.rotation.x=Math.PI/2,s.position.y=2.85;let c=xd(3562325,2.5);c.position.y=2.85,r.add(i,a,o,s,c),r.position.set(n.x,0,n.z),this.scene.add(r),this.addCollider({x:n.x,z:n.z,r:1.6,maxY:3});let l={...n,group:r,orb:o,ring:s,glow:c,ready:!1,activated:!1,beam:null};this.terminals.push(l),this.spawnChallenge(l,t),this.addInteractable({id:`terminal-`+t,type:`terminal`,label:n.name,sub:`将能量导回中央核心`,pos:Nd(n.x,1.2,n.z),radius:3.6,prompt:()=>l.activated?`终端已导入能量`:l.ready?`读取古代终端`:`终端离线 · 完成房间挑战`,action:()=>this.activateTerminal(l)})}}spawnChallenge(e,t){let n=this.isFinal?`chains`:this.ruin.type,r=e.x,i=e.z;if(n===`roots`){e.rootsRemaining=2;for(let n=0;n<2;n++){let a=n*Math.PI+.5,o=r+Math.cos(a)*4.2,s=i+Math.sin(a)*4.2,c=new H,l=new W(new G(.2,.5,2.6,6),X(7032115));l.rotation.z=.7+n*.3,l.position.y=1.1;let u=new W(new G(.16,.38,2,6),X(5204806));u.rotation.x=.8,u.position.set(.4,.8,.2);let d=new W(new fa(.38,1),td(0xb7f06f,.85));d.position.y=2,c.add(l,u,d),c.position.set(o,0,s),this.scene.add(c);let f={id:`root-`+t+`-`+n,group:c,alive:!0,headY:2,bodyRadius:1.1,config:{name:`腐蚀根须`,scale:1},isRoot:!0,terminal:e,takeDamage:t=>{f.alive&&(f.hp=(f.hp||24)-t,this.game.spawnHitBurst(c.position.clone().add(Nd(0,1.4,0)),0xb7f06f),f.hp<=0&&(f.alive=!1,c.visible=!1,e.rootsRemaining--,this.game.audio.hit(!0),e.rootsRemaining<=0?this.readyTerminal(e):this.game.ui.toast(`根须已清除 · 还剩 ${e.rootsRemaining} 处`)))}};this.rootTargets.push(f)}}else if(n===`magnet`){let n=t*1.7,a=r+Math.cos(n)*4,o=i+Math.sin(n)*4,s=new H,c=new W(new $i(1.3,1.3,1.3),X(8160641));c.castShadow=!0,s.add(c),s.add(new W(new $i(1.38,1.38,1.38),new ti({color:0xe0a35f,wireframe:!0,transparent:!0,opacity:.7}))),s.position.set(a,.7,o),this.scene.add(s);let l={id:`dungeon-cube-`+t,group:s,radius:1,isMetal:!0,type:`trialCube`,held:!1,vy:0,stasisTimer:0,terminal:e};this.metalObjects.push(l);let u=r+Math.cos(n+Math.PI)*4,d=i+Math.sin(n+Math.PI)*4,f=new W(new G(1.6,1.6,.16,12),td(0xe0a35f,.65));f.position.set(u,.08,d),this.scene.add(f),e.plate={x:u,z:d,mesh:f,cube:l}}else if(n===`cryo`){let t=new W(new G(4.3,4.7,.12,20),new ti({color:5021614,transparent:!0,opacity:.8}));t.position.set(r,.06,i),this.scene.add(t);let n=new W(new _a(.85,.07,4,20),td(0x9bdcff,.8));n.rotation.x=Math.PI/2,n.position.set(r,.15,i),this.scene.add(n),e.basin={x:r,z:i,r:4.3,y:.1},e.socket={x:r,z:i,lit:!1,mesh:n}}else if(n===`stasis`){let n=t*1.3,a=new H,o=new H;o.add(new W(new _a(1.2,.2,5,14),X(0xa47c50)));for(let e=0;e<8;e++){let t=new W(new $i(.36,.42,.38),X(9006411)),n=e*Math.PI/4;t.position.set(Math.cos(n)*1.35,Math.sin(n)*1.35,0),t.rotation.z=n,o.add(t)}o.add(new W(new G(.35,.35,.5,8),td(7136975,.8))),a.add(o),a.position.set(r+Math.cos(n)*4.2,2.1,i+Math.sin(n)*4.2),a.rotation.y=Math.atan2(r-a.position.x,i-a.position.z),this.scene.add(a);let s={id:`dungeon-gear-`+t,group:a,gear:o,radius:1.6,isMetal:!0,isGear:!0,held:!1,stasisTimer:0,spin:1,terminal:e};this.metalObjects.push(s),e.gear=s}else if(n===`chains`){e.chainsRemaining=2;for(let n=0;n<2;n++){let a=t*2.1+n*Math.PI+.3,o=r+Math.cos(a)*4,s=i+Math.sin(a)*4,c=new H,l=new W(new pa(.8,0),new ti({color:0xd75b72,transparent:!0,opacity:.9}));l.position.y=1.5;let u=new W(new G(.06,.08,2.2,4),X(4995906));u.position.y=.9,c.add(u,l),c.position.set(o,0,s),this.scene.add(c);let d={id:`chain-`+t+`-`+n,group:c,alive:!0,headY:1.6,bodyRadius:.9,config:{name:`灾厄之眼`,scale:1},terminal:e,takeDamage:t=>{d.alive&&(d.hp=(d.hp||34)-t,this.game.spawnHitBurst(c.position.clone().add(Nd(0,1.5,0)),0xd75b72),d.hp<=0&&(d.alive=!1,c.visible=!1,e.chainsRemaining--,this.game.audio.hit(!0),e.chainsRemaining<=0?this.readyTerminal(e):this.game.ui.toast(`灾厄之眼破碎了`)))}};this.rootTargets.push(d)}}t===0&&this.game.ui.toast(this.challengeHint(n))}challengeHint(e){return{roots:`腐蚀根须封住了终端 · 用武器清除它们`,magnet:`用磁力将金属块放上压力板`,cryo:`在水面生成冰柱，激活终端符文`,stasis:`用时间停滞冻结齿轮，再攻击它`,chains:`击碎束缚中央控制台的三处灾厄之眼`}[e]||``}buildConsole(){let e=new H,t=new W(new G(3.1,3.8,.6,10),X(3885892));t.position.y=.3;let n=new W(new G(1,1.6,2.2,8),X(5399386));n.position.y=1.5;let r=new W(new fa(.8,1),td(3233357,.95));r.position.y=3.2;let i=new W(new _a(1.5,.08,5,28),td(3233357,.6));i.rotation.x=Math.PI/2,i.position.y=3.2;let a=xd(3233357,5);a.position.y=3.2,e.add(t,n,r,i,a),e.position.set(0,0,4),this.scene.add(e),this.addCollider({x:0,z:4,r:3.2,maxY:3.6}),this.console={group:e,orb:r,ring:i,glow:a,ready:!1,active:!1,x:0,z:4},this.addInteractable({id:`console`,type:`console`,label:`中央控制台`,sub:`让能量重新流向王都`,pos:Nd(0,1.5,4),radius:4.4,prompt:()=>this.console.active?`控制台已启动`:this.console.ready?`启动中央控制台`:`终端同步 (${this.terminals.filter(e=>e.activated).length}/3)`,action:()=>this.activateConsole()})}buildExit(){let e=new H,t=new W(new _a(2.3,.1,5,26),td(7136975,.7));t.position.set(0,2.2,35.5);let n=xd(7136975,4);n.position.set(0,2.2,35.5),e.add(t,n),this.scene.add(e),this.exitPortal=e,this.addInteractable({id:`dungeon-exit`,type:`exit`,label:`返回荒野`,sub:`遗迹的入口仍在身后`,pos:Nd(0,1,32.5),radius:4.2,prompt:()=>this.bossActive?`守护者封锁了出口`:`离开遗迹`,action:()=>{this.bossActive?this.game.ui.toast(`守护者的力场封锁了出口`,`bad`):this.game.leaveDungeon()}})}buildLighting(){this.scene.add(new vo(8037272,.7));let e=new $a(9426887,1516061,.6);this.scene.add(e);for(let[e,t,n,r,i,a]of[[0,10,8,7136975,2.4,26],[0,9,-34,0xb7f06f,1.5,20],[-34,8,0,0xe0a35f,1.4,20],[34,8,0,0x9bdcff,1.4,20]]){let o=new mo(r,i,a,2);o.position.set(e,t,n),this.scene.add(o),this.sceneLights.push(o)}let t=new _o(0xbfe5d8,.7);t.position.set(20,30,20),this.scene.add(t);let n=new Cr,r=new Float32Array(840);for(let e=0;e<280;e++)r[e*3]=(Math.random()-.5)*70,r[e*3+1]=Math.random()*10,r[e*3+2]=(Math.random()-.5)*60+4;n.setAttribute(`position`,new cr(r,3));let i=new Ki(n,new Vi({color:9424832,size:.08,transparent:!0,opacity:.45,depthWrite:!1}));this.scene.add(i),this.dust=i}buildFinalChains(){let e=new W(new _a(8,.14,5,40),td(0xc75b75,.7));e.rotation.x=Math.PI/2,e.position.set(0,.1,4),this.scene.add(e),this.finalSeal=e}uiObjective(){this.isFinal?this.game.ui.setDungeonObjective(`王都核心`,`击碎六处灾厄之眼，读取三座终端`):this.game.ui.setDungeonObjective(this.ruin.name,`解除三处古代终端 (0/3)`)}activateTerminal(e){if(e.activated){this.game.ui.toast(`终端已经与核心同步。`);return}if(!e.ready){this.game.ui.toast(`终端离线 · 先完成房间内的挑战。`,`bad`);return}e.activated=!0,e.orb.material.color.set(0xffc86a),e.ring.material.color.set(0xffc86a),e.glow.material.color.set(0xffc86a),this.game.audio.magic(`rune`),this.game.spawnRuneBurst(Nd(e.x,2.9,e.z),0xffc86a,18);let t=Nd(e.x,2.9,e.z),n=Nd(0,3.2,4).clone().sub(t),r=n.length(),i=new W(new G(.06,.06,r,5,1,!0),new ti({color:0xffc86a,transparent:!0,opacity:.6,blending:2,depthWrite:!1}));i.position.copy(t).addScaledVector(n.clone().normalize(),r/2),i.quaternion.setFromUnitVectors(Nd(0,1,0),n.clone().normalize()),this.scene.add(i),this.energyBeams.push(i);let a=this.terminals.filter(e=>e.activated).length;this.game.ui.setDungeonObjective(this.isFinal?`王都核心`:this.ruin.name,`解除三处古代终端 (${a}/3)`),this.game.ui.toast(`古代终端已同步 (${a}/3)`,`gold`),this.game.requestSave(),a>=3&&this.consoleReady()}readyTerminal(e){e.ready||e.activated||(e.ready=!0,e.orb.material.color.set(0xffd16c),e.ring.material.color.set(0xffd16c),e.glow.material.color.set(0xffd16c),this.game.audio.magic(`rune`),this.game.ui.toast(`${e.name} 已解锁 · 靠近并读取`,`gold`),this.game.spawnRuneBurst(Nd(e.x,2.9,e.z),0xffd16c,14))}consoleReady(){this.console.ready||(this.console.ready=!0,this.console.orb.material.color.set(0xffc86a),this.console.ring.material.color.set(0xffc86a),this.console.glow.material.color.set(0xffc86a),this.game.audio.shrineComplete(),this.game.ui.setDungeonObjective(this.isFinal?`王都核心`:this.ruin.name,`中央控制台已响应 · 靠近并启动`),this.game.ui.toast(`中央控制台已响应`,`gold`),this.game.requestSave())}activateConsole(){if(!this.console.active){if(this.console.ready)this.console.active=!0,this.console.orb.material.color.set(0xff5e68),this.console.ring.material.color.set(0xff5e68),this.startBoss();else{let e=this.terminals.filter(e=>e.activated).length;this.game.ui.toast(`中央控制台仍被锁住 · 终端同步 ${e}/3`,`bad`)}}}startBoss(){if(this.bossActive)return;this.bossActive=!0;let e=this.isFinal?`calamity`:`guardian_`+this.ruin.bossType,t=this.isFinal?`灾厄之核`:this.ruin.boss,n=this.game.state.stats.ruinsCleared.length,r=this.isFinal?Math.max(320,620-n*55):240,i=new Sd(this.game,e,0,-4,{hp:r,arenaCenter:Nd(0,0,2),arenaRadius:20,arena:this});this.boss=i,this.game.dungeonBoss=i,this.game.ui.showBoss(i),this.game.audio.setMusicState(`boss`),this.game.ui.setDungeonObjective(this.isFinal?`王都核心`:this.ruin.name,`击败 ${t}`),this.game.ui.toast(`${t} 苏醒了`,`bad`),this.game.audio.thunder(),this.game.shakeCamera(.5),this.game.ui.setContextHint(`守护者封锁了出口 · 击败它才能离开`);let a=new W(new ma(8,9),new ti({color:0xd04d5f,transparent:!0,opacity:.35,side:2,blending:2,depthWrite:!1}));a.position.set(0,4.5,35.3),this.scene.add(a),this.bossGate=a,this.console.active=!0}onMeleeHit(e,t,n,r){this.activeTrialless;for(let n of this.metalObjects)n.isGear&&n.stasisTimer>0&&Math.hypot(n.group.position.x-e.position.x,n.group.position.z-e.position.z)<t+1.4&&this.solveGear(n)}solveGear(e){e.terminal&&!e.terminal.ready&&(e.stasisTimer=0,e.gear.position.z+=.4,e.gear.rotation.z+=.8,this.game.spawnRuneBurst(e.group.position.clone(),7136975,16),this.readyTerminal(e.terminal))}tryHitBreakable(e,t){for(let t of this.metalObjects)if(t.isGear&&Math.hypot(e.x-t.group.position.x,e.z-t.group.position.z)<2)return t.stasisTimer>0?this.solveGear(t):this.game.ui.toast(`齿轮仍在转动 · 先用停滞冻结它`,`bad`),!0;return!1}notifyIcePillar(e){for(let t of this.terminals)if(t.socket&&!t.socket.lit&&Math.hypot(t.socket.x-e.x,t.socket.z-e.z)<2.2){t.socket.lit=!0,t.socket.mesh.material.color.set(0xffffff),t.socket.mesh.material.opacity=1,this.game.audio.magic(`cryo`),this.readyTerminal(t);return}}getCryoSurfaces(){return this.terminals.filter(e=>e.basin).map(e=>({...e.basin,type:`basin`}))}getHittableTargets(){return this.rootTargets.filter(e=>e.alive)}getMetalObjects(){return this.metalObjects}getInteractables(){return this.interactables}update(e){this.time+=e,this.dust&&(this.dust.rotation.y+=e*.01);for(let t of this.metalObjects)if(t.isGear)t.group.rotation.y+=e*.2,t.stasisTimer>0&&(t.stasisTimer-=e),t.gear.rotation.z+=e*(t.stasisTimer>0?.04:t.spin);else if(t.held||(t.vy-=20*e,t.group.position.y+=t.vy*e,t.group.position.y<.7&&(t.group.position.y=.7,t.vy=0)),t.terminal&&t.terminal.plate&&!t.terminal.ready){let e=t.terminal.plate;Math.hypot(t.group.position.x-e.x,t.group.position.z-e.z)<1.4&&this.readyTerminal(t.terminal)}this.bossGate&&(this.bossGate.material.opacity=.24+Math.sin(this.time*2)*.08),this.console&&(this.console.ring.rotation.z+=e*.5,this.console.orb.rotation.y+=e*.6);for(let t of this.terminals)t.ring.rotation.z+=e*.8,t.orb.rotation.y+=e*.7;this.finalSeal&&(this.finalSeal.rotation.z+=e*.08),this.exitPortal&&(this.exitPortal.rotation.z+=e*.2)}onBossDefeated(e){this.bossActive=!1,this.cleared=!0,this.console.orb.material.color.set(7136975),this.console.ring.material.color.set(7136975),this.bossGate&&(this.scene.remove(this.bossGate),this.bossGate=null),this.game.ui.hideBoss(),this.game.ui.setDungeonObjective(this.isFinal?`王都核心`:this.ruin.name,`守护者已被击败 · 从入口返回荒野`),this.isFinal?this.game.onFinalBossDefeated():this.game.onRuinBossDefeated(this.ruin)}dispose(){this.scene.traverse(e=>{e.geometry&&e.geometry.dispose?.(),e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.dispose?.()):e.material.dispose?.())})}},Fd=new B,Id=new B;function Ld(e,t,n){let r=Id.copy(t).sub(e),i=Math.max(0,Math.min(1,Fd.copy(n).sub(e).dot(r)/Math.max(1e-4,r.lengthSq()))),a=e.clone().addScaledVector(r,i);return{d:a.distanceTo(n),closest:a,t:i}}var Rd=class{constructor(e,t,n,r={}){this.game=e,this.pos=t.clone(),this.dir=n.clone().normalize(),this.speed=r.speed||48,this.damage=r.damage||14,this.element=r.element||`normal`,this.life=3.2,this.alive=!0,this.headshot=!1,this.group=new H;let i=new W(new G(.018,.018,.72,4),X(0xcbb98a));i.rotation.x=Math.PI/2,this.group.add(i);let a=new W(new ta(.045,.16,4),X(0xd8e4db));if(a.rotation.x=Math.PI/2,a.position.z=.4,this.group.add(a),this.element!==`normal`){let e=this.element===`fire`?0xff8a42:0x9bdcff,t=new W(new ga(.11,6,4),td(e,.7));t.position.z=.35,this.group.add(t),this.glow=t}this.group.position.copy(this.pos),this.group.lookAt(this.pos.clone().add(this.dir)),e.scene.add(this.group),e.projectiles.push(this)}update(e){if(!this.alive)return;if(this.life-=e,this.life<=0){this.destroy();return}let t=this.pos.clone();this.pos.addScaledVector(this.dir,this.speed*e),this.group.position.copy(this.pos),this.glow&&this.glow.scale.setScalar(.8+Math.random()*.4),this.halo&&this.group.lookAt(this.pos.clone().add(this.dir));let n=this.game.env.heightAt(this.pos.x,this.pos.z);if(this.pos.y<=n){this.impact(t,0xffe1a6),this.element===`fire`&&this.game.igniteAt(this.pos.clone());return}if(this.game.env.waterLevel>-900&&this.pos.y<=this.game.env.waterLevel&&n<this.game.env.waterLevel-.1){this.game.spawnSplash(this.pos),this.destroy();return}let r=this.game.getHittableTargets();for(let e of r){if(!e.alive)continue;e.config?.scale;let n=e.group.position.clone().add(new B(0,(e.headY||1.7)*.5,0)),r=Ld(t,this.pos,n),i=(e.bodyRadius||.55)+.22;if(r.d<i){this.headshot=this.pos.y>e.group.position.y+(e.headY||1.7)*.78;let t=this.damage*(this.headshot?2.1:1);e.takeDamage&&e.takeDamage(t,{element:this.element,fire:this.element===`fire`,ice:this.element===`ice`,color:this.element===`fire`?0xff9a5c:this.element===`ice`?0x9bdcff:0xffd39a}),this.headshot&&(this.game.ui.toast(`命中头部 · 额外伤害`,`gold`),this.game.audio.hit(!0)),this.game.spawnHitBurst(r.closest,this.element===`fire`?0xff9a5c:0xffd39a),this.destroy();return}}this.game.tryHitBreakable(this.pos,this.damage,this.element)&&this.destroy()}impact(e,t){this.game.spawnHitBurst(e,t),this.destroy()}destroy(){this.alive&&(this.alive=!1,this.game.scene.remove(this.group),this.group.traverse(e=>{e.geometry?.dispose?.(),e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.dispose?.()):e.material.dispose?.())}))}},zd=class{constructor(e,t,n=`normal`,r={}){this.game=e,this.owner=t,this.kind=n,this.alive=!0,this.life=4,this.speed=n===`arrow`?30:16,this.damage=t.damage,this.pos=t.getCenter?t.getCenter():t.group.position.clone().add(new B(0,1.2,0));let i=e.player.position.clone().add(new B(0,1.15,0));if(this.dir=i.clone().sub(this.pos).normalize(),r.angle!==void 0){let e=Math.cos(r.angle),t=Math.sin(r.angle),n=this.dir.x,i=this.dir.z;this.dir.x=n*e-i*t,this.dir.z=n*t+i*e,this.dir.normalize()}r.speed&&(this.speed=r.speed),(n===`fire`||n===`ice`||n===`magic`)&&(this.dir.x+=(Math.random()-.5)*.06,this.dir.y+=(Math.random()-.5)*.04,this.dir.z+=(Math.random()-.5)*.06,this.dir.normalize()),this.group=new H;let a=n===`fire`?0xff7a3c:n===`ice`?0x9bdcff:n===`magic`?0xc873ff:0xe1cba2;if(n===`arrow`){let e=new W(new G(.025,.025,.8,4),X(7229497));e.rotation.x=Math.PI/2,this.group.add(e);let t=new W(new ta(.06,.2,4),X(0xd6e0d5));t.rotation.x=Math.PI/2,t.position.z=.46,this.group.add(t)}else{let e=new W(new fa(.19,1),td(a,.95));this.group.add(e);let t=new W(new _a(.3,.025,4,12),td(a,.55));t.rotation.x=Math.PI/2,this.group.add(t),this.halo=t;let n=new mo(a,.6,5,2);this.group.add(n)}this.group.position.copy(this.pos),this.group.lookAt(this.pos.clone().add(this.dir)),e.scene.add(this.group),e.projectiles.push(this),n!==`arrow`&&e.audio.magic(`rune`)}update(e){if(!this.alive)return;if(this.life-=e,this.life<=0){this.destroy();return}let t=this.pos.clone();this.pos.addScaledVector(this.dir,this.speed*e),this.group.position.copy(this.pos),this.halo&&(this.halo.rotation.z+=e*6);let n=this.game.player,r=n.position.clone().add(new B(0,1.1,0));if(Ld(t,this.pos,r).d<.72&&!n.dead){let e=this.kind===`fire`?`烬火灼击`:this.kind===`ice`?`寒霜箭`:this.owner?.config?.name?`${this.owner.config.name}的远程攻击`:`远程攻击`;n.takeDamage(this.damage/10,this.owner,e),this.game.spawnHitBurst(this.pos,this.kind===`fire`?0xff7a3c:this.kind===`ice`?0x9bdcff:0xffb18a),this.destroy();return}let i=this.game.env.heightAt(this.pos.x,this.pos.z);this.pos.y<=i+.05&&(this.game.spawnHitBurst(this.pos,this.kind===`fire`?0xff7a3c:0xc7d8d1),this.kind===`fire`&&this.game.igniteAt(this.pos.clone()),this.destroy())}destroy(){this.alive&&(this.alive=!1,this.game.scene.remove(this.group),this.group.traverse(e=>{e.geometry?.dispose?.(),e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.dispose?.()):e.material.dispose?.())}))}},Bd=`emberwild.save.v1`,Vd=`emberwild.settings.v1`;function Hd(){let e={};for(let t of Object.keys(Eu))e[t]=`not_started`;return e}function Ud(){return{version:1,createdAt:Date.now(),gameStarted:!1,player:{x:0,z:238,yaw:Math.PI,health:6,stamina:100},maxHearts:6,hearts:6,maxStamina:100,stamina:100,rupees:Mu.rupees,inventory:{ingredients:{...Mu.ingredients},arrows:Mu.arrows,fireArrows:Mu.fireArrows,iceArrows:Mu.iceArrows,weapons:Mu.weapons.map(e=>({...e})),bows:Mu.bows.map(e=>({...e})),shields:Mu.shields.map(e=>({...e})),armors:[...Mu.armors],foods:[],keyItems:[]},equipped:{weapon:0,bow:0,shield:0,armor:`traveler`,rune:`bomb`,arrow:`normal`,food:0},armorLevels:{traveler:0},mainStage:0,quests:Hd(),questProgress:{},flags:{stoneAwakened:!1,tutorialShrine:!1,cooked:!1,sawRedMoon:!1,endingSeen:!1,introSeen:!1,metStable:!1},stats:{shrinesDone:[],towersActivated:[],ruinsCleared:[],memories:[],spiritOrbs:0,orbsSpent:0,kills:0,killsByType:{},distance:0,deaths:0,playTime:0,questsCompleted:[],openedChests:[],collected:[],visitedVillages:[],photos:[],capacity:0,bosses:0,startedAt:Date.now()},timeHours:7.35,weather:`clear`,weatherTimer:150,redMoon:!1,redMoonNight:0,savePoint:{id:`wake`,name:`苏醒台地`,x:0,z:238},waypoint:null,revealedRegions:[`meadow`],lastDeathCause:`荒野吞没了你的脚步。`,currentRuin:null,inDungeon:!1,guardianPowers:[],settings:null}}function Wd(e,t){if(!t||typeof t!=`object`)return e;let n=Array.isArray(e)?[]:{...e};for(let r of Object.keys(e))n[r]=Array.isArray(e[r])?Array.isArray(t[r])?t[r]:e[r]:e[r]&&typeof e[r]==`object`?Wd(e[r],t[r]):t[r]===void 0?e[r]:t[r];if(!Array.isArray(e))for(let e of Object.keys(t))e in n||(n[e]=t[e]);return n}function Gd(){try{let e=localStorage.getItem(Bd);if(!e)return null;let t=JSON.parse(e);if(!t||t.version!==1)return null;let n=Wd(Ud(),t);return n.version=1,n.gameStarted=!0,n}catch(e){return console.warn(`Save load failed`,e),null}}function Kd(e){try{let t=JSON.parse(JSON.stringify(e));return t.version=1,t.savedAt=Date.now(),localStorage.setItem(Bd,JSON.stringify(t)),!0}catch(e){return console.warn(`Save failed`,e),!1}}function qd(){try{localStorage.removeItem(Bd)}catch{}}function Jd(){try{let e=localStorage.getItem(Vd);return e?JSON.parse(e):null}catch{return null}}function Yd(e){try{localStorage.setItem(Vd,JSON.stringify(e))}catch{}}var Xd=(e=0,t=0,n=0)=>new B(e,t,n),Zd={clear:`晴朗`,cloudy:`多云`,rain:`降雨`,storm:`雷雨`,snow:`飘雪`},Qd=class{constructor(){this.settings={master:.7,music:.55,sfx:.8,sensitivity:1,muted:!1,hints:!0,...Jd()||{}},this.state=Ud(),this.savedGame=Gd(),this.active=!1,this.paused=!0,this.ready=!1,this.transitioning=!1,this.inDungeon=!1,this.dungeon=null,this.dungeonBoss=null,this.dungeonObjective=null,this.world=null,this.player=null,this.scene=null,this.currentEnemies=[],this.currentAnimals=[],this.projectiles=[],this.bombs=[],this.icePillars=[],this.telegraphs=[],this.magnesisHeld=null,this.magnesisLine=null,this.stasisBubbles=[],this.flashLights=[],this.photoAlbum=[],this.slowMoTimer=0,this.combatTimer=0,this.runeCooldown=0,this.saveQueued=!1,this.saveCooldown=0,this.playAutoSave=0,this.timeHours=this.state.timeHours,this.weatherState=this.state.weather||`clear`,this.weatherTimer=this.state.weatherTimer||150,this.redMoon=!1,this.redMoonTimer=420,this.redMoonLeft=0,this.envDamageTimer=0,this.lightningTimer=24,this.titleTime=0,this.nearestInteractable=null,this.lastRegion=null,this.discoveredBiomes=new Set([`meadow`]),this.guardianAttack=1,this.endingShown=!1,this.lastPointerDown=0,this.windPhase=0,this.raf=null,this.lastTime=0,this.queuedExplosions=new Set,this._setupRenderer(),this.audio=new lu,this.audio.setSettings({master:this.settings.master,music:this.settings.music,sfx:this.settings.sfx}),this.ui=new Lu(this),this.input=new Jl(this.renderer.domElement),this.input.setEnabled(!1),this._setupEvents(),this._unlockAudio=()=>{this.audio.init().then(()=>{this.audio.setSettings({master:this.settings.master,music:this.settings.music,sfx:this.settings.sfx}),this.audio.setMusicState(this.active?this.inDungeon?`dungeon`:`explore`:`title`)})},window.addEventListener(`pointerdown`,this._unlockAudio,{once:!0}),window.addEventListener(`keydown`,this._unlockAudio,{once:!0}),this.loop=this.loop.bind(this),this.lastSimTime=performance.now(),this.simTimer=setInterval(()=>this.simTick(),1e3/30),this.boot()}_setupRenderer(){let e=document.querySelector(`#world-canvas`);this.renderer=new ql({antialias:!1,powerPreference:`high-performance`,alpha:!1,stencil:!1});let t=this.renderer.getContext(),n=t.getExtension(`WEBGL_debug_renderer_info`),r=n?String(t.getParameter(n.UNMASKED_RENDERER_WEBGL)||``):``;this.softwareRenderer=/swiftshader|llvmpipe|software|angle \(google/i.test(r)||(navigator.hardwareConcurrency||4)<=4,this.lowPower=this.softwareRenderer,this.renderer.setPixelRatio(this.lowPower?.6:Math.min(window.devicePixelRatio||1,1.35)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.outputColorSpace=Je,this.renderer.toneMapping=0,this.renderer.shadowMap.enabled=!this.lowPower,this.renderer.shadowMap.type=2,this.renderer.domElement.setAttribute(`aria-label`,`余烬之野游戏画面`),e.appendChild(this.renderer.domElement),this.camera=new fo(60,window.innerWidth/window.innerHeight,.1,900),this.camera.position.set(0,20,250),this.camera.lookAt(0,10,0)}_setupEvents(){window.addEventListener(`resize`,()=>{this.renderer.setSize(window.innerWidth,window.innerHeight),this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix(),this.player&&this.player.snapCamera()}),window.addEventListener(`beforeunload`,()=>{this.active&&!this.inDungeon&&(this.syncState(),Kd(this.state)),this.saveSettings()}),window.addEventListener(`error`,e=>{console.error(`Runtime error`,e.error||e.message)}),document.addEventListener(`visibilitychange`,()=>{document.hidden&&this.active&&!this.paused&&!this.inDungeon&&(this.syncState(),Kd(this.state))})}async boot(){this.ui.setLoading(.04),await new Promise(e=>setTimeout(e,40));try{await document.fonts.ready}catch{}this.ui.setLoading(.16),await new Promise(e=>setTimeout(e,30));try{this.world=new Ad(this),this.ui.setLoading(.62),this.scene=this.world.scene,this._initParticles(),this._setupTitleCamera(),this.ui.setLoading(.78);let e=fd();e.root.position.set(q.start.x,Y(q.start.x,q.start.z),q.start.z),this.scene.add(e.root);try{this._warmupRender(),this.renderer.compileAsync&&(await this.renderer.compileAsync(this.scene,this.camera),this.renderer.render(this.scene,this.camera))}catch(e){console.warn(`Shader precompile skipped`,e)}this.scene.remove(e.root),this.ui.setLoading(.92),await new Promise(e=>setTimeout(e,60)),this.ready=!0,this.savedGame=Gd(),this.ui.hideLoading(),this.ui.showTitle(this.savedGame),this.ui.setLoading(1),this.audio.setMusicState(`title`),requestAnimationFrame(this.loop)}catch(e){console.error(e),this.ui.setLoading(1);let t=document.querySelector(`#loading-screen`);t&&(t.innerHTML=`<div class="loading-mark"><div class="loading-title">荒野加载失败</div><div class="loading-sub">${String(e?.message||e)}<br>请刷新页面重试。</div></div>`)}}_setupTitleCamera(){let e=Y(q.start.x,q.start.z);this.titleCameraTarget=Xd(0,e+20,-40),this.titleCameraPos=Xd(96,e+42,322),this.camera.position.copy(this.titleCameraPos),this.camera.lookAt(this.titleCameraTarget),this.camera.fov=55,this.camera.updateProjectionMatrix(),this.timeHours=7.35,this.weatherState=`clear`}_initParticles(){let e=new Cr,t=new Float32Array(1560),n=new Float32Array(1560);for(let e=0;e<520;e++)t[e*3+1]=-9999;e.setAttribute(`position`,new cr(t,3)),e.setAttribute(`color`,new cr(n,3));let r=new Ki(e,new Vi({size:.22,vertexColors:!0,transparent:!0,opacity:.9,depthWrite:!1,blending:2,sizeAttenuation:!0}));r.frustumCulled=!1,r.renderOrder=5,this.particleSystem={max:520,geo:e,positions:t,colors:n,points:r,next:0,items:Array.from({length:520},()=>({active:!1,pos:new B,vel:new B,life:0,maxLife:1,color:new U}))},this.scene&&this.scene.add(r)}_moveParticlesTo(e){this.particleSystem&&(this.particleSystem.points.parent&&this.particleSystem.points.parent.remove(this.particleSystem.points),e.add(this.particleSystem.points))}spawnBurst(e,t,n=10,r=4,i=.6,a=1.5){if(!this.particleSystem)return;let o=this.particleSystem,s=new U(t);for(let t=0;t<n;t++){let t=o.items[o.next];o.next=(o.next+1)%o.max,t.active=!0,t.pos.copy(e);let n=Math.random()*Math.PI*2,c=r*(.35+Math.random()*.8);t.vel.set(Math.cos(n)*c,(Math.random()-.25)*r*.7+a,Math.sin(n)*c),t.maxLife=i*(.7+Math.random()*.6),t.life=t.maxLife,t.color.copy(s)}}spawnHitBurst(e,t=0xffd39a){this.spawnBurst(e,t,9,3.4,.45,1)}spawnDeathBurst(e,t=0xff8a6a){this.spawnBurst(e,t,24,5.5,.9,2)}spawnRuneBurst(e,t=7136975,n=16){this.spawnBurst(e,t,n,3.2,1,2.2)}spawnSplash(e){this.spawnBurst(e,0xa9e2e4,12,2.6,.55,2.2),this.audio.splash()}spawnFireBurst(e,t=1){this.spawnBurst(e,0xff9a42,Math.round(8*t),2.2*t,.5,2)}_updateParticles(e){if(!this.particleSystem)return;let t=this.particleSystem,n=t.positions,r=t.colors;for(let i=0;i<t.max;i++){let a=t.items[i];if(!a.active){n[i*3+1]=-9999;continue}if(a.life-=e,a.life<=0){a.active=!1,n[i*3+1]=-9999;continue}a.vel.y-=6*e,a.pos.addScaledVector(a.vel,e);let o=a.life/a.maxLife;n[i*3]=a.pos.x,n[i*3+1]=a.pos.y,n[i*3+2]=a.pos.z,r[i*3]=a.color.r*o,r[i*3+1]=a.color.g*o,r[i*3+2]=a.color.b*o}t.geo.attributes.position.needsUpdate=!0,t.geo.attributes.color.needsUpdate=!0}loop(e){this.raf=requestAnimationFrame(this.loop);let t=Math.min(.1,Math.max(.001,(e-(this.lastTime||e))/1e3));this.lastTime=e,this.ready&&(this.active||(this.updateTitle(t),this.audio.update(t)),this.renderer.render(this.scene,this.camera))}simTick(){if(!this.ready||!this.active)return;let e=performance.now(),t=Math.min(.1,Math.max(.001,(e-this.lastSimTime)/1e3));if(this.lastSimTime=e,this.paused||this.ui.modalOpen||this.ui.dialogueOpen||this.ui.deathVisible||this.ui.endingVisible||this.transitioning){this.input.endFrame();return}let n=performance.now();this.updateGame(t);let r=performance.now();this.player&&this.ui.updateHUD(this,t);let i=performance.now();this.audio.update(t),this.input.endFrame(),this.perf={update:r-n,ui:i-r,render:0,total:performance.now()-n,dt:t*1e3}}_warmupRender(e=this.scene){let t=[];e.traverse(e=>{(e.isMesh||e.isPoints||e.isLine||e.isSprite)&&e.frustumCulled&&(t.push(e),e.frustumCulled=!1)});let n=new fo(80,window.innerWidth/window.innerHeight,.1,900),r=Y(q.start.x,q.start.z);n.position.set(q.start.x+20,r+18,q.start.z+25),n.lookAt(0,r+4,120),this.renderer.render(e,n),n.position.set(q.start.x-25,r+22,q.start.z-15),n.lookAt(0,r+8,-120),this.renderer.render(e,n);for(let e of t)e.frustumCulled=!0;this.renderer.compile(e,this.camera)}updateTitle(e){this.titleTime+=e,this.timeHours=7.35,this.weatherState=`clear`,this.world&&(this.world.update(e,this),this.camera.position.set(96+Math.sin(this.titleTime*.07)*16,Y(0,238)+42+Math.sin(this.titleTime*.12)*2,322+Math.cos(this.titleTime*.06)*10),this.camera.lookAt(this.titleCameraTarget),this.camera.fov=55,this.camera.updateProjectionMatrix(),this._updateParticles(e))}updateGame(e){if(!this.player||this.player.dead){this.player&&this.player.updateCamera(e);return}if(this.state.stats.playTime+=e,this.updateClock(e),this.updateGlobalInput(),this.paused||this.ui.modalOpen||this.ui.dialogueOpen||(this.player.update(e),this.paused))return;let t=this.slowMoTimer>0?e*.25:e;this.updateWorldEntities(t),this.updateProjectiles(t),this.updateBombs(t),this.updateIcePillars(e),this.updateTelegraphs(t),this.updateMagnesis(e),this.updateStasisBubbles(e),this.updateSurvival(e),this.updateNearestInteractable(),this.updateRegionDiscovery(),this.dungeon&&this.dungeon.update(t),this.world&&!this.inDungeon&&this.world.update(e,this),this._updateParticles(e),this.updateSave(e),this.updateMusicState(e),this.runeCooldown=Math.max(0,this.runeCooldown-e),this.slowMoTimer=Math.max(0,this.slowMoTimer-e),this.combatTimer=Math.max(0,this.combatTimer-e),this.redMoon&&!this.inDungeon&&(this.scene.fog&&this.scene.fog.color.setHex(6889771),this.world?.sky&&(this.world.sky.uniforms.uTop.value.setHex(2824226),this.world.sky.uniforms.uHorizon.value.setHex(8467521))),this.player&&this.ui.setLowHealth(this.player.health<this.player.maxHearts*.34)}updateGlobalInput(){let e=this.input,t=this.player;if(e&&t){if(t.cutscene)e.consume(`KeyM`)&&this.ui.openMap(),e.consume(`Tab`)&&this.ui.openInventory();else{if(t.scoping&&e.consumeMouse(`left`)){let e=this.getScopeInfo();if(e?.poi)this.setWaypoint(e.poi.x,e.poi.z,e.poi.name);else{let e=this.getAimPoint();this.setWaypoint(e.x,e.z,`望远镜标记`)}this.ui.toast(`已记录标记`),this.audio.pickup(!0)}e.consume(`KeyE`)&&(t.mounted?(t.dismount(),this.audio.horse(),this.ui.setContextHint(``)):t.raft?this.leaveRaft():this.tryInteract()),e.consume(`KeyF`)&&this.useActiveRune(),e.consume(`KeyR`)&&this.cycleWeapon(),e.consume(`Digit1`)&&this.selectRune(`bomb`),e.consume(`Digit2`)&&this.selectRune(`magnesis`),e.consume(`Digit3`)&&this.selectRune(`stasis`),e.consume(`Digit4`)&&this.selectRune(`cryonis`),e.consume(`KeyH`)&&this.eatFood(),e.consume(`KeyZ`)&&this.toggleLock(),e.consume(`KeyV`)&&this.toggleScope(),e.consume(`KeyP`)&&(t.scoping?this.capturePhoto():this.ui.toast(`先举起望远镜（V），再按 P 拍照`)),e.consume(`KeyX`)&&this.cycleArrowType(),e.consume(`KeyG`)&&(t.startShieldSurf()||this.ui.toast(`需要站在下坡上并装备盾牌`,`bad`)),e.consume(`KeyT`)&&this.summonHorse(),e.consume(`KeyM`)&&this.ui.openMap(),e.consume(`Tab`)&&this.ui.openInventory(),e.consume(`KeyC`)&&!t.mounted&&!t.raft&&t.mode!==`climb`&&(t.crouching=!t.crouching,this.ui.setContextHint(t.crouching?`潜行中 · 敌人更难发现你，背后攻击造成额外伤害`:`站起`))}}}openPauseShortcut(){this.ui.openPause()}onModalOpen(){this.paused=!0,this.input.setEnabled(!1),this.input.exitPointerLock(),this.player&&(this.player.crouching=this.player.crouching),this.player&&(this.player.aiming=!1),this.ui.hideInteractPrompt()}onModalClose(){!this.active||this.player?.dead||this.ui.deathVisible||this.ui.endingVisible||this.ui.dialogueOpen||(this.paused=!1,this.input.setEnabled(!0))}onDialogueOpen(){this.paused=!0,this.input.setEnabled(!1),this.input.exitPointerLock(),this.ui.hideInteractPrompt()}onDialogueClose(){!this.active||this.player?.dead||this.ui.deathVisible||this.ui.endingVisible||this.ui.modalOpen||(this.paused=!1,this.input.setEnabled(!0))}async startNewGame(){try{this.ui.closeExternalModal()}catch{}qd(),await this.audio.init(),this.state=Ud(),this.state.gameStarted=!0,this.world.applyState(this.state),this.world.revealed=new Set(this.state.revealedRegions||[`meadow`]),this.timeHours=this.state.timeHours,this.weatherState=this.state.weather,this.weatherTimer=this.state.weatherTimer,this.redMoon=!1,this.redMoonTimer=420,this.redMoonLeft=0,this.endingShown=!1,this.createPlayer(),this.scene=this.world.scene,this.inDungeon=!1,this.dungeon=null,this.dungeonBoss=null,this.dungeonObjective=null,this.currentEnemies=this.world.enemies,this.currentAnimals=this.world.animals,this.active=!0,this.paused=!1,this.ui.showGame(),this.ui.hideDeath(),this.ui.hideEnding(),this.ui.hideInteractPrompt(),this.ui.setHearts(this.player.health,this.player.maxHearts),this.ui.setStamina(this.player.stamina,this.player.maxStamina),this.ui.setEquipment(this),this.ui.playIntro(),this.audio.setMusicState(`explore`),this.input.setEnabled(!0),this.player.group.visible=!0,this.player.cameraYaw=0,this.player.snapCamera(),this.ui.setContextHint(`点击画面锁定鼠标 · WASD 移动 · E 互动 · M 地图 · Tab 行囊`),this.ui.toast(`苏醒于无名台地 · 先与石碑共鸣`),this.lastRegion=`meadow`,this.saveGame(!1),this._exposeDebug()}async continueGame(){try{this.ui.closeExternalModal()}catch{}let e=Gd();if(!e)this.ui.toast(`没有可继续的存档`,`bad`);else{await this.audio.init(),this.state=e,this.world.applyState(this.state),this.world.revealed=new Set(this.state.revealedRegions||[`meadow`]);for(let e of this.world.towers)e.activated&&this.world.revealed.add(e.region);this.timeHours=e.timeHours??7.35,this.weatherState=e.weather||`clear`,this.weatherTimer=e.weatherTimer||150,this.redMoon=!1,this.redMoonLeft=0,this.redMoonTimer=420,this.endingShown=!1,this.createPlayer(),this.scene=this.world.scene,this.inDungeon=!1,this.dungeon=null,this.dungeonBoss=null,this.dungeonObjective=null,this.currentEnemies=this.world.enemies,this.currentAnimals=this.world.animals,this.active=!0,this.paused=!1,this.ui.showGame(),this.ui.hideDeath(),this.ui.hideEnding(),this.ui.hideInteractPrompt(),this.ui.setHearts(this.player.health,this.player.maxHearts),this.ui.setStamina(this.player.stamina,this.player.maxStamina),this.ui.setEquipment(this),this.audio.setMusicState(`explore`),this.input.setEnabled(!0),this.player.group.visible=!0,this.player.snapCamera(),this.ui.toast(`旅途继续 · ${this.state.savePoint?.name||`苏醒台地`}`),this.lastRegion=Bu(this.player.position.x,this.player.position.z),this._exposeDebug()}}createPlayer(){this.player?.group?.parent&&this.player.group.parent.remove(this.player.group),this.scene=this.world.scene,this.env=this.world.env,this.player=new Md(this),this.player.setEnvironment(this.world.env),this.guardianAttack=this.state.guardianPowers?.includes(`裂谷之力`)?1.16:1,this.player.permanentAttackBonus=this.guardianAttack,this.player.group.visible=!0,this.player.mouseSensitivity=.0023*(this.settings.sensitivity||1),this.particleSystem&&this._moveParticlesTo(this.world.scene)}isWaterAt(e,t){return this.env&&this.env.waterLevel>-900&&this.env.heightAt(e,t)<this.env.waterLevel-.25}updateClock(e){if(this.timeHours=(this.timeHours+e*(24/q.dayLength))%24,this.state.timeHours=this.timeHours,this.windPhase+=e,!this.inDungeon){if(this.weatherTimer-=e,this.weatherTimer<=0){let e=[`clear`,`clear`,`cloudy`,`rain`,`storm`,`cloudy`],t=this.biomeAt(this.player?.position.x,this.player?.position.z),n=e[Math.floor(Math.random()*e.length)];t===`desert`&&(n=Math.random()<.8?`clear`:`cloudy`),n!==this.weatherState&&(this.weatherState=n,this.state.weather=n,n===`storm`?this.ui.toast(`雷云聚集 · 金属会引雷，岩壁变得湿滑`,`bad`):n===`rain`&&this.ui.toast(`开始下雨了 · 攀爬会消耗更多耐力`)),this.weatherTimer=100+Math.random()*130,this.state.weatherTimer=this.weatherTimer}this.redMoon?(this.redMoonLeft-=e,this.redMoonLeft<=0&&this.endRedMoon()):(this.redMoonTimer-=e,this.redMoonTimer<=0&&this.startRedMoon()),this.lightningTimer-=e,this.weatherState===`storm`&&this.lightningTimer<=0&&(this.lightningTimer=14+Math.random()*14,this.strikeLightning())}}startRedMoon(){this.redMoon=!0,this.redMoonLeft=55,this.timeHours=.1,this.weatherState=`storm`,this.state.weather=`storm`,this.state.redMoon=!0,this.ui.toast(Ou.redMoon,`bad`),this.audio.thunder(),this.audio.setMusicState(`combat`);for(let e of this.world.camps)this.world.respawnCamp(e)}endRedMoon(){this.redMoon=!1,this.redMoonTimer=420,this.state.redMoon=!1,this.weatherState=`cloudy`,this.ui.toast(`红月落下了。荒野暂时恢复了平静。`,`gold`),this.audio.setMusicState(`explore`)}strikeLightning(){let e=this.player;if(!e||this.inDungeon)return;let t=Math.random()*Math.PI*2,n=6+Math.random()*18,r=e.position.x+Math.cos(t)*n,i=e.position.z+Math.sin(t)*n,a=this.env.heightAt(r,i),o=new zi(new Cr().setFromPoints([Xd(r+(Math.random()-.5)*2,a+30,i+(Math.random()-.5)*2),Xd(r,a+.1,i)]),new ji({color:0xd7f5ff,transparent:!0,opacity:.9}));this.scene.add(o);let s=xd(0xcdeeff,10);s.position.set(r,a+1,i),this.scene.add(s),this.flashLights.push({line:o,glow:s,life:.28,max:.28}),this.audio.thunder(),this.shakeCamera(.35),Math.hypot(e.position.x-r,e.position.z-i)<2.8?(e.takeDamage(1.2,null,`雷击`),this.ui.toast(`被雷击中了！`,`bad`)):n<12&&this.ui.setContextHint(`雷光落在附近 · 雷雨中金属武器会引雷`),this.spawnBurst(Xd(r,a+1,i),0xd7f5ff,18,5,.6,2)}getEnvironmentInfo(){let e=this.player;if(!e)return{timeHours:this.timeHours,weather:`clear`,weatherLabel:`晴朗`,temp:18,tempLabel:`宜人`,regionName:`南风草原`,cold:!1,hot:!1,slippery:!1,region:`meadow`};if(this.inDungeon&&this.dungeon)return{timeHours:this.timeHours,weather:`clear`,weatherLabel:`遗迹`,temp:16,tempLabel:`恒定`,regionName:this.dungeon.env.name,cold:!1,hot:!1,slippery:!1,region:`dungeon`};let t=Bu(e.position.x,e.position.z),n=uu[t]||uu.meadow,r=e.getArmor(),i=this.isNight(),a=this.weatherState===`rain`||this.weatherState===`storm`,o=n.temp+(e.position.y-10)*-.05+(i?-5:0)+(a?this.weatherState===`storm`?-5:-3:0);t===`lava`&&(o+=5),t===`snow`&&(o-=2);let s=r.cold*5+(e.coldBuff||0)*6,c=r.heat*5+(e.heatBuff||0)*6;this.state.guardianPowers?.includes(`霜冠之息`)&&(s+=8),this.state.guardianPowers?.includes(`炉心余温`)&&(c+=8);let l=o;o<10&&(l+=s),o>30&&(l-=c);let u=`宜人`;u=l<-12?`严寒`:l<0?`寒冷`:l<12?`清凉`:l<26?`宜人`:l<34?`温暖`:l<42?`炎热`:`灼热`;let d=l<=0,f=l>=34,p=a&&![`desert`,`snow`,`lava`].includes(t),m=Zd[this.weatherState]||`晴朗`;t===`snow`&&this.weatherState!==`rain`&&this.weatherState!==`storm`&&(m=`飘雪`),t===`lava`&&this.weatherState===`clear`&&(m=`灰烬`);let h=n.name;return Math.hypot(e.position.x-q.castle.x,e.position.z-q.castle.z)<145&&(h=`王都近郊`),{timeHours:this.timeHours,weather:this.weatherState,weatherLabel:m,temp:l,tempLabel:u,regionName:h,cold:d,hot:f,slippery:p,region:t,night:i}}isNight(){return this.timeHours<6||this.timeHours>=19.5}biomeAt(e,t){return e===void 0||t===void 0||Number.isNaN(e)?`meadow`:Bu(e,t)}getWindVector(){let e=this.weatherState===`storm`?3.5:this.weatherState===`rain`?1.8:this.weatherState===`clear`?.7:1.1,t=this.windPhase*.06+Math.sin(this.windPhase*.13)*.8;return{x:Math.cos(t)*e,z:Math.sin(t)*e*.6}}getUpdraftAt(e){return this.inDungeon||!this.world?0:this.world.getUpdraftAt(e)}updateSurvival(e){let t=this.player;if(!t||t.dead)return;let n=this.getEnvironmentInfo();t.slippery=n.slippery,this.envDamageTimer+=e,this.envDamageTimer>3.2&&(this.envDamageTimer=0,n.temp<-8?(t.takeDamage(.42,null,`严寒`),this.ui.setContextHint(`严寒正在侵蚀你 · 穿上御寒衣物或吃下暖身料理`)):n.temp>42&&(t.takeDamage(.42,null,`高温灼烧`),this.ui.setContextHint(`高温正在消耗你 · 换上耐热服装或喝下清凉料理`))),t.mode===`swim`&&t.stamina<=0&&!this.drownWarned&&(this.drownWarned=!0,this.ui.setContextHint(`耐力耗尽 · 你在水中下沉`)),t.mode!==`swim`&&(this.drownWarned=!1);for(let t of this.flashLights)t.life-=e,t.life<=0&&(this.scene.remove(t.line),this.scene.remove(t.glow));this.flashLights=this.flashLights.filter(e=>e.life>0)}updateRegionDiscovery(){let e=this.player;if(!e||this.inDungeon)return;let t=Bu(e.position.x,e.position.z);t!==this.lastRegion&&(this.lastRegion=t,this.discoveredBiomes.has(t)||(this.discoveredBiomes.add(t),this.ui.toast(`进入 ${uu[t].name} · ${uu[t].desc}`,`gold`)));for(let t of this.world.villages)Math.hypot(e.position.x-t.x,e.position.z-t.z)<24&&this.world.discoverVillage(t)}getInteractables(){return this.inDungeon&&this.dungeon?this.dungeon.getInteractables():this.world.interactables}updateNearestInteractable(){let e=this.player;if(!e){this.nearestInteractable=null;return}let t=null,n=1/0;for(let r of this.getInteractables()){if(!r||r.enabled===!1)continue;let i=r.pos;if(r.dynamicPos&&(i=r.dynamicPos()),!i)continue;let a=Math.hypot(e.position.x-i.x,e.position.z-i.z);a<(r.radius||3)&&a<n&&(t=r,n=a)}this.nearestInteractable=t}getInteractPrompt(){if(!this.player||this.player.dead)return null;if(this.player.mounted)return{label:`下马`,sub:`离开坐骑`};if(this.player.raft)return{label:`上岸`,sub:`离开木筏`};if(this.player.scoping)return null;let e=this.nearestInteractable;if(!e)return null;let t=e.sub||``;return e.type===`castle`&&this.state.flags.endingSeen&&(t=`荒野重新归于寂静`),{label:typeof e.prompt==`function`?e.prompt():e.label||`互动`,sub:t}}tryInteract(){if(!this.nearestInteractable)return;let e=this.nearestInteractable;this.player.scoping&&this.toggleScope();try{e.action()}catch(t){console.error(`Interaction failed`,e.id,t),this.ui.toast(`这个机关暂时没有回应`,`bad`)}this.nearestInteractable=null}setSavePoint(e,t,n,r){this.state.savePoint={id:e,name:t,x:n,z:r}}interactWakeStone(){this.state.flags.stoneAwakened?this.ui.openDialogue(`苏醒石碑`,`石碑的蓝光平稳地呼吸着。四道回路都已经打开，荒野正等待你选择方向。`,[{label:`离开`,action:null}],`碑`):(this.state.flags.stoneAwakened=!0,this.state.mainStage=1,this.setSavePoint(`wake`,`苏醒台地`,0,238),this.audio.memory(),this.ui.openDialogue(`苏醒石碑`,Ou.stone,[{label:`记住这份重量`,action:()=>{this.ui.toast(`古代石板已苏醒 · 1-4 选择能力，F 使用`,`gold`),this.ui.setContextHint(`试炼祠就在营地东侧 · 先完成一次试炼`),this.saveGame(!0)}}],`碑`))}overlookFromStart(){this.ui.openDialogue(`远方的风`,`从这里望去，四道古老的光柱分立在荒野尽头：西边是被森林吞没的蓝光，东边是裂谷上的橙色微光，北方的雪原与熔岩山地各有一道脉动。
王都核心在正北方，黑色的尖塔上缠绕着红色电光。

“看见远方，就想办法抵达。”`,[{label:`记住四个方向`,action:()=>this.ui.toast(`遗迹方位已记录 · 打开地图 M 可查看标记`)},{label:`离开`,action:null}],`望`)}onTowerTopReached(e){e.activated?this.ui.toast(`${e.name} · 风仍在这里穿过`):(this.world.onTowerActivated(e),this.setSavePoint(e.id,e.name,e.x,e.z+7),this.state.stats.playTime+=0,this.ui.toast(`高塔已激活 · ${uu[e.region].name}地图已揭示`,`gold`),this.ui.showSubtitle(Ou.towerReveal,4200),this.audio.shrineComplete(),this.ui.setContextHint(`从塔顶跃下并展开滑翔伞 · 空格跳跃后再次按空格`),this.saveGame(!0)),e.ring.material.color.set(0xffd27b)}climbTower(e){this.inDungeon||this.player.cutscene||(this.player.mounted&&this.player.dismount(),this.player.raft&&this.leaveRaft(),this.player.beginTowerClimb(e,e.topY+.55),this.ui.setContextHint(`攀爬中 · 到塔顶后区域地图会展开`))}openCampfire(e){this.inDungeon||this.setSavePoint(e.id||`campfire`,e.name||`营火`,this.player.position.x,this.player.position.z),this.player.scoping&&this.toggleScope(),this.ui.openCampfire(e)}restAtCampfire(){this.timeHours=(this.timeHours+6)%24,this.state.timeHours=this.timeHours,this.player.health=this.player.maxHearts,this.player.stamina=this.player.maxStamina,this.player.effectTimers=[],this.player._recomputeBuffs(),this.ui.setHearts(this.player.health,this.player.maxHearts),this.ui.setStamina(this.player.stamina,this.player.maxStamina),this.ui.toast(`休息后生命与耐力完全恢复`),this.audio.heal(),this.saveGame(!0)}openShop(e){this.ui.openShop(e)}openStatue(e){this.ui.openStatue(e)}openStable(e){this.state.flags.metStable=!0,this.ui.openStable(e)}openNpcDialogue(e){let t=Eu[e.questId];if(!t){this.ui.openDialogue(e.npc,`“荒野很大，记得在营火旁歇脚。”`,[{label:`再见`,action:null}]);return}let n=this.state.quests[t.id]||`not_started`;this.ui.openNpcDialogue(e,t,n)}acceptQuest(e){let t=Eu[e];t&&(this.state.quests[e]=`active`,this.state.questProgress[e]=this.state.questProgress[e]||{},t.type===`kill`&&(this.state.questProgress[e].baselineKills=this.state.stats.killsByType[t.target]||0),this.ui.toast(`接受委托 · ${t.title}`,`gold`),this.audio.pickup(!0),this.saveGame(!0))}getQuestProgress(e){if(!e)return{current:0,count:1};if(e.type===`gather`){let t=this.state.inventory.ingredients[e.item]||0;return{current:Math.min(t,e.count),count:e.count,raw:t}}if(e.type===`kill`){let t=this.state.questProgress[e.id]?.baselineKills||0,n=Math.max(0,(this.state.stats.killsByType[e.target]||0)-t);return{current:Math.min(n,e.count),count:e.count,raw:n}}return{current:0,count:1}}completeQuest(e){let t=Eu[e];if(!t||this.state.quests[e]!==`active`)return;if(this.getQuestProgress(t).current<t.count){this.ui.toast(`委托条件还没有完成`,`bad`);return}t.type===`gather`&&(this.state.inventory.ingredients[t.item]=Math.max(0,(this.state.inventory.ingredients[t.item]||0)-t.count)),this.state.quests[e]=`completed`,this.state.stats.questsCompleted.push(e),this.state.rupees+=t.rewardRupees||0;let n=`卢比 ×${t.rewardRupees||0}`;t.rewardWeapon&&(this.addWeapon(t.rewardWeapon,!0)?n+=` · ${yu[t.rewardWeapon].name}`:(this.state.rupees+=40,n+=` · 武器栏已满，改为卢比 ×40`)),this.ui.toast(`委托完成 · ${t.title} · ${n}`,`gold`),this.audio.levelUp(),this.saveGame(!0)}collectPickup(e){e&&!e.collected&&(e.collected=!0,this.world.hidePickup(e),this.world.removeInteractable(e.id),this.state.stats.collected.push(e.id),this.state.inventory.ingredients[e.item]=(this.state.inventory.ingredients[e.item]||0)+1,this.ui.toast(`采集 ${vu[e.item]?.name||e.name} ×1`),this.audio.pickup(!0),this.spawnRuneBurst(Xd(e.x,e.y+.5,e.z),0x9be7a0,6),this.requestSave(),this.updateNearestInteractable())}showMemory(e){e&&(this.state.stats.memories.includes(e.id)?this.ui.toast(`这段回忆已经刻进了石板。`):(this.state.stats.memories.push(e.id),e.group&&(e.group.visible=!1),this.world.removeInteractable(e.id),this.ui.showMemory(e),this.requestSave()))}igniteAt(e){return!this.inDungeon&&this.world?this.world.igniteAt(e):null}openChest(e){if(!e)return;if(e.opened){this.ui.toast(`宝箱已经空了。`);return}e.opened=!0,e.lidPivot.rotation.x=-1.1,e.glow.visible=!1,this.state.stats.openedChests.push(e.id);let t=eu(e.x*13+e.z*7+5),n=18+Math.floor(t()*42);this.state.rupees+=n;let r=`卢比 ×${n}`;if(t()>.45){let e=[`soldier_spear`,`woodcutter_axe`,`knight_sword`],n=e[Math.floor(t()*e.length)];this.addWeapon(n,!0)?r+=` · ${yu[n].name}`:(this.state.rupees+=35,r+=` · 武器栏已满，改为卢比 ×35`)}else{let e=[`apple`,`mushroom`,`pepper`,`ore`][Math.floor(t()*4)];this.state.inventory.ingredients[e]=(this.state.inventory.ingredients[e]||0)+2,r+=` · ${vu[e].name} ×2`}this.ui.toast(`宝箱 · ${r}`,`gold`),this.audio.pickup(!0),this.spawnRuneBurst(Xd(e.x,e.y+1,e.z),0xffd16c,14),this.saveGame(!0)}addWeapon(e,t=!1){if(!yu[e])return!1;let n=4+(this.state.stats.capacity||0);return this.state.inventory.weapons.length>=n?!1:(this.state.inventory.weapons.push({id:e,durability:yu[e].dur}),this.state.inventory.weapons.length===1&&(this.state.equipped.weapon=0,this.player.updateWeaponVisual()),t&&this.ui.toast(`获得 ${yu[e].name}`,`gold`),!0)}onShrineCompleted(e){this.state.mainStage===1&&(this.state.mainStage=2),this.setSavePoint(e.id,e.name,e.x,e.z),this.world.rebuildTravelPoints(),this.ui.updateTrialHUD(),this.requestSave()}onCooked(){this.state.mainStage===2&&(this.state.mainStage=3,this.ui.toast(`荒野的滋味已经学会 · 现在可以前往四座遗迹`,`gold`),this.ui.setContextHint(`按 M 打开地图 · 已揭示的区域会显示高塔与遗迹`)),this.requestSave()}enterRuin(e){this.inDungeon||(this.state.stats.ruinsCleared.includes(e.id)?this.ui.toast(`${e.name} 已被净化 · 守护者不会再苏醒`,`gold`):this.enterDungeon(e,!1))}tryEnterCastle(){if(this.inDungeon)return;if(this.state.flags.endingSeen){this.ui.toast(`王都核心已经净化 · 灾厄的低语不再回荡`,`gold`);return}let e=this.state.stats.ruinsCleared.length;e<4?(this.ui.toast(`王都屏障仍在 · 需解除四座巨型遗迹 (${e}/4)`,`bad`),this.ui.setContextHint(`先去解除其余遗迹，或在高塔上眺望它们的方向`)):this.enterDungeon({...this.world.castle,id:`final-castle`,name:`王都核心`,type:`final`},!0)}enterDungeon(e,t){this.inDungeon||(this.player.mounted&&this.player.dismount(),this.player.raft&&this.leaveRaft(),this.returnGate=e.gate?{x:e.gate.x,z:e.gate.z}:{x:q.castle.x,z:q.castle.z+33},this.returnRuin=e,this.fadeTo(()=>{this.clearTransient();let n=new Pd(this,e,t);this.dungeon=n,this.dungeonBoss=null,this.player.group.parent?.remove(this.player.group),this.scene=n.scene,this.env=n.env,n.scene.add(this.player.group),this.player.setEnvironment(n.env),this.player.position.set(0,0,30),this.player.yaw=Math.PI,this.player.cameraYaw=0,this.player.cameraPitch=.24,this.player.snapToGround(),this.player.cameraInitialized=!1,this.player.snapCamera(),this.player.scoping=!1,this.player.crouching=!1;try{this._warmupRender(n.scene)}catch(e){console.warn(`Dungeon precompile skipped`,e)}this.inDungeon=!0,this.state.inDungeon=!0,this.currentEnemies=[],this.currentAnimals=[],this.ui.hideBoss(),this._moveParticlesTo(n.scene),this.audio.setMusicState(`dungeon`),this.ui.setContextHint(`寻找三个房间中的古代终端 · 完成房间挑战后读取终端`),this.ui.toast(`${e.name} · 古代机关仍在运转`),this.updateNearestInteractable()}))}leaveDungeon(e=!1){this.inDungeon&&this.fadeTo(()=>{this.clearTransient(),this.player.group.parent?.remove(this.player.group);let t=this.dungeon;this.scene=this.world.scene,this.env=this.world.env,this.world.scene.add(this.player.group),this.player.setEnvironment(this.world.env);let n=this.returnGate?.x??0,r=(this.returnGate?.z??0)+4;this.player.position.set(n,0,r),this.player.yaw=Math.PI,this.player.cameraYaw=0,this.player.snapToGround(),this.player.cameraInitialized=!1,this.player.snapCamera(),this.inDungeon=!1,this.state.inDungeon=!1,this.state.currentRuin=null,this.dungeon=null,this.dungeonBoss=null,this.dungeonObjective=null,this.ui.questOverride=null,this.ui.hideBoss(),this.currentEnemies=this.world.enemies,this.currentAnimals=this.world.animals,this._moveParticlesTo(this.world.scene),this.audio.setMusicState(`explore`),this.ui.toast(e?`荒野重新在你面前展开`:`返回荒野`),t&&t.dispose(),this.updateNearestInteractable(),this.saveGame(!0)})}fadeTo(e){if(this.transitioning)return;this.transitioning=!0,this.paused=!0,this.input.setEnabled(!1),this.input.exitPointerLock();let t=document.querySelector(`#fade`);t?.classList.add(`on`),setTimeout(()=>{try{e()}catch(e){console.error(e),this.ui.toast(`场景切换失败`,`bad`)}setTimeout(()=>{t?.classList.remove(`on`),this.transitioning=!1,!this.active||this.player?.dead||this.ui.deathVisible||this.ui.endingVisible||this.ui.modalOpen||this.ui.dialogueOpen||(this.paused=!1,this.input.setEnabled(!0))},260)},430)}clearTransient(){for(let e of this.projectiles)e.destroy?.();this.projectiles=[];for(let e of this.bombs)this._removeBomb(e);this.bombs=[],this.clearIcePillars();for(let e of this.telegraphs)e.mesh?.parent&&e.mesh.parent.remove(e.mesh);this.telegraphs=[],this.releaseMagnesis(!1);for(let e of this.stasisBubbles)e.mesh?.parent&&e.mesh.parent.remove(e.mesh);this.stasisBubbles=[];for(let e of this.flashLights)this.scene?.remove(e.line),this.scene?.remove(e.glow);this.flashLights=[]}onBossDefeated(e){this.dungeon&&this.dungeon.boss===e&&this.dungeon.onBossDefeated(e)}onRuinBossDefeated(e){this.state.stats.ruinsCleared.includes(e.id)||this.state.stats.ruinsCleared.push(e.id),this.state.stats.bosses+=1,this.state.guardianPowers.includes(e.guardian)||this.state.guardianPowers.push(e.guardian),this.world.onRuinCleared(e),e.id===`ruin-roots`?(this.player.addHeartContainer(1),this.state.maxHearts=this.player.maxHearts):e.id===`ruin-magnet`?(this.guardianAttack*=1.16,this.player.permanentAttackBonus=this.guardianAttack):e.id===`ruin-cryo`?this.player.coldResistPower=1:e.id===`ruin-stasis`&&(this.player.heatResistPower=1),this.state.stats.ruinsCleared.length>=4?(this.state.mainStage=4,this.ui.toast(`四座遗迹的控制已经解除 · 王都屏障消散`,`gold`)):this.ui.toast(`遗迹解除 · 获得守护能力「${e.guardian}」`,`gold`),this.audio.levelUp(),this.ui.openModal({title:`${e.name} · 已解除`,kicker:`ANCIENT NEXUS RESTORED`,content:`<div style="max-width:660px;margin:0 auto;padding:8px 0 4px">
        <div style="text-align:center;margin-bottom:14px"><span style="display:inline-flex;width:58px;height:58px;border:1px solid rgba(108,230,207,.5);transform:rotate(45deg);align-items:center;justify-content:center;color:#6ce6cf;font-size:24px"><span style="transform:rotate(-45deg)">◇</span></span></div>
        <p style="font-family:var(--serif);font-size:16px;line-height:1.95;text-align:center;color:#f6f0df;margin:0 0 16px">守护者倒下，古老的能量重新流向荒野。<br>你听见王都深处传来一声遥远的裂响。</p>
        <div class="statue-banner"><div><div class="modal-kicker">守护能力</div><div style="font-family:var(--serif);font-size:19px;color:#e7b45a;margin-top:3px">${e.guardian}</div><div style="font-size:10px;color:#c5d2c4;margin-top:3px">${e.guardianDesc}</div></div><div class="orb-count">${this.state.stats.ruinsCleared.length}<small> / 4 遗迹</small></div></div>
        <div class="stat-row"><span>已解除遗迹</span><b>${this.state.stats.ruinsCleared.length} / 4</b></div>
        <div class="stat-row"><span>王都屏障</span><b>${this.state.stats.ruinsCleared.length>=4?`已消散`:`仍在维持`}</b></div>
        <p style="font-size:10px;color:#c5d2c4;line-height:1.7;margin-top:12px">从遗迹入口的传送门返回荒野。已解除的遗迹不会再次出现守护者。</p>
      </div>`,footer:`<span class="foot-note">返回荒野后进度会自动保存。</span><button class="btn primary" id="ruin-reward-close">返回遗迹大厅</button>`,onReady:()=>document.querySelector(`#ruin-reward-close`)?.addEventListener(`click`,()=>this.ui.closeModal())})}onFinalBossDefeated(){this.state.stats.bosses+=1,this.state.flags.endingSeen=!0,this.state.mainStage=5,this.endingShown=!0,this.audio.victory(),this.paused=!0,this.input.setEnabled(!1),this.input.exitPointerLock(),this.ui.showEnding(this.state.stats),this.syncState(),this.state.inDungeon=!1,this.state.currentRuin=null,this.state.player.x=this.world.castle.gate.x,this.state.player.z=this.world.castle.gate.z+4,this.state.savePoint={id:`castle-cleared`,name:`王都核心外`,x:this.world.castle.gate.x,z:this.world.castle.gate.z+4},Kd(this.state)}continueAfterEnding(){this.ui.hideEnding(),this.endingShown=!1,this.leaveDungeon(!0)}onPlayerDeath(e){this.ui.deathVisible||(this.state.stats.deaths+=1,this.state.lastDeathCause=e,this.paused=!0,this.input.setEnabled(!1),this.input.exitPointerLock(),this.audio.death(),this.ui.showDeath(e,this.state.stats,this.state.savePoint?.name||`苏醒台地`),this.ui.hideBoss(),this.world.activeTrial&&this.world.cancelTrial())}respawnPlayer(){if(this.ui.hideDeath(),this.inDungeon){this.clearTransient(),this.player.group.parent?.remove(this.player.group);let e=this.dungeon;this.scene=this.world.scene,this.env=this.world.env,this.world.scene.add(this.player.group),this.player.setEnvironment(this.world.env),this.inDungeon=!1,this.state.inDungeon=!1,this.state.currentRuin=null,this.dungeon=null,this.dungeonBoss=null,this.dungeonObjective=null,this.ui.questOverride=null,this.currentEnemies=this.world.enemies,this.currentAnimals=this.world.animals,this._moveParticlesTo(this.world.scene),e&&e.dispose(),this.audio.setMusicState(`explore`)}let e=this.state.savePoint||{name:`苏醒台地`,x:0,z:238},t=Math.floor(this.state.rupees*.1);this.state.rupees=Math.max(0,this.state.rupees-t),this.player.reviveAt(e.x,e.z,e.name),this.player.cameraYaw=0,this.player.scoping=!1,this.player.crouching=!1,this.player.attackTimer=0,this.player.invuln=2,this.currentEnemies=this.inDungeon?[]:this.world.enemies,this.currentAnimals=this.inDungeon?[]:this.world.animals,this.paused=!1,this.active=!0,this.input.setEnabled(!0),this.audio.setMusicState(`explore`),this.ui.hideBoss(),this.ui.setHearts(this.player.health,this.player.maxHearts),this.ui.setStamina(this.player.stamina,this.player.maxStamina),this.ui.toast(`在 ${e.name} 复苏 · 失去 ${t} 卢比`),this.updateNearestInteractable(),this.saveGame(!0)}cycleWeapon(){let e=this.state.inventory.weapons;e.length?(this.state.equipped.weapon=(this.state.equipped.weapon+1)%e.length,this.player.updateWeaponVisual(),this.ui.toast(`切换武器 · ${yu[e[this.state.equipped.weapon].id].name}`),this.ui.setEquipment(this)):this.ui.toast(`没有可用的武器`,`bad`)}cycleShield(){let e=this.state.inventory.shields;e.length?(this.state.equipped.shield=(this.state.equipped.shield+1)%e.length,this.ui.toast(`切换盾牌 · ${xu[e[this.state.equipped.shield].id].name}`),this.ui.setEquipment(this)):this.ui.toast(`没有盾牌`,`bad`)}cycleArrowType(){let e=[`normal`,`fire`,`ice`],t=e.indexOf(this.state.equipped.arrow||`normal`);this.state.equipped.arrow=e[(t+1)%e.length],this.player.arrowType=this.state.equipped.arrow;let n=this.state.equipped.arrow===`normal`?this.state.inventory.arrows:this.state.equipped.arrow===`fire`?this.state.inventory.fireArrows:this.state.inventory.iceArrows;this.ui.toast(`切换箭矢 · ${Cu[this.state.equipped.arrow].name} ×${n}`),this.ui.setEquipment(this)}selectRune(e){this.state.flags.stoneAwakened?(this.state.equipped.rune=e,this.ui.toast(`石板能力 · ${e===`bomb`?`远程炸弹`:e===`magnesis`?`磁力抓取`:e===`stasis`?`时间停滞`:`冰柱生成`}`),this.ui.setEquipment(this)):this.ui.toast(`古代石板尚未苏醒 · 先与苏醒石碑共鸣`,`bad`)}eatFood(){let e=this.state.inventory.foods;if(!e.length){this.ui.toast(`行囊里没有料理`,`bad`);return}let t=this.state.equipped.food;e[t]||(t=0);let n=e.splice(t,1)[0];this.state.equipped.food=Math.max(0,Math.min(this.state.equipped.food,e.length-1)),this.player.applyFoodEffects(n),this.ui.setEquipment(this),this.requestSave()}toggleCrouch(){this.player.mounted||this.player.raft||(this.player.crouching=!this.player.crouching)}toggleLock(){if(this.player.lockTarget&&this.player.lockTarget.alive){this.player.lockTarget=null,this.ui.toast(`解除锁定`);return}let e=this.findNearestEnemy(this.player.position,30);e?(this.player.lockTarget=e,this.ui.toast(`锁定 · ${e.config.name}`),this.audio.ui(!0)):this.ui.toast(`附近没有可锁定的敌人`,`bad`)}findNearestEnemy(e,t=30,n=null){let r=null,i=1/0;for(let a of this.currentEnemies){if(!a.alive||a.isBoss&&0)continue;let o=a.group.position.distanceTo(e);if(!(o>t)){if(n!==null){let t=Math.atan2(a.group.position.x-e.x,a.group.position.z-e.z);if(Math.abs((t-n+Math.PI*3)%(Math.PI*2)-Math.PI)>1.4)continue}o<i&&(r=a,i=o)}}return r}toggleScope(){this.player.mounted?this.ui.toast(`骑乘时无法使用望远镜`,`bad`):(this.player.scoping=!this.player.scoping,this.player.scoping?(this.player.aiming=!1,this.player.blocking=!1,this.player.lockTarget=null,this.ui.setContextHint(`望远镜 · 左键标记目标 · P 拍照 · V 收起`),this.ui.hideInteractPrompt()):this.ui.setContextHint(``),this.audio.ui(!0))}getScopeInfo(){let e=this.camera,t=new B;e.getWorldDirection(t);let n=null,r=.9;if(this.world)for(let i of this.world.pois){if(!this.world.revealed.has(i.region)&&i.type!==`castle`&&i.type!==`wake`)continue;let a=i.x-this.player.position.x,o=i.z-this.player.position.z;if(Math.hypot(a,o)>430)continue;let s=new B(a,this.env.heightAt(i.x,i.z)+4-e.position.y,o).normalize().dot(t);s>r&&(r=s,n=i)}if(n){let e=Math.hypot(n.x-this.player.position.x,n.z-this.player.position.z);return{poi:n,distance:au(e),label:n.name}}return{poi:null,distance:au(this.getAimPoint().distanceTo(this.player.position)),label:`荒野`}}getAimPoint(){let e=this.camera,t=new B;e.getWorldDirection(t);let n=e.position.clone(),r=this.getHittableTargets();for(let e=2;e<120;e+=1.5){let i=n.clone().addScaledVector(t,e),a=this.env.heightAt(i.x,i.z);if(i.y<=a+.08)return i;for(let e of r){if(!e.alive)continue;let t=e.group.position.clone().add(Xd(0,(e.headY||1.7)*.55,0));if(i.distanceTo(t)<(e.bodyRadius||.6)+.25)return i}}return n.clone().addScaledVector(t,120)}capturePhoto(){if(!this.player?.scoping){this.ui.toast(`先举起望远镜再拍照`,`bad`);return}let e=this.getScopeInfo();try{this.renderer.render(this.scene,this.camera);let t=this.renderer.domElement.toDataURL(`image/jpeg`,.55),n=e?.label||`荒野风景`,r=this.getEnvironmentInfo().regionName,i=iu(this.timeHours);this.photoAlbum.unshift({dataUrl:t,title:n,region:r,time:i}),this.photoAlbum.length>8&&this.photoAlbum.pop(),this.state.stats.photos.push({title:n,region:r,time:i}),this.ui.flashPhoto(),this.ui.showPhotoToast(),this.audio.pickup(!0),this.ui.toast(`图鉴已收录 · ${n}`,`gold`),this.requestSave()}catch(e){console.warn(`Photo capture failed`,e),this.ui.toast(`拍照失败`,`bad`)}}useActiveRune(){if(!this.state.flags.stoneAwakened){this.ui.toast(`古代石板尚未苏醒 · 先与苏醒石碑共鸣`,`bad`);return}let e=this.state.equipped.rune;e===`bomb`&&this.bombs.length?this.useBomb():this.runeCooldown>0||this.transitioning||(this.runeCooldown=.55,e===`bomb`?this.useBomb():e===`magnesis`?this.toggleMagnesis():e===`stasis`?this.useStasis():e===`cryonis`&&this.useCryonis())}useBomb(){if(this.bombs.length){let e=this.bombs[this.bombs.length-1];this._detonateBomb(e);return}let e=this.player,t=e.getCameraForward(),n=new H,r=new W(new ga(.38,10,7),X(3095352)),i=new W(new _a(.39,.055,4,16),X(7136975,{emissive:3047280}));i.rotation.x=Math.PI/2;let a=new W(new ga(.09,6,4),new ti({color:9106911}));a.position.z=.35,n.add(r,i,a,xd(7136975,1.8)),n.position.set(e.position.x+t.x*1.2,e.position.y+1.2,e.position.z+t.z*1.2),this.scene.add(n);let o={group:n,vel:new B(t.x*5.5,3.4,t.z*5.5),timer:5.5,exploded:!1};this.bombs.push(o),this.audio.magic(`bomb`),this.ui.toast(`远程炸弹已部署 · 再按 F 引爆`),this.ui.setContextHint(`炸弹会滚动 · 再按 F 引爆 · 爆炸会点燃草地`)}_detonateBomb(e){if(!e||e.exploded)return;e.exploded=!0;let t=e.group.position.clone();this._removeBomb(e),this.bombs=this.bombs.filter(t=>t!==e),this.explodeAt(t,5.2,44)}_removeBomb(e){e.group.parent&&e.group.parent.remove(e.group),e.group.traverse(e=>{e.geometry?.dispose?.(),e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.dispose?.()):e.material.dispose?.())})}updateBombs(e){for(let t of[...this.bombs]){if(t.timer-=e,t.timer<=0){this._detonateBomb(t);continue}t.vel.y-=20*e,t.group.position.addScaledVector(t.vel,e);let n=this.env.heightAt(t.group.position.x,t.group.position.z)+.38;t.group.position.y<n&&(t.group.position.y=n,t.vel.y=Math.abs(t.vel.y)*.3,t.vel.x*=.84,t.vel.z*=.84),t.group.rotation.x+=t.vel.z*e*1.5,t.group.rotation.z-=t.vel.x*e*1.5}}toggleMagnesis(){if(this.magnesisHeld){this.releaseMagnesis(!0);return}let e=this.getMetalObjects(),t=this.player,n=t.getCameraForward(),r=null,i=1/0;for(let a of e){if(!a.group||a.held)continue;let e=a.group.position.distanceTo(t.position);if(e>24)continue;let o=a.group.position.clone().sub(t.position).normalize().dot(n);if(o<.05)continue;let s=e-o*8;s<i&&(r=a,i=s)}if(!r){this.ui.toast(`附近没有可抓取的金属物体`,`bad`);return}r.held=!0,r.vy=0,this.magnesisHeld=r;let a=new zi(new Cr().setFromPoints([Xd(),Xd(0,1,0)]),new ji({color:7136975,transparent:!0,opacity:.8}));this.scene.add(a),this.magnesisLine=a,this.audio.magic(`magnesis`),this.ui.toast(`磁力抓取中 · 移动镜头搬运物体 · 再按 F 放下`)}updateMagnesis(e){if(!this.magnesisHeld)return;let t=this.magnesisHeld;if(!t.group||t.group.parent!==this.scene){this.releaseMagnesis(!1);return}let n=this.player;if(n.position.distanceTo(t.group.position)>30){this.releaseMagnesis(!1);return}let r=new B;this.camera.getWorldDirection(r);let i=this.camera.position.clone().addScaledVector(r,8),a=this.env.heightAt(i.x,i.z);if(i.y=Yl(i.y,a+.9,n.position.y+10),t.group.position.lerp(i,1-Math.exp(-7*e)),t.group.rotation.y+=e*1.2,this.magnesisLine){let e=this.magnesisLine.geometry.attributes.position;e.setXYZ(0,n.position.x,n.position.y+1.4,n.position.z),e.setXYZ(1,t.group.position.x,t.group.position.y,t.group.position.z),e.needsUpdate=!0}t.terminal?.plate&&!t.terminal.ready&&Math.hypot(t.group.position.x-t.terminal.plate.x,t.group.position.z-t.terminal.plate.z)<1.4&&(this.inDungeon&&this.dungeon?this.dungeon.readyTerminal(t.terminal):this.world.activeTrial?.type===`magnesis`&&this.world.completeTrial())}releaseMagnesis(e=!0){this.magnesisHeld&&(this.magnesisHeld.held=!1,this.magnesisHeld.vy=.5,this.magnesisHeld=null),this.magnesisLine&&(this.scene?.remove(this.magnesisLine),this.magnesisLine.geometry.dispose(),this.magnesisLine.material.dispose(),this.magnesisLine=null),e&&this.ui.toast(`已放下金属物体`)}getMetalObjects(){return this.inDungeon&&this.dungeon?this.dungeon.getMetalObjects():this.world.metalObjects}useStasis(){let e=this.player,t=e.getCameraForward(),n=null,r=1/0;for(let i of this.currentEnemies){if(!i.alive)continue;let a=i.group.position.distanceTo(e.position);a>22||i.group.position.clone().sub(e.position).normalize().dot(t)<.2||a<r&&(r=a,n=i)}let i=null;for(let a of this.getMetalObjects()){if(!a.group)continue;let o=a.group.position.distanceTo(e.position);o>22||a.group.position.clone().sub(e.position).normalize().dot(t)<.1||o<r&&(r=o,n=a,i=a)}n?(i?(i.stasisTimer=4.2,this.addStasisBubble(i.group.position,1.8),this.ui.toast(`时间停滞 · 物体被冻结了`)):(n.stasisTimer=3.4,n.stasisImpulse=6,n.chargeDir.set(t.x,0,t.z).normalize(),this.addStasisBubble(n.getCenter(),1.4),this.ui.toast(`时间停滞 · 命中它会积蓄冲击`)),this.audio.magic(`stasis`)):this.ui.toast(`前方没有可停滞的目标`,`bad`)}addStasisBubble(e,t){let n=new W(new ga(t,12,8),new ti({color:0x9bdcff,transparent:!0,opacity:.25,wireframe:!0}));n.position.copy(e),this.scene.add(n),this.stasisBubbles.push({mesh:n,life:3.4})}updateStasisBubbles(e){for(let t of this.stasisBubbles)t.life-=e,t.mesh.rotation.y+=e*.8,t.mesh.material.opacity=Math.max(0,t.life/3.4)*.3,t.life<=0&&t.mesh.parent&&t.mesh.parent.remove(t.mesh);this.stasisBubbles=this.stasisBubbles.filter(e=>e.life>0)}useCryonis(){let e=this.player,t=e.getCameraForward(),n=e.position.clone().addScaledVector(t,6.5),r=!1,i=0;if(this.inDungeon&&this.dungeon){let e=this.dungeon.getCryoSurfaces();for(let t of e)if(Math.hypot(n.x-t.x,n.z-t.z)<t.r){r=!0,i=t.y;break}}else{let e=this.env.heightAt(n.x,n.z);if(this.env.waterLevel>-900&&e<this.env.waterLevel-.15&&(r=!0,i=this.env.waterLevel),!r&&this.world.activeTrial?.type===`cryo`){let e=this.world.activeTrial.basin;e&&Math.hypot(n.x-e.x,n.z-e.z)<e.r&&(r=!0,i=e.y)}}if(!r){this.ui.toast(`需要对准水面或古代水池`,`bad`);return}this.icePillars.length>=3&&this.removeIcePillar(this.icePillars[0]);let a=new H,o=new Oa({color:0x9be7ff,transparent:!0,opacity:.86,emissive:2780028,gradientMap:null}),s=new W(new G(.55,.9,2.6,6),o);s.position.y=i+.9-1.3;let c=new W(new ta(.55,1,6),o);c.position.y=i+.9+.5;let l=xd(0x9be7ff,2.4);l.position.y=i+.8,a.add(s,c,l),a.position.set(n.x,0,n.z),this.scene.add(a);let u=i+.9,d={x:n.x,z:n.z,r:1.15,top:u,active:!0};this.env.platforms.push(d);let f={group:a,platform:d,timer:50,x:n.x,z:n.z,top:u};this.icePillars.push(f),this.audio.magic(`cryo`),this.ui.toast(`冰柱生成 · 可以踩上去`),this.inDungeon&&this.dungeon?this.dungeon.notifyIcePillar(Xd(n.x,i,n.z)):this.world.activeTrial?.type===`cryo`&&this.world.notifyIcePillar(Xd(n.x,i,n.z))}removeIcePillar(e){if(!e)return;e.group.parent&&e.group.parent.remove(e.group),e.group.traverse(e=>{e.geometry?.dispose?.(),e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.dispose?.()):e.material.dispose?.())});let t=this.env.platforms.indexOf(e.platform);t>=0&&this.env.platforms.splice(t,1),this.icePillars=this.icePillars.filter(t=>t!==e)}clearIcePillars(){for(let e of[...this.icePillars])this.removeIcePillar(e);this.icePillars=[]}updateIcePillars(e){for(let t of[...this.icePillars])t.timer-=e,t.timer<=0&&this.removeIcePillar(t)}getHittableTargets(){let e=[];if(this.inDungeon&&this.dungeon)this.dungeonBoss&&this.dungeonBoss.alive&&e.push(this.dungeonBoss),e.push(...this.dungeon.getHittableTargets());else{for(let t of this.world.enemies)t.alive&&e.push(t);for(let t of this.world.animals)t.alive&&e.push(t)}return e}performMeleeHit(e,t,n,r,i){new B(Math.sin(e.yaw),0,Math.cos(e.yaw));let a=t?yu[t.id]:null,o=(a?.range||2.1)+(i?.5:0),s=(a?.arc||1.5)+(i?.5:0),c=0,l=!1;for(let t of this.getHittableTargets()){if(!t.alive)continue;let r=t.group.position,u=r.x-e.position.x,d=r.z-e.position.z;if(Math.hypot(u,d)>o+(t.bodyRadius||(t.config?.scale?.6*t.config.scale:.6))||Math.abs((Math.atan2(u,d)-e.yaw+Math.PI*3)%(Math.PI*2)-Math.PI)>s*.5+.25)continue;let f=a?.damage||6;i&&(f*=1.72),f*=e.attackBuff||1,f*=this.guardianAttack||1,n===2&&(f*=1.12),e.crouching&&t.config&&!t.aggro&&(f*=1.8,l=!0);let p=t.getCenter?t.getCenter():r.clone().add(Xd(0,(t.headY||1.4)*.55,0));t.takeDamage&&t.takeDamage(f,{stagger:i?1.2:.25,color:0xffd39a,element:`physical`}),this.spawnHitBurst(p,0xffd39a),c++}if(!this.inDungeon)for(let t of this.world.breakables){if(!t.alive)continue;let n=t.x-e.position.x,r=t.z-e.position.z;Math.hypot(n,r)>o+1||Math.abs((Math.atan2(n,r)-e.yaw+Math.PI*3)%(Math.PI*2)-Math.PI)>s*.5+.3||(this.damageBreakable(t,(a?.damage||6)*(i?1.7:1)),c++)}if(t){let e=this.state.inventory.weapons[t.index];e&&(e.durability=Math.max(0,e.durability-(i?2:1)),e.durability<=0&&this.breakWeapon(t.index))}return c>0&&(this.audio.hit(i||l),this.shakeCamera(i?.22:.1),l&&this.ui.toast(`潜行突袭 · 额外伤害`,`gold`)),this.inDungeon?this.dungeon&&this.dungeon.onMeleeHit(e,o,s,a?.damage||6):this.world.onPlayerMeleeHit(e,o,s),c}breakWeapon(e){let t=this.state.inventory.weapons.splice(e,1)[0];if(!t)return;let n=yu[t.id]?.name||`武器`;this.state.inventory.weapons.length?this.state.equipped.weapon=Math.min(e,this.state.inventory.weapons.length-1):this.state.equipped.weapon=0,this.player.updateWeaponVisual(),this.ui.toast(`${n} 碎裂了！`,`bad`),this.ui.setEquipment(this),this.audio.block(),this.requestSave()}fireBow(e){let t=this.state.equipped.arrow||`normal`,n=t===`normal`?`arrows`:t===`fire`?`fireArrows`:`iceArrows`;if((this.state.inventory[n]||0)<=0){this.ui.toast(`${Cu[t].name}已经用完了`,`bad`);return}if(!this.state.inventory.bows.length){this.ui.toast(`没有可用的弓`,`bad`);return}let r=this.state.inventory.bows[this.state.equipped.bow]||this.state.inventory.bows[0];if(!r)return;let i=bu[r.id];this.state.inventory[n]--;let a=e.fireBowCharge(),o=(i.damage+(i.chargeDamage-i.damage)*a)*(Cu[t]?.damage||1),s=this.getAimPoint(),c=e.position.clone().add(Xd(0,1.45,0)).add(new B(Math.sin(e.yaw),0,Math.cos(e.yaw)).multiplyScalar(.6)),l=s.clone().sub(c).normalize();new Rd(this,c,l,{damage:o,element:t}),e.onBowFired(),this.audio.bow(),r.durability=Math.max(0,r.durability-.8),r.durability<=0&&(this.state.inventory.bows.splice(this.state.equipped.bow,1),this.state.equipped.bow=Math.max(0,Math.min(this.state.equipped.bow,this.state.inventory.bows.length-1)),this.ui.toast(`弓弦断裂了`,`bad`),this.requestSave()),this.ui.setEquipment(this)}spawnEnemyProjectile(e,t=`normal`){let n=t;t===`normal`&&(n=e.type===`archer`?`arrow`:e.config?.element?e.config.element:(e.isBoss,`magic`)),new zd(this,e,n)}updateProjectiles(e){for(let t of[...this.projectiles])t.alive&&t.update(e);this.projectiles=this.projectiles.filter(e=>e.alive)}damageBreakable(e,t){e.alive&&(e.hp-=t,this.spawnHitBurst(Xd(e.x,e.y+.8,e.z),0xffc06a),e.hp<=0&&(e.alive=!1,e.group.parent&&e.group.parent.remove(e.group),this.explodeAt(Xd(e.x,e.y+.5,e.z),5,32)))}tryHitBreakable(e,t,n){return this.inDungeon&&this.dungeon?this.dungeon.tryHitBreakable(e,t,n):this.world.tryHitBreakable(e,t,n)}explodeAt(e,t,n){this.audio.explosion(),this.spawnBurst(e,0xff9a42,28,7,.9,3),this.spawnBurst(e,0xffe2a0,16,5,.6,2.2);let r=new mo(0xff9a52,10,22,2);r.position.copy(e).add(Xd(0,2,0)),this.scene.add(r),this.flashLights.push({line:new bn,glow:r,life:.25,max:.25}),this.shakeCamera(.7);for(let r of this.getHittableTargets()){if(!r.alive)continue;let i=r.group.position.distanceTo(e);if(i<t){let e=1-i/t*.55;r.takeDamage(n*e,{fire:!0,stagger:1,color:0xff9a5c})}}if(!this.inDungeon){for(let n of this.world.breakables)n.alive&&Math.hypot(n.x-e.x,n.z-e.z)<t&&!this.queuedExplosions.has(n.id)&&(this.queuedExplosions.add(n.id),n.alive=!1,n.group.parent&&n.group.parent.remove(n.group),setTimeout(()=>{this.queuedExplosions.delete(n.id),this.explodeAt(Xd(n.x,n.y+.5,n.z),4.2,24)},150));this.world.igniteAt(e.clone());for(let t=0;t<3;t++){let t=Math.random()*Math.PI*2;this.world.igniteAt(Xd(e.x+Math.cos(t)*(2+Math.random()*2),e.y,e.z+Math.sin(t)*(2+Math.random()*2)))}}this.player&&!this.player.dead&&this.player.position.distanceTo(e)<t*.7&&this.player.takeDamage(.8,null,`爆炸冲击`),this.ui.setContextHint(`爆炸 · 火焰会在草地与木制物上蔓延`)}bossSlam(e,t){this.bossSlamAt(e,t.position.clone(),4.2,.65)}bossSlamAt(e,t,n,r){let i=new W(new ha(n*.82,n,36),new ti({color:0xff6b5a,transparent:!0,opacity:.6,side:2,depthWrite:!1}));i.rotation.x=-Math.PI/2;let a=this.env.heightAt(t.x,t.z)+.1;i.position.set(t.x,a,t.z),this.scene.add(i);let o=new W(new ea(n*.82,32),new ti({color:0xff6b5a,transparent:!0,opacity:.12,side:2,depthWrite:!1}));o.rotation.x=-Math.PI/2,o.position.copy(i.position),this.scene.add(o),this.telegraphs.push({type:`slam`,mesh:i,fill:o,x:t.x,z:t.z,radius:n,timer:r,max:r,damage:e.damage/10,source:e}),this.audio.attack(`axe`)}bossRadial(e,t){let n=e.config.element||`magic`;for(let r=0;r<t;r++)new zd(this,e,n,{angle:r/t*Math.PI*2,speed:10.5});this.audio.magic(`rune`),this.shakeCamera(.2)}bossTelegraphLine(e,t,n){let r=Math.atan2(t.x,t.z),i=new W(new ma(3.2,n),new ti({color:0xff6b5a,transparent:!0,opacity:.35,side:2,depthWrite:!1}));i.rotation.x=-Math.PI/2,i.rotation.z=r;let a=e.group.position.x+t.x*n/2,o=e.group.position.z+t.z*n/2;i.position.set(a,this.env.heightAt(a,o)+.08,o),this.scene.add(i),this.telegraphs.push({type:`line`,mesh:i,x:a,z:o,dir:t.clone(),length:n,timer:.75,max:.75,damage:e.damage/11,source:e}),this.audio.attack(`axe`)}updateTelegraphs(e){for(let t of[...this.telegraphs]){t.timer-=e;let n=Math.max(0,t.timer/t.max);if(t.mesh?.material&&(t.mesh.material.opacity=.2+(1-n)*.55),t.fill?.material&&(t.fill.material.opacity=.05+(1-n)*.22),t.timer<=0){let e=this.player;if(t.type===`slam`)Math.hypot(e.position.x-t.x,e.position.z-t.z)<t.radius&&(e.takeDamage(t.damage,t.source,`守护者的重击`),this.spawnBurst(Xd(e.position.x,e.position.y+.4,e.position.z),0xff7a5a,16,4,.5,1.5)),this.spawnBurst(Xd(t.x,this.env.heightAt(t.x,t.z)+.3,t.z),0xff7a5a,20,6,.7,2),this.audio.explosion(),this.shakeCamera(.4);else if(t.type===`line`){let n=e.position.x-t.x,r=e.position.z-t.z,i=n*t.dir.x+r*t.dir.z,a=Math.abs(n*t.dir.z-r*t.dir.x);Math.abs(i)<t.length/2&&a<2.2&&e.takeDamage(t.damage,t.source,`守护者的冲锋`)}this.scene.remove(t.mesh),t.fill&&this.scene.remove(t.fill),t.mesh.geometry?.dispose?.(),t.mesh.material?.dispose?.(),t.fill&&(t.fill.geometry?.dispose?.(),t.fill.material?.dispose?.()),this.telegraphs=this.telegraphs.filter(e=>e!==t)}}}onPerfectDodge(e){this.slowMoTimer=1.15,this.audio.parry(),this.ui.toast(`完美闪避 · 时间变慢了`,`gold`),e?.stagger&&e.stagger(.7),this.ui.setContextHint(`慢动作中 · 连续反击可以造成额外伤害`),this.shakeCamera(.2)}onPerfectParry(e){this.slowMoTimer=1,this.audio.parry(),this.ui.toast(`完美格挡 · 敌人失衡`,`gold`),this.ui.setContextHint(`慢动作中 · 现在反击`)}onEnemyAggro(e){this.combatTimer=8,this.audio.setMusicState(this.inDungeon&&this.dungeon?.bossActive?`boss`:`combat`),(!this.aggroWarnedAt||performance.now()-this.aggroWarnedAt>8e3)&&(this.aggroWarnedAt=performance.now(),this.ui.setContextHint(`${e.config.name} 发现了你 · 用盾牌格挡或闪避`))}onEnemyKilled(e){if(this.state.stats.kills++,this.state.stats.killsByType[e.type]=(this.state.stats.killsByType[e.type]||0)+1,this.combatTimer=5,this.player.lockTarget===e&&(this.player.lockTarget=null),e.trialId&&this.world.onTrialEnemyKilled(e),e.campId){let t=this.world.camps.find(t=>t.id===e.campId);t&&!t.enemies.some(e=>e.alive)&&(this.ui.toast(`营地已清空 · ${t.name}`,`gold`),this.state.rupees+=12,this.spawnRuneBurst(e.group.position.clone().add(Xd(0,1,0)),0xffd16c,10))}if(!e.isBoss){let e=2+Math.floor(Math.random()*8);if(this.state.rupees+=e,Math.random()<.45&&(this.state.inventory.ingredients.horn=(this.state.inventory.ingredients.horn||0)+1),Math.random()<.07){let e=[`boko_club`,`soldier_spear`,`woodcutter_axe`],t=e[Math.floor(Math.random()*e.length)];this.addWeapon(t,!1)&&this.ui.toast(`获得 ${yu[t].name}`,`gold`)}}for(let[t,n]of Object.entries(this.state.quests)){if(n!==`active`)continue;let r=Eu[t];if(!r||r.type!==`kill`||r.target!==e.type)continue;let i=this.getQuestProgress(r);i.current>=i.count&&!this.state.questProgress[t]?.notified&&(this.state.questProgress[t]=this.state.questProgress[t]||{},this.state.questProgress[t].notified=!0,this.ui.toast(`委托目标已完成 · 回到 ${$d(r.village)} 交付`,`gold`))}this.requestSave()}onAnimalKilled(e){let t=e.config.meat||1;this.state.inventory.ingredients.meat=(this.state.inventory.ingredients.meat||0)+t,this.ui.toast(`狩猎成功 · 兽肉 ×${t}`,`gold`),this.audio.pickup(!0),this.spawnBurst(e.group.position.clone().add(Xd(0,.8,0)),0xd4a373,12,3,.6,1.5),this.requestSave()}removeEnemy(e){this.world.enemies=this.world.enemies.filter(t=>t!==e),this.currentEnemies=this.currentEnemies.filter(t=>t!==e),this.player.lockTarget===e&&(this.player.lockTarget=null)}removeAnimal(e){this.world.animals=this.world.animals.filter(t=>t!==e),this.currentAnimals=this.currentAnimals.filter(t=>t!==e)}updateHorse(e,t){t.mounted&&t.mounted.updateRidden(e,t)}placeHorseNearby(e,t){let n=new B(Math.sin(this.player.yaw),0,Math.cos(this.player.yaw)),r=t.x+n.x*3.2,i=t.z+n.z*3.2;e.placeNear(r,i),e.mounted=!1,this.audio.horse()}mountHorse(e){this.inDungeon?this.ui.toast(`遗迹内部无法骑乘`,`bad`):e&&(this.player.raft&&this.leaveRaft(),e.mounted=!0,this.player.mount(e),this.ui.setContextHint(`骑乘中 · Shift 疾驰 · E 下马`),this.saveGame(!1))}getNearestHorse(){if(!this.world?.horses?.length)return null;let e=null,t=1/0;for(let n of this.world.horses){let r=n.group.position.distanceTo(this.player.position);r<t&&(e=n,t=r)}return e}summonHorse(){if(this.inDungeon){this.ui.toast(`遗迹内部无法召唤坐骑`,`bad`);return}if(this.player.mounted){this.ui.toast(`你已经在骑乘中`);return}let e=this.getNearestHorse();if(!e){this.ui.toast(`还没有可召唤的马匹`,`bad`);return}let t=new B(Math.sin(this.player.cameraYaw+Math.PI),0,Math.cos(this.player.cameraYaw+Math.PI)),n=this.player.position.x+t.x*4,r=this.player.position.z+t.z*4;e.placeNear(n,r),e.group.rotation.y=this.player.yaw,this.state.flags.metStable=!0,this.audio.horse(),this.ui.toast(`马匹已来到附近 · 靠近后按 E 骑乘`),this.saveGame(!1)}updateRaft(e,t){t.raft&&(t.raft.group.position.set(t.position.x,this.env.waterLevel+.15+Math.sin(performance.now()*.0015)*.04,t.position.z),t.raft.group.rotation.y=t.yaw)}boardRaft(e){this.player.mounted&&this.player.dismount(),this.player.boardRaft(e),this.audio.splash(),this.ui.setContextHint(`木筏 · WASD 划行 · E 上岸`)}leaveRaft(){this.player.raft&&(this.player.leaveRaft(),this.audio.splash(),this.ui.setContextHint(``),this.ui.toast(`已上岸`))}setWaypoint(e,t,n=`自定义标记`){if(e===null){this.state.waypoint=null,this.waypointBeacon&&(this.world.scene.remove(this.waypointBeacon),this.waypointBeacon=null),this.saveGame(!1);return}this.state.waypoint={x:e,z:t,name:n},this.waypointBeacon&&this.world.scene.remove(this.waypointBeacon);let r=Y(e,t),i=new H,a=new W(new G(.08,.28,22,6,1,!0),new ti({color:0xffd16c,transparent:!0,opacity:.22,blending:2,depthWrite:!1}));a.position.y=11;let o=new W(new _a(1.1,.05,4,24),td(0xffd16c,.7));o.rotation.x=Math.PI/2,o.position.y=.15;let s=xd(0xffd16c,3.4);s.position.y=1.5,i.add(a,o,s),i.position.set(e,r,t),this.world.scene.add(i),this.waypointBeacon=i,this.saveGame(!1)}fastTravelTo(e){e&&(this.inDungeon?this.ui.toast(`遗迹内部无法快速旅行`,`bad`):(this.ui.closeModal(),this.fadeTo(()=>{this.player.mounted&&this.player.dismount(),this.player.raft&&this.leaveRaft(),this.player.position.set(e.x,0,e.z),this.player.yaw=Math.PI,this.player.cameraYaw=0,this.player.snapToGround(),this.player.cameraInitialized=!1,this.player.snapCamera(),this.player.lockTarget=null,this.setSavePoint(e.id,e.name,e.x,e.z),this.ui.toast(`抵达 ${e.name}`,`gold`),this.audio.pickup(!0),this.saveGame(!0)})))}getQuestInfo(){if(this.dungeonObjective)return{...this.dungeonObjective};if(this.ui?.questOverride)return{...this.ui.questOverride};if(this.activeTrial)return{title:`试炼 · ${this.activeTrial.shrine.name}`,desc:this.ui.trialObjectiveText(this.activeTrial),count:``};let e=Yl(this.state.mainStage||0,0,5),t=Du[e],n=t.desc;e===3&&(n=`解除四座巨型遗迹的区域控制。已解除 ${this.state.stats.ruinsCleared.length} / 4。地图上的橙色菱形是遗迹。`);for(let[e,t]of Object.entries(this.state.quests))if(t===`active`){let t=Eu[e];if(!t)continue;let r=this.getQuestProgress(t);n+=`  ·  委托：${t.title} ${r.current}/${r.count}`;break}return{title:t.title,desc:n,count:e===3?`${this.state.stats.ruinsCleared.length}/4`:``}}syncState(){if(!this.player)return;let e=this.state;e.player.x=this.player.position.x,e.player.z=this.player.position.z,e.player.yaw=this.player.yaw,e.player.health=this.player.health,e.hearts=this.player.health,e.maxHearts=this.player.maxHearts,e.maxStamina=this.player.maxStamina,e.stamina=this.player.stamina,e.timeHours=this.timeHours,e.weather=this.weatherState,e.weatherTimer=this.weatherTimer,e.redMoon=this.redMoon,e.mainStage=this.state.mainStage,e.inDungeon=!1,e.currentRuin=null,e.guardianPowers=this.state.guardianPowers,this.world&&(e.revealedRegions=Array.from(this.world.revealed))}requestSave(){this.saveQueued=!0,this.saveCooldown=Math.min(this.saveCooldown,.5)}updateSave(e){this.saveCooldown-=e,this.saveCooldown<=0&&(this.saveQueued||this.playAutoSave>30)&&(!this.inDungeon&&this.active&&!this.paused?(this.syncState(),Kd(this.state),this.saveQueued=!1,this.saveCooldown=4,this.playAutoSave=0,this.savedGame=this.state):this.saveCooldown=2),this.playAutoSave+=e}saveGame(e=!1){if(!this.player)return!1;if(this.inDungeon)return e&&this.ui.toast(`遗迹内部无法保存 · 从入口离开后再试`,`bad`),!1;this.syncState();let t=Kd(this.state);return e&&this.ui.toast(t?`进度已保存`:`保存失败`,t?`gold`:`bad`),t&&(this.savedGame=this.state),t}upgradeArmor(){let e=this.state.equipped.armor,t=Su[e];if(!t)return!1;let n=this.state.armorLevels?.[e]||0,r=this.state.inventory.ingredients.ore||0;return n>=3?(this.ui.toast(`这套服装已经强化到极限`,`bad`),!1):r<2||this.state.rupees<30?(this.ui.toast(`强化需要 2 块岩铁矿石与 30 卢比`,`bad`),!1):(this.state.inventory.ingredients.ore=r-2,this.state.rupees-=30,this.state.armorLevels||(this.state.armorLevels={}),this.state.armorLevels[e]=n+1,this.player.applyArmor(),this.audio.levelUp(),this.ui.toast(`${t.name} 强化至 +${n+1} · 防御提升`,`gold`),this.requestSave(),!0)}saveSettings(){Yd({...this.settings})}setMuted(e){this.settings.muted=e,this.audio.muted=e,this.audio.master&&this.audio.master.gain.setTargetAtTime(e?0:this.settings.master,this.audio.ctx.currentTime,.03),this.saveSettings()}returnToTitle(){if(this.player&&!this.inDungeon&&this.syncState(),this.inDungeon){this.syncState();let e=this.state.savePoint||{x:0,z:238};this.state.player.x=e.x,this.state.player.z=e.z,this.state.inDungeon=!1,this.state.currentRuin=null}this.state.gameStarted=!0,Kd(this.state),this.saveSettings(),window.location.reload()}updateMusicState(e){this.inDungeon?this.audio.setMusicState(this.dungeon?.bossActive?`boss`:`dungeon`):this.combatTimer>0?this.audio.setMusicState(`combat`):this.audio.setMusicState(`explore`)}updateWorldEntities(e){if(this.inDungeon){this.dungeonBoss?(this.dungeonBoss.update(e),this.currentEnemies=this.dungeonBoss.alive?[this.dungeonBoss]:[]):this.currentEnemies=[];return}let t=this.player;if(!t.cutscene){for(let n of this.world.enemies){let r=n.group.position.distanceTo(t.position);n.group.visible=r<115,r<115&&n.update(e)}for(let n of this.world.animals){let r=n.group.position.distanceTo(t.position);n.group.visible=r<90,r<90&&n.update(e)}}for(let n of this.world.horses){let r=n.group.position.distanceTo(t.position);n.group.visible=r<140,!n.mounted&&r<140&&n.updateIdle(e)}this.currentEnemies=this.world.enemies,this.currentAnimals=this.world.animals,this.player.lockTarget&&!this.player.lockTarget.alive&&(this.player.lockTarget=null)}worldToScreen(e){let t=e.clone().project(this.camera);return{x:(t.x*.5+.5)*window.innerWidth,y:(-t.y*.5+.5)*window.innerHeight,z:t.z}}shakeCamera(e){this.player&&(this.player.cameraShake=Math.max(this.player.cameraShake,e))}_exposeDebug(){let e=new URLSearchParams(window.location.search).get(`debug`)===`1`;window.__EMBERWILD__={get game(){return this},snapshot:()=>({active:this.active,paused:this.paused,modalOpen:this.ui.modalOpen,dialogueOpen:this.ui.dialogueOpen,deathVisible:this.ui.deathVisible,endingVisible:this.ui.endingVisible,inDungeon:this.inDungeon,titleActive:document.querySelector(`#title-screen`)?.classList.contains(`active`)||!1,player:this.player?{x:this.player.position.x,y:this.player.position.y,z:this.player.position.z,health:this.player.health,maxHearts:this.player.maxHearts,stamina:this.player.stamina,mode:this.player.mode,yaw:this.player.yaw,cameraYaw:this.player.cameraYaw,grounded:this.player.grounded}:null,mainStage:this.state.mainStage,quest:this.getQuestInfo(),region:this.getEnvironmentInfo().regionName,time:iu(this.timeHours),weather:this.getEnvironmentInfo().weatherLabel,interact:this.getInteractPrompt(),nearest:this.nearestInteractable?.id||null,enemies:this.currentEnemies.filter(e=>e.alive).length,shrines:this.state.stats.shrinesDone.length,orbs:this.state.stats.spiritOrbs,ruins:this.state.stats.ruinsCleared.length,rupees:this.state.rupees})},e&&(window.__EMBERWILD__.debug={teleport:(e,t)=>{this.player.position.set(e,0,t),this.player.snapToGround(),this.player.cameraInitialized=!1,this.player.snapCamera(),this.updateNearestInteractable()},damage:(e=1,t=`测试伤害`)=>this.player.takeDamage(e,null,t),setTime:e=>{this.timeHours=e},redMoon:()=>this.startRedMoon(),unlockTowers:()=>{for(let e of this.world.towers)this.world.onTowerActivated(e);this.state.revealedRegions=Array.from(this.world.revealed)},giveOrbs:(e=4)=>{this.state.stats.spiritOrbs+=e},completeShrines:(e=4)=>{for(let t=0;t<e&&t<this.world.shrines.length;t++){let e=this.world.shrines[t];e.done||(e.done=!0,this.state.stats.shrinesDone.push(e.id),this.state.stats.spiritOrbs+=1,this.world.updateShrineColor(e))}this.world.rebuildTravelPoints()},teleportToRuin:(e=0)=>{let t=this.world.ruins[e];this.player.position.set(t.gate.x,0,t.gate.z+2),this.player.snapToGround(),this.player.cameraInitialized=!1,this.player.snapCamera()},enterRuin:(e=0)=>this.enterRuin(this.world.ruins[e]),defeatBoss:()=>{this.dungeonBoss&&this.dungeonBoss.takeDamage(9999,{})},skipDungeon:()=>{if(this.dungeon){for(let e of this.dungeon.terminals)e.ready=!0,e.activated=!0;this.dungeon.consoleReady(),this.dungeon.activateConsole()}},setStage:e=>{this.state.mainStage=e},setRuinsCleared:(e=4)=>{for(let t=0;t<e;t++){let e=this.world.ruins[t];e&&!this.state.stats.ruinsCleared.includes(e.id)&&this.state.stats.ruinsCleared.push(e.id)}this.world.onRuinCleared(this.world.ruins[e-1]||this.world.ruins[0])},addWeapon:e=>this.addWeapon(e,!0),addFood:()=>{this.state.inventory.foods.push({id:`debug-meal`,name:`测试料理`,desc:`测试用`,heal:3,effects:[]})}})}};function $d(e){return{"village-meadow":`南风村`,"village-forest":`苔径村`,"village-coast":`潮汐镇`,"village-desert":`沙铃驿`,"village-snow":`霜灯哨站`}[e]||`村落`}window.addEventListener(`DOMContentLoaded`,()=>{try{window.__GAME__=new Qd}catch(e){console.error(e);let t=document.querySelector(`#loading-screen`);t&&(t.classList.add(`active`),t.innerHTML=`<div class="loading-mark"><div class="loading-title">无法启动荒野</div><div class="loading-sub">${String(e?.message||e)}<br>请确认浏览器已启用 WebGL。</div></div>`)}});