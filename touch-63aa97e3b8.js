(function(){"use strict";const el=(i,t,e=[])=>{const n=document.createElementNS("http://www.w3.org/2000/svg",i);return Object.keys(t).forEach(r=>{n.setAttribute(r,String(t[r]))}),e.length&&e.forEach(r=>{const s=el(...r);n.appendChild(s)}),n};var Yh=([i,t,e])=>el(i,t,e);const $h=i=>Array.from(i.attributes).reduce((t,e)=>(t[e.name]=e.value,t),{}),Zh=i=>typeof i=="string"?i:!i||!i.class?"":i.class&&typeof i.class=="string"?i.class.split(" "):i.class&&Array.isArray(i.class)?i.class:"",jh=i=>i.flatMap(Zh).map(e=>e.trim()).filter(Boolean).filter((e,n,r)=>r.indexOf(e)===n).join(" "),Jh=i=>i.replace(/(\w)(\w*)(_|-|\s*)/g,(t,e,n)=>e.toUpperCase()+n.toLowerCase()),nl=(i,{nameAttr:t,icons:e,attrs:n})=>{const r=i.getAttribute(t);if(r==null)return;const s=Jh(r),o=e[s];if(!o)return console.warn(`${i.outerHTML} icon name was not found in the provided icons object.`);const a=$h(i),[c,l,u]=o,h={...l,"data-lucide":r,...n,...a},d=jh(["lucide",`lucide-${r}`,a,n]);d&&Object.assign(h,{class:d});const f=Yh([c,h,u]);return i.parentNode?.replaceChild(f,i)};const pe={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};const Kh=["svg",pe,[["path",{d:"m15 18-6-6 6-6"}]]];const Qh=["svg",pe,[["path",{d:"m9 18 6-6-6-6"}]]];const tf=["svg",pe,[["path",{d:"m7 6 5 5 5-5"}],["path",{d:"m7 13 5 5 5-5"}]]];const ef=["svg",pe,[["path",{d:"m17 11-5-5-5 5"}],["path",{d:"m17 18-5-5-5 5"}]]];const nf=["svg",pe,[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"}],["path",{d:"M12 17h.01"}]]];const rf=["svg",pe,[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]]];const sf=["svg",pe,[["path",{d:"M6 3h12l4 6-10 13L2 9Z"}],["path",{d:"M11 3 8 9l4 13 4-13-3-6"}],["path",{d:"M2 9h20"}]]];const of=["svg",pe,[["path",{d:"M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2"}],["path",{d:"M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"}],["path",{d:"M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"}],["path",{d:"M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"}]]];const af=["svg",pe,[["path",{d:"m6 15-4-4 6.75-6.77a7.79 7.79 0 0 1 11 11L13 22l-4-4 6.39-6.36a2.14 2.14 0 0 0-3-3L6 15"}],["path",{d:"m5 8 4 4"}],["path",{d:"m12 15 4 4"}]]];const cf=["svg",pe,[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]]];const lf=["svg",pe,[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]]];const uf=["svg",pe,[["path",{d:"m18 8 4 4-4 4"}],["path",{d:"M2 12h20"}],["path",{d:"m6 8-4 4 4 4"}]]];const hf=["svg",pe,[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1"}]]];const ff=["svg",pe,[["path",{d:"M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"}]]];const df=["svg",pe,[["polygon",{points:"6 3 20 12 6 21 6 3"}]]];const pf=["svg",pe,[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]]];const mf=["svg",pe,[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}],["circle",{cx:"12",cy:"12",r:"1"}],["path",{d:"M18.944 12.33a1 1 0 0 0 0-.66 7.5 7.5 0 0 0-13.888 0 1 1 0 0 0 0 .66 7.5 7.5 0 0 0 13.888 0"}]]];const gf=["svg",pe,[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}]]];const vf=["svg",pe,[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"}]]];const _f=["svg",pe,[["path",{d:"M6 9H4.5a2.5 2.5 0 0 1 0-5H6"}],["path",{d:"M18 9h1.5a2.5 2.5 0 0 0 0-5H18"}],["path",{d:"M4 22h16"}],["path",{d:"M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"}],["path",{d:"M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"}],["path",{d:"M18 2H6v7a6 6 0 0 0 12 0V2Z"}]]];const xf=["svg",pe,[["path",{d:"m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"}],["rect",{x:"2",y:"6",width:"14",height:"12",rx:"2"}]]];const Mf=["svg",pe,[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]]];const yf=["svg",pe,[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15"}]]];const Sf=["svg",pe,[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]]];const Ef=["svg",pe,[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"}]]];const bf=({icons:i={},nameAttr:t="data-lucide",attrs:e={}}={})=>{if(!Object.values(i).length)throw new Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(typeof document>"u")throw new Error("`createIcons()` only works in a browser environment.");const n=document.querySelectorAll(`[${t}]`);if(Array.from(n).forEach(r=>nl(r,{nameAttr:t,icons:i,attrs:e})),t==="data-lucide"){const r=document.querySelectorAll("[icon-name]");r.length>0&&(console.warn("[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide"),Array.from(r).forEach(s=>nl(s,{nameAttr:"icon-name",icons:i,attrs:e})))}};const $o="180",wf=0,il=1,Tf=2,rl=1,sl=2,kn=3,ni=0,ze=1,He=2,ii=0,Zi=1,Fr=2,ol=3,al=4,Af=5,Ei=100,Rf=101,Cf=102,Pf=103,Lf=104,Df=200,If=201,Uf=202,Nf=203,Zo=204,jo=205,Ff=206,Of=207,Bf=208,zf=209,Hf=210,kf=211,Vf=212,Gf=213,Wf=214,Jo=0,Ko=1,Qo=2,ji=3,ta=4,ea=5,na=6,ia=7,Ds=0,Xf=1,qf=2,ri=0,Yf=1,$f=2,Zf=3,jf=4,Jf=5,Kf=6,Qf=7,cl=300,Ji=301,Ki=302,ra=303,sa=304,Is=306,Qi=1e3,bi=1001,oa=1002,rn=1003,td=1004,Us=1005,Xe=1006,aa=1007,Vn=1008,ed=1008,Ln=1009,ll=1010,ul=1011,Or=1012,ca=1013,wi=1014,Dn=1015,Br=1016,la=1017,ua=1018,zr=1020,hl=35902,fl=35899,dl=1021,pl=1022,En=1023,Hr=1026,kr=1027,Vr=1028,ha=1029,ml=1030,fa=1031,da=1033,Ns=33776,Fs=33777,Os=33778,Bs=33779,pa=35840,ma=35841,ga=35842,va=35843,_a=36196,xa=37492,Ma=37496,ya=37808,Sa=37809,Ea=37810,ba=37811,wa=37812,Ta=37813,Aa=37814,Ra=37815,Ca=37816,Pa=37817,La=37818,Da=37819,Ia=37820,Ua=37821,Na=36492,Fa=36494,Oa=36495,Ba=36283,za=36284,Ha=36285,ka=36286,nd=3200,gl=3201,zs=0,id=1,si="",sn="srgb",tr="srgb-linear",Hs="linear",oe="srgb",er=7680,vl=519,rd=512,sd=513,od=514,_l=515,ad=516,cd=517,ld=518,ud=519,xl=35044,hd=35048,Ml="300 es",In=2e3,ks=2001;class nr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const r=n[t];if(r!==void 0){const s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}}const ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let yl=1234567;const Gr=Math.PI/180,Wr=180/Math.PI;function Ti(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ke[i&255]+ke[i>>8&255]+ke[i>>16&255]+ke[i>>24&255]+"-"+ke[t&255]+ke[t>>8&255]+"-"+ke[t>>16&15|64]+ke[t>>24&255]+"-"+ke[e&63|128]+ke[e>>8&255]+"-"+ke[e>>16&255]+ke[e>>24&255]+ke[n&255]+ke[n>>8&255]+ke[n>>16&255]+ke[n>>24&255]).toLowerCase()}function Kt(i,t,e){return Math.max(t,Math.min(e,i))}function Va(i,t){return(i%t+t)%t}function fd(i,t,e,n,r){return n+(i-t)*(r-n)/(e-t)}function dd(i,t,e){return i!==t?(e-i)/(t-i):0}function Xr(i,t,e){return(1-e)*i+e*t}function pd(i,t,e,n){return Xr(i,t,1-Math.exp(-e*n))}function md(i,t=1){return t-Math.abs(Va(i,t*2)-t)}function gd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function vd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function _d(i,t){return i+Math.floor(Math.random()*(t-i+1))}function xd(i,t){return i+Math.random()*(t-i)}function Md(i){return i*(.5-Math.random())}function yd(i){i!==void 0&&(yl=i);let t=yl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Sd(i){return i*Gr}function Ed(i){return i*Wr}function bd(i){return(i&i-1)===0&&i!==0}function wd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Td(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ad(i,t,e,n,r){const s=Math.cos,o=Math.sin,a=s(e/2),c=o(e/2),l=s((t+n)/2),u=o((t+n)/2),h=s((t-n)/2),d=o((t-n)/2),f=s((n-t)/2),g=o((n-t)/2);switch(r){case"XYX":i.set(a*u,c*h,c*d,a*l);break;case"YZY":i.set(c*d,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*d,a*u,a*l);break;case"XZX":i.set(a*u,c*g,c*f,a*l);break;case"YXY":i.set(c*f,a*u,c*g,a*l);break;case"ZYZ":i.set(c*g,c*f,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function ir(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function qe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Gn={DEG2RAD:Gr,RAD2DEG:Wr,generateUUID:Ti,clamp:Kt,euclideanModulo:Va,mapLinear:fd,inverseLerp:dd,lerp:Xr,damp:pd,pingpong:md,smoothstep:gd,smootherstep:vd,randInt:_d,randFloat:xd,randFloatSpread:Md,seededRandom:yd,degToRad:Sd,radToDeg:Ed,isPowerOfTwo:bd,ceilPowerOfTwo:wd,floorPowerOfTwo:Td,setQuaternionFromProperEuler:Ad,normalize:qe,denormalize:ir};class ut{constructor(t=0,e=0){ut.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*r+t.x,this.y=s*r+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class rr{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,o,a){let c=n[r+0],l=n[r+1],u=n[r+2],h=n[r+3];const d=s[o+0],f=s[o+1],g=s[o+2],v=s[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(h!==v||c!==d||l!==f||u!==g){let m=1-a;const p=c*d+l*f+u*g+h*v,y=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){const C=Math.sqrt(_),T=Math.atan2(C,p*y);m=Math.sin(m*T)/C,a=Math.sin(a*T)/C}const x=a*y;if(c=c*m+d*x,l=l*m+f*x,u=u*m+g*x,h=h*m+v*x,m===1-a){const C=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=C,l*=C,u*=C,h*=C}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,r,s,o){const a=n[r],c=n[r+1],l=n[r+2],u=n[r+3],h=s[o],d=s[o+1],f=s[o+2],g=s[o+3];return t[e]=a*g+u*h+c*f-l*d,t[e+1]=c*g+u*d+l*h-a*f,t[e+2]=l*g+u*f+a*d-c*h,t[e+3]=u*g-a*h-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(r/2),h=a(s/2),d=c(n/2),f=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"YZX":this._x=d*u*h+l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h-d*f*g;break;case"XZY":this._x=d*u*h-l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],r=e[4],s=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],h=e[10],d=n+a+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-c)*f,this._y=(s-l)*f,this._z=(o-r)*f}else if(n>a&&n>h){const f=2*Math.sqrt(1+n-a-h);this._w=(u-c)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+l)/f}else if(a>h){const f=2*Math.sqrt(1+a-n-h);this._w=(s-l)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(c+u)/f}else{const f=2*Math.sqrt(1+h-n-a);this._w=(o-r)/f,this._x=(s+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Kt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,r=t._y,s=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-n*l,this._z=s*u+o*l+n*c-r*a,this._w=o*u-n*a-r*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,r=this._y,s=this._z,o=this._w;let a=o*t._w+n*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*r+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-e)*u)/l,d=Math.sin(e*u)/l;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=r*h+this._y*d,this._z=s*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,e=0,n=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Sl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Sl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,r=this.z,s=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*r-a*n),u=2*(a*e-s*r),h=2*(s*n-o*e);return this.x=e+c*l+o*h-a*u,this.y=n+c*u+a*l-s*h,this.z=r+c*h+s*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,r=t.y,s=t.z,o=e.x,a=e.y,c=e.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ga.copy(this).projectOnVector(t),this.sub(Ga)}reflect(t){return this.sub(Ga.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ga=new I,Sl=new rr;class $t{constructor(t,e,n,r,s,o,a,c,l){$t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,c,l)}set(t,e,n,r,s,o,a,c,l){const u=this.elements;return u[0]=t,u[1]=r,u[2]=a,u[3]=e,u[4]=s,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],v=r[0],m=r[3],p=r[6],y=r[1],_=r[4],x=r[7],C=r[2],T=r[5],P=r[8];return s[0]=o*v+a*y+c*C,s[3]=o*m+a*_+c*T,s[6]=o*p+a*x+c*P,s[1]=l*v+u*y+h*C,s[4]=l*m+u*_+h*T,s[7]=l*p+u*x+h*P,s[2]=d*v+f*y+g*C,s[5]=d*m+f*_+g*T,s[8]=d*p+f*x+g*P,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*s*u+n*a*c+r*s*l-r*o*c}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=u*o-a*l,d=a*c-u*s,f=l*s-o*c,g=e*h+n*d+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=h*v,t[1]=(r*l-u*n)*v,t[2]=(a*n-r*o)*v,t[3]=d*v,t[4]=(u*e-r*c)*v,t[5]=(r*s-a*e)*v,t[6]=f*v,t[7]=(n*c-l*e)*v,t[8]=(o*e-n*s)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,o,a){const c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-r*l,r*c,-r*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Wa.makeScale(t,e)),this}rotate(t){return this.premultiply(Wa.makeRotation(-t)),this}translate(t,e){return this.premultiply(Wa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Wa=new $t;function El(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Vs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Rd(){const i=Vs("canvas");return i.style.display="block",i}const bl={};function qr(i){i in bl||(bl[i]=!0,console.warn(i))}function Cd(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}const wl=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tl=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Pd(){const i={enabled:!0,workingColorSpace:tr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===oe&&(r.r=Wn(r.r),r.g=Wn(r.g),r.b=Wn(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===oe&&(r.r=sr(r.r),r.g=sr(r.g),r.b=sr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===si?Hs:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return qr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return qr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[tr]:{primaries:t,whitePoint:n,transfer:Hs,toXYZ:wl,fromXYZ:Tl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:t,whitePoint:n,transfer:oe,toXYZ:wl,fromXYZ:Tl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}}),i}const ee=Pd();function Wn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function sr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let or;class Ld{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{or===void 0&&(or=Vs("canvas")),or.width=t.width,or.height=t.height;const r=or.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=or}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Vs("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Wn(s[o]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Wn(e[n]/255)*255):e[n]=Wn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Dd=0;class Xa{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=Ti(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(qa(r[o].image)):s.push(qa(r[o]))}else s=qa(r);n.url=s}return e||(t.images[this.uuid]=n),n}}function qa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ld.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Id=0;const Ya=new I;class Ye extends nr{constructor(t=Ye.DEFAULT_IMAGE,e=Ye.DEFAULT_MAPPING,n=bi,r=bi,s=Xe,o=Vn,a=En,c=Ln,l=Ye.DEFAULT_ANISOTROPY,u=si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Id++}),this.uuid=Ti(),this.name="",this.source=new Xa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ya).x}get height(){return this.source.getSize(Ya).y}get depth(){return this.source.getSize(Ya).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==cl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Qi:t.x=t.x-Math.floor(t.x);break;case bi:t.x=t.x<0?0:1;break;case oa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Qi:t.y=t.y-Math.floor(t.y);break;case bi:t.y=t.y<0?0:1;break;case oa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ye.DEFAULT_IMAGE=null,Ye.DEFAULT_MAPPING=cl,Ye.DEFAULT_ANISOTROPY=1;class he{constructor(t=0,e=0,n=0,r=1){he.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s;const c=t.elements,l=c[0],u=c[4],h=c[8],d=c[1],f=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(l+1)/2,x=(f+1)/2,C=(p+1)/2,T=(u+d)/4,P=(h+v)/4,w=(g+m)/4;return _>x&&_>C?_<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(_),r=T/n,s=P/n):x>C?x<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),n=T/r,s=w/r):C<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(C),n=P/s,r=w/s),this.set(n,r,s,e),this}let y=Math.sqrt((m-g)*(m-g)+(h-v)*(h-v)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(h-v)/y,this.z=(d-u)/y,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this.w=Kt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this.w=Kt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ud extends nr{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xe,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new he(0,0,t,e),this.scissorTest=!1,this.viewport=new he(0,0,t,e);const r={width:t,height:e,depth:n.depth},s=new Ye(r);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Xe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const r=Object.assign({},t.textures[e].image);this.textures[e].source=new Xa(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class oi extends Ud{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Al extends Ye{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=rn,this.minFilter=rn,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Rl extends Ye{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=rn,this.minFilter=rn,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ai{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,bn):bn.fromBufferAttribute(s,o),bn.applyMatrix4(t.matrixWorld),this.expandByPoint(bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Gs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Gs.copy(n.boundingBox)),Gs.applyMatrix4(t.matrixWorld),this.union(Gs)}const r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,bn),bn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Yr),Ws.subVectors(this.max,Yr),ar.subVectors(t.a,Yr),cr.subVectors(t.b,Yr),lr.subVectors(t.c,Yr),ai.subVectors(cr,ar),ci.subVectors(lr,cr),Ri.subVectors(ar,lr);let e=[0,-ai.z,ai.y,0,-ci.z,ci.y,0,-Ri.z,Ri.y,ai.z,0,-ai.x,ci.z,0,-ci.x,Ri.z,0,-Ri.x,-ai.y,ai.x,0,-ci.y,ci.x,0,-Ri.y,Ri.x,0];return!$a(e,ar,cr,lr,Ws)||(e=[1,0,0,0,1,0,0,0,1],!$a(e,ar,cr,lr,Ws))?!1:(Xs.crossVectors(ai,ci),e=[Xs.x,Xs.y,Xs.z],$a(e,ar,cr,lr,Ws))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Xn=[new I,new I,new I,new I,new I,new I,new I,new I],bn=new I,Gs=new Ai,ar=new I,cr=new I,lr=new I,ai=new I,ci=new I,Ri=new I,Yr=new I,Ws=new I,Xs=new I,Ci=new I;function $a(i,t,e,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Ci.fromArray(i,s);const a=r.x*Math.abs(Ci.x)+r.y*Math.abs(Ci.y)+r.z*Math.abs(Ci.z),c=t.dot(Ci),l=e.dot(Ci),u=n.dot(Ci);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const Nd=new Ai,$r=new I,Za=new I;class Pi{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Nd.setFromPoints(t).getCenter(n);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;$r.subVectors(t,this.center);const e=$r.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector($r,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Za.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint($r.copy(t.center).add(Za)),this.expandByPoint($r.copy(t.center).sub(Za))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const qn=new I,ja=new I,qs=new I,li=new I,Ja=new I,Ys=new I,Ka=new I;class $s{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,qn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=qn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(qn.copy(this.origin).addScaledVector(this.direction,e),qn.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){ja.copy(t).add(e).multiplyScalar(.5),qs.copy(e).sub(t).normalize(),li.copy(this.origin).sub(ja);const s=t.distanceTo(e)*.5,o=-this.direction.dot(qs),a=li.dot(this.direction),c=-li.dot(qs),l=li.lengthSq(),u=Math.abs(1-o*o);let h,d,f,g;if(u>0)if(h=o*c-a,d=o*a-c,g=s*u,h>=0)if(d>=-g)if(d<=g){const v=1/u;h*=v,d*=v,f=h*(h+o*d+2*a)+d*(o*h+d+2*c)+l}else d=s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d=-s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d<=-g?(h=Math.max(0,-(-o*s+a)),d=h>0?-s:Math.min(Math.max(-s,-c),s),f=-h*h+d*(d+2*c)+l):d<=g?(h=0,d=Math.min(Math.max(-s,-c),s),f=d*(d+2*c)+l):(h=Math.max(0,-(o*s+a)),d=h>0?s:Math.min(Math.max(-s,-c),s),f=-h*h+d*(d+2*c)+l);else d=o>0?-s:s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(ja).addScaledVector(qs,d),f}intersectSphere(t,e){qn.subVectors(t.center,this.origin);const n=qn.dot(this.direction),r=qn.dot(qn)-n*n,s=t.radius*t.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,r=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,r=(t.min.x-d.x)*l),u>=0?(s=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(s=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(t.min.z-d.z)*h,c=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,c=(t.min.z-d.z)*h),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,qn)!==null}intersectTriangle(t,e,n,r,s){Ja.subVectors(e,t),Ys.subVectors(n,t),Ka.crossVectors(Ja,Ys);let o=this.direction.dot(Ka),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;li.subVectors(this.origin,t);const c=a*this.direction.dot(Ys.crossVectors(li,Ys));if(c<0)return null;const l=a*this.direction.dot(Ja.cross(li));if(l<0||c+l>o)return null;const u=-a*li.dot(Ka);return u<0?null:this.at(u/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class te{constructor(t,e,n,r,s,o,a,c,l,u,h,d,f,g,v,m){te.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,c,l,u,h,d,f,g,v,m)}set(t,e,n,r,s,o,a,c,l,u,h,d,f,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new te().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,r=1/ur.setFromMatrixColumn(t,0).length(),s=1/ur.setFromMatrixColumn(t,1).length(),o=1/ur.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,r=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){const d=o*u,f=o*h,g=a*u,v=a*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=f+g*l,e[5]=d-v*l,e[9]=-a*c,e[2]=v-d*l,e[6]=g+f*l,e[10]=o*c}else if(t.order==="YXZ"){const d=c*u,f=c*h,g=l*u,v=l*h;e[0]=d+v*a,e[4]=g*a-f,e[8]=o*l,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=f*a-g,e[6]=v+d*a,e[10]=o*c}else if(t.order==="ZXY"){const d=c*u,f=c*h,g=l*u,v=l*h;e[0]=d-v*a,e[4]=-o*h,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*u,e[9]=v-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const d=o*u,f=o*h,g=a*u,v=a*h;e[0]=c*u,e[4]=g*l-f,e[8]=d*l+v,e[1]=c*h,e[5]=v*l+d,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const d=o*c,f=o*l,g=a*c,v=a*l;e[0]=c*u,e[4]=v-d*h,e[8]=g*h+f,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=f*h+g,e[10]=d-v*h}else if(t.order==="XZY"){const d=o*c,f=o*l,g=a*c,v=a*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=d*h+v,e[5]=o*u,e[9]=f*h-g,e[2]=g*h-f,e[6]=a*u,e[10]=v*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Fd,t,Od)}lookAt(t,e,n){const r=this.elements;return on.subVectors(t,e),on.lengthSq()===0&&(on.z=1),on.normalize(),ui.crossVectors(n,on),ui.lengthSq()===0&&(Math.abs(n.z)===1?on.x+=1e-4:on.z+=1e-4,on.normalize(),ui.crossVectors(n,on)),ui.normalize(),Zs.crossVectors(on,ui),r[0]=ui.x,r[4]=Zs.x,r[8]=on.x,r[1]=ui.y,r[5]=Zs.y,r[9]=on.y,r[2]=ui.z,r[6]=Zs.z,r[10]=on.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],y=n[3],_=n[7],x=n[11],C=n[15],T=r[0],P=r[4],w=r[8],E=r[12],M=r[1],R=r[5],D=r[9],B=r[13],F=r[2],k=r[6],z=r[10],et=r[14],G=r[3],K=r[7],nt=r[11],lt=r[15];return s[0]=o*T+a*M+c*F+l*G,s[4]=o*P+a*R+c*k+l*K,s[8]=o*w+a*D+c*z+l*nt,s[12]=o*E+a*B+c*et+l*lt,s[1]=u*T+h*M+d*F+f*G,s[5]=u*P+h*R+d*k+f*K,s[9]=u*w+h*D+d*z+f*nt,s[13]=u*E+h*B+d*et+f*lt,s[2]=g*T+v*M+m*F+p*G,s[6]=g*P+v*R+m*k+p*K,s[10]=g*w+v*D+m*z+p*nt,s[14]=g*E+v*B+m*et+p*lt,s[3]=y*T+_*M+x*F+C*G,s[7]=y*P+_*R+x*k+C*K,s[11]=y*w+_*D+x*z+C*nt,s[15]=y*E+_*B+x*et+C*lt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],h=t[6],d=t[10],f=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+s*c*h-r*l*h-s*a*d+n*l*d+r*a*f-n*c*f)+v*(+e*c*f-e*l*d+s*o*d-r*o*f+r*l*u-s*c*u)+m*(+e*l*h-e*a*f-s*o*h+n*o*f+s*a*u-n*l*u)+p*(-r*a*u-e*c*h+e*a*d+r*o*h-n*o*d+n*c*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=t[9],d=t[10],f=t[11],g=t[12],v=t[13],m=t[14],p=t[15],y=h*m*l-v*d*l+v*c*f-a*m*f-h*c*p+a*d*p,_=g*d*l-u*m*l-g*c*f+o*m*f+u*c*p-o*d*p,x=u*v*l-g*h*l+g*a*f-o*v*f-u*a*p+o*h*p,C=g*h*c-u*v*c-g*a*d+o*v*d+u*a*m-o*h*m,T=e*y+n*_+r*x+s*C;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/T;return t[0]=y*P,t[1]=(v*d*s-h*m*s-v*r*f+n*m*f+h*r*p-n*d*p)*P,t[2]=(a*m*s-v*c*s+v*r*l-n*m*l-a*r*p+n*c*p)*P,t[3]=(h*c*s-a*d*s-h*r*l+n*d*l+a*r*f-n*c*f)*P,t[4]=_*P,t[5]=(u*m*s-g*d*s+g*r*f-e*m*f-u*r*p+e*d*p)*P,t[6]=(g*c*s-o*m*s-g*r*l+e*m*l+o*r*p-e*c*p)*P,t[7]=(o*d*s-u*c*s+u*r*l-e*d*l-o*r*f+e*c*f)*P,t[8]=x*P,t[9]=(g*h*s-u*v*s-g*n*f+e*v*f+u*n*p-e*h*p)*P,t[10]=(o*v*s-g*a*s+g*n*l-e*v*l-o*n*p+e*a*p)*P,t[11]=(u*a*s-o*h*s-u*n*l+e*h*l+o*n*f-e*a*f)*P,t[12]=C*P,t[13]=(u*v*r-g*h*r+g*n*d-e*v*d-u*n*m+e*h*m)*P,t[14]=(g*a*r-o*v*r-g*n*c+e*v*c+o*n*m-e*a*m)*P,t[15]=(o*h*r-u*a*r+u*n*c-e*h*c-o*n*d+e*a*d)*P,this}scale(t){const e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),r=Math.sin(e),s=1-n,o=t.x,a=t.y,c=t.z,l=s*o,u=s*a;return this.set(l*o+n,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+n,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,o){return this.set(1,n,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){const r=this.elements,s=e._x,o=e._y,a=e._z,c=e._w,l=s+s,u=o+o,h=a+a,d=s*l,f=s*u,g=s*h,v=o*u,m=o*h,p=a*h,y=c*l,_=c*u,x=c*h,C=n.x,T=n.y,P=n.z;return r[0]=(1-(v+p))*C,r[1]=(f+x)*C,r[2]=(g-_)*C,r[3]=0,r[4]=(f-x)*T,r[5]=(1-(d+p))*T,r[6]=(m+y)*T,r[7]=0,r[8]=(g+_)*P,r[9]=(m-y)*P,r[10]=(1-(d+v))*P,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){const r=this.elements;let s=ur.set(r[0],r[1],r[2]).length();const o=ur.set(r[4],r[5],r[6]).length(),a=ur.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],wn.copy(this);const l=1/s,u=1/o,h=1/a;return wn.elements[0]*=l,wn.elements[1]*=l,wn.elements[2]*=l,wn.elements[4]*=u,wn.elements[5]*=u,wn.elements[6]*=u,wn.elements[8]*=h,wn.elements[9]*=h,wn.elements[10]*=h,e.setFromRotationMatrix(wn),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,r,s,o,a=In,c=!1){const l=this.elements,u=2*s/(e-t),h=2*s/(n-r),d=(e+t)/(e-t),f=(n+r)/(n-r);let g,v;if(c)g=s/(o-s),v=o*s/(o-s);else if(a===In)g=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===ks)g=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,r,s,o,a=In,c=!1){const l=this.elements,u=2/(e-t),h=2/(n-r),d=-(e+t)/(e-t),f=-(n+r)/(n-r);let g,v;if(c)g=1/(o-s),v=o/(o-s);else if(a===In)g=-2/(o-s),v=-(o+s)/(o-s);else if(a===ks)g=-1/(o-s),v=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ur=new I,wn=new te,Fd=new I(0,0,0),Od=new I(1,1,1),ui=new I,Zs=new I,on=new I,Cl=new te,Pl=new rr;class an{constructor(t=0,e=0,n=0,r=an.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const r=t.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],h=r[2],d=r[6],f=r[10];switch(e){case"XYZ":this._y=Math.asin(Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Kt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Kt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Cl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Cl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Pl.setFromEuler(this),this.setFromQuaternion(Pl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}an.DEFAULT_ORDER="XYZ";class Ll{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Bd=0;const Dl=new I,hr=new rr,Yn=new te,js=new I,Zr=new I,zd=new I,Hd=new rr,Il=new I(1,0,0),Ul=new I(0,1,0),Nl=new I(0,0,1),Fl={type:"added"},kd={type:"removed"},fr={type:"childadded",child:null},Qa={type:"childremoved",child:null};class Le extends nr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=Ti(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Le.DEFAULT_UP.clone();const t=new I,e=new an,n=new rr,r=new I(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new te},normalMatrix:{value:new $t}}),this.matrix=new te,this.matrixWorld=new te,this.matrixAutoUpdate=Le.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ll,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return hr.setFromAxisAngle(t,e),this.quaternion.multiply(hr),this}rotateOnWorldAxis(t,e){return hr.setFromAxisAngle(t,e),this.quaternion.premultiply(hr),this}rotateX(t){return this.rotateOnAxis(Il,t)}rotateY(t){return this.rotateOnAxis(Ul,t)}rotateZ(t){return this.rotateOnAxis(Nl,t)}translateOnAxis(t,e){return Dl.copy(t).applyQuaternion(this.quaternion),this.position.add(Dl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Il,t)}translateY(t){return this.translateOnAxis(Ul,t)}translateZ(t){return this.translateOnAxis(Nl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Yn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?js.copy(t):js.set(t,e,n);const r=this.parent;this.updateWorldMatrix(!0,!1),Zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yn.lookAt(Zr,js,this.up):Yn.lookAt(js,Zr,this.up),this.quaternion.setFromRotationMatrix(Yn),r&&(Yn.extractRotation(r.matrixWorld),hr.setFromRotationMatrix(Yn),this.quaternion.premultiply(hr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Fl),fr.child=t,this.dispatchEvent(fr),fr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(kd),Qa.child=t,this.dispatchEvent(Qa),Qa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Yn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Yn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Yn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Fl),fr.child=t,this.dispatchEvent(fr),fr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,t,zd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,Hd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];s(t.shapes,h)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];r.animations.push(s(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),h=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const r=t.children[n];this.add(r.clone())}return this}}Le.DEFAULT_UP=new I(0,1,0),Le.DEFAULT_MATRIX_AUTO_UPDATE=!0,Le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Tn=new I,$n=new I,tc=new I,Zn=new I,dr=new I,pr=new I,Ol=new I,ec=new I,nc=new I,ic=new I,rc=new he,sc=new he,oc=new he;class An{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),Tn.subVectors(t,e),r.cross(Tn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){Tn.subVectors(r,e),$n.subVectors(n,e),tc.subVectors(t,e);const o=Tn.dot(Tn),a=Tn.dot($n),c=Tn.dot(tc),l=$n.dot($n),u=$n.dot(tc),h=o*l-a*a;if(h===0)return s.set(0,0,0),null;const d=1/h,f=(l*c-a*u)*d,g=(o*u-a*c)*d;return s.set(1-f-g,g,f)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,Zn)===null?!1:Zn.x>=0&&Zn.y>=0&&Zn.x+Zn.y<=1}static getInterpolation(t,e,n,r,s,o,a,c){return this.getBarycoord(t,e,n,r,Zn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Zn.x),c.addScaledVector(o,Zn.y),c.addScaledVector(a,Zn.z),c)}static getInterpolatedAttribute(t,e,n,r,s,o){return rc.setScalar(0),sc.setScalar(0),oc.setScalar(0),rc.fromBufferAttribute(t,e),sc.fromBufferAttribute(t,n),oc.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(rc,s.x),o.addScaledVector(sc,s.y),o.addScaledVector(oc,s.z),o}static isFrontFacing(t,e,n,r){return Tn.subVectors(n,e),$n.subVectors(t,e),Tn.cross($n).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Tn.subVectors(this.c,this.b),$n.subVectors(this.a,this.b),Tn.cross($n).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return An.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return An.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return An.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return An.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return An.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,r=this.b,s=this.c;let o,a;dr.subVectors(r,n),pr.subVectors(s,n),ec.subVectors(t,n);const c=dr.dot(ec),l=pr.dot(ec);if(c<=0&&l<=0)return e.copy(n);nc.subVectors(t,r);const u=dr.dot(nc),h=pr.dot(nc);if(u>=0&&h<=u)return e.copy(r);const d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(dr,o);ic.subVectors(t,s);const f=dr.dot(ic),g=pr.dot(ic);if(g>=0&&f<=g)return e.copy(s);const v=f*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(pr,a);const m=u*g-f*h;if(m<=0&&h-u>=0&&f-g>=0)return Ol.subVectors(s,r),a=(h-u)/(h-u+(f-g)),e.copy(r).addScaledVector(Ol,a);const p=1/(m+v+d);return o=v*p,a=d*p,e.copy(n).addScaledVector(dr,o).addScaledVector(pr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Bl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hi={h:0,s:0,l:0},Js={h:0,s:0,l:0};function ac(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Vt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,ee.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=ee.workingColorSpace){if(t=Va(t,1),e=Kt(e,0,1),n=Kt(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=ac(o,s,t+1/3),this.g=ac(o,s,t),this.b=ac(o,s,t-1/3)}return ee.colorSpaceToWorking(this,r),this}setStyle(t,e=sn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=sn){const n=Bl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Wn(t.r),this.g=Wn(t.g),this.b=Wn(t.b),this}copyLinearToSRGB(t){return this.r=sr(t.r),this.g=sr(t.g),this.b=sr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=sn){return ee.workingToColorSpace(Ve.copy(this),t),Math.round(Kt(Ve.r*255,0,255))*65536+Math.round(Kt(Ve.g*255,0,255))*256+Math.round(Kt(Ve.b*255,0,255))}getHexString(t=sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.workingToColorSpace(Ve.copy(this),e);const n=Ve.r,r=Ve.g,s=Ve.b,o=Math.max(n,r,s),a=Math.min(n,r,s);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-n)/h+2;break;case s:c=(n-r)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=ee.workingColorSpace){return ee.workingToColorSpace(Ve.copy(this),e),t.r=Ve.r,t.g=Ve.g,t.b=Ve.b,t}getStyle(t=sn){ee.workingToColorSpace(Ve.copy(this),t);const e=Ve.r,n=Ve.g,r=Ve.b;return t!==sn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(hi),this.setHSL(hi.h+t,hi.s+e,hi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(hi),t.getHSL(Js);const n=Xr(hi.h,Js.h,e),r=Xr(hi.s,Js.s,e),s=Xr(hi.l,Js.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ve=new Vt;Vt.NAMES=Bl;let Vd=0;class jn extends nr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=Ti(),this.name="",this.type="Material",this.blending=Zi,this.side=ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zo,this.blendDst=jo,this.blendEquation=Ei,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=ji,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=er,this.stencilZFail=er,this.stencilZPass=er,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Zi&&(n.blending=this.blending),this.side!==ni&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Zo&&(n.blendSrc=this.blendSrc),this.blendDst!==jo&&(n.blendDst=this.blendDst),this.blendEquation!==Ei&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ji&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==vl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==er&&(n.stencilFail=this.stencilFail),this.stencilZFail!==er&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==er&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const o=[];for(const a in s){const c=s[a];delete c.metadata,o.push(c)}return o}if(e){const s=r(t.textures),o=r(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class jr extends jn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=Ds,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ae=new I,Ks=new ut;let Gd=0;class Re{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=xl,this.updateRanges=[],this.gpuType=Dn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ks.fromBufferAttribute(this,e),Ks.applyMatrix3(t),this.setXY(e,Ks.x,Ks.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix3(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix4(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyNormalMatrix(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.transformDirection(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ir(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=qe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ir(e,this.array)),e}setX(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ir(e,this.array)),e}setY(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ir(e,this.array)),e}setZ(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ir(e,this.array)),e}setW(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),n=qe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),n=qe(n,this.array),r=qe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),n=qe(n,this.array),r=qe(r,this.array),s=qe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==xl&&(t.usage=this.usage),t}}class Wd extends Re{constructor(t,e,n){super(new Int8Array(t),e,n)}}class Xd extends Re{constructor(t,e,n){super(new Uint8Array(t),e,n)}}class zl extends Re{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Hl extends Re{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class kt extends Re{constructor(t,e,n){super(new Float32Array(t),e,n)}}let qd=0;const xn=new te,cc=new Le,mr=new I,cn=new Ai,Jr=new Ai,Ne=new I;class ae extends nr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=Ti(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(El(t)?Hl:zl)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new $t().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return xn.makeRotationFromQuaternion(t),this.applyMatrix4(xn),this}rotateX(t){return xn.makeRotationX(t),this.applyMatrix4(xn),this}rotateY(t){return xn.makeRotationY(t),this.applyMatrix4(xn),this}rotateZ(t){return xn.makeRotationZ(t),this.applyMatrix4(xn),this}translate(t,e,n){return xn.makeTranslation(t,e,n),this.applyMatrix4(xn),this}scale(t,e,n){return xn.makeScale(t,e,n),this.applyMatrix4(xn),this}lookAt(t){return cc.lookAt(t),cc.updateMatrix(),this.applyMatrix4(cc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mr).negate(),this.translate(mr.x,mr.y,mr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let r=0,s=t.length;r<s;r++){const o=t[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new kt(n,3))}else{const n=Math.min(t.length,e.count);for(let r=0;r<n;r++){const s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ai);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){const s=e[n];cn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ne.addVectors(this.boundingBox.min,cn.min),this.boundingBox.expandByPoint(Ne),Ne.addVectors(this.boundingBox.max,cn.max),this.boundingBox.expandByPoint(Ne)):(this.boundingBox.expandByPoint(cn.min),this.boundingBox.expandByPoint(cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const n=this.boundingSphere.center;if(cn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];Jr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ne.addVectors(cn.min,Jr.min),cn.expandByPoint(Ne),Ne.addVectors(cn.max,Jr.max),cn.expandByPoint(Ne)):(cn.expandByPoint(Jr.min),cn.expandByPoint(Jr.max))}cn.getCenter(n);let r=0;for(let s=0,o=t.count;s<o;s++)Ne.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(Ne));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Ne.fromBufferAttribute(a,l),c&&(mr.fromBufferAttribute(t,l),Ne.add(mr)),r=Math.max(r,n.distanceToSquared(Ne))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Re(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let w=0;w<n.count;w++)a[w]=new I,c[w]=new I;const l=new I,u=new I,h=new I,d=new ut,f=new ut,g=new ut,v=new I,m=new I;function p(w,E,M){l.fromBufferAttribute(n,w),u.fromBufferAttribute(n,E),h.fromBufferAttribute(n,M),d.fromBufferAttribute(s,w),f.fromBufferAttribute(s,E),g.fromBufferAttribute(s,M),u.sub(l),h.sub(l),f.sub(d),g.sub(d);const R=1/(f.x*g.y-g.x*f.y);isFinite(R)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(R),m.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(R),a[w].add(v),a[E].add(v),a[M].add(v),c[w].add(m),c[E].add(m),c[M].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let w=0,E=y.length;w<E;++w){const M=y[w],R=M.start,D=M.count;for(let B=R,F=R+D;B<F;B+=3)p(t.getX(B+0),t.getX(B+1),t.getX(B+2))}const _=new I,x=new I,C=new I,T=new I;function P(w){C.fromBufferAttribute(r,w),T.copy(C);const E=a[w];_.copy(E),_.sub(C.multiplyScalar(C.dot(E))).normalize(),x.crossVectors(T,E);const R=x.dot(c[w])<0?-1:1;o.setXYZW(w,_.x,_.y,_.z,R)}for(let w=0,E=y.length;w<E;++w){const M=y[w],R=M.start,D=M.count;for(let B=R,F=R+D;B<F;B+=3)P(t.getX(B+0)),P(t.getX(B+1)),P(t.getX(B+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Re(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const r=new I,s=new I,o=new I,a=new I,c=new I,l=new I,u=new I,h=new I;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);r.fromBufferAttribute(e,g),s.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)r.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ne.fromBufferAttribute(t,e),Ne.normalize(),t.setXYZ(e,Ne.x,Ne.y,Ne.z)}toNonIndexed(){function t(a,c){const l=a.array,u=a.itemSize,h=a.normalized,d=new l.constructor(c.length*u);let f=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?f=c[v]*a.data.stride+a.offset:f=c[v]*u;for(let p=0;p<u;p++)d[g++]=l[f++]}return new Re(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ae,n=this.index.array,r=this.attributes;for(const a in r){const c=r[a],l=t(c,n);e.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let u=0,h=l.length;u<h;u++){const d=l[u],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){const f=l[h];u.push(f.toJSON(t.data))}u.length>0&&(r[c]=u,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const r=t.attributes;for(const l in r){const u=r[l];this.setAttribute(l,u.clone(e))}const s=t.morphAttributes;for(const l in s){const u=[],h=s[l];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,u=o.length;l<u;l++){const h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const kl=new te,Li=new $s,Qs=new Pi,Vl=new I,to=new I,eo=new I,no=new I,lc=new I,io=new I,Gl=new I,ro=new I;class Ee extends Le{constructor(t=new ae,e=new jr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(r,t);const a=this.morphTargetInfluences;if(s&&a){io.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const u=a[c],h=s[c];u!==0&&(lc.fromBufferAttribute(h,t),o?io.addScaledVector(lc,u):io.addScaledVector(lc.sub(e),u))}e.add(io)}return e}raycast(t,e){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Qs.copy(n.boundingSphere),Qs.applyMatrix4(s),Li.copy(t.ray).recast(t.near),!(Qs.containsPoint(Li.origin)===!1&&(Li.intersectSphere(Qs,Vl)===null||Li.origin.distanceToSquared(Vl)>(t.far-t.near)**2))&&(kl.copy(s).invert(),Li.copy(t.ray).applyMatrix4(kl),!(n.boundingBox!==null&&Li.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Li)))}_computeIntersections(t,e,n){let r;const s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),_=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let x=y,C=_;x<C;x+=3){const T=a.getX(x),P=a.getX(x+1),w=a.getX(x+2);r=so(this,p,t,n,l,u,h,T,P,w),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const y=a.getX(m),_=a.getX(m+1),x=a.getX(m+2);r=so(this,o,t,n,l,u,h,y,_,x),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),_=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let x=y,C=_;x<C;x+=3){const T=x,P=x+1,w=x+2;r=so(this,p,t,n,l,u,h,T,P,w),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const g=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const y=m,_=m+1,x=m+2;r=so(this,o,t,n,l,u,h,y,_,x),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}}function Yd(i,t,e,n,r,s,o,a){let c;if(t.side===ze?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,t.side===ni,a),c===null)return null;ro.copy(a),ro.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(ro);return l<e.near||l>e.far?null:{distance:l,point:ro.clone(),object:i}}function so(i,t,e,n,r,s,o,a,c,l){i.getVertexPosition(a,to),i.getVertexPosition(c,eo),i.getVertexPosition(l,no);const u=Yd(i,t,e,n,to,eo,no,Gl);if(u){const h=new I;An.getBarycoord(Gl,to,eo,no,h),r&&(u.uv=An.getInterpolatedAttribute(r,a,c,l,h,new ut)),s&&(u.uv1=An.getInterpolatedAttribute(s,a,c,l,h,new ut)),o&&(u.normal=An.getInterpolatedAttribute(o,a,c,l,h,new I),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new I,materialIndex:0};An.getNormal(to,eo,no,d.normal),u.face=d,u.barycoord=h}return u}class Mn extends ae{constructor(t=1,e=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const c=[],l=[],u=[],h=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,s,0),g("z","y","x",1,-1,n,e,-t,o,s,1),g("x","z","y",1,1,t,n,e,r,o,2),g("x","z","y",1,-1,t,n,-e,r,o,3),g("x","y","z",1,-1,t,e,n,r,s,4),g("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new kt(l,3)),this.setAttribute("normal",new kt(u,3)),this.setAttribute("uv",new kt(h,2));function g(v,m,p,y,_,x,C,T,P,w,E){const M=x/P,R=C/w,D=x/2,B=C/2,F=T/2,k=P+1,z=w+1;let et=0,G=0;const K=new I;for(let nt=0;nt<z;nt++){const lt=nt*R-B;for(let _t=0;_t<k;_t++){const Pt=_t*M-D;K[v]=Pt*y,K[m]=lt*_,K[p]=F,l.push(K.x,K.y,K.z),K[v]=0,K[m]=0,K[p]=T>0?1:-1,u.push(K.x,K.y,K.z),h.push(_t/P),h.push(1-nt/w),et+=1}}for(let nt=0;nt<w;nt++)for(let lt=0;lt<P;lt++){const _t=d+lt+k*nt,Pt=d+lt+k*(nt+1),Ot=d+(lt+1)+k*(nt+1),Rt=d+(lt+1)+k*nt;c.push(_t,Pt,Rt),c.push(Pt,Ot,Rt),G+=6}a.addGroup(f,G,E),f+=G,d+=et}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function gr(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function $e(i){const t={};for(let e=0;e<i.length;e++){const n=gr(i[e]);for(const r in n)t[r]=n[r]}return t}function $d(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Wl(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}const Zd={clone:gr,merge:$e};var jd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ze extends jn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jd,this.fragmentShader=Jd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=gr(t.uniforms),this.uniformsGroups=$d(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Xl extends Le{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new te,this.projectionMatrix=new te,this.projectionMatrixInverse=new te,this.coordinateSystem=In,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const fi=new I,ql=new ut,Yl=new ut;class tn extends Xl{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Wr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Gr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Wr*2*Math.atan(Math.tan(Gr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(fi.x,fi.y).multiplyScalar(-t/fi.z),fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fi.x,fi.y).multiplyScalar(-t/fi.z)}getViewSize(t,e){return this.getViewBounds(t,ql,Yl),e.subVectors(Yl,ql)}setViewOffset(t,e,n,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Gr*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,e-=o.offsetY*n/l,r*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const vr=-90,_r=1;class Kd extends Le{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new tn(vr,_r,t,e);r.layers=this.layers,this.add(r);const s=new tn(vr,_r,t,e);s.layers=this.layers,this.add(s);const o=new tn(vr,_r,t,e);o.layers=this.layers,this.add(o);const a=new tn(vr,_r,t,e);a.layers=this.layers,this.add(a);const c=new tn(vr,_r,t,e);c.layers=this.layers,this.add(c);const l=new tn(vr,_r,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,r,s,o,a,c]=e;for(const l of e)this.remove(l);if(t===In)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ks)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,c,l,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,r),t.render(e,s),t.setRenderTarget(n,1,r),t.render(e,o),t.setRenderTarget(n,2,r),t.render(e,a),t.setRenderTarget(n,3,r),t.render(e,c),t.setRenderTarget(n,4,r),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,r),t.render(e,u),t.setRenderTarget(h,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class $l extends Ye{constructor(t=[],e=Ji,n,r,s,o,a,c,l,u){super(t,e,n,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Qd extends oi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new $l(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Mn(5,5,5),s=new Ze({name:"CubemapFromEquirect",uniforms:gr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ze,blending:ii});s.uniforms.tEquirect.value=e;const o=new Ee(r,s),a=e.minFilter;return e.minFilter===Vn&&(e.minFilter=Xe),new Kd(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,r);t.setRenderTarget(s)}}class di extends Le{constructor(){super(),this.isGroup=!0,this.type="Group"}}const tp={type:"move"};class uc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new di,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new di,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new di,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(tp)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new di;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class oo{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Vt(t),this.density=e}clone(){return new oo(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Zl extends Le{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new an,this.environmentIntensity=1,this.environmentRotation=new an,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Kr extends Ye{constructor(t=null,e=1,n=1,r,s,o,a,c,l=rn,u=rn,h,d){super(null,o,a,c,l,u,r,s,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class jl extends Re{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const xr=new te,Jl=new te,ao=[],Kl=new Ai,ep=new te,Qr=new Ee,ts=new Pi;class hc extends Ee{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new jl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,ep)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ai),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,xr),Kl.copy(t.boundingBox).applyMatrix4(xr),this.boundingBox.union(Kl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,xr),ts.copy(t.boundingSphere).applyMatrix4(xr),this.boundingSphere.union(ts)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(t,e){const n=this.matrixWorld,r=this.count;if(Qr.geometry=this.geometry,Qr.material=this.material,Qr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ts.copy(this.boundingSphere),ts.applyMatrix4(n),t.ray.intersectsSphere(ts)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,xr),Jl.multiplyMatrices(n,xr),Qr.matrixWorld=Jl,Qr.raycast(t,ao);for(let o=0,a=ao.length;o<a;o++){const c=ao[o];c.instanceId=s,c.object=this,e.push(c)}ao.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new jl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Kr(new Float32Array(r*this.count),r,this.count,Vr,Dn));const s=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=r*t;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const fc=new I,np=new I,ip=new $t;class Di{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const r=fc.subVectors(n,e).cross(np.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(fc),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||ip.getNormalMatrix(t),r=this.coplanarPoint(fc).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ii=new Pi,rp=new ut(.5,.5),co=new I;class dc{constructor(t=new Di,e=new Di,n=new Di,r=new Di,s=new Di,o=new Di){this.planes=[t,e,n,r,s,o]}set(t,e,n,r,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=In,n=!1){const r=this.planes,s=t.elements,o=s[0],a=s[1],c=s[2],l=s[3],u=s[4],h=s[5],d=s[6],f=s[7],g=s[8],v=s[9],m=s[10],p=s[11],y=s[12],_=s[13],x=s[14],C=s[15];if(r[0].setComponents(l-o,f-u,p-g,C-y).normalize(),r[1].setComponents(l+o,f+u,p+g,C+y).normalize(),r[2].setComponents(l+a,f+h,p+v,C+_).normalize(),r[3].setComponents(l-a,f-h,p-v,C-_).normalize(),n)r[4].setComponents(c,d,m,x).normalize(),r[5].setComponents(l-c,f-d,p-m,C-x).normalize();else if(r[4].setComponents(l-c,f-d,p-m,C-x).normalize(),e===In)r[5].setComponents(l+c,f+d,p+m,C+x).normalize();else if(e===ks)r[5].setComponents(c,d,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ii.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ii.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ii)}intersectsSprite(t){Ii.center.set(0,0,0);const e=rp.distanceTo(t.center);return Ii.radius=.7071067811865476+e,Ii.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ii)}intersectsSphere(t){const e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const r=e[n];if(co.x=r.normal.x>0?t.max.x:t.min.x,co.y=r.normal.y>0?t.max.y:t.min.y,co.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(co)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ql extends jn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Vt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const lo=new I,uo=new I,tu=new te,es=new $s,ho=new Pi,pc=new I,eu=new I;class sp extends Le{constructor(t=new ae,e=new Ql){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let r=1,s=e.count;r<s;r++)lo.fromBufferAttribute(e,r-1),uo.fromBufferAttribute(e,r),n[r]=n[r-1],n[r]+=lo.distanceTo(uo);t.setAttribute("lineDistance",new kt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,r=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ho.copy(n.boundingSphere),ho.applyMatrix4(r),ho.radius+=s,t.ray.intersectsSphere(ho)===!1)return;tu.copy(r).invert(),es.copy(t.ray).applyMatrix4(tu);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){const f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let v=f,m=g-1;v<m;v+=l){const p=u.getX(v),y=u.getX(v+1),_=fo(this,t,es,c,p,y,v);_&&e.push(_)}if(this.isLineLoop){const v=u.getX(g-1),m=u.getX(f),p=fo(this,t,es,c,v,m,g-1);p&&e.push(p)}}else{const f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let v=f,m=g-1;v<m;v+=l){const p=fo(this,t,es,c,v,v+1,v);p&&e.push(p)}if(this.isLineLoop){const v=fo(this,t,es,c,g-1,f,g-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function fo(i,t,e,n,r,s,o){const a=i.geometry.attributes.position;if(lo.fromBufferAttribute(a,r),uo.fromBufferAttribute(a,s),e.distanceSqToSegment(lo,uo,pc,eu)>n)return;pc.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(pc);if(!(l<t.near||l>t.far))return{distance:l,point:eu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const nu=new I,iu=new I;class op extends sp{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let r=0,s=e.count;r<s;r+=2)nu.fromBufferAttribute(e,r),iu.fromBufferAttribute(e,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+nu.distanceTo(iu);t.setAttribute("lineDistance",new kt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class ap extends jn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const ru=new te,mc=new $s,po=new Pi,mo=new I;class cp extends Le{constructor(t=new ae,e=new ap){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),po.copy(n.boundingSphere),po.applyMatrix4(r),po.radius+=s,t.ray.intersectsSphere(po)===!1)return;ru.copy(r).invert(),mc.copy(t.ray).applyMatrix4(ru);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){const d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=d,v=f;g<v;g++){const m=l.getX(g);mo.fromBufferAttribute(h,m),su(mo,m,c,r,t,e,this)}}else{const d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let g=d,v=f;g<v;g++)mo.fromBufferAttribute(h,g),su(mo,g,c,r,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function su(i,t,e,n,r,s,o){const a=mc.distanceSqToPoint(i);if(a<e){const c=new I;mc.closestPointToPoint(i,c),c.applyMatrix4(n);const l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class ou extends Ye{constructor(t,e,n=wi,r,s,o,a=rn,c=rn,l,u=Hr,h=1){if(u!==Hr&&u!==kr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:h};super(d,r,s,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Xa(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class au extends Ye{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class ns extends ae{constructor(t=1,e=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:r},e=Math.max(3,e);const s=[],o=[],a=[],c=[],l=new I,u=new ut;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){const f=n+h/e*r;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[d]/t+1)/2,u.y=(o[d+1]/t+1)/2,c.push(u.x,u.y)}for(let h=1;h<=e;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new kt(o,3)),this.setAttribute("normal",new kt(a,3)),this.setAttribute("uv",new kt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ns(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class pi extends ae{constructor(t=1,e=1,n=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};const l=this;r=Math.floor(r),s=Math.floor(s);const u=[],h=[],d=[],f=[];let g=0;const v=[],m=n/2;let p=0;y(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new kt(h,3)),this.setAttribute("normal",new kt(d,3)),this.setAttribute("uv",new kt(f,2));function y(){const x=new I,C=new I;let T=0;const P=(e-t)/n;for(let w=0;w<=s;w++){const E=[],M=w/s,R=M*(e-t)+t;for(let D=0;D<=r;D++){const B=D/r,F=B*c+a,k=Math.sin(F),z=Math.cos(F);C.x=R*k,C.y=-M*n+m,C.z=R*z,h.push(C.x,C.y,C.z),x.set(k,P,z).normalize(),d.push(x.x,x.y,x.z),f.push(B,1-M),E.push(g++)}v.push(E)}for(let w=0;w<r;w++)for(let E=0;E<s;E++){const M=v[E][w],R=v[E+1][w],D=v[E+1][w+1],B=v[E][w+1];(t>0||E!==0)&&(u.push(M,R,B),T+=3),(e>0||E!==s-1)&&(u.push(R,D,B),T+=3)}l.addGroup(p,T,0),p+=T}function _(x){const C=g,T=new ut,P=new I;let w=0;const E=x===!0?t:e,M=x===!0?1:-1;for(let D=1;D<=r;D++)h.push(0,m*M,0),d.push(0,M,0),f.push(.5,.5),g++;const R=g;for(let D=0;D<=r;D++){const F=D/r*c+a,k=Math.cos(F),z=Math.sin(F);P.x=E*z,P.y=m*M,P.z=E*k,h.push(P.x,P.y,P.z),d.push(0,M,0),T.x=k*.5+.5,T.y=z*.5*M+.5,f.push(T.x,T.y),g++}for(let D=0;D<r;D++){const B=C+D,F=R+D;x===!0?u.push(F,F+1,B):u.push(F+1,F,B),w+=3}l.addGroup(p,w,x===!0?1:2),p+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pi(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class go extends ae{constructor(t=[],e=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:r};const s=[],o=[];a(r),l(n),u(),this.setAttribute("position",new kt(s,3)),this.setAttribute("normal",new kt(s.slice(),3)),this.setAttribute("uv",new kt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const _=new I,x=new I,C=new I;for(let T=0;T<e.length;T+=3)f(e[T+0],_),f(e[T+1],x),f(e[T+2],C),c(_,x,C,y)}function c(y,_,x,C){const T=C+1,P=[];for(let w=0;w<=T;w++){P[w]=[];const E=y.clone().lerp(x,w/T),M=_.clone().lerp(x,w/T),R=T-w;for(let D=0;D<=R;D++)D===0&&w===T?P[w][D]=E:P[w][D]=E.clone().lerp(M,D/R)}for(let w=0;w<T;w++)for(let E=0;E<2*(T-w)-1;E++){const M=Math.floor(E/2);E%2===0?(d(P[w][M+1]),d(P[w+1][M]),d(P[w][M])):(d(P[w][M+1]),d(P[w+1][M+1]),d(P[w+1][M]))}}function l(y){const _=new I;for(let x=0;x<s.length;x+=3)_.x=s[x+0],_.y=s[x+1],_.z=s[x+2],_.normalize().multiplyScalar(y),s[x+0]=_.x,s[x+1]=_.y,s[x+2]=_.z}function u(){const y=new I;for(let _=0;_<s.length;_+=3){y.x=s[_+0],y.y=s[_+1],y.z=s[_+2];const x=m(y)/2/Math.PI+.5,C=p(y)/Math.PI+.5;o.push(x,1-C)}g(),h()}function h(){for(let y=0;y<o.length;y+=6){const _=o[y+0],x=o[y+2],C=o[y+4],T=Math.max(_,x,C),P=Math.min(_,x,C);T>.9&&P<.1&&(_<.2&&(o[y+0]+=1),x<.2&&(o[y+2]+=1),C<.2&&(o[y+4]+=1))}}function d(y){s.push(y.x,y.y,y.z)}function f(y,_){const x=y*3;_.x=t[x+0],_.y=t[x+1],_.z=t[x+2]}function g(){const y=new I,_=new I,x=new I,C=new I,T=new ut,P=new ut,w=new ut;for(let E=0,M=0;E<s.length;E+=9,M+=6){y.set(s[E+0],s[E+1],s[E+2]),_.set(s[E+3],s[E+4],s[E+5]),x.set(s[E+6],s[E+7],s[E+8]),T.set(o[M+0],o[M+1]),P.set(o[M+2],o[M+3]),w.set(o[M+4],o[M+5]),C.copy(y).add(_).add(x).divideScalar(3);const R=m(C);v(T,M+0,y,R),v(P,M+2,_,R),v(w,M+4,x,R)}}function v(y,_,x,C){C<0&&y.x===1&&(o[_]=y.x-1),x.x===0&&x.z===0&&(o[_]=C/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new go(t.vertices,t.indices,t.radius,t.details)}}class gc extends go{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,r=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new gc(t.radius,t.detail)}}class Un{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,r=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(r),e.push(s),r=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let r=0;const s=n.length;let o;e?o=e:o=t*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=n[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===o)return r/(s-1);const u=n[r],d=n[r+1]-u,f=(o-u)/d;return(r+f)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),c=e||(o.isVector2?new ut:new I);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new I,r=[],s=[],o=[],a=new I,c=new te;for(let f=0;f<=t;f++){const g=f/t;r[f]=this.getTangentAt(g,new I)}s[0]=new I,o[0]=new I;let l=Number.MAX_VALUE;const u=Math.abs(r[0].x),h=Math.abs(r[0].y),d=Math.abs(r[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(r[f-1],r[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Kt(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(r[f],s[f])}if(e===!0){let f=Math.acos(Kt(s[0].dot(s[t]),-1,1));f/=t,r[0].dot(a.crossVectors(s[0],s[t]))>0&&(f=-f);for(let g=1;g<=t;g++)s[g].applyMatrix4(c.makeRotationAxis(r[g],f*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class vc extends Un{constructor(t=0,e=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new ut){const n=e,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+t*s;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*u-f*h+this.aX,l=d*h+f*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class lp extends vc{constructor(t,e,n,r,s,o){super(t,e,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function _c(){let i=0,t=0,e=0,n=0;function r(s,o,a,c){i=s,t=a,e=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,u,h){let d=(o-s)/l-(a-s)/(l+u)+(a-o)/u,f=(a-o)/u-(c-o)/(u+h)+(c-a)/h;d*=u,f*=u,r(o,a,d,f)},calc:function(s){const o=s*s,a=o*s;return i+t*s+e*o+n*a}}}const vo=new I,xc=new _c,Mc=new _c,yc=new _c;class cu extends Un{constructor(t=[],e=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=r}getPoint(t,e=new I){const n=e,r=this.points,s=r.length,o=(s-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,u;this.closed||a>0?l=r[(a-1)%s]:(vo.subVectors(r[0],r[1]).add(r[0]),l=vo);const h=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(vo.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=vo),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(h),f),v=Math.pow(h.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),xc.initNonuniformCatmullRom(l.x,h.x,d.x,u.x,g,v,m),Mc.initNonuniformCatmullRom(l.y,h.y,d.y,u.y,g,v,m),yc.initNonuniformCatmullRom(l.z,h.z,d.z,u.z,g,v,m)}else this.curveType==="catmullrom"&&(xc.initCatmullRom(l.x,h.x,d.x,u.x,this.tension),Mc.initCatmullRom(l.y,h.y,d.y,u.y,this.tension),yc.initCatmullRom(l.z,h.z,d.z,u.z,this.tension));return n.set(xc.calc(c),Mc.calc(c),yc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(new I().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function lu(i,t,e,n,r){const s=(n-t)*.5,o=(r-e)*.5,a=i*i,c=i*a;return(2*e-2*n+s+o)*c+(-3*e+3*n-2*s-o)*a+s*i+e}function up(i,t){const e=1-i;return e*e*t}function hp(i,t){return 2*(1-i)*i*t}function fp(i,t){return i*i*t}function is(i,t,e,n){return up(i,t)+hp(i,e)+fp(i,n)}function dp(i,t){const e=1-i;return e*e*e*t}function pp(i,t){const e=1-i;return 3*e*e*i*t}function mp(i,t){return 3*(1-i)*i*i*t}function gp(i,t){return i*i*i*t}function rs(i,t,e,n,r){return dp(i,t)+pp(i,e)+mp(i,n)+gp(i,r)}class uu extends Un{constructor(t=new ut,e=new ut,n=new ut,r=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new ut){const n=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(rs(t,r.x,s.x,o.x,a.x),rs(t,r.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class vp extends Un{constructor(t=new I,e=new I,n=new I,r=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new I){const n=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(rs(t,r.x,s.x,o.x,a.x),rs(t,r.y,s.y,o.y,a.y),rs(t,r.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class hu extends Un{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class _p extends Un{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class fu extends Un{constructor(t=new ut,e=new ut,n=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ut){const n=e,r=this.v0,s=this.v1,o=this.v2;return n.set(is(t,r.x,s.x,o.x),is(t,r.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class du extends Un{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){const n=e,r=this.v0,s=this.v1,o=this.v2;return n.set(is(t,r.x,s.x,o.x),is(t,r.y,s.y,o.y),is(t,r.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class pu extends Un{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){const n=e,r=this.points,s=(r.length-1)*t,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],u=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return n.set(lu(a,c.x,l.x,u.x,h.x),lu(a,c.y,l.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(new ut().fromArray(r))}return this}}var _o=Object.freeze({__proto__:null,ArcCurve:lp,CatmullRomCurve3:cu,CubicBezierCurve:uu,CubicBezierCurve3:vp,EllipseCurve:vc,LineCurve:hu,LineCurve3:_p,QuadraticBezierCurve:fu,QuadraticBezierCurve3:du,SplineCurve:pu});class xp extends Un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new _o[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=n){const o=r[s]-n,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,r=this.curves.length;n<r;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const r=t.curves[e];this.curves.push(new _o[r.type]().fromJSON(r))}return this}}class mu extends xp{constructor(t){super(),this.type="Path",this.currentPoint=new ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new hu(this.currentPoint.clone(),new ut(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,r){const s=new fu(this.currentPoint.clone(),new ut(t,e),new ut(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(t,e,n,r,s,o){const a=new uu(this.currentPoint.clone(),new ut(t,e),new ut(n,r),new ut(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new pu(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,r,s,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,r,s,o),this}absarc(t,e,n,r,s,o){return this.absellipse(t,e,n,n,r,s,o),this}ellipse(t,e,n,r,s,o,a,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,n,r,s,o,a,c),this}absellipse(t,e,n,r,s,o,a,c){const l=new vc(t,e,n,r,s,o,a,c);if(this.curves.length>0){const h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ss extends mu{constructor(t){super(t),this.uuid=Ti(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,r=this.holes.length;n<r;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const r=t.holes[e];this.holes.push(new mu().fromJSON(r))}return this}}function Mp(i,t,e=2){const n=t&&t.length,r=n?t[0]*e:i.length;let s=gu(i,0,r,e,!0);const o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(n&&(s=wp(i,t,s,e)),i.length>80*e){a=1/0,c=1/0;let u=-1/0,h=-1/0;for(let d=e;d<r;d+=e){const f=i[d],g=i[d+1];f<a&&(a=f),g<c&&(c=g),f>u&&(u=f),g>h&&(h=g)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return os(s,o,e,a,c,l,0),o}function gu(i,t,e,n,r){let s;if(r===Fp(i,t,e,n)>0)for(let o=t;o<e;o+=n)s=Mu(o/n|0,i[o],i[o+1],s);else for(let o=e-n;o>=t;o-=n)s=Mu(o/n|0,i[o],i[o+1],s);return s&&Mr(s,s.next)&&(ls(s),s=s.next),s}function Ui(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Mr(e,e.next)||ve(e.prev,e,e.next)===0)){if(ls(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function os(i,t,e,n,r,s,o){if(!i)return;!o&&s&&Pp(i,n,r,s);let a=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(s?Sp(i,n,r,s):yp(i)){t.push(c.i,i.i,l.i),ls(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Ep(Ui(i),t),os(i,t,e,n,r,s,2)):o===2&&bp(i,t,e,n,r,s):os(Ui(i),t,e,n,r,s,1);break}}}function yp(i){const t=i.prev,e=i,n=i.next;if(ve(t,e,n)>=0)return!1;const r=t.x,s=e.x,o=n.x,a=t.y,c=e.y,l=n.y,u=Math.min(r,s,o),h=Math.min(a,c,l),d=Math.max(r,s,o),f=Math.max(a,c,l);let g=n.next;for(;g!==t;){if(g.x>=u&&g.x<=d&&g.y>=h&&g.y<=f&&as(r,a,s,c,o,l,g.x,g.y)&&ve(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Sp(i,t,e,n){const r=i.prev,s=i,o=i.next;if(ve(r,s,o)>=0)return!1;const a=r.x,c=s.x,l=o.x,u=r.y,h=s.y,d=o.y,f=Math.min(a,c,l),g=Math.min(u,h,d),v=Math.max(a,c,l),m=Math.max(u,h,d),p=Sc(f,g,t,e,n),y=Sc(v,m,t,e,n);let _=i.prevZ,x=i.nextZ;for(;_&&_.z>=p&&x&&x.z<=y;){if(_.x>=f&&_.x<=v&&_.y>=g&&_.y<=m&&_!==r&&_!==o&&as(a,u,c,h,l,d,_.x,_.y)&&ve(_.prev,_,_.next)>=0||(_=_.prevZ,x.x>=f&&x.x<=v&&x.y>=g&&x.y<=m&&x!==r&&x!==o&&as(a,u,c,h,l,d,x.x,x.y)&&ve(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;_&&_.z>=p;){if(_.x>=f&&_.x<=v&&_.y>=g&&_.y<=m&&_!==r&&_!==o&&as(a,u,c,h,l,d,_.x,_.y)&&ve(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;x&&x.z<=y;){if(x.x>=f&&x.x<=v&&x.y>=g&&x.y<=m&&x!==r&&x!==o&&as(a,u,c,h,l,d,x.x,x.y)&&ve(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Ep(i,t){let e=i;do{const n=e.prev,r=e.next.next;!Mr(n,r)&&_u(n,e,e.next,r)&&cs(n,r)&&cs(r,n)&&(t.push(n.i,e.i,r.i),ls(e),ls(e.next),e=i=r),e=e.next}while(e!==i);return Ui(e)}function bp(i,t,e,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Ip(o,a)){let c=xu(o,a);o=Ui(o,o.next),c=Ui(c,c.next),os(o,t,e,n,r,s,0),os(c,t,e,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function wp(i,t,e,n){const r=[];for(let s=0,o=t.length;s<o;s++){const a=t[s]*n,c=s<o-1?t[s+1]*n:i.length,l=gu(i,a,c,n,!1);l===l.next&&(l.steiner=!0),r.push(Dp(l))}r.sort(Tp);for(let s=0;s<r.length;s++)e=Ap(r[s],e);return e}function Tp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=n-r}return e}function Ap(i,t){const e=Rp(i,t);if(!e)return t;const n=xu(e,i);return Ui(n,n.next),Ui(e,e.next)}function Rp(i,t){let e=t;const n=i.x,r=i.y;let s=-1/0,o;if(Mr(i,e))return e;do{if(Mr(i,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const h=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>s&&(s=h,o=e.x<e.next.x?e:e.next,h===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,c=o.x,l=o.y;let u=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&vu(r<l?n:s,r,c,l,r<l?s:n,r,e.x,e.y)){const h=Math.abs(r-e.y)/(n-e.x);cs(e,i)&&(h<u||h===u&&(e.x>o.x||e.x===o.x&&Cp(o,e)))&&(o=e,u=h)}e=e.next}while(e!==a);return o}function Cp(i,t){return ve(i.prev,i,t.prev)<0&&ve(t.next,i,i.next)<0}function Pp(i,t,e,n){let r=i;do r.z===0&&(r.z=Sc(r.x,r.y,t,e,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Lp(r)}function Lp(i){let t,e=1;do{let n=i,r;i=null;let s=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,e*=2}while(t>1);return i}function Sc(i,t,e,n,r){return i=(i-e)*r|0,t=(t-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Dp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function vu(i,t,e,n,r,s,o,a){return(r-o)*(t-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(r-o)*(n-a)}function as(i,t,e,n,r,s,o,a){return!(i===o&&t===a)&&vu(i,t,e,n,r,s,o,a)}function Ip(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Up(i,t)&&(cs(i,t)&&cs(t,i)&&Np(i,t)&&(ve(i.prev,i,t.prev)||ve(i,t.prev,t))||Mr(i,t)&&ve(i.prev,i,i.next)>0&&ve(t.prev,t,t.next)>0)}function ve(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Mr(i,t){return i.x===t.x&&i.y===t.y}function _u(i,t,e,n){const r=Mo(ve(i,t,e)),s=Mo(ve(i,t,n)),o=Mo(ve(e,n,i)),a=Mo(ve(e,n,t));return!!(r!==s&&o!==a||r===0&&xo(i,e,t)||s===0&&xo(i,n,t)||o===0&&xo(e,i,n)||a===0&&xo(e,t,n))}function xo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Mo(i){return i>0?1:i<0?-1:0}function Up(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&_u(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function cs(i,t){return ve(i.prev,i,i.next)<0?ve(i,t,i.next)>=0&&ve(i,i.prev,t)>=0:ve(i,t,i.prev)<0||ve(i,i.next,t)<0}function Np(i,t){let e=i,n=!1;const r=(i.x+t.x)/2,s=(i.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function xu(i,t){const e=Ec(i.i,i.x,i.y),n=Ec(t.i,t.x,t.y),r=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=r,r.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function Mu(i,t,e,n){const r=Ec(i,t,e);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function ls(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ec(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Fp(i,t,e,n){let r=0;for(let s=t,o=e-n;s<e;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}class Op{static triangulate(t,e,n=2){return Mp(t,e,n)}}class Jn{static area(t){const e=t.length;let n=0;for(let r=e-1,s=0;s<e;r=s++)n+=t[r].x*t[s].y-t[s].x*t[r].y;return n*.5}static isClockWise(t){return Jn.area(t)<0}static triangulateShape(t,e){const n=[],r=[],s=[];yu(t),Su(n,t);let o=t.length;e.forEach(yu);for(let c=0;c<e.length;c++)r.push(o),o+=e[c].length,Su(n,e[c]);const a=Op.triangulate(n,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}}function yu(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Su(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class yo extends ae{constructor(t=new ss([new ut(.5,.5),new ut(-.5,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,r=[],s=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new kt(r,3)),this.setAttribute("uv",new kt(s,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Bp;let _,x=!1,C,T,P,w;p&&(_=p.getSpacedPoints(u),x=!0,d=!1,C=p.computeFrenetFrames(u,!1),T=new I,P=new I,w=new I),d||(m=0,f=0,g=0,v=0);const E=a.extractPoints(l);let M=E.shape;const R=E.holes;if(!Jn.isClockWise(M)){M=M.reverse();for(let rt=0,j=R.length;rt<j;rt++){const tt=R[rt];Jn.isClockWise(tt)&&(R[rt]=tt.reverse())}}function B(rt){const tt=10000000000000001e-36;let it=rt[0];for(let dt=1;dt<=rt.length;dt++){const ct=dt%rt.length,V=rt[ct],wt=V.x-it.x,bt=V.y-it.y,A=wt*wt+bt*bt,S=Math.max(Math.abs(V.x),Math.abs(V.y),Math.abs(it.x),Math.abs(it.y)),N=tt*S*S;if(A<=N){rt.splice(ct,1),dt--;continue}it=V}}B(M),R.forEach(B);const F=R.length,k=M;for(let rt=0;rt<F;rt++){const j=R[rt];M=M.concat(j)}function z(rt,j,tt){return j||console.error("THREE.ExtrudeGeometry: vec does not exist"),rt.clone().addScaledVector(j,tt)}const et=M.length;function G(rt,j,tt){let it,dt,ct;const V=rt.x-j.x,wt=rt.y-j.y,bt=tt.x-rt.x,A=tt.y-rt.y,S=V*V+wt*wt,N=V*A-wt*bt;if(Math.abs(N)>Number.EPSILON){const X=Math.sqrt(S),st=Math.sqrt(bt*bt+A*A),J=j.x-wt/X,Ut=j.y+V/X,gt=tt.x-A/st,Lt=tt.y+bt/st,Dt=((gt-J)*A-(Lt-Ut)*bt)/(V*A-wt*bt);it=J+V*Dt-rt.x,dt=Ut+wt*Dt-rt.y;const ht=it*it+dt*dt;if(ht<=2)return new ut(it,dt);ct=Math.sqrt(ht/2)}else{let X=!1;V>Number.EPSILON?bt>Number.EPSILON&&(X=!0):V<-Number.EPSILON?bt<-Number.EPSILON&&(X=!0):Math.sign(wt)===Math.sign(A)&&(X=!0),X?(it=-wt,dt=V,ct=Math.sqrt(S)):(it=V,dt=wt,ct=Math.sqrt(S/2))}return new ut(it/ct,dt/ct)}const K=[];for(let rt=0,j=k.length,tt=j-1,it=rt+1;rt<j;rt++,tt++,it++)tt===j&&(tt=0),it===j&&(it=0),K[rt]=G(k[rt],k[tt],k[it]);const nt=[];let lt,_t=K.concat();for(let rt=0,j=F;rt<j;rt++){const tt=R[rt];lt=[];for(let it=0,dt=tt.length,ct=dt-1,V=it+1;it<dt;it++,ct++,V++)ct===dt&&(ct=0),V===dt&&(V=0),lt[it]=G(tt[it],tt[ct],tt[V]);nt.push(lt),_t=_t.concat(lt)}let Pt;if(m===0)Pt=Jn.triangulateShape(k,R);else{const rt=[],j=[];for(let tt=0;tt<m;tt++){const it=tt/m,dt=f*Math.cos(it*Math.PI/2),ct=g*Math.sin(it*Math.PI/2)+v;for(let V=0,wt=k.length;V<wt;V++){const bt=z(k[V],K[V],ct);Q(bt.x,bt.y,-dt),it===0&&rt.push(bt)}for(let V=0,wt=F;V<wt;V++){const bt=R[V];lt=nt[V];const A=[];for(let S=0,N=bt.length;S<N;S++){const X=z(bt[S],lt[S],ct);Q(X.x,X.y,-dt),it===0&&A.push(X)}it===0&&j.push(A)}}Pt=Jn.triangulateShape(rt,j)}const Ot=Pt.length,Rt=g+v;for(let rt=0;rt<et;rt++){const j=d?z(M[rt],_t[rt],Rt):M[rt];x?(P.copy(C.normals[0]).multiplyScalar(j.x),T.copy(C.binormals[0]).multiplyScalar(j.y),w.copy(_[0]).add(P).add(T),Q(w.x,w.y,w.z)):Q(j.x,j.y,0)}for(let rt=1;rt<=u;rt++)for(let j=0;j<et;j++){const tt=d?z(M[j],_t[j],Rt):M[j];x?(P.copy(C.normals[rt]).multiplyScalar(tt.x),T.copy(C.binormals[rt]).multiplyScalar(tt.y),w.copy(_[rt]).add(P).add(T),Q(w.x,w.y,w.z)):Q(tt.x,tt.y,h/u*rt)}for(let rt=m-1;rt>=0;rt--){const j=rt/m,tt=f*Math.cos(j*Math.PI/2),it=g*Math.sin(j*Math.PI/2)+v;for(let dt=0,ct=k.length;dt<ct;dt++){const V=z(k[dt],K[dt],it);Q(V.x,V.y,h+tt)}for(let dt=0,ct=R.length;dt<ct;dt++){const V=R[dt];lt=nt[dt];for(let wt=0,bt=V.length;wt<bt;wt++){const A=z(V[wt],lt[wt],it);x?Q(A.x,A.y+_[u-1].y,_[u-1].x+tt):Q(A.x,A.y,h+tt)}}}$(),Z();function $(){const rt=r.length/3;if(d){let j=0,tt=et*j;for(let it=0;it<Ot;it++){const dt=Pt[it];at(dt[2]+tt,dt[1]+tt,dt[0]+tt)}j=u+m*2,tt=et*j;for(let it=0;it<Ot;it++){const dt=Pt[it];at(dt[0]+tt,dt[1]+tt,dt[2]+tt)}}else{for(let j=0;j<Ot;j++){const tt=Pt[j];at(tt[2],tt[1],tt[0])}for(let j=0;j<Ot;j++){const tt=Pt[j];at(tt[0]+et*u,tt[1]+et*u,tt[2]+et*u)}}n.addGroup(rt,r.length/3-rt,0)}function Z(){const rt=r.length/3;let j=0;W(k,j),j+=k.length;for(let tt=0,it=R.length;tt<it;tt++){const dt=R[tt];W(dt,j),j+=dt.length}n.addGroup(rt,r.length/3-rt,1)}function W(rt,j){let tt=rt.length;for(;--tt>=0;){const it=tt;let dt=tt-1;dt<0&&(dt=rt.length-1);for(let ct=0,V=u+m*2;ct<V;ct++){const wt=et*ct,bt=et*(ct+1),A=j+it+wt,S=j+dt+wt,N=j+dt+bt,X=j+it+bt;Bt(A,S,N,X)}}}function Q(rt,j,tt){c.push(rt),c.push(j),c.push(tt)}function at(rt,j,tt){zt(rt),zt(j),zt(tt);const it=r.length/3,dt=y.generateTopUV(n,r,it-3,it-2,it-1);L(dt[0]),L(dt[1]),L(dt[2])}function Bt(rt,j,tt,it){zt(rt),zt(j),zt(it),zt(j),zt(tt),zt(it);const dt=r.length/3,ct=y.generateSideWallUV(n,r,dt-6,dt-3,dt-2,dt-1);L(ct[0]),L(ct[1]),L(ct[3]),L(ct[1]),L(ct[2]),L(ct[3])}function zt(rt){r.push(c[rt*3+0]),r.push(c[rt*3+1]),r.push(c[rt*3+2])}function L(rt){s.push(rt.x),s.push(rt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return zp(e,n,t)}static fromJSON(t,e){const n=[];for(let s=0,o=t.shapes.length;s<o;s++){const a=e[t.shapes[s]];n.push(a)}const r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new _o[r.type]().fromJSON(r)),new yo(n,t.options)}}const Bp={generateTopUV:function(i,t,e,n,r){const s=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[r*3],u=t[r*3+1];return[new ut(s,o),new ut(a,c),new ut(l,u)]},generateSideWallUV:function(i,t,e,n,r,s){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],u=t[n*3+1],h=t[n*3+2],d=t[r*3],f=t[r*3+1],g=t[r*3+2],v=t[s*3],m=t[s*3+1],p=t[s*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new ut(o,1-c),new ut(l,1-h),new ut(d,1-g),new ut(v,1-p)]:[new ut(a,1-c),new ut(u,1-h),new ut(f,1-g),new ut(m,1-p)]}};function zp(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){const s=i[n];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class So extends go{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new So(t.radius,t.detail)}}class bc extends ae{constructor(t=[new ut(0,-.5),new ut(.5,0),new ut(0,.5)],e=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:r},e=Math.floor(e),r=Kt(r,0,Math.PI*2);const s=[],o=[],a=[],c=[],l=[],u=1/e,h=new I,d=new ut,f=new I,g=new I,v=new I;let m=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),c.push(f.x,f.y,f.z),v.copy(g)}for(let y=0;y<=e;y++){const _=n+y*u*r,x=Math.sin(_),C=Math.cos(_);for(let T=0;T<=t.length-1;T++){h.x=t[T].x*x,h.y=t[T].y,h.z=t[T].x*C,o.push(h.x,h.y,h.z),d.x=y/e,d.y=T/(t.length-1),a.push(d.x,d.y);const P=c[3*T+0]*x,w=c[3*T+1],E=c[3*T+0]*C;l.push(P,w,E)}}for(let y=0;y<e;y++)for(let _=0;_<t.length-1;_++){const x=_+y*t.length,C=x,T=x+t.length,P=x+t.length+1,w=x+1;s.push(C,T,w),s.push(P,w,T)}this.setIndex(s),this.setAttribute("position",new kt(o,3)),this.setAttribute("uv",new kt(a,2)),this.setAttribute("normal",new kt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bc(t.points,t.segments,t.phiStart,t.phiLength)}}class Ni extends ae{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};const s=t/2,o=e/2,a=Math.floor(n),c=Math.floor(r),l=a+1,u=c+1,h=t/a,d=e/c,f=[],g=[],v=[],m=[];for(let p=0;p<u;p++){const y=p*d-o;for(let _=0;_<l;_++){const x=_*h-s;g.push(x,-y,0),v.push(0,0,1),m.push(_/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){const _=y+l*p,x=y+l*(p+1),C=y+1+l*(p+1),T=y+1+l*p;f.push(_,x,T),f.push(x,C,T)}this.setIndex(f),this.setAttribute("position",new kt(g,3)),this.setAttribute("normal",new kt(v,3)),this.setAttribute("uv",new kt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ni(t.width,t.height,t.widthSegments,t.heightSegments)}}class yr extends ae{constructor(t=.5,e=1,n=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:o},n=Math.max(3,n),r=Math.max(1,r);const a=[],c=[],l=[],u=[];let h=t;const d=(e-t)/r,f=new I,g=new ut;for(let v=0;v<=r;v++){for(let m=0;m<=n;m++){const p=s+m/n*o;f.x=h*Math.cos(p),f.y=h*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,u.push(g.x,g.y)}h+=d}for(let v=0;v<r;v++){const m=v*(n+1);for(let p=0;p<n;p++){const y=p+m,_=y,x=y+n+1,C=y+n+2,T=y+1;a.push(_,x,T),a.push(x,C,T)}}this.setIndex(a),this.setAttribute("position",new kt(c,3)),this.setAttribute("normal",new kt(l,3)),this.setAttribute("uv",new kt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yr(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class us extends ae{constructor(t=new ss([new ut(0,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],r=[],s=[],o=[];let a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let u=0;u<t.length;u++)l(t[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new kt(r,3)),this.setAttribute("normal",new kt(s,3)),this.setAttribute("uv",new kt(o,2));function l(u){const h=r.length/3,d=u.extractPoints(e);let f=d.shape;const g=d.holes;Jn.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){const y=g[m];Jn.isClockWise(y)===!0&&(g[m]=y.reverse())}const v=Jn.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){const y=g[m];f=f.concat(y)}for(let m=0,p=f.length;m<p;m++){const y=f[m];r.push(y.x,y.y,0),s.push(0,0,1),o.push(y.x,y.y)}for(let m=0,p=v.length;m<p;m++){const y=v[m],_=y[0]+h,x=y[1]+h,C=y[2]+h;n.push(_,x,C),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Hp(e,t)}static fromJSON(t,e){const n=[];for(let r=0,s=t.shapes.length;r<s;r++){const o=e[t.shapes[r]];n.push(o)}return new us(n,t.curveSegments)}}function Hp(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const r=i[e];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t}class mi extends ae{constructor(t=1,e=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const u=[],h=new I,d=new I,f=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const y=[],_=p/n;let x=0;p===0&&o===0?x=.5/e:p===n&&c===Math.PI&&(x=-.5/e);for(let C=0;C<=e;C++){const T=C/e;h.x=-t*Math.cos(r+T*s)*Math.sin(o+_*a),h.y=t*Math.cos(o+_*a),h.z=t*Math.sin(r+T*s)*Math.sin(o+_*a),g.push(h.x,h.y,h.z),d.copy(h).normalize(),v.push(d.x,d.y,d.z),m.push(T+x,1-_),y.push(l++)}u.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){const _=u[p][y+1],x=u[p][y],C=u[p+1][y],T=u[p+1][y+1];(p!==0||o>0)&&f.push(_,x,T),(p!==n-1||c<Math.PI)&&f.push(x,C,T)}this.setIndex(f),this.setAttribute("position",new kt(g,3)),this.setAttribute("normal",new kt(v,3)),this.setAttribute("uv",new kt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Nn extends ae{constructor(t=1,e=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);const o=[],a=[],c=[],l=[],u=new I,h=new I,d=new I;for(let f=0;f<=n;f++)for(let g=0;g<=r;g++){const v=g/r*s,m=f/n*Math.PI*2;h.x=(t+e*Math.cos(m))*Math.cos(v),h.y=(t+e*Math.cos(m))*Math.sin(v),h.z=e*Math.sin(m),a.push(h.x,h.y,h.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),d.subVectors(h,u).normalize(),c.push(d.x,d.y,d.z),l.push(g/r),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=r;g++){const v=(r+1)*f+g-1,m=(r+1)*(f-1)+g-1,p=(r+1)*(f-1)+g,y=(r+1)*f+g;o.push(v,m,y),o.push(m,p,y)}this.setIndex(o),this.setAttribute("position",new kt(a,3)),this.setAttribute("normal",new kt(c,3)),this.setAttribute("uv",new kt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Nn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class wc extends ae{constructor(t=new du(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),e=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:r,closed:s};const o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new I,c=new I,l=new ut;let u=new I;const h=[],d=[],f=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new kt(h,3)),this.setAttribute("normal",new kt(d,3)),this.setAttribute("uv",new kt(f,2));function v(){for(let _=0;_<e;_++)m(_);m(s===!1?e:0),y(),p()}function m(_){u=t.getPointAt(_/e,u);const x=o.normals[_],C=o.binormals[_];for(let T=0;T<=r;T++){const P=T/r*Math.PI*2,w=Math.sin(P),E=-Math.cos(P);c.x=E*x.x+w*C.x,c.y=E*x.y+w*C.y,c.z=E*x.z+w*C.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,h.push(a.x,a.y,a.z)}}function p(){for(let _=1;_<=e;_++)for(let x=1;x<=r;x++){const C=(r+1)*(_-1)+(x-1),T=(r+1)*_+(x-1),P=(r+1)*_+x,w=(r+1)*(_-1)+x;g.push(C,T,w),g.push(T,P,w)}}function y(){for(let _=0;_<=e;_++)for(let x=0;x<=r;x++)l.x=_/e,l.y=x/r,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new wc(new _o[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class hs extends jn{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Vt(16777215),this.specular=new Vt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zs,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=Ds,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class kp extends jn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zs,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=Ds,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Eu extends jn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Vp extends jn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Gp extends jn{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Vt(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zs,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.flatShading=t.flatShading,this.fog=t.fog,this}}class bu extends Le{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class wu extends bu{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Tc=new te,Tu=new I,Au=new I;class Wp{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.mapType=Ln,this.map=null,this.mapPass=null,this.matrix=new te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new dc,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new he(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Tu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Tu),Au.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Au),e.updateMatrixWorld(),Tc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Tc,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Tc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Ru extends Xl{constructor(t=-1,e=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-t,o=n+t,a=r+e,c=r-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Xp extends Wp{constructor(){super(new Ru(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Cu extends bu{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.target=new Le,this.shadow=new Xp}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class qp extends tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function Pu(i,t,e,n){const r=Yp(n);switch(e){case dl:return i*t;case Vr:return i*t/r.components*r.byteLength;case ha:return i*t/r.components*r.byteLength;case ml:return i*t*2/r.components*r.byteLength;case fa:return i*t*2/r.components*r.byteLength;case pl:return i*t*3/r.components*r.byteLength;case En:return i*t*4/r.components*r.byteLength;case da:return i*t*4/r.components*r.byteLength;case Ns:case Fs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Os:case Bs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ma:case va:return Math.max(i,16)*Math.max(t,8)/4;case pa:case ga:return Math.max(i,8)*Math.max(t,8)/2;case _a:case xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ya:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ea:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ba:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case wa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ta:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Aa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ra:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ca:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Pa:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case La:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Da:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ia:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ua:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Na:case Fa:case Oa:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ba:case za:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ha:case ka:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Yp(i){switch(i){case Ln:case ll:return{byteLength:1,components:1};case Or:case ul:case Br:return{byteLength:2,components:1};case la:case ua:return{byteLength:2,components:4};case wi:case ca:case Dn:return{byteLength:4,components:1};case hl:case fl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:$o}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=$o);function Lu(){let i=null,t=!1,e=null,n=null;function r(s,o){e(s,o),n=i.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function $p(i){const t=new WeakMap;function e(a,c){const l=a.array,u=a.usage,h=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,u),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){const u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){const g=h[d],v=h[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,h[d]=v)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){const v=h[f];i.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var Zp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jp=`#ifdef USE_ALPHAHASH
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
#endif`,Jp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Kp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,em=`#ifdef USE_AOMAP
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
#endif`,nm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,im=`#ifdef USE_BATCHING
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
#endif`,rm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,om=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,am=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cm=`#ifdef USE_IRIDESCENCE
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
#endif`,lm=`#ifdef USE_BUMPMAP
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
#endif`,um=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,dm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,mm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,gm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,vm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,_m=`#define PI 3.141592653589793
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
} // validated`,xm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Mm=`vec3 transformedNormal = objectNormal;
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
#endif`,ym=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Em=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Am=`#ifdef USE_ENVMAP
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
#endif`,Rm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Cm=`#ifdef USE_ENVMAP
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
#endif`,Pm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lm=`#ifdef USE_ENVMAP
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
#endif`,Dm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Im=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Um=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Nm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fm=`#ifdef USE_GRADIENTMAP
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
}`,Om=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hm=`uniform bool receiveShadow;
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
#endif`,km=`#ifdef USE_ENVMAP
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
#endif`,Vm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qm=`PhysicalMaterial material;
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
#endif`,Ym=`struct PhysicalMaterial {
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
}`,$m=`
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
#endif`,Zm=`#if defined( RE_IndirectDiffuse )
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
#endif`,jm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Km=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,e0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,n0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,i0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,r0=`#if defined( USE_POINTS_UV )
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
#endif`,s0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,o0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,a0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,c0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,l0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u0=`#ifdef USE_MORPHTARGETS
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
#endif`,h0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,f0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,d0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,p0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,m0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,v0=`#ifdef USE_NORMALMAP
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
#endif`,_0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,x0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,M0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,y0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,S0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,E0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,b0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,w0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,T0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,A0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,R0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,C0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,P0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,L0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,D0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,I0=`float getShadowMask() {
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
}`,U0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,N0=`#ifdef USE_SKINNING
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
#endif`,F0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,O0=`#ifdef USE_SKINNING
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
#endif`,B0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,z0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,H0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,k0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,V0=`#ifdef USE_TRANSMISSION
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
#endif`,G0=`#ifdef USE_TRANSMISSION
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
#endif`,W0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Jt={alphahash_fragment:Zp,alphahash_pars_fragment:jp,alphamap_fragment:Jp,alphamap_pars_fragment:Kp,alphatest_fragment:Qp,alphatest_pars_fragment:tm,aomap_fragment:em,aomap_pars_fragment:nm,batching_pars_vertex:im,batching_vertex:rm,begin_vertex:sm,beginnormal_vertex:om,bsdfs:am,iridescence_fragment:cm,bumpmap_pars_fragment:lm,clipping_planes_fragment:um,clipping_planes_pars_fragment:hm,clipping_planes_pars_vertex:fm,clipping_planes_vertex:dm,color_fragment:pm,color_pars_fragment:mm,color_pars_vertex:gm,color_vertex:vm,common:_m,cube_uv_reflection_fragment:xm,defaultnormal_vertex:Mm,displacementmap_pars_vertex:ym,displacementmap_vertex:Sm,emissivemap_fragment:Em,emissivemap_pars_fragment:bm,colorspace_fragment:wm,colorspace_pars_fragment:Tm,envmap_fragment:Am,envmap_common_pars_fragment:Rm,envmap_pars_fragment:Cm,envmap_pars_vertex:Pm,envmap_physical_pars_fragment:km,envmap_vertex:Lm,fog_vertex:Dm,fog_pars_vertex:Im,fog_fragment:Um,fog_pars_fragment:Nm,gradientmap_pars_fragment:Fm,lightmap_pars_fragment:Om,lights_lambert_fragment:Bm,lights_lambert_pars_fragment:zm,lights_pars_begin:Hm,lights_toon_fragment:Vm,lights_toon_pars_fragment:Gm,lights_phong_fragment:Wm,lights_phong_pars_fragment:Xm,lights_physical_fragment:qm,lights_physical_pars_fragment:Ym,lights_fragment_begin:$m,lights_fragment_maps:Zm,lights_fragment_end:jm,logdepthbuf_fragment:Jm,logdepthbuf_pars_fragment:Km,logdepthbuf_pars_vertex:Qm,logdepthbuf_vertex:t0,map_fragment:e0,map_pars_fragment:n0,map_particle_fragment:i0,map_particle_pars_fragment:r0,metalnessmap_fragment:s0,metalnessmap_pars_fragment:o0,morphinstance_vertex:a0,morphcolor_vertex:c0,morphnormal_vertex:l0,morphtarget_pars_vertex:u0,morphtarget_vertex:h0,normal_fragment_begin:f0,normal_fragment_maps:d0,normal_pars_fragment:p0,normal_pars_vertex:m0,normal_vertex:g0,normalmap_pars_fragment:v0,clearcoat_normal_fragment_begin:_0,clearcoat_normal_fragment_maps:x0,clearcoat_pars_fragment:M0,iridescence_pars_fragment:y0,opaque_fragment:S0,packing:E0,premultiplied_alpha_fragment:b0,project_vertex:w0,dithering_fragment:T0,dithering_pars_fragment:A0,roughnessmap_fragment:R0,roughnessmap_pars_fragment:C0,shadowmap_pars_fragment:P0,shadowmap_pars_vertex:L0,shadowmap_vertex:D0,shadowmask_pars_fragment:I0,skinbase_vertex:U0,skinning_pars_vertex:N0,skinning_vertex:F0,skinnormal_vertex:O0,specularmap_fragment:B0,specularmap_pars_fragment:z0,tonemapping_fragment:H0,tonemapping_pars_fragment:k0,transmission_fragment:V0,transmission_pars_fragment:G0,uv_pars_fragment:W0,uv_pars_vertex:X0,uv_vertex:q0,worldpos_vertex:Y0,background_vert:`varying vec2 vUv;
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
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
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
}`,distanceRGBA_vert:`#define DISTANCE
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
}`,distanceRGBA_frag:`#define DISTANCE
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
}`},xt={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},Fn={basic:{uniforms:$e([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:$e([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:$e([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:$e([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:$e([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:$e([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:$e([xt.points,xt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:$e([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:$e([xt.common,xt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:$e([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:$e([xt.sprite,xt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:$e([xt.common,xt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:$e([xt.lights,xt.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};Fn.physical={uniforms:$e([Fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};const Eo={r:0,b:0,g:0},Fi=new an,$0=new te;function Z0(i,t,e,n,r,s,o){const a=new Vt(0);let c=s===!0?0:1,l,u,h=null,d=0,f=null;function g(_){let x=_.isScene===!0?_.background:null;return x&&x.isTexture&&(x=(_.backgroundBlurriness>0?e:t).get(x)),x}function v(_){let x=!1;const C=g(_);C===null?p(a,c):C&&C.isColor&&(p(C,1),x=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(_,x){const C=g(x);C&&(C.isCubeTexture||C.mapping===Is)?(u===void 0&&(u=new Ee(new Mn(1,1,1),new Ze({name:"BackgroundCubeMaterial",uniforms:gr(Fn.backgroundCube.uniforms),vertexShader:Fn.backgroundCube.vertexShader,fragmentShader:Fn.backgroundCube.fragmentShader,side:ze,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,P,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Fi.copy(x.backgroundRotation),Fi.x*=-1,Fi.y*=-1,Fi.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Fi.y*=-1,Fi.z*=-1),u.material.uniforms.envMap.value=C,u.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4($0.makeRotationFromEuler(Fi)),u.material.toneMapped=ee.getTransfer(C.colorSpace)!==oe,(h!==C||d!==C.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=C,d=C.version,f=i.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):C&&C.isTexture&&(l===void 0&&(l=new Ee(new Ni(2,2),new Ze({name:"BackgroundMaterial",uniforms:gr(Fn.background.uniforms),vertexShader:Fn.background.vertexShader,fragmentShader:Fn.background.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=C,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=ee.getTransfer(C.colorSpace)!==oe,C.matrixAutoUpdate===!0&&C.updateMatrix(),l.material.uniforms.uvTransform.value.copy(C.matrix),(h!==C||d!==C.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=C,d=C.version,f=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,x){_.getRGB(Eo,Wl(i)),n.buffers.color.setClear(Eo.r,Eo.g,Eo.b,x,o)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,x=1){a.set(_),c=x,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,p(a,c)},render:v,addToRenderList:m,dispose:y}}function j0(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=d(null);let s=r,o=!1;function a(M,R,D,B,F){let k=!1;const z=h(B,D,R);s!==z&&(s=z,l(s.object)),k=f(M,B,D,F),k&&g(M,B,D,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,x(M,R,D,B),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function u(M){return i.deleteVertexArray(M)}function h(M,R,D){const B=D.wireframe===!0;let F=n[M.id];F===void 0&&(F={},n[M.id]=F);let k=F[R.id];k===void 0&&(k={},F[R.id]=k);let z=k[B];return z===void 0&&(z=d(c()),k[B]=z),z}function d(M){const R=[],D=[],B=[];for(let F=0;F<e;F++)R[F]=0,D[F]=0,B[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:D,attributeDivisors:B,object:M,attributes:{},index:null}}function f(M,R,D,B){const F=s.attributes,k=R.attributes;let z=0;const et=D.getAttributes();for(const G in et)if(et[G].location>=0){const nt=F[G];let lt=k[G];if(lt===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(lt=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(lt=M.instanceColor)),nt===void 0||nt.attribute!==lt||lt&&nt.data!==lt.data)return!0;z++}return s.attributesNum!==z||s.index!==B}function g(M,R,D,B){const F={},k=R.attributes;let z=0;const et=D.getAttributes();for(const G in et)if(et[G].location>=0){let nt=k[G];nt===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(nt=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(nt=M.instanceColor));const lt={};lt.attribute=nt,nt&&nt.data&&(lt.data=nt.data),F[G]=lt,z++}s.attributes=F,s.attributesNum=z,s.index=B}function v(){const M=s.newAttributes;for(let R=0,D=M.length;R<D;R++)M[R]=0}function m(M){p(M,0)}function p(M,R){const D=s.newAttributes,B=s.enabledAttributes,F=s.attributeDivisors;D[M]=1,B[M]===0&&(i.enableVertexAttribArray(M),B[M]=1),F[M]!==R&&(i.vertexAttribDivisor(M,R),F[M]=R)}function y(){const M=s.newAttributes,R=s.enabledAttributes;for(let D=0,B=R.length;D<B;D++)R[D]!==M[D]&&(i.disableVertexAttribArray(D),R[D]=0)}function _(M,R,D,B,F,k,z){z===!0?i.vertexAttribIPointer(M,R,D,F,k):i.vertexAttribPointer(M,R,D,B,F,k)}function x(M,R,D,B){v();const F=B.attributes,k=D.getAttributes(),z=R.defaultAttributeValues;for(const et in k){const G=k[et];if(G.location>=0){let K=F[et];if(K===void 0&&(et==="instanceMatrix"&&M.instanceMatrix&&(K=M.instanceMatrix),et==="instanceColor"&&M.instanceColor&&(K=M.instanceColor)),K!==void 0){const nt=K.normalized,lt=K.itemSize,_t=t.get(K);if(_t===void 0)continue;const Pt=_t.buffer,Ot=_t.type,Rt=_t.bytesPerElement,$=Ot===i.INT||Ot===i.UNSIGNED_INT||K.gpuType===ca;if(K.isInterleavedBufferAttribute){const Z=K.data,W=Z.stride,Q=K.offset;if(Z.isInstancedInterleavedBuffer){for(let at=0;at<G.locationSize;at++)p(G.location+at,Z.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let at=0;at<G.locationSize;at++)m(G.location+at);i.bindBuffer(i.ARRAY_BUFFER,Pt);for(let at=0;at<G.locationSize;at++)_(G.location+at,lt/G.locationSize,Ot,nt,W*Rt,(Q+lt/G.locationSize*at)*Rt,$)}else{if(K.isInstancedBufferAttribute){for(let Z=0;Z<G.locationSize;Z++)p(G.location+Z,K.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let Z=0;Z<G.locationSize;Z++)m(G.location+Z);i.bindBuffer(i.ARRAY_BUFFER,Pt);for(let Z=0;Z<G.locationSize;Z++)_(G.location+Z,lt/G.locationSize,Ot,nt,lt*Rt,lt/G.locationSize*Z*Rt,$)}}else if(z!==void 0){const nt=z[et];if(nt!==void 0)switch(nt.length){case 2:i.vertexAttrib2fv(G.location,nt);break;case 3:i.vertexAttrib3fv(G.location,nt);break;case 4:i.vertexAttrib4fv(G.location,nt);break;default:i.vertexAttrib1fv(G.location,nt)}}}}y()}function C(){w();for(const M in n){const R=n[M];for(const D in R){const B=R[D];for(const F in B)u(B[F].object),delete B[F];delete R[D]}delete n[M]}}function T(M){if(n[M.id]===void 0)return;const R=n[M.id];for(const D in R){const B=R[D];for(const F in B)u(B[F].object),delete B[F];delete R[D]}delete n[M.id]}function P(M){for(const R in n){const D=n[R];if(D[M.id]===void 0)continue;const B=D[M.id];for(const F in B)u(B[F].object),delete B[F];delete D[M.id]}}function w(){E(),o=!0,s!==r&&(s=r,l(s.object))}function E(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:w,resetDefaultState:E,dispose:C,releaseStatesOfGeometry:T,releaseStatesOfProgram:P,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function J0(i,t,e){let n;function r(l){n=l}function s(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),e.update(u,n,h))}function a(l,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];e.update(f,n,1)}function c(l,u,h,d){if(h===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],u[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,u,0,d,0,h);let g=0;for(let v=0;v<h;v++)g+=u[v]*d[v];e.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function K0(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const P=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(P){return!(P!==En&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){const w=P===Br&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==Ln&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Dn&&!w)}function c(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:C,maxSamples:T}}function Q0(i){const t=this;let e=null,n=0,r=!1,s=!1;const o=new Di,a=new $t,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||n!==0||r;return r=d,n=h.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,f){const g=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!r||g===null||g.length===0||s&&!m)s?u(null):l();else{const y=s?0:n,_=y*4;let x=p.clippingState||null;c.value=x,x=u(g,d,_,f);for(let C=0;C!==_;++C)x[C]=e[C];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,f,g){const v=h!==null?h.length:0;let m=null;if(v!==0){if(m=c.value,g!==!0||m===null){const p=f+v*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,x=f;_!==v;++_,x+=4)o.copy(h[_]).applyMatrix4(y,a),o.normal.toArray(m,x),m[x+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function tg(i){let t=new WeakMap;function e(o,a){return a===ra?o.mapping=Ji:a===sa&&(o.mapping=Ki),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===ra||a===sa)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Qd(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",r),e(l.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const Sr=4,Du=[.125,.215,.35,.446,.526,.582],Oi=20,Ac=new Ru,Iu=new Vt;let Rc=null,Cc=0,Pc=0,Lc=!1;const Bi=(1+Math.sqrt(5))/2,Er=1/Bi,Uu=[new I(-Bi,Er,0),new I(Bi,Er,0),new I(-Er,0,Bi),new I(Er,0,Bi),new I(0,Bi,-Er),new I(0,Bi,Er),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],eg=new I;class Nu{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,r=100,s={}){const{size:o=256,position:a=eg}=s;Rc=this._renderer.getRenderTarget(),Cc=this._renderer.getActiveCubeFace(),Pc=this._renderer.getActiveMipmapLevel(),Lc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,r,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ou(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Rc,Cc,Pc),this._renderer.xr.enabled=Lc,t.scissorTest=!1,bo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ji||t.mapping===Ki?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Rc=this._renderer.getRenderTarget(),Cc=this._renderer.getActiveCubeFace(),Pc=this._renderer.getActiveMipmapLevel(),Lc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Xe,minFilter:Xe,generateMipmaps:!1,type:Br,format:En,colorSpace:tr,depthBuffer:!1},r=Fu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Fu(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ng(s)),this._blurMaterial=ig(s,t,e)}return r}_compileMaterial(t){const e=new Ee(this._lodPlanes[0],t);this._renderer.compile(e,Ac)}_sceneToCubeUV(t,e,n,r,s){const c=new tn(90,1,e,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(Iu),h.toneMapping=ri,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null));const v=new jr({name:"PMREM.Background",side:ze,depthWrite:!1,depthTest:!1}),m=new Ee(new Mn,v);let p=!1;const y=t.background;y?y.isColor&&(v.color.copy(y),t.background=null,p=!0):(v.color.copy(Iu),p=!0);for(let _=0;_<6;_++){const x=_%3;x===0?(c.up.set(0,l[_],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+u[_],s.y,s.z)):x===1?(c.up.set(0,0,l[_]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+u[_],s.z)):(c.up.set(0,l[_],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+u[_]));const C=this._cubeSize;bo(r,x*C,_>2?C:0,C,C),h.setRenderTarget(r),p&&h.render(m,c),h.render(t,c)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=d,t.background=y}_textureToCubeUV(t,e){const n=this._renderer,r=t.mapping===Ji||t.mapping===Ki;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ou());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new Ee(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const c=this._cubeSize;bo(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Ac)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Uu[(r-s-1)%Uu.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,r,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,r,"latitudinal",s),this._halfBlur(o,t,n,n,r,"longitudinal",s)}_halfBlur(t,e,n,r,s,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new Ee(this._lodPlanes[r],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Oi-1),v=s/g,m=isFinite(s)?1+Math.floor(u*v):Oi;m>Oi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Oi}`);const p=[];let y=0;for(let P=0;P<Oi;++P){const w=P/v,E=Math.exp(-w*w/2);p.push(E),P===0?y+=E:P<m&&(y+=2*E)}for(let P=0;P<p.length;P++)p[P]=p[P]/y;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:_}=this;d.dTheta.value=g,d.mipInt.value=_-n;const x=this._sizeLods[r],C=3*x*(r>_-Sr?r-_+Sr:0),T=4*(this._cubeSize-x);bo(e,C,T,3*x,2*x),c.setRenderTarget(e),c.render(h,Ac)}}function ng(i){const t=[],e=[],n=[];let r=i;const s=i-Sr+1+Du.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);e.push(a);let c=1/a;o>i-Sr?c=Du[o-i+Sr-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),u=-l,h=1+l,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,v=3,m=2,p=1,y=new Float32Array(v*g*f),_=new Float32Array(m*g*f),x=new Float32Array(p*g*f);for(let T=0;T<f;T++){const P=T%3*2/3-1,w=T>2?0:-1,E=[P,w,0,P+2/3,w,0,P+2/3,w+1,0,P,w,0,P+2/3,w+1,0,P,w+1,0];y.set(E,v*g*T),_.set(d,m*g*T);const M=[T,T,T,T,T,T];x.set(M,p*g*T)}const C=new ae;C.setAttribute("position",new Re(y,v)),C.setAttribute("uv",new Re(_,m)),C.setAttribute("faceIndex",new Re(x,p)),t.push(C),r>Sr&&r--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Fu(i,t,e){const n=new oi(i,t,e);return n.texture.mapping=Is,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function bo(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function ig(i,t,e){const n=new Float32Array(Oi),r=new I(0,1,0);return new Ze({name:"SphericalGaussianBlur",defines:{n:Oi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Dc(),fragmentShader:`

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
		`,blending:ii,depthTest:!1,depthWrite:!1})}function Ou(){return new Ze({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Dc(),fragmentShader:`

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
		`,blending:ii,depthTest:!1,depthWrite:!1})}function Bu(){return new Ze({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Dc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ii,depthTest:!1,depthWrite:!1})}function Dc(){return`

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
	`}function rg(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===ra||c===sa,u=c===Ji||c===Ki;if(l||u){let h=t.get(a);const d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Nu(i)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const f=a.image;return l&&f&&f.height>0||u&&f&&r(f)?(e===null&&(e=new Nu(i)),h=l?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function r(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function s(a){const c=a.target;c.removeEventListener("dispose",s);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function sg(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const r=e(n);return r===null&&qr("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function og(i,t,e,n){const r={},s=new WeakMap;function o(h){const d=h.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete r[d.id];const f=s.get(d);f&&(t.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(h,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,e.memory.geometries++),d}function c(h){const d=h.attributes;for(const f in d)t.update(d[f],i.ARRAY_BUFFER)}function l(h){const d=[],f=h.index,g=h.attributes.position;let v=0;if(f!==null){const y=f.array;v=f.version;for(let _=0,x=y.length;_<x;_+=3){const C=y[_+0],T=y[_+1],P=y[_+2];d.push(C,T,T,P,P,C)}}else if(g!==void 0){const y=g.array;v=g.version;for(let _=0,x=y.length/3-1;_<x;_+=3){const C=_+0,T=_+1,P=_+2;d.push(C,T,T,P,P,C)}}else return;const m=new(El(d)?Hl:zl)(d,1);m.version=v;const p=s.get(h);p&&t.remove(p),s.set(h,m)}function u(h){const d=s.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&l(h)}else l(h);return s.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function ag(i,t,e){let n;function r(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function c(d,f){i.drawElements(n,f,s,d*o),e.update(f,n,1)}function l(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,s,d*o,g),e.update(f,n,g))}function u(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function h(d,f,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,v,0,g);let p=0;for(let y=0;y<g;y++)p+=f[y]*v[y];e.update(p,n,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function cg(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(s/3);break;case i.LINES:e.lines+=a*(s/2);break;case i.LINE_STRIP:e.lines+=a*(s-1);break;case i.LINE_LOOP:e.lines+=a*s;break;case i.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function lg(i,t,e){const n=new WeakMap,r=new he;function s(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let d=n.get(a);if(d===void 0||d.count!==h){let E=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",E)};d!==void 0&&d.texture.dispose();const f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let _=0;f===!0&&(_=1),g===!0&&(_=2),v===!0&&(_=3);let x=a.attributes.position.count*_,C=1;x>t.maxTextureSize&&(C=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);const T=new Float32Array(x*C*4*h),P=new Al(T,x,C,h);P.type=Dn,P.needsUpdate=!0;const w=_*4;for(let M=0;M<h;M++){const R=m[M],D=p[M],B=y[M],F=x*C*4*M;for(let k=0;k<R.count;k++){const z=k*w;f===!0&&(r.fromBufferAttribute(R,k),T[F+z+0]=r.x,T[F+z+1]=r.y,T[F+z+2]=r.z,T[F+z+3]=0),g===!0&&(r.fromBufferAttribute(D,k),T[F+z+4]=r.x,T[F+z+5]=r.y,T[F+z+6]=r.z,T[F+z+7]=0),v===!0&&(r.fromBufferAttribute(B,k),T[F+z+8]=r.x,T[F+z+9]=r.y,T[F+z+10]=r.z,T[F+z+11]=B.itemSize===4?r.w:1)}}d={count:h,texture:P,size:new ut(x,C)},n.set(a,d),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];const g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:s}}function ug(i,t,e,n){let r=new WeakMap;function s(c){const l=n.render.frame,u=c.geometry,h=t.get(c,u);if(r.get(h)!==l&&(t.update(h),r.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;r.get(d)!==l&&(d.update(),r.set(d,l))}return h}function o(){r=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:o}}const zu=new Ye,Hu=new ou(1,1),ku=new Al,Vu=new Rl,Gu=new $l,Wu=[],Xu=[],qu=new Float32Array(16),Yu=new Float32Array(9),$u=new Float32Array(4);function br(i,t,e){const n=i[0];if(n<=0||n>0)return i;const r=t*e;let s=Wu[r];if(s===void 0&&(s=new Float32Array(r),Wu[r]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(s,a)}return s}function De(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ie(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function wo(i,t){let e=Xu[t];e===void 0&&(e=new Int32Array(t),Xu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function hg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function fg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2fv(this.addr,t),Ie(e,t)}}function dg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(De(e,t))return;i.uniform3fv(this.addr,t),Ie(e,t)}}function pg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4fv(this.addr,t),Ie(e,t)}}function mg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ie(e,t)}else{if(De(e,n))return;$u.set(n),i.uniformMatrix2fv(this.addr,!1,$u),Ie(e,n)}}function gg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ie(e,t)}else{if(De(e,n))return;Yu.set(n),i.uniformMatrix3fv(this.addr,!1,Yu),Ie(e,n)}}function vg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ie(e,t)}else{if(De(e,n))return;qu.set(n),i.uniformMatrix4fv(this.addr,!1,qu),Ie(e,n)}}function _g(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function xg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2iv(this.addr,t),Ie(e,t)}}function Mg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;i.uniform3iv(this.addr,t),Ie(e,t)}}function yg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4iv(this.addr,t),Ie(e,t)}}function Sg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Eg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2uiv(this.addr,t),Ie(e,t)}}function bg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;i.uniform3uiv(this.addr,t),Ie(e,t)}}function wg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4uiv(this.addr,t),Ie(e,t)}}function Tg(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Hu.compareFunction=_l,s=Hu):s=zu,e.setTexture2D(t||s,r)}function Ag(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||Vu,r)}function Rg(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||Gu,r)}function Cg(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||ku,r)}function Pg(i){switch(i){case 5126:return hg;case 35664:return fg;case 35665:return dg;case 35666:return pg;case 35674:return mg;case 35675:return gg;case 35676:return vg;case 5124:case 35670:return _g;case 35667:case 35671:return xg;case 35668:case 35672:return Mg;case 35669:case 35673:return yg;case 5125:return Sg;case 36294:return Eg;case 36295:return bg;case 36296:return wg;case 35678:case 36198:case 36298:case 36306:case 35682:return Tg;case 35679:case 36299:case 36307:return Ag;case 35680:case 36300:case 36308:case 36293:return Rg;case 36289:case 36303:case 36311:case 36292:return Cg}}function Lg(i,t){i.uniform1fv(this.addr,t)}function Dg(i,t){const e=br(t,this.size,2);i.uniform2fv(this.addr,e)}function Ig(i,t){const e=br(t,this.size,3);i.uniform3fv(this.addr,e)}function Ug(i,t){const e=br(t,this.size,4);i.uniform4fv(this.addr,e)}function Ng(i,t){const e=br(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Fg(i,t){const e=br(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Og(i,t){const e=br(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Bg(i,t){i.uniform1iv(this.addr,t)}function zg(i,t){i.uniform2iv(this.addr,t)}function Hg(i,t){i.uniform3iv(this.addr,t)}function kg(i,t){i.uniform4iv(this.addr,t)}function Vg(i,t){i.uniform1uiv(this.addr,t)}function Gg(i,t){i.uniform2uiv(this.addr,t)}function Wg(i,t){i.uniform3uiv(this.addr,t)}function Xg(i,t){i.uniform4uiv(this.addr,t)}function qg(i,t,e){const n=this.cache,r=t.length,s=wo(e,r);De(n,s)||(i.uniform1iv(this.addr,s),Ie(n,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||zu,s[o])}function Yg(i,t,e){const n=this.cache,r=t.length,s=wo(e,r);De(n,s)||(i.uniform1iv(this.addr,s),Ie(n,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||Vu,s[o])}function $g(i,t,e){const n=this.cache,r=t.length,s=wo(e,r);De(n,s)||(i.uniform1iv(this.addr,s),Ie(n,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||Gu,s[o])}function Zg(i,t,e){const n=this.cache,r=t.length,s=wo(e,r);De(n,s)||(i.uniform1iv(this.addr,s),Ie(n,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||ku,s[o])}function jg(i){switch(i){case 5126:return Lg;case 35664:return Dg;case 35665:return Ig;case 35666:return Ug;case 35674:return Ng;case 35675:return Fg;case 35676:return Og;case 5124:case 35670:return Bg;case 35667:case 35671:return zg;case 35668:case 35672:return Hg;case 35669:case 35673:return kg;case 5125:return Vg;case 36294:return Gg;case 36295:return Wg;case 36296:return Xg;case 35678:case 36198:case 36298:case 36306:case 35682:return qg;case 35679:case 36299:case 36307:return Yg;case 35680:case 36300:case 36308:case 36293:return $g;case 36289:case 36303:case 36311:case 36292:return Zg}}class Jg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Pg(e.type)}}class Kg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=jg(e.type)}}class Qg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(t,e[a.id],n)}}}const Ic=/(\w+)(\])?(\[|\.)?/g;function Zu(i,t){i.seq.push(t),i.map[t.id]=t}function t1(i,t,e){const n=i.name,r=n.length;for(Ic.lastIndex=0;;){const s=Ic.exec(n),o=Ic.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){Zu(e,l===void 0?new Jg(a,i,t):new Kg(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new Qg(a),Zu(e,h)),e=h}}}class To{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);t1(s,o,this)}}setValue(t,e,n,r){const s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){const r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,o=e.length;s!==o;++s){const a=e[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,r)}}static seqWithValue(t,e){const n=[];for(let r=0,s=t.length;r!==s;++r){const o=t[r];o.id in e&&n.push(o)}return n}}function ju(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const e1=37297;let n1=0;function i1(i,t){const e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Ju=new $t;function r1(i){ee._getMatrix(Ju,ee.workingColorSpace,i);const t=`mat3( ${Ju.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(i)){case Hs:return[t,"LinearTransferOETF"];case oe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ku(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+i1(i.getShaderSource(t),a)}else return s}function s1(i,t){const e=r1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function o1(i,t){let e;switch(t){case Yf:e="Linear";break;case $f:e="Reinhard";break;case Zf:e="Cineon";break;case jf:e="ACESFilmic";break;case Kf:e="AgX";break;case Qf:e="Neutral";break;case Jf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ao=new I;function a1(){ee.getLuminanceCoefficients(Ao);const i=Ao.x.toFixed(4),t=Ao.y.toFixed(4),e=Ao.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function c1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fs).join(`
`)}function l1(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function u1(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(t,r),o=s.name;let a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function fs(i){return i!==""}function Qu(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function th(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const h1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uc(i){return i.replace(h1,d1)}const f1=new Map;function d1(i,t){let e=Jt[t];if(e===void 0){const n=f1.get(t);if(n!==void 0)e=Jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Uc(e)}const p1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function eh(i){return i.replace(p1,m1)}function m1(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function nh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function g1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===rl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===sl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===kn&&(t="SHADOWMAP_TYPE_VSM"),t}function v1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ji:case Ki:t="ENVMAP_TYPE_CUBE";break;case Is:t="ENVMAP_TYPE_CUBE_UV";break}return t}function _1(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ki&&(t="ENVMAP_MODE_REFRACTION"),t}function x1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ds:t="ENVMAP_BLENDING_MULTIPLY";break;case Xf:t="ENVMAP_BLENDING_MIX";break;case qf:t="ENVMAP_BLENDING_ADD";break}return t}function M1(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function y1(i,t,e,n){const r=i.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=g1(e),l=v1(e),u=_1(e),h=x1(e),d=M1(e),f=c1(e),g=l1(s),v=r.createProgram();let m,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(fs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(fs).join(`
`),p.length>0&&(p+=`
`)):(m=[nh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fs).join(`
`),p=[nh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ri?"#define TONE_MAPPING":"",e.toneMapping!==ri?Jt.tonemapping_pars_fragment:"",e.toneMapping!==ri?o1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,s1("linearToOutputTexel",e.outputColorSpace),a1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(fs).join(`
`)),o=Uc(o),o=Qu(o,e),o=th(o,e),a=Uc(a),a=Qu(a,e),a=th(a,e),o=eh(o),a=eh(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Ml?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ml?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const _=y+m+o,x=y+p+a,C=ju(r,r.VERTEX_SHADER,_),T=ju(r,r.FRAGMENT_SHADER,x);r.attachShader(v,C),r.attachShader(v,T),e.index0AttributeName!==void 0?r.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function P(R){if(i.debug.checkShaderErrors){const D=r.getProgramInfoLog(v)||"",B=r.getShaderInfoLog(C)||"",F=r.getShaderInfoLog(T)||"",k=D.trim(),z=B.trim(),et=F.trim();let G=!0,K=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,C,T);else{const nt=Ku(r,C,"vertex"),lt=Ku(r,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+k+`
`+nt+`
`+lt)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(z===""||et==="")&&(K=!1);K&&(R.diagnostics={runnable:G,programLog:k,vertexShader:{log:z,prefix:m},fragmentShader:{log:et,prefix:p}})}r.deleteShader(C),r.deleteShader(T),w=new To(r,v),E=u1(r,v)}let w;this.getUniforms=function(){return w===void 0&&P(this),w};let E;this.getAttributes=function(){return E===void 0&&P(this),E};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(v,e1)),M},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=n1++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=C,this.fragmentShader=T,this}let S1=0;class E1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new b1(t),e.set(t,n)),n}}class b1{constructor(t){this.id=S1++,this.code=t,this.usedTimes=0}}function w1(i,t,e,n,r,s,o){const a=new Ll,c=new E1,l=new Set,u=[],h=r.logarithmicDepthBuffer,d=r.vertexTextures;let f=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(E){return l.add(E),E===0?"uv":`uv${E}`}function m(E,M,R,D,B){const F=D.fog,k=B.geometry,z=E.isMeshStandardMaterial?D.environment:null,et=(E.isMeshStandardMaterial?e:t).get(E.envMap||z),G=et&&et.mapping===Is?et.image.height:null,K=g[E.type];E.precision!==null&&(f=r.getMaxPrecision(E.precision),f!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",f,"instead."));const nt=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,lt=nt!==void 0?nt.length:0;let _t=0;k.morphAttributes.position!==void 0&&(_t=1),k.morphAttributes.normal!==void 0&&(_t=2),k.morphAttributes.color!==void 0&&(_t=3);let Pt,Ot,Rt,$;if(K){const re=Fn[K];Pt=re.vertexShader,Ot=re.fragmentShader}else Pt=E.vertexShader,Ot=E.fragmentShader,c.update(E),Rt=c.getVertexShaderID(E),$=c.getFragmentShaderID(E);const Z=i.getRenderTarget(),W=i.state.buffers.depth.getReversed(),Q=B.isInstancedMesh===!0,at=B.isBatchedMesh===!0,Bt=!!E.map,zt=!!E.matcap,L=!!et,rt=!!E.aoMap,j=!!E.lightMap,tt=!!E.bumpMap,it=!!E.normalMap,dt=!!E.displacementMap,ct=!!E.emissiveMap,V=!!E.metalnessMap,wt=!!E.roughnessMap,bt=E.anisotropy>0,A=E.clearcoat>0,S=E.dispersion>0,N=E.iridescence>0,X=E.sheen>0,st=E.transmission>0,J=bt&&!!E.anisotropyMap,Ut=A&&!!E.clearcoatMap,gt=A&&!!E.clearcoatNormalMap,Lt=A&&!!E.clearcoatRoughnessMap,Dt=N&&!!E.iridescenceMap,ht=N&&!!E.iridescenceThicknessMap,St=X&&!!E.sheenColorMap,Xt=X&&!!E.sheenRoughnessMap,Nt=!!E.specularMap,Mt=!!E.specularColorMap,jt=!!E.specularIntensityMap,U=st&&!!E.transmissionMap,mt=st&&!!E.thicknessMap,vt=!!E.gradientMap,At=!!E.alphaMap,ft=E.alphaTest>0,ot=!!E.alphaHash,It=!!E.extensions;let Zt=ri;E.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Zt=i.toneMapping);const de={shaderID:K,shaderType:E.type,shaderName:E.name,vertexShader:Pt,fragmentShader:Ot,defines:E.defines,customVertexShaderID:Rt,customFragmentShaderID:$,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:f,batching:at,batchingColor:at&&B._colorsTexture!==null,instancing:Q,instancingColor:Q&&B.instanceColor!==null,instancingMorph:Q&&B.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Z===null?i.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:tr,alphaToCoverage:!!E.alphaToCoverage,map:Bt,matcap:zt,envMap:L,envMapMode:L&&et.mapping,envMapCubeUVHeight:G,aoMap:rt,lightMap:j,bumpMap:tt,normalMap:it,displacementMap:d&&dt,emissiveMap:ct,normalMapObjectSpace:it&&E.normalMapType===id,normalMapTangentSpace:it&&E.normalMapType===zs,metalnessMap:V,roughnessMap:wt,anisotropy:bt,anisotropyMap:J,clearcoat:A,clearcoatMap:Ut,clearcoatNormalMap:gt,clearcoatRoughnessMap:Lt,dispersion:S,iridescence:N,iridescenceMap:Dt,iridescenceThicknessMap:ht,sheen:X,sheenColorMap:St,sheenRoughnessMap:Xt,specularMap:Nt,specularColorMap:Mt,specularIntensityMap:jt,transmission:st,transmissionMap:U,thicknessMap:mt,gradientMap:vt,opaque:E.transparent===!1&&E.blending===Zi&&E.alphaToCoverage===!1,alphaMap:At,alphaTest:ft,alphaHash:ot,combine:E.combine,mapUv:Bt&&v(E.map.channel),aoMapUv:rt&&v(E.aoMap.channel),lightMapUv:j&&v(E.lightMap.channel),bumpMapUv:tt&&v(E.bumpMap.channel),normalMapUv:it&&v(E.normalMap.channel),displacementMapUv:dt&&v(E.displacementMap.channel),emissiveMapUv:ct&&v(E.emissiveMap.channel),metalnessMapUv:V&&v(E.metalnessMap.channel),roughnessMapUv:wt&&v(E.roughnessMap.channel),anisotropyMapUv:J&&v(E.anisotropyMap.channel),clearcoatMapUv:Ut&&v(E.clearcoatMap.channel),clearcoatNormalMapUv:gt&&v(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Lt&&v(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Dt&&v(E.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&v(E.iridescenceThicknessMap.channel),sheenColorMapUv:St&&v(E.sheenColorMap.channel),sheenRoughnessMapUv:Xt&&v(E.sheenRoughnessMap.channel),specularMapUv:Nt&&v(E.specularMap.channel),specularColorMapUv:Mt&&v(E.specularColorMap.channel),specularIntensityMapUv:jt&&v(E.specularIntensityMap.channel),transmissionMapUv:U&&v(E.transmissionMap.channel),thicknessMapUv:mt&&v(E.thicknessMap.channel),alphaMapUv:At&&v(E.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(it||bt),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!k.attributes.uv&&(Bt||At),fog:!!F,useFog:E.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:E.flatShading===!0&&E.wireframe===!1,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:W,skinning:B.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:_t,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Zt,decodeVideoTexture:Bt&&E.map.isVideoTexture===!0&&ee.getTransfer(E.map.colorSpace)===oe,decodeVideoTextureEmissive:ct&&E.emissiveMap.isVideoTexture===!0&&ee.getTransfer(E.emissiveMap.colorSpace)===oe,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===He,flipSided:E.side===ze,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:It&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(It&&E.extensions.multiDraw===!0||at)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return de.vertexUv1s=l.has(1),de.vertexUv2s=l.has(2),de.vertexUv3s=l.has(3),l.clear(),de}function p(E){const M=[];if(E.shaderID?M.push(E.shaderID):(M.push(E.customVertexShaderID),M.push(E.customFragmentShaderID)),E.defines!==void 0)for(const R in E.defines)M.push(R),M.push(E.defines[R]);return E.isRawShaderMaterial===!1&&(y(M,E),_(M,E),M.push(i.outputColorSpace)),M.push(E.customProgramCacheKey),M.join()}function y(E,M){E.push(M.precision),E.push(M.outputColorSpace),E.push(M.envMapMode),E.push(M.envMapCubeUVHeight),E.push(M.mapUv),E.push(M.alphaMapUv),E.push(M.lightMapUv),E.push(M.aoMapUv),E.push(M.bumpMapUv),E.push(M.normalMapUv),E.push(M.displacementMapUv),E.push(M.emissiveMapUv),E.push(M.metalnessMapUv),E.push(M.roughnessMapUv),E.push(M.anisotropyMapUv),E.push(M.clearcoatMapUv),E.push(M.clearcoatNormalMapUv),E.push(M.clearcoatRoughnessMapUv),E.push(M.iridescenceMapUv),E.push(M.iridescenceThicknessMapUv),E.push(M.sheenColorMapUv),E.push(M.sheenRoughnessMapUv),E.push(M.specularMapUv),E.push(M.specularColorMapUv),E.push(M.specularIntensityMapUv),E.push(M.transmissionMapUv),E.push(M.thicknessMapUv),E.push(M.combine),E.push(M.fogExp2),E.push(M.sizeAttenuation),E.push(M.morphTargetsCount),E.push(M.morphAttributeCount),E.push(M.numDirLights),E.push(M.numPointLights),E.push(M.numSpotLights),E.push(M.numSpotLightMaps),E.push(M.numHemiLights),E.push(M.numRectAreaLights),E.push(M.numDirLightShadows),E.push(M.numPointLightShadows),E.push(M.numSpotLightShadows),E.push(M.numSpotLightShadowsWithMaps),E.push(M.numLightProbes),E.push(M.shadowMapType),E.push(M.toneMapping),E.push(M.numClippingPlanes),E.push(M.numClipIntersection),E.push(M.depthPacking)}function _(E,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),E.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),E.push(a.mask)}function x(E){const M=g[E.type];let R;if(M){const D=Fn[M];R=Zd.clone(D.uniforms)}else R=E.uniforms;return R}function C(E,M){let R;for(let D=0,B=u.length;D<B;D++){const F=u[D];if(F.cacheKey===M){R=F,++R.usedTimes;break}}return R===void 0&&(R=new y1(i,M,E,s),u.push(R)),R}function T(E){if(--E.usedTimes===0){const M=u.indexOf(E);u[M]=u[u.length-1],u.pop(),E.destroy()}}function P(E){c.remove(E)}function w(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:C,releaseProgram:T,releaseShaderCache:P,programs:u,dispose:w}}function T1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,c){i.get(o)[a]=c}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function A1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function ih(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function rh(){const i=[];let t=0;const e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function o(h,d,f,g,v,m){let p=i[t];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:g,renderOrder:h.renderOrder,z:v,group:m},i[t]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=v,p.group=m),t++,p}function a(h,d,f,g,v,m){const p=o(h,d,f,g,v,m);f.transmission>0?n.push(p):f.transparent===!0?r.push(p):e.push(p)}function c(h,d,f,g,v,m){const p=o(h,d,f,g,v,m);f.transmission>0?n.unshift(p):f.transparent===!0?r.unshift(p):e.unshift(p)}function l(h,d){e.length>1&&e.sort(h||A1),n.length>1&&n.sort(d||ih),r.length>1&&r.sort(d||ih)}function u(){for(let h=t,d=i.length;h<d;h++){const f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:a,unshift:c,finish:u,sort:l}}function R1(){let i=new WeakMap;function t(n,r){const s=i.get(n);let o;return s===void 0?(o=new rh,i.set(n,[o])):r>=s.length?(o=new rh,s.push(o)):o=s[r],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function C1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Vt};break;case"SpotLight":e={position:new I,direction:new I,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function P1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let L1=0;function D1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function I1(i){const t=new C1,e=P1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);const r=new I,s=new te,o=new te;function a(l){let u=0,h=0,d=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,y=0,_=0,x=0,C=0,T=0,P=0;l.sort(D1);for(let E=0,M=l.length;E<M;E++){const R=l[E],D=R.color,B=R.intensity,F=R.distance,k=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=D.r*B,h+=D.g*B,d+=D.b*B;else if(R.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(R.sh.coefficients[z],B);P++}else if(R.isDirectionalLight){const z=t.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const et=R.shadow,G=e.get(R);G.shadowIntensity=et.intensity,G.shadowBias=et.bias,G.shadowNormalBias=et.normalBias,G.shadowRadius=et.radius,G.shadowMapSize=et.mapSize,n.directionalShadow[f]=G,n.directionalShadowMap[f]=k,n.directionalShadowMatrix[f]=R.shadow.matrix,y++}n.directional[f]=z,f++}else if(R.isSpotLight){const z=t.get(R);z.position.setFromMatrixPosition(R.matrixWorld),z.color.copy(D).multiplyScalar(B),z.distance=F,z.coneCos=Math.cos(R.angle),z.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),z.decay=R.decay,n.spot[v]=z;const et=R.shadow;if(R.map&&(n.spotLightMap[C]=R.map,C++,et.updateMatrices(R),R.castShadow&&T++),n.spotLightMatrix[v]=et.matrix,R.castShadow){const G=e.get(R);G.shadowIntensity=et.intensity,G.shadowBias=et.bias,G.shadowNormalBias=et.normalBias,G.shadowRadius=et.radius,G.shadowMapSize=et.mapSize,n.spotShadow[v]=G,n.spotShadowMap[v]=k,x++}v++}else if(R.isRectAreaLight){const z=t.get(R);z.color.copy(D).multiplyScalar(B),z.halfWidth.set(R.width*.5,0,0),z.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=z,m++}else if(R.isPointLight){const z=t.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),z.distance=R.distance,z.decay=R.decay,R.castShadow){const et=R.shadow,G=e.get(R);G.shadowIntensity=et.intensity,G.shadowBias=et.bias,G.shadowNormalBias=et.normalBias,G.shadowRadius=et.radius,G.shadowMapSize=et.mapSize,G.shadowCameraNear=et.camera.near,G.shadowCameraFar=et.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=k,n.pointShadowMatrix[g]=R.shadow.matrix,_++}n.point[g]=z,g++}else if(R.isHemisphereLight){const z=t.get(R);z.skyColor.copy(R.color).multiplyScalar(B),z.groundColor.copy(R.groundColor).multiplyScalar(B),n.hemi[p]=z,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xt.LTC_FLOAT_1,n.rectAreaLTC2=xt.LTC_FLOAT_2):(n.rectAreaLTC1=xt.LTC_HALF_1,n.rectAreaLTC2=xt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;const w=n.hash;(w.directionalLength!==f||w.pointLength!==g||w.spotLength!==v||w.rectAreaLength!==m||w.hemiLength!==p||w.numDirectionalShadows!==y||w.numPointShadows!==_||w.numSpotShadows!==x||w.numSpotMaps!==C||w.numLightProbes!==P)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=x+C-T,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=P,w.directionalLength=f,w.pointLength=g,w.spotLength=v,w.rectAreaLength=m,w.hemiLength=p,w.numDirectionalShadows=y,w.numPointShadows=_,w.numSpotShadows=x,w.numSpotMaps=C,w.numLightProbes=P,n.version=L1++)}function c(l,u){let h=0,d=0,f=0,g=0,v=0;const m=u.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){const _=l[p];if(_.isDirectionalLight){const x=n.directional[h];x.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(m),h++}else if(_.isSpotLight){const x=n.spot[f];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(m),f++}else if(_.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),o.identity(),s.copy(_.matrixWorld),s.premultiply(m),o.extractRotation(s),x.halfWidth.set(_.width*.5,0,0),x.halfHeight.set(0,_.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){const x=n.point[d];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:n}}function sh(i){const t=new I1(i),e=[],n=[];function r(u){l.camera=u,e.length=0,n.length=0}function s(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function U1(i){let t=new WeakMap;function e(r,s=0){const o=t.get(r);let a;return o===void 0?(a=new sh(i),t.set(r,[a])):s>=o.length?(a=new sh(i),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const N1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,F1=`uniform sampler2D shadow_pass;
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
}`;function O1(i,t,e){let n=new dc;const r=new ut,s=new ut,o=new he,a=new Eu({depthPacking:gl}),c=new Vp,l={},u=e.maxTextureSize,h={[ni]:ze,[ze]:ni,[He]:He},d=new Ze({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:N1,fragmentShader:F1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new ae;g.setAttribute("position",new Re(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Ee(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rl;let p=this.type;this.render=function(T,P,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const E=i.getRenderTarget(),M=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),D=i.state;D.setBlending(ii),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const B=p!==kn&&this.type===kn,F=p===kn&&this.type!==kn;for(let k=0,z=T.length;k<z;k++){const et=T[k],G=et.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",et,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;r.copy(G.mapSize);const K=G.getFrameExtents();if(r.multiply(K),s.copy(G.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/K.x),r.x=s.x*K.x,G.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/K.y),r.y=s.y*K.y,G.mapSize.y=s.y)),G.map===null||B===!0||F===!0){const lt=this.type!==kn?{minFilter:rn,magFilter:rn}:{};G.map!==null&&G.map.dispose(),G.map=new oi(r.x,r.y,lt),G.map.texture.name=et.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();const nt=G.getViewportCount();for(let lt=0;lt<nt;lt++){const _t=G.getViewport(lt);o.set(s.x*_t.x,s.y*_t.y,s.x*_t.z,s.y*_t.w),D.viewport(o),G.updateMatrices(et,lt),n=G.getFrustum(),x(P,w,G.camera,et,this.type)}G.isPointLightShadow!==!0&&this.type===kn&&y(G,w),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(E,M,R)};function y(T,P){const w=t.update(v);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new oi(r.x,r.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(P,null,w,d,v,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(P,null,w,f,v,null)}function _(T,P,w,E){let M=null;const R=w.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)M=R;else if(M=w.isPointLight===!0?c:a,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){const D=M.uuid,B=P.uuid;let F=l[D];F===void 0&&(F={},l[D]=F);let k=F[B];k===void 0&&(k=M.clone(),F[B]=k,P.addEventListener("dispose",C)),M=k}if(M.visible=P.visible,M.wireframe=P.wireframe,E===kn?M.side=P.shadowSide!==null?P.shadowSide:P.side:M.side=P.shadowSide!==null?P.shadowSide:h[P.side],M.alphaMap=P.alphaMap,M.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,M.map=P.map,M.clipShadows=P.clipShadows,M.clippingPlanes=P.clippingPlanes,M.clipIntersection=P.clipIntersection,M.displacementMap=P.displacementMap,M.displacementScale=P.displacementScale,M.displacementBias=P.displacementBias,M.wireframeLinewidth=P.wireframeLinewidth,M.linewidth=P.linewidth,w.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const D=i.properties.get(M);D.light=w}return M}function x(T,P,w,E,M){if(T.visible===!1)return;if(T.layers.test(P.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===kn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,T.matrixWorld);const B=t.update(T),F=T.material;if(Array.isArray(F)){const k=B.groups;for(let z=0,et=k.length;z<et;z++){const G=k[z],K=F[G.materialIndex];if(K&&K.visible){const nt=_(T,K,E,M);T.onBeforeShadow(i,T,P,w,B,nt,G),i.renderBufferDirect(w,null,B,nt,T,G),T.onAfterShadow(i,T,P,w,B,nt,G)}}}else if(F.visible){const k=_(T,F,E,M);T.onBeforeShadow(i,T,P,w,B,k,null),i.renderBufferDirect(w,null,B,k,T,null),T.onAfterShadow(i,T,P,w,B,k,null)}}const D=T.children;for(let B=0,F=D.length;B<F;B++)x(D[B],P,w,E,M)}function C(T){T.target.removeEventListener("dispose",C);for(const w in l){const E=l[w],M=T.target.uuid;M in E&&(E[M].dispose(),delete E[M])}}}const B1={[Jo]:Ko,[Qo]:na,[ta]:ia,[ji]:ea,[Ko]:Jo,[na]:Qo,[ia]:ta,[ea]:ji};function z1(i,t){function e(){let U=!1;const mt=new he;let vt=null;const At=new he(0,0,0,0);return{setMask:function(ft){vt!==ft&&!U&&(i.colorMask(ft,ft,ft,ft),vt=ft)},setLocked:function(ft){U=ft},setClear:function(ft,ot,It,Zt,de){de===!0&&(ft*=Zt,ot*=Zt,It*=Zt),mt.set(ft,ot,It,Zt),At.equals(mt)===!1&&(i.clearColor(ft,ot,It,Zt),At.copy(mt))},reset:function(){U=!1,vt=null,At.set(-1,0,0,0)}}}function n(){let U=!1,mt=!1,vt=null,At=null,ft=null;return{setReversed:function(ot){if(mt!==ot){const It=t.get("EXT_clip_control");ot?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT),mt=ot;const Zt=ft;ft=null,this.setClear(Zt)}},getReversed:function(){return mt},setTest:function(ot){ot?Z(i.DEPTH_TEST):W(i.DEPTH_TEST)},setMask:function(ot){vt!==ot&&!U&&(i.depthMask(ot),vt=ot)},setFunc:function(ot){if(mt&&(ot=B1[ot]),At!==ot){switch(ot){case Jo:i.depthFunc(i.NEVER);break;case Ko:i.depthFunc(i.ALWAYS);break;case Qo:i.depthFunc(i.LESS);break;case ji:i.depthFunc(i.LEQUAL);break;case ta:i.depthFunc(i.EQUAL);break;case ea:i.depthFunc(i.GEQUAL);break;case na:i.depthFunc(i.GREATER);break;case ia:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}At=ot}},setLocked:function(ot){U=ot},setClear:function(ot){ft!==ot&&(mt&&(ot=1-ot),i.clearDepth(ot),ft=ot)},reset:function(){U=!1,vt=null,At=null,ft=null,mt=!1}}}function r(){let U=!1,mt=null,vt=null,At=null,ft=null,ot=null,It=null,Zt=null,de=null;return{setTest:function(re){U||(re?Z(i.STENCIL_TEST):W(i.STENCIL_TEST))},setMask:function(re){mt!==re&&!U&&(i.stencilMask(re),mt=re)},setFunc:function(re,ei,Hn){(vt!==re||At!==ei||ft!==Hn)&&(i.stencilFunc(re,ei,Hn),vt=re,At=ei,ft=Hn)},setOp:function(re,ei,Hn){(ot!==re||It!==ei||Zt!==Hn)&&(i.stencilOp(re,ei,Hn),ot=re,It=ei,Zt=Hn)},setLocked:function(re){U=re},setClear:function(re){de!==re&&(i.clearStencil(re),de=re)},reset:function(){U=!1,mt=null,vt=null,At=null,ft=null,ot=null,It=null,Zt=null,de=null}}}const s=new e,o=new n,a=new r,c=new WeakMap,l=new WeakMap;let u={},h={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,y=null,_=null,x=null,C=null,T=null,P=new Vt(0,0,0),w=0,E=!1,M=null,R=null,D=null,B=null,F=null;const k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,et=0;const G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(G)[1]),z=et>=1):G.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),z=et>=2);let K=null,nt={};const lt=i.getParameter(i.SCISSOR_BOX),_t=i.getParameter(i.VIEWPORT),Pt=new he().fromArray(lt),Ot=new he().fromArray(_t);function Rt(U,mt,vt,At){const ft=new Uint8Array(4),ot=i.createTexture();i.bindTexture(U,ot),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let It=0;It<vt;It++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(mt,0,i.RGBA,1,1,At,0,i.RGBA,i.UNSIGNED_BYTE,ft):i.texImage2D(mt+It,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ft);return ot}const $={};$[i.TEXTURE_2D]=Rt(i.TEXTURE_2D,i.TEXTURE_2D,1),$[i.TEXTURE_CUBE_MAP]=Rt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[i.TEXTURE_2D_ARRAY]=Rt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$[i.TEXTURE_3D]=Rt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Z(i.DEPTH_TEST),o.setFunc(ji),tt(!1),it(il),Z(i.CULL_FACE),rt(ii);function Z(U){u[U]!==!0&&(i.enable(U),u[U]=!0)}function W(U){u[U]!==!1&&(i.disable(U),u[U]=!1)}function Q(U,mt){return h[U]!==mt?(i.bindFramebuffer(U,mt),h[U]=mt,U===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=mt),U===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=mt),!0):!1}function at(U,mt){let vt=f,At=!1;if(U){vt=d.get(mt),vt===void 0&&(vt=[],d.set(mt,vt));const ft=U.textures;if(vt.length!==ft.length||vt[0]!==i.COLOR_ATTACHMENT0){for(let ot=0,It=ft.length;ot<It;ot++)vt[ot]=i.COLOR_ATTACHMENT0+ot;vt.length=ft.length,At=!0}}else vt[0]!==i.BACK&&(vt[0]=i.BACK,At=!0);At&&i.drawBuffers(vt)}function Bt(U){return g!==U?(i.useProgram(U),g=U,!0):!1}const zt={[Ei]:i.FUNC_ADD,[Rf]:i.FUNC_SUBTRACT,[Cf]:i.FUNC_REVERSE_SUBTRACT};zt[Pf]=i.MIN,zt[Lf]=i.MAX;const L={[Df]:i.ZERO,[If]:i.ONE,[Uf]:i.SRC_COLOR,[Zo]:i.SRC_ALPHA,[Hf]:i.SRC_ALPHA_SATURATE,[Bf]:i.DST_COLOR,[Ff]:i.DST_ALPHA,[Nf]:i.ONE_MINUS_SRC_COLOR,[jo]:i.ONE_MINUS_SRC_ALPHA,[zf]:i.ONE_MINUS_DST_COLOR,[Of]:i.ONE_MINUS_DST_ALPHA,[kf]:i.CONSTANT_COLOR,[Vf]:i.ONE_MINUS_CONSTANT_COLOR,[Gf]:i.CONSTANT_ALPHA,[Wf]:i.ONE_MINUS_CONSTANT_ALPHA};function rt(U,mt,vt,At,ft,ot,It,Zt,de,re){if(U===ii){v===!0&&(W(i.BLEND),v=!1);return}if(v===!1&&(Z(i.BLEND),v=!0),U!==Af){if(U!==m||re!==E){if((p!==Ei||x!==Ei)&&(i.blendEquation(i.FUNC_ADD),p=Ei,x=Ei),re)switch(U){case Zi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fr:i.blendFunc(i.ONE,i.ONE);break;case ol:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case al:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Zi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ol:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case al:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}y=null,_=null,C=null,T=null,P.set(0,0,0),w=0,m=U,E=re}return}ft=ft||mt,ot=ot||vt,It=It||At,(mt!==p||ft!==x)&&(i.blendEquationSeparate(zt[mt],zt[ft]),p=mt,x=ft),(vt!==y||At!==_||ot!==C||It!==T)&&(i.blendFuncSeparate(L[vt],L[At],L[ot],L[It]),y=vt,_=At,C=ot,T=It),(Zt.equals(P)===!1||de!==w)&&(i.blendColor(Zt.r,Zt.g,Zt.b,de),P.copy(Zt),w=de),m=U,E=!1}function j(U,mt){U.side===He?W(i.CULL_FACE):Z(i.CULL_FACE);let vt=U.side===ze;mt&&(vt=!vt),tt(vt),U.blending===Zi&&U.transparent===!1?rt(ii):rt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),s.setMask(U.colorWrite);const At=U.stencilWrite;a.setTest(At),At&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ct(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Z(i.SAMPLE_ALPHA_TO_COVERAGE):W(i.SAMPLE_ALPHA_TO_COVERAGE)}function tt(U){M!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),M=U)}function it(U){U!==wf?(Z(i.CULL_FACE),U!==R&&(U===il?i.cullFace(i.BACK):U===Tf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):W(i.CULL_FACE),R=U}function dt(U){U!==D&&(z&&i.lineWidth(U),D=U)}function ct(U,mt,vt){U?(Z(i.POLYGON_OFFSET_FILL),(B!==mt||F!==vt)&&(i.polygonOffset(mt,vt),B=mt,F=vt)):W(i.POLYGON_OFFSET_FILL)}function V(U){U?Z(i.SCISSOR_TEST):W(i.SCISSOR_TEST)}function wt(U){U===void 0&&(U=i.TEXTURE0+k-1),K!==U&&(i.activeTexture(U),K=U)}function bt(U,mt,vt){vt===void 0&&(K===null?vt=i.TEXTURE0+k-1:vt=K);let At=nt[vt];At===void 0&&(At={type:void 0,texture:void 0},nt[vt]=At),(At.type!==U||At.texture!==mt)&&(K!==vt&&(i.activeTexture(vt),K=vt),i.bindTexture(U,mt||$[U]),At.type=U,At.texture=mt)}function A(){const U=nt[K];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function S(){try{i.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function N(){try{i.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function X(){try{i.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function st(){try{i.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function J(){try{i.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ut(){try{i.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function gt(){try{i.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Lt(){try{i.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Dt(){try{i.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ht(){try{i.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function St(U){Pt.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),Pt.copy(U))}function Xt(U){Ot.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),Ot.copy(U))}function Nt(U,mt){let vt=l.get(mt);vt===void 0&&(vt=new WeakMap,l.set(mt,vt));let At=vt.get(U);At===void 0&&(At=i.getUniformBlockIndex(mt,U.name),vt.set(U,At))}function Mt(U,mt){const At=l.get(mt).get(U);c.get(mt)!==At&&(i.uniformBlockBinding(mt,At,U.__bindingPointIndex),c.set(mt,At))}function jt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},K=null,nt={},h={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,y=null,_=null,x=null,C=null,T=null,P=new Vt(0,0,0),w=0,E=!1,M=null,R=null,D=null,B=null,F=null,Pt.set(0,0,i.canvas.width,i.canvas.height),Ot.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:Z,disable:W,bindFramebuffer:Q,drawBuffers:at,useProgram:Bt,setBlending:rt,setMaterial:j,setFlipSided:tt,setCullFace:it,setLineWidth:dt,setPolygonOffset:ct,setScissorTest:V,activeTexture:wt,bindTexture:bt,unbindTexture:A,compressedTexImage2D:S,compressedTexImage3D:N,texImage2D:Dt,texImage3D:ht,updateUBOMapping:Nt,uniformBlockBinding:Mt,texStorage2D:gt,texStorage3D:Lt,texSubImage2D:X,texSubImage3D:st,compressedTexSubImage2D:J,compressedTexSubImage3D:Ut,scissor:St,viewport:Xt,reset:jt}}function H1(i,t,e,n,r,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ut,u=new WeakMap;let h;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,S){return f?new OffscreenCanvas(A,S):Vs("canvas")}function v(A,S,N){let X=1;const st=bt(A);if((st.width>N||st.height>N)&&(X=N/Math.max(st.width,st.height)),X<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const J=Math.floor(X*st.width),Ut=Math.floor(X*st.height);h===void 0&&(h=g(J,Ut));const gt=S?g(J,Ut):h;return gt.width=J,gt.height=Ut,gt.getContext("2d").drawImage(A,0,0,J,Ut),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+J+"x"+Ut+")."),gt}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),A;return A}function m(A){return A.generateMipmaps}function p(A){i.generateMipmap(A)}function y(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(A,S,N,X,st=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let J=S;if(S===i.RED&&(N===i.FLOAT&&(J=i.R32F),N===i.HALF_FLOAT&&(J=i.R16F),N===i.UNSIGNED_BYTE&&(J=i.R8)),S===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(J=i.R8UI),N===i.UNSIGNED_SHORT&&(J=i.R16UI),N===i.UNSIGNED_INT&&(J=i.R32UI),N===i.BYTE&&(J=i.R8I),N===i.SHORT&&(J=i.R16I),N===i.INT&&(J=i.R32I)),S===i.RG&&(N===i.FLOAT&&(J=i.RG32F),N===i.HALF_FLOAT&&(J=i.RG16F),N===i.UNSIGNED_BYTE&&(J=i.RG8)),S===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(J=i.RG8UI),N===i.UNSIGNED_SHORT&&(J=i.RG16UI),N===i.UNSIGNED_INT&&(J=i.RG32UI),N===i.BYTE&&(J=i.RG8I),N===i.SHORT&&(J=i.RG16I),N===i.INT&&(J=i.RG32I)),S===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(J=i.RGB8UI),N===i.UNSIGNED_SHORT&&(J=i.RGB16UI),N===i.UNSIGNED_INT&&(J=i.RGB32UI),N===i.BYTE&&(J=i.RGB8I),N===i.SHORT&&(J=i.RGB16I),N===i.INT&&(J=i.RGB32I)),S===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),N===i.UNSIGNED_INT&&(J=i.RGBA32UI),N===i.BYTE&&(J=i.RGBA8I),N===i.SHORT&&(J=i.RGBA16I),N===i.INT&&(J=i.RGBA32I)),S===i.RGB&&(N===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),N===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),S===i.RGBA){const Ut=st?Hs:ee.getTransfer(X);N===i.FLOAT&&(J=i.RGBA32F),N===i.HALF_FLOAT&&(J=i.RGBA16F),N===i.UNSIGNED_BYTE&&(J=Ut===oe?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function x(A,S){let N;return A?S===null||S===wi||S===zr?N=i.DEPTH24_STENCIL8:S===Dn?N=i.DEPTH32F_STENCIL8:S===Or&&(N=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===wi||S===zr?N=i.DEPTH_COMPONENT24:S===Dn?N=i.DEPTH_COMPONENT32F:S===Or&&(N=i.DEPTH_COMPONENT16),N}function C(A,S){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==rn&&A.minFilter!==Xe?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function T(A){const S=A.target;S.removeEventListener("dispose",T),w(S),S.isVideoTexture&&u.delete(S)}function P(A){const S=A.target;S.removeEventListener("dispose",P),M(S)}function w(A){const S=n.get(A);if(S.__webglInit===void 0)return;const N=A.source,X=d.get(N);if(X){const st=X[S.__cacheKey];st.usedTimes--,st.usedTimes===0&&E(A),Object.keys(X).length===0&&d.delete(N)}n.remove(A)}function E(A){const S=n.get(A);i.deleteTexture(S.__webglTexture);const N=A.source,X=d.get(N);delete X[S.__cacheKey],o.memory.textures--}function M(A){const S=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(S.__webglFramebuffer[X]))for(let st=0;st<S.__webglFramebuffer[X].length;st++)i.deleteFramebuffer(S.__webglFramebuffer[X][st]);else i.deleteFramebuffer(S.__webglFramebuffer[X]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[X])}else{if(Array.isArray(S.__webglFramebuffer))for(let X=0;X<S.__webglFramebuffer.length;X++)i.deleteFramebuffer(S.__webglFramebuffer[X]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let X=0;X<S.__webglColorRenderbuffer.length;X++)S.__webglColorRenderbuffer[X]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[X]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const N=A.textures;for(let X=0,st=N.length;X<st;X++){const J=n.get(N[X]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),o.memory.textures--),n.remove(N[X])}n.remove(A)}let R=0;function D(){R=0}function B(){const A=R;return A>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+r.maxTextures),R+=1,A}function F(A){const S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function k(A,S){const N=n.get(A);if(A.isVideoTexture&&V(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&N.__version!==A.version){const X=A.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(N,A,S);return}}else A.isExternalTexture&&(N.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+S)}function z(A,S){const N=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&N.__version!==A.version){$(N,A,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+S)}function et(A,S){const N=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&N.__version!==A.version){$(N,A,S);return}e.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+S)}function G(A,S){const N=n.get(A);if(A.version>0&&N.__version!==A.version){Z(N,A,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+S)}const K={[Qi]:i.REPEAT,[bi]:i.CLAMP_TO_EDGE,[oa]:i.MIRRORED_REPEAT},nt={[rn]:i.NEAREST,[td]:i.NEAREST_MIPMAP_NEAREST,[Us]:i.NEAREST_MIPMAP_LINEAR,[Xe]:i.LINEAR,[aa]:i.LINEAR_MIPMAP_NEAREST,[Vn]:i.LINEAR_MIPMAP_LINEAR},lt={[rd]:i.NEVER,[ud]:i.ALWAYS,[sd]:i.LESS,[_l]:i.LEQUAL,[od]:i.EQUAL,[ld]:i.GEQUAL,[ad]:i.GREATER,[cd]:i.NOTEQUAL};function _t(A,S){if(S.type===Dn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Xe||S.magFilter===aa||S.magFilter===Us||S.magFilter===Vn||S.minFilter===Xe||S.minFilter===aa||S.minFilter===Us||S.minFilter===Vn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,K[S.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,K[S.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,K[S.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,nt[S.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,nt[S.minFilter]),S.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,lt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===rn||S.minFilter!==Us&&S.minFilter!==Vn||S.type===Dn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const N=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Pt(A,S){let N=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",T));const X=S.source;let st=d.get(X);st===void 0&&(st={},d.set(X,st));const J=F(S);if(J!==A.__cacheKey){st[J]===void 0&&(st[J]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,N=!0),st[J].usedTimes++;const Ut=st[A.__cacheKey];Ut!==void 0&&(st[A.__cacheKey].usedTimes--,Ut.usedTimes===0&&E(S)),A.__cacheKey=J,A.__webglTexture=st[J].texture}return N}function Ot(A,S,N){return Math.floor(Math.floor(A/N)/S)}function Rt(A,S,N,X){const J=A.updateRanges;if(J.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,N,X,S.data);else{J.sort((ht,St)=>ht.start-St.start);let Ut=0;for(let ht=1;ht<J.length;ht++){const St=J[Ut],Xt=J[ht],Nt=St.start+St.count,Mt=Ot(Xt.start,S.width,4),jt=Ot(St.start,S.width,4);Xt.start<=Nt+1&&Mt===jt&&Ot(Xt.start+Xt.count-1,S.width,4)===Mt?St.count=Math.max(St.count,Xt.start+Xt.count-St.start):(++Ut,J[Ut]=Xt)}J.length=Ut+1;const gt=i.getParameter(i.UNPACK_ROW_LENGTH),Lt=i.getParameter(i.UNPACK_SKIP_PIXELS),Dt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let ht=0,St=J.length;ht<St;ht++){const Xt=J[ht],Nt=Math.floor(Xt.start/4),Mt=Math.ceil(Xt.count/4),jt=Nt%S.width,U=Math.floor(Nt/S.width),mt=Mt,vt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,jt),i.pixelStorei(i.UNPACK_SKIP_ROWS,U),e.texSubImage2D(i.TEXTURE_2D,0,jt,U,mt,vt,N,X,S.data)}A.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,gt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Lt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Dt)}}function $(A,S,N){let X=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(X=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(X=i.TEXTURE_3D);const st=Pt(A,S),J=S.source;e.bindTexture(X,A.__webglTexture,i.TEXTURE0+N);const Ut=n.get(J);if(J.version!==Ut.__version||st===!0){e.activeTexture(i.TEXTURE0+N);const gt=ee.getPrimaries(ee.workingColorSpace),Lt=S.colorSpace===si?null:ee.getPrimaries(S.colorSpace),Dt=S.colorSpace===si||gt===Lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);let ht=v(S.image,!1,r.maxTextureSize);ht=wt(S,ht);const St=s.convert(S.format,S.colorSpace),Xt=s.convert(S.type);let Nt=_(S.internalFormat,St,Xt,S.colorSpace,S.isVideoTexture);_t(X,S);let Mt;const jt=S.mipmaps,U=S.isVideoTexture!==!0,mt=Ut.__version===void 0||st===!0,vt=J.dataReady,At=C(S,ht);if(S.isDepthTexture)Nt=x(S.format===kr,S.type),mt&&(U?e.texStorage2D(i.TEXTURE_2D,1,Nt,ht.width,ht.height):e.texImage2D(i.TEXTURE_2D,0,Nt,ht.width,ht.height,0,St,Xt,null));else if(S.isDataTexture)if(jt.length>0){U&&mt&&e.texStorage2D(i.TEXTURE_2D,At,Nt,jt[0].width,jt[0].height);for(let ft=0,ot=jt.length;ft<ot;ft++)Mt=jt[ft],U?vt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,Mt.width,Mt.height,St,Xt,Mt.data):e.texImage2D(i.TEXTURE_2D,ft,Nt,Mt.width,Mt.height,0,St,Xt,Mt.data);S.generateMipmaps=!1}else U?(mt&&e.texStorage2D(i.TEXTURE_2D,At,Nt,ht.width,ht.height),vt&&Rt(S,ht,St,Xt)):e.texImage2D(i.TEXTURE_2D,0,Nt,ht.width,ht.height,0,St,Xt,ht.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){U&&mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,Nt,jt[0].width,jt[0].height,ht.depth);for(let ft=0,ot=jt.length;ft<ot;ft++)if(Mt=jt[ft],S.format!==En)if(St!==null)if(U){if(vt)if(S.layerUpdates.size>0){const It=Pu(Mt.width,Mt.height,S.format,S.type);for(const Zt of S.layerUpdates){const de=Mt.data.subarray(Zt*It/Mt.data.BYTES_PER_ELEMENT,(Zt+1)*It/Mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,Zt,Mt.width,Mt.height,1,St,de)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,Mt.width,Mt.height,ht.depth,St,Mt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ft,Nt,Mt.width,Mt.height,ht.depth,0,Mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?vt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,Mt.width,Mt.height,ht.depth,St,Xt,Mt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ft,Nt,Mt.width,Mt.height,ht.depth,0,St,Xt,Mt.data)}else{U&&mt&&e.texStorage2D(i.TEXTURE_2D,At,Nt,jt[0].width,jt[0].height);for(let ft=0,ot=jt.length;ft<ot;ft++)Mt=jt[ft],S.format!==En?St!==null?U?vt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ft,0,0,Mt.width,Mt.height,St,Mt.data):e.compressedTexImage2D(i.TEXTURE_2D,ft,Nt,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?vt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,Mt.width,Mt.height,St,Xt,Mt.data):e.texImage2D(i.TEXTURE_2D,ft,Nt,Mt.width,Mt.height,0,St,Xt,Mt.data)}else if(S.isDataArrayTexture)if(U){if(mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,Nt,ht.width,ht.height,ht.depth),vt)if(S.layerUpdates.size>0){const ft=Pu(ht.width,ht.height,S.format,S.type);for(const ot of S.layerUpdates){const It=ht.data.subarray(ot*ft/ht.data.BYTES_PER_ELEMENT,(ot+1)*ft/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ot,ht.width,ht.height,1,St,Xt,It)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,St,Xt,ht.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Nt,ht.width,ht.height,ht.depth,0,St,Xt,ht.data);else if(S.isData3DTexture)U?(mt&&e.texStorage3D(i.TEXTURE_3D,At,Nt,ht.width,ht.height,ht.depth),vt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,St,Xt,ht.data)):e.texImage3D(i.TEXTURE_3D,0,Nt,ht.width,ht.height,ht.depth,0,St,Xt,ht.data);else if(S.isFramebufferTexture){if(mt)if(U)e.texStorage2D(i.TEXTURE_2D,At,Nt,ht.width,ht.height);else{let ft=ht.width,ot=ht.height;for(let It=0;It<At;It++)e.texImage2D(i.TEXTURE_2D,It,Nt,ft,ot,0,St,Xt,null),ft>>=1,ot>>=1}}else if(jt.length>0){if(U&&mt){const ft=bt(jt[0]);e.texStorage2D(i.TEXTURE_2D,At,Nt,ft.width,ft.height)}for(let ft=0,ot=jt.length;ft<ot;ft++)Mt=jt[ft],U?vt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,St,Xt,Mt):e.texImage2D(i.TEXTURE_2D,ft,Nt,St,Xt,Mt);S.generateMipmaps=!1}else if(U){if(mt){const ft=bt(ht);e.texStorage2D(i.TEXTURE_2D,At,Nt,ft.width,ft.height)}vt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,St,Xt,ht)}else e.texImage2D(i.TEXTURE_2D,0,Nt,St,Xt,ht);m(S)&&p(X),Ut.__version=J.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function Z(A,S,N){if(S.image.length!==6)return;const X=Pt(A,S),st=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+N);const J=n.get(st);if(st.version!==J.__version||X===!0){e.activeTexture(i.TEXTURE0+N);const Ut=ee.getPrimaries(ee.workingColorSpace),gt=S.colorSpace===si?null:ee.getPrimaries(S.colorSpace),Lt=S.colorSpace===si||Ut===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);const Dt=S.isCompressedTexture||S.image[0].isCompressedTexture,ht=S.image[0]&&S.image[0].isDataTexture,St=[];for(let ot=0;ot<6;ot++)!Dt&&!ht?St[ot]=v(S.image[ot],!0,r.maxCubemapSize):St[ot]=ht?S.image[ot].image:S.image[ot],St[ot]=wt(S,St[ot]);const Xt=St[0],Nt=s.convert(S.format,S.colorSpace),Mt=s.convert(S.type),jt=_(S.internalFormat,Nt,Mt,S.colorSpace),U=S.isVideoTexture!==!0,mt=J.__version===void 0||X===!0,vt=st.dataReady;let At=C(S,Xt);_t(i.TEXTURE_CUBE_MAP,S);let ft;if(Dt){U&&mt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,At,jt,Xt.width,Xt.height);for(let ot=0;ot<6;ot++){ft=St[ot].mipmaps;for(let It=0;It<ft.length;It++){const Zt=ft[It];S.format!==En?Nt!==null?U?vt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,It,0,0,Zt.width,Zt.height,Nt,Zt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,It,jt,Zt.width,Zt.height,0,Zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,It,0,0,Zt.width,Zt.height,Nt,Mt,Zt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,It,jt,Zt.width,Zt.height,0,Nt,Mt,Zt.data)}}}else{if(ft=S.mipmaps,U&&mt){ft.length>0&&At++;const ot=bt(St[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,At,jt,ot.width,ot.height)}for(let ot=0;ot<6;ot++)if(ht){U?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,St[ot].width,St[ot].height,Nt,Mt,St[ot].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,jt,St[ot].width,St[ot].height,0,Nt,Mt,St[ot].data);for(let It=0;It<ft.length;It++){const de=ft[It].image[ot].image;U?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,It+1,0,0,de.width,de.height,Nt,Mt,de.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,It+1,jt,de.width,de.height,0,Nt,Mt,de.data)}}else{U?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Nt,Mt,St[ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,jt,Nt,Mt,St[ot]);for(let It=0;It<ft.length;It++){const Zt=ft[It];U?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,It+1,0,0,Nt,Mt,Zt.image[ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,It+1,jt,Nt,Mt,Zt.image[ot])}}}m(S)&&p(i.TEXTURE_CUBE_MAP),J.__version=st.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function W(A,S,N,X,st,J){const Ut=s.convert(N.format,N.colorSpace),gt=s.convert(N.type),Lt=_(N.internalFormat,Ut,gt,N.colorSpace),Dt=n.get(S),ht=n.get(N);if(ht.__renderTarget=S,!Dt.__hasExternalTextures){const St=Math.max(1,S.width>>J),Xt=Math.max(1,S.height>>J);st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?e.texImage3D(st,J,Lt,St,Xt,S.depth,0,Ut,gt,null):e.texImage2D(st,J,Lt,St,Xt,0,Ut,gt,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),ct(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,X,st,ht.__webglTexture,0,dt(S)):(st===i.TEXTURE_2D||st>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,X,st,ht.__webglTexture,J),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Q(A,S,N){if(i.bindRenderbuffer(i.RENDERBUFFER,A),S.depthBuffer){const X=S.depthTexture,st=X&&X.isDepthTexture?X.type:null,J=x(S.stencilBuffer,st),Ut=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=dt(S);ct(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,gt,J,S.width,S.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,gt,J,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,J,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ut,i.RENDERBUFFER,A)}else{const X=S.textures;for(let st=0;st<X.length;st++){const J=X[st],Ut=s.convert(J.format,J.colorSpace),gt=s.convert(J.type),Lt=_(J.internalFormat,Ut,gt,J.colorSpace),Dt=dt(S);N&&ct(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt,Lt,S.width,S.height):ct(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Dt,Lt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Lt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function at(A,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const X=n.get(S.depthTexture);X.__renderTarget=S,(!X.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),k(S.depthTexture,0);const st=X.__webglTexture,J=dt(S);if(S.depthTexture.format===Hr)ct(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,st,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,st,0);else if(S.depthTexture.format===kr)ct(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,st,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function Bt(A){const S=n.get(A),N=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){const X=A.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),X){const st=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,X.removeEventListener("dispose",st)};X.addEventListener("dispose",st),S.__depthDisposeCallback=st}S.__boundDepthTexture=X}if(A.depthTexture&&!S.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");const X=A.texture.mipmaps;X&&X.length>0?at(S.__webglFramebuffer[0],A):at(S.__webglFramebuffer,A)}else if(N){S.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[X]),S.__webglDepthbuffer[X]===void 0)S.__webglDepthbuffer[X]=i.createRenderbuffer(),Q(S.__webglDepthbuffer[X],A,!1);else{const st=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=S.__webglDepthbuffer[X];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,J)}}else{const X=A.texture.mipmaps;if(X&&X.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Q(S.__webglDepthbuffer,A,!1);else{const st=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,J)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function zt(A,S,N){const X=n.get(A);S!==void 0&&W(X.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&Bt(A)}function L(A){const S=A.texture,N=n.get(A),X=n.get(S);A.addEventListener("dispose",P);const st=A.textures,J=A.isWebGLCubeRenderTarget===!0,Ut=st.length>1;if(Ut||(X.__webglTexture===void 0&&(X.__webglTexture=i.createTexture()),X.__version=S.version,o.memory.textures++),J){N.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(S.mipmaps&&S.mipmaps.length>0){N.__webglFramebuffer[gt]=[];for(let Lt=0;Lt<S.mipmaps.length;Lt++)N.__webglFramebuffer[gt][Lt]=i.createFramebuffer()}else N.__webglFramebuffer[gt]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){N.__webglFramebuffer=[];for(let gt=0;gt<S.mipmaps.length;gt++)N.__webglFramebuffer[gt]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(Ut)for(let gt=0,Lt=st.length;gt<Lt;gt++){const Dt=n.get(st[gt]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&ct(A)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let gt=0;gt<st.length;gt++){const Lt=st[gt];N.__webglColorRenderbuffer[gt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[gt]);const Dt=s.convert(Lt.format,Lt.colorSpace),ht=s.convert(Lt.type),St=_(Lt.internalFormat,Dt,ht,Lt.colorSpace,A.isXRRenderTarget===!0),Xt=dt(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Xt,St,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,N.__webglColorRenderbuffer[gt])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),Q(N.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture),_t(i.TEXTURE_CUBE_MAP,S);for(let gt=0;gt<6;gt++)if(S.mipmaps&&S.mipmaps.length>0)for(let Lt=0;Lt<S.mipmaps.length;Lt++)W(N.__webglFramebuffer[gt][Lt],A,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Lt);else W(N.__webglFramebuffer[gt],A,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);m(S)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ut){for(let gt=0,Lt=st.length;gt<Lt;gt++){const Dt=st[gt],ht=n.get(Dt);let St=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(St=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(St,ht.__webglTexture),_t(St,Dt),W(N.__webglFramebuffer,A,Dt,i.COLOR_ATTACHMENT0+gt,St,0),m(Dt)&&p(St)}e.unbindTexture()}else{let gt=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(gt=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(gt,X.__webglTexture),_t(gt,S),S.mipmaps&&S.mipmaps.length>0)for(let Lt=0;Lt<S.mipmaps.length;Lt++)W(N.__webglFramebuffer[Lt],A,S,i.COLOR_ATTACHMENT0,gt,Lt);else W(N.__webglFramebuffer,A,S,i.COLOR_ATTACHMENT0,gt,0);m(S)&&p(gt),e.unbindTexture()}A.depthBuffer&&Bt(A)}function rt(A){const S=A.textures;for(let N=0,X=S.length;N<X;N++){const st=S[N];if(m(st)){const J=y(A),Ut=n.get(st).__webglTexture;e.bindTexture(J,Ut),p(J),e.unbindTexture()}}}const j=[],tt=[];function it(A){if(A.samples>0){if(ct(A)===!1){const S=A.textures,N=A.width,X=A.height;let st=i.COLOR_BUFFER_BIT;const J=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ut=n.get(A),gt=S.length>1;if(gt)for(let Dt=0;Dt<S.length;Dt++)e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer);const Lt=A.texture.mipmaps;Lt&&Lt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let Dt=0;Dt<S.length;Dt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(st|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(st|=i.STENCIL_BUFFER_BIT)),gt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[Dt]);const ht=n.get(S[Dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ht,0)}i.blitFramebuffer(0,0,N,X,0,0,N,X,st,i.NEAREST),c===!0&&(j.length=0,tt.length=0,j.push(i.COLOR_ATTACHMENT0+Dt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(j.push(J),tt.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,tt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,j))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),gt)for(let Dt=0;Dt<S.length;Dt++){e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[Dt]);const ht=n.get(S[Dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.TEXTURE_2D,ht,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){const S=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function dt(A){return Math.min(r.maxSamples,A.samples)}function ct(A){const S=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function V(A){const S=o.render.frame;u.get(A)!==S&&(u.set(A,S),A.update())}function wt(A,S){const N=A.colorSpace,X=A.format,st=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||N!==tr&&N!==si&&(ee.getTransfer(N)===oe?(X!==En||st!==Ln)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),S}function bt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=D,this.setTexture2D=k,this.setTexture2DArray=z,this.setTexture3D=et,this.setTextureCube=G,this.rebindTextures=zt,this.setupRenderTarget=L,this.updateRenderTargetMipmap=rt,this.updateMultisampleRenderTarget=it,this.setupDepthRenderbuffer=Bt,this.setupFrameBufferTexture=W,this.useMultisampledRTT=ct}function k1(i,t){function e(n,r=si){let s;const o=ee.getTransfer(r);if(n===Ln)return i.UNSIGNED_BYTE;if(n===la)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ua)return i.UNSIGNED_SHORT_5_5_5_1;if(n===hl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===fl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ll)return i.BYTE;if(n===ul)return i.SHORT;if(n===Or)return i.UNSIGNED_SHORT;if(n===ca)return i.INT;if(n===wi)return i.UNSIGNED_INT;if(n===Dn)return i.FLOAT;if(n===Br)return i.HALF_FLOAT;if(n===dl)return i.ALPHA;if(n===pl)return i.RGB;if(n===En)return i.RGBA;if(n===Hr)return i.DEPTH_COMPONENT;if(n===kr)return i.DEPTH_STENCIL;if(n===Vr)return i.RED;if(n===ha)return i.RED_INTEGER;if(n===ml)return i.RG;if(n===fa)return i.RG_INTEGER;if(n===da)return i.RGBA_INTEGER;if(n===Ns||n===Fs||n===Os||n===Bs)if(o===oe)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ns)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Fs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Os)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Bs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ns)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Fs)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Os)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Bs)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===pa||n===ma||n===ga||n===va)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===pa)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ma)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ga)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===va)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_a||n===xa||n===Ma)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===_a||n===xa)return o===oe?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Ma)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ya||n===Sa||n===Ea||n===ba||n===wa||n===Ta||n===Aa||n===Ra||n===Ca||n===Pa||n===La||n===Da||n===Ia||n===Ua)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ya)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Sa)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ea)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ba)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wa)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ta)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Aa)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ra)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ca)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Pa)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===La)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Da)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ia)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ua)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Na||n===Fa||n===Oa)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Na)return o===oe?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Fa)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Oa)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ba||n===za||n===Ha||n===ka)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Ba)return s.COMPRESSED_RED_RGTC1_EXT;if(n===za)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ha)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ka)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===zr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const V1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,G1=`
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

}`;class W1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new au(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ze({vertexShader:V1,fragmentShader:G1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ee(new Ni(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class X1 extends nr{constructor(t,e){super();const n=this;let r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,d=null,f=null,g=null;const v=typeof XRWebGLBinding<"u",m=new W1,p={},y=e.getContextAttributes();let _=null,x=null;const C=[],T=[],P=new ut;let w=null;const E=new tn;E.viewport=new he;const M=new tn;M.viewport=new he;const R=[E,M],D=new qp;let B=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let Z=C[$];return Z===void 0&&(Z=new uc,C[$]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function($){let Z=C[$];return Z===void 0&&(Z=new uc,C[$]=Z),Z.getGripSpace()},this.getHand=function($){let Z=C[$];return Z===void 0&&(Z=new uc,C[$]=Z),Z.getHandSpace()};function k($){const Z=T.indexOf($.inputSource);if(Z===-1)return;const W=C[Z];W!==void 0&&(W.update($.inputSource,$.frame,l||o),W.dispatchEvent({type:$.type,data:$.inputSource}))}function z(){r.removeEventListener("select",k),r.removeEventListener("selectstart",k),r.removeEventListener("selectend",k),r.removeEventListener("squeeze",k),r.removeEventListener("squeezestart",k),r.removeEventListener("squeezeend",k),r.removeEventListener("end",z),r.removeEventListener("inputsourceschange",et);for(let $=0;$<C.length;$++){const Z=T[$];Z!==null&&(T[$]=null,C[$].disconnect(Z))}B=null,F=null,m.reset();for(const $ in p)delete p[$];t.setRenderTarget(_),f=null,d=null,h=null,r=null,x=null,Rt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){s=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(r,e)),h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function($){if(r=$,r!==null){if(_=t.getRenderTarget(),r.addEventListener("select",k),r.addEventListener("selectstart",k),r.addEventListener("selectend",k),r.addEventListener("squeeze",k),r.addEventListener("squeezestart",k),r.addEventListener("squeezeend",k),r.addEventListener("end",z),r.addEventListener("inputsourceschange",et),y.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(P),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let W=null,Q=null,at=null;y.depth&&(at=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,W=y.stencil?kr:Hr,Q=y.stencil?zr:wi);const Bt={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(Bt),r.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new oi(d.textureWidth,d.textureHeight,{format:En,type:Ln,depthTexture:new ou(d.textureWidth,d.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,W),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const W={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,e,W),r.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new oi(f.framebufferWidth,f.framebufferHeight,{format:En,type:Ln,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),Rt.setContext(r),Rt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function et($){for(let Z=0;Z<$.removed.length;Z++){const W=$.removed[Z],Q=T.indexOf(W);Q>=0&&(T[Q]=null,C[Q].disconnect(W))}for(let Z=0;Z<$.added.length;Z++){const W=$.added[Z];let Q=T.indexOf(W);if(Q===-1){for(let Bt=0;Bt<C.length;Bt++)if(Bt>=T.length){T.push(W),Q=Bt;break}else if(T[Bt]===null){T[Bt]=W,Q=Bt;break}if(Q===-1)break}const at=C[Q];at&&at.connect(W)}}const G=new I,K=new I;function nt($,Z,W){G.setFromMatrixPosition(Z.matrixWorld),K.setFromMatrixPosition(W.matrixWorld);const Q=G.distanceTo(K),at=Z.projectionMatrix.elements,Bt=W.projectionMatrix.elements,zt=at[14]/(at[10]-1),L=at[14]/(at[10]+1),rt=(at[9]+1)/at[5],j=(at[9]-1)/at[5],tt=(at[8]-1)/at[0],it=(Bt[8]+1)/Bt[0],dt=zt*tt,ct=zt*it,V=Q/(-tt+it),wt=V*-tt;if(Z.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(wt),$.translateZ(V),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),at[10]===-1)$.projectionMatrix.copy(Z.projectionMatrix),$.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{const bt=zt+V,A=L+V,S=dt-wt,N=ct+(Q-wt),X=rt*L/A*bt,st=j*L/A*bt;$.projectionMatrix.makePerspective(S,N,X,st,bt,A),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function lt($,Z){Z===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(Z.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(r===null)return;let Z=$.near,W=$.far;m.texture!==null&&(m.depthNear>0&&(Z=m.depthNear),m.depthFar>0&&(W=m.depthFar)),D.near=M.near=E.near=Z,D.far=M.far=E.far=W,(B!==D.near||F!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),B=D.near,F=D.far),D.layers.mask=$.layers.mask|6,E.layers.mask=D.layers.mask&3,M.layers.mask=D.layers.mask&5;const Q=$.parent,at=D.cameras;lt(D,Q);for(let Bt=0;Bt<at.length;Bt++)lt(at[Bt],Q);at.length===2?nt(D,E,M):D.projectionMatrix.copy(E.projectionMatrix),_t($,D,Q)};function _t($,Z,W){W===null?$.matrix.copy(Z.matrixWorld):($.matrix.copy(W.matrixWorld),$.matrix.invert(),$.matrix.multiply(Z.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(Z.projectionMatrix),$.projectionMatrixInverse.copy(Z.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Wr*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function($){c=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function($){return p[$]};let Pt=null;function Ot($,Z){if(u=Z.getViewerPose(l||o),g=Z,u!==null){const W=u.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let Q=!1;W.length!==D.cameras.length&&(D.cameras.length=0,Q=!0);for(let L=0;L<W.length;L++){const rt=W[L];let j=null;if(f!==null)j=f.getViewport(rt);else{const it=h.getViewSubImage(d,rt);j=it.viewport,L===0&&(t.setRenderTargetTextures(x,it.colorTexture,it.depthStencilTexture),t.setRenderTarget(x))}let tt=R[L];tt===void 0&&(tt=new tn,tt.layers.enable(L),tt.viewport=new he,R[L]=tt),tt.matrix.fromArray(rt.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(rt.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(j.x,j.y,j.width,j.height),L===0&&(D.matrix.copy(tt.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Q===!0&&D.cameras.push(tt)}const at=r.enabledFeatures;if(at&&at.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){h=n.getBinding();const L=h.getDepthInformation(W[0]);L&&L.isValid&&L.texture&&m.init(L,r.renderState)}if(at&&at.includes("camera-access")&&v){t.state.unbindTexture(),h=n.getBinding();for(let L=0;L<W.length;L++){const rt=W[L].camera;if(rt){let j=p[rt];j||(j=new au,p[rt]=j);const tt=h.getCameraImage(rt);j.sourceTexture=tt}}}}for(let W=0;W<C.length;W++){const Q=T[W],at=C[W];Q!==null&&at!==void 0&&at.update(Q,Z,l||o)}Pt&&Pt($,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),g=null}const Rt=new Lu;Rt.setAnimationLoop(Ot),this.setAnimationLoop=function($){Pt=$},this.dispose=function(){}}}const zi=new an,q1=new te;function Y1(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Wl(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,y,_,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),h(m,p)):p.isMeshPhongMaterial?(s(m,p),u(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),v(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,y,_):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===ze&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===ze&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=t.get(p),_=y.envMap,x=y.envMapRotation;_&&(m.envMap.value=_,zi.copy(x),zi.x*=-1,zi.y*=-1,zi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(zi.y*=-1,zi.z*=-1),m.envMapRotation.value.setFromMatrix4(q1.makeRotationFromEuler(zi)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,y,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=_*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ze&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function $1(i,t,e,n){let r={},s={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,_){const x=_.program;n.uniformBlockBinding(y,x)}function l(y,_){let x=r[y.id];x===void 0&&(g(y),x=u(y),r[y.id]=x,y.addEventListener("dispose",m));const C=_.program;n.updateUBOMapping(y,C);const T=t.render.frame;s[y.id]!==T&&(d(y),s[y.id]=T)}function u(y){const _=h();y.__bindingPointIndex=_;const x=i.createBuffer(),C=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,C,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,x),x}function h(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const _=r[y.id],x=y.uniforms,C=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let T=0,P=x.length;T<P;T++){const w=Array.isArray(x[T])?x[T]:[x[T]];for(let E=0,M=w.length;E<M;E++){const R=w[E];if(f(R,T,E,C)===!0){const D=R.__offset,B=Array.isArray(R.value)?R.value:[R.value];let F=0;for(let k=0;k<B.length;k++){const z=B[k],et=v(z);typeof z=="number"||typeof z=="boolean"?(R.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,D+F,R.__data)):z.isMatrix3?(R.__data[0]=z.elements[0],R.__data[1]=z.elements[1],R.__data[2]=z.elements[2],R.__data[3]=0,R.__data[4]=z.elements[3],R.__data[5]=z.elements[4],R.__data[6]=z.elements[5],R.__data[7]=0,R.__data[8]=z.elements[6],R.__data[9]=z.elements[7],R.__data[10]=z.elements[8],R.__data[11]=0):(z.toArray(R.__data,F),F+=et.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,_,x,C){const T=y.value,P=_+"_"+x;if(C[P]===void 0)return typeof T=="number"||typeof T=="boolean"?C[P]=T:C[P]=T.clone(),!0;{const w=C[P];if(typeof T=="number"||typeof T=="boolean"){if(w!==T)return C[P]=T,!0}else if(w.equals(T)===!1)return w.copy(T),!0}return!1}function g(y){const _=y.uniforms;let x=0;const C=16;for(let P=0,w=_.length;P<w;P++){const E=Array.isArray(_[P])?_[P]:[_[P]];for(let M=0,R=E.length;M<R;M++){const D=E[M],B=Array.isArray(D.value)?D.value:[D.value];for(let F=0,k=B.length;F<k;F++){const z=B[F],et=v(z),G=x%C,K=G%et.boundary,nt=G+K;x+=K,nt!==0&&C-nt<et.storage&&(x+=C-nt),D.__data=new Float32Array(et.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=x,x+=et.storage}}}const T=x%C;return T>0&&(x+=C-T),y.__size=x,y.__cache={},this}function v(y){const _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function m(y){const _=y.target;_.removeEventListener("dispose",m);const x=o.indexOf(_.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(r[_.id]),delete r[_.id],delete s[_.id]}function p(){for(const y in r)i.deleteBuffer(r[y]);o=[],r={},s={}}return{bind:c,update:l,dispose:p}}class Z1{constructor(t={}){const{canvas:e=Rd(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const y=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let C=!1;this._outputColorSpace=sn;let T=0,P=0,w=null,E=-1,M=null;const R=new he,D=new he;let B=null;const F=new Vt(0);let k=0,z=e.width,et=e.height,G=1,K=null,nt=null;const lt=new he(0,0,z,et),_t=new he(0,0,z,et);let Pt=!1;const Ot=new dc;let Rt=!1,$=!1;const Z=new te,W=new I,Q=new he,at={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Bt=!1;function zt(){return w===null?G:1}let L=n;function rt(b,O){return e.getContext(b,O)}try{const b={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${$o}`),e.addEventListener("webglcontextlost",vt,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",ft,!1),L===null){const O="webgl2";if(L=rt(O,b),L===null)throw rt(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let j,tt,it,dt,ct,V,wt,bt,A,S,N,X,st,J,Ut,gt,Lt,Dt,ht,St,Xt,Nt,Mt,jt;function U(){j=new sg(L),j.init(),Nt=new k1(L,j),tt=new K0(L,j,t,Nt),it=new z1(L,j),tt.reversedDepthBuffer&&d&&it.buffers.depth.setReversed(!0),dt=new cg(L),ct=new T1,V=new H1(L,j,it,ct,tt,Nt,dt),wt=new tg(x),bt=new rg(x),A=new $p(L),Mt=new j0(L,A),S=new og(L,A,dt,Mt),N=new ug(L,S,A,dt),ht=new lg(L,tt,V),gt=new Q0(ct),X=new w1(x,wt,bt,j,tt,Mt,gt),st=new Y1(x,ct),J=new R1,Ut=new U1(j),Dt=new Z0(x,wt,bt,it,N,f,c),Lt=new O1(x,N,tt),jt=new $1(L,dt,tt,it),St=new J0(L,j,dt),Xt=new ag(L,j,dt),dt.programs=X.programs,x.capabilities=tt,x.extensions=j,x.properties=ct,x.renderLists=J,x.shadowMap=Lt,x.state=it,x.info=dt}U();const mt=new X1(x,L);this.xr=mt,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const b=j.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=j.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(b){b!==void 0&&(G=b,this.setSize(z,et,!1))},this.getSize=function(b){return b.set(z,et)},this.setSize=function(b,O,q=!0){if(mt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=b,et=O,e.width=Math.floor(b*G),e.height=Math.floor(O*G),q===!0&&(e.style.width=b+"px",e.style.height=O+"px"),this.setViewport(0,0,b,O)},this.getDrawingBufferSize=function(b){return b.set(z*G,et*G).floor()},this.setDrawingBufferSize=function(b,O,q){z=b,et=O,G=q,e.width=Math.floor(b*q),e.height=Math.floor(O*q),this.setViewport(0,0,b,O)},this.getCurrentViewport=function(b){return b.copy(R)},this.getViewport=function(b){return b.copy(lt)},this.setViewport=function(b,O,q,Y){b.isVector4?lt.set(b.x,b.y,b.z,b.w):lt.set(b,O,q,Y),it.viewport(R.copy(lt).multiplyScalar(G).round())},this.getScissor=function(b){return b.copy(_t)},this.setScissor=function(b,O,q,Y){b.isVector4?_t.set(b.x,b.y,b.z,b.w):_t.set(b,O,q,Y),it.scissor(D.copy(_t).multiplyScalar(G).round())},this.getScissorTest=function(){return Pt},this.setScissorTest=function(b){it.setScissorTest(Pt=b)},this.setOpaqueSort=function(b){K=b},this.setTransparentSort=function(b){nt=b},this.getClearColor=function(b){return b.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor(...arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha(...arguments)},this.clear=function(b=!0,O=!0,q=!0){let Y=0;if(b){let H=!1;if(w!==null){const pt=w.texture.format;H=pt===da||pt===fa||pt===ha}if(H){const pt=w.texture.type,yt=pt===Ln||pt===wi||pt===Or||pt===zr||pt===la||pt===ua,Ct=Dt.getClearColor(),Tt=Dt.getClearAlpha(),Wt=Ct.r,Yt=Ct.g,Ht=Ct.b;yt?(g[0]=Wt,g[1]=Yt,g[2]=Ht,g[3]=Tt,L.clearBufferuiv(L.COLOR,0,g)):(v[0]=Wt,v[1]=Yt,v[2]=Ht,v[3]=Tt,L.clearBufferiv(L.COLOR,0,v))}else Y|=L.COLOR_BUFFER_BIT}O&&(Y|=L.DEPTH_BUFFER_BIT),q&&(Y|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",vt,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),Dt.dispose(),J.dispose(),Ut.dispose(),ct.dispose(),wt.dispose(),bt.dispose(),N.dispose(),Mt.dispose(),jt.dispose(),X.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",Hn),mt.removeEventListener("sessionend",kh),Yi.stop()};function vt(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function At(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const b=dt.autoReset,O=Lt.enabled,q=Lt.autoUpdate,Y=Lt.needsUpdate,H=Lt.type;U(),dt.autoReset=b,Lt.enabled=O,Lt.autoUpdate=q,Lt.needsUpdate=Y,Lt.type=H}function ft(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function ot(b){const O=b.target;O.removeEventListener("dispose",ot),It(O)}function It(b){Zt(b),ct.remove(b)}function Zt(b){const O=ct.get(b).programs;O!==void 0&&(O.forEach(function(q){X.releaseProgram(q)}),b.isShaderMaterial&&X.releaseShaderCache(b))}this.renderBufferDirect=function(b,O,q,Y,H,pt){O===null&&(O=at);const yt=H.isMesh&&H.matrixWorld.determinant()<0,Ct=x_(b,O,q,Y,H);it.setMaterial(Y,yt);let Tt=q.index,Wt=1;if(Y.wireframe===!0){if(Tt=S.getWireframeAttribute(q),Tt===void 0)return;Wt=2}const Yt=q.drawRange,Ht=q.attributes.position;let Qt=Yt.start*Wt,le=(Yt.start+Yt.count)*Wt;pt!==null&&(Qt=Math.max(Qt,pt.start*Wt),le=Math.min(le,(pt.start+pt.count)*Wt)),Tt!==null?(Qt=Math.max(Qt,0),le=Math.min(le,Tt.count)):Ht!=null&&(Qt=Math.max(Qt,0),le=Math.min(le,Ht.count));const be=le-Qt;if(be<0||be===1/0)return;Mt.setup(H,Y,Ct,q,Tt);let ge,ue=St;if(Tt!==null&&(ge=A.get(Tt),ue=Xt,ue.setIndex(ge)),H.isMesh)Y.wireframe===!0?(it.setLineWidth(Y.wireframeLinewidth*zt()),ue.setMode(L.LINES)):ue.setMode(L.TRIANGLES);else if(H.isLine){let Gt=Y.linewidth;Gt===void 0&&(Gt=1),it.setLineWidth(Gt*zt()),H.isLineSegments?ue.setMode(L.LINES):H.isLineLoop?ue.setMode(L.LINE_LOOP):ue.setMode(L.LINE_STRIP)}else H.isPoints?ue.setMode(L.POINTS):H.isSprite&&ue.setMode(L.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)qr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ue.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(j.get("WEBGL_multi_draw"))ue.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const Gt=H._multiDrawStarts,ye=H._multiDrawCounts,ne=H._multiDrawCount,vn=Tt?A.get(Tt).bytesPerElement:1,Nr=ct.get(Y).currentProgram.getUniforms();for(let _n=0;_n<ne;_n++)Nr.setValue(L,"_gl_DrawID",_n),ue.render(Gt[_n]/vn,ye[_n])}else if(H.isInstancedMesh)ue.renderInstances(Qt,be,H.count);else if(q.isInstancedBufferGeometry){const Gt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,ye=Math.min(q.instanceCount,Gt);ue.renderInstances(Qt,be,ye)}else ue.render(Qt,be)};function de(b,O,q){b.transparent===!0&&b.side===He&&b.forceSinglePass===!1?(b.side=ze,b.needsUpdate=!0,Yo(b,O,q),b.side=ni,b.needsUpdate=!0,Yo(b,O,q),b.side=He):Yo(b,O,q)}this.compile=function(b,O,q=null){q===null&&(q=b),p=Ut.get(q),p.init(O),_.push(p),q.traverseVisible(function(H){H.isLight&&H.layers.test(O.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),b!==q&&b.traverseVisible(function(H){H.isLight&&H.layers.test(O.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();const Y=new Set;return b.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const pt=H.material;if(pt)if(Array.isArray(pt))for(let yt=0;yt<pt.length;yt++){const Ct=pt[yt];de(Ct,q,H),Y.add(Ct)}else de(pt,q,H),Y.add(pt)}),p=_.pop(),Y},this.compileAsync=function(b,O,q=null){const Y=this.compile(b,O,q);return new Promise(H=>{function pt(){if(Y.forEach(function(yt){ct.get(yt).currentProgram.isReady()&&Y.delete(yt)}),Y.size===0){H(b);return}setTimeout(pt,10)}j.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let re=null;function ei(b){re&&re(b)}function Hn(){Yi.stop()}function kh(){Yi.start()}const Yi=new Lu;Yi.setAnimationLoop(ei),typeof self<"u"&&Yi.setContext(self),this.setAnimationLoop=function(b){re=b,mt.setAnimationLoop(b),b===null?Yi.stop():Yi.start()},mt.addEventListener("sessionstart",Hn),mt.addEventListener("sessionend",kh),this.render=function(b,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(O),O=mt.getCamera()),b.isScene===!0&&b.onBeforeRender(x,b,O,w),p=Ut.get(b,_.length),p.init(O),_.push(p),Z.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Ot.setFromProjectionMatrix(Z,In,O.reversedDepth),$=this.localClippingEnabled,Rt=gt.init(this.clippingPlanes,$),m=J.get(b,y.length),m.init(),y.push(m),mt.enabled===!0&&mt.isPresenting===!0){const pt=x.xr.getDepthSensingMesh();pt!==null&&Qc(pt,O,-1/0,x.sortObjects)}Qc(b,O,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(K,nt),Bt=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,Bt&&Dt.addToRenderList(m,b),this.info.render.frame++,Rt===!0&&gt.beginShadows();const q=p.state.shadowsArray;Lt.render(q,b,O),Rt===!0&&gt.endShadows(),this.info.autoReset===!0&&this.info.reset();const Y=m.opaque,H=m.transmissive;if(p.setupLights(),O.isArrayCamera){const pt=O.cameras;if(H.length>0)for(let yt=0,Ct=pt.length;yt<Ct;yt++){const Tt=pt[yt];Gh(Y,H,b,Tt)}Bt&&Dt.render(b);for(let yt=0,Ct=pt.length;yt<Ct;yt++){const Tt=pt[yt];Vh(m,b,Tt,Tt.viewport)}}else H.length>0&&Gh(Y,H,b,O),Bt&&Dt.render(b),Vh(m,b,O);w!==null&&P===0&&(V.updateMultisampleRenderTarget(w),V.updateRenderTargetMipmap(w)),b.isScene===!0&&b.onAfterRender(x,b,O),Mt.resetDefaultState(),E=-1,M=null,_.pop(),_.length>0?(p=_[_.length-1],Rt===!0&&gt.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Qc(b,O,q,Y){if(b.visible===!1)return;if(b.layers.test(O.layers)){if(b.isGroup)q=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(O);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||Ot.intersectsSprite(b)){Y&&Q.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Z);const yt=N.update(b),Ct=b.material;Ct.visible&&m.push(b,yt,Ct,q,Q.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||Ot.intersectsObject(b))){const yt=N.update(b),Ct=b.material;if(Y&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Q.copy(b.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),Q.copy(yt.boundingSphere.center)),Q.applyMatrix4(b.matrixWorld).applyMatrix4(Z)),Array.isArray(Ct)){const Tt=yt.groups;for(let Wt=0,Yt=Tt.length;Wt<Yt;Wt++){const Ht=Tt[Wt],Qt=Ct[Ht.materialIndex];Qt&&Qt.visible&&m.push(b,yt,Qt,q,Q.z,Ht)}}else Ct.visible&&m.push(b,yt,Ct,q,Q.z,null)}}const pt=b.children;for(let yt=0,Ct=pt.length;yt<Ct;yt++)Qc(pt[yt],O,q,Y)}function Vh(b,O,q,Y){const H=b.opaque,pt=b.transmissive,yt=b.transparent;p.setupLightsView(q),Rt===!0&&gt.setGlobalState(x.clippingPlanes,q),Y&&it.viewport(R.copy(Y)),H.length>0&&qo(H,O,q),pt.length>0&&qo(pt,O,q),yt.length>0&&qo(yt,O,q),it.buffers.depth.setTest(!0),it.buffers.depth.setMask(!0),it.buffers.color.setMask(!0),it.setPolygonOffset(!1)}function Gh(b,O,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Y.id]===void 0&&(p.state.transmissionRenderTarget[Y.id]=new oi(1,1,{generateMipmaps:!0,type:j.has("EXT_color_buffer_half_float")||j.has("EXT_color_buffer_float")?Br:Ln,minFilter:Vn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ee.workingColorSpace}));const pt=p.state.transmissionRenderTarget[Y.id],yt=Y.viewport||R;pt.setSize(yt.z*x.transmissionResolutionScale,yt.w*x.transmissionResolutionScale);const Ct=x.getRenderTarget(),Tt=x.getActiveCubeFace(),Wt=x.getActiveMipmapLevel();x.setRenderTarget(pt),x.getClearColor(F),k=x.getClearAlpha(),k<1&&x.setClearColor(16777215,.5),x.clear(),Bt&&Dt.render(q);const Yt=x.toneMapping;x.toneMapping=ri;const Ht=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),p.setupLightsView(Y),Rt===!0&&gt.setGlobalState(x.clippingPlanes,Y),qo(b,q,Y),V.updateMultisampleRenderTarget(pt),V.updateRenderTargetMipmap(pt),j.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let le=0,be=O.length;le<be;le++){const ge=O[le],ue=ge.object,Gt=ge.geometry,ye=ge.material,ne=ge.group;if(ye.side===He&&ue.layers.test(Y.layers)){const vn=ye.side;ye.side=ze,ye.needsUpdate=!0,Wh(ue,q,Y,Gt,ye,ne),ye.side=vn,ye.needsUpdate=!0,Qt=!0}}Qt===!0&&(V.updateMultisampleRenderTarget(pt),V.updateRenderTargetMipmap(pt))}x.setRenderTarget(Ct,Tt,Wt),x.setClearColor(F,k),Ht!==void 0&&(Y.viewport=Ht),x.toneMapping=Yt}function qo(b,O,q){const Y=O.isScene===!0?O.overrideMaterial:null;for(let H=0,pt=b.length;H<pt;H++){const yt=b[H],Ct=yt.object,Tt=yt.geometry,Wt=yt.group;let Yt=yt.material;Yt.allowOverride===!0&&Y!==null&&(Yt=Y),Ct.layers.test(q.layers)&&Wh(Ct,O,q,Tt,Yt,Wt)}}function Wh(b,O,q,Y,H,pt){b.onBeforeRender(x,O,q,Y,H,pt),b.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),H.onBeforeRender(x,O,q,Y,b,pt),H.transparent===!0&&H.side===He&&H.forceSinglePass===!1?(H.side=ze,H.needsUpdate=!0,x.renderBufferDirect(q,O,Y,H,b,pt),H.side=ni,H.needsUpdate=!0,x.renderBufferDirect(q,O,Y,H,b,pt),H.side=He):x.renderBufferDirect(q,O,Y,H,b,pt),b.onAfterRender(x,O,q,Y,H,pt)}function Yo(b,O,q){O.isScene!==!0&&(O=at);const Y=ct.get(b),H=p.state.lights,pt=p.state.shadowsArray,yt=H.state.version,Ct=X.getParameters(b,H.state,pt,O,q),Tt=X.getProgramCacheKey(Ct);let Wt=Y.programs;Y.environment=b.isMeshStandardMaterial?O.environment:null,Y.fog=O.fog,Y.envMap=(b.isMeshStandardMaterial?bt:wt).get(b.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&b.envMap===null?O.environmentRotation:b.envMapRotation,Wt===void 0&&(b.addEventListener("dispose",ot),Wt=new Map,Y.programs=Wt);let Yt=Wt.get(Tt);if(Yt!==void 0){if(Y.currentProgram===Yt&&Y.lightsStateVersion===yt)return qh(b,Ct),Yt}else Ct.uniforms=X.getUniforms(b),b.onBeforeCompile(Ct,x),Yt=X.acquireProgram(Ct,Tt),Wt.set(Tt,Yt),Y.uniforms=Ct.uniforms;const Ht=Y.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ht.clippingPlanes=gt.uniform),qh(b,Ct),Y.needsLights=y_(b),Y.lightsStateVersion=yt,Y.needsLights&&(Ht.ambientLightColor.value=H.state.ambient,Ht.lightProbe.value=H.state.probe,Ht.directionalLights.value=H.state.directional,Ht.directionalLightShadows.value=H.state.directionalShadow,Ht.spotLights.value=H.state.spot,Ht.spotLightShadows.value=H.state.spotShadow,Ht.rectAreaLights.value=H.state.rectArea,Ht.ltc_1.value=H.state.rectAreaLTC1,Ht.ltc_2.value=H.state.rectAreaLTC2,Ht.pointLights.value=H.state.point,Ht.pointLightShadows.value=H.state.pointShadow,Ht.hemisphereLights.value=H.state.hemi,Ht.directionalShadowMap.value=H.state.directionalShadowMap,Ht.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ht.spotShadowMap.value=H.state.spotShadowMap,Ht.spotLightMatrix.value=H.state.spotLightMatrix,Ht.spotLightMap.value=H.state.spotLightMap,Ht.pointShadowMap.value=H.state.pointShadowMap,Ht.pointShadowMatrix.value=H.state.pointShadowMatrix),Y.currentProgram=Yt,Y.uniformsList=null,Yt}function Xh(b){if(b.uniformsList===null){const O=b.currentProgram.getUniforms();b.uniformsList=To.seqWithValue(O.seq,b.uniforms)}return b.uniformsList}function qh(b,O){const q=ct.get(b);q.outputColorSpace=O.outputColorSpace,q.batching=O.batching,q.batchingColor=O.batchingColor,q.instancing=O.instancing,q.instancingColor=O.instancingColor,q.instancingMorph=O.instancingMorph,q.skinning=O.skinning,q.morphTargets=O.morphTargets,q.morphNormals=O.morphNormals,q.morphColors=O.morphColors,q.morphTargetsCount=O.morphTargetsCount,q.numClippingPlanes=O.numClippingPlanes,q.numIntersection=O.numClipIntersection,q.vertexAlphas=O.vertexAlphas,q.vertexTangents=O.vertexTangents,q.toneMapping=O.toneMapping}function x_(b,O,q,Y,H){O.isScene!==!0&&(O=at),V.resetTextureUnits();const pt=O.fog,yt=Y.isMeshStandardMaterial?O.environment:null,Ct=w===null?x.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:tr,Tt=(Y.isMeshStandardMaterial?bt:wt).get(Y.envMap||yt),Wt=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Yt=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ht=!!q.morphAttributes.position,Qt=!!q.morphAttributes.normal,le=!!q.morphAttributes.color;let be=ri;Y.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(be=x.toneMapping);const ge=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ue=ge!==void 0?ge.length:0,Gt=ct.get(Y),ye=p.state.lights;if(Rt===!0&&($===!0||b!==M)){const Qe=b===M&&Y.id===E;gt.setState(Y,b,Qe)}let ne=!1;Y.version===Gt.__version?(Gt.needsLights&&Gt.lightsStateVersion!==ye.state.version||Gt.outputColorSpace!==Ct||H.isBatchedMesh&&Gt.batching===!1||!H.isBatchedMesh&&Gt.batching===!0||H.isBatchedMesh&&Gt.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Gt.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Gt.instancing===!1||!H.isInstancedMesh&&Gt.instancing===!0||H.isSkinnedMesh&&Gt.skinning===!1||!H.isSkinnedMesh&&Gt.skinning===!0||H.isInstancedMesh&&Gt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Gt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Gt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Gt.instancingMorph===!1&&H.morphTexture!==null||Gt.envMap!==Tt||Y.fog===!0&&Gt.fog!==pt||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==gt.numPlanes||Gt.numIntersection!==gt.numIntersection)||Gt.vertexAlphas!==Wt||Gt.vertexTangents!==Yt||Gt.morphTargets!==Ht||Gt.morphNormals!==Qt||Gt.morphColors!==le||Gt.toneMapping!==be||Gt.morphTargetsCount!==ue)&&(ne=!0):(ne=!0,Gt.__version=Y.version);let vn=Gt.currentProgram;ne===!0&&(vn=Yo(Y,O,H));let Nr=!1,_n=!1,Ls=!1;const Se=vn.getUniforms(),yn=Gt.uniforms;if(it.useProgram(vn.program)&&(Nr=!0,_n=!0,Ls=!0),Y.id!==E&&(E=Y.id,_n=!0),Nr||M!==b){it.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Se.setValue(L,"projectionMatrix",b.projectionMatrix),Se.setValue(L,"viewMatrix",b.matrixWorldInverse);const nn=Se.map.cameraPosition;nn!==void 0&&nn.setValue(L,W.setFromMatrixPosition(b.matrixWorld)),tt.logarithmicDepthBuffer&&Se.setValue(L,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Se.setValue(L,"isOrthographic",b.isOrthographicCamera===!0),M!==b&&(M=b,_n=!0,Ls=!0)}if(H.isSkinnedMesh){Se.setOptional(L,H,"bindMatrix"),Se.setOptional(L,H,"bindMatrixInverse");const Qe=H.skeleton;Qe&&(Qe.boneTexture===null&&Qe.computeBoneTexture(),Se.setValue(L,"boneTexture",Qe.boneTexture,V))}H.isBatchedMesh&&(Se.setOptional(L,H,"batchingTexture"),Se.setValue(L,"batchingTexture",H._matricesTexture,V),Se.setOptional(L,H,"batchingIdTexture"),Se.setValue(L,"batchingIdTexture",H._indirectTexture,V),Se.setOptional(L,H,"batchingColorTexture"),H._colorsTexture!==null&&Se.setValue(L,"batchingColorTexture",H._colorsTexture,V));const Sn=q.morphAttributes;if((Sn.position!==void 0||Sn.normal!==void 0||Sn.color!==void 0)&&ht.update(H,q,vn),(_n||Gt.receiveShadow!==H.receiveShadow)&&(Gt.receiveShadow=H.receiveShadow,Se.setValue(L,"receiveShadow",H.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(yn.envMap.value=Tt,yn.flipEnvMap.value=Tt.isCubeTexture&&Tt.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&O.environment!==null&&(yn.envMapIntensity.value=O.environmentIntensity),_n&&(Se.setValue(L,"toneMappingExposure",x.toneMappingExposure),Gt.needsLights&&M_(yn,Ls),pt&&Y.fog===!0&&st.refreshFogUniforms(yn,pt),st.refreshMaterialUniforms(yn,Y,G,et,p.state.transmissionRenderTarget[b.id]),To.upload(L,Xh(Gt),yn,V)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(To.upload(L,Xh(Gt),yn,V),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Se.setValue(L,"center",H.center),Se.setValue(L,"modelViewMatrix",H.modelViewMatrix),Se.setValue(L,"normalMatrix",H.normalMatrix),Se.setValue(L,"modelMatrix",H.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){const Qe=Y.uniformsGroups;for(let nn=0,tl=Qe.length;nn<tl;nn++){const $i=Qe[nn];jt.update($i,vn),jt.bind($i,vn)}}return vn}function M_(b,O){b.ambientLightColor.needsUpdate=O,b.lightProbe.needsUpdate=O,b.directionalLights.needsUpdate=O,b.directionalLightShadows.needsUpdate=O,b.pointLights.needsUpdate=O,b.pointLightShadows.needsUpdate=O,b.spotLights.needsUpdate=O,b.spotLightShadows.needsUpdate=O,b.rectAreaLights.needsUpdate=O,b.hemisphereLights.needsUpdate=O}function y_(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(b,O,q){const Y=ct.get(b);Y.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),ct.get(b.texture).__webglTexture=O,ct.get(b.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:q,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,O){const q=ct.get(b);q.__webglFramebuffer=O,q.__useDefaultFramebuffer=O===void 0};const S_=L.createFramebuffer();this.setRenderTarget=function(b,O=0,q=0){w=b,T=O,P=q;let Y=!0,H=null,pt=!1,yt=!1;if(b){const Tt=ct.get(b);if(Tt.__useDefaultFramebuffer!==void 0)it.bindFramebuffer(L.FRAMEBUFFER,null),Y=!1;else if(Tt.__webglFramebuffer===void 0)V.setupRenderTarget(b);else if(Tt.__hasExternalTextures)V.rebindTextures(b,ct.get(b.texture).__webglTexture,ct.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Ht=b.depthTexture;if(Tt.__boundDepthTexture!==Ht){if(Ht!==null&&ct.has(Ht)&&(b.width!==Ht.image.width||b.height!==Ht.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");V.setupDepthRenderbuffer(b)}}const Wt=b.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(yt=!0);const Yt=ct.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Yt[O])?H=Yt[O][q]:H=Yt[O],pt=!0):b.samples>0&&V.useMultisampledRTT(b)===!1?H=ct.get(b).__webglMultisampledFramebuffer:Array.isArray(Yt)?H=Yt[q]:H=Yt,R.copy(b.viewport),D.copy(b.scissor),B=b.scissorTest}else R.copy(lt).multiplyScalar(G).floor(),D.copy(_t).multiplyScalar(G).floor(),B=Pt;if(q!==0&&(H=S_),it.bindFramebuffer(L.FRAMEBUFFER,H)&&Y&&it.drawBuffers(b,H),it.viewport(R),it.scissor(D),it.setScissorTest(B),pt){const Tt=ct.get(b.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+O,Tt.__webglTexture,q)}else if(yt){const Tt=O;for(let Wt=0;Wt<b.textures.length;Wt++){const Yt=ct.get(b.textures[Wt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Wt,Yt.__webglTexture,q,Tt)}}else if(b!==null&&q!==0){const Tt=ct.get(b.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Tt.__webglTexture,q)}E=-1},this.readRenderTargetPixels=function(b,O,q,Y,H,pt,yt,Ct=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=ct.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&yt!==void 0&&(Tt=Tt[yt]),Tt){it.bindFramebuffer(L.FRAMEBUFFER,Tt);try{const Wt=b.textures[Ct],Yt=Wt.format,Ht=Wt.type;if(!tt.textureFormatReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!tt.textureTypeReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=b.width-Y&&q>=0&&q<=b.height-H&&(b.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ct),L.readPixels(O,q,Y,H,Nt.convert(Yt),Nt.convert(Ht),pt))}finally{const Wt=w!==null?ct.get(w).__webglFramebuffer:null;it.bindFramebuffer(L.FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(b,O,q,Y,H,pt,yt,Ct=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=ct.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&yt!==void 0&&(Tt=Tt[yt]),Tt)if(O>=0&&O<=b.width-Y&&q>=0&&q<=b.height-H){it.bindFramebuffer(L.FRAMEBUFFER,Tt);const Wt=b.textures[Ct],Yt=Wt.format,Ht=Wt.type;if(!tt.textureFormatReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!tt.textureTypeReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Qt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Qt),L.bufferData(L.PIXEL_PACK_BUFFER,pt.byteLength,L.STREAM_READ),b.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ct),L.readPixels(O,q,Y,H,Nt.convert(Yt),Nt.convert(Ht),0);const le=w!==null?ct.get(w).__webglFramebuffer:null;it.bindFramebuffer(L.FRAMEBUFFER,le);const be=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Cd(L,be,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Qt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,pt),L.deleteBuffer(Qt),L.deleteSync(be),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,O=null,q=0){const Y=Math.pow(2,-q),H=Math.floor(b.image.width*Y),pt=Math.floor(b.image.height*Y),yt=O!==null?O.x:0,Ct=O!==null?O.y:0;V.setTexture2D(b,0),L.copyTexSubImage2D(L.TEXTURE_2D,q,0,0,yt,Ct,H,pt),it.unbindTexture()};const E_=L.createFramebuffer(),b_=L.createFramebuffer();this.copyTextureToTexture=function(b,O,q=null,Y=null,H=0,pt=null){pt===null&&(H!==0?(qr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),pt=H,H=0):pt=0);let yt,Ct,Tt,Wt,Yt,Ht,Qt,le,be;const ge=b.isCompressedTexture?b.mipmaps[pt]:b.image;if(q!==null)yt=q.max.x-q.min.x,Ct=q.max.y-q.min.y,Tt=q.isBox3?q.max.z-q.min.z:1,Wt=q.min.x,Yt=q.min.y,Ht=q.isBox3?q.min.z:0;else{const Sn=Math.pow(2,-H);yt=Math.floor(ge.width*Sn),Ct=Math.floor(ge.height*Sn),b.isDataArrayTexture?Tt=ge.depth:b.isData3DTexture?Tt=Math.floor(ge.depth*Sn):Tt=1,Wt=0,Yt=0,Ht=0}Y!==null?(Qt=Y.x,le=Y.y,be=Y.z):(Qt=0,le=0,be=0);const ue=Nt.convert(O.format),Gt=Nt.convert(O.type);let ye;O.isData3DTexture?(V.setTexture3D(O,0),ye=L.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(V.setTexture2DArray(O,0),ye=L.TEXTURE_2D_ARRAY):(V.setTexture2D(O,0),ye=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,O.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,O.unpackAlignment);const ne=L.getParameter(L.UNPACK_ROW_LENGTH),vn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Nr=L.getParameter(L.UNPACK_SKIP_PIXELS),_n=L.getParameter(L.UNPACK_SKIP_ROWS),Ls=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,ge.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ge.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Wt),L.pixelStorei(L.UNPACK_SKIP_ROWS,Yt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ht);const Se=b.isDataArrayTexture||b.isData3DTexture,yn=O.isDataArrayTexture||O.isData3DTexture;if(b.isDepthTexture){const Sn=ct.get(b),Qe=ct.get(O),nn=ct.get(Sn.__renderTarget),tl=ct.get(Qe.__renderTarget);it.bindFramebuffer(L.READ_FRAMEBUFFER,nn.__webglFramebuffer),it.bindFramebuffer(L.DRAW_FRAMEBUFFER,tl.__webglFramebuffer);for(let $i=0;$i<Tt;$i++)Se&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ct.get(b).__webglTexture,H,Ht+$i),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ct.get(O).__webglTexture,pt,be+$i)),L.blitFramebuffer(Wt,Yt,yt,Ct,Qt,le,yt,Ct,L.DEPTH_BUFFER_BIT,L.NEAREST);it.bindFramebuffer(L.READ_FRAMEBUFFER,null),it.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(H!==0||b.isRenderTargetTexture||ct.has(b)){const Sn=ct.get(b),Qe=ct.get(O);it.bindFramebuffer(L.READ_FRAMEBUFFER,E_),it.bindFramebuffer(L.DRAW_FRAMEBUFFER,b_);for(let nn=0;nn<Tt;nn++)Se?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Sn.__webglTexture,H,Ht+nn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Sn.__webglTexture,H),yn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Qe.__webglTexture,pt,be+nn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Qe.__webglTexture,pt),H!==0?L.blitFramebuffer(Wt,Yt,yt,Ct,Qt,le,yt,Ct,L.COLOR_BUFFER_BIT,L.NEAREST):yn?L.copyTexSubImage3D(ye,pt,Qt,le,be+nn,Wt,Yt,yt,Ct):L.copyTexSubImage2D(ye,pt,Qt,le,Wt,Yt,yt,Ct);it.bindFramebuffer(L.READ_FRAMEBUFFER,null),it.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else yn?b.isDataTexture||b.isData3DTexture?L.texSubImage3D(ye,pt,Qt,le,be,yt,Ct,Tt,ue,Gt,ge.data):O.isCompressedArrayTexture?L.compressedTexSubImage3D(ye,pt,Qt,le,be,yt,Ct,Tt,ue,ge.data):L.texSubImage3D(ye,pt,Qt,le,be,yt,Ct,Tt,ue,Gt,ge):b.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,pt,Qt,le,yt,Ct,ue,Gt,ge.data):b.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,pt,Qt,le,ge.width,ge.height,ue,ge.data):L.texSubImage2D(L.TEXTURE_2D,pt,Qt,le,yt,Ct,ue,Gt,ge);L.pixelStorei(L.UNPACK_ROW_LENGTH,ne),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,vn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Nr),L.pixelStorei(L.UNPACK_SKIP_ROWS,_n),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ls),pt===0&&O.generateMipmaps&&L.generateMipmap(ye),it.unbindTexture()},this.initRenderTarget=function(b){ct.get(b).__webglFramebuffer===void 0&&V.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?V.setTextureCube(b,0):b.isData3DTexture?V.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?V.setTexture2DArray(b,0):V.setTexture2D(b,0),it.unbindTexture()},this.resetState=function(){T=0,P=0,w=null,it.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}}function oh(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,c=new ae;let l=0;for(let u=0;u<i.length;++u){const h=i[u];let d=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in h.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(h.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in h.morphAttributes){if(!r.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(h.morphAttributes[f])}if(t){let f;if(e)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,u),l+=f}}if(e){let u=0;const h=[];for(let d=0;d<i.length;++d){const f=i[d].index;for(let g=0;g<f.count;++g)h.push(f.getX(g)+u);u+=i[d].attributes.position.count}c.setIndex(h)}for(const u in s){const h=ah(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(const u in o){const h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let d=0;d<h;++d){const f=[];for(let v=0;v<o[u].length;++v)f.push(o[u][v][d]);const g=ah(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function ah(i){let t,e,n,r=-1,s=0;for(let l=0;l<i.length;++l){const u=i[l];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*e}const o=new t(s),a=new Re(o,e,n);let c=0;for(let l=0;l<i.length;++l){const u=i[l];if(u.isInterleavedBufferAttribute){const h=c/e;for(let d=0,f=u.count;d<f;d++)for(let g=0;g<e;g++){const v=u.getComponent(d,g);a.setComponent(d+h,g,v)}}else o.set(u.array,c);c+=u.count*e}return r!==void 0&&(a.gpuType=r),a}const Nc=Math.PI,ds=15068658,ps=2437956,Rn=13271858;function ch(){const i=[];function t(n,r,s=0,o=0,a=0,c=0){const l=new Vt(r),u=n.attributes.position.count,h=new Float32Array(u*3);for(let d=0;d<u;d++)l.toArray(h,d*3);n.setAttribute("color",new Re(h,3)),i.push(n.translate(s,o,a).rotateZ(c))}function e(){const n=new Ee(oh(i),new hs({vertexColors:!0,specular:8882056,shininess:31}));return n.castShadow=n.receiveShadow=!0,n}return{add:t,mesh:e}}function j1(){const{add:i,mesh:t}=ch();for(const e of[-1,1]){let r=function(s,o,a,c,l){i(new pi(o,a,c,12),l,n,s,0)};const n=49*e;r(-24,5,.2,54,ps),r(1,5,6,12,ds),r(8,3,5,3,Rn),r(11,2,3,5,ps),r(25,.14,1.5,26,Rn);for(const s of[-6,4,13])r(s,7.5,6,1.2,Rn),r(s+1,6,7.5,1,ds),i(new Nn(9,.22,5,40).rotateX(Nc/2),Rn,n,s,0);for(let s=0;s<8;s++){const o=s*Nc/4;i(new pi(.5,.28,32,5),s%2?Rn:ds,n+4.6*Math.cos(o),-10,4.6*Math.sin(o))}for(let s=0;s<4;s++){const o=s*2-3;i(new Mn(24,.36,1.1),s%2?ps:Rn,e*34,o,0)}for(let s=0;s<3;s++){const o=10+4*s;i(new Nn(o,.21,5,56).rotateX(1.24).rotateY(.27*s*e),Rn,n,16+s,0)}}return t()}function J1(){const{add:i,mesh:t}=ch();i(new Nn(21.5,1.06,10,100),ps);for(const o of[-.74,.74])i(new Nn(21.5,.43,8,100),Rn,0,0,o);for(let o=0;o<24;o++){const a=Nc*o/12;i(new Nn(22.3,.66,8,6,.229),o%3?ds:Rn,0,0,.33,a),i(new Mn(.26,2.8,2.2),Rn,0,21.9,0,a),o%6===0&&(i(new pi(.07,1.43,6.3,4),ds,0,25,0,a),i(new Mn(2.7,3.5,2.9),ps,0,22,0,a),i(new Mn(1.54,2.9,3.2),Rn,0,22,0,a))}const e=t(),n=new Ee(new Nn(20.45,.32,6,96),new jr({color:4848383})),r=new Ee(new yr(8.13,8.48,80),new jr({color:16764494,transparent:!0,opacity:.97,side:He,depthWrite:!1})),s=new Ee(new yr(16.9,20.6,80,1),new Ze({transparent:!0,depthWrite:!1,blending:Fr,side:He,vertexShader:`varying float w; void main(){
     w=smoothstep(16.9,20.6,length(position.xy));
     gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,fragmentShader:"varying float w; void main(){gl_FragColor=vec4(.11,.97,1.,.86*w*w*w);}"}));return e.add(n,r,s,j1()),e}const{cos:K1,sin:Q1,PI:wr}=Math,tv=new Mn,ev=new So(1,0),On="#162753",lh="#f0fcff",nv="#ed3646";function ln(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296)}const Fc=new Map;function Fe(i,t){const e=i+":"+t;if(!Fc.has(e)){const n=new pi(i,1,1,t).toNonIndexed();n.computeVertexNormals(),Fc.set(e,n)}return Fc.get(e)}function ce(i){const t=[],e=[],n=[],r=[],s=[],o=new I,a=o.clone();function c(v,m,p,y,_,x,C,T,P=0,w=0,E=0,M=!1){const R=new Vt(m),D=new te().makeRotationFromEuler(new an(P,w,E,"YXZ")).scale(new I(x,C,T)).setPosition(p,y,_),B=new $t().getNormalMatrix(D),{position:F,normal:k}=v.attributes;for(let z=0;z<(v.index?.count??F.count);z++){let et=v.index?v.index.getX(z):z;o.fromBufferAttribute(F,et).applyMatrix4(D),a.fromBufferAttribute(k,et).applyMatrix3(B).normalize(),t.push(o.x,o.y,o.z),n.push(a.x,a.y,a.z),e.push(R.r,R.g,R.b),r.push(M?1:0)}}function l(v,m,p,y,_,x,C,T=0,P=!1){c(tv,v,m,p,y,_,x,C,0,0,T,P)}function u(v,m,p,y,_,x,C=1,T=9){c(Fe(C,T),v,m,p,y,_,x,_)}function h(v,m,p,y,_,x=!1){c(ev,v,m,p,y,_,_,_,0,0,0,x)}function d(v,m,p,y,_){s.push({x:m,y:p,z:y,r:_,c:new Vt(v)})}function f(v,m,p,y){const _=new ss;for(let C=0;C<10;C++){const T=wr/2+C*wr/5,P=y*(C%2?.54:1);_[C?"lineTo":"moveTo"](K1(T)*P,Q1(T)*P)}_.closePath();const x=new yo(_,{depth:y*.19,bevelEnabled:!0,bevelThickness:y*.1,bevelSize:y*.075,bevelSegments:2});c(x,"#ff9e13",v,m,p-y*.1,1,1,1),c(new us(_),"#ffdd38",v,m,p+y*.199,1,1,1,0,0,0,!0),c(new us(_),"#fff5a1",v,m,p+y*.21,.72,.72,1,0,0,0,!0),d("#ffbc29",v,m,p+y*.32,y*4.6)}i({block:l,pole:u,part:c,ball:h,glow:d,star:f});let g=new ae;return g.setAttribute("position",new kt(t,3)),g.setAttribute("color",new kt(e,3)),g.setAttribute("normal",new kt(n,3)),g.setAttribute("lit",new Xd(r,1)),{geo:g,lights:s}}function uh(i){return ce(({block:t,glow:e})=>{const n=i?.37:2.19,r=i?.72:1.52,s=i?"#ff7720":"#7430e1";for(let o of[-1,1])t(On,o*4.99,1.37,0,.28,2.75,.34),t(s,o*4.99,2.87,0,.34,.37,.44,0,!0),e(s,o*4.99,2.98,.24,1.6);t(On,0,n,0,10,r,.48),t(s,0,n,.25,10,r-.16,.08,0,!0);for(let o=-4;o<=4;o+=1.6)for(let a of[-1,1])t("#fffde3",o+a*.2,n,.31,.57,.16,.05,a*(i?-.62:.62),!0);for(let o of[-1,1])t("#fff2a1",0,n+(r/2-.04)*o,.27,9.7,.052,.04,0,!0);e(s,0,n,.45,3.4)})}const iv={boost:"#ff6828",magnet:"#fc377f",prism:"#ad57ff",shield:"#00cbff"};function Ro(i){return ce(({block:t,part:e,glow:n})=>{const r=iv[i],s=l=>new us(new ss(l.map(([u,h])=>new ut(u,h)))),o=(l,u,h,d)=>e(l,u,0,0,h,d,d,1,0,0,0,!0);e(Fe(1,8),On,0,0,0,.81,.23,.81,wr/2,0,wr/8),o(new ns(.77,8,wr/8),r,.13,1),o(new ns(.66,8,wr/8),On,.14,1);const a={shield:[[0,.48],[.41,.31],[.34,-.18],[0,-.51],[-.34,-.18],[-.41,.31]],boost:[[.12,.54],[-.41,-.06],[-.08,-.06],[-.2,-.55],[.41,.14],[.08,.14]],prism:[[0,.51],[.43,0],[0,-.51],[-.43,0]],magnet:[[-.39,.39],[-.17,.39],[-.17,-.14],[0,-.25],[.17,-.14],[.17,.39],[.39,.39],[.39,-.23],[.2,-.42],[-.2,-.42],[-.39,-.23]]}[i],c=s(a);if(o(c,"#fffdf8",.16,1.08),o(c,i==="boost"?"#ffe648":r,.18,.82),(i==="prism"||i==="shield")&&o(s([[0,.29],[.21,0],[0,-.29]]),"#fffaff",.19,1),i==="magnet")for(const l of[-1,1])t("#ffffff",l*.287,.34,.21,.245,.16,.04,0,!0);n(r,0,0,-.3,4.1)})}function hh(i){return ce(({block:t,glow:e,star:n})=>{for(let r of[-1,1]){for(let s=0;s<2;s++){const o=(5.28+s*.47)*r;t(On,o,2.4,0,.45,5.5,.48),t(s?"#23fded":"#ffcc3f",o,2.45,.25,.19,4.92,.08,0,!0)}t(On,r*4.68,5.36,0,2.38,.78,.61,-.72*r),t("#88fbff",r*4.68,5.36,.33,2.45,.21,.06,-.72*r,!0),e("#00fff5",r*5,4.8,.35,3)}if(t(On,0,6,0,8.38,.78,.62),t("#29fff1",0,6,.32,8.38,.2,.06,0,!0),n(0,6.05,.49,.77),i)for(let r=-12;r<=12;r++)for(let s=0;s<2;s++)t((r+s)%2?On:lh,r*.39,5.08-s*.39,0,.39,.39,.09)})}function rv(){return{reward:ce(({star:i})=>i(0,0,0,.56)),beam:uh(!1),hurdle:uh(!0),portal:hh(!1),finish:hh(!0),shield:Ro("shield"),boost:Ro("boost"),prism:Ro("prism"),magnet:Ro("magnet"),marker:ce(({block:i})=>{i(On,0,.31,0,.25,.68,.28),i("#fcfeff",0,.57,0,.28,.13,.31,0,!0),i("#00edff",0,.42,0,.265,.17,.295,0,!0)}),obstacle:ce(({block:i,glow:t,ball:e})=>{for(let n of[-1,1])i(On,.87*n,.61,0,.2,1.32,.22),i(nv,.87*n,.13,0,.38,.26,.85),e("#ff301a",.87*n,1.35,0,.123,!0),t("#ff3423",.87*n,1.35,.09,.9);i("#c9272c",0,.84,0,2.43,.69,.23,0,!0);for(let n=-.95;n<1.2;n+=.47)i("#fffcf5",n,.84,.12,.2,.72,.018,-.41,!0);i(lh,0,1.197,0,2.52,.09,.31)})}}function sv(){const i=ln(6732),t=64,e=new Uint8Array(t**3);for(let r=4;r<=t;r*=2){const s=Float32Array.from({length:r**3},()=>i()),o=128*(4/r),a=r-1,c=Array.from({length:t},(l,u)=>{const h=u*r/t%1;return h*h*(3-2*h)});for(let l=0,u=0;l<t;l++){const h=Math.floor(l*r/t),d=r*r*h,f=r*r*(h+1&a);for(let g=0;g<t;g++){const v=Math.floor(g*r/t),m=r*v,p=r*(v+1&a),y=_=>((1-c[g])*s[d+m+_]+c[g]*s[d+p+_])*(1-c[l])+((1-c[g])*s[f+m+_]+c[g]*s[f+p+_])*c[l];for(let _=0;_<t;_++,u++){const x=Math.floor(_*r/t);e[u]+=Math.round(o*((1-c[_])*y(x)+c[_]*y(x+1&a)))}}}}const n=new Rl(e,t,t,t);return n.format=Vr,n.wrapS=n.wrapT=n.wrapR=Qi,n.minFilter=n.magFilter=Xe,n.needsUpdate=!0,n}const Tr=ln(572),ov=Uint8Array.from({length:256*256},()=>Math.floor(256*Tr())),gi=new Kr(ov,256,256,Vr);gi.wrapS=gi.wrapT=Qi,gi.generateMipmaps=!0,gi.minFilter=Vn,gi.magFilter=Xe,gi.needsUpdate=!0;const fh=`
 uniform sampler2D mistMap;
 float plume(vec2 uv){return texture2D(mistMap,uv/256.).r;}
 float swells(vec2 p){
   return .55*plume(p)+.29*plume(p*2.43)+.16*plume(p*6.79);
 }
 vec3 undercast(vec3 v){
   vec2 slope=v.xz/max(-v.y,.08);
   vec2 p=(cameraPosition.xz+slope*(cameraPosition.y-8.))*.015;
   vec4 cover=vec4(0.);
   for(int i=0;i<5;i++){
     float layer=float(i)/4.;
     float a=swells(p);
     float density=smoothstep(.625,.908,a+layer*.94);
     float rim=a-swells(p+vec2(.27,-.32));
     float light=clamp(a*.71+rim*.87+.31-.48*layer,0.,1.);
     vec3 lit=mix(vec3(.445,.57,.743),vec3(1.035,1.01,.97),smoothstep(.10,.82,light));
     cover+=vec4(lit,1.)*density*(1.-cover.a);
     if(cover.a>.99)break;
     p+=slope*.128;
   }
   return mix(vec3(.84,.896,.94),cover.rgb,smoothstep(.066,.41,-v.y));
 }`;function av(i,t){const e={mistMap:{value:gi},time:{value:0},volume:{value:sv()}},n=new Ee(new mi(2200,40,20),new Ze({side:ze,depthWrite:!1,uniforms:e,vertexShader:`varying vec3 ray;
     void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
     varying vec3 ray;
     ${fh}
     uniform float time;
     uniform highp sampler3D volume;
     const int samples=${t?14:32};
     const vec3 lightDir=vec3(.579,.435,-.689);
     float vapor(vec3 q){return texture(volume,q).r;}
     float density(vec3 p){
       vec3 q=p*vec3(.000265,.00032,.000265);
       float wide=vapor(q);
       float billow=.68*wide+.32*vapor(q*2.67);
       float level=(p.y-915.)/410.;
       return max(0.,billow-.513-.20*level*level);
     }
     vec3 atmosphere(vec3 v){
       float sun=max(0.,dot(v,lightDir));
       float sunGlow=pow(sun,10.);
       vec3 horizon=vec3(.84,.896,.94);
       vec3 blue=mix(horizon,vec3(.078,.306,.606),1.-exp(-5.5*v.y));
       blue+=smoothstep(.0,.12,v.y)*vec3(1.,.66,.24)*(.35*sunGlow+.32*pow(sun,100.));
       vec3 glare=vec3(1.,.76,.395)*(.59*pow(sun,400.)+2.2*pow(sun,5600.));
       if(v.y<.014)return blue;
       float march=min(745./v.y,${t?1550:2120}.);
       float stepLen=march/float(samples);
       float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))-.5;
       float entry=(545.-cameraPosition.y)/v.y;
       vec3 p=cameraPosition+v*(entry+stepLen*(.5+${t?.43:.22}*jitter))-vec3(4.5*time,0.,1.6*time);
       vec4 cover=vec4(0.);
       for(int i=0;i<samples;i++){
         float f=density(p);
         if(f>.001){
           float visibility=exp(-15.*density(p+lightDir*105.));
           float scatter=sunGlow*visibility;
           vec3 lit=mix(vec3(.405,.535,.702),vec3(1.035,1.015,.98),visibility);
           lit+=vec3(1.,.632,.215)*(.35*scatter+.086*smoothstep(555.,1030.,p.y));
           float opacity=1.-exp(-.068*f*stepLen);
           cover+=vec4(lit,1.)*opacity*(1.-cover.a);
           if(cover.a>.99)break;
         }
         p+=v*stepLen;
       }
       vec3 c=blue*(1.-cover.a)+cover.rgb;
       c+=glare*(1.-.86*cover.a);
       return mix(blue,c,smoothstep(.015,.126,v.y)*exp(-entry*.00004));
     }
     void main(){
       vec3 v=normalize(ray);
       gl_FragColor=vec4(v.y>0.?atmosphere(v):undercast(v),1.);
     }`}));n.renderOrder=90,i.add(n);const r=new te,s=new hc(new Ni,new Ze({transparent:!0,depthWrite:!1,uniforms:e,vertexShader:`
     uniform float time;
     varying vec2 v;
     varying vec3 samplePos;
     varying float fade;
     void main(){
       vec3 anchor=instanceMatrix[3].xyz;
       vec2 rel=mod(anchor.xz+vec2(1.1*time,0.)-cameraPosition.xz+530.,1060.)-530.;
       float d=length(rel);
       fade=smoothstep(9.,60.,d)*(1.-smoothstep(355.,515.,d));
       vec4 p=viewMatrix*vec4(cameraPosition.x+rel.x,anchor.y,cameraPosition.z+rel.y,1.);
       vec2 up=normalize(viewMatrix[1].xy);
       p.xy+=vec2(up.y,-up.x)*position.x*instanceMatrix[0][0]+up*position.y*instanceMatrix[1][1];
       v=uv-.5;
       samplePos=anchor*.009+vec3(v*vec2(1.19,.62),time*.004);
       gl_Position=projectionMatrix*p;
     }`,fragmentShader:`
     uniform highp sampler3D volume;
     varying vec2 v;
     varying vec3 samplePos;
     varying float fade;
     void main(){
       float n=.73*texture(volume,samplePos).r+.27*texture(volume,samplePos*3.54).r;
       float a=smoothstep(.235,.61,n-2.7*dot(v,v));
       vec3 c=mix(vec3(.65,.749,.875),vec3(1.,.995,.975),n+v.y*.95);
       gl_FragColor=vec4(c,a*fade*.72);
     }`}),t?39:100);for(let o=0;o<s.count;o++)r.makeScale(170+Tr()*255,32+Tr()*128,1).setPosition(Tr()*1060,Tr()**2*150-9,Tr()*1060),s.setMatrixAt(o,r);return s.frustumCulled=!1,s.renderOrder=2,i.add(s),(o,a)=>{n.position.copy(o.position),e.time.value=a}}const vi=175,Oc=12,un=64,{sin:Oe,cos:Ge,PI:hn,floor:fn,hypot:dh,max:Kn,min:Co}=Math,ph=(i,t)=>2*hn*(t%i)/i,Po=Array.from({length:Oc},(i,t)=>{const e=ln(2271+t*157),n=Array.from({length:12},()=>e()*hn*2),r=[];for(let s=0;s<un;s++){const o=ph(un,s);let a=.99+(.14+.09*(t%4))*Ge(2*o+n[1])+.12*Oe(3*o+n[2]);for(let c=4;c<12;c++)a+=.31*Ge(o*c+n[c])/c;r.push(Kn(.46,a-.17*e()**3))}return r});function mh(i,t,e){const n=ln(Math.imul(i,73856093)^Math.imul(t,19349663)^56991),r=(i+.21+n()*.58)*vi,s=(t+.2+n()*.6)*vi,o=Ge(i*.77+t*.44)+.51*Oe(t*.61-i*.57),a=Kn(52,75+112*n()+58*o),c=29+n()*36+(i>=-1&&i<=0&&t>=-4&&t<=0?45:80)*Kn(0,.3+o*.46);if(i===-1&&t===-1)return e(-126,-116,133,50,3,.2),e(-162,-142,98,70,0,.6);if(i===0&&t===-1)return e(116,-99,85,61,1,2.1);if(i===-1&&t===-2)return e(-168,-283,87,85,6,.72),e(-196,-292,144,53,10,.21);if(i===0&&t===-2)return e(164,-295,195,67,5,1.37),e(125,-251,115,37,6,.9),e(217,-244,147,62,7,.81);if(t===-3&&i===0)return e(143,-429,92,82,0,.36),e(175,-385,141,62,5,1.19);if(t===-3&&i===-1)return e(-158,-460,154,74,2,1.06),e(-115,-445,92,58,8,.23);if(!(n()<.18)&&(e(r,s,a,c,fn(n()*Oc),n()*2*hn),n()<.63)){const l=2*hn*n();e(r+c*.95*Ge(l),s+c*.95*Oe(l),Kn(41,a*(.43+n()*.77)),c*(.28+n()*.52),fn(n()*Oc),l)}}function Bc(i,t){let e=0;const n=fn(i/vi),r=fn(t/vi);function s(o,a,c,l,u,h){const d=i-o,f=t-a;if(d*d+f*f>(l*2.07+5)**2)return;const g=(Math.atan2(f,d)+h+2*hn)*un/(2*hn),v=Po[u],m=fn(g)%un,p=Kn(v[m],v[(m+1)%un],v[(m+un-1)%un]);dh(d,f)<(p*1.15+.1)*l+4&&(e=Kn(e,c*1.12+12))}for(let o=n-2;o<=n+2;o++)for(let a=r-2;a<=r+2;a++)mh(o,a,s);return e}function gh(i,t){const e=t===2,n=t===0,r=ln(971+i*2371),s=Po[i],o=[],a=[],c=[],l=un>>2-t,u=n?[[-1,1.22],[.2,1.04],[.62,.95],[.89,.91],[.94,.9],[.98,.81],[1,.6],[1,.24],[1,.001]]:[[-1,1.22],[0,1.13],[.2,1.04],[.33,1.08],[.36,1],[.47,1.02],[.62,.95],[.67,1],[.7,.96],[.77,.95],[.89,.91],[.92,.94],[.94,.9],[.966,.88],[.98,.81],[.997,.71],[1,.6],[1,.48],[1,.36],[1,.24],[1,.12],[1,.001]],h=2*hn*r(),d=r()*.16-.08;function f(R,D){return .056*Oe(R*3.2+h)*Ge(4*D-1.5)+.021*Oe(9*R+D*5+h)+.009*Oe(13*D-R*6)-(.043+.045*(i%5))*(1-Ge(2.3*R+h+.56*D))*.5}const g=(R,D)=>Gn.smoothstep(Oe(R*9+h)+Ge(D*7),-1.2,.28),v=(R,D)=>R*l+D%l;for(let R=0;R<u.length;R++){const[D,B]=u[R];for(let F=0;F<l;F++){const k=ph(l,F),z=F*un/l,et=s[z]-.5*(s[(z+un-2)%un]+s[(z+2)%un]),G=.063*Oe(k*14+D*9.3)+.045*Ge(k*5+D*12.7),K=(.98-D)*(.12*Ge(h)+.07*Oe(3*k+h)),nt=B*(s[z]+(D<.98?G+K:0)),lt=Ge(k)*nt,_t=Oe(k)*nt,Pt=.021*Oe(2*k+h)+.012*Ge(7*k+h),Ot=D+f(lt,_t)*Gn.smoothstep(D,0,.96)+(D<.95?Pt:0);o.push(lt+Co(0,D-.98)*d,Ot,_t);const Rt=.31+et*2.49+.21*Oe(h+k*13)+.19*r()+G;if(a.push(D<.95?Kn(.07,Rt):.88-.64*g(lt,_t),Gn.smoothstep(D,.94,1),0),R>0){const $=v(R-1,F),Z=v(R-1,F+1),W=v(R,F),Q=v(R,F+1);c.push($,W,Z,Z,W,Q)}}}const m=new $s(new I,new I(0,-1,0)),p=new I,y=new I,_=new I,x=new I;function C(R,D,B){m.origin.set(R,2,D);const F=fn(B*l/(2*hn));for(let k=u.length-2;k>=0&&u[k][0]>.9;k--){const z=6*(k*l+F);for(let et=z;et<z+6;et+=3)if(y.fromArray(o,c[et]*3),_.fromArray(o,c[et+1]*3),x.fromArray(o,c[et+2]*3),m.intersectTriangle(y,_,x,!1,p))return p.y-.004}}const T=Array(o.length/3*2).fill(0),P=Array(o.length/3).fill(0),w=ln(673+i*47),E=425+fn(w()*230);for(let R=0;R<E;R++){const D=w()*2*hn,B=Math.sqrt(w())*.757*s[fn(D*un/(2*hn))],F=Ge(D)*B,k=Oe(D)*B,z=.053+.058*w(),et=.1+.76*w(),G=Oe(F*8)+Ge(k*12)+i*.1>1.6*w()-.4,K=(G?.52:.8)*z;if(g(F,k)<.13||R%(n?8:e?1:2))continue;const nt=C(F,k,D);if(nt===void 0)continue;const lt=G?.25:.75;for(let _t=0;_t<(n?1:2);_t++){const Pt=o.length/3,Ot=D+_t*hn*.5,Rt=K*Ge(Ot),$=K*Oe(Ot);for(let Z of[-1,1])o.push(F+Rt*Z,nt,k+$*Z,F+Rt*Z,nt+z,k+$*Z),a.push(et,.03,G?1:.7,et,1,G?1:.7),T.push(lt+Z*.23,.02,lt+Z*.23,.993),P.push(0,z);c.push(Pt,Pt+1,Pt+2,Pt+2,Pt+1,Pt+3)}}const M=new ae;return M.setAttribute("uv",new kt(T,2)),M.setAttribute("tip",new kt(P,1)),M.setAttribute("position",new kt(o,3)),M.setAttribute("color",new kt(a,3)),M.setIndex(c),M.computeVertexNormals(),M}function cv(){const t=new Uint8Array(524288),e=ln(3788);function n(s,o,a,c){for(let l=Kn(0,fn(o-a));l<Co(256,o+a);l++)for(let u=Kn(0,fn(s-a));u<Co(256*2,s+a);u++){const h=(u-s)**2+(l-o)**2;if(h>a*a)continue;const d=Co(255,c*(.73+.27*e()-.26*h/(a*a))),f=(l*256*2+u)*4;t[f]=t[f+1]=t[f+2]=d,t[f+3]=255}}n(0,0,9,680);for(const s of[128,384])for(let o=0;o<233;o++)n(s,o,1+(242-o)*.013,82);for(let s=0;s<161;s++){const o=51+s*1.17,a=(229-o)*(.11+.44*e())+4,c=s%2?1:-1,l=144+145*e(),u=.67*e()-.6;for(let h=0;h<a;h+=1.5){const d=o+(u+.26*h/a)*h,f=(.32+.68*(1-h/a))*(4+6*e());n(128+c*h,d,f,l*.77);for(let g=0;g<9;g++)n(128+c*(h+f*e()),d+1.9*f*e(),1.6*e()+.6,l)}}for(let s=0;s<72;s++){const o=e()*hn*2,a=Math.sqrt(e()),c=384+82*a*Ge(o),l=149+77*a*Oe(o),u=8+21*e(),h=122+167*e();n(c,l,u*.85,h*.59);for(let d=0;d<80;d++){const f=e()*hn*2,g=u*Math.sqrt(e());n(c+g*Ge(f),l+g*Oe(f),1+4*e(),h*(1+.49*Oe(f)))}}const r=new Kr(t,256*2,256);return r.generateMipmaps=!0,r.magFilter=Xe,r.minFilter=Vn,r.needsUpdate=!0,r}function vh(i){i.vertexShader=`attribute float tip;
`+i.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   float stature=clamp(2.16*length(modelMatrix[0].xyz),74.,145.);
   transformed.y+=tip*(stature/length(modelMatrix[1].xyz)-1.);
 `)}function lv(){const t=ln(703),e=Float32Array.from({length:256*256},()=>t()),n=new Uint8Array(256*256*4);function r(a,c,l){const u=a/l,h=fn(u),d=u-h,f=c/l,g=fn(f),v=f-g,m=g*256,p=(g+1)%(256/l)*256,y=(h+1)%(256/l);return(e[m+h]*(1-d)+e[m+y]*d)*(1-v)+(e[p+h]*(1-d)+e[p+y]*d)*v}for(let a=0;a<256*256;a++){const c=a%256,l=fn(a/256),u=r(c,l,32)*.43+r(c,l,16)*.31+r(c,l,8)*.26,h=r(c,l,4)*.48+r(c,l,2)*.32+e[a]*.2;n[4*a]=255*u,n[4*a+1]=255*h,n[4*a+2]=255*Math.abs(2*u+.68*h-1.34)*.72,n[4*a+3]=255*e[a]}const s=new Kr(n,256,256);s.wrapS=s.wrapT=Qi,s.generateMipmaps=!0,s.magFilter=Xe,s.minFilter=ed,s.needsUpdate=!0;const o=new kp({vertexColors:!0,map:cv(),alphaTest:.34,alphaToCoverage:!0,side:He});return o.onBeforeCompile=a=>{vh(a),a.uniforms.mistMap={value:gi},a.uniforms.stoneNoise={value:s},a.vertexShader=`varying vec3 ridgePoint;
`+a.vertexShader.replace("#include <worldpos_vertex>",`
     #include <worldpos_vertex>
     ridgePoint=(modelMatrix*vec4(transformed,1.)).xyz;
   `),a.fragmentShader=`
     ${fh}
     varying vec3 ridgePoint;
     uniform sampler2D stoneNoise;
     vec4 field(vec2 p){return texture2D(stoneNoise,p);}
   `+a.fragmentShader.replace("#include <color_fragment>",`
     vec3 p=ridgePoint;
     vec3 weights=pow(abs(normalize(cross(dFdx(p),dFdy(p)))),vec3(3.));
     weights/=dot(weights,vec3(1.));
     vec4 wide=field(p.xz*.009+.00044*p.y);
     float snow=smoothstep(168.,193.,p.y+wide.r*27.+10.*sin(p.x*.021)+11.*wide.g);
     vec3 tint;
     float relief=.0;
     if(vColor.b>.5){
       tint=mix(vec3(.005,.046,.031),vec3(.086,.31,.056),vColor.r);
       if(vColor.b<.8)tint*=vec3(1.71,1.04,.76);
       tint=mix(tint,vec3(.59,.73,.88),snow*smoothstep(.58,1.,vColor.g));
       tint*=.16+1.63*vColor.g;
     }else{
       vec4 rockNoise=weights.x*field(p.zy*vec2(.024,.012))+
                      weights.y*field(p.xz*.016)+weights.z*field(p.xy*vec2(.024,.012));
       vec4 grit=field((p.xz+p.y*.76)*.065);
       float layer=field(vec2(p.y*.026+dot(p.xz,vec2(.002,.003)),p.z*.004)+.061*wide.r).r;
       float mineral=clamp(.41*vColor.r+.58*wide.r+.69*rockNoise.r+.39*layer-.48,.0,1.);
       vec3 rock=mix(vec3(.015,.026,.048),vec3(.65,.48,.28),pow(mineral,1.65));
       float facet=rockNoise.g*1.7+grit.g+wide.g+layer*.46-2.05;
       float joint=smoothstep(.02,.13,rockNoise.b+.08*(grit.g-.5));
       float shelf=smoothstep(.24,.46,layer+.093*rockNoise.g);
       rock*=max(.28,.38+.97*vColor.r+.7*facet+.48*rockNoise.b)*(.47+.53*joint)*(.53+.47*shelf);
       relief=1.41*rockNoise.r+.36*rockNoise.g+.23*wide.b+.72*layer+.38*shelf+.17*joint;
       float moss=smoothstep(.54,.85,wide.r+rockNoise.b*.38)*smoothstep(50.,140.,p.y);
       float grass=smoothstep(.28,.72,vColor.g+.32*facet+.57*(wide.r-.5));
       vec3 pasture=mix(vec3(.011,.079,.034),vec3(.48,.64,.11),clamp(.61*wide.r+.82*facet+.45*rockNoise.r,.0,1.));
       pasture*=.035+1.1*vColor.r;
       tint=mix(mix(rock,pasture*.29,moss),pasture,grass);
       float drift=smoothstep(.38,.77,vColor.g+.29*weights.y+.22*facet+.26*wide.r);
       tint=mix(tint,vec3(.81,.92,1.)*(.82+.23*facet),snow*max(drift,.09*mineral));
       tint*=mix(vec3(.22,.36,.64),vec3(1.),smoothstep(9.,136.,p.y+19.*rockNoise.r));
     }
     diffuseColor.rgb*=tint;
   `).replace("#include <normal_fragment_maps>",`
     vec3 gx=cross(dFdy(-vViewPosition),normal),gy=cross(normal,dFdx(-vViewPosition));
     vec3 grad=gx*dFdx(relief)+gy*dFdy(relief);
     normal=normalize(normal-grad/max(length(grad),abs(dot(gx,dFdx(-vViewPosition)))+.00001));
     if(vColor.b>.5)normal=mat3(viewMatrix)*vec3(0.,1.,0.);
   `).replace("#include <fog_fragment>",`
     #include <fog_fragment>
     if(p.y<82.)gl_FragColor.rgb=mix(undercast(normalize(p-cameraPosition)),gl_FragColor.rgb,smoothstep(-4.,65.,p.y+25.*(wide.r-.5)));
   `)},o}function uv(i,t){const e=lv(),n=new Eu({depthPacking:gl,map:e.map,alphaTest:e.alphaTest,side:He});n.onBeforeCompile=vh;const r=Po.map((l,u)=>gh(u,0)),s=Po.map((l,u)=>gh(u,t?1:2)),o=[];let a,c;return(l,u)=>{const h=Math.round(l/vi),d=Math.round(u/vi);if(h===a&&d===c)return;a=h,c=d;let f=0;function g(v,m,p,y,_,x){const C=dh(v-h*vi,m-d*vi);if(C>1470)return;const T=(C<(t?425:510)?s:r)[_];if(f===o.length){const w=new Ee(T,e);w.customDepthMaterial=n,w.matrixAutoUpdate=!1,o.push(w),i.add(w)}const P=o[f++];P.visible=!0,P.geometry=T,P.position.set(v,0,m),P.rotation.y=x,P.scale.set(y,p,y),P.castShadow=P.receiveShadow=C<370,P.updateMatrix()}for(let v=h-9;v<=h+8;v++)for(let m=d-9;m<=d+8;m++)mh(v,m,g);for(;f<o.length;f++)o[f].visible=!1}}function hv(i){const t=new hs({vertexColors:!0,specular:6648202,shininess:59});return t.onBeforeCompile=e=>{e.uniforms.arms={value:i},e.vertexShader=`
   attribute float finish,shoulder;
   uniform mat3 arms[2];
   varying float surface;
   varying vec3 localPoint;
  `+e.vertexShader.replace("#include <beginnormal_vertex>",`
   #include <beginnormal_vertex>
   mat3 pose=shoulder>0.?arms[0]:arms[1];
   if(shoulder!=0.)objectNormal=pose*objectNormal;
  `).replace("#include <begin_vertex>",`
   #include <begin_vertex>
   if(shoulder!=0.){
    vec3 hinge=vec3(shoulder*.77,.6,-.32);
    transformed=hinge+pose*(position-hinge);
   }
   surface=finish;localPoint=transformed;
  `),e.fragmentShader=`varying float surface; varying vec3 localPoint;
`+e.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 eye=normalize(vViewPosition);
   vec3 ray=inverseTransformDirection(reflect(-eye,normal),viewMatrix);
   float rim=pow(1.-clamp(dot(eye,normal),0.,1.),3.);
   float h=ray.y+.032*sin(23.*ray.x+4.*ray.z)+.021*sin(32.*ray.z);
   vec3 env=mix(vec3(.025,.037,.061),vec3(.25,.34,.48),smoothstep(-.43,-.06,h));
   env+=vec3(.58,.7,.8)*smoothstep(-.09,.045,h);
   env=mix(env,vec3(.135,.27,.48),smoothstep(.04,.52,h));
   env+=vec3(.76,.82,.9)*smoothstep(.46,.68,h);
   env+=vec3(1.,.82,.63)*pow(max(0.,dot(ray,normalize(vec3(.9,.83,-.55)))),85.)*3.;
   float strip=pow(max(0.,1.-abs(h-.16)),35.);
   float trim=pow(max(0.,1.-abs(h+.49)),40.);
   env+=vec3(.96,.97,1.)*(.92*strip+.43*trim);
   float metal=max(surface,0.);
   vec3 tint=diffuseColor.rgb;
   vec3 reflection=mix(vec3(.055),tint*.96+.055,metal);
   outgoingLight=outgoingLight*(1.-.58*metal)+env*(reflection+rim*.26)+tint*.14;
   outgoingLight+=vec3(.024,.046,.072)*rim;
   vec3 p=vec3(abs(localPoint.x),localPoint.yz)-vec3(.535,.34,1.01);
   outgoingLight+=vec3(.015,.33,.68)*exp(-4.2*length(p))*smoothstep(.53,.98,localPoint.z);
   outgoingLight=mix(outgoingLight,tint,step(surface,-.5));
   #include <opaque_fragment>`)},t}const we=14804970,_e=7439258,xe=856865,se=2504525,Ce=13931065,dn=14627379,ms=13172735,Hi=581375,gs=16744489,je=12306387,ki=2304050,fv=new I(0,1,0);function _h(i){const t=[],e=[],n=[],r=[],s=[];let o=0;function a(d){o=d}function c(d,f,g=0,v=0,m=0){const p=d.attributes.position,y=d.attributes.normal,_=new Vt(f),x=f===ms||f===Hi||f===gs?-1:f===dn?.12:f===we?.2:f===se?.46:.84,C=d.boundingBox;for(let T=0;T<(d.index?d.index.count:p.count);T++){const P=d.index?d.index.getX(T):T;t.push(g+p.getX(P),v+p.getY(P),m+p.getZ(P));let w=y.getX(P),E=y.getY(P),M=y.getZ(P),R=1;if(C&&x>0){const D=(p.getX(P)-C.min.x)/(C.max.x-C.min.x)-.5,B=(p.getY(P)-C.min.y)/(C.max.y-C.min.y)-.5;w+=.34*D*Math.abs(M),E+=(.52*B+.054)*Math.abs(M),R=.92+.52*B}e.push(w,E,M),n.push(_.r*R,_.g*R,_.b*R),r.push(x),s.push(o)}}function l(d,f,g,v=.04,m=.012){const p=new ss(f.map(([_,x])=>new ut(_,x))),y=new yo(p,{depth:v,bevelEnabled:m>0,bevelThickness:m,bevelSize:m,bevelSegments:1});y.computeBoundingBox(),c(y,d,0,0,g)}function u(d,f,g,v,m=v,p=8){const y=new I(...f),_=new I(...g),x=_.clone().sub(y),C=new pi(m,v,x.length(),p);C.applyQuaternion(new rr().setFromUnitVectors(fv,x.normalize()));const T=y.lerp(_,.5);c(C,d,T.x,T.y,T.z)}function h(){const d=new ae;for(const[f,g,v]of[["position",t,3],["normal",e,3],["color",n,3],["finish",r,1]])d.setAttribute(f,new kt(g,v));return d.setAttribute("shoulder",new Wd(s,1)),new Ee(d,i)}return{part:c,panel:l,strut:u,mesh:h,shoulder:a}}function dv(i){const{panel:t,strut:e,mesh:n}=_h(i);t(xe,[[.05,.18],[.77,.16],[1.6,-.08],[2.14,-.54],[1.13,-.37],[.27,-.24]],-.19,.18,.023),t(_e,[[.26,.016],[1.42,-.13],[1.68,-.34],[.66,-.235]],.01,.035,.006),t(se,[[.59,-.05],[1.34,-.2],[2.25,-.555],[1.39,-.441],[.87,-.35]],.061,.08),t(je,[[.99,-.2],[1.4,-.26],[2.13,-.521],[1.51,-.427]],.15,.018,.005),t(Ce,[[1.11,-.34],[1.81,-.49],[1.49,-.468],[1.29,-.436]],.163,.01,.004);for(let r=0;r<5;r++){const s=.59+.079*r;e(r===0?gs:xe,[s,-.095-r*.02,.15],[s+.082,-.267-r*.024,.15],.019)}e(_e,[.29,-.26,-.07],[.86,-.159,.11],.07,.045),e(Ce,[.74,-.195,.075],[1.15,-.116,.18],.026),t(xe,[[.23,-.1],[.74,.218],[1.44,.23],[2.86,.081],[2.5,-.019],[1.63,-.168],[.77,-.204]],.112,.103,.015),t(_e,[[.56,-.096],[1.16,.162],[2.76,.07],[1.42,-.112]],.212,.048,.009),t(we,[[.8,.045],[1.24,.168],[1.98,.126],[1.59,.006],[1.18,-.012]],.269,.053,.007),t(we,[[1.64,.003],[2.079,.128],[2.743,.073],[2.39,-.01],[1.97,-.037]],.277,.047,.006),t(dn,[[2.52,.1],[2.86,.083],[2.429,-.011]],.333,.023,.002),t(se,[[1.208,-.063],[1.668,-.018],[2.33,-.029],[1.61,-.121]],.29,.03,.003),t(Hi,[[1.39,-.067],[1.73,-.04],[1.99,-.041],[1.655,-.081]],.323,.01,.001),t(ki,[[.1,.2],[.69,.39],[1.074,-.08],[.788,-.206],[.089,-.216]],.194,.132,.022);for(let r=0;r<4;r++){const s=.559+.087*r;e(r===3?Ce:je,[s,.036-.027*r,.345],[s+.048,-.122-.019*r,.348],.015)}t(xe,[[0,.08],[.58,.477],[1.58,.794],[3.245,1.254],[2.32,.484],[1.58,.294],[.51,.063]],-.242,.31,.024),t(_e,[[.3,.271],[1.43,.777],[3.2,1.216],[2.51,.724],[1.12,.248]],.063,.099,.016),t(je,[[.49,.364],[1.53,.824],[2.89,1.164],[2.46,.87],[1.26,.52]],.173,.064,.014),t(Ce,[[.62,.505],[1.49,.83],[2.842,1.179],[1.538,.736]],.25,.024,.005),t(we,[[.596,.41],[1.371,.736],[1.719,.792],[1.457,.57],[.81,.285]],.253,.107,.018),t(we,[[1.563,.59],[1.817,.819],[2.943,1.168],[2.58,.92],[2.303,.799]],.247,.105,.013),t(dn,[[2.599,1.062],[3.25,1.271],[2.79,.939],[2.55,.883]],.371,.022,.005),t(se,[[1.008,.341],[1.557,.566],[2.868,1.031],[2.34,.644],[1.19,.262]],.365,.072,.011),t(_e,[[1.1,.285],[2.266,.643],[1.962,.47],[1.358,.25]],.454,.017,.003),t(Hi,[[1.204,.379],[1.642,.547],[2.787,.95],[2.352,.736],[1.478,.404]],.452,.009,.002),t(ms,[[1.489,.458],[2.79,.95],[2.552,.838],[1.584,.462]],.467,.008,.001),t(je,[[.69,.449],[1.15,.611],[1.261,.494],[1.036,.374],[.92,.285]],.389,.081,.009);for(let r=0;r<4;r++){const s=1.115+.088*r;e(r===2?gs:ki,[s,.612+.037*r,.39],[s+.059,.72+.029*r,.39],.013)}t(se,[[.178,.228],[.339,.59],[1.024,1.08],[.72,.55],[.398,.232]],.297,.108,.013),t(we,[[.331,.464],[.413,.611],[.929,.992],[.589,.589]],.421,.043,.007),t(dn,[[.584,.773],[1.042,1.105],[.819,.867]],.478,.024,.004),e(xe,[.15,.214,.35],[.797,.603,.541],.091,.064),e(je,[.308,.293,.408],[.911,.679,.572],.041),e(Ce,[.673,.521,.514],[.754,.575,.542],.064),t(xe,[[.07,.338],[.274,.445],[.834,.518],[1.048,.28],[.69,.009],[.205,.073]],.438,.091,.014),t(we,[[.16,.36],[.359,.463],[.703,.457],[.85,.354],[.546,.181],[.228,.095]],.548,.083,.019),t(_e,[[.592,.149],[.861,.334],[1.063,.285],[.81,.108],[.61,.071]],.54,.046,.006);for(let r=0;r<3;r++)e(xe,[.381+.082*r,.303+.024*r,.663],[.431+.082*r,.406+.009*r,.662],.018);return e(ki,[0,0,-.14],[0,0,.51],.31,.249,12),e(Ce,[0,0,.48],[0,0,.54],.217,.193,12),e(se,[0,0,.54],[0,0,.57],.161,.145,12),n()}function pv(i){const{part:t,panel:e,strut:n,mesh:r,shoulder:s}=_h(i);n(se,[0,.74,-.33],[0,1.3,-.61],.205,.235),t(new mi(1,16,10).scale(.319,.36,.403),we,0,1.3,-.58),e(_e,[[-.286,1.42],[0,1.5],[.286,1.42],[.259,1.156],[0,1.056],[-.259,1.156]],-.284,.133,.02),e(we,[[-.19,1.59],[0,1.695],[.19,1.59],[.168,1.23],[0,1.149],[-.168,1.23]],-.238,.106),e(dn,[[-.041,1.689],[.041,1.689],[.014,1.297],[-.014,1.297]],-.128,.028,.005),e(se,[[-.18,1.326],[0,1.27],[.18,1.326],[.13,1.13],[0,1.025],[-.13,1.13]],-.13,.058,.007),e(_e,[[-.14,1.268],[0,1.217],[.14,1.268],[.115,1.204],[0,1.134],[-.115,1.204]],-.06,.02,.005),e(Hi,[[-.113,1.18],[0,1.134],[.113,1.18],[0,1.081]],-.043,.019,.002),n(Ce,[0,.899,-.416],[0,1.042,-.484],.297,.246,12),n(xe,[0,-.49,.369],[0,.67,-.137],.315,.54),n(_e,[0,-.44,.365],[0,.06,.178],.296,.38),n(xe,[0,-.58,.416],[0,-.288,.31],.325,.37),e(xe,[[-.4,.855],[0,1.024],[.4,.855],[.31,.12],[0,-.322],[-.31,.12]],.07,.43,.027),e(_e,[[-.327,.835],[0,.963],[.327,.835],[.18,.39],[0,.183],[-.18,.39]],.48,.09,.022),e(we,[[-.227,.832],[0,.921],[.227,.832],[.14,.503],[0,.461],[-.14,.503]],.594,.076,.017),e(ki,[[-.159,.82],[0,.878],[.159,.82],[.143,.664],[0,.508],[-.143,.664]],.688,.039,.011),n(Ce,[0,.708,.723],[0,.708,.771],.15,.143,8),n(se,[0,.708,.771],[0,.708,.832],.123,.108,8),n(Hi,[0,.708,.832],[0,.708,.836],.076,.065,8),n(ms,[0,.708,.836],[0,.708,.841],.042,.042,8),e(se,[[-.165,.574],[0,.465],[.165,.574],[.155,.244],[0,.079],[-.155,.244]],.569,.106,.012);for(let o=0;o<3;o++){const a=.414-o*.076;e(o===0?gs:_e,[[-.107,a],[0,a-.044],[.107,a],[.105,a-.028],[0,a-.075],[-.105,a-.028]],.679,.03,.004)}for(let o=0;o<4;o++){const a=.228-o*.157;e(o===3?dn:_e,[[-.176,a],[0,a-.052],[.176,a],[.152,a-.062],[0,a-.122],[-.152,a-.062]],.56+o*.079,.103,.01)}for(const o of[-1,1]){const a=(l,u,h)=>[l*o,u,h],c=(l,u,...h)=>e(l,u.map(([d,f])=>[d*o,f]),...h);c(Ce,[[.207,1.21],[.281,1.42],[.502,1.721],[.398,1.379],[.28,1.193]],-.326,.12),c(se,[[.215,1.113],[.208,1.395],[.346,1.34],[.319,1.099]],-.234,.12),n(ms,a(.242,1.165,-.094),a(.259,1.31,-.094),.021),c(xe,[[.028,1.027],[.221,1.016],[.317,.86],[.235,.851],[.033,.95]],-.026,.233,.013),c(dn,[[.197,1.061],[.309,1.087],[.253,.819],[.212,.909]],.212,.033,.005),n(se,a(.24,1.13,-.003),a(.33,1.42,-.06),.069,.048,8),n(je,a(.329,1.392,-.06),a(.468,1.819,-.069),.031,.008,6),n(gs,a(.452,1.759,-.069),a(.477,1.829,-.069),.018,.016,6),c(se,[[.052,.965],[.31,1.029],[.415,.916],[.357,.711],[.273,.737]],.43,.171,.016),c(we,[[.178,.931],[.282,1.04],[.454,.984],[.474,.813],[.324,.739]],.622,.152,.011),c(dn,[[.291,1.005],[.387,.954],[.406,.834],[.31,.867]],.774,.023,.003),c(xe,[[.233,.179],[.42,.227],[.561,-.238],[.359,-.59],[.201,-.401]],.406,.167,.017),n(je,a(.28,.126,.653),a(.266,-.334,.859),.047,.038),n(Ce,a(.279,.061,.706),a(.268,-.216,.828),.05,.054),n(_e,a(.403,.16,.529),a(.382,-.284,.614),.05,.062);for(let l=0;l<3;l++){const u=.046-l*.098;c(_e,[[.311,u],[.463,u+.069],[.463,u-.002],[.307,u-.098]],.665,.049,.005)}n(se,a(.38,.684,-.33),a(.82,.603,-.285),.3,.267),s(o),n(xe,a(.77,.6,-.32),a(1.047,-.023,-.296),.224,.154),n(we,a(.832,.429,-.314),a(.951,.135,-.322),.208,.162),n(Ce,a(.961,.124,-.309),a(.997,.053,-.301),.153,.16),n(se,a(1.04,.016,-.46),a(1.04,.016,-.098),.204,.162),n(_e,a(1.04,.016,-.106),a(1.04,.016,-.06),.117,.11),n(se,a(1.03,.013,-.274),a(1.442,-.536,.266),.16,.138),n(we,a(1.109,-.112,-.148),a(1.367,-.471,.213),.22,.166),c(we,[[.932,.019],[1.206,-.109],[1.459,-.473],[1.238,-.503],[1.061,-.24]],.014,.138,.019),c(dn,[[.964,-.019],[1.135,-.097],[1.328,-.357],[1.167,-.232]],.182,.023,.008),n(xe,a(1.38,-.499,.246),a(1.443,-.618,.349),.148,.134),n(Ce,a(1.373,-.492,.237),a(1.406,-.535,.286),.155,.154),n(se,a(1.45,-.618,.336),a(1.517,-.747,.429),.14,.111,6);for(let l=0;l<3;l++)n(_e,a(1.43+l*.057,-.695,.443),a(1.437+l*.057,-.769,.451),.025);c(_e,[[.852,.371],[1.027,.286],[1.176,.011],[1.088,-.159],[.873,.012]],-.172,.233,.021),n(se,a(1.084,-.005,.038),a(1.084,-.005,.127),.142,.114,10),n(Ce,a(1.084,-.005,.127),a(1.084,-.005,.166),.088,.082,10),n(xe,a(1.084,-.005,.166),a(1.084,-.005,.189),.049,.044,8),c(se,[[1.085,-.083],[1.34,-.115],[1.736,-.654],[1.31,-.611],[1.169,-.425]],.173,.09,.025),c(_e,[[1.249,-.243],[1.521,-.302],[1.943,-.617],[1.527,-.554],[1.31,-.495]],.279,.049,.009),c(dn,[[1.509,-.361],[1.908,-.594],[1.479,-.505]],.333,.026,.003),c(we,[[1.055,-.075],[1.327,-.166],[1.553,-.507],[1.333,-.424],[1.164,-.216]],.294,.092,.02),c(ki,[[1.124,-.141],[1.302,-.218],[1.425,-.404],[1.272,-.321]],.407,.022,.005),c(Ce,[[1.221,-.206],[1.282,-.241],[1.363,-.343]],.436,.018,.004),n(je,a(1.401,-.517,.318),a(1.482,-.703,.489),.144,.131,8),n(se,a(1.414,-.554,.358),a(1.479,-.68,.441),.159,.16,8);for(let l=0;l<4;l++)n(ki,a(1.399+l*.055,-.612,.516),a(1.411+l*.056,-.764,.538),.035,.028,6),n(_e,a(1.411+l*.056,-.764,.538),a(1.389+l*.056,-.783,.494),.031,.024,6);s(0),n(se,a(.204,-.486,.354),a(.467,-1.028,.514),.246,.176),n(we,a(.249,-.523,.364),a(.425,-.913,.499),.246,.191),c(se,[[.12,-.43],[.184,-.325],[.381,-.42],[.466,-.714],[.349,-.855],[.224,-.704]],.538,.105,.022),c(Ce,[[.239,-.445],[.371,-.499],[.431,-.714],[.315,-.657]],.669,.045,.005),n(Ce,a(.35,-.56,.484),a(.525,-.904,.591),.034),n(xe,a(.467,-1.039,.409),a(.467,-1.039,.75),.201,.182),n(se,a(.467,-1.038,.586),a(.622,-1.259,1.328),.19,.14),n(we,a(.478,-1.048,.711),a(.61,-1.213,1.21),.218,.171),n(dn,a(.601,-1.208,1.197),a(.611,-1.221,1.254),.168,.155),n(xe,a(.622,-1.259,1.302),a(.65,-1.34,1.621),.185,.143),c(we,[[.367,-1.067],[.542,-.841],[.706,-.876],[.809,-1.259],[.604,-1.441],[.48,-1.345]],1.234,.155,.018),c(se,[[.478,-1.039],[.595,-.915],[.657,-.946],[.725,-1.223],[.617,-1.268]],1.422,.041,.009),n(Hi,a(.574,-1.013,1.488),a(.653,-1.194,1.488),.018),c(xe,[[.147,-.27],[.493,-.289],[.854,-.853],[.481,-.761],[.347,-.683]],.645,.206,.018),c(je,[[.182,-.333],[.418,-.323],[.709,-.671],[.445,-.612],[.303,-.559]],.867,.125,.018),c(we,[[.202,-.329],[.365,-.352],[.622,-.546],[.432,-.533],[.285,-.455]],1.013,.049,.01),c(se,[[.352,-.53],[.594,-.603],[.894,-.894],[.698,-.868],[.459,-.71]],.87,.102,.013),c(dn,[[.483,-.627],[.607,-.666],[.856,-.855],[.714,-.807]],.987,.036,.006),n(xe,a(.31,-.503,.911),a(.31,-.503,1.054),.077,.072,10),n(Ce,a(.31,-.503,1.054),a(.31,-.503,1.082),.054,.048,8),n(xe,a(.527,-.873,.873),a(.627,-1.198,1.15),.172,.191),n(je,a(.669,-.815,.855),a(.73,-1.179,1.34),.053,.071),c(xe,[[.63,-.937],[.814,-.861],[1.071,-1.598],[.762,-1.427]],.937,.277,.016),c(_e,[[.694,-.921],[.829,-.958],[1.061,-1.532],[.797,-1.292]],1.225,.103,.012),c(we,[[.682,-.926],[.847,-.999],[.962,-1.35],[.761,-1.153]],1.349,.052,.011),c(dn,[[.754,-1.056],[.814,-1.102],[.877,-1.235]],1.414,.014,.004),c(je,[[.342,-1.092],[.483,-.98],[.504,-1.336],[.305,-1.533]],1.121,.309,.014),c(se,[[.398,-1.105],[.536,-.939],[.487,-1.191],[.358,-1.366]],1.456,.043,.011),n(je,a(.58,-.869,1.405),a(.58,-.869,1.463),.045,.039,8),n(se,a(.532,.648,.095),a(.539,.374,.866),.273,.237,12),c(we,[[.328,.754],[.524,.896],[.781,.687],[.804,.483],[.634,.224],[.388,.241],[.283,.517]],.561,.251,.031),c(se,[[.385,.748],[.536,.826],[.723,.69],[.716,.592],[.381,.59]],.849,.022);for(let l=0;l<3;l++)n(_e,a(.415+l*.021,.629+l*.055,.889),a(.683-l*.042,.629+l*.055,.889),.013);c(se,[[.609,.849],[.865,.74],[.922,.506],[.818,.185],[.63,.307]],.562,.223,.019),c(je,[[.704,.813],[.846,.767],[.906,.548],[.771,.446]],.805,.087,.01),n(Ce,a(.747,.824,.744),a(.826,.769,.853),.054,.035);for(const[l,u,h,d]of[[.537,.344,.928,.253],[.651,-1.341,1.625,.155]]){const f=(g,v,m,p,y)=>n(g,a(l,u,h+v*d),a(l,u,h+m*d),d*p,d*y,16);f(xe,-.61,.02,1.24,1.2),f(_e,.02,.135,1.2,1.11),f(Ce,.135,.18,1.09,1.028),f(ki,.18,.26,1,.94),f(je,.26,.289,.842,.813),f(Hi,.289,.34,.779,.723),f(ms,.34,.385,.519,.478);for(let g=0;g<12;g++){const v=g*Math.PI/6,m=Math.cos(v),p=Math.sin(v);n(g%3?_e:je,a(l+m*1.22*d,u+p*1.22*d,h-.28*d),a(l+m*1.097*d,u+p*1.097*d,h+.32*d),d*.161,d*.137,5),n(g%3?xe:Ce,a(l+m*1.08*d,u+p*1.08*d,h+.309*d),a(l+m*.91*d,u+p*.91*d,h+.354*d),d*.129,d*.095,5)}}}return r()}function mv(){const i=[],t=[],e=[],n=[];for(const[c,l,u,h]of[[.537,.344,1.031,.19],[.651,-1.341,1.691,.116],[3.773,1.661,.419,.036],[.735,-.787,1.032,.084]])for(const d of[-1,1]){if(h>.1){const g=i.length/3;for(const v of[-1,1])for(const m of[-1,1])i.push(d*c,l,u+.006),t.push(v,m),e.push(1+h);n.push(g,g+1,g+2,g+1,g+3,g+2)}const f=i.length/3;for(let g=0;g<=20;g++){for(const m of[-1,1])i.push(d*c,l,u),t.push(m,g/20),e.push(d*h);const v=f+g*2;g<20&&n.push(v,v+1,v+2,v+1,v+3,v+2)}}const r=new ae;r.setAttribute("position",new kt(i,3)),r.setAttribute("uv",new kt(t,2)),r.setAttribute("mode",new kt(e,1)),r.setIndex(n);const s=new I,o=[new I,new I],a=new Ee(r,new Ze({transparent:!0,depthWrite:!1,side:He,uniforms:{drive:{value:s},tips:{value:o}},vertexShader:`
   varying vec2 v; varying float r; attribute float mode;
   uniform vec3 drive,tips[2];
   void main(){
    v=uv; r=abs(mode);
    if(r>1.){
     gl_Position=projectionMatrix*modelViewMatrix*vec4(position+vec3(v*(r-1.)*2.35,0.),1.);
     return;
    }
    float s=sign(mode),boost=drive.z,tip=1.-step(.06,r),a=v.y;
    if(r>.06&&r<.1){
     float phase=12.*a-7.2*drive.x+1.19*s;
     vec3 tail=position+vec3(s*(.26+.05*boost),-.36-.2*boost,1.)*a*(1.84+.61*boost);
     tail.x+=a*a*drive.y*.26+s*a*.068*sin(phase);
     tail.y+=a*.072*cos(.87*phase);
     tail.xy+=vec2(.62,.73*s+.28*sin(phase))*v.x*r*(1.-.46*a);
     gl_Position=projectionMatrix*modelViewMatrix*vec4(tail,1.);
     return;
    }
    float d=a*(1.65+1.7*boost+tip*1.39)*(.98+.035*sin(25.*drive.x+31.*mode));
    vec3 base=r<.06?(s>0.?tips[0]:tips[1]):position;
    vec3 p=base+vec3(s*.204*(1.-tip),-.463-.144*boost+.245*tip,1.)*d;
    p.x+=.026*drive.y*d*d;
    p.xy+=vec2(1.-.78*tip,s*(.46+.51*tip))*v.x*r*(1.66-.87*a);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
   }`,fragmentShader:`
   varying vec2 v; varying float r; uniform vec3 drive;
   void main(){
    if(r>1.){
     float d=length(v);
     vec3 hot=mix(vec3(.07,.8,1.),vec3(1.),1.-smoothstep(.06,.36,d));
     gl_FragColor=vec4(hot,1.-smoothstep(.04,.66,d));
     return;
    }
    if(r>.06&&r<.1){
     float a=v.y,u=abs(v.x),wave=sin(17.*a-7.2*drive.x);
     vec3 cloth=mix(vec3(.48,.015,.036),vec3(1.,.19,.14),.5+.42*wave+.08*v.x);
     cloth=mix(cloth,vec3(1.,.65,.16),.79*smoothstep(.65,.87,u));
     gl_FragColor=vec4(cloth,1.-smoothstep(.925,.95,a-.08*u));
     return;
    }
    float f=abs(v.x)+.58*v.y;
    vec3 color=mix(vec3(.04,.49,1.),vec3(.18,1.,1.),1.-smoothstep(.13,.84,f));
    color=mix(color,vec3(1.),1.-smoothstep(.15,.54,f));
    float alpha=pow(max(0.,1.-abs(v.x)),1.7)*pow(max(0.,1.-v.y),.82)*smoothstep(0.,.054,v.y);
    gl_FragColor=vec4(color,alpha*(1.55+.24*drive.z)*(r<.06?.54:1.));
   }`}));return a.frustumCulled=!1,a.material.forceSinglePass=!0,{jet:a,drive:s,tips:o}}function gv(){const i=[new $t,new $t],t=new te,e=new an,n=new di,r=hv(i),s=pv(r),o=dv(r),a=o.clone();a.scale.x=-1;const{jet:c,drive:l,tips:u}=mv(),h=new di;n.add(h),h.add(s,o,a,c);function d(f,g,v){l.set(f,g,v),h.rotation.x=-.195-.145*v;for(const m of[a,o]){const p=m.scale.x,y=p>0?0:1;e.set(-.174*v-.092*g*p+.038*Math.sin(f*2+p),.056*v*p,.147*g+.022*p*Math.cos(f*1.67)),i[y].setFromMatrix4(t.makeRotationFromEuler(e)),m.position.set(.56*p,.59,.018),m.rotation.set(.04-.085*v,-.087*p-.27*p*v,.015*p+.029*p*Math.sin(f*1.55)-.16*p*v+.11*g,"YXZ"),m.updateMatrix(),u[y].set(3.243,1.27,.377).applyMatrix4(m.matrix)}}return d(0,0,0),{group:n,update:d}}const vv=60,Cn=1800,zc=["晴空海岛","深海秘境","日落沙海","霓虹星城"],Ue=(i,t,e)=>Math.max(t,Math.min(i,e)),pn=i=>9*Math.sin(i*.024)-5*Math.sin(i*.042)+2*Math.cos(i*.063),Je=i=>-.04*i+1.45*Math.sin(i*.026)+.55*Math.cos(i*.067),vs=3.15;function _v(i=!1){const t=[],e=[0,1,0,-1,-1,0,1,1,0,-1,0,1,0,-1,0,1,1,0,-1,0,-1,0,1,0,1,0,-1,-1,0,1,0,-1,0,1,0,-1,0,1,1,0,-1,0,-1,0,1,0,1,0,-1,0],n=[2,9,16,21,25,30,35,39,43,48],r=[5,13,19,23,27,33,37,41,46],s={0:["magnet"],3:["prism","shield"],7:["boost"],11:["shield","magnet"],14:["magnet","boost"],17:["prism"],20:["shield","prism"],24:["magnet"],26:["boost","shield"],29:["prism","magnet"],32:["shield"],34:["magnet","boost"],36:["prism"],38:["shield","magnet"],42:["boost","prism"],45:["magnet","shield"],47:["prism"]};if(e.forEach((o,a)=>{const c=12+a*35.8;for(let u=0;u<3;u++)t.push({d:c+u*6.7,x:o*vs,kind:"star"});if(n.includes(a)||r.includes(a)){t.push({d:c+22,x:0,kind:n.includes(a)?"hurdle":"beam"});return}if(s[a]){const u=o!==0?0:e[a+1];s[a].forEach((h,d)=>t.push({d:c+22,x:(d?u:o)*vs,kind:h}))}if(a<2||a%5===0)return;let l=o===0?a%3===0?-1:1:0;a%4===1&&(l=o===0?-l:-o),t.push({d:c+7,x:l*vs,kind:"block"}),a>=18&&a%3===0&&t.push({d:c+7,x:(-o-l)*vs,kind:"block"})}),i)for(const o of t)o.x=-o.x,o.kind==="hurdle"?o.kind="beam":o.kind==="beam"&&(o.kind="hurdle");return t.sort((o,a)=>o.d-a.d)}function xv(i){return i.count>=i.goal&&i.dodges>=i.required}function Hc(i=!1){return{d:0,x:0,dx:0,speed:0,count:0,streak:0,bestRun:0,hits:0,magnet:0,cool:0,bump:0,elapsed:0,items:_v(i),lastZone:0,challenge:i,goal:i?120:vv,required:i?12:0,air:0,flight:0,duck:0,shield:!1,boost:0,dodges:0,pickups:0}}function Mv(i){return i.cool>0?!1:(i.magnet=Math.max(i.magnet,2.6),i.cool=8,!0)}function yv(i){return i.flight>0?!1:(i.flight=1,!0)}function Sv(i){const t=i.d+2*Math.max(12,i.speed);for(const e of i.items){if(e.d>t)break;if(!e.done&&(e.kind==="hurdle"||e.kind==="beam"))return e}return null}function Ev(i,t){i.pickups++,t.kind==="shield"&&(i.shield=!0),t.kind==="boost"&&(i.boost=3,i.bump=0),t.kind==="magnet"&&(i.magnet=4),t.kind==="prism"&&(t.bonus=Math.min(3,150-i.count),i.count+=t.bonus)}function xh(i,t,e){t.kind==="hurdle"&&i.air>=.72||t.kind==="beam"&&i.duck>=.7&&i.air===0?(i.dodges++,e("dodge",t)):i.boost>0||i.shield?(i.boost||(i.shield=!1),e("guard",t)):i.bump<.18&&(i.hits++,i.bump=1,i.streak=0,i.count=Math.max(0,i.count-2),e("hit",t))}function bv(i,t,e,n,r=!1){i.elapsed+=t;for(const c of["magnet","cool","bump","boost","flight"])i[c]=Math.max(0,i[c]-t);i.air=6.3*i.flight*(1-i.flight),i.duck+=((r&&!i.flight?1:0)-i.duck)*(1-Math.exp(-t*13));const s=(13.5+5.6*i.d/Cn)*(1-.64*i.bump)*(i.boost>0?1.38:1)*(i.challenge?1.2:1);i.speed+=(s-i.speed)*(1-Math.exp(-t*3)),i.d=Math.min(Cn,i.d+i.speed*t);const o=(vs*Ue(e,-1,1)-i.x)*(1-Math.exp(-t*7.8));i.dx+=(o/t-i.dx)*(1-Math.exp(-t*12)),i.x+=o;for(const c of i.items){if(c.done)continue;const l=c.d-i.d;if(l>9)break;const u=Math.abs(i.x-c.x);if(c.kind==="star")i.magnet>0&&l<8&&(c.pulled=!0),l<=1.85&&(u<1.23||c.pulled)?(c.done=!0,i.count=Math.min(150,i.count+1),i.streak++,i.bestRun=Math.max(i.bestRun,i.streak),n("star",c)):l<.32&&(c.done=!0,i.streak=0);else if(c.kind==="beam"||c.kind==="hurdle"){if(l>.55)continue;c.done=!0,xh(i,c,n)}else l<1.25&&(c.done=!0,c.kind==="block"?u<1.42&&xh(i,c,n):u<1.26&&(Ev(i,c),n("pickup",c)))}const a=Math.min(zc.length-1,Math.floor(i.d/450));a!==i.lastZone&&(i.lastZone=a,n("zone")),i.d===Cn&&n("finish")}const{sin:en,cos:mn,PI:Lo}=Math,wv=new I(0,1,0),Ar=8,kc=60;function Tv(i){const t=ln(726),e=[];for(let a=0;a<112;a++){const c=t()*Lo*2,l=3+t()*7;e.push(l*mn(c),l*en(c),t()*38,l*mn(c),l*en(c),t()*1.4)}const n=new ae,r=new kt(e,3);n.setAttribute("position",r);const s=new Ql({color:13499135,transparent:!0,depthWrite:!1,blending:Fr}),o=new op(n,s);return o.frustumCulled=!1,i.add(o),(a,c,l,u)=>{s.opacity=.06+.32*c+.52*l,s.color.setHex(l>0?u?16768627:7534335:13499135);for(let h=0;h<r.count;h+=2){const d=-37+(e[h*3+2]+a)%38;r.setZ(h,d),r.setZ(h+1,d+(.32+c+l*2.6)*e[h*3+5])}r.needsUpdate=!0}}function Av(i,t,e){const n=new Zl,r=new tn(62,1,.13,2600);n.fog=new oo(13492207,.00134);const s=av(n,t),o=uv(n,t),a=gv(),c=e?null:Tv(r),l=new Cu(16772036,2.69);l.castShadow=!t,l.shadow.mapSize.set(2048,2048),Object.assign(l.shadow.camera,{left:-152,right:152,bottom:-152,top:152,near:8,far:720}),l.shadow.camera.updateProjectionMatrix(),l.shadow.normalBias=.19,l.shadow.bias=-32e-5,l.shadow.intensity=.83,n.add(new wu(16775935,10074879,1.89),l,l.target,r,a.group);const u=J1(),h=u.clone(),d=[u,u.clone(),u.clone(),u.clone()];n.add(...d,h);const f=new I,g=new I,v=new I,m=new I,p={speed:0,alt:0,heading:0,points:0,distance:0,power:0,next:0,bearing:0,level:0,view:!1};let y,_,x,C,T,P,w,E,M;function R(){d.forEach((K,nt)=>{const[,lt,_t,Pt]=K.children;lt.visible=_t.visible=nt===0,Pt.visible=(C+nt)%4===1})}function D(K){return E>0?!1:(w=K,E=.98,!0)}function B(K,nt,lt){let _t=1/0;const Pt=lt+.35*en(++C*1.91);for(const Ot of[0,.27,-.27,.54,-.54]){const Rt=Pt+Ot;let $=28;for(let Q=15;Q<=360;Q+=15){const at=Bc(nt.x+en(Rt)*Q,nt.z-mn(Rt)*Q);$=Math.max($,at-Math.max(0,Q-210)*.28)}const Z=Math.max($+25,Ue(nt.y+37*en(C*2.3),70,238)),W=Math.abs(Ot)*74+Math.abs(Z-nt.y);W<_t&&(_t=W,K.position.set(nt.x+en(Rt)*210,Z,nt.z-mn(Rt)*210),K.rotation.set(0,-Rt,0))}}function F(K=!1){h.visible=!1,f.set(0,142,0),g.set(0,0,-1),y=_=x=C=T=P=w=E=0,Object.assign(p,{speed:41,alt:f.y,heading:0,points:0,distance:0,power:0,next:100,bearing:0,level:0,view:!1,trial:K,remaining:kc,elapsed:0,combo:0,perfect:0,stunts:0,acro:!1,bestCombo:0,overdrive:0,last:"",ended:!1}),d[0].position.set(0,142,-100),d[1].position.set(0,142,-280);for(const nt of d)nt.rotation.set(0,0,0);for(let nt=2;nt<4;nt++)B(d[nt],d[nt-1].position,-d[nt-1].rotation.y);R()}function k(K,nt,lt,_t){if(p.ended)return!1;P+=K,p.elapsed=P,p.last="",p.overdrive=Math.max(0,p.overdrive-K),p.trial&&(p.remaining=Math.max(0,p.remaining-K)),E=Math.max(0,E-K);const Pt=w*Math.sin(Lo*Ue((.98-E)/.68,0,1)),Ot=(N,X,st)=>Gn.lerp(N,X,1-Math.exp(-st*K));T=Math.max(0,T-K),p.power=Ot(p.power,_t||T>0||p.overdrive>0||E>.36?1:0,3.8),p.speed=41+42*p.power+(p.overdrive>0?18:0),y=Ot(y,nt,5.9),p.heading=(p.heading+y*K*(1.26-.31*p.power))%(2*Lo);const Rt=p.heading,$=Rt+.46*Pt;g.set(en($),0,-mn($));const Z=f.y;let W=0;for(let N=8;N<=160;N+=8){const X=Bc(f.x+g.x*N,f.z+g.z*N);X>0&&(W=Math.max(W,(X+10-Z)/Math.max(5,N-12)))}const Q=K*p.speed;let at=Q/Math.hypot(1,W);x=Ot(x,lt*.8,5.4);const Bt=Bc(f.x+g.x*at,f.z+g.z*at)+8,zt=Ue(Math.max(x*Q,W>0?W*at:-Q,Bt-Z),-Q,Q);f.y=Ue(Z+zt,16,490),f.y<Bt&&(at=0),f.addScaledVector(g,at),p.distance+=Math.hypot(at,f.y-Z),p.alt=f.y,_=Ot(_,Ue(Math.atan2(f.y-Z,Q),-.56,.56),4.6);const L=d[0],rt=L.position,j=rt.x-f.x,tt=rt.z-f.z,it=j*g.x+tt*g.z;p.next=Math.round(rt.distanceTo(f));const dt=j*en(L.rotation.y)+tt*mn(L.rotation.y),ct=at*mn(L.rotation.y+$),V=ct>0?dt/ct:-1,wt=V>=0&&V<1?Math.hypot(j+g.x*V*at,tt+g.z*V*at,rt.y-f.y+(f.y-Z)*V):1/0,bt=wt<20.45;if(bt&&(p.points++,p.combo++,T=1.6,p.bestCombo=Math.max(p.bestCombo,p.combo),p.last=wt<=8.48?"perfect":"gate",p.last==="perfect"&&(p.perfect++,p.trial&&(p.remaining+=2)),M=p.last==="perfect",p.acro=E>.3,p.acro&&p.stunts++,(p.combo%3===0||p.acro)&&(p.overdrive=2.25),h.children[3].visible=L.children[3].visible,h.children[1].visible=!1,h.position.copy(rt),h.rotation.copy(L.rotation),h.visible=!0),h.visible&&h.position.distanceToSquared(f)>1296&&(h.visible=!1),dt>=0||it<-38||p.next>365){if(bt||(p.combo=0,p.last="miss"),d.push(d.shift()),bt||d[0].position.distanceTo(f)<320)B(d[3],d[2].position,-d[2].rotation.y);else{B(d[0],f,Rt);for(let N=1;N<4;N++)B(d[N],d[N-1].position,-d[N-1].rotation.y)}R(),p.next=Math.round(d[0].position.distanceTo(f))}const A=d[0].position,S=Math.atan2(A.x-f.x,f.z-A.z)-Rt;return p.bearing=Math.atan2(en(S),mn(S)),p.level=A.y-f.y,p.ended=p.trial&&(p.remaining<=0||p.points>=Ar),bt}function z(K){const nt=i.domElement,lt=nt.clientWidth/nt.clientHeight,_t=lt>=1.3,Pt=nt.clientWidth,Ot=nt.clientHeight,Rt=en(K*.48);r.fov=54,r.setViewOffset(Pt,Ot,_t?-Pt*.24:0,_t?-.046*Ot:-Ot*.038,Pt,Ot),r.position.set(0,157+.42*Rt,0),r.rotation.set(-.065,.04*mn(K*.23),.02*Rt,"YXZ");const $=_t?Math.max(8.9,14.25/lt):Math.max(16.9,8.7/lt);a.group.position.set(0,.15*en(K*1.67),-$).applyQuaternion(r.quaternion).add(r.position),a.group.rotation.set(.07+.03*Rt,.66+.125*Rt,-.29+.068*mn(K*.9),"YXZ"),a.group.visible=!0,a.update(K,-.42,.35+.1*mn(K));for(const Z of d)Z.visible=!1;h.visible=!1;for(const Z of r.children)Z.visible=!1;G(K,r.position)}function et(){if(r.view?.enabled){r.clearViewOffset();for(const Bt of d)Bt.visible=!0;for(const Bt of r.children)Bt.visible=!0}const{heading:K,power:nt,view:lt}=p,_t=e?0:y,Pt=i.domElement;r.aspect=Pt.clientWidth/Pt.clientHeight,r.fov=(r.aspect<1?76:62)+(e?0:nt*10),r.updateProjectionMatrix(),a.group.visible=!lt,a.group.position.copy(f);const Ot=Gn.smootherstep(.98-E,0,.68);a.group.rotation.set(_*.76-.095,-K,-y*.86-(e?0:w*Ot*2*Lo),"YXZ"),a.update(e?0:P,y,nt);const Rt=lt?0:Math.min(20,Math.max(11.4,7.35/r.aspect))+(e?0:nt*.96);v.set(0,0,Rt).applyAxisAngle(wv,-K),r.position.copy(f).add(v),r.position.y+=lt?1:2.35-Rt*en(_)*.57,r.rotation.set(_*.61-(lt?.055:.135),-K-_t*.064,-_t*.16,"YXZ"),c?.(p.distance,nt,Ue((T-1.23)/.37,0,1),M),G(P,f);const $=d[0],Z=$.rotation.y,W=-g.x*en(Z)-g.z*mn(Z),Q=((f.x-$.position.x)*en(Z)+(f.z-$.position.z)*mn(Z))/Math.max(.05,W),at=Ue(Q,24,360);m.copy(f).addScaledVector(g,at),m.y+=x*at,p.aligned=W>0&&Q>0&&m.distanceToSquared($.position)<=8.48**2,m.project(r),p.aimX=Ue(m.x,-.86,.86)*.5*Pt.clientWidth,p.aimY=Ue(-m.y,-.48,.48)*.5*Pt.clientHeight}function G(K,nt){l.target.position.copy(nt),l.position.copy(nt).add(v.set(216,235,-157)),o(nt.x,nt.z),s(r,e?0:K),i.shadowMap.needsUpdate=!0,i.render(n,r)}return{reset:F,tick:k,render:et,state:p,dodge:D,showcase:z}}function Rv(i,t,e){const n=new wu(16777215,11255807,1.94),r=new Cu(16777215,3.05);i.add(r,r.target,n);for(const f of[r,n])f.layers.enable(1);t.shadowMap.enabled=r.castShadow=!0,t.shadowMap.type=sl,t.shadowMap.autoUpdate=!1;const s=e?768:2048;r.shadow.mapSize.set(s,s),Object.assign(r.shadow.camera,{left:-35,right:35,top:35,bottom:-35,near:2,far:138}),r.shadow.camera.updateProjectionMatrix(),r.shadow.bias=-29e-5,r.shadow.normalBias=e?.074:.037,r.shadow.intensity=.87;const o=f=>f.map(g=>new Vt(g)),a=o([16773071,8650744,16757872,6872575]),c=o([12705535,8900607,16769247,11573247]),l=o([9416703,5664991,11959193,15622842]),u=[new I(.96,.91,-.64),new I(-.24,1,-.33),new I(-.68,.49,-.93),new I(.59,.9,-.52)],h=new he(3.05,2.54,3.82,2.13),d=new I;return(f,g)=>{const v=[g.x,g.y,g.z,g.w];d.set(0,0,0),r.color.setRGB(0,0,0),n.color.setRGB(0,0,0),n.groundColor.setRGB(0,0,0);for(let m=0;m<4;m++)if(v[m]){d.addScaledVector(u[m],v[m]);for(const[p,y]of[[r.color,a[m]],[n.color,c[m]],[n.groundColor,l[m]]])p.r+=y.r*v[m],p.g+=y.g*v[m],p.b+=y.b*v[m]}r.intensity=g.dot(h),r.target.position.set(pn(f+18),Je(f+18),-f-18),r.position.copy(r.target.position).addScaledVector(d.normalize(),68),t.shadowMap.needsUpdate=!0}}function Cv(){const i=new hs({vertexColors:!0,side:He,specular:3486788,shininess:27});return i.onBeforeCompile=t=>{t.vertexShader=`attribute float lit; varying float glow;
`+t.vertexShader.replace("#include <color_vertex>",`#include <color_vertex>
 glow=lit;`),t.fragmentShader=`varying float glow;
`+t.fragmentShader.replace("#include <opaque_fragment>",`
     float rim=pow(1.-max(0.,dot(normal,normalize(vViewPosition))),3.);
     outgoingLight+=rim*(.13*diffuseColor.rgb+vec3(.013,.024,.052));
     outgoingLight=mix(outgoingLight,diffuseColor.rgb,glow);
     #include <opaque_fragment>`)},i}function Pv(i,t,e,n){const r=new tn;r.layers.set(1);const s=new I,o=new I,a=new oi(640,360);return n.reflection.value=a.texture,c=>{const l=Je(c),u=e.position;s.set(0,1,(Je(c+10)-l)/10).normalize(),r.position.copy(u).addScaledVector(s,-2*(u.y-l)*s.y),o.set(0,0,-1).applyQuaternion(e.quaternion).reflect(s),r.up.set(0,1,0).applyQuaternion(e.quaternion).reflect(s),r.lookAt(o.add(r.position)),r.projectionMatrix.copy(e.projectionMatrix),r.updateMatrixWorld(),n.mirror.value.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i.setRenderTarget(a),i.render(t,r),i.setRenderTarget(null)}}function Lv(i){const t=new hs({vertexColors:!0,side:He,specular:2565432,shininess:41});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,i),e.vertexShader=`varying vec2 st; varying vec4 reflected; uniform mat4 mirror;
`+e.vertexShader.replace("#include <begin_vertex>",`
     #include <begin_vertex>
     st=uv;
     reflected=mirror*vec4(position,1.);`),e.fragmentShader=`
     uniform sampler2D reflection;
     uniform vec4 zone;
     uniform float seconds,wet;
     varying vec2 st;
     varying vec4 reflected;
     float band(float v,float radius,float aa){
       return 1.-smoothstep(radius-aa,radius+aa,abs(v));
     }
     float speck(vec2 p){
       vec3 h=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));
       h+=dot(h,h.yzx+33.33);
       return fract((h.x+h.y)*h.z);
     }
     `+e.fragmentShader.replace("#include <opaque_fragment>",`
       float x=abs(st.x),z=st.y;
       float dx=max(.002,fwidth(st.x)*.55),dz=max(.004,fwidth(z)*.55);
       float visible=1.-smoothstep(16.,55.,vViewPosition.z);
       float g=(speck(floor(st*vec2(145.,62.)))-.5)*visible;
       float water=sin(3.*x+4.4*z+seconds)+sin(7.*z+sin(3.*x)-seconds)+.5*sin(15.*x+23.*z+seconds);
       vec3 shine=vec3(0.);
       if(wet>0.){
         vec2 p=reflected.xy/reflected.w*.5+.5;
         p.y+=(x>5.5?water*.014:g*.0045);
         shine=texture2D(reflection,p).rgb*wet;
       }
       if(x<4.97){
         float edge=smoothstep(3.87,4.91,x);
         float panel=band(mod(z,4.)-2.,.011,dz)*(1.-smoothstep(.025,.17,dz));
         float rails=band(x-1.57,.016,dx)+band(x-4.22,.018,dx);
         float tyre=cos(x*4.)*cos(15.*x+sin(z*.5)*.12);
         outgoingLight*=1.+.14*g+.061*tyre-.37*edge-.32*panel-.25*rails;
         float gloss=.64+.095*g+.16*sin(z*2.2+x*.55);
         float paint=band(x-1.58,.054,dx)*(1.-smoothstep(2.-dz,2.+dz,abs(mod(z,8.)-4.)));
         paint+=band(x-4.39,.076,dx);
         outgoingLight+=shine*gloss*dot(zone,vec4(.21,.19,.11,.62))*(1.-.65*edge);
         vec3 line=mix(vec3(.91,.96,1.),vec3(.04,.95,1.),zone.y);
         line=mix(line,vec3(1.,.83,.33),zone.z);
         line=mix(line,vec3(1.,.074,.55),zone.w);
         outgoingLight=mix(outgoingLight,line,clamp(paint*.9,0.,1.));
         outgoingLight+=line*(.035+zone.w*.28+zone.y*.1)*exp(-5.*abs(x-4.42));
         outgoingLight+=vec3(.017,.38,.58)*band(x-4.72,.065,dx)*(.6+.4*cos(2.*z));
       }else if(x<5.53){
         outgoingLight*=.71+.29*smoothstep(4.96,5.13,x);
         outgoingLight+=vec3(.04,.63,.85)*band(x-5.02,.025,dx);
       }else{
         float ripples=sin(z*15.+sin(1.7*x+z*1.5)*2.);
         outgoingLight=mix(outgoingLight,outgoingLight*.61+shine*.42+vec3(.008,.14,.15),zone.x);
         outgoingLight+=vec3(.52,.96,1.)*zone.x*smoothstep(1.71,2.34,water)*visible;
         outgoingLight*=1.+.13*zone.z*ripples*visible;
       }
       float ripple=sin(z*2.3+sin(x*2.+seconds))+cos(x*2.5-z*.83+seconds*.72)+.48*water;
       outgoingLight+=vec3(.022,.18,.21)*zone.y*(.25+.75*smoothstep(1.8,2.85,ripple))*visible;
       #include <opaque_fragment>`)},t}function Dv(i){const t=["#a2e6ff","#135395","#ffae77","#512c93"].map(o=>new Vt(o)),e=new he(.014,.0175,.0148,.014),n=new Ee(new mi(324,36,18),new Ze({side:ze,depthWrite:!1,uniforms:{time:{value:0},weights:{value:new he}},vertexShader:`
    varying vec3 ray;
    void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
  `,fragmentShader:`
    varying vec3 ray;
    uniform float time;
    uniform vec4 weights;
    float hash(vec2 uv){vec3 p=fract(uv.xyx*vec3(.1031,.103,.0973));p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
    float noise(float x){float a=floor(x);return mix(hash(vec2(a,0)),hash(vec2(a+1.,0)),smoothstep(0.,1.,fract(x)));}
    vec3 coast(vec3 d){
      vec3 c=mix(vec3(.79,1.,1.),vec3(.21,.77,1.),smoothstep(-.03,.27,d.y));
      c=mix(c,vec3(.075,.38,.92),smoothstep(.18,.66,d.y));
      float sun=distance(d,normalize(vec3(.5,.405,-1.)));
      c+=vec3(.9,.61,.19)*exp(-6.4*sun);
      return mix(c,vec3(1.,1.,.89),1.-smoothstep(.070,.074,sun));
    }
    vec3 ocean(vec3 d,float x){
      float y=max(.0,d.y);
      float u=x+.16*sin(x*2.+time*.14)+.13*y;
      float rays=noise(32.*u-.4*time)*noise(9.*u+.6*time)+.52*noise(17.*u+time*.52);
      vec3 c=mix(vec3(.044,.09,.30),vec3(.02,.54,.77),smoothstep(-.12,.43,d.y));
      c+=vec3(.01,.45,.37)*(rays*.63+.14)*smoothstep(-.11,.5,d.y);
      c+=vec3(.06,.41,.31)*exp(-4.*distance(d,normalize(vec3(-.2,.72,-1.))));
      float tide=sin(12.*x+1.2*time)+sin(7.*x-time*.6+35.*y)+sin(42.*y+.5*time);
      return c+vec3(.34,.94,.84)*exp(-5.*abs(tide))*smoothstep(.32,.9,y);
    }
    vec3 desert(vec3 d){
      vec3 c=mix(vec3(1.,.54,.31),vec3(1.,.76,.43),smoothstep(-.22,.09,d.y));
      c=mix(c,vec3(.97,.34,.49),smoothstep(.07,.39,d.y));
      c=mix(c,vec3(.24,.12,.56),smoothstep(.27,.69,d.y));
      float sun=distance(d,normalize(vec3(-.23,.176,-1.)));
      c+=vec3(.68,.41,.14)*exp(-6.*sun);
      return mix(c,vec3(1.,.99,.74),1.-smoothstep(.145,.149,sun));
    }
    vec3 orbit(vec3 d,float x){
      float y=d.y;
      vec3 c=mix(vec3(.82,.22,.67),vec3(.24,.073,.49),smoothstep(-.05,.19,y));
      c=mix(c,vec3(.018,.017,.14),smoothstep(.08,.41,y));
      c+=vec3(.025,.16,.38)*exp(-12.*abs(y-.4+.2*sin(2.5*x+time*.075)));
      vec2 v=vec2(x,y)*65.;
      float s=hash(floor(v));
      vec2 pixel=fract(v)-.5;
      c+=smoothstep(.796,1.,s)*(.78+.22*sin(1.66*time+76.*s))*exp(-92.*dot(pixel,pixel));
      vec3 axis=normalize(vec3(.135,.349,-1.));
      vec3 side=normalize(cross(axis,vec3(.32,1.,0.)));
      vec2 p=vec2(dot(d,side),dot(d,cross(side,axis)));
      float len=length(p);
      float ring=length(p*vec2(1.,4.1));
      float edge=1.-smoothstep(.158,.16,len);
      c+=vec3(.26,.17,.71)*exp(-16.*abs(len-.158));
      vec3 planet=mix(vec3(.12,.07,.43),vec3(.99,.57,.84),smoothstep(-.08,.16,p.y-p.x*.57));
      planet+=vec3(.28,.16,.23)*smoothstep(.02,.08,p.y)*sin(141.*(p.y+.33*p.x*p.x)+.018*time);
      planet+=vec3(.47,.41,.75)*smoothstep(.128,.16,len);
      c=mix(c,planet,edge);
      float belt=smoothstep(.209,.217,ring)*(1.-smoothstep(.275,.28,ring))+.66*(1.-smoothstep(.002,.006,abs(ring-.298)));
      return mix(c,vec3(1.,.8,.59),belt*(p.y>0.?1.-edge:1.)*(.8+.18*sin(180.*ring)));
    }
    void main(){
      vec3 d=normalize(ray),c=vec3(0.);
      if(weights.x>0.)c+=weights.x*coast(d);
      if(weights.y>0.)c+=weights.y*ocean(d,atan(d.x,-d.z));
      if(weights.z>0.)c+=weights.z*desert(d);
      if(weights.w>0.)c+=weights.w*orbit(d,atan(d.x,-d.z));
      gl_FragColor=sRGBTransferEOTF(vec4(c,1.));
      #include <colorspace_fragment>
    }
  `}));n.layers.enable(1),n.renderOrder=-100,i.add(n);const{weights:r,time:s}=n.material.uniforms;return(o,a,c)=>{const l=Gn.smoothstep,u=l(c,397,470),h=l(c,847,920),d=l(c,1297,1370);return r.value.set(1-u,u-h,h-d,d),n.position.copy(o.position),s.value=a,i.fog.color.copy(t[0]).lerp(t[1],u).lerp(t[2],h).lerp(t[3],d),i.fog.density=r.value.dot(e),r.value}}function Mh(i,t,e){const n=new ae,r=new Re(new Float32Array(t),1),s=new Re(new Float32Array(t*3),3),o=new Re(new Float32Array(t*3),3);n.setAttribute("position",o),n.setAttribute("shade",s),n.setAttribute("size",r);const a=new Ze({uniforms:{resolution:{value:800}},vertexShader:`
    attribute float size;
    attribute vec3 shade;
    varying vec3 rgb;
    uniform float resolution;
    void main(){
      vec4 center=modelViewMatrix*vec4(position,1.);
      gl_Position=projectionMatrix*center;
      gl_PointSize=clamp(resolution*size/max(1.,-center.z),1.,260.);
      rgb=shade*(1.-smoothstep(48.,132.,-center.z));
    }`,fragmentShader:`
    varying vec3 rgb;
    void main(){float r=length(gl_PointCoord-.5)*2.;
      float a=${e?"pow(max(0.,1.-r),3.)*.83":"1.-smoothstep(.47,1.,r)"};
      gl_FragColor=vec4(rgb,a);
    }`,blending:Fr,transparent:!0,depthWrite:!1}),c=new cp(n,a);c.frustumCulled=!1,c.renderOrder=5,i.add(c);let l=0;return{add(u,h,d,f,g,v=1){l>=t||(o.setXYZ(l,u,h,d),r.setX(l,f),s.setXYZ(l,g.r*v,g.g*v,g.b*v),l++)},flush(u){n.setDrawRange(0,l),o.needsUpdate=s.needsUpdate=r.needsUpdate=!0,a.uniforms.resolution.value=u*.81,l=0}}}const{cos:Ke,sin:me,PI:fe}=Math,_s=2*fe,Te=new gc(1,0),Rr=new So(1,0),Vc=new mi(1,12,8),Cr="#fff9e6",_i="#0b70ec",xi="#152849",Pr="#65ffec",Do="#ffd846",Vi="#f33c4d",Iv="#ffb06f",Gc=["#945643","#884136","#ad6247"],Uv=new Mn;function Nv(){const i=[],t=[0,.61,.75,.49,-.12],e=[.04,.57,.72,.54,.018];for(let r=1;r<t.length;r++)for(let s of[-1,1]){const o=[0,t[r-1],r-1],a=[0,t[r],r],c=[s*e[r-1],o[1]-.22,o[2]],l=[s*e[r],a[1]-.22,a[2]];s>0?i.push(...o,...a,...c,...a,...l,...c):i.push(...o,...c,...a,...a,...c,...l)}const n=new ae;return n.setAttribute("position",new kt(i,3)),n.computeVertexNormals(),n}const Io=Nv();function Gi({part:i,ball:t},e,n,r,s,o=9){for(let a=0;a<o;a++){const c=a*_s/o,l=s*(.65+.22*(a%3));i(Io,["#1bc889","#38d355","#adf238"][a%3],e,n,r,l,l,l,.26-.2*(a%3),c)}for(let a=0;a<3;a++)t("#ffba24",e+.42*Ke(a*2)*s,n-.25*s,r+.42*me(a*2)*s,.37*s)}function Uo({part:i,pole:t},e){i(Te,"#7d705e",0,-1.15,0,e*.94,1.32,e),t("#ffdf92",0,-.53,0,e,.75,.98,11),t("#84dc51",0,-.075,0,e,.23,.94,11);for(let n=0;n<6;n++){const r=n*_s/6;i(Rr,"#c9ffff",Ke(r)*e*1.09,-.77,me(r)*e*1.09,e*.39,.083,.19,0,-r+fe/2,0,!0)}}function Fv(){return ce(i=>{const{part:t}=i;Uo(i,1.76);for(let e=0;e<6;e++)t(Fe(.71,7),e%2?"#c1783d":"#ed9b57",.18*e,.41+.79*e,0,.41-e*.032,.98,.41-e*.032,0,0,-.21);Gi(i,1.01,4.92,0,.99),Gi(i,-.75,.1,.34,.34,7),t(Te,"#6aab29",.18,.28,1.14,.61,.56,.43)})}function Ov(){return ce(i=>{const{pole:t,block:e,glow:n,part:r}=i;Uo(i,3.72);for(let s=0;s<5;s++){const o=1.86-.17*s;if(t(s%2?Vi:Cr,0,s*1.24+.61,0,o,1.25,1-.17/o,12),!(s%2))for(let a=0;a<4;a++)r(Fe(1,8),xi,me(a*fe/2)*(o-.065),s*1.24+.6,Ke(a*fe/2)*(o-.065),.25,.15,.3,fe/2,a*fe/2)}t(xi,0,6.28,0,1.53,.27,1.12,12),t("#ffdb5f",0,7.14,0,1.02,1.45,1,10);for(let s=0;s<8;s++){let o=me(s*fe/4),a=Ke(s*fe/4);e(xi,o,7.14,a,.095,1.55,.095),e(Vi,o*1.51,6.67,a*1.51,.085,.55,.085),r(Uv,Vi,1.4*me(s*fe/4+fe/8),6.94,1.4*Ke(s*fe/4+fe/8),1.19,.075,.075,0,s*fe/4+fe/8)}t(Vi,0,8.19,0,1.46,.9,.12,12),t(xi,0,8.79,0,.058,.81),e(Vi,.47,9.09,0,.92,.45,.07),n(Do,0,7.25,1.03,4),Gi(i,-2,.26,1.2,.38),r(Te,"#5bb952",1.86,.43,.65,1.1,.65,1.08)})}function Bv(){return ce(i=>{const{part:t,pole:e,block:n}=i;Uo(i,4.72);for(const[r,s,o,a]of[[0,-1,4.8,_i],[1.93,1.26,2.58,"#ff7a40"],[-2.13,1,2.99,_i]]){n(Cr,r,o/2,s,2.46,o,2.5),n(a,r,o,s,2.68,.18,2.72),r===0&&t(Vc,_i,r,o,s,1.26,1.56,1.26),n(a,r,.83,s+1.27,.8,1.68,.18);for(let c of[-1,1])n("#10548b",r+c*.78,1.42,s+1.29,.43,.64,.1),n(a,r+c*.78,1.03,s+1.35,.55,.12,.31),n("#10548b",r+c*1.25,o-.93,s,.12,.76,.66);if(o>4){for(let c=-1;c<=1;c++)n(_i,c*.73,3.71,s+1.24,.44,.88,.16);e("#ffdc52",0,o+1.76,s,.08,.64)}}for(let r of[-3.41,3.35])t(Te,"#36b783",r,.72,0,1.05,1.33,1),Gi(i,r*.86,.15,1.96,.44)})}function zv(){return ce(({part:i})=>{for(const[t,e,n]of[[-2,.06,1.7],[1,.65,2.48],[3,-.28,1.26],[-.06,-.57,2.18]])i(Te,"#efffff",t,e,0,n*1.28,n*.8,n)})}function Hv(){return ce(({part:i,block:t})=>{i(Fe(1.44,8),"#f83e4e",0,.21,0,1.95,.8,.9),i(Fe(1,8),Cr,0,.64,0,2.81,.22,1.36),t(xi,0,3.46,0,.09,5.6,.11),t(Vi,.51,6,0,1.04,.43,.07);for(const e of[-1,1]){const n=new ae;n.setAttribute("position",new kt([.15*e,1,0,2.4*e,1,0,.15*e,e===1?5.62:4.66,0],3)),n.computeVertexNormals(),i(n,e===1?Cr:Do,0,0,0,1,1,1,0,0,0,!0)}})}function kv(){return ce(i=>{const{pole:t,block:e}=i;Uo(i,3.85),t(Cr,0,3,0,2.02,6,.64,12),t(_i,0,.5,0,2.05,.74,.98,12),t(_i,0,6.75,0,1.82,1.64,.03,12),e(_i,0,1,1.88,.9,2,.36);for(let n of[-1,1])e(_i,n*.73,3.18,1.48,.41,.7,.17);Gi(i,-1.88,.16,1.8,.45),Gi(i,2.22,.16,1.53,.48)})}function Vv(){return ce(({block:i,ball:t})=>{for(let e=0;e<6;e++){let n=e*fe/3;i("#af6322",2*Ke(n),2*me(n),0,4.2,.12,.12,n),i(Cr,2.66*Ke(n)-.37*me(n),2.66*me(n)+.37*Ke(n),-.045,2.51,.65,.063,n),i(Do,3.55*Ke(n)-.37*me(n),3.55*me(n)+.37*Ke(n),.016,.24,.66,.07,n)}t(Vi,0,0,.05,.47)})}function Gv(){return ce(i=>{const{part:t,pole:e}=i;e("#ac6244",0,-1.36,0,.78,2.47,4.51,8),e("#91db34",0,.12,0,3.68,.68,.98,8),t(Te,"#4ebb52",.74,1.1,-1,1.6,1.3,1.5),t(Te,"#6fce34",-1.04,1,-1.26,.84,.83,.78),t(Te,"#8d6659",-.74,-2.61,.38,.56,.94,.56),t(Te,"#8d6659",.52,-3.83,.38,.24,.44,.24);for(let n=0;n<5;n++)i.ball("#ffc038",n*.51-1,.53,1.87,.24);Gi(i,1.61,.69,.69,.35);for(let n=0;n<4;n++){const r=3.4+.61*(n%3),s=n%2?"#5df8ec":"#3ccaea";i.block(s,n*.32-.6,.5-r*.5,3.36,.35,r,.33,0,!0),i.ball(s,n*.32-.6,.07-r,3.36,.087,!0)}})}function yh(i,t){return ce(({part:e,pole:n,glow:r,ball:s})=>{e(Te,"#2455a1",0,.17,0,2.1,.93,1.82);for(let o=0;o<3;o++){const a=(o-1)*1.1,c=[2.4,3.7,2.81][o],l=(o-1)*.46;n(i,a,c/2,l,.3,c,.69,7);for(let u of[-1,1]){const h=.57*u,d=c*(u>0?.73:.55);e(Fe(1,6),i,a+h*.5,d,l,.16,.92,.16,0,0,-u*.83),n(i,a+h,d+.49,l,.17,.46,.87,6),s(t,a+h,d+.8,l,.21,!0)}s(t,a,c,l,.27,!0),r(i,a,c,l,2.3),e(Io,"#13bfac",a,.49,l,.51,.53,.55,-1.16,o*1.27)}})}function Wv(){return ce(({part:i,pole:t,glow:e,ball:n})=>{i(Te,"#473584",.1,0,0,2.7,1.01,2.86);for(let r=0;r<7;r++){const s=1.4*Ke(r),o=1.4*me(r),a=1.1+.56*me(r*2),c=r%2?"#f97746":"#d92a96";t(c,s,.6+a/2,o,.23,a,1.75,8),t("#ffcc75",s,.64+a,o,.43,.16,1,8),t("#651f78",s,.74+a,o,.32,.05,1,8),r%2&&e(Iv,s,.9+a,o,1.64)}for(let r=0;r<6;r++)i(Io,r%2?"#00d995":"#47edda",0,.65,0,.72,.56,1.08,-1.45+.34*r%1,r),n("#b2fff2",.3,.7+r*.58,.4,.125,!0)})}function Sh(i){return ce(({part:t,pole:e,ball:n,glow:r})=>{e(i,0,.4,0,1.2,.9,.74,12),t(Te,i,0,.72,0,1.11,.77,1.11),e(Pr,0,0,0,1.17,.15,1.05,12);for(let s=0;s<8;s++){const o=_s*s/8,a=Ke(o)*.92,c=me(o)*.92,l=s%2?1.42:1.92;n(i,a*1.2,.12,c*1.2,.28),t(Fe(.94,5),i,a,-.51,c,.09,1.17,.09,0,0,.27),t(Fe(.7,5),i,a+.04,-1.06-l/2,c,.078,l,.078,0,0,-.18),n(Pr,a-.07,-1.03-l,c,.135,!0),n(Pr,a,.81,c,.09,!0)}r(i,0,.42,0,5.8);for(let s of[-1,1])n(xi,.32*s,.61,1.02,.13)})}function Xv(){return ce(({part:i,ball:t})=>{const e=[[-1.9,.6,-.31],[.5,1.5,-.2],[1.8,.44,.66],[-.4,-.75,.21],[-3.6,-.6,-.12]];for(const[n,r,s]of e){const o=r>.5?"#ff692c":"#ffcc1c";i(Te,o,n,r,s,.96,.52,.35),i(Te,o,n-1,r,s,.4,.5,.11),i(Rr,"#fff5ce",n+.14,r,s,.13,.56,.43),i(Rr,"#fff5ce",n-.42,r,s,.11,.48,.36);for(let a of[-1,1])t(xi,n+.52,r+.07,s+a*.25,.115)}})}function qv(){return ce(({part:i,ball:t})=>{const e="#268fd9";i(Vc,e,0,0,0,3.12,1.42,1.46),i(Vc,"#d5fbff",.46,-.58,0,2.59,.94,1.26),i(Rr,e,-3.2,.44,0,2.24,.81,.88,0,0,-.36);for(let n of[-1,1]){i(Te,e,-5.28,1.1,n*.92,1.23,.21,1.31,0,-.6*n),i(Te,e,.01,-.81,1.61*n,1.58,.32,.55,0,.63*n,.27),t(xi,1.74,.05,1.21*n,.18),t("#ffffff",1.81,.105,1.36*n,.056,!0);for(let r=0;r<5;r++)t("#88daf6",-1.5+r*.51,.79+.11*Ke(r),n*1.07,.09)}i(Rr,e,-1.2,1.36,0,.52,.54,.17,0,0,.52)})}function Yv(){return ce(({part:i,pole:t})=>{for(const[e,n,r]of[[-1,0,9],[2,1,6],[3,-2,4]]){i(Fe(.54,6),"#174883",e,r*.38,n,2.4,r,2.1),i(Te,"#2e79c3",e,r*.84,n,1.66,1.2,1.67);for(let s=0;s<5;s++)t(s%2?"#18859e":"#0fa9a2",e+me(s)*1.4,r*.84+s*.09,n+Ke(s),.11,1.88+me(s),.72,5)}})}function $v(){return ce(({part:i})=>{for(const[t,e,n]of[[0,0,1],[-3.35,1,.64],[2.54,-1.1,.8]]){let r=-1.87;for(const[s,o,a,c]of[[4,4.14,"#db693c",.63],[.42,2.66,"#ffb35e",.98],[3.52,2.53,"#ce5038",.78],[.59,1.94,"#ff8851",.95],[1.14,1.83,"#ed6c3e",.97],[.68,2.22,"#9e3d35",1.12],[.5,2.64,"#ffac63",.9]])i(Fe(c,7),a,t,r+s*n*.5,e,o*n,s*n+.014,o*n,0,t),r+=s*n}})}function Zv(){return ce(({part:i})=>{i(Fe(.08,4),"#f5a540",0,4,0,9.8,9.6,9.8,0,fe/4),i(Fe(.01,4),"#ffe482",0,9.02,0,1.22,1.24,1.22,0,fe/4);for(let t=0;t<9;t++){const e=9.4-t*.98;i(Fe(.97,4),t===6?"#ab503a":"#ffbf61",0,t,0,e,.19,e,0,fe/4)}})}function jv(){return ce(({pole:i,block:t,part:e,glow:n})=>{i(Gc[1],0,.49,0,1.81,1.62,.84,4),e(Fe(.7,4),Gc[2],0,3.47,0,1.34,5.1,1.34,0,fe/4),e(Fe(.024,4),Do,0,6.99,0,1.21,2,1.21,0,fe/4);for(let r of[1.21,1.58,5.81])t("#ffb343",0,r,0,2.03,.22,2.03);for(let r=0;r<3;r++)t("#fff38b",0,2.64+r,1.01-r*.085,.32,.32,.12,.79,!0),n("#ff983f",0,2.6+r,1.13,1.5)})}function Jv(){return ce(({part:i,pole:t,ball:e})=>{const n="#109d72";i(Te,Gc[0],0,.08,0,1,.77,1.11);const r=(s,o,a,c,l)=>{t(n,s,o+l*.5,a,c,l,1,7),e(n,s,o+l,a,c),e("#fc376a",s-.08,o+l+c*.91,a,.176)};r(0,0,0,.39,3.28);for(let s of[-1,1]){const o=1.45+s*.23;i(Fe(1,7),n,s*.52,o,0,.24,.85,.24,0,0,fe/2),r(s*.88,o-.17,0,.23,1.03),i(Io,"#b2cc3a",s*.63,.1,.18,.4,.49,.35,-1.12,s)}})}function Eh(i,t){return ce(({part:e,block:n,pole:r,glow:s})=>{const o=[[.43,.37],[.68,1.25],[1.74,2.75],[2.02,3.73],[1.87,4.55],[1.23,5.25],[.37,5.68],[.01,5.71]];for(let a=0;a<16;a++){const c=new bc(o.map(([l,u])=>new ut(l,u)),2,a*_s/16,_s/16+.004);e(c,a%2?t:i,0,0,0,1,1,1)}r("#6b4052",0,-.33,0,.42,.55,1.15,7);for(let a of[-1,1])for(let c of[-1,1])n("#743550",a*.3,.26,c*.29,.04,.78,.04);r("#ffca3e",0,.46,0,.46,.13,1),s("#ff9d32",0,.17,.2,1.52)})}function Wc(i){return ce(({block:t,part:e,glow:n,pole:r})=>{const s=["#171a4f","#25205b","#181339"][i],o=["#25f4ff","#ff5bca","#b78cff"][i],a=ln(320+i),c=[16,22,13][i];t(s,0,c/2-5,0,4.55,c+10,4.56),t("#392c7e",0,c+.26,0,4.86,.57,4.86);for(let u of[-1,1])t(o,u*2.26,c/2-5,2.27,.079,c+10,.16,0,!0),t(o,u*2.26,c/2-5,-2.27,.079,c+10,.16,0,!0),t(o,u*2.38,c-.29,0,.12,.17,4.81,0,!0),t(o,0,c-.29,u*2.34,4.81,.17,.12,0,!0);const l=Math.floor(c/1.26);for(let u=-2;u<l;u++){const h=u*1.26,d=a()>.29?o:"#ffe3bf",f=a()>.58?3.32:1.88;t(d,0,h,2.3,f,.16,.05,0,!0);for(let g of[-1,1])t(d,g*2.29,h,0,.05,.19,f,0,!0);u%3===1&&t("#453f82",0,h-.41,0,4.69,.12,4.72)}i===1?(e(Fe(.45,4),s,0,c+2.1,0,3.14,3.14,3.14,0,fe/4),r(o,0,c+5.27,0,.13,4.61,.09,6),n(o,0,c+7.54,0,2.9)):(t(s,0,c+.96,0,2.96,.97,2.96),t(o,0,c+1.56,0,2.88,.168,2.88,0,!0))})}function Kv(){return ce(({part:i,block:t,glow:e})=>{i(Te,"#cbddfa",0,0,0,1.97,.45,.98),i(Te,"#4a268a",-.23,.37,0,1.06,.47,.69),t("#b3f8ff",0,.21,.68,1.88,.11,.06,0,!0);for(let n of[-1,1])i(Te,"#d94076",-.7,0,n*.87,1.44,.29,.28),i(Rr,Pr,-2.15,0,n*.87,.84,.12,.12,0,0,0,!0),e(Pr,-1.86,0,n*.87,2.67)})}function Qv(){return ce(({part:i,block:t,glow:e})=>{for(let n of[1,1.14]){const r=new Nn(1,.035,5,24);i(r,n===1?Pr:"#ff3baf",0,0,0,n,n,n,0,0,0,!0)}for(let n of[-1,1])t("#8d96ff",n*.21,0,0,.24,.072,.15,-n*.68,!0),e("#98a6ff",n*.28,-.12,0,1.33)})}const Xc=(i,t)=>({y:t.y+.61*me(i*1.31+t.d),tilt:.061*me(.86*i+t.d)}),qc=(i,t)=>({x:t.x+1.63*me(i*.67+t.d),y:t.y+.64*me(i*1.8+t.d),tilt:.115*me(1.8*i+t.d)}),Yc=(i,t)=>({y:t.y+.58*me(.96*i+t.d)}),t_=(i,t)=>({x:t.x+4.3*me(i*.14+t.d)}),e_=(i,t)=>({tilt:i*.97+t.d}),bh=(i,t)=>({x:t.x+4.31*me(.56*i+t.d),tilt:.088*me(i*2+t.d)});function n_(){const i={palm:Fv(),lightTower:Ov(),village:Bv(),mill:kv(),wings:Vv(),floating:Gv(),cloud:zv(),yacht:Hv(),crimson:yh("#f44278","#ffb9a4"),lemon:yh("#ff922d","#fff892"),sponge:Wv(),reef:Yv(),jelly:Sh("#fd7ada"),blueJelly:Sh("#43bfff"),shoal:Xv(),whale:qv(),mesa:$v(),cactus:Jv(),obelisk:jv(),pyramid:Zv(),balloon:Eh("#f64554","#fff7ca"),azure:Eh("#156eac","#ffcf52"),cyanTower:Wc(0),pinkTower:Wc(1),indigoTower:Wc(2),rim:Qv(),flight:Kv()},t=[],e=ln(737);function n(r,s,o,a=1,c=0,l=0,u){const h={name:r,d:s,x:pn(s)+o,y:Je(s)+l,z:-s,s:a,angle:c,motion:u};t.push(h),r==="mill"&&t.push({...h,name:"wings",x:h.x+me(c)*1.95*a,y:h.y+5.73*a,z:h.z+Ke(c)*1.95*a,motion:e_})}n("palm",9.5,-9.28,.86,-.14),n("palm",11.8,10.93,.99,.62),n("lightTower",18,-10.64,1.08,.32),n("mill",22,11.48,1.34,-.39),n("village",31,-11.77,1.15,.36),n("palm",34,7.86,.77),n("floating",38,8.91,1.37,-.44,16.63,Yc),n("floating",44,-21.31,1.54,.25,18.8,Yc);for(let r of[-1,1]){for(let s=40+e()*8;s<445;s+=9+e()*5){const o=e();o<.58?n("palm",s,r*(9.23+e()*1.6),.72+.49*e(),r*e()*1.4):n(o<.74?"mill":o<.83?"lightTower":"village",s,r*(12+e()*1.9),.87+e()*.41,-r*(.28+e()*.61))}for(let s=55;s<440;s+=18+24*e())n("floating",s,r*(16+e()*18),1.24+e(),-r*e(),13+e()*8,Yc),n(s%2<1?"village":"yacht",s+9,r*(22+e()*9),1.24+e(),e(),s%2<1?0:-.84);for(let s=49;s<435;s+=13+e()*22)n("cloud",s,r*(8+e()*28),1.4+e()*1.9,e()*.45,10+17*e(),t_);for(let s=452+4*e();s<896;s+=3.49+e()*3.1){let o=e();n(o<.34?"sponge":o<.7?"crimson":"lemon",s,r*(9.21+e()*2),.64+.78*e(),e()*2,-.67)}for(let s=455+e()*7;s<893;s+=8+e()*8)n("reef",s,r*(18+e()*12),1.1+e(),e()*.41,-1),e()>.73?n("shoal",s,r*(12+e()*3),.69+e()*.56,r>0?fe:0,3.9+e()*5,qc):n(e()>.5?"blueJelly":"jelly",s,r*(9.55+e()*4),.76+e()*.93,0,4.33+e()*5.4,Xc);for(let s=468+e()*14;s<889;s+=24+e()*17)n("shoal",s,r*(4.84+e()*2),.66+e()*.46,r>0?fe:0,9.12+e()*3,qc);for(let s=904+e()*3;s<1346;s+=6+e()*5)e()>.67?n("obelisk",s,r*(8.81+e()),.73+.53*e(),e()*.56):n("cactus",s,r*(7.94+e()*3),.72+e()*.89,e()*1.32);for(let s=918+e()*8;s<1345;s+=14+e()*17)n("mesa",s,r*(16+e()*8),.68+.69*e(),e()*1.23),n("mesa",s+4,r*(29+e()*9),1.31+e()*.75,e()*1.42);for(let s=920+e()*22;s<1346;s+=38+e()*31)n(e()<.42?"azure":"balloon",s,r*(6+e()*7),.87+.64*e(),0,7+e()*8,Xc);for(let s=1350+e()*6;s<Cn+109;s+=7+e()*5){const o=e(),a=.56+e()*.79;n(o<.29?"cyanTower":o<.55?"pinkTower":"indigoTower",s,r*(11+e()*4),a,r*e()*.38,-5),n(e()>.5?"pinkTower":"cyanTower",s+5,r*(22+e()*11),1.19+e()*.91,e()*.78,-4),o<.45&&n("flight",s,r*(11+e()*5),.68+e()*.52,-r*.24,4+e()*10,bh),o>.72&&n("rim",s,r*7.53,1.15,-r*.52,3.15,Xc)}}for(let r=480;r<886;r+=97.1){const s=e()>.5?1:-1;n("whale",r,s*3,1.5+e()*.6,s>0?fe+.09:-.12,10.9+e()*2,qc)}for(let r=0;r<5;r++)n("pyramid",948+r*88,(r%2?1:-1)*26,1.61,.36);for(let r=1350;r<Cn;r+=57)n("flight",r,e()*10-5,1.12,e()>.5?fe:.18,8.7+e()*2,bh);return t.sort((r,s)=>r.d-s.d),{assets:i,props:t}}function i_(){const t=new Uint8Array(65536),e=["#4a6992","#eaffff","#6180b8","#1b2b54","#98bfe8","#f8ffff","#819fd8"].map(o=>new Vt(o)),n=new Vt,r=new Vt(1,1,.86);for(let o=0;o<128;o++)for(let a=0;a<128;a++){const c=a/128,l=o/128,u=Gn.clamp((l-.06*Math.cos(8*c))*6,0,5.99);n.copy(e[Math.floor(u)]).lerp(e[Math.floor(u)+1],u%1);const h=Math.exp(-120*(c-.71)**2-75*(l-.74)**2);n.lerp(r,h),n.multiplyScalar(1-.45*Math.min(1,4*((c-.5)**2+(l-.5)**2))**3),n.convertLinearToSRGB(),t.set([255*n.r,255*n.g,255*n.b,255],(o*128+a)*4)}const s=new Kr(t,128,128);return s.colorSpace=sn,s.magFilter=s.minFilter=Xe,s.needsUpdate=!0,new Gp({matcap:s,vertexColors:!0,fog:!1})}function r_(i){const t=new di;i.add(t),t.rotation.x=-.43;const e=i_(),n=new jr({vertexColors:!0,fog:!1}),r=new hs({vertexColors:!0,specular:4540776,shininess:40,fog:!1});r.onBeforeCompile=w=>{w.fragmentShader=w.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 eye=normalize(vViewPosition);
      float edge=pow(1.-clamp(dot(eye,normal),0.,1.),3.);
      float sheen=pow(max(0.,dot(reflect(-eye,normal),vec3(-.36,.8,.48))),16.);
      outgoingLight+=vec3(.30,.63,1.)*(.24*edge+.18*sheen);
      #include <opaque_fragment>
    `)};const s=15661823,o=16757073,a=1451346,c=1598171,l=15727615,u=2551551,h=16737825,d=16737577,f=new Map([[e,[]],[r,[]],[n,[]]]);function g(w,E,M=0,R=0,D=0,B=0){w.rotateZ(B),w.translate(M,R,D),w.deleteAttribute("uv");const F=new Vt(E),k=new Float32Array(w.attributes.position.count*3);for(let z=0;z<k.length;z+=3)F.toArray(k,z);w.setAttribute("color",new Re(k,3)),f.get(E===o||E===s?e:E===u||E===d?n:r).push(w)}function v(){const w=new di;for(const[E,M]of f){if(!M.length)continue;const R=new Ee(oh(M),E);w.add(R);for(const D of M)D.dispose();M.length=0}return t.add(w),w}function m(w,E,M,R,D,B=D,F=D,k=0,z=12){g(new mi(1,z,Math.round(z*.67)).scale(D,B,F),w,E,M,R,k)}function p(w,E,M,R,D,B,F,k,z,et=0){const G=new mi(1,z,Math.ceil(z*.25),0,Math.PI*2,0,k);g(G.rotateX(Math.PI/2-et).scale(D,B,F),w,E,M,R)}function y(w,E,M,R=12,D=8){const B=new cu(M.map(F=>new I(...F)));g(new wc(B,R,E,D),w)}function _(w,E,M,R,D,B,F=0){g(new Nn(E,M,8,E>7?56:18).rotateY(F),w,R,D,B)}y(a,3.1,[[-68,6,0],[-38,3,0],[-20,-2,0],[0,1,0],[20,-2,0],[38,3,0],[68,6,0]],32);for(const w of[-1,1]){const E=[[w*73,-21,3],[w*79,1,-4],[w*69,8,-14],[w*52,10,-17],[w*32,5,-10],[w*21,-3,-7]];y(a,4.9,E,32),y(l,3.55,E.map(([M,R,D])=>[M,R+2,D]),32),y(c,1.71,E.map(([M,R,D])=>[M,R+1.8,D+3.1]),32),y(u,.56,E.map(([M,R,D])=>[M,R+2.7,D+4.63]),32),_(s,3.02,.83,66*w,5.87,0,Math.PI/2),y(c,3.78,[[w*35,2,0],[w*18,-2,0],[w*8,-5,5]]),y(u,.56,[[w*31,2.2,2.48],[w*18,-1.3,3.68],[w*8,-4,7.62]]),y(a,3.5,[[w*20,-2,0],[w*21,-12,2],[w*22,-20,13]]);for(const M of[35,60])_(s,3.44,1.08,M*w,.11*M,0,Math.PI/2);m(a,31*w,4,1,4.38,5.2,4.8,0,20),m(s,31*w,8,1.5,3.56,1.64,3.5,0,16),m(h,31*w,9.26,1.7,2.97,1.54,2.93,0,16),_(s,1.53,.46,31*w,4.7,5.6),m(a,31*w,4.7,5.53,1.4),m(u,31*w,4.7,6.55,.82);for(let M=0;M<3;M++)m(l,(24-M*2.6)*w,2.89-M*.55,2.63,.58,1.33,.48,-.5*w)}const x=v(),C=[-1,1].map(w=>{m(a,2*w,-16,5,9.5,13,7,.24*w),m(a,0,2,2,10.2,10.5,8,0,20);for(let M=0;M<4;M++){const R=(M-1.5)*w*4.89,D=7-.31*(M-1)**2;m(a,R,D,2,2.68,5.74,6.7,0,12),p(h,R,D+.66,2,4.5,4.92,7.47,.46,16,.42)}m(a,-w*8.48,-.5,6.3,4.46,7.2,4.12,-.58*w,16),m(c,-w*8.75,.52,8.41,3.69,5.47,3.35,-.58*w,18),m(c,0,1.46,7,9.46,7.65,4.38,0,18),p(l,0,1.46,7,9.83,7.98,4.84,1.08,32);for(let M=0;M<2;M++){const R=[];for(let D=-4;D<=4;D++){const B=5.52-3.38*M-.66*Math.abs(D);R.push([D,B,7+4.84*Math.sqrt(1-(D/9.83)**2-((B-1.46)/7.98)**2)])}y(M?a:c,.91,R,12)}m(a,.25*w,-6.18,6.32,10.36,3.07,6.88,.11*w,18),m(h,.25*w,-8.93,5.7,10.56,2.86,7.71,.11*w,18),m(l,.25*w,-11.06,5.7,10.27,2.26,7.64,.11*w,18);const E=v();return E.rotation.z=w*.11,E});m(a,0,0,3,13.4,12.75,5.6,0,28),_(s,10.58,1.33,0,0,7.45),_(c,9.39,.57,0,0,8.12),g(new ns(9.26,60),1190484,0,0,8.72),_(u,8.94,.17,0,0,8.77);for(let w=-10;w<=10;w++){const E=w*.205,M=w%2===0,R=M?7:7.46;g(new Mn(M?.47:.2,M?1.64:.77,.16),w>5?d:u,Math.sin(E)*R,Math.cos(E)*R,8.94,-E)}g(new yr(5.08,5.4,48,1,-.48,4.1),3569339,0,0,8.83),g(new yr(5.08,5.4,12,1,-.48,1.04),d,0,0,8.84);const T=v();g(new pi(.07,.67,7.3,8),d,0,3.78,9.45),m(a,0,0,9.59,2.15,2.15,.93,0,18),_(s,1.62,.38,0,0,10.09),m(o,0,0,10.35,1.36,1.36,.66,0,18);const P=v();return(w,E,M,R,D,B,F,k,z)=>{const et=Gn.clamp(i.aspect/1.7777777777777777,.25,1.35),G=Math.min(1,.42+.66*et),K=Math.max(.31,et),nt=Math.sin(w*4.3)*.6+D*(Math.sin(w*13)+.48*Math.sin(w*22)),lt=Math.tan(Gn.degToRad(i.fov*.5))/Math.tan(65*Math.PI/360);t.position.set(0,-.54*lt,-1),t.scale.setScalar(.01*lt),t.rotation.z=-.042*E/Math.max(.8,K),t.position.y+=.01*lt*(nt*.59-1.6*M-2.6*R-1.5*B+2.4*F),t.rotation.x=-.43+.095*B-.08*F,x.scale.set(K,G,G);for(let _t=0;_t<2;_t++)C[_t].position.x=(_t?1:-1)*48*K,C[_t].rotation.y=(_t?-.16:.16)*K-.09*E,C[_t].scale.setScalar(G);T.scale.setScalar(G),P.scale.setScalar(G),P.rotation.z=1.95-D*2.93,r.emissive.setHex(k?410195:z?3542578:0)}}const{PI:No,cos:Lr,sin:Pe}=Math,xs=i=>-Math.atan((pn(i+2)-pn(i-2))/4),Dr=i=>{let t=Ue(i,0,1);return t*t*(3-2*t)},Bn=i=>new Vt(i);function s_(i,t){const e=[0,1.49,1.54,1.66,1.71,4.26,4.34,4.43,4.51,4.75,4.88,4.97,5,5.18,5.4,5.5,5.55,6,9,14,22,34,50,78,126],n=177,r=e.length*2-1,s=new Ni(1,1,r-1,n-1);s.index.array.reverse();const{position:o,uv:a}=s.attributes,c=new Re(new Float32Array(n*r*3),3);s.setAttribute("color",c);const l=new Ee(s,Lv(t));l.receiveShadow=!0,l.frustumCulled=!1,i.add(l);let u=-100;const h=[["#355879","#43d6d9","#188eb6","#ff5a43"],["#103963","#1c5881","#193267","#25b0e8"],["#925141","#ffbc60","#b8533a","#85314e"],["#242048","#190f3f","#22164a","#21eeff"]].map(m=>m.map(Bn)),d=h[0].map(m=>m.clone()),f=new Vt,g=Bn("#153562"),v=Bn("#fbffff");return m=>{const p=Math.floor(m/12)*12-15;if(u!==p){u=p;for(let y=0;y<n;y++){const _=u+y,x=pn(_),C=Je(_),T=Ue(Math.floor((_+14)/450),0,3),P=Dr((_-450*T+14)/28);for(let D=0;D<4;D++)d[D].copy(h[Math.max(0,T-1)][D]).lerp(h[T][D],P);const[w,E,M,R]=d;for(let D=0;D<r;D++){const B=D-e.length+1,F=e[Math.abs(B)],k=Math.sign(B)*F,z=Pe(_*.29+k*.65)+.44*Pe(_*.67-F)+.25*Pe(_*.81+k*.3);let et=.005*F*F;if(f.copy(w).multiplyScalar(.94+.026*z+.022*Lr(_*No/5)),(F===4.75||F===4.88)&&f.copy(g),F>=4.97&&F<=5.5&&(et=F<5?.14:F===5?.38:F===5.5?.23:.45,f.copy(Math.floor(_/4)%2?R:v),F===5&&f.multiplyScalar(.69)),F>5.5){const G=Dr((_-876)/54)*Dr((1360-_)/33),K=Dr((_-1320)/70);et=-.92-.03*z-4.15*K+G*(1.04+Math.max(0,F-8)*(.064+.045*z)),f.copy(E).lerp(M,Ue(.28+.15*z+.16*Pe(F*.38-_*.09),0,.98)),F===5.55&&f.copy(g)}o.setXYZ(y*r+D,x+k,C+et,-_),a.setXY(y*r+D,k,_),c.setXYZ(y*r+D,f.r,f.g,f.b)}}o.needsUpdate=a.needsUpdate=c.needsUpdate=!0,s.computeVertexNormals()}}}function o_(i,t){const e=new Z1({canvas:i,antialias:!0,powerPreference:"high-performance",alpha:!1}),n=new Zl,r=new tn(65,1,.035,400);n.background=Bn("#3b5894"),n.fog=new oo(7441352,.016),n.add(r);const s=matchMedia("(pointer: coarse)").matches,o=Rv(n,e,s),a={reflection:{value:null},mirror:{value:new te},wet:{value:s?0:1},seconds:{value:0},zone:{value:new he}},c=s?null:Pv(e,n,r,a),l=Dv(n),u=s_(n,a),h=r_(r),{assets:d,props:f}=n_();Object.assign(d,rv());for(let W=5;W<Cn;W+=9)for(const Q of[-1,1])f.push({name:"marker",d:W,x:pn(W)+Q*5.22,y:Je(W)+.37,z:-W,s:1,angle:xs(W)});for(let W=450;W<=Cn;W+=450)f.push({name:W===Cn?"finish":"portal",d:W,x:pn(W),y:Je(W),z:-W,s:1,angle:xs(W)});f.sort((W,Q)=>W.d-Q.d);const g=Mh(n,2100,!0),v=Mh(n,1150,!1),m=new Ni(1,1).rotateX(-No/2),p=new hc(m,new Ze({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;void main(){float r=distance(v,vec2(.5));gl_FragColor=vec4(.12,.21,.46,.47*(1.-smoothstep(.02,.5,r)));}"}),150);p.frustumCulled=!1,n.add(p);const y=new te;function _(W,Q,at,Bt,zt){if(p.count>=150)return;const L=Math.atan(Je(-at+.5)-Je(-at-.5));y.makeRotationX(L).scale(P.set(Bt,1,zt)).setPosition(W,Q+.034,at),p.setMatrixAt(p.count++,y)}const x=Cv(),C=new te,T=new te,P=new I;for(const[W,Q]of Object.entries(d)){const at=new hc(Q.geo,x,W==="marker"?42:48);at.frustumCulled=!1,at.count=0,at.castShadow=W!=="cloud",at.receiveShadow=!0,at.layers.enable(1),at.instanceMatrix.setUsage(hd),Q.mesh=at,n.add(at)}function w(W,Q,at,Bt,zt,L,rt,j=0){const{mesh:tt,lights:it}=d[W];if(!(tt.count>=tt.instanceMatrix.count)&&(C.makeRotationY(L),j&&C.multiply(T.makeRotationZ(j)),C.scale(P.setScalar(zt)).setPosition(Q,at,Bt),tt.setMatrixAt(tt.count++,C),!(r.position.z-Bt>69)))for(let dt=0;dt<it.length;dt++){const ct=it[dt];P.set(ct.x,ct.y,ct.z).applyMatrix4(C),g.add(P.x,P.y,P.z,ct.r*zt,ct.c,.85+.14*Pe(rt*4+2*dt+Q))}}const E=ln(929),M=Bn("#f1ffff"),R=Bn("#ffe53d"),D=Bn("#34fff4"),B={shield:D,magnet:Bn("#ff5398"),boost:Bn("#ff8930"),prism:Bn("#e676ff")},F=Array.from({length:410},()=>[E()*54-27,E()*18,E()*60,.035+E()*.065]);let k=[];function z(W,Q,at,Bt,zt=20){for(let L=0;L<zt;L++){const rt=E()*No*2,j=E()*3+1;k.push({x:W,y:Q,z:at,dx:Lr(rt)*j,dy:Pe(rt)*j+2,dz:E()*4+8,age:0,col:Bt})}}function et(W,Q){if(W==="star"&&z(Q.x+pn(Q.d),Je(Q.d)+1.3,-Q.d,R,19),W==="pickup"&&z(r.position.x,r.position.y-.4,r.position.z-2,B[Q.kind],38),(W==="guard"||W==="dodge")&&z(r.position.x,r.position.y-.64,r.position.z-2,D,26),W==="hit"&&z(r.position.x,r.position.y-.6,r.position.z-2,M,48),W==="finish")for(let at=0;at<5;at++)z(r.position.x-5+at*2.5,r.position.y+1+3*E(),r.position.z-9,at%2?R:D,55)}let G=Math.min(1.5,window.devicePixelRatio),K=65,nt=0;function lt(){const W=i.clientWidth,Q=i.clientHeight;r.aspect=W/Q,K=r.fov=r.aspect<.98?Math.min(90,65+(.98-r.aspect)*48):65,r.updateProjectionMatrix(),e.setPixelRatio(Math.min(G,Math.sqrt(265e4/(W*Q)))),e.setSize(W,Q,!1)}window.addEventListener("resize",lt),lt();const _t=ln(511),Pt=Array.from({length:220},()=>[_t()*9.7-4.85,_t()*38,.016+_t()*.042]);let Ot=0,Rt=0;function $(W,Q,at,Bt){const zt=W.d;nt+=((W.boost>0&&!t?1:0)-nt)*(1-Math.exp(-at*6)),Math.abs(r.fov-K-nt*7)>.01&&(r.fov=K+nt*7,r.updateProjectionMatrix());const L=Ue(W.dx*.064,-1,1),rt=W.speed/20,j=t?0:1,tt=Bt?j:0,it=-Math.atan((pn(zt+13)-pn(zt))/13),dt=Math.atan((Je(zt+11)-Je(zt))/11),ct=Pe(Q*5)*.013*rt+Pe(Q*2)*.027*tt;r.position.set(pn(zt)+W.x,Je(zt)+2.04+W.air-1.11*W.duck+ct+.1*j*W.bump*Pe(Q*31),-zt),r.rotation.set(dt-(Bt?.013:.106)-W.air*.048-W.duck*.072+j*W.bump*.032*Lr(34*Q),it-.027*L+tt*.016*Pe(.29*Q),j*(-L*.041+.011*W.bump*Pe(32*Q)),"YXZ"),a.zone.value=l(r,Q*j,zt),a.seconds.value=Q*j,o(zt,a.zone.value),u(zt),p.count=0;for(const V of Object.values(d))V.mesh.count=0;for(const V of f){if(V.d<zt-8)continue;if(V.d>zt+136)break;const wt=V.motion?{...V,...V.motion(Q*j,V)}:V;w(wt.name,wt.x,wt.y,wt.z,wt.s,wt.angle,Q,wt.tilt)}for(const V of W.items){let wt=V.d-zt;if(V.done||wt<-1)continue;if(wt>109)break;let bt=pn(V.d)+V.x,A=Je(V.d);const S=V.kind==="hurdle"||V.kind==="beam";if(_(bt,A+V.x*V.x*.005,-V.d,S?11:V.kind==="block"?3.5:1.44,1.18),V.kind==="block")w("obstacle",bt,A+.03,-V.d,1,xs(V.d),Q);else if(S)w(V.kind,bt,A,-V.d,1,0,Q);else if(V.kind!=="star"){const N=A+1.26+.11*Pe(Q*3+V.d);w(V.kind,bt,N,-V.d,1,xs(V.d)+.2*Pe(Q*2.8),Q);for(let X=0;X<5;X++){const st=Q*2+X*No*.4;v.add(bt+.92*Lr(st),N+.92*Pe(st),-V.d+.1,.097,B[V.kind])}}else{const N=V.pulled?Dr(1-wt/8):0;bt+=(r.position.x-bt)*N;const X=A+1.25+.12*Pe(Q*2.9+V.d)+.54*N;w("reward",bt,X,-V.d,1-.45*N,xs(V.d)+.74*Pe(Q*2.15+V.d*.18),Q),g.add(bt,X,-V.d+.27,2.5,V.pulled?D:R,.72);for(let st=0;st<3;st++){let J=Q*1.9+st*2.09+V.d;v.add(bt+.7*Lr(J),X+.66*Pe(J),-V.d+.17,.103,M)}}}p.instanceMatrix.needsUpdate=!0;for(const V of Object.values(d))V.mesh.instanceMatrix.needsUpdate=!0;if(W.lastZone!==0)for(const[V,wt,bt,A]of F){const S=(wt+Q*(A*11+.5)%18)%18-6,N=(bt-zt%60+60)%60;v.add(V+r.position.x+Pe(Q*.86+V),r.position.y+S,r.position.z-N,A,W.lastZone===1?D:W.lastZone===2?R:M,(.54+.2*Pe(V+Q))*Dr((N-1)/2))}for(const[V,wt,bt]of Pt){const A=Math.floor((zt-wt)/38+1)*38+wt;v.add(pn(A)+V,Je(A)+.012+V*V*.005,-A,bt,M,.32)}k=k.filter(V=>V.age<.65);for(const V of k)V.age+=at,V.x+=V.dx*at,V.y+=V.dy*at,V.dy-=12*at,V.z-=(V.dz+6)*at,v.add(V.x,V.y,V.z,.062,V.col,1-V.age/.66);if(W.magnet>0)for(let V=0;V<55;V++){const wt=Q*2.7+V*.33,bt=1+(V*.41+30-Q*4%10)%10;v.add(r.position.x+Lr(wt)*2.64,r.position.y+Pe(wt)*1.8,-zt-bt,.13,D,.85)}g.flush(i.height),v.flush(i.height),h(Q*j,L,nt,W.bump*j,rt*j,W.air,W.duck,W.shield,W.magnet>0),a.wet.value&&c(zt),e.render(n,r)}function Z(W,Q){W>0&&W<.5&&(Rt++,Ot+=W),Ot>3&&(!Q&&Rt/Ot<40&&a.wet.value?a.wet.value=0:Rt/Ot<32&&G>.8&&(G=Math.max(.8,G*.8),lt()),Ot=0,Rt=0)}return{render:$,event:et,renderer:e,compact:s,adjust:Z}}const Ms=document.getElementById("music");Ms.volume=.32,Ms.loop=!0;let Mi,ys=!1;function Fo(){Mi??(Mi=new AudioContext),Mi.state==="suspended"&&Mi.resume()}function yi(i,t=!1){if(t&&(Ms.currentTime=0),!i||ys){Ms.pause();return}Ms.play().catch(e=>{e.name!=="AbortError"&&console.warn(e)})}function a_(i){return ys=!ys,yi(i),ys}function Qn(i){if(!Mi||ys)return;const t=i==="hit",[e,n,r,s]={jump:[230,690,.24,.07],dodge:[805,1550,.23,.064],guard:[160,790,.32,.086],pickup:[475,1680,.33,.087],star:[1250,2080,.17,.057],hit:[138,42,.32,.142],pulse:[320,1730,.39,.075],start:[550,1100,.35,.085],count:[720,640,.12,.07],finish:[510,1940,.72,.073],click:[480,360,.09,.06]}[i],o=Mi.currentTime,a=Mi.createOscillator(),c=Mi.createGain();a.type=t?"triangle":"sine",a.frequency.setValueAtTime(e,o),a.frequency.exponentialRampToValueAtTime(n,o+r*.72),c.gain.setValueAtTime(1e-4,o),c.gain.exponentialRampToValueAtTime(s,o+.009),c.gain.exponentialRampToValueAtTime(1e-4,o+r),a.connect(c).connect(Mi.destination),a.start(o),a.stop(o+r+.01)}const Ft=i=>document.getElementById(i),qt=(i,t)=>{Ft(i).textContent!==String(t)&&(Ft(i).textContent=t)},Me=(i,t)=>Ft(i).classList.toggle("on",t),zn=(i,t)=>Ft(i).addEventListener("click",t),Wi=matchMedia("(prefers-reduced-motion: reduce)").matches,Oo=matchMedia("(pointer: coarse)").matches;let Ir;try{Ir=o_(Ft("world"),Wi)}catch(i){throw qt("loading","无法启动 3D 画面。请使用开启硬件加速的 Chrome 或 Edge。"),i}bf({icons:{Trophy:_f,CircleHelp:nf,Volume2:Mf,VolumeX:yf,Maximize:cf,Minimize:lf,Pause:hf,Play:df,Hand:of,Star:vf,Magnet:af,ChevronLeft:Kh,ChevronRight:Qh,X:Sf,MoveHorizontal:uf,ChevronsUp:ef,ChevronsDown:tf,Shield:gf,Zap:Ef,Gem:sf,RotateCcw:pf,Video:xf,Copy:rf,Plane:ff,ScanEye:mf}});let ie="boot",Et=Hc(),Ss=0,$c=0,Es=0,Xi=0,Bo=0,bs=0,Zc=0,We=!1,qi=0;const gn=Av(Ir.renderer,Ir.compact,Wi);let Be=!1,zo=0;const ws=new Set,Ts=new Set,Ho=()=>We?"starway-challenge":"starway-stars",As=new Map;function wh(){let i=As.get(Ho());if(i===void 0)try{i=localStorage.getItem(Ho())}catch(t){if(t.name!=="SecurityError")throw t}qi=i==null?0:Number(i),qt("best",qi)}wh(),zn("challenge",()=>{We=!We,Ft("challenge").setAttribute("aria-checked",String(We)),qt("difficulty",We?kc+" 秒 "+Ar+" 环 · 120 星":"限时穿环 · 极速竞速"),qt("airTitle",We?"限时穿环":"云海巡航"),qt("raceTitle",We?"极速竞速":"赛道竞速"),wh()});const Si=new Set,Ur=new Map;let Rs=null,ko="off",jc=!1;const c_=Ft("cameraPermission");let l_=!1,Cs=null,Th=0,Vo=0;const Go=new Set,u_=null;function Ah(){if(Rs!==null)return Rs;if(Si.size||Ur.size){const i=Si.has("KeyA")||Si.has("ArrowLeft")||[...Ur.values()].includes(-1),t=Si.has("KeyD")||Si.has("ArrowRight")||[...Ur.values()].includes(1);return Number(t)-Number(i)}return 0}function h_(){Vo=0,ws.clear(),Ts.clear(),zo=0,Si.clear(),Ur.clear(),Rs=null,Cs=null,Go.clear();for(let i of["left","right"])Ft(i).classList.remove("pressed")}function Pn(i){ie=i,document.body.dataset.mode=i,h_(),i!=="play"&&(Me("warning",!1),Me("tips",!1),Me("status",!1),Me("chain",!1),Me("lost",!1))}function f_(){Ft("loading").hidden=!0,Pn("home")}function Jc(i){Be=i,document.body.classList.toggle("airborne",i),qt("upLabel",i?"上升":"跳跃"),qt("downLabel",i?"下降":"俯身"),Ft("jump").setAttribute("aria-label",i?"按住上升":"跳跃"),Ft("duck").setAttribute("aria-label",i?"按住下降":"按住俯身"),Ft("world").setAttribute("aria-label",i?"在云海上驾驶飞翼机甲":"从悬浮赛车驾驶座望向星轨")}function Rh(){Be&&Jc(!1),yi(!1),Et=Hc(),Ft("flash").className="",Pn("home")}function Wo(){if(Ft("warning").className="",Fo(),jc=ko==="ready",Be){gn.reset(We),qt("airMode",We?"限时穿环":"云海巡航"),qt("airDetail",We?"60 S":"FREE FLIGHT"),Pn("count"),yi(!1,!0),Ss=1.9,bs=0,Es=0,Xi=4,Ft("flash").className="",Ft("power").disabled=!1,Ft("power").classList.remove("cool"),qt("charge","加速"),qt("tips",We?kc+" 秒穿 "+Ar+" 环 · 命中内圈加 2 秒":"穿环加速 · 连穿 3 环超频"),Me("tips",!0),Fh();return}Et=Hc(We),Pn("count"),yi(!1,!0),Ss=3,bs=0,Es=0,Bo=0,Xi=5,Ft("flash").className="",qt("tips",We?"极速挑战 · 120 星 · 主动闪避 12 次":"集满 60 星 · 避开红白路障"),Me("tips",!0),Ih()}function Xo(){ie!=="play"&&ie!=="count"||(yi(!1),qt("pauseText",Be?(We?"穿过 8 环，命中内圈可加 2 秒。":"连穿 3 环触发超频。")+Nh():We?"极速挑战需要 120 颗星和 12 次主动闪避。":"跳过橙栏，俯身穿过紫梁。带着 60 星抵达终点。"),Pn("break"))}function Ch(){Fo(),Pn("count"),Ss=1.5,bs=0,Xi=2,qt("tips","继续飞驰"),Me("tips",!0)}function ti(i,t=1.6){Xi=0,Me("tips",!1),qt("status",i),Me("status",!0),Es=t}function Ph(){!Be&&ie==="play"&&yv(Et)&&Qn("jump")}function Lh(){return Go.size>0||Cs!==null||l_}function Dh(){Be||ie!=="play"||!Mv(Et)||(Qn("pulse"),ti("聚星已开启",1))}function d_(i,t){if(Ir.event(i,t),i==="zone"){ti(zc[Et.lastZone]+" · 还剩 "+(Cn-450*Et.lastZone)+" 米",2.3);return}if(Qn(i),i==="dodge"&&ti(t.kind==="beam"?"俯身穿越":"完美跨栏",.75),i==="guard"&&ti(Et.boost>0?"冲刺破障":"护盾抵消碰撞",1),i==="pickup"&&ti({shield:"获得护盾 · 抵挡一次碰撞",prism:"彩晶 +"+t.bonus+" 星",boost:"冲刺破障 · 3 秒",magnet:"自动聚星 · 4 秒"}[t.kind],1.3),i==="hit"&&(Bo=.29,ti("碰撞减速  −2 星",1.1)),i==="star"&&(Wi||Ft("score").animate([{transform:"scale(1.1)"},{transform:"scale(1)"}],{duration:150}),Et.count===Et.goal&&Et.streak>0&&ti("已集齐 "+Et.goal+" 星，保持到终点",1.45)),i==="finish"){yi(!1);const e=xv(Et),n=Et.count>qi;if(n){qi=Et.count,As.set(Ho(),qi);try{localStorage.setItem(Ho(),String(qi))}catch(s){if(!["SecurityError","QuotaExceededError"].includes(s.name))throw s}qt("best",qi)}Pn("results"),qt("message",e?Et.hits===0&&Et.dodges===19?"完美穿越":We?"极速挑战成功":"穿越四境":"抵达终点"),qt("pickups",Et.pickups),qt("dodges",Et.dodges);const r=[];Et.count<Et.goal&&r.push(Et.goal-Et.count+" 颗星"),Et.dodges<Et.required&&r.push(Et.required-Et.dodges+" 次主动闪避"),qt("summary",e?n?"刷新了最高纪录！":"带着星光抵达了霓虹星城。":"还差 "+r.join("、")+"。"),qt("earned",Et.count),qt("hits",Et.hits),qt("streak",Et.bestRun),qt("elapsed",Math.floor(Et.elapsed/60)+":"+String(Math.floor(Et.elapsed%60)).padStart(2,"0")),Ft("flash").className=""}}function p_(){const i=Sv(Et);if(Me("warning",!!i),!i)return;const t=(i.d-Et.d-.55)/Math.max(Et.speed,1),e=i.kind==="hurdle",n=t<(e?.82:1.12),r=e?Et.flight>0:Et.duck>.55,s=e?Oo?"点按":"W":Oo?"按住":"S";Ft("warning").classList.toggle("down",!e),Ft("warning").classList.toggle("now",n),qt("instruction",r?e?"腾空中":"保持俯身":e?n?"现在跳跃":"准备跳跃":n?"按住俯身":"准备俯身"),qt("command",r?"":s),Ft("timing").style.transform="scaleX("+Ue(t/2,0,1)+")"}function Ih(){p_(),Me("shield",Et.shield),Me("boost",Et.boost>0),Et.boost>0&&qt("turbo","冲刺 "+Et.boost.toFixed(1)),Ft("duck").classList.toggle("pressed",Et.duck>.35),Ft("jump").classList.toggle("pressed",Et.flight>0),qt("stars",Et.count),qt("starTarget",Et.count>=Et.goal?"达标":"/ "+Et.goal),Ft("score").classList.toggle("met",Et.count>=Et.goal),Me("actionGoal",Et.challenge),Et.challenge&&qt("actionGoal","闪避 "+Et.dodges+" / "+Et.required),qt("region",zc[Et.lastZone]),qt("remain",Math.ceil(Cn-Et.d)+" m"),Ft("travel").style.transform="scaleX("+Et.d/Cn+")",qt("charge",Et.magnet>0?"聚星中":Et.cool>0?Math.ceil(Et.cool)+" 秒":"聚星"),Ft("power").classList.toggle("cool",Et.cool>0),Ft("power").classList.toggle("active",Et.magnet>0),Ft("power").disabled=Et.cool>0,Ft("flash").className=Bo>0?"red":Et.boost>0?"speed":Et.magnet>0?"blue":Et.shield?"guard":"",qt("chain",Et.streak+" 连击"),Me("chain",Et.streak>=5),Me("lost",ko==="ready")}function Uh(i){Fo(),Pn("setup"),Ft("cursor").style.transform="translateX(0)",u_.start(i)}function Nh(){return Oo?"左手转向 · 双击翻滚 · 右手升降":"A / D 转向 · W / S 升降 · Q / E 翻滚 · 空格加速 · C 视角"}function Fh(){const i=gn.state,t=(Math.round(i.heading*180/Math.PI)%360+360)%360;qt("heading",["北","东北","东","东南","南","西南","西","西北"][Math.round(t/45)%8]+"  "+String(t).padStart(3,"0")+"°"),qt("beacon",(i.trial?i.points+" / "+Ar+" 环":"穿环 "+i.points)+"  ·  下一环 "+i.next+" m"),i.trial&&qt("airDetail",Math.ceil(i.remaining)+" S"),Ft("airDetail").classList.toggle("urgent",i.trial&&i.remaining<=10),Me("combo",i.combo>1),qt("combo",(i.overdrive>0?"超频  ":"连穿  ")+i.combo+" 环"),Ft("flash").className=i.overdrive>0&&!Wi?"blue":"";const e=Math.sin(i.bearing),n=Ue(i.level/Math.max(i.next,1),-1,1);Ft("guide").style.transform="rotate("+Math.atan2(-n,e)+"rad)",Me("guide",Math.abs(e)>.16||Math.abs(n)>.13),qt("speed",Math.round(i.speed*3.6)),qt("altitude",Math.round(i.alt)),qt("odometer",(i.distance/1e3).toFixed(2)+" KM"),Ft("thrust").style.transform="scaleX("+Math.min(i.speed/83,1)+")",Ft("power").classList.toggle("active",i.power>.33),Ft("view").ariaPressed!==String(i.view)&&Ft("view").setAttribute("aria-pressed",String(i.view)),Me("sight",i.view||i.trial),Me("lost",ko==="ready")}function m_(i){const t=ko==="ready",e=ws.size>0||t,n=Lh(),r=Ts.size>0||t;if(Ft("jump").classList.toggle("pressed",e),Ft("duck").classList.toggle("pressed",n),gn.tick(i,Ah(),e||n?Number(e)-Number(n):zo,r)){const o=gn.state;Qn(o.combo%3===0||o.acro?"pulse":"dodge");const a=o.last==="perfect"?o.trial?"正中内圈  +2 秒":"精准穿环":"穿环加速";ti(o.acro?"翻滚穿环 · 超频"+(o.trial&&o.last==="perfect"?" +2 秒":""):o.combo%3===0?a+" · 超频":a,.95)}Fh(),gn.state.ended&&g_()}function g_(){const i=gn.state,t=i.points>=Ar;yi(!1),Pn("debrief"),Ft("flash").className="",Qn(t?"finish":"count");const e="starway-air-time";let n=As.get(e);try{n===void 0&&(n=localStorage.getItem(e)),t&&(n==null||i.elapsed<Number(n))&&(n=i.elapsed,As.set(e,n),localStorage.setItem(e,String(n)))}catch(r){if(!["SecurityError","QuotaExceededError"].includes(r.name))throw r;t&&(n==null||i.elapsed<Number(n))&&(n=i.elapsed,As.set(e,n))}qt("trialTitle",t?"穿云成功":"时间到"),qt("trialScore",t?i.elapsed.toFixed(2)+" 秒":i.points+" / "+Ar+" 环"),qt("trialStats","精准 "+i.perfect+" 次 · 翻滚穿环 "+i.stunts+" 次 · 最长连穿 "+i.bestCombo+" 环"),qt("trialBest",n==null?"命中金色内圈能多飞 2 秒":"最快纪录 "+Number(n).toFixed(2)+" 秒")}function Oh(i){Be&&ie==="play"&&gn.dodge(i)&&Qn("jump")}function v_(i){const t=performance.now();Vo===i&&t-Th<285?(Oh(i),Vo=0):(Vo=i,Th=t)}function __(){Jc(!0),Wo()}function Bh(){!Be||ie!=="play"||(gn.state.view=!gn.state.view,ti(gn.state.view?"第一人称":"跟随视角",.8))}zn("fly",__),zn("view",Bh),zn("play",Wo);function zh(i,t){Ft(i).addEventListener("pointerdown",e=>{e.pointerType!=="mouse"&&e.button===0&&t()}),zn(i,e=>{(e.detail===0||!e.pointerType||e.pointerType==="mouse")&&t()})}zh("jump",Ph);for(const[i,t]of[["jump",ws],["power",Ts]]){const e=Ft(i);e.addEventListener("pointerdown",n=>{Be&&(e.setPointerCapture(n.pointerId),t.add(n.pointerId))}),e.addEventListener("lostpointercapture",n=>t.delete(n.pointerId))}Ft("duck").onpointerdown=i=>{Ft("duck").setPointerCapture(i.pointerId),Cs=i.pointerId},Ft("duck").onlostpointercapture=i=>{i.pointerId===Cs&&(Cs=null)},zn("pause",Xo),zn("resume",Ch),zn("help",()=>Pn("how")),zh("power",Dh),zn("sound",()=>{Fo();let i=a_(ie==="play");Ft("sound").classList.toggle("mute",i),Ft("sound").setAttribute("aria-pressed",String(i)),Qn("click")}),(!document.fullscreenEnabled||!document.documentElement.requestFullscreen)&&(Ft("full").hidden=!0),zn("full",()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()),document.addEventListener("fullscreenchange",()=>Ft("full").classList.toggle("active",!!document.fullscreenElement));for(const i of document.querySelectorAll(".restart"))i.onclick=()=>{ie==="debrief"&&jc?(Jc(!1),Uh()):ie==="results"&&jc?Uh():Wo()};for(const i of document.querySelectorAll(".close,.closeHow,.menu"))i.onclick=Rh;document.addEventListener("keydown",i=>{i.repeat||c_?.open||(i.code==="Escape"&&(ie==="break"?Ch():ie==="play"||ie==="count"?Xo():ie!=="home"&&Rh()),ie==="home"&&i.code==="Enter"&&document.activeElement===document.body&&Wo(),ie==="play"&&(Be&&i.code==="KeyC"&&Bh(),(i.code==="KeyQ"||i.code==="KeyE")&&Oh(i.code==="KeyQ"?-1:1),i.code==="Space"&&(i.preventDefault(),Be?Ts.add(i.code):Dh()),["KeyW","ArrowUp"].includes(i.code)&&(i.preventDefault(),Be?ws.add(i.code):Ph()),["KeyS","ArrowDown"].includes(i.code)&&(i.preventDefault(),Go.add(i.code)),["KeyA","KeyD","ArrowLeft","ArrowRight"].includes(i.code)&&(i.preventDefault(),Si.add(i.code))))}),document.addEventListener("keyup",i=>{Si.delete(i.code),Go.delete(i.code),ws.delete(i.code),Ts.delete(i.code)});for(const[i,t]of[["left",-1],["right",1]]){const e=Ft(i);e.onpointerdown=n=>{e.setPointerCapture(n.pointerId),Ur.set(n.pointerId,t),v_(t),e.classList.add("pressed")},e.onlostpointercapture=n=>{Ur.delete(n.pointerId),e.classList.remove("pressed")}}const Ps=Ft("world");function Hh(i){Rs=Ue((i.clientX/innerWidth-.5)*3,-1,1),Be&&(zo=Ue((.5-i.clientY/innerHeight)*3,-1,1))}Ps.onpointerdown=i=>{ie==="play"&&(Ps.setPointerCapture(i.pointerId),Hh(i))},Ps.onpointermove=i=>{Ps.hasPointerCapture(i.pointerId)&&Hh(i)},Ps.onlostpointercapture=()=>{Rs=null,zo=0},window.addEventListener("blur",Xo),document.addEventListener("visibilitychange",()=>{document.hidden&&Xo()});function Kc(i){if(ie!=="play"&&ie!=="count"&&i-Zc<32){requestAnimationFrame(Kc);return}const t=Ue((i-Zc)*.001,.001,.09);if(Zc=i,ie==="count"){Ss-=t;const n=Math.ceil(Ss);n!==bs&&(n>0?(qt("count",n),Qn("count"),Wi||Ft("count").animate([{transform:"translate(-50%,-50%) scale(1.35)"},{transform:"translate(-50%,-50%) scale(1)"}],{duration:265})):(Qn("start"),Pn("play"),yi(!0),Xi=4,Me("tips",!0),qt("tips",Be?Nh():Oo?"左右转向 · 上跳下蹲 · 磁铁聚星":"A / D 转向 · W 跳跃 · 按住 S 俯身")),bs=n)}else ie==="play"&&(Xi-=t,Es-=t,Bo-=t,Xi<=0&&Me("tips",!1),Es<=0&&Me("status",!1),Be?m_(t):(bv(Et,t,Ah(),d_,Lh()),ie==="play"&&Ih()));const e=ie==="play"||ie==="count"||ie==="results"||!Wi&&ie!=="break";if(e&&($c+=t),ie==="play"&&Ir.adjust(t,Be),Be){gn.render();const n=gn.state;Ft("sight").style.transform="translate(-50%,-50%) translate("+n.aimX.toFixed(1)+"px,"+n.aimY.toFixed(1)+"px)",Ft("sight").classList.toggle("locked",n.aligned)}else ie==="home"||ie==="setup"||ie==="how"?gn.showcase(Wi?0:$c):Ir.render(Et,$c,e?t:0,!1);requestAnimationFrame(Kc)}f_(),requestAnimationFrame(Kc)})();
