/*! © 2026 BlocTop (https://bloctop.com). All rights reserved. Not open source: copying, re-hosting or reusing this code or its assets is not allowed. See LICENSE.txt */
(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var li=[`bloctop.com`,`www.bloctop.com`,`matiaspopa.github.io`];function vu(e){let t=String(e||``).toLowerCase();return li.includes(t)||t===`localhost`||t.endsWith(`.localhost`)||t===`[::1]`||t===`127.0.0.1`?!0:/^(10\.\d+|192\.168|172\.(1[6-9]|2\d|3[01]))\.\d+\.\d+$/.test(t)}function yu(){if(window.top===window.self)return!1;try{return!vu(window.top.location.hostname)}catch{return!0}}var Tu=!1;try{Tu=!vu(location.hostname)||yu()}catch{Tu=!1}var i=Tu,a={url:`https://efwrjgjygtqedtombhxm.supabase.co`,llave:`sb_publishable_PcFw9PL1t6-SBeiaf12DxA_v4GPkPc9`},o=a.url.replace(/\/+$/,``),s=!!(o&&a.llave)&&!i,c=`escalada.jugador`,l=e=>[...crypto.getRandomValues(new Uint8Array(e))].map(e=>e.toString(16).padStart(2,`0`)).join(``),u=null;function d(e=!0){if(u)return u;try{let e=JSON.parse(localStorage.getItem(c));if(e&&/^[0-9a-f-]{36}$/.test(e.id)&&/^[0-9a-f]{32,64}$/.test(e.clave))return u=e}catch{}if(!e)return null;u={id:function(){let e=l(16).split(``);e[12]=`4`,e[16]=`89ab`[parseInt(e[16],16)&3];let t=e.join(``);return`${t.slice(0,8)}-${t.slice(8,12)}-${t.slice(12,16)}-${t.slice(16,20)}-${t.slice(20)}`}(),clave:l(24)};try{localStorage.setItem(c,JSON.stringify(u))}catch{}return u}var f=/[\u00AD\u034F\u061C\u115F\u1160\u17B4\u17B5\u180B-\u180F\u200B-\u200F\u2028-\u202F\u205F-\u206F\u2800\u3164\uFE00-\uFE0F\uFEFF\uFFA0\uFFF9-\uFFFB]/g;function p(e){let t=[...String(e??``).normalize(`NFC`).replace(/[\u0000-\u001f\u007f-\u009f<>&"'`\\]/g,``).replace(f,``).replace(/\s+/g,` `).trim()].slice(0,14).join(``).trim();return t.length>=2&&/[^\s!-/:-@[-`{-~]/.test(t)?t:null}async function m(e,t){let n=new AbortController,r=setTimeout(()=>n.abort(),9e3);try{let r={"content-type":`application/json`,apikey:a.llave};a.llave.startsWith(`eyJ`)&&(r.authorization=`Bearer ${a.llave}`);let i=await fetch(`${o}/rest/v1/rpc/${e}`,{method:`POST`,headers:r,body:JSON.stringify(t),signal:n.signal});if(!i.ok)return{error:`servidor`};let s=await i.json();return s&&typeof s==`object`?s:{error:`servidor`}}catch{return{error:`conexion`}}finally{clearTimeout(r)}}var h=(e,t)=>`escalada.enviado.${e}.${t}`;function g(e,t){try{let n=parseInt(localStorage.getItem(h(e,t)),10);return n>0?n:null}catch{return null}}var _=new Map,v=2e4;async function y(e,t,n,r,i=null,a=null){if(!s)return{error:`apagado`};let o=d(),c={p_id:o.id,p_clave:o.clave,p_nombre:r,p_via:e,p_modo:t,p_ms:Math.round(n),p_pais:i},l=await m(`enviar_tiempo`,a?{...c,p_rep:a}:c);if(a&&l.error===`servidor`&&(l=await m(`enviar_tiempo`,c)),l.ok){try{localStorage.setItem(h(e,t),String(l.ms))}catch{}_.delete(`${e}.${t}`)}return l}var b=0;async function x(e,t){if(!s||!d(!1)||!p(e))return{error:`nada`};let n=0,r=``,i=0;try{for(let e=0;e<localStorage.length&&!i;e++){let t=/^escalada\.enviado\.(\d+)\.([a-z]+)$/.exec(localStorage.key(e)||``);t&&(n=Number(t[1]),r=t[2],i=g(n,r)||0)}}catch{}if(!i)return{error:`nada`};let a=++b,o=await y(n,r,i,p(e),t);return o.error===`espera`&&a===b&&(await new Promise(e=>setTimeout(e,1700)),a===b&&(o=await y(n,r,i,p(e),t))),o.ok&&_.clear(),o}async function S(e,t,{fresco:n=!1}={}){if(!s)return{error:`apagado`};let r=`${e}.${t}`,i=_.get(r);if(!n&&i&&performance.now()-i.t<v)return i.datos;let a=d(!1),o=await m(`ranking`,{p_via:e,p_modo:t,p_yo:a?a.id:null});return!o.error&&Array.isArray(o.top)&&_.set(r,{t:performance.now(),datos:o}),o.error||Array.isArray(o.top)?o:{error:`servidor`}}async function C(e){return s?/^[0-9a-f-]{36}$/.test(String(e))?m(`repeticion`,{p_id:e}):{error:`nada`}:{error:`apagado`}}async function w(){let e=d(!1);if(!s)return{error:`apagado`};if(e){let t=await m(`borrar_jugador`,{p_id:e.id,p_clave:e.clave});if(!t.ok)return t}try{localStorage.removeItem(c);for(let e=localStorage.length-1;e>=0;e--){let t=localStorage.key(e);t&&t.startsWith(`escalada.enviado.`)&&localStorage.removeItem(t)}localStorage.removeItem(`escalada.pais`)}catch{}return u=null,_.clear(),{ok:!0}}var T=!1,E=!1;try{T=!0;for(let e=0;e<localStorage.length;e++)if((localStorage.key(e)||``).startsWith(`escalada.`)){T=!1;break}E=sessionStorage.getItem(`escalada.pantalla`)!==null}catch{T=!1}var D={programa:`https://gc.zgo.at/count.v5.js`,huella:`sha384-atnOLvQb9t+jTSipvd75X2yginT4PjVbqDdlJAmxMm+wYElFmeR6EmLP5bYeoRVQ`,cuenta:`https://matias.goatcounter.com/count`},O=[[`tiktok`,/tiktok\./],[`instagram`,/instagram\./],[`youtube`,/youtube\.|youtu\.be/],[`facebook`,/facebook\.|fb\./],[`x`,/^(x|twitter|t)\.co(m)?$/],[`google`,/google\./],[`reddit`,/reddit\./],[`whatsapp`,/whatsapp\./],[`telegram`,/telegram\.|^t\.me$/],[`discord`,/discord/]];function k(){try{let e=new URLSearchParams(location.search).get(`de`);if(e)return e.trim().toLowerCase().slice(0,24);if(!document.referrer)return``;let t=new URL(document.referrer).hostname.toLowerCase().replace(/^(www|m|l|lm)\./,``);if(!t||t===location.hostname)return``;for(let[e,n]of O)if(n.test(t))return e;return t.slice(0,24)}catch{return``}}var A=1e3,j=1001,M=1002,N=1003,P=1004,ee=1005,te=1006,ne=1007,re=1008,ie=1009,ae=1010,F=1011,oe=1012,se=1013,ce=1014,le=1015,ue=1016,de=1017,fe=1018,pe=1020,me=35902,he=35899,ge=1021,_e=1022,ve=1023,ye=1026,be=1027,xe=1028,Se=1029,Ce=1030,we=1031,Te=1033,Ee=33776,et=33777,tt=33778,nt=33779,rt=35840,it=35841,at=35842,ot=35843,st=36196,ct=37492,lt=37496,I=37488,ut=37489,dt=37490,ft=37491,L=37808,pt=37809,mt=37810,ht=37811,gt=37812,_t=37813,vt=37814,yt=37815,bt=37816,xt=37817,St=37818,Ct=37819,wt=37820,Tt=37821,Et=36492,en=36494,tn=36495,nn=36283,rn=36284,an=36285,on=36286,sn=2300,cn=2301,ln=2302,un=2303,dn=2400,fn=2401,pn=2402,mn=3200,hn=`srgb`,gn=`srgb-linear`,_n=`linear`,vn=`srgb`,yn=7680,bn=35044,xn=2e3;function Sn(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var Cn={};function wn(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Tn(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function R(...e){e=Tn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function z(...e){e=Tn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function En(...e){let t=e.join(` `);t in Cn||(Cn[t]=!0,R(...e))}var er={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},tr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},nr=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),rr=1234567,ir=Math.PI/180,ar=180/Math.PI;function or(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(nr[e&255]+nr[e>>8&255]+nr[e>>16&255]+nr[e>>24&255]+`-`+nr[t&255]+nr[t>>8&255]+`-`+nr[t>>16&15|64]+nr[t>>24&255]+`-`+nr[n&63|128]+nr[n>>8&255]+`-`+nr[n>>16&255]+nr[n>>24&255]+nr[r&255]+nr[r>>8&255]+nr[r>>16&255]+nr[r>>24&255]).toLowerCase()}function sr(e,t,n){return Math.max(t,Math.min(n,e))}function cr(e,t){return(e%t+t)%t}function lr(e,t,n){return(1-n)*e+n*t}function ur(e){return 2**Math.floor(Math.log2(e))}function dr(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function fr(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=dr(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function pr(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=dr(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var mr={DEG2RAD:ir,RAD2DEG:ar,generateUUID:or,clamp:sr,euclideanModulo:cr,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:lr,damp:function(e,t,n,r){return lr(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(cr(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(rr=e);let t=rr+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*ir},radToDeg:function(e){return e*ar},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:ur,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:R(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:pr,denormalize:fr},B=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=sr(this.x,e.x,t.x),this.y=sr(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=sr(this.x,e,t),this.y=sr(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(sr(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(sr(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},hr=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:R(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(sr(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_r.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_r.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=sr(this.x,e.x,t.x),this.y=sr(this.y,e.y,t.y),this.z=sr(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=sr(this.x,e,t),this.y=sr(this.y,e,t),this.z=sr(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(sr(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return gr.copy(this).projectOnVector(e),this.sub(gr)}reflect(e){return this.sub(gr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(sr(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gr=new V,_r=new hr,H=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return En(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(vr.makeScale(e,t)),this}rotate(e){return En(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(vr.makeRotation(-e)),this}translate(e,t){return En(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(vr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},vr=new H,yr=new H().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),br=new H().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),xr=function(){let e={enabled:!0,workingColorSpace:gn,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Sr(e.r),e.g=Sr(e.g),e.b=Sr(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Cr(e.r),e.g=Cr(e.g),e.b=Cr(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?_n:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[gn]:{primaries:t,whitePoint:r,transfer:_n,toXYZ:yr,fromXYZ:br,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:t,whitePoint:r,transfer:vn,toXYZ:yr,fromXYZ:br,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}}),e}();function Sr(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Cr(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var wr,Tr=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{wr===void 0&&(wr=Sn(`canvas`)),wr.width=e.width,wr.height=e.height;let t=wr.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=wr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Sn(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Sr(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Sr(t[e]/255)*255):t[e]=Sr(t[e]);return{data:t,width:e.width,height:e.height}}return R(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Er=0,ei=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Er++}),this.uuid=or(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(ti(r[t].image)):e.push(ti(r[t]))}else e=ti(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function ti(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Tr.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(R(`Texture: Unable to serialize Texture.`),{})}var ni=0,ri=new V,ii=class e extends tr{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=j,i=j,a=te,o=re,s=ve,c=ie,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ni++}),this.uuid=or(),this.name=``,this.source=new ei(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new B(0,0),this.repeat=new B(1,1),this.center=new B(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new H,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ri).x}get height(){return this.source.getSize(ri).y}get depth(){return this.source.getSize(ri).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){R(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case A:e.x-=Math.floor(e.x);break;case j:e.x=e.x<0?0:1;break;case M:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case A:e.y-=Math.floor(e.y);break;case j:e.y=e.y<0?0:1;break;case M:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ii.DEFAULT_IMAGE=null,ii.DEFAULT_MAPPING=300,ii.DEFAULT_ANISOTROPY=1;var ai=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=sr(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=sr(this.x,e.x,t.x),this.y=sr(this.y,e.y,t.y),this.z=sr(this.z,e.z,t.z),this.w=sr(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=sr(this.x,e,t),this.y=sr(this.y,e,t),this.z=sr(this.z,e,t),this.w=sr(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(sr(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},oi=class extends tr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:te,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ai(0,0,e,t),this.scissorTest=!1,this.viewport=new ai(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new ii({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:te,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new ei(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},si=class extends oi{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ci=class extends ii{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=N,this.minFilter=N,this.wrapR=j,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends ii{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=N,this.minFilter=N,this.wrapR=j,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ui=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/di.setFromMatrixColumn(e,0).length(),i=1/di.setFromMatrixColumn(e,1).length(),a=1/di.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(pi,e,mi)}lookAt(e,t,n){let r=this.elements;return _i.subVectors(e,t),_i.lengthSq()===0&&(_i.z=1),_i.normalize(),hi.crossVectors(n,_i),hi.lengthSq()===0&&(Math.abs(n.z)===1?_i.x+=1e-4:_i.z+=1e-4,_i.normalize(),hi.crossVectors(n,_i)),hi.normalize(),gi.crossVectors(_i,hi),r[0]=hi.x,r[4]=gi.x,r[8]=_i.x,r[1]=hi.y,r[5]=gi.y,r[9]=_i.y,r[2]=hi.z,r[6]=gi.z,r[10]=_i.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],ee=r[11],te=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*ee,i[12]=a*w+o*O+s*M+c*te,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*ee,i[13]=l*w+u*O+d*M+f*te,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*ee,i[14]=p*w+m*O+h*M+g*te,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*ee,i[15]=_*w+v*O+y*M+b*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=di.set(r[0],r[1],r[2]).length(),o=di.set(r[4],r[5],r[6]).length(),s=di.set(r[8],r[9],r[10]).length();i<0&&(a=-a),fi.copy(this);let c=1/a,l=1/o,u=1/s;return fi.elements[0]*=c,fi.elements[1]*=c,fi.elements[2]*=c,fi.elements[4]*=l,fi.elements[5]*=l,fi.elements[6]*=l,fi.elements[8]*=u,fi.elements[9]*=u,fi.elements[10]*=u,t.setFromRotationMatrix(fi),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=xn,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=xn,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},di=new V,fi=new ui,pi=new V(0,0,0),mi=new V(1,1,1),hi=new V,gi=new V,_i=new V,vi=new ui,yi=new hr,bi=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(sr(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-sr(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(sr(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-sr(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(sr(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-sr(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:R(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return vi.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vi,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return yi.setFromEuler(this),this.setFromQuaternion(yi,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bi.DEFAULT_ORDER=`XYZ`;var xi=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Si=0,Ci=new V,wi=new hr,Ti=new ui,Ei=new V,ea=new V,ta=new V,na=new hr,ra=new V(1,0,0),ia=new V(0,1,0),aa=new V(0,0,1),oa={type:`added`},sa={type:`removed`},ca={type:`childadded`,child:null},la={type:`childremoved`,child:null},ua=!0,da=!0,fa=class e extends tr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Si++}),this.uuid=or(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new V,n=new bi,r=new hr,i=new V(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ui},normalMatrix:{value:new H}}),this.matrix=new ui,this.matrixWorld=new ui,this.matrixAutoUpdate=ua,this.matrixWorldAutoUpdate=da,this.matrixWorldNeedsUpdate=!1,this.layers=new xi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return wi.setFromAxisAngle(e,t),this.quaternion.multiply(wi),this}rotateOnWorldAxis(e,t){return wi.setFromAxisAngle(e,t),this.quaternion.premultiply(wi),this}rotateX(e){return this.rotateOnAxis(ra,e)}rotateY(e){return this.rotateOnAxis(ia,e)}rotateZ(e){return this.rotateOnAxis(aa,e)}translateOnAxis(e,t){return Ci.copy(e).applyQuaternion(this.quaternion),this.position.add(Ci.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ra,e)}translateY(e){return this.translateOnAxis(ia,e)}translateZ(e){return this.translateOnAxis(aa,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ti.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ei.copy(e):Ei.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ea.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ti.lookAt(ea,Ei,this.up):Ti.lookAt(Ei,ea,this.up),this.quaternion.setFromRotationMatrix(Ti),r&&(Ti.extractRotation(r.matrixWorld),wi.setFromRotationMatrix(Ti),this.quaternion.premultiply(wi.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?z(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(oa),ca.child=e,this.dispatchEvent(ca),ca.child=null):z(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(sa),la.child=e,this.dispatchEvent(la),la.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ti),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(oa),ca.child=e,this.dispatchEvent(ca),ca.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ea,e,ta),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ea,na,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return En(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ua}static set DEFAULT_MATRIX_AUTO_UPDATE(e){En(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ua=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return En(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),da}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){En(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),da=e}};fa.DEFAULT_UP=new V(0,1,0);var pa=class extends fa{constructor(){super(),this.isGroup=!0,this.type=`Group`}},ma={type:`move`},ha=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pa,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pa,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pa,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ma)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new pa;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ga={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},_a={h:0,s:0,l:0},va={h:0,s:0,l:0};function ya(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var U=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=hn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xr.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=xr.workingColorSpace){return this.r=e,this.g=t,this.b=n,xr.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=xr.workingColorSpace){if(e=cr(e,1),t=sr(t,0,1),n=sr(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=ya(i,r,e+1/3),this.g=ya(i,r,e),this.b=ya(i,r,e-1/3)}return xr.colorSpaceToWorking(this,r),this}setStyle(e,t=hn){function n(t){t!==void 0&&parseFloat(t)<1&&R(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:R(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);R(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=hn){let n=ga[e.toLowerCase()];return n===void 0?R(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Sr(e.r),this.g=Sr(e.g),this.b=Sr(e.b),this}copyLinearToSRGB(e){return this.r=Cr(e.r),this.g=Cr(e.g),this.b=Cr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=hn){return xr.workingToColorSpace(ba.copy(this),e),Math.round(sr(ba.r*255,0,255))*65536+Math.round(sr(ba.g*255,0,255))*256+Math.round(sr(ba.b*255,0,255))}getHexString(e=hn){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xr.workingColorSpace){xr.workingToColorSpace(ba.copy(this),t);let n=ba.r,r=ba.g,i=ba.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=xr.workingColorSpace){return xr.workingToColorSpace(ba.copy(this),t),e.r=ba.r,e.g=ba.g,e.b=ba.b,e}getStyle(e=hn){xr.workingToColorSpace(ba.copy(this),e);let t=ba.r,n=ba.g,r=ba.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(_a),this.setHSL(_a.h+e,_a.s+t,_a.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(_a),e.getHSL(va),_a.s===0&&(_a.h=va.h),va.s===0&&(va.h=_a.h);let n=lr(_a.h,va.h,t),r=lr(_a.s,va.s,t),i=lr(_a.l,va.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ba=new U;U.NAMES=ga;var xa=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new U(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Sa=class extends fa{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bi,this.environmentIntensity=1,this.environmentRotation=new bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ca=new V,wa=new V,Ta=new V,Ea=new V,eo=new V,to=new V,no=new V,ro=new V,io=new V,ao=new V,oo=new ai,so=new ai,co=new ai,lo=class e{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Ca.subVectors(e,t),r.cross(Ca);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Ca.subVectors(r,t),wa.subVectors(n,t),Ta.subVectors(e,t);let a=Ca.dot(Ca),o=Ca.dot(wa),s=Ca.dot(Ta),c=wa.dot(wa),l=wa.dot(Ta),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ea)!==null&&Ea.x>=0&&Ea.y>=0&&Ea.x+Ea.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Ea)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Ea.x),s.addScaledVector(a,Ea.y),s.addScaledVector(o,Ea.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return oo.setScalar(0),so.setScalar(0),co.setScalar(0),oo.fromBufferAttribute(e,t),so.fromBufferAttribute(e,n),co.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(oo,i.x),a.addScaledVector(so,i.y),a.addScaledVector(co,i.z),a}static isFrontFacing(e,t,n,r){return Ca.subVectors(n,t),wa.subVectors(e,t),Ca.cross(wa).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ca.subVectors(this.c,this.b),wa.subVectors(this.a,this.b),Ca.cross(wa).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;eo.subVectors(r,n),to.subVectors(i,n),ro.subVectors(e,n);let s=eo.dot(ro),c=to.dot(ro);if(s<=0&&c<=0)return t.copy(n);io.subVectors(e,r);let l=eo.dot(io),u=to.dot(io);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(eo,a);ao.subVectors(e,i);let f=eo.dot(ao),p=to.dot(ao);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(to,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return no.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(no,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(eo,a).addScaledVector(to,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},uo=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(po.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(po.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=po.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,po):po.fromBufferAttribute(r,t),po.applyMatrix4(e.matrixWorld),this.expandByPoint(po);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),mo.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),mo.copy(e.boundingBox)),mo.applyMatrix4(e.matrixWorld),this.union(mo)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,po),po.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(xo),So.subVectors(this.max,xo),ho.subVectors(e.a,xo),go.subVectors(e.b,xo),_o.subVectors(e.c,xo),!Eo(To,ho,go,_o,So)))return!1;vo.subVectors(go,ho),yo.subVectors(_o,go),bo.subVectors(ho,_o);let t=[0,-vo.z,vo.y,0,-yo.z,yo.y,0,-bo.z,bo.y,vo.z,0,-vo.x,yo.z,0,-yo.x,bo.z,0,-bo.x,-vo.y,vo.x,0,-yo.y,yo.x,0,-bo.y,bo.x,0];return Eo(t,ho,go,_o,So)?(Co.crossVectors(vo,yo),t=[Co.x,Co.y,Co.z],Eo(t,ho,go,_o,So)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,po).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(po).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(fo[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fo[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fo[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fo[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fo[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fo[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fo[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fo[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fo)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},fo=[new V,new V,new V,new V,new V,new V,new V,new V],po=new V,mo=new uo,ho=new V,go=new V,_o=new V,vo=new V,yo=new V,bo=new V,xo=new V,So=new V,Co=new V,wo=new V,To=[1,0,0,0,1,0,0,0,1];function Eo(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){wo.fromArray(e,a);let o=i.x*Math.abs(wo.x)+i.y*Math.abs(wo.y)+i.z*Math.abs(wo.z),s=t.dot(wo),c=n.dot(wo),l=r.dot(wo);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var es=new V,ts=new B,ns=0,rs=class extends tr{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ns++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=bn,this.updateRanges=[],this.gpuType=le,this.version=0,this._normalizationScale=e===void 0?void 0:dr(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ts.fromBufferAttribute(this,t),ts.applyMatrix3(e),this.setXY(t,ts.x,ts.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)es.fromBufferAttribute(this,t),es.applyMatrix3(e),this.setXYZ(t,es.x,es.y,es.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)es.fromBufferAttribute(this,t),es.applyMatrix4(e),this.setXYZ(t,es.x,es.y,es.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)es.fromBufferAttribute(this,t),es.applyNormalMatrix(e),this.setXYZ(t,es.x,es.y,es.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)es.fromBufferAttribute(this,t),es.transformDirection(e),this.setXYZ(t,es.x,es.y,es.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?fr(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?pr(e,this.array):Math.round(e*t)}},is=class extends rs{constructor(e,t,n){super(new Uint16Array(e),t,n)}},as=class extends rs{constructor(e,t,n){super(new Uint32Array(e),t,n)}},os=class extends rs{constructor(e,t,n){super(new Float32Array(e),t,n)}},ss=new uo,cs=new V,ls=new V,us=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?ss.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;cs.subVectors(e,this.center);let t=cs.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(cs,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ls.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(cs.copy(e.center).add(ls)),this.expandByPoint(cs.copy(e.center).sub(ls)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ds=0,fs=new ui,ps=new fa,ms=new V,hs=new uo,gs=new uo,_s=new V,vs=new V,ys=new V,bs=class e extends tr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ds++}),this.uuid=or(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?as:is)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new H().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return fs.makeRotationFromQuaternion(e),this.applyMatrix4(fs),this}rotateX(e){return fs.makeRotationX(e),this.applyMatrix4(fs),this}rotateY(e){return fs.makeRotationY(e),this.applyMatrix4(fs),this}rotateZ(e){return fs.makeRotationZ(e),this.applyMatrix4(fs),this}translate(e,t,n){return fs.makeTranslation(e,t,n),this.applyMatrix4(fs),this}scale(e,t,n){return fs.makeScale(e,t,n),this.applyMatrix4(fs),this}lookAt(e){return ps.lookAt(e),ps.updateMatrix(),this.applyMatrix4(ps.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ms).negate(),this.translate(ms.x,ms.y,ms.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new os(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&R(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new uo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];hs.setFromBufferAttribute(n),this.morphTargetsRelative?(vs.addVectors(this.boundingBox.min,hs.min),ys.addVectors(this.boundingBox.max,hs.max),this.boundingBox.expandByPoint(vs),this.boundingBox.expandByPoint(ys)):(this.boundingBox.expandByPoint(hs.min),this.boundingBox.expandByPoint(hs.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&z(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new us);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new V,1/0);else if(e){let n=this.boundingSphere.center;if(hs.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];gs.setFromBufferAttribute(n),this.morphTargetsRelative?(vs.addVectors(hs.min,gs.min),ys.addVectors(hs.max,gs.max),hs.expandByPoint(vs),hs.expandByPoint(ys)):(hs.expandByPoint(gs.min),hs.expandByPoint(gs.max))}hs.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)_s.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(_s));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)_s.fromBufferAttribute(a,t),o&&(ms.fromBufferAttribute(e,t),_s.add(ms)),r=Math.max(r,n.distanceToSquared(_s))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&z(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){z(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new rs(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new V,s[e]=new V;let l=new V,u=new V,d=new V,f=new B,p=new B,m=new B,h=new V,g=new V;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new V,b=new V,x=new V,S=new V;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new rs(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new V,i=new V,a=new V,o=new V,s=new V,c=new V,l=new V,u=new V;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)_s.fromBufferAttribute(e,t),_s.normalize(),e.setXYZ(t,_s.x,_s.y,_s.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new rs(a,r,i)}if(this.index===null)return R(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},xs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=bn,this.updateRanges=[],this.version=0,this.uuid=or()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Ss(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Ss(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Ss(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=or()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var Cs=new V,ws=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:dr(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Cs.fromBufferAttribute(this,t),Cs.applyMatrix4(e),this.setXYZ(t,Cs.x,Cs.y,Cs.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Cs.fromBufferAttribute(this,t),Cs.applyNormalMatrix(e),this.setXYZ(t,Cs.x,Cs.y,Cs.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Cs.fromBufferAttribute(this,t),Cs.transformDirection(e),this.setXYZ(t,Cs.x,Cs.y,Cs.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){wn(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new rs(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){wn(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?fr(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?pr(e,this.data.array):Math.round(e*t)}},Ts=new V,Es=new V,ec=new H,tc=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Ts.subVectors(n,t).cross(Es.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Ts),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ec.getNormalMatrix(e),r=this.coplanarPoint(Ts).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},nc=0,rc=class extends tr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:nc++}),this.uuid=or(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new U(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yn,this.stencilZFail=yn,this.stencilZPass=yn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){R(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new U().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new tc().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new B().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new B().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ic=class extends rc{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new U(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ac,oc=new V,sc=new V,cc=new V,lc=new B,uc=new B,dc=new ui,fc=new V,pc=new V,mc=new V,hc=new B,gc=new B,_c=new B,vc=class extends fa{constructor(e=new ic){if(super(),this.isSprite=!0,this.type=`Sprite`,ac===void 0){ac=new bs;let e=new xs(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);ac.setIndex([0,1,2,0,2,3]),ac.setAttribute(`position`,new ws(e,3,0,!1)),ac.setAttribute(`uv`,new ws(e,2,3,!1))}this.geometry=ac,this.material=e,this.center=new B(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&z(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),sc.setFromMatrixScale(this.matrixWorld),dc.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),cc.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&sc.multiplyScalar(-cc.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;yc(fc.set(-.5,-.5,0),cc,a,sc,r,i),yc(pc.set(.5,-.5,0),cc,a,sc,r,i),yc(mc.set(.5,.5,0),cc,a,sc,r,i),hc.set(0,0),gc.set(1,0),_c.set(1,1);let o=e.ray.intersectTriangle(fc,pc,mc,!1,oc);if(o===null&&(yc(pc.set(-.5,.5,0),cc,a,sc,r,i),gc.set(0,1),(o=e.ray.intersectTriangle(fc,mc,pc,!1,oc))===null))return;let s=e.ray.origin.distanceTo(oc);s<e.near||s>e.far||t.push({distance:s,point:oc.clone(),uv:lo.getInterpolation(oc,fc,pc,mc,hc,gc,_c,new B),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function yc(e,t,n,r,i,a){lc.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?uc.copy(lc):(uc.x=a*lc.x-i*lc.y,uc.y=i*lc.x+a*lc.y),e.copy(t),e.x+=uc.x,e.y+=uc.y,e.applyMatrix4(dc)}var bc=new V,xc=new V,Sc=new V,Cc=new V,wc=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bc)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=bc.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bc.copy(this.origin).addScaledVector(this.direction,t),bc.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){xc.copy(e).add(t).multiplyScalar(.5),Sc.copy(t).sub(e).normalize(),Cc.copy(this.origin).sub(xc);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Sc),o=Cc.dot(this.direction),s=-Cc.dot(Sc),c=Cc.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(xc).addScaledVector(Sc,d),f}intersectSphere(e,t){if(e.radius<0)return null;bc.subVectors(e.center,this.origin);let n=bc.dot(this.direction),r=bc.dot(bc)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,bc)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,ee=C/w,te=1/w,ne=T-P*D,re=E-ee*D,ie=O-P*A,ae=k-ee*A,F=j-P*N,oe=M-ee*N,se=F*ae-oe*ie,ce=ne*oe-re*F,le=ie*re-ae*ne;if(r){if(se<0||ce<0||le<0)return null}else if((se<0||ce<0||le<0)&&(se>0||ce>0||le>0))return null;let ue=se+ce+le;if(ue===0)return null;let de=te*(se*D+ce*A+le*N);return(ue>0?de<0:de>0)?null:this.at(de/ue,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Tc=class extends rc{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new U(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ec=new ui,el=new wc,tl=new us,nl=new V,rl=new V,il=new V,al=new V,ol=new V,sl=new V,cl=new V,ll=new B,ul=new B,dl=new B,fl=new ai,pl=new ai,ml=new V,hl=new V,W=class extends fa{constructor(e=new bs,t=new Tc){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){pl.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(fl.fromBufferAttribute(a[e],t),o?pl.addScaledVector(fl,r):pl.addScaledVector(fl.sub(n),r))}n.add(pl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),tl.copy(n.boundingSphere),tl.applyMatrix4(i),el.copy(e.ray).recast(e.near),tl.containsPoint(el.origin)===!1&&(el.intersectSphere(tl,nl)===null||el.origin.distanceToSquared(nl)>(e.far-e.near)**2)||(Ec.copy(i).invert(),el.copy(e.ray).applyMatrix4(Ec),(n.boundingBox===null||el.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,el)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=gl(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=gl(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=gl(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=gl(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function gl(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,rl),e.getVertexAttribute(`position`,c,il),e.getVertexAttribute(`position`,l,al);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;hl.copy(s),hl.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(hl);return c<n.near||c>n.far?null:{distance:c,point:hl.clone(),object:e}}(e,t,n,r,rl,il,al,ml);if(u){let t=new V;lo.getBarycoord(ml,rl,il,al,t),i&&(e.getVertexAttribute(`uv`,s,ll),e.getVertexAttribute(`uv`,c,ul),e.getVertexAttribute(`uv`,l,dl),u.uv=new B().addScaledVector(ll,t.x).addScaledVector(ul,t.y).addScaledVector(dl,t.z)),a&&(e.getVertexAttribute(`uv1`,s,ll),e.getVertexAttribute(`uv1`,c,ul),e.getVertexAttribute(`uv1`,l,dl),u.uv1=new B().addScaledVector(ll,t.x).addScaledVector(ul,t.y).addScaledVector(dl,t.z)),o&&(e.getVertexAttribute(`normal`,s,ol),e.getVertexAttribute(`normal`,c,sl),e.getVertexAttribute(`normal`,l,cl),u.normal=new V().addScaledVector(ol,t.x).addScaledVector(sl,t.y).addScaledVector(cl,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new V,materialIndex:0};lo.getNormal(rl,il,al,n.normal),u.face=n,u.barycoord=t}return u}var _l=class extends ii{constructor(e=null,t=1,n=1,r,i,a,o,s,c=N,l=N,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},vl=class extends rs{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},yl=new ui,bl=new ui,xl=[],Sl=new uo,Cl=new ui,wl=new W,Tl=new us,El=class extends W{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new vl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Cl)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new uo),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,yl),Sl.copy(e.boundingBox).applyMatrix4(yl),this.boundingBox.union(Sl)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new us),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,yl),Tl.copy(e.boundingSphere).applyMatrix4(yl),this.boundingSphere.union(Tl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(wl.geometry=this.geometry,wl.material=this.material,wl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Tl.copy(this.boundingSphere),Tl.applyMatrix4(n),e.ray.intersectsSphere(Tl)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,yl),bl.multiplyMatrices(n,yl),wl.matrixWorld=bl,wl.raycast(e,xl);for(let e=0,n=xl.length;e<n;e++){let n=xl[e];n.instanceId=i,n.object=this,t.push(n)}xl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new vl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new _l(new Float32Array(r*this.count),r,this.count,xe,le));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},eu=new us,tu=new B(.5,.5),nu=new V,ru=class{constructor(e=new tc,t=new tc,n=new tc,r=new tc,i=new tc,a=new tc){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=xn,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),eu.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),eu.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(eu)}intersectsSprite(e){return eu.center.set(0,0,0),eu.radius=.7071067811865476+tu.distanceTo(e.center),eu.applyMatrix4(e.matrixWorld),this.intersectsSphere(eu)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(nu.x=r.normal.x>0?e.max.x:e.min.x,nu.y=r.normal.y>0?e.max.y:e.min.y,nu.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(nu)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},iu=new ui,au=class e{constructor(){this.coordinateSystem=xn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];iu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new ru),n[e].setFromProjectionMatrix(iu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ru),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},ou=class extends ii{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},su=class extends ii{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},cu=class extends ii{constructor(e,t,n=ce,r,i,a,o=N,s=N,c,l=ye,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ei(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},lu=class extends cu{constructor(e,t=ce,n=301,r,i,a=N,o=N,s,c=ye){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},uu=class extends ii{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},du=class e extends bs{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new os(c,3)),this.setAttribute(`normal`,new os(l,3)),this.setAttribute(`uv`,new os(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new V;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},fu=class e extends bs{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new V,_=new V,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new os(u,3)),this.setAttribute(`normal`,new os(d,3)),this.setAttribute(`uv`,new os(f,2));function _(n){let i=p,a=new B,m=new V,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},pu=class e extends fu{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},mu=class e extends bs{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new V,r=new V,i=new V;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new V;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new V;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new V,t=new V,n=new V,r=new V,o=new B,s=new B,c=new B;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new os(i,3)),this.setAttribute(`normal`,new os(i.slice(),3)),this.setAttribute(`uv`,new os(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},hu=class e extends mu{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},gu=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){R(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new B:new V);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new V,r=[],i=[],a=[],o=new V,s=new ui;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new V)}i[0]=new V,a[0]=new V;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(sr(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(sr(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},_u=class extends gu{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new B){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},t=class extends _u{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function n(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var bu=new V,xu=new V,Su=new n,Cu=new n,wu=new n,r=class extends gu{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new V){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(xu.subVectors(n[0],n[1]).add(n[0]),s=xu);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(bu.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=bu),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),Su.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),Cu.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),wu.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(Su.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),Cu.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),wu.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(Su.calc(o),Cu.calc(o),wu.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new V().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Eu(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function ed(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function td(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var nd=class extends gu{constructor(e=new B,t=new B,n=new B,r=new B){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new B){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(td(e,n.x,r.x,i.x,a.x),td(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},rd=class extends gu{constructor(e=new V,t=new V,n=new V,r=new V){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new V){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(td(e,n.x,r.x,i.x,a.x),td(e,n.y,r.y,i.y,a.y),td(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},id=class extends gu{constructor(e=new B,t=new B){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new B){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ad=class extends gu{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new V){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},od=class extends gu{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=this.v0,r=this.v1,i=this.v2;return t.set(ed(e,n.x,r.x,i.x),ed(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sd=class extends gu{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=this.v0,r=this.v1,i=this.v2;return t.set(ed(e,n.x,r.x,i.x),ed(e,n.y,r.y,i.y),ed(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cd=class extends gu{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new B){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(Eu(a,o.x,s.x,c.x,l.x),Eu(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new B().fromArray(n))}return this}},ld=Object.freeze({__proto__:null,ArcCurve:t,CatmullRomCurve3:r,CubicBezierCurve:nd,CubicBezierCurve3:rd,EllipseCurve:_u,LineCurve:id,LineCurve3:ad,QuadraticBezierCurve:od,QuadraticBezierCurve3:sd,SplineCurve:cd}),ud=class extends gu{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new ld[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new ld[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},dd=class extends ud{constructor(e){super(),this.type=`Path`,this.currentPoint=new B,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new id(this.currentPoint.clone(),new B(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new od(this.currentPoint.clone(),new B(e,t),new B(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new nd(this.currentPoint.clone(),new B(e,t),new B(n,r),new B(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new cd([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new _u(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},fd=class extends dd{constructor(e){super(e),this.uuid=or(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new dd().fromJSON(n))}return this}};function pd(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=md(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=md(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(Td(o))}i.sort(xd);for(let e=0;e<i.length;e++)n=Sd(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return gd(a,o,n,s,c,l,0),o}function md(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=uf(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=uf(i/r|0,e[i],e[i+1],a);return a&&rf(a,a.next)&&(df(a),a=a.next),a}function hd(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(rf(n,n.next)||nf(n.prev,n,n.next)===0)){if(df(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function gd(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=wd(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?vd(e,r,i,a):_d(e))t.push(c.i,e.i,l.i),df(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=yd(hd(e),t),gd(e,t,n,r,i,a,2)):o===2&&bd(e,t,n,r,i,a):gd(hd(e),t,n,r,i,a,1);break}}}function _d(e){let t=e.prev,n=e.next;if(nf(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&ef(r,o,i,s,a,c,p.x,p.y)&&nf(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function vd(e,t,n,r){let i=e.prev,a=e.next;if(nf(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=wd(f,p,t,n,r),_=wd(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&ef(o,l,s,u,c,d,v.x,v.y)&&nf(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&ef(o,l,s,u,c,d,y.x,y.y)&&nf(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&ef(o,l,s,u,c,d,v.x,v.y)&&nf(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&ef(o,l,s,u,c,d,y.x,y.y)&&nf(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function yd(e,t){let n=e;do{let r=n.prev,i=n.next.next;!rf(r,i)&&af(r,n,n.next,i)&&cf(r,i)&&cf(i,r)&&(t.push(r.i,n.i,i.i),df(n),df(n.next),n=e=i),n=n.next}while(n!==e);return hd(n)}function bd(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&tf(o,e)){let s=lf(o,e);o=hd(o,o.next),s=hd(s,s.next),gd(o,t,n,r,i,a,0),gd(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function xd(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function Sd(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(rf(e,n))return n;do{if(rf(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&Ed(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);cf(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&Cd(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=lf(n,e);return hd(r,r.next),hd(n,n.next)}function Cd(e,t){return nf(e.prev,e,t.prev)<0&&nf(t.next,e,e.next)<0}function wd(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function Td(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Ed(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function ef(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&Ed(e,t,n,r,i,a,o,s)}function tf(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&af(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(cf(e,t)&&cf(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(nf(e.prev,e,t.prev)||nf(e,t.prev,t))||rf(e,t)&&nf(e.prev,e,e.next)>0&&nf(t.prev,t,t.next)>0)}function nf(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function rf(e,t){return e.x===t.x&&e.y===t.y}function af(e,t,n,r){let i=sf(nf(e,t,n)),a=sf(nf(e,t,r)),o=sf(nf(n,r,e)),s=sf(nf(n,r,t));return!!(i!==a&&o!==s||i===0&&of(e,n,t)||a===0&&of(e,r,t)||o===0&&of(n,e,r)||s===0&&of(n,t,r))}function of(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function sf(e){return e>0?1:e<0?-1:0}function cf(e,t){return nf(e.prev,e,e.next)<0?nf(e,t,e.next)>=0&&nf(e,e.prev,t)>=0:nf(e,t,e.prev)<0||nf(e,e.next,t)<0}function lf(e,t){let n=ff(e.i,e.x,e.y),r=ff(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function uf(e,t,n,r){let i=ff(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function df(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function ff(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var pf=class{static triangulate(e,t,n=2){return pd(e,t,n)}},mf=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];hf(e),gf(n,e);let a=e.length;t.forEach(hf);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,gf(n,t[e]);let o=pf.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function hf(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function gf(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var _f=class e extends bs{constructor(e=new fd([new B(.5,.5),new B(-.5,.5),new B(-.5,-.5),new B(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new os(r,3)),this.setAttribute(`uv`,new os(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?vf:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new V,b=new V,x=new V}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;mf.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];mf.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||z(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new B(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new B(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let M=[],N,P=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];N=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),N[e]=A(t[e],t[r],t[i]);M.push(N),P=P.concat(N)}let ee;if(p===0)ee=mf.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);ie(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];N=M[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],N[e],a);ie(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}ee=mf.triangulateShape(e,t)}let te=ee.length,ne=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],P[e],ne):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),ie(x.x,x.y,x.z)):ie(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],P[t],ne):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),ie(x.x,x.y,x.z)):ie(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);ie(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],N[e],r);_?ie(i.x,i.y+g[s-1].y,g[s-1].x+n):ie(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<te;e++){let n=ee[e];ae(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<te;e++){let n=ee[e];ae(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<te;e++){let t=ee[e];ae(t[2],t[1],t[0])}for(let e=0;e<te;e++){let t=ee[e];ae(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;re(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];re(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function re(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);F(t+r+n,t+i+n,t+i+a,t+r+a)}}}function ie(e,t,n){a.push(e),a.push(t),a.push(n)}function ae(e,t,i){oe(e),oe(t),oe(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);se(o[0]),se(o[1]),se(o[2])}function F(e,t,i,a){oe(e),oe(t),oe(a),oe(t),oe(i),oe(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);se(s[0]),se(s[1]),se(s[3]),se(s[1]),se(s[2]),se(s[3])}function oe(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function se(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new ld[i.type]().fromJSON(i)),new e(r,t.options)}},vf={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new B(a,o),new B(s,c),new B(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new B(o,1-c),new B(l,1-d),new B(f,1-m),new B(h,1-_)]:[new B(s,1-c),new B(u,1-d),new B(p,1-m),new B(g,1-_)]}},yf=class e extends mu{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},bf=class e extends mu{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},xf=class e extends bs{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new os(p,3)),this.setAttribute(`normal`,new os(m,3)),this.setAttribute(`uv`,new os(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Sf=class e extends bs{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new V,p=new B;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r+n+1,a=r+n+2,s=r+1;o.push(r,i,s),o.push(i,a,s)}}this.setIndex(o),this.setAttribute(`position`,new os(s,3)),this.setAttribute(`normal`,new os(c,3)),this.setAttribute(`uv`,new os(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Cf=class e extends bs{constructor(e=new fd([new B(0,.5),new B(-.5,-.5),new B(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new os(r,3)),this.setAttribute(`normal`,new os(i,3)),this.setAttribute(`uv`,new os(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;mf.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];mf.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=mf.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}},wf=class e extends bs{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new V,d=new V,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new os(p,3)),this.setAttribute(`normal`,new os(m,3)),this.setAttribute(`uv`,new os(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Tf=class e extends bs{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new V,f=new V,p=new V;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new os(c,3)),this.setAttribute(`normal`,new os(l,3)),this.setAttribute(`uv`,new os(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},Ef=class e extends bs{constructor(e=1,t=.4,n=64,r=8,i=2,a=3){super(),this.type=`TorusKnotGeometry`,this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:r,p:i,q:a},n=Math.floor(n),r=Math.floor(r);let o=[],s=[],c=[],l=[],u=new V,d=new V,f=new V,p=new V,m=new V,h=new V,g=new V;for(let o=0;o<=n;++o){let v=o/n*i*Math.PI*2;_(v,i,a,e,f),_(v+.01,i,a,e,p),h.subVectors(p,f),g.addVectors(p,f),m.crossVectors(h,g),g.crossVectors(m,h),m.normalize(),g.normalize();for(let e=0;e<=r;++e){let i=e/r*Math.PI*2,a=-t*Math.cos(i),p=t*Math.sin(i);u.x=f.x+(a*g.x+p*m.x),u.y=f.y+(a*g.y+p*m.y),u.z=f.z+(a*g.z+p*m.z),s.push(u.x,u.y,u.z),d.subVectors(u,f).normalize(),c.push(d.x,d.y,d.z),l.push(o/n),l.push(e/r)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,s=(r+1)*(e-1)+t;o.push(n,i,s),o.push(i,a,s)}this.setIndex(o),this.setAttribute(`position`,new os(s,3)),this.setAttribute(`normal`,new os(c,3)),this.setAttribute(`uv`,new os(l,2));function _(e,t,n,r,i){let a=Math.cos(e),o=Math.sin(e),s=n/t*e,c=Math.cos(s);i.x=r*(2+c)*.5*a,i.y=r*(2+c)*o*.5,i.z=r*Math.sin(s)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}};function ep(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(np(i))i.isRenderTargetTexture?(R(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(np(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function tp(e){let t={};for(let n=0;n<e.length;n++){let r=ep(e[n]);for(let e in r)t[e]=r[e]}return t}function np(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function rp(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xr.workingColorSpace}var ip={clone:ep,merge:tp},ap=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,op=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,sp=class extends rc{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ap,this.fragmentShader=op,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ep(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new U().setHex(r.value);break;case`v2`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new ai().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new ui().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},cp=class extends sp{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},lp=class extends rc{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new U(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new U(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new B(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},up=class extends rc{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new U(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new U(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new B(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},dp=class extends rc{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=mn,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},fp=class extends rc{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function pp(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function mp(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var hp=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},gp=class extends hp{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dn,endingEnd:dn}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case fn:i=e,o=2*t-n;break;case pn:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case fn:a=e,s=2*n-t;break;case pn:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},_p=class extends hp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},vp=class extends hp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},yp=class extends hp{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Sp(n,t,g,y,r);i[p]=bp(x,o,_,b,m)}return i}};function bp(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function xp(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Sp(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=bp(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=xp(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Cp=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=pp(t,this.TimeBufferType),this.values=pp(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:pp(e.times,Array),values:pp(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),mp(e.settings)&&(n.settings={inTangents:pp(e.settings.inTangents,Array),outTangents:pp(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new vp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _p(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new gp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new yp(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case sn:t=this.InterpolantFactoryMethodDiscrete;break;case cn:t=this.InterpolantFactoryMethodLinear;break;case ln:t=this.InterpolantFactoryMethodSmooth;break;case un:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return R(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sn;case this.InterpolantFactoryMethodLinear:return cn;case this.InterpolantFactoryMethodSmooth:return ln;case this.InterpolantFactoryMethodBezier:return un}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;mp(this.settings)&&(wp(this.settings.inTangents,e),wp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;mp(this.settings)&&(Tp(this.settings.inTangents,e),Tp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(z(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(z(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){z(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){z(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){z(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ln,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,mp(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function wp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Tp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Cp.prototype.ValueTypeName=``,Cp.prototype.TimeBufferType=Float32Array,Cp.prototype.ValueBufferType=Float32Array,Cp.prototype.DefaultInterpolation=cn;var Ep=class extends Cp{constructor(e,t,n){super(e,t,n)}};Ep.prototype.ValueTypeName=`bool`,Ep.prototype.ValueBufferType=Array,Ep.prototype.DefaultInterpolation=sn,Ep.prototype.InterpolantFactoryMethodLinear=void 0,Ep.prototype.InterpolantFactoryMethodSmooth=void 0;var em=class extends Cp{constructor(e,t,n,r){super(e,t,n,r)}};em.prototype.ValueTypeName=`color`;var tm=class extends Cp{constructor(e,t,n,r){super(e,t,n,r)}};tm.prototype.ValueTypeName=`number`;var nm=class extends hp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)hr.slerpFlat(i,0,a,c-o,a,c,s);return i}},rm=class extends Cp{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new nm(this.times,this.values,this.getValueSize(),e)}};rm.prototype.ValueTypeName=`quaternion`,rm.prototype.InterpolantFactoryMethodSmooth=void 0;var im=class extends Cp{constructor(e,t,n){super(e,t,n)}};im.prototype.ValueTypeName=`string`,im.prototype.ValueBufferType=Array,im.prototype.DefaultInterpolation=sn,im.prototype.InterpolantFactoryMethodLinear=void 0,im.prototype.InterpolantFactoryMethodSmooth=void 0;var am=class extends Cp{constructor(e,t,n,r){super(e,t,n,r)}};am.prototype.ValueTypeName=`vector`;var om=class extends fa{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new U(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},sm=class extends om{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(fa.DEFAULT_UP),this.updateMatrix(),this.groundColor=new U(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},cm=new ui,lm=new V,um=new V,dm=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new B(512,512),this.mapType=ie,this.map=null,this.mapPass=null,this.matrix=new ui,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ru,this._frameExtents=new B(1,1),this._viewportCount=1,this._viewports=[new ai(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;lm.setFromMatrixPosition(e.matrixWorld),t.position.copy(lm),um.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(um),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){cm.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(cm,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(cm)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},fm=new V,pm=new hr,mm=new V,hm=class extends fa{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new ui,this.projectionMatrix=new ui,this.projectionMatrixInverse=new ui,this.coordinateSystem=xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(fm,pm,mm),mm.x===1&&mm.y===1&&mm.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fm,pm,mm.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(fm,pm,mm),mm.x===1&&mm.y===1&&mm.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fm,pm,mm.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},gm=new V,_m=new B,vm=new B,ym=class extends hm{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ar*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ir*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ar*2*Math.atan(Math.tan(ir*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){gm.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(gm.x,gm.y).multiplyScalar(-e/gm.z),gm.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gm.x,gm.y).multiplyScalar(-e/gm.z)}getViewSize(e,t){return this.getViewBounds(e,_m,vm),t.subVectors(vm,_m)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ir*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},bm=class extends hm{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},xm=class extends dm{constructor(){super(new bm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Sm=class extends om{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(fa.DEFAULT_UP),this.updateMatrix(),this.target=new fa,this.shadow=new xm}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Cm=-90,wm=1,Tm=class extends fa{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ym(Cm,wm,e,t);r.layers=this.layers,this.add(r);let i=new ym(Cm,wm,e,t);i.layers=this.layers,this.add(i);let a=new ym(Cm,wm,e,t);a.layers=this.layers,this.add(a);let o=new ym(Cm,wm,e,t);o.layers=this.layers,this.add(o);let s=new ym(Cm,wm,e,t);s.layers=this.layers,this.add(s);let c=new ym(Cm,wm,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Em=class extends ym{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},eh=RegExp(`[\\[\\]\\.:\\/]`,`g`),th=`[^\\[\\]\\.:\\/]`,nh=`((?:WC+[\\/:])*)`.replace(`WC`,th),rh=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,th),ih=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,th),ah=RegExp(`^`+nh+`([^\\[\\]:\\/]+)?`+rh+ih+`$`),oh=[`material`,`materials`,`bones`,`map`],sh=[`__proto__`,`constructor`,`prototype`],ch=class{constructor(e,t,n){let r=n||lh.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},lh=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(eh,``)}static parseTrackName(e){let t=ah.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);oh.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){R(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(sh.includes(r)||sh.includes(n.objectIndex)||sh.includes(i)||sh.includes(a)){z(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){z(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){z(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){z(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){z(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){z(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){z(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){z(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};lh.Composite=ch,lh.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},lh.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},lh.prototype.GetterByBindingType=[lh.prototype._getValue_direct,lh.prototype._getValue_array,lh.prototype._getValue_arrayElement,lh.prototype._getValue_toArray],lh.prototype.SetterByBindingTypeAndVersioning=[[lh.prototype._setValue_direct,lh.prototype._setValue_direct_setNeedsUpdate,lh.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[lh.prototype._setValue_array,lh.prototype._setValue_array_setNeedsUpdate,lh.prototype._setValue_array_setMatrixWorldNeedsUpdate],[lh.prototype._setValue_arrayElement,lh.prototype._setValue_arrayElement_setNeedsUpdate,lh.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[lh.prototype._setValue_fromArray,lh.prototype._setValue_fromArray_setNeedsUpdate,lh.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var uh=new ui,dh=class{constructor(e,t,n=0,r=1/0){this.ray=new wc(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new xi,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):z(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return uh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(uh),this}intersectObject(e,t=!0,n=[]){return ph(e,this,n,t),n.sort(fh),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)ph(e[r],this,n,t);return n.sort(fh),n}};function fh(e,t){return e.distance-t.distance}function ph(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)ph(r[e],t,n,!0)}}function mh(e,t,n,r){let i=function(e){switch(e){case ie:case ae:return{byteLength:1,components:1};case oe:case F:case ue:return{byteLength:2,components:1};case de:case fe:return{byteLength:2,components:4};case ce:case se:case le:return{byteLength:4,components:1};case me:case he:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case ge:return e*t;case xe:case Se:return e*t/i.components*i.byteLength;case Ce:case we:return e*t*2/i.components*i.byteLength;case _e:return e*t*3/i.components*i.byteLength;case ve:case Te:return e*t*4/i.components*i.byteLength;case Ee:case et:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case tt:case nt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case it:case ot:return Math.max(e,16)*Math.max(t,8)/4;case rt:case at:return Math.max(e,8)*Math.max(t,8)/2;case st:case ct:case I:case ut:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case lt:case dt:case ft:case L:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case pt:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case mt:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ht:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case gt:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case _t:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case vt:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case yt:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case bt:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case xt:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case St:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Ct:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case wt:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Tt:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Et:case en:case tn:return Math.ceil(e/4)*Math.ceil(t/4)*16;case nn:case rn:return Math.ceil(e/4)*Math.ceil(t/4)*8;case an:case on:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}}),typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?R(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function hh(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function gh(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var _h={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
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
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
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
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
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
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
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
}`},vh=class extends si{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ou(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new du(5,5,5),i=new sp({name:`CubemapFromEquirect`,uniforms:ep(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new W(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=te),new Tm(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},yh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Tm(1,10,null),this._boxMesh=new W(new du(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ch(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Sh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ch(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function bh(e,t,n){return new vh(e,{minFilter:re,generateMipmaps:t,type:ue,colorSpace:gn,depthBuffer:n})}function xh(e,t,n){return new sp({name:e,uniforms:t,vertexShader:_h.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Sh(e){return xh(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function Ch(e){return xh(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var wh=256,Th=256,Eh=512,eg=class{constructor(e){this._cubeMapGenerator=new yh(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(ur(6/i),16),wh),o=Math.min(2*a,Th),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=bh(a,!1,!1),n.texture.minFilter=te);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=xh(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ur(n),Th),Eh);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=bh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},G={common:{diffuse:{value:new U(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new H}},envmap:{envMap:{value:null},envMapRotation:{value:new H},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new H}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new H}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new H},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new H},normalScale:{value:new B(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new H},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new H}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new H}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new H}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new U(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new U(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0},uvTransform:{value:new H}},sprite:{diffuse:{value:new U(0xffffff)},opacity:{value:1},center:{value:new B(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}}},tg={basic:{uniforms:tp([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.fog]),vertexShader:_h.meshbasic_vert,fragmentShader:_h.meshbasic_frag},lambert:{uniforms:tp([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new U(0)},envMapIntensity:{value:1}}]),vertexShader:_h.meshlambert_vert,fragmentShader:_h.meshlambert_frag},phong:{uniforms:tp([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new U(0)},specular:{value:new U(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:_h.meshphong_vert,fragmentShader:_h.meshphong_frag},standard:{uniforms:tp([G.common,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.roughnessmap,G.metalnessmap,G.fog,G.lights,{emissive:{value:new U(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_h.meshphysical_vert,fragmentShader:_h.meshphysical_frag},toon:{uniforms:tp([G.common,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.gradientmap,G.fog,G.lights,{emissive:{value:new U(0)}}]),vertexShader:_h.meshtoon_vert,fragmentShader:_h.meshtoon_frag},matcap:{uniforms:tp([G.common,G.bumpmap,G.normalmap,G.displacementmap,G.fog,{matcap:{value:null}}]),vertexShader:_h.meshmatcap_vert,fragmentShader:_h.meshmatcap_frag},points:{uniforms:tp([G.points,G.fog]),vertexShader:_h.points_vert,fragmentShader:_h.points_frag},dashed:{uniforms:tp([G.common,G.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_h.linedashed_vert,fragmentShader:_h.linedashed_frag},depth:{uniforms:tp([G.common,G.displacementmap]),vertexShader:_h.depth_vert,fragmentShader:_h.depth_frag},normal:{uniforms:tp([G.common,G.bumpmap,G.normalmap,G.displacementmap,{opacity:{value:1}}]),vertexShader:_h.meshnormal_vert,fragmentShader:_h.meshnormal_frag},sprite:{uniforms:tp([G.sprite,G.fog]),vertexShader:_h.sprite_vert,fragmentShader:_h.sprite_frag},background:{uniforms:{uvTransform:{value:new H},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_h.background_vert,fragmentShader:_h.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new H}},vertexShader:_h.backgroundCube_vert,fragmentShader:_h.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_h.cube_vert,fragmentShader:_h.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_h.equirect_vert,fragmentShader:_h.equirect_frag},distance:{uniforms:tp([G.common,G.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_h.distance_vert,fragmentShader:_h.distance_frag},shadow:{uniforms:tp([G.lights,G.fog,{color:{value:new U(0)},opacity:{value:1}}]),vertexShader:_h.shadow_vert,fragmentShader:_h.shadow_frag}};tg.physical={uniforms:tp([tg.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new H},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new H},clearcoatNormalScale:{value:new B(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new H},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new H},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new H},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new H},sheen:{value:0},sheenColor:{value:new U(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new H},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new H},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new H},transmissionSamplerSize:{value:new B},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new H},attenuationDistance:{value:0},attenuationColor:{value:new U(0)},specularColor:{value:new U(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new H},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new H},anisotropyVector:{value:new B},anisotropyMap:{value:null},anisotropyMapTransform:{value:new H}}]),vertexShader:_h.meshphysical_vert,fragmentShader:_h.meshphysical_frag};var ng={r:0,b:0,g:0},rg=new ui,ig=new H;ig.set(-1,0,0,0,1,0,0,0,1);function ag(e,t,n,r,i,a){let o=new U(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new eg(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(ng,rp(e)),n.buffers.color.setClear(ng.r,ng.g,ng.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new W(new du(1,1,1),new sp({name:`BackgroundCubeMaterial`,uniforms:ep(tg.backgroundCube.uniforms),vertexShader:tg.backgroundCube.vertexShader,fragmentShader:tg.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(rg.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ig),l.material.toneMapped=xr.getTransfer(i.colorSpace)!==vn,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new W(new xf(2,2),new sp({name:`BackgroundMaterial`,uniforms:ep(tg.background.uniforms),vertexShader:tg.background.vertexShader,fragmentShader:tg.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=xr.getTransfer(i.colorSpace)!==vn,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function og(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function sg(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function cg(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(R(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&R(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&R(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function lg(e){let t=this,n=null,r=0,i=!1,a=!1,o=new tc,s=new H,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var ug=256,dg=3,fg=20,pg=256,mg=16,hg=3,gg=new V,_g=new U,vg=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new yh(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=gg}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(_g));let h=new Tm(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ug,ur(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?ug:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=bh(e,!1,!1),n=Math.log2(e)-dg;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=bh(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=xh(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${pg}u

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
	`),this._integrationMaterial=xh(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:mg}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/mg);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-hg)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(pg*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=xh(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${fg}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function yg(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new vg(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new vg(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new vh(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function bg(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&En(`WebGLRenderer: `+e+` extension not supported.`),t}}}function xg(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?as:is)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function Sg(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Cg(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:z(`WebGLInfo: Unknown draw mode:`,r)}}}}function wg(e,t,n){let r=new WeakMap,i=new ai;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new ci(h,p,m,u);g.type=le,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new B(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function Tg(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var Eg={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function e_(e,t,n,r,i,a){let o=new si(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new bs;u.setAttribute(`position`,new os([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new os([0,2,0,0,2,0],2));let d=new cp({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new W(u,d),p=new bm(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new si(t,n,{type:ue,depthBuffer:!1,stencilBuffer:!1}),c=new si(t,n,{type:ue,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new cu(t,n),a===!0&&(l.format=be,l.type=pe)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},xr.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Eg[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var t_=new ii,n_=new cu(1,1),r_=new lu(1),i_=new ci,a_=new e,o_=new ou,s_=[],c_=[],l_=new Float32Array(16),u_=new Float32Array(9),d_=new Float32Array(4);function f_(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=s_[i];if(a===void 0&&(a=new Float32Array(i),s_[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function p_(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function m_(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function h_(e,t){let n=c_[t];n===void 0&&(n=new Int32Array(t),c_[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function g_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function __(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(p_(n,t))return;e.uniform2fv(this.addr,t),m_(n,t)}}function v_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(p_(n,t))return;e.uniform3fv(this.addr,t),m_(n,t)}}function y_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(p_(n,t))return;e.uniform4fv(this.addr,t),m_(n,t)}}function b_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(p_(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),m_(n,t)}else{if(p_(n,r))return;d_.set(r),e.uniformMatrix2fv(this.addr,!1,d_),m_(n,r)}}function x_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(p_(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),m_(n,t)}else{if(p_(n,r))return;u_.set(r),e.uniformMatrix3fv(this.addr,!1,u_),m_(n,r)}}function S_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(p_(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),m_(n,t)}else{if(p_(n,r))return;l_.set(r),e.uniformMatrix4fv(this.addr,!1,l_),m_(n,r)}}function C_(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function w_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(p_(n,t))return;e.uniform2iv(this.addr,t),m_(n,t)}}function T_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(p_(n,t))return;e.uniform3iv(this.addr,t),m_(n,t)}}function E_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(p_(n,t))return;e.uniform4iv(this.addr,t),m_(n,t)}}function e1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function t1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(p_(n,t))return;e.uniform2uiv(this.addr,t),m_(n,t)}}function n1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(p_(n,t))return;e.uniform3uiv(this.addr,t),m_(n,t)}}function r1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(p_(n,t))return;e.uniform4uiv(this.addr,t),m_(n,t)}}function i1(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function a1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?i1(n_):t_,n.setTexture2D(t||a,i)}function o1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||a_,i)}function s1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?i1(r_):o_,n.setTextureCube(t||a,i)}function c1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||i_,i)}function l1(e,t){e.uniform1fv(this.addr,t)}function u1(e,t){let n=f_(t,this.size,2);e.uniform2fv(this.addr,n)}function d1(e,t){let n=f_(t,this.size,3);e.uniform3fv(this.addr,n)}function f1(e,t){let n=f_(t,this.size,4);e.uniform4fv(this.addr,n)}function p1(e,t){let n=f_(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function m1(e,t){let n=f_(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function h1(e,t){let n=f_(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function g1(e,t){e.uniform1iv(this.addr,t)}function _1(e,t){e.uniform2iv(this.addr,t)}function v1(e,t){e.uniform3iv(this.addr,t)}function y1(e,t){e.uniform4iv(this.addr,t)}function b1(e,t){e.uniform1uiv(this.addr,t)}function x1(e,t){e.uniform2uiv(this.addr,t)}function S1(e,t){e.uniform3uiv(this.addr,t)}function C1(e,t){e.uniform4uiv(this.addr,t)}function w1(e,t,n){let r=this.cache,i=t.length,a=h_(n,i),o;p_(r,a)||(e.uniform1iv(this.addr,a),m_(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?i1(n_):t_;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function T1(e,t,n){let r=this.cache,i=t.length,a=h_(n,i);p_(r,a)||(e.uniform1iv(this.addr,a),m_(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||a_,a[e])}function E1(e,t,n){let r=this.cache,i=t.length,a=h_(n,i),o;p_(r,a)||(e.uniform1iv(this.addr,a),m_(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?i1(r_):o_;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function e0(e,t,n){let r=this.cache,i=t.length,a=h_(n,i);p_(r,a)||(e.uniform1iv(this.addr,a),m_(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||i_,a[e])}var t0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return g_;case 35664:return __;case 35665:return v_;case 35666:return y_;case 35674:return b_;case 35675:return x_;case 35676:return S_;case 5124:case 35670:return C_;case 35667:case 35671:return w_;case 35668:case 35672:return T_;case 35669:case 35673:return E_;case 5125:return e1;case 36294:return t1;case 36295:return n1;case 36296:return r1;case 35678:case 36198:case 36298:case 36306:case 35682:return a1;case 35679:case 36299:case 36307:return o1;case 35680:case 36300:case 36308:case 36293:return s1;case 36289:case 36303:case 36311:case 36292:return c1}}(t.type)}},n0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return l1;case 35664:return u1;case 35665:return d1;case 35666:return f1;case 35674:return p1;case 35675:return m1;case 35676:return h1;case 5124:case 35670:return g1;case 35667:case 35671:return _1;case 35668:case 35672:return v1;case 35669:case 35673:return y1;case 5125:return b1;case 36294:return x1;case 36295:return S1;case 36296:return C1;case 35678:case 36198:case 36298:case 36306:case 35682:return w1;case 35679:case 36299:case 36307:return T1;case 35680:case 36300:case 36308:case 36293:return E1;case 36289:case 36303:case 36311:case 36292:return e0}}(t.type)}},r0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},i0=/(\w+)(\])?(\[|\.)?/g;function a0(e,t){e.seq.push(t),e.map[t.id]=t}function o0(e,t,n){let r=e.name,i=r.length;for(i0.lastIndex=0;;){let a=i0.exec(r),o=i0.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){a0(n,l===void 0?new t0(s,e,t):new n0(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new r0(s),a0(n,e)),n=e}}}var s0=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);o0(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function c0(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var l0=37297,u0=0,d0=new H;function f0(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var p0={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},m0=new V;function h0(e){return e!==``}function g0(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function _0(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var v0=/^[ \t]*#include +<([\w\d./]+)>/gm;function y0(e){return e.replace(v0,b0)}function b0(e,t){let n=_h[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return y0(n)}var x0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function S0(e){return e.replace(x0,C0)}function C0(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function w0(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var T0={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},E0={302:`ENVMAP_MODE_REFRACTION`},ev={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function tv(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return T0[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:E0[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:ev[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(h0).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(h0).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(h0).join(`
`)).length>0&&(g+=`
`)):(h=[w0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(h0).join(`
`),g=[w0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:_h.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=p0[t];return n===void 0?(R(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,_h.colorspace_pars_fragment,function(e,t){let n=function(e){xr._getMatrix(d0,xr.workingColorSpace,e);let t=`mat3( ${d0.elements.map(e=>e.toFixed(4))} )`;switch(xr.getTransfer(e)){case _n:return[t,`LinearTransferOETF`];case vn:return[t,`sRGBTransferOETF`];default:return R(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(xr.getLuminanceCoefficients(m0),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${m0.x.toFixed(4)}, ${m0.y.toFixed(4)}, ${m0.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(h0).join(`
`)),o=y0(o),o=g0(o,n),o=_0(o,n),s=y0(s),s=g0(s,n),s=_0(s,n),o=S0(o),s=S0(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=c0(i,i.VERTEX_SHADER,v),x=c0(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=f0(i,b,`vertex`),n=f0(i,x,`fragment`);z(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):R(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new s0(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,l0)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=u0++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var nv=0,rv=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new iv(e),t.set(e,n)),n}},iv=class{constructor(e){this.id=nv++,this.code=e,this.usedTimes=0}};function av(e,t,n,r,i,a){let o=new xi,s=new rv,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&R(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=tg[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,ee=!!i.map,te=!!i.matcap,ne=!!x,re=ne&&x.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,F=!!i.bumpMap&&i.wireframe===!1,oe=!!i.normalMap,se=!!i.displacementMap,ce=!!i.emissiveMap,le=!!i.metalnessMap,ue=!!i.roughnessMap,de=i.anisotropy>0,fe=i.clearcoat>0,pe=i.diffuseRoughness>0,me=i.dispersion>0,he=i.retroreflectivity>0,ge=i.iridescence>0,_e=i.sheen>0,ve=i.transmission>0,ye=de&&!!i.anisotropyMap,be=fe&&!!i.clearcoatMap,xe=fe&&!!i.clearcoatNormalMap,Se=fe&&!!i.clearcoatRoughnessMap,Ce=pe&&!!i.diffuseRoughnessMap,we=ge&&!!i.iridescenceMap,Te=ge&&!!i.iridescenceThicknessMap,Ee=_e&&!!i.sheenColorMap,et=_e&&!!i.sheenRoughnessMap,tt=!!i.specularMap,nt=!!i.specularColorMap,rt=!!i.specularIntensityMap,it=ve&&!!i.transmissionMap,at=ve&&!!i.thicknessMap,ot=!!i.gradientMap,st=!!i.alphaMap,ct=i.alphaTest>0,lt=!!i.alphaHash,I=!!i.extensions,ut=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ut=e.toneMapping);let dt=re?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ft={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:xr.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ee,matcap:te,envMap:ne,envMapMode:ne&&x.mapping,envMapPMREM:re,envMapMaxLod:re?dt.length-1:null,envMapSize:re?dt[0].width:null,aoMap:ie,lightMap:ae,bumpMap:F,normalMap:oe,displacementMap:se,emissiveMap:ce,normalMapObjectSpace:oe&&i.normalMapType===1,normalMapTangentSpace:oe&&i.normalMapType===0,packedNormalMap:oe&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:le,roughnessMap:ue,anisotropy:de,anisotropyMap:ye,clearcoat:fe,clearcoatMap:be,clearcoatNormalMap:xe,clearcoatRoughnessMap:Se,diffuseRoughness:pe,diffuseRoughnessMap:Ce,dispersion:me,retroreflection:he,iridescence:ge,iridescenceMap:we,iridescenceThicknessMap:Te,sheen:_e,sheenColorMap:Ee,sheenRoughnessMap:et,specularMap:tt,specularColorMap:nt,specularIntensityMap:rt,transmission:ve,transmissionMap:it,thicknessMap:at,gradientMap:ot,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:st,alphaTest:ct,alphaHash:lt,combine:i.combine,mapUv:ee&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:F&&p(i.bumpMap.channel),normalMapUv:oe&&p(i.normalMap.channel),displacementMapUv:se&&p(i.displacementMap.channel),emissiveMapUv:ce&&p(i.emissiveMap.channel),metalnessMapUv:le&&p(i.metalnessMap.channel),roughnessMapUv:ue&&p(i.roughnessMap.channel),anisotropyMapUv:ye&&p(i.anisotropyMap.channel),clearcoatMapUv:be&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:xe&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ce&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:we&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:et&&p(i.sheenRoughnessMap.channel),specularMapUv:tt&&p(i.specularMap.channel),specularColorMapUv:nt&&p(i.specularColorMap.channel),specularIntensityMapUv:rt&&p(i.specularIntensityMap.channel),transmissionMapUv:it&&p(i.transmissionMap.channel),thicknessMapUv:at&&p(i.thicknessMap.channel),alphaMapUv:st&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(oe||de),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ee||st),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&oe===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ut,decodeVideoTexture:ee&&i.map.isVideoTexture===!0&&xr.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ce&&i.emissiveMap.isVideoTexture===!0&&xr.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:I&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(I&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ft.vertexUv1s=c.has(1),ft.vertexUv2s=c.has(2),ft.vertexUv3s=c.has(3),c.clear(),ft},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=tg[t];n=ip.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new tv(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function ov(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function sv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function cv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function lv(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||sv),r.length>1&&r.sort(t||cv),i.length>1&&i.sort(t||cv)}}}function uv(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new lv,e.set(t,[i])):n>=r.length?(i=new lv,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function dv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new V,color:new U};break;case`SpotLight`:n={position:new V,direction:new V,color:new U,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new V,color:new U,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new V,skyColor:new U,groundColor:new U};break;case`RectAreaLight`:n={color:new U,position:new V,halfWidth:new V,halfHeight:new V}}return e[t.id]=n,n}}}var fv=0;function pv(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function mv(e){let t=new dv,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new V,a=new ui,o=new ui;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(pv);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=G.LTC_FLOAT_1,r.rectAreaLTC2=G.LTC_FLOAT_2):(r.rectAreaLTC1=G.LTC_HALF_1,r.rectAreaLTC2=G.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=fv++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function hv(e){let t=new mv(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function gv(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new hv(e),t.set(n,[a])):r>=i.length?(a=new hv(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var _v=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vv=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,yv=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],bv=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],xv=new ui,Sv=new V,Cv=new V;function wv(e,t,n){let r=new ru,i=new B,a=new B,o=new ai,s=new dp,c=new fp,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new sp({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new B},radius:{value:4}},vertexShader:_v,fragmentShader:vv}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new bs;m.setAttribute(`position`,new rs(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new W(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(R(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){R(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){R(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new si(i.x,i.y,{format:Ce,type:ue,minFilter:te,magFilter:te,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new cu(i.x,i.y,le),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=ye,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=N,d.map.depthTexture.magFilter=N}else l.isPointLight?(d.map=new vh(i.x),d.map.depthTexture=new lu(i.x,ce)):(d.map=new si(i.x,i.y),d.map.depthTexture=new cu(i.x,i.y,ce)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=ye,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=te,d.map.depthTexture.magFilter=te):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=N,d.map.depthTexture.magFilter=N);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Sv.setFromMatrixPosition(l.matrixWorld),e.position.copy(Sv),Cv.copy(e.position),Cv.add(yv[t]),e.up.copy(bv[t]),e.lookAt(Cv),e.updateMatrixWorld(),n.makeTranslation(-Sv.x,-Sv.y,-Sv.z),xv.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(xv,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new si(i.x,i.y,{format:Ce,type:ue}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Tv(e,t){let n=new function(){let t=!1,n=new ai,r=null,i=new ai(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?F(e.DEPTH_TEST):oe(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=er[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?F(e.STENCIL_TEST):oe(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new U(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},ee=e.getParameter(e.SCISSOR_BOX),te=e.getParameter(e.VIEWPORT),ne=new ai().fromArray(ee),re=new ai().fromArray(te);function ie(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ae={};ae[e.TEXTURE_2D]=ie(e.TEXTURE_2D,e.TEXTURE_2D,1),ae[e.TEXTURE_CUBE_MAP]=ie(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[e.TEXTURE_2D_ARRAY]=ie(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ae[e.TEXTURE_3D]=ie(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),F(e.DEPTH_TEST),r.setFunc(3),ue(!1),de(1),F(e.CULL_FACE),le(0);function F(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function oe(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let se={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};se[103]=e.MIN,se[104]=e.MAX;let ce={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function le(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(oe(e.BLEND),p=!1);else if(p===!1&&(F(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:z(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:z(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:z(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:z(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(se[n],se[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ce[r],ce[i],ce[o],ce[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ue(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function de(t){t===0?oe(e.CULL_FACE):(F(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function fe(t,n,i){t?(F(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):oe(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:F,disable:oe,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:le,setMaterial:function(t,a){t.side===2?oe(e.CULL_FACE):F(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ue(o),t.blending===1&&t.transparent===!1?le(0):le(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),fe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?F(e.SAMPLE_ALPHA_TO_COVERAGE):oe(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ue,setCullFace:de,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:fe,setScissorTest:function(t){t?F(e.SCISSOR_TEST):oe(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||ae[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},scissor:function(t){ne.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ne.copy(t))},viewport:function(t){re.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),re.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new U(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ne.set(0,0,e.canvas.width,e.canvas.height),re.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function Ev(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new B,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):Sn(`canvas`)}function v(e,t,n){let r=1,i=we(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),R(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&R(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];R(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||R(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?_n:xr.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,R(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){ie(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ae(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function ie(t){t.removeEventListener(`dispose`,O),E(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function ae(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let F=0;function oe(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)R(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)R(`WebGLRenderer: Texture marked for update but image is incomplete`);else{me(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function se(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=fe(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=xr.getPrimaries(xr.workingColorSpace),r=o.colorSpace===``?null:xr.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=Ce(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(de(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===be,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=we(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let ce={[A]:e.REPEAT,[j]:e.CLAMP_TO_EDGE,[M]:e.MIRRORED_REPEAT},le={[N]:e.NEAREST,[P]:e.NEAREST_MIPMAP_NEAREST,[ee]:e.NEAREST_MIPMAP_LINEAR,[te]:e.LINEAR,[ne]:e.LINEAR_MIPMAP_NEAREST,[re]:e.LINEAR_MIPMAP_LINEAR},ue={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function de(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&En(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=N,s=s!==1003&&s!==1006&&a.mipmaps.length>0?P:N),e.texParameteri(n,e.TEXTURE_WRAP_S,ce[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ce[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ce[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,le[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,le[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ue[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function fe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ae(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function pe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function me(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=fe(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=xr.getPrimaries(xr.workingColorSpace),r=o.colorSpace===``?null:xr.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=Ce(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);de(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===be,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=pe(n.start,r.width,4),c=pe(t.start,r.width,4);n.start<=i+1&&a===c&&pe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=mh(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=mh(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=we(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=we(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function he(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Se(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,xe(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ge(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Se(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,xe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,xe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);Se(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,xe(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,xe(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function _e(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?se(i.depthTexture,0):oe(i.depthTexture,0);let u=c.__webglTexture,d=xe(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Se(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)Se(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ve(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)_e(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?_e(i.__webglFramebuffer[0],t,0):_e(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ge(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ge(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ye=[];function xe(e){return Math.min(i.maxSamples,e.samples)}function Se(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Ce(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(xr.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&R(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):z(`WebGLTextures: Unsupported texture color space:`,n)),t}function we(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=F;return e>=i.maxTextures&&R(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),F+=1,e},this.resetTextureUnits=function(){F=0},this.getTextureUnits=function(){return F},this.setTextureUnits=function(e){F=e},this.setTexture2D=oe,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?me(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?me(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=se,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&he(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ve(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&Se(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=xe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),ge(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),de(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)he(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else he(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),de(c,a),he(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),de(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)he(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else he(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ve(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Se(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(ye.length=0,ye.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ye.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ye))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=he,this.useMultisampledRTT=Se,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ie(t):k(t))}m.clear(),d.clear()}}function ey(e,t){return{convert:function(n,r=``){let i,a=xr.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var ty=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ny=`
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

}`,ry=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new uu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new sp({vertexShader:ty,fragmentShader:ny,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new W(new xf(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},iy=class extends tr{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new ry,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new B,C=null,w=null,T=new ym;T.viewport=new ai;let E=new ym;E.viewport=new ai;let D=[T,E],O=new Em,k=null,A=null;function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,te.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function P(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new ha,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new ha,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new ha,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?be:ye,a=_.stencil?pe:ce);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new si(d.textureWidth,d.textureHeight,{format:ve,type:ie,depthTexture:new cu(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new si(f.framebufferWidth,f.framebufferHeight,{format:ve,type:ie,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),te.setContext(r),te.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;P(O,i);for(let e=0;e<a.length;e++)P(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ar*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,O,i)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let ee=null,te=new hh;te.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new ym,o.layers.enable(n),o.viewport=new ai,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new uu,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ee&&ee(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){ee=e},this.dispose=function(){}}},ay=new ui,oy=new H;oy.set(-1,0,0,0,1,0,0,0,1);function sy(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(ay.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(oy),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,rp(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function cy(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?R(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):R(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var ly=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),uy=null,dy=class{constructor(e={}){let{canvas:t=function(){let e=Sn(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ie}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([Te,we,Se]),g=new Set([ie,ce,oe,pe,de,fe]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=hn;let M=0,N=0,P=null,ee=-1,ne=null,ae=new ai,F=new ai,se=null,le=new U(0),me=0,he=t.width,ge=t.height,_e=1,ve=null,ye=null,be=new ai(0,0,he,ge),xe=new ai(0,0,he,ge),Ee=!1,et=new ru,tt=new au,nt=!1,rt=!1,it=new ui,at=new V,ot=new ai,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ct=!1;function lt(){return P===null?_e:1}let I=n;function ut(e,n){return t.getContext(e,n)}let dt,ft,L,pt,mt,ht,gt,_t,vt,yt,bt,xt,St,Ct,wt,Tt,Et,en,tn,nn,rn,an,on;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,ln,!1),t.addEventListener(`webglcontextrestored`,un,!1),t.addEventListener(`webglcontextcreationerror`,dn,!1),I===null){let t=`webgl2`;if((I=ut(t,e))===null)throw ut(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}sn()}catch(e){throw t.removeEventListener(`webglcontextlost`,ln,!1),t.removeEventListener(`webglcontextrestored`,un,!1),t.removeEventListener(`webglcontextcreationerror`,dn,!1),z(`WebGLRenderer: `+e.message),e}function sn(){dt=new bg(I),dt.init(),rn=new ey(I,dt),ft=new cg(I,dt,e,rn),L=new Tv(I,dt),ft.reversedDepthBuffer&&d&&L.buffers.depth.setReversed(!0),O=I.createFramebuffer(),k=I.createFramebuffer(),A=I.createFramebuffer(),pt=new Cg(I),mt=new ov,ht=new Ev(I,dt,L,mt,ft,rn,pt),gt=new yg(T),_t=new gh(I),an=new og(I,_t),vt=new xg(I,_t,pt,an),yt=new Tg(I,vt,_t,an,pt),en=new wg(I,ft,ht),wt=new lg(mt),bt=new av(T,gt,dt,ft,an,wt),xt=new sy(T,mt),St=new uv,Ct=new gv(dt),Et=new ag(T,gt,L,yt,p,s),Tt=new wv(T,yt,ft),on=new cy(I,pt,ft,L),tn=new sg(I,dt,pt),nn=new Sg(I,dt,pt),pt.programs=bt.programs,T.capabilities=ft,T.extensions=dt,T.properties=mt,T.renderLists=St,T.shadowMap=Tt,T.state=L,T.info=pt}m!==1009&&(w=new e_(m,t.width,t.height,o,r,i));let cn=new iy(T,I);function ln(e){e.preventDefault(),wn(`WebGLRenderer: Context Lost.`),E=!0}function un(){wn(`WebGLRenderer: Context Restored.`),E=!1;let e=pt.autoReset,t=Tt.enabled,n=Tt.autoUpdate,r=Tt.needsUpdate,i=Tt.type;sn(),pt.autoReset=e,Tt.enabled=t,Tt.autoUpdate=n,Tt.needsUpdate=r,Tt.type=i}function dn(e){z(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function fn(e){let t=e.target;t.removeEventListener(`dispose`,fn),function(e){(function(e){let t=mt.get(e).programs;t!==void 0&&(t.forEach(function(e){bt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&bt.releaseShaderCache(e)})(e),mt.remove(e)}(t)}function pn(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),nt===!0&&wt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,tr(e,t,r),e.side=0,e.needsUpdate=!0,tr(e,t,r),e.side=2):tr(e,t,r)}this.xr=cn,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let e=dt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=dt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(e){e!==void 0&&e!==_e&&(_e=e,this.setSize(he,ge,!1))},this.getSize=function(e){return e.set(he,ge)},this.setSize=function(e,n,r=!0){cn.isPresenting?R(`WebGLRenderer: Can't change size while VR device is presenting.`):(he=e,ge=n,t.width=Math.floor(e*_e),t.height=Math.floor(n*_e),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(he*_e,ge*_e).floor()},this.setDrawingBufferSize=function(e,n,r){he=e,ge=n,_e=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)z(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){R(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ae)},this.getViewport=function(e){return e.copy(be)},this.setViewport=function(e,t,n,r){e.isVector4?be.set(e.x,e.y,e.z,e.w):be.set(e,t,n,r),L.viewport(ae.copy(be).multiplyScalar(lt()).round())},this.getScissor=function(e){return e.copy(xe)},this.setScissor=function(e,t,n,r){e.isVector4?xe.set(e.x,e.y,e.z,e.w):xe.set(e,t,n,r),L.scissor(F.copy(xe).multiplyScalar(lt()).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(e){L.setScissorTest(Ee=e)},this.setOpaqueSort=function(e){ve=e},this.setTransparentSort=function(e){ye=e},this.getClearColor=function(e){return e.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(P!==null){let t=P.texture.format;e=h.has(t)}if(e){let e=P.texture.type,t=g.has(e),n=Et.getClearColor(),r=Et.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,I.clearBufferuiv(I.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,I.clearBufferiv(I.COLOR,0,v))}else r|=I.COLOR_BUFFER_BIT}t&&(r|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&I.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ln,!1),t.removeEventListener(`webglcontextrestored`,un,!1),t.removeEventListener(`webglcontextcreationerror`,dn,!1),w!==null&&w.dispose(),Et.dispose(),St.dispose(),Ct.dispose(),ht.dispose(),mt.dispose(),gt.dispose(),yt.dispose(),vt.dispose(),an.dispose(),on.dispose(),bt.dispose(),cn.dispose(),cn.removeEventListener(`sessionstart`,gn),cn.removeEventListener(`sessionend`,_n),vn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=st);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=st),ht.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=P===null?T.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:xr.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=gt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=mt.get(r),b=x.state.lights;if(nt===!0&&(rt===!0||e!==ne)){let t=e===ne&&r.id===ee;wt.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==wt.numPlanes||v.numIntersection!==wt.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===er(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=mt.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=tr(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):tr(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),M=v.uniforms;if(L.useProgram(w.program)&&(k=O=E=!0),r.id!==ee&&(ee=r.id,O=!0),E||ne!==e){L.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(I,`projectionMatrix`,e.projectionMatrix),A.setValue(I,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(I,at.setFromMatrixPosition(e.matrixWorld)),ft.logarithmicDepthBuffer&&A.setValue(I,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(I,`isOrthographic`,e.isOrthographicCamera===!0),ne!==e&&(ne=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(I,`sunShadowMap`,b.state.sunShadowMap,ht),b.state.directionalShadowMap.length>0&&A.setValue(I,`directionalShadowMap`,b.state.directionalShadowMap,ht),b.state.spotShadowMap.length>0&&A.setValue(I,`spotShadowMap`,b.state.spotShadowMap,ht),b.state.pointShadowMap.length>0&&A.setValue(I,`pointShadowMap`,b.state.pointShadowMap,ht)),i.isSkinnedMesh){A.setOptional(I,i,`bindMatrix`),A.setOptional(I,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(I,`boneTexture`,e.boneTexture,ht))}i.isBatchedMesh&&(A.setOptional(I,i,`batchingTexture`),A.setValue(I,`batchingTexture`,i._matricesTexture,ht),A.setOptional(I,i,`batchingIdTexture`),A.setValue(I,`batchingIdTexture`,i._indirectTexture,ht),A.setOptional(I,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(I,`batchingColorTexture`,i._colorsTexture,ht));let N=n.morphAttributes;if((N.position!==void 0||N.normal!==void 0||N.color!==void 0)&&en.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(I,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(M.envMapIntensity.value=t.environmentIntensity),M.dfgLUT!==void 0&&(M.dfgLUT.value=(uy===null&&(uy=new _l(ly,16,16,Ce,ue),uy.name=`DFG_LUT`,uy.minFilter=te,uy.magFilter=te,uy.wrapS=j,uy.wrapT=j,uy.generateMipmaps=!1,uy.needsUpdate=!0),uy)),O){if(A.setValue(I,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(M,k),a&&r.fog===!0&&xt.refreshFogUniforms(M,a),xt.refreshMaterialUniforms(M,r,_e,ge,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;M.probesSH.value=e.textures,M.probesMin.value=e.min,M.probesMax.value=e.max,M.probesResolution.value=e.resolution,M.probesIntensity.value=e.intensity}s0.upload(I,nr(v),M,ht)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(s0.upload(I,nr(v),M,ht),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(I,`center`,i.center),A.setValue(I,`modelViewMatrix`,i.modelViewMatrix),A.setValue(I,`normalMatrix`,i.normalMatrix),A.setValue(I,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];on.update(n,w),on.bind(n,w)}}return w}(e,t,n,r,i);L.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=vt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;an.setup(i,r,s,n,c);let h,g=tn;if(c!==null&&(h=_t.get(c),(g=nn).setIndex(h)),i.isMesh)r.wireframe===!0?(L.setLineWidth(r.wireframeLinewidth*lt()),g.setMode(I.LINES)):g.setMode(I.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),L.setLineWidth(e*lt()),i.isLineSegments?g.setMode(I.LINES):i.isLineLoop?g.setMode(I.LINE_LOOP):g.setMode(I.LINE_STRIP)}else i.isPoints?g.setMode(I.POINTS):i.isSprite&&g.setMode(I.TRIANGLES);if(i.isBatchedMesh){if(dt.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?_t.get(c).bytesPerElement:1,o=mt.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(I,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=Ct.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),rt=this.localClippingEnabled,(nt=wt.init(this.clippingPlanes,rt))===!0&&wt.setGlobalState(this.clippingPlanes,t),D!==null&&Tt.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];pn(o,n,t,e),r.add(o)}else pn(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=mt.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}dt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let mn=null;function gn(){vn.stop()}function _n(){vn.start()}let vn=new hh;function yn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?tt:et;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ot.setFromMatrixPosition(e.matrixWorld).applyMatrix4(it);let i=yt.update(e),a=e.material;a.visible&&b.push(e,i,a,n,ot.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?tt:et;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=yt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ot.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ot.copy(e.boundingSphere.center)),ot.applyMatrix4(e.matrixWorld).applyMatrix4(it)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,ot.z,s,t)}}else a.visible&&b.push(e,i,a,n,ot.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)yn(i[e],t,n,r)}function bn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),nt===!0&&wt.setGlobalState(T.clippingPlanes,n),r&&L.viewport(ae.copy(r)),i.length>0&&Tn(i,t,n),a.length>0&&Tn(a,t,n),o.length>0&&Tn(o,t,n),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function Cn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=dt.has(`EXT_color_buffer_half_float`)||dt.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new si(1,1,{generateMipmaps:!0,type:e?ue:ie,minFilter:re,samples:Math.max(4,ft.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xr.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||ae;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(le),(me=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),ct&&Et.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),nt===!0&&wt.setGlobalState(T.clippingPlanes,r),Tn(e,n,r),ht.updateMultisampleRenderTarget(a),ht.updateRenderTargetMipmap(a),dt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,En(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(ht.updateMultisampleRenderTarget(a),ht.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(le,me),d!==void 0&&(r.viewport=d),T.toneMapping=u}function Tn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&En(o,t,n,s,l,c)}}function En(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function er(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function tr(e,t,n){t.isScene!==!0&&(t=st);let r=mt.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=bt.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=bt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=gt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,fn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return rr(e,s),d}else s.uniforms=bt.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=bt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=wt.uniform),rr(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=er(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function nr(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=s0.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function rr(e,t){let n=mt.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function ir(e){let t=mt.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ft.textureFormatReadable(e.format),t.__typeReadable=ft.textureTypeReadable(e.type)),t}vn.setAnimationLoop(function(e){mn&&mn(e)}),typeof self<`u`&&vn.setContext(self),this.setAnimationLoop=function(e){mn=e,cn.setAnimationLoop(e),e===null?vn.stop():vn.start()},cn.addEventListener(`sessionstart`,gn),cn.addEventListener(`sessionend`,_n),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){z(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=cn.enabled===!0&&cn.isPresenting===!0,r=w!==null&&(P===null||n)&&w.begin(T,P);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),cn.enabled===!0&&cn.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(cn.cameraAutoUpdate===!0&&cn.updateCamera(t),t=cn.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,P),x=Ct.get(e,C.length),x.init(t),x.state.textureUnits=ht.getTextureUnits(),C.push(x),it.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?tt.setFromArrayCamera(t):et.setFromProjectionMatrix(it,xn,t.reversedDepth),rt=this.localClippingEnabled,nt=wt.init(this.clippingPlanes,rt),b=St.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,cn.enabled===!0&&cn.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&yn(e,t,-1/0,T.sortObjects)}yn(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(ve,ye),(ct=cn.enabled===!1||cn.isPresenting===!1||cn.hasDepthSensing()===!1)&&Et.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),nt===!0&&wt.beginShadows();let i=x.state.shadowsArray;if(Tt.render(i,e,t),nt===!0&&wt.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Cn(n,r,e,i[t]);ct&&Et.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];bn(b,e,n,n.viewport)}}else r.length>0&&Cn(n,r,e,t),ct&&Et.render(e),bn(b,e,t)}P!==null&&N===0&&(ht.updateMultisampleRenderTarget(P),ht.updateRenderTargetMipmap(P)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),an.resetDefaultState(),ee=-1,ne=null,C.pop(),C.length>0?(x=C[C.length-1],ht.setTextureUnits(x.state.textureUnits),nt===!0&&wt.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()},this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(e,t,n){let r=mt.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),mt.get(e.texture).__webglTexture=t,mt.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=mt.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){P=e,M=t,N=n;let r=null,i=!1,a=!1;if(e){let o=mt.get(e);if(o.__useDefaultFramebuffer!==void 0){L.bindFramebuffer(I.FRAMEBUFFER,o.__webglFramebuffer),ae.copy(e.viewport),F.copy(e.scissor),se=e.scissorTest,L.viewport(ae),L.scissor(F),L.setScissorTest(se),ee=-1;return}if(o.__webglFramebuffer===void 0)ht.setupRenderTarget(e);else if(o.__hasExternalTextures)ht.rebindTextures(e,mt.get(e.texture).__webglTexture,mt.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&mt.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);ht.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=mt.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&ht.useMultisampledRTT(e)===!1?mt.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ae.copy(e.viewport),F.copy(e.scissor),se=e.scissorTest}else ae.copy(be).multiplyScalar(_e).round(),F.copy(xe).multiplyScalar(_e).round(),se=Ee;if(n!==0&&(r=O),L.bindFramebuffer(I.FRAMEBUFFER,r)&&L.drawBuffers(e,r),L.viewport(ae),L.scissor(F),L.setScissorTest(se),i){let r=mt.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=mt.get(e.textures[r]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=mt.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,t.__webglTexture,n)}ee=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=mt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=L.getBoundFramebuffer(I.READ_FRAMEBUFFER);L.bindFramebuffer(I.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let u=ir(o);if(u.__formatReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&I.readPixels(t,n,r,i,rn.convert(c),rn.convert(l),a)}finally{L.bindFramebuffer(I.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=mt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=L.getBoundFramebuffer(I.READ_FRAMEBUFFER);L.bindFramebuffer(I.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let f=ir(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,p),I.bufferData(I.PIXEL_PACK_BUFFER,a.byteLength,I.STREAM_READ),I.readPixels(t,n,r,i,rn.convert(u),rn.convert(d),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),L.bindFramebuffer(I.READ_FRAMEBUFFER,o);let m=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(I,m,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,p),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,a),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(p),I.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;ht.setTexture2D(e,0),L.activeTexture(I.TEXTURE0),I.copyTexSubImage2D(I.TEXTURE_2D,n,0,0,o,s,i,a),L.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=rn.convert(t.format),_=rn.convert(t.type),v;t.isData3DTexture?(ht.setTexture3D(t,0),v=I.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(ht.setTexture2DArray(t,0),v=I.TEXTURE_2D_ARRAY):(ht.setTexture2D(t,0),v=I.TEXTURE_2D),L.activeTexture(I.TEXTURE0),L.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,t.flipY),L.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),L.pixelStorei(I.UNPACK_ALIGNMENT,t.unpackAlignment);let y=L.getParameter(I.UNPACK_ROW_LENGTH),b=L.getParameter(I.UNPACK_IMAGE_HEIGHT),x=L.getParameter(I.UNPACK_SKIP_PIXELS),S=L.getParameter(I.UNPACK_SKIP_ROWS),C=L.getParameter(I.UNPACK_SKIP_IMAGES);L.pixelStorei(I.UNPACK_ROW_LENGTH,h.width),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,h.height),L.pixelStorei(I.UNPACK_SKIP_PIXELS,l),L.pixelStorei(I.UNPACK_SKIP_ROWS,u),L.pixelStorei(I.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=mt.get(e),r=mt.get(t),h=mt.get(n.__renderTarget),g=mt.get(r.__renderTarget);L.bindFramebuffer(I.READ_FRAMEBUFFER,h.__webglFramebuffer),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,mt.get(e).__webglTexture,i,d+n),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,mt.get(t).__webglTexture,a,m+n)),I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.DEPTH_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||mt.has(e)){let n=mt.get(e),r=mt.get(t);L.bindFramebuffer(I.READ_FRAMEBUFFER,k),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,n.__webglTexture,i),T?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,r.__webglTexture,a),i===0?T?I.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):I.copyTexSubImage2D(v,a,f,p,l,u,o,s):I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.COLOR_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?I.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h);L.pixelStorei(I.UNPACK_ROW_LENGTH,y),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,b),L.pixelStorei(I.UNPACK_SKIP_PIXELS,x),L.pixelStorei(I.UNPACK_SKIP_ROWS,S),L.pixelStorei(I.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&I.generateMipmap(v),L.unbindTexture()},this.initRenderTarget=function(e){mt.get(e).__webglFramebuffer===void 0&&ht.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?ht.setTextureCube(e,0):e.isData3DTexture?ht.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?ht.setTexture2DArray(e,0):ht.setTexture2D(e,0),L.unbindTexture()},this.resetState=function(){M=0,N=0,P=null,L.reset(),an.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=xr._getDrawingBufferColorSpace(e),t.unpackColorSpace=xr._getUnpackColorSpace()}},fy=[{id:`es`,nombre:`Español`,local:`es-ES`},{id:`en`,nombre:`English`,local:`en-US`},{id:`fr`,nombre:`Français`,local:`fr-FR`}],py=`escalada.idioma`,my=e=>fy.some(t=>t.id===e),hy=typeof document>`u`?null:function(){try{let e=location.pathname.split(`/`).filter(e=>e&&e!==`index.html`),t=e[e.length-1];return t!==`en`&&my(t)?t:null}catch{return null}}(),gy=hy?`../`:``,_y=function(){if(typeof document>`u`)return`es`;let e=null;try{e=new URLSearchParams(location.search).get(`idioma`)||hy||localStorage.getItem(py)}catch{}if(my(e))return e;try{for(let e of navigator.languages?.length?navigator.languages:[navigator.language]){let t=String(e||``).slice(0,2).toLowerCase();if(my(t))return t}}catch{}return`en`}(),vy=fy.findIndex(e=>e.id===_y),yy=fy[vy].local,K=(...e)=>e[vy]??e[0];function q(e,t){let n=e2[e],r=n?n[vy]??n[0]:e;if(t)for(let e in t)r=r.split(`{${e}}`).join(t[e]);return r}var by=(e,t)=>e2[e]?q(e):t,xy=(e,t)=>_y===`en`?e.toFixed(t):e.toFixed(t).replace(`.`,`,`),Sy=e=>Number(e).toLocaleString(yy),Cy=`style="color:#8ce99a"`,wy=`style="color:#f783ac"`,Ty=`style="color:#ffa94d"`,Ey=`style="color:#74c0fc"`,e2={"j.mejorLargo":[`Tu mejor tiempo`,`Your best time`,`Ton meilleur temps`],"j.mejorCorto":[`Mejor `,`Best `,`Record `],"j.altura":[`Altura `,`Height `,`Hauteur `],"j.aguante":[`AGUANTE`,`STAMINA`,`ENDURANCE`],"tecla.mi":[`Mano izquierda <small>o clic izquierdo</small>`,`Left hand <small>or left click</small>`,`Main gauche <small>ou clic gauche</small>`],"tecla.md":[`Mano derecha <small>o clic derecho</small>`,`Right hand <small>or right click</small>`,`Main droite <small>ou clic droit</small>`],"tecla.pi":[`Pie izquierdo`,`Left foot`,`Pied gauche`],"tecla.pd":[`Pie derecho`,`Right foot`,`Pied droit`],"tecla.r":[`Volver a empezar`,`Restart`,`Recommencer`],"tecla.t":[`Temblor de cámara`,`Camera shake`,`Secousses de caméra`],"tecla.esc":[`Salir al menú`,`Back to menu`,`Retour au menu`],"seo.titulo":[`BlocTop – Juego de escalada 3D contrarreloj`,`BlocTop – Free Online 3D Climbing Game`,`BlocTop – Jeu d'escalade 3D contre la montre`],"j.lienzo":[`BlocTop: una pared de escalada en 3D. Se juega con el ratón, el teclado o el dedo.`,`BlocTop: a 3D climbing wall. Play with mouse, keyboard or touch.`,`BlocTop : un mur d’escalade en 3D. Se joue à la souris, au clavier ou au doigt.`],"temblor.2":[`Normal`,`Normal`,`Normal`],"temblor.1":[`Suave`,`Soft`,`Léger`],"temblor.0":[`Quitado`,`Off`,`Désactivé`],"j.aEscalar":[`¡A ESCALAR!`,`LET'S CLIMB!`,`C'EST PARTI !`],"j.subeTop":[`Sube hasta el TOP`,`Climb to the TOP`,`Grimpe jusqu'au TOP`],"j.ay.raton":[`Mantén pulsado un botón para mover <b>una</b> extremidad. Llévala con el ratón a una presa naranja y suelta para agarrar.`,`Hold a button to move <b>one</b> limb. Drag it with the mouse to an orange hold and release to grab.`,`Maintiens un bouton pour bouger <b>un</b> membre. Amène-le avec la souris sur une prise orange et relâche pour l'attraper.`],"j.ay.dedo1":[`Toca <b>cerca</b> de una mano o de un pie y <b>arrastra</b>: se mueve contigo. Suéltala en una presa naranja.`,`Touch <b>near</b> a hand or a foot and <b>drag</b>: it moves with you. Let go on an orange hold.`,`Touche <b>près</b> d'une main ou d'un pied et <b>glisse</b> : il te suit. Relâche sur une prise orange.`],"j.ay.dedo2":[`<b>Sube también los pies</b>. Acabas con las <b>dos manos</b> en la amarilla.`,`<b>Move your feet up too</b>. Finish with <b>both hands</b> on the yellow one.`,`<b>Monte aussi les pieds</b>. Tu finis avec les <b>deux mains</b> sur la jaune.`],"j.ay.l1":[`Brillan las presas a las que llegas. <b>Sube también los pies</b>: si no, las manos no alcanzan.`,`Holds you can reach light up. <b>Move your feet up too</b>: otherwise your hands won't reach.`,`Les prises à ta portée s'allument. <b>Monte aussi les pieds</b> : sinon, les mains n'arrivent pas.`],"j.ay.l2":[`Salida: presas <b ${Cy}>verdes</b>. Las <b ${wy}>rosas</b> son pequeñas y cansan más.`,`Start: <b ${Cy}>green</b> holds. <b ${wy}>Pink</b> ones are small and tire you more.`,`Départ : prises <b ${Cy}>vertes</b>. Les <b ${wy}>roses</b> sont petites et fatiguent plus.`],"j.ay.l3":[`Colgado <b>siempre gastas</b> aguante. Solo recuperas si <b>paras</b> un momento con los brazos estirados y los pies bien apoyados.`,`Hanging <b>always drains</b> stamina. You only recover if you <b>stop</b> for a moment with straight arms and feet well placed.`,`Suspendu, tu <b>dépenses toujours</b> de l'endurance. Tu ne récupères que si tu <b>t'arrêtes</b> un instant, bras tendus et pieds bien posés.`],"j.ay.l4":[`En <b ${Ty}>desplome</b> te cansas más. En <b ${Ey}>placa</b>, menos.`,`On an <b ${Ty}>overhang</b> you tire faster. On a <b ${Ey}>slab</b>, slower.`,`En <b ${Ty}>dévers</b> tu fatigues plus. En <b ${Ey}>dalle</b>, moins.`],"j.ay.l5":[`Acabas con las <b>dos manos</b> en la presa amarilla.`,`Finish with <b>both hands</b> on the yellow hold.`,`Tu finis avec les <b>deux mains</b> sur la prise jaune.`],"j.top":[`¡TOP!`,`TOP!`,`TOP !`],"j.nombrePais":[`Nombre y país para el ranking`,`Name and country for the ranking`,`Nom et pays pour le classement`],"j.tuPais":[`Tu país`,`Your country`,`Ton pays`],"j.tuNombre":[`Tu nombre`,`Your name`,`Ton nom`],"j.enviar":[`Enviar`,`Send`,`Envoyer`],"j.otra":[`Otra vez`,`Again`,`Rejouer`],"j.menu":[`Menú`,`Menu`,`Menu`],"j.caeSalto":[`¡No aguantas el cazo! Descansa antes de saltar.`,`You can't hold the jug! Rest before you jump.`,`Tu ne tiens pas le bac ! Repose-toi avant de sauter.`],"j.cae":[`¡Sin fuerzas! Te has caído.`,`Out of strength! You fell.`,`Plus de forces ! Tu es tombé.`],"j.rodilla":[`¡Rodilla empotrada! Quédate quieto: aquí descansas.`,`Kneebar! Stay still: you can rest here.`,`Genou coincé ! Reste immobile : ici tu te reposes.`],"j.patada":[`¡Patada lista! Apunta con {e} a la placa roja y suelta.`,`Kick ready! Aim {e} at the red pad and release.`,`Coup de pied prêt ! Vise la plaque rouge avec {e} et relâche.`],"j.patadaManos":[`A la placa roja solo se llega de una patada: una mano en cada regleta del aro rojo.`,`You can only reach the red pad with a kick: one hand on each red-ringed crimp.`,`La plaque rouge ne s'atteint que d'un coup de pied : une main sur chaque réglette au cercle rouge.`],"j.patadaPie":[`La patada se da con {e}.`,`The kick is done with {e}.`,`Le coup de pied se donne avec {e}.`],"j.caePatada":[`¡No aguantas la patada! Llena la barra antes.`,`You can't hold the kick! Fill the bar first.`,`Tu ne tiens pas le coup de pied ! Remplis la barre avant.`],"j.dosManos":[`Para saltar, pon las DOS manos en el aro azul.`,`To jump, put BOTH hands on the blue ring.`,`Pour sauter, mets les DEUX mains sur l'anneau bleu.`],"j.naranja":[`Agarra la naranja izquierda para subir el otro pie.`,`Grab the left orange hold to raise your other foot.`,`Attrape la prise orange de gauche pour monter l’autre pied.`],"j.pieVerde":[`Cuelga de las dos moradas del borde, una mano en cada una.`,`Hang from both purple lip holds, one hand on each.`,`Suspends-toi aux deux violettes du bord, une main sur chacune.`],"j.borde":[`Un pie a la morada de abajo. El otro, en el cazo verde.`,`One foot on the purple hold below. The other stays on the green jug.`,`Un pied sur la violette du dessous. L’autre reste sur le bac vert.`],"j.colgado":[`¡Colgado! Sube un pie al cazo verde o a la morada de abajo.`,`Hanging! Get a foot on the green jug or the purple hold below.`,`Suspendu ! Monte un pied sur le bac vert ou sur la violette du dessous.`],"j.manosAntes":[`Primero las manos: pasa del borde y luego písalo.`,`Hands first: get above the lip, then step on it.`,`D’abord les mains : passe le bord, puis pose le pied dessus.`],"j.noLlegas":[`No llegas. Sube antes los pies.`,`Can't reach. Move your feet up first.`,`Trop loin. Monte d'abord les pieds.`],"j.subeAntes":[`No llegas. Sube antes {e}.`,`Can't reach. Move {e} up first.`,`Trop loin. Monte d'abord {e}.`],"j.mueveAntes":[`No llegas. Mueve antes {e}.`,`Can't reach. Move {e} first.`,`Trop loin. Bouge d'abord {e}.`],"j.lejos":[`Demasiado lejos. Busca una presa más cerca.`,`Too far. Look for a closer hold.`,`Trop loin. Cherche une prise plus proche.`],"j.pieAlto":[`Demasiado alto para ese pie. Sube antes el otro pie o una mano.`,`Too high for that foot. Move your other foot or a hand up first.`,`Trop haut pour ce pied. Monte d'abord l'autre pied ou une main.`],"ext.mi":[`la mano izquierda`,`your left hand`,`la main gauche`],"ext.md":[`la mano derecha`,`your right hand`,`la main droite`],"ext.pi":[`el pie izquierdo`,`your left foot`,`le pied gauche`],"ext.pd":[`el pie derecho`,`your right foot`,`le pied droit`],"g.dedo":[`Arrastra {e} hasta la presa marcada.`,`Drag {e} to the marked hold.`,`Glisse {e} jusqu'à la prise marquée.`],"g.tecla":[`Mantén {k}, apunta con el ratón a la presa marcada y suelta.`,`Hold {k}, aim at the marked hold with the mouse and release.`,`Maintiens {k}, vise la prise marquée avec la souris et relâche.`],"g.fin":[`¡Eso es! Si no llegas, sube antes los pies. Ahora tú.`,`That's it! If you can't reach, move your feet up first. Your turn.`,`C'est ça ! Si c'est trop loin, monte d'abord les pieds. À toi.`],"j.tocaCerca":[`Toca cerca de una mano o de un pie y arrastra.`,`Touch near a hand or a foot and drag.`,`Touche près d'une main ou d'un pied et glisse.`],"f.n1":[`<span class="rec">¡Nº 1 del mundo!</span> De {t}.`,`<span class="rec">#1 in the world!</span> Out of {t}.`,`<span class="rec">N° 1 mondial !</span> Sur {t}.`],"f.puesto":[`<span class="rec">Nº {p}</span> del mundo, de {t}.`,`<span class="rec">#{p}</span> in the world, out of {t}.`,`<span class="rec">N° {p}</span> mondial, sur {t}.`],"f.rank":[`Ranking mundial`,`World ranking`,`Classement mondial`],"f.rankDe":[`{t} en total`,`{t} in total`,`{t} au total`],"f.rankNadie":[`Aún no hay tiempos aquí. Sé el primero.`,`No times here yet. Be the first.`,`Pas encore de temps ici. Sois le premier.`],"f.rankNoCarga":[`El ranking no carga ahora.`,`The ranking won't load right now.`,`Le classement ne charge pas pour l’instant.`],"r.titulo":[`REPETICIÓN`,`REPLAY`,`REPLAY`],"r.ver":[`Ver la subida de {n}`,`Watch {n}’s climb`,`Voir la montée de {n}`],"r.cargando":[`Cargando la subida…`,`Loading the climb…`,`Chargement de la montée…`],"r.noCarga":[`Esta subida no carga ahora.`,`This climb won't load right now.`,`Cette montée ne charge pas pour l’instant.`],"r.puesto":[`Nº {p} · {m}`,`No. {p} · {m}`,`N° {p} · {m}`],"r.pausa":[`Pausa`,`Pause`,`Pause`],"r.sigue":[`Seguir`,`Play`,`Lecture`],"r.vel":[`Velocidad`,`Speed`,`Vitesse`],"r.barra":[`Momento de la subida`,`Position in the climb`,`Moment de la montée`],"r.salir":[`Salir`,`Exit`,`Quitter`],"f.yaEsta":[`Tu mejor tiempo ya está en el ranking mundial.`,`Your best time is already in the world ranking.`,`Ton meilleur temps est déjà dans le classement mondial.`],"f.enviando":[`Enviando al ranking mundial…`,`Sending to the world ranking…`,`Envoi au classement mondial…`],"f.salesComo":[`Sales como`,`You appear as`,`Tu apparais comme`],"f.cambiar":[`Cambiar`,`Change`,`Changer`],"f.nombreNoVale":[`Ese nombre no vale. Prueba con otro.`,`That name isn't allowed. Try another.`,`Ce nom n'est pas valable. Essaie-en un autre.`],"f.tiempoNo":[`El ranking no ha aceptado este tiempo.`,`The ranking didn't accept this time.`,`Le classement n'a pas accepté ce temps.`],"f.espera":[`Demasiado seguido. Espera un momento.`,`Too fast. Wait a moment.`,`Trop rapproché. Attends un instant.`],"f.lleno":[`El ranking mundial no admite más gente nueva ahora. Prueba más tarde.`,`The world ranking isn't taking new players right now. Try again later.`,`Le classement mondial n'accepte plus de nouveaux joueurs pour l'instant. Réessaie plus tard.`],"f.noEnvia":[`No se ha podido enviar. Mira tu conexión.`,`Couldn't send. Check your connection.`,`Envoi impossible. Vérifie ta connexion.`],"f.reintentar":[`Reintentar`,`Retry`,`Réessayer`],"f.escribe":[`Escribe un nombre de 2 a 14 letras.`,`Enter a name of 2 to 14 characters.`,`Écris un nom de 2 à 14 caractères.`],"f.fantasmaAhora":[`Tu fantasma ahora es esta subida.`,`This climb is now your ghost.`,`Ton fantôme est maintenant cette montée.`],"f.fantasmaNuevo":[`Subida grabada: la próxima vez verás tu fantasma.`,`Climb recorded: next time you'll see your ghost.`,`Montée enregistrée : la prochaine fois, tu verras ton fantôme.`],"f.record":[`<span class="rec">¡Nuevo récord!</span> Mejoras {s} s.`,`<span class="rec">New record!</span> {s} s faster.`,`<span class="rec">Nouveau record !</span> Tu gagnes {s} s.`],"f.primero":[`<span class="rec">Primer tiempo guardado.</span> Ahora, a bajarlo.`,`<span class="rec">First time saved.</span> Now beat it.`,`<span class="rec">Premier temps enregistré.</span> Maintenant, bats-le.`],"f.igual":[`Has igualado tu mejor tiempo: {t}.`,`You matched your best time: {t}.`,`Tu as égalé ton meilleur temps : {t}.`],"f.falta":[`Tu mejor tiempo sigue siendo {t}. Te han faltado {s} s.`,`Your best time is still {t}. You were {s} s short.`,`Ton meilleur temps reste {t}. Il t'a manqué {s} s.`],"j.nivel":[`Nivel`,`Level`,`Niveau`],"j.sigNivel":[`Nivel {n}: {v} ▶`,`Level {n}: {v} ▶`,`Niveau {n} : {v} ▶`],"j.modoDe":[`Modo {m}`,`{m} mode`,`Mode {m}`],"modo.arcade":[`No te cansas nunca: solo cuenta el crono.`,`You never get tired: only the clock counts.`,`Tu ne fatigues jamais : seul le chrono compte.`],"modo.medio":[`Te cansas, pero menos. Aún puedes caerte si no paras.`,`You get tired, but less. You can still fall if you don't stop.`,`Tu fatigues, mais moins. Tu peux encore tomber si tu ne t'arrêtes pas.`],"modo.simulacion":[`Cansancio de verdad: mide las fuerzas o te caes.`,`Real fatigue: pace yourself or you fall.`,`Fatigue réelle : dose tes forces ou tu tombes.`],"e.desplome":[`Desplome: cansa más`,`Overhang: tires you more`,`Dévers : fatigue plus`],"e.placa":[`Placa: cansa menos`,`Slab: tires you less`,`Dalle : fatigue moins`],"e.lento":[` · lento, es desplome`,` · slow, it's an overhang`,` · lent, c'est du dévers`],"e.rapido":[` · rápido, es placa`,` · fast, it's a slab`,` · rapide, c'est de la dalle`],"e.descansa":[`Descansando ▲`,`Resting ▲`,`Repos ▲`],"e.rodilla":[` · rodilla empotrada`,` · kneebar`,` · genou coincé`],"e.cazo":[` · cazo: recuperas más`,` · jug: you recover more`,` · bac : tu récupères plus`],"e.sinPies":[`Colgado de los brazos: sube los pies ▼`,`Hanging from your arms: get your feet up ▼`,`Suspendu par les bras : monte les pieds ▼`],"e.techo":[`Pies en el techo: aún cuelgas de los brazos ▼`,`Feet on the roof: still hanging from your arms ▼`,`Pieds au toit : tu tiens encore par les bras ▼`],"e.unPie":[`Un pie en el aire: súbelo también ▼`,`One foot in the air: get it up too ▼`,`Un pied en l’air : monte-le aussi ▼`],"e.colgado":[`Colgado: sigues gastando ▼`,`Hanging: still draining ▼`,`Suspendu : tu dépenses encore ▼`],"e.saltoFalta":[`Salto: gasta {n} %. Aún no te llega: descansa`,`Jump: costs {n}%. Not enough yet: rest`,`Saut : coûte {n} %. Pas encore assez : repose-toi`],"e.saltoListoN":[`Salto listo (gasta {n} %): apunta al cazo que late y suelta`,`Jump ready (costs {n}%): aim at the pulsing jug and release`,`Saut prêt (coûte {n} %) : vise le bac qui clignote et relâche`],"e.patadaLista":[`Patada lista: apunta con el pie a la placa roja y suelta`,`Kick ready: aim your foot at the red pad and release`,`Coup de pied prêt : vise la plaque rouge avec le pied et relâche`],"e.patadaListaN":[`Patada lista (gasta {n} %): pie a la placa roja`,`Kick ready (costs {n}%): foot to the red pad`,`Coup de pied prêt (coûte {n} %) : pied sur la plaque rouge`],"e.patadaFalta":[`Sin aguante para la patada ({n} %): descansa antes`,`Not enough stamina to kick ({n}%): rest first`,`Pas assez d'endurance pour le coup de pied ({n} %) : repose-toi`],"e.saltoListo":[`Salto listo: apunta al cazo que late y suelta`,`Jump ready: aim at the pulsing jug and release`,`Saut prêt : vise le bac qui clignote et relâche`],"pared.salida":[`SALIDA`,`START`,`DÉPART`],"pared.gimnasio":[`ROCÓDROMO`,`CLIMBING GYM`,`SALLE D'ESCALADE`],"pared.lema":[`SUBE · CAE · REPITE`,`CLIMB · FALL · REPEAT`,`GRIMPE · TOMBE · RECOMMENCE`],"tramo.VERTICAL":[`VERTICAL`,`VERTICAL`,`VERTICAL`],"tramo.DESPLOME":[`DESPLOME`,`OVERHANG`,`DÉVERS`],"tramo.PLACA":[`PLACA`,`SLAB`,`DALLE`],"tramo.DESPLOME FUERTE":[`DESPLOME FUERTE`,`STEEP OVERHANG`,`GROS DÉVERS`],"tramo.MURO FINAL":[`MURO FINAL`,`FINAL WALL`,`MUR FINAL`],"tramo.TECHO":[`TECHO`,`ROOF`,`TOIT`],"tramo.VISERA":[`VISERA`,`ROOF LIP`,`CASQUETTE`],"m.lema":[`ESCALADA CONTRARRELOJ`,`TIME-TRIAL CLIMBING`,`ESCALADE CONTRE LA MONTRE`],"m.pulsa":[`PULSA PARA EMPEZAR`,`PRESS TO START`,`APPUIE POUR COMMENCER`],"m.toca":[`TOCA PARA EMPEZAR`,`TAP TO START`,`TOUCHE POUR COMMENCER`],"m.viasHechas":[`Vías encadenadas`,`Routes sent`,`Voies enchaînées`],"m.viaElegida":[`VÍA ELEGIDA`,`SELECTED ROUTE`,`VOIE CHOISIE`],"m.niveles":[`NIVELES`,`LEVELS`,`NIVEAUX`],"m.sector":[`SECTOR {n} · {s}`,`SECTOR {n} · {s}`,`SECTEUR {n} · {s}`],"m.sectorAntes":[`Sector anterior`,`Previous sector`,`Secteur précédent`],"m.sectorDespues":[`Sector siguiente`,`Next sector`,`Secteur suivant`],"m.pronto":[`PRONTO`,`SOON`,`BIENTÔT`],"m.nueva":[`NUEVA`,`NEW`,`NOUVELLE`],"m.novedad":[`NOVEDAD · VÍA NUEVA`,`NEW ROUTE`,`NOUVELLE VOIE`],"m.modo":[`MODO`,`MODE`,`MODE`],"m.cadaModo":[`Cada modo tiene su ranking`,`Each mode has its own ranking`,`Chaque mode a son classement`],"m.escalar":[`ESCALAR`,`CLIMB`,`GRIMPER`],"m.como":[`CÓMO SE JUEGA`,`HOW TO PLAY`,`COMMENT JOUER`],"m.records":[`RÉCORDS`,`RECORDS`,`RECORDS`],"m.ranking":[`RANKING`,`RANKING`,`CLASSEMENT`],"m.rankingMundial":[`RANKING MUNDIAL`,`WORLD RANKING`,`CLASSEMENT MONDIAL`],"m.personaje":[`PERSONAJE`,`CHARACTER`,`PERSONNAGE`],"m.ajustes":[`AJUSTES`,`SETTINGS`,`RÉGLAGES`],"m.volver":[`Volver`,`Back`,`Retour`],"m.azar":[`Colores al azar`,`Random colors`,`Couleurs au hasard`],"m.azarT":[`Colores y formas al azar`,`Random colors and shapes`,`Couleurs et formes au hasard`],"m.original":[`Volver al original`,`Back to the original`,`Revenir à l'original`],"m.originalT":[`Volver al escalador de partida`,`Back to the starting climber`,`Revenir au grimpeur de départ`],"m.listo":[`LISTO`,`DONE`,`TERMINÉ`],"m.mundo":[`MUNDO`,`WORLD`,`MONDE`],"m.tuyos":[`TUYOS`,`YOURS`,`PERSO`],"m.escalarEsta":[`ESCALAR ESTA VÍA`,`CLIMB THIS ROUTE`,`GRIMPER CETTE VOIE`],"m.nivelMayus":[`NIVEL`,`LEVEL`,`NIVEAU`],"m.tuRecord":[`Tu récord`,`Your record`,`Ton record`],"m.sinTop":[`Todavía no has hecho TOP en esta vía en modo {m}.`,`You haven't topped this route in {m} mode yet.`,`Tu n'as pas encore fait TOP sur cette voie en mode {m}.`],"m.tu":[`Tú`,`You`,`Toi`],"m.cargando":[`Cargando el ranking mundial…`,`Loading the world ranking…`,`Chargement du classement mondial…`],"m.noCarga":[`No se ha podido cargar el ranking. Mira tu conexión.`,`Couldn't load the ranking. Check your connection.`,`Impossible de charger le classement. Vérifie ta connexion.`],"m.nadie":[`Nadie ha hecho TOP todavía en modo {m}. Sé el primero.`,`Nobody has topped it in {m} mode yet. Be the first.`,`Personne n'a encore fait TOP en mode {m}. Sois le premier.`],"m.puesto":[`nº {p} de {t}`,`#{p} of {t}`,`n° {p} sur {t}`],"m.noEstas":[`Aún no estás en este ranking`,`You're not in this ranking yet`,`Tu n'es pas encore dans ce classement`],"m.tuNick":[`Tu nick`,`Your nickname`,`Ton pseudo`],"m.mejorDe":[`Tu mejor tiempo: {t}`,`Your best time: {t}`,`Ton meilleur temps : {t}`],"m.aunSinTiempo":[`Aún sin tiempo`,`No time yet`,`Pas encore de temps`],"m.dato":[`{m} m · desplome de {g}°`,`{m} m · {g}° overhang`,`{m} m · dévers de {g}°`],"m.sinTiempo":[`sin tiempo`,`no time`,`aucun temps`],"m.sinNada":[`Sin nada`,`Nothing`,`Rien`],"m.soloAqui":[`Solo en este dispositivo`,`On this device only`,`Sur cet appareil uniquement`],"m.nickPieMundo":[`Así sales en el ranking mundial: con tu nombre y tu bandera.`,`This is how you appear in the world ranking: name and flag.`,`Ton nom et ton drapeau dans le classement mondial.`],"m.nickPieLocal":[`El nick se guarda solo en este dispositivo.`,`Your nickname is only saved on this device.`,`Ton pseudo est enregistré uniquement sur cet appareil.`],"m.tuPaisRanking":[`Tu país en el ranking`,`Your country in the ranking`,`Ton pays dans le classement`],"m.guardar":[`GUARDAR`,`SAVE`,`ENREGISTRER`],"m.idioma":[`Idioma`,`Language`,`Langue`],"m.sonido":[`Sonido`,`Sound`,`Son`],"m.musica":[`Música del menú`,`Menu music`,`Musique du menu`],"m.fantasma":[`Fantasma de tu mejor subida`,`Ghost of your best climb`,`Fantôme de ta meilleure montée`],"m.borrar":[`Borrar mis datos del ranking`,`Delete my ranking data`,`Effacer mes données du classement`],"m.borra1":[`¿Seguro?`,`Sure?`,`Sûr ?`],"m.borra2":[`Borrando…`,`Deleting…`,`Suppression…`],"m.borra3":[`Borrados`,`Deleted`,`Effacées`],"m.borra4":[`No se ha podido`,`Failed`,`Échec`],"m.priv":[`Ranking mundial: solo se guardan tu nombre, tu país si lo eliges, tus tiempos y la repetición de tus mejores subidas. Sin email, sin cuenta y sin publicidad. Los borras aquí cuando quieras.`,`World ranking: only your name, your country if you choose one, your times and the replay of your best climbs are stored. No email, no account, no ads. You can delete them here anytime.`,`Classement mondial : seuls ton nom, ton pays si tu le choisis, tes temps et le replay de tes meilleures montées sont enregistrés. Ni e-mail, ni compte, ni pub. Efface-les ici quand tu veux.`],"m.privMas":[`Privacidad y condiciones`,`Privacy and terms`,`Confidentialité et conditions`],"m.publi":[`Publicidad`,`Advertisement`,`Publicité`],"m.derechos":[`© 2026 BlocTop · Todos los derechos reservados`,`© 2026 BlocTop · All rights reserved`,`© 2026 BlocTop · Tous droits réservés`],"copia.titulo":[`Esta no es la página de BlocTop`,`This isn’t the BlocTop site`,`Ce n’est pas le site de BlocTop`],"copia.texto":[`BlocTop solo se juega en bloctop.com, y es gratis. Lo que ves aquí está puesto sin permiso.`,`BlocTop is only played at bloctop.com, and it’s free. What you see here was put up without permission.`,`BlocTop se joue uniquement sur bloctop.com, et c’est gratuit. Ce que tu vois ici a été mis en ligne sans autorisation.`],"copia.boton":[`Jugar en bloctop.com`,`Play at bloctop.com`,`Jouer sur bloctop.com`],"ay.mover":[`Mover`,`Moving`,`Bouger`],"ay.dedo1":[`Toca <b>cerca</b> de una mano o de un pie y <b>arrastra</b>: se mueve contigo. Suéltala sobre una presa. Se mueve <b>una</b> extremidad cada vez.`,`Touch <b>near</b> a hand or a foot and <b>drag</b>: it moves with you. Let go on a hold. You move <b>one</b> limb at a time.`,`Touche <b>près</b> d'une main ou d'un pied et <b>glisse</b> : il te suit. Relâche sur une prise. Tu bouges <b>un</b> membre à la fois.`],"ay.dedo2":[`No hace falta tocar justo encima: toca <b>al lado</b> y el dedo no tapa la mano ni la presa. Arriba a la izquierda mueves la mano izquierda; abajo a la derecha, el pie derecho.`,`No need to touch right on it: touch <b>beside</b> it and your finger won't cover the hand or the hold. Top left moves the left hand; bottom right, the right foot.`,`Pas besoin de toucher pile dessus : touche <b>à côté</b> et ton doigt ne cache ni la main ni la prise. En haut à gauche, tu bouges la main gauche ; en bas à droite, le pied droit.`],"ay.raton":[`Mantén un botón para mover <b>una</b> extremidad, llévala con el ratón a una presa y suelta.`,`Hold a button to move <b>one</b> limb, drag it with the mouse to a hold and release.`,`Maintiens un bouton pour bouger <b>un</b> membre, amène-le avec la souris sur une prise et relâche.`],"ay.pies":[`<b>Sube también los pies</b>: si no, las manos no llegan. Acabas con las dos manos en la presa amarilla.`,`<b>Move your feet up too</b>: otherwise your hands won't reach. Finish with both hands on the yellow hold.`,`<b>Monte aussi les pieds</b> : sinon, les mains n'arrivent pas. Tu finis avec les deux mains sur la prise jaune.`],"ay.aguante":[`Aguante`,`Stamina`,`Endurance`],"ay.ag1":[`Colgado <b>siempre gastas</b>. Solo recuperas si paras un momento con los brazos estirados y los pies bien apoyados. En desplome cansa más; en placa, menos.`,`Hanging <b>always drains</b> stamina. You only recover if you stop for a moment with straight arms and feet well placed. Overhangs tire you more; slabs, less.`,`Suspendu, tu <b>dépenses toujours</b>. Tu ne récupères que si tu t'arrêtes un instant, bras tendus et pieds bien posés. Le dévers fatigue plus ; la dalle, moins.`],"ay.ag2":[`Depende del <b>modo</b>: en <b>Arcade</b> no te cansas, en <b>Medio</b> te cansas menos y en <b>Simulación</b> es de verdad. Cada modo tiene su ranking.`,`It depends on the <b>mode</b>: in <b>Arcade</b> you never tire, in <b>Medium</b> you tire less and in <b>Simulation</b> it's the real thing. Each mode has its own ranking.`,`Ça dépend du <b>mode</b> : en <b>Arcade</b> tu ne fatigues pas, en <b>Moyen</b> tu fatigues moins et en <b>Simulation</b> c'est pour de vrai. Chaque mode a son classement.`],"ay.presas":[`Presas`,`Holds`,`Prises`],"ay.p.naranja":[`<b>Naranja</b> normal`,`<b>Orange</b> regular`,`<b>Orange</b> normale`],"ay.p.rosa":[`<b>Rosa</b> pequeña: cansa más`,`<b>Pink</b> small: tires you more`,`<b>Rose</b> petite : fatigue plus`],"ay.p.cazo":[`<b>Verde grande</b> cazo: descansas mejor`,`<b>Big green</b> jug: you rest better`,`<b>Grosse verte</b> bac : tu te reposes mieux`],"ay.p.repisa":[`<b>Repisa verde</b> de pie en ella llenas la barra`,`<b>Green ledge</b> stand on it to refill the bar`,`<b>Vire verte</b> debout dessus, tu remplis la barre`],"ay.p.aro":[`<b>Aro azul</b> lanzamiento: dos manos, apunta al cazo y suelta`,`<b>Blue ring</b> dyno: both hands, aim at the jug and release`,`<b>Anneau bleu</b> jeté : deux mains, vise le bac et relâche`],"ay.p.canto":[`<b>Morada</b> presa de techo: con las dos manos te quedas colgado; los pies, a las del techo`,`<b>Purple</b> roof hold: both hands and you hang; feet go on the roof ones`,`<b>Violette</b> prise de toit : deux mains et tu es suspendu ; les pieds, sur celles du toit`],"ay.p.fisura":[`<b>Fisura</b> la ranura entre dos tablones: empotra manos y pies a cualquier altura`,`<b>Crack</b> the slot between two boards: jam hands and feet at any height`,`<b>Fissure</b> la fente entre deux planches : coince mains et pieds à toute hauteur`],"ay.p.patada":[`<b>Placa roja</b> patada: dos manos en las regletas del aro rojo, apunta con el pie y suelta`,`<b>Red pad</b> kick: both hands on the red-ringed crimps, aim your foot and release`,`<b>Plaque rouge</b> coup de pied : deux mains sur les réglettes au cercle rouge, vise avec le pied et relâche`],"ay.p.top":[`<b>Amarilla</b> el TOP`,`<b>Yellow</b> the TOP`,`<b>Jaune</b> le TOP`],"pais.sin":[`Sin país`,`No country`,`Sans pays`],"pais.elige":[`Elige tu país`,`Choose your country`,`Choisis ton pays`],"pais.habituales":[`Más habituales`,`Most common`,`Les plus courants`],"pais.todos":[`Todos los países`,`All countries`,`Tous les pays`]},t2={id:`rocodromo`,nivel:1,nombre:K(`La Clásica`,`The Classic`,`La Classique`),via:K(`VÍA 1`,`ROUTE 1`,`VOIE 1`),grado:`6a`,ficha:{resumen:K(`Tu primera vía. Sube hasta el TOP lo más rápido que puedas.`,`Your first route. Climb to the TOP as fast as you can.`,`Ta première voie. Grimpe jusqu'au TOP le plus vite possible.`),filas:[{icono:`dedo`,titulo:K(`Toca cerca y arrastra`,`Touch nearby and drag`,`Touche à côté et glisse`),txt:K(`Toca cerca de una mano o de un pie y arrastra: se mueve contigo. Suéltala en una presa naranja.`,`Touch near a hand or a foot and drag: it moves with you. Let go on an orange hold.`,`Touche près d'une main ou d'un pied et glisse : il te suit. Relâche sur une prise orange.`)},{icono:`pies`,titulo:K(`Sube también los pies`,`Move your feet up too`,`Monte aussi les pieds`),txt:K(`Brillan las presas a las que llegas. Si no subes los pies, las manos no alcanzan.`,`Holds you can reach light up. If you don't move your feet up, your hands won't reach.`,`Les prises à ta portée s'allument. Si tu ne montes pas les pieds, les mains n'arrivent pas.`)},{icono:`rosa`,titulo:K(`Presas rosas`,`Pink holds`,`Prises roses`),txt:K(`Son pequeñas y cansan más. La salida son las verdes.`,`They're small and tire you more. The start holds are the green ones.`,`Elles sont petites et fatiguent plus. Le départ, ce sont les vertes.`)},{icono:`barra`,titulo:K(`Aguante`,`Stamina`,`Endurance`),txt:K(`Colgado siempre gastas. Solo recuperas si paras un momento con los brazos estirados y los pies bien apoyados.`,`Hanging always drains stamina. You only recover if you stop for a moment with straight arms and feet well placed.`,`Suspendu, tu dépenses toujours. Tu ne récupères que si tu t'arrêtes un instant, bras tendus et pieds bien posés.`)},{icono:`desplome`,titulo:K(`Desplome y placa`,`Overhang and slab`,`Dévers et dalle`),txt:K(`En desplome te cansas más. En placa, menos.`,`On an overhang you tire faster. On a slab, slower.`,`En dévers tu fatigues plus. En dalle, moins.`)},{icono:`top`,titulo:K(`El TOP`,`The TOP`,`Le TOP`),txt:K(`Acabas con las dos manos en la presa amarilla.`,`Finish with both hands on the yellow hold.`,`Tu finis avec les deux mains sur la prise jaune.`)}]},semilla:20261225,pared:{ancho:9,alto:14,topY:9.9,sector:2.7},tramos:[{desde:0,hasta:3.1,grados:0,nombre:`VERTICAL`},{desde:3.1,hasta:5.5,grados:10,nombre:`DESPLOME`},{desde:5.5,hasta:7.5,grados:-7,nombre:`PLACA`},{desde:7.5,hasta:11.4,grados:15,nombre:`DESPLOME FUERTE`}],colores:{fondo:2435637,pared:0xd6dadd,azul:2776476,oscuro:4871522,canto:0xa8997f,volumen:[2830392,0xf1f3f5],presa:0xff6a1a,presaPequena:0xe64980,presaInicio:4243543,presaTop:0xffd43b},pintura:[{color:2776476,puntos:[[-2.7,.4],[-2.7,3.4],[2.7,8.6],[2.7,5.9]]},{color:0xf4f6f7,puntos:[[-2.7,.22],[-2.7,.4],[2.7,5.9],[2.7,5.72]]},{color:4871522,puntos:[[2.7,0],[2.7,2.9],[.7,0]]},{color:4871522,puntos:[[-2.7,6.6],[-2.7,11.4],[-.2,11.4]]},{color:2776476,puntos:[[2.7,9.7],[2.7,11.4],[1.2,11.4]]}]},n2={id:`rocodromo-2`,nivel:2,nombre:K(`La Horquilla`,`The Hairpin`,`L'Épingle`),via:K(`VÍA 2`,`ROUTE 2`,`VOIE 2`),grado:`6b`,semilla:20261226,lema:K(`LA HORQUILLA · 6b`,`THE HAIRPIN · 6b`,`L'ÉPINGLE · 6b`),ayuda:[K(`La vía sube, cruza a la derecha, sube y vuelve a cruzar. Más larga y con un desplome de 20°.`,`The route goes up, crosses right, goes up and crosses back. Longer, with a 20° overhang.`,`La voie monte, traverse à droite, monte et retraverse. Plus longue, avec un dévers de 20°.`),K(`<b style="color:#8ce99a">Verde grande</b>: cazo. Agarrado a uno gastas menos y descansas mejor.`,`<b style="color:#8ce99a">Big green</b>: jug. Holding one drains less and you rest better.`,`<b style="color:#8ce99a">Grosse verte</b> : bac. Accroché à un bac, tu dépenses moins et tu te reposes mieux.`),K(`<b style="color:#66d9e8">Aro azul</b>: lanzamiento. Pon las <b>dos manos</b> en él, apunta al cazo de arriba (late en azul) y suelta. Te saltas media subida, pero gasta mucho aguante.`,`<b style="color:#66d9e8">Blue ring</b>: dyno. Put <b>both hands</b> on it, aim at the jug above (it pulses blue) and release. You skip half the climb, but it costs a lot of stamina.`,`<b style="color:#66d9e8">Anneau bleu</b> : jeté. Mets les <b>deux mains</b> dessus, vise le bac du haut (il clignote en bleu) et relâche. Tu sautes la moitié de la montée, mais ça coûte beaucoup d'endurance.`),K(`Sin fuerzas para el salto, te caes. <b>Descansa antes</b> o sube escalando: tú eliges.`,`Without enough strength for the jump, you fall. <b>Rest first</b> or climb it instead: your call.`,`Sans assez de forces pour le saut, tu tombes. <b>Repose-toi avant</b> ou monte en grimpant : à toi de choisir.`)],ficha:{resumen:K(`Sube, cruza a la derecha, sube y vuelve a cruzar. Más larga y con un desplome de 20°.`,`Up, cross right, up and cross back. Longer, with a 20° overhang.`,`Monte, traverse à droite, monte et retraverse. Plus longue, avec un dévers de 20°.`),filas:[{icono:`cazo`,titulo:K(`Verde grande: cazo`,`Big green: jug`,`Grosse verte : bac`),txt:K(`Agarrado a uno gastas menos y descansas mejor.`,`Holding one drains less and you rest better.`,`Accroché à un bac, tu dépenses moins et tu te reposes mieux.`)},{icono:`aro`,titulo:K(`Aro azul: lanzamiento`,`Blue ring: dyno`,`Anneau bleu : jeté`),txt:K(`Pon las dos manos en él, apunta al cazo de arriba (late en azul) y suelta. Te saltas media subida, pero gasta mucho aguante.`,`Put both hands on it, aim at the jug above (it pulses blue) and release. You skip half the climb, but it costs a lot of stamina.`,`Mets les deux mains dessus, vise le bac du haut (il clignote en bleu) et relâche. Tu sautes la moitié de la montée, mais ça coûte beaucoup d'endurance.`)},{icono:`barra`,titulo:K(`Guarda fuerzas`,`Save your strength`,`Garde des forces`),txt:K(`Sin fuerzas para el salto, te caes. Descansa antes o sube escalando: tú eliges.`,`Without enough strength for the jump, you fall. Rest first or climb it instead: your call.`,`Sans assez de forces pour le saut, tu tombes. Repose-toi avant ou monte en grimpant : à toi de choisir.`)}]},resumen:K(`Más larga, con un desplome de 20°.`,`Longer, with a 20° overhang.`,`Plus longue, avec un dévers de 20°.`),pistas:[{icono:`cazo`,txt:K(`<b>Cazo</b>: agarrado a él descansas`,`<b>Jug</b>: hold it and you rest`,`<b>Bac</b> : accroché, tu te reposes`)},{icono:`aro`,txt:K(`<b>Aro azul</b>: dos manos en él y saltas. Gasta mucho`,`<b>Blue ring</b>: both hands on it and you jump. Costs a lot`,`<b>Anneau bleu</b> : deux mains dessus et tu sautes. Coûte cher`)}],pared:{ancho:9,alto:16,topY:11.7,sector:2.7},tramos:[{desde:0,hasta:2.6,grados:0,nombre:`VERTICAL`},{desde:2.6,hasta:5.4,grados:12,nombre:`DESPLOME`},{desde:5.4,hasta:7.2,grados:-8,nombre:`PLACA`},{desde:7.2,hasta:10.2,grados:20,nombre:`DESPLOME FUERTE`},{desde:10.2,hasta:13.2,grados:0,nombre:`MURO FINAL`}],colores:{...t2.colores,azul:4864670,oscuro:4146772},pintura:[{color:4864670,puntos:[[2.7,.3],[2.7,3.3],[-2.7,7.6],[-2.7,4.9]]},{color:0xf4f6f7,puntos:[[2.7,.12],[2.7,.3],[-2.7,4.9],[-2.7,4.72]]},{color:4146772,puntos:[[-2.7,0],[-2.7,2.7],[-.9,0]]},{color:4864670,puntos:[[-2.7,9.3],[-2.7,13.2],[.6,13.2]]},{color:4146772,puntos:[[2.7,8],[2.7,13.2],[1.5,13.2]]}],trazar(e,t){let n=e=>e%3==1?`cazo`:`normal`,r=e.salida(-1.4);return e.pon(1.75,6.7,`cazo`,`c`),e.linea(`c`,[[-1.4,2.42],[-1.4,2.95]],{paso:[.36,.42],zig:[.2,.3]}),e.salto(`s1`,-.8,3.3,-.7,5.4),e.linea(`a1`,[[-1.6,3.2],[-1.65,5.5]],{paso:[.38,.45],zig:[.2,.3],tipo:n,lado:-1}),e.travesia(`c`,-1.5,1.1,5.75,6.65),e.linea(`c`,[[1.35,5.95],[1.4,7.1]],{paso:[.38,.44],zig:[.18,.26]}),e.salto(`s2`,.85,7.55,.7,9.8),e.linea(`a2`,[[1.6,7.4],[1.65,10.15]],{paso:[.38,.45],zig:[.2,.3],tipo:n}),e.travesia(`c`,1.5,-.6,10.4,11.3),e.linea(`c`,[[-.85,10.5],[-.8,t.topY-.36]],{paso:[.36,.44],zig:[.2,.3]}),{inicio:r,top:e.pon(-.8,t.topY,`top`)}}},r2={id:`rocodromo-3`,nivel:3,nombre:K(`El Techo`,`The Roof`,`Le Toit`),via:K(`VÍA 3`,`ROUTE 3`,`VOIE 3`),grado:`7a`,semilla:20261227,lema:K(`EL TECHO · 7a`,`THE ROOF · 7a`,`LE TOIT · 7a`),ayuda:[K(`El más duro. El TOP está arriba a la derecha y hay un techo de 26° en medio.`,`The hardest. The TOP is up on the right and there's a 26° roof in the middle.`,`La plus dure. Le TOP est en haut à droite et il y a un toit de 26° au milieu.`),K(`Tres maneras de subir cada tramo: el rodeo con <b style="color:#8ce99a">cazos</b> (largo y seguro), la línea recta (corta, con presas <b style="color:#f783ac">rosas</b>) o el <b style="color:#66d9e8">lanzamiento</b> (el más rápido y el que más gasta).`,`Three ways up each section: the detour on <b style="color:#8ce99a">jugs</b> (long and safe), the straight line (short, on <b style="color:#f783ac">pink</b> holds) or the <b style="color:#66d9e8">dyno</b> (the fastest and the most costly).`,`Trois façons de passer chaque section : le détour par les <b style="color:#8ce99a">bacs</b> (long et sûr), la ligne droite (courte, avec des prises <b style="color:#f783ac">roses</b>) ou le <b style="color:#66d9e8">jeté</b> (le plus rapide et le plus coûteux).`),K(`En la placa de en medio puedes cruzar de un lado a otro para cambiar de camino.`,`On the middle slab you can cross from one side to the other to switch paths.`,`Sur la dalle du milieu, tu peux traverser d'un côté à l'autre pour changer de chemin.`),K(`<b style="color:#8ce99a">Repisa verde</b> (a la izquierda de la placa): con los dos pies en ella llenas la barra rápido. Queda lejos: ir cuesta tiempo.`,`<b style="color:#8ce99a">Green ledge</b> (left of the slab): with both feet on it the bar refills fast. It's far away: going there costs time.`,`<b style="color:#8ce99a">Vire verte</b> (à gauche de la dalle) : avec les deux pieds dessus, la barre se remplit vite. Elle est loin : y aller coûte du temps.`)],ficha:{resumen:K(`El más duro. El TOP está arriba a la derecha y hay un techo de 26° en medio.`,`The hardest. The TOP is up on the right and there's a 26° roof in the middle.`,`La plus dure. Le TOP est en haut à droite et il y a un toit de 26° au milieu.`),filas:[{grupo:K(`Tres maneras de subir cada tramo`,`Three ways up each section`,`Trois façons de passer chaque section`)},{icono:`cazo`,titulo:K(`El rodeo con cazos`,`The detour on jugs`,`Le détour par les bacs`),txt:K(`Largo y seguro.`,`Long and safe.`,`Long et sûr.`)},{icono:`rosa`,titulo:K(`La línea recta`,`The straight line`,`La ligne droite`),txt:K(`Corta, con presas rosas.`,`Short, on pink holds.`,`Courte, avec des prises roses.`)},{icono:`aro`,titulo:K(`El lanzamiento`,`The dyno`,`Le jeté`),txt:K(`El más rápido y el que más gasta.`,`The fastest and the most costly.`,`Le plus rapide et le plus coûteux.`)},{grupo:K(`Además`,`Also`,`En plus`)},{icono:`cruce`,titulo:K(`Cambia de camino`,`Switch paths`,`Change de chemin`),txt:K(`En la placa de en medio puedes cruzar de un lado a otro.`,`On the middle slab you can cross from one side to the other.`,`Sur la dalle du milieu, tu peux traverser d'un côté à l'autre.`)},{icono:`repisa`,titulo:K(`Repisa verde`,`Green ledge`,`Vire verte`),txt:K(`A la izquierda de la placa. Con los dos pies en ella llenas la barra rápido. Queda lejos: ir cuesta tiempo.`,`Left of the slab. With both feet on it the bar refills fast. It's far away: going there costs time.`,`À gauche de la dalle. Avec les deux pieds dessus, la barre se remplit vite. Elle est loin : y aller coûte du temps.`)}]},resumen:K(`El más duro: techo de 26° y tres maneras de subir.`,`The hardest: a 26° roof and three ways up.`,`La plus dure : toit de 26° et trois façons de monter.`),pistas:[{icono:`cazo`,txt:K(`Por los <b>cazos</b>: largo y seguro`,`On the <b>jugs</b>: long and safe`,`Par les <b>bacs</b> : long et sûr`)},{icono:`rosa`,txt:K(`Por las <b>rosas</b>: recto y duro`,`On the <b>pinks</b>: straight and hard`,`Par les <b>roses</b> : droit et dur`)},{icono:`aro`,txt:K(`<b>Aro azul</b>: salto, lo más rápido`,`<b>Blue ring</b>: jump, the fastest`,`<b>Anneau bleu</b> : saut, le plus rapide`)},{icono:`repisa`,txt:K(`<b>Repisa</b>: de pie en ella recuperas`,`<b>Ledge</b>: stand on it to recover`,`<b>Vire</b> : debout dessus, tu récupères`)}],pared:{ancho:9,alto:18,topY:13.3,sector:2.7},tramos:[{desde:0,hasta:2.3,grados:0,nombre:`VERTICAL`},{desde:2.3,hasta:4.7,grados:10,nombre:`DESPLOME`},{desde:4.7,hasta:7.5,grados:18,nombre:`DESPLOME FUERTE`},{desde:7.5,hasta:9.2,grados:-10,nombre:`PLACA`},{desde:9.2,hasta:11.7,grados:26,nombre:`TECHO`},{desde:11.7,hasta:14.8,grados:4,nombre:`MURO FINAL`}],colores:{...t2.colores,azul:2303790,oscuro:6055024,volumen:[0xf1f3f5,0xf1f3f5]},pintura:[{color:2303790,puntos:[[-2.7,.5],[-2.7,3.2],[2.7,7.4],[2.7,4.7]]},{color:0xf4f6f7,puntos:[[-2.7,.32],[-2.7,.5],[2.7,4.7],[2.7,4.52]]},{color:2303790,puntos:[[-2.7,9.2],[2.7,9.2],[2.7,11.7],[-2.7,11.7]]},{color:0xf4f6f7,puntos:[[-2.7,9.2],[2.7,9.2],[2.7,9.32],[-2.7,9.32]]},{color:6055024,puntos:[[2.7,0],[2.7,2.4],[1,0]]},{color:6055024,puntos:[[-2.7,12.6],[-2.7,14.8],[.4,14.8]]}],trazar(e,t){let n=e=>e%3==1?`cazo`:`normal`,r=e=>(t,n)=>n()<e?`pequena`:`normal`,i=e.salida(0);return e.pon(.05,4.55,`cazo`,`c`),e.pon(-2.15,8,`repisa`,`c`),e.pon(1.97,9,`cazo`,`c`),e.linea(`c`,[[0,2.42],[.1,4.25]],{paso:[.38,.45],zig:[.2,.3]}),e.salto(`s1`,.85,4.95,.95,7.15),e.linea(`n1`,[[.05,4.95],[.1,7.5]],{paso:[.42,.48],zig:[.2,.3],tipo:r(.4)}),e.linea(`i1`,[[-.55,4.8],[-1.95,6],[-1.6,7.55]],{paso:[.37,.44],zig:[.18,.27],tipo:n,lado:-1}),e.travesia(`c`,-1.6,1.6,7.85,8.75),e.salto(`s2`,.55,9.35,.95,11.55),e.linea(`n2`,[[1.9,9.35],[1.85,11.75]],{paso:[.4,.46],zig:[.18,.26],tipo:r(.2)}),e.linea(`i2`,[[-1.8,9.15],[-1.9,11.8]],{paso:[.37,.44],zig:[.18,.26],tipo:n,lado:-1}),e.travesia(`i2`,-1.8,1.2,12,12.9),e.linea(`c`,[[1.6,12.1],[1.55,t.topY-.36]],{paso:[.36,.44],zig:[.2,.3]}),{inicio:i,top:e.pon(1.55,t.topY,`top`)}}},i2=10.3,a2={id:`rocodromo-4`,nivel:4,nombre:K(`La Visera`,`The Lip`,`La Casquette`),via:K(`VÍA 4`,`ROUTE 4`,`VOIE 4`),grado:`7a+`,semilla:20261228,lema:K(`LA VISERA · 7a+`,`THE LIP · 7a+`,`LA CASQUETTE · 7a+`),ayuda:[K(`Más dura que El Techo. Arriba hay una visera de 50°: el borde de un techo.`,`Harder than The Roof. Up high there's a 50° lip: the edge of a roof.`,`Plus dure que Le Toit. En haut, il y a une casquette de 50° : le bord d'un toit.`),K(`<b style="color:#b197fc">Moradas</b>: las presas de la visera. Con las <b>dos manos</b> en ellas los pies se sueltan y te quedas <b>colgado de los brazos</b>.`,`<b style="color:#b197fc">Purple</b>: the roof holds. With <b>both hands</b> on them your feet cut loose and you're left <b>hanging from your arms</b>.`,`<b style="color:#b197fc">Violettes</b> : les prises de la casquette. Avec les <b>deux mains</b> dessus, tes pieds lâchent et tu restes <b>suspendu par les bras</b>.`),K(`Colgado gastas mucho y no descansas. <b>Sube un pie</b> al cazo verde o a la morada de abajo, agarra la <b>naranja izquierda</b> y sube el otro pie. Antes, llena la barra en los <b style="color:#8ce99a">dos cazos verdes</b> de debajo del techo.`,`Hanging drains you fast and you can't rest. <b>Get one foot</b> on the green jug or the purple hold below, grab the <b>left orange hold</b> and bring the other foot up. Before that, refill the bar on the <b style="color:#8ce99a">two green jugs</b> under the roof.`,`Suspendu, tu dépenses beaucoup et tu ne te reposes pas. <b>Monte un pied</b> sur le bac vert ou la violette du dessous, attrape la <b>prise orange de gauche</b> et monte l'autre pied. Avant, remplis la barre sur les <b style="color:#8ce99a">deux bacs verts</b> sous le toit.`),K(`Sin saltos: los atajos son diagonales por presas <b style="color:#f783ac">rosas</b>. El camino largo va por <b style="color:#8ce99a">cazos</b>.`,`No jumps: the shortcuts are diagonals on <b style="color:#f783ac">pink</b> holds. The long way follows the <b style="color:#8ce99a">jugs</b>.`,`Pas de sauts : les raccourcis sont des diagonales sur des prises <b style="color:#f783ac">roses</b>. Le chemin long passe par les <b style="color:#8ce99a">bacs</b>.`)],ficha:{resumen:K(`Más dura que El Techo. Arriba hay una visera de 50°: el borde de un techo.`,`Harder than The Roof. Up high there's a 50° lip: the edge of a roof.`,`Plus dure que Le Toit. En haut, il y a une casquette de 50° : le bord d'un toit.`),filas:[{grupo:K(`Lo nuevo: la visera`,`What's new: the lip`,`La nouveauté : la casquette`)},{icono:`canto`,titulo:K(`Moradas: los cantos`,`Purple: the lip holds`,`Violettes : le bord`),txt:K(`Con las dos manos en ellas los pies se sueltan y te quedas colgado de los brazos.`,`With both hands on them your feet cut loose and you're left hanging from your arms.`,`Avec les deux mains dessus, tes pieds lâchent et tu restes suspendu par les bras.`)},{icono:`pies`,titulo:K(`Un pie, la naranja, el otro pie`,`One foot, orange, other foot`,`Un pied, l'orange, l'autre pied`),txt:K(`Sube un pie al cazo verde o a la morada de abajo. Agarra la naranja izquierda y sube el otro pie. Luego las manos arriba, y pisa el borde.`,`Get one foot on the green jug or the purple hold below. Grab the left orange hold and bring the other foot up. Then hands up, and step on the lip.`,`Monte un pied sur le bac vert ou la violette du dessous. Attrape la prise orange de gauche et monte l'autre pied. Puis les mains en haut, et pose les pieds sur le bord.`)},{icono:`barra`,titulo:K(`No te quedes colgado`,`Don't hang around`,`Ne reste pas suspendu`),txt:K(`Colgado gastas mucho y no descansas. Antes de colgarte, llena la barra en los dos cazos verdes de debajo del techo.`,`Hanging drains you fast and you can't rest. Before you hang, refill the bar on the two green jugs under the roof.`,`Suspendu, tu dépenses beaucoup et tu ne te reposes pas. Avant de te suspendre, remplis la barre sur les deux bacs verts sous le toit.`)},{grupo:K(`Dos maneras de subir cada tramo`,`Two ways up each section`,`Deux façons de passer chaque section`)},{icono:`cazo`,titulo:K(`El camino largo`,`The long way`,`Le chemin long`),txt:K(`Por los cazos. Seguro.`,`On the jugs. Safe.`,`Par les bacs. Sûr.`)},{icono:`rosa`,titulo:K(`La diagonal`,`The diagonal`,`La diagonale`),txt:K(`Corta la esquina por presas rosas. Más rápida y más dura.`,`Cuts the corner on pink holds. Faster and harder.`,`Coupe le virage par des prises roses. Plus rapide et plus dure.`)}]},resumen:K(`Visera de 50°: te quedas colgado de los brazos.`,`A 50° lip: you're left hanging from your arms.`,`Casquette de 50° : tu restes suspendu par les bras.`),pistas:[{icono:`canto`,txt:K(`<b>Moradas</b>: dos manos y te quedas colgado`,`<b>Purple</b>: both hands and you're hanging`,`<b>Violettes</b> : deux mains et tu es suspendu`)},{icono:`pies`,txt:K(`<b>Colgado</b>: un pie, la naranja, el otro pie`,`<b>Hanging</b>: one foot, orange, other foot`,`<b>Suspendu</b> : un pied, l'orange, l'autre pied`)},{icono:`rosa`,txt:K(`Por las <b>rosas</b>: diagonal, rápida y dura`,`On the <b>pinks</b>: diagonal, fast and hard`,`Par les <b>roses</b> : diagonale, rapide et dure`)},{icono:`cazo`,txt:K(`Por los <b>cazos</b>: largo y seguro`,`On the <b>jugs</b>: long and safe`,`Par les <b>bacs</b> : long et sûr`)}],pared:{ancho:9,alto:18,topY:13.7,sector:2.7},tramos:[{desde:0,hasta:2.3,grados:0,nombre:`VERTICAL`},{desde:2.3,hasta:5,grados:12,nombre:`DESPLOME`},{desde:5,hasta:7,grados:-8,nombre:`PLACA`},{desde:7,hasta:9.3,grados:22,nombre:`DESPLOME FUERTE`},{desde:9.3,hasta:i2,grados:50,nombre:`VISERA`},{desde:i2,hasta:15.2,grados:5,nombre:`MURO FINAL`}],colores:{...t2.colores,azul:0xf6a73,oscuro:4608092,volumen:[2303790,0xf1f3f5]},pintura:[{color:0xf6a73,puntos:[[-2.7,.4],[-2.7,3.2],[2.7,7],[2.7,4.2]]},{color:0xf4f6f7,puntos:[[-2.7,.22],[-2.7,.4],[2.7,4.2],[2.7,4.02]]},{color:2303790,puntos:[[-2.7,9.3],[2.7,9.3],[2.7,i2],[-2.7,i2]]},{color:0xf4f6f7,puntos:[[-2.7,i2],[2.7,i2],[2.7,10.42],[-2.7,10.42]]},{color:4608092,puntos:[[2.7,0],[2.7,2.2],[1.2,0]]},{color:0xf6a73,puntos:[[2.7,11.8],[2.7,15.2],[-.6,15.2]]}],trazar(e,t){let n=e=>e%3==1?`cazo`:`normal`,r=e=>(t,n)=>n()<e?`pequena`:`normal`,i=e.salida(-1.5);e.pon(1.95,6.7,`cazo`,`c`);for(let t of[e.pon(-.27,9.08,`cazo`,`c`),e.pon(.3,9,`cazo`,`c`)])e.presas[t].reposo=!0;e.pon(-.6,8.38,`normal`,`c`),e.pon(.42,8.3,`pequena`,`c`),e.pon(-.3,10.34,`canto`,`c`),e.pon(.3,10.350000000000001,`canto`,`c`),e.pon(.05,11.350000000000001,`cazo`,`c`),e.linea(`c`,[[-1.5,2.42],[-1.5,2.9]],{paso:[.36,.42],zig:[.2,.3]}),e.linea(`a1`,[[-1.65,3.2],[-1.6,5.25]],{paso:[.38,.45],zig:[.2,.3],tipo:n,lado:-1}),e.linea(`d1`,[[-.95,3.2],[1.05,5.55]],{paso:[.42,.48],zig:[.18,.26],tipo:r(.45)}),e.travesia(`c`,-1.5,1.4,5.5,6.4),e.linea(`c`,[[1.6,6.55],[1.6,7]],{paso:[.38,.44],zig:[.18,.26]}),e.linea(`a2`,[[1.7,7.25],[1.55,8.3],[.9,8.75]],{paso:[.38,.45],zig:[.2,.28],tipo:n}),e.linea(`d2`,[[1.1,7.3],[.75,7.95]],{paso:[.36,.4],zig:[.16,.22],tipo:r(.4)}),e.linea(`c`,[[.1,11.7],[.1,12.15]],{paso:[.38,.44],zig:[.2,.28]}),e.linea(`d3`,[[-.5,11.75],[-1.25,12.75]],{paso:[.42,.48],zig:[.18,.26],tipo:r(.5)}),e.travesia(`a3`,-.05,-1.5,12.05,12.95),e.linea(`c`,[[-1.6,13.1],[-1.6,t.topY-.36]],{paso:[.36,.44],zig:[.2,.3]});let a=e.pon(-1.6,t.topY,`top`);e.pon(-.43,9.530000000000001,`canto`,`c`),e.pon(.45,9.57,`canto`,`c`);let o=e.pon(-.46,10.64,`normal`,`c`);return e.presas[o].desbloqueaPies=!0,e.pon(.43,10.860000000000001,`normal`,`c`),e.pon(-.27,7.14,`cazo`,`c`),e.pon(.3,7.06,`cazo`,`c`),e.pon(.02,7.72,`normal`,`c`),{inicio:i,top:a}}},o2=14.1,s2=-1,c2={mi:[0,9.45],md:[.38,9.53],placa:[-1.4,8.68]},l2={id:`rocodromo-5`,nivel:5,nueva:!0,nombre:K(`El Monstruo`,`The Monster`,`Le Monstre`),via:K(`VÍA 5`,`ROUTE 5`,`VOIE 5`),grado:`7b+`,semilla:20270105,lema:K(`ENTRENO PARA EL CAPITÁN`,`TRAINING FOR EL CAPITAN`,`EN ROUTE POUR EL CAPITAN`),ayuda:[K(`Entreno para El Capitán: <b>fisuras</b>, <b>la patada</b> y un poco de cada vía de antes.`,`Training for El Capitan: <b>cracks</b>, <b>the kick</b> and a bit of every route so far.`,`Entraînement pour El Capitan : des <b>fissures</b>, <b>le coup de pied</b> et un peu de chaque voie d'avant.`),K(`La <b>ranura entre los dos tablones</b> es una fisura: mete manos y pies <b>a la altura que quieras</b>. Brilla hasta donde llegas.`,`The <b>slot between the two boards</b> is a crack: jam hands and feet <b>at any height</b>. It glows as far as you can reach.`,`La <b>fente entre les deux planches</b> est une fissure : coince mains et pieds <b>à la hauteur que tu veux</b>. Elle brille jusqu'où tu arrives.`),K(`Segunda fisura: también se pasa de un <b>salto</b> desde el <b style="color:#66d9e8">aro azul</b> (dos manos), o dando un rodeo por los <b style="color:#8ce99a">cazos</b>.`,`Second crack: you can also <b>dyno</b> past it from the <b style="color:#66d9e8">blue ring</b> (both hands), or go round on the <b style="color:#8ce99a">jugs</b>.`,`Deuxième fissure : elle se passe aussi d'un <b>jeté</b> depuis l'<b style="color:#66d9e8">anneau bleu</b> (deux mains), ou en faisant le détour par les <b style="color:#8ce99a">bacs</b>.`),K(`A la tercera se entra de una <b>patada</b>: las DOS manos en las regletas del <b>aro rojo</b> y el <b>pie izquierdo</b> a la <b style="color:#ff6b6b">placa roja</b>. O el rodeo de la derecha.`,`You enter the third one with a <b>kick</b>: BOTH hands on the <b>red-ringed</b> crimps and <b>left foot</b> to the <b style="color:#ff6b6b">red pad</b>. Or the long way on the right.`,`On entre dans la troisième d'un <b>coup de pied</b> : les DEUX mains sur les réglettes au <b>cercle rouge</b> et le <b>pied gauche</b> sur la <b style="color:#ff6b6b">plaque rouge</b>. Ou le détour de droite.`),K(`Arriba, la <b>visera</b>: con las dos manos en las <b style="color:#b197fc">moradas</b> te quedas colgado. Sube un pie, agarra la <b>naranja izquierda</b> y sube el otro. Antes, llena la barra en los <b style="color:#8ce99a">cazos verdes</b>.`,`Up top, the <b>roof</b>: both hands on the <b style="color:#b197fc">purple</b> holds and you're hanging. Get one foot up, grab the <b>left orange hold</b> and bring the other. Refill the bar on the <b style="color:#8ce99a">green jugs</b> first.`,`En haut, la <b>casquette</b> : les deux mains sur les <b style="color:#b197fc">violettes</b> et tu es suspendu. Monte un pied, attrape la <b>prise orange de gauche</b> et monte l'autre. Avant, remplis la barre sur les <b style="color:#8ce99a">bacs verts</b>.`)],ficha:{resumen:K(`Entreno para El Capitán: fisuras, la patada y un poco de cada vía de antes.`,`Training for El Capitan: cracks, the kick and a bit of every route so far.`,`Entraînement pour El Capitan : des fissures, le coup de pied et un peu de chaque voie d'avant.`),filas:[{grupo:K(`Lo nuevo: la fisura y la patada`,`What's new: the crack and the kick`,`Les nouveautés : la fissure et le coup de pied`)},{icono:`fisura`,titulo:K(`La ranura de madera`,`The wooden slot`,`La fente en bois`),txt:K(`Mete manos y pies a la altura que quieras. Brilla hasta donde llegas.`,`Jam hands and feet at any height. It glows as far as you can reach.`,`Coince mains et pieds à la hauteur que tu veux. Elle brille jusqu'où tu arrives.`)},{icono:`patada`,titulo:K(`La patada`,`The kick`,`Le coup de pied`),txt:K(`Dos manos en las regletas del aro rojo y pie izquierdo a la placa roja. De ahí, a la fisura.`,`Both hands on the red-ringed crimps and left foot to the red pad. From there, into the crack.`,`Deux mains sur les réglettes au cercle rouge et pied gauche sur la plaque rouge. De là, dans la fissure.`)},{icono:`barra`,titulo:K(`La tercera es larga`,`The third one is long`,`La troisième est longue`),txt:K(`Desploma y no tiene descanso. Llena la barra antes en los cazos verdes.`,`It's steep with no rest. Refill the bar on the green jugs first.`,`Elle déverse et n'a pas de repos. Remplis la barre avant sur les bacs verts.`)},{grupo:K(`Lo que ya conoces`,`What you already know`,`Ce que tu connais déjà`)},{icono:`aro`,titulo:K(`El salto`,`The dyno`,`Le jeté`),txt:K(`Dos manos en el aro azul y saltas la segunda fisura. Rápido y caro.`,`Both hands on the blue ring and you jump past the second crack. Fast and costly.`,`Deux mains sur l'anneau bleu et tu sautes la deuxième fissure. Rapide et coûteux.`)},{icono:`canto`,titulo:K(`La visera`,`The roof`,`La casquette`),txt:K(`Dos manos en las moradas y cuelgas. Un pie, la naranja izquierda, el otro pie.`,`Both hands on the purple holds and you hang. One foot, left orange hold, other foot.`,`Deux mains sur les violettes et tu es suspendu. Un pied, l'orange de gauche, l'autre pied.`)},{icono:`cazo`,titulo:K(`Los rodeos`,`The long way round`,`Les détours`),txt:K(`Por los cazos de la derecha. Más largo, más seguro y sin patada.`,`Up the jugs on the right. Longer, safer and no kick.`,`Par les bacs de droite. Plus long, plus sûr et sans coup de pied.`)}]},resumen:K(`Fisuras, una patada, un salto y una visera.`,`Cracks, a kick, a dyno and a roof.`,`Fissures, un coup de pied, un jeté et une casquette.`),pistas:[{icono:`fisura`,txt:K(`<b>Ranura de madera</b>: manos y pies a cualquier altura`,`<b>Wooden slot</b>: hands and feet at any height`,`<b>Fente en bois</b> : mains et pieds à toute hauteur`)},{icono:`aro`,txt:K(`<b>Aro azul</b>: dos manos y saltas`,`<b>Blue ring</b>: both hands and jump`,`<b>Anneau bleu</b> : deux mains et tu sautes`)},{icono:`canto`,txt:K(`<b>Moradas</b>: dos manos y te quedas colgado`,`<b>Purple</b>: both hands and you're hanging`,`<b>Violettes</b> : deux mains et tu es suspendu`)},{icono:`patada`,txt:K(`<b>Aro rojo</b>: dos manos y patada a la placa`,`<b>Red rings</b>: both hands, then kick the pad`,`<b>Cercles rouges</b> : deux mains et coup de pied`)}],pared:{ancho:9,alto:20,topY:16,sector:2.7},tramos:[{desde:0,hasta:2.4,grados:9,nombre:`DESPLOME`},{desde:2.4,hasta:5.4,grados:-6,nombre:`PLACA`},{desde:5.4,hasta:8.9,grados:0,nombre:`VERTICAL`},{desde:8.9,hasta:13.1,grados:20,nombre:`DESPLOME FUERTE`},{desde:13.1,hasta:o2,grados:50,nombre:`VISERA`},{desde:o2,hasta:17.5,grados:4,nombre:`MURO FINAL`}],colores:{...t2.colores,azul:2837630,oscuro:4015700,volumen:[2303790,0xf1f3f5]},pintura:[{color:2837630,puntos:[[.2,0],[.75,1.5],[1.2,2.1],[1.7,1.9],[2.7,3],[2.7,0]]},{color:4015700,puntos:[[.95,0],[1.2,1.7],[1.42,3.3],[1.7,4.45],[1.95,4.75],[2.3,4.6],[2.55,4.15],[2.7,4.1],[2.7,0]]},{color:5660782,puntos:[[.95,0],[1.2,1.7],[1.42,3.3],[1.7,4.45],[1.95,4.75],[1.9,3.2],[1.8,1.5],[1.78,0]]},{color:0xf4f6f7,puntos:[[1.5,.25],[1.56,.25],[1.63,1.6],[1.74,3.2],[1.9,4.5],[1.84,4.5],[1.68,3.2],[1.57,1.6]]},{color:2837630,puntos:[[-2.7,5.4],[2.7,5.4],[2.7,8.9],[-2.7,8.9]]},{color:5797788,puntos:[[-2.7,8.9],[2.7,8.9],[2.7,13.1],[-2.7,13.1]]},{color:0xf4f6f7,puntos:[[-2.7,8.84],[2.7,8.84],[2.7,8.96],[-2.7,8.96]]},{color:2303790,puntos:[[-2.7,13.1],[2.7,13.1],[2.7,o2],[-2.7,o2]]},{color:0xf4f6f7,puntos:[[-2.7,o2],[2.7,o2],[2.7,14.219999999999999],[-2.7,14.219999999999999]]}],trazar(e,t){let n=e=>e%3==1?`cazo`:`normal`,r=e.salida(-.7);e.fisura(`c`,[[-.7,2.5],[-.7,5.05]]),e.fisura(`f2`,[[-.45,5.8],[.75,8.5]]),e.fisura(`f3`,[[s2,9.35],[s2,12.45]]),e.pon(-.35,5.38,`repisa`,`c`);for(let t of[e.pon(.45,8.82,`cazo`,`c`),e.pon(1.15,8.9,`cazo`,`c`)])e.presas[t].reposo=!0;e.pon(.1,8.28,`pequena`,`c`),e.patada(`f3`,[c2.mi,c2.md],c2.placa[0],c2.placa[1],`pi`);for(let t of[e.pon(-1.27,12.879999999999999,`cazo`,`c`),e.pon(-.7,12.799999999999999,`cazo`,`c`)])e.presas[t].reposo=!0;e.pon(-1.3,14.139999999999999,`canto`,`c`),e.pon(-.7,14.15,`canto`,`c`),e.pon(-.95,15.15,`cazo`,`c`),e.pon(-1.43,13.33,`canto`,`c`),e.pon(-.55,13.37,`canto`,`c`),e.presas[e.pon(-1.46,14.44,`normal`,`c`)].desbloqueaPies=!0,e.pon(-.5700000000000001,14.66,`normal`,`c`);let i=e.salto(`s2`,.6,6.5,1.25,8.4);return e.presas[e.presas[i].destino].reposo=!0,e.pon(.98,7.72,`normal`,`s2`),e.linea(`a2`,[[.25,5.75],[1.9,6.2],[2.05,8.35]],{paso:[.38,.45],zig:[.2,.28],tipo:n}),e.pon(1.65,8.78,`normal`,`a2`),e.linea(`a3`,[[1.05,9.3],[1.35,10.9],[.8,12.3]],{paso:[.38,.45],zig:[.2,.28],tipo:n}),e.travesia(`a3`,.4,-.25,11.95,12.75),e.linea(`c`,[[-.95,15.52],[-.95,t.topY-.36]],{paso:[.36,.44],zig:[.2,.28]}),{inicio:r,top:e.pon(s2,t.topY,`top`)}}},u2=0xe0409a,d2={id:`rocodromo-6`,nivel:6,nueva:!0,nombre:K(`El Enduro`,`The Enduro`,`L'Enduro`),via:K(`VÍA 6`,`ROUTE 6`,`VOIE 6`),grado:`8a`,semilla:20270109,lema:K(`VÍA DE COMPETICIÓN`,`COMPETITION ROUTE`,`VOIE DE COMPÉTITION`),ayuda:[K(`Una <b>vía de competición</b>: larga, y casi toda en desplome.`,`A <b>competition route</b>: long, and nearly all overhanging.`,`Une <b>voie de compétition</b> : longue, et presque toute en dévers.`),K(`A media pared hay <b style="color:#8ce99a">dos cazos grandes</b>: agárrate a ellos y <b>descansas</b> aunque desplome.`,`Halfway up there are <b style="color:#8ce99a">two big jugs</b>: hold them and you <b>rest</b>, even on the overhang.`,`À mi-hauteur, il y a <b style="color:#8ce99a">deux gros bacs</b> : accroche-t'y et tu te <b>reposes</b>, même en dévers.`),K(`Antes del muro blanco, tres <b style="color:#f783ac">regletas rosas</b>: llega con la barra llena.`,`Before the white wall, three <b style="color:#f783ac">pink crimps</b>: get there with a full bar.`,`Avant le mur blanc, trois <b style="color:#f783ac">réglettes roses</b> : arrives-y la barre pleine.`)],ficha:{resumen:K(`Una vía de competición: larga y en desplome.`,`A competition route: long and overhanging.`,`Une voie de compétition : longue et en dévers.`),filas:[{grupo:K(`Lo nuevo: es muy larga`,`What's new: it is very long`,`La nouveauté : elle est très longue`)},{icono:`cazo`,titulo:K(`Los dos cazos de media pared`,`The two jugs halfway up`,`Les deux bacs à mi-hauteur`),txt:K(`Agárrate y quieto: descansas en pleno desplome.`,`Hold on and stay still: you rest right on the overhang.`,`Accroche-toi sans bouger : tu te reposes en plein dévers.`)},{icono:`barra`,titulo:K(`Llena la barra ahí`,`Fill the bar there`,`Remplis la barre là`),txt:K(`Es el único descanso bueno hasta el muro blanco.`,`It is the only good rest before the white wall.`,`C'est le seul bon repos avant le mur blanc.`)},{grupo:K(`Lo que ya conoces`,`What you already know`,`Ce que tu connais déjà`)},{icono:`cazo`,titulo:K(`Los cazos`,`The jugs`,`Les bacs`),txt:K(`Verde claro y grandes. Agarrado a uno gastas menos.`,`Light green and big. Holding one drains less.`,`Vert clair et gros. Accroché à l'un d'eux, tu dépenses moins.`)},{icono:`rosa`,titulo:K(`Las regletas del final`,`The crimps at the end`,`Les réglettes de la fin`),txt:K(`Tres rosas justo antes del muro blanco. Cansan mucho.`,`Three pink ones right before the white wall. They drain a lot.`,`Trois roses juste avant le mur blanc. Elles fatiguent beaucoup.`)}]},resumen:K(`Larga y en desplome. Descansa a media pared.`,`Long and overhanging. Rest halfway up.`,`Longue et en dévers. Repose-toi à mi-hauteur.`),pistas:[{icono:`cazo`,txt:K(`<b>Dos cazos</b> a media pared: ahí descansas`,`<b>Two jugs</b> halfway up: rest there`,`<b>Deux bacs</b> à mi-hauteur : repose-toi là`)},{icono:`rosa`,txt:K(`<b>Regletas rosas</b> al final: llega descansado`,`<b>Pink crimps</b> at the end: arrive rested`,`<b>Réglettes roses</b> à la fin : arrives-y reposé`)}],pared:{ancho:9,alto:20,topY:15,sector:2.7},tramos:[{desde:0,hasta:4.5,grados:6,nombre:`DESPLOME`},{desde:4.5,hasta:12,grados:22,nombre:`DESPLOME FUERTE`},{desde:12,hasta:16.4,grados:6,nombre:`MURO FINAL`}],colores:{...t2.colores,azul:2837630,oscuro:4015700,volumen:[2303790,0xf1f3f5],presa:2853438},pintura:[{color:6910079,puntos:[[-2.7,4.5],[2.7,4.5],[2.7,12],[-2.7,12]]},{color:0xf6f7f8,puntos:[[-2.7,12],[2.7,12],[2.7,16.4],[-2.7,16.4]]},{color:5791856,puntos:[[-2.7,4.5],[-.7,4.5],[-2.7,7.9]]},{color:8028817,puntos:[[2.7,12],[2.7,9],[.9,12]]},{color:0xdde4ec,puntos:[[-2.7,13],[2.7,14.5],[2.7,15.3],[-2.7,13.8]]}],volumenes:[{x:-.95,y:8.5,tam:1,giro:.5,color:u2},{x:-2.2,y:9.15,tam:.5,giro:1.6,color:u2},{x:1.95,y:8.75,tam:.6,giro:.2,color:u2},{x:2.3,y:8,tam:.42,giro:1.2,color:u2},{x:1.4,y:9.2,tam:.42,giro:2.3,color:u2},{x:-.95,y:5.45,tam:.5,ancho:.6,giro:0,color:u2},{x:-2,y:10.75,tam:.75,giro:.9,color:3093307,alto:.2},{x:-1.8,y:14.7,tam:.55,giro:2.6,color:u2}],trazar(e,t){let n=e.salida(-1.2);return e.pon(-1.8,2.2,`cazo`,`c`),e.pon(-.6,3.25,`cazo`,`c`),e.pon(.95,3.05,`normal`,`c`),e.pon(.2,3.9,`normal`,`c`),e.pon(.35,4.7,`cazo`,`c`),e.linea(`c`,[[-1.2,2.5],[-.6,3.25],[.2,3.9],[.35,4.7]],{paso:[.36,.42],zig:[.18,.24]}),e.pon(.35,5.7,`normal`,`c`),e.pon(.7,6.15,`normal`,`c`),e.pon(1.8,5.8,`cazo`,`c`),e.pon(1.6,6.6,`cazo`,`c`),e.pon(.85,7.35,`normal`,`c`),e.linea(`c`,[[.35,4.95],[.35,5.7]],{paso:[.36,.4],zig:[.18,.22]}),e.linea(`c`,[[.7,5.75],[1.5,5.75],[1.75,6.25],[1.45,6.95],[.9,7.3]],{paso:[.37,.43],zig:[.18,.24],tipo:e=>e%3==2?`cazo`:`normal`}),e.presas[e.pon(.15,7.9,`cazo`,`c`)].reposo=!0,e.presas[e.pon(1.1,8.1,`cazo`,`c`)].reposo=!0,e.pon(1.6,8.05,`normal`,`c`),e.pon(.85,8.6,`normal`,`c`),e.pon(-.5,8,`normal`,`c`),e.pon(-1.6,7.95,`normal`,`c`),e.pon(-.9,9.3,`normal`,`c`),e.pon(-1.6,9.85,`cazo`,`c`),e.pon(-.6,9.7,`normal`,`c`),e.pon(-.65,10.8,`normal`,`c`),e.pon(-.4,11,`normal`,`c`),e.linea(`c`,[[0,8.85],[-.9,9.3],[-1.3,9.9],[-.9,10.45],[-.5,11]],{paso:[.37,.43],zig:[.18,.24]}),e.pon(-1.15,11.65,`pequena`,`c`),e.pon(.15,11.55,`pequena`,`c`),e.pon(.65,11.4,`pequena`,`c`),e.pon(.2,12.6,`normal`,`c`),e.presas[e.pon(1.25,13.05,`cazo`,`c`)].reposo=!0,e.pon(.6,13.9,`cazo`,`c`),e.linea(`c`,[[-.1,11.95],[.2,12.6],[.9,13],[.6,13.9],[.15,t.topY-.36]],{paso:[.37,.43],zig:[.18,.24]}),{inicio:n,top:e.pon(.1,t.topY,`top`)}}};K(`La Patada`,`The Kick`,`Le Coup de pied`),K(`VÍA 6`,`ROUTE 6`,`VOIE 6`),K(`ENTRENO PARA EL CAPITÁN`,`TRAINING FOR EL CAPITAN`,`EN ROUTE POUR EL CAPITAN`),K(`Entreno para El Capitán: <b>la patada</b>. Corta y dura: va de un solo paso.`,`Training for El Capitan: <b>the kick</b>. Short and hard: it all comes down to one move.`,`Entraînement pour El Capitan : <b>le coup de pied</b>. Courte et dure : tout se joue sur un pas.`),K(`Cruza el muro liso por las <b style="color:#f783ac">regletas rosas</b>. Con las DOS manos en las dos <b>marcadas en rojo</b>, apunta con el <b>pie izquierdo</b> a la <b style="color:#ff6b6b">placa roja</b> y suelta: patada.`,`Cross the blank wall on the <b style="color:#f783ac">pink crimps</b>. With BOTH hands on the two <b>ringed in red</b>, aim your <b>left foot</b> at the <b style="color:#ff6b6b">red pad</b> and release: kick.`,`Traverse le mur lisse par les <b style="color:#f783ac">réglettes roses</b>. Les DEUX mains sur les deux <b>entourées de rouge</b>, vise la <b style="color:#ff6b6b">plaque rouge</b> avec le <b>pied gauche</b> et relâche : coup de pied.`),K(`Tras la patada cuelgas de las manos y de ese pie: sube ya la mano izquierda y el otro pie. O da el rodeo por los <b style="color:#8ce99a">cazos</b>: más largo y más seguro.`,`After the kick you hang from your hands and that foot: get your left hand and other foot up right away. Or go round on the <b style="color:#8ce99a">jugs</b>: longer and safer.`,`Après le coup de pied tu tiens par les mains et ce pied : monte vite la main gauche et l'autre pied. Ou fais le détour par les <b style="color:#8ce99a">bacs</b> : plus long et plus sûr.`),K(`Entreno para El Capitán: la patada. Corta y dura.`,`Training for El Capitan: the kick. Short and hard.`,`Entraînement pour El Capitan : le coup de pied. Courte et dure.`),K(`Lo nuevo: la patada`,`What's new: the kick`,`La nouveauté : le coup de pied`),K(`Las dos regletas marcadas`,`The two ringed crimps`,`Les deux réglettes entourées`),K(`Pon las DOS manos en ellas. Llevan un aro rojo pintado.`,`Put BOTH hands on them. They have a red ring painted round them.`,`Mets-y les DEUX mains. Elles ont un cercle rouge peint autour.`),K(`La placa roja`,`The red pad`,`La plaque rouge`),K(`Apunta con el pie izquierdo y suelta. El otro pie se queda en el aire.`,`Aim with your left foot and release. The other foot is left in the air.`,`Vise avec le pied gauche et relâche. L'autre pied reste en l'air.`),K(`Gasta y no perdona`,`Costly and unforgiving`,`Ça coûte et ça ne pardonne pas`),K(`Llena la barra en la repisa. Sin aguante, la patada te tira.`,`Fill the bar on the ledge. Without stamina, the kick throws you off.`,`Remplis la barre sur la vire. Sans endurance, le coup de pied te fait tomber.`),K(`La otra manera`,`The other way`,`L'autre manière`),K(`El rodeo`,`The long way round`,`Le détour`),K(`Por los cazos de la derecha y de vuelta por arriba. Más largo y más seguro.`,`Up the jugs on the right and back across the top. Longer and safer.`,`Par les bacs de droite et retour par le haut. Plus long et plus sûr.`),K(`Un solo paso: la patada. O el rodeo.`,`One move: the kick. Or the long way round.`,`Un seul pas : le coup de pied. Ou le détour.`),K(`<b>Dos manos</b> en las regletas del aro rojo`,`<b>Both hands</b> on the red-ringed crimps`,`<b>Deux mains</b> sur les réglettes au cercle rouge`),K(`<b>Pie izquierdo</b> a la placa roja: patada`,`<b>Left foot</b> to the red pad: kick`,`<b>Pied gauche</b> sur la plaque rouge : coup de pied`),K(`O el rodeo por los <b>cazos</b>`,`Or the long way round on the <b>jugs</b>`,`Ou le détour par les <b>bacs</b>`),{...t2.colores};var f2=[{n:1,nombre:K(`Iniciación`,`Beginner`,`Initiation`),color:`#40c057`,mapas:[t2,n2,r2]},{n:2,nombre:K(`Técnica`,`Technique`,`Technique`),color:`#4dabf7`,mapas:[a2,l2,d2]}],p2=[],m2=f2.map(e=>({...e,mapas:e.mapas.filter(e=>!p2.includes(e))})).filter(e=>e.mapas.length),h2=m2.flatMap(e=>e.mapas),g2=e=>m2.find(t=>t.mapas.includes(e))||m2[0];Object.fromEntries(h2.map(e=>[e.id,e]));var _2=[],J=function(){let e=null;try{e=new URLSearchParams(location.search).get(`nivel`)||localStorage.getItem(`escalada.nivel`)}catch{}return globalThis.__NIVEL&&(e=String(globalThis.__NIVEL)),h2.find(t=>String(t.nivel)===e)||_2.find(t=>String(t.nivel)===e)||h2[0]}(),v2=J.pared,y2=J.tramos;{let e=0,t=0;for(let n of y2)n.ang=n.grados*Math.PI/180,n.c=Math.cos(n.ang),n.s=Math.sin(n.ang),n.y0=e,n.z0=t,n.largo=n.hasta-n.desde,e+=n.largo*n.c,t+=n.largo*n.s}var b2=.4,x2={cuelga:1.15,encoge:.15,tiron:.6,tironPie:.075,pie:.28,borde:.2},S2=y2.filter(e=>e.grados>=40),C2=e=>S2.some(t=>e>=t.desde&&e<t.hasta),w2=e=>e.tipo===`canto`&&S2.some(t=>e.y>=t.hasta&&e.y<=t.hasta+x2.borde),T2=e=>e.tipo===`canto`&&C2(e.y);function E2(e,t,n){return w2(e)&&w2(t)&&e!==t&&n.tipo!==`aire`&&S2.some(e=>n.y<=e.hasta+x2.borde)}var e4=(e,t,n)=>t.tipo!==`aire`&&t4(e.y,t.y)&&!(e.desbloqueaPies&&T2(n)),t4=(e,t)=>S2.some(n=>t<n.desde&&e>n.hasta+x2.borde),n4={sienta:.05,estira:.97};function r4(e){for(let t=0;t<y2.length-1;t++)if(e<y2[t].hasta)return t;return y2.length-1}function i4(e){let t=r4(e),n=y2[t],r=n,i=n,a=0;if(t>0&&e-n.desde<b2)r=y2[t-1],a=n.desde;else if(t<y2.length-1&&n.hasta-e<b2)i=y2[t+1],a=n.hasta;else return n.ang;let o=.5+.5*(e-a)/b2;return r.ang+(i.ang-r.ang)*o*o*(3-2*o)}function a4(e,t,n){let r=y2[r4(e)],i=e-r.desde,a=i4(e);return n.y=r.y0+i*r.c-Math.sin(a)*t,n.z=r.z0+i*r.s+Math.cos(a)*t,n.ang=a,n}var o4=[];function s4(e,t){for(let n of o4)if(Math.abs(n.x-e)<.03&&Math.abs(n.y-t)<.03)return n.rumbo;return null}var c4=[];function l4(e,t){for(let n of c4)if(Math.abs(n.x-e)<.03&&Math.abs(n.y-t)<.03)return n.rodilla;return null}function u4(e=J){let t=e.semilla,n=e.pared,r=function(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}}(t);if(e.trazar){let i=function(e){let t=[],n=(e,n)=>t.every(t=>Math.hypot(t.x-e,t.y-n)>=.31),r=(n,r,i=`normal`,a=`c`)=>t.push({x:n,y:r,tipo:i,camino:a,giro:e()*6.28,forma:e()})-1,i=t=>Array.isArray(t)?t[0]+e()*(t[1]-t[0]):t,a={presas:t,rnd:e,pon:r,salida(e){let t=r(e-.17,0,`suelo`),n=r(e+.17,0,`suelo`);r(e-.34,.42,`pequena`),r(e+.3,.78,`normal`),r(e-.22,1.18,`normal`);let i=r(e-.27,1.76,`inicio`),a=r(e+.25,1.86,`inicio`);return r(e-.02,2.07,`normal`),{mi:i,md:a,pi:t,pd:n}},linea(t,a,{paso:o=.42,zig:s=.26,tipo:c=`normal`,lado:l=1}={}){let u=0,d=0;for(let f=0;f<a.length-1;f++){let[p,m]=a[f],[h,g]=a[f+1],_=Math.hypot(h-p,g-m),v=(h-p)/_,y=(g-m)/_,b=d;for(;b<=_;){let a=i(s)*l,d=p+v*b+y*a,f=m+y*b-v*a;n(d,f)&&r(d,f,typeof c==`function`?c(u,e):c,t),u++,l=-l,b+=i(o)}d=b-_}},salto(e,n,i,a,o){let s=r(a,o,`cazo`,e),c=r(a-.21,o-1.45,`normal`,e),l=r(a+.22,o-1.34,`normal`,e),u=r(n,i,`lanza`,e);return Object.assign(t[u],{destino:s,pies:[c,l]}),t[s].llegada=u,u},fisura(e,n,i=.15){let o=a.fisuras=(a.fisuras||0)+1,s=[],c=0;for(let a=0;a<n.length-1;a++){let[l,u]=n[a],[d,f]=n[a+1],p=Math.hypot(d-l,f-u),m=(d-l)/p,h=(f-u)/p,g=c;for(;g<=p+1e-9;g+=i){let n=r(l+m*g,u+h*g,`fisura`,e);Object.assign(t[n],{fisura:o,rumbo:Math.atan2(-m,h)}),s.push(n)}c=g-p}return s},patada(e,n,i,a,o){let s=r(i,a,`patada`,e),c=n.map(([t,n])=>r(t,n,`pequena`,e));return Object.assign(t[c[0]],{patada:s,mano:`mi`}),Object.assign(t[c[1]],{patada:s,mano:`md`}),Object.assign(t[s],{pie:o,manos:c}),s},travesia(t,i,a,o,s,c=.46){let l=Math.max(1,Math.round(Math.abs(a-i)/c));for(let c=0;c<=l;c++){let u=i+(a-i)*c/l;n(u,s)&&r(u,s+(e()-.5)*.08,`normal`,t),n(u+.12,o)&&r(u+.12,o+(e()-.5)*.08,`pequena`,t)}}};return a}(r),{inicio:a,top:o}=e.trazar(i,n);return e===J&&(o4=i.presas.filter(e=>e.tipo===`fisura`),c4=i.presas.filter(e=>e.rodilla)),{presas:i.presas,top:o,inicio:a,descuelgue:{x:i.presas[o].x,y:n.topY+.85},semilla:t}}let i=e=>1.15*Math.sin(e*.46+.3)+.2*Math.sin(e*1.1),a=[],o=(e,t,n)=>a.push({x:e,y:t,tipo:n,giro:r()*6.28,forma:r()})-1,s=i(1.3),c=o(s-.17,0,`suelo`),l=o(s+.17,0,`suelo`);o(s-.34,.42,`pequena`),o(s+.3,.78,`normal`),o(s-.22,1.18,`normal`);let u=o(s-.27,1.76,`inicio`),d=o(s+.25,1.86,`inicio`);o(s-.02,2.07,`normal`);let f=2.42,p=1;for(;f<n.topY-.34;){let e=r()<.22;o(i(f)+p*(.2+r()*.22),f,e?`pequena`:`normal`),f+=.32+r()*.16,p=-p}let m=o(i(n.topY),n.topY,`top`),h={x:a[m].x,y:n.topY+.85};return{presas:a,top:m,inicio:{mi:u,md:d,pi:c,pd:l},descuelgue:h,semilla:t}}var d4=(e,t,n)=>Math.min(n,Math.max(t,e));function f4(e,t={}){return new lp({color:e,flatShading:!0,roughness:.9,metalness:0,...t})}function p4(e,t,n){let r=document.createElement(`canvas`);r.width=e,r.height=t,n(r.getContext(`2d`),e,t);let i=new su(r);return i.colorSpace=hn,i.anisotropy=4,i}function m4(e,{ancho:t=1.2,alto:n=.5,fondo:r=`#1b1e26`,color:i=`#ffffff`,borde:a=null}={}){let o=p4(512,Math.round(512*n/t),(t,n,o)=>{t.fillStyle=r,t.fillRect(0,0,n,o),a&&(t.strokeStyle=a,t.lineWidth=o*.12,t.strokeRect(0,0,n,o)),t.fillStyle=i;let s=Math.round(o*.62);t.font=`italic 900 ${s}px "Arial Narrow", Arial, sans-serif`;let c=t.measureText(e).width;c>n*.88&&(s=Math.floor(s*n*.88/c),t.font=`italic 900 ${s}px "Arial Narrow", Arial, sans-serif`),t.textAlign=`center`,t.textBaseline=`middle`,t.fillText(e,n/2,o/2+o*.04)});return new W(new xf(t,n),new Tc({map:o}))}function h4(e=7){let t=e;return()=>(t=t*16807%0x7fffffff)/0x7fffffff}var g4=e=>`#`+e.toString(16).padStart(6,`0`),_4=null;function v4(){return _4||(_4=p4(256,256,(e,t,n)=>{let r=h4(3);e.fillStyle=`#f2f2f2`,e.fillRect(0,0,t,n);for(let i=0;i<900;i++)e.fillStyle=r()<.5?`rgba(0,0,0,0.035)`:`rgba(255,255,255,0.3)`,e.fillRect(r()*t,r()*n,1+r()*2,1+r()*2);e.fillStyle=`rgba(20,24,30,0.42)`,e.fillRect(0,0,t,2),e.fillRect(0,0,2,n),e.fillStyle=`rgba(255,255,255,0.5)`,e.fillRect(0,2,t,1),e.fillRect(2,0,1,n);let i=t/6;e.fillStyle=`rgba(28,32,38,0.6)`;for(let n=0;n<6;n++)for(let r=0;r<6;r++)e.beginPath(),e.arc(i*(r+.5+n%2*.5)%t,i*(n+.5),2.1,0,6.3),e.fill()}),_4.wrapS=_4.wrapT=A,_4.anisotropy=8,_4)}function y4(e,t={}){return new lp({map:v4(),color:e,roughness:.92,metalness:0,...t})}function b4(e,t=1,n=1){let r=e.attributes.uv;for(let e=0;e<r.count;e++)r.setXY(e,r.getX(e)*t/1.2,r.getY(e)*n/1.2);return e}function x4(e,t){let n=new fd;e.forEach(([e,t],r)=>r?n.lineTo(e,t):n.moveTo(e,t));let r=new W(b4(new Cf(n)),y4(t));return r.receiveShadow=!0,r}var S4=.085,C4={};function w4(e=0xeef1f5,t=1867478,n=741263){let r=`${e}.${t}.${n}`;if(C4[r])return C4[r];let i=(e,t)=>`#`+new U(e).multiplyScalar(t).getHexString(),a=r=>(a,o,s)=>{let c=h4(31);a.fillStyle=r?`#3a3a3a`:i(e,.58),a.fillRect(0,0,o,s);let l=o/4,u=s/6,d=u*1.5,f=u*.8;for(let o=0;o<4;o++){let s=o%2?-1:1,p=o*l,m=p+l;for(let l=-3;l<9;l++){let h=((l+o*2)%6+6)%6,g=l*u+(s<0?d:0),_=(e,t)=>{a.fillStyle=t,a.beginPath(),a.moveTo(p+e*.4,g+e),a.lineTo(m-e*.4,g+s*d+e),a.lineTo(m-e*.4,g+s*d+f-e),a.lineTo(p+e*.4,g+f-e),a.fill()};if(r){_(0,`#8c8c8c`),_(1.6,`#f2f2f2`);continue}let v=h===0?t:h===3?n:e,y=.9+c()*.1;_(0,i(v,y*.8)),_(1.4,i(v,y))}}},o=p4(64,64,a(!1)),s=p4(64,64,a(!0));s.colorSpace=``;for(let e of[o,s])e.wrapS=e.wrapT=A,e.anisotropy=1;return C4[r]=new lp({map:o,bumpMap:s,bumpScale:1.4,roughness:.88,metalness:0,emissive:0xffffff,emissiveMap:o,emissiveIntensity:.4})}function T4(e,t,n=!1){let r=e.attributes.uv;for(let e=0;e<r.count;e++){let i=r.getX(e),a=r.getY(e);n?r.setXY(e,a,i*t/S4):r.setXY(e,i,a*t/S4)}return r.needsUpdate=!0,e}function E4(e,t=t2){let{ancho:n,alto:r,sector:i}=t.pared,a=t.colores,o=h4(11),s=e=>(e.traverse(e=>e.castShadow=!0),e),c=new yf(1,0),l=new pu(1,1,3),u=[4350955,0xf1f3f5,0x9c36b5,1419967,2830392].map(e=>f4(e)),d=new W(b4(new xf(13,r+.6),13,r+.6),y4(a.pared));d.position.set(0,(r+.6)/2-.3,-.03),d.receiveShadow=!0,e.add(d);let f=new W(new du(13.4,r+1,.2),f4(2830138));f.position.set(0,r/2,-.26),e.add(f);for(let[t,n]of[[[[-6.5,r+.3],[-6.5,8.6],[-.8,r+.3]],a.azul],[[[6.5,r+.3],[6.5,10.2],[1.6,r+.3]],a.oscuro],[[[-6.5,-.3],[-6.5,3.2],[-3.9,-.3]],a.oscuro]]){let r=x4(t,n);r.position.z=-.026,e.add(r)}let p={y:0,z:0,ang:0},m=[{y:-.32,z:0}];for(let e of y2)a4(e.hasta,0,p),m.push({y:p.y,z:p.z});let h={[-1]:{a:[.75,.55,.9,.6,.8],b:[0,.28,.05,.3,.1],c:[.5,.6,.45,.6,.5]},1:{a:[.6,.9,.55,.85,.65],b:[0,.12,.32,.08,.22],c:[.6,.45,.6,.5,.55]}},g=[a.pared,a.azul,0xeceff1,a.oscuro,a.pared,0xc4c9cd].map(e=>new U(e)),_=[],v=[],y=[],b=[],x=new V,S=new V,C=new V,w=new V,T=new V,E=new ui,D=new hr,O=new hr,k=new V,A=new V,j=new V(0,0,1),M=new El(c,f4(0xffffff),400),N=0,P=0,ee=(e,t,n,r)=>{let i=t,a=n;C.crossVectors(x.subVectors(i,e),S.subVectors(a,e)),C.z<0&&([i,a]=[a,i],C.negate());let s=C.length()/2;C.normalize(),w.subVectors(i,e).normalize(),T.crossVectors(C,w);let c=g[(P*5+(r>0?2:0)+Math.floor(o()*2))%g.length];P++;for(let t of[e,i,a])_.push(t.x,t.y,t.z),v.push(C.x,C.y,C.z),x.subVectors(t,e),y.push(x.dot(w)/1.2,x.dot(T)/1.2),b.push(c.r,c.g,c.b);let l=Math.floor(s*2.2),d=u[Math.floor(o()*u.length)];for(let t=0;t<l&&N<400;t++){let t=.08+o()*.84,n=.08+o()*.84;t+n>.92&&(t=.92-t*.9,n=.92-n*.9),A.copy(e).addScaledVector(x.subVectors(i,e),t).addScaledVector(S.subVectors(a,e),n).addScaledVector(C,.02);let r=.06+o()*.07;D.setFromUnitVectors(j,C).multiply(O.setFromAxisAngle(j,o()*6.28)),E.compose(A,D,k.set(r*1.2,r*.9,r*.55)),M.setMatrixAt(N,E),M.setColorAt(N++,o()<.65?d.color:u[Math.floor(o()*u.length)].color)}},te=(e,t,n)=>new V(e,t,n);for(let t of[-1,1]){let n=Object.fromEntries(Object.entries(h[t]).map(([e,t])=>[e,m.map((n,r)=>e===`b`&&r===0?0:t[r%t.length])])),r=m.map(e=>te(t*i,e.y,e.z)),o=m.map((e,r)=>te(t*(i+n.a[r]),e.y,e.z*.5+n.b[r])),s=m.map((e,r)=>te(t*(i+n.a[r]+n.c[r]),e.y,-.02));for(let e=0;e<m.length-1;e++)for(let[n,i]of[[r,o],[o,s]])(e+(n===r?0:1))%2?(ee(n[e],i[e],i[e+1],t),ee(n[e],i[e+1],n[e+1],t)):(ee(n[e],i[e],n[e+1],t),ee(i[e],i[e+1],n[e+1],t));let c=m.length-1,l=new bs().setFromPoints([r[c],o[c],te(t*i,r[c].y,-.02),o[c],s[c],te(t*i,r[c].y,-.02)]);l.computeVertexNormals(),e.add(new W(l,f4(a.canto,{side:2})));let u=w4(t<0?5090295:0xf783ac,0xf1f3f5,t<0?1598635:0xa61e4d),d=t*(i+n.a[c]*.55),f=r[c].y-.25,p=r[c].z*.72;for(let t of[-.05,.05]){let n=new W(T4(new fu(.013,.013,f-1.1,8),f-1.1),u);n.position.set(d+t,1.1+(f-1.1)/2,p),e.add(n)}let g=new W(T4(new Tf(.07,.02,8,16),.44,!0),u);g.position.set(d,1.05,p),e.add(g)}let ne=new bs;ne.setAttribute(`position`,new os(_,3)),ne.setAttribute(`normal`,new os(v,3)),ne.setAttribute(`uv`,new os(y,2)),ne.setAttribute(`color`,new os(b,3));let re=new W(ne,new lp({map:v4(),vertexColors:!0,roughness:.92,metalness:0}));re.castShadow=!0,re.receiveShadow=!0,e.add(re),M.count=N,M.castShadow=!0,e.add(M);let ie=[3650125,4350955,0xe64980,0xf59f00,0x9c36b5,0xf1f3f5,0xe03131],ae=a.volumen.map(e=>f4(e));for(let i of[-1,1]){let s=new pa,u=new W(new du(7,r,.2),f4(2830138));u.position.set(0,r/2,-.11),s.add(u);let d=new W(b4(new xf(7,r),7,r),y4(i<0?a.pared:0xcdd2d6));d.position.set(0,r/2,0),d.receiveShadow=!0,s.add(d);for(let[e,t]of[[[[i*3.5,0],[i*3.5,7.5],[-i*1.4,0]],i<0?a.oscuro:a.azul],[[[-i*3.5,r],[-i*3.5,6.8],[i*1.8,r]],i<0?a.azul:a.oscuro]]){let n=x4(e,t);n.position.z=.004,s.add(n)}for(let e=0;e<6;e++){let t=f4(ie[Math.floor(o()*ie.length)]),n=-3+e*1.2+o()*.3,i=.5+o()*.5,a=1;for(;i<r-.8;){let e=new W(c,t),r=.07+o()*.09;e.scale.set(r*1.2,r*.9,r*.55),e.position.set(n+a*(.1+o()*.2),i,.02),e.rotation.z=o()*6.28,s.add(e),i+=.4+o()*.35,n+=(o()-.5)*.12,a=-a}}for(let[e,t,n,r]of[[-1.9,3.4,.7,.4],[1.6,8.3,.8,2.1],[.4,11.6,.6,4]]){let a=new W(l,ae[Math.floor(o()*ae.length)]);a.scale.set(n,n*.4,n),a.rotation.set(Math.PI/2,r,0),a.position.set(i*e,t,n*.2),a.castShadow=!0,s.add(a)}let f=m4(i<0?q(`pared.gimnasio`):t.lema||q(`pared.lema`),{ancho:3.6,alto:.7,fondo:i<0?`#ff6a1a`:`#1b1e26`,color:i<0?`#1b1e26`:`#ffd43b`});f.position.set(-i*1.2,5.6,.012),s.add(f),s.position.set(i*(n/2+2.9),0,2),s.rotation.y=-i*.62,e.add(s)}let F=new W(new xf(40,26),new Tc({color:1382429}));F.rotation.x=Math.PI/2,F.position.set(0,r+1.9,9),e.add(F);let oe=f4(2764342),se=new du(26,.1,.1),ce=[1.4,4.4,7.4],le=new El(new du(.06,.86,.06),oe,ce.length*44),ue=0;for(let t of ce){for(let n of[r+1,r+1.6]){let r=new W(se,oe);r.position.set(0,n,t),e.add(r)}for(let e=0;e<44;e++)D.setFromAxisAngle(j,e%2?.785:-.785),E.compose(A.set(-12.9+e*.6,r+1.3,t),D,k.set(1,1,1)),le.setMatrixAt(ue++,E)}e.add(le);let de=new Tc({color:0xfff4d6});for(let t of[2.9,5.9])for(let n of[-4.2,0,4.2]){let i=new W(new du(2.6,.06,.16),de);i.position.set(n,r+.75,t),e.add(i)}let fe=new W(new xf(60,40),f4(5922667));fe.rotation.x=-Math.PI/2,fe.position.set(0,-.32,14),fe.receiveShadow=!0,e.add(fe);let pe=new du(2.22,.3,3.4);for(let t=0;t<4;t++){let r=new W(pe,f4(t%2?2844361:3108822));r.position.set(-n/2+1.125+t*2.25,-.15,1.7),r.receiveShadow=!0,e.add(r)}let me=new W(new du(n,.3,.35),f4(0xe03131));me.position.set(0,-.15,3.58),me.receiveShadow=!0,e.add(me);let he=new pa,ge=new W(new du(1.5,.08,.4),f4(0xb08a5a));ge.position.y=.45,he.add(ge);for(let e of[-.6,.6]){let t=new W(new du(.08,.45,.36),f4(2830138));t.position.set(e,.22,0),he.add(t)}let _e=new W(new du(.34,.4,.22),f4(0xe8590c));_e.position.set(-.4,.69,0);let ve=new W(new fu(.045,.045,.24,7),f4(2275535));ve.position.set(.35,.61,.02),he.add(_e,ve),he.position.set(-3.1,-.32,4.6),he.rotation.y=.25,e.add(s(he));let ye=new pa;ye.add(new W(new fu(.2,.16,.3,7),f4(3422784)));let be=new W(new fu(.18,.18,.04,7),f4(0xf8f9fa));be.position.y=.14;let xe=new W(new du(.03,.34,.03),f4(0xfab005));xe.position.set(.1,.22,0),xe.rotation.z=-.5,ye.add(be,xe),ye.position.set(3,-.17,4.3),e.add(s(ye));let Se=new pa,Ce=f4(0x9c7a4f);Se.add(new W(new du(1.6,1.3,.05),f4(8019773)));for(let e=0;e<4;e++){let t=new W(new du(1.6,.05,.36),Ce);t.position.set(0,-.62+e*.42,.18),Se.add(t)}let we=[0xfcc419,0xe03131,3382e3,5361510,0xf8f9fa];for(let e=0;e<3;e++)for(let t=0;t<5;t++){if(o()<.25)continue;let n=new W(new du(.2,.09,.26),f4(we[Math.floor(o()*we.length)]));n.position.set(-.62+t*.31,-.55+e*.42,.2),Se.add(n)}Se.position.set(5.6,.36,5.4),Se.rotation.y=-1.1,e.add(s(Se));let Te=new W(new du(1.3,1,.22),f4(3120708));Te.position.set(-5.9,.2,4.9),Te.rotation.set(-.2,.9,0),Te.castShadow=!0,e.add(Te);let Ee=new pa;Ee.add(new W(new fu(.2,.15,.34,6),f4(0xd9d2c5)));for(let[e,t,n,r]of[[0,.5,0,.32],[.16,.72,.08,.24],[-.15,.68,-.06,.26]]){let i=new W(new yf(r,0),f4(2853438));i.position.set(e,t,n),Ee.add(i)}Ee.position.set(-4.6,-.15,5.6),e.add(s(Ee))}var e3={rocodromo:E4,"rocodromo-2":E4,"rocodromo-3":E4,"rocodromo-4":E4,"rocodromo-5":E4,"rocodromo-6":E4,"rocodromo-6p":E4},t3={y:0,z:0,ang:0};function n3(e,t,n,r=.006){return a4(n,r,t3),e.position.set(t,t3.y,t3.z),e.rotation.x=t3.ang,e}var r3=new V;function i3(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;r3.copy(t),r3[r]=0,r3.normalize();let l=.5*o/(o+s),u=1-r3.angleTo(e)/c;return Math.sign(r3[n])===1?u*l:s/(o+s)+l+l*(1-u)}var a3=class e extends du{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new V,c=new V,l=new V(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new V,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=i3(m,c,`z`,`y`,i,n),f[a+1]=1-i3(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-i3(m,c,`z`,`y`,i,n),f[a+1]=1-i3(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-i3(m,c,`x`,`z`,i,e),f[a+1]=i3(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-i3(m,c,`x`,`z`,i,e),f[a+1]=1-i3(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-i3(m,c,`x`,`y`,i,e),f[a+1]=1-i3(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=i3(m,c,`x`,`y`,i,e),f[a+1]=1-i3(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},o3={hombroX:.19,hombroY:.5,caderaX:.1,brazo:.7,pierna:.93},s3=.3,c3=.1,l3=.11,u3=.22,d3=.12,f3={piel:0xf2b48c,camiseta:0xff6a1a,pantalon:2372724,arnes:0xf1f3f5,arnesOscuro:7961211,zapato:0xfcc419,goma:1777190,pelo:1777190,tiza:0xf3ede4,metal:0x9aa0a8},p3=.24,m3=(e,t=!1)=>new lp({color:e,flatShading:t,roughness:.82,metalness:0}),h3=new V(0,1,0),g3=new V(1,0,0),_3=new V,v3=new V,y3={y:0,z:0,ang:0},b3={y:0,z:0,ang:0},x3=12,S3=3,C3=8,w3=.013,T3=37,E3=Array.from({length:13},()=>new V),e6=new V,t6=new V,n6=new V,r6=new V,i6=new V,a6=new V,o6=new V,s6=new V,c6=new V,l6=new V,u6=new ui,d6=new hr,f6=new bi,p6=.05,m6=.055,h6=mr.clamp,g6=e=>(e.castShadow=!0,e);function _6(e,t,n,r,i,a=0,o=0,s=0,c=2){let l=new W(new a3(e,t,n,c,Math.min(r,Math.min(e,t,n)/2-.001)),i);return l.position.set(a,o,s),g6(l)}var v6=(e,t,n,r=8)=>g6(new W(new fu(t,e,1,r),n));function y6(e,t,n=0,r=0,i=0){let a=new W(new wf(e,10,7),t);return a.position.set(n,r,i),g6(a)}function b6(e,t,n,r,i=0,a=0,o=0,s=10){let c=new W(new fu(e,t,n,s),r);return c.position.set(i,a,o),g6(c)}var x6=0xff6a1a,S6=null;function C6(){S6||=p4(128,128,(e,t,n)=>{let r=e.createRadialGradient(t/2,n/2,0,t/2,n/2,t/2);r.addColorStop(0,`rgba(255,255,255,1)`),r.addColorStop(.35,`rgba(255,255,255,0.55)`),r.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=r,e.fillRect(0,0,t,n)});let e=new vc(new ic({map:S6,color:x6,transparent:!0,opacity:0,depthTest:!1,depthWrite:!1}));return e.renderOrder=5,e.visible=!1,e}function w6(e,t){let n=new pa;n.add(_6(.098,p3,.045,.02,t,0,0,-.012)),n.add(_6(.09,.14,.05,.02,e,0,0,.022));let r=_6(.084,.078,.048,.02,t,0,.084,.002);r.rotation.x=-.2,n.add(r),n.add(_6(.094,.078,.082,.026,e,0,-.083,.014)),n.add(_6(.1,.03,.06,.012,t,0,-.108,0)),n.add(_6(.1,.03,.012,.005,t,0,.032,.049)),n.add(_6(.1,.03,.012,.005,t,0,-.018,.051));let i=_6(.03,.014,.05,.006,t,0,-.112,.07);return i.rotation.x=.25,n.add(i),n.scale.set(1.28,1,1.28),n}function T6(e,t,n,r=.012,i=.022){let a=_6(r,1,i,.004,e);return eb(a,a6.set(...t).clone(),o6.set(...n).clone()),a}var E6=[[0,1,.1,.1,1,.25,.062,.2],[-.55,.9,.15,-.75,1,.2,.058,.19],[.55,.9,.1,.8,1,.05,.058,.18],[-.2,.95,.6,-.35,1,.85,.06,.18],[.3,.9,.65,.55,.9,.9,.056,.17],[-.3,.95,-.5,-.45,1,-.7,.056,.16],[.25,.95,-.55,.4,1,-.8,.056,.17],[-1,.5,.1,-1,.45,.15,.056,.17],[1,.55,.2,1,.6,.3,.056,.18],[-.95,.15,.5,-1,-.1,.55,.052,.15],[.95,.1,.45,1,-.15,.5,.052,.15],[-.9,.6,-.45,-1,.55,-.6,.05,.14],[.9,.65,-.4,1,.7,-.5,.05,.15],[-.5,.4,.95,-.7,.35,1,.056,.15],[.45,.5,.95,.65,.55,1,.056,.16],[0,.3,1,.1,-.1,1,.056,.14],[-.4,.6,-1,-.55,.5,-1,.05,.13],[.1,.7,-1,.15,.65,-1,.054,.14],[.55,.6,-.9,.75,.45,-1,.048,.12],[-.5,-.35,.95,-.55,-1,.75,.05,.12,1],[0,-.45,1,.05,-1,.8,.052,.13,1],[.5,-.35,.95,.6,-1,.7,.05,.12,1]];function eb(e,t,n){a6.subVectors(n,t);let r=Math.max(a6.length(),1e-4);e.position.addVectors(t,n).multiplyScalar(.5),e.quaternion.setFromUnitVectors(h3,a6.divideScalar(r)),e.scale.y=r}function tb(e,t,n,r,i){c6.lerpVectors(t,n,r),l6.lerpVectors(t,n,i),eb(e,c6,l6)}function nb(e,t,n,r,i,a){a6.subVectors(t,e);let o=a6.length(),s=(n+r)*.999;o>s&&(t.copy(e).addScaledVector(a6,s/o),a6.subVectors(t,e),o=s),o=Math.max(o,.05),a6.divideScalar(o);let c=h6((n*n-r*r+o*o)/(2*o),-n,n),l=Math.sqrt(Math.max(0,n*n-c*c));o6.copy(i).addScaledVector(a6,-i.dot(a6)),o6.lengthSq()<1e-6&&o6.set(0,0,1),o6.normalize(),a.copy(e).addScaledVector(a6,c).addScaledVector(o6,l)}var rb=class{constructor(e,t,n={}){this.scene=e;let r=this.raiz=new pa;e.add(r);let i=m3(f3.piel),a=m3(f3.camiseta),o=m3(f3.pantalon),s=m3(f3.zapato),c=m3(f3.pelo),l=m3(f3.goma),u=m3(f3.arnes),d=m3(f3.arnesOscuro),f=m3(f3.tiza),p=m3(1447965),m=m3(0xf1f3f5),h=m3(7106936),g=this.grupo=new pa,_=this.cadera=new pa;_.add(_6(.31,.2,.2,.06,o,0,0,0));for(let e of[-1,1])_.add(y6(.093,o,e*o3.caderaX,-.05,0));_.add(_6(.33,.048,.22,.02,u,0,.074,0)),_.add(_6(.05,.04,.012,.005,m3(f3.metal),.05,.074,-.112)),_.add(_6(.03,.1,.05,.012,u,0,.03,-.125));for(let e of[-1,1])_.add(_6(.014,.014,.1,.005,p,e*.172,.05,.02));this.bolsa=function(e,t){let n=new pa,r=m3(f3.tiza);n.add(_6(.035,.05,.02,.006,t,0,-.005,.012)),n.add(b6(.06,.05,.13,e,0,-.095,.058)),n.add(b6(.05,.036,.02,e,0,-.17,.058)),n.add(b6(.065,.065,.032,t,0,-.022,.058)),n.add(b6(.054,.054,.008,r,0,-.004,.058)),n.add(_6(.014,.07,.02,.005,t,.066,-.08,.058));let i=new fd;i.moveTo(-.026,-.016),i.lineTo(-.009,.014),i.lineTo(0,0),i.lineTo(.01,.02),i.lineTo(.026,-.016),i.closePath();let a=new W(new Cf(i),r);return a.position.set(0,-.1,.118),n.add(a),n}(u,d),this.bolsa.position.set(.045,.06,.1),_.add(this.bolsa),g.add(_);let v=this.torso=new pa;v.position.set(0,.09,0);let y=_6(.39,.49,.21,.085,a,0,.235,-.01,3),b=y.geometry.attributes.position;for(let e=0;e<b.count;e++){let t=h6(b.getY(e)/.49+.5,0,1);b.setX(e,b.getX(e)*(.83+.17*t)),b.setZ(e,b.getZ(e)*(.9+.1*t))}v.add(y),v.add(_6(.1,.09,.1,.03,i,0,.5,-.01));for(let e of[-1,1])v.add(y6(.074,a,e*o3.hombroX,.41,-.02));this.cabeza=new pa,this.cabeza.position.set(0,.54,-.015),this.cabeza.add(_6(.25,.23,.23,.07,i,0,.125,0));for(let e of[-1,1]){this.cabeza.add(_6(.03,.06,.05,.012,i,e*.128,.11,.005)),this.cabeza.add(_6(.036,.062,.012,.005,p,e*.056,.118,-.114));let t=_6(.064,.016,.012,.004,c,e*.056,.172,-.114);t.rotation.z=e*.16,this.cabeza.add(t)}this.pelo=function(e){let t=new pa,n=m3(e.color.getHex(),!0);t.userData.mat=n,t.userData.mechones=[];let r=g6(new W(new yf(1,1),n));r.scale.set(.15,.125,.144),r.position.set(0,.182,.034),r.rotation.y=.3,t.add(r);let i=new V,a=new V;return E6.forEach(([e,r,o,s,c,l,u,d,f],p)=>{i.set(e,r,o).normalize(),a.set(s,c,l).normalize();let m=g6(new W(new pu(u*1.14,d,4+p%2),n));m.position.set(0+i.x*.15*.86,.182+i.y*.125*.86,.034+i.z*.144*.86).addScaledVector(a,d*.5-.035),m.quaternion.setFromUnitVectors(h3,a),m.rotateY(p*1.3),f||t.userData.mechones.push(m),t.add(m)}),t}(c),this.casco=function(e,t){let n=new pa,r=.177,i=.163,a=.186,o=new pa;o.position.set(0,.162,.014),o.rotation.x=.1,n.add(o);let s=g6(new W(new wf(1,18,9,0,Math.PI*2,0,Math.PI*.54),e));s.scale.set(r,i,a),o.add(s);let c=b6(1,1,.024,t,0,-.012,0,18);c.scale.set(.181,1,.19),o.add(c);let l=g6(new W(new Tf(1,.05,5,16,Math.PI),t));l.scale.set(.189,.166,.42),l.rotation.y=Math.PI/2,o.add(l);let u=_6(.2,.016,.046,.007,e,0,-.006,-.194);u.rotation.x=-.12,o.add(u);let d=(e,n,s)=>{let c=r*Math.sin(e)*Math.cos(n),l=i*Math.cos(e),u=a*Math.sin(e)*Math.sin(n),d=_6(s,.02,.012,.005,t,c*.992,l*.992,u*.992);d.lookAt(c+c/(r*r)*.01,l+l/(i*i)*.01,u+u/(a*a)*.01),o.add(d)};for(let e of[0,Math.PI]){for(let t of[-.62,0,.62])d(.74,e+t,.056);for(let t of[-.36,.36])d(1.12,e+t,.062)}for(let e of[-1,1])for(let n of[-1,1]){let i=_6(.022,.032,.012,.004,t,e*.181*Math.sin(.62),.006,n*.19*Math.cos(.62));i.rotation.y=Math.atan2(e*Math.sin(.62)/r,n*Math.cos(.62)/a),o.add(i)}let f=b6(.022,.022,.014,t,0,-.03,.184,8);f.rotation.x=Math.PI/2,o.add(f);for(let e of[-1,1])n.add(T6(t,[e*.15,.15,-.075],[e*.134,.04,-.012])),n.add(T6(t,[e*.152,.135,.085],[e*.134,.04,-.012])),n.add(T6(t,[e*.134,.045,-.012],[e*.128,0,-.03]));return n.add(_6(.262,.012,.022,.004,t,0,.002,-.03)),n.add(_6(.034,.02,.028,.006,e,.07,.002,-.03)),n}(m,h),this.gorra=function(e,t){let n=new pa,r=g6(new W(new wf(1,10,5,0,Math.PI*2,0,Math.PI/2),e));r.scale.set(.172,.146,.176),r.position.set(0,.176,.026),n.add(r);let i=b6(1,1,.02,e,0,.172,.026,10);i.scale.set(.173,1,.177),n.add(i),n.add(y6(.016,t,0,.322,.026));let a=g6(new W(new fu(1,1,1,12,1,!1,Math.PI/2,Math.PI),t));return a.scale.set(.15,.014,.2),a.position.set(0,.176,-.1),a.rotation.x=-.16,n.add(a),n.add(_6(.1,.03,.012,.005,t,0,.215,-.146)),n.add(_6(.09,.018,.012,.005,t,0,.19,.2)),n}(m,h),this.casco.visible=this.gorra.visible=!1,this.cabeza.add(this.pelo,this.casco,this.gorra),this.mat={piel:i,camiseta:a,pantalon:o,zapato:s,pelo:c,peinado:this.pelo.userData.mat,arnes:u,arnesOscuro:d,casco:m,cascoOscuro:h},v.add(this.cabeza),g.add(v),r.add(g),this.ext={};for(let e of[`mi`,`md`,`pi`,`pd`]){let t=e[0]===`m`,c=e[1]===`i`?-1:1,d={mano:t,sgn:c,padre:t?v:_,local:t?new V(c*o3.hombroX,.41,-.02):new V(c*o3.caderaX,-.05,0),l1:t?.37:.46,l2:t?.38:.45,doblar:t?new V(c*.65,-.75,.45):new V(c,.22,-.24),a:t?v6(.058,.05,i):v6(.078,.064,i),b:t?v6(.05,.04,i):v6(.063,.046,i),nudo:y6(t?.051:.066,i),raiz:new V,medio:new V,punta:new V,tobillo:new V,talon:new V,sep:0,pat:0,rod:0,rodV:0,rodEn:null,rodLado:0,aire:0,emp:0,empV:0,rumbo:0};t?(d.manga=v6(.074,.069,a),d.luz=[i.clone(),f.clone()],d.fin=new pa,d.fin.add(_6(.1,.11,.08,.032,d.luz[0])),d.fin.add(_6(.102,.055,.082,.025,d.luz[1],0,.033,0)),r.add(d.fin,d.manga)):(d.pernera=v6(.094,.085,o),d.pernil=v6(.098,.094,u),d.tira=v6(.008,.008,u,5),d.luz=[s.clone(),l.clone()],d.pie=w6(d.luz[0],d.luz[1]),r.add(d.pie,d.pernera,d.pernil,d.tira)),r.add(d.a,d.b,d.nudo);for(let e of d.luz)e.emissive.setHex(x6),e.emissiveIntensity=0;n.fantasma||r.add(d.halo=C6()),this.ext[e]=d}if(this.anclaje=t,this.cuerda=null,!n.fantasma){let e=new bs;e.setAttribute(`position`,new rs(new Float32Array(999),3)),e.setAttribute(`normal`,new rs(new Float32Array(999),3)),e.setAttribute(`uv`,new rs(new Float32Array(666),2));let t=[];for(let e=0;e<36;e++)for(let n=0;n<C3;n++){let r=e*9+n,i=r+C3+1;t.push(r,r+1,i,r+1,i+1,i)}e.setIndex(t);let n=w4();this.cuerda=new W(e,n),this.cuerda.frustumCulled=!1,this.cuerda.castShadow=!0;let i=T4(new Ef(.019,w3*.95,40,6,2,3),.4,!0);this.nudoCuerda=new pa;let a=g6(new W(i,n));a.scale.set(.8,1.25,.7);let o=new W(T4(new fu(w3*.9,w3*.9,.07,C3),.07),n);o.position.set(.026,-.045,.012),o.rotation.z=.5,this.nudoCuerda.add(a,o),r.add(this.cuerda,this.nudoCuerda)}this.balCadera=0,this.cuelga=0,this.tCuelga=9,this.aireAntes=0,this.despego=0,this.balHombros=0,this.giro=0,this.vista=0,this.apreton=0,this.fase=0,this.cabeceo=.1,n.fantasma&&this.hacerFantasma()}vestir(e={}){let t=this.mat,n=e=>Number.isFinite(e);for(let r of[`piel`,`camiseta`,`pantalon`,`zapato`])n(e[r])&&t[r].color.setHex(e[r]);for(let e of Object.values(this.ext))e.luz[0].color.copy(e.mano?t.piel.color:t.zapato.color);if(n(e.pelo)&&(t.pelo.color.setHex(e.pelo),t.peinado.color.setHex(e.pelo)),n(e.arnes)&&(t.arnes.color.setHex(e.arnes),t.arnesOscuro.color.setHex(e.arnes).multiplyScalar(.5)),n(e.casco)&&(t.casco.color.setHex(e.casco),t.cascoOscuro.color.setHex(e.casco).multiplyScalar(.3)),e.cabeza){this.casco.visible=e.cabeza===`casco`,this.gorra.visible=e.cabeza===`gorra`;for(let t of this.pelo.userData.mechones)t.visible=e.cabeza===`nada`}if(e.pernera){let n=e.pernera===`largo`,r=n?1.15:1;for(let e of[`pi`,`pd`]){let i=this.ext[e];i.a.material=i.b.material=i.nudo.material=n?t.pantalon:t.piel,i.a.scale.x=i.a.scale.z=i.b.scale.x=i.b.scale.z=r,i.nudo.scale.setScalar(r)}}}hacerFantasma(){let e=this.material=new up({color:0xa5d8ff,emissive:1867478,emissiveIntensity:.5,transparent:!0,opacity:.5,depthWrite:!1}),t=new Tc({colorWrite:!1,transparent:!0}),n=[];this.raiz.traverse(e=>e.isMesh&&n.push(e));for(let r of n){r.material=e,r.castShadow=!1,r.renderOrder=2;let n=new W(r.geometry,t);n.renderOrder=1,r.add(n)}}iluminar(e,t){let n=this.ext[e];if(n.halo){for(let e of n.luz)e.emissiveIntensity=.85*t;n.halo.visible=t>.01,n.halo.visible&&(n.halo.position.copy(n.mano?n.fin.position:n.pie.position),n.halo.scale.setScalar(.56+.2*t),n.halo.material.opacity=.72*t)}}pulso(e=1){this.apreton=Math.min(2,Math.max(this.apreton,e))}actualizar(e,t,n={}){let r=n.dt??.016,i=1-Math.exp(-r*9),a=this.grupo,o=this.cadera,s=this.torso,c=h6((t.pd.y-t.pi.y)*.32,-.3,.3),l=h6((t.md.y-t.mi.y)*.26,-.26,.26)-(n.inclina||0),u=0;n.activo&&(u=(n.activo[1]===`i`?-1:1)*(n.activo[0]===`m`?.24:-.12)),this.balCadera+=(c-this.balCadera)*i,this.balHombros+=(l-this.balHombros)*i,this.giro+=(u-this.giro)*i,a4(e.y,s3,y3);let d=y3.ang;a.position.set(e.x,y3.y,y3.z);let f=n.suelto?0:n.aire||0,p=(e,n)=>!(f&n)&&!C2(t[e].y),m=!n.suelto&&(f===3||!p(`pi`,1)&&!p(`pd`,2)),h=Number(!!(f&1))+Number(!!(f&2));f&~this.aireAntes&&(this.tCuelga=0),this.aireAntes=f,this.tCuelga+=r;let g=m?.62+.19*h:f?.32:0;if(this.cuelga+=(g-this.cuelga)*(1-Math.exp(-r*7)),this.cuelga>.002){let n=this.cuelga;a4(t.mi.y,c3,b3);let i=b3.y,o=b3.z;a4(t.md.y,c3,b3),i=(i+b3.y)/2,o=(o+b3.z)/2;let s=h6((t.mi.y+t.md.y)/2-e.y,.3,1.2),c=.17*h*Math.exp(-this.tCuelga*1.7)*Math.sin(this.tCuelga*5.2),l=Math.abs(t.mi.y-t.md.y),u=i-Math.cos(c)*Math.min(s,1.1-l*.5),f=-1/0;for(let n=e.y-.6,r=Math.max(t.mi.y,t.md.y)+.3;n<=r;n+=.1)a4(n,0,b3),b3.y>u-.2&&b3.y<u+.7&&b3.z>f&&(f=b3.z);this.despego+=(Math.max(0,f+.29-(o+.05))-this.despego)*(1-Math.exp(-r*8)),a.position.y+=(u-a.position.y)*n,a.position.z+=(o+.05+this.despego+Math.sin(c)*s-a.position.z)*n,d+=(-c-d)*n}a.rotation.x=d,o.rotation.set(0,-this.giro*.5,this.balCadera),this.bolsa.rotation.z=-this.balCadera,s.rotation.set(0,this.giro,this.balHombros);let _=h6(n.cansancio||0,0,1);this.fase+=r*(2.3+5.5*_);let v=Math.sin(this.fase);this.apreton=this.apreton<.01?0:this.apreton*Math.exp(-r*11);let y=this.apreton;s.position.y=.09+v*(.004+.012*_),s.scale.set(1+.05*y+v*.012*(1+2*_),1-.075*y,1+.05*y),o.scale.set(1+.04*y,1-.05*y,1);let b=_>.72?-.22:n.arriba?.34:.1;this.cabeceo+=(b-this.cabeceo)*(1-Math.exp(-r*7)),this.vista+=((n.vista||0)-this.vista)*(1-Math.exp(-r*9)),this.cabeza.rotation.set(this.cabeceo,this.vista,-(n.mira||0)),a.updateMatrixWorld(!0);for(let i in this.ext){let o=this.ext[i],s=!o.mano&&i!==n.activo&&!!(f&(i===`pi`?1:2)),c=n.suelto||i===n.activo||s;o.sep+=(+!!c-o.sep)*(1-Math.exp(-r*(c?13:22))),o.raiz.copy(o.local).applyMatrix4(o.padre.matrixWorld);let l=t[i],u=c?null:s4(l.x,l.y);u!==null&&(o.rumbo=u);let p=Math.min(r,1/30);o.empV+=(((u===null?0:1)-o.emp)*520-o.empV*30)*p,o.emp=h6(o.emp+o.empV*p,0,1.25),u===null&&o.emp<.004&&(o.emp=o.empV=0);let m=o.emp,h=Math.min(m,1);if(o.mano)a4(l.y,c3+o.sep*.1-h*p6,y3),o.punta.set(l.x,y3.y,y3.z),nb(o.raiz,o.punta,o.l1,o.l2,_3.copy(o.doblar).applyAxisAngle(g3,d),o.medio),eb(o.a,o.raiz,o.medio),eb(o.b,o.medio,o.punta),tb(o.manga,o.raiz,o.medio,0,.5),o.fin.position.copy(o.punta),o.fin.quaternion.copy(o.b.quaternion),m>.002?(o.fin.quaternion.slerp(d6.setFromEuler(f6.set(y3.ang,0,o.rumbo+o.sgn*.5*(m-1))),h),o.fin.scale.set(1-.46*h,1+.22*h,1+.1*h)):o.fin.scale.setScalar(1);else{let t=o.sep;a4(l.y,l3+t*.14-h*m6,y3),o.punta.set(l.x,y3.y,y3.z),o.aire+=(+!!s-o.aire)*(1-Math.exp(-r*10)),o.aire>.002&&(o.punta.lerp(v3.set(o.sgn*.1+(l.x-e.x-o.sgn*.11),-1.04,.03).applyMatrix4(a.matrixWorld),o.aire),y3.ang*=1-o.aire);let u=Math.cos(y3.ang),f=Math.sin(y3.ang);o.pat+=(+(n.patea===i)-o.pat)*(1-Math.exp(-r*16));let g=o.pat,_=(.03+.11*t)*(1-g)-.02*g,v=(.16-.07*t)*(1-g)+.06*g;o.tobillo.set(o.punta.x-o.sgn*(.075-.05*t)*(1-g)-(n.haciaPlaca||0)*.12*g,o.punta.y+_*u-v*f,o.punta.z+_*f+v*u),s6.copy(o.tobillo),_3.copy(o.doblar),o.aire>.002&&_3.lerp(v3.set(o.sgn*.12,0,-1),o.aire),_3.applyAxisAngle(g3,d);let y=c?null:l4(l.x,l.y);if(y&&(o.rodEn=y),o.rodV+=((+!!y-o.rod)*380-o.rodV*27)*p,o.rod=h6(o.rod+o.rodV*p,0,1.2),!y&&o.rod<.004&&(o.rod=o.rodV=0),o.rod>.002){a4(o.rodEn.y,d3,b3);let t=l.x-e.x;o.rodLado+=((Math.abs(t)<.08?o.sgn:Math.sign(t))-o.rodLado)*(1-Math.exp(-r*6));let n=Math.max(0,(o.rodEn.ancho||0)/2-.09),i=h6(l.x+o.rodLado*u3,o.rodEn.x-n,o.rodEn.x+n);v3.set(i-(o.raiz.x+o.tobillo.x)/2,b3.y-(o.raiz.y+o.tobillo.y)/2,b3.z-(o.raiz.z+o.tobillo.z)/2).normalize(),_3.normalize().lerp(v3,Math.min(o.rod,1)).addScaledVector(v3,Math.max(0,o.rod-1)*.6)}nb(o.raiz,o.tobillo,o.l1,o.l2,_3,o.medio),o.punta.add(s6.subVectors(o.tobillo,s6)),eb(o.a,o.raiz,o.medio),eb(o.b,o.medio,o.tobillo),o.talon.subVectors(o.tobillo,o.punta).normalize().multiplyScalar(.055).add(o.tobillo),o.talon.y-=.03,a6.subVectors(o.punta,o.talon);let b=Math.max(a6.length(),1e-4);a6.divideScalar(b),o6.set(0,1,0).addScaledVector(a6,-a6.y),o6.lengthSq()<1e-4&&o6.set(0,0,-1),o6.normalize(),s6.crossVectors(a6,o6),o.pie.quaternion.setFromRotationMatrix(u6.makeBasis(s6,a6,o6)),m>.002&&o.pie.quaternion.multiply(d6.setFromAxisAngle(h3,-o.sgn*1.05*m)),o.pie.position.addVectors(o.talon,o.punta).multiplyScalar(.5),o.pie.scale.y=b/p3,tb(o.pernera,o.raiz,o.medio,0,.66),tb(o.pernil,o.raiz,o.medio,.2,.31),c6.set(o.sgn*.075,.06,.105).applyMatrix4(this.cadera.matrixWorld),l6.lerpVectors(o.raiz,o.medio,.25),l6.y-=Math.sin(d)*.094,l6.z+=Math.cos(d)*.094,eb(o.tira,c6,l6)}o.nudo.position.copy(o.medio),o.nudo.quaternion.copy(o.b.quaternion)}if(!this.cuerda)return;let x=e.y+.04,S=Math.max(this.anclaje.y,x+.2);a4(x,.15,y3),E3[0].set(e.x,y3.y,y3.z),this.cuelga>.002&&E3[0].lerp(v3.set(0,.04,-.15).applyMatrix4(a.matrixWorld),this.cuelga);for(let t=1;t<=x3;t++){let n=t/x3;a4(x+(S-x)*n,.15+(.1-.15)*n,y3),E3[t].set(e.x+(this.anclaje.x-e.x)*n,y3.y,y3.z)}let C=this.cuerda.geometry,w=C.attributes.position.array,T=C.attributes.normal.array,E=C.attributes.uv.array,D=(e,t)=>{let n=Math.min(Math.floor(e/S3),11),r=E3;return function(e,t,n,r,i,a){let o=i*i,s=o*i,c=(e,t,n,r)=>.5*(2*t+(n-e)*i+(2*e-5*t+4*n-r)*o+(3*t-e-3*n+r)*s);return a.set(c(e.x,t.x,n.x,r.x),c(e.y,t.y,n.y,r.y),c(e.z,t.z,n.z,r.z))}(r[Math.max(n-1,0)],r[n],r[n+1],r[Math.min(n+2,x3)],e/S3-n,t)},O=0,k=0,A=0;D(0,r6);for(let e=0;e<T3;e++){D(Math.min(e+1,36),i6),e===36?e6.subVectors(i6,D(e-1,t6)):e6.subVectors(i6,r6);let t=e6.length();e6.normalize(),t6.copy(g3).addScaledVector(e6,-e6.x).normalize(),n6.crossVectors(e6,t6),e===0&&(this.nudoCuerda.position.copy(r6).addScaledVector(e6,.07),this.nudoCuerda.quaternion.setFromUnitVectors(h3,e6));for(let e=0;e<=C3;e++){let t=e/C3*Math.PI*2,n=Math.cos(t),r=Math.sin(t),i=t6.x*n+n6.x*r,a=t6.y*n+n6.y*r,o=t6.z*n+n6.z*r;w[k]=r6.x+i*w3,w[k+1]=r6.y+a*w3,w[k+2]=r6.z+o*w3,T[k]=i,T[k+1]=a,T[k+2]=o,E[A]=e/C3,E[A+1]=O/S4,k+=3,A+=2}e<36&&(O+=t,r6.copy(i6))}C.attributes.position.needsUpdate=C.attributes.normal.needsUpdate=C.attributes.uv.needsUpdate=!0}},ib={general:1.8,efectos:1,menu:1.15,ambiente:1,sala:.22,musica:.45},ab=60/104/4,ob=e=>440*2**((e-69)/12),sb=[{bajo:45,notas:[57,60,64,67]},{bajo:41,notas:[53,57,60,64]},{bajo:48,notas:[55,60,64,67]},{bajo:43,notas:[55,59,62,67]}],cb={0:0,3:0,6:12,8:0,11:0,14:7},lb=[0,1,2,3,2,1,2,3],ub=[[[0,76,3],[3,79,3],[6,81,6],[12,79,2],[14,76,2]],[[0,74,4],[4,76,8]],[[0,72,3],[3,76,3],[6,79,6],[12,76,2],[14,72,2]],[[0,69,4],[4,72,8]],[[0,76,3],[3,79,3],[6,84,6],[12,81,2],[14,79,2]],[[0,76,4],[4,79,6],[12,76,2],[14,74,2]],[[0,74,3],[3,76,3],[6,79,6],[12,76,2],[14,74,2]],[[0,71,4],[4,74,8]]];function db({contexto:e=null,activo:t=!0,musica:n=!0}={}){let r=e,i=!1,a=null,o={on:!1,n:0,t:0},s=null,c=null,l={amb:null,viento:null,tLatido:0,tSuelto:0,descansa:!1,apurado:!1,fase:``,tVisto:0},u=(e,t)=>e+Math.random()*(t-e),d=(e,t=.05)=>e*(1+u(-t,t));function f(){if(i)return!0;try{r||=new(window.AudioContext||window.webkitAudioContext)}catch{return!1}let e=(e,t)=>{let n=r.createGain();return n.gain.value=e,n.connect(t),n},n=r.createWaveShaper(),o=new Float32Array(2049);for(let e=0;e<o.length;e++){let t=(e/1024-1)*2;o[e]=Math.tanh(1.15*t)/1.15}n.curve=o;let l=r.createGain();l.gain.value=.5,l.connect(n).connect(r.destination);let u=e(t?ib.general:0,l),d=r.createConvolver(),f=Math.floor(r.sampleRate*1.1),p=r.createBuffer(2,f,r.sampleRate);for(let e=0;e<2;e++){let t=p.getChannelData(e);for(let e=0;e<f;e++)t[e]=(Math.random()*2-1)*(1-e/f)**3.2*(e<400?e/400:1)}d.buffer=p;let m=e(ib.sala,u),h=r.createBiquadFilter();h.type=`lowpass`,h.frequency.value=3200,d.connect(h).connect(m);let g=e(ib.efectos,u);g.connect(d),a={general:u,efectos:g,menu:e(ib.menu,u),ambiente:e(ib.ambiente,u),sala:d},a.musica=e(0,u),a.colchon=r.createBiquadFilter(),a.colchon.type=`lowpass`,a.colchon.frequency.value=1500,a.colchon.Q.value=.4,a.colchon.connect(a.musica);let _=r.createDelay(1);_.delayTime.value=ab*3,_.connect(e(.34,_)),_.connect(e(.42,a.musica)),a.canta=e(1,a.musica),a.canta.connect(_);let v=Math.floor(r.sampleRate*1.5);s=r.createBuffer(1,v,r.sampleRate),c=r.createBuffer(1,v,r.sampleRate);let y=s.getChannelData(0),b=c.getChannelData(0),x=0;for(let e=0;e<v;e++)y[e]=Math.random()*2-1,x=(x+.02*y[e])/1.02,b[e]=x*3.5;return i=!0,!0}let p=()=>t&&i&&r.state!==`closed`;function m(e,t,n,r,i){e.setValueAtTime(0,t),e.linearRampToValueAtTime(n,t+r),e.setTargetAtTime(0,t+r,Math.max(.004,(i-r)/4))}function h(e,t,n,i={}){let a=r.currentTime+(i.en||0),o=r.createOscillator(),s=r.createGain();s.gain.value=0,o.type=i.tipo||`triangle`,o.frequency.setValueAtTime(Math.max(20,t),a),i.a&&o.frequency.exponentialRampToValueAtTime(Math.max(20,i.a),a+n*(i.resbala||1)),m(s.gain,a,i.vol??.1,i.ataque??.003,n),o.connect(s).connect(e),o.start(a),o.stop(a+n*1.7+.03)}function g(e,t,n,i={}){let a=r.currentTime+(i.en||0),o=r.createBufferSource(),l=r.createBiquadFilter(),u=r.createGain();o.buffer=i.grave?c:s,o.loop=!0,u.gain.value=0,l.type=i.filtro||`bandpass`,l.frequency.setValueAtTime(n,a),i.a&&l.frequency.exponentialRampToValueAtTime(i.a,a+t),l.Q.value=i.q??.9,m(u.gain,a,(i.vol??.1)*2.4,i.ataque??.002,t),o.connect(l).connect(u).connect(e),o.start(a,Math.random()),o.stop(a+t*1.7+.03)}function _(e,t,n,r,i=0){h(e,t,n,{tipo:`sine`,a:t*.5,vol:r,en:i}),h(e,t*2.8,n*.55,{tipo:`triangle`,a:t*1.5,vol:r*.55,en:i})}function v(e,t,n,i={}){let a=r.currentTime+(i.en||0),o=i.vol??.05,s=i.ataque??.05,c=i.suelta??.12,l=r.createOscillator(),u=r.createGain();u.gain.value=0,l.type=i.tipo||`sawtooth`,l.frequency.setValueAtTime(t,a),i.desafina&&l.detune.setValueAtTime(i.desafina,a),u.gain.setValueAtTime(0,a),u.gain.linearRampToValueAtTime(o,a+s),u.gain.setValueAtTime(o,a+Math.max(s,n-c)),u.gain.linearRampToValueAtTime(0,a+n),l.connect(u).connect(e),l.start(a),l.stop(a+n+.03)}function y(e,t,n,r=0){let i=Math.floor(t*34);for(let a=0;a<i;a++){let o=a/i,s=Math.sin(Math.PI*Math.min(1,o*1.15))**.7;g(e,u(.018,.035),u(1300,2900),{q:u(.7,1.6),vol:n*s*u(.45,1),en:r+o*t+u(0,.03)})}}let b={suelta(e){e.mano?g(a.efectos,.03,d(3600,.12),{q:.7,vol:.035}):g(a.efectos,.05,d(700,.15),{q:1.2,vol:.05})},mano(e){let t=e.mismo?.45:1,n=1+(e.racha||0)*.06;e.tipo===`pequena`?(g(a.efectos,.035,d(3900),{q:1.4,vol:.13*t}),h(a.efectos,420*n,.05,{vol:.07*t})):e.tipo===`cazo`||e.tipo===`inicio`?(g(a.efectos,.08,d(1100),{q:.8,vol:.14*t}),_(a.efectos,d(150),.13,.17*t),h(a.efectos,200*n,.08,{vol:.07*t})):e.tipo===`fisura`?(g(a.efectos,.11,d(1250,.15),{a:520,q:1.3,vol:.13*t}),_(a.efectos,d(128),.11,.15*t,.045),h(a.efectos,165*n,.07,{vol:.06*t,en:.045})):e.tipo===`lanza`?(g(a.efectos,.04,2600,{q:1,vol:.09*t}),h(a.efectos,1244,.3,{tipo:`sine`,vol:.07*t}),h(a.efectos,1865,.22,{tipo:`sine`,vol:.04*t})):e.tipo===`top`?(g(a.efectos,.05,2200,{q:.9,vol:.1*t}),h(a.efectos,1047,.35,{tipo:`sine`,vol:.09*t}),h(a.efectos,1568,.25,{tipo:`sine`,vol:.04*t})):(g(a.efectos,.06,d(2100,.12),{q:.8,vol:.15*t}),_(a.efectos,d(210),.07,.08*t),h(a.efectos,190*n,.07,{vol:.08*t})),e.mismo||g(a.efectos,.16,5200,{filtro:`highpass`,q:.4,vol:.02,en:.02})},pie(e){let t=e.mismo?.5:1;e.tipo===`repisa`?(h(a.efectos,d(250),.07,{tipo:`sine`,vol:.14*t}),h(a.efectos,d(415),.045,{tipo:`sine`,vol:.07*t}),g(a.efectos,.04,900,{q:1,vol:.08*t})):e.tipo===`fisura`?(g(a.efectos,.12,d(640,.15),{a:300,q:1.6,vol:.14*t}),_(a.efectos,d(92),.09,.12*t,.05),!e.mismo&&Math.random()<.55&&h(a.efectos,d(1180,.1),.07,{tipo:`sine`,a:1500,vol:.013,en:.04})):(g(a.efectos,.075,d(520,.15),{q:1.1,vol:.13*t}),_(a.efectos,d(105),.08,.12*t),!e.mismo&&Math.random()<.3&&h(a.efectos,d(1450,.1),.05,{tipo:`sine`,a:1750,vol:.012}))},apunta(){g(a.efectos,.018,2800,{q:2,vol:.03})},saltoListo(){h(a.efectos,660,.09,{tipo:`sine`,a:990,vol:.05})},salto(){g(a.efectos,.16,500,{q:.8,vol:.12}),g(a.efectos,.5,380,{a:2600,q:1.2,vol:.13,ataque:.12,en:.12}),h(a.efectos,200,.42,{tipo:`sine`,a:600,vol:.06,en:.1})},atrapa(){g(a.efectos,.11,1500,{q:.8,vol:.24}),_(a.efectos,140,.2,.26),h(a.efectos,150,.13,{vol:.12}),g(a.efectos,.3,5e3,{filtro:`highpass`,q:.4,vol:.035,en:.03})},pateo(){g(a.efectos,.08,640,{q:1,vol:.1}),g(a.efectos,.3,480,{a:3e3,q:1.3,vol:.12,ataque:.1,en:.17})},patada(){g(a.efectos,.1,1700,{q:.8,vol:.22}),_(a.efectos,115,.22,.3),h(a.efectos,92,.16,{vol:.12}),g(a.efectos,.25,4200,{filtro:`highpass`,q:.4,vol:.03,en:.03})},rodilla(){g(a.efectos,.14,1500,{a:700,q:.9,vol:.09}),_(a.efectos,150,.14,.14,.1),h(a.efectos,196,.12,{vol:.05,en:.1})},cuelga(){g(a.efectos,.09,900,{q:1,vol:.12}),g(a.efectos,.45,320,{a:1400,q:1.1,vol:.1,ataque:.1,en:.05}),_(a.efectos,110,.16,.2,.16)},fallo(){_(a.efectos,120,.07,.1),_(a.efectos,95,.09,.09,.09)},inicio(){h(a.menu,880,.09,{tipo:`sine`,vol:.05})},apuro(){h(a.efectos,620,.08,{tipo:`square`,vol:.06}),h(a.efectos,620,.08,{tipo:`square`,vol:.06,en:.13})},descanso(){g(a.efectos,.7,900,{a:380,q:.6,vol:.03,ataque:.25})},delante(){h(a.menu,784,.07,{tipo:`sine`,vol:.035}),h(a.menu,1047,.1,{tipo:`sine`,vol:.035,en:.06})},detras(){h(a.menu,392,.12,{tipo:`sine`,a:300,vol:.035})},caida(){h(a.efectos,480,.75,{tipo:`sine`,a:110,vol:.07}),g(a.efectos,.14,1900,{a:500,q:1.5,vol:.12})},suelo(){_(a.efectos,95,.3,.38),g(a.efectos,.22,170,{filtro:`lowpass`,q:.7,vol:.3,grave:!0}),g(a.efectos,.35,900,{a:300,q:.6,vol:.07,ataque:.04,en:.03})},top(e){h(a.efectos,1568,.9,{tipo:`sine`,vol:.16}),h(a.efectos,2093,.6,{tipo:`sine`,vol:.07}),[523,659,784,1047].forEach((e,t)=>{h(a.efectos,e,.24,{vol:.17,en:.1+t*.09}),h(a.efectos,e*2,.16,{tipo:`sine`,vol:.05,en:.1+t*.09})}),[523,659,784].forEach(e=>h(a.efectos,e,.7,{vol:.09,en:.5})),y(a.efectos,e.record?2.6:1.7,.085,.35),e.record&&([1047,1319,1568,2093,2637].forEach((e,t)=>h(a.efectos,e,.2,{tipo:`sine`,vol:.06,en:.95+t*.07})),h(a.efectos,1700,.38,{tipo:`sine`,a:2500,vol:.03,ataque:.05,en:1.5}))},enviado(e){h(a.menu,988,.08,{tipo:`sine`,vol:.07}),h(a.menu,1319,.34,{tipo:`sine`,vol:.07,en:.07}),e.primero&&[1568,1976,2637].forEach((e,t)=>h(a.menu,e,.3,{tipo:`sine`,vol:.05,en:.22+t*.08}))},otraVez(){g(a.menu,.22,1800,{a:420,q:1,vol:.06,ataque:.03})},ui(){h(a.menu,640,.045,{tipo:`sine`,a:470,vol:.07}),g(a.menu,.012,3200,{q:1,vol:.02})},uiOk(){h(a.menu,523,.07,{vol:.07}),h(a.menu,784,.13,{vol:.07,en:.06})},uiAtras(){h(a.menu,494,.09,{a:330,vol:.06})},uiHoja(){g(a.menu,.16,700,{a:2200,q:.9,vol:.045,ataque:.04}),h(a.menu,587,.05,{tipo:`sine`,vol:.05})},uiNivel(e){let t=[392,494,587,698,784][(e.n||1)-1]||392;g(a.menu,.03,2400,{q:1,vol:.04}),h(a.menu,t,.12,{vol:.08})},uiModo(e){h(a.menu,[440,554,659][e.n||0]||440,.09,{tipo:`sine`,vol:.08})},uiCambio(){h(a.menu,587,.04,{tipo:`sine`,vol:.06}),h(a.menu,740,.05,{tipo:`sine`,vol:.05,en:.035})},uiSi(){h(a.menu,520,.05,{tipo:`sine`,vol:.06}),h(a.menu,780,.08,{tipo:`sine`,vol:.06,en:.05})},uiNo(){h(a.menu,620,.05,{tipo:`sine`,vol:.06}),h(a.menu,415,.08,{tipo:`sine`,vol:.06,en:.05})},uiColor(e){h(a.menu,520*2**((e.n||0)%12/12),.07,{tipo:`sine`,a:880,resbala:2,vol:.07})},uiParte(){g(a.menu,.05,1500,{q:1.2,vol:.05}),h(a.menu,494,.05,{tipo:`sine`,vol:.05})},uiDado(){for(let e=0;e<5;e++)g(a.menu,.02,u(1800,3400),{q:2,vol:.07,en:e*u(.035,.05)});h(a.menu,784,.12,{vol:.06,en:.24})},uiEntrar(){g(a.menu,.4,300,{a:2400,q:.8,vol:.06,ataque:.15}),[392,523,659].forEach((e,t)=>h(a.menu,e,.22,{vol:.07,en:t*.06}))},uiEscalar(){_(a.menu,160,.16,.14),[330,440,554,660].forEach((e,t)=>h(a.menu,e,.16,{vol:.07,en:t*.05})),g(a.menu,.9,2600,{a:260,q:.7,vol:.06,ataque:.2,en:.05})},uiVamos(){h(a.menu,660,.07,{vol:.07}),h(a.menu,990,.16,{vol:.08,en:.07})},uiAviso(){h(a.menu,330,.1,{tipo:`sine`,vol:.06}),h(a.menu,330,.1,{tipo:`sine`,vol:.06,en:.14})},uiBorrado(){g(a.menu,.4,1600,{a:220,q:.8,vol:.07}),h(a.menu,392,.3,{tipo:`sine`,a:196,vol:.06})}};function x(e,t={}){if(!p())return;let n=b[e];if(n)try{n(t)}catch{}}function S(e,t){let n=Math.max(0,t-r.currentTime),i=e%16,o=Math.floor(e/16)%16,s=sb[Math.floor(o%8/2)];(i===0||i===8||o%2==1&&i===11)&&(h(a.musica,135,.15,{tipo:`sine`,a:46,vol:.2,en:n}),h(a.musica,310,.03,{a:150,vol:.05,en:n})),(i===4||i===12)&&(g(a.musica,.09,1700,{q:.9,vol:.045,en:n}),g(a.musica,.045,3300,{q:.8,vol:.022,en:n})),i%4==2?g(a.musica,.03,7e3,{filtro:`highpass`,q:.5,vol:.03,en:n}):i%2==1&&o%4==3&&g(a.musica,.02,7500,{filtro:`highpass`,q:.5,vol:.012,en:n});let c=cb[i];if(c!==void 0&&(h(a.musica,ob(s.bajo+c),ab*2.3,{vol:.12,ataque:.006,en:n}),h(a.musica,ob(s.bajo+c+12),ab*1.6,{tipo:`sine`,vol:.03,ataque:.006,en:n})),i===0)for(let e of s.notas)v(a.colchon,ob(e),ab*15.5,{vol:.02,desafina:e%2?6:-6,en:n});if(i===6||i===14)for(let e of s.notas)h(a.colchon,ob(e+12),ab*1.6,{tipo:`sawtooth`,vol:.012,en:n});if(i%2==0&&h(a.canta,ob(s.notas[lb[i/2]]+12),ab*2.4,{vol:o<8?.045:.03,en:n}),o>=8)for(let[e,t,r]of ub[o-8])e===i&&(h(a.canta,ob(t),ab*r*1.15,{vol:.075,ataque:.012,en:n}),h(a.canta,ob(t+12),ab*r*.8,{tipo:`sine`,vol:.016,ataque:.012,en:n}))}function C(e){let t=r.currentTime;for(;o.t<e;)o.t>t-.03&&S(o.n,o.t),o.n++,o.t+=ab}function w(e,t,n,i){let a=r.createBufferSource(),o=r.createBiquadFilter(),l=r.createGain();return a.buffer=i?c:s,a.loop=!0,o.type=`bandpass`,o.frequency.value=t,o.Q.value=n,l.gain.value=0,a.connect(o).connect(l).connect(e),a.start(0,Math.random()),{s:a,fi:o,g:l}}let T=(e,t,n)=>{try{e.setTargetAtTime(t,r.currentTime,n)}catch{}};function E(){if(t&&f())try{r.state!==`running`&&r.resume&&r.resume()}catch{}}if(!e&&typeof addEventListener==`function`){for(let e of[`pointerdown`,`touchend`,`keydown`])addEventListener(e,E,{capture:!0,passive:!0});document.addEventListener(`visibilitychange`,()=>{if(i)try{document.hidden?r.suspend():t&&r.resume()}catch{}})}else e&&f();return{suena:x,pulso:function(e){if(!p())return;let t=r.currentTime;l.tVisto=t;try{if(l.amb||(l.amb=w(a.ambiente,420,.5,!0),l.tSuelto=t+u(4,9)),T(l.amb.g.gain,e.fase===`caida`?.02:.05,.6),t>l.tSuelto){l.tSuelto=t+u(7,16);let e=Math.random();e<.4?(h(a.sala,d(2900,.1),.12,{tipo:`sine`,vol:.05}),h(a.sala,d(4100,.1),.08,{tipo:`sine`,vol:.03,en:.04})):e<.75?_(a.sala,d(90,.15),.25,.22):g(a.sala,.12,d(800,.3),{q:1,vol:.1})}let r=e.fase===`caida`?Math.min(1,Math.abs(e.vy||0)/6.5):0;r>.02&&!l.viento&&(l.viento=w(a.efectos,500,.8,!1)),l.viento&&(T(l.viento.g.gain,r*.16,.05),T(l.viento.fi.frequency,400+r*1500,.05));let i=e.fase===`subiendo`&&e.gasto>0,s=i&&e.aguante<.38?1-e.aguante/.38:0;if(s>0&&t>=l.tLatido){let e=.08+s*.14;_(a.efectos,78,.11,e),_(a.efectos,62,.13,e*.7,.13),l.tLatido=t+60/(78+s*82)}let c=i&&e.aguante<.14;c&&!l.apurado&&x(`apuro`),l.apurado=c;let f=i&&e.estado===`descansando`&&e.aguante<.9;f&&!l.descansa&&t>(l.tRespiro||0)&&(x(`descanso`),l.tRespiro=t+3),l.descansa=f;let p=n&&e.fase===`menu`;p&&!o.on?(o.on=!0,o.n=0,o.t=t+.15,T(a.musica.gain,ib.musica,.45)):!p&&o.on&&(o.on=!1,T(a.musica.gain,0,.16)),o.on&&C(t+.4)}catch{}},pon:function(e){if((t=!!e)&&E(),i&&T(a.general.gain,t?ib.general:0,.03),!t&&i){for(let e of[`amb`,`viento`])if(l[e]){try{l[e].s.stop()}catch{}l[e]=null}}!t&&i&&(o.on=!1,a.musica.gain.value=0)},despierta:E,ponMusica:function(e){n=!!e},adelantaMusica:function(e){f()&&(a.musica.gain.value=ib.musica,o.n=0,o.t=0,C(e))},get musica(){return n},get salidaMusica(){return i?a.musica:null},nombres:Object.keys(b),get activo(){return t},get contexto(){return r},get salida(){return i?a.general:null}}}var fb=`escalada.temblor`,pb=`escalada.sonido`,mb=`escalada.musica`,hb=new ui,gb=new hr,_b=new bi,vb=new V,yb=new V,bb=new U,xb=[0xffffff,0xf1f3f5,0xe9ecef],Sb=[0xd8d2c6,0xc9c2b4],Cb=[0xdbe4ff,0xbac8ff,0xffffff],wb=[0xff6a1a,0xffd43b,5361510,5090295,0xf06595,0xffffff],Tb={LISTO:`listo`,ESCALANDO:`escalando`,DESCANSANDO:`descansando`,AGARRANDO:`agarrando`,MANO:`mano`,PIE:`pie`,SALTANDO:`saltando`,CAYENDO:`cayendo`,FIN:`fin`},Eb={colgado:.005,flexion:.007,pequena:.005,mano:.01,pie:.004,golpeMano:.029,golpePie:.0085,recupera:.17,esperaDescanso:.3,plenoDescanso:1.3,suelo:.5,estiradoMin:.35,estiradoMax:.75,desplome:.6,placa:.3,cazo:.35,cazoGasto:.2,cazoGolpe:.6,reposo:.04,cazoPostura:.3,salto:.28,remonte:.035,aPulso:.08,sinPies:.022,patada:.12,pieTecho:.25},e8=1,t8=e=>{e8=Math.max(0,e)},n8=e=>Math.min(1,Math.max(0,e));function r8(e=0){return e>0?1+Eb.desplome*e/15:Math.max(.5,1+Eb.placa*e/7)}function i8(e){let t=n8((e.estirado-Eb.estiradoMin)/(Eb.estiradoMax-Eb.estiradoMin)),n=1-.35*e.pequenas,r=1-.5*n8(e.descentrado/.45);return n8(t*n*r)}function a8(e){let t=n8((e-Eb.esperaDescanso)/(Eb.plenoDescanso-Eb.esperaDescanso));return t*t*(3-2*t)}function o8(e,t,n){if(e.piesSuelo>=2&&!t)return Eb.suelo;let r=e.piesSuelo>=2?.35:e.piesSuelo===1?.7:1,i=n8((e.estirado-Eb.estiradoMin)/(Eb.estiradoMax-Eb.estiradoMin)),a=r8(e.grados),o=e.cazos||0,s=(Eb.colgado+Eb.flexion*(1-i)+Eb.pequena*e.pequenas)*r*(1-Eb.cazoGasto*o);t===`mano`?s+=Eb.mano*(1+.6*e.pequenas):t===`pie`&&(s+=Eb.pie*(1+.3*e.pequenas));let c=e.piesAire||0;if(e.sinApoyo||(s*=a),s+=Eb.sinPies*c,s*=e8,t||c)return-s;let l=Math.max(i8(e),Math.min(1,Eb.cazoPostura*o)),u=Eb.recupera*l*(1+Eb.cazo*o)*a8(n)/a-s;return Math.max(u,Eb.reposo*(e.reposo||0)*a8(n))}var s8=(e,t,n=0,r=!1)=>(e?Eb.golpeMano:Eb.golpePie)*(t?1.5:r?Eb.cazoGolpe:1)*r8(n)*e8,c8=(e=0)=>Eb.salto*r8(e)*e8,l8=(e=0)=>Eb.patada*r8(e)*e8,u8=()=>Eb.remonte*e8,d8=e=>Eb.aPulso*(e/2)*e8,f8=[{id:`arcade`,nombre:`Arcade`,lema:K(`Sin cansancio`,`No fatigue`,`Sans fatigue`),gasto:0,sufijo:`.arcade`},{id:`medio`,nombre:K(`Medio`,`Medium`,`Moyen`),lema:K(`Cansa menos`,`Less fatigue`,`Moins de fatigue`),gasto:.6,sufijo:`.medio`},{id:`simulacion`,nombre:K(`Simulación`,`Simulation`,`Simulation`),lema:K(`Cansancio real`,`Real fatigue`,`Fatigue réelle`),gasto:1,sufijo:``}],p8=`escalada.modo`,m8=e=>f8.find(t=>t.id===e)||null,h8=[[K(`Turquesa`,`Turquoise`,`Turquoise`),2146217],[K(`Azul`,`Blue`,`Bleu`),1867478],[K(`Azul marino`,`Navy`,`Bleu marine`),2372724],[K(`Morado`,`Purple`,`Violet`),7358696],[K(`Rosa`,`Pink`,`Rose`),0xe64980],[K(`Rojo`,`Red`,`Rouge`),0xe03131],[K(`Naranja`,`Orange`,`Orange`),0xff6a1a],[K(`Amarillo`,`Yellow`,`Jaune`),0xfcc419],[K(`Verde`,`Green`,`Vert`),4243543],[K(`Blanco`,`White`,`Blanc`),0xf1f3f5],[K(`Gris`,`Gray`,`Gris`),8818326],[K(`Negro`,`Black`,`Noir`),2500655]],g8=[[K(`Castaño`,`Brown`,`Châtain`),7225122],[K(`Negro`,`Black`,`Noir`),1777190],[K(`Rubio`,`Blond`,`Blond`),0xd9a441],[K(`Pelirrojo`,`Red`,`Roux`),0xb5451b],[K(`Gris`,`Gray`,`Gris`),0xadb5bd],[K(`Blanco`,`White`,`Blanc`),0xf1f3f5],[K(`Azul`,`Blue`,`Bleu`),1867478],[K(`Rosa`,`Pink`,`Rose`),0xe64980],[K(`Verde`,`Green`,`Vert`),4243543],[K(`Morado`,`Purple`,`Violet`),7358696]],_8=[[K(`Muy clara`,`Very light`,`Très claire`),0xf8d5b8],[K(`Clara`,`Light`,`Claire`),0xf2b48c],[K(`Media`,`Medium`,`Moyenne`),0xd49a6a],[K(`Morena`,`Tan`,`Mate`),0xa86b42],[K(`Oscura`,`Dark`,`Foncée`),7291943]],v8=[{id:`casco`,nombre:K(`Cabeza`,`Head`,`Tête`),colores:h8,estilos:{clave:`cabeza`,opciones:[[`nada`,K(`Nada`,`None`,`Rien`)],[`casco`,K(`Casco`,`Helmet`,`Casque`)],[`gorra`,K(`Gorra`,`Cap`,`Casquette`)]]}},{id:`pelo`,nombre:K(`Pelo`,`Hair`,`Cheveux`),colores:g8},{id:`camiseta`,nombre:K(`Camiseta`,`T-shirt`,`T-shirt`),colores:h8},{id:`pantalon`,nombre:K(`Pantalón`,`Pants`,`Pantalon`),colores:h8,estilos:{clave:`pernera`,opciones:[[`largo`,K(`Largo`,`Long`,`Long`)],[`corto`,K(`Corto`,`Short`,`Court`)]]}},{id:`arnes`,nombre:K(`Arnés`,`Harness`,`Baudrier`),colores:h8},{id:`zapato`,nombre:K(`Zapatos`,`Shoes`,`Chaussons`),colores:h8},{id:`piel`,nombre:K(`Piel`,`Skin`,`Peau`),colores:_8}],y8=Object.freeze({cabeza:`nada`,pernera:`largo`,casco:0xf1f3f5,pelo:1777190,camiseta:0xff6a1a,pantalon:2372724,arnes:0xf1f3f5,zapato:0xfcc419,piel:0xf2b48c}),b8=`escalada.personaje`;function x8(e){let t={...y8};if(!e||typeof e!=`object`)return t;for(let n of v8){n.colores.some(([,t])=>t===e[n.id])&&(t[n.id]=e[n.id]);let r=n.estilos;r&&r.opciones.some(([t])=>t===e[r.clave])&&(t[r.clave]=e[r.clave])}return t}var S8=e=>`#${e.toString(16).padStart(6,`0`)}`,C8=`ad ae af ag ai al am ao aq ar as at au aw ax az ba bb bd be bf bg bh bi bj bl bm bn bo bq br bs bt bv bw by bz ca cc cd cf cg ch ci ck cl cm cn co cr cu cv cw cx cy cz de dj dk dm do dz ec ee eg eh er es et fi fj fk fm fo fr ga gb gd ge gf gg gh gi gl gm gn gp gq gr gs gt gu gw gy hk hm hn hr ht hu id ie il im in io iq ir is it je jm jo jp ke kg kh ki km kn kp kr kw ky kz la lb lc li lk lr ls lt lu lv ly ma mc md me mf mg mh mk ml mm mn mo mp mq mr ms mt mu mv mw mx my mz na nc ne nf ng ni nl no np nr nu nz om pa pe pf pg ph pk pl pm pn pr ps pt pw py qa re ro rs ru rw sa sb sc sd se sg sh si sj sk sl sm sn so sr ss st sv sx sy sz tc td tf tg th tj tk tl tm tn to tr tt tv tw tz ua ug um us uy uz va vc ve vg vi vn vu wf ws xk ye yt za zm zw`.split(` `),w8=new Set(C8),T8=`escalada.pais`,E8=null;try{E8=new Intl.DisplayNames([_y],{type:`region`})}catch{}var ex=e=>String(e).replace(/[&<>"']/g,e=>`&#${e.charCodeAt(0)};`),tx=e=>typeof e==`string`&&w8.has(e);function nx(e){if(!tx(e))return``;try{return E8?.of(e.toUpperCase())||e.toUpperCase()}catch{return e.toUpperCase()}}var rx=null;function ix(e,{hueco:t=!1}={}){if(!tx(e))return t?`<em class="bandera sin"></em>`:``;let n=ex(nx(e));return`<img class="bandera" src="${gy}banderas/${e}.svg" alt="${n}" title="${n}" width="20" height="15" loading="lazy" decoding="async">`}function ax(){let e=null;try{e=localStorage.getItem(T8)}catch{}return e===``||tx(e)?e:null}function ox(e){try{localStorage.setItem(T8,tx(e)?e:``)}catch{}}var sx=[`es`,`fr`,`de`,`us`,`gb`,`it`,`pt`,`mx`,`ar`,`co`,`cl`,`br`,`ca`,`nl`,`ch`,`jp`];function cx(){let e=e=>`<option value="${e}">${ex(nx(e))}</option>`;return`<option value="">${q(`pais.sin`)}</option><optgroup label="${q(`pais.habituales`)}">${sx.filter(tx).map(e).join(``)}</optgroup><optgroup label="${q(`pais.todos`)}">${function(){if(rx)return rx;let e=(e,t)=>e.n<t.n?-1:+(e.n>t.n);try{let t=new Intl.Collator(_y);e=(e,n)=>t.compare(e.n,n.n)}catch{}return rx=C8.map(e=>({c:e,n:nx(e)})).sort(e)}().map(t=>e(t.c)).join(``)}</optgroup>`}var lx={cliente:`ca-pub-2776797291135423`,hueco:``},ux={an:320,al:50},dx=!1;try{dx=!1}catch{}var fx=!!(lx.cliente&&lx.hueco)&&typeof navigator<`u`&&!navigator.webdriver,px=dx||fx,mx=`BLOCTOP`,hx=q(`m.lema`),gx=`escalada.nick`,_x=`escalada.pantalla`,vx=(e,t)=>{try{return e.getItem(t)}catch{return null}},yx=(e,t,n)=>{try{e.setItem(t,n)}catch{}},bx=e=>String(e).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]),xx={},Sx=e=>xx[e.id]||=u4(e),Cx=(e,t)=>({normal:e.colores.presa,pequena:e.colores.presaPequena,inicio:e.colores.presaInicio,cazo:e.colores.presaInicio,repisa:e.colores.presaInicio,top:e.colores.presaTop,lanza:2275535,canto:9926138,fisura:1316894,patada:0xe03131})[t],wx=`<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>`,Tx=e=>`<svg viewBox="0 0 24 24" width="26" height="26" fill="var(--c, none)" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${e}</svg>`,Ex={casco:Tx(`<path d="M4 15.5a8 8 0 0 1 16 0v1.5H4z"/><path d="M2.5 17h19" fill="none"/><path d="M12 7.5v9.5" fill="none"/>`),pelo:Tx(`<circle cx="12" cy="14" r="6" fill="none"/><path d="M5.2 13.6C4.4 8.2 7.6 4.5 12 4.5s7.6 3.7 6.8 9.1c-1.6-.4-2.9-1.6-3.6-3.2-2.3 1.9-5.8 3-10 3.2z"/>`),camiseta:Tx(`<path d="M8.5 4L3 7l2 4 2.5-1.2V20h9V9.8L19 11l2-4-5.5-3a3.5 3.5 0 0 1-7 0z"/>`),pantalon:Tx(`<path d="M6.5 4h11L19 20h-5.2L12 10l-1.8 10H5z"/>`),arnes:Tx(`<path d="M3.5 6.5h17v3.5h-17z"/><circle cx="8" cy="16" r="3.6" fill="none" stroke="var(--c, currentColor)" stroke-width="2.6"/><circle cx="16" cy="16" r="3.6" fill="none" stroke="var(--c, currentColor)" stroke-width="2.6"/><path d="M8 10v2.4M16 10v2.4" fill="none"/>`),zapato:Tx(`<path d="M4 6.5h4.5l2 4c2 1.5 4.5 2 7 2.8 1.8.6 2.5 2 2.5 3.7v1H4z"/><path d="M4 15h16" fill="none"/>`),piel:Tx(`<circle cx="12" cy="12" r="8"/><circle cx="9" cy="10.5" r="1.1" fill="#14161c" stroke="none"/><circle cx="15" cy="10.5" r="1.1" fill="#14161c" stroke="none"/><path d="M8.8 14.4c1.8 1.7 4.6 1.7 6.4 0" fill="none" stroke="#14161c"/>`)},e5=`<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 3l9.5 17h-19z"/></svg>`,t5=e=>[-1,1].map(t=>`<button class="m-fl" data-sector="${t}" data-donde="${e}" aria-label="${q(t<0?`m.sectorAntes`:`m.sectorDespues`)}">${(e=>`<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${e<0?`M15 5l-7 7 7 7`:`M9 5l7 7-7 7`}"/></svg>`)(t)}</button>`),n5=e=>`<header class="m-cab"><button class="b m-volver" data-accion="atras" aria-label="${q(`m.volver`)}">${wx}</button><h2${e.length>13?` class="m-largo"`:``}>${e}</h2><i class="m-rayas"></i></header>`,r5=e=>typeof e==`string`&&/^[0-9a-f-]{36}$/.test(e),i5=1,a5=.05,o5=100,s5=[`mi`,`md`,`pi`,`pd`],c5=11,l5=Math.round(360/a5),u5=`escalada.fantasma`,d5=e=>`escalada.fantasma.${e}`,f5=e=>Math.round(e*o5),p5=mr.clamp;function m5(e,t,n,r,i=0){e.push(f5(t.x),f5(t.y));for(let t of s5)e.push(f5(n[t].x),f5(n[t].y));e.push((r?s5.indexOf(r)+1:0)+8*(i&3))}function h5(e){try{let t=JSON.parse(localStorage.getItem(d5(e)));if(!t||t.v!==i5||!(t.t>0)||!(t.paso>0)||!Array.isArray(t.d)||t.d.length<22||t.d.length%c5)return null;for(let e of t.d)if(!Number.isFinite(e))return null;return t}catch{return null}}var g5=240;function _5(e,t,n,r){let i=e.d.length/c5,a=p5(t/e.paso,0,i-1),o=Math.min(i-2,Math.floor(a)),s=a-o,c=o*c5,l=c+c5,u=e.d,d=e=>(u[c+e]+(u[l+e]-u[c+e])*s)/o5;n.x=d(0),n.y=d(1),s5.forEach((e,t)=>{r[e].x=d(2+t*2),r[e].y=d(3+t*2)});let f=u[(s<.5?c:l)+10],p=f&7;return n.aire=f>>3,p?s5[p-1]:null}var v5={20261225:[{id:`pd`,presa:3,txt:K(`Los pies primero.`,`Feet first.`,`Les pieds d'abord.`)},{id:`pi`,presa:4,txt:K(`Ahora el otro pie.`,`Now the other foot.`,`Maintenant l'autre pied.`)},{id:`md`,presa:8,txt:K(`Ya llegas más arriba.`,`Now you can reach higher.`,`Maintenant tu vas plus haut.`)}]},Y=e=>document.querySelector(e);(function(e=document){document.documentElement.lang=_y;for(let t of e.querySelectorAll(`[data-t]`))t.innerHTML=q(t.dataset.t);for(let t of e.querySelectorAll(`[data-t-aria]`))t.setAttribute(`aria-label`,q(t.dataset.tAria));for(let t of e.querySelectorAll(`[data-t-ph]`))t.setAttribute(`placeholder`,q(t.dataset.tPh))})(),function(e){if(!i)return!1;for(let e of document.body.children)e.inert=!0;let t=document.createElement(`div`);t.id=`copia`,t.setAttribute(`role`,`alertdialog`),t.setAttribute(`aria-labelledby`,`copiaT`),t.style.cssText=`position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;padding:24px;background:#14161c;color:#e6e9ed;font:16px/1.5 -apple-system,"Segoe UI",Roboto,Arial,sans-serif;text-align:center`;let n=document.createElement(`div`);n.style.cssText=`max-width:420px`;let r=document.createElement(`div`);r.textContent=`BLOCTOP`,r.style.cssText=`font-size:44px;font-weight:900;font-style:italic;letter-spacing:1px;color:#f1f3f5`;let a=document.createElement(`h1`);a.id=`copiaT`,a.textContent=e(`copia.titulo`),a.style.cssText=`margin:18px 0 8px;font-size:21px;color:#f1f3f5`;let o=document.createElement(`p`);o.textContent=e(`copia.texto`),o.style.cssText=`margin:0 0 22px`;let s=document.createElement(`a`);return s.href=`https://bloctop.com/`,s.target=`_top`,s.rel=`noopener`,s.textContent=e(`copia.boton`),s.style.cssText=`display:inline-block;padding:12px 26px 11px;border-radius:9px;background:#ff6a1a;color:#14161c;font-weight:900;font-style:italic;text-decoration:none;box-shadow:0 4px 0 #c2410c`,n.append(r,a,o,s),t.append(n),document.body.append(t),s.focus(),!0}(q),s&&!E&&(/^(localhost|127\.|\[::1\]|192\.168\.|10\.)/.test(location.host)||navigator.webdriver||(m(`visita`,{p_origen:k(),p_nuevo:T}),function(){new URLSearchParams(location.search).get(`de`)&&(window.goatcounter={referrer:k()});let e=document.createElement(`script`);Object.assign(e,{src:D.programa,integrity:D.huella,crossOrigin:`anonymous`,async:!0}),e.dataset.goatcounter=D.cuenta,document.head.appendChild(e)}()));var y5=Y(`#cv`),b5=u4(),X=b5.presas,{scene:x5,camera:S5,renderer:C5,presasMalla:w5,anillo:T5,labios:E5}=function(e,t){let n=J.colores,r=new dy({canvas:t,antialias:!0,powerPreference:`high-performance`});r.setPixelRatio(Math.min(devicePixelRatio||1,2)),r.shadowMap.enabled=!0,r.shadowMap.type=2,r.toneMapping=4,r.toneMappingExposure=1.05;let i=new Sa;i.background=new U(n.fondo),i.fog=new xa(n.fondo,14,34);let a=new ym(48,1,.1,80),o=0xe03131,s={radio:.27,grueso:.045,fuera:.02,tablero:.41},c={hueco:.075,ancho:.14,grueso:.085,cola:.14,modulo:.6};i.add(new sm(0xfff0dc,3880516,1.15));let l=new Sm(0xffe0b0,2.6);a4(y2[y2.length-1].hasta,0,t3);let u=Math.max(0,t3.y-11.3);l.position.set(5.5,15+u,9),l.target.position.set(0,5+u/2,0),l.castShadow=!0,l.shadow.mapSize.set(2048,2048);let d=l.shadow.camera;d.left=-8,d.right=8,d.top=9+u/2,d.bottom=-8-u/2,d.near=1,d.far=40+u,l.shadow.bias=-4e-4,l.shadow.normalBias=.025,i.add(l,l.target);let f=new Sm(0x9db8ff,.55);f.position.set(-6,4,8),i.add(f);let p=v2.sector,m=h4(7),h=y2[y2.length-1].hasta,g=[],_=p4(Math.round(2*p*190),Math.round(h*190),(t,r,i)=>{let a=e=>(e+p)*190,s=e=>i-e*190;t.fillStyle=g4(n.pared),t.fillRect(0,0,r,i);for(let e of J.pintura||[])t.fillStyle=g4(e.color),t.beginPath(),e.puntos.forEach(([e,n],r)=>r?t.lineTo(a(e),s(n)):t.moveTo(a(e),s(n))),t.closePath(),t.fill();for(let e=0;e<9e3;e++)t.fillStyle=m()<.5?`rgba(0,0,0,0.035)`:`rgba(255,255,255,0.05)`,t.fillRect(m()*r,m()*i,1+m()*2,1+m()*2);let l=(e,n,r,i)=>{t.strokeStyle=`rgba(20,24,30,0.4)`,t.lineWidth=3,t.beginPath(),t.moveTo(e,n),t.lineTo(r,i),t.stroke(),t.strokeStyle=`rgba(255,255,255,0.3)`,t.lineWidth=1,t.beginPath(),t.moveTo(e+2,n+2),t.lineTo(r+2,i+2),t.stroke()};for(let e=1;e<4;e++)l(a(-p+e*2*p/4),0,a(-p+e*2*p/4),i);for(let e of y2){let t=Math.max(1,Math.round(e.largo/1.3));for(let n=0;n<t;n++)l(0,s(e.desde+n*e.largo/t),r,s(e.desde+n*e.largo/t))}t.fillStyle=`rgba(28,32,38,0.55)`;let u=0;for(let e=.1;e<h;e+=.19,u++)for(let n=-p+.08+u%2*.095;n<p;n+=.19)t.beginPath(),t.arc(a(n),s(e),1.9,0,6.3),t.fill();for(let n of e.presas)if(n.tipo!==`suelo`){for(let e=0;e<4;e++){let e=a(n.x+(m()-.5)*.2),r=s(n.y+(m()-.35)*.2),i=(.1+m()*.14)*190,o=t.createRadialGradient(e,r,0,e,r,i);o.addColorStop(0,`rgba(255,255,255,0.26)`),o.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=o,t.fillRect(e-i,r-i,i*2,i*2)}t.strokeStyle=`rgba(15,15,18,0.13)`,t.lineWidth=2.5;for(let e=0;e<5;e++){let e=n.x+(m()-.5)*.3,r=n.y-.12-m()*.3,i=.05+m()*.14;t.beginPath(),t.moveTo(a(e),s(r)),t.lineTo(a(e+(m()-.5)*.05),s(r-i)),t.stroke()}}let d=new Map;for(let t of e.presas)t.tipo===`fisura`&&d.set(t.fisura,[...d.get(t.fisura)||[],t]);for(let e of d.values()){let n=e[0],r=e[e.length-1],i=Math.hypot(r.x-n.x,r.y-n.y),o=(r.x-n.x)/i,l=(r.y-n.y)/i;t.setLineDash([]),t.lineCap=`butt`,t.strokeStyle=`#090a0d`,t.lineWidth=(c.hueco+.05)*190,t.beginPath(),t.moveTo(a(n.x-o*c.cola),s(n.y-l*c.cola)),t.lineTo(a(r.x+o*c.cola),s(r.y+l*c.cola)),t.stroke()}for(let n of e.presas){if(n.tipo!==`lanza`)continue;let r=e.presas[n.destino],i=r.x-n.x,o=r.y-n.y,c=Math.hypot(i,o),l=i/c,u=o/c,d=[n.x+l*.3,n.y+u*.3],f=[r.x-l*.36,r.y-u*.36];for(let[e,n]of[[`rgba(15,18,24,0.6)`,.085],[g4(2275535),.045]]){t.strokeStyle=t.fillStyle=e,t.lineWidth=n*190,t.setLineDash([.16*190,20.9]),t.beginPath(),t.moveTo(a(d[0]),s(d[1])),t.lineTo(a(f[0]-l*.12),s(f[1]-u*.12)),t.stroke(),t.setLineDash([]);let r=.1+n,i=.2+n;t.beginPath(),t.moveTo(a(f[0]+l*n*.5),s(f[1]+u*n*.5)),t.lineTo(a(f[0]-l*i-u*r),s(f[1]-u*i+l*r)),t.lineTo(a(f[0]-l*i+u*r),s(f[1]-u*i-l*r)),t.closePath(),t.fill()}}let f=h4(23);for(let n of e.presas){if(n.tipo!==`patada`)continue;let[r,i]=n.manos.map(t=>e.presas[t]),c=Math.sign((r.x+i.x)/2-n.x)||1;t.setLineDash([]),t.lineCap=`round`;for(let e=0;e<26;e++){let e=(f()-.5)*2.4+(c>0?0:Math.PI),r=.3+f()*.34,i=.05+f()*.13,o=n.x+Math.cos(e)*r,l=n.y+Math.sin(e)*r*.8,u=e+(f()-.5)*.9;t.strokeStyle=`rgba(12,12,15,${(.1+f()*.16).toFixed(2)})`,t.lineWidth=(.008+f()*.014)*190,t.beginPath(),t.moveTo(a(o),s(l)),t.lineTo(a(o+Math.cos(u)*i),s(l+Math.sin(u)*i)),t.stroke()}t.lineCap=`butt`,t.setLineDash([]);for(let e of[r,i])for(let[n,r]of[[`rgba(15,18,24,0.55)`,.06],[g4(o),.032]])t.strokeStyle=n,t.lineWidth=r*190,t.beginPath(),t.arc(a(e.x),s(e.y),.17*190,0,6.3),t.stroke();let l=(r.x+i.x)/2,u=Math.min(r.y,i.y)-.42,d=n.x-l,p=n.y-u,m=Math.hypot(d,p),h=d/m,g=p/m,_=[l+h*.1,u+g*.1],v=[n.x-h*.42,n.y-g*.42];for(let[e,n]of[[`rgba(15,18,24,0.6)`,.085],[g4(o),.045]]){t.strokeStyle=t.fillStyle=e,t.lineWidth=n*190,t.setLineDash([.16*190,20.9]),t.beginPath(),t.moveTo(a(_[0]),s(_[1])),t.lineTo(a(v[0]-h*.12),s(v[1]-g*.12)),t.stroke(),t.setLineDash([]);let r=.1+n,i=.2+n;t.beginPath(),t.moveTo(a(v[0]+h*n*.5),s(v[1]+g*n*.5)),t.lineTo(a(v[0]-h*i-g*r),s(v[1]-g*i+h*r)),t.lineTo(a(v[0]-h*i+g*r),s(v[1]-g*i-h*r)),t.closePath(),t.fill()}}});_.anisotropy=8;let v=new lp({map:_,roughness:.92,metalness:0}),y=new fd;y.moveTo(-.006,-.32),y.lineTo(-.006,0);for(let e of y2)a4(e.hasta,-.006,t3),y.lineTo(t3.z,t3.y);y.lineTo(-.3,t3.y),y.lineTo(-.3,-.32);let b=new W(new _f(y,{depth:2*p,bevelEnabled:!1}),f4(n.canto));b.rotation.y=-Math.PI/2,b.position.x=p,b.castShadow=!0,b.receiveShadow=!0,i.add(b);for(let t of y2){let n=new xf(2*p,t.largo),r=n.attributes.uv;for(let e=0;e<r.count;e++)r.setY(e,(t.desde+r.getY(e)*t.largo)/h);let a=new W(n,v);a.position.set(0,t.y0+t.largo/2*t.c,t.z0+t.largo/2*t.s),a.rotation.x=t.ang,a.receiveShadow=!0,i.add(a);let o=e.presas.filter(e=>e.y>=t.desde&&e.y<t.desde+1.2),c=o.length?o.reduce((e,t)=>e+t.x,0)/o.length:0,l=by(`tramo.${t.nombre}`,t.nombre),u=m4(t.grados?`${l} ${Math.abs(t.grados)}°`:l,{ancho:.78,alto:.15,fondo:`#1b1e26`,color:t.grados>0?`#ffa94d`:t.grados<0?`#74c0fc`:`#e9ecef`}),d=mr.clamp(c+(c>0?-1.3:1.3),-p+.5,p-.5),f=n=>e.presas.some(e=>e.tipo===`patada`&&Math.max(0,Math.abs(e.x-n)-.39)+Math.max(0,Math.abs(e.y-(t.desde+.22))-.075)<s.tablero+.04);f(d)&&(d=[d<0?-p+.5:p-.5,d<0?p-.5:-p+.5].find(e=>!f(e))??d),i.add(n3(u,d,t.desde+.22)),g.push({x:d,y:t.desde+.22,r:.5})}for(let e=2;e<=v2.topY;e+=2)i.add(n3(m4(`${e} m`,{ancho:.42,alto:.17,fondo:`#1b1e26`,color:`#e9ecef`}),-p+.3,e)),g.push({x:-p+.3,y:e,r:.35});let x=new pu(1,1,3),S=new _f(new fd([new B(0,0),new B(-1,0),new B(0,1)]),{depth:1,bevelEnabled:!1}).translate(0,0,-.5).rotateY(Math.PI/2),C=f4(1447965,{roughness:1}),w=[];for(let e of J.volumenes||[]){let t=new pa;if(e.forma===`cuna`){let n=e.ancho??.6,r=e.alto??.2,a=new W(S,f4(e.color));if(a.scale.set(n,e.tam,r),a.castShadow=!0,a.receiveShadow=!0,t.add(a),e.goma){let e=new W(new du(n*.86,.012,r*.8),C);e.position.set(0,-.006,r*.52);let i=f4(1447965,{roughness:1,emissive:0xff4fa3,emissiveIntensity:0}),a=new W(new du(n+.014,.07,.04),i);a.position.set(0,.024,r-.006),w.push({mat:i,k:0}),a.castShadow=!0,t.add(e,a)}for(let i of[-1,1]){let a=new W(new fu(.014,.014,.012,8),C);a.rotation.x=Math.PI/2-Math.atan2(r,e.tam),a.position.set(i*n*.3,e.tam*.55,r*.45+.004),t.add(a)}i.add(n3(t,e.x,e.y,0)),g.push({x:e.x,y:e.y+e.tam/2,r:Math.max(n,e.tam)/2+.5});continue}let n=new W(x,f4(e.color)),r=e.alto??.13;n.scale.set(e.tam*(e.ancho??1),r,e.tam),n.rotation.set(Math.PI/2,e.giro||0,0),n.position.z=r/2,n.castShadow=!0,n.receiveShadow=!0,t.add(n),i.add(n3(t,e.x,e.y,0)),g.push({x:e.x,y:e.y,r:e.tam+.5})}let T=n.volumen.map(e=>f4(e)),E=y2.map(e=>e.hasta),D=0;for(let t=2.3;t<h-1.3&&D<7;t+=.45)for(let n of D%2?[-1,1]:[1,-1]){let r=.4+m()*.2,a=n*(p-r-.08-m()*.15);if(!(e.presas.every(e=>Math.hypot(e.x-a,e.y-t)>r+.5)&&g.every(e=>Math.hypot(e.x-a,e.y-t)>r+e.r)&&E.every(e=>Math.abs(e-t)>Math.max(.45,r*.9))))continue;let o=new pa,s=new W(x,T[D%T.length]);s.scale.set(r,r*.38,r),s.rotation.set(Math.PI/2,m()*6.28,0),s.position.z=r*.19,s.castShadow=!0,s.receiveShadow=!0,o.add(s),i.add(n3(o,a,t,0)),g.push({x:a,y:t,r:r+.9}),D++;break}let O=f4(0xadb5bd,{metalness:.6,roughness:.4,flatShading:!1}),k=f4(3559367),j=new du(.05,.06,.012),M=new du(.022,.15,.01),N=new Tf(.03,.007,5,10),P=e.presas.filter(e=>e.tipo!==`suelo`);for(let t=2.5;t<e.presas[e.top].y-.4;t+=1.3){let e=P.filter(e=>Math.abs(e.y-t)<.9),n=e.length?e.reduce((e,t)=>e+t.x,0)/e.length:0,r=null;for(let e of[.45,-.45,.65,-.65]){let i=Math.min(...P.map(r=>Math.hypot(r.x-(n+e),r.y-(t-.1))));(!r||i>r.d)&&(r={x:n+e,d:i})}let a=new pa;a.add(new W(j,O));let o=new pa,s=new W(M,k);s.position.y=-.1;let c=new W(N,O);c.position.y=-.2,o.add(s,c),a.add(o),i.add(n3(a,r.x,t,.014)),o.rotation.x=Math.min(0,t3.ang)-t3.ang,g.push({x:r.x,y:t,r:.3})}let ee={top:n.presaTop,pequena:n.presaPequena,inicio:n.presaInicio,normal:n.presa,cazo:n.presaInicio,repisa:n.presaInicio,lanza:2275535,canto:9926138,fisura:658190,patada:o},te={top:.19,pequena:.068,inicio:.12,normal:.105,cazo:.16,canto:.15,fisura:.05},ne=new du(1,1,1),re=new Tf(1,.3,6,14),ie=new fu(.74,1,1,4).rotateX(Math.PI/2),ae=[new yf(1,0),new hu(1,0),new bf(1,1)],F=e.presas.map(e=>{if(e.tipo===`suelo`)return null;let t=te[e.tipo],n=new W(e.tipo===`repisa`||e.tipo===`fisura`?ne:e.tipo===`patada`?ie:e.tipo===`lanza`?re:ae[Math.floor(e.forma*ae.length)],f4(ee[e.tipo],{roughness:.8,emissive:0}));return a4(e.y,e.tipo===`repisa`?.1:e.tipo===`patada`?s.fuera+s.grueso/2:e.tipo===`lanza`?.035:e.tipo===`fisura`?.008:.02,t3),n.position.set(e.x,t3.y,t3.z),e.tipo===`repisa`?(n.scale.set(.66,.09,.24),n.rotation.set(t3.ang,0,0)):e.tipo===`fisura`?(n.scale.set(c.hueco-.012,.15,.012),n.rotation.set(t3.ang,0,e.rumbo),n.castShadow=!1):e.tipo===`lanza`?(n.scale.set(.125,.125,.11),n.rotation.set(t3.ang,0,0)):e.tipo===`patada`?(n.scale.set(s.radio,s.radio,s.grueso),n.rotation.set(t3.ang,0,0)):(e.tipo===`canto`?n.scale.set(t*1.45,t*.7,t*.8):n.scale.set(t*1.15,t*.85,t*(e.tipo===`cazo`?.75:.6)),n.rotation.set(t3.ang,0,e.tipo===`canto`?0:e.giro)),e.tipo!==`fisura`&&(n.castShadow=!0),n.receiveShadow=!0,n.userData.escala=n.scale.clone(),n.userData.pop=new V(1,1,1),i.add(n),n});{let t=f4(1908774,{roughness:.75}),n=f4(0xf1f3f5),r=f4(0xadb5bd,{roughness:.45,metalness:.6}),a=new fu(1,1,1,6).rotateX(Math.PI/2);for(let o of e.presas){if(o.tipo!==`patada`)continue;let e=new pa,c=new W(ie,t);c.scale.set(s.tablero,s.tablero,s.fuera),c.position.z=s.fuera/2;let l=new W(ie,n);l.scale.set(s.radio+.035,s.radio+.035,.008),l.position.z=s.fuera+.004,e.add(c,l);for(let[t,n]of[[1,0],[-1,0],[0,1],[0,-1]]){let i=new W(a,r);i.scale.set(.017,.017,.012),i.position.set(t*(s.tablero-.075),n*(s.tablero-.075),s.fuera+.004),e.add(i)}for(let t of e.children)t.castShadow=!0,t.receiveShadow=!0;i.add(n3(e,o.x,o.y,0))}}{let{hueco:t,ancho:n,grueso:r,cola:a,modulo:o}=c,s=h4(11),l=p4(112,480,(e,t,n)=>{e.fillStyle=`#d6bb8e`,e.fillRect(0,0,t,n);for(let r=0;r<70;r++){let r=s()*t,i=1+s()*3;e.fillStyle=s()<.6?`rgba(120,84,40,${.05+s()*.1})`:`rgba(255,240,210,0.14)`,e.fillRect(r,0,i,n)}for(let r=0;r<500;r++)e.fillStyle=s()<.5?`rgba(90,60,25,0.07)`:`rgba(255,245,225,0.12)`,e.fillRect(s()*t,s()*n,1+s()*2,2+s()*9);for(let r of[0,t]){for(let t=0;t<26;t++){let t=s()*n,i=10+s()*22,a=e.createRadialGradient(r,t,0,r,t,i);a.addColorStop(0,`rgba(255,255,255,0.6)`),a.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=a,e.fillRect(r-i,t-i,i*2,i*2)}e.strokeStyle=`rgba(20,22,26,0.16)`,e.lineWidth=2;for(let t=0;t<14;t++){let t=s()*n,i=r+(r?-1:1)*s()*26;e.beginPath(),e.moveTo(i,t),e.lineTo(i+(s()-.5)*6,t+8+s()*22),e.stroke()}}e.strokeStyle=`rgba(30,34,40,0.35)`,e.lineWidth=3,e.strokeRect(1.5,-4,t-3,n+8),e.strokeStyle=`rgba(30,34,40,0.4)`,e.lineWidth=2,e.beginPath(),e.moveTo(0,1),e.lineTo(t,1),e.stroke();for(let r of[n*.25,n*.75])e.fillStyle=`#2b3037`,e.beginPath(),e.arc(t/2,r,9,0,6.3),e.fill(),e.fillStyle=`#8a929c`,e.beginPath(),e.arc(t/2,r,5.5,0,6.3),e.fill(),e.fillStyle=`#15181c`,e.beginPath(),e.arc(t/2,r,2.6,0,6.3),e.fill()});l.wrapT=A,l.anisotropy=8;let u=new lp({map:l,roughness:.88,metalness:0}),d=new lp({color:0xa98b5c,roughness:.9,metalness:0}),f=new lp({color:1447965,roughness:.95,metalness:0}),p=new Map;for(let t of e.presas)t.tipo===`fisura`&&p.set(t.fisura,[...p.get(t.fisura)||[],t]);let m=e=>(a4(e,0,t3),t3.ang);for(let e of p.values()){let s=Math.hypot(e[1].x-e[0].x,e[1].y-e[0].y);for(let c=0;c<e.length;){let l=c;for(;l+1<e.length&&Math.abs(m(e[l+1].y)-m(e[c].y))<1e-4;)l++;let p=e[c],h=e[l],g=p.rumbo,_=-Math.sin(g),v=Math.cos(g),y=c===0?a:s/2,b=l===e.length-1?a:s/2,x=Math.hypot(h.x-p.x,h.y-p.y)+y+b,S=(p.x+h.x)/2+_*(b-y)/2,C=(p.y+h.y)/2+v*(b-y)/2;for(let e of[-1,1]){let a=new du(n,x,r),s=a.attributes.uv;for(let e=0;e<s.count;e++)s.setY(e,s.getY(e)*x/o);let c=new W(a,[e<0?f:d,e<0?d:f,d,d,u,d]),l=e*(t+n)/2;n3(c,S+v*l,C-_*l,r/2),c.rotation.z=g,c.castShadow=c.receiveShadow=!0,i.add(c)}c=l+1}}}let oe=e.presas[e.inicio.mi],se=e.presas[e.inicio.md],ce=(e.presas[e.inicio.pi].x+e.presas[e.inicio.pd].x)/2;for(let e of[oe,se])for(let t of[-1,1]){let n=new W(new xf(.035,.2),new Tc({color:0xffffff}));n3(n,e.x+t*.07,e.y-.24,.004),n.rotation.z=t*.45,i.add(n)}i.add(n3(m4(`${J.via} · ${J.grado}`,{ancho:.62,alto:.2,fondo:`#40c057`,color:`#10240f`}),ce-1,1.72)),i.add(n3(m4(q(`pared.salida`),{ancho:.62,alto:.15,fondo:`#1b1e26`,color:`#8ce99a`}),ce-1,1.53));let le=p4(512,320,(e,t,n)=>{e.fillStyle=`rgba(15,40,20,0.55)`,e.fillRect(0,0,t,n),e.strokeStyle=`#69db7c`,e.lineWidth=22,e.strokeRect(11,11,t-22,n-22),e.fillStyle=`#b2f2bb`,e.font=`italic 900 120px "Arial Narrow", Arial, sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(q(`pared.salida`),t/2,n/2+8)}),ue=new W(new xf(1.7,1.06),new Tc({map:le,transparent:!0}));ue.rotation.x=-Math.PI/2,ue.position.set(ce,.004,.72),i.add(ue);let de=e.presas[e.top];i.add(n3(m4(`TOP`,{ancho:.9,alto:.34,fondo:`#ffd43b`,color:`#1b1e26`}),de.x,de.y+.55));let fe=p4(1024,64,(e,t,n)=>{let r=n/2;for(let n=0;n<t/r;n++)for(let t=0;t<2;t++)e.fillStyle=(n+t)%2?`#ffd43b`:`#1b1e26`,e.fillRect(n*r,t*r,r,r)});i.add(n3(new W(new xf(2*p-.1,.26),new Tc({map:fe})),0,de.y+1.22));let pe=new pa,me=f4(0xadb5bd,{metalness:.6,roughness:.4,flatShading:!1}),he=new W(new du(.1,.14,.02),me),ge=new W(new Tf(.05,.012,6,12),me);ge.position.set(0,-.07,.05),ge.rotation.y=Math.PI/2,pe.add(he,ge),pe.traverse(e=>e.castShadow=!0),i.add(n3(pe,e.descuelgue.x,e.descuelgue.y+.08,.02));let _e=new W(new Sf(.09,.115,20),new Tc({color:0xffffff,transparent:!0,opacity:.9,depthTest:!1}));return _e.renderOrder=5,_e.visible=!1,i.add(_e),e3[J.id]?.(i,J),{scene:i,camera:a,renderer:r,presasMalla:F,anillo:_e,labios:w}}(b5,y5),e7=X[b5.top],t7={pi:X.length,pd:X.length+1};X.push({x:0,y:0,tipo:`aire`},{x:0,y:0,tipo:`aire`});var n7=new rb(x5,b5.descuelgue),r7={p:function(){try{let e=JSON.parse(localStorage.getItem(b8))||{},t=x8(e);return e.conCasco===!0&&!e.cabeza&&(t.cabeza=`casco`),t}catch{}return{...y8}}(),actual:()=>r7.p,pon(e){r7.p={...r7.p,...e},n7.vestir(r7.p),function(e){try{localStorage.setItem(b8,JSON.stringify(e))}catch{}}(r7.p),n7.pulso(.8)},azar:()=>r7.pon(function(){let e={},t=e=>e[Math.floor(Math.random()*e.length)];for(let n of v8)e[n.id]=t(n.colores)[1],n.estilos&&(e[n.estilos.clave]=t(n.estilos.opciones)[0]);return e}()),deSiempre:()=>r7.pon({...y8})};n7.vestir(r7.p);var i7=function(e){let t=1;try{let e=localStorage.getItem(fb);t=e===null?+!matchMedia(`(prefers-reduced-motion: reduce)`).matches:parseFloat(e)}catch{}t>=0&&t<=1||(t=1);let n=new El(new du(1,1,1),new Tc({color:0xffffff}),200);n.instanceMatrix.setUsage(35048),n.frustumCulled=!1;let r=[];hb.makeScale(0,0,0);for(let e=0;e<200;e++)r.push({vida:0,max:1,x:0,y:0,z:0,zMin:0,vx:0,vy:0,vz:0,tam:.03,g:0,giro:0,vg:0}),n.setMatrixAt(e,hb),n.setColorAt(e,bb.set(0xffffff));e.add(n);let i=0,a=(e,t)=>e+Math.random()*(t-e);function o(e,t){for(let o=0;o<e;o++){let e=i;i=(i+1)%200;let o=r[e];o.x=t.x+a(-.03,.03),o.y=t.y+a(-.03,.03),o.z=t.z,o.zMin=t.suelo?.02:t.z-.11;let s=a(0,Math.PI*2),c=a(t.v*.4,t.v);t.suelo?(o.vx=Math.cos(s)*c,o.vz=Math.abs(Math.sin(s))*c*.6,o.vy=a(.3,1.1)):(o.vx=Math.cos(s)*c,o.vy=Math.sin(s)*c+(t.sube||0),o.vz=a(.25,.9)*(t.fuera||1)),o.g=t.g,o.max=o.vida=a(t.vida*.6,t.vida),o.tam=a(t.tam*.6,t.tam),o.giro=a(0,6.28),o.vg=a(-9,9),n.setColorAt(e,bb.set(t.colores[Math.floor(Math.random()*t.colores.length)]))}n.instanceColor.needsUpdate=!0}let s=[];function c(e,t=1){if(!e)return;let n=s.find(t=>t.m===e);n||s.push(n={m:e,t:0,dur:.26,c:1}),n.t=0,n.c=t}let l=!0,u=!0;try{l=localStorage.getItem(pb)!==`0`,u=localStorage.getItem(mb)!==`0`}catch{}let d=db({activo:l,musica:u}),f={trauma:0,off:{x:0,y:0,giro:0},hasta:0,lento:1,racha:0,tUltimo:-1e9,fase:0};function p(e,t,n){f.hasta=Math.max(f.hasta,n+e*1e3),f.lento=Math.min(f.lento,t)}let m=e=>f.trauma=Math.min(1,f.trauma+e);return{evento:function(e,t,n,r={}){let i=r.ahora??performance.now(),a=r.z0||0;switch(e){case`mano`:f.racha=i-f.tUltimo<1400?Math.min(f.racha+1,7):0,f.tUltimo=i,m(r.mismo?.04:.13),o(r.mismo?3:9,{x:t,y:n,z:a+.13,v:.8,g:1.6,vida:.6,tam:.055,colores:xb}),c(r.malla,1);break;case`pie`:m(.05),o(3,{x:t,y:n,z:a+.13,v:.45,g:2.2,vida:.4,tam:.035,colores:Sb}),c(r.malla,.55);break;case`suelta`:r.mano&&o(2,{x:t,y:n,z:a+.13,v:.35,g:1.4,vida:.4,tam:.03,colores:xb});break;case`salto`:m(.1),o(8,{x:t,y:n,z:a+.13,v:.9,g:1.8,vida:.5,tam:.045,colores:xb});break;case`atrapa`:m(.4),p(.07,.05,i),o(20,{x:t,y:n,z:a+.14,v:1.3,g:1.8,vida:.8,tam:.06,colores:xb}),c(r.malla,1.35);break;case`pateo`:m(.07),o(5,{x:t,y:n,z:a+.13,v:.6,g:2,vida:.45,tam:.04,colores:Sb});break;case`patada`:m(.42),p(.1,.05,i),o(14,{x:t,y:n,z:a+.14,v:1.1,g:2,vida:.6,tam:.05,colores:Sb}),c(r.malla,1.4);break;case`rodilla`:m(.09),o(7,{x:t,y:n,z:a+.14,v:.5,g:2.2,vida:.6,tam:.045,colores:xb});break;case`cuelga`:m(.32),p(.06,.05,i);break;case`caida`:m(.75),p(.09,.05,i);break;case`suelo`:m(.45),o(14,{x:t,y:.04,z:.42,v:1.5,g:3,vida:.7,tam:.06,colores:Cb,suelo:!0});break;case`top`:m(.3),p(.12,.05,i),o(44,{x:t,y:n,z:a+.2,v:2.2,sube:1.4,fuera:1.6,g:3.2,vida:1.7,tam:.055,colores:wb}),c(r.malla,1.4)}d.suena(e,{...r,racha:f.racha})},actualizar:function(e,i){let a=1;if(f.hasta&&(i>=f.hasta?(f.hasta=0,f.lento=1):a=f.lento),f.trauma>0){f.trauma=Math.max(0,f.trauma-1.3*e),f.fase+=e*30;let n=f.trauma*f.trauma*t;f.off.x=.075*n*(.6*Math.sin(f.fase*1.7)+.4*Math.sin(f.fase*3.1+1)),f.off.y=.055*n*(.6*Math.sin(f.fase*2.3+2)+.4*Math.sin(f.fase*3.7)),f.off.giro=.022*n*Math.sin(f.fase*1.1)}else f.off.x=f.off.y=f.off.giro=0;for(let t=s.length-1;t>=0;t--){let n=s[t];n.t+=e;let r=n.m.userData.pop;if(n.t>=n.dur){r.set(1,1,1),s.splice(t,1);continue}let i=n.t/n.dur-1,a=1-(1+2.70158*i*i*i+1.70158*i*i);r.set(1+.42*n.c*a,1-.26*n.c*a,1+.42*n.c*a)}let o=e*a,c=!1;for(let e=0;e<200;e++){let t=r[e];if(t.vida<=0)continue;if(c=!0,t.vida-=o,t.vida<=0){hb.makeScale(0,0,0),n.setMatrixAt(e,hb);continue}let i=Math.exp(-o*2.2);t.vx*=i,t.vz*=i,t.vy=t.vy*i-t.g*o,t.x+=t.vx*o,t.y+=t.vy*o,t.z=Math.max(t.zMin,t.z+t.vz*o),t.giro+=t.vg*o;let a=t.vida/t.max,s=t.tam*(a<.6?a/.6:1);hb.compose(vb.set(t.x,t.y,t.z),gb.setFromEuler(_b.set(t.giro,t.giro*.7,t.giro*1.3)),yb.set(s,s,s)),n.setMatrixAt(e,hb)}return c&&(n.instanceMatrix.needsUpdate=!0),a},pulso:d.pulso,son:d,cambiaFuerza:function(){t=t>.75?.5:t>.25?0:1;try{localStorage.setItem(fb,String(t))}catch{}return t},cambiaSonido:function(){l=!l,d.pon(l);try{localStorage.setItem(pb,l?`1`:`0`)}catch{}return l},cambiaMusica:function(){u=!u,d.ponMusica(u);try{localStorage.setItem(mb,u?`1`:`0`)}catch{}return u},off:f.off,estado:f,rebotes:s,get fuerza(){return t},get sonido(){return l},get musica(){return u}}}(x5),a7=function(){let e=[],t=!1;return{empezar(){e=[],t=!1},muestra(n,r){for(;!t&&e.length/c5<=n/.05;){if(e.length/c5>=l5){t=!0;break}m5(e,r.pelvis,r.punta,r.activo||r.salto&&r.salto.patada||null,r.aire)}},terminar(n,r){return t||e.length<22||!(n>0)?null:(m5(e,r.pelvis,r.punta,null),{v:i5,t:n,paso:a5,d:e})}}}(),o7=function(e){let t=new rb(e,null,{fantasma:!0}),n={x:0,y:0},r={mi:{x:0,y:0},md:{x:0,y:0},pi:{x:0,y:0},pd:{x:0,y:0}},i=null,a=0,o=null,s=!0;try{s=localStorage.getItem(u5)!==`0`}catch{}return t.raiz.visible=!1,t.material.opacity=0,{cargar:function(e){i=e,a=i?i.d.length/c5:0,o=new Float32Array(a);let t=-1/0;for(let e=0;e<a;e++)t=Math.max(t,i.d[e*c5+1]/o5),o[e]=t},poner:function(e,a,o,c){if(!i||!s||!c){t.raiz.visible=!1,t.material.opacity=0;return}let l=_5(i,e,n,r),u=p5((Math.hypot(n.x-o.x,n.y-o.y)-.12)/.45,0,1)*.5;if(t.material.opacity+=(u-t.material.opacity)*(1-Math.exp(-a*10)),t.raiz.visible=t.material.opacity>.02,!t.raiz.visible)return;let d=(r.mi.x+r.md.x)/2;t.actualizar(n,r,{inclina:p5((d-n.x)*.3,-.2,.2),activo:l,aire:n.aire,dt:a})},tiempoEnAltura:function(e){if(!i)return 0;let t=0,n=a-1;if(o[n]<e)return i.t;for(;t<n;){let r=t+n>>1;o[r]>=e?n=r:t=r+1}return Math.min(i.t,t*i.paso)},muneco:t,get datos(){return i},get ver(){return s},cambiaVer(){s=!s;try{localStorage.setItem(u5,s?`1`:`0`)}catch{}return s}}}(x5),s7=function(){let e=null;try{e=new URLSearchParams(location.search).get(`modo`)||localStorage.getItem(p8)}catch{}return globalThis.__MODO&&(e=String(globalThis.__MODO)),m8(e)||m8(`simulacion`)}();o7.cargar(h5(b5.semilla+s7.sufijo));var c7={alt0:0,altMax:0,s:null,txt:``},l7={y:0,vy:0},u7=-1,d7={y:0,z:0,ang:0};function f7(e,t,n,r={}){a4(n,0,d7),r.z0=d7.z,i7.evento(e,t,d7.y,r)}var p7=[`mi`,`md`,`pi`,`pd`],m7=e=>e[0]===`m`,h7=e=>e[1]===`i`?-1:1,g7=e=>m7(e)?o3.brazo:o3.pierna,_7=e=>h7(e)*(m7(e)?o3.hombroX:o3.caderaX),v7=e=>m7(e)?o3.hombroY:0,y7=.3,b7=(e,t=s7)=>`escalada.mejor.${e}${t.sufijo}`,x7=e=>i4(e)*180/Math.PI,S7=e=>X[Z.agarre[e]].tipo===`aire`,C7=e=>X[e].tipo!==`aire`&&!C2(X[e].y),w7=()=>!C7(Z.agarre.pi)&&!C7(Z.agarre.pd),T7=()=>Math.min(X[Z.agarre.mi].y,X[Z.agarre.md].y),Z={fase:`listo`,estado:Tb.LISTO,quieto:0,tAgarre:0,tasa:0,t:0,t0:0,aguante:1,pelvis:{x:0,y:0},vel:{x:0,y:0},objP:{x:0,y:0},agarre:{mi:0,md:0,pi:0,pd:0},punta:{mi:{x:0,y:0},md:{x:0,y:0},pi:{x:0,y:0},pd:{x:0,y:0}},salto:null,aire:0,salta:!1,patea:!1,activo:null,origen:null,candidata:-1,alcanza:!1,cursor:{x:0,y:0},vy:0,tCaida:0,inclina:0,echa:0,mira:0,mejor:null};function E7(e,t,n,r){let i=_7(t),a=v7(t),o=e.x+i-n,s=e.y+a-r,c=Math.hypot(o,s),l=g7(t)*.985;if(c>l){let t=l/c;e.x=n-i+o*t,e.y=r-a+s*t}}function e9(e,t){let n=0,r=0,i=0,a=0,o=0,s=0,c=0,l=null,u=null;for(let e of p7){if(e===Z.activo)continue;let t=X[Z.agarre[e]];t.tipo!==`aire`&&(m7(e)?(n+=t.x,r+=t.y,i++):C2(t.y)?c++:(a+=t.x,o+=t.y,s++,t.tipo===`patada`&&(l=t,u=e)))}if(i&&s?(e.x=n/i*.45+a/s*.55,e.y=.42*(r/i-.95)+.58*(o/s+.86)):s?(e.x=a/s,e.y=o/s+.86):(e.x=n/i,e.y=r/i-x2.cuelga+x2.encoge*c),l&&s===1&&i&&!t&&!Z.activo){let t=g7(u)*n4.estira;e.y=l.y+n4.sienta,e.x=l.x+Math.sign(n/i-l.x)*Math.sqrt(t*t-n4.sienta*n4.sienta)-_7(u)}let d=1/0;if(!s)for(let e of p7)m7(e)&&(d=Math.min(d,X[Z.agarre[e]].y-x2.tiron+x2.tironPie*c));for(let n=0;n<16;n++){t&&E7(e,Z.activo,t.x,t.y);for(let t of p7){if(t===Z.activo)continue;let n=X[Z.agarre[t]];n.tipo!==`aire`&&E7(e,t,n.x,n.y)}e.y>d&&(e.y=d)}}function t9(e,t){let n=Z.agarre[e]!==t;if(Z.agarre[e]=t,!m7(e)){let r=e===`pi`?`pd`:`pi`,i=X[Z.agarre[r]];return n&&C7(t)&&i.tipo!==`aire`&&C2(i.y)&&X[t].y>i.y&&(Z.agarre[r]=t7[r]),!1}if(!n)return!1;let r=X[Z.agarre.mi],i=X[Z.agarre.md],a=!1;if(Z.colgo)return!1;for(let e of[`pi`,`pd`])E2(r,i,X[Z.agarre[e]])&&(Z.agarre[e]=t7[e],a=!0);return a&&(Z.colgo=!0),a}var n9=(e,t,n)=>Math.hypot(t.x+_7(e)-n.x,t.y+v7(e)-n.y);function r9(e,t){if(m7(e))return``;let{mi:n,md:r}=Z.agarre;return function(e,t,n,r){return e.tipo!==`canto`||t.desbloqueaPies||n.desbloqueaPies?``:!C2(e.y)||T2(r)?`naranja`:w2(t)&&w2(n)&&t!==n&&(r.tipo===`cazo`||r.tipo===`aire`)?``:`verde`}(t,X[n],X[r],X[Z.agarre[e===`pi`?`pd`:`pi`]])}function i9(e,t){let n=X[t];if(n.tipo===`aire`)return!1;if(m7(e))return!(n.tipo===`suelo`||n.tipo===`patada`||e4(n,X[Z.agarre.pi],X[Z.agarre.pd])||e4(n,X[Z.agarre.pd],X[Z.agarre.pi]));if(n.tipo===`top`)return!1;if(t===Z.agarre[e]||d9(e,t))return!0;if(function(e,t,n){return e.patada!==void 0||e.tipo===`patada`&&n!==t}(n,t,Z.agarre[e===`pi`?`pd`:`pi`])||n.tipo===`canto`&&t===Z.agarre[e===`pi`?`pd`:`pi`]||r9(e,n))return!1;let r=e=>S7(e)||X[Z.agarre[e]].tipo===`canto`;if(n.tipo===`canto`&&!C2(n.y)&&!r(`pi`)&&!r(`pd`))return!1;for(let e of[`mi`,`md`])if(e!==Z.activo&&t4(X[Z.agarre[e]].y,n.y))return!1;return w7()?n.y<=T7()-x2.pie:n.y<=Z.pelvis.y+.3}var a9={x:0,y:0};function o9(e,t){return e9(a9,X[t]),n9(e,a9,X[t])<=g7(e)*.99}function s9(e,t){e9(a9,X[t]);let n=[];for(let t of p7){let r=X[Z.agarre[t]];t!==e&&r.tipo!==`aire`&&n9(t,a9,r)>=g7(t)*.975&&n.push(t)}return n}function c9(){let e=Z.agarre.mi;return e===Z.agarre.md&&X[e].tipo===`lanza`?e:-1}var l9=(e,t)=>t>=0&&m7(e)&&c9()>=0&&X[c9()].destino===t,u9=()=>((e,t)=>e.patada!==void 0&&e.patada===t.patada&&e.mano===`mi`&&t.mano===`md`?e.patada:-1)(X[Z.agarre.mi],X[Z.agarre.md]);function d9(e,t){return t>=0&&!m7(e)&&X[t].tipo===`patada`&&X[t].pie===e&&Z.agarre[e]!==t&&u9()===t}var f9=()=>X.findIndex(e=>e.tipo===`patada`&&Math.hypot(e.x-Z.cursor.x,e.y-Z.cursor.y)<y7),p9={estirado:1,pequenas:0,cazos:0,reposo:0,rodilla:!1,descentrado:0,piesSuelo:0,grados:0,piesAire:0};function m9(){let e=0,t=0,n=0,r=0;p9.pequenas=0,p9.cazos=0,p9.reposo=0,p9.rodilla=!1,p9.piesSuelo=0,p9.piesAire=0,p9.sinApoyo=w7();for(let i of p7){let a=X[Z.agarre[i]];a.tipo===`aire`?p9.piesAire++:!m7(i)&&C2(a.y)?p9.piesAire+=i===Z.activo?1:Eb.pieTecho:i!==Z.activo&&(m7(i)?(e+=Math.min(1,n9(i,Z.pelvis,a)/g7(i)),t++,a.tipo===`pequena`?p9.pequenas++:a.tipo===`cazo`&&p9.cazos++,a.reposo&&p9.reposo++):(n+=a.x,r++,(a.tipo===`suelo`||a.tipo===`repisa`)&&p9.piesSuelo++,a.rodilla&&(p9.reposo+=2,p9.rodilla=!0)))}return p9.estirado=t?e/t:1,p9.descentrado=r?Math.abs(Z.pelvis.x-n/r):.45,p9.grados=x7(Z.pelvis.y+.5),p9}var h9=e=>{let t=Math.floor(e/60);return`${t}:${(e-t*60).toFixed(3).padStart(6,`0`)}`},g9=0;function _9(e,t=1.6){let n=Y(`#aviso`);n.textContent=e,n.classList.add(`ver`),n.classList.remove(`guia`),C9.puesta=``,g9=t}var v9={ids:[],t:0},y9={mi:0,md:0,pi:0,pd:0},b9=matchMedia(`(prefers-reduced-motion: reduce)`).matches;function x9(e,t=2.8){v9.ids=e,v9.t=t}var S9=e=>q(`ext.`+e),C9={pasos:v5[b5.semilla]||null,pendiente:function(){try{let e=new URLSearchParams(location.search).get(`guia`);if(e===`1`)return!0;if(e===`0`||localStorage.getItem(`escalada.guia`))return!1;for(let e=0;e<localStorage.length;e++)if(/^escalada\.(mejor|tiempos|enviado)\./.test(localStorage.key(e)||``))return!1;return!0}catch{return!1}}(),on:!1,n:0,otros:0,puesta:``},w9=()=>C9.on?C9.pasos[C9.n]:null;function T9(e){C9.on=!1,e&&(C9.pendiente=!1,function(){try{localStorage.setItem(`escalada.guia`,`1`)}catch{}}())}var E9=()=>C9.on&&dC.enJuego()&&!mC.abierta&&!Z.salto&&(Z.fase===`listo`||Z.fase===`subiendo`);function eS(){if(i7.evento(`otraVez`),Q.on)return TS(0,!0);tS()}function tS(){Z.fase=`listo`,Z.t=0,Z.aguante=1,Z.estado=Tb.LISTO,Z.quieto=Z.tAgarre=Z.tasa=0,Z.activo=null,Z.origen=null,Z.candidata=-1,Z.salto=null,Z.salta=!1,Z.aire=0,Z.colgo=!1,Object.assign(Z.agarre,b5.inicio),e9(Z.objP,null),Z.pelvis.x=Z.objP.x,Z.pelvis.y=Z.objP.y,Z.vel.x=Z.vel.y=0;for(let e of p7){let t=X[Z.agarre[e]];Z.punta[e].x=t.x,Z.punta[e].y=t.y}l7.y=l7.vy=0,aT=0,c7.s=null,Y(`#fin`).hidden=!0,nS.turno++,document.activeElement===Y(`#finNombre`)&&Y(`#finNombre`).blur(),document.body.classList.remove(`con-fin`),Y(`#ayuda`).hidden=!1,v9.t=0,C9.on=!!C9.pasos&&C9.pendiente&&!Q.on,C9.n=C9.otros=0,C9.on&&(Y(`#ayuda`).hidden=!0),iC()}var nS={turno:0,via:0,modo:``,ms:0,rep:null},rS=new Set,iS=e=>String(e).replace(/[&<>"']/g,e=>`&#${e.charCodeAt(0)};`),aS=e=>e.puesto===1?q(`f.n1`,{t:Sy(e.total)}):q(`f.puesto`,{p:Sy(e.puesto),t:Sy(e.total)});function oS(){try{return p(localStorage.getItem(`escalada.nick`))}catch{return null}}function sS(e,t=``){Y(`#finW`).dataset.e=e,Y(`#finWTxt`).innerHTML=t}function cS(){Y(`#finPaisB`).innerHTML=ix(Y(`#finPaisS`).value,{hueco:!0})}function lS(e=``){Y(`#finNombre`).value=oS()||``,Y(`#finPaisS`).value=ax()??function(){try{for(let e of navigator.languages?.length?navigator.languages:[navigator.language]){let t=/^[a-z]{2,3}(?:-[A-Za-z]{4})?-([A-Za-z]{2})\b/.exec(e||``);if(t&&tx(t[1].toLowerCase()))return t[1].toLowerCase()}}catch{}return``}(),cS(),sS(`pide`,e)}function uS(e,t=null){let n=Y(`#finLista`);if(!e||e.error||!Array.isArray(e.top)){n.innerHTML=`<li class="vacia">${q(e?`f.rankNoCarga`:`m.cargando`)}</li>`,Y(`#finBN`).textContent=``;return}let r=t||(e.yo?{...e.yo,nombre:oS()||q(`m.tu`),pais:ax()}:null),i=(e,t,n,r=!1)=>`<li${n?` class="yo${r?` fuera`:``}"`:``}${bS(t.r)?` data-r="${t.r}"`:``}><i>${Sy(e)}</i><span>${ix(t.p,{hueco:!0})}${iS(t.n)}</span><b>${h9(t.ms/1e3)}</b>${bS(t.r)?`<button class="ver" aria-label="${iS(q(`r.ver`,{n:t.n}))}">${mS}</button>`:`<u></u>`}</li>`,a=r?e.top.map((e,t)=>t).filter(t=>e.top[t].ms===r.ms):[],o=a.find(t=>e.top[t].n===r.nombre)??(a.length&&a[0]+1===r.puesto?a[0]:-1),s=o>=0,c=e.top.map((e,t)=>i(t+1,e,t===o)).join(``);r&&!s&&(c+=`<li class="mas">···</li>${i(r.puesto,{n:r.nombre,p:r.pais,ms:r.ms,r:r.r},!0,!0)}`),n.innerHTML=c||`<li class="vacia">${q(`f.rankNadie`)}</li>`,Y(`#finBN`).textContent=e.total?q(`f.rankDe`,{t:Sy(e.total)}):``;let l=n.querySelector(`.yo:not(.fuera)`);n.scrollTop=l?Math.max(0,l.offsetTop-n.offsetTop-(n.clientHeight-l.offsetHeight)/2):0}function dS(e,t=null,n=!1){return S(nS.via,nS.modo,{fresco:n}).then(n=>(e===nS.turno&&uS(n,t),n))}async function fS(e,{solo:t=!1}={}){let n=nS.turno;sS(`espera`,q(`f.enviando`));let r=await y(nS.via,nS.modo,nS.ms,e,ax(),nS.rep);if(n===nS.turno){if(r.ok)return dS(n,{puesto:r.puesto,ms:r.ms??nS.ms,nombre:r.nombre||e,pais:r.pais??ax(),r:r.rep??null},!0),t||i7.evento(`enviado`,0,0,{primero:r.puesto===1}),sS(`hecho`,`${aS(r)}<small>${q(`f.salesComo`)} ${ix(r.pais)}<b>${iS(r.nombre||e)}</b> · <button class="enlace" id="finCambia">${q(`f.cambiar`)}</button></small>`);if(t||i7.evento(`uiAviso`),r.error===`nombre`)return lS(q(`f.nombreNoVale`));sS(`fallo`,`${q(r.error===`tiempo`?`f.tiempoNo`:r.error===`espera`?`f.espera`:r.error===`lleno`?`f.lleno`:`f.noEnvia`)} ${r.error===`tiempo`?``:`<button class="enlace" id="finOtraVez">${q(`f.reintentar`)}</button>`}`)}}function pS(){if(Y(`#finW`).dataset.e!==`pide`)return;let e=p(Y(`#finNombre`).value);if(!e)return sS(`pide`,q(`f.escribe`)),Y(`#finNombre`).focus();try{localStorage.setItem(`escalada.nick`,e)}catch{}ox(Y(`#finPaisS`).value),dC.refrescar(),Y(`#finNombre`).blur(),fS(e)}Y(`#finPaisS`).innerHTML=cx(),Y(`#finEnviar`).addEventListener(`click`,pS),Y(`#finW`).addEventListener(`click`,e=>{if(e.target.id===`finCambia`)return i7.evento(`ui`),lS(),Y(`#finNombre`).focus();if(e.target.id!==`finOtraVez`)return;let t=oS();t?fS(t):lS()}),Y(`#finNombre`).addEventListener(`keydown`,e=>{e.stopPropagation(),e.key===`Enter`&&(e.preventDefault(),pS()),e.key===`Escape`&&Y(`#finNombre`).blur()}),Y(`#finNombre`).addEventListener(`keyup`,e=>e.stopPropagation()),Y(`#finPaisS`).addEventListener(`change`,()=>{i7.evento(`uiCambio`),cS()});for(let e of[`keydown`,`keyup`])Y(`#finPaisS`).addEventListener(e,e=>e.stopPropagation());var mS=`<svg viewBox="0 0 24 24" width="13" height="13" aria-hidden="true"><path d="M7 4.5v15l12-7.5z" fill="currentColor"/></svg>`,hS=`<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M7 5h3.6v14H7zM13.4 5H17v14h-3.6z" fill="currentColor"/></svg>`,gS=`<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M7 4.5v15l12-7.5z" fill="currentColor"/></svg>`,_S=`<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.6-5.9"/><path d="M4 4v5h5"/></svg>`,vS=`escalada.repe`,yS=[1,2,.5],bS=e=>typeof e==`string`&&/^[0-9a-f-]{36}$/.test(e),Q={on:!1,turno:0,g:null,mom:[],iMom:0,t:0,vel:1,pausa:!1,fin:!1,activo:null,espera:0,info:null,fallo:!1,vuelve:`menu`,finT:0,mueve:!1,barra:-1},xS=Y(`#repe`),SS=Y(`#repeBarra`);function CS(e,{via:t=b5.semilla,desde:n=`menu`,nombre:r=``}={}){if(!bS(e)||!s)return;if(t!==b5.semilla){let r=h2.find(e=>e.semilla===t);if(!r)return;try{sessionStorage.setItem(vS,JSON.stringify({id:e,desde:n===`fin`?`menu`:n}))}catch{}return dC.cambiarNivel(r.nivel,`juego`)}let i=++Q.turno;gC(),Q.vuelve=n===`fin`&&Z.fase===`fin`?`fin`:n===`records`?`records`:`menu`,Q.finT=Z.t,Object.assign(Q,{on:!0,g:null,mom:[],iMom:0,t:0,vel:1,pausa:!1,fin:!1,activo:null,espera:1.1,info:null,fallo:!1,barra:-1}),Z.activo=Z.origen=Z.salto=null,Z.candidata=-1,Z.salta=!1,Z.fase=`repe`,Z.t=0,Z.aguante=1,Z.quieto=Z.tAgarre=Z.tasa=0,Y(`#fin`).hidden=!0,document.activeElement===Y(`#finNombre`)&&Y(`#finNombre`).blur(),document.body.classList.remove(`con-fin`),document.body.classList.add(`repe`),Y(`#ayuda`).hidden=!0,xS.hidden=!1,wS(),dC.enJuego()?i7.evento(`uiEscalar`):dC.irAJuego({sinEntrar:!0,cartel:`<small>${q(`r.titulo`)}</small><b>${iS(r||J.nombre).toUpperCase()}</b>`}),C(e).then(t=>{if(i!==Q.turno)return;if(t.ok&&t.via!==b5.semilla&&h2.some(e=>e.semilla===t.via))return CS(e,{via:t.via,desde:n});let r=t.ok&&t.via===b5.semilla?function(e){if(!e||typeof e!=`object`||e.v!==1||!(e.t>0)||e.t>241||e.paso!==.05||!Array.isArray(e.d))return null;let t=e.d.length/c5;if(!Number.isInteger(t)||t<2||Math.abs(t-e.t/.05)>40)return null;let n=Array(e.d.length);for(let t=0;t<n.length;t++){let r=e.d[t];if(!Number.isInteger(r)||(n[t]=t<c5?r:n[t-c5]+r,t%c5===10?n[t]<0||n[t]>31||(n[t]&7)>4:Math.abs(n[t])>3e4))return null}return{v:i5,t:e.t,paso:a5,d:n,pj:e.pj&&typeof e.pj==`object`?e.pj:null}}(t.rep):null;if(!r)return Q.fallo=!0,wS();Q.g=r,Q.mom=function(e){let t=e.d.length/c5,n=[];for(let r=1;r<t;r++){let t=e.d[(r-1)*c5+10]&7,i=e.d[r*c5+10]&7;if(t!==i)for(let[a,o]of[[t,!1],[i,!0]]){if(!a)continue;let t=(o?r-1:r)*c5+a*2;n.push({t:r*e.paso,id:s5[a-1],x:e.d[t]/o5,y:e.d[t+1]/o5,suelta:o})}}return n}(r),Q.info=t,n7.vestir(x8(r.pj)),Q.activo=_5(r,0,Z.pelvis,Z.punta),Z.aire=Z.pelvis.aire||0,Z.vel.x=Z.vel.y=0,Q.espera=Math.max(Q.espera,.5),wS()})}function wS(){let e=Q.info;Y(`#repeN`).innerHTML=Q.fallo?q(`r.noCarga`):e?`${ix(e.p)}${iS(e.n)}`:q(`r.cargando`),Y(`#repeP`).textContent=e?q(`r.puesto`,{p:Sy(e.puesto),m:(m8(e.modo)||s7).nombre}):``,Y(`#repeT`).textContent=e?h9(e.ms/1e3):``,xS.classList.toggle(`sin`,!Q.g),Y(`#repePausa`).innerHTML=Q.fin?_S:Q.pausa?gS:hS,Y(`#repePausa`).setAttribute(`aria-label`,q(Q.fin?`tecla.r`:Q.pausa?`r.sigue`:`r.pausa`)),Y(`#repeVel`).textContent=`${xy(Q.vel,+(Q.vel<1))}×`;for(let e of[Y(`#repePausa`),Y(`#repeVel`),SS])e.disabled=!Q.g}function TS(e,t=!1){Q.g&&(Q.t=mr.clamp(e,0,Q.g.t),Q.fin=!1,t&&(Q.pausa=!1),Q.iMom=Q.mom.findIndex(e=>e.t>Q.t),Q.iMom<0&&(Q.iMom=Q.mom.length),wS())}function ES(){if(Q.g){if(i7.evento(`ui`),Q.fin)return TS(0,!0);Q.pausa=!Q.pausa,wS()}}function eC(e){if(e.suelta)return f7(`suelta`,e.x,e.y,{mano:m7(e.id)});let t=-1,n=.22;for(let r=0;r<X.length;r++){let i=Math.hypot(X[r].x-e.x,X[r].y-e.y);i<n&&(n=i,t=r)}if(t<0)return;let r=X[t];f7(m7(e.id)?`mano`:`pie`,r.x,r.y,{malla:w5[t],mismo:!1,tipo:r.tipo}),n7.pulso(m7(e.id)?1:.6),l7.vy+=m7(e.id)?-.75:.5}function tC(){if(Q.on){if(Q.turno++,Q.on=!1,Q.g=null,document.body.classList.remove(`repe`),xS.hidden=!0,n7.vestir(r7.p),Q.vuelve===`fin`){i7.evento(`uiAtras`),Z.fase=`fin`,Z.t=Q.finT,e9(Z.objP,null),Z.pelvis.x=Z.objP.x,Z.pelvis.y=Z.objP.y,Z.vel.x=Z.vel.y=0;for(let e of p7)Z.punta[e].x=X[Z.agarre[e]].x,Z.punta[e].y=X[Z.agarre[e]].y;aT=0,Y(`#fin`).hidden=!1,document.body.classList.add(`con-fin`)}else tS(),dC.irAMenu(Q.vuelve===`records`?`records`:void 0)}}Y(`#repePausa`).addEventListener(`click`,ES),Y(`#repeVel`).addEventListener(`click`,()=>{i7.evento(`uiCambio`),Q.vel=yS[(yS.indexOf(Q.vel)+1)%yS.length],wS()}),Y(`#repeSalir`).addEventListener(`click`,tC),SS.addEventListener(`input`,()=>{Q.mueve=!0,Q.barra=Number(SS.value),SS.style.setProperty(`--v`,`${Q.barra/10}%`),Q.g&&TS(Q.barra/1e3*Q.g.t)});for(let e of[`change`,`pointerup`,`pointercancel`,`blur`])SS.addEventListener(e,()=>{Q.mueve=!1});Y(`#finLista`).addEventListener(`click`,e=>{let t=e.target.closest(`li[data-r]`);t&&CS(t.dataset.r,{desde:`fin`,nombre:t.querySelector(`span`)?.textContent||``})});var nC=null;try{let e=new URLSearchParams(location.search).get(`repe`);nC=bS(e)?{id:e,desde:`menu`}:JSON.parse(sessionStorage.getItem(vS)),sessionStorage.removeItem(vS)}catch{}nC&&bS(nC.id)&&s||(nC=null);function rC(e){Y(`#temblor`).textContent=q(e>.75?`temblor.2`:e>.25?`temblor.1`:`temblor.0`).toLowerCase()}function iC(){Y(`#mejor b`).textContent=Z.mejor?h9(Z.mejor):`—`}var aC=(e,t=s7)=>{try{let n=parseFloat(localStorage.getItem(b7(e.semilla,t)));return n>0?n:null}catch{return null}},oC=(e,t=s7)=>`escalada.tiempos.${e}${t.sufijo}`;function sC(e,t=s7){let n=[];try{n=JSON.parse(localStorage.getItem(oC(e.semilla,t)))||[]}catch{}n=n.filter(e=>e&&e.t>0);let r=aC(e,t);return r&&!n.some(e=>Math.abs(e.t-r)<5e-4)&&n.push({t:r}),n.sort((e,t)=>e.t-t.t).slice(0,5)}function cC(){t8(s7.gasto),document.body.dataset.modo=s7.id,Z.mejor=aC(J),o7.cargar(h5(b5.semilla+s7.sufijo)),Y(`#nivelTxt`).textContent=`${q(`j.nivel`)} ${J.nivel} · ${J.nombre} · ${J.grado}`,Y(`#fichaNivel`).textContent=`${q(`m.nivelMayus`)} ${J.nivel} · ${J.grado}`,Y(`#fichaModo`).innerHTML=`<i class="ico barra"></i><div><b>${q(`j.modoDe`,{m:s7.nombre})}</b><span>${q(`modo.`+s7.id)}</span></div>`,Y(`#finM`).textContent=q(`j.modoDe`,{m:s7.nombre}),iC()}function lC(e){let t=m8(e);t&&t!==s7&&(s7=t,function(e){try{localStorage.setItem(p8,e.id)}catch{}}(t),cC())}function uC(e){if(!h2.some(t=>String(t.nivel)===String(e)))return;try{localStorage.setItem(`escalada.nivel`,String(e))}catch{}let t=new URL(location.href);t.searchParams.set(`nivel`,e),t.searchParams.delete(`pantalla`),t.searchParams.delete(`repe`),location.href=t.href}var dC=function(e){let t=document.createElement(`div`);t.id=`menu`,t.innerHTML=`
    <div class="m-sombra"></div>
    <div class="m-logo" aria-label="${mx}"><small>${hx}</small><b>${mx}</b></div>
    <button class="m-pulsa" data-accion="entrar"><span class="solo-raton">${q(`m.pulsa`)}</span><span class="solo-dedo">${q(`m.toca`)}</span></button>

    <div class="m-arriba">
      <div class="m-chip" title="${q(`m.viasHechas`)}">${e5}<b id="mTops">0</b><span>/${h2.length}</span></div>
      <div class="m-arriba-der">
        <label class="m-idioma" title="${q(`m.idioma`)}"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.6 2.4 3.9 5.2 3.9 8.5s-1.3 6.1-3.9 8.5c-2.6-2.4-3.9-5.2-3.9-8.5s1.3-6.1 3.9-8.5z"/></svg><b>${_y.toUpperCase()}</b><select id="mIdioma" aria-label="${q(`m.idioma`)}">${fy.map(e=>`<option value="${e.id}" lang="${e.id}"${e.id===_y?` selected`:``}>${e.nombre}</option>`).join(``)}</select></label>
        <button class="m-nick" data-abre="ajustes"><span id="mNick"></span><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2.3"/><circle cx="9" cy="17" r="2.3"/></svg></button>
      </div>
    </div>

    <section class="m-muelle">
      <div class="m-rot" style="--i:0"><span id="mViaRot"></span><span class="m-der" id="mViaMejor"></span></div>
      <div class="m-via" style="--i:1" role="button" tabindex="0">
        <div class="m-foto" id="mFoto"></div><i class="m-nueva" id="mViaNueva" hidden>${q(`m.nueva`)}</i>
        <div class="m-via-txt"><b id="mViaNombre"></b><span><i class="m-etq" id="mViaGrado"></i><i class="m-dato" id="mViaDato"></i></span></div>
        <img id="mTrazado" alt="">
      </div>
      <div class="m-rot m-rot-sector" style="--i:2"><span id="mSector"></span><span class="m-flechas">${m2.length>1?t5(`menu`).join(``):``}</span></div>
      <div class="m-niveles" style="--i:3" id="mNiveles"></div>
      <div class="m-rot" style="--i:4"><span>${q(`m.modo`)}</span><span class="m-der">${q(`m.cadaModo`)}</span></div>
      <div class="m-modos" style="--i:5" id="mModos"></div>
      <div class="m-cta" style="--i:6"><button class="b b-cta" data-accion="escalar"><span>${q(`m.escalar`)}</span></button></div>
      <div class="m-sec" style="--i:7">
        <button class="b" data-abre="ayuda"><span>${q(`m.como`)}</span></button>
        <button class="b" data-abre="records"><span>${q(s?`m.ranking`:`m.records`)}</span></button>
        <button class="b" data-abre="personaje"><span>${q(`m.personaje`)}</span></button>
      </div>
    </section>

    <section class="m-hoja m-pers" data-hoja="personaje">
      <header class="m-cab m-cab-pers">
        <button class="b m-volver" data-accion="atras" aria-label="${q(`m.volver`)}">${wx}</button>
        <h2>${q(`m.personaje`)}</h2>
        <div class="m-cab-acc">
          <button class="b m-icono" data-accion="persAzar" aria-label="${q(`m.azar`)}" title="${q(`m.azarT`)}"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><rect x="3.5" y="3.5" width="17" height="17" rx="3.5"/><g fill="currentColor" stroke="none"><circle cx="8.3" cy="8.3" r="1.5"/><circle cx="15.7" cy="8.3" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="8.3" cy="15.7" r="1.5"/><circle cx="15.7" cy="15.7" r="1.5"/></g></svg></button>
          <button class="b m-icono" data-accion="persDeSiempre" aria-label="${q(`m.original`)}" title="${q(`m.originalT`)}"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12a8 8 0 1 0 2.6-5.9"/><path d="M4 4v5h5"/></svg></button>
        </div>
      </header>
      <div class="m-pers-aire"></div>
      <div class="m-pers-panel">
        <div class="m-pers-tarjeta">
          <div class="m-partes" id="mPartes"></div>
          <div class="m-pers-fila">
            <div class="m-pers-nombre"><b id="mParteNombre"></b><span id="mColorNombre"></span></div>
            <div class="m-estilos-ops" id="mEstilos"></div>
          </div>
          <div class="m-colores" id="mColores"></div>
        </div>
        <div class="m-cta"><button class="b b-cta" data-accion="atras"><span>${q(`m.listo`)}</span></button></div>
      </div>
    </section>

    <section class="m-hoja" data-hoja="records">
      ${n5(q(s?`m.rankingMundial`:`m.records`))}
      <div class="m-rot m-rot-sector m-rot-secrec"${m2.length>1?``:` hidden`}><span id="mSectorRec"></span><span class="m-flechas">${t5(`rec`).join(``)}</span></div>
      <div class="m-pestanas" id="mPestanas"></div>
      <div class="m-pestanas m-pest-modos" id="mPestModos"></div>
      <div class="m-rot m-rot-rec"><span id="mRecNombre"></span><span class="m-der" id="mRecPie"></span><div class="m-estilos-ops m-vista" id="mVista" hidden><button class="m-estilo" data-vista="mundo">${q(`m.mundo`)}</button><button class="m-estilo" data-vista="tuyos">${q(`m.tuyos`)}</button></div></div>
      <ol class="m-lista" id="mLista"></ol>
      <div class="m-tu" id="mTu"></div>
      <div class="m-cta"><button class="b b-cta" data-accion="escalarRecords"><span>${q(`m.escalarEsta`)}</span></button></div>
    </section>

    <section class="m-hoja" data-hoja="ayuda">
      ${n5(q(`m.como`))}
      <div class="m-caja">
        <h3>${q(`ay.mover`)}</h3>
        <p class="solo-dedo">${q(`ay.dedo1`)}</p>
        <p class="solo-dedo">${q(`ay.dedo2`)}</p>
        <p class="solo-raton">${q(`ay.raton`)}</p>
        <div class="m-teclas solo-raton">
          <div><kbd data-tecla="KeyQ">Q</kbd><span>${q(`tecla.mi`)}</span></div>
          <div><kbd data-tecla="KeyE">E</kbd><span>${q(`tecla.md`)}</span></div>
          <div><kbd data-tecla="KeyA">A</kbd><span>${q(`tecla.pi`)}</span></div>
          <div><kbd data-tecla="KeyD">D</kbd><span>${q(`tecla.pd`)}</span></div>
          <div><kbd data-tecla="KeyR">R</kbd><span>${q(`tecla.r`)}</span></div>
          <div><kbd>Esc</kbd><span>${q(`tecla.esc`)}</span></div>
        </div>
        <p>${q(`ay.pies`)}</p>
      </div>
      <div class="m-caja">
        <h3>${q(`ay.aguante`)}</h3>
        <p>${q(`ay.ag1`)}</p>
        <p>${q(`ay.ag2`)}</p>
      </div>
      <div class="m-caja">
        <h3>${q(`ay.presas`)}</h3>
        <ul class="m-presas">
          <li><i style="background:#ff6a1a"></i>${q(`ay.p.naranja`)}</li>
          <li><i style="background:#e64980" class="peq"></i>${q(`ay.p.rosa`)}</li>
          <li><i style="background:#40c057" class="gra"></i>${q(`ay.p.cazo`)}</li>
          <li><i style="background:#40c057" class="rep"></i>${q(`ay.p.repisa`)}</li>
          <li><i class="aro"></i>${q(`ay.p.aro`)}</li>
          ${m2.some(e=>e.n===2)?`<li><i style="background:#9775fa" class="can"></i>${q(`ay.p.canto`)}</li>`:``}
          ${m2.some(e=>e.mapas.some(e=>e&&e.id===`rocodromo-5`))?`<li><i class="fis"></i>${q(`ay.p.fisura`)}</li><li><i class="pat"></i>${q(`ay.p.patada`)}</li>`:``}
          <li><i style="background:#ffd43b" class="gra"></i>${q(`ay.p.top`)}</li>
        </ul>
      </div>
      <div class="m-cta"><button class="b b-cta" data-accion="atras"><span>${q(`m.listo`)}</span></button></div>
    </section>

    <section class="m-hoja" data-hoja="ajustes">
      ${n5(q(`m.ajustes`))}
      <div class="m-perfil">
        <div class="m-avatar">${e5}</div>
        <div class="m-perfil-campos">
          <input id="mNickCampo" maxlength="14" placeholder="${q(`m.tuNick`)}" autocomplete="off" spellcheck="false" aria-label="${q(`m.tuNick`)}">
          <label class="m-pais-campo" id="mPaisFila" hidden><span id="mPaisTxt"></span><select id="mPais" aria-label="${q(`m.tuPaisRanking`)}">${cx()}</select></label>
        </div>
      </div>
      <div class="m-cta"><button class="b b-cta" data-accion="guardarNick"><span>${q(`m.guardar`)}</span></button></div>
      <p class="m-pie-lista" id="mNickPie"></p>
      <div class="m-filas">
        <button class="m-fila" data-accion="temblor"><span>${q(`tecla.t`)}</span><b id="mTemblor"></b></button>
        <button class="m-fila" data-accion="sonido" role="switch"><span>${q(`m.sonido`)}</span><i class="m-int" id="mSonido"></i></button>
        <button class="m-fila" data-accion="musica" role="switch"><span>${q(`m.musica`)}</span><i class="m-int" id="mMusica"></i></button>
        <button class="m-fila" data-accion="fantasma" role="switch"><span>${q(`m.fantasma`)}</span><i class="m-int" id="mFantasma"></i></button>
        <button class="m-fila" data-accion="borrarDatos" id="mBorrar" hidden><span>${q(`m.borrar`)}</span><b id="mBorrarTxt"></b></button>
      </div>
      <p class="m-pie-lista m-priv"><span id="mPriv" hidden>${q(`m.priv`)} </span><a href="${gy}privacy.html#${_y}" target="_blank" rel="noopener">${q(`m.privMas`)}</a><br>${q(`m.derechos`)}</p>
    </section>

    <div class="m-pum" id="mPum"></div>
    <div id="velo" class="on"></div>`,document.body.appendChild(t);let n=e=>t.querySelector(e),r=n(`#velo`),i=s?`mundo`:`tuyos`,a=0,o=[`portada`],c=()=>o[o.length-1],l={},u=!1,f=0,p={portada:()=>n(`.m-pulsa`),menu:()=>n(`[data-accion="escalar"]`),records:()=>n(`[data-accion="escalarRecords"]`),ayuda:()=>n(`.m-hoja[data-hoja="ayuda"] .b-cta`),ajustes:()=>n(`#mNickCampo`),personaje:()=>n(`.m-parte.on`)},m=function(e){if(!px)return null;let t=document.createElement(`div`);t.className=`m-anuncio`;let n=document.createElement(`small`);n.textContent=e;let r=document.createElement(`div`);r.className=`m-anuncio-caja`,r.style.cssText=`width:${ux.an}px;height:${ux.al}px`,t.append(n,r);let i=!1;return{caja:t,cargar:function(){if(i)return;if(i=!0,dx){r.classList.add(`prueba`),r.textContent=`${ux.an} × ${ux.al}`;return}let e=document.createElement(`ins`);e.className=`adsbygoogle`,e.style.cssText=`display:inline-block;width:${ux.an}px;height:${ux.al}px`,e.dataset.adClient=lx.cliente,e.dataset.adSlot=lx.hueco,/(^|\.)bloctop\.com$/.test(location.hostname)||(e.dataset.adtest=`on`),r.appendChild(e);let t=document.createElement(`script`);Object.assign(t,{src:`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${lx.cliente}`,async:!0,crossOrigin:`anonymous`}),document.head.appendChild(t),(window.adsbygoogle=window.adsbygoogle||[]).push({})}}}(q(`m.publi`));function h(){if(!m)return;let e=n(`.m-muelle`),t=matchMedia(`(min-width:900px) and (min-height:560px) and (min-aspect-ratio:5/4)`).matches;m.caja.hidden=!1;let r=innerHeight-e.offsetHeight-(parseFloat(getComputedStyle(e).bottom)||0),i=e.offsetWidth>=320&&r>=(t?190:215);m.caja.hidden=!i,i&&c()===`menu`&&m.cargar()}m&&(m.caja.style.setProperty(`--i`,8),n(`.m-muelle`).appendChild(m.caja)),addEventListener(`resize`,h);function g(e){let n=c();t.dataset.pantalla=n,document.body.classList.toggle(`en-menu`,n!==`juego`),h();for(let e of t.querySelectorAll(`.m-arriba, .m-muelle, .m-hoja, .m-pulsa`))e.inert=(e.classList.contains(`m-pulsa`)?`portada`:e.dataset.hoja||`menu`)!==n;if(n===`juego`)return document.activeElement?.blur?.();(e||p[n]?.())?.focus({preventScroll:!0})}function v(e,t){u||(u=!0,r.classList.add(`on`),setTimeout(()=>{e(),r.classList.remove(`on`),u=!1,t?.()},170))}function y(){if(o.length<2||c()===`juego`||u)return;e.tacto.evento(`uiAtras`);let t=c();v(()=>{o.pop(),g(l[t])})}function b(){c()===`portada`&&(e.tacto.evento(`uiEntrar`),o=[`menu`],g())}function C({cartel:t=``,sinEntrar:r=!1}={}){if(c()===`juego`)return;e.tacto.evento(`uiEscalar`),o=[`juego`],g();let i=n(`#mPum`);i.innerHTML=t||`<small>${q(`m.nivelMayus`)} ${J.nivel} · ${J.grado} · ${e.modo().nombre.toUpperCase()}</small><b>${J.nombre.toUpperCase()}</b>`,i.classList.toggle(`largo`,!!t),i.classList.remove(`va`),i.offsetWidth,i.classList.add(`va`),document.body.classList.add(`llegando`),clearTimeout(f),f=setTimeout(()=>document.body.classList.remove(`llegando`),950),r||e.alEntrarAlJuego?.()}let T=J,E=e.modo(),D=v8[0],O=h2.find(e=>e.nueva),k=!vx(sessionStorage,_x)&&!new URLSearchParams(location.search).has(`nivel`),A=O&&k&&g2(J)!==m2[0]?m2[0].mapas[0]:J,j=()=>{let e=O||A;return e===J?C():se(e.nivel,`juego`)};function M(r){if(e.tacto.evento(`uiNivel`,0,0,{n:r?Number(r.nivel):1}),!r||r===A)return;if(A=r,F(),O)return t.querySelector(`.m-nivel.on`)?.focus({preventScroll:!0});let i=n(`.m-via`);i.classList.remove(`cambia`),i.offsetWidth,i.classList.add(`cambia`),t.querySelector(`.m-nivel.on`)?.focus({preventScroll:!0})}let N=()=>A===J?C():se(A.nivel,`juego`),P=e=>`<i class="m-punto" style="background:${e.color}"></i>${q(`m.sector`,{n:String(e.n).padStart(2,`0`),s:e.nombre.toUpperCase()})}`;function ee(e,n){let r=m2.indexOf(n);for(let n of t.querySelectorAll(`.m-fl[data-donde="${e}"]`))n.disabled=!m2[r+Number(n.dataset.sector)]}function te(){let e=n(`.m-logo b`);e.style.fontSize=``;let t=innerWidth*.88;e.offsetWidth>t&&(e.style.fontSize=`${parseFloat(getComputedStyle(e).fontSize)*t/e.offsetWidth}px`)}let ne={},re=e=>ne[e.id]||=function(e){let t=e.pared.sector,n=e.tramos[e.tramos.length-1].hasta,r=document.createElement(`canvas`);r.width=Math.round(2*t*40),r.height=Math.round(n*40);let i=r.getContext(`2d`),a=e=>(e+t)*40,o=e=>r.height-e*40;i.fillStyle=g4(e.colores.pared),i.fillRect(0,0,r.width,r.height);for(let t of e.pintura||[])i.fillStyle=g4(t.color),i.beginPath(),t.puntos.forEach(([e,t],n)=>n?i.lineTo(a(e),o(t)):i.moveTo(a(e),o(t))),i.closePath(),i.fill();i.strokeStyle=`rgba(20,24,30,.4)`,i.lineWidth=2;for(let t of e.tramos)i.beginPath(),i.moveTo(0,o(t.hasta)),i.lineTo(r.width,o(t.hasta)),i.stroke();let s=Sx(e).presas;for(let t of s)if(t.tipo!==`suelo`){if(i.fillStyle=i.strokeStyle=g4(Cx(e,t.tipo)),t.tipo===`lanza`){let e=s[t.destino];i.lineWidth=3,i.setLineDash([7,5]),i.beginPath(),i.moveTo(a(t.x),o(t.y)),i.lineTo(a(e.x),o(e.y)),i.stroke(),i.setLineDash([]),i.beginPath(),i.arc(a(t.x),o(t.y),6,0,6.3),i.stroke()}else if(t.tipo===`repisa`)i.fillRect(a(t.x)-13,o(t.y)-3,26,6);else{let e={pequena:3.4,cazo:7.5,canto:7.5,inicio:6,top:9,fisura:3.2,patada:8}[t.tipo]||5;i.beginPath(),i.arc(a(t.x),o(t.y),e,0,6.3),i.fill()}}return r.toDataURL(`image/jpeg`,.85)}(e),ie=e=>xy(e,1);function ae(t){let r=n(`#mLista`);if(r.classList.toggle(`mundo`,i===`mundo`),i!==`mundo`){let i=e.tiemposDe(T,E);r.innerHTML=i.length?i.map((t,n)=>`<li><i>${n+1}</i><span>${t.f?new Date(t.f).toLocaleDateString(yy,{day:`numeric`,month:`short`}):q(`m.tuRecord`)}</span><b>${n?`+`+(t.t-i[0].t).toFixed(3):e.fmt(t.t)}</b></li>`).join(``):`<li class="vacia">${q(`m.sinTop`,{m:E.nombre})}</li>`,n(`#mTu`).innerHTML=`<span>${bx(t||q(`m.tu`))}</span><b>${i.length?e.fmt(i[0].t):`—:——`}</b>`;return}let a=T.semilla,o=E.id,s=_.get(`${a}.${o}`)?.datos||null;s?(r.innerHTML=s.top.length?s.top.map((t,n)=>`<li${s.yo&&s.yo.puesto===n+1&&s.yo.ms===t.ms?` class="yo"`:``}${r5(t.r)?` data-r="${t.r}"`:``}><i>${n+1}</i><span>${ix(t.p,{hueco:!0})}${bx(t.n)}</span><b>${e.fmt(t.ms/1e3)}</b>${r5(t.r)?`<button class="ver" aria-label="${bx(q(`r.ver`,{n:t.n}))}"><svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M7 4.5v15l12-7.5z" fill="currentColor"/></svg></button>`:`<u></u>`}</li>`).join(``):`<li class="vacia">${q(`m.nadie`,{m:E.nombre})}</li>`,n(`#mTu`).innerHTML=s.yo?`<span>${ix(ax())}${bx(t||q(`m.tu`))} · ${q(`m.puesto`,{p:Sy(s.yo.puesto),t:Sy(s.total)})}</span><b>${e.fmt(s.yo.ms/1e3)}</b>`:`<span>${q(`m.noEstas`)}</span><b>—:——</b>`):(r.innerHTML=`<li class="vacia">${q(`m.cargando`)}</li>`,n(`#mTu`).innerHTML=`<span>${ix(ax())}${bx(t||q(`m.tu`))}</span><b>—:——</b>`,S(a,o).then(e=>{i===`mundo`&&T.semilla===a&&E.id===o&&(e.error?r.innerHTML=`<li class="vacia">${q(`m.noCarga`)}</li>`:ae(vx(localStorage,gx)||``))}))}function F(){let r=vx(localStorage,gx)||``,o=ax();n(`#mNick`).innerHTML=(s?ix(o):``)+bx(r||q(`m.tuNick`)),n(`#mNick`).classList.toggle(`vacio`,!r),n(`#mTops`).textContent=h2.filter(t=>e.mejorDe(t)).length;let c=O||A;n(`#mViaRot`).textContent=q(O?`m.novedad`:`m.viaElegida`);let l=e.mejorDe(c);n(`#mViaMejor`).textContent=l?q(`m.mejorDe`,{t:e.fmt(l)}):q(`m.aunSinTiempo`),n(`#mFoto`).style.backgroundImage=`url(${re(c)})`,n(`#mViaNombre`).textContent=c.nombre.toUpperCase(),n(`.m-via`).setAttribute(`aria-label`,`${q(`m.escalar`)}: ${c.nombre}`),n(`#mViaGrado`).textContent=c.grado,n(`#mViaNueva`).hidden=!c.nueva,n(`.m-via`).classList.toggle(`es-nueva`,!!c.nueva);let u=Math.max(...c.tramos.map(e=>e.grados));n(`#mViaDato`).textContent=q(`m.dato`,{m:ie(c.pared.topY),g:u});let f=function(e){let t=Sx(e).presas.filter(e=>e.tipo!==`suelo`),n=t.map(e=>e.x),r=t.map(e=>e.y),i=Math.min(...n),a=Math.max(...n),o=Math.min(...r),s=116/(Math.max(...r)-o),c=Math.round((a-i)*s+16),l=document.createElement(`canvas`);l.width=c,l.height=132;let u=l.getContext(`2d`),d=e=>8+(e-i)*s,f=e=>124-(e-o)*s;for(let e of t){let t=e.tipo===`top`||e.tipo===`inicio`;u.fillStyle=e.tipo===`top`?`#ffd43b`:e.tipo===`inicio`?`#51cf66`:e.tipo===`lanza`?`#3bc9db`:`rgba(255,255,255,.92)`,u.beginPath(),u.arc(d(e.x),f(e.y),t?6:e.tipo===`pequena`||e.tipo===`fisura`?2:3,0,6.3),u.fill()}return{src:l.toDataURL(),ancho:c/2,alto:66}}(c),p=n(`#mTrazado`);p.src=f.src,p.width=f.ancho,p.height=f.alto;let m=g2(A);n(`#mSector`).innerHTML=P(m),ee(`menu`,m),n(`#mNiveles`).innerHTML=m.mapas.map(t=>{let n=e.mejorDe(t);return`<button class="b m-nivel${t===A?` on`:``}" data-nivel="${t.nivel}" style="background-image:url(${re(t)})" aria-pressed="${t===A}">
        <span><b>${t.nombre.toUpperCase()}</b><small>${t.grado} · ${n?e.fmt(n):q(`m.sinTiempo`)}</small></span>${t.nueva?`<i class="m-nueva-punto" title="${q(`m.nueva`)}"></i>`:``}</button>`}).join(``)+`<div class="m-nivel m-pronto" aria-hidden="true"><span>${q(`m.pronto`)}</span></div>`.repeat(Math.max(0,3-m.mapas.length));let h=e.personaje.actual();n(`#mPartes`).innerHTML=v8.map(e=>{let t=e.estilos&&h[e.estilos.clave]===`nada`;return`<button class="m-parte${e===D?` on`:``}${t?` vacia`:``}" data-parte="${e.id}" aria-pressed="${e===D}" aria-label="${e.nombre}" title="${e.nombre}"${t?``:` style="--c:${S8(h[e.id])}"`}>${Ex[e.id]||Tx(`<circle cx="12" cy="12" r="7"/>`)}</button>`}).join(``);let g=D.estilos,_=g&&h[g.clave]===`nada`,v=_?null:D.colores.find(([,e])=>e===h[D.id]);n(`#mParteNombre`).textContent=D.nombre,n(`#mColorNombre`).textContent=_?q(`m.sinNada`):v?v[0]:``,n(`#mEstilos`).hidden=!g,n(`#mEstilos`).innerHTML=g?g.opciones.map(([e,t])=>`<button class="m-estilo${h[g.clave]===e?` on`:``}" data-estilo="${e}" aria-pressed="${h[g.clave]===e}">${t.toUpperCase()}</button>`).join(``):``,n(`#mColores`).classList.toggle(`apagados`,!!_),n(`#mColores`).innerHTML=D.colores.map(([e,t])=>`<button class="m-color${v&&v[1]===t?` on`:``}" data-color="${t}" style="--c:${S8(t)}" title="${e}" aria-label="${D.nombre}: ${e}" aria-pressed="${!!v&&v[1]===t}"></button>`).join(``),n(`#mModos`).innerHTML=f8.map(t=>`<button class="b m-modo${t===e.modo()?` on`:``}" data-modo="${t.id}" aria-pressed="${t===e.modo()}">
        <span><b>${t.nombre.toUpperCase()}</b><small>${t.lema}</small></span></button>`).join(``),n(`#mPestModos`).innerHTML=f8.map(e=>`<button class="b m-pest${e===E?` on`:``}" data-pmodo="${e.id}"><span>${e.nombre.toUpperCase()}</span></button>`).join(``);let y=g2(T);n(`#mSectorRec`).innerHTML=P(y),ee(`rec`,y),n(`#mPestanas`).innerHTML=y.mapas.map(e=>`<button class="b m-pest${e===T?` on`:``}" data-pest="${e.nivel}"><span>${e.nombre.toUpperCase()}</span></button>`).join(``),n(`#mRecNombre`).textContent=`${q(`m.nivelMayus`)} ${T.nivel} · ${T.grado} · ${ie(T.pared.topY)} m`,n(`#mRecPie`).textContent=q(`m.soloAqui`),n(`#mRecPie`).hidden=s,n(`#mVista`).hidden=!s;for(let e of t.querySelectorAll(`#mVista .m-estilo`))e.classList.toggle(`on`,e.dataset.vista===i),e.setAttribute(`aria-pressed`,e.dataset.vista===i);ae(r),document.activeElement!==n(`#mNickCampo`)&&(n(`#mNickCampo`).value=r),n(`#mNickPie`).textContent=q(s?`m.nickPieMundo`:`m.nickPieLocal`),n(`#mPriv`).hidden=!s,n(`#mPaisFila`).hidden=!s,document.activeElement!==n(`#mPais`)&&(n(`#mPais`).value=o||``),n(`#mPaisTxt`).innerHTML=o?ix(o)+bx(nx(o)):q(o===``?`pais.sin`:`pais.elige`),n(`#mPaisFila`).classList.toggle(`vacio`,o===null),n(`.m-perfil`).classList.toggle(`con-pais`,s),n(`#mBorrar`).hidden=!s||!d(!1)&&a<3,n(`#mBorrarTxt`).textContent=a?q(`m.borra${a}`):``;let b=e.tacto.fuerza;n(`#mTemblor`).textContent=q(b>.75?`temblor.2`:b>.25?`temblor.1`:`temblor.0`),n(`#mSonido`).classList.toggle(`on`,e.tacto.sonido),n(`[data-accion="sonido"]`).setAttribute(`aria-checked`,e.tacto.sonido),n(`#mMusica`).classList.toggle(`on`,e.tacto.musica&&e.tacto.sonido),n(`[data-accion="musica"]`).setAttribute(`aria-checked`,e.tacto.musica&&e.tacto.sonido),n(`#mFantasma`).classList.toggle(`on`,e.fantasma.ver),n(`[data-accion="fantasma"]`).setAttribute(`aria-checked`,e.fantasma.ver)}let oe={entrar:b,atras:y,escalar:N,escalarRecords:()=>(e.ponModo(E.id),T===J?(o=[`menu`],C()):se(T.nivel,`juego`)),guardarNick(){let t=vx(localStorage,gx)||``,r=n(`#mNickCampo`).value.trim().slice(0,14);yx(localStorage,gx,r),e.tacto.evento(`uiOk`),F(),y(),r!==t&&ce()},temblor(){e.tacto.cambiaFuerza(),e.tacto.evento(`ui`),F(),e.alCambiarAjuste?.()},sonido(){e.tacto.evento(e.tacto.cambiaSonido()?`uiSi`:`uiNo`),F()},musica(){e.tacto.sonido?e.tacto.evento(e.tacto.cambiaMusica()?`uiSi`:`uiNo`):(e.tacto.cambiaSonido(),e.tacto.musica||e.tacto.cambiaMusica(),e.tacto.evento(`uiSi`)),F()},fantasma(){e.fantasma.cambiaVer(),e.tacto.evento(e.fantasma.ver?`uiSi`:`uiNo`),F()},persAzar(){e.personaje.azar(),e.tacto.evento(`uiDado`),F()},persDeSiempre(){e.personaje.deSiempre(),e.tacto.evento(`ui`),F()},async borrarDatos(){if(a===2)return;if(a!==1)return a=1,e.tacto.evento(`uiAviso`),F();a=2,F();let t=await w();a=t.ok?3:4,e.tacto.evento(t.ok?`uiBorrado`:`uiAviso`),F()}};function se(t,n){if(u)return;u=!0,e.tacto.evento(`uiEscalar`),yx(sessionStorage,_x,n);let i=h2.find(e=>String(e.nivel)===String(t));i&&(r.dataset.txt=i.nombre.toUpperCase()),r.classList.add(`on`),setTimeout(()=>e.irANivel(t),170)}function ce(){x(vx(localStorage,gx)||``,ax()).then(e=>{e.ok&&F()})}t.addEventListener(`click`,n=>{let r=n.target.closest(`#mLista li[data-r]`);if(r)return u?null:e.verRepeticion?.(r.dataset.r,T.semilla,r.querySelector(`span`)?.textContent||``);if(n.target.closest(`.m-via`))return j();let s=n.target.closest(`button`);if(s){if(s.dataset.accion)return oe[s.dataset.accion]?.();if(s.dataset.abre)return function(t,n){c()!==`menu`||u||(e.tacto.evento(`uiHoja`),l[t]=n,t===`records`&&(T=A,E=e.modo()),t===`ajustes`&&(a=0),v(()=>{o.push(t),F(),g()}))}(s.dataset.abre,s);if(s.dataset.sector)return function(n){let r=n.dataset.donde===`rec`,i=m2[m2.indexOf(g2(r?T:A))+Number(n.dataset.sector)];if(!i)return;r?(T=i.mapas[0],e.tacto.evento(`uiNivel`,0,0,{n:Number(T.nivel)}),F()):M(i.mapas[0]);let a=t.querySelector(`.m-fl[data-donde="${n.dataset.donde}"][data-sector="${n.dataset.sector}"]`);(a&&!a.disabled?a:t.querySelector(r?`.m-pestanas .m-pest.on`:`.m-nivel.on`))?.focus({preventScroll:!0})}(s);if(s.dataset.nivel)return M(h2.find(e=>String(e.nivel)===s.dataset.nivel));if(s.dataset.parte)return D=v8.find(e=>e.id===s.dataset.parte)||D,e.tacto.evento(`uiParte`),F(),t.querySelector(`.m-parte.on`)?.focus({preventScroll:!0});if(s.dataset.color){let n=s.dataset.color,r={[D.id]:Number(n)};return D.estilos&&e.personaje.actual()[D.estilos.clave]===`nada`&&(r[D.estilos.clave]=`casco`),e.personaje.pon(r),e.tacto.evento(`uiColor`,0,0,{n:[...s.parentNode.children].indexOf(s)}),F(),t.querySelector(`.m-color[data-color="${n}"]`)?.focus({preventScroll:!0})}if(s.dataset.estilo&&D.estilos)return e.personaje.pon({[D.estilos.clave]:s.dataset.estilo}),e.tacto.evento(`uiCambio`),F(),t.querySelector(`.m-estilo.on`)?.focus({preventScroll:!0});if(s.dataset.modo)return e.ponModo(s.dataset.modo),e.tacto.evento(`uiModo`,0,0,{n:f8.findIndex(e=>e.id===s.dataset.modo)}),F(),t.querySelector(`.m-modo.on`)?.focus({preventScroll:!0});if(s.dataset.vista)return i=s.dataset.vista===`tuyos`?`tuyos`:`mundo`,e.tacto.evento(`uiCambio`),F(),t.querySelector(`#mVista .m-estilo.on`)?.focus({preventScroll:!0});if(s.dataset.pmodo)return E=m8(s.dataset.pmodo)||E,e.tacto.evento(`uiModo`,0,0,{n:f8.indexOf(E)}),F(),t.querySelector(`.m-pest-modos .m-pest.on`)?.focus({preventScroll:!0});s.dataset.pest&&(T=h2.find(e=>String(e.nivel)===s.dataset.pest)||J,e.tacto.evento(`uiNivel`,0,0,{n:Number(T.nivel)}),F(),t.querySelector(`.m-pest.on`)?.focus({preventScroll:!0}))}}),n(`.m-via`).addEventListener(`keydown`,e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),j())}),n(`#mNickCampo`).addEventListener(`keydown`,e=>{e.key===`Enter`&&oe.guardarNick()}),n(`#mIdioma`).addEventListener(`change`,()=>function(t){t===_y||u?n(`#mIdioma`).value=_y:(u=!0,function(e){if(my(e))try{localStorage.setItem(py,e)}catch{}}(t),e.tacto.evento(`uiCambio`),yx(sessionStorage,_x,`menu`),r.classList.add(`on`),setTimeout(()=>{let e=(e=>new URL((gy||`./`)+(e===`en`?``:`${e}/`),location.href))(t);e.href===location.href?location.reload():location.replace(e.href)},170))}(n(`#mIdioma`).value)),n(`#mPais`).addEventListener(`change`,()=>{ox(n(`#mPais`).value),e.tacto.evento(`uiCambio`),F(),ce()});let le=null;try{le=new URLSearchParams(location.search).get(`pantalla`)}catch{}le||=vx(sessionStorage,_x);try{sessionStorage.removeItem(_x)}catch{}(le===`menu`||le===`juego`)&&(o=[le]),F(),g(),document.getElementById(`carga`)?.remove(),te(),addEventListener(`resize`,te),document.fonts?.ready.then(te),document.title=q(`seo.titulo`),setTimeout(()=>r.classList.remove(`on`),120);let ue=n(`.m-muelle`),de=matchMedia(`(max-height:480px)`),fe=matchMedia(`(min-width:900px) and (min-height:560px) and (min-aspect-ratio:5/4)`);return{hueco:function(){let e=innerHeight||1,t=innerWidth||1;if(c()===`personaje`){let r=n(`.m-pers .m-cab`).getBoundingClientRect(),i=n(`.m-pers-panel`).getBoundingClientRect();if(i.height)return{arriba:r.bottom/e,abajo:de.matches?1:i.top/e,izq:0,der:de.matches?i.left/t:1}}return fe.matches?{arriba:.03,abajo:.87,izq:Math.min(.5,(ue.offsetLeft+ue.offsetWidth+30)/t),der:1,cerca:.6}:{arriba:Math.min(.24,150/e),abajo:Math.max(.4,1-(ue.offsetHeight+24)/e),izq:0,der:1}},pantalla:c,enJuego:()=>c()===`juego`,irAJuego:C,irAMenu:function(t){c()===`juego`&&(e.tacto.evento(`uiAtras`),o=t===`records`?[`menu`,`records`]:[`menu`],clearTimeout(f),document.body.classList.remove(`llegando`),F(),g(),e.alSalirDelJuego?.())},cambiarNivel:se,refrescar:F,tecla:function(e){let r=c();if(r===`juego`)return!1;let i=e.target===n(`#mNickCampo`)||e.target===n(`#mPais`)||e.target===n(`#mIdioma`);if(r===`portada`)return e.metaKey||e.ctrlKey||e.altKey||e.key===`Tab`||(e.preventDefault(),b()),!0;if(e.key===`Escape`||e.key===`Backspace`&&!i)return o.length>1&&y(),!0;if(i)return!0;if(r===`menu`&&/^(Digit|Numpad)[1-9]$/.test(e.code)){let t=e.code.slice(-1),n=h2.find(e=>String(e.nivel)===t);return n&&M(n),!0}if(e.key.startsWith(`Arrow`)){let n=[...r===`menu`?t.querySelectorAll(`.m-arriba button, .m-muelle button`):t.querySelectorAll(`.m-hoja[data-hoja="${r}"] button, .m-hoja[data-hoja="${r}"] input, .m-hoja[data-hoja="${r}"] select`)];n[(n.indexOf(document.activeElement)+(e.key===`ArrowDown`||e.key===`ArrowRight`?1:-1)+n.length)%n.length]?.focus({preventScroll:!0}),e.preventDefault()}return!0}}}({fmt:h9,mejorDe:aC,tiemposDe:sC,irANivel:uC,tacto:i7,fantasma:o7,personaje:r7,modo:()=>s7,ponModo:lC,alEntrarAlJuego:()=>{tS(),hC(950)},verRepeticion:(e,t,n)=>CS(e,{via:t,desde:`records`,nombre:n}),alSalirDelJuego:()=>gC(),alCambiarAjuste:()=>rC(i7.fuerza)});navigator.keyboard?.getLayoutMap?.().then(e=>{for(let t of document.querySelectorAll(`kbd[data-tecla]`)){let n=e.get(t.dataset.tecla);n&&n.length===1&&(t.textContent=n.toUpperCase())}}).catch(()=>{});function fC(){if(Q.on)return tC();tS(),dC.irAMenu()}var pC=h2[h2.indexOf(J)+1];if(Y(`#siguiente`).hidden=!pC,pC&&(Y(`#siguiente`).textContent=q(`j.sigNivel`,{n:pC.nivel,v:pC.nombre})),Y(`#siguiente`).addEventListener(`click`,()=>pC&&dC.cambiarNivel(pC.nivel,`juego`)),Y(`#alMenu`).addEventListener(`click`,fC),J.ayuda){let e=J.resumen?`<p class="solo-dedo">${J.resumen}</p><ul class="pistas solo-dedo">${(J.pistas||[]).map(e=>`<li><i class="ico ${e.icono}"></i><span>${e.txt}</span></li>`).join(``)}</ul>`:``;Y(`#ayudaTxt`).innerHTML=J.ayuda.map(t=>`<p class="${e?`solo-raton`:``}">${t}</p>`).join(``)+e}var mC={abierta:!1,t:0};function hC(e=0){J.ficha&&document.body.classList.contains(`tactil`)&&(mC.abierta=!0,document.body.classList.add(`con-ficha`),clearTimeout(mC.t),mC.t=setTimeout(()=>{Y(`#ficha`).hidden=!1,Y(`#fichaFilas`).scrollTop=0},e))}function gC(){clearTimeout(mC.t),mC.abierta=!1,Y(`#ficha`).hidden=!0,document.body.classList.remove(`con-ficha`)}J.ficha&&(Y(`#fichaNombre`).textContent=J.nombre.toUpperCase(),Y(`#fichaRes`).textContent=J.ficha.resumen,Y(`#fichaFilas`).innerHTML=J.ficha.filas.map(e=>e.grupo?`<li class="grupo">${e.grupo}</li>`:`<li><i class="ico ${e.icono}"></i><div><b>${e.titulo}</b><span>${e.txt}</span></div></li>`).join(``)),Y(`#ficha`).addEventListener(`click`,e=>{if(e.target.closest(`#fichaVa`))i7.evento(`uiVamos`);else if(e.target.closest(`.hoja`))return;gC()}),cC();function _C(e,t){if(!dC.enJuego()||mC.abierta||Z.activo||Z.salto||Z.fase!==`listo`&&Z.fase!==`subiendo`)return;Z.fase===`listo`&&(Z.fase=`subiendo`,Z.t0=performance.now(),i7.evento(`inicio`),Y(`#ayuda`).hidden=!0,a7.empezar(),c7.alt0=c7.altMax=Z.pelvis.y,c7.s=null),Z.activo=e,Z.origen=t,v9.t=0;let n=X[Z.agarre[e]];n.tipo!==`aire`&&f7(`suelta`,n.x,n.y,{mano:m7(e)})}function vC(e){if(!Z.activo||Z.origen!==e)return;let t=Z.activo;if(Z.salta&&l9(t,Z.candidata)){let e=c9(),t=X[e],n={x:Z.pelvis.x,y:Z.pelvis.y};f7(`salto`,t.x,t.y),Z.agarre.mi=Z.agarre.md=t.destino,Z.agarre.pi=t.pies[0],Z.agarre.pd=t.pies[1],e9(Z.objP,null),Z.salto={t:0,de:n,a:{x:Z.objP.x,y:Z.objP.y},lanza:e,destino:t.destino},n7.pulso(1.3)}else if(Z.patea&&d9(t,Z.candidata)){let e=Z.candidata,n=t===`pi`?`pd`:`pi`,r=Z.agarre[n],i={x:Z.pelvis.x,y:Z.pelvis.y};f7(`pateo`,Z.punta[t].x,Z.punta[t].y),Z.activo=null,Z.agarre[t]=e,Z.agarre[n]=t7[n],e9(Z.objP,null);let a={x:Z.objP.x,y:Z.objP.y};Z.agarre[n]=r,Z.salto={patada:t,otro:n,t:0,de:i,a,destino:e,c:null,suelto:!1},g9=Math.min(g9,.12),n7.pulso(1.2)}else if(Z.candidata>=0&&Z.alcanza){let e=X[Z.candidata];f7(m7(t)?`mano`:`pie`,e.x,e.y,{malla:w5[Z.candidata],mismo:Z.agarre[t]===Z.candidata,tipo:e.tipo}),n7.pulso(m7(t)?1:.6),l7.vy+=m7(t)?-.75:.5,Z.agarre[t]!==Z.candidata&&(Z.aguante-=s8(m7(t),e.tipo===`pequena`,!m7(t)&&C2(e.y)?0:x7(e.y),e.tipo===`cazo`)),!m7(t)&&w7()&&C7(Z.candidata)&&e.y>Z.pelvis.y&&(Z.aguante-=u8(),n7.pulso(1.3)),m7(t)&&w7()&&Z.agarre[t]!==Z.candidata&&(Z.aguante-=d8(+!!S7(`pi`)+ +!!S7(`pd`)));let n=Z.agarre[t]!==Z.candidata;t9(t,Z.candidata)?(i7.evento(`cuelga`,e.x,0),n7.pulso(1.5),l7.vy-=1.4,_9(q(`j.colgado`),2.6)):n&&m7(t)&&w2(X[Z.agarre.mi])&&w2(X[Z.agarre.md])&&Z.agarre.mi!==Z.agarre.md&&!w7()?_9(q(`j.borde`),3):n&&m7(t)&&u9()>=0?(_9(q(`j.patada`,{e:S9(X[u9()].pie)}),3.4),n7.pulso(.9)):n&&!m7(t)&&e.rodilla&&(_9(q(`j.rodilla`),3.2),n7.pulso(.8),f7(`rodilla`,e.x+(t===`pi`?-.2:.2),e.rodilla.y)),Z.tAgarre=.2,n&&function(){if(!C9.on)return;let e=C9.n;for(;C9.n<C9.pasos.length&&Z.agarre[C9.pasos[C9.n].id]===C9.pasos[C9.n].presa;)C9.n++;C9.n===C9.pasos.length?(T9(!0),i7.evento(`uiVamos`),_9(q(`g.fin`),4.5)):C9.n===e&&++C9.otros>=2&&T9(!1)}()}else{i7.evento(`fallo`,0,0);let e=Z.candidata<0?function(e){for(let t of X){let n=r9(e,t);if(n&&Math.hypot(t.x-Z.cursor.x,t.y-Z.cursor.y)<y7)return n}return``}(t):``,n=Z.candidata<0?f9():-1;if(n>=0?!m7(t)&&u9()===n?_9(q(`j.patadaPie`,{e:S9(X[n].pie)}),2.6):_9(q(`j.patadaManos`),3.2):e?_9(q(e===`naranja`?`j.naranja`:`j.pieVerde`),2.6):Z.candidata<0&&function(e){if(m7(e)||!w7())return!1;let t=T7()-x2.pie;return X.some(e=>e.tipo!==`aire`&&e.tipo!==`top`&&e.y>t&&Math.hypot(e.x-Z.cursor.x,e.y-Z.cursor.y)<y7)}(t)?_9(q(`j.manosAntes`),2.2):Z.candidata<0&&function(e){if(m7(e)||w7())return!1;let t=Z.pelvis.y+.3;return X.some(e=>e.tipo!==`aire`&&e.tipo!==`top`&&e.y>t&&Math.hypot(e.x-Z.cursor.x,e.y-Z.cursor.y)<y7)}(t)&&(_9(q(`j.pieAlto`),2.6),x9([t===`pi`?`pd`:`pi`])),Z.candidata>=0){let e=X[Z.candidata].llegada;e!==void 0&&m7(t)&&(Z.agarre.mi===e||Z.agarre.md===e)?_9(q(`j.dosManos`),2.4):function(e,t){if(w7())return _9(q(`j.noLlegas`),2);let n=s9(e,t),r=n.filter(e=>!m7(e));if(!n.length)return _9(q(`j.lejos`),2);let i=m7(e)&&r.length>0&&X[t].y>Z.pelvis.y+o3.hombroY;if(i&&E9()&&!m7(w9().id))return _9(q(`j.noLlegas`),2.4);let a=i?r:[(r.length?r:n)[0]];i?r.length===2?_9(q(`j.noLlegas`),2.6):_9(q(`j.subeAntes`,{e:S9(r[0])}),2.6):_9(q(`j.mueveAntes`,{e:S9(a[0])}),2.6),x9(a)}(t,Z.candidata),w9()?.id===t&&w9().presa===Z.candidata&&T9(!1)}}Z.activo=null,Z.origen=null,Z.candidata=-1,Z.salta=Z.patea=!1,Z.agarre.mi===b5.top&&Z.agarre.md===b5.top&&function(){Z.fase=`fin`,C9.pendiente&&T9(!0),Z.t=(performance.now()-Z.t0)/1e3;let e=!Z.mejor||Z.t<Z.mejor,t=Z.mejor;if(function(e){let t=[...sC(J),{t:e,f:Date.now()}].sort((e,t)=>e.t-t.t).slice(0,5);try{localStorage.setItem(oC(J.semilla),JSON.stringify(t))}catch{}}(Z.t),e){Z.mejor=Z.t;try{localStorage.setItem(b7(b5.semilla),String(Z.t))}catch{}}let n=o7.datos;c7.s=n?Z.t-n.t:null;let r=!1;if(!n||Z.t<n.t){e9(Z.objP,null);let e={pelvis:Z.objP,punta:{}};for(let t of p7)e.punta[t]=X[Z.agarre[t]];let t=a7.terminar(Z.t,e);t&&(r=function(e,t){try{return localStorage.setItem(d5(e),JSON.stringify(t)),!0}catch{return!1}}(b5.semilla+s7.sufijo,t),o7.cargar(t))}Y(`#finF`).textContent=r?q(n?`f.fantasmaAhora`:`f.fantasmaNuevo`):``;let i=e=>xy(e,3);Y(`#finT`).textContent=h9(Z.t),Y(`#finR`).innerHTML=e?t?q(`f.record`,{s:i(t-Z.t)}):q(`f.primero`):Z.t-Z.mejor<5e-4?q(`f.igual`,{t:h9(Z.mejor)}):q(`f.falta`,{t:h9(Z.mejor),s:i(Z.t-Z.mejor)}),function(){if(Y(`#finW`).hidden=!s,Y(`#finB`).hidden=!s,!s)return;let e=++nS.turno;uS(null),nS.via=b5.semilla,nS.modo=s7.id,nS.ms=Math.round(Math.min(Z.t,Z.mejor||Z.t)*1e3);let t=o7.datos;nS.rep=t&&Math.round(t.t*1e3)===nS.ms?function(e,t){if(!e||e.v!==i5||!(e.t>0)||e.t>g5||e.paso!==.05||!Array.isArray(e.d)||e.d.length<22||e.d.length%c5)return null;let n=Array(e.d.length);for(let t=0;t<n.length;t++)n[t]=t<c5?e.d[t]:e.d[t]-e.d[t-c5];let r={v:1,t:Math.round(e.t*1e3)/1e3,paso:a5,d:n};t&&(r.pj=t);let i=JSON.stringify(r);return i.length<=600+n.length*4?i:null}(t,r7.p):null;let n=g(nS.via,nS.modo);if(n&&n<=nS.ms){sS(`hecho`,q(`f.yaEsta`)),dS(e).then(t=>{if(e!==nS.turno||!t.yo)return;sS(`hecho`,aS({puesto:t.yo.puesto,total:t.total}));let r=`${nS.via}.${nS.modo}`,i=oS();n!==nS.ms||!nS.rep||!i||t.yo.r!==null||t.yo.puesto>100||rS.has(r)||(rS.add(r),y(nS.via,nS.modo,nS.ms,i,null,nS.rep).then(t=>{t.ok&&t.rep&&e===nS.turno&&dS(e,null,!0)}))});return}dS(e);let r=oS();r&&ax()!==null?fS(r,{solo:!0}):lS()}(),Y(`#fin`).hidden=!1,document.body.classList.add(`con-fin`),iC(),dC.refrescar(),f7(`top`,e7.x,e7.y,{malla:w5[b5.top],record:e}),l7.vy+=1.1}()}function yC(e=q(`j.cae`)){Z.fase=`caida`,Z.salto=null,Z.salta=Z.patea=!1,Z.activo=null,Z.origen=null,Z.candidata=-1,Z.vy=0,Z.tCaida=0,_9(e,2.4),i7.evento(`caida`,Z.pelvis.x,Z.pelvis.y)}var bC={KeyQ:`mi`,KeyE:`md`,KeyA:`pi`,KeyD:`pd`},xC=new B(0,0),SC=new dh,CC=(e,t)=>xC.set(e/innerWidth*2-1,-(t/innerHeight)*2+1),wC=e=>document.body.classList.toggle(`tactil`,e);wC(matchMedia(`(pointer: coarse)`).matches),dC.enJuego()&&!nC&&hC(250);var TC={junto:50,tapa:56,sube:26,rampa:120,arranque:7},$={id:null,x:0,y:0,x0:0,y0:0,t0:0,ox:0,oy:0,sube:0,espera:null},EC=Y(`#asas`),ew=Y(`#flecha`),tw={};for(let e of p7)tw[e]={el:EC.querySelector(`[data-id="${e}"]`),x:0,y:0,ok:!1};var nw=new V;function rw(){CC($.x+$.ox,$.y+$.oy-$.sube*Math.min(1,(performance.now()-$.t0)/TC.rampa))}addEventListener(`pointermove`,e=>{if(e.pointerType===`mouse`)(e.movementX||e.movementY)&&wC(!1),CC(e.clientX,e.clientY);else if(e.pointerId===$.id&&($.x=e.clientX,$.y=e.clientY,$.espera&&Math.hypot($.x-$.x0,$.y-$.y0)>TC.arranque)){let e=$.espera;$.espera=null,$.t0=performance.now(),rw(),_C(e,`dedo`),Z.activo!==e&&($.id=null)}}),y5.addEventListener(`pointerdown`,e=>{if(Q.on)return e.pointerType!==`mouse`&&wC(!0),ES();if(e.pointerType===`mouse`){CC(e.clientX,e.clientY),e.button===0?_C(`mi`,`raton0`):e.button===2&&_C(`md`,`raton2`);return}if(wC(!0),$.id!==null||!dC.enJuego()||Z.fase!==`listo`&&Z.fase!==`subiendo`||Z.salto)return;let t=function(e,t){let n=null,r=1/0;for(let i of p7){let a=tw[i];if(!a.ok)continue;let o=Math.hypot(a.x-e,a.y-t);o<r&&(r=o,n=i)}return n}(e.clientX,e.clientY);if(!t)_9(q(`j.tocaCerca`),2.2),EC.classList.remove(`pulso`),EC.offsetWidth,EC.classList.add(`pulso`);else{$.id=e.pointerId,$.x=$.x0=e.clientX,$.y=$.y0=e.clientY,$.ox=tw[t].px-e.clientX,$.oy=tw[t].py-e.clientY,$.sube=TC.sube*Math.max(0,1-Math.hypot($.ox,$.oy)/TC.tapa),$.espera=t;try{y5.setPointerCapture(e.pointerId)}catch{}}}),addEventListener(`pointerup`,e=>{if(e.pointerType===`mouse`)return vC(e.button===2?`raton2`:`raton0`);if(e.pointerId===$.id){if($.id=null,$.espera)return void($.espera=null);vC(`dedo`)}}),addEventListener(`pointercancel`,e=>{e.pointerId===$.id&&($.id=null,$.espera=null,Z.activo&&Z.origen===`dedo`&&(Z.activo=null,Z.origen=null,Z.candidata=-1,Z.salta=!1))}),addEventListener(`contextmenu`,e=>e.preventDefault()),addEventListener(`keydown`,e=>{if(dC.tecla(e))return;if(Q.on)return function(e){if(e.code===`Escape`)return tC();if(e.code===`ArrowLeft`||e.code===`ArrowRight`)return e.preventDefault(),TS(Q.t+(e.code===`ArrowLeft`?-2:2));if(!e.repeat){if(e.code===`Space`||e.code===`Enter`||e.code===`KeyK`)return e.preventDefault(),ES();if(e.code===`KeyR`)return eS()}}(e);if(e.repeat)return;if(e.code===`Escape`)return fC();if(e.code===`KeyR`)return eS();if(e.code===`KeyT`)return i7.evento(`ui`),rC(i7.cambiaFuerza());if((e.code===`Enter`||e.code===`Space`)&&Z.fase===`fin`)return eS();if(/^(Digit|Numpad)[1-9]$/.test(e.code)&&(Z.fase===`listo`||Z.fase===`fin`)){let t=e.code.slice(-1);t!==String(J.nivel)&&h2.some(e=>String(e.nivel)===t)&&dC.cambiarNivel(t,`juego`);return}let t=bC[e.code];t&&_C(t,e.code)}),addEventListener(`keyup`,e=>vC(e.code)),addEventListener(`blur`,()=>{$.id=null,$.espera=null,Z.origen&&vC(Z.origen)}),Y(`#otra`).addEventListener(`click`,eS),Y(`#bReiniciar`).addEventListener(`click`,eS),Y(`#bMenu`).addEventListener(`click`,fC),Y(`#bMenu`).title=`${q(`tecla.esc`)} (Esc)`;var iw={pos:{x:0,y:2,z:8},mira:{x:0,y:1.5,z:0},foco:{x:0,y:0,z:0},ad:{x:0,y:0},lista:!1},aw={x:0,y:0,z:0,lejos:7,apunta:null,cayendo:!1},ow={dx:0,dy:0},sw={x:0,y:0},cw=(X[b5.inicio.pi].x+X[b5.inicio.pd].x)/2,lw={portada:{pos:[2.6,.7,7.6],mira:[-.3,2.7,.2],sube:-.06,subeAlto:.13,vaiven:.55},menu:{pos:[-3,1.9,7],mira:[.3,1.55,0],vaiven:.45,encuadra:[.36,1,2]},personaje:{pos:[1.75,1.4,3.1],mira:[.05,.98,.3],vaiven:.5,encuadra:[.7,.7,2.6]}},uw={pos:new V,mira:new V,sube:0,lado:0,lista:!1},dw=new V,fw=new V,pw=+!!dC.enJuego(),mw=!1,hw=Y(`#dif`),gw=Y(`#crono`),_w=Y(`#altura b`),vw=Y(`#aguante`),yw=Y(`#aguante .barra i`),bw=[...document.querySelectorAll(`#teclas div[data-id]`)],xw=new U(3120708),Sw=new U(0xc92a2a),Cw=new U(0),ww=new U(6044178),Tw=new U(750213),Ew=new U(0xa64200),eT=new U(0xd9780f),tT=new U(0xb02a2a),nT=T5.clone();nT.material=T5.material.clone(),nT.material.color.set(0xff6a1a),nT.visible=!1,x5.add(nT);var rT=Y(`#estado`),iT=``,aT=0;function oT(){C5.setSize(innerWidth,innerHeight,!1),S5.aspect=innerWidth/innerHeight,S5.updateProjectionMatrix()}addEventListener(`resize`,oT),oT(),tS(),rC(i7.fuerza),nC&&CS(nC.id,{desde:nC.desde});var sT=performance.now();function cT(e){let t=Math.min(.05,(e-sT)/1e3);sT=e,function(e,t){let n=e*i7.actualizar(e,t);$.id!==null&&!$.espera&&rw(),SC.setFromCamera(xC,S5),function(e,t,n,r){let i=1/0;for(let a=0;a<y2.length;a++){let o=y2[a],s=o.y0-o.s*n,c=o.z0+o.c*n,l=-t.y*o.s+t.z*o.c;if(Math.abs(l)<1e-6)continue;let u=-(-(e.y-s)*o.s+(e.z-c)*o.c)/l;if(u<=0)continue;let d=(e.y+u*t.y-s)*o.c+(e.z+u*t.z-c)*o.s,f=0;d<0&&a>0?f=-d:d>o.largo&&a<y2.length-1&&(f=d-o.largo);let p=f*1e3+u;p<i&&(i=p,r.x=e.x+u*t.x,r.y=o.desde+d)}return i<1/0}(SC.ray.origin,SC.ray.direction,.1,Z.cursor);let r=Z.fase===`listo`||Z.fase===`subiendo`;if(r&&Z.salto)(Z.salto.patada?function(e){let t=Z.salto,n=X[t.destino],r=Math.sign(n.x-t.de.x)||1;t.t+=e;let i=mr.clamp((t.t-.2)/.3,0,1),a=Math.sin(Math.min(1,t.t/.2)*Math.PI*.5),o=t.de.x-r*.08*a,s=t.de.y-.07*a,c=i*i*(3-2*i)*.93;Z.pelvis.x=o+(t.a.x-o)*c,Z.pelvis.y=s+(t.a.y-s)*c,!t.suelto&&i>=.3&&(t.suelto=!0,Z.agarre[t.otro]=t7[t.otro],Z.aire|=t.otro===`pi`?1:2);let l=X[t7[t.otro]];l.x=Z.pelvis.x+h7(t.otro)*.11,l.y=Z.pelvis.y-.84;for(let a of p7){let o=Z.punta[a];if(a===t.patada&&t.t>=.2){t.c||={x:o.x,y:o.y};let e=Math.min(1,i/.55)**1.5;o.x=t.c.x+(n.x-t.c.x)*e,o.y=t.c.y+(n.y-t.c.y)*e;continue}let s,c,l=22;if(a===t.patada)s=Z.pelvis.x+r*.22,c=Math.max(n.y-.05,Z.pelvis.y-.34);else{let e=X[Z.agarre[a]];s=e.x,c=e.y,e.tipo===`aire`&&(l=11)}let u=1-Math.exp(-e*l);o.x+=(s-o.x)*u,o.y+=(c-o.y)*u}i>=1&&(Z.salto=null,Z.vel.x=r*.8,Z.vel.y=0,Z.aguante-=l8(x7(n.y)),f7(`patada`,n.x,n.y,{malla:w5[t.destino]}),n7.pulso(1.6),--l7.vy,Z.tAgarre=.25,Z.aguante<=0&&(Z.aguante=0,yC(q(`j.caePatada`))))}:function(e){let t=Z.salto,n=X[t.destino];t.t+=e;let r=mr.clamp((t.t-.17)/.46,0,1);if(t.t<.17){let e=Math.sin(t.t/.17*Math.PI*.5);Z.pelvis.x=t.de.x,Z.pelvis.y=t.de.y-.13*e}else{let e=1-(1-r)*(1-r);Z.pelvis.x=t.de.x+(t.a.x-t.de.x)*e,Z.pelvis.y=t.de.y-.13+(t.a.y-t.de.y+.13)*e}for(let i of p7){let a=Z.punta[i],o=a.x,s=a.y,c=0;if(t.t<.17)m7(i)&&(o=X[t.lanza].x+h7(i)*.05,s=X[t.lanza].y,c=30);else if(m7(i)){let e=Z.pelvis.x+_7(i),t=Z.pelvis.y+v7(i),r=n.x+h7(i)*.05-e,a=n.y-t,l=Math.hypot(r,a),u=g7(i);l>u&&(r*=u/l,a*=u/l),o=e+r,s=t+a,c=26}else if(r<.72)o=Z.pelvis.x+h7(i)*.14,s=Z.pelvis.y-.74,c=16;else{let e=X[Z.agarre[i]];o=e.x,s=e.y,c=26}let l=1-Math.exp(-e*c);a.x+=(o-a.x)*l,a.y+=(s-a.y)*l}if(r>=1){Z.salto=null,Z.vel.x=Z.vel.y=0,Z.aguante-=c8(x7(n.y)),f7(`atrapa`,n.x,n.y,{malla:w5[t.destino]});for(let e of[`pi`,`pd`])f7(`pie`,X[Z.agarre[e]].x,X[Z.agarre[e]].y,{malla:w5[Z.agarre[e]],tipo:X[Z.agarre[e]].tipo});n7.pulso(1.6),l7.vy-=1.3,Z.tAgarre=.25,Z.aguante<=0&&(Z.aguante=0,yC(q(`j.caeSalto`)))}})(n),Z.quieto=0,Z.tasa=0,Z.fase===`subiendo`&&(Z.t=(t-Z.t0)/1e3);else if(r){let e=null;if(Z.activo&&(Z.candidata=function(e,t){let n=t>=0?X[t].fisura:void 0;if(n===void 0||o9(e,t))return t;let r=t,i=1.5;for(let t=0;t<X.length;t++){let a=X[t];if(a.fisura!==n||t===Z.agarre[e])continue;let o=Math.hypot(a.x-Z.cursor.x,a.y-Z.cursor.y);o<i&&i9(e,t)&&o9(e,t)&&(i=o,r=t)}return r}(Z.activo,function(e){let t=-1,n=y7;for(let r=0;r<X.length;r++){if(!i9(e,r))continue;let i=Math.hypot(X[r].x-Z.cursor.x,X[r].y-Z.cursor.y);i<n&&(n=i,t=r)}return t}(Z.activo)),e=Z.candidata>=0?X[Z.candidata]:Z.cursor,S7(Z.activo)&&w7()&&Z.candidata<0&&!X[Z.agarre.mi].desbloqueaPies&&!X[Z.agarre.md].desbloqueaPies&&(e=X[Z.agarre[Z.activo]])),e9(Z.objP,e),Z.activo){Z.alcanza=Z.candidata>=0&&n9(Z.activo,Z.objP,X[Z.candidata])<=g7(Z.activo)*.99,Z.salta=!Z.alcanza&&l9(Z.activo,Z.candidata),Z.patea=d9(Z.activo,Z.candidata),(Z.salta||Z.patea)&&(Z.alcanza=!0);let e=Z.alcanza?Z.candidata:-1;e!==u7&&(u7=e,e>=0&&e!==Z.agarre[Z.activo]&&i7.evento(Z.salta||Z.patea?`saltoListo`:`apunta`))}else u7=-1;Z.vel.x+=((Z.objP.x-Z.pelvis.x)*130-Z.vel.x*17)*n,Z.vel.y+=((Z.objP.y-Z.pelvis.y)*130-Z.vel.y*17)*n,Z.pelvis.x+=Z.vel.x*n,Z.pelvis.y+=Z.vel.y*n,Z.aire=+!!S7(`pi`)|(S7(`pd`)?2:0);for(let e of[`pi`,`pd`]){let n=X[t7[e]];n.x=Z.pelvis.x+h7(e)*.11+Math.sin(t*.0045+h7(e))*.035,n.y=Z.pelvis.y-.84}for(let t of p7){let r=Z.punta[t],i,a,o;if(t===Z.activo){let n=Z.pelvis.x+_7(t),r=Z.pelvis.y+v7(t),s=e.x-n,c=e.y-r,l=Math.hypot(s,c),u=g7(t);l>u&&(s*=u/l,c*=u/l),i=n+s,a=r+c,o=30}else{let e=X[Z.agarre[t]];i=e.x,a=e.y,o=24}let s=1-Math.exp(-n*o);r.x+=(i-r.x)*s,r.y+=(a-r.y)*s}Z.quieto=Z.activo?0:Z.quieto+n,Z.tAgarre=Math.max(0,Z.tAgarre-n),Z.fase===`subiendo`&&(Z.t=(t-Z.t0)/1e3,Z.tasa=o8(m9(),Z.activo?m7(Z.activo)?`mano`:`pie`:null,Z.quieto),Z.aguante=Math.min(1,Z.aguante+Z.tasa*n),Z.aguante<=0&&(Z.aguante=0,yC()))}else if(Z.fase===`caida`){Z.tCaida+=n,Z.vy=Math.max(-6.5,Z.vy-11*n),Z.pelvis.y+=Z.vy*n,Z.pelvis.y<=.82&&(Z.pelvis.y=.82,Z.vy<-1&&(i7.evento(`suelo`,Z.pelvis.x,0),n7.pulso(1.7),l7.vy-=1.2),Z.vy=0);let e=Z.pelvis.y<=.821,t=1-Math.exp(-n*9);for(let n of p7){let r=Z.punta[n],i=Math.sin(Z.tCaida*13+h7(n))*.08,a=Z.pelvis.x+h7(n)*(m7(n)?.42:.17)+(e?0:i),o=m7(n)?Z.pelvis.y+(e?.05:.85+i):Math.max(0,Z.pelvis.y-.86);r.x+=(a-r.x)*t,r.y+=(o-r.y)*t}e&&Z.tCaida>1.5&&tS()}else if(Z.fase===`fin`){aT+=n;let e=Z.punta.md,t=1-Math.exp(-n*12);e.x+=(e7.x+.34+Math.sin(aT*9)*.07-e.x)*t,e.y+=(e7.y+.3+Math.cos(aT*9)*.05-e.y)*t}else Z.fase===`repe`&&function(e){Z.aguante=1,Z.tasa=Z.quieto=0,Q.espera=Math.max(0,Q.espera-e);let t=Q.g;if(t&&!Q.fin){if(!Q.pausa&&!Q.mueve&&Q.espera<=0)for(Q.t=Math.min(t.t,Q.t+e*Q.vel);Q.iMom<Q.mom.length&&Q.mom[Q.iMom].t<=Q.t;)eC(Q.mom[Q.iMom++]);Q.activo=_5(t,Q.t,Z.pelvis,Z.punta),Z.aire=Z.pelvis.aire||0,Q.t>=t.t&&!Q.mueve&&(Q.fin=!0,aT=0,f7(`top`,e7.x,e7.y,{malla:w5[b5.top],record:!1}),l7.vy+=1.1,wS())}else if(t){aT+=e;let t=Z.punta.md,n=1-Math.exp(-e*12);t.x+=(e7.x+.34+Math.sin(aT*9)*.07-t.x)*n,t.y+=(e7.y+.3+Math.cos(aT*9)*.05-t.y)*n}if(Z.t=Q.t,t&&!Q.mueve){let e=Math.round(Q.t/t.t*1e3);e!==Q.barra&&(Q.barra=e,SS.value=e,SS.style.setProperty(`--v`,`${e/10}%`))}}(e);if(Z.estado=Z.fase===`repe`?Q.fin?Tb.FIN:Tb.ESCALANDO:Z.fase===`caida`?Tb.CAYENDO:Z.fase===`fin`?Tb.FIN:Z.fase===`listo`?Tb.LISTO:Z.salto?Tb.SALTANDO:Z.activo?m7(Z.activo)?Tb.MANO:Tb.PIE:Z.tAgarre>0?Tb.AGARRANDO:Z.tasa>0?Tb.DESCANSANDO:Tb.ESCALANDO,i7.pulso({fase:dC.enJuego()?Z.fase:`menu`,aguante:Z.aguante,gasto:s7.gasto,estado:Z.estado,vy:Z.vy}),Z.fase===`subiendo`&&(a7.muestra(Z.t,Z),Z.pelvis.y>c7.altMax+.02&&(c7.altMax=Z.pelvis.y,o7.datos&&c7.altMax>c7.alt0+.4))){let e=c7.s;c7.s=Z.t-o7.tiempoEnAltura(c7.altMax),e!==null&&o7.ver!==!1&&e<0!=c7.s<0&&i7.evento(c7.s<0?`delante`:`detras`)}o7.poner(Z.fase===`listo`?0:Z.t,n,Z.pelvis,dC.enJuego()&&Z.fase!==`caida`&&Z.fase!==`repe`),l7.vy+=(-l7.y*230-l7.vy*17)*n,l7.y=mr.clamp(l7.y+l7.vy*n,-.09,.09);let i=Z.fase===`subiendo`&&Z.aguante<.3?(.3-Z.aguante)*.07:0;sw.x=Z.pelvis.x+Math.sin(t*.07)*i,sw.y=Z.pelvis.y+Math.sin(t*.09+1)*i*.6+l7.y;let a=(Z.punta.mi.x+Z.punta.md.x)/2,o=1-Math.exp(-n*8);Z.inclina+=(mr.clamp((a-Z.pelvis.x)*.3,-.2,.2)-Z.inclina)*o,Z.mira+=((Z.activo?mr.clamp((Z.cursor.x-Z.pelvis.x)*.35,-.4,.4):0)-Z.mira)*o;let s=r&&Z.salto&&Z.salto.patada?Z.salto:null,c=s?s.destino:r&&!Z.salto?u9():-1,l=c>=0?Math.sign(X[c].x-Z.pelvis.x):0;if(Z.echa+=((s?-l*.28:0)-Z.echa)*(1-Math.exp(-n*(s?14:5))),n7.actualizar(sw,Z.punta,{inclina:Z.inclina+Z.echa,mira:Z.mira,vista:-l*.75,patea:s?s.patada:null,haciaPlaca:l,activo:Z.estado===Tb.FIN?`md`:Z.fase===`repe`?Q.activo:s?s.patada:Z.activo,dt:n,suelto:Z.estado===Tb.CAYENDO,aire:Z.fase===`caida`?0:Z.aire,cansancio:Z.fase===`subiendo`?1-Z.aguante:0,arriba:!!Z.activo&&m7(Z.activo)&&Z.cursor.y>Z.pelvis.y+.7}),E5.length){let e=Z.fase!==`caida`&&(Z.activo!==`pi`&&l4(Z.punta.pi.x,Z.punta.pi.y)||Z.activo!==`pd`&&l4(Z.punta.pd.x,Z.punta.pd.y))?1:0;for(let r of E5)r.k+=(e-r.k)*(1-Math.exp(-n*9)),r.mat.emissiveIntensity=r.k<.004?0:r.k*(b9?1:.95+.3*Math.sin(t*.005))}let u=r&&!Z.salto?c9():-1,d=u>=0?X[u].destino:-1,f=r&&!Z.salto?u9():-1,p=f>=0&&Z.agarre[X[f].pie]!==f?f:-1,m=E9()?w9().presa:-1;nT.visible=m>=0,m>=0&&(a4(X[m].y,.17,d7),nT.position.set(X[m].x,d7.y,d7.z),nT.rotation.x=d7.ang,nT.scale.setScalar(1.9+.3*Math.sin(t*.007)));for(let e=0;e<X.length;e++){let n=w5[e];if(!n)continue;let r=Cw,i=1;e===d&&e!==Z.candidata?(r=Tw,i=1+.12*Math.sin(t*.008)):e===p&&e!==Z.candidata?(r=tT,i=1+.12*Math.sin(t*.008)):e===m&&e!==Z.candidata?(r=Ew,i=1.12+.1*Math.sin(t*.007)):Z.activo&&(e===Z.candidata?(r=Z.alcanza?xw:Sw,i=1.3):i9(Z.activo,e)&&o9(Z.activo,e)&&(r=X[e].tipo===`fisura`?eT:ww)),n.material.emissive.copy(r),n.scale.copy(n.userData.escala).multiplyScalar(i).multiply(n.userData.pop)}if(T5.visible=!!Z.activo,Z.activo){let e=Z.candidata>=0?X[Z.candidata]:Z.cursor;a4(e.y,.16,d7),T5.position.set(e.x,d7.y,d7.z),T5.rotation.x=d7.ang,T5.material.color.set(Z.candidata<0?0xffffff:Z.alcanza?6937468:0xff8787),T5.scale.setScalar(Z.candidata>=0?1.5:1)}a4(Z.pelvis.y,0,d7),aw.x=p>=0?Z.pelvis.x+(X[p].x-Z.pelvis.x)*.5:Z.pelvis.x,aw.y=d7.y-.6*n7.cuelga,aw.z=d7.z,aw.lejos=S5.aspect<.8?8.8:S5.aspect<1.2?7.8:6.8,aw.cayendo=Z.estado===Tb.CAYENDO,Z.activo?(ow.dx=Z.cursor.x-Z.pelvis.x,ow.dy=Z.cursor.y-(Z.pelvis.y+.5),aw.apunta=ow):aw.apunta=null,function(e,t,n){let r=!e.lista||Math.hypot(t.x-e.foco.x,t.y-e.foco.y)>2.5;for(let n of[`x`,`y`]){let i=t[n]-e.foco[n],a=Math.max(0,Math.abs(i)-(r?0:.05));e.foco[n]+=Math.sign(i)*a}e.foco.z=t.z;let i=t.apunta?d4(t.apunta.dx*0,-.9,.9):0,a=t.apunta?d4(t.apunta.dy*0,-.9,.9):0,o=r?1:1-Math.exp(-n*5);e.ad.x+=(i-e.ad.x)*o,e.ad.y+=(a-e.ad.y)*o;let s=e.foco.x*.8+e.ad.x*.5,c=Math.max(1.75,e.foco.y+1.45+e.ad.y*.6),l=e.foco.z+t.lejos,u=e.foco.x*.92+e.ad.x,d=Math.max(1.5,e.foco.y+1.2+e.ad.y),f=e.foco.z,p=r?1:1-Math.exp(-n*(t.cayendo?7:4));return e.pos.x+=(s-e.pos.x)*p,e.pos.y+=(c-e.pos.y)*p,e.pos.z+=(l-e.pos.z)*p,e.mira.x+=(u-e.mira.x)*p,e.mira.y+=(d-e.mira.y)*p,e.mira.z+=(f-e.mira.z)*p,e.lista=!0,e}(iw,aw,e);let h=dC.enJuego();if((pw=mr.clamp(pw+(h?e:-e)/.9,0,1))<1){h&&uw.lista||function(e,t){let n=lw[dC.pantalla()]||lw.menu,r=t*.001;dw.set(cw+n.pos[0]+Math.sin(r*.21)*n.vaiven,n.pos[1]+Math.sin(r*.17+1)*.12,n.pos[2]+Math.cos(r*.21)*.25),fw.set(cw+n.mira[0],n.mira[1],n.mira[2]);let i=(S5.aspect<.8&&n.subeAlto!==void 0?n.subeAlto:n.sube)||0,a=0;if(n.encuadra){let e=dC.hueco();i=.5-(e.arriba+e.abajo)/2,a=.5-(e.izq+e.der)/2;let[t,r,o]=n.encuadra;dw.sub(fw).multiplyScalar(mr.clamp(t/(e.abajo-e.arriba),e.cerca??r,o)).add(fw)}let o=uw.lista?1-Math.exp(-e*2.6):1;uw.pos.lerp(dw,o),uw.mira.lerp(fw,o),uw.sube+=(i-uw.sube)*o,uw.lado+=(a-uw.lado)*o,uw.lista=!0}(e,t);let n=pw*pw*(3-2*pw),r=mr.lerp;S5.position.set(r(uw.pos.x,iw.pos.x,n),r(uw.pos.y,iw.pos.y,n),r(uw.pos.z,iw.pos.z,n)),S5.lookAt(r(uw.mira.x,iw.mira.x,n),r(uw.mira.y,iw.mira.y,n),r(uw.mira.z,iw.mira.z,n)),S5.setViewOffset(innerWidth,innerHeight,uw.lado*(1-n)*innerWidth,uw.sube*(1-n)*innerHeight,innerWidth,innerHeight),mw=!0}else mw&&=(S5.clearViewOffset(),!1),S5.position.set(iw.pos.x,iw.pos.y,iw.pos.z),S5.lookAt(iw.mira.x,iw.mira.y,iw.mira.z);S5.translateX(i7.off.x),S5.translateY(i7.off.y),S5.rotateZ(i7.off.giro),gw.textContent=h9(Z.t);let g=c7.s!==null&&o7.ver&&(Z.fase===`subiendo`||Z.fase===`fin`),_=g?`${c7.s<0?`−`:`+`}${xy(Math.abs(c7.s),Z.fase===`fin`?3:1)} s`:``;_!==c7.txt&&(c7.txt=_,hw.textContent=_,hw.classList.toggle(`gana`,g&&c7.s<0)),_w.textContent=`${xy(Math.max(0,Z.pelvis.y-.93),1)} m`,yw.style.width=`${(Z.aguante*100).toFixed(1)}%`,vw.classList.toggle(`bajo`,Z.aguante<.3);let v=Z.estado===Tb.DESCANSANDO&&Z.aguante<.999,y=Z.estado===Tb.ESCALANDO&&Z.quieto>.9&&Z.fase===`subiendo`,b=Z.fase===`subiendo`&&p9.piesSuelo<2?r8(p9.grados):1,x=s7.gasto?b>1.08?q(`e.desplome`):b<.92?q(`e.placa`):``:``,S=b>1.08?q(`e.lento`):b<.92?q(`e.rapido`):``,C=Z.fase===`subiendo`&&(Z.aire||w7())?q(Z.aire===3?`e.sinPies`:w7()?`e.techo`:`e.unPie`):v?q(`e.descansa`)+(p9.rodilla?q(`e.rodilla`):p9.cazos?q(`e.cazo`):S):y?q(`e.colgado`):x,w=!1;if(u>=0&&Z.fase===`subiendo`){let e=c8(x7(X[d].y));w=Z.aguante<=e+.03,C=w?q(`e.saltoFalta`,{n:Math.round(e*100)}):e>0?q(`e.saltoListoN`,{n:Math.round(e*100)}):q(`e.saltoListo`)}if(p>=0&&Z.fase===`subiendo`){let e=l8(x7(X[p].y));w=Z.aguante<=e+.03,C=w?q(`e.patadaFalta`,{n:Math.round(e*100)}):e>0?q(`e.patadaListaN`,{n:Math.round(e*100)}):q(`e.patadaLista`)}C!==iT&&(iT=C,rT.textContent=C),vw.classList.toggle(`sube`,v&&!w),vw.classList.toggle(`gasta`,w||y||!v&&b>1.08),vw.classList.toggle(`alivio`,u>=0||p>=0?!w&&!v:!v&&!y&&b<.92),v9.t>0&&(v9.t-=e);let T=E9()?w9():null;for(let e of bw)e.classList.toggle(`on`,e.dataset.id===Z.activo),e.classList.toggle(`pista`,!Z.activo&&(T?.id===e.dataset.id||v9.t>0&&v9.ids.includes(e.dataset.id)));let E=b9?.8:.72+.28*Math.sin(t*.0075);for(let t of p7){let n=Z.activo?0:v9.t>0&&v9.ids.includes(t)?1:T?.id===t?.6:0;y9[t]+=(n-y9[t])*Math.min(1,e*9),n7.iluminar(t,y9[t]<.01?0:y9[t]*E)}if(g9>0&&(g9-=e)<=0&&Y(`#aviso`).classList.remove(`ver`),g9<=0){let e=Y(`#aviso`),t=document.body.classList.contains(`tactil`),n=T?`${C9.n}${t?`d`:`t`}`:``;n!==C9.puesta&&(C9.puesta=n,T&&(e.textContent=function(e){let t=w9(),n=e?q(`g.dedo`,{e:S9(t.id)}):q(`g.tecla`,{k:Y(`#teclas div[data-id="${t.id}"] kbd`).textContent});return`${C9.n+1}/${C9.pasos.length} · ${t.txt} ${n}`}(t)),e.classList.toggle(`ver`,!!T),e.classList.toggle(`guia`,!!T))}C5.render(x5,S5),function(){let e=dC.enJuego()&&(Z.fase===`listo`||Z.fase===`subiendo`)&&!Z.salto;for(let t of p7){let n=tw[t],r=Z.punta[t];a4(r.y,.12,d7),nw.set(r.x,d7.y,d7.z),S7(t)&&Z.activo!==t&&nw.copy(n7.ext[t].punta),nw.project(S5),n.x=n.px=(nw.x+1)/2*innerWidth,n.y=n.py=(1-nw.y)/2*innerHeight,n.ok=e&&nw.z<1}for(let[e,t]of[[`mi`,`md`],[`pi`,`pd`]]){let n=tw[e],r=tw[t];if(Math.hypot(r.x-n.x,r.y-n.y)<TC.junto){let e=(n.x+r.x)/2,t=(n.y+r.y)/2;n.x=e-TC.junto/2,r.x=e+TC.junto/2,n.y=r.y=t}}for(let e of[`mi`,`md`])for(let t of[`pi`,`pd`]){let n=tw[e],r=tw[t];if(Math.hypot(r.x-n.x,r.y-n.y)<TC.junto){let e=(n.y+r.y)/2;n.y=e-TC.junto/2,r.y=e+TC.junto/2}}let t=document.body.classList.contains(`tactil`),n=t&&$.id!==null&&Z.origen===`dedo`?Z.activo:null,r=E9()?w9():null;for(let e of p7){let i=tw[e],a=e===n,o=!Z.activo&&i.ok&&(r?.id===e||v9.t>0&&v9.ids.includes(e)),s=(t||o)&&i.ok&&!Z.activo;i.el.classList.toggle(`va`,a||e===$.espera),i.el.classList.toggle(`pista`,o),i.el.style.opacity=s||a?1:0,a?i.el.style.transform=`translate(${((xC.x+1)/2*innerWidth).toFixed(1)}px,${((1-xC.y)/2*innerHeight).toFixed(1)}px)`:s&&(i.el.style.transform=`translate(${i.x.toFixed(1)}px,${i.y.toFixed(1)}px)`)}let i=!1;if(r&&!Z.activo&&tw[r.id].ok){let e=tw[r.id],t=X[r.presa];a4(t.y,.12,d7),nw.set(t.x,d7.y,d7.z).project(S5);let n=(nw.x+1)/2*innerWidth,a=(1-nw.y)/2*innerHeight,o=Math.hypot(n-e.x,a-e.y);if(nw.z<1&&o>70){let t=(n-e.x)/o,r=(a-e.y)/o,s=`M${(e.x+t*27).toFixed(1)} ${(e.y+r*27).toFixed(1)}L${(n-t*30).toFixed(1)} ${(a-r*30).toFixed(1)}`;for(let e of ew.children)e.tagName===`path`&&e.setAttribute(`d`,s);i=!0}}ew.style.opacity=+!!i}()}(t,e),requestAnimationFrame(cT)}requestAnimationFrame(cT),window.__juego={escalador:n7,personaje:r7,VISTAS:lw,MODOS:f8,get modo(){return s7},ponModo:lC,J:Z,cam:iw,aguante:{ESTADO:Tb,AG:Eb,tasaAguante:o8,calidadPostura:i8,rampaDescanso:a8,golpeAguante:s8,pesoInclinacion:r8},postura:m9,scene:x5,renderer:C5,tacto:i7,gesto:l7,presasMalla:w5,camera:S5,presas:X,ruta:b5,MAPA:J,LISTA:h2,irANivel:uC,menu:dC,tiemposDe:sC,fantasma:o7,grabadora:a7,dif:c7,asas:tw,guia:C9,pista:v9,sinGuia(){C9.pendiente=!1,C9.on&&(C9.on=!1,Z.fase===`listo`&&(Y(`#ayuda`).hidden=!1))},frenos(e,t){let n=Z.activo;Z.activo=e;let r=i9(e,t)&&!o9(e,t)?s9(e,t):null;return Z.activo=n,r},reiniciar:tS,repe:Q,verRepeticion:CS,salirRepe:tC,intentar(e,t){if(!i9(e,t))return!1;Z.activo=e,e9(Z.objP,X[t]);let n=n9(e,Z.objP,X[t])<=g7(e)*.99;return n&&t9(e,t),Z.activo=null,e9(Z.objP,null),Z.pelvis.x=Z.objP.x,Z.pelvis.y=Z.objP.y,Z.vel.x=Z.vel.y=0,n}};