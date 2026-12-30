(function(){"use strict";const dl=(i,t,e=[])=>{const n=document.createElementNS("http://www.w3.org/2000/svg",i);return Object.keys(t).forEach(r=>{n.setAttribute(r,String(t[r]))}),e.length&&e.forEach(r=>{const s=dl(...r);n.appendChild(s)}),n};var cf=([i,t,e])=>dl(i,t,e);const lf=i=>Array.from(i.attributes).reduce((t,e)=>(t[e.name]=e.value,t),{}),uf=i=>typeof i=="string"?i:!i||!i.class?"":i.class&&typeof i.class=="string"?i.class.split(" "):i.class&&Array.isArray(i.class)?i.class:"",hf=i=>i.flatMap(uf).map(e=>e.trim()).filter(Boolean).filter((e,n,r)=>r.indexOf(e)===n).join(" "),ff=i=>i.replace(/(\w)(\w*)(_|-|\s*)/g,(t,e,n)=>e.toUpperCase()+n.toLowerCase()),pl=(i,{nameAttr:t,icons:e,attrs:n})=>{const r=i.getAttribute(t);if(r==null)return;const s=ff(r),o=e[s];if(!o)return console.warn(`${i.outerHTML} icon name was not found in the provided icons object.`);const a=lf(i),[c,l,u]=o,h={...l,"data-lucide":r,...n,...a},d=hf(["lucide",`lucide-${r}`,a,n]);d&&Object.assign(h,{class:d});const f=cf([c,h,u]);return i.parentNode?.replaceChild(f,i)};const pe={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};const df=["svg",pe,[["path",{d:"m15 18-6-6 6-6"}]]];const pf=["svg",pe,[["path",{d:"m9 18 6-6-6-6"}]]];const mf=["svg",pe,[["path",{d:"m7 6 5 5 5-5"}],["path",{d:"m7 13 5 5 5-5"}]]];const gf=["svg",pe,[["path",{d:"m17 11-5-5-5 5"}],["path",{d:"m17 18-5-5-5 5"}]]];const vf=["svg",pe,[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"}],["path",{d:"M12 17h.01"}]]];const _f=["svg",pe,[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]]];const xf=["svg",pe,[["path",{d:"M6 3h12l4 6-10 13L2 9Z"}],["path",{d:"M11 3 8 9l4 13 4-13-3-6"}],["path",{d:"M2 9h20"}]]];const Mf=["svg",pe,[["path",{d:"M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2"}],["path",{d:"M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"}],["path",{d:"M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"}],["path",{d:"M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"}]]];const yf=["svg",pe,[["path",{d:"m6 15-4-4 6.75-6.77a7.79 7.79 0 0 1 11 11L13 22l-4-4 6.39-6.36a2.14 2.14 0 0 0-3-3L6 15"}],["path",{d:"m5 8 4 4"}],["path",{d:"m12 15 4 4"}]]];const Sf=["svg",pe,[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]]];const Ef=["svg",pe,[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]]];const bf=["svg",pe,[["path",{d:"m18 8 4 4-4 4"}],["path",{d:"M2 12h20"}],["path",{d:"m6 8-4 4 4 4"}]]];const wf=["svg",pe,[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1"}]]];const Tf=["svg",pe,[["path",{d:"M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"}]]];const Af=["svg",pe,[["polygon",{points:"6 3 20 12 6 21 6 3"}]]];const Rf=["svg",pe,[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]]];const Cf=["svg",pe,[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}],["circle",{cx:"12",cy:"12",r:"1"}],["path",{d:"M18.944 12.33a1 1 0 0 0 0-.66 7.5 7.5 0 0 0-13.888 0 1 1 0 0 0 0 .66 7.5 7.5 0 0 0 13.888 0"}]]];const Pf=["svg",pe,[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}]]];const Lf=["svg",pe,[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"}]]];const Df=["svg",pe,[["path",{d:"M6 9H4.5a2.5 2.5 0 0 1 0-5H6"}],["path",{d:"M18 9h1.5a2.5 2.5 0 0 0 0-5H18"}],["path",{d:"M4 22h16"}],["path",{d:"M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"}],["path",{d:"M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"}],["path",{d:"M18 2H6v7a6 6 0 0 0 12 0V2Z"}]]];const If=["svg",pe,[["path",{d:"m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"}],["rect",{x:"2",y:"6",width:"14",height:"12",rx:"2"}]]];const Uf=["svg",pe,[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]]];const Nf=["svg",pe,[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15"}]]];const Ff=["svg",pe,[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]]];const Of=["svg",pe,[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"}]]];const Bf=({icons:i={},nameAttr:t="data-lucide",attrs:e={}}={})=>{if(!Object.values(i).length)throw new Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(typeof document>"u")throw new Error("`createIcons()` only works in a browser environment.");const n=document.querySelectorAll(`[${t}]`);if(Array.from(n).forEach(r=>pl(r,{nameAttr:t,icons:i,attrs:e})),t==="data-lucide"){const r=document.querySelectorAll("[icon-name]");r.length>0&&(console.warn("[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide"),Array.from(r).forEach(s=>pl(s,{nameAttr:"icon-name",icons:i,attrs:e})))}};const ra="180",zf=0,ml=1,Vf=2,gl=1,vl=2,Xn=3,ci=0,Ge=1,Ne=2,li=0,er=1,Xr=2,_l=3,xl=4,Hf=5,Li=100,kf=101,Gf=102,Wf=103,Xf=104,qf=200,Yf=201,$f=202,Zf=203,sa=204,oa=205,jf=206,Jf=207,Kf=208,Qf=209,td=210,ed=211,nd=212,id=213,rd=214,aa=0,ca=1,la=2,nr=3,ua=4,ha=5,fa=6,da=7,Hs=0,sd=1,od=2,ui=0,ad=1,cd=2,ld=3,ud=4,hd=5,fd=6,dd=7,Ml=300,ir=301,rr=302,pa=303,ma=304,ks=306,sr=1e3,Di=1001,ga=1002,ln=1003,pd=1004,Gs=1005,Ze=1006,va=1007,qn=1008,md=1008,In=1009,yl=1010,Sl=1011,qr=1012,_a=1013,Ii=1014,Un=1015,Yr=1016,xa=1017,Ma=1018,$r=1020,El=35902,bl=35899,wl=1021,Tl=1022,wn=1023,Zr=1026,jr=1027,Jr=1028,ya=1029,Al=1030,Sa=1031,Ea=1033,Ws=33776,Xs=33777,qs=33778,Ys=33779,ba=35840,wa=35841,Ta=35842,Aa=35843,Ra=36196,Ca=37492,Pa=37496,La=37808,Da=37809,Ia=37810,Ua=37811,Na=37812,Fa=37813,Oa=37814,Ba=37815,za=37816,Va=37817,Ha=37818,ka=37819,Ga=37820,Wa=37821,Xa=36492,qa=36494,Ya=36495,$a=36283,Za=36284,ja=36285,Ja=36286,gd=3200,Rl=3201,$s=0,vd=1,hi="",un="srgb",or="srgb-linear",Zs="linear",ae="srgb",ar=7680,Cl=519,_d=512,xd=513,Md=514,Pl=515,yd=516,Sd=517,Ed=518,bd=519,Ll=35044,Dl=35048,Il="300 es",Nn=2e3,js=2001;class cr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const r=n[t];if(r!==void 0){const s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}}const We=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ul=1234567;const Kr=Math.PI/180,Qr=180/Math.PI;function Ui(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(We[i&255]+We[i>>8&255]+We[i>>16&255]+We[i>>24&255]+"-"+We[t&255]+We[t>>8&255]+"-"+We[t>>16&15|64]+We[t>>24&255]+"-"+We[e&63|128]+We[e>>8&255]+"-"+We[e>>16&255]+We[e>>24&255]+We[n&255]+We[n>>8&255]+We[n>>16&255]+We[n>>24&255]).toLowerCase()}function Kt(i,t,e){return Math.max(t,Math.min(e,i))}function Ka(i,t){return(i%t+t)%t}function wd(i,t,e,n,r){return n+(i-t)*(r-n)/(e-t)}function Td(i,t,e){return i!==t?(e-i)/(t-i):0}function ts(i,t,e){return(1-e)*i+e*t}function Ad(i,t,e,n){return ts(i,t,1-Math.exp(-e*n))}function Rd(i,t=1){return t-Math.abs(Ka(i,t*2)-t)}function Cd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Pd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Ld(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Dd(i,t){return i+Math.random()*(t-i)}function Id(i){return i*(.5-Math.random())}function Ud(i){i!==void 0&&(Ul=i);let t=Ul+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Nd(i){return i*Kr}function Fd(i){return i*Qr}function Od(i){return(i&i-1)===0&&i!==0}function Bd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function zd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Vd(i,t,e,n,r){const s=Math.cos,o=Math.sin,a=s(e/2),c=o(e/2),l=s((t+n)/2),u=o((t+n)/2),h=s((t-n)/2),d=o((t-n)/2),f=s((n-t)/2),g=o((n-t)/2);switch(r){case"XYX":i.set(a*u,c*h,c*d,a*l);break;case"YZY":i.set(c*d,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*d,a*u,a*l);break;case"XZX":i.set(a*u,c*g,c*f,a*l);break;case"YXY":i.set(c*f,a*u,c*g,a*l);break;case"ZYZ":i.set(c*g,c*f,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function lr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function je(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Fn={DEG2RAD:Kr,RAD2DEG:Qr,generateUUID:Ui,clamp:Kt,euclideanModulo:Ka,mapLinear:wd,inverseLerp:Td,lerp:ts,damp:Ad,pingpong:Rd,smoothstep:Cd,smootherstep:Pd,randInt:Ld,randFloat:Dd,randFloatSpread:Id,seededRandom:Ud,degToRad:Nd,radToDeg:Fd,isPowerOfTwo:Od,ceilPowerOfTwo:Bd,floorPowerOfTwo:zd,setQuaternionFromProperEuler:Vd,normalize:je,denormalize:lr};class ut{constructor(t=0,e=0){ut.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*r+t.x,this.y=s*r+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ni{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,o,a){let c=n[r+0],l=n[r+1],u=n[r+2],h=n[r+3];const d=s[o+0],f=s[o+1],g=s[o+2],v=s[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(h!==v||c!==d||l!==f||u!==g){let m=1-a;const p=c*d+l*f+u*g+h*v,M=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){const R=Math.sqrt(_),A=Math.atan2(R,p*M);m=Math.sin(m*A)/R,a=Math.sin(a*A)/R}const x=a*M;if(c=c*m+d*x,l=l*m+f*x,u=u*m+g*x,h=h*m+v*x,m===1-a){const R=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=R,l*=R,u*=R,h*=R}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,r,s,o){const a=n[r],c=n[r+1],l=n[r+2],u=n[r+3],h=s[o],d=s[o+1],f=s[o+2],g=s[o+3];return t[e]=a*g+u*h+c*f-l*d,t[e+1]=c*g+u*d+l*h-a*f,t[e+2]=l*g+u*f+a*d-c*h,t[e+3]=u*g-a*h-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(r/2),h=a(s/2),d=c(n/2),f=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"YZX":this._x=d*u*h+l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h-d*f*g;break;case"XZY":this._x=d*u*h-l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],r=e[4],s=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],h=e[10],d=n+a+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-c)*f,this._y=(s-l)*f,this._z=(o-r)*f}else if(n>a&&n>h){const f=2*Math.sqrt(1+n-a-h);this._w=(u-c)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+l)/f}else if(a>h){const f=2*Math.sqrt(1+a-n-h);this._w=(s-l)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(c+u)/f}else{const f=2*Math.sqrt(1+h-n-a);this._w=(o-r)/f,this._x=(s+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Kt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,r=t._y,s=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-n*l,this._z=s*u+o*l+n*c-r*a,this._w=o*u-n*a-r*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,r=this._y,s=this._z,o=this._w;let a=o*t._w+n*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*r+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-e)*u)/l,d=Math.sin(e*u)/l;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=r*h+this._y*d,this._z=s*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,e=0,n=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Nl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Nl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,r=this.z,s=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*r-a*n),u=2*(a*e-s*r),h=2*(s*n-o*e);return this.x=e+c*l+o*h-a*u,this.y=n+c*u+a*l-s*h,this.z=r+c*h+s*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,r=t.y,s=t.z,o=e.x,a=e.y,c=e.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Qa.copy(this).projectOnVector(t),this.sub(Qa)}reflect(t){return this.sub(Qa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Qa=new I,Nl=new Ni;class Zt{constructor(t,e,n,r,s,o,a,c,l){Zt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,c,l)}set(t,e,n,r,s,o,a,c,l){const u=this.elements;return u[0]=t,u[1]=r,u[2]=a,u[3]=e,u[4]=s,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],v=r[0],m=r[3],p=r[6],M=r[1],_=r[4],x=r[7],R=r[2],A=r[5],P=r[8];return s[0]=o*v+a*M+c*R,s[3]=o*m+a*_+c*A,s[6]=o*p+a*x+c*P,s[1]=l*v+u*M+h*R,s[4]=l*m+u*_+h*A,s[7]=l*p+u*x+h*P,s[2]=d*v+f*M+g*R,s[5]=d*m+f*_+g*A,s[8]=d*p+f*x+g*P,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*s*u+n*a*c+r*s*l-r*o*c}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=u*o-a*l,d=a*c-u*s,f=l*s-o*c,g=e*h+n*d+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=h*v,t[1]=(r*l-u*n)*v,t[2]=(a*n-r*o)*v,t[3]=d*v,t[4]=(u*e-r*c)*v,t[5]=(r*s-a*e)*v,t[6]=f*v,t[7]=(n*c-l*e)*v,t[8]=(o*e-n*s)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,o,a){const c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-r*l,r*c,-r*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(tc.makeScale(t,e)),this}rotate(t){return this.premultiply(tc.makeRotation(-t)),this}translate(t,e){return this.premultiply(tc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const tc=new Zt;function Fl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Js(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Hd(){const i=Js("canvas");return i.style.display="block",i}const Ol={};function es(i){i in Ol||(Ol[i]=!0,console.warn(i))}function kd(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}const Bl=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zl=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gd(){const i={enabled:!0,workingColorSpace:or,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ae&&(r.r=Yn(r.r),r.g=Yn(r.g),r.b=Yn(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ae&&(r.r=ur(r.r),r.g=ur(r.g),r.b=ur(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===hi?Zs:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return es("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return es("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[or]:{primaries:t,whitePoint:n,transfer:Zs,toXYZ:Bl,fromXYZ:zl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:un},outputColorSpaceConfig:{drawingBufferColorSpace:un}},[un]:{primaries:t,whitePoint:n,transfer:ae,toXYZ:Bl,fromXYZ:zl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:un}}}),i}const ee=Gd();function Yn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ur(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let hr;class Wd{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{hr===void 0&&(hr=Js("canvas")),hr.width=t.width,hr.height=t.height;const r=hr.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=hr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Js("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Yn(s[o]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Yn(e[n]/255)*255):e[n]=Yn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Xd=0;class ec{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=Ui(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(nc(r[o].image)):s.push(nc(r[o]))}else s=nc(r);n.url=s}return e||(t.images[this.uuid]=n),n}}function nc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Wd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let qd=0;const ic=new I;class Je extends cr{constructor(t=Je.DEFAULT_IMAGE,e=Je.DEFAULT_MAPPING,n=Di,r=Di,s=Ze,o=qn,a=wn,c=In,l=Je.DEFAULT_ANISOTROPY,u=hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=Ui(),this.name="",this.source=new ec(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ic).x}get height(){return this.source.getSize(ic).y}get depth(){return this.source.getSize(ic).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ml)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case sr:t.x=t.x-Math.floor(t.x);break;case Di:t.x=t.x<0?0:1;break;case ga:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case sr:t.y=t.y-Math.floor(t.y);break;case Di:t.y=t.y<0?0:1;break;case ga:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Je.DEFAULT_IMAGE=null,Je.DEFAULT_MAPPING=Ml,Je.DEFAULT_ANISOTROPY=1;class he{constructor(t=0,e=0,n=0,r=1){he.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s;const c=t.elements,l=c[0],u=c[4],h=c[8],d=c[1],f=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(l+1)/2,x=(f+1)/2,R=(p+1)/2,A=(u+d)/4,P=(h+v)/4,b=(g+m)/4;return _>x&&_>R?_<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(_),r=A/n,s=P/n):x>R?x<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),n=A/r,s=b/r):R<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(R),n=P/s,r=b/s),this.set(n,r,s,e),this}let M=Math.sqrt((m-g)*(m-g)+(h-v)*(h-v)+(d-u)*(d-u));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(h-v)/M,this.z=(d-u)/M,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this.w=Kt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this.w=Kt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Yd extends cr{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ze,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new he(0,0,t,e),this.scissorTest=!1,this.viewport=new he(0,0,t,e);const r={width:t,height:e,depth:n.depth},s=new Je(r);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Ze,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const r=Object.assign({},t.textures[e].image);this.textures[e].source=new ec(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class fi extends Yd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Vl extends Je{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=ln,this.minFilter=ln,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Hl extends Je{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=ln,this.minFilter=ln,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Fi{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Tn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Tn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Tn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Tn):Tn.fromBufferAttribute(s,o),Tn.applyMatrix4(t.matrixWorld),this.expandByPoint(Tn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ks.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ks.copy(n.boundingBox)),Ks.applyMatrix4(t.matrixWorld),this.union(Ks)}const r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Tn),Tn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ns),Qs.subVectors(this.max,ns),fr.subVectors(t.a,ns),dr.subVectors(t.b,ns),pr.subVectors(t.c,ns),di.subVectors(dr,fr),pi.subVectors(pr,dr),Oi.subVectors(fr,pr);let e=[0,-di.z,di.y,0,-pi.z,pi.y,0,-Oi.z,Oi.y,di.z,0,-di.x,pi.z,0,-pi.x,Oi.z,0,-Oi.x,-di.y,di.x,0,-pi.y,pi.x,0,-Oi.y,Oi.x,0];return!rc(e,fr,dr,pr,Qs)||(e=[1,0,0,0,1,0,0,0,1],!rc(e,fr,dr,pr,Qs))?!1:(to.crossVectors(di,pi),e=[to.x,to.y,to.z],rc(e,fr,dr,pr,Qs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Tn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Tn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:($n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),$n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),$n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),$n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),$n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),$n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),$n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),$n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints($n),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const $n=[new I,new I,new I,new I,new I,new I,new I,new I],Tn=new I,Ks=new Fi,fr=new I,dr=new I,pr=new I,di=new I,pi=new I,Oi=new I,ns=new I,Qs=new I,to=new I,Bi=new I;function rc(i,t,e,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Bi.fromArray(i,s);const a=r.x*Math.abs(Bi.x)+r.y*Math.abs(Bi.y)+r.z*Math.abs(Bi.z),c=t.dot(Bi),l=e.dot(Bi),u=n.dot(Bi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const $d=new Fi,is=new I,sc=new I;class zi{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):$d.setFromPoints(t).getCenter(n);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;is.subVectors(t,this.center);const e=is.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(is,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(sc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(is.copy(t.center).add(sc)),this.expandByPoint(is.copy(t.center).sub(sc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Zn=new I,oc=new I,eo=new I,mi=new I,ac=new I,no=new I,cc=new I;class io{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Zn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Zn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Zn.copy(this.origin).addScaledVector(this.direction,e),Zn.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){oc.copy(t).add(e).multiplyScalar(.5),eo.copy(e).sub(t).normalize(),mi.copy(this.origin).sub(oc);const s=t.distanceTo(e)*.5,o=-this.direction.dot(eo),a=mi.dot(this.direction),c=-mi.dot(eo),l=mi.lengthSq(),u=Math.abs(1-o*o);let h,d,f,g;if(u>0)if(h=o*c-a,d=o*a-c,g=s*u,h>=0)if(d>=-g)if(d<=g){const v=1/u;h*=v,d*=v,f=h*(h+o*d+2*a)+d*(o*h+d+2*c)+l}else d=s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d=-s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d<=-g?(h=Math.max(0,-(-o*s+a)),d=h>0?-s:Math.min(Math.max(-s,-c),s),f=-h*h+d*(d+2*c)+l):d<=g?(h=0,d=Math.min(Math.max(-s,-c),s),f=d*(d+2*c)+l):(h=Math.max(0,-(o*s+a)),d=h>0?s:Math.min(Math.max(-s,-c),s),f=-h*h+d*(d+2*c)+l);else d=o>0?-s:s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(oc).addScaledVector(eo,d),f}intersectSphere(t,e){Zn.subVectors(t.center,this.origin);const n=Zn.dot(this.direction),r=Zn.dot(Zn)-n*n,s=t.radius*t.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,r=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,r=(t.min.x-d.x)*l),u>=0?(s=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(s=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(t.min.z-d.z)*h,c=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,c=(t.min.z-d.z)*h),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,Zn)!==null}intersectTriangle(t,e,n,r,s){ac.subVectors(e,t),no.subVectors(n,t),cc.crossVectors(ac,no);let o=this.direction.dot(cc),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;mi.subVectors(this.origin,t);const c=a*this.direction.dot(no.crossVectors(mi,no));if(c<0)return null;const l=a*this.direction.dot(ac.cross(mi));if(l<0||c+l>o)return null;const u=-a*mi.dot(cc);return u<0?null:this.at(u/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class te{constructor(t,e,n,r,s,o,a,c,l,u,h,d,f,g,v,m){te.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,c,l,u,h,d,f,g,v,m)}set(t,e,n,r,s,o,a,c,l,u,h,d,f,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new te().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,r=1/mr.setFromMatrixColumn(t,0).length(),s=1/mr.setFromMatrixColumn(t,1).length(),o=1/mr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,r=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){const d=o*u,f=o*h,g=a*u,v=a*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=f+g*l,e[5]=d-v*l,e[9]=-a*c,e[2]=v-d*l,e[6]=g+f*l,e[10]=o*c}else if(t.order==="YXZ"){const d=c*u,f=c*h,g=l*u,v=l*h;e[0]=d+v*a,e[4]=g*a-f,e[8]=o*l,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=f*a-g,e[6]=v+d*a,e[10]=o*c}else if(t.order==="ZXY"){const d=c*u,f=c*h,g=l*u,v=l*h;e[0]=d-v*a,e[4]=-o*h,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*u,e[9]=v-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const d=o*u,f=o*h,g=a*u,v=a*h;e[0]=c*u,e[4]=g*l-f,e[8]=d*l+v,e[1]=c*h,e[5]=v*l+d,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const d=o*c,f=o*l,g=a*c,v=a*l;e[0]=c*u,e[4]=v-d*h,e[8]=g*h+f,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=f*h+g,e[10]=d-v*h}else if(t.order==="XZY"){const d=o*c,f=o*l,g=a*c,v=a*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=d*h+v,e[5]=o*u,e[9]=f*h-g,e[2]=g*h-f,e[6]=a*u,e[10]=v*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Zd,t,jd)}lookAt(t,e,n){const r=this.elements;return hn.subVectors(t,e),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),gi.crossVectors(n,hn),gi.lengthSq()===0&&(Math.abs(n.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),gi.crossVectors(n,hn)),gi.normalize(),ro.crossVectors(hn,gi),r[0]=gi.x,r[4]=ro.x,r[8]=hn.x,r[1]=gi.y,r[5]=ro.y,r[9]=hn.y,r[2]=gi.z,r[6]=ro.z,r[10]=hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],M=n[3],_=n[7],x=n[11],R=n[15],A=r[0],P=r[4],b=r[8],S=r[12],y=r[1],T=r[5],L=r[9],O=r[13],U=r[2],F=r[6],B=r[10],tt=r[14],G=r[3],ct=r[7],ht=r[11],vt=r[15];return s[0]=o*A+a*y+c*U+l*G,s[4]=o*P+a*T+c*F+l*ct,s[8]=o*b+a*L+c*B+l*ht,s[12]=o*S+a*O+c*tt+l*vt,s[1]=u*A+h*y+d*U+f*G,s[5]=u*P+h*T+d*F+f*ct,s[9]=u*b+h*L+d*B+f*ht,s[13]=u*S+h*O+d*tt+f*vt,s[2]=g*A+v*y+m*U+p*G,s[6]=g*P+v*T+m*F+p*ct,s[10]=g*b+v*L+m*B+p*ht,s[14]=g*S+v*O+m*tt+p*vt,s[3]=M*A+_*y+x*U+R*G,s[7]=M*P+_*T+x*F+R*ct,s[11]=M*b+_*L+x*B+R*ht,s[15]=M*S+_*O+x*tt+R*vt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],h=t[6],d=t[10],f=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+s*c*h-r*l*h-s*a*d+n*l*d+r*a*f-n*c*f)+v*(+e*c*f-e*l*d+s*o*d-r*o*f+r*l*u-s*c*u)+m*(+e*l*h-e*a*f-s*o*h+n*o*f+s*a*u-n*l*u)+p*(-r*a*u-e*c*h+e*a*d+r*o*h-n*o*d+n*c*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=t[9],d=t[10],f=t[11],g=t[12],v=t[13],m=t[14],p=t[15],M=h*m*l-v*d*l+v*c*f-a*m*f-h*c*p+a*d*p,_=g*d*l-u*m*l-g*c*f+o*m*f+u*c*p-o*d*p,x=u*v*l-g*h*l+g*a*f-o*v*f-u*a*p+o*h*p,R=g*h*c-u*v*c-g*a*d+o*v*d+u*a*m-o*h*m,A=e*M+n*_+r*x+s*R;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/A;return t[0]=M*P,t[1]=(v*d*s-h*m*s-v*r*f+n*m*f+h*r*p-n*d*p)*P,t[2]=(a*m*s-v*c*s+v*r*l-n*m*l-a*r*p+n*c*p)*P,t[3]=(h*c*s-a*d*s-h*r*l+n*d*l+a*r*f-n*c*f)*P,t[4]=_*P,t[5]=(u*m*s-g*d*s+g*r*f-e*m*f-u*r*p+e*d*p)*P,t[6]=(g*c*s-o*m*s-g*r*l+e*m*l+o*r*p-e*c*p)*P,t[7]=(o*d*s-u*c*s+u*r*l-e*d*l-o*r*f+e*c*f)*P,t[8]=x*P,t[9]=(g*h*s-u*v*s-g*n*f+e*v*f+u*n*p-e*h*p)*P,t[10]=(o*v*s-g*a*s+g*n*l-e*v*l-o*n*p+e*a*p)*P,t[11]=(u*a*s-o*h*s-u*n*l+e*h*l+o*n*f-e*a*f)*P,t[12]=R*P,t[13]=(u*v*r-g*h*r+g*n*d-e*v*d-u*n*m+e*h*m)*P,t[14]=(g*a*r-o*v*r-g*n*c+e*v*c+o*n*m-e*a*m)*P,t[15]=(o*h*r-u*a*r+u*n*c-e*h*c-o*n*d+e*a*d)*P,this}scale(t){const e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),r=Math.sin(e),s=1-n,o=t.x,a=t.y,c=t.z,l=s*o,u=s*a;return this.set(l*o+n,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+n,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,o){return this.set(1,n,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){const r=this.elements,s=e._x,o=e._y,a=e._z,c=e._w,l=s+s,u=o+o,h=a+a,d=s*l,f=s*u,g=s*h,v=o*u,m=o*h,p=a*h,M=c*l,_=c*u,x=c*h,R=n.x,A=n.y,P=n.z;return r[0]=(1-(v+p))*R,r[1]=(f+x)*R,r[2]=(g-_)*R,r[3]=0,r[4]=(f-x)*A,r[5]=(1-(d+p))*A,r[6]=(m+M)*A,r[7]=0,r[8]=(g+_)*P,r[9]=(m-M)*P,r[10]=(1-(d+v))*P,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){const r=this.elements;let s=mr.set(r[0],r[1],r[2]).length();const o=mr.set(r[4],r[5],r[6]).length(),a=mr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],An.copy(this);const l=1/s,u=1/o,h=1/a;return An.elements[0]*=l,An.elements[1]*=l,An.elements[2]*=l,An.elements[4]*=u,An.elements[5]*=u,An.elements[6]*=u,An.elements[8]*=h,An.elements[9]*=h,An.elements[10]*=h,e.setFromRotationMatrix(An),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,r,s,o,a=Nn,c=!1){const l=this.elements,u=2*s/(e-t),h=2*s/(n-r),d=(e+t)/(e-t),f=(n+r)/(n-r);let g,v;if(c)g=s/(o-s),v=o*s/(o-s);else if(a===Nn)g=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===js)g=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,r,s,o,a=Nn,c=!1){const l=this.elements,u=2/(e-t),h=2/(n-r),d=-(e+t)/(e-t),f=-(n+r)/(n-r);let g,v;if(c)g=1/(o-s),v=o/(o-s);else if(a===Nn)g=-2/(o-s),v=-(o+s)/(o-s);else if(a===js)g=-1/(o-s),v=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const mr=new I,An=new te,Zd=new I(0,0,0),jd=new I(1,1,1),gi=new I,ro=new I,hn=new I,kl=new te,Gl=new Ni;class rn{constructor(t=0,e=0,n=0,r=rn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const r=t.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],h=r[2],d=r[6],f=r[10];switch(e){case"XYZ":this._y=Math.asin(Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Kt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Kt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return kl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(kl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Gl.setFromEuler(this),this.setFromQuaternion(Gl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}rn.DEFAULT_ORDER="XYZ";class Wl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Jd=0;const Xl=new I,gr=new Ni,jn=new te,so=new I,rs=new I,Kd=new I,Qd=new Ni,ql=new I(1,0,0),Yl=new I(0,1,0),$l=new I(0,0,1),Zl={type:"added"},tp={type:"removed"},vr={type:"childadded",child:null},lc={type:"childremoved",child:null};class Le extends cr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=Ui(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Le.DEFAULT_UP.clone();const t=new I,e=new rn,n=new Ni,r=new I(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new te},normalMatrix:{value:new Zt}}),this.matrix=new te,this.matrixWorld=new te,this.matrixAutoUpdate=Le.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return gr.setFromAxisAngle(t,e),this.quaternion.multiply(gr),this}rotateOnWorldAxis(t,e){return gr.setFromAxisAngle(t,e),this.quaternion.premultiply(gr),this}rotateX(t){return this.rotateOnAxis(ql,t)}rotateY(t){return this.rotateOnAxis(Yl,t)}rotateZ(t){return this.rotateOnAxis($l,t)}translateOnAxis(t,e){return Xl.copy(t).applyQuaternion(this.quaternion),this.position.add(Xl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ql,t)}translateY(t){return this.translateOnAxis(Yl,t)}translateZ(t){return this.translateOnAxis($l,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(jn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?so.copy(t):so.set(t,e,n);const r=this.parent;this.updateWorldMatrix(!0,!1),rs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?jn.lookAt(rs,so,this.up):jn.lookAt(so,rs,this.up),this.quaternion.setFromRotationMatrix(jn),r&&(jn.extractRotation(r.matrixWorld),gr.setFromRotationMatrix(jn),this.quaternion.premultiply(gr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Zl),vr.child=t,this.dispatchEvent(vr),vr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(tp),lc.child=t,this.dispatchEvent(lc),lc.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),jn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),jn.multiply(t.parent.matrixWorld)),t.applyMatrix4(jn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Zl),vr.child=t,this.dispatchEvent(vr),vr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rs,t,Kd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rs,Qd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];s(t.shapes,h)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];r.animations.push(s(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),h=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const r=t.children[n];this.add(r.clone())}return this}}Le.DEFAULT_UP=new I(0,1,0),Le.DEFAULT_MATRIX_AUTO_UPDATE=!0,Le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Rn=new I,Jn=new I,uc=new I,Kn=new I,_r=new I,xr=new I,jl=new I,hc=new I,fc=new I,dc=new I,pc=new he,mc=new he,gc=new he;class Cn{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),Rn.subVectors(t,e),r.cross(Rn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){Rn.subVectors(r,e),Jn.subVectors(n,e),uc.subVectors(t,e);const o=Rn.dot(Rn),a=Rn.dot(Jn),c=Rn.dot(uc),l=Jn.dot(Jn),u=Jn.dot(uc),h=o*l-a*a;if(h===0)return s.set(0,0,0),null;const d=1/h,f=(l*c-a*u)*d,g=(o*u-a*c)*d;return s.set(1-f-g,g,f)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,Kn)===null?!1:Kn.x>=0&&Kn.y>=0&&Kn.x+Kn.y<=1}static getInterpolation(t,e,n,r,s,o,a,c){return this.getBarycoord(t,e,n,r,Kn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Kn.x),c.addScaledVector(o,Kn.y),c.addScaledVector(a,Kn.z),c)}static getInterpolatedAttribute(t,e,n,r,s,o){return pc.setScalar(0),mc.setScalar(0),gc.setScalar(0),pc.fromBufferAttribute(t,e),mc.fromBufferAttribute(t,n),gc.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(pc,s.x),o.addScaledVector(mc,s.y),o.addScaledVector(gc,s.z),o}static isFrontFacing(t,e,n,r){return Rn.subVectors(n,e),Jn.subVectors(t,e),Rn.cross(Jn).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Rn.subVectors(this.c,this.b),Jn.subVectors(this.a,this.b),Rn.cross(Jn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Cn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Cn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return Cn.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return Cn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Cn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,r=this.b,s=this.c;let o,a;_r.subVectors(r,n),xr.subVectors(s,n),hc.subVectors(t,n);const c=_r.dot(hc),l=xr.dot(hc);if(c<=0&&l<=0)return e.copy(n);fc.subVectors(t,r);const u=_r.dot(fc),h=xr.dot(fc);if(u>=0&&h<=u)return e.copy(r);const d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(_r,o);dc.subVectors(t,s);const f=_r.dot(dc),g=xr.dot(dc);if(g>=0&&f<=g)return e.copy(s);const v=f*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(xr,a);const m=u*g-f*h;if(m<=0&&h-u>=0&&f-g>=0)return jl.subVectors(s,r),a=(h-u)/(h-u+(f-g)),e.copy(r).addScaledVector(jl,a);const p=1/(m+v+d);return o=v*p,a=d*p,e.copy(n).addScaledVector(_r,o).addScaledVector(xr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Jl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vi={h:0,s:0,l:0},oo={h:0,s:0,l:0};function vc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Vt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=un){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,ee.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=ee.workingColorSpace){if(t=Ka(t,1),e=Kt(e,0,1),n=Kt(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=vc(o,s,t+1/3),this.g=vc(o,s,t),this.b=vc(o,s,t-1/3)}return ee.colorSpaceToWorking(this,r),this}setStyle(t,e=un){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=un){const n=Jl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Yn(t.r),this.g=Yn(t.g),this.b=Yn(t.b),this}copyLinearToSRGB(t){return this.r=ur(t.r),this.g=ur(t.g),this.b=ur(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=un){return ee.workingToColorSpace(Xe.copy(this),t),Math.round(Kt(Xe.r*255,0,255))*65536+Math.round(Kt(Xe.g*255,0,255))*256+Math.round(Kt(Xe.b*255,0,255))}getHexString(t=un){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.workingToColorSpace(Xe.copy(this),e);const n=Xe.r,r=Xe.g,s=Xe.b,o=Math.max(n,r,s),a=Math.min(n,r,s);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-n)/h+2;break;case s:c=(n-r)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=ee.workingColorSpace){return ee.workingToColorSpace(Xe.copy(this),e),t.r=Xe.r,t.g=Xe.g,t.b=Xe.b,t}getStyle(t=un){ee.workingToColorSpace(Xe.copy(this),t);const e=Xe.r,n=Xe.g,r=Xe.b;return t!==un?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(vi),this.setHSL(vi.h+t,vi.s+e,vi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(vi),t.getHSL(oo);const n=ts(vi.h,oo.h,e),r=ts(vi.s,oo.s,e),s=ts(vi.l,oo.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Xe=new Vt;Vt.NAMES=Jl;let ep=0;class Qn extends cr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=Ui(),this.name="",this.type="Material",this.blending=er,this.side=ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sa,this.blendDst=oa,this.blendEquation=Li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ar,this.stencilZFail=ar,this.stencilZPass=ar,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==er&&(n.blending=this.blending),this.side!==ci&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==sa&&(n.blendSrc=this.blendSrc),this.blendDst!==oa&&(n.blendDst=this.blendDst),this.blendEquation!==Li&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==nr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Cl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ar&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ar&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ar&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const o=[];for(const a in s){const c=s[a];delete c.metadata,o.push(c)}return o}if(e){const s=r(t.textures),o=r(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class ss extends Qn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=Hs,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ce=new I,ao=new ut;let np=0;class Te{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:np++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ll,this.updateRanges=[],this.gpuType=Un,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ao.fromBufferAttribute(this,e),ao.applyMatrix3(t),this.setXY(e,ao.x,ao.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix3(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=lr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=je(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=lr(e,this.array)),e}setX(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=lr(e,this.array)),e}setY(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=lr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=lr(e,this.array)),e}setW(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),n=je(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),n=je(n,this.array),r=je(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),n=je(n,this.array),r=je(r,this.array),s=je(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ll&&(t.usage=this.usage),t}}class ip extends Te{constructor(t,e,n){super(new Int8Array(t),e,n)}}class rp extends Te{constructor(t,e,n){super(new Uint8Array(t),e,n)}}class Kl extends Te{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Ql extends Te{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Ot extends Te{constructor(t,e,n){super(new Float32Array(t),e,n)}}let sp=0;const Mn=new te,_c=new Le,Mr=new I,fn=new Fi,os=new Fi,Fe=new I;class ie extends cr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=Ui(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Fl(t)?Ql:Kl)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Zt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Mn.makeRotationFromQuaternion(t),this.applyMatrix4(Mn),this}rotateX(t){return Mn.makeRotationX(t),this.applyMatrix4(Mn),this}rotateY(t){return Mn.makeRotationY(t),this.applyMatrix4(Mn),this}rotateZ(t){return Mn.makeRotationZ(t),this.applyMatrix4(Mn),this}translate(t,e,n){return Mn.makeTranslation(t,e,n),this.applyMatrix4(Mn),this}scale(t,e,n){return Mn.makeScale(t,e,n),this.applyMatrix4(Mn),this}lookAt(t){return _c.lookAt(t),_c.updateMatrix(),this.applyMatrix4(_c.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mr).negate(),this.translate(Mr.x,Mr.y,Mr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let r=0,s=t.length;r<s;r++){const o=t[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ot(n,3))}else{const n=Math.min(t.length,e.count);for(let r=0;r<n;r++){const s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){const s=e[n];fn.setFromBufferAttribute(s),this.morphTargetsRelative?(Fe.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(Fe),Fe.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(Fe)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const n=this.boundingSphere.center;if(fn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];os.setFromBufferAttribute(a),this.morphTargetsRelative?(Fe.addVectors(fn.min,os.min),fn.expandByPoint(Fe),Fe.addVectors(fn.max,os.max),fn.expandByPoint(Fe)):(fn.expandByPoint(os.min),fn.expandByPoint(os.max))}fn.getCenter(n);let r=0;for(let s=0,o=t.count;s<o;s++)Fe.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(Fe));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Fe.fromBufferAttribute(a,l),c&&(Mr.fromBufferAttribute(t,l),Fe.add(Mr)),r=Math.max(r,n.distanceToSquared(Fe))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Te(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let b=0;b<n.count;b++)a[b]=new I,c[b]=new I;const l=new I,u=new I,h=new I,d=new ut,f=new ut,g=new ut,v=new I,m=new I;function p(b,S,y){l.fromBufferAttribute(n,b),u.fromBufferAttribute(n,S),h.fromBufferAttribute(n,y),d.fromBufferAttribute(s,b),f.fromBufferAttribute(s,S),g.fromBufferAttribute(s,y),u.sub(l),h.sub(l),f.sub(d),g.sub(d);const T=1/(f.x*g.y-g.x*f.y);isFinite(T)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(T),m.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(T),a[b].add(v),a[S].add(v),a[y].add(v),c[b].add(m),c[S].add(m),c[y].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let b=0,S=M.length;b<S;++b){const y=M[b],T=y.start,L=y.count;for(let O=T,U=T+L;O<U;O+=3)p(t.getX(O+0),t.getX(O+1),t.getX(O+2))}const _=new I,x=new I,R=new I,A=new I;function P(b){R.fromBufferAttribute(r,b),A.copy(R);const S=a[b];_.copy(S),_.sub(R.multiplyScalar(R.dot(S))).normalize(),x.crossVectors(A,S);const T=x.dot(c[b])<0?-1:1;o.setXYZW(b,_.x,_.y,_.z,T)}for(let b=0,S=M.length;b<S;++b){const y=M[b],T=y.start,L=y.count;for(let O=T,U=T+L;O<U;O+=3)P(t.getX(O+0)),P(t.getX(O+1)),P(t.getX(O+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Te(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const r=new I,s=new I,o=new I,a=new I,c=new I,l=new I,u=new I,h=new I;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);r.fromBufferAttribute(e,g),s.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)r.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Fe.fromBufferAttribute(t,e),Fe.normalize(),t.setXYZ(e,Fe.x,Fe.y,Fe.z)}toNonIndexed(){function t(a,c){const l=a.array,u=a.itemSize,h=a.normalized,d=new l.constructor(c.length*u);let f=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?f=c[v]*a.data.stride+a.offset:f=c[v]*u;for(let p=0;p<u;p++)d[g++]=l[f++]}return new Te(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ie,n=this.index.array,r=this.attributes;for(const a in r){const c=r[a],l=t(c,n);e.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let u=0,h=l.length;u<h;u++){const d=l[u],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){const f=l[h];u.push(f.toJSON(t.data))}u.length>0&&(r[c]=u,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const r=t.attributes;for(const l in r){const u=r[l];this.setAttribute(l,u.clone(e))}const s=t.morphAttributes;for(const l in s){const u=[],h=s[l];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,u=o.length;l<u;l++){const h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const tu=new te,Vi=new io,co=new zi,eu=new I,lo=new I,uo=new I,ho=new I,xc=new I,fo=new I,nu=new I,po=new I;class me extends Le{constructor(t=new ie,e=new ss){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(r,t);const a=this.morphTargetInfluences;if(s&&a){fo.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const u=a[c],h=s[c];u!==0&&(xc.fromBufferAttribute(h,t),o?fo.addScaledVector(xc,u):fo.addScaledVector(xc.sub(e),u))}e.add(fo)}return e}raycast(t,e){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),co.copy(n.boundingSphere),co.applyMatrix4(s),Vi.copy(t.ray).recast(t.near),!(co.containsPoint(Vi.origin)===!1&&(Vi.intersectSphere(co,eu)===null||Vi.origin.distanceToSquared(eu)>(t.far-t.near)**2))&&(tu.copy(s).invert(),Vi.copy(t.ray).applyMatrix4(tu),!(n.boundingBox!==null&&Vi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Vi)))}_computeIntersections(t,e,n){let r;const s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),_=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let x=M,R=_;x<R;x+=3){const A=a.getX(x),P=a.getX(x+1),b=a.getX(x+2);r=mo(this,p,t,n,l,u,h,A,P,b),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const M=a.getX(m),_=a.getX(m+1),x=a.getX(m+2);r=mo(this,o,t,n,l,u,h,M,_,x),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),_=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let x=M,R=_;x<R;x+=3){const A=x,P=x+1,b=x+2;r=mo(this,p,t,n,l,u,h,A,P,b),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const g=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const M=m,_=m+1,x=m+2;r=mo(this,o,t,n,l,u,h,M,_,x),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}}function op(i,t,e,n,r,s,o,a){let c;if(t.side===Ge?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,t.side===ci,a),c===null)return null;po.copy(a),po.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(po);return l<e.near||l>e.far?null:{distance:l,point:po.clone(),object:i}}function mo(i,t,e,n,r,s,o,a,c,l){i.getVertexPosition(a,lo),i.getVertexPosition(c,uo),i.getVertexPosition(l,ho);const u=op(i,t,e,n,lo,uo,ho,nu);if(u){const h=new I;Cn.getBarycoord(nu,lo,uo,ho,h),r&&(u.uv=Cn.getInterpolatedAttribute(r,a,c,l,h,new ut)),s&&(u.uv1=Cn.getInterpolatedAttribute(s,a,c,l,h,new ut)),o&&(u.normal=Cn.getInterpolatedAttribute(o,a,c,l,h,new I),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new I,materialIndex:0};Cn.getNormal(lo,uo,ho,d.normal),u.face=d,u.barycoord=h}return u}class yn extends ie{constructor(t=1,e=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const c=[],l=[],u=[],h=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,s,0),g("z","y","x",1,-1,n,e,-t,o,s,1),g("x","z","y",1,1,t,n,e,r,o,2),g("x","z","y",1,-1,t,n,-e,r,o,3),g("x","y","z",1,-1,t,e,n,r,s,4),g("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new Ot(l,3)),this.setAttribute("normal",new Ot(u,3)),this.setAttribute("uv",new Ot(h,2));function g(v,m,p,M,_,x,R,A,P,b,S){const y=x/P,T=R/b,L=x/2,O=R/2,U=A/2,F=P+1,B=b+1;let tt=0,G=0;const ct=new I;for(let ht=0;ht<B;ht++){const vt=ht*T-O;for(let wt=0;wt<F;wt++){const Wt=wt*y-L;ct[v]=Wt*M,ct[m]=vt*_,ct[p]=U,l.push(ct.x,ct.y,ct.z),ct[v]=0,ct[m]=0,ct[p]=A>0?1:-1,u.push(ct.x,ct.y,ct.z),h.push(wt/P),h.push(1-ht/b),tt+=1}}for(let ht=0;ht<b;ht++)for(let vt=0;vt<P;vt++){const wt=d+vt+F*ht,Wt=d+vt+F*(ht+1),Yt=d+(vt+1)+F*(ht+1),qt=d+(vt+1)+F*ht;c.push(wt,Wt,qt),c.push(Wt,Yt,qt),G+=6}a.addGroup(f,G,S),f+=G,d+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function yr(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function Ke(i){const t={};for(let e=0;e<i.length;e++){const n=yr(i[e]);for(const r in n)t[r]=n[r]}return t}function ap(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function iu(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}const cp={clone:yr,merge:Ke};var lp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,up=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ve extends Qn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lp,this.fragmentShader=up,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=yr(t.uniforms),this.uniformsGroups=ap(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class ru extends Le{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new te,this.projectionMatrix=new te,this.projectionMatrixInverse=new te,this.coordinateSystem=Nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const _i=new I,su=new ut,ou=new ut;class sn extends ru{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Qr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Kr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Qr*2*Math.atan(Math.tan(Kr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){_i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(_i.x,_i.y).multiplyScalar(-t/_i.z),_i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_i.x,_i.y).multiplyScalar(-t/_i.z)}getViewSize(t,e){return this.getViewBounds(t,su,ou),e.subVectors(ou,su)}setViewOffset(t,e,n,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Kr*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,e-=o.offsetY*n/l,r*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Sr=-90,Er=1;class hp extends Le{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new sn(Sr,Er,t,e);r.layers=this.layers,this.add(r);const s=new sn(Sr,Er,t,e);s.layers=this.layers,this.add(s);const o=new sn(Sr,Er,t,e);o.layers=this.layers,this.add(o);const a=new sn(Sr,Er,t,e);a.layers=this.layers,this.add(a);const c=new sn(Sr,Er,t,e);c.layers=this.layers,this.add(c);const l=new sn(Sr,Er,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,r,s,o,a,c]=e;for(const l of e)this.remove(l);if(t===Nn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===js)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,c,l,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,r),t.render(e,s),t.setRenderTarget(n,1,r),t.render(e,o),t.setRenderTarget(n,2,r),t.render(e,a),t.setRenderTarget(n,3,r),t.render(e,c),t.setRenderTarget(n,4,r),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,r),t.render(e,u),t.setRenderTarget(h,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class au extends Je{constructor(t=[],e=ir,n,r,s,o,a,c,l,u){super(t,e,n,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class fp extends fi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new au(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new yn(5,5,5),s=new Ve({name:"CubemapFromEquirect",uniforms:yr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ge,blending:li});s.uniforms.tEquirect.value=e;const o=new me(r,s),a=e.minFilter;return e.minFilter===qn&&(e.minFilter=Ze),new hp(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,r);t.setRenderTarget(s)}}class On extends Le{constructor(){super(),this.isGroup=!0,this.type="Group"}}const dp={type:"move"};class Mc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new On,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new On,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new On,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(dp)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new On;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class go{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Vt(t),this.density=e}clone(){return new go(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class cu extends Le{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rn,this.environmentIntensity=1,this.environmentRotation=new rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class as extends Je{constructor(t=null,e=1,n=1,r,s,o,a,c,l=ln,u=ln,h,d){super(null,o,a,c,l,u,r,s,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class lu extends Te{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const br=new te,uu=new te,vo=[],hu=new Fi,pp=new te,cs=new me,ls=new zi;class yc extends me{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new lu(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,pp)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Fi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,br),hu.copy(t.boundingBox).applyMatrix4(br),this.boundingBox.union(hu)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new zi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,br),ls.copy(t.boundingSphere).applyMatrix4(br),this.boundingSphere.union(ls)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(t,e){const n=this.matrixWorld,r=this.count;if(cs.geometry=this.geometry,cs.material=this.material,cs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ls.copy(this.boundingSphere),ls.applyMatrix4(n),t.ray.intersectsSphere(ls)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,br),uu.multiplyMatrices(n,br),cs.matrixWorld=uu,cs.raycast(t,vo);for(let o=0,a=vo.length;o<a;o++){const c=vo[o];c.instanceId=s,c.object=this,e.push(c)}vo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new lu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new as(new Float32Array(r*this.count),r,this.count,Jr,Un));const s=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=r*t;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Sc=new I,mp=new I,gp=new Zt;class Hi{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const r=Sc.subVectors(n,e).cross(mp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Sc),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||gp.getNormalMatrix(t),r=this.coplanarPoint(Sc).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ki=new zi,vp=new ut(.5,.5),_o=new I;class Ec{constructor(t=new Hi,e=new Hi,n=new Hi,r=new Hi,s=new Hi,o=new Hi){this.planes=[t,e,n,r,s,o]}set(t,e,n,r,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Nn,n=!1){const r=this.planes,s=t.elements,o=s[0],a=s[1],c=s[2],l=s[3],u=s[4],h=s[5],d=s[6],f=s[7],g=s[8],v=s[9],m=s[10],p=s[11],M=s[12],_=s[13],x=s[14],R=s[15];if(r[0].setComponents(l-o,f-u,p-g,R-M).normalize(),r[1].setComponents(l+o,f+u,p+g,R+M).normalize(),r[2].setComponents(l+a,f+h,p+v,R+_).normalize(),r[3].setComponents(l-a,f-h,p-v,R-_).normalize(),n)r[4].setComponents(c,d,m,x).normalize(),r[5].setComponents(l-c,f-d,p-m,R-x).normalize();else if(r[4].setComponents(l-c,f-d,p-m,R-x).normalize(),e===Nn)r[5].setComponents(l+c,f+d,p+m,R+x).normalize();else if(e===js)r[5].setComponents(c,d,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ki.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ki.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ki)}intersectsSprite(t){ki.center.set(0,0,0);const e=vp.distanceTo(t.center);return ki.radius=.7071067811865476+e,ki.applyMatrix4(t.matrixWorld),this.intersectsSphere(ki)}intersectsSphere(t){const e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const r=e[n];if(_o.x=r.normal.x>0?t.max.x:t.min.x,_o.y=r.normal.y>0?t.max.y:t.min.y,_o.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(_o)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class fu extends Qn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Vt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const xo=new I,Mo=new I,du=new te,us=new io,yo=new zi,bc=new I,pu=new I;class _p extends Le{constructor(t=new ie,e=new fu){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let r=1,s=e.count;r<s;r++)xo.fromBufferAttribute(e,r-1),Mo.fromBufferAttribute(e,r),n[r]=n[r-1],n[r]+=xo.distanceTo(Mo);t.setAttribute("lineDistance",new Ot(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,r=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),yo.copy(n.boundingSphere),yo.applyMatrix4(r),yo.radius+=s,t.ray.intersectsSphere(yo)===!1)return;du.copy(r).invert(),us.copy(t.ray).applyMatrix4(du);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){const f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let v=f,m=g-1;v<m;v+=l){const p=u.getX(v),M=u.getX(v+1),_=So(this,t,us,c,p,M,v);_&&e.push(_)}if(this.isLineLoop){const v=u.getX(g-1),m=u.getX(f),p=So(this,t,us,c,v,m,g-1);p&&e.push(p)}}else{const f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let v=f,m=g-1;v<m;v+=l){const p=So(this,t,us,c,v,v+1,v);p&&e.push(p)}if(this.isLineLoop){const v=So(this,t,us,c,g-1,f,g-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function So(i,t,e,n,r,s,o){const a=i.geometry.attributes.position;if(xo.fromBufferAttribute(a,r),Mo.fromBufferAttribute(a,s),e.distanceSqToSegment(xo,Mo,bc,pu)>n)return;bc.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(bc);if(!(l<t.near||l>t.far))return{distance:l,point:pu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const mu=new I,gu=new I;class xp extends _p{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let r=0,s=e.count;r<s;r+=2)mu.fromBufferAttribute(e,r),gu.fromBufferAttribute(e,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+mu.distanceTo(gu);t.setAttribute("lineDistance",new Ot(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Mp extends Qn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const vu=new te,wc=new io,Eo=new zi,bo=new I;class yp extends Le{constructor(t=new ie,e=new Mp){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Eo.copy(n.boundingSphere),Eo.applyMatrix4(r),Eo.radius+=s,t.ray.intersectsSphere(Eo)===!1)return;vu.copy(r).invert(),wc.copy(t.ray).applyMatrix4(vu);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){const d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=d,v=f;g<v;g++){const m=l.getX(g);bo.fromBufferAttribute(h,m),_u(bo,m,c,r,t,e,this)}}else{const d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let g=d,v=f;g<v;g++)bo.fromBufferAttribute(h,g),_u(bo,g,c,r,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function _u(i,t,e,n,r,s,o){const a=wc.distanceSqToPoint(i);if(a<e){const c=new I;wc.closestPointToPoint(i,c),c.applyMatrix4(n);const l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class xu extends Je{constructor(t,e,n=Ii,r,s,o,a=ln,c=ln,l,u=Zr,h=1){if(u!==Zr&&u!==jr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:h};super(d,r,s,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ec(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Mu extends Je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class hs extends ie{constructor(t=1,e=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:r},e=Math.max(3,e);const s=[],o=[],a=[],c=[],l=new I,u=new ut;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){const f=n+h/e*r;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[d]/t+1)/2,u.y=(o[d+1]/t+1)/2,c.push(u.x,u.y)}for(let h=1;h<=e;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new Ot(o,3)),this.setAttribute("normal",new Ot(a,3)),this.setAttribute("uv",new Ot(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hs(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class ti extends ie{constructor(t=1,e=1,n=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};const l=this;r=Math.floor(r),s=Math.floor(s);const u=[],h=[],d=[],f=[];let g=0;const v=[],m=n/2;let p=0;M(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new Ot(h,3)),this.setAttribute("normal",new Ot(d,3)),this.setAttribute("uv",new Ot(f,2));function M(){const x=new I,R=new I;let A=0;const P=(e-t)/n;for(let b=0;b<=s;b++){const S=[],y=b/s,T=y*(e-t)+t;for(let L=0;L<=r;L++){const O=L/r,U=O*c+a,F=Math.sin(U),B=Math.cos(U);R.x=T*F,R.y=-y*n+m,R.z=T*B,h.push(R.x,R.y,R.z),x.set(F,P,B).normalize(),d.push(x.x,x.y,x.z),f.push(O,1-y),S.push(g++)}v.push(S)}for(let b=0;b<r;b++)for(let S=0;S<s;S++){const y=v[S][b],T=v[S+1][b],L=v[S+1][b+1],O=v[S][b+1];(t>0||S!==0)&&(u.push(y,T,O),A+=3),(e>0||S!==s-1)&&(u.push(T,L,O),A+=3)}l.addGroup(p,A,0),p+=A}function _(x){const R=g,A=new ut,P=new I;let b=0;const S=x===!0?t:e,y=x===!0?1:-1;for(let L=1;L<=r;L++)h.push(0,m*y,0),d.push(0,y,0),f.push(.5,.5),g++;const T=g;for(let L=0;L<=r;L++){const U=L/r*c+a,F=Math.cos(U),B=Math.sin(U);P.x=S*B,P.y=m*y,P.z=S*F,h.push(P.x,P.y,P.z),d.push(0,y,0),A.x=F*.5+.5,A.y=B*.5*y+.5,f.push(A.x,A.y),g++}for(let L=0;L<r;L++){const O=R+L,U=T+L;x===!0?u.push(U,U+1,O):u.push(U+1,U,O),b+=3}l.addGroup(p,b,x===!0?1:2),p+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ti(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class wo extends ie{constructor(t=[],e=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:r};const s=[],o=[];a(r),l(n),u(),this.setAttribute("position",new Ot(s,3)),this.setAttribute("normal",new Ot(s.slice(),3)),this.setAttribute("uv",new Ot(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const _=new I,x=new I,R=new I;for(let A=0;A<e.length;A+=3)f(e[A+0],_),f(e[A+1],x),f(e[A+2],R),c(_,x,R,M)}function c(M,_,x,R){const A=R+1,P=[];for(let b=0;b<=A;b++){P[b]=[];const S=M.clone().lerp(x,b/A),y=_.clone().lerp(x,b/A),T=A-b;for(let L=0;L<=T;L++)L===0&&b===A?P[b][L]=S:P[b][L]=S.clone().lerp(y,L/T)}for(let b=0;b<A;b++)for(let S=0;S<2*(A-b)-1;S++){const y=Math.floor(S/2);S%2===0?(d(P[b][y+1]),d(P[b+1][y]),d(P[b][y])):(d(P[b][y+1]),d(P[b+1][y+1]),d(P[b+1][y]))}}function l(M){const _=new I;for(let x=0;x<s.length;x+=3)_.x=s[x+0],_.y=s[x+1],_.z=s[x+2],_.normalize().multiplyScalar(M),s[x+0]=_.x,s[x+1]=_.y,s[x+2]=_.z}function u(){const M=new I;for(let _=0;_<s.length;_+=3){M.x=s[_+0],M.y=s[_+1],M.z=s[_+2];const x=m(M)/2/Math.PI+.5,R=p(M)/Math.PI+.5;o.push(x,1-R)}g(),h()}function h(){for(let M=0;M<o.length;M+=6){const _=o[M+0],x=o[M+2],R=o[M+4],A=Math.max(_,x,R),P=Math.min(_,x,R);A>.9&&P<.1&&(_<.2&&(o[M+0]+=1),x<.2&&(o[M+2]+=1),R<.2&&(o[M+4]+=1))}}function d(M){s.push(M.x,M.y,M.z)}function f(M,_){const x=M*3;_.x=t[x+0],_.y=t[x+1],_.z=t[x+2]}function g(){const M=new I,_=new I,x=new I,R=new I,A=new ut,P=new ut,b=new ut;for(let S=0,y=0;S<s.length;S+=9,y+=6){M.set(s[S+0],s[S+1],s[S+2]),_.set(s[S+3],s[S+4],s[S+5]),x.set(s[S+6],s[S+7],s[S+8]),A.set(o[y+0],o[y+1]),P.set(o[y+2],o[y+3]),b.set(o[y+4],o[y+5]),R.copy(M).add(_).add(x).divideScalar(3);const T=m(R);v(A,y+0,M,T),v(P,y+2,_,T),v(b,y+4,x,T)}}function v(M,_,x,R){R<0&&M.x===1&&(o[_]=M.x-1),x.x===0&&x.z===0&&(o[_]=R/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wo(t.vertices,t.indices,t.radius,t.details)}}class Tc extends wo{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,r=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Tc(t.radius,t.detail)}}class Bn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,r=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(r),e.push(s),r=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let r=0;const s=n.length;let o;e?o=e:o=t*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=n[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===o)return r/(s-1);const u=n[r],d=n[r+1]-u,f=(o-u)/d;return(r+f)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),c=e||(o.isVector2?new ut:new I);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new I,r=[],s=[],o=[],a=new I,c=new te;for(let f=0;f<=t;f++){const g=f/t;r[f]=this.getTangentAt(g,new I)}s[0]=new I,o[0]=new I;let l=Number.MAX_VALUE;const u=Math.abs(r[0].x),h=Math.abs(r[0].y),d=Math.abs(r[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(r[f-1],r[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Kt(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(r[f],s[f])}if(e===!0){let f=Math.acos(Kt(s[0].dot(s[t]),-1,1));f/=t,r[0].dot(a.crossVectors(s[0],s[t]))>0&&(f=-f);for(let g=1;g<=t;g++)s[g].applyMatrix4(c.makeRotationAxis(r[g],f*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Ac extends Bn{constructor(t=0,e=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new ut){const n=e,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+t*s;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*u-f*h+this.aX,l=d*h+f*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Sp extends Ac{constructor(t,e,n,r,s,o){super(t,e,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Rc(){let i=0,t=0,e=0,n=0;function r(s,o,a,c){i=s,t=a,e=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,u,h){let d=(o-s)/l-(a-s)/(l+u)+(a-o)/u,f=(a-o)/u-(c-o)/(u+h)+(c-a)/h;d*=u,f*=u,r(o,a,d,f)},calc:function(s){const o=s*s,a=o*s;return i+t*s+e*o+n*a}}}const To=new I,Cc=new Rc,Pc=new Rc,Lc=new Rc;class yu extends Bn{constructor(t=[],e=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=r}getPoint(t,e=new I){const n=e,r=this.points,s=r.length,o=(s-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,u;this.closed||a>0?l=r[(a-1)%s]:(To.subVectors(r[0],r[1]).add(r[0]),l=To);const h=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(To.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=To),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(h),f),v=Math.pow(h.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Cc.initNonuniformCatmullRom(l.x,h.x,d.x,u.x,g,v,m),Pc.initNonuniformCatmullRom(l.y,h.y,d.y,u.y,g,v,m),Lc.initNonuniformCatmullRom(l.z,h.z,d.z,u.z,g,v,m)}else this.curveType==="catmullrom"&&(Cc.initCatmullRom(l.x,h.x,d.x,u.x,this.tension),Pc.initCatmullRom(l.y,h.y,d.y,u.y,this.tension),Lc.initCatmullRom(l.z,h.z,d.z,u.z,this.tension));return n.set(Cc.calc(c),Pc.calc(c),Lc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(new I().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Su(i,t,e,n,r){const s=(n-t)*.5,o=(r-e)*.5,a=i*i,c=i*a;return(2*e-2*n+s+o)*c+(-3*e+3*n-2*s-o)*a+s*i+e}function Ep(i,t){const e=1-i;return e*e*t}function bp(i,t){return 2*(1-i)*i*t}function wp(i,t){return i*i*t}function fs(i,t,e,n){return Ep(i,t)+bp(i,e)+wp(i,n)}function Tp(i,t){const e=1-i;return e*e*e*t}function Ap(i,t){const e=1-i;return 3*e*e*i*t}function Rp(i,t){return 3*(1-i)*i*i*t}function Cp(i,t){return i*i*i*t}function ds(i,t,e,n,r){return Tp(i,t)+Ap(i,e)+Rp(i,n)+Cp(i,r)}class Eu extends Bn{constructor(t=new ut,e=new ut,n=new ut,r=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new ut){const n=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(ds(t,r.x,s.x,o.x,a.x),ds(t,r.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Pp extends Bn{constructor(t=new I,e=new I,n=new I,r=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new I){const n=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(ds(t,r.x,s.x,o.x,a.x),ds(t,r.y,s.y,o.y,a.y),ds(t,r.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class bu extends Bn{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Lp extends Bn{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class wu extends Bn{constructor(t=new ut,e=new ut,n=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ut){const n=e,r=this.v0,s=this.v1,o=this.v2;return n.set(fs(t,r.x,s.x,o.x),fs(t,r.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Tu extends Bn{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){const n=e,r=this.v0,s=this.v1,o=this.v2;return n.set(fs(t,r.x,s.x,o.x),fs(t,r.y,s.y,o.y),fs(t,r.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Au extends Bn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){const n=e,r=this.points,s=(r.length-1)*t,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],u=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return n.set(Su(a,c.x,l.x,u.x,h.x),Su(a,c.y,l.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(new ut().fromArray(r))}return this}}var Ao=Object.freeze({__proto__:null,ArcCurve:Sp,CatmullRomCurve3:yu,CubicBezierCurve:Eu,CubicBezierCurve3:Pp,EllipseCurve:Ac,LineCurve:bu,LineCurve3:Lp,QuadraticBezierCurve:wu,QuadraticBezierCurve3:Tu,SplineCurve:Au});class Dp extends Bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ao[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=n){const o=r[s]-n,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,r=this.curves.length;n<r;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const r=t.curves[e];this.curves.push(new Ao[r.type]().fromJSON(r))}return this}}class Ru extends Dp{constructor(t){super(),this.type="Path",this.currentPoint=new ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new bu(this.currentPoint.clone(),new ut(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,r){const s=new wu(this.currentPoint.clone(),new ut(t,e),new ut(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(t,e,n,r,s,o){const a=new Eu(this.currentPoint.clone(),new ut(t,e),new ut(n,r),new ut(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Au(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,r,s,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,r,s,o),this}absarc(t,e,n,r,s,o){return this.absellipse(t,e,n,n,r,s,o),this}ellipse(t,e,n,r,s,o,a,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,n,r,s,o,a,c),this}absellipse(t,e,n,r,s,o,a,c){const l=new Ac(t,e,n,r,s,o,a,c);if(this.curves.length>0){const h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class wr extends Ru{constructor(t){super(t),this.uuid=Ui(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,r=this.holes.length;n<r;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const r=t.holes[e];this.holes.push(new Ru().fromJSON(r))}return this}}function Ip(i,t,e=2){const n=t&&t.length,r=n?t[0]*e:i.length;let s=Cu(i,0,r,e,!0);const o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(n&&(s=Bp(i,t,s,e)),i.length>80*e){a=1/0,c=1/0;let u=-1/0,h=-1/0;for(let d=e;d<r;d+=e){const f=i[d],g=i[d+1];f<a&&(a=f),g<c&&(c=g),f>u&&(u=f),g>h&&(h=g)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return ps(s,o,e,a,c,l,0),o}function Cu(i,t,e,n,r){let s;if(r===Zp(i,t,e,n)>0)for(let o=t;o<e;o+=n)s=Iu(o/n|0,i[o],i[o+1],s);else for(let o=e-n;o>=t;o-=n)s=Iu(o/n|0,i[o],i[o+1],s);return s&&Tr(s,s.next)&&(vs(s),s=s.next),s}function Gi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Tr(e,e.next)||Se(e.prev,e,e.next)===0)){if(vs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ps(i,t,e,n,r,s,o){if(!i)return;!o&&s&&Gp(i,n,r,s);let a=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(s?Np(i,n,r,s):Up(i)){t.push(c.i,i.i,l.i),vs(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Fp(Gi(i),t),ps(i,t,e,n,r,s,2)):o===2&&Op(i,t,e,n,r,s):ps(Gi(i),t,e,n,r,s,1);break}}}function Up(i){const t=i.prev,e=i,n=i.next;if(Se(t,e,n)>=0)return!1;const r=t.x,s=e.x,o=n.x,a=t.y,c=e.y,l=n.y,u=Math.min(r,s,o),h=Math.min(a,c,l),d=Math.max(r,s,o),f=Math.max(a,c,l);let g=n.next;for(;g!==t;){if(g.x>=u&&g.x<=d&&g.y>=h&&g.y<=f&&ms(r,a,s,c,o,l,g.x,g.y)&&Se(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Np(i,t,e,n){const r=i.prev,s=i,o=i.next;if(Se(r,s,o)>=0)return!1;const a=r.x,c=s.x,l=o.x,u=r.y,h=s.y,d=o.y,f=Math.min(a,c,l),g=Math.min(u,h,d),v=Math.max(a,c,l),m=Math.max(u,h,d),p=Dc(f,g,t,e,n),M=Dc(v,m,t,e,n);let _=i.prevZ,x=i.nextZ;for(;_&&_.z>=p&&x&&x.z<=M;){if(_.x>=f&&_.x<=v&&_.y>=g&&_.y<=m&&_!==r&&_!==o&&ms(a,u,c,h,l,d,_.x,_.y)&&Se(_.prev,_,_.next)>=0||(_=_.prevZ,x.x>=f&&x.x<=v&&x.y>=g&&x.y<=m&&x!==r&&x!==o&&ms(a,u,c,h,l,d,x.x,x.y)&&Se(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;_&&_.z>=p;){if(_.x>=f&&_.x<=v&&_.y>=g&&_.y<=m&&_!==r&&_!==o&&ms(a,u,c,h,l,d,_.x,_.y)&&Se(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;x&&x.z<=M;){if(x.x>=f&&x.x<=v&&x.y>=g&&x.y<=m&&x!==r&&x!==o&&ms(a,u,c,h,l,d,x.x,x.y)&&Se(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Fp(i,t){let e=i;do{const n=e.prev,r=e.next.next;!Tr(n,r)&&Lu(n,e,e.next,r)&&gs(n,r)&&gs(r,n)&&(t.push(n.i,e.i,r.i),vs(e),vs(e.next),e=i=r),e=e.next}while(e!==i);return Gi(e)}function Op(i,t,e,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&qp(o,a)){let c=Du(o,a);o=Gi(o,o.next),c=Gi(c,c.next),ps(o,t,e,n,r,s,0),ps(c,t,e,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function Bp(i,t,e,n){const r=[];for(let s=0,o=t.length;s<o;s++){const a=t[s]*n,c=s<o-1?t[s+1]*n:i.length,l=Cu(i,a,c,n,!1);l===l.next&&(l.steiner=!0),r.push(Xp(l))}r.sort(zp);for(let s=0;s<r.length;s++)e=Vp(r[s],e);return e}function zp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=n-r}return e}function Vp(i,t){const e=Hp(i,t);if(!e)return t;const n=Du(e,i);return Gi(n,n.next),Gi(e,e.next)}function Hp(i,t){let e=t;const n=i.x,r=i.y;let s=-1/0,o;if(Tr(i,e))return e;do{if(Tr(i,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const h=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>s&&(s=h,o=e.x<e.next.x?e:e.next,h===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,c=o.x,l=o.y;let u=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Pu(r<l?n:s,r,c,l,r<l?s:n,r,e.x,e.y)){const h=Math.abs(r-e.y)/(n-e.x);gs(e,i)&&(h<u||h===u&&(e.x>o.x||e.x===o.x&&kp(o,e)))&&(o=e,u=h)}e=e.next}while(e!==a);return o}function kp(i,t){return Se(i.prev,i,t.prev)<0&&Se(t.next,i,i.next)<0}function Gp(i,t,e,n){let r=i;do r.z===0&&(r.z=Dc(r.x,r.y,t,e,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Wp(r)}function Wp(i){let t,e=1;do{let n=i,r;i=null;let s=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,e*=2}while(t>1);return i}function Dc(i,t,e,n,r){return i=(i-e)*r|0,t=(t-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Xp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Pu(i,t,e,n,r,s,o,a){return(r-o)*(t-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(r-o)*(n-a)}function ms(i,t,e,n,r,s,o,a){return!(i===o&&t===a)&&Pu(i,t,e,n,r,s,o,a)}function qp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Yp(i,t)&&(gs(i,t)&&gs(t,i)&&$p(i,t)&&(Se(i.prev,i,t.prev)||Se(i,t.prev,t))||Tr(i,t)&&Se(i.prev,i,i.next)>0&&Se(t.prev,t,t.next)>0)}function Se(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Tr(i,t){return i.x===t.x&&i.y===t.y}function Lu(i,t,e,n){const r=Co(Se(i,t,e)),s=Co(Se(i,t,n)),o=Co(Se(e,n,i)),a=Co(Se(e,n,t));return!!(r!==s&&o!==a||r===0&&Ro(i,e,t)||s===0&&Ro(i,n,t)||o===0&&Ro(e,i,n)||a===0&&Ro(e,t,n))}function Ro(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Co(i){return i>0?1:i<0?-1:0}function Yp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Lu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function gs(i,t){return Se(i.prev,i,i.next)<0?Se(i,t,i.next)>=0&&Se(i,i.prev,t)>=0:Se(i,t,i.prev)<0||Se(i,i.next,t)<0}function $p(i,t){let e=i,n=!1;const r=(i.x+t.x)/2,s=(i.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Du(i,t){const e=Ic(i.i,i.x,i.y),n=Ic(t.i,t.x,t.y),r=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=r,r.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function Iu(i,t,e,n){const r=Ic(i,t,e);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function vs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ic(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Zp(i,t,e,n){let r=0;for(let s=t,o=e-n;s<e;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}class jp{static triangulate(t,e,n=2){return Ip(t,e,n)}}class ei{static area(t){const e=t.length;let n=0;for(let r=e-1,s=0;s<e;r=s++)n+=t[r].x*t[s].y-t[s].x*t[r].y;return n*.5}static isClockWise(t){return ei.area(t)<0}static triangulateShape(t,e){const n=[],r=[],s=[];Uu(t),Nu(n,t);let o=t.length;e.forEach(Uu);for(let c=0;c<e.length;c++)r.push(o),o+=e[c].length,Nu(n,e[c]);const a=jp.triangulate(n,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}}function Uu(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Nu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class _s extends ie{constructor(t=new wr([new ut(.5,.5),new ut(-.5,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,r=[],s=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new Ot(r,3)),this.setAttribute("uv",new Ot(s,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:Jp;let _,x=!1,R,A,P,b;p&&(_=p.getSpacedPoints(u),x=!0,d=!1,R=p.computeFrenetFrames(u,!1),A=new I,P=new I,b=new I),d||(m=0,f=0,g=0,v=0);const S=a.extractPoints(l);let y=S.shape;const T=S.holes;if(!ei.isClockWise(y)){y=y.reverse();for(let Q=0,Y=T.length;Q<Y;Q++){const j=T[Q];ei.isClockWise(j)&&(T[Q]=j.reverse())}}function O(Q){const j=10000000000000001e-36;let K=Q[0];for(let at=1;at<=Q.length;at++){const it=at%Q.length,W=Q[it],Et=W.x-K.x,Mt=W.y-K.y,C=Et*Et+Mt*Mt,E=Math.max(Math.abs(W.x),Math.abs(W.y),Math.abs(K.x),Math.abs(K.y)),z=j*E*E;if(C<=z){Q.splice(it,1),at--;continue}K=W}}O(y),T.forEach(O);const U=T.length,F=y;for(let Q=0;Q<U;Q++){const Y=T[Q];y=y.concat(Y)}function B(Q,Y,j){return Y||console.error("THREE.ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(Y,j)}const tt=y.length;function G(Q,Y,j){let K,at,it;const W=Q.x-Y.x,Et=Q.y-Y.y,Mt=j.x-Q.x,C=j.y-Q.y,E=W*W+Et*Et,z=W*C-Et*Mt;if(Math.abs(z)>Number.EPSILON){const X=Math.sqrt(E),rt=Math.sqrt(Mt*Mt+C*C),J=Y.x-Et/X,At=Y.y+W/X,mt=j.x-C/rt,Ct=j.y+Mt/rt,Lt=((mt-J)*C-(Ct-At)*Mt)/(W*C-Et*Mt);K=J+W*Lt-Q.x,at=At+Et*Lt-Q.y;const lt=K*K+at*at;if(lt<=2)return new ut(K,at);it=Math.sqrt(lt/2)}else{let X=!1;W>Number.EPSILON?Mt>Number.EPSILON&&(X=!0):W<-Number.EPSILON?Mt<-Number.EPSILON&&(X=!0):Math.sign(Et)===Math.sign(C)&&(X=!0),X?(K=-Et,at=W,it=Math.sqrt(E)):(K=W,at=Et,it=Math.sqrt(E/2))}return new ut(K/it,at/it)}const ct=[];for(let Q=0,Y=F.length,j=Y-1,K=Q+1;Q<Y;Q++,j++,K++)j===Y&&(j=0),K===Y&&(K=0),ct[Q]=G(F[Q],F[j],F[K]);const ht=[];let vt,wt=ct.concat();for(let Q=0,Y=U;Q<Y;Q++){const j=T[Q];vt=[];for(let K=0,at=j.length,it=at-1,W=K+1;K<at;K++,it++,W++)it===at&&(it=0),W===at&&(W=0),vt[K]=G(j[K],j[it],j[W]);ht.push(vt),wt=wt.concat(vt)}let Wt;if(m===0)Wt=ei.triangulateShape(F,T);else{const Q=[],Y=[];for(let j=0;j<m;j++){const K=j/m,at=f*Math.cos(K*Math.PI/2),it=g*Math.sin(K*Math.PI/2)+v;for(let W=0,Et=F.length;W<Et;W++){const Mt=B(F[W],ct[W],it);q(Mt.x,Mt.y,-at),K===0&&Q.push(Mt)}for(let W=0,Et=U;W<Et;W++){const Mt=T[W];vt=ht[W];const C=[];for(let E=0,z=Mt.length;E<z;E++){const X=B(Mt[E],vt[E],it);q(X.x,X.y,-at),K===0&&C.push(X)}K===0&&Y.push(C)}}Wt=ei.triangulateShape(Q,Y)}const Yt=Wt.length,qt=g+v;for(let Q=0;Q<tt;Q++){const Y=d?B(y[Q],wt[Q],qt):y[Q];x?(P.copy(R.normals[0]).multiplyScalar(Y.x),A.copy(R.binormals[0]).multiplyScalar(Y.y),b.copy(_[0]).add(P).add(A),q(b.x,b.y,b.z)):q(Y.x,Y.y,0)}for(let Q=1;Q<=u;Q++)for(let Y=0;Y<tt;Y++){const j=d?B(y[Y],wt[Y],qt):y[Y];x?(P.copy(R.normals[Q]).multiplyScalar(j.x),A.copy(R.binormals[Q]).multiplyScalar(j.y),b.copy(_[Q]).add(P).add(A),q(b.x,b.y,b.z)):q(j.x,j.y,h/u*Q)}for(let Q=m-1;Q>=0;Q--){const Y=Q/m,j=f*Math.cos(Y*Math.PI/2),K=g*Math.sin(Y*Math.PI/2)+v;for(let at=0,it=F.length;at<it;at++){const W=B(F[at],ct[at],K);q(W.x,W.y,h+j)}for(let at=0,it=T.length;at<it;at++){const W=T[at];vt=ht[at];for(let Et=0,Mt=W.length;Et<Mt;Et++){const C=B(W[Et],vt[Et],K);x?q(C.x,C.y+_[u-1].y,_[u-1].x+j):q(C.x,C.y,h+j)}}}et(),nt();function et(){const Q=r.length/3;if(d){let Y=0,j=tt*Y;for(let K=0;K<Yt;K++){const at=Wt[K];ot(at[2]+j,at[1]+j,at[0]+j)}Y=u+m*2,j=tt*Y;for(let K=0;K<Yt;K++){const at=Wt[K];ot(at[0]+j,at[1]+j,at[2]+j)}}else{for(let Y=0;Y<Yt;Y++){const j=Wt[Y];ot(j[2],j[1],j[0])}for(let Y=0;Y<Yt;Y++){const j=Wt[Y];ot(j[0]+tt*u,j[1]+tt*u,j[2]+tt*u)}}n.addGroup(Q,r.length/3-Q,0)}function nt(){const Q=r.length/3;let Y=0;k(F,Y),Y+=F.length;for(let j=0,K=T.length;j<K;j++){const at=T[j];k(at,Y),Y+=at.length}n.addGroup(Q,r.length/3-Q,1)}function k(Q,Y){let j=Q.length;for(;--j>=0;){const K=j;let at=j-1;at<0&&(at=Q.length-1);for(let it=0,W=u+m*2;it<W;it++){const Et=tt*it,Mt=tt*(it+1),C=Y+K+Et,E=Y+at+Et,z=Y+at+Mt,X=Y+K+Mt;Tt(C,E,z,X)}}}function q(Q,Y,j){c.push(Q),c.push(Y),c.push(j)}function ot(Q,Y,j){Rt(Q),Rt(Y),Rt(j);const K=r.length/3,at=M.generateTopUV(n,r,K-3,K-2,K-1);D(at[0]),D(at[1]),D(at[2])}function Tt(Q,Y,j,K){Rt(Q),Rt(Y),Rt(K),Rt(Y),Rt(j),Rt(K);const at=r.length/3,it=M.generateSideWallUV(n,r,at-6,at-3,at-2,at-1);D(it[0]),D(it[1]),D(it[3]),D(it[1]),D(it[2]),D(it[3])}function Rt(Q){r.push(c[Q*3+0]),r.push(c[Q*3+1]),r.push(c[Q*3+2])}function D(Q){s.push(Q.x),s.push(Q.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Kp(e,n,t)}static fromJSON(t,e){const n=[];for(let s=0,o=t.shapes.length;s<o;s++){const a=e[t.shapes[s]];n.push(a)}const r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new Ao[r.type]().fromJSON(r)),new _s(n,t.options)}}const Jp={generateTopUV:function(i,t,e,n,r){const s=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[r*3],u=t[r*3+1];return[new ut(s,o),new ut(a,c),new ut(l,u)]},generateSideWallUV:function(i,t,e,n,r,s){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],u=t[n*3+1],h=t[n*3+2],d=t[r*3],f=t[r*3+1],g=t[r*3+2],v=t[s*3],m=t[s*3+1],p=t[s*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new ut(o,1-c),new ut(l,1-h),new ut(d,1-g),new ut(v,1-p)]:[new ut(a,1-c),new ut(u,1-h),new ut(f,1-g),new ut(m,1-p)]}};function Kp(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){const s=i[n];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Po extends wo{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Po(t.radius,t.detail)}}class Uc extends ie{constructor(t=[new ut(0,-.5),new ut(.5,0),new ut(0,.5)],e=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:r},e=Math.floor(e),r=Kt(r,0,Math.PI*2);const s=[],o=[],a=[],c=[],l=[],u=1/e,h=new I,d=new ut,f=new I,g=new I,v=new I;let m=0,p=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),c.push(f.x,f.y,f.z),v.copy(g)}for(let M=0;M<=e;M++){const _=n+M*u*r,x=Math.sin(_),R=Math.cos(_);for(let A=0;A<=t.length-1;A++){h.x=t[A].x*x,h.y=t[A].y,h.z=t[A].x*R,o.push(h.x,h.y,h.z),d.x=M/e,d.y=A/(t.length-1),a.push(d.x,d.y);const P=c[3*A+0]*x,b=c[3*A+1],S=c[3*A+0]*R;l.push(P,b,S)}}for(let M=0;M<e;M++)for(let _=0;_<t.length-1;_++){const x=_+M*t.length,R=x,A=x+t.length,P=x+t.length+1,b=x+1;s.push(R,A,b),s.push(P,b,A)}this.setIndex(s),this.setAttribute("position",new Ot(o,3)),this.setAttribute("uv",new Ot(a,2)),this.setAttribute("normal",new Ot(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Uc(t.points,t.segments,t.phiStart,t.phiLength)}}class Wi extends ie{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};const s=t/2,o=e/2,a=Math.floor(n),c=Math.floor(r),l=a+1,u=c+1,h=t/a,d=e/c,f=[],g=[],v=[],m=[];for(let p=0;p<u;p++){const M=p*d-o;for(let _=0;_<l;_++){const x=_*h-s;g.push(x,-M,0),v.push(0,0,1),m.push(_/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<a;M++){const _=M+l*p,x=M+l*(p+1),R=M+1+l*(p+1),A=M+1+l*p;f.push(_,x,A),f.push(x,R,A)}this.setIndex(f),this.setAttribute("position",new Ot(g,3)),this.setAttribute("normal",new Ot(v,3)),this.setAttribute("uv",new Ot(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wi(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ar extends ie{constructor(t=.5,e=1,n=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:o},n=Math.max(3,n),r=Math.max(1,r);const a=[],c=[],l=[],u=[];let h=t;const d=(e-t)/r,f=new I,g=new ut;for(let v=0;v<=r;v++){for(let m=0;m<=n;m++){const p=s+m/n*o;f.x=h*Math.cos(p),f.y=h*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,u.push(g.x,g.y)}h+=d}for(let v=0;v<r;v++){const m=v*(n+1);for(let p=0;p<n;p++){const M=p+m,_=M,x=M+n+1,R=M+n+2,A=M+1;a.push(_,x,A),a.push(x,R,A)}}this.setIndex(a),this.setAttribute("position",new Ot(c,3)),this.setAttribute("normal",new Ot(l,3)),this.setAttribute("uv",new Ot(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ar(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class xs extends ie{constructor(t=new wr([new ut(0,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],r=[],s=[],o=[];let a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let u=0;u<t.length;u++)l(t[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Ot(r,3)),this.setAttribute("normal",new Ot(s,3)),this.setAttribute("uv",new Ot(o,2));function l(u){const h=r.length/3,d=u.extractPoints(e);let f=d.shape;const g=d.holes;ei.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){const M=g[m];ei.isClockWise(M)===!0&&(g[m]=M.reverse())}const v=ei.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){const M=g[m];f=f.concat(M)}for(let m=0,p=f.length;m<p;m++){const M=f[m];r.push(M.x,M.y,0),s.push(0,0,1),o.push(M.x,M.y)}for(let m=0,p=v.length;m<p;m++){const M=v[m],_=M[0]+h,x=M[1]+h,R=M[2]+h;n.push(_,x,R),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Qp(e,t)}static fromJSON(t,e){const n=[];for(let r=0,s=t.shapes.length;r<s;r++){const o=e[t.shapes[r]];n.push(o)}return new xs(n,t.curveSegments)}}function Qp(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const r=i[e];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t}class xi extends ie{constructor(t=1,e=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const u=[],h=new I,d=new I,f=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const M=[],_=p/n;let x=0;p===0&&o===0?x=.5/e:p===n&&c===Math.PI&&(x=-.5/e);for(let R=0;R<=e;R++){const A=R/e;h.x=-t*Math.cos(r+A*s)*Math.sin(o+_*a),h.y=t*Math.cos(o+_*a),h.z=t*Math.sin(r+A*s)*Math.sin(o+_*a),g.push(h.x,h.y,h.z),d.copy(h).normalize(),v.push(d.x,d.y,d.z),m.push(A+x,1-_),M.push(l++)}u.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){const _=u[p][M+1],x=u[p][M],R=u[p+1][M],A=u[p+1][M+1];(p!==0||o>0)&&f.push(_,x,A),(p!==n-1||c<Math.PI)&&f.push(x,R,A)}this.setIndex(f),this.setAttribute("position",new Ot(g,3)),this.setAttribute("normal",new Ot(v,3)),this.setAttribute("uv",new Ot(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class zn extends ie{constructor(t=1,e=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);const o=[],a=[],c=[],l=[],u=new I,h=new I,d=new I;for(let f=0;f<=n;f++)for(let g=0;g<=r;g++){const v=g/r*s,m=f/n*Math.PI*2;h.x=(t+e*Math.cos(m))*Math.cos(v),h.y=(t+e*Math.cos(m))*Math.sin(v),h.z=e*Math.sin(m),a.push(h.x,h.y,h.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),d.subVectors(h,u).normalize(),c.push(d.x,d.y,d.z),l.push(g/r),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=r;g++){const v=(r+1)*f+g-1,m=(r+1)*(f-1)+g-1,p=(r+1)*(f-1)+g,M=(r+1)*f+g;o.push(v,m,M),o.push(m,p,M)}this.setIndex(o),this.setAttribute("position",new Ot(a,3)),this.setAttribute("normal",new Ot(c,3)),this.setAttribute("uv",new Ot(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Nc extends ie{constructor(t=new Tu(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),e=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:r,closed:s};const o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new I,c=new I,l=new ut;let u=new I;const h=[],d=[],f=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new Ot(h,3)),this.setAttribute("normal",new Ot(d,3)),this.setAttribute("uv",new Ot(f,2));function v(){for(let _=0;_<e;_++)m(_);m(s===!1?e:0),M(),p()}function m(_){u=t.getPointAt(_/e,u);const x=o.normals[_],R=o.binormals[_];for(let A=0;A<=r;A++){const P=A/r*Math.PI*2,b=Math.sin(P),S=-Math.cos(P);c.x=S*x.x+b*R.x,c.y=S*x.y+b*R.y,c.z=S*x.z+b*R.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,h.push(a.x,a.y,a.z)}}function p(){for(let _=1;_<=e;_++)for(let x=1;x<=r;x++){const R=(r+1)*(_-1)+(x-1),A=(r+1)*_+(x-1),P=(r+1)*_+x,b=(r+1)*(_-1)+x;g.push(R,A,b),g.push(A,P,b)}}function M(){for(let _=0;_<=e;_++)for(let x=0;x<=r;x++)l.x=_/e,l.y=x/r,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Nc(new Ao[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Rr extends Qn{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Vt(16777215),this.specular=new Vt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$s,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=Hs,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class tm extends Qn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$s,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=Hs,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Fu extends Qn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class em extends Qn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class nm extends Qn{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Vt(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$s,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ou extends Le{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Bu extends Ou{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Fc=new te,zu=new I,Vu=new I;class im{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.mapType=In,this.map=null,this.mapPass=null,this.matrix=new te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ec,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new he(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;zu.setFromMatrixPosition(t.matrixWorld),e.position.copy(zu),Vu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Vu),e.updateMatrixWorld(),Fc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fc,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Fc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Hu extends ru{constructor(t=-1,e=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-t,o=n+t,a=r+e,c=r-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class rm extends im{constructor(){super(new Hu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ku extends Ou{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.target=new Le,this.shadow=new rm}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class sm extends sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function Gu(i,t,e,n){const r=om(n);switch(e){case wl:return i*t;case Jr:return i*t/r.components*r.byteLength;case ya:return i*t/r.components*r.byteLength;case Al:return i*t*2/r.components*r.byteLength;case Sa:return i*t*2/r.components*r.byteLength;case Tl:return i*t*3/r.components*r.byteLength;case wn:return i*t*4/r.components*r.byteLength;case Ea:return i*t*4/r.components*r.byteLength;case Ws:case Xs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case qs:case Ys:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wa:case Aa:return Math.max(i,16)*Math.max(t,8)/4;case ba:case Ta:return Math.max(i,8)*Math.max(t,8)/2;case Ra:case Ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case La:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Da:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ia:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ua:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Na:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Fa:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Oa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ba:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case za:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Va:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ha:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ka:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ga:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Wa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Xa:case qa:case Ya:return Math.ceil(i/4)*Math.ceil(t/4)*16;case $a:case Za:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ja:case Ja:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function om(i){switch(i){case In:case yl:return{byteLength:1,components:1};case qr:case Sl:case Yr:return{byteLength:2,components:1};case xa:case Ma:return{byteLength:2,components:4};case Ii:case _a:case Un:return{byteLength:4,components:1};case El:case bl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ra}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ra);function Wu(){let i=null,t=!1,e=null,n=null;function r(s,o){e(s,o),n=i.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function am(i){const t=new WeakMap;function e(a,c){const l=a.array,u=a.usage,h=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,u),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){const u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){const g=h[d],v=h[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,h[d]=v)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){const v=h[f];i.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var cm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lm=`#ifdef USE_ALPHAHASH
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
#endif`,um=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pm=`#ifdef USE_AOMAP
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
#endif`,mm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gm=`#ifdef USE_BATCHING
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
#endif`,vm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_m=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Mm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ym=`#ifdef USE_IRIDESCENCE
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
#endif`,Sm=`#ifdef USE_BUMPMAP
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
#endif`,Em=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Am=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Rm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Cm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Pm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Lm=`#define PI 3.141592653589793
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
} // validated`,Dm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Im=`vec3 transformedNormal = objectNormal;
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
#endif`,Um=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Nm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Om=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bm="gl_FragColor = linearToOutputTexel( gl_FragColor );",zm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vm=`#ifdef USE_ENVMAP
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
#endif`,Hm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,km=`#ifdef USE_ENVMAP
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
#endif`,Gm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wm=`#ifdef USE_ENVMAP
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
#endif`,Xm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ym=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$m=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zm=`#ifdef USE_GRADIENTMAP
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
}`,jm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qm=`uniform bool receiveShadow;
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
#endif`,t0=`#ifdef USE_ENVMAP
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
#endif`,e0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,n0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,i0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,r0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,s0=`PhysicalMaterial material;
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
#endif`,o0=`struct PhysicalMaterial {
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
}`,a0=`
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
#endif`,c0=`#if defined( RE_IndirectDiffuse )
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
#endif`,l0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,u0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,h0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,f0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,d0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,p0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,m0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,g0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,v0=`#if defined( USE_POINTS_UV )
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
#endif`,_0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,x0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,M0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,y0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,S0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,E0=`#ifdef USE_MORPHTARGETS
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
#endif`,b0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,w0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,T0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,A0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,R0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,C0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,P0=`#ifdef USE_NORMALMAP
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
#endif`,L0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,D0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,I0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,U0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,N0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,F0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,O0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,B0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,z0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,V0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,H0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,k0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,G0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,W0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,X0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,q0=`float getShadowMask() {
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
}`,Y0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$0=`#ifdef USE_SKINNING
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
#endif`,Z0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,j0=`#ifdef USE_SKINNING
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
#endif`,J0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,K0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Q0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,eg=`#ifdef USE_TRANSMISSION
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
#endif`,ng=`#ifdef USE_TRANSMISSION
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
#endif`,ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,og=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Jt={alphahash_fragment:cm,alphahash_pars_fragment:lm,alphamap_fragment:um,alphamap_pars_fragment:hm,alphatest_fragment:fm,alphatest_pars_fragment:dm,aomap_fragment:pm,aomap_pars_fragment:mm,batching_pars_vertex:gm,batching_vertex:vm,begin_vertex:_m,beginnormal_vertex:xm,bsdfs:Mm,iridescence_fragment:ym,bumpmap_pars_fragment:Sm,clipping_planes_fragment:Em,clipping_planes_pars_fragment:bm,clipping_planes_pars_vertex:wm,clipping_planes_vertex:Tm,color_fragment:Am,color_pars_fragment:Rm,color_pars_vertex:Cm,color_vertex:Pm,common:Lm,cube_uv_reflection_fragment:Dm,defaultnormal_vertex:Im,displacementmap_pars_vertex:Um,displacementmap_vertex:Nm,emissivemap_fragment:Fm,emissivemap_pars_fragment:Om,colorspace_fragment:Bm,colorspace_pars_fragment:zm,envmap_fragment:Vm,envmap_common_pars_fragment:Hm,envmap_pars_fragment:km,envmap_pars_vertex:Gm,envmap_physical_pars_fragment:t0,envmap_vertex:Wm,fog_vertex:Xm,fog_pars_vertex:qm,fog_fragment:Ym,fog_pars_fragment:$m,gradientmap_pars_fragment:Zm,lightmap_pars_fragment:jm,lights_lambert_fragment:Jm,lights_lambert_pars_fragment:Km,lights_pars_begin:Qm,lights_toon_fragment:e0,lights_toon_pars_fragment:n0,lights_phong_fragment:i0,lights_phong_pars_fragment:r0,lights_physical_fragment:s0,lights_physical_pars_fragment:o0,lights_fragment_begin:a0,lights_fragment_maps:c0,lights_fragment_end:l0,logdepthbuf_fragment:u0,logdepthbuf_pars_fragment:h0,logdepthbuf_pars_vertex:f0,logdepthbuf_vertex:d0,map_fragment:p0,map_pars_fragment:m0,map_particle_fragment:g0,map_particle_pars_fragment:v0,metalnessmap_fragment:_0,metalnessmap_pars_fragment:x0,morphinstance_vertex:M0,morphcolor_vertex:y0,morphnormal_vertex:S0,morphtarget_pars_vertex:E0,morphtarget_vertex:b0,normal_fragment_begin:w0,normal_fragment_maps:T0,normal_pars_fragment:A0,normal_pars_vertex:R0,normal_vertex:C0,normalmap_pars_fragment:P0,clearcoat_normal_fragment_begin:L0,clearcoat_normal_fragment_maps:D0,clearcoat_pars_fragment:I0,iridescence_pars_fragment:U0,opaque_fragment:N0,packing:F0,premultiplied_alpha_fragment:O0,project_vertex:B0,dithering_fragment:z0,dithering_pars_fragment:V0,roughnessmap_fragment:H0,roughnessmap_pars_fragment:k0,shadowmap_pars_fragment:G0,shadowmap_pars_vertex:W0,shadowmap_vertex:X0,shadowmask_pars_fragment:q0,skinbase_vertex:Y0,skinning_pars_vertex:$0,skinning_vertex:Z0,skinnormal_vertex:j0,specularmap_fragment:J0,specularmap_pars_fragment:K0,tonemapping_fragment:Q0,tonemapping_pars_fragment:tg,transmission_fragment:eg,transmission_pars_fragment:ng,uv_pars_fragment:ig,uv_pars_vertex:rg,uv_vertex:sg,worldpos_vertex:og,background_vert:`varying vec2 vUv;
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
}`},xt={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},Vn={basic:{uniforms:Ke([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:Ke([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:Ke([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:Ke([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:Ke([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:Ke([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:Ke([xt.points,xt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:Ke([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:Ke([xt.common,xt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:Ke([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:Ke([xt.sprite,xt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:Ke([xt.common,xt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:Ke([xt.lights,xt.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};Vn.physical={uniforms:Ke([Vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};const Lo={r:0,b:0,g:0},Xi=new rn,ag=new te;function cg(i,t,e,n,r,s,o){const a=new Vt(0);let c=s===!0?0:1,l,u,h=null,d=0,f=null;function g(_){let x=_.isScene===!0?_.background:null;return x&&x.isTexture&&(x=(_.backgroundBlurriness>0?e:t).get(x)),x}function v(_){let x=!1;const R=g(_);R===null?p(a,c):R&&R.isColor&&(p(R,1),x=!0);const A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(_,x){const R=g(x);R&&(R.isCubeTexture||R.mapping===ks)?(u===void 0&&(u=new me(new yn(1,1,1),new Ve({name:"BackgroundCubeMaterial",uniforms:yr(Vn.backgroundCube.uniforms),vertexShader:Vn.backgroundCube.vertexShader,fragmentShader:Vn.backgroundCube.fragmentShader,side:Ge,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,P,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Xi.copy(x.backgroundRotation),Xi.x*=-1,Xi.y*=-1,Xi.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Xi.y*=-1,Xi.z*=-1),u.material.uniforms.envMap.value=R,u.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(ag.makeRotationFromEuler(Xi)),u.material.toneMapped=ee.getTransfer(R.colorSpace)!==ae,(h!==R||d!==R.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=R,d=R.version,f=i.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):R&&R.isTexture&&(l===void 0&&(l=new me(new Wi(2,2),new Ve({name:"BackgroundMaterial",uniforms:yr(Vn.background.uniforms),vertexShader:Vn.background.vertexShader,fragmentShader:Vn.background.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=R,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=ee.getTransfer(R.colorSpace)!==ae,R.matrixAutoUpdate===!0&&R.updateMatrix(),l.material.uniforms.uvTransform.value.copy(R.matrix),(h!==R||d!==R.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=R,d=R.version,f=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,x){_.getRGB(Lo,iu(i)),n.buffers.color.setClear(Lo.r,Lo.g,Lo.b,x,o)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,x=1){a.set(_),c=x,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,p(a,c)},render:v,addToRenderList:m,dispose:M}}function lg(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=d(null);let s=r,o=!1;function a(y,T,L,O,U){let F=!1;const B=h(O,L,T);s!==B&&(s=B,l(s.object)),F=f(y,O,L,U),F&&g(y,O,L,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,x(y,T,L,O),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function u(y){return i.deleteVertexArray(y)}function h(y,T,L){const O=L.wireframe===!0;let U=n[y.id];U===void 0&&(U={},n[y.id]=U);let F=U[T.id];F===void 0&&(F={},U[T.id]=F);let B=F[O];return B===void 0&&(B=d(c()),F[O]=B),B}function d(y){const T=[],L=[],O=[];for(let U=0;U<e;U++)T[U]=0,L[U]=0,O[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:L,attributeDivisors:O,object:y,attributes:{},index:null}}function f(y,T,L,O){const U=s.attributes,F=T.attributes;let B=0;const tt=L.getAttributes();for(const G in tt)if(tt[G].location>=0){const ht=U[G];let vt=F[G];if(vt===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(vt=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(vt=y.instanceColor)),ht===void 0||ht.attribute!==vt||vt&&ht.data!==vt.data)return!0;B++}return s.attributesNum!==B||s.index!==O}function g(y,T,L,O){const U={},F=T.attributes;let B=0;const tt=L.getAttributes();for(const G in tt)if(tt[G].location>=0){let ht=F[G];ht===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(ht=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(ht=y.instanceColor));const vt={};vt.attribute=ht,ht&&ht.data&&(vt.data=ht.data),U[G]=vt,B++}s.attributes=U,s.attributesNum=B,s.index=O}function v(){const y=s.newAttributes;for(let T=0,L=y.length;T<L;T++)y[T]=0}function m(y){p(y,0)}function p(y,T){const L=s.newAttributes,O=s.enabledAttributes,U=s.attributeDivisors;L[y]=1,O[y]===0&&(i.enableVertexAttribArray(y),O[y]=1),U[y]!==T&&(i.vertexAttribDivisor(y,T),U[y]=T)}function M(){const y=s.newAttributes,T=s.enabledAttributes;for(let L=0,O=T.length;L<O;L++)T[L]!==y[L]&&(i.disableVertexAttribArray(L),T[L]=0)}function _(y,T,L,O,U,F,B){B===!0?i.vertexAttribIPointer(y,T,L,U,F):i.vertexAttribPointer(y,T,L,O,U,F)}function x(y,T,L,O){v();const U=O.attributes,F=L.getAttributes(),B=T.defaultAttributeValues;for(const tt in F){const G=F[tt];if(G.location>=0){let ct=U[tt];if(ct===void 0&&(tt==="instanceMatrix"&&y.instanceMatrix&&(ct=y.instanceMatrix),tt==="instanceColor"&&y.instanceColor&&(ct=y.instanceColor)),ct!==void 0){const ht=ct.normalized,vt=ct.itemSize,wt=t.get(ct);if(wt===void 0)continue;const Wt=wt.buffer,Yt=wt.type,qt=wt.bytesPerElement,et=Yt===i.INT||Yt===i.UNSIGNED_INT||ct.gpuType===_a;if(ct.isInterleavedBufferAttribute){const nt=ct.data,k=nt.stride,q=ct.offset;if(nt.isInstancedInterleavedBuffer){for(let ot=0;ot<G.locationSize;ot++)p(G.location+ot,nt.meshPerAttribute);y.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let ot=0;ot<G.locationSize;ot++)m(G.location+ot);i.bindBuffer(i.ARRAY_BUFFER,Wt);for(let ot=0;ot<G.locationSize;ot++)_(G.location+ot,vt/G.locationSize,Yt,ht,k*qt,(q+vt/G.locationSize*ot)*qt,et)}else{if(ct.isInstancedBufferAttribute){for(let nt=0;nt<G.locationSize;nt++)p(G.location+nt,ct.meshPerAttribute);y.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let nt=0;nt<G.locationSize;nt++)m(G.location+nt);i.bindBuffer(i.ARRAY_BUFFER,Wt);for(let nt=0;nt<G.locationSize;nt++)_(G.location+nt,vt/G.locationSize,Yt,ht,vt*qt,vt/G.locationSize*nt*qt,et)}}else if(B!==void 0){const ht=B[tt];if(ht!==void 0)switch(ht.length){case 2:i.vertexAttrib2fv(G.location,ht);break;case 3:i.vertexAttrib3fv(G.location,ht);break;case 4:i.vertexAttrib4fv(G.location,ht);break;default:i.vertexAttrib1fv(G.location,ht)}}}}M()}function R(){b();for(const y in n){const T=n[y];for(const L in T){const O=T[L];for(const U in O)u(O[U].object),delete O[U];delete T[L]}delete n[y]}}function A(y){if(n[y.id]===void 0)return;const T=n[y.id];for(const L in T){const O=T[L];for(const U in O)u(O[U].object),delete O[U];delete T[L]}delete n[y.id]}function P(y){for(const T in n){const L=n[T];if(L[y.id]===void 0)continue;const O=L[y.id];for(const U in O)u(O[U].object),delete O[U];delete L[y.id]}}function b(){S(),o=!0,s!==r&&(s=r,l(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:b,resetDefaultState:S,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfProgram:P,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function ug(i,t,e){let n;function r(l){n=l}function s(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),e.update(u,n,h))}function a(l,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];e.update(f,n,1)}function c(l,u,h,d){if(h===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],u[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,u,0,d,0,h);let g=0;for(let v=0;v<h;v++)g+=u[v]*d[v];e.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function hg(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const P=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(P){return!(P!==wn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){const b=P===Yr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==In&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Un&&!b)}function c(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:R,maxSamples:A}}function fg(i){const t=this;let e=null,n=0,r=!1,s=!1;const o=new Hi,a=new Zt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||n!==0||r;return r=d,n=h.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,f){const g=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!r||g===null||g.length===0||s&&!m)s?u(null):l();else{const M=s?0:n,_=M*4;let x=p.clippingState||null;c.value=x,x=u(g,d,_,f);for(let R=0;R!==_;++R)x[R]=e[R];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,f,g){const v=h!==null?h.length:0;let m=null;if(v!==0){if(m=c.value,g!==!0||m===null){const p=f+v*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,x=f;_!==v;++_,x+=4)o.copy(h[_]).applyMatrix4(M,a),o.normal.toArray(m,x),m[x+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function dg(i){let t=new WeakMap;function e(o,a){return a===pa?o.mapping=ir:a===ma&&(o.mapping=rr),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===pa||a===ma)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new fp(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",r),e(l.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const Cr=4,Xu=[.125,.215,.35,.446,.526,.582],qi=20,Oc=new Hu,qu=new Vt;let Bc=null,zc=0,Vc=0,Hc=!1;const Yi=(1+Math.sqrt(5))/2,Pr=1/Yi,Yu=[new I(-Yi,Pr,0),new I(Yi,Pr,0),new I(-Pr,0,Yi),new I(Pr,0,Yi),new I(0,Yi,-Pr),new I(0,Yi,Pr),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],pg=new I;class $u{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,r=100,s={}){const{size:o=256,position:a=pg}=s;Bc=this._renderer.getRenderTarget(),zc=this._renderer.getActiveCubeFace(),Vc=this._renderer.getActiveMipmapLevel(),Hc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,r,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ju(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ju(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Bc,zc,Vc),this._renderer.xr.enabled=Hc,t.scissorTest=!1,Do(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ir||t.mapping===rr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Bc=this._renderer.getRenderTarget(),zc=this._renderer.getActiveCubeFace(),Vc=this._renderer.getActiveMipmapLevel(),Hc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ze,minFilter:Ze,generateMipmaps:!1,type:Yr,format:wn,colorSpace:or,depthBuffer:!1},r=Zu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Zu(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=mg(s)),this._blurMaterial=gg(s,t,e)}return r}_compileMaterial(t){const e=new me(this._lodPlanes[0],t);this._renderer.compile(e,Oc)}_sceneToCubeUV(t,e,n,r,s){const c=new sn(90,1,e,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(qu),h.toneMapping=ui,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null));const v=new ss({name:"PMREM.Background",side:Ge,depthWrite:!1,depthTest:!1}),m=new me(new yn,v);let p=!1;const M=t.background;M?M.isColor&&(v.color.copy(M),t.background=null,p=!0):(v.color.copy(qu),p=!0);for(let _=0;_<6;_++){const x=_%3;x===0?(c.up.set(0,l[_],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+u[_],s.y,s.z)):x===1?(c.up.set(0,0,l[_]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+u[_],s.z)):(c.up.set(0,l[_],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+u[_]));const R=this._cubeSize;Do(r,x*R,_>2?R:0,R,R),h.setRenderTarget(r),p&&h.render(m,c),h.render(t,c)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=d,t.background=M}_textureToCubeUV(t,e){const n=this._renderer,r=t.mapping===ir||t.mapping===rr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ju()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ju());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new me(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const c=this._cubeSize;Do(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Oc)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Yu[(r-s-1)%Yu.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,r,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,r,"latitudinal",s),this._halfBlur(o,t,n,n,r,"longitudinal",s)}_halfBlur(t,e,n,r,s,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new me(this._lodPlanes[r],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*qi-1),v=s/g,m=isFinite(s)?1+Math.floor(u*v):qi;m>qi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${qi}`);const p=[];let M=0;for(let P=0;P<qi;++P){const b=P/v,S=Math.exp(-b*b/2);p.push(S),P===0?M+=S:P<m&&(M+=2*S)}for(let P=0;P<p.length;P++)p[P]=p[P]/M;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:_}=this;d.dTheta.value=g,d.mipInt.value=_-n;const x=this._sizeLods[r],R=3*x*(r>_-Cr?r-_+Cr:0),A=4*(this._cubeSize-x);Do(e,R,A,3*x,2*x),c.setRenderTarget(e),c.render(h,Oc)}}function mg(i){const t=[],e=[],n=[];let r=i;const s=i-Cr+1+Xu.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);e.push(a);let c=1/a;o>i-Cr?c=Xu[o-i+Cr-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),u=-l,h=1+l,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,v=3,m=2,p=1,M=new Float32Array(v*g*f),_=new Float32Array(m*g*f),x=new Float32Array(p*g*f);for(let A=0;A<f;A++){const P=A%3*2/3-1,b=A>2?0:-1,S=[P,b,0,P+2/3,b,0,P+2/3,b+1,0,P,b,0,P+2/3,b+1,0,P,b+1,0];M.set(S,v*g*A),_.set(d,m*g*A);const y=[A,A,A,A,A,A];x.set(y,p*g*A)}const R=new ie;R.setAttribute("position",new Te(M,v)),R.setAttribute("uv",new Te(_,m)),R.setAttribute("faceIndex",new Te(x,p)),t.push(R),r>Cr&&r--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Zu(i,t,e){const n=new fi(i,t,e);return n.texture.mapping=ks,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Do(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function gg(i,t,e){const n=new Float32Array(qi),r=new I(0,1,0);return new Ve({name:"SphericalGaussianBlur",defines:{n:qi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:kc(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function ju(){return new Ve({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:kc(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function Ju(){return new Ve({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:kc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:li,depthTest:!1,depthWrite:!1})}function kc(){return`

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
	`}function vg(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===pa||c===ma,u=c===ir||c===rr;if(l||u){let h=t.get(a);const d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new $u(i)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const f=a.image;return l&&f&&f.height>0||u&&f&&r(f)?(e===null&&(e=new $u(i)),h=l?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function r(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function s(a){const c=a.target;c.removeEventListener("dispose",s);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function _g(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const r=e(n);return r===null&&es("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function xg(i,t,e,n){const r={},s=new WeakMap;function o(h){const d=h.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete r[d.id];const f=s.get(d);f&&(t.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(h,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,e.memory.geometries++),d}function c(h){const d=h.attributes;for(const f in d)t.update(d[f],i.ARRAY_BUFFER)}function l(h){const d=[],f=h.index,g=h.attributes.position;let v=0;if(f!==null){const M=f.array;v=f.version;for(let _=0,x=M.length;_<x;_+=3){const R=M[_+0],A=M[_+1],P=M[_+2];d.push(R,A,A,P,P,R)}}else if(g!==void 0){const M=g.array;v=g.version;for(let _=0,x=M.length/3-1;_<x;_+=3){const R=_+0,A=_+1,P=_+2;d.push(R,A,A,P,P,R)}}else return;const m=new(Fl(d)?Ql:Kl)(d,1);m.version=v;const p=s.get(h);p&&t.remove(p),s.set(h,m)}function u(h){const d=s.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&l(h)}else l(h);return s.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function Mg(i,t,e){let n;function r(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function c(d,f){i.drawElements(n,f,s,d*o),e.update(f,n,1)}function l(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,s,d*o,g),e.update(f,n,g))}function u(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function h(d,f,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,v,0,g);let p=0;for(let M=0;M<g;M++)p+=f[M]*v[M];e.update(p,n,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function yg(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(s/3);break;case i.LINES:e.lines+=a*(s/2);break;case i.LINE_STRIP:e.lines+=a*(s-1);break;case i.LINE_LOOP:e.lines+=a*s;break;case i.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function Sg(i,t,e){const n=new WeakMap,r=new he;function s(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let d=n.get(a);if(d===void 0||d.count!==h){let S=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();const f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let _=0;f===!0&&(_=1),g===!0&&(_=2),v===!0&&(_=3);let x=a.attributes.position.count*_,R=1;x>t.maxTextureSize&&(R=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);const A=new Float32Array(x*R*4*h),P=new Vl(A,x,R,h);P.type=Un,P.needsUpdate=!0;const b=_*4;for(let y=0;y<h;y++){const T=m[y],L=p[y],O=M[y],U=x*R*4*y;for(let F=0;F<T.count;F++){const B=F*b;f===!0&&(r.fromBufferAttribute(T,F),A[U+B+0]=r.x,A[U+B+1]=r.y,A[U+B+2]=r.z,A[U+B+3]=0),g===!0&&(r.fromBufferAttribute(L,F),A[U+B+4]=r.x,A[U+B+5]=r.y,A[U+B+6]=r.z,A[U+B+7]=0),v===!0&&(r.fromBufferAttribute(O,F),A[U+B+8]=r.x,A[U+B+9]=r.y,A[U+B+10]=r.z,A[U+B+11]=O.itemSize===4?r.w:1)}}d={count:h,texture:P,size:new ut(x,R)},n.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];const g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:s}}function Eg(i,t,e,n){let r=new WeakMap;function s(c){const l=n.render.frame,u=c.geometry,h=t.get(c,u);if(r.get(h)!==l&&(t.update(h),r.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;r.get(d)!==l&&(d.update(),r.set(d,l))}return h}function o(){r=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:o}}const Ku=new Je,Qu=new xu(1,1),th=new Vl,eh=new Hl,nh=new au,ih=[],rh=[],sh=new Float32Array(16),oh=new Float32Array(9),ah=new Float32Array(4);function Lr(i,t,e){const n=i[0];if(n<=0||n>0)return i;const r=t*e;let s=ih[r];if(s===void 0&&(s=new Float32Array(r),ih[r]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(s,a)}return s}function De(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ie(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Io(i,t){let e=rh[t];e===void 0&&(e=new Int32Array(t),rh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function bg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function wg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2fv(this.addr,t),Ie(e,t)}}function Tg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(De(e,t))return;i.uniform3fv(this.addr,t),Ie(e,t)}}function Ag(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4fv(this.addr,t),Ie(e,t)}}function Rg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ie(e,t)}else{if(De(e,n))return;ah.set(n),i.uniformMatrix2fv(this.addr,!1,ah),Ie(e,n)}}function Cg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ie(e,t)}else{if(De(e,n))return;oh.set(n),i.uniformMatrix3fv(this.addr,!1,oh),Ie(e,n)}}function Pg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ie(e,t)}else{if(De(e,n))return;sh.set(n),i.uniformMatrix4fv(this.addr,!1,sh),Ie(e,n)}}function Lg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Dg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2iv(this.addr,t),Ie(e,t)}}function Ig(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;i.uniform3iv(this.addr,t),Ie(e,t)}}function Ug(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4iv(this.addr,t),Ie(e,t)}}function Ng(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Fg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2uiv(this.addr,t),Ie(e,t)}}function Og(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;i.uniform3uiv(this.addr,t),Ie(e,t)}}function Bg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4uiv(this.addr,t),Ie(e,t)}}function zg(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Qu.compareFunction=Pl,s=Qu):s=Ku,e.setTexture2D(t||s,r)}function Vg(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||eh,r)}function Hg(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||nh,r)}function kg(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||th,r)}function Gg(i){switch(i){case 5126:return bg;case 35664:return wg;case 35665:return Tg;case 35666:return Ag;case 35674:return Rg;case 35675:return Cg;case 35676:return Pg;case 5124:case 35670:return Lg;case 35667:case 35671:return Dg;case 35668:case 35672:return Ig;case 35669:case 35673:return Ug;case 5125:return Ng;case 36294:return Fg;case 36295:return Og;case 36296:return Bg;case 35678:case 36198:case 36298:case 36306:case 35682:return zg;case 35679:case 36299:case 36307:return Vg;case 35680:case 36300:case 36308:case 36293:return Hg;case 36289:case 36303:case 36311:case 36292:return kg}}function Wg(i,t){i.uniform1fv(this.addr,t)}function Xg(i,t){const e=Lr(t,this.size,2);i.uniform2fv(this.addr,e)}function qg(i,t){const e=Lr(t,this.size,3);i.uniform3fv(this.addr,e)}function Yg(i,t){const e=Lr(t,this.size,4);i.uniform4fv(this.addr,e)}function $g(i,t){const e=Lr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Zg(i,t){const e=Lr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function jg(i,t){const e=Lr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Jg(i,t){i.uniform1iv(this.addr,t)}function Kg(i,t){i.uniform2iv(this.addr,t)}function Qg(i,t){i.uniform3iv(this.addr,t)}function t1(i,t){i.uniform4iv(this.addr,t)}function e1(i,t){i.uniform1uiv(this.addr,t)}function n1(i,t){i.uniform2uiv(this.addr,t)}function i1(i,t){i.uniform3uiv(this.addr,t)}function r1(i,t){i.uniform4uiv(this.addr,t)}function s1(i,t,e){const n=this.cache,r=t.length,s=Io(e,r);De(n,s)||(i.uniform1iv(this.addr,s),Ie(n,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||Ku,s[o])}function o1(i,t,e){const n=this.cache,r=t.length,s=Io(e,r);De(n,s)||(i.uniform1iv(this.addr,s),Ie(n,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||eh,s[o])}function a1(i,t,e){const n=this.cache,r=t.length,s=Io(e,r);De(n,s)||(i.uniform1iv(this.addr,s),Ie(n,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||nh,s[o])}function c1(i,t,e){const n=this.cache,r=t.length,s=Io(e,r);De(n,s)||(i.uniform1iv(this.addr,s),Ie(n,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||th,s[o])}function l1(i){switch(i){case 5126:return Wg;case 35664:return Xg;case 35665:return qg;case 35666:return Yg;case 35674:return $g;case 35675:return Zg;case 35676:return jg;case 5124:case 35670:return Jg;case 35667:case 35671:return Kg;case 35668:case 35672:return Qg;case 35669:case 35673:return t1;case 5125:return e1;case 36294:return n1;case 36295:return i1;case 36296:return r1;case 35678:case 36198:case 36298:case 36306:case 35682:return s1;case 35679:case 36299:case 36307:return o1;case 35680:case 36300:case 36308:case 36293:return a1;case 36289:case 36303:case 36311:case 36292:return c1}}class u1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Gg(e.type)}}class h1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=l1(e.type)}}class f1{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(t,e[a.id],n)}}}const Gc=/(\w+)(\])?(\[|\.)?/g;function ch(i,t){i.seq.push(t),i.map[t.id]=t}function d1(i,t,e){const n=i.name,r=n.length;for(Gc.lastIndex=0;;){const s=Gc.exec(n),o=Gc.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){ch(e,l===void 0?new u1(a,i,t):new h1(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new f1(a),ch(e,h)),e=h}}}class Uo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);d1(s,o,this)}}setValue(t,e,n,r){const s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){const r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,o=e.length;s!==o;++s){const a=e[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,r)}}static seqWithValue(t,e){const n=[];for(let r=0,s=t.length;r!==s;++r){const o=t[r];o.id in e&&n.push(o)}return n}}function lh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const p1=37297;let m1=0;function g1(i,t){const e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const uh=new Zt;function v1(i){ee._getMatrix(uh,ee.workingColorSpace,i);const t=`mat3( ${uh.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(i)){case Zs:return[t,"LinearTransferOETF"];case ae:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function hh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+g1(i.getShaderSource(t),a)}else return s}function _1(i,t){const e=v1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function x1(i,t){let e;switch(t){case ad:e="Linear";break;case cd:e="Reinhard";break;case ld:e="Cineon";break;case ud:e="ACESFilmic";break;case fd:e="AgX";break;case dd:e="Neutral";break;case hd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const No=new I;function M1(){ee.getLuminanceCoefficients(No);const i=No.x.toFixed(4),t=No.y.toFixed(4),e=No.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function y1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ms).join(`
`)}function S1(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function E1(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(t,r),o=s.name;let a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ms(i){return i!==""}function fh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function dh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const b1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wc(i){return i.replace(b1,T1)}const w1=new Map;function T1(i,t){let e=Jt[t];if(e===void 0){const n=w1.get(t);if(n!==void 0)e=Jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Wc(e)}const A1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ph(i){return i.replace(A1,R1)}function R1(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function mh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function C1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===gl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===vl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Xn&&(t="SHADOWMAP_TYPE_VSM"),t}function P1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ir:case rr:t="ENVMAP_TYPE_CUBE";break;case ks:t="ENVMAP_TYPE_CUBE_UV";break}return t}function L1(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===rr&&(t="ENVMAP_MODE_REFRACTION"),t}function D1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Hs:t="ENVMAP_BLENDING_MULTIPLY";break;case sd:t="ENVMAP_BLENDING_MIX";break;case od:t="ENVMAP_BLENDING_ADD";break}return t}function I1(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function U1(i,t,e,n){const r=i.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=C1(e),l=P1(e),u=L1(e),h=D1(e),d=I1(e),f=y1(e),g=S1(s),v=r.createProgram();let m,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ms).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ms).join(`
`),p.length>0&&(p+=`
`)):(m=[mh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ms).join(`
`),p=[mh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ui?"#define TONE_MAPPING":"",e.toneMapping!==ui?Jt.tonemapping_pars_fragment:"",e.toneMapping!==ui?x1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,_1("linearToOutputTexel",e.outputColorSpace),M1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ms).join(`
`)),o=Wc(o),o=fh(o,e),o=dh(o,e),a=Wc(a),a=fh(a,e),a=dh(a,e),o=ph(o),a=ph(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Il?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Il?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const _=M+m+o,x=M+p+a,R=lh(r,r.VERTEX_SHADER,_),A=lh(r,r.FRAGMENT_SHADER,x);r.attachShader(v,R),r.attachShader(v,A),e.index0AttributeName!==void 0?r.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function P(T){if(i.debug.checkShaderErrors){const L=r.getProgramInfoLog(v)||"",O=r.getShaderInfoLog(R)||"",U=r.getShaderInfoLog(A)||"",F=L.trim(),B=O.trim(),tt=U.trim();let G=!0,ct=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,R,A);else{const ht=hh(r,R,"vertex"),vt=hh(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+F+`
`+ht+`
`+vt)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(B===""||tt==="")&&(ct=!1);ct&&(T.diagnostics={runnable:G,programLog:F,vertexShader:{log:B,prefix:m},fragmentShader:{log:tt,prefix:p}})}r.deleteShader(R),r.deleteShader(A),b=new Uo(r,v),S=E1(r,v)}let b;this.getUniforms=function(){return b===void 0&&P(this),b};let S;this.getAttributes=function(){return S===void 0&&P(this),S};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=r.getProgramParameter(v,p1)),y},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=m1++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=A,this}let N1=0;class F1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new O1(t),e.set(t,n)),n}}class O1{constructor(t){this.id=N1++,this.code=t,this.usedTimes=0}}function B1(i,t,e,n,r,s,o){const a=new Wl,c=new F1,l=new Set,u=[],h=r.logarithmicDepthBuffer,d=r.vertexTextures;let f=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,y,T,L,O){const U=L.fog,F=O.geometry,B=S.isMeshStandardMaterial?L.environment:null,tt=(S.isMeshStandardMaterial?e:t).get(S.envMap||B),G=tt&&tt.mapping===ks?tt.image.height:null,ct=g[S.type];S.precision!==null&&(f=r.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const ht=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,vt=ht!==void 0?ht.length:0;let wt=0;F.morphAttributes.position!==void 0&&(wt=1),F.morphAttributes.normal!==void 0&&(wt=2),F.morphAttributes.color!==void 0&&(wt=3);let Wt,Yt,qt,et;if(ct){const oe=Vn[ct];Wt=oe.vertexShader,Yt=oe.fragmentShader}else Wt=S.vertexShader,Yt=S.fragmentShader,c.update(S),qt=c.getVertexShaderID(S),et=c.getFragmentShaderID(S);const nt=i.getRenderTarget(),k=i.state.buffers.depth.getReversed(),q=O.isInstancedMesh===!0,ot=O.isBatchedMesh===!0,Tt=!!S.map,Rt=!!S.matcap,D=!!tt,Q=!!S.aoMap,Y=!!S.lightMap,j=!!S.bumpMap,K=!!S.normalMap,at=!!S.displacementMap,it=!!S.emissiveMap,W=!!S.metalnessMap,Et=!!S.roughnessMap,Mt=S.anisotropy>0,C=S.clearcoat>0,E=S.dispersion>0,z=S.iridescence>0,X=S.sheen>0,rt=S.transmission>0,J=Mt&&!!S.anisotropyMap,At=C&&!!S.clearcoatMap,mt=C&&!!S.clearcoatNormalMap,Ct=C&&!!S.clearcoatRoughnessMap,Lt=z&&!!S.iridescenceMap,lt=z&&!!S.iridescenceThicknessMap,gt=X&&!!S.sheenColorMap,Bt=X&&!!S.sheenRoughnessMap,Nt=!!S.specularMap,yt=!!S.specularColorMap,jt=!!S.specularIntensityMap,N=rt&&!!S.transmissionMap,pt=rt&&!!S.thicknessMap,_t=!!S.gradientMap,Dt=!!S.alphaMap,ft=S.alphaTest>0,st=!!S.alphaHash,Ut=!!S.extensions;let $t=ui;S.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&($t=i.toneMapping);const de={shaderID:ct,shaderType:S.type,shaderName:S.name,vertexShader:Wt,fragmentShader:Yt,defines:S.defines,customVertexShaderID:qt,customFragmentShaderID:et,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:ot,batchingColor:ot&&O._colorsTexture!==null,instancing:q,instancingColor:q&&O.instanceColor!==null,instancingMorph:q&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:nt===null?i.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:or,alphaToCoverage:!!S.alphaToCoverage,map:Tt,matcap:Rt,envMap:D,envMapMode:D&&tt.mapping,envMapCubeUVHeight:G,aoMap:Q,lightMap:Y,bumpMap:j,normalMap:K,displacementMap:d&&at,emissiveMap:it,normalMapObjectSpace:K&&S.normalMapType===vd,normalMapTangentSpace:K&&S.normalMapType===$s,metalnessMap:W,roughnessMap:Et,anisotropy:Mt,anisotropyMap:J,clearcoat:C,clearcoatMap:At,clearcoatNormalMap:mt,clearcoatRoughnessMap:Ct,dispersion:E,iridescence:z,iridescenceMap:Lt,iridescenceThicknessMap:lt,sheen:X,sheenColorMap:gt,sheenRoughnessMap:Bt,specularMap:Nt,specularColorMap:yt,specularIntensityMap:jt,transmission:rt,transmissionMap:N,thicknessMap:pt,gradientMap:_t,opaque:S.transparent===!1&&S.blending===er&&S.alphaToCoverage===!1,alphaMap:Dt,alphaTest:ft,alphaHash:st,combine:S.combine,mapUv:Tt&&v(S.map.channel),aoMapUv:Q&&v(S.aoMap.channel),lightMapUv:Y&&v(S.lightMap.channel),bumpMapUv:j&&v(S.bumpMap.channel),normalMapUv:K&&v(S.normalMap.channel),displacementMapUv:at&&v(S.displacementMap.channel),emissiveMapUv:it&&v(S.emissiveMap.channel),metalnessMapUv:W&&v(S.metalnessMap.channel),roughnessMapUv:Et&&v(S.roughnessMap.channel),anisotropyMapUv:J&&v(S.anisotropyMap.channel),clearcoatMapUv:At&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:mt&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ct&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Lt&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:Bt&&v(S.sheenRoughnessMap.channel),specularMapUv:Nt&&v(S.specularMap.channel),specularColorMapUv:yt&&v(S.specularColorMap.channel),specularIntensityMapUv:jt&&v(S.specularIntensityMap.channel),transmissionMapUv:N&&v(S.transmissionMap.channel),thicknessMapUv:pt&&v(S.thicknessMap.channel),alphaMapUv:Dt&&v(S.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(K||Mt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!F.attributes.uv&&(Tt||Dt),fog:!!U,useFog:S.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:k,skinning:O.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:wt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:$t,decodeVideoTexture:Tt&&S.map.isVideoTexture===!0&&ee.getTransfer(S.map.colorSpace)===ae,decodeVideoTextureEmissive:it&&S.emissiveMap.isVideoTexture===!0&&ee.getTransfer(S.emissiveMap.colorSpace)===ae,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ne,flipSided:S.side===Ge,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ut&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&S.extensions.multiDraw===!0||ot)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return de.vertexUv1s=l.has(1),de.vertexUv2s=l.has(2),de.vertexUv3s=l.has(3),l.clear(),de}function p(S){const y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(const T in S.defines)y.push(T),y.push(S.defines[T]);return S.isRawShaderMaterial===!1&&(M(y,S),_(y,S),y.push(i.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function M(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function _(S,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),S.push(a.mask)}function x(S){const y=g[S.type];let T;if(y){const L=Vn[y];T=cp.clone(L.uniforms)}else T=S.uniforms;return T}function R(S,y){let T;for(let L=0,O=u.length;L<O;L++){const U=u[L];if(U.cacheKey===y){T=U,++T.usedTimes;break}}return T===void 0&&(T=new U1(i,y,S,s),u.push(T)),T}function A(S){if(--S.usedTimes===0){const y=u.indexOf(S);u[y]=u[u.length-1],u.pop(),S.destroy()}}function P(S){c.remove(S)}function b(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:R,releaseProgram:A,releaseShaderCache:P,programs:u,dispose:b}}function z1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,c){i.get(o)[a]=c}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function V1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function gh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function vh(){const i=[];let t=0;const e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function o(h,d,f,g,v,m){let p=i[t];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:g,renderOrder:h.renderOrder,z:v,group:m},i[t]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=v,p.group=m),t++,p}function a(h,d,f,g,v,m){const p=o(h,d,f,g,v,m);f.transmission>0?n.push(p):f.transparent===!0?r.push(p):e.push(p)}function c(h,d,f,g,v,m){const p=o(h,d,f,g,v,m);f.transmission>0?n.unshift(p):f.transparent===!0?r.unshift(p):e.unshift(p)}function l(h,d){e.length>1&&e.sort(h||V1),n.length>1&&n.sort(d||gh),r.length>1&&r.sort(d||gh)}function u(){for(let h=t,d=i.length;h<d;h++){const f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:a,unshift:c,finish:u,sort:l}}function H1(){let i=new WeakMap;function t(n,r){const s=i.get(n);let o;return s===void 0?(o=new vh,i.set(n,[o])):r>=s.length?(o=new vh,s.push(o)):o=s[r],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function k1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Vt};break;case"SpotLight":e={position:new I,direction:new I,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function G1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let W1=0;function X1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function q1(i){const t=new k1,e=G1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);const r=new I,s=new te,o=new te;function a(l){let u=0,h=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,M=0,_=0,x=0,R=0,A=0,P=0;l.sort(X1);for(let S=0,y=l.length;S<y;S++){const T=l[S],L=T.color,O=T.intensity,U=T.distance,F=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)u+=L.r*O,h+=L.g*O,d+=L.b*O;else if(T.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(T.sh.coefficients[B],O);P++}else if(T.isDirectionalLight){const B=t.get(T);if(B.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const tt=T.shadow,G=e.get(T);G.shadowIntensity=tt.intensity,G.shadowBias=tt.bias,G.shadowNormalBias=tt.normalBias,G.shadowRadius=tt.radius,G.shadowMapSize=tt.mapSize,n.directionalShadow[f]=G,n.directionalShadowMap[f]=F,n.directionalShadowMatrix[f]=T.shadow.matrix,M++}n.directional[f]=B,f++}else if(T.isSpotLight){const B=t.get(T);B.position.setFromMatrixPosition(T.matrixWorld),B.color.copy(L).multiplyScalar(O),B.distance=U,B.coneCos=Math.cos(T.angle),B.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),B.decay=T.decay,n.spot[v]=B;const tt=T.shadow;if(T.map&&(n.spotLightMap[R]=T.map,R++,tt.updateMatrices(T),T.castShadow&&A++),n.spotLightMatrix[v]=tt.matrix,T.castShadow){const G=e.get(T);G.shadowIntensity=tt.intensity,G.shadowBias=tt.bias,G.shadowNormalBias=tt.normalBias,G.shadowRadius=tt.radius,G.shadowMapSize=tt.mapSize,n.spotShadow[v]=G,n.spotShadowMap[v]=F,x++}v++}else if(T.isRectAreaLight){const B=t.get(T);B.color.copy(L).multiplyScalar(O),B.halfWidth.set(T.width*.5,0,0),B.halfHeight.set(0,T.height*.5,0),n.rectArea[m]=B,m++}else if(T.isPointLight){const B=t.get(T);if(B.color.copy(T.color).multiplyScalar(T.intensity),B.distance=T.distance,B.decay=T.decay,T.castShadow){const tt=T.shadow,G=e.get(T);G.shadowIntensity=tt.intensity,G.shadowBias=tt.bias,G.shadowNormalBias=tt.normalBias,G.shadowRadius=tt.radius,G.shadowMapSize=tt.mapSize,G.shadowCameraNear=tt.camera.near,G.shadowCameraFar=tt.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=F,n.pointShadowMatrix[g]=T.shadow.matrix,_++}n.point[g]=B,g++}else if(T.isHemisphereLight){const B=t.get(T);B.skyColor.copy(T.color).multiplyScalar(O),B.groundColor.copy(T.groundColor).multiplyScalar(O),n.hemi[p]=B,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xt.LTC_FLOAT_1,n.rectAreaLTC2=xt.LTC_FLOAT_2):(n.rectAreaLTC1=xt.LTC_HALF_1,n.rectAreaLTC2=xt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;const b=n.hash;(b.directionalLength!==f||b.pointLength!==g||b.spotLength!==v||b.rectAreaLength!==m||b.hemiLength!==p||b.numDirectionalShadows!==M||b.numPointShadows!==_||b.numSpotShadows!==x||b.numSpotMaps!==R||b.numLightProbes!==P)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=x+R-A,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=P,b.directionalLength=f,b.pointLength=g,b.spotLength=v,b.rectAreaLength=m,b.hemiLength=p,b.numDirectionalShadows=M,b.numPointShadows=_,b.numSpotShadows=x,b.numSpotMaps=R,b.numLightProbes=P,n.version=W1++)}function c(l,u){let h=0,d=0,f=0,g=0,v=0;const m=u.matrixWorldInverse;for(let p=0,M=l.length;p<M;p++){const _=l[p];if(_.isDirectionalLight){const x=n.directional[h];x.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(m),h++}else if(_.isSpotLight){const x=n.spot[f];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(m),f++}else if(_.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),o.identity(),s.copy(_.matrixWorld),s.premultiply(m),o.extractRotation(s),x.halfWidth.set(_.width*.5,0,0),x.halfHeight.set(0,_.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){const x=n.point[d];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:n}}function _h(i){const t=new q1(i),e=[],n=[];function r(u){l.camera=u,e.length=0,n.length=0}function s(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function Y1(i){let t=new WeakMap;function e(r,s=0){const o=t.get(r);let a;return o===void 0?(a=new _h(i),t.set(r,[a])):s>=o.length?(a=new _h(i),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const $1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Z1=`uniform sampler2D shadow_pass;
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
}`;function j1(i,t,e){let n=new Ec;const r=new ut,s=new ut,o=new he,a=new Fu({depthPacking:Rl}),c=new em,l={},u=e.maxTextureSize,h={[ci]:Ge,[Ge]:ci,[Ne]:Ne},d=new Ve({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:$1,fragmentShader:Z1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new ie;g.setAttribute("position",new Te(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new me(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gl;let p=this.type;this.render=function(A,P,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const S=i.getRenderTarget(),y=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),L=i.state;L.setBlending(li),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const O=p!==Xn&&this.type===Xn,U=p===Xn&&this.type!==Xn;for(let F=0,B=A.length;F<B;F++){const tt=A[F],G=tt.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",tt,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;r.copy(G.mapSize);const ct=G.getFrameExtents();if(r.multiply(ct),s.copy(G.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/ct.x),r.x=s.x*ct.x,G.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/ct.y),r.y=s.y*ct.y,G.mapSize.y=s.y)),G.map===null||O===!0||U===!0){const vt=this.type!==Xn?{minFilter:ln,magFilter:ln}:{};G.map!==null&&G.map.dispose(),G.map=new fi(r.x,r.y,vt),G.map.texture.name=tt.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();const ht=G.getViewportCount();for(let vt=0;vt<ht;vt++){const wt=G.getViewport(vt);o.set(s.x*wt.x,s.y*wt.y,s.x*wt.z,s.y*wt.w),L.viewport(o),G.updateMatrices(tt,vt),n=G.getFrustum(),x(P,b,G.camera,tt,this.type)}G.isPointLightShadow!==!0&&this.type===Xn&&M(G,b),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,y,T)};function M(A,P){const b=t.update(v);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new fi(r.x,r.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(P,null,b,d,v,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(P,null,b,f,v,null)}function _(A,P,b,S){let y=null;const T=b.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(T!==void 0)y=T;else if(y=b.isPointLight===!0?c:a,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){const L=y.uuid,O=P.uuid;let U=l[L];U===void 0&&(U={},l[L]=U);let F=U[O];F===void 0&&(F=y.clone(),U[O]=F,P.addEventListener("dispose",R)),y=F}if(y.visible=P.visible,y.wireframe=P.wireframe,S===Xn?y.side=P.shadowSide!==null?P.shadowSide:P.side:y.side=P.shadowSide!==null?P.shadowSide:h[P.side],y.alphaMap=P.alphaMap,y.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,y.map=P.map,y.clipShadows=P.clipShadows,y.clippingPlanes=P.clippingPlanes,y.clipIntersection=P.clipIntersection,y.displacementMap=P.displacementMap,y.displacementScale=P.displacementScale,y.displacementBias=P.displacementBias,y.wireframeLinewidth=P.wireframeLinewidth,y.linewidth=P.linewidth,b.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const L=i.properties.get(y);L.light=b}return y}function x(A,P,b,S,y){if(A.visible===!1)return;if(A.layers.test(P.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&y===Xn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,A.matrixWorld);const O=t.update(A),U=A.material;if(Array.isArray(U)){const F=O.groups;for(let B=0,tt=F.length;B<tt;B++){const G=F[B],ct=U[G.materialIndex];if(ct&&ct.visible){const ht=_(A,ct,S,y);A.onBeforeShadow(i,A,P,b,O,ht,G),i.renderBufferDirect(b,null,O,ht,A,G),A.onAfterShadow(i,A,P,b,O,ht,G)}}}else if(U.visible){const F=_(A,U,S,y);A.onBeforeShadow(i,A,P,b,O,F,null),i.renderBufferDirect(b,null,O,F,A,null),A.onAfterShadow(i,A,P,b,O,F,null)}}const L=A.children;for(let O=0,U=L.length;O<U;O++)x(L[O],P,b,S,y)}function R(A){A.target.removeEventListener("dispose",R);for(const b in l){const S=l[b],y=A.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}const J1={[aa]:ca,[la]:fa,[ua]:da,[nr]:ha,[ca]:aa,[fa]:la,[da]:ua,[ha]:nr};function K1(i,t){function e(){let N=!1;const pt=new he;let _t=null;const Dt=new he(0,0,0,0);return{setMask:function(ft){_t!==ft&&!N&&(i.colorMask(ft,ft,ft,ft),_t=ft)},setLocked:function(ft){N=ft},setClear:function(ft,st,Ut,$t,de){de===!0&&(ft*=$t,st*=$t,Ut*=$t),pt.set(ft,st,Ut,$t),Dt.equals(pt)===!1&&(i.clearColor(ft,st,Ut,$t),Dt.copy(pt))},reset:function(){N=!1,_t=null,Dt.set(-1,0,0,0)}}}function n(){let N=!1,pt=!1,_t=null,Dt=null,ft=null;return{setReversed:function(st){if(pt!==st){const Ut=t.get("EXT_clip_control");st?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),pt=st;const $t=ft;ft=null,this.setClear($t)}},getReversed:function(){return pt},setTest:function(st){st?nt(i.DEPTH_TEST):k(i.DEPTH_TEST)},setMask:function(st){_t!==st&&!N&&(i.depthMask(st),_t=st)},setFunc:function(st){if(pt&&(st=J1[st]),Dt!==st){switch(st){case aa:i.depthFunc(i.NEVER);break;case ca:i.depthFunc(i.ALWAYS);break;case la:i.depthFunc(i.LESS);break;case nr:i.depthFunc(i.LEQUAL);break;case ua:i.depthFunc(i.EQUAL);break;case ha:i.depthFunc(i.GEQUAL);break;case fa:i.depthFunc(i.GREATER);break;case da:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Dt=st}},setLocked:function(st){N=st},setClear:function(st){ft!==st&&(pt&&(st=1-st),i.clearDepth(st),ft=st)},reset:function(){N=!1,_t=null,Dt=null,ft=null,pt=!1}}}function r(){let N=!1,pt=null,_t=null,Dt=null,ft=null,st=null,Ut=null,$t=null,de=null;return{setTest:function(oe){N||(oe?nt(i.STENCIL_TEST):k(i.STENCIL_TEST))},setMask:function(oe){pt!==oe&&!N&&(i.stencilMask(oe),pt=oe)},setFunc:function(oe,ai,Wn){(_t!==oe||Dt!==ai||ft!==Wn)&&(i.stencilFunc(oe,ai,Wn),_t=oe,Dt=ai,ft=Wn)},setOp:function(oe,ai,Wn){(st!==oe||Ut!==ai||$t!==Wn)&&(i.stencilOp(oe,ai,Wn),st=oe,Ut=ai,$t=Wn)},setLocked:function(oe){N=oe},setClear:function(oe){de!==oe&&(i.clearStencil(oe),de=oe)},reset:function(){N=!1,pt=null,_t=null,Dt=null,ft=null,st=null,Ut=null,$t=null,de=null}}}const s=new e,o=new n,a=new r,c=new WeakMap,l=new WeakMap;let u={},h={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,M=null,_=null,x=null,R=null,A=null,P=new Vt(0,0,0),b=0,S=!1,y=null,T=null,L=null,O=null,U=null;const F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,tt=0;const G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(G)[1]),B=tt>=1):G.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),B=tt>=2);let ct=null,ht={};const vt=i.getParameter(i.SCISSOR_BOX),wt=i.getParameter(i.VIEWPORT),Wt=new he().fromArray(vt),Yt=new he().fromArray(wt);function qt(N,pt,_t,Dt){const ft=new Uint8Array(4),st=i.createTexture();i.bindTexture(N,st),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ut=0;Ut<_t;Ut++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(pt,0,i.RGBA,1,1,Dt,0,i.RGBA,i.UNSIGNED_BYTE,ft):i.texImage2D(pt+Ut,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ft);return st}const et={};et[i.TEXTURE_2D]=qt(i.TEXTURE_2D,i.TEXTURE_2D,1),et[i.TEXTURE_CUBE_MAP]=qt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),et[i.TEXTURE_2D_ARRAY]=qt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),et[i.TEXTURE_3D]=qt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),nt(i.DEPTH_TEST),o.setFunc(nr),j(!1),K(ml),nt(i.CULL_FACE),Q(li);function nt(N){u[N]!==!0&&(i.enable(N),u[N]=!0)}function k(N){u[N]!==!1&&(i.disable(N),u[N]=!1)}function q(N,pt){return h[N]!==pt?(i.bindFramebuffer(N,pt),h[N]=pt,N===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=pt),N===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=pt),!0):!1}function ot(N,pt){let _t=f,Dt=!1;if(N){_t=d.get(pt),_t===void 0&&(_t=[],d.set(pt,_t));const ft=N.textures;if(_t.length!==ft.length||_t[0]!==i.COLOR_ATTACHMENT0){for(let st=0,Ut=ft.length;st<Ut;st++)_t[st]=i.COLOR_ATTACHMENT0+st;_t.length=ft.length,Dt=!0}}else _t[0]!==i.BACK&&(_t[0]=i.BACK,Dt=!0);Dt&&i.drawBuffers(_t)}function Tt(N){return g!==N?(i.useProgram(N),g=N,!0):!1}const Rt={[Li]:i.FUNC_ADD,[kf]:i.FUNC_SUBTRACT,[Gf]:i.FUNC_REVERSE_SUBTRACT};Rt[Wf]=i.MIN,Rt[Xf]=i.MAX;const D={[qf]:i.ZERO,[Yf]:i.ONE,[$f]:i.SRC_COLOR,[sa]:i.SRC_ALPHA,[td]:i.SRC_ALPHA_SATURATE,[Kf]:i.DST_COLOR,[jf]:i.DST_ALPHA,[Zf]:i.ONE_MINUS_SRC_COLOR,[oa]:i.ONE_MINUS_SRC_ALPHA,[Qf]:i.ONE_MINUS_DST_COLOR,[Jf]:i.ONE_MINUS_DST_ALPHA,[ed]:i.CONSTANT_COLOR,[nd]:i.ONE_MINUS_CONSTANT_COLOR,[id]:i.CONSTANT_ALPHA,[rd]:i.ONE_MINUS_CONSTANT_ALPHA};function Q(N,pt,_t,Dt,ft,st,Ut,$t,de,oe){if(N===li){v===!0&&(k(i.BLEND),v=!1);return}if(v===!1&&(nt(i.BLEND),v=!0),N!==Hf){if(N!==m||oe!==S){if((p!==Li||x!==Li)&&(i.blendEquation(i.FUNC_ADD),p=Li,x=Li),oe)switch(N){case er:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xr:i.blendFunc(i.ONE,i.ONE);break;case _l:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case er:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case _l:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}M=null,_=null,R=null,A=null,P.set(0,0,0),b=0,m=N,S=oe}return}ft=ft||pt,st=st||_t,Ut=Ut||Dt,(pt!==p||ft!==x)&&(i.blendEquationSeparate(Rt[pt],Rt[ft]),p=pt,x=ft),(_t!==M||Dt!==_||st!==R||Ut!==A)&&(i.blendFuncSeparate(D[_t],D[Dt],D[st],D[Ut]),M=_t,_=Dt,R=st,A=Ut),($t.equals(P)===!1||de!==b)&&(i.blendColor($t.r,$t.g,$t.b,de),P.copy($t),b=de),m=N,S=!1}function Y(N,pt){N.side===Ne?k(i.CULL_FACE):nt(i.CULL_FACE);let _t=N.side===Ge;pt&&(_t=!_t),j(_t),N.blending===er&&N.transparent===!1?Q(li):Q(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),s.setMask(N.colorWrite);const Dt=N.stencilWrite;a.setTest(Dt),Dt&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),it(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?nt(i.SAMPLE_ALPHA_TO_COVERAGE):k(i.SAMPLE_ALPHA_TO_COVERAGE)}function j(N){y!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),y=N)}function K(N){N!==zf?(nt(i.CULL_FACE),N!==T&&(N===ml?i.cullFace(i.BACK):N===Vf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):k(i.CULL_FACE),T=N}function at(N){N!==L&&(B&&i.lineWidth(N),L=N)}function it(N,pt,_t){N?(nt(i.POLYGON_OFFSET_FILL),(O!==pt||U!==_t)&&(i.polygonOffset(pt,_t),O=pt,U=_t)):k(i.POLYGON_OFFSET_FILL)}function W(N){N?nt(i.SCISSOR_TEST):k(i.SCISSOR_TEST)}function Et(N){N===void 0&&(N=i.TEXTURE0+F-1),ct!==N&&(i.activeTexture(N),ct=N)}function Mt(N,pt,_t){_t===void 0&&(ct===null?_t=i.TEXTURE0+F-1:_t=ct);let Dt=ht[_t];Dt===void 0&&(Dt={type:void 0,texture:void 0},ht[_t]=Dt),(Dt.type!==N||Dt.texture!==pt)&&(ct!==_t&&(i.activeTexture(_t),ct=_t),i.bindTexture(N,pt||et[N]),Dt.type=N,Dt.texture=pt)}function C(){const N=ht[ct];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function E(){try{i.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function z(){try{i.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function X(){try{i.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function rt(){try{i.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function J(){try{i.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function At(){try{i.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function mt(){try{i.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ct(){try{i.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Lt(){try{i.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function lt(){try{i.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function gt(N){Wt.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),Wt.copy(N))}function Bt(N){Yt.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),Yt.copy(N))}function Nt(N,pt){let _t=l.get(pt);_t===void 0&&(_t=new WeakMap,l.set(pt,_t));let Dt=_t.get(N);Dt===void 0&&(Dt=i.getUniformBlockIndex(pt,N.name),_t.set(N,Dt))}function yt(N,pt){const Dt=l.get(pt).get(N);c.get(pt)!==Dt&&(i.uniformBlockBinding(pt,Dt,N.__bindingPointIndex),c.set(pt,Dt))}function jt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ct=null,ht={},h={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,M=null,_=null,x=null,R=null,A=null,P=new Vt(0,0,0),b=0,S=!1,y=null,T=null,L=null,O=null,U=null,Wt.set(0,0,i.canvas.width,i.canvas.height),Yt.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:nt,disable:k,bindFramebuffer:q,drawBuffers:ot,useProgram:Tt,setBlending:Q,setMaterial:Y,setFlipSided:j,setCullFace:K,setLineWidth:at,setPolygonOffset:it,setScissorTest:W,activeTexture:Et,bindTexture:Mt,unbindTexture:C,compressedTexImage2D:E,compressedTexImage3D:z,texImage2D:Lt,texImage3D:lt,updateUBOMapping:Nt,uniformBlockBinding:yt,texStorage2D:mt,texStorage3D:Ct,texSubImage2D:X,texSubImage3D:rt,compressedTexSubImage2D:J,compressedTexSubImage3D:At,scissor:gt,viewport:Bt,reset:jt}}function Q1(i,t,e,n,r,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ut,u=new WeakMap;let h;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,E){return f?new OffscreenCanvas(C,E):Js("canvas")}function v(C,E,z){let X=1;const rt=Mt(C);if((rt.width>z||rt.height>z)&&(X=z/Math.max(rt.width,rt.height)),X<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const J=Math.floor(X*rt.width),At=Math.floor(X*rt.height);h===void 0&&(h=g(J,At));const mt=E?g(J,At):h;return mt.width=J,mt.height=At,mt.getContext("2d").drawImage(C,0,0,J,At),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+J+"x"+At+")."),mt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){i.generateMipmap(C)}function M(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(C,E,z,X,rt=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let J=E;if(E===i.RED&&(z===i.FLOAT&&(J=i.R32F),z===i.HALF_FLOAT&&(J=i.R16F),z===i.UNSIGNED_BYTE&&(J=i.R8)),E===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(J=i.R8UI),z===i.UNSIGNED_SHORT&&(J=i.R16UI),z===i.UNSIGNED_INT&&(J=i.R32UI),z===i.BYTE&&(J=i.R8I),z===i.SHORT&&(J=i.R16I),z===i.INT&&(J=i.R32I)),E===i.RG&&(z===i.FLOAT&&(J=i.RG32F),z===i.HALF_FLOAT&&(J=i.RG16F),z===i.UNSIGNED_BYTE&&(J=i.RG8)),E===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(J=i.RG8UI),z===i.UNSIGNED_SHORT&&(J=i.RG16UI),z===i.UNSIGNED_INT&&(J=i.RG32UI),z===i.BYTE&&(J=i.RG8I),z===i.SHORT&&(J=i.RG16I),z===i.INT&&(J=i.RG32I)),E===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(J=i.RGB8UI),z===i.UNSIGNED_SHORT&&(J=i.RGB16UI),z===i.UNSIGNED_INT&&(J=i.RGB32UI),z===i.BYTE&&(J=i.RGB8I),z===i.SHORT&&(J=i.RGB16I),z===i.INT&&(J=i.RGB32I)),E===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),z===i.UNSIGNED_INT&&(J=i.RGBA32UI),z===i.BYTE&&(J=i.RGBA8I),z===i.SHORT&&(J=i.RGBA16I),z===i.INT&&(J=i.RGBA32I)),E===i.RGB&&(z===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),E===i.RGBA){const At=rt?Zs:ee.getTransfer(X);z===i.FLOAT&&(J=i.RGBA32F),z===i.HALF_FLOAT&&(J=i.RGBA16F),z===i.UNSIGNED_BYTE&&(J=At===ae?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function x(C,E){let z;return C?E===null||E===Ii||E===$r?z=i.DEPTH24_STENCIL8:E===Un?z=i.DEPTH32F_STENCIL8:E===qr&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ii||E===$r?z=i.DEPTH_COMPONENT24:E===Un?z=i.DEPTH_COMPONENT32F:E===qr&&(z=i.DEPTH_COMPONENT16),z}function R(C,E){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==ln&&C.minFilter!==Ze?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function A(C){const E=C.target;E.removeEventListener("dispose",A),b(E),E.isVideoTexture&&u.delete(E)}function P(C){const E=C.target;E.removeEventListener("dispose",P),y(E)}function b(C){const E=n.get(C);if(E.__webglInit===void 0)return;const z=C.source,X=d.get(z);if(X){const rt=X[E.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&S(C),Object.keys(X).length===0&&d.delete(z)}n.remove(C)}function S(C){const E=n.get(C);i.deleteTexture(E.__webglTexture);const z=C.source,X=d.get(z);delete X[E.__cacheKey],o.memory.textures--}function y(C){const E=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(E.__webglFramebuffer[X]))for(let rt=0;rt<E.__webglFramebuffer[X].length;rt++)i.deleteFramebuffer(E.__webglFramebuffer[X][rt]);else i.deleteFramebuffer(E.__webglFramebuffer[X]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[X])}else{if(Array.isArray(E.__webglFramebuffer))for(let X=0;X<E.__webglFramebuffer.length;X++)i.deleteFramebuffer(E.__webglFramebuffer[X]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let X=0;X<E.__webglColorRenderbuffer.length;X++)E.__webglColorRenderbuffer[X]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[X]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const z=C.textures;for(let X=0,rt=z.length;X<rt;X++){const J=n.get(z[X]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),o.memory.textures--),n.remove(z[X])}n.remove(C)}let T=0;function L(){T=0}function O(){const C=T;return C>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+r.maxTextures),T+=1,C}function U(C){const E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function F(C,E){const z=n.get(C);if(C.isVideoTexture&&W(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&z.__version!==C.version){const X=C.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{et(z,C,E);return}}else C.isExternalTexture&&(z.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+E)}function B(C,E){const z=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){et(z,C,E);return}e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+E)}function tt(C,E){const z=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){et(z,C,E);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+E)}function G(C,E){const z=n.get(C);if(C.version>0&&z.__version!==C.version){nt(z,C,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+E)}const ct={[sr]:i.REPEAT,[Di]:i.CLAMP_TO_EDGE,[ga]:i.MIRRORED_REPEAT},ht={[ln]:i.NEAREST,[pd]:i.NEAREST_MIPMAP_NEAREST,[Gs]:i.NEAREST_MIPMAP_LINEAR,[Ze]:i.LINEAR,[va]:i.LINEAR_MIPMAP_NEAREST,[qn]:i.LINEAR_MIPMAP_LINEAR},vt={[_d]:i.NEVER,[bd]:i.ALWAYS,[xd]:i.LESS,[Pl]:i.LEQUAL,[Md]:i.EQUAL,[Ed]:i.GEQUAL,[yd]:i.GREATER,[Sd]:i.NOTEQUAL};function wt(C,E){if(E.type===Un&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Ze||E.magFilter===va||E.magFilter===Gs||E.magFilter===qn||E.minFilter===Ze||E.minFilter===va||E.minFilter===Gs||E.minFilter===qn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,ct[E.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,ct[E.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,ct[E.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,ht[E.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,ht[E.minFilter]),E.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,vt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===ln||E.minFilter!==Gs&&E.minFilter!==qn||E.type===Un&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Wt(C,E){let z=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",A));const X=E.source;let rt=d.get(X);rt===void 0&&(rt={},d.set(X,rt));const J=U(E);if(J!==C.__cacheKey){rt[J]===void 0&&(rt[J]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,z=!0),rt[J].usedTimes++;const At=rt[C.__cacheKey];At!==void 0&&(rt[C.__cacheKey].usedTimes--,At.usedTimes===0&&S(E)),C.__cacheKey=J,C.__webglTexture=rt[J].texture}return z}function Yt(C,E,z){return Math.floor(Math.floor(C/z)/E)}function qt(C,E,z,X){const J=C.updateRanges;if(J.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,z,X,E.data);else{J.sort((lt,gt)=>lt.start-gt.start);let At=0;for(let lt=1;lt<J.length;lt++){const gt=J[At],Bt=J[lt],Nt=gt.start+gt.count,yt=Yt(Bt.start,E.width,4),jt=Yt(gt.start,E.width,4);Bt.start<=Nt+1&&yt===jt&&Yt(Bt.start+Bt.count-1,E.width,4)===yt?gt.count=Math.max(gt.count,Bt.start+Bt.count-gt.start):(++At,J[At]=Bt)}J.length=At+1;const mt=i.getParameter(i.UNPACK_ROW_LENGTH),Ct=i.getParameter(i.UNPACK_SKIP_PIXELS),Lt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let lt=0,gt=J.length;lt<gt;lt++){const Bt=J[lt],Nt=Math.floor(Bt.start/4),yt=Math.ceil(Bt.count/4),jt=Nt%E.width,N=Math.floor(Nt/E.width),pt=yt,_t=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,jt),i.pixelStorei(i.UNPACK_SKIP_ROWS,N),e.texSubImage2D(i.TEXTURE_2D,0,jt,N,pt,_t,z,X,E.data)}C.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,mt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ct),i.pixelStorei(i.UNPACK_SKIP_ROWS,Lt)}}function et(C,E,z){let X=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(X=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(X=i.TEXTURE_3D);const rt=Wt(C,E),J=E.source;e.bindTexture(X,C.__webglTexture,i.TEXTURE0+z);const At=n.get(J);if(J.version!==At.__version||rt===!0){e.activeTexture(i.TEXTURE0+z);const mt=ee.getPrimaries(ee.workingColorSpace),Ct=E.colorSpace===hi?null:ee.getPrimaries(E.colorSpace),Lt=E.colorSpace===hi||mt===Ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);let lt=v(E.image,!1,r.maxTextureSize);lt=Et(E,lt);const gt=s.convert(E.format,E.colorSpace),Bt=s.convert(E.type);let Nt=_(E.internalFormat,gt,Bt,E.colorSpace,E.isVideoTexture);wt(X,E);let yt;const jt=E.mipmaps,N=E.isVideoTexture!==!0,pt=At.__version===void 0||rt===!0,_t=J.dataReady,Dt=R(E,lt);if(E.isDepthTexture)Nt=x(E.format===jr,E.type),pt&&(N?e.texStorage2D(i.TEXTURE_2D,1,Nt,lt.width,lt.height):e.texImage2D(i.TEXTURE_2D,0,Nt,lt.width,lt.height,0,gt,Bt,null));else if(E.isDataTexture)if(jt.length>0){N&&pt&&e.texStorage2D(i.TEXTURE_2D,Dt,Nt,jt[0].width,jt[0].height);for(let ft=0,st=jt.length;ft<st;ft++)yt=jt[ft],N?_t&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,yt.width,yt.height,gt,Bt,yt.data):e.texImage2D(i.TEXTURE_2D,ft,Nt,yt.width,yt.height,0,gt,Bt,yt.data);E.generateMipmaps=!1}else N?(pt&&e.texStorage2D(i.TEXTURE_2D,Dt,Nt,lt.width,lt.height),_t&&qt(E,lt,gt,Bt)):e.texImage2D(i.TEXTURE_2D,0,Nt,lt.width,lt.height,0,gt,Bt,lt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){N&&pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Dt,Nt,jt[0].width,jt[0].height,lt.depth);for(let ft=0,st=jt.length;ft<st;ft++)if(yt=jt[ft],E.format!==wn)if(gt!==null)if(N){if(_t)if(E.layerUpdates.size>0){const Ut=Gu(yt.width,yt.height,E.format,E.type);for(const $t of E.layerUpdates){const de=yt.data.subarray($t*Ut/yt.data.BYTES_PER_ELEMENT,($t+1)*Ut/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,$t,yt.width,yt.height,1,gt,de)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,yt.width,yt.height,lt.depth,gt,yt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ft,Nt,yt.width,yt.height,lt.depth,0,yt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?_t&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,yt.width,yt.height,lt.depth,gt,Bt,yt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ft,Nt,yt.width,yt.height,lt.depth,0,gt,Bt,yt.data)}else{N&&pt&&e.texStorage2D(i.TEXTURE_2D,Dt,Nt,jt[0].width,jt[0].height);for(let ft=0,st=jt.length;ft<st;ft++)yt=jt[ft],E.format!==wn?gt!==null?N?_t&&e.compressedTexSubImage2D(i.TEXTURE_2D,ft,0,0,yt.width,yt.height,gt,yt.data):e.compressedTexImage2D(i.TEXTURE_2D,ft,Nt,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?_t&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,yt.width,yt.height,gt,Bt,yt.data):e.texImage2D(i.TEXTURE_2D,ft,Nt,yt.width,yt.height,0,gt,Bt,yt.data)}else if(E.isDataArrayTexture)if(N){if(pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Dt,Nt,lt.width,lt.height,lt.depth),_t)if(E.layerUpdates.size>0){const ft=Gu(lt.width,lt.height,E.format,E.type);for(const st of E.layerUpdates){const Ut=lt.data.subarray(st*ft/lt.data.BYTES_PER_ELEMENT,(st+1)*ft/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,st,lt.width,lt.height,1,gt,Bt,Ut)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,gt,Bt,lt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Nt,lt.width,lt.height,lt.depth,0,gt,Bt,lt.data);else if(E.isData3DTexture)N?(pt&&e.texStorage3D(i.TEXTURE_3D,Dt,Nt,lt.width,lt.height,lt.depth),_t&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,gt,Bt,lt.data)):e.texImage3D(i.TEXTURE_3D,0,Nt,lt.width,lt.height,lt.depth,0,gt,Bt,lt.data);else if(E.isFramebufferTexture){if(pt)if(N)e.texStorage2D(i.TEXTURE_2D,Dt,Nt,lt.width,lt.height);else{let ft=lt.width,st=lt.height;for(let Ut=0;Ut<Dt;Ut++)e.texImage2D(i.TEXTURE_2D,Ut,Nt,ft,st,0,gt,Bt,null),ft>>=1,st>>=1}}else if(jt.length>0){if(N&&pt){const ft=Mt(jt[0]);e.texStorage2D(i.TEXTURE_2D,Dt,Nt,ft.width,ft.height)}for(let ft=0,st=jt.length;ft<st;ft++)yt=jt[ft],N?_t&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,gt,Bt,yt):e.texImage2D(i.TEXTURE_2D,ft,Nt,gt,Bt,yt);E.generateMipmaps=!1}else if(N){if(pt){const ft=Mt(lt);e.texStorage2D(i.TEXTURE_2D,Dt,Nt,ft.width,ft.height)}_t&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,gt,Bt,lt)}else e.texImage2D(i.TEXTURE_2D,0,Nt,gt,Bt,lt);m(E)&&p(X),At.__version=J.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function nt(C,E,z){if(E.image.length!==6)return;const X=Wt(C,E),rt=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+z);const J=n.get(rt);if(rt.version!==J.__version||X===!0){e.activeTexture(i.TEXTURE0+z);const At=ee.getPrimaries(ee.workingColorSpace),mt=E.colorSpace===hi?null:ee.getPrimaries(E.colorSpace),Ct=E.colorSpace===hi||At===mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);const Lt=E.isCompressedTexture||E.image[0].isCompressedTexture,lt=E.image[0]&&E.image[0].isDataTexture,gt=[];for(let st=0;st<6;st++)!Lt&&!lt?gt[st]=v(E.image[st],!0,r.maxCubemapSize):gt[st]=lt?E.image[st].image:E.image[st],gt[st]=Et(E,gt[st]);const Bt=gt[0],Nt=s.convert(E.format,E.colorSpace),yt=s.convert(E.type),jt=_(E.internalFormat,Nt,yt,E.colorSpace),N=E.isVideoTexture!==!0,pt=J.__version===void 0||X===!0,_t=rt.dataReady;let Dt=R(E,Bt);wt(i.TEXTURE_CUBE_MAP,E);let ft;if(Lt){N&&pt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Dt,jt,Bt.width,Bt.height);for(let st=0;st<6;st++){ft=gt[st].mipmaps;for(let Ut=0;Ut<ft.length;Ut++){const $t=ft[Ut];E.format!==wn?Nt!==null?N?_t&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Ut,0,0,$t.width,$t.height,Nt,$t.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Ut,jt,$t.width,$t.height,0,$t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Ut,0,0,$t.width,$t.height,Nt,yt,$t.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Ut,jt,$t.width,$t.height,0,Nt,yt,$t.data)}}}else{if(ft=E.mipmaps,N&&pt){ft.length>0&&Dt++;const st=Mt(gt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Dt,jt,st.width,st.height)}for(let st=0;st<6;st++)if(lt){N?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,gt[st].width,gt[st].height,Nt,yt,gt[st].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,jt,gt[st].width,gt[st].height,0,Nt,yt,gt[st].data);for(let Ut=0;Ut<ft.length;Ut++){const de=ft[Ut].image[st].image;N?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Ut+1,0,0,de.width,de.height,Nt,yt,de.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Ut+1,jt,de.width,de.height,0,Nt,yt,de.data)}}else{N?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,Nt,yt,gt[st]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,jt,Nt,yt,gt[st]);for(let Ut=0;Ut<ft.length;Ut++){const $t=ft[Ut];N?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Ut+1,0,0,Nt,yt,$t.image[st]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Ut+1,jt,Nt,yt,$t.image[st])}}}m(E)&&p(i.TEXTURE_CUBE_MAP),J.__version=rt.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function k(C,E,z,X,rt,J){const At=s.convert(z.format,z.colorSpace),mt=s.convert(z.type),Ct=_(z.internalFormat,At,mt,z.colorSpace),Lt=n.get(E),lt=n.get(z);if(lt.__renderTarget=E,!Lt.__hasExternalTextures){const gt=Math.max(1,E.width>>J),Bt=Math.max(1,E.height>>J);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,J,Ct,gt,Bt,E.depth,0,At,mt,null):e.texImage2D(rt,J,Ct,gt,Bt,0,At,mt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),it(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,X,rt,lt.__webglTexture,0,at(E)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,X,rt,lt.__webglTexture,J),e.bindFramebuffer(i.FRAMEBUFFER,null)}function q(C,E,z){if(i.bindRenderbuffer(i.RENDERBUFFER,C),E.depthBuffer){const X=E.depthTexture,rt=X&&X.isDepthTexture?X.type:null,J=x(E.stencilBuffer,rt),At=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=at(E);it(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt,J,E.width,E.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt,J,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,J,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,At,i.RENDERBUFFER,C)}else{const X=E.textures;for(let rt=0;rt<X.length;rt++){const J=X[rt],At=s.convert(J.format,J.colorSpace),mt=s.convert(J.type),Ct=_(J.internalFormat,At,mt,J.colorSpace),Lt=at(E);z&&it(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt,Ct,E.width,E.height):it(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Lt,Ct,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Ct,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ot(C,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const X=n.get(E.depthTexture);X.__renderTarget=E,(!X.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),F(E.depthTexture,0);const rt=X.__webglTexture,J=at(E);if(E.depthTexture.format===Zr)it(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0);else if(E.depthTexture.format===jr)it(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function Tt(C){const E=n.get(C),z=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){const X=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),X){const rt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,X.removeEventListener("dispose",rt)};X.addEventListener("dispose",rt),E.__depthDisposeCallback=rt}E.__boundDepthTexture=X}if(C.depthTexture&&!E.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");const X=C.texture.mipmaps;X&&X.length>0?ot(E.__webglFramebuffer[0],C):ot(E.__webglFramebuffer,C)}else if(z){E.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[X]),E.__webglDepthbuffer[X]===void 0)E.__webglDepthbuffer[X]=i.createRenderbuffer(),q(E.__webglDepthbuffer[X],C,!1);else{const rt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=E.__webglDepthbuffer[X];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,J)}}else{const X=C.texture.mipmaps;if(X&&X.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),q(E.__webglDepthbuffer,C,!1);else{const rt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,J)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Rt(C,E,z){const X=n.get(C);E!==void 0&&k(X.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Tt(C)}function D(C){const E=C.texture,z=n.get(C),X=n.get(E);C.addEventListener("dispose",P);const rt=C.textures,J=C.isWebGLCubeRenderTarget===!0,At=rt.length>1;if(At||(X.__webglTexture===void 0&&(X.__webglTexture=i.createTexture()),X.__version=E.version,o.memory.textures++),J){z.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(E.mipmaps&&E.mipmaps.length>0){z.__webglFramebuffer[mt]=[];for(let Ct=0;Ct<E.mipmaps.length;Ct++)z.__webglFramebuffer[mt][Ct]=i.createFramebuffer()}else z.__webglFramebuffer[mt]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){z.__webglFramebuffer=[];for(let mt=0;mt<E.mipmaps.length;mt++)z.__webglFramebuffer[mt]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(At)for(let mt=0,Ct=rt.length;mt<Ct;mt++){const Lt=n.get(rt[mt]);Lt.__webglTexture===void 0&&(Lt.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&it(C)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let mt=0;mt<rt.length;mt++){const Ct=rt[mt];z.__webglColorRenderbuffer[mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[mt]);const Lt=s.convert(Ct.format,Ct.colorSpace),lt=s.convert(Ct.type),gt=_(Ct.internalFormat,Lt,lt,Ct.colorSpace,C.isXRRenderTarget===!0),Bt=at(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt,gt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,z.__webglColorRenderbuffer[mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),q(z.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture),wt(i.TEXTURE_CUBE_MAP,E);for(let mt=0;mt<6;mt++)if(E.mipmaps&&E.mipmaps.length>0)for(let Ct=0;Ct<E.mipmaps.length;Ct++)k(z.__webglFramebuffer[mt][Ct],C,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Ct);else k(z.__webglFramebuffer[mt],C,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);m(E)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(At){for(let mt=0,Ct=rt.length;mt<Ct;mt++){const Lt=rt[mt],lt=n.get(Lt);let gt=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(gt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(gt,lt.__webglTexture),wt(gt,Lt),k(z.__webglFramebuffer,C,Lt,i.COLOR_ATTACHMENT0+mt,gt,0),m(Lt)&&p(gt)}e.unbindTexture()}else{let mt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(mt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(mt,X.__webglTexture),wt(mt,E),E.mipmaps&&E.mipmaps.length>0)for(let Ct=0;Ct<E.mipmaps.length;Ct++)k(z.__webglFramebuffer[Ct],C,E,i.COLOR_ATTACHMENT0,mt,Ct);else k(z.__webglFramebuffer,C,E,i.COLOR_ATTACHMENT0,mt,0);m(E)&&p(mt),e.unbindTexture()}C.depthBuffer&&Tt(C)}function Q(C){const E=C.textures;for(let z=0,X=E.length;z<X;z++){const rt=E[z];if(m(rt)){const J=M(C),At=n.get(rt).__webglTexture;e.bindTexture(J,At),p(J),e.unbindTexture()}}}const Y=[],j=[];function K(C){if(C.samples>0){if(it(C)===!1){const E=C.textures,z=C.width,X=C.height;let rt=i.COLOR_BUFFER_BIT;const J=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=n.get(C),mt=E.length>1;if(mt)for(let Lt=0;Lt<E.length;Lt++)e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer);const Ct=C.texture.mipmaps;Ct&&Ct.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let Lt=0;Lt<E.length;Lt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),mt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,At.__webglColorRenderbuffer[Lt]);const lt=n.get(E[Lt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,lt,0)}i.blitFramebuffer(0,0,z,X,0,0,z,X,rt,i.NEAREST),c===!0&&(Y.length=0,j.length=0,Y.push(i.COLOR_ATTACHMENT0+Lt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Y.push(J),j.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,j)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Y))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),mt)for(let Lt=0;Lt<E.length;Lt++){e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,At.__webglColorRenderbuffer[Lt]);const lt=n.get(E[Lt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.TEXTURE_2D,lt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){const E=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function at(C){return Math.min(r.maxSamples,C.samples)}function it(C){const E=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function W(C){const E=o.render.frame;u.get(C)!==E&&(u.set(C,E),C.update())}function Et(C,E){const z=C.colorSpace,X=C.format,rt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||z!==or&&z!==hi&&(ee.getTransfer(z)===ae?(X!==wn||rt!==In)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),E}function Mt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=L,this.setTexture2D=F,this.setTexture2DArray=B,this.setTexture3D=tt,this.setTextureCube=G,this.rebindTextures=Rt,this.setupRenderTarget=D,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=K,this.setupDepthRenderbuffer=Tt,this.setupFrameBufferTexture=k,this.useMultisampledRTT=it}function tv(i,t){function e(n,r=hi){let s;const o=ee.getTransfer(r);if(n===In)return i.UNSIGNED_BYTE;if(n===xa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ma)return i.UNSIGNED_SHORT_5_5_5_1;if(n===El)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===bl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===yl)return i.BYTE;if(n===Sl)return i.SHORT;if(n===qr)return i.UNSIGNED_SHORT;if(n===_a)return i.INT;if(n===Ii)return i.UNSIGNED_INT;if(n===Un)return i.FLOAT;if(n===Yr)return i.HALF_FLOAT;if(n===wl)return i.ALPHA;if(n===Tl)return i.RGB;if(n===wn)return i.RGBA;if(n===Zr)return i.DEPTH_COMPONENT;if(n===jr)return i.DEPTH_STENCIL;if(n===Jr)return i.RED;if(n===ya)return i.RED_INTEGER;if(n===Al)return i.RG;if(n===Sa)return i.RG_INTEGER;if(n===Ea)return i.RGBA_INTEGER;if(n===Ws||n===Xs||n===qs||n===Ys)if(o===ae)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ws)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Xs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ys)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ws)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Xs)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qs)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ys)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ba||n===wa||n===Ta||n===Aa)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===ba)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wa)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ta)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Aa)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ra||n===Ca||n===Pa)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ra||n===Ca)return o===ae?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Pa)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===La||n===Da||n===Ia||n===Ua||n===Na||n===Fa||n===Oa||n===Ba||n===za||n===Va||n===Ha||n===ka||n===Ga||n===Wa)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===La)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Da)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ia)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ua)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Na)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fa)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Oa)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ba)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===za)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Va)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ha)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ka)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ga)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Wa)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Xa||n===qa||n===Ya)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Xa)return o===ae?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===qa)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ya)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$a||n===Za||n===ja||n===Ja)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===$a)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Za)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ja)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ja)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===$r?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const ev=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,nv=`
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

}`;class iv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Mu(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ve({vertexShader:ev,fragmentShader:nv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new me(new Wi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class rv extends cr{constructor(t,e){super();const n=this;let r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,d=null,f=null,g=null;const v=typeof XRWebGLBinding<"u",m=new iv,p={},M=e.getContextAttributes();let _=null,x=null;const R=[],A=[],P=new ut;let b=null;const S=new sn;S.viewport=new he;const y=new sn;y.viewport=new he;const T=[S,y],L=new sm;let O=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let nt=R[et];return nt===void 0&&(nt=new Mc,R[et]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(et){let nt=R[et];return nt===void 0&&(nt=new Mc,R[et]=nt),nt.getGripSpace()},this.getHand=function(et){let nt=R[et];return nt===void 0&&(nt=new Mc,R[et]=nt),nt.getHandSpace()};function F(et){const nt=A.indexOf(et.inputSource);if(nt===-1)return;const k=R[nt];k!==void 0&&(k.update(et.inputSource,et.frame,l||o),k.dispatchEvent({type:et.type,data:et.inputSource}))}function B(){r.removeEventListener("select",F),r.removeEventListener("selectstart",F),r.removeEventListener("selectend",F),r.removeEventListener("squeeze",F),r.removeEventListener("squeezestart",F),r.removeEventListener("squeezeend",F),r.removeEventListener("end",B),r.removeEventListener("inputsourceschange",tt);for(let et=0;et<R.length;et++){const nt=A[et];nt!==null&&(A[et]=null,R[et].disconnect(nt))}O=null,U=null,m.reset();for(const et in p)delete p[et];t.setRenderTarget(_),f=null,d=null,h=null,r=null,x=null,qt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){s=et,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){a=et,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(et){l=et},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(r,e)),h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(et){if(r=et,r!==null){if(_=t.getRenderTarget(),r.addEventListener("select",F),r.addEventListener("selectstart",F),r.addEventListener("selectend",F),r.addEventListener("squeeze",F),r.addEventListener("squeezestart",F),r.addEventListener("squeezeend",F),r.addEventListener("end",B),r.addEventListener("inputsourceschange",tt),M.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(P),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let k=null,q=null,ot=null;M.depth&&(ot=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,k=M.stencil?jr:Zr,q=M.stencil?$r:Ii);const Tt={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(Tt),r.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new fi(d.textureWidth,d.textureHeight,{format:wn,type:In,depthTexture:new xu(d.textureWidth,d.textureHeight,q,void 0,void 0,void 0,void 0,void 0,void 0,k),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const k={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,e,k),r.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new fi(f.framebufferWidth,f.framebufferHeight,{format:wn,type:In,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),qt.setContext(r),qt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function tt(et){for(let nt=0;nt<et.removed.length;nt++){const k=et.removed[nt],q=A.indexOf(k);q>=0&&(A[q]=null,R[q].disconnect(k))}for(let nt=0;nt<et.added.length;nt++){const k=et.added[nt];let q=A.indexOf(k);if(q===-1){for(let Tt=0;Tt<R.length;Tt++)if(Tt>=A.length){A.push(k),q=Tt;break}else if(A[Tt]===null){A[Tt]=k,q=Tt;break}if(q===-1)break}const ot=R[q];ot&&ot.connect(k)}}const G=new I,ct=new I;function ht(et,nt,k){G.setFromMatrixPosition(nt.matrixWorld),ct.setFromMatrixPosition(k.matrixWorld);const q=G.distanceTo(ct),ot=nt.projectionMatrix.elements,Tt=k.projectionMatrix.elements,Rt=ot[14]/(ot[10]-1),D=ot[14]/(ot[10]+1),Q=(ot[9]+1)/ot[5],Y=(ot[9]-1)/ot[5],j=(ot[8]-1)/ot[0],K=(Tt[8]+1)/Tt[0],at=Rt*j,it=Rt*K,W=q/(-j+K),Et=W*-j;if(nt.matrixWorld.decompose(et.position,et.quaternion,et.scale),et.translateX(Et),et.translateZ(W),et.matrixWorld.compose(et.position,et.quaternion,et.scale),et.matrixWorldInverse.copy(et.matrixWorld).invert(),ot[10]===-1)et.projectionMatrix.copy(nt.projectionMatrix),et.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{const Mt=Rt+W,C=D+W,E=at-Et,z=it+(q-Et),X=Q*D/C*Mt,rt=Y*D/C*Mt;et.projectionMatrix.makePerspective(E,z,X,rt,Mt,C),et.projectionMatrixInverse.copy(et.projectionMatrix).invert()}}function vt(et,nt){nt===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(nt.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(r===null)return;let nt=et.near,k=et.far;m.texture!==null&&(m.depthNear>0&&(nt=m.depthNear),m.depthFar>0&&(k=m.depthFar)),L.near=y.near=S.near=nt,L.far=y.far=S.far=k,(O!==L.near||U!==L.far)&&(r.updateRenderState({depthNear:L.near,depthFar:L.far}),O=L.near,U=L.far),L.layers.mask=et.layers.mask|6,S.layers.mask=L.layers.mask&3,y.layers.mask=L.layers.mask&5;const q=et.parent,ot=L.cameras;vt(L,q);for(let Tt=0;Tt<ot.length;Tt++)vt(ot[Tt],q);ot.length===2?ht(L,S,y):L.projectionMatrix.copy(S.projectionMatrix),wt(et,L,q)};function wt(et,nt,k){k===null?et.matrix.copy(nt.matrixWorld):(et.matrix.copy(k.matrixWorld),et.matrix.invert(),et.matrix.multiply(nt.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(nt.projectionMatrix),et.projectionMatrixInverse.copy(nt.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=Qr*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(et){c=et,d!==null&&(d.fixedFoveation=et),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=et)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(et){return p[et]};let Wt=null;function Yt(et,nt){if(u=nt.getViewerPose(l||o),g=nt,u!==null){const k=u.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let q=!1;k.length!==L.cameras.length&&(L.cameras.length=0,q=!0);for(let D=0;D<k.length;D++){const Q=k[D];let Y=null;if(f!==null)Y=f.getViewport(Q);else{const K=h.getViewSubImage(d,Q);Y=K.viewport,D===0&&(t.setRenderTargetTextures(x,K.colorTexture,K.depthStencilTexture),t.setRenderTarget(x))}let j=T[D];j===void 0&&(j=new sn,j.layers.enable(D),j.viewport=new he,T[D]=j),j.matrix.fromArray(Q.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(Q.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(Y.x,Y.y,Y.width,Y.height),D===0&&(L.matrix.copy(j.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),q===!0&&L.cameras.push(j)}const ot=r.enabledFeatures;if(ot&&ot.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){h=n.getBinding();const D=h.getDepthInformation(k[0]);D&&D.isValid&&D.texture&&m.init(D,r.renderState)}if(ot&&ot.includes("camera-access")&&v){t.state.unbindTexture(),h=n.getBinding();for(let D=0;D<k.length;D++){const Q=k[D].camera;if(Q){let Y=p[Q];Y||(Y=new Mu,p[Q]=Y);const j=h.getCameraImage(Q);Y.sourceTexture=j}}}}for(let k=0;k<R.length;k++){const q=A[k],ot=R[k];q!==null&&ot!==void 0&&ot.update(q,nt,l||o)}Wt&&Wt(et,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),g=null}const qt=new Wu;qt.setAnimationLoop(Yt),this.setAnimationLoop=function(et){Wt=et},this.dispose=function(){}}}const $i=new rn,sv=new te;function ov(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,iu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,M,_,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),h(m,p)):p.isMeshPhongMaterial?(s(m,p),u(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),v(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,M,_):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ge&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ge&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const M=t.get(p),_=M.envMap,x=M.envMapRotation;_&&(m.envMap.value=_,$i.copy(x),$i.x*=-1,$i.y*=-1,$i.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&($i.y*=-1,$i.z*=-1),m.envMapRotation.value.setFromMatrix4(sv.makeRotationFromEuler($i)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,M,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=_*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ge&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function av(i,t,e,n){let r={},s={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,_){const x=_.program;n.uniformBlockBinding(M,x)}function l(M,_){let x=r[M.id];x===void 0&&(g(M),x=u(M),r[M.id]=x,M.addEventListener("dispose",m));const R=_.program;n.updateUBOMapping(M,R);const A=t.render.frame;s[M.id]!==A&&(d(M),s[M.id]=A)}function u(M){const _=h();M.__bindingPointIndex=_;const x=i.createBuffer(),R=M.__size,A=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,R,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,x),x}function h(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const _=r[M.id],x=M.uniforms,R=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let A=0,P=x.length;A<P;A++){const b=Array.isArray(x[A])?x[A]:[x[A]];for(let S=0,y=b.length;S<y;S++){const T=b[S];if(f(T,A,S,R)===!0){const L=T.__offset,O=Array.isArray(T.value)?T.value:[T.value];let U=0;for(let F=0;F<O.length;F++){const B=O[F],tt=v(B);typeof B=="number"||typeof B=="boolean"?(T.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,L+U,T.__data)):B.isMatrix3?(T.__data[0]=B.elements[0],T.__data[1]=B.elements[1],T.__data[2]=B.elements[2],T.__data[3]=0,T.__data[4]=B.elements[3],T.__data[5]=B.elements[4],T.__data[6]=B.elements[5],T.__data[7]=0,T.__data[8]=B.elements[6],T.__data[9]=B.elements[7],T.__data[10]=B.elements[8],T.__data[11]=0):(B.toArray(T.__data,U),U+=tt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,_,x,R){const A=M.value,P=_+"_"+x;if(R[P]===void 0)return typeof A=="number"||typeof A=="boolean"?R[P]=A:R[P]=A.clone(),!0;{const b=R[P];if(typeof A=="number"||typeof A=="boolean"){if(b!==A)return R[P]=A,!0}else if(b.equals(A)===!1)return b.copy(A),!0}return!1}function g(M){const _=M.uniforms;let x=0;const R=16;for(let P=0,b=_.length;P<b;P++){const S=Array.isArray(_[P])?_[P]:[_[P]];for(let y=0,T=S.length;y<T;y++){const L=S[y],O=Array.isArray(L.value)?L.value:[L.value];for(let U=0,F=O.length;U<F;U++){const B=O[U],tt=v(B),G=x%R,ct=G%tt.boundary,ht=G+ct;x+=ct,ht!==0&&R-ht<tt.storage&&(x+=R-ht),L.__data=new Float32Array(tt.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=x,x+=tt.storage}}}const A=x%R;return A>0&&(x+=R-A),M.__size=x,M.__cache={},this}function v(M){const _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=48,_.storage=48):M.isMatrix4?(_.boundary=64,_.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),_}function m(M){const _=M.target;_.removeEventListener("dispose",m);const x=o.indexOf(_.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(r[_.id]),delete r[_.id],delete s[_.id]}function p(){for(const M in r)i.deleteBuffer(r[M]);o=[],r={},s={}}return{bind:c,update:l,dispose:p}}class cv{constructor(t={}){const{canvas:e=Hd(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const M=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let R=!1;this._outputColorSpace=un;let A=0,P=0,b=null,S=-1,y=null;const T=new he,L=new he;let O=null;const U=new Vt(0);let F=0,B=e.width,tt=e.height,G=1,ct=null,ht=null;const vt=new he(0,0,B,tt),wt=new he(0,0,B,tt);let Wt=!1;const Yt=new Ec;let qt=!1,et=!1;const nt=new te,k=new I,q=new he,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Tt=!1;function Rt(){return b===null?G:1}let D=n;function Q(w,V){return e.getContext(w,V)}try{const w={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ra}`),e.addEventListener("webglcontextlost",_t,!1),e.addEventListener("webglcontextrestored",Dt,!1),e.addEventListener("webglcontextcreationerror",ft,!1),D===null){const V="webgl2";if(D=Q(V,w),D===null)throw Q(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Y,j,K,at,it,W,Et,Mt,C,E,z,X,rt,J,At,mt,Ct,Lt,lt,gt,Bt,Nt,yt,jt;function N(){Y=new _g(D),Y.init(),Nt=new tv(D,Y),j=new hg(D,Y,t,Nt),K=new K1(D,Y),j.reversedDepthBuffer&&d&&K.buffers.depth.setReversed(!0),at=new yg(D),it=new z1,W=new Q1(D,Y,K,it,j,Nt,at),Et=new dg(x),Mt=new vg(x),C=new am(D),yt=new lg(D,C),E=new xg(D,C,at,yt),z=new Eg(D,E,C,at),lt=new Sg(D,j,W),mt=new fg(it),X=new B1(x,Et,Mt,Y,j,yt,mt),rt=new ov(x,it),J=new H1,At=new Y1(Y),Lt=new cg(x,Et,Mt,K,z,f,c),Ct=new j1(x,z,j),jt=new av(D,at,j,K),gt=new ug(D,Y,at),Bt=new Mg(D,Y,at),at.programs=X.programs,x.capabilities=j,x.extensions=Y,x.properties=it,x.renderLists=J,x.shadowMap=Ct,x.state=K,x.info=at}N();const pt=new rv(x,D);this.xr=pt,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const w=Y.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Y.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(w){w!==void 0&&(G=w,this.setSize(B,tt,!1))},this.getSize=function(w){return w.set(B,tt)},this.setSize=function(w,V,$=!0){if(pt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=w,tt=V,e.width=Math.floor(w*G),e.height=Math.floor(V*G),$===!0&&(e.style.width=w+"px",e.style.height=V+"px"),this.setViewport(0,0,w,V)},this.getDrawingBufferSize=function(w){return w.set(B*G,tt*G).floor()},this.setDrawingBufferSize=function(w,V,$){B=w,tt=V,G=$,e.width=Math.floor(w*$),e.height=Math.floor(V*$),this.setViewport(0,0,w,V)},this.getCurrentViewport=function(w){return w.copy(T)},this.getViewport=function(w){return w.copy(vt)},this.setViewport=function(w,V,$,Z){w.isVector4?vt.set(w.x,w.y,w.z,w.w):vt.set(w,V,$,Z),K.viewport(T.copy(vt).multiplyScalar(G).round())},this.getScissor=function(w){return w.copy(wt)},this.setScissor=function(w,V,$,Z){w.isVector4?wt.set(w.x,w.y,w.z,w.w):wt.set(w,V,$,Z),K.scissor(L.copy(wt).multiplyScalar(G).round())},this.getScissorTest=function(){return Wt},this.setScissorTest=function(w){K.setScissorTest(Wt=w)},this.setOpaqueSort=function(w){ct=w},this.setTransparentSort=function(w){ht=w},this.getClearColor=function(w){return w.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor(...arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha(...arguments)},this.clear=function(w=!0,V=!0,$=!0){let Z=0;if(w){let H=!1;if(b!==null){const dt=b.texture.format;H=dt===Ea||dt===Sa||dt===ya}if(H){const dt=b.texture.type,St=dt===In||dt===Ii||dt===qr||dt===$r||dt===xa||dt===Ma,It=Lt.getClearColor(),Pt=Lt.getClearAlpha(),kt=It.r,Xt=It.g,zt=It.b;St?(g[0]=kt,g[1]=Xt,g[2]=zt,g[3]=Pt,D.clearBufferuiv(D.COLOR,0,g)):(v[0]=kt,v[1]=Xt,v[2]=zt,v[3]=Pt,D.clearBufferiv(D.COLOR,0,v))}else Z|=D.COLOR_BUFFER_BIT}V&&(Z|=D.DEPTH_BUFFER_BIT),$&&(Z|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",_t,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),Lt.dispose(),J.dispose(),At.dispose(),it.dispose(),Et.dispose(),Mt.dispose(),z.dispose(),yt.dispose(),jt.dispose(),X.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",Wn),pt.removeEventListener("sessionend",ef),Qi.stop()};function _t(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Dt(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const w=at.autoReset,V=Ct.enabled,$=Ct.autoUpdate,Z=Ct.needsUpdate,H=Ct.type;N(),at.autoReset=w,Ct.enabled=V,Ct.autoUpdate=$,Ct.needsUpdate=Z,Ct.type=H}function ft(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function st(w){const V=w.target;V.removeEventListener("dispose",st),Ut(V)}function Ut(w){$t(w),it.remove(w)}function $t(w){const V=it.get(w).programs;V!==void 0&&(V.forEach(function($){X.releaseProgram($)}),w.isShaderMaterial&&X.releaseShaderCache(w))}this.renderBufferDirect=function(w,V,$,Z,H,dt){V===null&&(V=ot);const St=H.isMesh&&H.matrixWorld.determinant()<0,It=k_(w,V,$,Z,H);K.setMaterial(Z,St);let Pt=$.index,kt=1;if(Z.wireframe===!0){if(Pt=E.getWireframeAttribute($),Pt===void 0)return;kt=2}const Xt=$.drawRange,zt=$.attributes.position;let Qt=Xt.start*kt,le=(Xt.start+Xt.count)*kt;dt!==null&&(Qt=Math.max(Qt,dt.start*kt),le=Math.min(le,(dt.start+dt.count)*kt)),Pt!==null?(Qt=Math.max(Qt,0),le=Math.min(le,Pt.count)):zt!=null&&(Qt=Math.max(Qt,0),le=Math.min(le,zt.count));const Ae=le-Qt;if(Ae<0||Ae===1/0)return;yt.setup(H,Z,It,$,Pt);let Me,ue=gt;if(Pt!==null&&(Me=C.get(Pt),ue=Bt,ue.setIndex(Me)),H.isMesh)Z.wireframe===!0?(K.setLineWidth(Z.wireframeLinewidth*Rt()),ue.setMode(D.LINES)):ue.setMode(D.TRIANGLES);else if(H.isLine){let Ht=Z.linewidth;Ht===void 0&&(Ht=1),K.setLineWidth(Ht*Rt()),H.isLineSegments?ue.setMode(D.LINES):H.isLineLoop?ue.setMode(D.LINE_LOOP):ue.setMode(D.LINE_STRIP)}else H.isPoints?ue.setMode(D.POINTS):H.isSprite&&ue.setMode(D.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)es("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ue.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(Y.get("WEBGL_multi_draw"))ue.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const Ht=H._multiDrawStarts,be=H._multiDrawCounts,ne=H._multiDrawCount,_n=Pt?C.get(Pt).bytesPerElement:1,Wr=it.get(Z).currentProgram.getUniforms();for(let xn=0;xn<ne;xn++)Wr.setValue(D,"_gl_DrawID",xn),ue.render(Ht[xn]/_n,be[xn])}else if(H.isInstancedMesh)ue.renderInstances(Qt,Ae,H.count);else if($.isInstancedBufferGeometry){const Ht=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,be=Math.min($.instanceCount,Ht);ue.renderInstances(Qt,Ae,be)}else ue.render(Qt,Ae)};function de(w,V,$){w.transparent===!0&&w.side===Ne&&w.forceSinglePass===!1?(w.side=Ge,w.needsUpdate=!0,ia(w,V,$),w.side=ci,w.needsUpdate=!0,ia(w,V,$),w.side=Ne):ia(w,V,$)}this.compile=function(w,V,$=null){$===null&&($=w),p=At.get($),p.init(V),_.push(p),$.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),w!==$&&w.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();const Z=new Set;return w.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const dt=H.material;if(dt)if(Array.isArray(dt))for(let St=0;St<dt.length;St++){const It=dt[St];de(It,$,H),Z.add(It)}else de(dt,$,H),Z.add(dt)}),p=_.pop(),Z},this.compileAsync=function(w,V,$=null){const Z=this.compile(w,V,$);return new Promise(H=>{function dt(){if(Z.forEach(function(St){it.get(St).currentProgram.isReady()&&Z.delete(St)}),Z.size===0){H(w);return}setTimeout(dt,10)}Y.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let oe=null;function ai(w){oe&&oe(w)}function Wn(){Qi.stop()}function ef(){Qi.start()}const Qi=new Wu;Qi.setAnimationLoop(ai),typeof self<"u"&&Qi.setContext(self),this.setAnimationLoop=function(w){oe=w,pt.setAnimationLoop(w),w===null?Qi.stop():Qi.start()},pt.addEventListener("sessionstart",Wn),pt.addEventListener("sessionend",ef),this.render=function(w,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(V),V=pt.getCamera()),w.isScene===!0&&w.onBeforeRender(x,w,V,b),p=At.get(w,_.length),p.init(V),_.push(p),nt.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),Yt.setFromProjectionMatrix(nt,Nn,V.reversedDepth),et=this.localClippingEnabled,qt=mt.init(this.clippingPlanes,et),m=J.get(w,M.length),m.init(),M.push(m),pt.enabled===!0&&pt.isPresenting===!0){const dt=x.xr.getDepthSensingMesh();dt!==null&&hl(dt,V,-1/0,x.sortObjects)}hl(w,V,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(ct,ht),Tt=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,Tt&&Lt.addToRenderList(m,w),this.info.render.frame++,qt===!0&&mt.beginShadows();const $=p.state.shadowsArray;Ct.render($,w,V),qt===!0&&mt.endShadows(),this.info.autoReset===!0&&this.info.reset();const Z=m.opaque,H=m.transmissive;if(p.setupLights(),V.isArrayCamera){const dt=V.cameras;if(H.length>0)for(let St=0,It=dt.length;St<It;St++){const Pt=dt[St];rf(Z,H,w,Pt)}Tt&&Lt.render(w);for(let St=0,It=dt.length;St<It;St++){const Pt=dt[St];nf(m,w,Pt,Pt.viewport)}}else H.length>0&&rf(Z,H,w,V),Tt&&Lt.render(w),nf(m,w,V);b!==null&&P===0&&(W.updateMultisampleRenderTarget(b),W.updateRenderTargetMipmap(b)),w.isScene===!0&&w.onAfterRender(x,w,V),yt.resetDefaultState(),S=-1,y=null,_.pop(),_.length>0?(p=_[_.length-1],qt===!0&&mt.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function hl(w,V,$,Z){if(w.visible===!1)return;if(w.layers.test(V.layers)){if(w.isGroup)$=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(V);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Yt.intersectsSprite(w)){Z&&q.setFromMatrixPosition(w.matrixWorld).applyMatrix4(nt);const St=z.update(w),It=w.material;It.visible&&m.push(w,St,It,$,q.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Yt.intersectsObject(w))){const St=z.update(w),It=w.material;if(Z&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),q.copy(w.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),q.copy(St.boundingSphere.center)),q.applyMatrix4(w.matrixWorld).applyMatrix4(nt)),Array.isArray(It)){const Pt=St.groups;for(let kt=0,Xt=Pt.length;kt<Xt;kt++){const zt=Pt[kt],Qt=It[zt.materialIndex];Qt&&Qt.visible&&m.push(w,St,Qt,$,q.z,zt)}}else It.visible&&m.push(w,St,It,$,q.z,null)}}const dt=w.children;for(let St=0,It=dt.length;St<It;St++)hl(dt[St],V,$,Z)}function nf(w,V,$,Z){const H=w.opaque,dt=w.transmissive,St=w.transparent;p.setupLightsView($),qt===!0&&mt.setGlobalState(x.clippingPlanes,$),Z&&K.viewport(T.copy(Z)),H.length>0&&na(H,V,$),dt.length>0&&na(dt,V,$),St.length>0&&na(St,V,$),K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),K.setPolygonOffset(!1)}function rf(w,V,$,Z){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Z.id]===void 0&&(p.state.transmissionRenderTarget[Z.id]=new fi(1,1,{generateMipmaps:!0,type:Y.has("EXT_color_buffer_half_float")||Y.has("EXT_color_buffer_float")?Yr:In,minFilter:qn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ee.workingColorSpace}));const dt=p.state.transmissionRenderTarget[Z.id],St=Z.viewport||T;dt.setSize(St.z*x.transmissionResolutionScale,St.w*x.transmissionResolutionScale);const It=x.getRenderTarget(),Pt=x.getActiveCubeFace(),kt=x.getActiveMipmapLevel();x.setRenderTarget(dt),x.getClearColor(U),F=x.getClearAlpha(),F<1&&x.setClearColor(16777215,.5),x.clear(),Tt&&Lt.render($);const Xt=x.toneMapping;x.toneMapping=ui;const zt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),p.setupLightsView(Z),qt===!0&&mt.setGlobalState(x.clippingPlanes,Z),na(w,$,Z),W.updateMultisampleRenderTarget(dt),W.updateRenderTargetMipmap(dt),Y.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let le=0,Ae=V.length;le<Ae;le++){const Me=V[le],ue=Me.object,Ht=Me.geometry,be=Me.material,ne=Me.group;if(be.side===Ne&&ue.layers.test(Z.layers)){const _n=be.side;be.side=Ge,be.needsUpdate=!0,sf(ue,$,Z,Ht,be,ne),be.side=_n,be.needsUpdate=!0,Qt=!0}}Qt===!0&&(W.updateMultisampleRenderTarget(dt),W.updateRenderTargetMipmap(dt))}x.setRenderTarget(It,Pt,kt),x.setClearColor(U,F),zt!==void 0&&(Z.viewport=zt),x.toneMapping=Xt}function na(w,V,$){const Z=V.isScene===!0?V.overrideMaterial:null;for(let H=0,dt=w.length;H<dt;H++){const St=w[H],It=St.object,Pt=St.geometry,kt=St.group;let Xt=St.material;Xt.allowOverride===!0&&Z!==null&&(Xt=Z),It.layers.test($.layers)&&sf(It,V,$,Pt,Xt,kt)}}function sf(w,V,$,Z,H,dt){w.onBeforeRender(x,V,$,Z,H,dt),w.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),H.onBeforeRender(x,V,$,Z,w,dt),H.transparent===!0&&H.side===Ne&&H.forceSinglePass===!1?(H.side=Ge,H.needsUpdate=!0,x.renderBufferDirect($,V,Z,H,w,dt),H.side=ci,H.needsUpdate=!0,x.renderBufferDirect($,V,Z,H,w,dt),H.side=Ne):x.renderBufferDirect($,V,Z,H,w,dt),w.onAfterRender(x,V,$,Z,H,dt)}function ia(w,V,$){V.isScene!==!0&&(V=ot);const Z=it.get(w),H=p.state.lights,dt=p.state.shadowsArray,St=H.state.version,It=X.getParameters(w,H.state,dt,V,$),Pt=X.getProgramCacheKey(It);let kt=Z.programs;Z.environment=w.isMeshStandardMaterial?V.environment:null,Z.fog=V.fog,Z.envMap=(w.isMeshStandardMaterial?Mt:Et).get(w.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&w.envMap===null?V.environmentRotation:w.envMapRotation,kt===void 0&&(w.addEventListener("dispose",st),kt=new Map,Z.programs=kt);let Xt=kt.get(Pt);if(Xt!==void 0){if(Z.currentProgram===Xt&&Z.lightsStateVersion===St)return af(w,It),Xt}else It.uniforms=X.getUniforms(w),w.onBeforeCompile(It,x),Xt=X.acquireProgram(It,Pt),kt.set(Pt,Xt),Z.uniforms=It.uniforms;const zt=Z.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(zt.clippingPlanes=mt.uniform),af(w,It),Z.needsLights=W_(w),Z.lightsStateVersion=St,Z.needsLights&&(zt.ambientLightColor.value=H.state.ambient,zt.lightProbe.value=H.state.probe,zt.directionalLights.value=H.state.directional,zt.directionalLightShadows.value=H.state.directionalShadow,zt.spotLights.value=H.state.spot,zt.spotLightShadows.value=H.state.spotShadow,zt.rectAreaLights.value=H.state.rectArea,zt.ltc_1.value=H.state.rectAreaLTC1,zt.ltc_2.value=H.state.rectAreaLTC2,zt.pointLights.value=H.state.point,zt.pointLightShadows.value=H.state.pointShadow,zt.hemisphereLights.value=H.state.hemi,zt.directionalShadowMap.value=H.state.directionalShadowMap,zt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,zt.spotShadowMap.value=H.state.spotShadowMap,zt.spotLightMatrix.value=H.state.spotLightMatrix,zt.spotLightMap.value=H.state.spotLightMap,zt.pointShadowMap.value=H.state.pointShadowMap,zt.pointShadowMatrix.value=H.state.pointShadowMatrix),Z.currentProgram=Xt,Z.uniformsList=null,Xt}function of(w){if(w.uniformsList===null){const V=w.currentProgram.getUniforms();w.uniformsList=Uo.seqWithValue(V.seq,w.uniforms)}return w.uniformsList}function af(w,V){const $=it.get(w);$.outputColorSpace=V.outputColorSpace,$.batching=V.batching,$.batchingColor=V.batchingColor,$.instancing=V.instancing,$.instancingColor=V.instancingColor,$.instancingMorph=V.instancingMorph,$.skinning=V.skinning,$.morphTargets=V.morphTargets,$.morphNormals=V.morphNormals,$.morphColors=V.morphColors,$.morphTargetsCount=V.morphTargetsCount,$.numClippingPlanes=V.numClippingPlanes,$.numIntersection=V.numClipIntersection,$.vertexAlphas=V.vertexAlphas,$.vertexTangents=V.vertexTangents,$.toneMapping=V.toneMapping}function k_(w,V,$,Z,H){V.isScene!==!0&&(V=ot),W.resetTextureUnits();const dt=V.fog,St=Z.isMeshStandardMaterial?V.environment:null,It=b===null?x.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:or,Pt=(Z.isMeshStandardMaterial?Mt:Et).get(Z.envMap||St),kt=Z.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Xt=!!$.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),zt=!!$.morphAttributes.position,Qt=!!$.morphAttributes.normal,le=!!$.morphAttributes.color;let Ae=ui;Z.toneMapped&&(b===null||b.isXRRenderTarget===!0)&&(Ae=x.toneMapping);const Me=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,ue=Me!==void 0?Me.length:0,Ht=it.get(Z),be=p.state.lights;if(qt===!0&&(et===!0||w!==y)){const nn=w===y&&Z.id===S;mt.setState(Z,w,nn)}let ne=!1;Z.version===Ht.__version?(Ht.needsLights&&Ht.lightsStateVersion!==be.state.version||Ht.outputColorSpace!==It||H.isBatchedMesh&&Ht.batching===!1||!H.isBatchedMesh&&Ht.batching===!0||H.isBatchedMesh&&Ht.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Ht.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Ht.instancing===!1||!H.isInstancedMesh&&Ht.instancing===!0||H.isSkinnedMesh&&Ht.skinning===!1||!H.isSkinnedMesh&&Ht.skinning===!0||H.isInstancedMesh&&Ht.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ht.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ht.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ht.instancingMorph===!1&&H.morphTexture!==null||Ht.envMap!==Pt||Z.fog===!0&&Ht.fog!==dt||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==mt.numPlanes||Ht.numIntersection!==mt.numIntersection)||Ht.vertexAlphas!==kt||Ht.vertexTangents!==Xt||Ht.morphTargets!==zt||Ht.morphNormals!==Qt||Ht.morphColors!==le||Ht.toneMapping!==Ae||Ht.morphTargetsCount!==ue)&&(ne=!0):(ne=!0,Ht.__version=Z.version);let _n=Ht.currentProgram;ne===!0&&(_n=ia(Z,V,H));let Wr=!1,xn=!1,Vs=!1;const we=_n.getUniforms(),En=Ht.uniforms;if(K.useProgram(_n.program)&&(Wr=!0,xn=!0,Vs=!0),Z.id!==S&&(S=Z.id,xn=!0),Wr||y!==w){K.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),we.setValue(D,"projectionMatrix",w.projectionMatrix),we.setValue(D,"viewMatrix",w.matrixWorldInverse);const cn=we.map.cameraPosition;cn!==void 0&&cn.setValue(D,k.setFromMatrixPosition(w.matrixWorld)),j.logarithmicDepthBuffer&&we.setValue(D,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&we.setValue(D,"isOrthographic",w.isOrthographicCamera===!0),y!==w&&(y=w,xn=!0,Vs=!0)}if(H.isSkinnedMesh){we.setOptional(D,H,"bindMatrix"),we.setOptional(D,H,"bindMatrixInverse");const nn=H.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),we.setValue(D,"boneTexture",nn.boneTexture,W))}H.isBatchedMesh&&(we.setOptional(D,H,"batchingTexture"),we.setValue(D,"batchingTexture",H._matricesTexture,W),we.setOptional(D,H,"batchingIdTexture"),we.setValue(D,"batchingIdTexture",H._indirectTexture,W),we.setOptional(D,H,"batchingColorTexture"),H._colorsTexture!==null&&we.setValue(D,"batchingColorTexture",H._colorsTexture,W));const bn=$.morphAttributes;if((bn.position!==void 0||bn.normal!==void 0||bn.color!==void 0)&&lt.update(H,$,_n),(xn||Ht.receiveShadow!==H.receiveShadow)&&(Ht.receiveShadow=H.receiveShadow,we.setValue(D,"receiveShadow",H.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(En.envMap.value=Pt,En.flipEnvMap.value=Pt.isCubeTexture&&Pt.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&V.environment!==null&&(En.envMapIntensity.value=V.environmentIntensity),xn&&(we.setValue(D,"toneMappingExposure",x.toneMappingExposure),Ht.needsLights&&G_(En,Vs),dt&&Z.fog===!0&&rt.refreshFogUniforms(En,dt),rt.refreshMaterialUniforms(En,Z,G,tt,p.state.transmissionRenderTarget[w.id]),Uo.upload(D,of(Ht),En,W)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Uo.upload(D,of(Ht),En,W),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&we.setValue(D,"center",H.center),we.setValue(D,"modelViewMatrix",H.modelViewMatrix),we.setValue(D,"normalMatrix",H.normalMatrix),we.setValue(D,"modelMatrix",H.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){const nn=Z.uniformsGroups;for(let cn=0,fl=nn.length;cn<fl;cn++){const tr=nn[cn];jt.update(tr,_n),jt.bind(tr,_n)}}return _n}function G_(w,V){w.ambientLightColor.needsUpdate=V,w.lightProbe.needsUpdate=V,w.directionalLights.needsUpdate=V,w.directionalLightShadows.needsUpdate=V,w.pointLights.needsUpdate=V,w.pointLightShadows.needsUpdate=V,w.spotLights.needsUpdate=V,w.spotLightShadows.needsUpdate=V,w.rectAreaLights.needsUpdate=V,w.hemisphereLights.needsUpdate=V}function W_(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(w,V,$){const Z=it.get(w);Z.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),it.get(w.texture).__webglTexture=V,it.get(w.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:$,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,V){const $=it.get(w);$.__webglFramebuffer=V,$.__useDefaultFramebuffer=V===void 0};const X_=D.createFramebuffer();this.setRenderTarget=function(w,V=0,$=0){b=w,A=V,P=$;let Z=!0,H=null,dt=!1,St=!1;if(w){const Pt=it.get(w);if(Pt.__useDefaultFramebuffer!==void 0)K.bindFramebuffer(D.FRAMEBUFFER,null),Z=!1;else if(Pt.__webglFramebuffer===void 0)W.setupRenderTarget(w);else if(Pt.__hasExternalTextures)W.rebindTextures(w,it.get(w.texture).__webglTexture,it.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const zt=w.depthTexture;if(Pt.__boundDepthTexture!==zt){if(zt!==null&&it.has(zt)&&(w.width!==zt.image.width||w.height!==zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");W.setupDepthRenderbuffer(w)}}const kt=w.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(St=!0);const Xt=it.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Xt[V])?H=Xt[V][$]:H=Xt[V],dt=!0):w.samples>0&&W.useMultisampledRTT(w)===!1?H=it.get(w).__webglMultisampledFramebuffer:Array.isArray(Xt)?H=Xt[$]:H=Xt,T.copy(w.viewport),L.copy(w.scissor),O=w.scissorTest}else T.copy(vt).multiplyScalar(G).floor(),L.copy(wt).multiplyScalar(G).floor(),O=Wt;if($!==0&&(H=X_),K.bindFramebuffer(D.FRAMEBUFFER,H)&&Z&&K.drawBuffers(w,H),K.viewport(T),K.scissor(L),K.setScissorTest(O),dt){const Pt=it.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+V,Pt.__webglTexture,$)}else if(St){const Pt=V;for(let kt=0;kt<w.textures.length;kt++){const Xt=it.get(w.textures[kt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+kt,Xt.__webglTexture,$,Pt)}}else if(w!==null&&$!==0){const Pt=it.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Pt.__webglTexture,$)}S=-1},this.readRenderTargetPixels=function(w,V,$,Z,H,dt,St,It=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=it.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&St!==void 0&&(Pt=Pt[St]),Pt){K.bindFramebuffer(D.FRAMEBUFFER,Pt);try{const kt=w.textures[It],Xt=kt.format,zt=kt.type;if(!j.textureFormatReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!j.textureTypeReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=w.width-Z&&$>=0&&$<=w.height-H&&(w.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+It),D.readPixels(V,$,Z,H,Nt.convert(Xt),Nt.convert(zt),dt))}finally{const kt=b!==null?it.get(b).__webglFramebuffer:null;K.bindFramebuffer(D.FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(w,V,$,Z,H,dt,St,It=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=it.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&St!==void 0&&(Pt=Pt[St]),Pt)if(V>=0&&V<=w.width-Z&&$>=0&&$<=w.height-H){K.bindFramebuffer(D.FRAMEBUFFER,Pt);const kt=w.textures[It],Xt=kt.format,zt=kt.type;if(!j.textureFormatReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!j.textureTypeReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Qt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Qt),D.bufferData(D.PIXEL_PACK_BUFFER,dt.byteLength,D.STREAM_READ),w.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+It),D.readPixels(V,$,Z,H,Nt.convert(Xt),Nt.convert(zt),0);const le=b!==null?it.get(b).__webglFramebuffer:null;K.bindFramebuffer(D.FRAMEBUFFER,le);const Ae=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await kd(D,Ae,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Qt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,dt),D.deleteBuffer(Qt),D.deleteSync(Ae),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,V=null,$=0){const Z=Math.pow(2,-$),H=Math.floor(w.image.width*Z),dt=Math.floor(w.image.height*Z),St=V!==null?V.x:0,It=V!==null?V.y:0;W.setTexture2D(w,0),D.copyTexSubImage2D(D.TEXTURE_2D,$,0,0,St,It,H,dt),K.unbindTexture()};const q_=D.createFramebuffer(),Y_=D.createFramebuffer();this.copyTextureToTexture=function(w,V,$=null,Z=null,H=0,dt=null){dt===null&&(H!==0?(es("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),dt=H,H=0):dt=0);let St,It,Pt,kt,Xt,zt,Qt,le,Ae;const Me=w.isCompressedTexture?w.mipmaps[dt]:w.image;if($!==null)St=$.max.x-$.min.x,It=$.max.y-$.min.y,Pt=$.isBox3?$.max.z-$.min.z:1,kt=$.min.x,Xt=$.min.y,zt=$.isBox3?$.min.z:0;else{const bn=Math.pow(2,-H);St=Math.floor(Me.width*bn),It=Math.floor(Me.height*bn),w.isDataArrayTexture?Pt=Me.depth:w.isData3DTexture?Pt=Math.floor(Me.depth*bn):Pt=1,kt=0,Xt=0,zt=0}Z!==null?(Qt=Z.x,le=Z.y,Ae=Z.z):(Qt=0,le=0,Ae=0);const ue=Nt.convert(V.format),Ht=Nt.convert(V.type);let be;V.isData3DTexture?(W.setTexture3D(V,0),be=D.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(W.setTexture2DArray(V,0),be=D.TEXTURE_2D_ARRAY):(W.setTexture2D(V,0),be=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,V.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,V.unpackAlignment);const ne=D.getParameter(D.UNPACK_ROW_LENGTH),_n=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Wr=D.getParameter(D.UNPACK_SKIP_PIXELS),xn=D.getParameter(D.UNPACK_SKIP_ROWS),Vs=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Me.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Me.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,kt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Xt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,zt);const we=w.isDataArrayTexture||w.isData3DTexture,En=V.isDataArrayTexture||V.isData3DTexture;if(w.isDepthTexture){const bn=it.get(w),nn=it.get(V),cn=it.get(bn.__renderTarget),fl=it.get(nn.__renderTarget);K.bindFramebuffer(D.READ_FRAMEBUFFER,cn.__webglFramebuffer),K.bindFramebuffer(D.DRAW_FRAMEBUFFER,fl.__webglFramebuffer);for(let tr=0;tr<Pt;tr++)we&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,it.get(w).__webglTexture,H,zt+tr),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,it.get(V).__webglTexture,dt,Ae+tr)),D.blitFramebuffer(kt,Xt,St,It,Qt,le,St,It,D.DEPTH_BUFFER_BIT,D.NEAREST);K.bindFramebuffer(D.READ_FRAMEBUFFER,null),K.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(H!==0||w.isRenderTargetTexture||it.has(w)){const bn=it.get(w),nn=it.get(V);K.bindFramebuffer(D.READ_FRAMEBUFFER,q_),K.bindFramebuffer(D.DRAW_FRAMEBUFFER,Y_);for(let cn=0;cn<Pt;cn++)we?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,bn.__webglTexture,H,zt+cn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,bn.__webglTexture,H),En?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,nn.__webglTexture,dt,Ae+cn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,nn.__webglTexture,dt),H!==0?D.blitFramebuffer(kt,Xt,St,It,Qt,le,St,It,D.COLOR_BUFFER_BIT,D.NEAREST):En?D.copyTexSubImage3D(be,dt,Qt,le,Ae+cn,kt,Xt,St,It):D.copyTexSubImage2D(be,dt,Qt,le,kt,Xt,St,It);K.bindFramebuffer(D.READ_FRAMEBUFFER,null),K.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else En?w.isDataTexture||w.isData3DTexture?D.texSubImage3D(be,dt,Qt,le,Ae,St,It,Pt,ue,Ht,Me.data):V.isCompressedArrayTexture?D.compressedTexSubImage3D(be,dt,Qt,le,Ae,St,It,Pt,ue,Me.data):D.texSubImage3D(be,dt,Qt,le,Ae,St,It,Pt,ue,Ht,Me):w.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,dt,Qt,le,St,It,ue,Ht,Me.data):w.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,dt,Qt,le,Me.width,Me.height,ue,Me.data):D.texSubImage2D(D.TEXTURE_2D,dt,Qt,le,St,It,ue,Ht,Me);D.pixelStorei(D.UNPACK_ROW_LENGTH,ne),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,_n),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Wr),D.pixelStorei(D.UNPACK_SKIP_ROWS,xn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Vs),dt===0&&V.generateMipmaps&&D.generateMipmap(be),K.unbindTexture()},this.initRenderTarget=function(w){it.get(w).__webglFramebuffer===void 0&&W.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?W.setTextureCube(w,0):w.isData3DTexture?W.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?W.setTexture2DArray(w,0):W.setTexture2D(w,0),K.unbindTexture()},this.resetState=function(){A=0,P=0,b=null,K.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}}function xh(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,c=new ie;let l=0;for(let u=0;u<i.length;++u){const h=i[u];let d=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in h.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(h.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in h.morphAttributes){if(!r.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(h.morphAttributes[f])}if(t){let f;if(e)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,u),l+=f}}if(e){let u=0;const h=[];for(let d=0;d<i.length;++d){const f=i[d].index;for(let g=0;g<f.count;++g)h.push(f.getX(g)+u);u+=i[d].attributes.position.count}c.setIndex(h)}for(const u in s){const h=Mh(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(const u in o){const h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let d=0;d<h;++d){const f=[];for(let v=0;v<o[u].length;++v)f.push(o[u][v][d]);const g=Mh(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function Mh(i){let t,e,n,r=-1,s=0;for(let l=0;l<i.length;++l){const u=i[l];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*e}const o=new t(s),a=new Te(o,e,n);let c=0;for(let l=0;l<i.length;++l){const u=i[l];if(u.isInterleavedBufferAttribute){const h=c/e;for(let d=0,f=u.count;d<f;d++)for(let g=0;g<e;g++){const v=u.getComponent(d,g);a.setComponent(d+h,g,v)}}else o.set(u.array,c);c+=u.count*e}return r!==void 0&&(a.gpuType=r),a}const Xc=Math.PI,ys=15068658,Ss=2437956,Pn=13271858;function yh(){const i=[];function t(n,r,s=0,o=0,a=0,c=0){const l=new Vt(r),u=n.attributes.position.count,h=new Float32Array(u*3);for(let d=0;d<u;d++)l.toArray(h,d*3);n.setAttribute("color",new Te(h,3)),i.push(n.translate(s,o,a).rotateZ(c))}function e(){const n=new me(xh(i),new Rr({vertexColors:!0,specular:8882056,shininess:31}));return n.castShadow=n.receiveShadow=!0,n}return{add:t,mesh:e}}function lv(){const{add:i,mesh:t}=yh();for(const e of[-1,1]){let r=function(s,o,a,c,l){i(new ti(o,a,c,12),l,n,s,0)};const n=49*e;r(-24,5,.2,54,Ss),r(1,5,6,12,ys),r(8,3,5,3,Pn),r(11,2,3,5,Ss),r(25,.14,1.5,26,Pn);for(const s of[-6,4,13])r(s,7.5,6,1.2,Pn),r(s+1,6,7.5,1,ys),i(new zn(9,.22,5,40).rotateX(Xc/2),Pn,n,s,0);for(let s=0;s<8;s++){const o=s*Xc/4;i(new ti(.5,.28,32,5),s%2?Pn:ys,n+4.6*Math.cos(o),-10,4.6*Math.sin(o))}for(let s=0;s<4;s++){const o=s*2-3;i(new yn(24,.36,1.1),s%2?Ss:Pn,e*34,o,0)}for(let s=0;s<3;s++){const o=10+4*s;i(new zn(o,.21,5,56).rotateX(1.24).rotateY(.27*s*e),Pn,n,16+s,0)}}return t()}function uv(){const{add:i,mesh:t}=yh();i(new zn(21.5,1.06,10,100),Ss);for(const o of[-.74,.74])i(new zn(21.5,.43,8,100),Pn,0,0,o);for(let o=0;o<24;o++){const a=Xc*o/12;i(new zn(22.3,.66,8,6,.229),o%3?ys:Pn,0,0,.33,a),i(new yn(.26,2.8,2.2),Pn,0,21.9,0,a),o%6===0&&(i(new ti(.07,1.43,6.3,4),ys,0,25,0,a),i(new yn(2.7,3.5,2.9),Ss,0,22,0,a),i(new yn(1.54,2.9,3.2),Pn,0,22,0,a))}const e=t(),n=new me(new zn(20.45,.32,6,96),new ss({color:4848383})),r=new me(new Ar(8.13,8.48,80),new ss({color:16764494,transparent:!0,opacity:.97,side:Ne,depthWrite:!1})),s=new me(new Ar(16.9,20.6,80,1),new Ve({transparent:!0,depthWrite:!1,blending:Xr,side:Ne,vertexShader:`varying float w; void main(){
     w=smoothstep(16.9,20.6,length(position.xy));
     gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,fragmentShader:"varying float w; void main(){gl_FragColor=vec4(.11,.97,1.,.86*w*w*w);}"}));return e.add(n,r,s,lv()),e}const{cos:hv,sin:fv,PI:Dr}=Math,dv=new yn,pv=new Po(1,0),Hn="#162753",Sh="#f0fcff",mv="#ed3646";function on(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296)}const qc=new Map;function Oe(i,t){const e=i+":"+t;if(!qc.has(e)){const n=new ti(i,1,1,t).toNonIndexed();n.computeVertexNormals(),qc.set(e,n)}return qc.get(e)}function ce(i){const t=[],e=[],n=[],r=[],s=[],o=new I,a=o.clone();function c(v,m,p,M,_,x,R,A,P=0,b=0,S=0,y=!1){const T=new Vt(m),L=new te().makeRotationFromEuler(new rn(P,b,S,"YXZ")).scale(new I(x,R,A)).setPosition(p,M,_),O=new Zt().getNormalMatrix(L),{position:U,normal:F}=v.attributes;for(let B=0;B<(v.index?.count??U.count);B++){let tt=v.index?v.index.getX(B):B;o.fromBufferAttribute(U,tt).applyMatrix4(L),a.fromBufferAttribute(F,tt).applyMatrix3(O).normalize(),t.push(o.x,o.y,o.z),n.push(a.x,a.y,a.z),e.push(T.r,T.g,T.b),r.push(y?1:0)}}function l(v,m,p,M,_,x,R,A=0,P=!1){c(dv,v,m,p,M,_,x,R,0,0,A,P)}function u(v,m,p,M,_,x,R=1,A=9){c(Oe(R,A),v,m,p,M,_,x,_)}function h(v,m,p,M,_,x=!1){c(pv,v,m,p,M,_,_,_,0,0,0,x)}function d(v,m,p,M,_){s.push({x:m,y:p,z:M,r:_,c:new Vt(v)})}function f(v,m,p,M){const _=new wr;for(let R=0;R<10;R++){const A=Dr/2+R*Dr/5,P=M*(R%2?.54:1);_[R?"lineTo":"moveTo"](hv(A)*P,fv(A)*P)}_.closePath();const x=new _s(_,{depth:M*.19,bevelEnabled:!0,bevelThickness:M*.1,bevelSize:M*.075,bevelSegments:2});c(x,"#ff9e13",v,m,p-M*.1,1,1,1),c(new xs(_),"#ffdd38",v,m,p+M*.199,1,1,1,0,0,0,!0),c(new xs(_),"#fff5a1",v,m,p+M*.21,.72,.72,1,0,0,0,!0),d("#ffbc29",v,m,p+M*.32,M*4.6)}i({block:l,pole:u,part:c,ball:h,glow:d,star:f});let g=new ie;return g.setAttribute("position",new Ot(t,3)),g.setAttribute("color",new Ot(e,3)),g.setAttribute("normal",new Ot(n,3)),g.setAttribute("lit",new rp(r,1)),{geo:g,lights:s}}function Eh(i){return ce(({block:t,glow:e})=>{const n=i?.37:2.19,r=i?.72:1.52,s=i?"#ff7720":"#7430e1";for(let o of[-1,1])t(Hn,o*4.99,1.37,0,.28,2.75,.34),t(s,o*4.99,2.87,0,.34,.37,.44,0,!0),e(s,o*4.99,2.98,.24,1.6);t(Hn,0,n,0,10,r,.48),t(s,0,n,.25,10,r-.16,.08,0,!0);for(let o=-4;o<=4;o+=1.6)for(let a of[-1,1])t("#fffde3",o+a*.2,n,.31,.57,.16,.05,a*(i?-.62:.62),!0);for(let o of[-1,1])t("#fff2a1",0,n+(r/2-.04)*o,.27,9.7,.052,.04,0,!0);e(s,0,n,.45,3.4)})}const gv={boost:"#ff6828",magnet:"#fc377f",prism:"#ad57ff",shield:"#00cbff"};function Fo(i){return ce(({block:t,part:e,glow:n})=>{const r=gv[i],s=l=>new xs(new wr(l.map(([u,h])=>new ut(u,h)))),o=(l,u,h,d)=>e(l,u,0,0,h,d,d,1,0,0,0,!0);e(Oe(1,8),Hn,0,0,0,.81,.23,.81,Dr/2,0,Dr/8),o(new hs(.77,8,Dr/8),r,.13,1),o(new hs(.66,8,Dr/8),Hn,.14,1);const a={shield:[[0,.48],[.41,.31],[.34,-.18],[0,-.51],[-.34,-.18],[-.41,.31]],boost:[[.12,.54],[-.41,-.06],[-.08,-.06],[-.2,-.55],[.41,.14],[.08,.14]],prism:[[0,.51],[.43,0],[0,-.51],[-.43,0]],magnet:[[-.39,.39],[-.17,.39],[-.17,-.14],[0,-.25],[.17,-.14],[.17,.39],[.39,.39],[.39,-.23],[.2,-.42],[-.2,-.42],[-.39,-.23]]}[i],c=s(a);if(o(c,"#fffdf8",.16,1.08),o(c,i==="boost"?"#ffe648":r,.18,.82),(i==="prism"||i==="shield")&&o(s([[0,.29],[.21,0],[0,-.29]]),"#fffaff",.19,1),i==="magnet")for(const l of[-1,1])t("#ffffff",l*.287,.34,.21,.245,.16,.04,0,!0);n(r,0,0,-.3,4.1)})}function bh(i){return ce(({block:t,glow:e,star:n})=>{for(let r of[-1,1]){for(let s=0;s<2;s++){const o=(5.28+s*.47)*r;t(Hn,o,2.4,0,.45,5.5,.48),t(s?"#23fded":"#ffcc3f",o,2.45,.25,.19,4.92,.08,0,!0)}t(Hn,r*4.68,5.36,0,2.38,.78,.61,-.72*r),t("#88fbff",r*4.68,5.36,.33,2.45,.21,.06,-.72*r,!0),e("#00fff5",r*5,4.8,.35,3)}if(t(Hn,0,6,0,8.38,.78,.62),t("#29fff1",0,6,.32,8.38,.2,.06,0,!0),n(0,6.05,.49,.77),i)for(let r=-12;r<=12;r++)for(let s=0;s<2;s++)t((r+s)%2?Hn:Sh,r*.39,5.08-s*.39,0,.39,.39,.09)})}function vv(){return{reward:ce(({star:i})=>i(0,0,0,.56)),beam:Eh(!1),hurdle:Eh(!0),portal:bh(!1),finish:bh(!0),shield:Fo("shield"),boost:Fo("boost"),prism:Fo("prism"),magnet:Fo("magnet"),marker:ce(({block:i})=>{i(Hn,0,.31,0,.25,.68,.28),i("#fcfeff",0,.57,0,.28,.13,.31,0,!0),i("#00edff",0,.42,0,.265,.17,.295,0,!0)}),obstacle:ce(({block:i,glow:t,ball:e})=>{for(let n of[-1,1])i(Hn,.87*n,.61,0,.2,1.32,.22),i(mv,.87*n,.13,0,.38,.26,.85),e("#ff301a",.87*n,1.35,0,.123,!0),t("#ff3423",.87*n,1.35,.09,.9);i("#c9272c",0,.84,0,2.43,.69,.23,0,!0);for(let n=-.95;n<1.2;n+=.47)i("#fffcf5",n,.84,.12,.2,.72,.018,-.41,!0);i(Sh,0,1.197,0,2.52,.09,.31)})}}function _v(){const i=on(6732),t=64,e=new Uint8Array(t**3);for(let r=4;r<=t;r*=2){const s=Float32Array.from({length:r**3},()=>i()),o=128*(4/r),a=r-1,c=Array.from({length:t},(l,u)=>{const h=u*r/t%1;return h*h*(3-2*h)});for(let l=0,u=0;l<t;l++){const h=Math.floor(l*r/t),d=r*r*h,f=r*r*(h+1&a);for(let g=0;g<t;g++){const v=Math.floor(g*r/t),m=r*v,p=r*(v+1&a),M=_=>((1-c[g])*s[d+m+_]+c[g]*s[d+p+_])*(1-c[l])+((1-c[g])*s[f+m+_]+c[g]*s[f+p+_])*c[l];for(let _=0;_<t;_++,u++){const x=Math.floor(_*r/t);e[u]+=Math.round(o*((1-c[_])*M(x)+c[_]*M(x+1&a)))}}}}const n=new Hl(e,t,t,t);return n.format=Jr,n.wrapS=n.wrapT=n.wrapR=sr,n.minFilter=n.magFilter=Ze,n.needsUpdate=!0,n}const Ir=on(572),xv=Uint8Array.from({length:256*256},()=>Math.floor(256*Ir())),Mi=new as(xv,256,256,Jr);Mi.wrapS=Mi.wrapT=sr,Mi.generateMipmaps=!0,Mi.minFilter=qn,Mi.magFilter=Ze,Mi.needsUpdate=!0;const wh=`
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
 }`;function Mv(i,t){const e={mistMap:{value:Mi},time:{value:0},volume:{value:_v()}},n=new me(new xi(2200,40,20),new Ve({side:Ge,depthWrite:!1,uniforms:e,vertexShader:`varying vec3 ray;
     void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
     varying vec3 ray;
     ${wh}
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
     }`}));n.renderOrder=90,i.add(n);const r=new te,s=new yc(new Wi,new Ve({transparent:!0,depthWrite:!1,uniforms:e,vertexShader:`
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
     }`}),t?39:100);for(let o=0;o<s.count;o++)r.makeScale(170+Ir()*255,32+Ir()*128,1).setPosition(Ir()*1060,Ir()**2*150-9,Ir()*1060),s.setMatrixAt(o,r);return s.frustumCulled=!1,s.renderOrder=2,i.add(s),(o,a)=>{n.position.copy(o.position),e.time.value=a}}const yi=175,Yc=12,dn=64,{sin:Be,cos:qe,PI:pn,floor:mn,hypot:Th,max:ni,min:Oo}=Math,Ah=(i,t)=>2*pn*(t%i)/i,Bo=Array.from({length:Yc},(i,t)=>{const e=on(2271+t*157),n=Array.from({length:12},()=>e()*pn*2),r=[];for(let s=0;s<dn;s++){const o=Ah(dn,s);let a=.99+(.14+.09*(t%4))*qe(2*o+n[1])+.12*Be(3*o+n[2]);for(let c=4;c<12;c++)a+=.31*qe(o*c+n[c])/c;r.push(ni(.46,a-.17*e()**3))}return r});function Rh(i,t,e){const n=on(Math.imul(i,73856093)^Math.imul(t,19349663)^56991),r=(i+.21+n()*.58)*yi,s=(t+.2+n()*.6)*yi,o=qe(i*.77+t*.44)+.51*Be(t*.61-i*.57),a=ni(52,75+112*n()+58*o),c=29+n()*36+(i>=-1&&i<=0&&t>=-4&&t<=0?45:80)*ni(0,.3+o*.46);if(i===-1&&t===-1)return e(-126,-116,133,50,3,.2),e(-162,-142,98,70,0,.6);if(i===0&&t===-1)return e(116,-99,85,61,1,2.1);if(i===-1&&t===-2)return e(-168,-283,87,85,6,.72),e(-196,-292,144,53,10,.21);if(i===0&&t===-2)return e(164,-295,195,67,5,1.37),e(125,-251,115,37,6,.9),e(217,-244,147,62,7,.81);if(t===-3&&i===0)return e(143,-429,92,82,0,.36),e(175,-385,141,62,5,1.19);if(t===-3&&i===-1)return e(-158,-460,154,74,2,1.06),e(-115,-445,92,58,8,.23);if(!(n()<.18)&&(e(r,s,a,c,mn(n()*Yc),n()*2*pn),n()<.63)){const l=2*pn*n();e(r+c*.95*qe(l),s+c*.95*Be(l),ni(41,a*(.43+n()*.77)),c*(.28+n()*.52),mn(n()*Yc),l)}}function $c(i,t){let e=0;const n=mn(i/yi),r=mn(t/yi);function s(o,a,c,l,u,h){const d=i-o,f=t-a;if(d*d+f*f>(l*2.07+5)**2)return;const g=(Math.atan2(f,d)+h+2*pn)*dn/(2*pn),v=Bo[u],m=mn(g)%dn,p=ni(v[m],v[(m+1)%dn],v[(m+dn-1)%dn]);Th(d,f)<(p*1.15+.1)*l+4&&(e=ni(e,c*1.12+12))}for(let o=n-2;o<=n+2;o++)for(let a=r-2;a<=r+2;a++)Rh(o,a,s);return e}function Ch(i,t){const e=t===2,n=t===0,r=on(971+i*2371),s=Bo[i],o=[],a=[],c=[],l=dn>>2-t,u=n?[[-1,1.22],[.2,1.04],[.62,.95],[.89,.91],[.94,.9],[.98,.81],[1,.6],[1,.24],[1,.001]]:[[-1,1.22],[0,1.13],[.2,1.04],[.33,1.08],[.36,1],[.47,1.02],[.62,.95],[.67,1],[.7,.96],[.77,.95],[.89,.91],[.92,.94],[.94,.9],[.966,.88],[.98,.81],[.997,.71],[1,.6],[1,.48],[1,.36],[1,.24],[1,.12],[1,.001]],h=2*pn*r(),d=r()*.16-.08;function f(T,L){return .056*Be(T*3.2+h)*qe(4*L-1.5)+.021*Be(9*T+L*5+h)+.009*Be(13*L-T*6)-(.043+.045*(i%5))*(1-qe(2.3*T+h+.56*L))*.5}const g=(T,L)=>Fn.smoothstep(Be(T*9+h)+qe(L*7),-1.2,.28),v=(T,L)=>T*l+L%l;for(let T=0;T<u.length;T++){const[L,O]=u[T];for(let U=0;U<l;U++){const F=Ah(l,U),B=U*dn/l,tt=s[B]-.5*(s[(B+dn-2)%dn]+s[(B+2)%dn]),G=.063*Be(F*14+L*9.3)+.045*qe(F*5+L*12.7),ct=(.98-L)*(.12*qe(h)+.07*Be(3*F+h)),ht=O*(s[B]+(L<.98?G+ct:0)),vt=qe(F)*ht,wt=Be(F)*ht,Wt=.021*Be(2*F+h)+.012*qe(7*F+h),Yt=L+f(vt,wt)*Fn.smoothstep(L,0,.96)+(L<.95?Wt:0);o.push(vt+Oo(0,L-.98)*d,Yt,wt);const qt=.31+tt*2.49+.21*Be(h+F*13)+.19*r()+G;if(a.push(L<.95?ni(.07,qt):.88-.64*g(vt,wt),Fn.smoothstep(L,.94,1),0),T>0){const et=v(T-1,U),nt=v(T-1,U+1),k=v(T,U),q=v(T,U+1);c.push(et,k,nt,nt,k,q)}}}const m=new io(new I,new I(0,-1,0)),p=new I,M=new I,_=new I,x=new I;function R(T,L,O){m.origin.set(T,2,L);const U=mn(O*l/(2*pn));for(let F=u.length-2;F>=0&&u[F][0]>.9;F--){const B=6*(F*l+U);for(let tt=B;tt<B+6;tt+=3)if(M.fromArray(o,c[tt]*3),_.fromArray(o,c[tt+1]*3),x.fromArray(o,c[tt+2]*3),m.intersectTriangle(M,_,x,!1,p))return p.y-.004}}const A=Array(o.length/3*2).fill(0),P=Array(o.length/3).fill(0),b=on(673+i*47),S=425+mn(b()*230);for(let T=0;T<S;T++){const L=b()*2*pn,O=Math.sqrt(b())*.757*s[mn(L*dn/(2*pn))],U=qe(L)*O,F=Be(L)*O,B=.053+.058*b(),tt=.1+.76*b(),G=Be(U*8)+qe(F*12)+i*.1>1.6*b()-.4,ct=(G?.52:.8)*B;if(g(U,F)<.13||T%(n?8:e?1:2))continue;const ht=R(U,F,L);if(ht===void 0)continue;const vt=G?.25:.75;for(let wt=0;wt<(n?1:2);wt++){const Wt=o.length/3,Yt=L+wt*pn*.5,qt=ct*qe(Yt),et=ct*Be(Yt);for(let nt of[-1,1])o.push(U+qt*nt,ht,F+et*nt,U+qt*nt,ht+B,F+et*nt),a.push(tt,.03,G?1:.7,tt,1,G?1:.7),A.push(vt+nt*.23,.02,vt+nt*.23,.993),P.push(0,B);c.push(Wt,Wt+1,Wt+2,Wt+2,Wt+1,Wt+3)}}const y=new ie;return y.setAttribute("uv",new Ot(A,2)),y.setAttribute("tip",new Ot(P,1)),y.setAttribute("position",new Ot(o,3)),y.setAttribute("color",new Ot(a,3)),y.setIndex(c),y.computeVertexNormals(),y}function yv(){const t=new Uint8Array(524288),e=on(3788);function n(s,o,a,c){for(let l=ni(0,mn(o-a));l<Oo(256,o+a);l++)for(let u=ni(0,mn(s-a));u<Oo(256*2,s+a);u++){const h=(u-s)**2+(l-o)**2;if(h>a*a)continue;const d=Oo(255,c*(.73+.27*e()-.26*h/(a*a))),f=(l*256*2+u)*4;t[f]=t[f+1]=t[f+2]=d,t[f+3]=255}}n(0,0,9,680);for(const s of[128,384])for(let o=0;o<233;o++)n(s,o,1+(242-o)*.013,82);for(let s=0;s<161;s++){const o=51+s*1.17,a=(229-o)*(.11+.44*e())+4,c=s%2?1:-1,l=144+145*e(),u=.67*e()-.6;for(let h=0;h<a;h+=1.5){const d=o+(u+.26*h/a)*h,f=(.32+.68*(1-h/a))*(4+6*e());n(128+c*h,d,f,l*.77);for(let g=0;g<9;g++)n(128+c*(h+f*e()),d+1.9*f*e(),1.6*e()+.6,l)}}for(let s=0;s<72;s++){const o=e()*pn*2,a=Math.sqrt(e()),c=384+82*a*qe(o),l=149+77*a*Be(o),u=8+21*e(),h=122+167*e();n(c,l,u*.85,h*.59);for(let d=0;d<80;d++){const f=e()*pn*2,g=u*Math.sqrt(e());n(c+g*qe(f),l+g*Be(f),1+4*e(),h*(1+.49*Be(f)))}}const r=new as(t,256*2,256);return r.generateMipmaps=!0,r.magFilter=Ze,r.minFilter=qn,r.needsUpdate=!0,r}function Ph(i){i.vertexShader=`attribute float tip;
`+i.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   float stature=clamp(2.16*length(modelMatrix[0].xyz),74.,145.);
   transformed.y+=tip*(stature/length(modelMatrix[1].xyz)-1.);
 `)}function Sv(){const t=on(703),e=Float32Array.from({length:256*256},()=>t()),n=new Uint8Array(256*256*4);function r(a,c,l){const u=a/l,h=mn(u),d=u-h,f=c/l,g=mn(f),v=f-g,m=g*256,p=(g+1)%(256/l)*256,M=(h+1)%(256/l);return(e[m+h]*(1-d)+e[m+M]*d)*(1-v)+(e[p+h]*(1-d)+e[p+M]*d)*v}for(let a=0;a<256*256;a++){const c=a%256,l=mn(a/256),u=r(c,l,32)*.43+r(c,l,16)*.31+r(c,l,8)*.26,h=r(c,l,4)*.48+r(c,l,2)*.32+e[a]*.2;n[4*a]=255*u,n[4*a+1]=255*h,n[4*a+2]=255*Math.abs(2*u+.68*h-1.34)*.72,n[4*a+3]=255*e[a]}const s=new as(n,256,256);s.wrapS=s.wrapT=sr,s.generateMipmaps=!0,s.magFilter=Ze,s.minFilter=md,s.needsUpdate=!0;const o=new tm({vertexColors:!0,map:yv(),alphaTest:.34,alphaToCoverage:!0,side:Ne});return o.onBeforeCompile=a=>{Ph(a),a.uniforms.mistMap={value:Mi},a.uniforms.stoneNoise={value:s},a.vertexShader=`varying vec3 ridgePoint;
`+a.vertexShader.replace("#include <worldpos_vertex>",`
     #include <worldpos_vertex>
     ridgePoint=(modelMatrix*vec4(transformed,1.)).xyz;
   `),a.fragmentShader=`
     ${wh}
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
   `)},o}function Ev(i,t){const e=Sv(),n=new Fu({depthPacking:Rl,map:e.map,alphaTest:e.alphaTest,side:Ne});n.onBeforeCompile=Ph;const r=Bo.map((l,u)=>Ch(u,0)),s=Bo.map((l,u)=>Ch(u,t?1:2)),o=[];let a,c;return(l,u)=>{const h=Math.round(l/yi),d=Math.round(u/yi);if(h===a&&d===c)return;a=h,c=d;let f=0;function g(v,m,p,M,_,x){const R=Th(v-h*yi,m-d*yi);if(R>1470)return;const A=(R<(t?425:510)?s:r)[_];if(f===o.length){const b=new me(A,e);b.customDepthMaterial=n,b.matrixAutoUpdate=!1,o.push(b),i.add(b)}const P=o[f++];P.visible=!0,P.geometry=A,P.position.set(v,0,m),P.rotation.y=x,P.scale.set(M,p,M),P.castShadow=P.receiveShadow=R<370,P.updateMatrix()}for(let v=h-9;v<=h+8;v++)for(let m=d-9;m<=d+8;m++)Rh(v,m,g);for(;f<o.length;f++)o[f].visible=!1}}function bv(i){const t=new Rr({vertexColors:!0,specular:6648202,shininess:59});return t.onBeforeCompile=e=>{e.uniforms.pose={value:i},e.vertexShader=`
   attribute float finish,bone;
   uniform mat4 pose[18];
   varying float surface;
   varying vec3 localPoint;
  `+e.vertexShader.replace("#include <beginnormal_vertex>",`
   #include <beginnormal_vertex>
   mat4 joint=pose[int(bone)];
   objectNormal=mat3(joint)*objectNormal;
  `).replace("#include <begin_vertex>",`
   #include <begin_vertex>
   transformed=(joint*vec4(position,1.)).xyz;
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
   #include <opaque_fragment>`)},t}const ye=14804970,ge=7439258,ve=856865,re=2504525,Ee=13931065,Qe=14627379,Es=13172735,ii=581375,bs=16744489,He=12306387,Si=2304050,wv=new I(0,1,0);function Lh(i){const t=[],e=[],n=[],r=[],s=[];let o=0;function a(d){o=d}function c(d,f,g=0,v=0,m=0){const p=d.attributes.position,M=d.attributes.normal,_=new Vt(f),x=f===Es||f===ii||f===bs?-1:f===Qe?.12:f===ye?.2:f===re?.46:.84,R=d.boundingBox;for(let A=0;A<(d.index?d.index.count:p.count);A++){const P=d.index?d.index.getX(A):A;t.push(g+p.getX(P),v+p.getY(P),m+p.getZ(P));let b=M.getX(P),S=M.getY(P),y=M.getZ(P),T=1;if(R&&x>0){const L=(p.getX(P)-R.min.x)/(R.max.x-R.min.x)-.5,O=(p.getY(P)-R.min.y)/(R.max.y-R.min.y)-.5;b+=.34*L*Math.abs(y),S+=(.52*O+.054)*Math.abs(y),T=.92+.52*O}e.push(b,S,y),n.push(_.r*T,_.g*T,_.b*T),r.push(x),s.push(o)}}function l(d,f,g,v=.04,m=.012){const p=new wr(f.map(([_,x])=>new ut(_,x))),M=new _s(p,{depth:v,bevelEnabled:m>0,bevelThickness:m,bevelSize:m,bevelSegments:1});M.computeBoundingBox(),c(M,d,0,0,g)}function u(d,f,g,v,m=v,p=8){const M=new I(...f),_=new I(...g),x=_.clone().sub(M),R=new ti(m,v,x.length(),p);R.applyQuaternion(new Ni().setFromUnitVectors(wv,x.normalize()));const A=M.lerp(_,.5);c(R,d,A.x,A.y,A.z)}function h(){const d=new ie;for(const[f,g,v]of[["position",t,3],["normal",e,3],["color",n,3],["finish",r,1]])d.setAttribute(f,new Ot(g,v));return d.setAttribute("bone",new ip(s,1)),new me(d,i)}return{part:c,panel:l,strut:u,mesh:h,bind:a}}function Tv(i){const{panel:t,strut:e,mesh:n,bind:r}=Lh(i);r(16),t(ve,[[.05,.18],[.77,.16],[1.6,-.08],[2.14,-.54],[1.13,-.37],[.27,-.24]],-.19,.18,.023),t(ge,[[.26,.016],[1.42,-.13],[1.68,-.34],[.66,-.235]],.01,.035,.006),t(re,[[.59,-.05],[1.34,-.2],[2.25,-.555],[1.39,-.441],[.87,-.35]],.061,.08),t(He,[[.99,-.2],[1.4,-.26],[2.13,-.521],[1.51,-.427]],.15,.018,.005),t(Ee,[[1.11,-.34],[1.81,-.49],[1.49,-.468],[1.29,-.436]],.163,.01,.004);for(let s=0;s<5;s++){const o=.59+.079*s;e(s===0?bs:ve,[o,-.095-s*.02,.15],[o+.082,-.267-s*.024,.15],.019)}e(ge,[.29,-.26,-.07],[.86,-.159,.11],.07,.045),e(Ee,[.74,-.195,.075],[1.15,-.116,.18],.026),r(17),t(ve,[[.23,-.1],[.74,.218],[1.44,.23],[2.86,.081],[2.5,-.019],[1.63,-.168],[.77,-.204]],.112,.103,.015),t(ge,[[.56,-.096],[1.16,.162],[2.76,.07],[1.42,-.112]],.212,.048,.009),t(ye,[[.8,.045],[1.24,.168],[1.98,.126],[1.59,.006],[1.18,-.012]],.269,.053,.007),t(ye,[[1.64,.003],[2.079,.128],[2.743,.073],[2.39,-.01],[1.97,-.037]],.277,.047,.006),t(Qe,[[2.52,.1],[2.86,.083],[2.429,-.011]],.333,.023,.002),t(re,[[1.208,-.063],[1.668,-.018],[2.33,-.029],[1.61,-.121]],.29,.03,.003),t(ii,[[1.39,-.067],[1.73,-.04],[1.99,-.041],[1.655,-.081]],.323,.01,.001),t(Si,[[.1,.2],[.69,.39],[1.074,-.08],[.788,-.206],[.089,-.216]],.194,.132,.022);for(let s=0;s<4;s++){const o=.559+.087*s;e(s===3?Ee:He,[o,.036-.027*s,.345],[o+.048,-.122-.019*s,.348],.015)}r(0),t(ve,[[0,.08],[.58,.477],[1.58,.794],[3.245,1.254],[2.32,.484],[1.58,.294],[.51,.063]],-.242,.31,.024),e(ge,[.64,.108,-.106],[2.29,.467,-.106],.053,.034),e(He,[2.266,.48,-.101],[3.172,1.195,-.101],.048,.021),e(Ee,[2.335,.534,-.101],[2.615,.752,-.101],.052,.044),e(ii,[2.67,.794,-.111],[3.14,1.166,-.111],.028,.008),t(ge,[[.3,.271],[1.43,.777],[3.2,1.216],[2.51,.724],[1.12,.248]],.063,.099,.016),t(He,[[.49,.364],[1.53,.824],[2.89,1.164],[2.46,.87],[1.26,.52]],.173,.064,.014),t(Ee,[[.62,.505],[1.49,.83],[2.842,1.179],[1.538,.736]],.25,.024,.005),t(ye,[[.596,.41],[1.371,.736],[1.719,.792],[1.457,.57],[.81,.285]],.253,.107,.018),t(ye,[[1.563,.59],[1.817,.819],[2.943,1.168],[2.58,.92],[2.303,.799]],.247,.105,.013),t(Qe,[[2.599,1.062],[3.25,1.271],[2.79,.939],[2.55,.883]],.371,.022,.005),t(re,[[1.008,.341],[1.557,.566],[2.868,1.031],[2.34,.644],[1.19,.262]],.365,.072,.011),t(ge,[[1.1,.285],[2.266,.643],[1.962,.47],[1.358,.25]],.454,.017,.003),t(ii,[[1.204,.379],[1.642,.547],[2.787,.95],[2.352,.736],[1.478,.404]],.452,.009,.002),t(Es,[[1.489,.458],[2.79,.95],[2.552,.838],[1.584,.462]],.467,.008,.001),t(He,[[.69,.449],[1.15,.611],[1.261,.494],[1.036,.374],[.92,.285]],.389,.081,.009);for(let s=0;s<4;s++){const o=1.115+.088*s;e(s===2?bs:Si,[o,.612+.037*s,.39],[o+.059,.72+.029*s,.39],.013)}t(re,[[.178,.228],[.339,.59],[1.024,1.08],[.72,.55],[.398,.232]],.297,.108,.013),t(ye,[[.331,.464],[.413,.611],[.929,.992],[.589,.589]],.421,.043,.007),t(Qe,[[.584,.773],[1.042,1.105],[.819,.867]],.478,.024,.004),e(ve,[.15,.214,.35],[.797,.603,.541],.091,.064),e(He,[.308,.293,.408],[.911,.679,.572],.041),e(Ee,[.673,.521,.514],[.754,.575,.542],.064),t(ve,[[.07,.338],[.274,.445],[.834,.518],[1.048,.28],[.69,.009],[.205,.073]],.438,.091,.014),t(ye,[[.16,.36],[.359,.463],[.703,.457],[.85,.354],[.546,.181],[.228,.095]],.548,.083,.019),t(ge,[[.592,.149],[.861,.334],[1.063,.285],[.81,.108],[.61,.071]],.54,.046,.006);for(let s=0;s<3;s++)e(ve,[.381+.082*s,.303+.024*s,.663],[.431+.082*s,.406+.009*s,.662],.018);return e(Si,[0,0,-.14],[0,0,.51],.31,.249,12),e(Ee,[0,0,.48],[0,0,.54],.217,.193,12),e(re,[0,0,.54],[0,0,.57],.161,.145,12),n()}function Av(i){const{part:t,panel:e,strut:n,mesh:r,bind:s}=Lh(i);s(1),n(re,[0,.74,-.33],[0,1.3,-.61],.205,.235),t(new xi(1,16,10).scale(.319,.36,.403),ye,0,1.3,-.58),e(ge,[[-.286,1.42],[0,1.5],[.286,1.42],[.259,1.156],[0,1.056],[-.259,1.156]],-.284,.133,.02),e(ye,[[-.19,1.59],[0,1.695],[.19,1.59],[.168,1.23],[0,1.149],[-.168,1.23]],-.238,.106),e(Qe,[[-.041,1.689],[.041,1.689],[.014,1.297],[-.014,1.297]],-.128,.028,.005),e(re,[[-.18,1.326],[0,1.27],[.18,1.326],[.13,1.13],[0,1.025],[-.13,1.13]],-.13,.058,.007),e(ge,[[-.14,1.268],[0,1.217],[.14,1.268],[.115,1.204],[0,1.134],[-.115,1.204]],-.06,.02,.005),e(ii,[[-.113,1.18],[0,1.134],[.113,1.18],[0,1.081]],-.043,.019,.002),s(0),n(Ee,[0,.899,-.416],[0,1.042,-.484],.297,.246,12),n(ve,[0,-.49,.369],[0,.67,-.137],.315,.54),n(ge,[0,-.44,.365],[0,.06,.178],.296,.38),n(ve,[0,-.58,.416],[0,-.288,.31],.325,.37),e(ve,[[-.4,.855],[0,1.024],[.4,.855],[.31,.12],[0,-.322],[-.31,.12]],.07,.43,.027),e(ge,[[-.327,.835],[0,.963],[.327,.835],[.18,.39],[0,.183],[-.18,.39]],.48,.09,.022),e(ye,[[-.227,.832],[0,.921],[.227,.832],[.14,.503],[0,.461],[-.14,.503]],.594,.076,.017),e(Si,[[-.159,.82],[0,.878],[.159,.82],[.143,.664],[0,.508],[-.143,.664]],.688,.039,.011),n(Ee,[0,.708,.723],[0,.708,.771],.15,.143,8),n(re,[0,.708,.771],[0,.708,.832],.123,.108,8),n(ii,[0,.708,.832],[0,.708,.836],.076,.065,8),n(Es,[0,.708,.836],[0,.708,.841],.042,.042,8),e(re,[[-.165,.574],[0,.465],[.165,.574],[.155,.244],[0,.079],[-.155,.244]],.569,.106,.012);for(let o=0;o<3;o++){const a=.414-o*.076;e(o===0?bs:ge,[[-.107,a],[0,a-.044],[.107,a],[.105,a-.028],[0,a-.075],[-.105,a-.028]],.679,.03,.004)}for(let o=0;o<4;o++){const a=.228-o*.157;e(o===3?Qe:ge,[[-.176,a],[0,a-.052],[.176,a],[.152,a-.062],[0,a-.122],[-.152,a-.062]],.56+o*.079,.103,.01)}for(const o of[-1,1]){const a=o>0?2:9;s(1);const c=(u,h,d)=>[u*o,h,d],l=(u,h,...d)=>e(u,h.map(([f,g])=>[f*o,g]),...d);l(Ee,[[.207,1.21],[.281,1.42],[.502,1.721],[.398,1.379],[.28,1.193]],-.326,.12),l(re,[[.215,1.113],[.208,1.395],[.346,1.34],[.319,1.099]],-.234,.12),n(Es,c(.242,1.165,-.094),c(.259,1.31,-.094),.021),l(ve,[[.028,1.027],[.221,1.016],[.317,.86],[.235,.851],[.033,.95]],-.026,.233,.013),l(Qe,[[.197,1.061],[.309,1.087],[.253,.819],[.212,.909]],.212,.033,.005),n(re,c(.24,1.13,-.003),c(.33,1.42,-.06),.069,.048,8),n(He,c(.329,1.392,-.06),c(.468,1.819,-.069),.031,.008,6),n(bs,c(.452,1.759,-.069),c(.477,1.829,-.069),.018,.016,6),l(ye,[[.26,1.34],[.332,1.515],[.442,1.621],[.365,1.25],[.278,1.17]],-.192,.101,.008),l(Qe,[[.287,1.295],[.398,1.493],[.338,1.277]],-.077,.013,.004),s(0),l(re,[[.052,.965],[.31,1.029],[.415,.916],[.357,.711],[.273,.737]],.43,.171,.016),l(ye,[[.178,.931],[.282,1.04],[.454,.984],[.474,.813],[.324,.739]],.622,.152,.011),l(Qe,[[.291,1.005],[.387,.954],[.406,.834],[.31,.867]],.774,.023,.003),l(ve,[[.233,.179],[.42,.227],[.561,-.238],[.359,-.59],[.201,-.401]],.406,.167,.017),n(He,c(.28,.126,.653),c(.266,-.334,.859),.047,.038),n(Ee,c(.279,.061,.706),c(.268,-.216,.828),.05,.054),n(ge,c(.403,.16,.529),c(.382,-.284,.614),.05,.062);for(let u=0;u<3;u++){const h=.046-u*.098;l(ge,[[.311,h],[.463,h+.069],[.463,h-.002],[.307,h-.098]],.665,.049,.005)}n(re,c(.38,.684,-.33),c(.82,.603,-.285),.3,.267),s(a),n(ve,c(.77,.6,-.32),c(1.047,-.023,-.296),.224,.154),n(ye,c(.832,.429,-.314),c(.951,.135,-.322),.208,.162),n(Ee,c(.961,.124,-.309),c(.997,.053,-.301),.153,.16),n(re,c(1.04,.016,-.46),c(1.04,.016,-.098),.204,.162),n(ge,c(1.04,.016,-.106),c(1.04,.016,-.06),.117,.11),s(a+1),n(re,c(1.03,.013,-.274),c(1.442,-.536,.266),.16,.138),n(ye,c(1.109,-.112,-.148),c(1.367,-.471,.213),.22,.166),l(ye,[[.932,.019],[1.206,-.109],[1.459,-.473],[1.238,-.503],[1.061,-.24]],.014,.138,.019),l(Qe,[[.964,-.019],[1.135,-.097],[1.328,-.357],[1.167,-.232]],.182,.023,.008),n(ve,c(1.38,-.499,.246),c(1.443,-.618,.349),.148,.134),n(Ee,c(1.373,-.492,.237),c(1.406,-.535,.286),.155,.154),s(a+2),n(re,c(1.45,-.618,.336),c(1.517,-.747,.429),.14,.111,6);for(let u=0;u<3;u++)n(ge,c(1.43+u*.057,-.695,.443),c(1.437+u*.057,-.769,.451),.025);s(a),l(ge,[[.852,.371],[1.027,.286],[1.176,.011],[1.088,-.159],[.873,.012]],-.172,.233,.021),n(re,c(1.084,-.005,.038),c(1.084,-.005,.127),.142,.114,10),n(Ee,c(1.084,-.005,.127),c(1.084,-.005,.166),.088,.082,10),n(ve,c(1.084,-.005,.166),c(1.084,-.005,.189),.049,.044,8),s(a+1),l(re,[[1.085,-.083],[1.34,-.115],[1.736,-.654],[1.31,-.611],[1.169,-.425]],.173,.09,.025),l(ge,[[1.249,-.243],[1.521,-.302],[1.943,-.617],[1.527,-.554],[1.31,-.495]],.279,.049,.009),l(Qe,[[1.509,-.361],[1.908,-.594],[1.479,-.505]],.333,.026,.003),l(ye,[[1.055,-.075],[1.327,-.166],[1.553,-.507],[1.333,-.424],[1.164,-.216]],.294,.092,.02),l(Si,[[1.124,-.141],[1.302,-.218],[1.425,-.404],[1.272,-.321]],.407,.022,.005),l(Ee,[[1.221,-.206],[1.282,-.241],[1.363,-.343]],.436,.018,.004),n(He,c(1.14,-.269,.285),c(1.309,-.466,.34),.033),n(Ee,c(1.25,-.397,.32),c(1.337,-.501,.35),.045),n(ii,c(1.332,-.241,.428),c(1.467,-.415,.414),.015,.009),s(a+2),n(He,c(1.401,-.517,.318),c(1.482,-.703,.489),.144,.131,8),n(re,c(1.414,-.554,.358),c(1.479,-.68,.441),.159,.16,8);for(let u=0;u<4;u++)n(Si,c(1.399+u*.055,-.612,.516),c(1.411+u*.056,-.764,.538),.035,.028,6),n(ge,c(1.411+u*.056,-.764,.538),c(1.389+u*.056,-.783,.494),.031,.024,6);l(ve,[[1.345,-.608],[1.472,-.514],[1.641,-.62],[1.583,-.684],[1.382,-.679]],.528,.055,.011),l(ye,[[1.38,-.6],[1.484,-.561],[1.6,-.63],[1.576,-.661],[1.39,-.651]],.596,.022,.004),s(a+3),n(re,c(.204,-.486,.354),c(.467,-1.028,.514),.246,.176),n(ye,c(.249,-.523,.364),c(.425,-.913,.499),.246,.191),l(re,[[.12,-.43],[.184,-.325],[.381,-.42],[.466,-.714],[.349,-.855],[.224,-.704]],.538,.105,.022),l(Ee,[[.239,-.445],[.371,-.499],[.431,-.714],[.315,-.657]],.669,.045,.005),n(Ee,c(.35,-.56,.484),c(.525,-.904,.591),.034),n(ve,c(.467,-1.039,.409),c(.467,-1.039,.75),.201,.182),s(a+4),n(ge,c(.391,-1.029,.545),c(.684,-1.029,.545),.157,.15,10),n(Ee,c(.679,-1.029,.545),c(.708,-1.029,.545),.112,.095,10),n(re,c(.705,-1.029,.545),c(.724,-1.029,.545),.074,.071,8),n(re,c(.467,-1.038,.586),c(.622,-1.259,1.328),.19,.14),n(ye,c(.478,-1.048,.711),c(.61,-1.213,1.21),.218,.171),n(Qe,c(.601,-1.208,1.197),c(.611,-1.221,1.254),.168,.155),s(a+5),n(ve,c(.622,-1.259,1.302),c(.65,-1.34,1.621),.185,.143),l(ye,[[.367,-1.067],[.542,-.841],[.706,-.876],[.809,-1.259],[.604,-1.441],[.48,-1.345]],1.234,.155,.018),l(re,[[.478,-1.039],[.595,-.915],[.657,-.946],[.725,-1.223],[.617,-1.268]],1.422,.041,.009),n(ii,c(.574,-1.013,1.488),c(.653,-1.194,1.488),.018),s(0),l(ve,[[.147,-.27],[.493,-.289],[.854,-.853],[.481,-.761],[.347,-.683]],.645,.206,.018),l(He,[[.182,-.333],[.418,-.323],[.709,-.671],[.445,-.612],[.303,-.559]],.867,.125,.018),l(ye,[[.202,-.329],[.365,-.352],[.622,-.546],[.432,-.533],[.285,-.455]],1.013,.049,.01),l(re,[[.352,-.53],[.594,-.603],[.894,-.894],[.698,-.868],[.459,-.71]],.87,.102,.013),l(Qe,[[.483,-.627],[.607,-.666],[.856,-.855],[.714,-.807]],.987,.036,.006),n(ve,c(.31,-.503,.911),c(.31,-.503,1.054),.077,.072,10),n(Ee,c(.31,-.503,1.054),c(.31,-.503,1.082),.054,.048,8),s(a+4),n(ve,c(.527,-.873,.873),c(.627,-1.198,1.15),.172,.191),n(He,c(.669,-.815,.855),c(.73,-1.179,1.34),.053,.071),l(ve,[[.63,-.937],[.814,-.861],[1.071,-1.598],[.762,-1.427]],.937,.277,.016),l(ge,[[.694,-.921],[.829,-.958],[1.061,-1.532],[.797,-1.292]],1.225,.103,.012),l(ye,[[.682,-.926],[.847,-.999],[.962,-1.35],[.761,-1.153]],1.349,.052,.011),l(Qe,[[.754,-1.056],[.814,-1.102],[.877,-1.235]],1.414,.014,.004),l(He,[[.342,-1.092],[.483,-.98],[.504,-1.336],[.305,-1.533]],1.121,.309,.014),l(re,[[.398,-1.105],[.536,-.939],[.487,-1.191],[.358,-1.366]],1.456,.043,.011),n(He,c(.58,-.869,1.405),c(.58,-.869,1.463),.045,.039,8),s(a+5),l(Si,[[.477,-1.378],[.506,-1.298],[.722,-1.294],[.827,-1.55],[.773,-1.703],[.531,-1.642]],1.361,.22,.018),l(ye,[[.521,-1.484],[.771,-1.488],[.782,-1.674],[.571,-1.619]],1.595,.085,.013),l(Qe,[[.596,-1.557],[.767,-1.599],[.805,-1.744],[.611,-1.675]],1.687,.049,.006);for(let u=0;u<3;u++)n(ve,c(.593+u*.046,-1.489,1.695),c(.613+u*.046,-1.539,1.695),.012);s(a+6),n(re,c(.532,.648,.095),c(.539,.374,.866),.273,.237,12),l(ye,[[.328,.754],[.524,.896],[.781,.687],[.804,.483],[.634,.224],[.388,.241],[.283,.517]],.561,.251,.031),l(re,[[.385,.748],[.536,.826],[.723,.69],[.716,.592],[.381,.59]],.849,.022);for(let u=0;u<3;u++)n(ge,c(.415+u*.021,.629+u*.055,.889),c(.683-u*.042,.629+u*.055,.889),.013);l(re,[[.609,.849],[.865,.74],[.922,.506],[.818,.185],[.63,.307]],.562,.223,.019),l(He,[[.704,.813],[.846,.767],[.906,.548],[.771,.446]],.805,.087,.01),n(Ee,c(.747,.824,.744),c(.826,.769,.853),.054,.035);for(const[u,h,d,f]of[[.537,.344,.928,.253],[.651,-1.341,1.625,.155]]){s(h<0?a+5:a+6);const g=(v,m,p,M,_)=>n(v,c(u,h,d+m*f),c(u,h,d+p*f),f*M,f*_,16);g(ve,-.61,.02,1.24,1.2),g(ge,.02,.135,1.2,1.11),g(Ee,.135,.18,1.09,1.028),g(Si,.18,.26,1,.94),g(He,.26,.289,.842,.813),g(ii,.289,.34,.779,.723),g(Es,.34,.385,.519,.478);for(let v=0;v<12;v++){const m=v*Math.PI/6,p=Math.cos(m),M=Math.sin(m);n(v%3?ge:He,c(u+p*1.22*f,h+M*1.22*f,d-.28*f),c(u+p*1.097*f,h+M*1.097*f,d+.32*f),f*.161,f*.137,5),n(v%3?ve:Ee,c(u+p*1.08*f,h+M*1.08*f,d+.309*f),c(u+p*.91*f,h+M*.91*f,d+.354*f),f*.129,f*.095,5)}}}return r()}function Rv(i){const t=[],e=[],n=[],r=[];for(const[l,u,h,d]of[[.537,.344,1.031,.19],[.651,-1.341,1.691,.116],[3.773,1.661,.419,.036],[.735,-.787,1.032,.084]])for(const f of[-1,1]){if(d>.1){const v=t.length/3;for(const m of[-1,1])for(const p of[-1,1])t.push(f*l,u,h+.006),e.push(m,p),n.push(1+d);r.push(v,v+1,v+2,v+1,v+3,v+2)}const g=t.length/3;for(let v=0;v<=20;v++){for(const p of[-1,1])t.push(f*l,u,h),e.push(p,v/20),n.push(f*d);const m=g+v*2;v<20&&r.push(m,m+1,m+2,m+1,m+3,m+2)}}const s=new ie;s.setAttribute("position",new Ot(t,3)),s.setAttribute("uv",new Ot(e,2)),s.setAttribute("mode",new Ot(n,1)),s.setIndex(r);const o=new I,a=[new I,new I],c=new me(s,new Ve({transparent:!0,depthWrite:!1,side:Ne,uniforms:{drive:{value:o},tips:{value:a},pose:{value:i}},vertexShader:`
   varying vec2 v; varying float r; attribute float mode;
   uniform vec3 drive,tips[2]; uniform mat4 pose[18];
   void main(){
    v=uv; r=abs(mode);
    mat4 motor=pose[(position.x>0.?2:9)+(position.y<0.?5:6)];
    if(r>1.){
     gl_Position=projectionMatrix*modelViewMatrix*motor*vec4(position+vec3(v*(r-1.)*2.35,0.),1.);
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
    float d=a*(1.59+2.4*boost+tip*1.39)*(.98+.035*sin(25.*drive.x+31.*mode));
    vec3 base=r<.06?(s>0.?tips[0]:tips[1]):position;
    vec3 p=base+vec3(s*.204*(1.-tip),-.463-.144*boost+.245*tip,1.)*d;
    p.x+=.026*drive.y*d*d;
    p.xy+=vec2(1.-.78*tip,s*(.46+.51*tip))*v.x*r*(1.66-.87*a);
    if(r>.1)p=(motor*vec4(p,1.)).xyz;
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
    float waves=sin((v.y-.082*drive.x)*37.);
    float f=abs(v.x)+(.58-.13*drive.z)*v.y+.062*waves;
    vec3 color=mix(vec3(.04,.49,1.),vec3(.18,1.,1.),1.-smoothstep(.13,.84,f));
    color=mix(color,vec3(1.),1.-smoothstep(.15,.54,f));
    float alpha=pow(max(0.,1.-abs(v.x)),1.7)*pow(max(0.,1.-v.y),.82)*smoothstep(0.,.054,v.y);
    gl_FragColor=vec4(color,alpha*(1.55+.24*drive.z)*(r<.06?.54:1.));
   }`}));return c.frustumCulled=!1,c.material.forceSinglePass=!0,{jet:c,drive:o,tips:a}}function Cv(){const i=Array.from({length:18},()=>new te),t=new rn,e=new I,n=new I;function r(m,p,M,_,x,R,A,P){const b=i[m].makeRotationFromEuler(t.set(R,A,P,"YXZ"));e.set(M,_,x),n.copy(e).applyMatrix4(b).negate().add(e),b.setPosition(n).premultiply(i[p])}const s=new On,o=bv(i),a=Av(o),c=Tv(o),l=c.clone();l.scale.x=-1;const{jet:u,drive:h,tips:d}=Rv(i),f=new On;s.add(f),s.userData.wake={frame:f,tips:d},f.add(a,c,l,u);const g=[c,l];function v(m,p,M,_=0,x=0,R=0,A=0,P=0){h.set(m,p,M);const b=1-M,S=b*Math.sin(m*2.3);f.position.y=S*.081,f.rotation.set(-.195-.21*M-.029*_+.019*S,-.074*p,.033*S),r(1,0,0,.96,-.42,.137*M+.216*x-.111*_,-.36*p,-.16*p),r(16,0,.19,0,0,.17*b,-.128*M,.195*M+.045*_-.086*b),r(17,0,.22,0,.2,0,-.066*M,.102*M+.052*_);for(let y=0;y<2;y++){const T=y?-1:1,L=y?9:2,O=g[y],U=(p-.56*R)*T,F=b*Math.sin(2.02*m+1.45*T),B=Math.cos(1.54*m+.5*T);r(L,0,.77*T,.6,-.32,-.273*M-.206*U+.111*F-.37*A,-.097*p,T*(.14*b-.174*M-.095*_+.154*U+.059*F)+.32*R+.11*P),r(L+1,L,1.04*T,.016,-.29,.18*b-.123*M-.152*_+.12*x,T*(-.17*M-.18*_+.093*U),T*(.206*U+.074*S-.068*_)),r(L+2,L+1,1.416*T,-.539,.326,.21*b-.12*_,.15*p,T*(.162*_-.126*b)),r(L+3,0,.204*T,-.486,.354,.164*F-.205*U+.356*_+.29*x+.14*A,.073*p,T*(.085*b-.162*M-.113*_-.103*U)),r(L+4,L+3,.467*T,-1.038,.552,.17*b-.189*M-.391*_+.089*U-.103*F+.5*A+.19*T*P,-T*.078*M,-.086*p),r(L+5,L+4,.621*T,-1.259,1.301,-.138*b+.16*M+.08*U-.23*x-.065*F,T*.11*M,.091*p-.17*P),r(L+6,0,.532*T,.648,.095,.109*b-.128*x+.037*U,.109*p+T*.082*_,-.13*p),O.position.set(.56*T,.59,.018),O.rotation.set(.04-.103*M-.075*U,-T*(.088+.324*M+.398*_+.086*U),T*(.015+.052*B*b-.234*M-.103*_+.189*U+.31*A),"YXZ"),O.updateMatrix(),d[y].set(3.243,1.27,.377).applyMatrix4(O.matrix)}}return v(0,0,0),{group:s,update:v}}function Pv(i){const t=new ie,e=4*i,n=new Te(new Float32Array(3*e),3).setUsage(Dl),r=n.clone(),s=new Te(new Float32Array(2*e),2),o=[];for(let u=0;u<e;u+=2){const h=u/2%i/(i-1);h<1&&o.push(u,u+1,u+2,u+1,u+3,u+2),s.setXY(u,-1,h),s.setXY(u+1,1,h)}t.setIndex(o),t.setAttribute("position",n),t.setAttribute("travel",r),t.setAttribute("uv",s);const a=new I,c=new Ve({transparent:!0,side:Ne,depthWrite:!1,forceSinglePass:!0,uniforms:{power:{value:a}},vertexShader:`
    attribute vec3 travel;
    uniform vec3 power;
    varying vec2 v;
    void main(){
     v=uv;
     vec4 p=modelViewMatrix*vec4(position,1.);
     vec3 d=mat3(modelViewMatrix)*travel;
     vec2 tangent=d.xy*p.z-p.xy*d.z;
     vec2 normal=vec2(-tangent.y,tangent.x)/max(.0001,length(tangent));
     float width=(.035+.105*power.x+.28*power.y+.095*power.z)*(.5+2.*v.y);
     p.xy+=normal*v.x*width;
     gl_Position=projectionMatrix*p;
    }`,fragmentShader:`
    uniform vec3 power;
    varying vec2 v;
    void main(){
     float d=abs(v.x);
     float spine=1.-smoothstep(.025,.19,d);
     float edge=(1.-d)*(1.-d);
     float glow=mix(.51,.8,power.y);
     float fog=(glow*edge+.69*spine)*(1.-smoothstep(.02,1.,v.y));
     vec3 c=mix(vec3(.08,.36,1.),vec3(.11,.96,1.),edge);
     c=mix(c,vec3(.72,1.,1.),spine);
     gl_FragColor=vec4(c,fog*max(.32,max(power.x,power.y)));
    }`}),l=new me(t,c);return l.frustumCulled=!1,{mesh:l,pos:n,dir:r,power:a}}function Lv(i){const t=new ie,e=on(240),n=[],r=[],s=[];for(let l=0;l<(i?54:92);l++){const u=l*2.39996+e()*.19,h=e(),d=n.length/2;for(const f of[0,1])for(const g of[-1,1])n.push(g,f),r.push(Math.cos(u),Math.sin(u),h);s.push(d,d+1,d+2,d+1,d+3,d+2)}t.setIndex(s),t.setAttribute("position",new Ot(r,3)),t.setAttribute("uv",new Ot(n,2));const o=new I,a=new Ve({transparent:!0,depthWrite:!1,side:Ne,forceSinglePass:!0,uniforms:{spark:{value:o}},vertexShader:`
    varying vec2 v;
    varying float alpha;
    uniform vec3 spark;
    void main(){
     v=uv;
     float h=position.z;
     float t=clamp(spark.x-h*.14,0.,1.);
     vec2 dir=position.xy;
     float radius=2.6+1.6*h+t*(3.+6.*h)+v.y*(.16+.82*h);
     float width=(.032+.094*h)*(1.-t)*(.39+v.y);
     vec2 arc=dir*radius+vec2(dir.y,-dir.x)*(width*v.x+t*t);
     alpha=smoothstep(.0,.04,t)*(1.-smoothstep(.17,.86,t));
     gl_Position=projectionMatrix*modelViewMatrix*vec4(arc,-spark.z-h*2.-t*5.,1.);
    }`,fragmentShader:`
    varying vec2 v;
    varying float alpha;
    uniform vec3 spark;
    void main(){
     float k=1.-abs(v.x);
     vec3 c=mix(vec3(.0,.77,1.),vec3(1.,.56,.06),spark.y);
     gl_FragColor=vec4(mix(c,vec3(1.),k*k),alpha*k*2.7);
    }`}),c=new me(t,a);return c.frustumCulled=!1,{mesh:c,spark:o}}function Dv(i,t){const e=new On,n=t?29:47,r=Pv(n),s=Lv(t);e.add(r.mesh,s.mesh),i.add(e);const o=Array.from({length:56},()=>({t:0,at:new I,tips:[new I,new I]})),a=new I,c=new I,l=new I,u=new I(0,0,1);let h,d,f,g,v,m;function p(){v=h=d=m=0,g=f=-1/0,r.mesh.visible=s.mesh.visible=!1}p();function M(_,x,R){if(_===g)return;x.updateMatrixWorld(!0);const{frame:A,tips:P}=x.userData.wake;_-g>.18&&(v=0),(v<2||g-o[1].t>=1/120)&&(o.unshift(o.pop()),v=Math.min(o.length,v+1));const b=o[0];b.at.copy(x.position),b.t=_;for(let T=0;T<2;T++)b.tips[T].copy(P[T]).applyMatrix4(A.matrixWorld);m=Math.max(Math.abs(R.roll),m*Math.exp(-7*(_-g))),g=_;const S=Math.min(1,R.overdrive*4);if(r.power.set(R.power,m,S),r.mesh.visible=!R.view&&v>1,r.mesh.visible){const T=Math.min(_-o[v-1].t,.117+.106*R.power+.21*m+.06*S);let L=1;for(let O=0;O<n;O++){const U=_-O*T/(n-1);for(;L<v-1&&o[L].t>U;)L++;const F=o[L],B=o[L-1],tt=(U-F.t)/(B.t-F.t);c.lerpVectors(F.at,B.at,tt).sub(b.at).multiplyScalar(-.67-.13*R.power);for(let G=0;G<2;G++){a.lerpVectors(F.tips[G],B.tips[G],tt).add(c);const ct=2*(G*n+O);for(let ht=ct;ht<=ct+1;ht++)r.pos.setXYZ(ht,a.x,a.y,a.z)}}for(let O=0;O<2;O++)for(let U=0;U<n;U++){const F=2*(O*n+U);a.fromBufferAttribute(r.pos,F+(U===n-1?0:2)),a.sub(c.fromBufferAttribute(r.pos,F-(U?2:0)));for(let B=F;B<=F+1;B++)r.dir.setXYZ(B,a.x,a.y,a.z)}r.pos.needsUpdate=r.dir.needsUpdate=!0}R.points>h&&(f=_,h=R.points,s.spark.y=+(R.perfect>d),d=R.perfect,s.mesh.position.copy(x.position),v>1?(l.subVectors(o[1].at,x.position).normalize(),s.mesh.quaternion.setFromUnitVectors(u,l)):s.mesh.quaternion.copy(x.quaternion));const y=_-f;s.mesh.visible=y<.38,s.mesh.visible&&(s.spark.x=y/.38,s.spark.z=(R.view?5.7:0)+y*R.speed*.79)}return{group:e,reset:p,update:M}}const Zi=12899300,Dh=8953530,Ei=1782861,Sn=3821673,ri=1054504,bi=12088361,Zc=11082549,zo=647935;function Vo(i,t){const e=[],n=[],r=[];function s(l,u,h,d,f){const g=new Vt(u),v=l.attributes.position,m=l.attributes.normal;for(let p=0;p<(l.index?l.index.count:v.count);p++){const M=l.index?l.index.getX(p):p;e.push(v.getX(M)+h,v.getY(M)+d,v.getZ(M)+f),n.push(m.getX(M),m.getY(M),m.getZ(M)),r.push(g.r,g.g,g.b)}}function o(l,u,h,d=.032,f=.009){const g=new wr(h.map(([v,m])=>new ut(v,-m)));s(new _s(g,{depth:d,bevelSegments:1,bevelSize:f,bevelThickness:f}).rotateX(-Math.PI/2),l,0,u,0)}function a(l,u,h,d,f,g,v="z",m=f){const p=new ti(f,m,g,12);v==="z"&&p.rotateX(Math.PI/2),v==="x"&&p.rotateZ(-Math.PI/2),s(p,l,u,h,d)}t(a,o);const c=new ie;for(const[l,u]of[["position",e],["normal",n],["color",r]])c.setAttribute(l,new Ot(u,3));return new me(c,i)}function Iv(i,t){for(const[e,n,r,s]of[[0,.334,.32,ri],[.091,.347,.069,bi],[.18,.401,.09,Sn],[.245,.414,.024,zo],[.303,.442,.09,ri],[.408,.501,.114,Zi],[.55,.516,.18,Ei],[.66,.524,.065,Zc]])i(s,0,0,e,n,r);i(Ei,0,0,3.5,.71,5.87,"z",.5);for(let e=0;e<5;e++)i(e===1?bi:Sn,0,0,2.07+.19*e,.665,.103);i(Zi,0,0,3.61,.738,1.42);for(const e of[1,-1]){const n=(r,s,o,a,c)=>t(r,s,o.map(([l,u])=>[l*e,u]),a,c);n(Dh,-.2,[[.32,.54],[.57,.62],[.81,1.4],[.87,2.43],[.43,2.3]],.49,.035),n(Zi,.17,[[.31,.46],[.523,.569],[.739,1.4],[.78,2.34],[.37,2.34]],.245,.036),n(Sn,.426,[[.465,.73],[.558,.84],[.643,1.3],[.515,1.258]],.014);for(let r=0;r<3;r++){const s=.51+.028*r,o=.865+.125*r;n(r===0?bi:ri,.45,[[s-.04,o],[s+.03,o+.034],[s+.045,o+.09],[s-.03,o+.065]],.009,.004)}i(Sn,e*.472,.01,.4,.134,.108,"x"),i(bi,e*.539,.01,.4,.08,.034,"x"),i(Dh,e*.333,.428,1.04,.061,1.03),i(bi,e*.333,.428,1.42,.083,.78)}t(Ei,.365,[[-.33,.395],[.33,.395],[.46,2],[-.46,2]],.237,.035);for(const e of[1,-1])t(Zi,.559,[[.075*e,.514],[.245*e,.451],[.365*e,.965],[.463*e,1.81],[.09*e,1.695]],.124,.023),t(Zc,.705,[[.162*e,.86],[.308*e,.748],[.318*e,.82],[.16*e,.932]],.01,.002);t(Sn,.58,[[-.38,1.76],[.38,1.76],[.41,2.24],[-.41,2.24]],.064);for(let e=-1;e<2;e++)t(e?Ei:zo,.66,[[.165*e-.051,1.835],[.165*e+.051,1.835],[.165*e+.051,2.04],[.165*e-.051,2.04]]);t(zo,.61,[[-.03,.57],[.03,.57],[.048,1.69],[-.048,1.69]])}function Uv(i,t){t(ri,-.183,[[-.26,0],[.26,0],[.424,-.684],[.342,-.841],[-.406,-.841]],.32,.043),t(Sn,.12,[[-.29,.004],[.251,.004],[.391,-.638],[-.421,-.665]],.08,.025),t(Zi,.186,[[-.244,-.048],[.229,-.048],[.32,-.287],[.266,-.677],[-.311,-.693],[-.362,-.371]],.077,.031),t(Ei,.29,[[-.24,-.222],[-.02,-.13],[.191,-.212],[.057,-.525],[-.087,-.536]]),i(Sn,-.017,.337,-.293,.157,.041,"y"),i(bi,-.017,.365,-.293,.129,.019,"y"),i(ri,-.017,.379,-.293,.103,.022,"y"),i(zo,-.017,.391,-.293,.066,.014,"y");for(let e=0;e<4;e++){const n=-.321+.211*e;i(Sn,n,.043,-.775,.125,.18,"x"),i(Ei,n,.142,-.749,.082,.174,"x"),t(e===0?Zc:Zi,.203,[[n-.071,-.83],[n+.071,-.83],[n+.071,-.653],[n,-.582],[n-.071,-.653]],.041)}}function Nv(i,t){for(let e=0;e<4;e++){const n=-.321+e*.211,r=[.315,.369,.318,.233][e],s=.101-e*.004;i(ri,n,0,-r/2,s,r),t(Sn,.056,[[n-.075,-.04],[n+.075,-.04],[n+.075,-r+.063],[n-.075,-r+.063]],.049),i(Ei,n,0,-r,s,.179,"x"),i(ri,n,-.146,-r,s*.86,.284,"y"),i(Sn,n,-.232,-r,.081,.158,"x"),i(ri,n,-.255,-r+.085,.07,.198),i(bi,n,-.134,-r,.091,.033,"y")}}function Fv(i,t){i(Sn,0,0,0,.145,.26,"x"),i(Ei,0,0,-.176,.134,.343),t(Zi,.07,[[-.097,-.308],[.072,-.255],[.105,-.013],[-.098,-.051]],.079),i(bi,0,0,-.323,.137,.046),i(ri,0,0,-.452,.116,.223),i(Sn,.067,0,-.529,.108,.149,"x")}function Ov(i){const t=new On,e=new Rr({vertexColors:!0,specular:6979997,shininess:55});e.onBeforeCompile=l=>{l.fragmentShader=l.fragmentShader.replace("#include <opaque_fragment>",`
     vec3 eye=normalize(vViewPosition);
     float rim=pow(1.-max(dot(eye,normal),0.),3.);
     vec3 reflection=reflect(-eye,normal);
     float streak=smoothstep(.72,.97,reflection.y);
     outgoingLight=outgoingLight*.68+diffuseColor.rgb*.23+(.084*rim+.17*streak)*vec3(.45,.78,1.);
     if(vColor.g>.7&&vColor.r<.01)outgoingLight+=vec3(.025,.93,1.);
     #include <opaque_fragment>
   `)};const n=Vo(e,Iv),r=Vo(e,Uv),s=Vo(e,Nv),o=Vo(e,Fv);s.position.set(0,.043,-.775),o.position.set(-.387,-.031,-.246),r.add(s,o),n.add(r);const a=[n,n.clone()];t.add(...a),i.add(t),t.visible=!1;function c(l,u,h,d,f){const g=i.aspect,v=Math.tan(i.fov*Math.PI/360),m=v*Math.min(.264,.266*g);for(let p=0;p<2;p++){const M=a[p],_=p?-1:1,x=M.children[0],R=u*_,A=f*_,P=Math.sin(l*2.17+_)*.013;M.scale.set(_*m,m,m),M.position.set(_*v*g*(.535+.035*R+.062*A+.044*d),v*(-.58-.05*d+.082*R+.146*A+.057*h+P),-1),M.rotation.set((g<1?.47:.27)-.087*h+.057*R,_*.27,_*(.18+.23*A+.064*R),"YXZ"),x.rotation.set(.21+.18*h-.085*d,-.07,-.06+.14*R-.147*A),x.children[0].rotation.x=-.26-.5*d-.22*Math.abs(A),x.children[1].rotation.set(-.15-.35*d,-.22+.45*d,.14)}}return{group:t,update:c}}const Bv=60,Ln=1800,jc=["晴空海岛","深海秘境","日落沙海","霓虹星城"],ze=(i,t,e)=>Math.max(t,Math.min(i,e)),gn=i=>9*Math.sin(i*.024)-5*Math.sin(i*.042)+2*Math.cos(i*.063),tn=i=>-.04*i+1.45*Math.sin(i*.026)+.55*Math.cos(i*.067),ws=3.15;function zv(i=!1){const t=[],e=[0,1,0,-1,-1,0,1,1,0,-1,0,1,0,-1,0,1,1,0,-1,0,-1,0,1,0,1,0,-1,-1,0,1,0,-1,0,1,0,-1,0,1,1,0,-1,0,-1,0,1,0,1,0,-1,0],n=[2,9,16,21,25,30,35,39,43,48],r=[5,13,19,23,27,33,37,41,46],s={0:["magnet"],3:["prism","shield"],7:["boost"],11:["shield","magnet"],14:["magnet","boost"],17:["prism"],20:["shield","prism"],24:["magnet"],26:["boost","shield"],29:["prism","magnet"],32:["shield"],34:["magnet","boost"],36:["prism"],38:["shield","magnet"],42:["boost","prism"],45:["magnet","shield"],47:["prism"]};if(e.forEach((o,a)=>{const c=12+a*35.8;for(let u=0;u<3;u++)t.push({d:c+u*6.7,x:o*ws,kind:"star"});if(n.includes(a)||r.includes(a)){t.push({d:c+22,x:0,kind:n.includes(a)?"hurdle":"beam"});return}if(s[a]){const u=o!==0?0:e[a+1];s[a].forEach((h,d)=>t.push({d:c+22,x:(d?u:o)*ws,kind:h}))}if(a<2||a%5===0)return;let l=o===0?a%3===0?-1:1:0;a%4===1&&(l=o===0?-l:-o),t.push({d:c+7,x:l*ws,kind:"block"}),a>=18&&a%3===0&&t.push({d:c+7,x:(-o-l)*ws,kind:"block"})}),i)for(const o of t)o.x=-o.x,o.kind==="hurdle"?o.kind="beam":o.kind==="beam"&&(o.kind="hurdle");return t.sort((o,a)=>o.d-a.d)}function Vv(i){return i.count>=i.goal&&i.dodges>=i.required}function Jc(i=!1){return{d:0,x:0,dx:0,speed:0,count:0,streak:0,bestRun:0,hits:0,magnet:0,cool:0,bump:0,elapsed:0,items:zv(i),lastZone:0,challenge:i,goal:i?120:Bv,required:i?12:0,air:0,flight:0,duck:0,shield:!1,boost:0,dodges:0,pickups:0}}function Hv(i){return i.cool>0?!1:(i.magnet=Math.max(i.magnet,2.6),i.cool=8,!0)}function kv(i){return i.flight>0?!1:(i.flight=1,!0)}function Gv(i){const t=i.d+2*Math.max(12,i.speed);for(const e of i.items){if(e.d>t)break;if(!e.done&&(e.kind==="hurdle"||e.kind==="beam"))return e}return null}function Wv(i,t){i.pickups++,t.kind==="shield"&&(i.shield=!0),t.kind==="boost"&&(i.boost=3,i.bump=0),t.kind==="magnet"&&(i.magnet=4),t.kind==="prism"&&(t.bonus=Math.min(3,150-i.count),i.count+=t.bonus)}function Ih(i,t,e){t.kind==="hurdle"&&i.air>=.72||t.kind==="beam"&&i.duck>=.7&&i.air===0?(i.dodges++,e("dodge",t)):i.boost>0||i.shield?(i.boost||(i.shield=!1),e("guard",t)):i.bump<.18&&(i.hits++,i.bump=1,i.streak=0,i.count=Math.max(0,i.count-2),e("hit",t))}function Xv(i,t,e,n,r=!1){i.elapsed+=t;for(const c of["magnet","cool","bump","boost","flight"])i[c]=Math.max(0,i[c]-t);i.air=6.3*i.flight*(1-i.flight),i.duck+=((r&&!i.flight?1:0)-i.duck)*(1-Math.exp(-t*13));const s=(13.5+5.6*i.d/Ln)*(1-.64*i.bump)*(i.boost>0?1.38:1)*(i.challenge?1.2:1);i.speed+=(s-i.speed)*(1-Math.exp(-t*3)),i.d=Math.min(Ln,i.d+i.speed*t);const o=(ws*ze(e,-1,1)-i.x)*(1-Math.exp(-t*7.8));i.dx+=(o/t-i.dx)*(1-Math.exp(-t*12)),i.x+=o;for(const c of i.items){if(c.done)continue;const l=c.d-i.d;if(l>9)break;const u=Math.abs(i.x-c.x);if(c.kind==="star")i.magnet>0&&l<8&&(c.pulled=!0),l<=1.85&&(u<1.23||c.pulled)?(c.done=!0,i.count=Math.min(150,i.count+1),i.streak++,i.bestRun=Math.max(i.bestRun,i.streak),n("star",c)):l<.32&&(c.done=!0,i.streak=0);else if(c.kind==="beam"||c.kind==="hurdle"){if(l>.55)continue;c.done=!0,Ih(i,c,n)}else l<1.25&&(c.done=!0,c.kind==="block"?u<1.42&&Ih(i,c,n):u<1.26&&(Wv(i,c),n("pickup",c)))}const a=Math.min(jc.length-1,Math.floor(i.d/450));a!==i.lastZone&&(i.lastZone=a,n("zone")),i.d===Ln&&n("finish")}const{sin:Ye,cos:an,PI:Ts}=Math,qv=new I(0,1,0),Ur=8,Kc=60,Qc=1.9,Nr=.84;function Yv(i){return i<.16?i*i/(2*.16*(1-.16)):i>1-.16?1-(1-i)**2/(2*.16*(1-.16)):(i-.16/2)/(1-.16)}function $v(i){const t=on(726),e=[];for(let a=0;a<112;a++){const c=t()*Ts*2,l=3+t()*7;e.push(l*an(c),l*Ye(c),t()*38,l*an(c),l*Ye(c),t()*1.4)}const n=new ie,r=new Ot(e,3);n.setAttribute("position",r);const s=new fu({color:13499135,transparent:!0,depthWrite:!1,blending:Xr}),o=new xp(n,s);return o.frustumCulled=!1,i.add(o),(a,c,l,u)=>{s.opacity=.045+.24*c+.25*l,s.color.setHex(l>0?u?16768627:7534335:13499135);for(let h=0;h<r.count;h+=2){const d=-37+(e[h*3+2]+a)%38;r.setZ(h,d),r.setZ(h+1,d+(.32+c+l*2.6)*e[h*3+5])}r.needsUpdate=!0}}function Zv(i,t,e){const n=new cu,r=new sn(62,1,.13,2600);n.fog=new go(13492207,.00134);const s=Mv(n,t),o=Ev(n,t),a=Cv(),c=e?null:$v(r),l=e?null:Dv(n,t),u=Ov(r),h=new ku(16772036,2.69);h.castShadow=!t,h.shadow.mapSize.set(2048,2048),Object.assign(h.shadow.camera,{left:-152,right:152,bottom:-152,top:152,near:8,far:720}),h.shadow.camera.updateProjectionMatrix(),h.shadow.normalBias=.19,h.shadow.bias=-32e-5,h.shadow.intensity=.83,n.add(new Bu(16775935,10074879,1.89),h,h.target,r,a.group);const d=uv(),f=d.clone(),g=[d,d.clone(),d.clone(),d.clone()];n.add(...g,f);const v=new I,m=new I,p=new I,M=new I,_={speed:0,alt:0,heading:0,points:0,distance:0,power:0,next:0,bearing:0,level:0,view:!1};let x,R,A,P,b,S,y,T,L,O=0,U=0,F=0;function B(){g.forEach((k,q)=>{const[,ot,Tt,Rt]=k.children;ot.visible=Tt.visible=q===0,Rt.visible=(P+q)%4===1})}function tt(k){return T<Nr||_.ended?!1:(y=k,T=0,!0)}function G(k,q,ot){let Tt=1/0;const Rt=ot+.35*Ye(++P*1.91);for(const D of[0,.27,-.27,.54,-.54]){const Q=Rt+D;let Y=28;for(let at=15;at<=360;at+=15){const it=$c(q.x+Ye(Q)*at,q.z-an(Q)*at);Y=Math.max(Y,it-Math.max(0,at-210)*.28)}const j=Math.max(Y+25,ze(q.y+37*Ye(P*2.3),70,238)),K=Math.abs(D)*74+Math.abs(j-q.y);K<Tt&&(Tt=K,k.position.set(q.x+Ye(Q)*210,j,q.z-an(Q)*210),k.rotation.set(0,-Q,0))}}function ct(k=!1){l?.reset(),l&&(l.group.visible=!0),f.visible=!1,v.set(0,142,0),m.set(0,0,-1),x=R=A=P=b=S=y=U=F=0,T=Nr,Object.assign(_,{speed:41,alt:v.y,heading:0,points:0,distance:0,power:0,next:100,bearing:0,level:0,view:!1,roll:0,rotation:0,trial:k,remaining:Kc,elapsed:0,combo:0,perfect:0,stunts:0,acro:!1,bestCombo:0,overdrive:0,last:"",ended:!1}),g[0].position.set(0,142,-100),g[1].position.set(0,142,-280);for(const q of g)q.rotation.set(0,0,0);for(let q=2;q<4;q++)G(g[q],g[q-1].position,-g[q-1].rotation.y);B()}function ht(k,q,ot,Tt){if(_.ended)return!1;S+=k,_.elapsed=S,_.last="",_.overdrive=Math.max(0,_.overdrive-k),_.trial&&(_.remaining=Math.max(0,_.remaining-k)),T+=k;const Rt=Math.min(T/Nr,1);_.roll=Rt<1?y*Ye(Ts*Rt):0,_.rotation=T<Nr+.24?y*Yv(Rt)*Ts*2:0;const D=(gt,Bt,Nt)=>Fn.lerp(gt,Bt,1-Math.exp(-Nt*k));b=Math.max(0,b-k),_.power=D(_.power,Tt||b>0||_.overdrive>0||T<Nr-.08?1:0,3.8),_.speed=41+42*_.power+(_.overdrive>0?18:0),x=D(x,q,5.9),U=D(U,x,6.4),F=D(F,_.power,5),_.heading=(_.heading+x*k*(1.26-.31*_.power))%(2*Ts);const Q=_.heading,Y=Q+.145*_.roll;m.set(Ye(Y),0,-an(Y));const j=v.y;let K=0;for(let gt=8;gt<=160;gt+=8){const Bt=$c(v.x+m.x*gt,v.z+m.z*gt);Bt>0&&(K=Math.max(K,(Bt+10-j)/Math.max(5,gt-12)))}const at=k*_.speed;let it=at/Math.hypot(1,K);A=D(A,ot*.8,5.4);const W=$c(v.x+m.x*it,v.z+m.z*it)+8,Et=ze(Math.max(A*at,K>0?K*it:-at,W-j),-at,at);v.y=ze(j+Et,16,490),v.y<W&&(it=0),v.addScaledVector(m,it),_.distance+=Math.hypot(it,v.y-j),_.alt=v.y,R=D(R,ze(Math.atan2(v.y-j,at),-.56,.56),4.6);const Mt=g[0],C=Mt.position,E=C.x-v.x,z=C.z-v.z,X=E*m.x+z*m.z;_.next=Math.round(C.distanceTo(v));const rt=E*Ye(Mt.rotation.y)+z*an(Mt.rotation.y),J=it*an(Mt.rotation.y+Y),At=J>0?rt/J:-1,mt=At>=0&&At<1?Math.hypot(E+m.x*At*it,z+m.z*At*it,C.y-v.y+(v.y-j)*At):1/0,Ct=mt<20.45;if(Ct&&(_.points++,_.combo++,b=1.6,_.bestCombo=Math.max(_.bestCombo,_.combo),_.last=mt<=8.48?"perfect":"gate",_.last==="perfect"&&(_.perfect++,_.trial&&(_.remaining+=2)),L=_.last==="perfect",_.acro=T<Nr,_.acro&&_.stunts++,(_.combo%3===0||_.acro)&&(_.overdrive=2.25),f.children[3].visible=Mt.children[3].visible,f.children[1].visible=!1,f.position.copy(C),f.rotation.copy(Mt.rotation),f.visible=!0),f.visible&&f.position.distanceToSquared(v)>1296&&(f.visible=!1),rt>=0||X<-38||_.next>365){if(Ct||(_.combo=0,_.last="miss"),g.push(g.shift()),Ct||g[0].position.distanceTo(v)<320)G(g[3],g[2].position,-g[2].rotation.y);else{G(g[0],v,Q);for(let gt=1;gt<4;gt++)G(g[gt],g[gt-1].position,-g[gt-1].rotation.y)}B(),_.next=Math.round(g[0].position.distanceTo(v))}const Lt=g[0].position,lt=Math.atan2(Lt.x-v.x,v.z-Lt.z)-Q;return _.bearing=Math.atan2(Ye(lt),an(lt)),_.level=Lt.y-v.y,_.ended=_.trial&&(_.remaining<=0||_.points>=Ur),Ct}const vt=new I,wt=new Ni,Wt=new rn;function Yt(k,q){const ot=i.domElement,Tt=ot.clientWidth,Rt=ot.clientHeight,D=Tt/Rt,Q=D>=1.3,Y=Ye(k*.48);r.fov+=(54-r.fov)*q,r.setViewOffset(Tt,Rt,Q?-Tt*.24*q:0,q*Rt*(Q?-.046:-.038),Tt,Rt),vt.set(0,157+.42*Y,0),wt.setFromEuler(Wt.set(-.065,.04*an(k*.23),.02*Y,"YXZ")),r.position.lerp(vt,q),r.quaternion.slerp(wt,q);const j=Q?Math.max(8.9,14.25/D):Math.max(16.9,8.7/D);p.set(0,.15*Ye(k*1.67),-j).applyQuaternion(wt).add(vt),a.group.position.lerp(p,q),wt.setFromEuler(Wt.set(.07+.03*Y,.66+.125*Y,-.29+.068*an(k*.9),"YXZ")),a.group.quaternion.slerp(wt,q)}function qt(k){l&&(l.group.visible=!1),O=k,Yt(k,1),a.group.visible=!0,a.update(k,-.42,.35+.1*an(k));for(const q of g)q.visible=!1;f.visible=!1;for(const q of r.children)q.visible=!1;nt(k,r.position)}function et(k=0){if(r.view?.enabled){r.clearViewOffset();for(const X of g)X.visible=!0,X.scale.setScalar(1);for(const X of r.children)X.visible=!0}const{heading:q,power:ot,view:Tt}=_,Rt=e?0:x,D=i.domElement;r.aspect=D.clientWidth/D.clientHeight,r.fov=(r.aspect<1?76:62)+(e?0:ot*10),r.updateProjectionMatrix(),u.group.visible=Tt,Tt&&u.update(e?0:S,x,R,ot,_.roll),a.group.visible=!Tt,a.group.position.copy(v);const Q=Math.abs(_.roll),Y=_.rotation,j=e?0:x-U,K=e?0:ot-F;a.group.rotation.set(R*.76-.095-K*.24,-q-.24*j,-x*.86-Y,"YXZ");const at=Tt?0:Math.min(20,Math.max(11.4,7.35/r.aspect))+(e?0:ot*.96);p.set(Tt||e?0:-_.roll*.68,0,at+(Tt||e?0:Q*.82)).applyAxisAngle(qv,-q),r.position.copy(v).add(p),r.position.y+=Tt?1:2.35-at*Ye(R)*.57;const it=Tt&&!e?Y:0;r.rotation.set(R*.61-(Tt?.055:.135),-q-Rt*.064,-Rt*.16-it,"YXZ");const W=e?0:O+Qc-k+S;if(k>0){const X=Fn.smootherstep(k/Qc,0,1);Yt(W,X);const rt=Ye(X*Ts);a.update(W,-.42*X,(.35+.1*an(W))*X+.53*rt,.55*rt,0);const J=Fn.smoothstep(1-X,.18,.68);for(const At of g)At.visible=J>0,At.scale.setScalar(J)}else a.update(W,x,ot,Q,R,j,K,_.roll),l?.update(S,a.group,_);c?.(_.distance,ot,ze((b-1.23)/.37,0,1),L),nt(S,v);const Et=g[0],Mt=Et.rotation.y,C=-m.x*Ye(Mt)-m.z*an(Mt),E=((v.x-Et.position.x)*Ye(Mt)+(v.z-Et.position.z)*an(Mt))/Math.max(.05,C),z=ze(E,24,360);M.copy(v).addScaledVector(m,z),M.y+=A*z,_.aligned=C>0&&E>0&&M.distanceToSquared(Et.position)<=8.48**2,M.project(r),_.aimX=ze(M.x,-.86,.86)*.5*D.clientWidth,_.aimY=ze(-M.y,-.48,.48)*.5*D.clientHeight}function nt(k,q){h.target.position.copy(q),h.position.copy(q).add(p.set(216,235,-157)),o(q.x,q.z),s(r,e?0:k),i.shadowMap.needsUpdate=!0,i.render(n,r)}return{reset:ct,tick:ht,render:et,state:_,dodge:tt,showcase:qt}}function jv(i,t,e){const n=new Bu(16777215,11255807,1.94),r=new ku(16777215,3.05);i.add(r,r.target,n);for(const f of[r,n])f.layers.enable(1);t.shadowMap.enabled=r.castShadow=!0,t.shadowMap.type=vl,t.shadowMap.autoUpdate=!1;const s=e?768:2048;r.shadow.mapSize.set(s,s),Object.assign(r.shadow.camera,{left:-35,right:35,top:35,bottom:-35,near:2,far:138}),r.shadow.camera.updateProjectionMatrix(),r.shadow.bias=-29e-5,r.shadow.normalBias=e?.074:.037,r.shadow.intensity=.87;const o=f=>f.map(g=>new Vt(g)),a=o([16773071,8650744,16757872,6872575]),c=o([12705535,8900607,16769247,11573247]),l=o([9416703,5664991,11959193,15622842]),u=[new I(.96,.91,-.64),new I(-.24,1,-.33),new I(-.68,.49,-.93),new I(.59,.9,-.52)],h=new he(3.05,2.54,3.82,2.13),d=new I;return(f,g)=>{const v=[g.x,g.y,g.z,g.w];d.set(0,0,0),r.color.setRGB(0,0,0),n.color.setRGB(0,0,0),n.groundColor.setRGB(0,0,0);for(let m=0;m<4;m++)if(v[m]){d.addScaledVector(u[m],v[m]);for(const[p,M]of[[r.color,a[m]],[n.color,c[m]],[n.groundColor,l[m]]])p.r+=M.r*v[m],p.g+=M.g*v[m],p.b+=M.b*v[m]}r.intensity=g.dot(h),r.target.position.set(gn(f+18),tn(f+18),-f-18),r.position.copy(r.target.position).addScaledVector(d.normalize(),68),t.shadowMap.needsUpdate=!0}}function Jv(){const i=new Rr({vertexColors:!0,side:Ne,specular:3486788,shininess:27});return i.onBeforeCompile=t=>{t.vertexShader=`attribute float lit; varying float glow;
`+t.vertexShader.replace("#include <color_vertex>",`#include <color_vertex>
 glow=lit;`),t.fragmentShader=`varying float glow;
`+t.fragmentShader.replace("#include <opaque_fragment>",`
     float rim=pow(1.-max(0.,dot(normal,normalize(vViewPosition))),3.);
     outgoingLight+=rim*(.13*diffuseColor.rgb+vec3(.013,.024,.052));
     outgoingLight=mix(outgoingLight,diffuseColor.rgb,glow);
     #include <opaque_fragment>`)},i}function Kv(i,t,e,n){const r=new sn;r.layers.set(1);const s=new I,o=new I,a=new fi(640,360);return n.reflection.value=a.texture,c=>{const l=tn(c),u=e.position;s.set(0,1,(tn(c+10)-l)/10).normalize(),r.position.copy(u).addScaledVector(s,-2*(u.y-l)*s.y),o.set(0,0,-1).applyQuaternion(e.quaternion).reflect(s),r.up.set(0,1,0).applyQuaternion(e.quaternion).reflect(s),r.lookAt(o.add(r.position)),r.projectionMatrix.copy(e.projectionMatrix),r.updateMatrixWorld(),n.mirror.value.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i.setRenderTarget(a),i.render(t,r),i.setRenderTarget(null)}}function Qv(i){const t=new Rr({vertexColors:!0,side:Ne,specular:2565432,shininess:41});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,i),e.vertexShader=`varying vec2 st; varying vec4 reflected; uniform mat4 mirror;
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
       #include <opaque_fragment>`)},t}function t_(i){const t=["#a2e6ff","#135395","#ffae77","#512c93"].map(o=>new Vt(o)),e=new he(.014,.0175,.0148,.014),n=new me(new xi(324,36,18),new Ve({side:Ge,depthWrite:!1,uniforms:{time:{value:0},weights:{value:new he}},vertexShader:`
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
  `}));n.layers.enable(1),n.renderOrder=-100,i.add(n);const{weights:r,time:s}=n.material.uniforms;return(o,a,c)=>{const l=Fn.smoothstep,u=l(c,397,470),h=l(c,847,920),d=l(c,1297,1370);return r.value.set(1-u,u-h,h-d,d),n.position.copy(o.position),s.value=a,i.fog.color.copy(t[0]).lerp(t[1],u).lerp(t[2],h).lerp(t[3],d),i.fog.density=r.value.dot(e),r.value}}function Uh(i,t,e){const n=new ie,r=new Te(new Float32Array(t),1),s=new Te(new Float32Array(t*3),3),o=new Te(new Float32Array(t*3),3);n.setAttribute("position",o),n.setAttribute("shade",s),n.setAttribute("size",r);const a=new Ve({uniforms:{resolution:{value:800}},vertexShader:`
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
    }`,blending:Xr,transparent:!0,depthWrite:!1}),c=new yp(n,a);c.frustumCulled=!1,c.renderOrder=5,i.add(c);let l=0;return{add(u,h,d,f,g,v=1){l>=t||(o.setXYZ(l,u,h,d),r.setX(l,f),s.setXYZ(l,g.r*v,g.g*v,g.b*v),l++)},flush(u){n.setDrawRange(0,l),o.needsUpdate=s.needsUpdate=r.needsUpdate=!0,a.uniforms.resolution.value=u*.81,l=0}}}const{cos:en,sin:_e,PI:fe}=Math,As=2*fe,Re=new Tc(1,0),Fr=new Po(1,0),tl=new xi(1,12,8),Or="#fff9e6",wi="#0b70ec",Ti="#152849",Br="#65ffec",Ho="#ffd846",ji="#f33c4d",e_="#ffb06f",el=["#945643","#884136","#ad6247"],n_=new yn;function i_(){const i=[],t=[0,.61,.75,.49,-.12],e=[.04,.57,.72,.54,.018];for(let r=1;r<t.length;r++)for(let s of[-1,1]){const o=[0,t[r-1],r-1],a=[0,t[r],r],c=[s*e[r-1],o[1]-.22,o[2]],l=[s*e[r],a[1]-.22,a[2]];s>0?i.push(...o,...a,...c,...a,...l,...c):i.push(...o,...c,...a,...a,...c,...l)}const n=new ie;return n.setAttribute("position",new Ot(i,3)),n.computeVertexNormals(),n}const ko=i_();function Ji({part:i,ball:t},e,n,r,s,o=9){for(let a=0;a<o;a++){const c=a*As/o,l=s*(.65+.22*(a%3));i(ko,["#1bc889","#38d355","#adf238"][a%3],e,n,r,l,l,l,.26-.2*(a%3),c)}for(let a=0;a<3;a++)t("#ffba24",e+.42*en(a*2)*s,n-.25*s,r+.42*_e(a*2)*s,.37*s)}function Go({part:i,pole:t},e){i(Re,"#7d705e",0,-1.15,0,e*.94,1.32,e),t("#ffdf92",0,-.53,0,e,.75,.98,11),t("#84dc51",0,-.075,0,e,.23,.94,11);for(let n=0;n<6;n++){const r=n*As/6;i(Fr,"#c9ffff",en(r)*e*1.09,-.77,_e(r)*e*1.09,e*.39,.083,.19,0,-r+fe/2,0,!0)}}function r_(){return ce(i=>{const{part:t}=i;Go(i,1.76);for(let e=0;e<6;e++)t(Oe(.71,7),e%2?"#c1783d":"#ed9b57",.18*e,.41+.79*e,0,.41-e*.032,.98,.41-e*.032,0,0,-.21);Ji(i,1.01,4.92,0,.99),Ji(i,-.75,.1,.34,.34,7),t(Re,"#6aab29",.18,.28,1.14,.61,.56,.43)})}function s_(){return ce(i=>{const{pole:t,block:e,glow:n,part:r}=i;Go(i,3.72);for(let s=0;s<5;s++){const o=1.86-.17*s;if(t(s%2?ji:Or,0,s*1.24+.61,0,o,1.25,1-.17/o,12),!(s%2))for(let a=0;a<4;a++)r(Oe(1,8),Ti,_e(a*fe/2)*(o-.065),s*1.24+.6,en(a*fe/2)*(o-.065),.25,.15,.3,fe/2,a*fe/2)}t(Ti,0,6.28,0,1.53,.27,1.12,12),t("#ffdb5f",0,7.14,0,1.02,1.45,1,10);for(let s=0;s<8;s++){let o=_e(s*fe/4),a=en(s*fe/4);e(Ti,o,7.14,a,.095,1.55,.095),e(ji,o*1.51,6.67,a*1.51,.085,.55,.085),r(n_,ji,1.4*_e(s*fe/4+fe/8),6.94,1.4*en(s*fe/4+fe/8),1.19,.075,.075,0,s*fe/4+fe/8)}t(ji,0,8.19,0,1.46,.9,.12,12),t(Ti,0,8.79,0,.058,.81),e(ji,.47,9.09,0,.92,.45,.07),n(Ho,0,7.25,1.03,4),Ji(i,-2,.26,1.2,.38),r(Re,"#5bb952",1.86,.43,.65,1.1,.65,1.08)})}function o_(){return ce(i=>{const{part:t,pole:e,block:n}=i;Go(i,4.72);for(const[r,s,o,a]of[[0,-1,4.8,wi],[1.93,1.26,2.58,"#ff7a40"],[-2.13,1,2.99,wi]]){n(Or,r,o/2,s,2.46,o,2.5),n(a,r,o,s,2.68,.18,2.72),r===0&&t(tl,wi,r,o,s,1.26,1.56,1.26),n(a,r,.83,s+1.27,.8,1.68,.18);for(let c of[-1,1])n("#10548b",r+c*.78,1.42,s+1.29,.43,.64,.1),n(a,r+c*.78,1.03,s+1.35,.55,.12,.31),n("#10548b",r+c*1.25,o-.93,s,.12,.76,.66);if(o>4){for(let c=-1;c<=1;c++)n(wi,c*.73,3.71,s+1.24,.44,.88,.16);e("#ffdc52",0,o+1.76,s,.08,.64)}}for(let r of[-3.41,3.35])t(Re,"#36b783",r,.72,0,1.05,1.33,1),Ji(i,r*.86,.15,1.96,.44)})}function a_(){return ce(({part:i})=>{for(const[t,e,n]of[[-2,.06,1.7],[1,.65,2.48],[3,-.28,1.26],[-.06,-.57,2.18]])i(Re,"#efffff",t,e,0,n*1.28,n*.8,n)})}function c_(){return ce(({part:i,block:t})=>{i(Oe(1.44,8),"#f83e4e",0,.21,0,1.95,.8,.9),i(Oe(1,8),Or,0,.64,0,2.81,.22,1.36),t(Ti,0,3.46,0,.09,5.6,.11),t(ji,.51,6,0,1.04,.43,.07);for(const e of[-1,1]){const n=new ie;n.setAttribute("position",new Ot([.15*e,1,0,2.4*e,1,0,.15*e,e===1?5.62:4.66,0],3)),n.computeVertexNormals(),i(n,e===1?Or:Ho,0,0,0,1,1,1,0,0,0,!0)}})}function l_(){return ce(i=>{const{pole:t,block:e}=i;Go(i,3.85),t(Or,0,3,0,2.02,6,.64,12),t(wi,0,.5,0,2.05,.74,.98,12),t(wi,0,6.75,0,1.82,1.64,.03,12),e(wi,0,1,1.88,.9,2,.36);for(let n of[-1,1])e(wi,n*.73,3.18,1.48,.41,.7,.17);Ji(i,-1.88,.16,1.8,.45),Ji(i,2.22,.16,1.53,.48)})}function u_(){return ce(({block:i,ball:t})=>{for(let e=0;e<6;e++){let n=e*fe/3;i("#af6322",2*en(n),2*_e(n),0,4.2,.12,.12,n),i(Or,2.66*en(n)-.37*_e(n),2.66*_e(n)+.37*en(n),-.045,2.51,.65,.063,n),i(Ho,3.55*en(n)-.37*_e(n),3.55*_e(n)+.37*en(n),.016,.24,.66,.07,n)}t(ji,0,0,.05,.47)})}function h_(){return ce(i=>{const{part:t,pole:e}=i;e("#ac6244",0,-1.36,0,.78,2.47,4.51,8),e("#91db34",0,.12,0,3.68,.68,.98,8),t(Re,"#4ebb52",.74,1.1,-1,1.6,1.3,1.5),t(Re,"#6fce34",-1.04,1,-1.26,.84,.83,.78),t(Re,"#8d6659",-.74,-2.61,.38,.56,.94,.56),t(Re,"#8d6659",.52,-3.83,.38,.24,.44,.24);for(let n=0;n<5;n++)i.ball("#ffc038",n*.51-1,.53,1.87,.24);Ji(i,1.61,.69,.69,.35);for(let n=0;n<4;n++){const r=3.4+.61*(n%3),s=n%2?"#5df8ec":"#3ccaea";i.block(s,n*.32-.6,.5-r*.5,3.36,.35,r,.33,0,!0),i.ball(s,n*.32-.6,.07-r,3.36,.087,!0)}})}function Nh(i,t){return ce(({part:e,pole:n,glow:r,ball:s})=>{e(Re,"#2455a1",0,.17,0,2.1,.93,1.82);for(let o=0;o<3;o++){const a=(o-1)*1.1,c=[2.4,3.7,2.81][o],l=(o-1)*.46;n(i,a,c/2,l,.3,c,.69,7);for(let u of[-1,1]){const h=.57*u,d=c*(u>0?.73:.55);e(Oe(1,6),i,a+h*.5,d,l,.16,.92,.16,0,0,-u*.83),n(i,a+h,d+.49,l,.17,.46,.87,6),s(t,a+h,d+.8,l,.21,!0)}s(t,a,c,l,.27,!0),r(i,a,c,l,2.3),e(ko,"#13bfac",a,.49,l,.51,.53,.55,-1.16,o*1.27)}})}function f_(){return ce(({part:i,pole:t,glow:e,ball:n})=>{i(Re,"#473584",.1,0,0,2.7,1.01,2.86);for(let r=0;r<7;r++){const s=1.4*en(r),o=1.4*_e(r),a=1.1+.56*_e(r*2),c=r%2?"#f97746":"#d92a96";t(c,s,.6+a/2,o,.23,a,1.75,8),t("#ffcc75",s,.64+a,o,.43,.16,1,8),t("#651f78",s,.74+a,o,.32,.05,1,8),r%2&&e(e_,s,.9+a,o,1.64)}for(let r=0;r<6;r++)i(ko,r%2?"#00d995":"#47edda",0,.65,0,.72,.56,1.08,-1.45+.34*r%1,r),n("#b2fff2",.3,.7+r*.58,.4,.125,!0)})}function Fh(i){return ce(({part:t,pole:e,ball:n,glow:r})=>{e(i,0,.4,0,1.2,.9,.74,12),t(Re,i,0,.72,0,1.11,.77,1.11),e(Br,0,0,0,1.17,.15,1.05,12);for(let s=0;s<8;s++){const o=As*s/8,a=en(o)*.92,c=_e(o)*.92,l=s%2?1.42:1.92;n(i,a*1.2,.12,c*1.2,.28),t(Oe(.94,5),i,a,-.51,c,.09,1.17,.09,0,0,.27),t(Oe(.7,5),i,a+.04,-1.06-l/2,c,.078,l,.078,0,0,-.18),n(Br,a-.07,-1.03-l,c,.135,!0),n(Br,a,.81,c,.09,!0)}r(i,0,.42,0,5.8);for(let s of[-1,1])n(Ti,.32*s,.61,1.02,.13)})}function d_(){return ce(({part:i,ball:t})=>{const e=[[-1.9,.6,-.31],[.5,1.5,-.2],[1.8,.44,.66],[-.4,-.75,.21],[-3.6,-.6,-.12]];for(const[n,r,s]of e){const o=r>.5?"#ff692c":"#ffcc1c";i(Re,o,n,r,s,.96,.52,.35),i(Re,o,n-1,r,s,.4,.5,.11),i(Fr,"#fff5ce",n+.14,r,s,.13,.56,.43),i(Fr,"#fff5ce",n-.42,r,s,.11,.48,.36);for(let a of[-1,1])t(Ti,n+.52,r+.07,s+a*.25,.115)}})}function p_(){return ce(({part:i,ball:t})=>{const e="#268fd9";i(tl,e,0,0,0,3.12,1.42,1.46),i(tl,"#d5fbff",.46,-.58,0,2.59,.94,1.26),i(Fr,e,-3.2,.44,0,2.24,.81,.88,0,0,-.36);for(let n of[-1,1]){i(Re,e,-5.28,1.1,n*.92,1.23,.21,1.31,0,-.6*n),i(Re,e,.01,-.81,1.61*n,1.58,.32,.55,0,.63*n,.27),t(Ti,1.74,.05,1.21*n,.18),t("#ffffff",1.81,.105,1.36*n,.056,!0);for(let r=0;r<5;r++)t("#88daf6",-1.5+r*.51,.79+.11*en(r),n*1.07,.09)}i(Fr,e,-1.2,1.36,0,.52,.54,.17,0,0,.52)})}function m_(){return ce(({part:i,pole:t})=>{for(const[e,n,r]of[[-1,0,9],[2,1,6],[3,-2,4]]){i(Oe(.54,6),"#174883",e,r*.38,n,2.4,r,2.1),i(Re,"#2e79c3",e,r*.84,n,1.66,1.2,1.67);for(let s=0;s<5;s++)t(s%2?"#18859e":"#0fa9a2",e+_e(s)*1.4,r*.84+s*.09,n+en(s),.11,1.88+_e(s),.72,5)}})}function g_(){return ce(({part:i})=>{for(const[t,e,n]of[[0,0,1],[-3.35,1,.64],[2.54,-1.1,.8]]){let r=-1.87;for(const[s,o,a,c]of[[4,4.14,"#db693c",.63],[.42,2.66,"#ffb35e",.98],[3.52,2.53,"#ce5038",.78],[.59,1.94,"#ff8851",.95],[1.14,1.83,"#ed6c3e",.97],[.68,2.22,"#9e3d35",1.12],[.5,2.64,"#ffac63",.9]])i(Oe(c,7),a,t,r+s*n*.5,e,o*n,s*n+.014,o*n,0,t),r+=s*n}})}function v_(){return ce(({part:i})=>{i(Oe(.08,4),"#f5a540",0,4,0,9.8,9.6,9.8,0,fe/4),i(Oe(.01,4),"#ffe482",0,9.02,0,1.22,1.24,1.22,0,fe/4);for(let t=0;t<9;t++){const e=9.4-t*.98;i(Oe(.97,4),t===6?"#ab503a":"#ffbf61",0,t,0,e,.19,e,0,fe/4)}})}function __(){return ce(({pole:i,block:t,part:e,glow:n})=>{i(el[1],0,.49,0,1.81,1.62,.84,4),e(Oe(.7,4),el[2],0,3.47,0,1.34,5.1,1.34,0,fe/4),e(Oe(.024,4),Ho,0,6.99,0,1.21,2,1.21,0,fe/4);for(let r of[1.21,1.58,5.81])t("#ffb343",0,r,0,2.03,.22,2.03);for(let r=0;r<3;r++)t("#fff38b",0,2.64+r,1.01-r*.085,.32,.32,.12,.79,!0),n("#ff983f",0,2.6+r,1.13,1.5)})}function x_(){return ce(({part:i,pole:t,ball:e})=>{const n="#109d72";i(Re,el[0],0,.08,0,1,.77,1.11);const r=(s,o,a,c,l)=>{t(n,s,o+l*.5,a,c,l,1,7),e(n,s,o+l,a,c),e("#fc376a",s-.08,o+l+c*.91,a,.176)};r(0,0,0,.39,3.28);for(let s of[-1,1]){const o=1.45+s*.23;i(Oe(1,7),n,s*.52,o,0,.24,.85,.24,0,0,fe/2),r(s*.88,o-.17,0,.23,1.03),i(ko,"#b2cc3a",s*.63,.1,.18,.4,.49,.35,-1.12,s)}})}function Oh(i,t){return ce(({part:e,block:n,pole:r,glow:s})=>{const o=[[.43,.37],[.68,1.25],[1.74,2.75],[2.02,3.73],[1.87,4.55],[1.23,5.25],[.37,5.68],[.01,5.71]];for(let a=0;a<16;a++){const c=new Uc(o.map(([l,u])=>new ut(l,u)),2,a*As/16,As/16+.004);e(c,a%2?t:i,0,0,0,1,1,1)}r("#6b4052",0,-.33,0,.42,.55,1.15,7);for(let a of[-1,1])for(let c of[-1,1])n("#743550",a*.3,.26,c*.29,.04,.78,.04);r("#ffca3e",0,.46,0,.46,.13,1),s("#ff9d32",0,.17,.2,1.52)})}function nl(i){return ce(({block:t,part:e,glow:n,pole:r})=>{const s=["#171a4f","#25205b","#181339"][i],o=["#25f4ff","#ff5bca","#b78cff"][i],a=on(320+i),c=[16,22,13][i];t(s,0,c/2-5,0,4.55,c+10,4.56),t("#392c7e",0,c+.26,0,4.86,.57,4.86);for(let u of[-1,1])t(o,u*2.26,c/2-5,2.27,.079,c+10,.16,0,!0),t(o,u*2.26,c/2-5,-2.27,.079,c+10,.16,0,!0),t(o,u*2.38,c-.29,0,.12,.17,4.81,0,!0),t(o,0,c-.29,u*2.34,4.81,.17,.12,0,!0);const l=Math.floor(c/1.26);for(let u=-2;u<l;u++){const h=u*1.26,d=a()>.29?o:"#ffe3bf",f=a()>.58?3.32:1.88;t(d,0,h,2.3,f,.16,.05,0,!0);for(let g of[-1,1])t(d,g*2.29,h,0,.05,.19,f,0,!0);u%3===1&&t("#453f82",0,h-.41,0,4.69,.12,4.72)}i===1?(e(Oe(.45,4),s,0,c+2.1,0,3.14,3.14,3.14,0,fe/4),r(o,0,c+5.27,0,.13,4.61,.09,6),n(o,0,c+7.54,0,2.9)):(t(s,0,c+.96,0,2.96,.97,2.96),t(o,0,c+1.56,0,2.88,.168,2.88,0,!0))})}function M_(){return ce(({part:i,block:t,glow:e})=>{i(Re,"#cbddfa",0,0,0,1.97,.45,.98),i(Re,"#4a268a",-.23,.37,0,1.06,.47,.69),t("#b3f8ff",0,.21,.68,1.88,.11,.06,0,!0);for(let n of[-1,1])i(Re,"#d94076",-.7,0,n*.87,1.44,.29,.28),i(Fr,Br,-2.15,0,n*.87,.84,.12,.12,0,0,0,!0),e(Br,-1.86,0,n*.87,2.67)})}function y_(){return ce(({part:i,block:t,glow:e})=>{for(let n of[1,1.14]){const r=new zn(1,.035,5,24);i(r,n===1?Br:"#ff3baf",0,0,0,n,n,n,0,0,0,!0)}for(let n of[-1,1])t("#8d96ff",n*.21,0,0,.24,.072,.15,-n*.68,!0),e("#98a6ff",n*.28,-.12,0,1.33)})}const il=(i,t)=>({y:t.y+.61*_e(i*1.31+t.d),tilt:.061*_e(.86*i+t.d)}),rl=(i,t)=>({x:t.x+1.63*_e(i*.67+t.d),y:t.y+.64*_e(i*1.8+t.d),tilt:.115*_e(1.8*i+t.d)}),sl=(i,t)=>({y:t.y+.58*_e(.96*i+t.d)}),S_=(i,t)=>({x:t.x+4.3*_e(i*.14+t.d)}),E_=(i,t)=>({tilt:i*.97+t.d}),Bh=(i,t)=>({x:t.x+4.31*_e(.56*i+t.d),tilt:.088*_e(i*2+t.d)});function b_(){const i={palm:r_(),lightTower:s_(),village:o_(),mill:l_(),wings:u_(),floating:h_(),cloud:a_(),yacht:c_(),crimson:Nh("#f44278","#ffb9a4"),lemon:Nh("#ff922d","#fff892"),sponge:f_(),reef:m_(),jelly:Fh("#fd7ada"),blueJelly:Fh("#43bfff"),shoal:d_(),whale:p_(),mesa:g_(),cactus:x_(),obelisk:__(),pyramid:v_(),balloon:Oh("#f64554","#fff7ca"),azure:Oh("#156eac","#ffcf52"),cyanTower:nl(0),pinkTower:nl(1),indigoTower:nl(2),rim:y_(),flight:M_()},t=[],e=on(737);function n(r,s,o,a=1,c=0,l=0,u){const h={name:r,d:s,x:gn(s)+o,y:tn(s)+l,z:-s,s:a,angle:c,motion:u};t.push(h),r==="mill"&&t.push({...h,name:"wings",x:h.x+_e(c)*1.95*a,y:h.y+5.73*a,z:h.z+en(c)*1.95*a,motion:E_})}n("palm",9.5,-9.28,.86,-.14),n("palm",11.8,10.93,.99,.62),n("lightTower",18,-10.64,1.08,.32),n("mill",22,11.48,1.34,-.39),n("village",31,-11.77,1.15,.36),n("palm",34,7.86,.77),n("floating",38,8.91,1.37,-.44,16.63,sl),n("floating",44,-21.31,1.54,.25,18.8,sl);for(let r of[-1,1]){for(let s=40+e()*8;s<445;s+=9+e()*5){const o=e();o<.58?n("palm",s,r*(9.23+e()*1.6),.72+.49*e(),r*e()*1.4):n(o<.74?"mill":o<.83?"lightTower":"village",s,r*(12+e()*1.9),.87+e()*.41,-r*(.28+e()*.61))}for(let s=55;s<440;s+=18+24*e())n("floating",s,r*(16+e()*18),1.24+e(),-r*e(),13+e()*8,sl),n(s%2<1?"village":"yacht",s+9,r*(22+e()*9),1.24+e(),e(),s%2<1?0:-.84);for(let s=49;s<435;s+=13+e()*22)n("cloud",s,r*(8+e()*28),1.4+e()*1.9,e()*.45,10+17*e(),S_);for(let s=452+4*e();s<896;s+=3.49+e()*3.1){let o=e();n(o<.34?"sponge":o<.7?"crimson":"lemon",s,r*(9.21+e()*2),.64+.78*e(),e()*2,-.67)}for(let s=455+e()*7;s<893;s+=8+e()*8)n("reef",s,r*(18+e()*12),1.1+e(),e()*.41,-1),e()>.73?n("shoal",s,r*(12+e()*3),.69+e()*.56,r>0?fe:0,3.9+e()*5,rl):n(e()>.5?"blueJelly":"jelly",s,r*(9.55+e()*4),.76+e()*.93,0,4.33+e()*5.4,il);for(let s=468+e()*14;s<889;s+=24+e()*17)n("shoal",s,r*(4.84+e()*2),.66+e()*.46,r>0?fe:0,9.12+e()*3,rl);for(let s=904+e()*3;s<1346;s+=6+e()*5)e()>.67?n("obelisk",s,r*(8.81+e()),.73+.53*e(),e()*.56):n("cactus",s,r*(7.94+e()*3),.72+e()*.89,e()*1.32);for(let s=918+e()*8;s<1345;s+=14+e()*17)n("mesa",s,r*(16+e()*8),.68+.69*e(),e()*1.23),n("mesa",s+4,r*(29+e()*9),1.31+e()*.75,e()*1.42);for(let s=920+e()*22;s<1346;s+=38+e()*31)n(e()<.42?"azure":"balloon",s,r*(6+e()*7),.87+.64*e(),0,7+e()*8,il);for(let s=1350+e()*6;s<Ln+109;s+=7+e()*5){const o=e(),a=.56+e()*.79;n(o<.29?"cyanTower":o<.55?"pinkTower":"indigoTower",s,r*(11+e()*4),a,r*e()*.38,-5),n(e()>.5?"pinkTower":"cyanTower",s+5,r*(22+e()*11),1.19+e()*.91,e()*.78,-4),o<.45&&n("flight",s,r*(11+e()*5),.68+e()*.52,-r*.24,4+e()*10,Bh),o>.72&&n("rim",s,r*7.53,1.15,-r*.52,3.15,il)}}for(let r=480;r<886;r+=97.1){const s=e()>.5?1:-1;n("whale",r,s*3,1.5+e()*.6,s>0?fe+.09:-.12,10.9+e()*2,rl)}for(let r=0;r<5;r++)n("pyramid",948+r*88,(r%2?1:-1)*26,1.61,.36);for(let r=1350;r<Ln;r+=57)n("flight",r,e()*10-5,1.12,e()>.5?fe:.18,8.7+e()*2,Bh);return t.sort((r,s)=>r.d-s.d),{assets:i,props:t}}function w_(){const t=new Uint8Array(65536),e=["#4a6992","#eaffff","#6180b8","#1b2b54","#98bfe8","#f8ffff","#819fd8"].map(o=>new Vt(o)),n=new Vt,r=new Vt(1,1,.86);for(let o=0;o<128;o++)for(let a=0;a<128;a++){const c=a/128,l=o/128,u=Fn.clamp((l-.06*Math.cos(8*c))*6,0,5.99);n.copy(e[Math.floor(u)]).lerp(e[Math.floor(u)+1],u%1);const h=Math.exp(-120*(c-.71)**2-75*(l-.74)**2);n.lerp(r,h),n.multiplyScalar(1-.45*Math.min(1,4*((c-.5)**2+(l-.5)**2))**3),n.convertLinearToSRGB(),t.set([255*n.r,255*n.g,255*n.b,255],(o*128+a)*4)}const s=new as(t,128,128);return s.colorSpace=un,s.magFilter=s.minFilter=Ze,s.needsUpdate=!0,new nm({matcap:s,vertexColors:!0,fog:!1})}function T_(i){const t=new On;i.add(t),t.rotation.x=-.43;const e=w_(),n=new ss({vertexColors:!0,fog:!1}),r=new Rr({vertexColors:!0,specular:4540776,shininess:40,fog:!1});r.onBeforeCompile=b=>{b.fragmentShader=b.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 eye=normalize(vViewPosition);
      float edge=pow(1.-clamp(dot(eye,normal),0.,1.),3.);
      float sheen=pow(max(0.,dot(reflect(-eye,normal),vec3(-.36,.8,.48))),16.);
      outgoingLight+=vec3(.30,.63,1.)*(.24*edge+.18*sheen);
      #include <opaque_fragment>
    `)};const s=15661823,o=16757073,a=1451346,c=1598171,l=15727615,u=2551551,h=16737825,d=16737577,f=new Map([[e,[]],[r,[]],[n,[]]]);function g(b,S,y=0,T=0,L=0,O=0){b.rotateZ(O),b.translate(y,T,L),b.deleteAttribute("uv");const U=new Vt(S),F=new Float32Array(b.attributes.position.count*3);for(let B=0;B<F.length;B+=3)U.toArray(F,B);b.setAttribute("color",new Te(F,3)),f.get(S===o||S===s?e:S===u||S===d?n:r).push(b)}function v(){const b=new On;for(const[S,y]of f){if(!y.length)continue;const T=new me(xh(y),S);b.add(T);for(const L of y)L.dispose();y.length=0}return t.add(b),b}function m(b,S,y,T,L,O=L,U=L,F=0,B=12){g(new xi(1,B,Math.round(B*.67)).scale(L,O,U),b,S,y,T,F)}function p(b,S,y,T,L,O,U,F,B,tt=0){const G=new xi(1,B,Math.ceil(B*.25),0,Math.PI*2,0,F);g(G.rotateX(Math.PI/2-tt).scale(L,O,U),b,S,y,T)}function M(b,S,y,T=12,L=8){const O=new yu(y.map(U=>new I(...U)));g(new Nc(O,T,S,L),b)}function _(b,S,y,T,L,O,U=0){g(new zn(S,y,8,S>7?56:18).rotateY(U),b,T,L,O)}M(a,3.1,[[-68,6,0],[-38,3,0],[-20,-2,0],[0,1,0],[20,-2,0],[38,3,0],[68,6,0]],32);for(const b of[-1,1]){const S=[[b*73,-21,3],[b*79,1,-4],[b*69,8,-14],[b*52,10,-17],[b*32,5,-10],[b*21,-3,-7]];M(a,4.9,S,32),M(l,3.55,S.map(([y,T,L])=>[y,T+2,L]),32),M(c,1.71,S.map(([y,T,L])=>[y,T+1.8,L+3.1]),32),M(u,.56,S.map(([y,T,L])=>[y,T+2.7,L+4.63]),32),_(s,3.02,.83,66*b,5.87,0,Math.PI/2),M(c,3.78,[[b*35,2,0],[b*18,-2,0],[b*8,-5,5]]),M(u,.56,[[b*31,2.2,2.48],[b*18,-1.3,3.68],[b*8,-4,7.62]]),M(a,3.5,[[b*20,-2,0],[b*21,-12,2],[b*22,-20,13]]);for(const y of[35,60])_(s,3.44,1.08,y*b,.11*y,0,Math.PI/2);m(a,31*b,4,1,4.38,5.2,4.8,0,20),m(s,31*b,8,1.5,3.56,1.64,3.5,0,16),m(h,31*b,9.26,1.7,2.97,1.54,2.93,0,16),_(s,1.53,.46,31*b,4.7,5.6),m(a,31*b,4.7,5.53,1.4),m(u,31*b,4.7,6.55,.82);for(let y=0;y<3;y++)m(l,(24-y*2.6)*b,2.89-y*.55,2.63,.58,1.33,.48,-.5*b)}const x=v(),R=[-1,1].map(b=>{m(a,2*b,-16,5,9.5,13,7,.24*b),m(a,0,2,2,10.2,10.5,8,0,20);for(let y=0;y<4;y++){const T=(y-1.5)*b*4.89,L=7-.31*(y-1)**2;m(a,T,L,2,2.68,5.74,6.7,0,12),p(h,T,L+.66,2,4.5,4.92,7.47,.46,16,.42)}m(a,-b*8.48,-.5,6.3,4.46,7.2,4.12,-.58*b,16),m(c,-b*8.75,.52,8.41,3.69,5.47,3.35,-.58*b,18),m(c,0,1.46,7,9.46,7.65,4.38,0,18),p(l,0,1.46,7,9.83,7.98,4.84,1.08,32);for(let y=0;y<2;y++){const T=[];for(let L=-4;L<=4;L++){const O=5.52-3.38*y-.66*Math.abs(L);T.push([L,O,7+4.84*Math.sqrt(1-(L/9.83)**2-((O-1.46)/7.98)**2)])}M(y?a:c,.91,T,12)}m(a,.25*b,-6.18,6.32,10.36,3.07,6.88,.11*b,18),m(h,.25*b,-8.93,5.7,10.56,2.86,7.71,.11*b,18),m(l,.25*b,-11.06,5.7,10.27,2.26,7.64,.11*b,18);const S=v();return S.rotation.z=b*.11,S});m(a,0,0,3,13.4,12.75,5.6,0,28),_(s,10.58,1.33,0,0,7.45),_(c,9.39,.57,0,0,8.12),g(new hs(9.26,60),1190484,0,0,8.72),_(u,8.94,.17,0,0,8.77);for(let b=-10;b<=10;b++){const S=b*.205,y=b%2===0,T=y?7:7.46;g(new yn(y?.47:.2,y?1.64:.77,.16),b>5?d:u,Math.sin(S)*T,Math.cos(S)*T,8.94,-S)}g(new Ar(5.08,5.4,48,1,-.48,4.1),3569339,0,0,8.83),g(new Ar(5.08,5.4,12,1,-.48,1.04),d,0,0,8.84);const A=v();g(new ti(.07,.67,7.3,8),d,0,3.78,9.45),m(a,0,0,9.59,2.15,2.15,.93,0,18),_(s,1.62,.38,0,0,10.09),m(o,0,0,10.35,1.36,1.36,.66,0,18);const P=v();return(b,S,y,T,L,O,U,F,B)=>{const tt=Fn.clamp(i.aspect/1.7777777777777777,.25,1.35),G=Math.min(1,.42+.66*tt),ct=Math.max(.31,tt),ht=Math.sin(b*4.3)*.6+L*(Math.sin(b*13)+.48*Math.sin(b*22)),vt=Math.tan(Fn.degToRad(i.fov*.5))/Math.tan(65*Math.PI/360);t.position.set(0,-.54*vt,-1),t.scale.setScalar(.01*vt),t.rotation.z=-.042*S/Math.max(.8,ct),t.position.y+=.01*vt*(ht*.59-1.6*y-2.6*T-1.5*O+2.4*U),t.rotation.x=-.43+.095*O-.08*U,x.scale.set(ct,G,G);for(let wt=0;wt<2;wt++)R[wt].position.x=(wt?1:-1)*48*ct,R[wt].rotation.y=(wt?-.16:.16)*ct-.09*S,R[wt].scale.setScalar(G);A.scale.setScalar(G),P.scale.setScalar(G),P.rotation.z=1.95-L*2.93,r.emissive.setHex(F?410195:B?3542578:0)}}const{PI:Wo,cos:zr,sin:Pe}=Math,Rs=i=>-Math.atan((gn(i+2)-gn(i-2))/4),Vr=i=>{let t=ze(i,0,1);return t*t*(3-2*t)},kn=i=>new Vt(i);function A_(i,t){const e=[0,1.49,1.54,1.66,1.71,4.26,4.34,4.43,4.51,4.75,4.88,4.97,5,5.18,5.4,5.5,5.55,6,9,14,22,34,50,78,126],n=177,r=e.length*2-1,s=new Wi(1,1,r-1,n-1);s.index.array.reverse();const{position:o,uv:a}=s.attributes,c=new Te(new Float32Array(n*r*3),3);s.setAttribute("color",c);const l=new me(s,Qv(t));l.receiveShadow=!0,l.frustumCulled=!1,i.add(l);let u=-100;const h=[["#355879","#43d6d9","#188eb6","#ff5a43"],["#103963","#1c5881","#193267","#25b0e8"],["#925141","#ffbc60","#b8533a","#85314e"],["#242048","#190f3f","#22164a","#21eeff"]].map(m=>m.map(kn)),d=h[0].map(m=>m.clone()),f=new Vt,g=kn("#153562"),v=kn("#fbffff");return m=>{const p=Math.floor(m/12)*12-15;if(u!==p){u=p;for(let M=0;M<n;M++){const _=u+M,x=gn(_),R=tn(_),A=ze(Math.floor((_+14)/450),0,3),P=Vr((_-450*A+14)/28);for(let L=0;L<4;L++)d[L].copy(h[Math.max(0,A-1)][L]).lerp(h[A][L],P);const[b,S,y,T]=d;for(let L=0;L<r;L++){const O=L-e.length+1,U=e[Math.abs(O)],F=Math.sign(O)*U,B=Pe(_*.29+F*.65)+.44*Pe(_*.67-U)+.25*Pe(_*.81+F*.3);let tt=.005*U*U;if(f.copy(b).multiplyScalar(.94+.026*B+.022*zr(_*Wo/5)),(U===4.75||U===4.88)&&f.copy(g),U>=4.97&&U<=5.5&&(tt=U<5?.14:U===5?.38:U===5.5?.23:.45,f.copy(Math.floor(_/4)%2?T:v),U===5&&f.multiplyScalar(.69)),U>5.5){const G=Vr((_-876)/54)*Vr((1360-_)/33),ct=Vr((_-1320)/70);tt=-.92-.03*B-4.15*ct+G*(1.04+Math.max(0,U-8)*(.064+.045*B)),f.copy(S).lerp(y,ze(.28+.15*B+.16*Pe(U*.38-_*.09),0,.98)),U===5.55&&f.copy(g)}o.setXYZ(M*r+L,x+F,R+tt,-_),a.setXY(M*r+L,F,_),c.setXYZ(M*r+L,f.r,f.g,f.b)}}o.needsUpdate=a.needsUpdate=c.needsUpdate=!0,s.computeVertexNormals()}}}function R_(i,t){const e=new cv({canvas:i,antialias:!0,powerPreference:"high-performance",alpha:!1}),n=new cu,r=new sn(65,1,.035,400);n.background=kn("#3b5894"),n.fog=new go(7441352,.016),n.add(r);const s=matchMedia("(pointer: coarse)").matches,o=jv(n,e,s),a={reflection:{value:null},mirror:{value:new te},wet:{value:s?0:1},seconds:{value:0},zone:{value:new he}},c=s?null:Kv(e,n,r,a),l=t_(n),u=A_(n,a),h=T_(r),{assets:d,props:f}=b_();Object.assign(d,vv());for(let k=5;k<Ln;k+=9)for(const q of[-1,1])f.push({name:"marker",d:k,x:gn(k)+q*5.22,y:tn(k)+.37,z:-k,s:1,angle:Rs(k)});for(let k=450;k<=Ln;k+=450)f.push({name:k===Ln?"finish":"portal",d:k,x:gn(k),y:tn(k),z:-k,s:1,angle:Rs(k)});f.sort((k,q)=>k.d-q.d);const g=Uh(n,2100,!0),v=Uh(n,1150,!1),m=new Wi(1,1).rotateX(-Wo/2),p=new yc(m,new Ve({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;void main(){float r=distance(v,vec2(.5));gl_FragColor=vec4(.12,.21,.46,.47*(1.-smoothstep(.02,.5,r)));}"}),150);p.frustumCulled=!1,n.add(p);const M=new te;function _(k,q,ot,Tt,Rt){if(p.count>=150)return;const D=Math.atan(tn(-ot+.5)-tn(-ot-.5));M.makeRotationX(D).scale(P.set(Tt,1,Rt)).setPosition(k,q+.034,ot),p.setMatrixAt(p.count++,M)}const x=Jv(),R=new te,A=new te,P=new I;for(const[k,q]of Object.entries(d)){const ot=new yc(q.geo,x,k==="marker"?42:48);ot.frustumCulled=!1,ot.count=0,ot.castShadow=k!=="cloud",ot.receiveShadow=!0,ot.layers.enable(1),ot.instanceMatrix.setUsage(Dl),q.mesh=ot,n.add(ot)}function b(k,q,ot,Tt,Rt,D,Q,Y=0){const{mesh:j,lights:K}=d[k];if(!(j.count>=j.instanceMatrix.count)&&(R.makeRotationY(D),Y&&R.multiply(A.makeRotationZ(Y)),R.scale(P.setScalar(Rt)).setPosition(q,ot,Tt),j.setMatrixAt(j.count++,R),!(r.position.z-Tt>69)))for(let at=0;at<K.length;at++){const it=K[at];P.set(it.x,it.y,it.z).applyMatrix4(R),g.add(P.x,P.y,P.z,it.r*Rt,it.c,.85+.14*Pe(Q*4+2*at+q))}}const S=on(929),y=kn("#f1ffff"),T=kn("#ffe53d"),L=kn("#34fff4"),O={shield:L,magnet:kn("#ff5398"),boost:kn("#ff8930"),prism:kn("#e676ff")},U=Array.from({length:410},()=>[S()*54-27,S()*18,S()*60,.035+S()*.065]);let F=[];function B(k,q,ot,Tt,Rt=20){for(let D=0;D<Rt;D++){const Q=S()*Wo*2,Y=S()*3+1;F.push({x:k,y:q,z:ot,dx:zr(Q)*Y,dy:Pe(Q)*Y+2,dz:S()*4+8,age:0,col:Tt})}}function tt(k,q){if(k==="star"&&B(q.x+gn(q.d),tn(q.d)+1.3,-q.d,T,19),k==="pickup"&&B(r.position.x,r.position.y-.4,r.position.z-2,O[q.kind],38),(k==="guard"||k==="dodge")&&B(r.position.x,r.position.y-.64,r.position.z-2,L,26),k==="hit"&&B(r.position.x,r.position.y-.6,r.position.z-2,y,48),k==="finish")for(let ot=0;ot<5;ot++)B(r.position.x-5+ot*2.5,r.position.y+1+3*S(),r.position.z-9,ot%2?T:L,55)}let G=Math.min(1.5,window.devicePixelRatio),ct=65,ht=0;function vt(){const k=i.clientWidth,q=i.clientHeight;r.aspect=k/q,ct=r.fov=r.aspect<.98?Math.min(90,65+(.98-r.aspect)*48):65,r.updateProjectionMatrix(),e.setPixelRatio(Math.min(G,Math.sqrt(265e4/(k*q)))),e.setSize(k,q,!1)}window.addEventListener("resize",vt),vt();const wt=on(511),Wt=Array.from({length:220},()=>[wt()*9.7-4.85,wt()*38,.016+wt()*.042]);let Yt=0,qt=0;function et(k,q,ot,Tt){const Rt=k.d;ht+=((k.boost>0&&!t?1:0)-ht)*(1-Math.exp(-ot*6)),Math.abs(r.fov-ct-ht*7)>.01&&(r.fov=ct+ht*7,r.updateProjectionMatrix());const D=ze(k.dx*.064,-1,1),Q=k.speed/20,Y=t?0:1,j=Tt?Y:0,K=-Math.atan((gn(Rt+13)-gn(Rt))/13),at=Math.atan((tn(Rt+11)-tn(Rt))/11),it=Pe(q*5)*.013*Q+Pe(q*2)*.027*j;r.position.set(gn(Rt)+k.x,tn(Rt)+2.04+k.air-1.11*k.duck+it+.1*Y*k.bump*Pe(q*31),-Rt),r.rotation.set(at-(Tt?.013:.106)-k.air*.048-k.duck*.072+Y*k.bump*.032*zr(34*q),K-.027*D+j*.016*Pe(.29*q),Y*(-D*.041+.011*k.bump*Pe(32*q)),"YXZ"),a.zone.value=l(r,q*Y,Rt),a.seconds.value=q*Y,o(Rt,a.zone.value),u(Rt),p.count=0;for(const W of Object.values(d))W.mesh.count=0;for(const W of f){if(W.d<Rt-8)continue;if(W.d>Rt+136)break;const Et=W.motion?{...W,...W.motion(q*Y,W)}:W;b(Et.name,Et.x,Et.y,Et.z,Et.s,Et.angle,q,Et.tilt)}for(const W of k.items){let Et=W.d-Rt;if(W.done||Et<-1)continue;if(Et>109)break;let Mt=gn(W.d)+W.x,C=tn(W.d);const E=W.kind==="hurdle"||W.kind==="beam";if(_(Mt,C+W.x*W.x*.005,-W.d,E?11:W.kind==="block"?3.5:1.44,1.18),W.kind==="block")b("obstacle",Mt,C+.03,-W.d,1,Rs(W.d),q);else if(E)b(W.kind,Mt,C,-W.d,1,0,q);else if(W.kind!=="star"){const z=C+1.26+.11*Pe(q*3+W.d);b(W.kind,Mt,z,-W.d,1,Rs(W.d)+.2*Pe(q*2.8),q);for(let X=0;X<5;X++){const rt=q*2+X*Wo*.4;v.add(Mt+.92*zr(rt),z+.92*Pe(rt),-W.d+.1,.097,O[W.kind])}}else{const z=W.pulled?Vr(1-Et/8):0;Mt+=(r.position.x-Mt)*z;const X=C+1.25+.12*Pe(q*2.9+W.d)+.54*z;b("reward",Mt,X,-W.d,1-.45*z,Rs(W.d)+.74*Pe(q*2.15+W.d*.18),q),g.add(Mt,X,-W.d+.27,2.5,W.pulled?L:T,.72);for(let rt=0;rt<3;rt++){let J=q*1.9+rt*2.09+W.d;v.add(Mt+.7*zr(J),X+.66*Pe(J),-W.d+.17,.103,y)}}}p.instanceMatrix.needsUpdate=!0;for(const W of Object.values(d))W.mesh.instanceMatrix.needsUpdate=!0;if(k.lastZone!==0)for(const[W,Et,Mt,C]of U){const E=(Et+q*(C*11+.5)%18)%18-6,z=(Mt-Rt%60+60)%60;v.add(W+r.position.x+Pe(q*.86+W),r.position.y+E,r.position.z-z,C,k.lastZone===1?L:k.lastZone===2?T:y,(.54+.2*Pe(W+q))*Vr((z-1)/2))}for(const[W,Et,Mt]of Wt){const C=Math.floor((Rt-Et)/38+1)*38+Et;v.add(gn(C)+W,tn(C)+.012+W*W*.005,-C,Mt,y,.32)}F=F.filter(W=>W.age<.65);for(const W of F)W.age+=ot,W.x+=W.dx*ot,W.y+=W.dy*ot,W.dy-=12*ot,W.z-=(W.dz+6)*ot,v.add(W.x,W.y,W.z,.062,W.col,1-W.age/.66);if(k.magnet>0)for(let W=0;W<55;W++){const Et=q*2.7+W*.33,Mt=1+(W*.41+30-q*4%10)%10;v.add(r.position.x+zr(Et)*2.64,r.position.y+Pe(Et)*1.8,-Rt-Mt,.13,L,.85)}g.flush(i.height),v.flush(i.height),h(q*Y,D,ht,k.bump*Y,Q*Y,k.air,k.duck,k.shield,k.magnet>0),a.wet.value&&c(Rt),e.render(n,r)}function nt(k,q){k>0&&k<.5&&(qt++,Yt+=k),Yt>3&&(!q&&qt/Yt<40&&a.wet.value?a.wet.value=0:qt/Yt<32&&G>.8&&(G=Math.max(.8,G*.8),vt()),Yt=0,qt=0)}return{render:et,event:tt,renderer:e,compact:s,adjust:nt}}const Cs=document.getElementById("music");Cs.volume=.32,Cs.loop=!0;let ke,Ps=!1;function Xo(){ke??(ke=new AudioContext),ke.state==="suspended"&&ke.resume()}function Ai(i,t=!1){if(t&&(Cs.currentTime=0),!i||Ps){Cs.pause();return}Cs.play().catch(e=>{e.name!=="AbortError"&&console.warn(e)})}function C_(i){return Ps=!Ps,Ai(i),Ps}let qo;function P_(i){const t=ke.currentTime;if(!qo){qo=ke.createBuffer(1,ke.sampleRate,ke.sampleRate);const o=qo.getChannelData(0);for(let a=0;a<o.length;a++)o[a]=Math.random()*2-1}const e=ke.createBufferSource(),n=ke.createStereoPanner(),r=ke.createBiquadFilter(),s=ke.createGain();e.buffer=qo,r.type="bandpass",r.Q.value=.83,r.frequency.setValueAtTime(230,t),r.frequency.exponentialRampToValueAtTime(1700,t+.36),r.frequency.exponentialRampToValueAtTime(130,t+.85),n.pan.setValueAtTime(-.45*i,t),n.pan.linearRampToValueAtTime(.75*i,t+.4),n.pan.linearRampToValueAtTime(0,t+.86),s.gain.setValueAtTime(0,t),s.gain.linearRampToValueAtTime(.18,t+.24),s.gain.linearRampToValueAtTime(.12,t+.52),s.gain.linearRampToValueAtTime(0,t+.87),e.connect(r).connect(s).connect(n).connect(ke.destination),e.start(t),e.stop(t+.88)}function si(i){if(!ke||Ps)return;if(i==="rollLeft"||i==="rollRight")return P_(i==="rollLeft"?-1:1);const t=i==="hit",[e,n,r,s]={jump:[230,690,.24,.07],dodge:[805,1550,.23,.064],guard:[160,790,.32,.086],pickup:[475,1680,.33,.087],star:[1250,2080,.17,.057],hit:[138,42,.32,.142],pulse:[320,1730,.39,.075],start:[550,1100,.35,.085],count:[720,640,.12,.07],finish:[510,1940,.72,.073],click:[480,360,.09,.06]}[i],o=ke.currentTime,a=ke.createOscillator(),c=ke.createGain();a.type=t?"triangle":"sine",a.frequency.setValueAtTime(e,o),a.frequency.exponentialRampToValueAtTime(n,o+r*.72),c.gain.setValueAtTime(1e-4,o),c.gain.exponentialRampToValueAtTime(s,o+.009),c.gain.exponentialRampToValueAtTime(1e-4,o+r),a.connect(c).connect(ke.destination),a.start(o),a.stop(o+r+.01)}const Ft=i=>document.getElementById(i),Gt=(i,t)=>{Ft(i).textContent!==String(t)&&(Ft(i).textContent=t)},xe=(i,t)=>Ft(i).classList.toggle("on",t),Gn=(i,t)=>Ft(i).addEventListener("click",t),Ri=matchMedia("(prefers-reduced-motion: reduce)").matches,Yo=matchMedia("(pointer: coarse)").matches;let Hr;try{Hr=R_(Ft("world"),Ri)}catch(i){throw Gt("loading","无法启动 3D 画面。请使用开启硬件加速的 Chrome 或 Edge。"),i}Bf({icons:{Trophy:Df,CircleHelp:vf,Volume2:Uf,VolumeX:Nf,Maximize:Sf,Minimize:Ef,Pause:wf,Play:Af,Hand:Mf,Star:Lf,Magnet:yf,ChevronLeft:df,ChevronRight:pf,X:Ff,MoveHorizontal:bf,ChevronsUp:gf,ChevronsDown:mf,Shield:Pf,Zap:Of,Gem:xf,RotateCcw:Rf,Video:If,Copy:_f,Plane:Tf,ScanEye:Cf}});let se="boot",bt=Jc(),kr=0,ol=0,Ls=0,Ci=0,$o=0,Ds=0,al=0,$e=!1,Ki=0;const vn=Zv(Hr.renderer,Hr.compact,Ri);let Ue=!1,Zo=0,Is=0;const Us=new Set,Ns=new Set,jo=()=>$e?"starway-challenge":"starway-stars",Fs=new Map;function zh(){let i=Fs.get(jo());if(i===void 0)try{i=localStorage.getItem(jo())}catch(t){if(t.name!=="SecurityError")throw t}Ki=i==null?0:Number(i),Gt("best",Ki)}zh(),Gn("challenge",()=>{$e=!$e,Ft("challenge").setAttribute("aria-checked",String($e)),Gt("difficulty",$e?Kc+" 秒 "+Ur+" 环 · 120 星":"限时穿环 · 极速竞速"),Gt("airTitle",$e?"限时穿环":"云海巡航"),Gt("raceTitle",$e?"极速竞速":"赛道竞速"),zh()});const Pi=new Set,Gr=new Map;let Os=null,Jo="off",cl=!1;const L_=Ft("cameraPermission");let D_=!1,Bs=null,Vh=0,Ko=0;const Qo=new Set,I_=null;function Hh(){if(Os!==null)return Os;if(Pi.size||Gr.size){const i=Pi.has("KeyA")||Pi.has("ArrowLeft")||[...Gr.values()].includes(-1),t=Pi.has("KeyD")||Pi.has("ArrowRight")||[...Gr.values()].includes(1);return Number(t)-Number(i)}return 0}function U_(){Ko=0,Us.clear(),Ns.clear(),Zo=0,Pi.clear(),Gr.clear(),Os=null,Bs=null,Qo.clear();for(let i of["left","right"])Ft(i).classList.remove("pressed")}function Dn(i){se=i,document.body.dataset.mode=i,U_(),i!=="play"&&(xe("warning",!1),xe("tips",!1),xe("status",!1),xe("chain",!1),xe("lost",!1))}function N_(){Ft("loading").hidden=!0,Dn("home")}function ll(i){Ue=i,document.body.classList.toggle("airborne",i),Gt("upLabel",i?"上升":"跳跃"),Gt("downLabel",i?"下降":"俯身"),Ft("jump").setAttribute("aria-label",i?"按住上升":"跳跃"),Ft("duck").setAttribute("aria-label",i?"按住下降":"按住俯身"),Ft("world").setAttribute("aria-label",i?"在云海上驾驶飞翼机甲":"从悬浮赛车驾驶座望向星轨")}function kh(){Ue&&ll(!1),Ai(!1),bt=Jc(),Ft("flash").className="",Dn("home")}function ta(){if(Ft("warning").className="",Xo(),cl=Jo==="ready",Ue){vn.reset($e),Gt("airMode",$e?"限时穿环":"云海巡航"),Gt("airDetail",$e?"60 S":"FREE FLIGHT"),Dn("count"),Ai(!1,!0),kr=Qc,Ds=0,Ls=0,Ci=4,Is=Ri?0:kr,Ft("flash").className="",Ft("power").disabled=!1,Ft("power").classList.remove("cool"),Gt("charge","加速"),Gt("tips",$e?Kc+" 秒穿 "+Ur+" 环 · 命中内圈加 2 秒":"穿环加速 · 连穿 3 环超频"),xe("tips",!0),jh();return}bt=Jc($e),Dn("count"),Ai(!1,!0),kr=3,Ds=0,Ls=0,$o=0,Ci=5,Ft("flash").className="",Gt("tips",$e?"极速挑战 · 120 星 · 主动闪避 12 次":"集满 60 星 · 避开红白路障"),xe("tips",!0),Yh()}function ea(){se!=="play"&&se!=="count"||(Ai(!1),Gt("pauseText",Ue?($e?"穿过 8 环，命中内圈可加 2 秒。":"连穿 3 环触发超频。")+Zh():$e?"极速挑战需要 120 颗星和 12 次主动闪避。":"跳过橙栏，俯身穿过紫梁。带着 60 星抵达终点。"),Dn("break"))}function Gh(){Xo(),Dn("count"),kr=Ue?Math.max(Is,1.5):1.5,Ds=0,Ci=2,Gt("tips","继续飞驰"),xe("tips",!0)}function oi(i,t=1.6){Ci=0,xe("tips",!1),Gt("status",i),xe("status",!0),Ls=t}function Wh(){!Ue&&se==="play"&&kv(bt)&&si("jump")}function Xh(){return Qo.size>0||Bs!==null||D_}function qh(){Ue||se!=="play"||!Hv(bt)||(si("pulse"),oi("聚星已开启",1))}function F_(i,t){if(Hr.event(i,t),i==="zone"){oi(jc[bt.lastZone]+" · 还剩 "+(Ln-450*bt.lastZone)+" 米",2.3);return}if(si(i),i==="dodge"&&oi(t.kind==="beam"?"俯身穿越":"完美跨栏",.75),i==="guard"&&oi(bt.boost>0?"冲刺破障":"护盾抵消碰撞",1),i==="pickup"&&oi({shield:"获得护盾 · 抵挡一次碰撞",prism:"彩晶 +"+t.bonus+" 星",boost:"冲刺破障 · 3 秒",magnet:"自动聚星 · 4 秒"}[t.kind],1.3),i==="hit"&&($o=.29,oi("碰撞减速  −2 星",1.1)),i==="star"&&(Ri||Ft("score").animate([{transform:"scale(1.1)"},{transform:"scale(1)"}],{duration:150}),bt.count===bt.goal&&bt.streak>0&&oi("已集齐 "+bt.goal+" 星，保持到终点",1.45)),i==="finish"){Ai(!1);const e=Vv(bt),n=bt.count>Ki;if(n){Ki=bt.count,Fs.set(jo(),Ki);try{localStorage.setItem(jo(),String(Ki))}catch(s){if(!["SecurityError","QuotaExceededError"].includes(s.name))throw s}Gt("best",Ki)}Dn("results"),Gt("message",e?bt.hits===0&&bt.dodges===19?"完美穿越":$e?"极速挑战成功":"穿越四境":"抵达终点"),Gt("pickups",bt.pickups),Gt("dodges",bt.dodges);const r=[];bt.count<bt.goal&&r.push(bt.goal-bt.count+" 颗星"),bt.dodges<bt.required&&r.push(bt.required-bt.dodges+" 次主动闪避"),Gt("summary",e?n?"刷新了最高纪录！":"带着星光抵达了霓虹星城。":"还差 "+r.join("、")+"。"),Gt("earned",bt.count),Gt("hits",bt.hits),Gt("streak",bt.bestRun),Gt("elapsed",Math.floor(bt.elapsed/60)+":"+String(Math.floor(bt.elapsed%60)).padStart(2,"0")),Ft("flash").className=""}}function O_(){const i=Gv(bt);if(xe("warning",!!i),!i)return;const t=(i.d-bt.d-.55)/Math.max(bt.speed,1),e=i.kind==="hurdle",n=t<(e?.82:1.12),r=e?bt.flight>0:bt.duck>.55,s=e?Yo?"点按":"W":Yo?"按住":"S";Ft("warning").classList.toggle("down",!e),Ft("warning").classList.toggle("now",n),Gt("instruction",r?e?"腾空中":"保持俯身":e?n?"现在跳跃":"准备跳跃":n?"按住俯身":"准备俯身"),Gt("command",r?"":s),Ft("timing").style.transform="scaleX("+ze(t/2,0,1)+")"}function Yh(){O_(),xe("shield",bt.shield),xe("boost",bt.boost>0),bt.boost>0&&Gt("turbo","冲刺 "+bt.boost.toFixed(1)),Ft("duck").classList.toggle("pressed",bt.duck>.35),Ft("jump").classList.toggle("pressed",bt.flight>0),Gt("stars",bt.count),Gt("starTarget",bt.count>=bt.goal?"达标":"/ "+bt.goal),Ft("score").classList.toggle("met",bt.count>=bt.goal),xe("actionGoal",bt.challenge),bt.challenge&&Gt("actionGoal","闪避 "+bt.dodges+" / "+bt.required),Gt("region",jc[bt.lastZone]),Gt("remain",Math.ceil(Ln-bt.d)+" m"),Ft("travel").style.transform="scaleX("+bt.d/Ln+")",Gt("charge",bt.magnet>0?"聚星中":bt.cool>0?Math.ceil(bt.cool)+" 秒":"聚星"),Ft("power").classList.toggle("cool",bt.cool>0),Ft("power").classList.toggle("active",bt.magnet>0),Ft("power").disabled=bt.cool>0,Ft("flash").className=$o>0?"red":bt.boost>0?"speed":bt.magnet>0?"blue":bt.shield?"guard":"",Gt("chain",bt.streak+" 连击"),xe("chain",bt.streak>=5),xe("lost",Jo==="ready")}function $h(i){Xo(),Dn("setup"),Ft("cursor").style.transform="translateX(0)",I_.start(i)}function Zh(){return Yo?"左手转向 · 双击翻滚 · 右手升降":"A / D 转向 · W / S 升降 · Q / E 翻滚 · 空格加速 · C 视角"}function jh(){const i=vn.state,t=(Math.round(i.heading*180/Math.PI)%360+360)%360;Gt("heading",["北","东北","东","东南","南","西南","西","西北"][Math.round(t/45)%8]+"  "+String(t).padStart(3,"0")+"°"),Gt("beacon",(i.trial?i.points+" / "+Ur+" 环":"穿环 "+i.points)+"  ·  下一环 "+i.next+" m"),i.trial&&Gt("airDetail",Math.ceil(i.remaining)+" S"),Ft("airDetail").classList.toggle("urgent",i.trial&&i.remaining<=10),xe("combo",i.combo>1),Gt("combo",(i.overdrive>0?"超频  ":"连穿  ")+i.combo+" 环"),Ft("flash").className=i.overdrive>0&&!Ri?"blue":"";const e=Math.sin(i.bearing),n=ze(i.level/Math.max(i.next,1),-1,1);Ft("guide").style.transform="rotate("+Math.atan2(-n,e)+"rad)",xe("guide",Math.abs(e)>.16||Math.abs(n)>.13),Gt("speed",Math.round(i.speed*3.6)),Gt("altitude",Math.round(i.alt));const r=i.rotation!==0;xe("rollMeter",r),Ft("odometer").classList.toggle("rolling",r),r?(Ft("bankMark").style.transform="rotate("+i.rotation+"rad)",Gt("rollAngle",(i.rotation<0?"左滚 ":"右滚 ")+Math.round(Math.abs(i.rotation)*180/Math.PI)+"°")):Gt("odometer",(i.distance/1e3).toFixed(2)+" KM"),Ft("thrust").style.transform="scaleX("+Math.min(i.speed/83,1)+")",Ft("power").classList.toggle("active",i.power>.33),Ft("view").ariaPressed!==String(i.view)&&Ft("view").setAttribute("aria-pressed",String(i.view)),xe("sight",i.view||i.trial),xe("lost",Jo==="ready")}function B_(i){const t=Jo==="ready",e=Us.size>0||t,n=Xh(),r=Ns.size>0||t;if(Ft("jump").classList.toggle("pressed",e),Ft("duck").classList.toggle("pressed",n),vn.tick(i,Hh(),e||n?Number(e)-Number(n):Zo,r)){const o=vn.state;si(o.combo%3===0||o.acro?"pulse":"dodge");const a=o.last==="perfect"?o.trial?"正中内圈  +2 秒":"精准穿环":"穿环加速";oi(o.acro?"翻滚穿环 · 超频"+(o.trial&&o.last==="perfect"?" +2 秒":""):o.combo%3===0?a+" · 超频":a,.95)}jh(),vn.state.ended&&z_()}function z_(){const i=vn.state,t=i.points>=Ur;Ai(!1),Dn("debrief"),Ft("flash").className="",si(t?"finish":"count");const e="starway-air-time";let n=Fs.get(e);try{n===void 0&&(n=localStorage.getItem(e)),t&&(n==null||i.elapsed<Number(n))&&(n=i.elapsed,Fs.set(e,n),localStorage.setItem(e,String(n)))}catch(r){if(!["SecurityError","QuotaExceededError"].includes(r.name))throw r;t&&(n==null||i.elapsed<Number(n))&&(n=i.elapsed,Fs.set(e,n))}Gt("trialTitle",t?"穿云成功":"时间到"),Gt("trialScore",t?i.elapsed.toFixed(2)+" 秒":i.points+" / "+Ur+" 环"),Gt("trialStats","精准 "+i.perfect+" 次 · 翻滚穿环 "+i.stunts+" 次 · 最长连穿 "+i.bestCombo+" 环"),Gt("trialBest",n==null?"命中金色内圈能多飞 2 秒":"最快纪录 "+Number(n).toFixed(2)+" 秒")}function Jh(i){!Ue||se!=="play"||!vn.dodge(i)||(Ci=0,xe("tips",!1),si(i<0?"rollLeft":"rollRight"))}function V_(i){const t=performance.now();Ko===i&&t-Vh<285?(Jh(i),Ko=0):(Ko=i,Vh=t)}function H_(){ll(!0),ta()}function Kh(){!Ue||se!=="play"||(vn.state.view=!vn.state.view,oi(vn.state.view?"第一人称":"跟随视角",.8))}Gn("fly",H_),Gn("view",Kh),Gn("play",ta);function Qh(i,t){Ft(i).addEventListener("pointerdown",e=>{e.pointerType!=="mouse"&&e.button===0&&t()}),Gn(i,e=>{(e.detail===0||!e.pointerType||e.pointerType==="mouse")&&t()})}Qh("jump",Wh);for(const[i,t]of[["jump",Us],["power",Ns]]){const e=Ft(i);e.addEventListener("pointerdown",n=>{Ue&&(e.setPointerCapture(n.pointerId),t.add(n.pointerId))}),e.addEventListener("lostpointercapture",n=>t.delete(n.pointerId))}Ft("duck").onpointerdown=i=>{Ft("duck").setPointerCapture(i.pointerId),Bs=i.pointerId},Ft("duck").onlostpointercapture=i=>{i.pointerId===Bs&&(Bs=null)},Gn("pause",ea),Gn("resume",Gh),Gn("help",()=>Dn("how")),Qh("power",qh),Gn("sound",()=>{Xo();let i=C_(se==="play");Ft("sound").classList.toggle("mute",i),Ft("sound").setAttribute("aria-pressed",String(i)),si("click")}),(!document.fullscreenEnabled||!document.documentElement.requestFullscreen)&&(Ft("full").hidden=!0),Gn("full",()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()),document.addEventListener("fullscreenchange",()=>Ft("full").classList.toggle("active",!!document.fullscreenElement));for(const i of document.querySelectorAll(".restart"))i.onclick=()=>{se==="debrief"&&cl?(ll(!1),$h()):se==="results"&&cl?$h():ta()};for(const i of document.querySelectorAll(".close,.closeHow,.menu"))i.onclick=kh;document.addEventListener("keydown",i=>{i.repeat||L_?.open||(i.code==="Escape"&&(se==="break"?Gh():se==="play"||se==="count"?ea():se!=="home"&&kh()),se==="home"&&i.code==="Enter"&&document.activeElement===document.body&&ta(),se==="play"&&(Ue&&i.code==="KeyC"&&Kh(),(i.code==="KeyQ"||i.code==="KeyE")&&Jh(i.code==="KeyQ"?-1:1),i.code==="Space"&&(i.preventDefault(),Ue?Ns.add(i.code):qh()),["KeyW","ArrowUp"].includes(i.code)&&(i.preventDefault(),Ue?Us.add(i.code):Wh()),["KeyS","ArrowDown"].includes(i.code)&&(i.preventDefault(),Qo.add(i.code)),["KeyA","KeyD","ArrowLeft","ArrowRight"].includes(i.code)&&(i.preventDefault(),Pi.add(i.code))))}),document.addEventListener("keyup",i=>{Pi.delete(i.code),Qo.delete(i.code),Us.delete(i.code),Ns.delete(i.code)});for(const[i,t]of[["left",-1],["right",1]]){const e=Ft(i);e.onpointerdown=n=>{e.setPointerCapture(n.pointerId),Gr.set(n.pointerId,t),V_(t),e.classList.add("pressed")},e.onlostpointercapture=n=>{Gr.delete(n.pointerId),e.classList.remove("pressed")}}const zs=Ft("world");function tf(i){Os=ze((i.clientX/innerWidth-.5)*3,-1,1),Ue&&(Zo=ze((.5-i.clientY/innerHeight)*3,-1,1))}zs.onpointerdown=i=>{se==="play"&&(zs.setPointerCapture(i.pointerId),tf(i))},zs.onpointermove=i=>{zs.hasPointerCapture(i.pointerId)&&tf(i)},zs.onlostpointercapture=()=>{Os=null,Zo=0},window.addEventListener("blur",ea),document.addEventListener("visibilitychange",()=>{document.hidden&&ea()});function ul(i){if(se!=="play"&&se!=="count"&&i-al<32){requestAnimationFrame(ul);return}const t=ze((i-al)*.001,.001,.09);if(al=i,se==="count"){kr-=t,Ue&&(Is=Math.max(0,Is-t));const n=Math.ceil(kr);n!==Ds&&(n>0?(Gt("count",n),si("count"),Ri||Ft("count").animate([{transform:"translate(-50%,-50%) scale(1.35)"},{transform:"translate(-50%,-50%) scale(1)"}],{duration:265})):(si("start"),Dn("play"),Ai(!0),Ci=4,xe("tips",!0),Gt("tips",Ue?Zh():Yo?"左右转向 · 上跳下蹲 · 磁铁聚星":"A / D 转向 · W 跳跃 · 按住 S 俯身")),Ds=n)}else se==="play"&&(Ci-=t,Ls-=t,$o-=t,Ci<=0&&xe("tips",!1),Ls<=0&&xe("status",!1),Ue?B_(t):(Xv(bt,t,Hh(),F_,Xh()),se==="play"&&Yh()));const e=se==="play"||se==="count"||se==="results"||!Ri&&se!=="break";if(e&&(ol+=t),se==="play"&&Hr.adjust(t,Ue),Ue){vn.render(Is);const n=vn.state;Ft("sight").style.transform="translate(-50%,-50%) translate("+n.aimX.toFixed(1)+"px,"+n.aimY.toFixed(1)+"px)",Ft("sight").classList.toggle("locked",n.aligned)}else se==="home"||se==="setup"||se==="how"?vn.showcase(Ri?0:ol):Hr.render(bt,ol,e?t:0,!1);requestAnimationFrame(ul)}N_(),requestAnimationFrame(ul)})();
