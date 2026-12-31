(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const pf=(i,t,e=[])=>{const n=document.createElementNS("http://www.w3.org/2000/svg",i);return Object.keys(t).forEach(s=>{n.setAttribute(s,String(t[s]))}),e.length&&e.forEach(s=>{const r=pf(...s);n.appendChild(r)}),n};var Fh=([i,t,e])=>pf(i,t,e);const Oh=i=>Array.from(i.attributes).reduce((t,e)=>(t[e.name]=e.value,t),{}),zh=i=>typeof i=="string"?i:!i||!i.class?"":i.class&&typeof i.class=="string"?i.class.split(" "):i.class&&Array.isArray(i.class)?i.class:"",Bh=i=>i.flatMap(zh).map(e=>e.trim()).filter(Boolean).filter((e,n,s)=>s.indexOf(e)===n).join(" "),kh=i=>i.replace(/(\w)(\w*)(_|-|\s*)/g,(t,e,n)=>e.toUpperCase()+n.toLowerCase()),Hl=(i,{nameAttr:t,icons:e,attrs:n})=>{const s=i.getAttribute(t);if(s==null)return;const r=kh(s),o=e[r];if(!o)return console.warn(`${i.outerHTML} icon name was not found in the provided icons object.`);const a=Oh(i),[c,l,u]=o,f={...l,"data-lucide":s,...n,...a},p=Bh(["lucide",`lucide-${s}`,a,n]);p&&Object.assign(f,{class:p});const h=Fh([c,f,u]);return i.parentNode?.replaceChild(h,i)};const Se={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};const Vh=["svg",Se,[["path",{d:"m15 18-6-6 6-6"}]]];const Hh=["svg",Se,[["path",{d:"m9 18 6-6-6-6"}]]];const Gh=["svg",Se,[["path",{d:"m7 6 5 5 5-5"}],["path",{d:"m7 13 5 5 5-5"}]]];const Wh=["svg",Se,[["path",{d:"m17 11-5-5-5 5"}],["path",{d:"m17 18-5-5-5 5"}]]];const Xh=["svg",Se,[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"}],["path",{d:"M12 17h.01"}]]];const qh=["svg",Se,[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]]];const Yh=["svg",Se,[["path",{d:"M6 3h12l4 6-10 13L2 9Z"}],["path",{d:"M11 3 8 9l4 13 4-13-3-6"}],["path",{d:"M2 9h20"}]]];const jh=["svg",Se,[["path",{d:"M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2"}],["path",{d:"M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"}],["path",{d:"M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"}],["path",{d:"M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"}]]];const Zh=["svg",Se,[["path",{d:"m6 15-4-4 6.75-6.77a7.79 7.79 0 0 1 11 11L13 22l-4-4 6.39-6.36a2.14 2.14 0 0 0-3-3L6 15"}],["path",{d:"m5 8 4 4"}],["path",{d:"m12 15 4 4"}]]];const $h=["svg",Se,[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]]];const Jh=["svg",Se,[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]]];const Kh=["svg",Se,[["path",{d:"m18 8 4 4-4 4"}],["path",{d:"M2 12h20"}],["path",{d:"m6 8-4 4 4 4"}]]];const Qh=["svg",Se,[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1"}]]];const td=["svg",Se,[["path",{d:"M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"}]]];const ed=["svg",Se,[["polygon",{points:"6 3 20 12 6 21 6 3"}]]];const nd=["svg",Se,[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]]];const id=["svg",Se,[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}],["circle",{cx:"12",cy:"12",r:"1"}],["path",{d:"M18.944 12.33a1 1 0 0 0 0-.66 7.5 7.5 0 0 0-13.888 0 1 1 0 0 0 0 .66 7.5 7.5 0 0 0 13.888 0"}]]];const sd=["svg",Se,[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}]]];const rd=["svg",Se,[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"}]]];const od=["svg",Se,[["path",{d:"M6 9H4.5a2.5 2.5 0 0 1 0-5H6"}],["path",{d:"M18 9h1.5a2.5 2.5 0 0 0 0-5H18"}],["path",{d:"M4 22h16"}],["path",{d:"M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"}],["path",{d:"M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"}],["path",{d:"M18 2H6v7a6 6 0 0 0 12 0V2Z"}]]];const ad=["svg",Se,[["path",{d:"m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"}],["rect",{x:"2",y:"6",width:"14",height:"12",rx:"2"}]]];const cd=["svg",Se,[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]]];const ld=["svg",Se,[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15"}]]];const ud=["svg",Se,[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]]];const fd=["svg",Se,[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"}]]];const hd=({icons:i={},nameAttr:t="data-lucide",attrs:e={}}={})=>{if(!Object.values(i).length)throw new Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(typeof document>"u")throw new Error("`createIcons()` only works in a browser environment.");const n=document.querySelectorAll(`[${t}]`);if(Array.from(n).forEach(s=>Hl(s,{nameAttr:t,icons:i,attrs:e})),t==="data-lucide"){const s=document.querySelectorAll("[icon-name]");s.length>0&&(console.warn("[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide"),Array.from(s).forEach(r=>Hl(r,{nameAttr:"icon-name",icons:i,attrs:e})))}};const hl="180",dd=0,Gl=1,pd=2,mf=1,gf=2,ui=3,Ni=0,Je=1,Fe=2,Di=0,Vs=1,Ir=2,Wl=3,Xl=4,md=5,Ji=100,gd=101,vd=102,xd=103,_d=104,yd=200,Md=201,Sd=202,bd=203,dc=204,pc=205,Ed=206,wd=207,Td=208,Ad=209,Rd=210,Cd=211,Pd=212,Ld=213,Dd=214,mc=0,gc=1,vc=2,Xs=3,xc=4,_c=5,yc=6,Mc=7,ua=0,Id=1,Ud=2,Ii=0,Nd=1,Fd=2,Od=3,zd=4,Bd=5,kd=6,Vd=7,vf=300,qs=301,Ys=302,Sc=303,bc=304,fa=306,js=1e3,ns=1001,Ec=1002,bn=1003,Hd=1004,uo=1005,on=1006,Ea=1007,pi=1008,Gd=1008,ti=1009,xf=1010,_f=1011,Ur=1012,dl=1013,rs=1014,jn=1015,$r=1016,pl=1017,ml=1018,Nr=1020,yf=35902,Mf=35899,Sf=1021,bf=1022,zn=1023,Fr=1026,Or=1027,Jr=1028,gl=1029,Ef=1030,vl=1031,xl=1033,Xo=33776,qo=33777,Yo=33778,jo=33779,wc=35840,Tc=35841,Ac=35842,Rc=35843,Cc=36196,Pc=37492,Lc=37496,Dc=37808,Ic=37809,Uc=37810,Nc=37811,Fc=37812,Oc=37813,zc=37814,Bc=37815,kc=37816,Vc=37817,Hc=37818,Gc=37819,Wc=37820,Xc=37821,qc=36492,Yc=36494,jc=36495,Zc=36283,$c=36284,Jc=36285,Kc=36286,Wd=3200,wf=3201,Kr=0,Xd=1,Ri="",Mn="srgb",Zs="srgb-linear",ta="linear",le="srgb",ps=7680,ql=519,qd=512,Yd=513,jd=514,Tf=515,Zd=516,$d=517,Jd=518,Kd=519,Yl=35044,Af=35048,jl="300 es",Zn=2e3,ea=2001;class ir{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Ye=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Zl=1234567;const br=Math.PI/180,zr=180/Math.PI;function ls(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ye[i&255]+Ye[i>>8&255]+Ye[i>>16&255]+Ye[i>>24&255]+"-"+Ye[t&255]+Ye[t>>8&255]+"-"+Ye[t>>16&15|64]+Ye[t>>24&255]+"-"+Ye[e&63|128]+Ye[e>>8&255]+"-"+Ye[e>>16&255]+Ye[e>>24&255]+Ye[n&255]+Ye[n>>8&255]+Ye[n>>16&255]+Ye[n>>24&255]).toLowerCase()}function Kt(i,t,e){return Math.max(t,Math.min(e,i))}function _l(i,t){return(i%t+t)%t}function Qd(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function tp(i,t,e){return i!==t?(e-i)/(t-i):0}function Er(i,t,e){return(1-e)*i+e*t}function ep(i,t,e,n){return Er(i,t,1-Math.exp(-e*n))}function np(i,t=1){return t-Math.abs(_l(i,t*2)-t)}function ip(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function sp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function rp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function op(i,t){return i+Math.random()*(t-i)}function ap(i){return i*(.5-Math.random())}function cp(i){i!==void 0&&(Zl=i);let t=Zl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function lp(i){return i*br}function up(i){return i*zr}function fp(i){return(i&i-1)===0&&i!==0}function hp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function dp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function pp(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),u=o((t+n)/2),f=r((t-n)/2),p=o((t-n)/2),h=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*u,c*f,c*p,a*l);break;case"YZY":i.set(c*p,a*u,c*f,a*l);break;case"ZXZ":i.set(c*f,c*p,a*u,a*l);break;case"XZX":i.set(a*u,c*g,c*h,a*l);break;case"YXY":i.set(c*h,a*u,c*g,a*l);break;case"ZYZ":i.set(c*g,c*h,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ds(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function tn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const En={DEG2RAD:br,RAD2DEG:zr,generateUUID:ls,clamp:Kt,euclideanModulo:_l,mapLinear:Qd,inverseLerp:tp,lerp:Er,damp:ep,pingpong:np,smoothstep:ip,smootherstep:sp,randInt:rp,randFloat:op,randFloatSpread:ap,seededRandom:cp,degToRad:lp,radToDeg:up,isPowerOfTwo:fp,ceilPowerOfTwo:hp,floorPowerOfTwo:dp,setQuaternionFromProperEuler:pp,normalize:tn,denormalize:Ds};class dt{constructor(t=0,e=0){dt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class us{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],f=n[s+3];const p=r[o+0],h=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=f;return}if(a===1){t[e+0]=p,t[e+1]=h,t[e+2]=g,t[e+3]=x;return}if(f!==x||c!==p||l!==h||u!==g){let m=1-a;const d=c*p+l*h+u*g+f*x,M=d>=0?1:-1,_=1-d*d;if(_>Number.EPSILON){const b=Math.sqrt(_),T=Math.atan2(b,d*M);m=Math.sin(m*T)/b,a=Math.sin(a*T)/b}const v=a*M;if(c=c*m+p*v,l=l*m+h*v,u=u*m+g*v,f=f*m+x*v,m===1-a){const b=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=b,l*=b,u*=b,f*=b}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],f=r[o],p=r[o+1],h=r[o+2],g=r[o+3];return t[e]=a*g+u*f+c*h-l*p,t[e+1]=c*g+u*p+l*f-a*h,t[e+2]=l*g+u*h+a*p-c*f,t[e+3]=u*g-a*f-c*p-l*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),f=a(r/2),p=c(n/2),h=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=p*u*f+l*h*g,this._y=l*h*f-p*u*g,this._z=l*u*g+p*h*f,this._w=l*u*f-p*h*g;break;case"YXZ":this._x=p*u*f+l*h*g,this._y=l*h*f-p*u*g,this._z=l*u*g-p*h*f,this._w=l*u*f+p*h*g;break;case"ZXY":this._x=p*u*f-l*h*g,this._y=l*h*f+p*u*g,this._z=l*u*g+p*h*f,this._w=l*u*f-p*h*g;break;case"ZYX":this._x=p*u*f-l*h*g,this._y=l*h*f+p*u*g,this._z=l*u*g-p*h*f,this._w=l*u*f+p*h*g;break;case"YZX":this._x=p*u*f+l*h*g,this._y=l*h*f+p*u*g,this._z=l*u*g-p*h*f,this._w=l*u*f-p*h*g;break;case"XZY":this._x=p*u*f-l*h*g,this._y=l*h*f-p*u*g,this._z=l*u*g+p*h*f,this._w=l*u*f+p*h*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],f=e[10],p=n+a+f;if(p>0){const h=.5/Math.sqrt(p+1);this._w=.25/h,this._x=(u-c)*h,this._y=(r-l)*h,this._z=(o-s)*h}else if(n>a&&n>f){const h=2*Math.sqrt(1+n-a-f);this._w=(u-c)/h,this._x=.25*h,this._y=(s+o)/h,this._z=(r+l)/h}else if(a>f){const h=2*Math.sqrt(1+a-n-f);this._w=(r-l)/h,this._x=(s+o)/h,this._y=.25*h,this._z=(c+u)/h}else{const h=2*Math.sqrt(1+f-n-a);this._w=(o-s)/h,this._x=(r+l)/h,this._y=(c+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Kt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const h=1-e;return this._w=h*o+e*this._w,this._x=h*n+e*this._x,this._y=h*s+e*this._y,this._z=h*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),f=Math.sin((1-e)*u)/l,p=Math.sin(e*u)/l;return this._w=o*f+this._w*p,this._x=n*f+this._x*p,this._y=s*f+this._y*p,this._z=r*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,e=0,n=0){D.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion($l.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion($l.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),u=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+c*l+o*f-a*u,this.y=n+c*u+a*l-r*f,this.z=s+c*f+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return wa.copy(this).projectOnVector(t),this.sub(wa)}reflect(t){return this.sub(wa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const wa=new D,$l=new us;class $t{constructor(t,e,n,s,r,o,a,c,l){$t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){const u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],f=n[7],p=n[2],h=n[5],g=n[8],x=s[0],m=s[3],d=s[6],M=s[1],_=s[4],v=s[7],b=s[2],T=s[5],C=s[8];return r[0]=o*x+a*M+c*b,r[3]=o*m+a*_+c*T,r[6]=o*d+a*v+c*C,r[1]=l*x+u*M+f*b,r[4]=l*m+u*_+f*T,r[7]=l*d+u*v+f*C,r[2]=p*x+h*M+g*b,r[5]=p*m+h*_+g*T,r[8]=p*d+h*v+g*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],f=u*o-a*l,p=a*c-u*r,h=l*r-o*c,g=e*f+n*p+s*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=f*x,t[1]=(s*l-u*n)*x,t[2]=(a*n-s*o)*x,t[3]=p*x,t[4]=(u*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=h*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ta.makeScale(t,e)),this}rotate(t){return this.premultiply(Ta.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ta.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ta=new $t;function Rf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function na(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function mp(){const i=na("canvas");return i.style.display="block",i}const Jl={};function Br(i){i in Jl||(Jl[i]=!0,console.warn(i))}function gp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const Kl=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ql=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vp(){const i={enabled:!0,workingColorSpace:Zs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===le&&(s.r=gi(s.r),s.g=gi(s.g),s.b=gi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===le&&(s.r=Hs(s.r),s.g=Hs(s.g),s.b=Hs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ri?ta:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Br("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Br("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Zs]:{primaries:t,whitePoint:n,transfer:ta,toXYZ:Kl,fromXYZ:Ql,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Mn},outputColorSpaceConfig:{drawingBufferColorSpace:Mn}},[Mn]:{primaries:t,whitePoint:n,transfer:le,toXYZ:Kl,fromXYZ:Ql,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Mn}}}),i}const re=vp();function gi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Hs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ms;class xp{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ms===void 0&&(ms=na("canvas")),ms.width=t.width,ms.height=t.height;const s=ms.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ms}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=na("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=gi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(gi(e[n]/255)*255):e[n]=gi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let _p=0;class yl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=ls(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Aa(s[o].image)):r.push(Aa(s[o]))}else r=Aa(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Aa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xp.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let yp=0;const Ra=new D;class an extends ir{constructor(t=an.DEFAULT_IMAGE,e=an.DEFAULT_MAPPING,n=ns,s=ns,r=on,o=pi,a=zn,c=ti,l=an.DEFAULT_ANISOTROPY,u=Ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=ls(),this.name="",this.source=new yl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ra).x}get height(){return this.source.getSize(Ra).y}get depth(){return this.source.getSize(Ra).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==vf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case js:t.x=t.x-Math.floor(t.x);break;case ns:t.x=t.x<0?0:1;break;case Ec:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case js:t.y=t.y-Math.floor(t.y);break;case ns:t.y=t.y<0?0:1;break;case Ec:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=vf;an.DEFAULT_ANISOTROPY=1;class he{constructor(t=0,e=0,n=0,s=1){he.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],u=c[4],f=c[8],p=c[1],h=c[5],g=c[9],x=c[2],m=c[6],d=c[10];if(Math.abs(u-p)<.01&&Math.abs(f-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+p)<.1&&Math.abs(f+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+h+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(l+1)/2,v=(h+1)/2,b=(d+1)/2,T=(u+p)/4,C=(f+x)/4,w=(g+m)/4;return _>v&&_>b?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=T/n,r=C/n):v>b?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=T/s,r=w/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=C/r,s=w/r),this.set(n,s,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(f-x)*(f-x)+(p-u)*(p-u));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(f-x)/M,this.z=(p-u)/M,this.w=Math.acos((l+h+d-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this.w=Kt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this.w=Kt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Mp extends ir{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new he(0,0,t,e),this.scissorTest=!1,this.viewport=new he(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new an(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:on,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new yl(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class _i extends Mp{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Cf extends an{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Pf extends an{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class fs{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Pn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Pn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Pn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Pn):Pn.fromBufferAttribute(r,o),Pn.applyMatrix4(t.matrixWorld),this.expandByPoint(Pn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),fo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),fo.copy(n.boundingBox)),fo.applyMatrix4(t.matrixWorld),this.union(fo)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Pn),Pn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(cr),ho.subVectors(this.max,cr),gs.subVectors(t.a,cr),vs.subVectors(t.b,cr),xs.subVectors(t.c,cr),Si.subVectors(vs,gs),bi.subVectors(xs,vs),Hi.subVectors(gs,xs);let e=[0,-Si.z,Si.y,0,-bi.z,bi.y,0,-Hi.z,Hi.y,Si.z,0,-Si.x,bi.z,0,-bi.x,Hi.z,0,-Hi.x,-Si.y,Si.x,0,-bi.y,bi.x,0,-Hi.y,Hi.x,0];return!Ca(e,gs,vs,xs,ho)||(e=[1,0,0,0,1,0,0,0,1],!Ca(e,gs,vs,xs,ho))?!1:(po.crossVectors(Si,bi),e=[po.x,po.y,po.z],Ca(e,gs,vs,xs,ho))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Pn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Pn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(si),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const si=[new D,new D,new D,new D,new D,new D,new D,new D],Pn=new D,fo=new fs,gs=new D,vs=new D,xs=new D,Si=new D,bi=new D,Hi=new D,cr=new D,ho=new D,po=new D,Gi=new D;function Ca(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Gi.fromArray(i,r);const a=s.x*Math.abs(Gi.x)+s.y*Math.abs(Gi.y)+s.z*Math.abs(Gi.z),c=t.dot(Gi),l=e.dot(Gi),u=n.dot(Gi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const Sp=new fs,lr=new D,Pa=new D;class hs{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Sp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;lr.subVectors(t,this.center);const e=lr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(lr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Pa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(lr.copy(t.center).add(Pa)),this.expandByPoint(lr.copy(t.center).sub(Pa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const ri=new D,La=new D,mo=new D,Ei=new D,Da=new D,go=new D,Ia=new D;class ha{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ri)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ri.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ri.copy(this.origin).addScaledVector(this.direction,e),ri.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){La.copy(t).add(e).multiplyScalar(.5),mo.copy(e).sub(t).normalize(),Ei.copy(this.origin).sub(La);const r=t.distanceTo(e)*.5,o=-this.direction.dot(mo),a=Ei.dot(this.direction),c=-Ei.dot(mo),l=Ei.lengthSq(),u=Math.abs(1-o*o);let f,p,h,g;if(u>0)if(f=o*c-a,p=o*a-c,g=r*u,f>=0)if(p>=-g)if(p<=g){const x=1/u;f*=x,p*=x,h=f*(f+o*p+2*a)+p*(o*f+p+2*c)+l}else p=r,f=Math.max(0,-(o*p+a)),h=-f*f+p*(p+2*c)+l;else p=-r,f=Math.max(0,-(o*p+a)),h=-f*f+p*(p+2*c)+l;else p<=-g?(f=Math.max(0,-(-o*r+a)),p=f>0?-r:Math.min(Math.max(-r,-c),r),h=-f*f+p*(p+2*c)+l):p<=g?(f=0,p=Math.min(Math.max(-r,-c),r),h=p*(p+2*c)+l):(f=Math.max(0,-(o*r+a)),p=f>0?r:Math.min(Math.max(-r,-c),r),h=-f*f+p*(p+2*c)+l);else p=o>0?-r:r,f=Math.max(0,-(o*p+a)),h=-f*f+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(La).addScaledVector(mo,p),h}intersectSphere(t,e){ri.subVectors(t.center,this.origin);const n=ri.dot(this.direction),s=ri.dot(ri)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,p=this.origin;return l>=0?(n=(t.min.x-p.x)*l,s=(t.max.x-p.x)*l):(n=(t.max.x-p.x)*l,s=(t.min.x-p.x)*l),u>=0?(r=(t.min.y-p.y)*u,o=(t.max.y-p.y)*u):(r=(t.max.y-p.y)*u,o=(t.min.y-p.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-p.z)*f,c=(t.max.z-p.z)*f):(a=(t.max.z-p.z)*f,c=(t.min.z-p.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ri)!==null}intersectTriangle(t,e,n,s,r){Da.subVectors(e,t),go.subVectors(n,t),Ia.crossVectors(Da,go);let o=this.direction.dot(Ia),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ei.subVectors(this.origin,t);const c=a*this.direction.dot(go.crossVectors(Ei,go));if(c<0)return null;const l=a*this.direction.dot(Da.cross(Ei));if(l<0||c+l>o)return null;const u=-a*Ei.dot(Ia);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ee{constructor(t,e,n,s,r,o,a,c,l,u,f,p,h,g,x,m){ee.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,u,f,p,h,g,x,m)}set(t,e,n,s,r,o,a,c,l,u,f,p,h,g,x,m){const d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=u,d[10]=f,d[14]=p,d[3]=h,d[7]=g,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ee().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/_s.setFromMatrixColumn(t,0).length(),r=1/_s.setFromMatrixColumn(t,1).length(),o=1/_s.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const p=o*u,h=o*f,g=a*u,x=a*f;e[0]=c*u,e[4]=-c*f,e[8]=l,e[1]=h+g*l,e[5]=p-x*l,e[9]=-a*c,e[2]=x-p*l,e[6]=g+h*l,e[10]=o*c}else if(t.order==="YXZ"){const p=c*u,h=c*f,g=l*u,x=l*f;e[0]=p+x*a,e[4]=g*a-h,e[8]=o*l,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=h*a-g,e[6]=x+p*a,e[10]=o*c}else if(t.order==="ZXY"){const p=c*u,h=c*f,g=l*u,x=l*f;e[0]=p-x*a,e[4]=-o*f,e[8]=g+h*a,e[1]=h+g*a,e[5]=o*u,e[9]=x-p*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const p=o*u,h=o*f,g=a*u,x=a*f;e[0]=c*u,e[4]=g*l-h,e[8]=p*l+x,e[1]=c*f,e[5]=x*l+p,e[9]=h*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const p=o*c,h=o*l,g=a*c,x=a*l;e[0]=c*u,e[4]=x-p*f,e[8]=g*f+h,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=h*f+g,e[10]=p-x*f}else if(t.order==="XZY"){const p=o*c,h=o*l,g=a*c,x=a*l;e[0]=c*u,e[4]=-f,e[8]=l*u,e[1]=p*f+x,e[5]=o*u,e[9]=h*f-g,e[2]=g*f-h,e[6]=a*u,e[10]=x*f+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(bp,t,Ep)}lookAt(t,e,n){const s=this.elements;return vn.subVectors(t,e),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),wi.crossVectors(n,vn),wi.lengthSq()===0&&(Math.abs(n.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),wi.crossVectors(n,vn)),wi.normalize(),vo.crossVectors(vn,wi),s[0]=wi.x,s[4]=vo.x,s[8]=vn.x,s[1]=wi.y,s[5]=vo.y,s[9]=vn.y,s[2]=wi.z,s[6]=vo.z,s[10]=vn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],f=n[5],p=n[9],h=n[13],g=n[2],x=n[6],m=n[10],d=n[14],M=n[3],_=n[7],v=n[11],b=n[15],T=s[0],C=s[4],w=s[8],y=s[12],S=s[1],A=s[5],L=s[9],F=s[13],U=s[2],N=s[6],O=s[10],X=s[14],k=s[3],rt=s[7],ct=s[11],gt=s[15];return r[0]=o*T+a*S+c*U+l*k,r[4]=o*C+a*A+c*N+l*rt,r[8]=o*w+a*L+c*O+l*ct,r[12]=o*y+a*F+c*X+l*gt,r[1]=u*T+f*S+p*U+h*k,r[5]=u*C+f*A+p*N+h*rt,r[9]=u*w+f*L+p*O+h*ct,r[13]=u*y+f*F+p*X+h*gt,r[2]=g*T+x*S+m*U+d*k,r[6]=g*C+x*A+m*N+d*rt,r[10]=g*w+x*L+m*O+d*ct,r[14]=g*y+x*F+m*X+d*gt,r[3]=M*T+_*S+v*U+b*k,r[7]=M*C+_*A+v*N+b*rt,r[11]=M*w+_*L+v*O+b*ct,r[15]=M*y+_*F+v*X+b*gt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],f=t[6],p=t[10],h=t[14],g=t[3],x=t[7],m=t[11],d=t[15];return g*(+r*c*f-s*l*f-r*a*p+n*l*p+s*a*h-n*c*h)+x*(+e*c*h-e*l*p+r*o*p-s*o*h+s*l*u-r*c*u)+m*(+e*l*f-e*a*h-r*o*f+n*o*h+r*a*u-n*l*u)+d*(-s*a*u-e*c*f+e*a*p+s*o*f-n*o*p+n*c*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],f=t[9],p=t[10],h=t[11],g=t[12],x=t[13],m=t[14],d=t[15],M=f*m*l-x*p*l+x*c*h-a*m*h-f*c*d+a*p*d,_=g*p*l-u*m*l-g*c*h+o*m*h+u*c*d-o*p*d,v=u*x*l-g*f*l+g*a*h-o*x*h-u*a*d+o*f*d,b=g*f*c-u*x*c-g*a*p+o*x*p+u*a*m-o*f*m,T=e*M+n*_+s*v+r*b;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/T;return t[0]=M*C,t[1]=(x*p*r-f*m*r-x*s*h+n*m*h+f*s*d-n*p*d)*C,t[2]=(a*m*r-x*c*r+x*s*l-n*m*l-a*s*d+n*c*d)*C,t[3]=(f*c*r-a*p*r-f*s*l+n*p*l+a*s*h-n*c*h)*C,t[4]=_*C,t[5]=(u*m*r-g*p*r+g*s*h-e*m*h-u*s*d+e*p*d)*C,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*d-e*c*d)*C,t[7]=(o*p*r-u*c*r+u*s*l-e*p*l-o*s*h+e*c*h)*C,t[8]=v*C,t[9]=(g*f*r-u*x*r-g*n*h+e*x*h+u*n*d-e*f*d)*C,t[10]=(o*x*r-g*a*r+g*n*l-e*x*l-o*n*d+e*a*d)*C,t[11]=(u*a*r-o*f*r-u*n*l+e*f*l+o*n*h-e*a*h)*C,t[12]=b*C,t[13]=(u*x*s-g*f*s+g*n*p-e*x*p-u*n*m+e*f*m)*C,t[14]=(g*a*s-o*x*s-g*n*c+e*x*c+o*n*m-e*a*m)*C,t[15]=(o*f*s-u*a*s+u*n*c-e*f*c-o*n*p+e*a*p)*C,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,f=a+a,p=r*l,h=r*u,g=r*f,x=o*u,m=o*f,d=a*f,M=c*l,_=c*u,v=c*f,b=n.x,T=n.y,C=n.z;return s[0]=(1-(x+d))*b,s[1]=(h+v)*b,s[2]=(g-_)*b,s[3]=0,s[4]=(h-v)*T,s[5]=(1-(p+d))*T,s[6]=(m+M)*T,s[7]=0,s[8]=(g+_)*C,s[9]=(m-M)*C,s[10]=(1-(p+x))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=_s.set(s[0],s[1],s[2]).length();const o=_s.set(s[4],s[5],s[6]).length(),a=_s.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ln.copy(this);const l=1/r,u=1/o,f=1/a;return Ln.elements[0]*=l,Ln.elements[1]*=l,Ln.elements[2]*=l,Ln.elements[4]*=u,Ln.elements[5]*=u,Ln.elements[6]*=u,Ln.elements[8]*=f,Ln.elements[9]*=f,Ln.elements[10]*=f,e.setFromRotationMatrix(Ln),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Zn,c=!1){const l=this.elements,u=2*r/(e-t),f=2*r/(n-s),p=(e+t)/(e-t),h=(n+s)/(n-s);let g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===Zn)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===ea)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=f,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Zn,c=!1){const l=this.elements,u=2/(e-t),f=2/(n-s),p=-(e+t)/(e-t),h=-(n+s)/(n-s);let g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===Zn)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===ea)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=f,l[9]=0,l[13]=h,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const _s=new D,Ln=new ee,bp=new D(0,0,0),Ep=new D(1,1,1),wi=new D,vo=new D,vn=new D,tu=new ee,eu=new us;class cn{constructor(t=0,e=0,n=0,s=cn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],f=s[2],p=s[6],h=s[10];switch(e){case"XYZ":this._y=Math.asin(Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Kt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,h),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Kt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return tu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(tu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return eu.setFromEuler(this),this.setFromQuaternion(eu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}cn.DEFAULT_ORDER="XYZ";class Lf{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let wp=0;const nu=new D,ys=new us,oi=new ee,xo=new D,ur=new D,Tp=new D,Ap=new us,iu=new D(1,0,0),su=new D(0,1,0),ru=new D(0,0,1),ou={type:"added"},Rp={type:"removed"},Ms={type:"childadded",child:null},Ua={type:"childremoved",child:null};class Oe extends ir{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=ls(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Oe.DEFAULT_UP.clone();const t=new D,e=new cn,n=new us,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ee},normalMatrix:{value:new $t}}),this.matrix=new ee,this.matrixWorld=new ee,this.matrixAutoUpdate=Oe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Oe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Lf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ys.setFromAxisAngle(t,e),this.quaternion.multiply(ys),this}rotateOnWorldAxis(t,e){return ys.setFromAxisAngle(t,e),this.quaternion.premultiply(ys),this}rotateX(t){return this.rotateOnAxis(iu,t)}rotateY(t){return this.rotateOnAxis(su,t)}rotateZ(t){return this.rotateOnAxis(ru,t)}translateOnAxis(t,e){return nu.copy(t).applyQuaternion(this.quaternion),this.position.add(nu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(iu,t)}translateY(t){return this.translateOnAxis(su,t)}translateZ(t){return this.translateOnAxis(ru,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?xo.copy(t):xo.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(ur,xo,this.up):oi.lookAt(xo,ur,this.up),this.quaternion.setFromRotationMatrix(oi),s&&(oi.extractRotation(s.matrixWorld),ys.setFromRotationMatrix(oi),this.quaternion.premultiply(ys.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ou),Ms.child=t,this.dispatchEvent(Ms),Ms.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Rp),Ua.child=t,this.dispatchEvent(Ua),Ua.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),oi.multiply(t.parent.matrixWorld)),t.applyMatrix4(oi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ou),Ms.child=t,this.dispatchEvent(Ms),Ms.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ur,t,Tp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ur,Ap,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),f=o(t.shapes),p=o(t.skeletons),h=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),p.length>0&&(n.skeletons=p),h.length>0&&(n.animations=h),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Oe.DEFAULT_UP=new D(0,1,0);Oe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Oe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Dn=new D,ai=new D,Na=new D,ci=new D,Ss=new D,bs=new D,au=new D,Fa=new D,Oa=new D,za=new D,Ba=new he,ka=new he,Va=new he;class On{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Dn.subVectors(t,e),s.cross(Dn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Dn.subVectors(s,e),ai.subVectors(n,e),Na.subVectors(t,e);const o=Dn.dot(Dn),a=Dn.dot(ai),c=Dn.dot(Na),l=ai.dot(ai),u=ai.dot(Na),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;const p=1/f,h=(l*c-a*u)*p,g=(o*u-a*c)*p;return r.set(1-h-g,g,h)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ci)===null?!1:ci.x>=0&&ci.y>=0&&ci.x+ci.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,ci)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ci.x),c.addScaledVector(o,ci.y),c.addScaledVector(a,ci.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ba.setScalar(0),ka.setScalar(0),Va.setScalar(0),Ba.fromBufferAttribute(t,e),ka.fromBufferAttribute(t,n),Va.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ba,r.x),o.addScaledVector(ka,r.y),o.addScaledVector(Va,r.z),o}static isFrontFacing(t,e,n,s){return Dn.subVectors(n,e),ai.subVectors(t,e),Dn.cross(ai).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Dn.subVectors(this.c,this.b),ai.subVectors(this.a,this.b),Dn.cross(ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return On.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return On.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return On.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return On.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return On.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Ss.subVectors(s,n),bs.subVectors(r,n),Fa.subVectors(t,n);const c=Ss.dot(Fa),l=bs.dot(Fa);if(c<=0&&l<=0)return e.copy(n);Oa.subVectors(t,s);const u=Ss.dot(Oa),f=bs.dot(Oa);if(u>=0&&f<=u)return e.copy(s);const p=c*f-u*l;if(p<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(Ss,o);za.subVectors(t,r);const h=Ss.dot(za),g=bs.dot(za);if(g>=0&&h<=g)return e.copy(r);const x=h*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(bs,a);const m=u*g-h*f;if(m<=0&&f-u>=0&&h-g>=0)return au.subVectors(r,s),a=(f-u)/(f-u+(h-g)),e.copy(s).addScaledVector(au,a);const d=1/(m+x+p);return o=x*d,a=p*d,e.copy(n).addScaledVector(Ss,o).addScaledVector(bs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Df={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ti={h:0,s:0,l:0},_o={h:0,s:0,l:0};function Ha(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Ft{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Mn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=re.workingColorSpace){return this.r=t,this.g=e,this.b=n,re.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=re.workingColorSpace){if(t=_l(t,1),e=Kt(e,0,1),n=Kt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ha(o,r,t+1/3),this.g=Ha(o,r,t),this.b=Ha(o,r,t-1/3)}return re.colorSpaceToWorking(this,s),this}setStyle(t,e=Mn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Mn){const n=Df[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=gi(t.r),this.g=gi(t.g),this.b=gi(t.b),this}copyLinearToSRGB(t){return this.r=Hs(t.r),this.g=Hs(t.g),this.b=Hs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Mn){return re.workingToColorSpace(je.copy(this),t),Math.round(Kt(je.r*255,0,255))*65536+Math.round(Kt(je.g*255,0,255))*256+Math.round(Kt(je.b*255,0,255))}getHexString(t=Mn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.workingToColorSpace(je.copy(this),e);const n=je.r,s=je.g,r=je.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const f=o-a;switch(l=u<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=re.workingColorSpace){return re.workingToColorSpace(je.copy(this),e),t.r=je.r,t.g=je.g,t.b=je.b,t}getStyle(t=Mn){re.workingToColorSpace(je.copy(this),t);const e=je.r,n=je.g,s=je.b;return t!==Mn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ti),this.setHSL(Ti.h+t,Ti.s+e,Ti.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ti),t.getHSL(_o);const n=Er(Ti.h,_o.h,e),s=Er(Ti.s,_o.s,e),r=Er(Ti.l,_o.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const je=new Ft;Ft.NAMES=Df;let Cp=0;class ei extends ir{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=ls(),this.name="",this.type="Material",this.blending=Vs,this.side=Ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=dc,this.blendDst=pc,this.blendEquation=Ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=Xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ql,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ps,this.stencilZFail=ps,this.stencilZPass=ps,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Vs&&(n.blending=this.blending),this.side!==Ni&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==dc&&(n.blendSrc=this.blendSrc),this.blendDst!==pc&&(n.blendDst=this.blendDst),this.blendEquation!==Ji&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Xs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ql&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ps&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ps&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ps&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class da extends ei{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=ua,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ce=new D,yo=new dt;let Pp=0;class be{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Pp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Yl,this.updateRanges=[],this.gpuType=jn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)yo.fromBufferAttribute(this,e),yo.applyMatrix3(t),this.setXY(e,yo.x,yo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix3(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ds(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=tn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ds(e,this.array)),e}setX(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ds(e,this.array)),e}setY(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ds(e,this.array)),e}setZ(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ds(e,this.array)),e}setW(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=tn(e,this.array),n=tn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=tn(e,this.array),n=tn(n,this.array),s=tn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=tn(e,this.array),n=tn(n,this.array),s=tn(s,this.array),r=tn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Yl&&(t.usage=this.usage),t}}class Lp extends be{constructor(t,e,n){super(new Int8Array(t),e,n)}}class Dp extends be{constructor(t,e,n){super(new Uint8Array(t),e,n)}}class Ml extends be{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class If extends be{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Ot extends be{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Ip=0;const Rn=new ee,Ga=new Oe,Es=new D,xn=new fs,fr=new fs,ke=new D;class ie extends ir{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=ls(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Rf(t)?If:Ml)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new $t().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Rn.makeRotationFromQuaternion(t),this.applyMatrix4(Rn),this}rotateX(t){return Rn.makeRotationX(t),this.applyMatrix4(Rn),this}rotateY(t){return Rn.makeRotationY(t),this.applyMatrix4(Rn),this}rotateZ(t){return Rn.makeRotationZ(t),this.applyMatrix4(Rn),this}translate(t,e,n){return Rn.makeTranslation(t,e,n),this.applyMatrix4(Rn),this}scale(t,e,n){return Rn.makeScale(t,e,n),this.applyMatrix4(Rn),this}lookAt(t){return Ga.lookAt(t),Ga.updateMatrix(),this.applyMatrix4(Ga.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Es).negate(),this.translate(Es.x,Es.y,Es.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ot(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];xn.setFromBufferAttribute(r),this.morphTargetsRelative?(ke.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint(ke),ke.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(ke)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const n=this.boundingSphere.center;if(xn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];fr.setFromBufferAttribute(a),this.morphTargetsRelative?(ke.addVectors(xn.min,fr.min),xn.expandByPoint(ke),ke.addVectors(xn.max,fr.max),xn.expandByPoint(ke)):(xn.expandByPoint(fr.min),xn.expandByPoint(fr.max))}xn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)ke.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ke));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)ke.fromBufferAttribute(a,l),c&&(Es.fromBufferAttribute(t,l),ke.add(Es)),s=Math.max(s,n.distanceToSquared(ke))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new be(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let w=0;w<n.count;w++)a[w]=new D,c[w]=new D;const l=new D,u=new D,f=new D,p=new dt,h=new dt,g=new dt,x=new D,m=new D;function d(w,y,S){l.fromBufferAttribute(n,w),u.fromBufferAttribute(n,y),f.fromBufferAttribute(n,S),p.fromBufferAttribute(r,w),h.fromBufferAttribute(r,y),g.fromBufferAttribute(r,S),u.sub(l),f.sub(l),h.sub(p),g.sub(p);const A=1/(h.x*g.y-g.x*h.y);isFinite(A)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(f,-h.y).multiplyScalar(A),m.copy(f).multiplyScalar(h.x).addScaledVector(u,-g.x).multiplyScalar(A),a[w].add(x),a[y].add(x),a[S].add(x),c[w].add(m),c[y].add(m),c[S].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let w=0,y=M.length;w<y;++w){const S=M[w],A=S.start,L=S.count;for(let F=A,U=A+L;F<U;F+=3)d(t.getX(F+0),t.getX(F+1),t.getX(F+2))}const _=new D,v=new D,b=new D,T=new D;function C(w){b.fromBufferAttribute(s,w),T.copy(b);const y=a[w];_.copy(y),_.sub(b.multiplyScalar(b.dot(y))).normalize(),v.crossVectors(T,y);const A=v.dot(c[w])<0?-1:1;o.setXYZW(w,_.x,_.y,_.z,A)}for(let w=0,y=M.length;w<y;++w){const S=M[w],A=S.start,L=S.count;for(let F=A,U=A+L;F<U;F+=3)C(t.getX(F+0)),C(t.getX(F+1)),C(t.getX(F+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new be(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,h=n.count;p<h;p++)n.setXYZ(p,0,0,0);const s=new D,r=new D,o=new D,a=new D,c=new D,l=new D,u=new D,f=new D;if(t)for(let p=0,h=t.count;p<h;p+=3){const g=t.getX(p+0),x=t.getX(p+1),m=t.getX(p+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let p=0,h=e.count;p<h;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),n.setXYZ(p+0,u.x,u.y,u.z),n.setXYZ(p+1,u.x,u.y,u.z),n.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ke.fromBufferAttribute(t,e),ke.normalize(),t.setXYZ(e,ke.x,ke.y,ke.z)}toNonIndexed(){function t(a,c){const l=a.array,u=a.itemSize,f=a.normalized,p=new l.constructor(c.length*u);let h=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?h=c[x]*a.data.stride+a.offset:h=c[x]*u;for(let d=0;d<u;d++)p[g++]=l[h++]}return new be(p,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ie,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let u=0,f=l.length;u<f;u++){const p=l[u],h=t(p,n);c.push(h)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let f=0,p=l.length;f<p;f++){const h=l[f];u.push(h.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const l in s){const u=s[l];this.setAttribute(l,u.clone(e))}const r=t.morphAttributes;for(const l in r){const u=[],f=r[l];for(let p=0,h=f.length;p<h;p++)u.push(f[p].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,u=o.length;l<u;l++){const f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const cu=new ee,Wi=new ha,Mo=new hs,lu=new D,So=new D,bo=new D,Eo=new D,Wa=new D,wo=new D,uu=new D,To=new D;class de extends Oe{constructor(t=new ie,e=new da){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){wo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=a[c],f=r[c];u!==0&&(Wa.fromBufferAttribute(f,t),o?wo.addScaledVector(Wa,u):wo.addScaledVector(Wa.sub(e),u))}e.add(wo)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Mo.copy(n.boundingSphere),Mo.applyMatrix4(r),Wi.copy(t.ray).recast(t.near),!(Mo.containsPoint(Wi.origin)===!1&&(Wi.intersectSphere(Mo,lu)===null||Wi.origin.distanceToSquared(lu)>(t.far-t.near)**2))&&(cu.copy(r).invert(),Wi.copy(t.ray).applyMatrix4(cu),!(n.boundingBox!==null&&Wi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Wi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,p=r.groups,h=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=p.length;g<x;g++){const m=p[g],d=o[m.materialIndex],M=Math.max(m.start,h.start),_=Math.min(a.count,Math.min(m.start+m.count,h.start+h.count));for(let v=M,b=_;v<b;v+=3){const T=a.getX(v),C=a.getX(v+1),w=a.getX(v+2);s=Ao(this,d,t,n,l,u,f,T,C,w),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,h.start),x=Math.min(a.count,h.start+h.count);for(let m=g,d=x;m<d;m+=3){const M=a.getX(m),_=a.getX(m+1),v=a.getX(m+2);s=Ao(this,o,t,n,l,u,f,M,_,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=p.length;g<x;g++){const m=p[g],d=o[m.materialIndex],M=Math.max(m.start,h.start),_=Math.min(c.count,Math.min(m.start+m.count,h.start+h.count));for(let v=M,b=_;v<b;v+=3){const T=v,C=v+1,w=v+2;s=Ao(this,d,t,n,l,u,f,T,C,w),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,h.start),x=Math.min(c.count,h.start+h.count);for(let m=g,d=x;m<d;m+=3){const M=m,_=m+1,v=m+2;s=Ao(this,o,t,n,l,u,f,M,_,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Up(i,t,e,n,s,r,o,a){let c;if(t.side===Je?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Ni,a),c===null)return null;To.copy(a),To.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(To);return l<e.near||l>e.far?null:{distance:l,point:To.clone(),object:i}}function Ao(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,So),i.getVertexPosition(c,bo),i.getVertexPosition(l,Eo);const u=Up(i,t,e,n,So,bo,Eo,uu);if(u){const f=new D;On.getBarycoord(uu,So,bo,Eo,f),s&&(u.uv=On.getInterpolatedAttribute(s,a,c,l,f,new dt)),r&&(u.uv1=On.getInterpolatedAttribute(r,a,c,l,f,new dt)),o&&(u.normal=On.getInterpolatedAttribute(o,a,c,l,f,new D),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const p={a,b:c,c:l,normal:new D,materialIndex:0};On.getNormal(So,bo,Eo,p.normal),u.face=p,u.barycoord=f}return u}class wn extends ie{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],u=[],f=[];let p=0,h=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ot(l,3)),this.setAttribute("normal",new Ot(u,3)),this.setAttribute("uv",new Ot(f,2));function g(x,m,d,M,_,v,b,T,C,w,y){const S=v/C,A=b/w,L=v/2,F=b/2,U=T/2,N=C+1,O=w+1;let X=0,k=0;const rt=new D;for(let ct=0;ct<O;ct++){const gt=ct*A-F;for(let _t=0;_t<N;_t++){const Bt=_t*S-L;rt[x]=Bt*M,rt[m]=gt*_,rt[d]=U,l.push(rt.x,rt.y,rt.z),rt[x]=0,rt[m]=0,rt[d]=T>0?1:-1,u.push(rt.x,rt.y,rt.z),f.push(_t/C),f.push(1-ct/w),X+=1}}for(let ct=0;ct<w;ct++)for(let gt=0;gt<C;gt++){const _t=p+gt+N*ct,Bt=p+gt+N*(ct+1),Wt=p+(gt+1)+N*(ct+1),jt=p+(gt+1)+N*ct;c.push(_t,Bt,jt),c.push(Bt,Wt,jt),k+=6}a.addGroup(h,k,y),h+=k,p+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function $s(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function en(i){const t={};for(let e=0;e<i.length;e++){const n=$s(i[e]);for(const s in n)t[s]=n[s]}return t}function Np(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Uf(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:re.workingColorSpace}const Fp={clone:$s,merge:en};var Op=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ne extends ei{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Op,this.fragmentShader=zp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=$s(t.uniforms),this.uniformsGroups=Np(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Nf extends Oe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ee,this.projectionMatrix=new ee,this.projectionMatrixInverse=new ee,this.coordinateSystem=Zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ai=new D,fu=new dt,hu=new dt;class sn extends Nf{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=zr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(br*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return zr*2*Math.atan(Math.tan(br*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ai.x,Ai.y).multiplyScalar(-t/Ai.z),Ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ai.x,Ai.y).multiplyScalar(-t/Ai.z)}getViewSize(t,e){return this.getViewBounds(t,fu,hu),e.subVectors(hu,fu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(br*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ws=-90,Ts=1;class Bp extends Oe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new sn(ws,Ts,t,e);s.layers=this.layers,this.add(s);const r=new sn(ws,Ts,t,e);r.layers=this.layers,this.add(r);const o=new sn(ws,Ts,t,e);o.layers=this.layers,this.add(o);const a=new sn(ws,Ts,t,e);a.layers=this.layers,this.add(a);const c=new sn(ws,Ts,t,e);c.layers=this.layers,this.add(c);const l=new sn(ws,Ts,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===Zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ea)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,u]=this.children,f=t.getRenderTarget(),p=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(f,p,h),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Ff extends an{constructor(t=[],e=qs,n,s,r,o,a,c,l,u){super(t,e,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class kp extends _i{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ff(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new wn(5,5,5),r=new Ne({name:"CubemapFromEquirect",uniforms:$s(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Je,blending:Di});r.uniforms.tEquirect.value=e;const o=new de(s,r),a=e.minFilter;return e.minFilter===pi&&(e.minFilter=on),new Bp(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class $n extends Oe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Vp={type:"move"};class Xa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $n,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $n,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $n,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,n),d=this._getHandJoint(l,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}const u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],p=u.position.distanceTo(f.position),h=.02,g=.005;l.inputState.pinching&&p>h+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&p<=h-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Vp)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new $n;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class pa{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ft(t),this.density=e}clone(){return new pa(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Of extends Oe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cn,this.environmentIntensity=1,this.environmentRotation=new cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Qr extends an{constructor(t=null,e=1,n=1,s,r,o,a,c,l=bn,u=bn,f,p){super(null,o,a,c,l,u,s,r,f,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class du extends be{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const As=new ee,pu=new ee,Ro=[],mu=new fs,Hp=new ee,hr=new de,dr=new hs;class Qc extends de{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new du(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Hp)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new fs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,As),mu.copy(t.boundingBox).applyMatrix4(As),this.boundingBox.union(mu)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new hs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,As),dr.copy(t.boundingSphere).applyMatrix4(As),this.boundingSphere.union(dr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(hr.geometry=this.geometry,hr.material=this.material,hr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),dr.copy(this.boundingSphere),dr.applyMatrix4(n),t.ray.intersectsSphere(dr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,As),pu.multiplyMatrices(n,As),hr.matrixWorld=pu,hr.raycast(t,Ro);for(let o=0,a=Ro.length;o<a;o++){const c=Ro[o];c.instanceId=r,c.object=this,e.push(c)}Ro.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new du(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qr(new Float32Array(s*this.count),s,this.count,Jr,jn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const qa=new D,Gp=new D,Wp=new $t;class ji{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=qa.subVectors(n,e).cross(Gp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(qa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Wp.getNormalMatrix(t),s=this.coplanarPoint(qa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Xi=new hs,Xp=new dt(.5,.5),Co=new D;class Sl{constructor(t=new ji,e=new ji,n=new ji,s=new ji,r=new ji,o=new ji){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Zn,n=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],f=r[5],p=r[6],h=r[7],g=r[8],x=r[9],m=r[10],d=r[11],M=r[12],_=r[13],v=r[14],b=r[15];if(s[0].setComponents(l-o,h-u,d-g,b-M).normalize(),s[1].setComponents(l+o,h+u,d+g,b+M).normalize(),s[2].setComponents(l+a,h+f,d+x,b+_).normalize(),s[3].setComponents(l-a,h-f,d-x,b-_).normalize(),n)s[4].setComponents(c,p,m,v).normalize(),s[5].setComponents(l-c,h-p,d-m,b-v).normalize();else if(s[4].setComponents(l-c,h-p,d-m,b-v).normalize(),e===Zn)s[5].setComponents(l+c,h+p,d+m,b+v).normalize();else if(e===ea)s[5].setComponents(c,p,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Xi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Xi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Xi)}intersectsSprite(t){Xi.center.set(0,0,0);const e=Xp.distanceTo(t.center);return Xi.radius=.7071067811865476+e,Xi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Xi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Co.x=s.normal.x>0?t.max.x:t.min.x,Co.y=s.normal.y>0?t.max.y:t.min.y,Co.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Co)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class zf extends ei{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const ia=new D,sa=new D,gu=new ee,pr=new ha,Po=new hs,Ya=new D,vu=new D;class qp extends Oe{constructor(t=new ie,e=new zf){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)ia.fromBufferAttribute(e,s-1),sa.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=ia.distanceTo(sa);t.setAttribute("lineDistance",new Ot(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Po.copy(n.boundingSphere),Po.applyMatrix4(s),Po.radius+=r,t.ray.intersectsSphere(Po)===!1)return;gu.copy(s).invert(),pr.copy(t.ray).applyMatrix4(gu);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,p=n.attributes.position;if(u!==null){const h=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=h,m=g-1;x<m;x+=l){const d=u.getX(x),M=u.getX(x+1),_=Lo(this,t,pr,c,d,M,x);_&&e.push(_)}if(this.isLineLoop){const x=u.getX(g-1),m=u.getX(h),d=Lo(this,t,pr,c,x,m,g-1);d&&e.push(d)}}else{const h=Math.max(0,o.start),g=Math.min(p.count,o.start+o.count);for(let x=h,m=g-1;x<m;x+=l){const d=Lo(this,t,pr,c,x,x+1,x);d&&e.push(d)}if(this.isLineLoop){const x=Lo(this,t,pr,c,g-1,h,g-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Lo(i,t,e,n,s,r,o){const a=i.geometry.attributes.position;if(ia.fromBufferAttribute(a,s),sa.fromBufferAttribute(a,r),e.distanceSqToSegment(ia,sa,Ya,vu)>n)return;Ya.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Ya);if(!(l<t.near||l>t.far))return{distance:l,point:vu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const xu=new D,_u=new D;class Yp extends qp{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)xu.fromBufferAttribute(e,s),_u.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+xu.distanceTo(_u);t.setAttribute("lineDistance",new Ot(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class jp extends ei{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const yu=new ee,tl=new ha,Do=new hs,Io=new D;class Zp extends Oe{constructor(t=new ie,e=new jp){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Do.copy(n.boundingSphere),Do.applyMatrix4(s),Do.radius+=r,t.ray.intersectsSphere(Do)===!1)return;yu.copy(s).invert(),tl.copy(t.ray).applyMatrix4(yu);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,f=n.attributes.position;if(l!==null){const p=Math.max(0,o.start),h=Math.min(l.count,o.start+o.count);for(let g=p,x=h;g<x;g++){const m=l.getX(g);Io.fromBufferAttribute(f,m),Mu(Io,m,c,s,t,e,this)}}else{const p=Math.max(0,o.start),h=Math.min(f.count,o.start+o.count);for(let g=p,x=h;g<x;g++)Io.fromBufferAttribute(f,g),Mu(Io,g,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Mu(i,t,e,n,s,r,o){const a=tl.distanceSqToPoint(i);if(a<e){const c=new D;tl.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Bf extends an{constructor(t,e,n=rs,s,r,o,a=bn,c=bn,l,u=Fr,f=1){if(u!==Fr&&u!==Or)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const p={width:t,height:e,depth:f};super(p,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new yl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class kf extends an{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class kr extends ie{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new D,u=new dt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,p=3;f<=e;f++,p+=3){const h=n+f/e*s;l.x=t*Math.cos(h),l.y=t*Math.sin(h),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[p]/t+1)/2,u.y=(o[p+1]/t+1)/2,c.push(u.x,u.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Ot(o,3)),this.setAttribute("normal",new Ot(a,3)),this.setAttribute("uv",new Ot(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new kr(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Vn extends ie{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const u=[],f=[],p=[],h=[];let g=0;const x=[],m=n/2;let d=0;M(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new Ot(f,3)),this.setAttribute("normal",new Ot(p,3)),this.setAttribute("uv",new Ot(h,2));function M(){const v=new D,b=new D;let T=0;const C=(e-t)/n;for(let w=0;w<=r;w++){const y=[],S=w/r,A=S*(e-t)+t;for(let L=0;L<=s;L++){const F=L/s,U=F*c+a,N=Math.sin(U),O=Math.cos(U);b.x=A*N,b.y=-S*n+m,b.z=A*O,f.push(b.x,b.y,b.z),v.set(N,C,O).normalize(),p.push(v.x,v.y,v.z),h.push(F,1-S),y.push(g++)}x.push(y)}for(let w=0;w<s;w++)for(let y=0;y<r;y++){const S=x[y][w],A=x[y+1][w],L=x[y+1][w+1],F=x[y][w+1];(t>0||y!==0)&&(u.push(S,A,F),T+=3),(e>0||y!==r-1)&&(u.push(A,L,F),T+=3)}l.addGroup(d,T,0),d+=T}function _(v){const b=g,T=new dt,C=new D;let w=0;const y=v===!0?t:e,S=v===!0?1:-1;for(let L=1;L<=s;L++)f.push(0,m*S,0),p.push(0,S,0),h.push(.5,.5),g++;const A=g;for(let L=0;L<=s;L++){const U=L/s*c+a,N=Math.cos(U),O=Math.sin(U);C.x=y*O,C.y=m*S,C.z=y*N,f.push(C.x,C.y,C.z),p.push(0,S,0),T.x=N*.5+.5,T.y=O*.5*S+.5,h.push(T.x,T.y),g++}for(let L=0;L<s;L++){const F=b+L,U=A+L;v===!0?u.push(U,U+1,F):u.push(U+1,U,F),w+=3}l.addGroup(d,w,v===!0?1:2),d+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ma extends ie{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new Ot(r,3)),this.setAttribute("normal",new Ot(r.slice(),3)),this.setAttribute("uv",new Ot(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const _=new D,v=new D,b=new D;for(let T=0;T<e.length;T+=3)h(e[T+0],_),h(e[T+1],v),h(e[T+2],b),c(_,v,b,M)}function c(M,_,v,b){const T=b+1,C=[];for(let w=0;w<=T;w++){C[w]=[];const y=M.clone().lerp(v,w/T),S=_.clone().lerp(v,w/T),A=T-w;for(let L=0;L<=A;L++)L===0&&w===T?C[w][L]=y:C[w][L]=y.clone().lerp(S,L/A)}for(let w=0;w<T;w++)for(let y=0;y<2*(T-w)-1;y++){const S=Math.floor(y/2);y%2===0?(p(C[w][S+1]),p(C[w+1][S]),p(C[w][S])):(p(C[w][S+1]),p(C[w+1][S+1]),p(C[w+1][S]))}}function l(M){const _=new D;for(let v=0;v<r.length;v+=3)_.x=r[v+0],_.y=r[v+1],_.z=r[v+2],_.normalize().multiplyScalar(M),r[v+0]=_.x,r[v+1]=_.y,r[v+2]=_.z}function u(){const M=new D;for(let _=0;_<r.length;_+=3){M.x=r[_+0],M.y=r[_+1],M.z=r[_+2];const v=m(M)/2/Math.PI+.5,b=d(M)/Math.PI+.5;o.push(v,1-b)}g(),f()}function f(){for(let M=0;M<o.length;M+=6){const _=o[M+0],v=o[M+2],b=o[M+4],T=Math.max(_,v,b),C=Math.min(_,v,b);T>.9&&C<.1&&(_<.2&&(o[M+0]+=1),v<.2&&(o[M+2]+=1),b<.2&&(o[M+4]+=1))}}function p(M){r.push(M.x,M.y,M.z)}function h(M,_){const v=M*3;_.x=t[v+0],_.y=t[v+1],_.z=t[v+2]}function g(){const M=new D,_=new D,v=new D,b=new D,T=new dt,C=new dt,w=new dt;for(let y=0,S=0;y<r.length;y+=9,S+=6){M.set(r[y+0],r[y+1],r[y+2]),_.set(r[y+3],r[y+4],r[y+5]),v.set(r[y+6],r[y+7],r[y+8]),T.set(o[S+0],o[S+1]),C.set(o[S+2],o[S+3]),w.set(o[S+4],o[S+5]),b.copy(M).add(_).add(v).divideScalar(3);const A=m(b);x(T,S+0,M,A),x(C,S+2,_,A),x(w,S+4,v,A)}}function x(M,_,v,b){b<0&&M.x===1&&(o[_]=M.x-1),v.x===0&&v.z===0&&(o[_]=b/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function d(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ma(t.vertices,t.indices,t.radius,t.details)}}class bl extends ma{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new bl(t.radius,t.detail)}}class ni{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const u=n[s],p=n[s+1]-u,h=(o-u)/p;return(s+h)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new dt:new D);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new D,s=[],r=[],o=[],a=new D,c=new ee;for(let h=0;h<=t;h++){const g=h/t;s[h]=this.getTangentAt(g,new D)}r[0]=new D,o[0]=new D;let l=Number.MAX_VALUE;const u=Math.abs(s[0].x),f=Math.abs(s[0].y),p=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),p<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let h=1;h<=t;h++){if(r[h]=r[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(s[h-1],s[h]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Kt(s[h-1].dot(s[h]),-1,1));r[h].applyMatrix4(c.makeRotationAxis(a,g))}o[h].crossVectors(s[h],r[h])}if(e===!0){let h=Math.acos(Kt(r[0].dot(r[t]),-1,1));h/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(h=-h);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],h*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class El extends ni{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new dt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),p=c-this.aX,h=l-this.aY;c=p*u-h*f+this.aX,l=p*f+h*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class $p extends El{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function wl(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,f){let p=(o-r)/l-(a-r)/(l+u)+(a-o)/u,h=(a-o)/u-(c-o)/(u+f)+(c-a)/f;p*=u,h*=u,s(o,a,p,h)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const Uo=new D,ja=new wl,Za=new wl,$a=new wl;class Vf extends ni{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Uo.subVectors(s[0],s[1]).add(s[0]),l=Uo);const f=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Uo.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Uo),this.curveType==="centripetal"||this.curveType==="chordal"){const h=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(f),h),x=Math.pow(f.distanceToSquared(p),h),m=Math.pow(p.distanceToSquared(u),h);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),ja.initNonuniformCatmullRom(l.x,f.x,p.x,u.x,g,x,m),Za.initNonuniformCatmullRom(l.y,f.y,p.y,u.y,g,x,m),$a.initNonuniformCatmullRom(l.z,f.z,p.z,u.z,g,x,m)}else this.curveType==="catmullrom"&&(ja.initCatmullRom(l.x,f.x,p.x,u.x,this.tension),Za.initCatmullRom(l.y,f.y,p.y,u.y,this.tension),$a.initCatmullRom(l.z,f.z,p.z,u.z,this.tension));return n.set(ja.calc(c),Za.calc(c),$a.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Su(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Jp(i,t){const e=1-i;return e*e*t}function Kp(i,t){return 2*(1-i)*i*t}function Qp(i,t){return i*i*t}function wr(i,t,e,n){return Jp(i,t)+Kp(i,e)+Qp(i,n)}function tm(i,t){const e=1-i;return e*e*e*t}function em(i,t){const e=1-i;return 3*e*e*i*t}function nm(i,t){return 3*(1-i)*i*i*t}function im(i,t){return i*i*i*t}function Tr(i,t,e,n,s){return tm(i,t)+em(i,e)+nm(i,n)+im(i,s)}class Hf extends ni{constructor(t=new dt,e=new dt,n=new dt,s=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new dt){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Tr(t,s.x,r.x,o.x,a.x),Tr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class sm extends ni{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Tr(t,s.x,r.x,o.x,a.x),Tr(t,s.y,r.y,o.y,a.y),Tr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Gf extends ni{constructor(t=new dt,e=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new dt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class rm extends ni{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Wf extends ni{constructor(t=new dt,e=new dt,n=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new dt){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(wr(t,s.x,r.x,o.x),wr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Xf extends ni{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(wr(t,s.x,r.x,o.x),wr(t,s.y,r.y,o.y),wr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class qf extends ni{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new dt){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Su(a,c.x,l.x,u.x,f.x),Su(a,c.y,l.y,u.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new dt().fromArray(s))}return this}}var ra=Object.freeze({__proto__:null,ArcCurve:$p,CatmullRomCurve3:Vf,CubicBezierCurve:Hf,CubicBezierCurve3:sm,EllipseCurve:El,LineCurve:Gf,LineCurve3:rm,QuadraticBezierCurve:Wf,QuadraticBezierCurve3:Xf,SplineCurve:qf});class om extends ni{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ra[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new ra[s.type]().fromJSON(s))}return this}}class bu extends om{constructor(t){super(),this.type="Path",this.currentPoint=new dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Gf(this.currentPoint.clone(),new dt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new Wf(this.currentPoint.clone(),new dt(t,e),new dt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new Hf(this.currentPoint.clone(),new dt(t,e),new dt(n,s),new dt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new qf(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){const l=new El(t,e,n,s,r,o,a,c);if(this.curves.length>0){const f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class sr extends bu{constructor(t){super(t),this.uuid=ls(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new bu().fromJSON(s))}return this}}function am(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=Yf(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=hm(i,t,r,e)),i.length>80*e){a=1/0,c=1/0;let u=-1/0,f=-1/0;for(let p=e;p<s;p+=e){const h=i[p],g=i[p+1];h<a&&(a=h),g<c&&(c=g),h>u&&(u=h),g>f&&(f=g)}l=Math.max(u-a,f-c),l=l!==0?32767/l:0}return Vr(r,o,e,a,c,l,0),o}function Yf(i,t,e,n,s){let r;if(s===bm(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Eu(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Eu(o/n|0,i[o],i[o+1],r);return r&&Js(r,r.next)&&(Gr(r),r=r.next),r}function os(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Js(e,e.next)||Te(e.prev,e,e.next)===0)){if(Gr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Vr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&vm(i,n,s,r);let a=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(r?lm(i,n,s,r):cm(i)){t.push(c.i,i.i,l.i),Gr(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=um(os(i),t),Vr(i,t,e,n,s,r,2)):o===2&&fm(i,t,e,n,s,r):Vr(os(i),t,e,n,s,r,1);break}}}function cm(i){const t=i.prev,e=i,n=i.next;if(Te(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,u=Math.min(s,r,o),f=Math.min(a,c,l),p=Math.max(s,r,o),h=Math.max(a,c,l);let g=n.next;for(;g!==t;){if(g.x>=u&&g.x<=p&&g.y>=f&&g.y<=h&&xr(s,a,r,c,o,l,g.x,g.y)&&Te(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function lm(i,t,e,n){const s=i.prev,r=i,o=i.next;if(Te(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,u=s.y,f=r.y,p=o.y,h=Math.min(a,c,l),g=Math.min(u,f,p),x=Math.max(a,c,l),m=Math.max(u,f,p),d=el(h,g,t,e,n),M=el(x,m,t,e,n);let _=i.prevZ,v=i.nextZ;for(;_&&_.z>=d&&v&&v.z<=M;){if(_.x>=h&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&xr(a,u,c,f,l,p,_.x,_.y)&&Te(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=h&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&xr(a,u,c,f,l,p,v.x,v.y)&&Te(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=d;){if(_.x>=h&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&xr(a,u,c,f,l,p,_.x,_.y)&&Te(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=M;){if(v.x>=h&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&xr(a,u,c,f,l,p,v.x,v.y)&&Te(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function um(i,t){let e=i;do{const n=e.prev,s=e.next.next;!Js(n,s)&&Zf(n,e,e.next,s)&&Hr(n,s)&&Hr(s,n)&&(t.push(n.i,e.i,s.i),Gr(e),Gr(e.next),e=i=s),e=e.next}while(e!==i);return os(e)}function fm(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&ym(o,a)){let c=$f(o,a);o=os(o,o.next),c=os(c,c.next),Vr(o,t,e,n,s,r,0),Vr(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function hm(i,t,e,n){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=Yf(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(_m(l))}s.sort(dm);for(let r=0;r<s.length;r++)e=pm(s[r],e);return e}function dm(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function pm(i,t){const e=mm(i,t);if(!e)return t;const n=$f(e,i);return os(n,n.next),os(e,e.next)}function mm(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,o;if(Js(i,e))return e;do{if(Js(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,c=o.x,l=o.y;let u=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&jf(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){const f=Math.abs(s-e.y)/(n-e.x);Hr(e,i)&&(f<u||f===u&&(e.x>o.x||e.x===o.x&&gm(o,e)))&&(o=e,u=f)}e=e.next}while(e!==a);return o}function gm(i,t){return Te(i.prev,i,t.prev)<0&&Te(t.next,i,i.next)<0}function vm(i,t,e,n){let s=i;do s.z===0&&(s.z=el(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,xm(s)}function xm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function el(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function _m(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function jf(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function xr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&jf(i,t,e,n,s,r,o,a)}function ym(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Mm(i,t)&&(Hr(i,t)&&Hr(t,i)&&Sm(i,t)&&(Te(i.prev,i,t.prev)||Te(i,t.prev,t))||Js(i,t)&&Te(i.prev,i,i.next)>0&&Te(t.prev,t,t.next)>0)}function Te(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Js(i,t){return i.x===t.x&&i.y===t.y}function Zf(i,t,e,n){const s=Fo(Te(i,t,e)),r=Fo(Te(i,t,n)),o=Fo(Te(e,n,i)),a=Fo(Te(e,n,t));return!!(s!==r&&o!==a||s===0&&No(i,e,t)||r===0&&No(i,n,t)||o===0&&No(e,i,n)||a===0&&No(e,t,n))}function No(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Fo(i){return i>0?1:i<0?-1:0}function Mm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Zf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Hr(i,t){return Te(i.prev,i,i.next)<0?Te(i,t,i.next)>=0&&Te(i,i.prev,t)>=0:Te(i,t,i.prev)<0||Te(i,i.next,t)<0}function Sm(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function $f(i,t){const e=nl(i.i,i.x,i.y),n=nl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Eu(i,t,e,n){const s=nl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Gr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function nl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function bm(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class Em{static triangulate(t,e,n=2){return am(t,e,n)}}class mi{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return mi.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];wu(t),Tu(n,t);let o=t.length;e.forEach(wu);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Tu(n,e[c]);const a=Em.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function wu(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Tu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class to extends ie{constructor(t=new sr([new dt(.5,.5),new dt(-.5,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new Ot(s,3)),this.setAttribute("uv",new Ot(r,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1;let p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,h=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:h-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const d=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:wm;let _,v=!1,b,T,C,w;d&&(_=d.getSpacedPoints(u),v=!0,p=!1,b=d.computeFrenetFrames(u,!1),T=new D,C=new D,w=new D),p||(m=0,h=0,g=0,x=0);const y=a.extractPoints(l);let S=y.shape;const A=y.holes;if(!mi.isClockWise(S)){S=S.reverse();for(let Y=0,G=A.length;Y<G;Y++){const K=A[Y];mi.isClockWise(K)&&(A[Y]=K.reverse())}}function F(Y){const K=10000000000000001e-36;let j=Y[0];for(let at=1;at<=Y.length;at++){const et=at%Y.length,V=Y[et],xt=V.x-j.x,Et=V.y-j.y,P=xt*xt+Et*Et,E=Math.max(Math.abs(V.x),Math.abs(V.y),Math.abs(j.x),Math.abs(j.y)),B=K*E*E;if(P<=B){Y.splice(et,1),at--;continue}j=V}}F(S),A.forEach(F);const U=A.length,N=S;for(let Y=0;Y<U;Y++){const G=A[Y];S=S.concat(G)}function O(Y,G,K){return G||console.error("THREE.ExtrudeGeometry: vec does not exist"),Y.clone().addScaledVector(G,K)}const X=S.length;function k(Y,G,K){let j,at,et;const V=Y.x-G.x,xt=Y.y-G.y,Et=K.x-Y.x,P=K.y-Y.y,E=V*V+xt*xt,B=V*P-xt*Et;if(Math.abs(B)>Number.EPSILON){const q=Math.sqrt(E),nt=Math.sqrt(Et*Et+P*P),Q=G.x-xt/q,Tt=G.y+V/q,ut=K.x-P/nt,Pt=K.y+Et/nt,St=((ut-Q)*P-(Pt-Tt)*Et)/(V*P-xt*Et);j=Q+V*St-Y.x,at=Tt+xt*St-Y.y;const lt=j*j+at*at;if(lt<=2)return new dt(j,at);et=Math.sqrt(lt/2)}else{let q=!1;V>Number.EPSILON?Et>Number.EPSILON&&(q=!0):V<-Number.EPSILON?Et<-Number.EPSILON&&(q=!0):Math.sign(xt)===Math.sign(P)&&(q=!0),q?(j=-xt,at=V,et=Math.sqrt(E)):(j=V,at=xt,et=Math.sqrt(E/2))}return new dt(j/et,at/et)}const rt=[];for(let Y=0,G=N.length,K=G-1,j=Y+1;Y<G;Y++,K++,j++)K===G&&(K=0),j===G&&(j=0),rt[Y]=k(N[Y],N[K],N[j]);const ct=[];let gt,_t=rt.concat();for(let Y=0,G=U;Y<G;Y++){const K=A[Y];gt=[];for(let j=0,at=K.length,et=at-1,V=j+1;j<at;j++,et++,V++)et===at&&(et=0),V===at&&(V=0),gt[j]=k(K[j],K[et],K[V]);ct.push(gt),_t=_t.concat(gt)}let Bt;if(m===0)Bt=mi.triangulateShape(N,A);else{const Y=[],G=[];for(let K=0;K<m;K++){const j=K/m,at=h*Math.cos(j*Math.PI/2),et=g*Math.sin(j*Math.PI/2)+x;for(let V=0,xt=N.length;V<xt;V++){const Et=O(N[V],rt[V],et);st(Et.x,Et.y,-at),j===0&&Y.push(Et)}for(let V=0,xt=U;V<xt;V++){const Et=A[V];gt=ct[V];const P=[];for(let E=0,B=Et.length;E<B;E++){const q=O(Et[E],gt[E],et);st(q.x,q.y,-at),j===0&&P.push(q)}j===0&&G.push(P)}}Bt=mi.triangulateShape(Y,G)}const Wt=Bt.length,jt=g+x;for(let Y=0;Y<X;Y++){const G=p?O(S[Y],_t[Y],jt):S[Y];v?(C.copy(b.normals[0]).multiplyScalar(G.x),T.copy(b.binormals[0]).multiplyScalar(G.y),w.copy(_[0]).add(C).add(T),st(w.x,w.y,w.z)):st(G.x,G.y,0)}for(let Y=1;Y<=u;Y++)for(let G=0;G<X;G++){const K=p?O(S[G],_t[G],jt):S[G];v?(C.copy(b.normals[Y]).multiplyScalar(K.x),T.copy(b.binormals[Y]).multiplyScalar(K.y),w.copy(_[Y]).add(C).add(T),st(w.x,w.y,w.z)):st(K.x,K.y,f/u*Y)}for(let Y=m-1;Y>=0;Y--){const G=Y/m,K=h*Math.cos(G*Math.PI/2),j=g*Math.sin(G*Math.PI/2)+x;for(let at=0,et=N.length;at<et;at++){const V=O(N[at],rt[at],j);st(V.x,V.y,f+K)}for(let at=0,et=A.length;at<et;at++){const V=A[at];gt=ct[at];for(let xt=0,Et=V.length;xt<Et;xt++){const P=O(V[xt],gt[xt],j);v?st(P.x,P.y+_[u-1].y,_[u-1].x+K):st(P.x,P.y,f+K)}}}tt(),it();function tt(){const Y=s.length/3;if(p){let G=0,K=X*G;for(let j=0;j<Wt;j++){const at=Bt[j];pt(at[2]+K,at[1]+K,at[0]+K)}G=u+m*2,K=X*G;for(let j=0;j<Wt;j++){const at=Bt[j];pt(at[0]+K,at[1]+K,at[2]+K)}}else{for(let G=0;G<Wt;G++){const K=Bt[G];pt(K[2],K[1],K[0])}for(let G=0;G<Wt;G++){const K=Bt[G];pt(K[0]+X*u,K[1]+X*u,K[2]+X*u)}}n.addGroup(Y,s.length/3-Y,0)}function it(){const Y=s.length/3;let G=0;$(N,G),G+=N.length;for(let K=0,j=A.length;K<j;K++){const at=A[K];$(at,G),G+=at.length}n.addGroup(Y,s.length/3-Y,1)}function $(Y,G){let K=Y.length;for(;--K>=0;){const j=K;let at=K-1;at<0&&(at=Y.length-1);for(let et=0,V=u+m*2;et<V;et++){const xt=X*et,Et=X*(et+1),P=G+j+xt,E=G+at+xt,B=G+at+Et,q=G+j+Et;Xt(P,E,B,q)}}}function st(Y,G,K){c.push(Y),c.push(G),c.push(K)}function pt(Y,G,K){kt(Y),kt(G),kt(K);const j=s.length/3,at=M.generateTopUV(n,s,j-3,j-2,j-1);I(at[0]),I(at[1]),I(at[2])}function Xt(Y,G,K,j){kt(Y),kt(G),kt(j),kt(G),kt(K),kt(j);const at=s.length/3,et=M.generateSideWallUV(n,s,at-6,at-3,at-2,at-1);I(et[0]),I(et[1]),I(et[3]),I(et[1]),I(et[2]),I(et[3])}function kt(Y){s.push(c[Y*3+0]),s.push(c[Y*3+1]),s.push(c[Y*3+2])}function I(Y){r.push(Y.x),r.push(Y.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Tm(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ra[s.type]().fromJSON(s)),new to(n,t.options)}}const wm={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],u=t[s*3+1];return[new dt(r,o),new dt(a,c),new dt(l,u)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],u=t[n*3+1],f=t[n*3+2],p=t[s*3],h=t[s*3+1],g=t[s*3+2],x=t[r*3],m=t[r*3+1],d=t[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new dt(o,1-c),new dt(l,1-f),new dt(p,1-g),new dt(x,1-d)]:[new dt(a,1-c),new dt(u,1-f),new dt(h,1-g),new dt(m,1-d)]}};function Tm(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class eo extends ma{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new eo(t.radius,t.detail)}}class Tl extends ie{constructor(t=[new dt(0,-.5),new dt(.5,0),new dt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Kt(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],u=1/e,f=new D,p=new dt,h=new D,g=new D,x=new D;let m=0,d=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,d=t[M+1].y-t[M].y,h.x=d*1,h.y=-m,h.z=d*0,x.copy(h),h.normalize(),c.push(h.x,h.y,h.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:m=t[M+1].x-t[M].x,d=t[M+1].y-t[M].y,h.x=d*1,h.y=-m,h.z=d*0,g.copy(h),h.x+=x.x,h.y+=x.y,h.z+=x.z,h.normalize(),c.push(h.x,h.y,h.z),x.copy(g)}for(let M=0;M<=e;M++){const _=n+M*u*s,v=Math.sin(_),b=Math.cos(_);for(let T=0;T<=t.length-1;T++){f.x=t[T].x*v,f.y=t[T].y,f.z=t[T].x*b,o.push(f.x,f.y,f.z),p.x=M/e,p.y=T/(t.length-1),a.push(p.x,p.y);const C=c[3*T+0]*v,w=c[3*T+1],y=c[3*T+0]*b;l.push(C,w,y)}}for(let M=0;M<e;M++)for(let _=0;_<t.length-1;_++){const v=_+M*t.length,b=v,T=v+t.length,C=v+t.length+1,w=v+1;r.push(b,T,w),r.push(C,w,T)}this.setIndex(r),this.setAttribute("position",new Ot(o,3)),this.setAttribute("uv",new Ot(a,2)),this.setAttribute("normal",new Ot(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Tl(t.points,t.segments,t.phiStart,t.phiLength)}}class Bi extends ie{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,f=t/a,p=e/c,h=[],g=[],x=[],m=[];for(let d=0;d<u;d++){const M=d*p-o;for(let _=0;_<l;_++){const v=_*f-r;g.push(v,-M,0),x.push(0,0,1),m.push(_/a),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let M=0;M<a;M++){const _=M+l*d,v=M+l*(d+1),b=M+1+l*(d+1),T=M+1+l*d;h.push(_,v,T),h.push(v,b,T)}this.setIndex(h),this.setAttribute("position",new Ot(g,3)),this.setAttribute("normal",new Ot(x,3)),this.setAttribute("uv",new Ot(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bi(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ks extends ie{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],u=[];let f=t;const p=(e-t)/s,h=new D,g=new dt;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){const d=r+m/n*o;h.x=f*Math.cos(d),h.y=f*Math.sin(d),c.push(h.x,h.y,h.z),l.push(0,0,1),g.x=(h.x/e+1)/2,g.y=(h.y/e+1)/2,u.push(g.x,g.y)}f+=p}for(let x=0;x<s;x++){const m=x*(n+1);for(let d=0;d<n;d++){const M=d+m,_=M,v=M+n+1,b=M+n+2,T=M+1;a.push(_,v,T),a.push(v,b,T)}}this.setIndex(a),this.setAttribute("position",new Ot(c,3)),this.setAttribute("normal",new Ot(l,3)),this.setAttribute("uv",new Ot(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ks(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Wr extends ie{constructor(t=new sr([new dt(0,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],r=[],o=[];let a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let u=0;u<t.length;u++)l(t[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Ot(s,3)),this.setAttribute("normal",new Ot(r,3)),this.setAttribute("uv",new Ot(o,2));function l(u){const f=s.length/3,p=u.extractPoints(e);let h=p.shape;const g=p.holes;mi.isClockWise(h)===!1&&(h=h.reverse());for(let m=0,d=g.length;m<d;m++){const M=g[m];mi.isClockWise(M)===!0&&(g[m]=M.reverse())}const x=mi.triangulateShape(h,g);for(let m=0,d=g.length;m<d;m++){const M=g[m];h=h.concat(M)}for(let m=0,d=h.length;m<d;m++){const M=h[m];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let m=0,d=x.length;m<d;m++){const M=x[m],_=M[0]+f,v=M[1]+f,b=M[2]+f;n.push(_,v,b),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Am(e,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];n.push(o)}return new Wr(n,t.curveSegments)}}function Am(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class Fi extends ie{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const u=[],f=new D,p=new D,h=[],g=[],x=[],m=[];for(let d=0;d<=n;d++){const M=[],_=d/n;let v=0;d===0&&o===0?v=.5/e:d===n&&c===Math.PI&&(v=-.5/e);for(let b=0;b<=e;b++){const T=b/e;f.x=-t*Math.cos(s+T*r)*Math.sin(o+_*a),f.y=t*Math.cos(o+_*a),f.z=t*Math.sin(s+T*r)*Math.sin(o+_*a),g.push(f.x,f.y,f.z),p.copy(f).normalize(),x.push(p.x,p.y,p.z),m.push(T+v,1-_),M.push(l++)}u.push(M)}for(let d=0;d<n;d++)for(let M=0;M<e;M++){const _=u[d][M+1],v=u[d][M],b=u[d+1][M],T=u[d+1][M+1];(d!==0||o>0)&&h.push(_,v,T),(d!==n-1||c<Math.PI)&&h.push(v,b,T)}this.setIndex(h),this.setAttribute("position",new Ot(g,3)),this.setAttribute("normal",new Ot(x,3)),this.setAttribute("uv",new Ot(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Bn extends ie{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],l=[],u=new D,f=new D,p=new D;for(let h=0;h<=n;h++)for(let g=0;g<=s;g++){const x=g/s*r,m=h/n*Math.PI*2;f.x=(t+e*Math.cos(m))*Math.cos(x),f.y=(t+e*Math.cos(m))*Math.sin(x),f.z=e*Math.sin(m),a.push(f.x,f.y,f.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),p.subVectors(f,u).normalize(),c.push(p.x,p.y,p.z),l.push(g/s),l.push(h/n)}for(let h=1;h<=n;h++)for(let g=1;g<=s;g++){const x=(s+1)*h+g-1,m=(s+1)*(h-1)+g-1,d=(s+1)*(h-1)+g,M=(s+1)*h+g;o.push(x,m,M),o.push(m,d,M)}this.setIndex(o),this.setAttribute("position",new Ot(a,3)),this.setAttribute("normal",new Ot(c,3)),this.setAttribute("uv",new Ot(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Al extends ie{constructor(t=new Xf(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new D,c=new D,l=new dt;let u=new D;const f=[],p=[],h=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Ot(f,3)),this.setAttribute("normal",new Ot(p,3)),this.setAttribute("uv",new Ot(h,2));function x(){for(let _=0;_<e;_++)m(_);m(r===!1?e:0),M(),d()}function m(_){u=t.getPointAt(_/e,u);const v=o.normals[_],b=o.binormals[_];for(let T=0;T<=s;T++){const C=T/s*Math.PI*2,w=Math.sin(C),y=-Math.cos(C);c.x=y*v.x+w*b.x,c.y=y*v.y+w*b.y,c.z=y*v.z+w*b.z,c.normalize(),p.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,f.push(a.x,a.y,a.z)}}function d(){for(let _=1;_<=e;_++)for(let v=1;v<=s;v++){const b=(s+1)*(_-1)+(v-1),T=(s+1)*_+(v-1),C=(s+1)*_+v,w=(s+1)*(_-1)+v;g.push(b,T,w),g.push(T,C,w)}}function M(){for(let _=0;_<=e;_++)for(let v=0;v<=s;v++)l.x=_/e,l.y=v/s,h.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Al(new ra[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Rm extends ei{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kr,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class no extends ei{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ft(16777215),this.specular=new Ft(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kr,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=ua,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Jf extends ei{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kr,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=ua,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Kf extends ei{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Wd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Cm extends ei{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Pm extends ei{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Ft(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kr,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Qf extends Oe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class th extends Qf{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ja=new ee,Au=new D,Ru=new D;class Lm{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.mapType=ti,this.map=null,this.mapPass=null,this.matrix=new ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sl,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new he(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Au.setFromMatrixPosition(t.matrixWorld),e.position.copy(Au),Ru.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ru),e.updateMatrixWorld(),Ja.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ja,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ja)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class eh extends Nf{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Dm extends Lm{constructor(){super(new eh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class nh extends Qf{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.target=new Oe,this.shadow=new Dm}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Im extends sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function Cu(i,t,e,n){const s=Um(n);switch(e){case Sf:return i*t;case Jr:return i*t/s.components*s.byteLength;case gl:return i*t/s.components*s.byteLength;case Ef:return i*t*2/s.components*s.byteLength;case vl:return i*t*2/s.components*s.byteLength;case bf:return i*t*3/s.components*s.byteLength;case zn:return i*t*4/s.components*s.byteLength;case xl:return i*t*4/s.components*s.byteLength;case Xo:case qo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Yo:case jo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Tc:case Rc:return Math.max(i,16)*Math.max(t,8)/4;case wc:case Ac:return Math.max(i,8)*Math.max(t,8)/2;case Cc:case Pc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Lc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Dc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ic:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Uc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Nc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Fc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Oc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case zc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Bc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case kc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Vc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Hc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Gc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Wc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Xc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case qc:case Yc:case jc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Zc:case $c:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Jc:case Kc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Um(i){switch(i){case ti:case xf:return{byteLength:1,components:1};case Ur:case _f:case $r:return{byteLength:2,components:1};case pl:case ml:return{byteLength:2,components:4};case rs:case dl:case jn:return{byteLength:4,components:1};case yf:case Mf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:hl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=hl);function ih(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Nm(i){const t=new WeakMap;function e(a,c){const l=a.array,u=a.usage,f=l.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,l,u),a.onUploadCallback();let h;if(l instanceof Float32Array)h=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)h=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)h=i.SHORT;else if(l instanceof Uint32Array)h=i.UNSIGNED_INT;else if(l instanceof Int32Array)h=i.INT;else if(l instanceof Int8Array)h=i.BYTE;else if(l instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:h,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){const u=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,u);else{f.sort((h,g)=>h.start-g.start);let p=0;for(let h=1;h<f.length;h++){const g=f[p],x=f[h];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++p,f[p]=x)}f.length=p+1;for(let h=0,g=f.length;h<g;h++){const x=f[h];i.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Fm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Om=`#ifdef USE_ALPHAHASH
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
#endif`,zm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,km=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hm=`#ifdef USE_AOMAP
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
#endif`,Gm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wm=`#ifdef USE_BATCHING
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
#endif`,Xm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ym=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zm=`#ifdef USE_IRIDESCENCE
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
#endif`,$m=`#ifdef USE_BUMPMAP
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
#endif`,Jm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,t0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,e0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,n0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,i0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,s0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,r0=`#define PI 3.141592653589793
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
} // validated`,o0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,a0=`vec3 transformedNormal = objectNormal;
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
#endif`,c0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,l0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,u0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,f0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,h0="gl_FragColor = linearToOutputTexel( gl_FragColor );",d0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,p0=`#ifdef USE_ENVMAP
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
#endif`,m0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,g0=`#ifdef USE_ENVMAP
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
#endif`,v0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,x0=`#ifdef USE_ENVMAP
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
#endif`,_0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,y0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,M0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,S0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,b0=`#ifdef USE_GRADIENTMAP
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
}`,E0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,w0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,T0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,A0=`uniform bool receiveShadow;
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
#endif`,R0=`#ifdef USE_ENVMAP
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
#endif`,C0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,P0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,L0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,D0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,I0=`PhysicalMaterial material;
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
#endif`,U0=`struct PhysicalMaterial {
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
}`,N0=`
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
#endif`,F0=`#if defined( RE_IndirectDiffuse )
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
#endif`,O0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,z0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,B0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,k0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,V0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,H0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,G0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,W0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,X0=`#if defined( USE_POINTS_UV )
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
#endif`,q0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Y0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,j0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Z0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,J0=`#ifdef USE_MORPHTARGETS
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
#endif`,K0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Q0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,t1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,e1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,n1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,s1=`#ifdef USE_NORMALMAP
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
#endif`,r1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,o1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,a1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,c1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,l1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,u1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,f1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,h1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,d1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,p1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,m1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,g1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,v1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,x1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,y1=`float getShadowMask() {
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
}`,M1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,S1=`#ifdef USE_SKINNING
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
#endif`,b1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,E1=`#ifdef USE_SKINNING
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
#endif`,w1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,T1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,A1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,R1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,C1=`#ifdef USE_TRANSMISSION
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
#endif`,P1=`#ifdef USE_TRANSMISSION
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
#endif`,L1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const N1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,F1=`uniform sampler2D t2D;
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
}`,O1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,z1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,B1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,k1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V1=`#include <common>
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
}`,H1=`#if DEPTH_PACKING == 3200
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
}`,G1=`#define DISTANCE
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
}`,W1=`#define DISTANCE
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
}`,X1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,q1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y1=`uniform float scale;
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
}`,j1=`uniform vec3 diffuse;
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
}`,Z1=`#include <common>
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
}`,$1=`uniform vec3 diffuse;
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
}`,J1=`#define LAMBERT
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
}`,K1=`#define LAMBERT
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
}`,Q1=`#define MATCAP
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
}`,tg=`#define MATCAP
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
}`,eg=`#define NORMAL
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
}`,ng=`#define NORMAL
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
}`,ig=`#define PHONG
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
}`,sg=`#define PHONG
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
}`,rg=`#define STANDARD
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
}`,og=`#define STANDARD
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
}`,ag=`#define TOON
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
}`,cg=`#define TOON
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
}`,lg=`uniform float size;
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
}`,ug=`uniform vec3 diffuse;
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
}`,fg=`#include <common>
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
}`,hg=`uniform vec3 color;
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
}`,dg=`uniform float rotation;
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
}`,pg=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:Fm,alphahash_pars_fragment:Om,alphamap_fragment:zm,alphamap_pars_fragment:Bm,alphatest_fragment:km,alphatest_pars_fragment:Vm,aomap_fragment:Hm,aomap_pars_fragment:Gm,batching_pars_vertex:Wm,batching_vertex:Xm,begin_vertex:qm,beginnormal_vertex:Ym,bsdfs:jm,iridescence_fragment:Zm,bumpmap_pars_fragment:$m,clipping_planes_fragment:Jm,clipping_planes_pars_fragment:Km,clipping_planes_pars_vertex:Qm,clipping_planes_vertex:t0,color_fragment:e0,color_pars_fragment:n0,color_pars_vertex:i0,color_vertex:s0,common:r0,cube_uv_reflection_fragment:o0,defaultnormal_vertex:a0,displacementmap_pars_vertex:c0,displacementmap_vertex:l0,emissivemap_fragment:u0,emissivemap_pars_fragment:f0,colorspace_fragment:h0,colorspace_pars_fragment:d0,envmap_fragment:p0,envmap_common_pars_fragment:m0,envmap_pars_fragment:g0,envmap_pars_vertex:v0,envmap_physical_pars_fragment:R0,envmap_vertex:x0,fog_vertex:_0,fog_pars_vertex:y0,fog_fragment:M0,fog_pars_fragment:S0,gradientmap_pars_fragment:b0,lightmap_pars_fragment:E0,lights_lambert_fragment:w0,lights_lambert_pars_fragment:T0,lights_pars_begin:A0,lights_toon_fragment:C0,lights_toon_pars_fragment:P0,lights_phong_fragment:L0,lights_phong_pars_fragment:D0,lights_physical_fragment:I0,lights_physical_pars_fragment:U0,lights_fragment_begin:N0,lights_fragment_maps:F0,lights_fragment_end:O0,logdepthbuf_fragment:z0,logdepthbuf_pars_fragment:B0,logdepthbuf_pars_vertex:k0,logdepthbuf_vertex:V0,map_fragment:H0,map_pars_fragment:G0,map_particle_fragment:W0,map_particle_pars_fragment:X0,metalnessmap_fragment:q0,metalnessmap_pars_fragment:Y0,morphinstance_vertex:j0,morphcolor_vertex:Z0,morphnormal_vertex:$0,morphtarget_pars_vertex:J0,morphtarget_vertex:K0,normal_fragment_begin:Q0,normal_fragment_maps:t1,normal_pars_fragment:e1,normal_pars_vertex:n1,normal_vertex:i1,normalmap_pars_fragment:s1,clearcoat_normal_fragment_begin:r1,clearcoat_normal_fragment_maps:o1,clearcoat_pars_fragment:a1,iridescence_pars_fragment:c1,opaque_fragment:l1,packing:u1,premultiplied_alpha_fragment:f1,project_vertex:h1,dithering_fragment:d1,dithering_pars_fragment:p1,roughnessmap_fragment:m1,roughnessmap_pars_fragment:g1,shadowmap_pars_fragment:v1,shadowmap_pars_vertex:x1,shadowmap_vertex:_1,shadowmask_pars_fragment:y1,skinbase_vertex:M1,skinning_pars_vertex:S1,skinning_vertex:b1,skinnormal_vertex:E1,specularmap_fragment:w1,specularmap_pars_fragment:T1,tonemapping_fragment:A1,tonemapping_pars_fragment:R1,transmission_fragment:C1,transmission_pars_fragment:P1,uv_pars_fragment:L1,uv_pars_vertex:D1,uv_vertex:I1,worldpos_vertex:U1,background_vert:N1,background_frag:F1,backgroundCube_vert:O1,backgroundCube_frag:z1,cube_vert:B1,cube_frag:k1,depth_vert:V1,depth_frag:H1,distanceRGBA_vert:G1,distanceRGBA_frag:W1,equirect_vert:X1,equirect_frag:q1,linedashed_vert:Y1,linedashed_frag:j1,meshbasic_vert:Z1,meshbasic_frag:$1,meshlambert_vert:J1,meshlambert_frag:K1,meshmatcap_vert:Q1,meshmatcap_frag:tg,meshnormal_vert:eg,meshnormal_frag:ng,meshphong_vert:ig,meshphong_frag:sg,meshphysical_vert:rg,meshphysical_frag:og,meshtoon_vert:ag,meshtoon_frag:cg,points_vert:lg,points_frag:ug,shadow_vert:fg,shadow_frag:hg,sprite_vert:dg,sprite_frag:pg},bt={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},Yn={basic:{uniforms:en([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:en([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:en([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:en([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:en([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:en([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:en([bt.points,bt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:en([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:en([bt.common,bt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:en([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:en([bt.sprite,bt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:en([bt.common,bt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:en([bt.lights,bt.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};Yn.physical={uniforms:en([Yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};const Oo={r:0,b:0,g:0},qi=new cn,mg=new ee;function gg(i,t,e,n,s,r,o){const a=new Ft(0);let c=r===!0?0:1,l,u,f=null,p=0,h=null;function g(_){let v=_.isScene===!0?_.background:null;return v&&v.isTexture&&(v=(_.backgroundBlurriness>0?e:t).get(v)),v}function x(_){let v=!1;const b=g(_);b===null?d(a,c):b&&b.isColor&&(d(b,1),v=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(_,v){const b=g(v);b&&(b.isCubeTexture||b.mapping===fa)?(u===void 0&&(u=new de(new wn(1,1,1),new Ne({name:"BackgroundCubeMaterial",uniforms:$s(Yn.backgroundCube.uniforms),vertexShader:Yn.backgroundCube.vertexShader,fragmentShader:Yn.backgroundCube.fragmentShader,side:Je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,C,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),qi.copy(v.backgroundRotation),qi.x*=-1,qi.y*=-1,qi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(qi.y*=-1,qi.z*=-1),u.material.uniforms.envMap.value=b,u.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(mg.makeRotationFromEuler(qi)),u.material.toneMapped=re.getTransfer(b.colorSpace)!==le,(f!==b||p!==b.version||h!==i.toneMapping)&&(u.material.needsUpdate=!0,f=b,p=b.version,h=i.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new de(new Bi(2,2),new Ne({name:"BackgroundMaterial",uniforms:$s(Yn.background.uniforms),vertexShader:Yn.background.vertexShader,fragmentShader:Yn.background.fragmentShader,side:Ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=re.getTransfer(b.colorSpace)!==le,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(f!==b||p!==b.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,f=b,p=b.version,h=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function d(_,v){_.getRGB(Oo,Uf(i)),n.buffers.color.setClear(Oo.r,Oo.g,Oo.b,v,o)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,v=1){a.set(_),c=v,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,d(a,c)},render:x,addToRenderList:m,dispose:M}}function vg(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null);let r=s,o=!1;function a(S,A,L,F,U){let N=!1;const O=f(F,L,A);r!==O&&(r=O,l(r.object)),N=h(S,F,L,U),N&&g(S,F,L,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,v(S,A,L,F),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function c(){return i.createVertexArray()}function l(S){return i.bindVertexArray(S)}function u(S){return i.deleteVertexArray(S)}function f(S,A,L){const F=L.wireframe===!0;let U=n[S.id];U===void 0&&(U={},n[S.id]=U);let N=U[A.id];N===void 0&&(N={},U[A.id]=N);let O=N[F];return O===void 0&&(O=p(c()),N[F]=O),O}function p(S){const A=[],L=[],F=[];for(let U=0;U<e;U++)A[U]=0,L[U]=0,F[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:L,attributeDivisors:F,object:S,attributes:{},index:null}}function h(S,A,L,F){const U=r.attributes,N=A.attributes;let O=0;const X=L.getAttributes();for(const k in X)if(X[k].location>=0){const ct=U[k];let gt=N[k];if(gt===void 0&&(k==="instanceMatrix"&&S.instanceMatrix&&(gt=S.instanceMatrix),k==="instanceColor"&&S.instanceColor&&(gt=S.instanceColor)),ct===void 0||ct.attribute!==gt||gt&&ct.data!==gt.data)return!0;O++}return r.attributesNum!==O||r.index!==F}function g(S,A,L,F){const U={},N=A.attributes;let O=0;const X=L.getAttributes();for(const k in X)if(X[k].location>=0){let ct=N[k];ct===void 0&&(k==="instanceMatrix"&&S.instanceMatrix&&(ct=S.instanceMatrix),k==="instanceColor"&&S.instanceColor&&(ct=S.instanceColor));const gt={};gt.attribute=ct,ct&&ct.data&&(gt.data=ct.data),U[k]=gt,O++}r.attributes=U,r.attributesNum=O,r.index=F}function x(){const S=r.newAttributes;for(let A=0,L=S.length;A<L;A++)S[A]=0}function m(S){d(S,0)}function d(S,A){const L=r.newAttributes,F=r.enabledAttributes,U=r.attributeDivisors;L[S]=1,F[S]===0&&(i.enableVertexAttribArray(S),F[S]=1),U[S]!==A&&(i.vertexAttribDivisor(S,A),U[S]=A)}function M(){const S=r.newAttributes,A=r.enabledAttributes;for(let L=0,F=A.length;L<F;L++)A[L]!==S[L]&&(i.disableVertexAttribArray(L),A[L]=0)}function _(S,A,L,F,U,N,O){O===!0?i.vertexAttribIPointer(S,A,L,U,N):i.vertexAttribPointer(S,A,L,F,U,N)}function v(S,A,L,F){x();const U=F.attributes,N=L.getAttributes(),O=A.defaultAttributeValues;for(const X in N){const k=N[X];if(k.location>=0){let rt=U[X];if(rt===void 0&&(X==="instanceMatrix"&&S.instanceMatrix&&(rt=S.instanceMatrix),X==="instanceColor"&&S.instanceColor&&(rt=S.instanceColor)),rt!==void 0){const ct=rt.normalized,gt=rt.itemSize,_t=t.get(rt);if(_t===void 0)continue;const Bt=_t.buffer,Wt=_t.type,jt=_t.bytesPerElement,tt=Wt===i.INT||Wt===i.UNSIGNED_INT||rt.gpuType===dl;if(rt.isInterleavedBufferAttribute){const it=rt.data,$=it.stride,st=rt.offset;if(it.isInstancedInterleavedBuffer){for(let pt=0;pt<k.locationSize;pt++)d(k.location+pt,it.meshPerAttribute);S.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let pt=0;pt<k.locationSize;pt++)m(k.location+pt);i.bindBuffer(i.ARRAY_BUFFER,Bt);for(let pt=0;pt<k.locationSize;pt++)_(k.location+pt,gt/k.locationSize,Wt,ct,$*jt,(st+gt/k.locationSize*pt)*jt,tt)}else{if(rt.isInstancedBufferAttribute){for(let it=0;it<k.locationSize;it++)d(k.location+it,rt.meshPerAttribute);S.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let it=0;it<k.locationSize;it++)m(k.location+it);i.bindBuffer(i.ARRAY_BUFFER,Bt);for(let it=0;it<k.locationSize;it++)_(k.location+it,gt/k.locationSize,Wt,ct,gt*jt,gt/k.locationSize*it*jt,tt)}}else if(O!==void 0){const ct=O[X];if(ct!==void 0)switch(ct.length){case 2:i.vertexAttrib2fv(k.location,ct);break;case 3:i.vertexAttrib3fv(k.location,ct);break;case 4:i.vertexAttrib4fv(k.location,ct);break;default:i.vertexAttrib1fv(k.location,ct)}}}}M()}function b(){w();for(const S in n){const A=n[S];for(const L in A){const F=A[L];for(const U in F)u(F[U].object),delete F[U];delete A[L]}delete n[S]}}function T(S){if(n[S.id]===void 0)return;const A=n[S.id];for(const L in A){const F=A[L];for(const U in F)u(F[U].object),delete F[U];delete A[L]}delete n[S.id]}function C(S){for(const A in n){const L=n[A];if(L[S.id]===void 0)continue;const F=L[S.id];for(const U in F)u(F[U].object),delete F[U];delete L[S.id]}}function w(){y(),o=!0,r!==s&&(r=s,l(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:w,resetDefaultState:y,dispose:b,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function xg(i,t,e){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function o(l,u,f){f!==0&&(i.drawArraysInstanced(n,l,u,f),e.update(u,n,f))}function a(l,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,f);let h=0;for(let g=0;g<f;g++)h+=u[g];e.update(h,n,1)}function c(l,u,f,p){if(f===0)return;const h=t.get("WEBGL_multi_draw");if(h===null)for(let g=0;g<l.length;g++)o(l[g],u[g],p[g]);else{h.multiDrawArraysInstancedWEBGL(n,l,0,u,0,p,0,f);let g=0;for(let x=0;x<f;x++)g+=u[x]*p[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function _g(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==zn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const w=C===$r&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==ti&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==jn&&!w)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const f=e.logarithmicDepthBuffer===!0,p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:h,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:M,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:b,maxSamples:T}}function yg(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new ji,a=new $t,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){const h=f.length!==0||p||n!==0||s;return s=p,n=f.length,h},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){e=u(f,p,0)},this.setState=function(f,p,h){const g=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,d=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{const M=r?0:n,_=M*4;let v=d.clippingState||null;c.value=v,v=u(g,p,_,h);for(let b=0;b!==_;++b)v[b]=e[b];d.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,p,h,g){const x=f!==null?f.length:0;let m=null;if(x!==0){if(m=c.value,g!==!0||m===null){const d=h+x*4,M=p.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<d)&&(m=new Float32Array(d));for(let _=0,v=h;_!==x;++_,v+=4)o.copy(f[_]).applyMatrix4(M,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function Mg(i){let t=new WeakMap;function e(o,a){return a===Sc?o.mapping=qs:a===bc&&(o.mapping=Ys),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Sc||a===bc)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new kp(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Fs=4,Pu=[.125,.215,.35,.446,.526,.582],Ki=20,Ka=new eh,Lu=new Ft;let Qa=null,tc=0,ec=0,nc=!1;const Zi=(1+Math.sqrt(5))/2,Rs=1/Zi,Du=[new D(-Zi,Rs,0),new D(Zi,Rs,0),new D(-Rs,0,Zi),new D(Rs,0,Zi),new D(0,Zi,-Rs),new D(0,Zi,Rs),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Sg=new D;class Iu{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=Sg}=r;Qa=this._renderer.getRenderTarget(),tc=this._renderer.getActiveCubeFace(),ec=this._renderer.getActiveMipmapLevel(),nc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Qa,tc,ec),this._renderer.xr.enabled=nc,t.scissorTest=!1,zo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===qs||t.mapping===Ys?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Qa=this._renderer.getRenderTarget(),tc=this._renderer.getActiveCubeFace(),ec=this._renderer.getActiveMipmapLevel(),nc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:on,minFilter:on,generateMipmaps:!1,type:$r,format:zn,colorSpace:Zs,depthBuffer:!1},s=Uu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Uu(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=bg(r)),this._blurMaterial=Eg(r,t,e)}return s}_compileMaterial(t){const e=new de(this._lodPlanes[0],t);this._renderer.compile(e,Ka)}_sceneToCubeUV(t,e,n,s,r){const c=new sn(90,1,e,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,p=f.autoClear,h=f.toneMapping;f.getClearColor(Lu),f.toneMapping=Ii,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));const x=new da({name:"PMREM.Background",side:Je,depthWrite:!1,depthTest:!1}),m=new de(new wn,x);let d=!1;const M=t.background;M?M.isColor&&(x.color.copy(M),t.background=null,d=!0):(x.color.copy(Lu),d=!0);for(let _=0;_<6;_++){const v=_%3;v===0?(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[_],r.y,r.z)):v===1?(c.up.set(0,0,l[_]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[_],r.z)):(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[_]));const b=this._cubeSize;zo(s,v*b,_>2?b:0,b,b),f.setRenderTarget(s),d&&f.render(m,c),f.render(t,c)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=h,f.autoClear=p,t.background=M}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===qs||t.mapping===Ys;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Nu());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new de(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;zo(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Ka)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Du[(s-r-1)%Du.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new de(this._lodPlanes[s],l),p=l.uniforms,h=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*h):2*Math.PI/(2*Ki-1),x=r/g,m=isFinite(r)?1+Math.floor(u*x):Ki;m>Ki&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ki}`);const d=[];let M=0;for(let C=0;C<Ki;++C){const w=C/x,y=Math.exp(-w*w/2);d.push(y),C===0?M+=y:C<m&&(M+=2*y)}for(let C=0;C<d.length;C++)d[C]=d[C]/M;p.envMap.value=t.texture,p.samples.value=m,p.weights.value=d,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);const{_lodMax:_}=this;p.dTheta.value=g,p.mipInt.value=_-n;const v=this._sizeLods[s],b=3*v*(s>_-Fs?s-_+Fs:0),T=4*(this._cubeSize-v);zo(e,b,T,3*v,2*v),c.setRenderTarget(e),c.render(f,Ka)}}function bg(i){const t=[],e=[],n=[];let s=i;const r=i-Fs+1+Pu.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Fs?c=Pu[o-i+Fs-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),u=-l,f=1+l,p=[u,u,f,u,f,f,u,u,f,f,u,f],h=6,g=6,x=3,m=2,d=1,M=new Float32Array(x*g*h),_=new Float32Array(m*g*h),v=new Float32Array(d*g*h);for(let T=0;T<h;T++){const C=T%3*2/3-1,w=T>2?0:-1,y=[C,w,0,C+2/3,w,0,C+2/3,w+1,0,C,w,0,C+2/3,w+1,0,C,w+1,0];M.set(y,x*g*T),_.set(p,m*g*T);const S=[T,T,T,T,T,T];v.set(S,d*g*T)}const b=new ie;b.setAttribute("position",new be(M,x)),b.setAttribute("uv",new be(_,m)),b.setAttribute("faceIndex",new be(v,d)),t.push(b),s>Fs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Uu(i,t,e){const n=new _i(i,t,e);return n.texture.mapping=fa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function zo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Eg(i,t,e){const n=new Float32Array(Ki),s=new D(0,1,0);return new Ne({name:"SphericalGaussianBlur",defines:{n:Ki,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Rl(),fragmentShader:`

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
		`,blending:Di,depthTest:!1,depthWrite:!1})}function Nu(){return new Ne({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Rl(),fragmentShader:`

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
		`,blending:Di,depthTest:!1,depthWrite:!1})}function Fu(){return new Ne({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Rl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Di,depthTest:!1,depthWrite:!1})}function Rl(){return`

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
	`}function wg(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Sc||c===bc,u=c===qs||c===Ys;if(l||u){let f=t.get(a);const p=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new Iu(i)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{const h=a.image;return l&&h&&h.height>0||u&&h&&s(h)?(e===null&&(e=new Iu(i)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Tg(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Br("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Ag(i,t,e,n){const s={},r=new WeakMap;function o(f){const p=f.target;p.index!==null&&t.remove(p.index);for(const g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id];const h=r.get(p);h&&(t.remove(h),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(f,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,e.memory.geometries++),p}function c(f){const p=f.attributes;for(const h in p)t.update(p[h],i.ARRAY_BUFFER)}function l(f){const p=[],h=f.index,g=f.attributes.position;let x=0;if(h!==null){const M=h.array;x=h.version;for(let _=0,v=M.length;_<v;_+=3){const b=M[_+0],T=M[_+1],C=M[_+2];p.push(b,T,T,C,C,b)}}else if(g!==void 0){const M=g.array;x=g.version;for(let _=0,v=M.length/3-1;_<v;_+=3){const b=_+0,T=_+1,C=_+2;p.push(b,T,T,C,C,b)}}else return;const m=new(Rf(p)?If:Ml)(p,1);m.version=x;const d=r.get(f);d&&t.remove(d),r.set(f,m)}function u(f){const p=r.get(f);if(p){const h=f.index;h!==null&&p.version<h.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:u}}function Rg(i,t,e){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function c(p,h){i.drawElements(n,h,r,p*o),e.update(h,n,1)}function l(p,h,g){g!==0&&(i.drawElementsInstanced(n,h,r,p*o,g),e.update(h,n,g))}function u(p,h,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,p,0,g);let m=0;for(let d=0;d<g;d++)m+=h[d];e.update(m,n,1)}function f(p,h,g,x){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<p.length;d++)l(p[d]/o,h[d],x[d]);else{m.multiDrawElementsInstancedWEBGL(n,h,0,r,p,0,x,0,g);let d=0;for(let M=0;M<g;M++)d+=h[M]*x[M];e.update(d,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function Cg(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Pg(i,t,e){const n=new WeakMap,s=new he;function r(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0;let p=n.get(a);if(p===void 0||p.count!==f){let S=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",S)};var h=S;p!==void 0&&p.texture.dispose();const g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],M=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let v=0;g===!0&&(v=1),x===!0&&(v=2),m===!0&&(v=3);let b=a.attributes.position.count*v,T=1;b>t.maxTextureSize&&(T=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);const C=new Float32Array(b*T*4*f),w=new Cf(C,b,T,f);w.type=jn,w.needsUpdate=!0;const y=v*4;for(let A=0;A<f;A++){const L=d[A],F=M[A],U=_[A],N=b*T*4*A;for(let O=0;O<L.count;O++){const X=O*y;g===!0&&(s.fromBufferAttribute(L,O),C[N+X+0]=s.x,C[N+X+1]=s.y,C[N+X+2]=s.z,C[N+X+3]=0),x===!0&&(s.fromBufferAttribute(F,O),C[N+X+4]=s.x,C[N+X+5]=s.y,C[N+X+6]=s.z,C[N+X+7]=0),m===!0&&(s.fromBufferAttribute(U,O),C[N+X+8]=s.x,C[N+X+9]=s.y,C[N+X+10]=s.z,C[N+X+11]=U.itemSize===4?s.w:1)}}p={count:f,texture:w,size:new dt(b,T)},n.set(a,p),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const x=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function Lg(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,u=c.geometry,f=t.get(c,u);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const p=c.skeleton;s.get(p)!==l&&(p.update(),s.set(p,l))}return f}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}const sh=new an,Ou=new Bf(1,1),rh=new Cf,oh=new Pf,ah=new Ff,zu=[],Bu=[],ku=new Float32Array(16),Vu=new Float32Array(9),Hu=new Float32Array(4);function rr(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=zu[s];if(r===void 0&&(r=new Float32Array(s),zu[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function ze(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Be(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ga(i,t){let e=Bu[t];e===void 0&&(e=new Int32Array(t),Bu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Dg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Ig(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2fv(this.addr,t),Be(e,t)}}function Ug(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ze(e,t))return;i.uniform3fv(this.addr,t),Be(e,t)}}function Ng(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4fv(this.addr,t),Be(e,t)}}function Fg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Be(e,t)}else{if(ze(e,n))return;Hu.set(n),i.uniformMatrix2fv(this.addr,!1,Hu),Be(e,n)}}function Og(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Be(e,t)}else{if(ze(e,n))return;Vu.set(n),i.uniformMatrix3fv(this.addr,!1,Vu),Be(e,n)}}function zg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Be(e,t)}else{if(ze(e,n))return;ku.set(n),i.uniformMatrix4fv(this.addr,!1,ku),Be(e,n)}}function Bg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function kg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2iv(this.addr,t),Be(e,t)}}function Vg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;i.uniform3iv(this.addr,t),Be(e,t)}}function Hg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4iv(this.addr,t),Be(e,t)}}function Gg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Wg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2uiv(this.addr,t),Be(e,t)}}function Xg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;i.uniform3uiv(this.addr,t),Be(e,t)}}function qg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4uiv(this.addr,t),Be(e,t)}}function Yg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ou.compareFunction=Tf,r=Ou):r=sh,e.setTexture2D(t||r,s)}function jg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||oh,s)}function Zg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||ah,s)}function $g(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||rh,s)}function Jg(i){switch(i){case 5126:return Dg;case 35664:return Ig;case 35665:return Ug;case 35666:return Ng;case 35674:return Fg;case 35675:return Og;case 35676:return zg;case 5124:case 35670:return Bg;case 35667:case 35671:return kg;case 35668:case 35672:return Vg;case 35669:case 35673:return Hg;case 5125:return Gg;case 36294:return Wg;case 36295:return Xg;case 36296:return qg;case 35678:case 36198:case 36298:case 36306:case 35682:return Yg;case 35679:case 36299:case 36307:return jg;case 35680:case 36300:case 36308:case 36293:return Zg;case 36289:case 36303:case 36311:case 36292:return $g}}function Kg(i,t){i.uniform1fv(this.addr,t)}function Qg(i,t){const e=rr(t,this.size,2);i.uniform2fv(this.addr,e)}function tv(i,t){const e=rr(t,this.size,3);i.uniform3fv(this.addr,e)}function ev(i,t){const e=rr(t,this.size,4);i.uniform4fv(this.addr,e)}function nv(i,t){const e=rr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function iv(i,t){const e=rr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function sv(i,t){const e=rr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function rv(i,t){i.uniform1iv(this.addr,t)}function ov(i,t){i.uniform2iv(this.addr,t)}function av(i,t){i.uniform3iv(this.addr,t)}function cv(i,t){i.uniform4iv(this.addr,t)}function lv(i,t){i.uniform1uiv(this.addr,t)}function uv(i,t){i.uniform2uiv(this.addr,t)}function fv(i,t){i.uniform3uiv(this.addr,t)}function hv(i,t){i.uniform4uiv(this.addr,t)}function dv(i,t,e){const n=this.cache,s=t.length,r=ga(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||sh,r[o])}function pv(i,t,e){const n=this.cache,s=t.length,r=ga(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||oh,r[o])}function mv(i,t,e){const n=this.cache,s=t.length,r=ga(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||ah,r[o])}function gv(i,t,e){const n=this.cache,s=t.length,r=ga(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||rh,r[o])}function vv(i){switch(i){case 5126:return Kg;case 35664:return Qg;case 35665:return tv;case 35666:return ev;case 35674:return nv;case 35675:return iv;case 35676:return sv;case 5124:case 35670:return rv;case 35667:case 35671:return ov;case 35668:case 35672:return av;case 35669:case 35673:return cv;case 5125:return lv;case 36294:return uv;case 36295:return fv;case 36296:return hv;case 35678:case 36198:case 36298:case 36306:case 35682:return dv;case 35679:case 36299:case 36307:return pv;case 35680:case 36300:case 36308:case 36293:return mv;case 36289:case 36303:case 36311:case 36292:return gv}}class xv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Jg(e.type)}}class _v{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=vv(e.type)}}class yv{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const ic=/(\w+)(\])?(\[|\.)?/g;function Gu(i,t){i.seq.push(t),i.map[t.id]=t}function Mv(i,t,e){const n=i.name,s=n.length;for(ic.lastIndex=0;;){const r=ic.exec(n),o=ic.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Gu(e,l===void 0?new xv(a,i,t):new _v(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new yv(a),Gu(e,f)),e=f}}}class Zo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Mv(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function Wu(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Sv=37297;let bv=0;function Ev(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Xu=new $t;function wv(i){re._getMatrix(Xu,re.workingColorSpace,i);const t=`mat3( ${Xu.elements.map(e=>e.toFixed(4))} )`;switch(re.getTransfer(i)){case ta:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function qu(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Ev(i.getShaderSource(t),a)}else return r}function Tv(i,t){const e=wv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Av(i,t){let e;switch(t){case Nd:e="Linear";break;case Fd:e="Reinhard";break;case Od:e="Cineon";break;case zd:e="ACESFilmic";break;case kd:e="AgX";break;case Vd:e="Neutral";break;case Bd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Bo=new D;function Rv(){re.getLuminanceCoefficients(Bo);const i=Bo.x.toFixed(4),t=Bo.y.toFixed(4),e=Bo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Cv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_r).join(`
`)}function Pv(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Lv(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function _r(i){return i!==""}function Yu(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ju(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Dv=/^[ \t]*#include +<([\w\d./]+)>/gm;function il(i){return i.replace(Dv,Uv)}const Iv=new Map;function Uv(i,t){let e=Jt[t];if(e===void 0){const n=Iv.get(t);if(n!==void 0)e=Jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return il(e)}const Nv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zu(i){return i.replace(Nv,Fv)}function Fv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function $u(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Ov(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===mf?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===gf?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ui&&(t="SHADOWMAP_TYPE_VSM"),t}function zv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case qs:case Ys:t="ENVMAP_TYPE_CUBE";break;case fa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Bv(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ys&&(t="ENVMAP_MODE_REFRACTION"),t}function kv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ua:t="ENVMAP_BLENDING_MULTIPLY";break;case Id:t="ENVMAP_BLENDING_MIX";break;case Ud:t="ENVMAP_BLENDING_ADD";break}return t}function Vv(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Hv(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=Ov(e),l=zv(e),u=Bv(e),f=kv(e),p=Vv(e),h=Cv(e),g=Pv(r),x=s.createProgram();let m,d,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(_r).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(_r).join(`
`),d.length>0&&(d+=`
`)):(m=[$u(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_r).join(`
`),d=[$u(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ii?"#define TONE_MAPPING":"",e.toneMapping!==Ii?Jt.tonemapping_pars_fragment:"",e.toneMapping!==Ii?Av("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,Tv("linearToOutputTexel",e.outputColorSpace),Rv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(_r).join(`
`)),o=il(o),o=Yu(o,e),o=ju(o,e),a=il(a),a=Yu(a,e),a=ju(a,e),o=Zu(o),a=Zu(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===jl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===jl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const _=M+m+o,v=M+d+a,b=Wu(s,s.VERTEX_SHADER,_),T=Wu(s,s.FRAGMENT_SHADER,v);s.attachShader(x,b),s.attachShader(x,T),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function C(A){if(i.debug.checkShaderErrors){const L=s.getProgramInfoLog(x)||"",F=s.getShaderInfoLog(b)||"",U=s.getShaderInfoLog(T)||"",N=L.trim(),O=F.trim(),X=U.trim();let k=!0,rt=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,b,T);else{const ct=qu(s,b,"vertex"),gt=qu(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+N+`
`+ct+`
`+gt)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(O===""||X==="")&&(rt=!1);rt&&(A.diagnostics={runnable:k,programLog:N,vertexShader:{log:O,prefix:m},fragmentShader:{log:X,prefix:d}})}s.deleteShader(b),s.deleteShader(T),w=new Zo(s,x),y=Lv(s,x)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let y;this.getAttributes=function(){return y===void 0&&C(this),y};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(x,Sv)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=bv++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=T,this}let Gv=0;class Wv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Xv(t),e.set(t,n)),n}}class Xv{constructor(t){this.id=Gv++,this.code=t,this.usedTimes=0}}function qv(i,t,e,n,s,r,o){const a=new Lf,c=new Wv,l=new Set,u=[],f=s.logarithmicDepthBuffer,p=s.vertexTextures;let h=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,S,A,L,F){const U=L.fog,N=F.geometry,O=y.isMeshStandardMaterial?L.environment:null,X=(y.isMeshStandardMaterial?e:t).get(y.envMap||O),k=X&&X.mapping===fa?X.image.height:null,rt=g[y.type];y.precision!==null&&(h=s.getMaxPrecision(y.precision),h!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",h,"instead."));const ct=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,gt=ct!==void 0?ct.length:0;let _t=0;N.morphAttributes.position!==void 0&&(_t=1),N.morphAttributes.normal!==void 0&&(_t=2),N.morphAttributes.color!==void 0&&(_t=3);let Bt,Wt,jt,tt;if(rt){const oe=Yn[rt];Bt=oe.vertexShader,Wt=oe.fragmentShader}else Bt=y.vertexShader,Wt=y.fragmentShader,c.update(y),jt=c.getVertexShaderID(y),tt=c.getFragmentShaderID(y);const it=i.getRenderTarget(),$=i.state.buffers.depth.getReversed(),st=F.isInstancedMesh===!0,pt=F.isBatchedMesh===!0,Xt=!!y.map,kt=!!y.matcap,I=!!X,Y=!!y.aoMap,G=!!y.lightMap,K=!!y.bumpMap,j=!!y.normalMap,at=!!y.displacementMap,et=!!y.emissiveMap,V=!!y.metalnessMap,xt=!!y.roughnessMap,Et=y.anisotropy>0,P=y.clearcoat>0,E=y.dispersion>0,B=y.iridescence>0,q=y.sheen>0,nt=y.transmission>0,Q=Et&&!!y.anisotropyMap,Tt=P&&!!y.clearcoatMap,ut=P&&!!y.clearcoatNormalMap,Pt=P&&!!y.clearcoatRoughnessMap,St=B&&!!y.iridescenceMap,lt=B&&!!y.iridescenceThicknessMap,yt=q&&!!y.sheenColorMap,zt=q&&!!y.sheenRoughnessMap,Dt=!!y.specularMap,Mt=!!y.specularColorMap,Yt=!!y.specularIntensityMap,z=nt&&!!y.transmissionMap,mt=nt&&!!y.thicknessMap,ft=!!y.gradientMap,Rt=!!y.alphaMap,ht=y.alphaTest>0,ot=!!y.alphaHash,Ut=!!y.extensions;let Zt=Ii;y.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(Zt=i.toneMapping);const pe={shaderID:rt,shaderType:y.type,shaderName:y.name,vertexShader:Bt,fragmentShader:Wt,defines:y.defines,customVertexShaderID:jt,customFragmentShaderID:tt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:h,batching:pt,batchingColor:pt&&F._colorsTexture!==null,instancing:st,instancingColor:st&&F.instanceColor!==null,instancingMorph:st&&F.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:it===null?i.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:Zs,alphaToCoverage:!!y.alphaToCoverage,map:Xt,matcap:kt,envMap:I,envMapMode:I&&X.mapping,envMapCubeUVHeight:k,aoMap:Y,lightMap:G,bumpMap:K,normalMap:j,displacementMap:p&&at,emissiveMap:et,normalMapObjectSpace:j&&y.normalMapType===Xd,normalMapTangentSpace:j&&y.normalMapType===Kr,metalnessMap:V,roughnessMap:xt,anisotropy:Et,anisotropyMap:Q,clearcoat:P,clearcoatMap:Tt,clearcoatNormalMap:ut,clearcoatRoughnessMap:Pt,dispersion:E,iridescence:B,iridescenceMap:St,iridescenceThicknessMap:lt,sheen:q,sheenColorMap:yt,sheenRoughnessMap:zt,specularMap:Dt,specularColorMap:Mt,specularIntensityMap:Yt,transmission:nt,transmissionMap:z,thicknessMap:mt,gradientMap:ft,opaque:y.transparent===!1&&y.blending===Vs&&y.alphaToCoverage===!1,alphaMap:Rt,alphaTest:ht,alphaHash:ot,combine:y.combine,mapUv:Xt&&x(y.map.channel),aoMapUv:Y&&x(y.aoMap.channel),lightMapUv:G&&x(y.lightMap.channel),bumpMapUv:K&&x(y.bumpMap.channel),normalMapUv:j&&x(y.normalMap.channel),displacementMapUv:at&&x(y.displacementMap.channel),emissiveMapUv:et&&x(y.emissiveMap.channel),metalnessMapUv:V&&x(y.metalnessMap.channel),roughnessMapUv:xt&&x(y.roughnessMap.channel),anisotropyMapUv:Q&&x(y.anisotropyMap.channel),clearcoatMapUv:Tt&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:ut&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pt&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:St&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:zt&&x(y.sheenRoughnessMap.channel),specularMapUv:Dt&&x(y.specularMap.channel),specularColorMapUv:Mt&&x(y.specularColorMap.channel),specularIntensityMapUv:Yt&&x(y.specularIntensityMap.channel),transmissionMapUv:z&&x(y.transmissionMap.channel),thicknessMapUv:mt&&x(y.thicknessMap.channel),alphaMapUv:Rt&&x(y.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(j||Et),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!N.attributes.uv&&(Xt||Rt),fog:!!U,useFog:y.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:$,skinning:F.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:_t,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:Zt,decodeVideoTexture:Xt&&y.map.isVideoTexture===!0&&re.getTransfer(y.map.colorSpace)===le,decodeVideoTextureEmissive:et&&y.emissiveMap.isVideoTexture===!0&&re.getTransfer(y.emissiveMap.colorSpace)===le,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Fe,flipSided:y.side===Je,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ut&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&y.extensions.multiDraw===!0||pt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return pe.vertexUv1s=l.has(1),pe.vertexUv2s=l.has(2),pe.vertexUv3s=l.has(3),l.clear(),pe}function d(y){const S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(const A in y.defines)S.push(A),S.push(y.defines[A]);return y.isRawShaderMaterial===!1&&(M(S,y),_(S,y),S.push(i.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function M(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapCubeUVHeight),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.morphAttributeCount),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function _(y,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),y.push(a.mask)}function v(y){const S=g[y.type];let A;if(S){const L=Yn[S];A=Fp.clone(L.uniforms)}else A=y.uniforms;return A}function b(y,S){let A;for(let L=0,F=u.length;L<F;L++){const U=u[L];if(U.cacheKey===S){A=U,++A.usedTimes;break}}return A===void 0&&(A=new Hv(i,S,y,r),u.push(A)),A}function T(y){if(--y.usedTimes===0){const S=u.indexOf(y);u[S]=u[u.length-1],u.pop(),y.destroy()}}function C(y){c.remove(y)}function w(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:v,acquireProgram:b,releaseProgram:T,releaseShaderCache:C,programs:u,dispose:w}}function Yv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function jv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Ju(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ku(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,p,h,g,x,m){let d=i[t];return d===void 0?(d={id:f.id,object:f,geometry:p,material:h,groupOrder:g,renderOrder:f.renderOrder,z:x,group:m},i[t]=d):(d.id=f.id,d.object=f,d.geometry=p,d.material=h,d.groupOrder=g,d.renderOrder=f.renderOrder,d.z=x,d.group=m),t++,d}function a(f,p,h,g,x,m){const d=o(f,p,h,g,x,m);h.transmission>0?n.push(d):h.transparent===!0?s.push(d):e.push(d)}function c(f,p,h,g,x,m){const d=o(f,p,h,g,x,m);h.transmission>0?n.unshift(d):h.transparent===!0?s.unshift(d):e.unshift(d)}function l(f,p){e.length>1&&e.sort(f||jv),n.length>1&&n.sort(p||Ju),s.length>1&&s.sort(p||Ju)}function u(){for(let f=t,p=i.length;f<p;f++){const h=i[f];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function Zv(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new Ku,i.set(n,[o])):s>=r.length?(o=new Ku,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function $v(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new Ft};break;case"SpotLight":e={position:new D,direction:new D,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function Jv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Kv=0;function Qv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function tx(i){const t=new $v,e=Jv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);const s=new D,r=new ee,o=new ee;function a(l){let u=0,f=0,p=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let h=0,g=0,x=0,m=0,d=0,M=0,_=0,v=0,b=0,T=0,C=0;l.sort(Qv);for(let y=0,S=l.length;y<S;y++){const A=l[y],L=A.color,F=A.intensity,U=A.distance,N=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)u+=L.r*F,f+=L.g*F,p+=L.b*F;else if(A.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(A.sh.coefficients[O],F);C++}else if(A.isDirectionalLight){const O=t.get(A);if(O.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const X=A.shadow,k=e.get(A);k.shadowIntensity=X.intensity,k.shadowBias=X.bias,k.shadowNormalBias=X.normalBias,k.shadowRadius=X.radius,k.shadowMapSize=X.mapSize,n.directionalShadow[h]=k,n.directionalShadowMap[h]=N,n.directionalShadowMatrix[h]=A.shadow.matrix,M++}n.directional[h]=O,h++}else if(A.isSpotLight){const O=t.get(A);O.position.setFromMatrixPosition(A.matrixWorld),O.color.copy(L).multiplyScalar(F),O.distance=U,O.coneCos=Math.cos(A.angle),O.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),O.decay=A.decay,n.spot[x]=O;const X=A.shadow;if(A.map&&(n.spotLightMap[b]=A.map,b++,X.updateMatrices(A),A.castShadow&&T++),n.spotLightMatrix[x]=X.matrix,A.castShadow){const k=e.get(A);k.shadowIntensity=X.intensity,k.shadowBias=X.bias,k.shadowNormalBias=X.normalBias,k.shadowRadius=X.radius,k.shadowMapSize=X.mapSize,n.spotShadow[x]=k,n.spotShadowMap[x]=N,v++}x++}else if(A.isRectAreaLight){const O=t.get(A);O.color.copy(L).multiplyScalar(F),O.halfWidth.set(A.width*.5,0,0),O.halfHeight.set(0,A.height*.5,0),n.rectArea[m]=O,m++}else if(A.isPointLight){const O=t.get(A);if(O.color.copy(A.color).multiplyScalar(A.intensity),O.distance=A.distance,O.decay=A.decay,A.castShadow){const X=A.shadow,k=e.get(A);k.shadowIntensity=X.intensity,k.shadowBias=X.bias,k.shadowNormalBias=X.normalBias,k.shadowRadius=X.radius,k.shadowMapSize=X.mapSize,k.shadowCameraNear=X.camera.near,k.shadowCameraFar=X.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=N,n.pointShadowMatrix[g]=A.shadow.matrix,_++}n.point[g]=O,g++}else if(A.isHemisphereLight){const O=t.get(A);O.skyColor.copy(A.color).multiplyScalar(F),O.groundColor.copy(A.groundColor).multiplyScalar(F),n.hemi[d]=O,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=bt.LTC_FLOAT_1,n.rectAreaLTC2=bt.LTC_FLOAT_2):(n.rectAreaLTC1=bt.LTC_HALF_1,n.rectAreaLTC2=bt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=p;const w=n.hash;(w.directionalLength!==h||w.pointLength!==g||w.spotLength!==x||w.rectAreaLength!==m||w.hemiLength!==d||w.numDirectionalShadows!==M||w.numPointShadows!==_||w.numSpotShadows!==v||w.numSpotMaps!==b||w.numLightProbes!==C)&&(n.directional.length=h,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=v+b-T,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=C,w.directionalLength=h,w.pointLength=g,w.spotLength=x,w.rectAreaLength=m,w.hemiLength=d,w.numDirectionalShadows=M,w.numPointShadows=_,w.numSpotShadows=v,w.numSpotMaps=b,w.numLightProbes=C,n.version=Kv++)}function c(l,u){let f=0,p=0,h=0,g=0,x=0;const m=u.matrixWorldInverse;for(let d=0,M=l.length;d<M;d++){const _=l[d];if(_.isDirectionalLight){const v=n.directional[f];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),f++}else if(_.isSpotLight){const v=n.spot[h];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),h++}else if(_.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){const v=n.point[p];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),p++}else if(_.isHemisphereLight){const v=n.hemi[x];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function Qu(i){const t=new tx(i),e=[],n=[];function s(u){l.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function ex(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Qu(i),t.set(s,[a])):r>=o.length?(a=new Qu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const nx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ix=`uniform sampler2D shadow_pass;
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
}`;function sx(i,t,e){let n=new Sl;const s=new dt,r=new dt,o=new he,a=new Kf({depthPacking:wf}),c=new Cm,l={},u=e.maxTextureSize,f={[Ni]:Je,[Je]:Ni,[Fe]:Fe},p=new Ne({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:nx,fragmentShader:ix}),h=p.clone();h.defines.HORIZONTAL_PASS=1;const g=new ie;g.setAttribute("position",new be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new de(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mf;let d=this.type;this.render=function(T,C,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const y=i.getRenderTarget(),S=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Di),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const F=d!==ui&&this.type===ui,U=d===ui&&this.type!==ui;for(let N=0,O=T.length;N<O;N++){const X=T[N],k=X.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);const rt=k.getFrameExtents();if(s.multiply(rt),r.copy(k.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/rt.x),s.x=r.x*rt.x,k.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/rt.y),s.y=r.y*rt.y,k.mapSize.y=r.y)),k.map===null||F===!0||U===!0){const gt=this.type!==ui?{minFilter:bn,magFilter:bn}:{};k.map!==null&&k.map.dispose(),k.map=new _i(s.x,s.y,gt),k.map.texture.name=X.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();const ct=k.getViewportCount();for(let gt=0;gt<ct;gt++){const _t=k.getViewport(gt);o.set(r.x*_t.x,r.y*_t.y,r.x*_t.z,r.y*_t.w),L.viewport(o),k.updateMatrices(X,gt),n=k.getFrustum(),v(C,w,k.camera,X,this.type)}k.isPointLightShadow!==!0&&this.type===ui&&M(k,w),k.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(y,S,A)};function M(T,C){const w=t.update(x);p.defines.VSM_SAMPLES!==T.blurSamples&&(p.defines.VSM_SAMPLES=T.blurSamples,h.defines.VSM_SAMPLES=T.blurSamples,p.needsUpdate=!0,h.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new _i(s.x,s.y)),p.uniforms.shadow_pass.value=T.map.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(C,null,w,p,x,null),h.uniforms.shadow_pass.value=T.mapPass.texture,h.uniforms.resolution.value=T.mapSize,h.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(C,null,w,h,x,null)}function _(T,C,w,y){let S=null;const A=w.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(A!==void 0)S=A;else if(S=w.isPointLight===!0?c:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const L=S.uuid,F=C.uuid;let U=l[L];U===void 0&&(U={},l[L]=U);let N=U[F];N===void 0&&(N=S.clone(),U[F]=N,C.addEventListener("dispose",b)),S=N}if(S.visible=C.visible,S.wireframe=C.wireframe,y===ui?S.side=C.shadowSide!==null?C.shadowSide:C.side:S.side=C.shadowSide!==null?C.shadowSide:f[C.side],S.alphaMap=C.alphaMap,S.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,S.map=C.map,S.clipShadows=C.clipShadows,S.clippingPlanes=C.clippingPlanes,S.clipIntersection=C.clipIntersection,S.displacementMap=C.displacementMap,S.displacementScale=C.displacementScale,S.displacementBias=C.displacementBias,S.wireframeLinewidth=C.wireframeLinewidth,S.linewidth=C.linewidth,w.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const L=i.properties.get(S);L.light=w}return S}function v(T,C,w,y,S){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===ui)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,T.matrixWorld);const F=t.update(T),U=T.material;if(Array.isArray(U)){const N=F.groups;for(let O=0,X=N.length;O<X;O++){const k=N[O],rt=U[k.materialIndex];if(rt&&rt.visible){const ct=_(T,rt,y,S);T.onBeforeShadow(i,T,C,w,F,ct,k),i.renderBufferDirect(w,null,F,ct,T,k),T.onAfterShadow(i,T,C,w,F,ct,k)}}}else if(U.visible){const N=_(T,U,y,S);T.onBeforeShadow(i,T,C,w,F,N,null),i.renderBufferDirect(w,null,F,N,T,null),T.onAfterShadow(i,T,C,w,F,N,null)}}const L=T.children;for(let F=0,U=L.length;F<U;F++)v(L[F],C,w,y,S)}function b(T){T.target.removeEventListener("dispose",b);for(const w in l){const y=l[w],S=T.target.uuid;S in y&&(y[S].dispose(),delete y[S])}}}const rx={[mc]:gc,[vc]:yc,[xc]:Mc,[Xs]:_c,[gc]:mc,[yc]:vc,[Mc]:xc,[_c]:Xs};function ox(i,t){function e(){let z=!1;const mt=new he;let ft=null;const Rt=new he(0,0,0,0);return{setMask:function(ht){ft!==ht&&!z&&(i.colorMask(ht,ht,ht,ht),ft=ht)},setLocked:function(ht){z=ht},setClear:function(ht,ot,Ut,Zt,pe){pe===!0&&(ht*=Zt,ot*=Zt,Ut*=Zt),mt.set(ht,ot,Ut,Zt),Rt.equals(mt)===!1&&(i.clearColor(ht,ot,Ut,Zt),Rt.copy(mt))},reset:function(){z=!1,ft=null,Rt.set(-1,0,0,0)}}}function n(){let z=!1,mt=!1,ft=null,Rt=null,ht=null;return{setReversed:function(ot){if(mt!==ot){const Ut=t.get("EXT_clip_control");ot?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),mt=ot;const Zt=ht;ht=null,this.setClear(Zt)}},getReversed:function(){return mt},setTest:function(ot){ot?it(i.DEPTH_TEST):$(i.DEPTH_TEST)},setMask:function(ot){ft!==ot&&!z&&(i.depthMask(ot),ft=ot)},setFunc:function(ot){if(mt&&(ot=rx[ot]),Rt!==ot){switch(ot){case mc:i.depthFunc(i.NEVER);break;case gc:i.depthFunc(i.ALWAYS);break;case vc:i.depthFunc(i.LESS);break;case Xs:i.depthFunc(i.LEQUAL);break;case xc:i.depthFunc(i.EQUAL);break;case _c:i.depthFunc(i.GEQUAL);break;case yc:i.depthFunc(i.GREATER);break;case Mc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Rt=ot}},setLocked:function(ot){z=ot},setClear:function(ot){ht!==ot&&(mt&&(ot=1-ot),i.clearDepth(ot),ht=ot)},reset:function(){z=!1,ft=null,Rt=null,ht=null,mt=!1}}}function s(){let z=!1,mt=null,ft=null,Rt=null,ht=null,ot=null,Ut=null,Zt=null,pe=null;return{setTest:function(oe){z||(oe?it(i.STENCIL_TEST):$(i.STENCIL_TEST))},setMask:function(oe){mt!==oe&&!z&&(i.stencilMask(oe),mt=oe)},setFunc:function(oe,ii,Wn){(ft!==oe||Rt!==ii||ht!==Wn)&&(i.stencilFunc(oe,ii,Wn),ft=oe,Rt=ii,ht=Wn)},setOp:function(oe,ii,Wn){(ot!==oe||Ut!==ii||Zt!==Wn)&&(i.stencilOp(oe,ii,Wn),ot=oe,Ut=ii,Zt=Wn)},setLocked:function(oe){z=oe},setClear:function(oe){pe!==oe&&(i.clearStencil(oe),pe=oe)},reset:function(){z=!1,mt=null,ft=null,Rt=null,ht=null,ot=null,Ut=null,Zt=null,pe=null}}}const r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let u={},f={},p=new WeakMap,h=[],g=null,x=!1,m=null,d=null,M=null,_=null,v=null,b=null,T=null,C=new Ft(0,0,0),w=0,y=!1,S=null,A=null,L=null,F=null,U=null;const N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,X=0;const k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(k)[1]),O=X>=1):k.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),O=X>=2);let rt=null,ct={};const gt=i.getParameter(i.SCISSOR_BOX),_t=i.getParameter(i.VIEWPORT),Bt=new he().fromArray(gt),Wt=new he().fromArray(_t);function jt(z,mt,ft,Rt){const ht=new Uint8Array(4),ot=i.createTexture();i.bindTexture(z,ot),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ut=0;Ut<ft;Ut++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(mt,0,i.RGBA,1,1,Rt,0,i.RGBA,i.UNSIGNED_BYTE,ht):i.texImage2D(mt+Ut,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ht);return ot}const tt={};tt[i.TEXTURE_2D]=jt(i.TEXTURE_2D,i.TEXTURE_2D,1),tt[i.TEXTURE_CUBE_MAP]=jt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),tt[i.TEXTURE_2D_ARRAY]=jt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),tt[i.TEXTURE_3D]=jt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),it(i.DEPTH_TEST),o.setFunc(Xs),K(!1),j(Gl),it(i.CULL_FACE),Y(Di);function it(z){u[z]!==!0&&(i.enable(z),u[z]=!0)}function $(z){u[z]!==!1&&(i.disable(z),u[z]=!1)}function st(z,mt){return f[z]!==mt?(i.bindFramebuffer(z,mt),f[z]=mt,z===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=mt),z===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=mt),!0):!1}function pt(z,mt){let ft=h,Rt=!1;if(z){ft=p.get(mt),ft===void 0&&(ft=[],p.set(mt,ft));const ht=z.textures;if(ft.length!==ht.length||ft[0]!==i.COLOR_ATTACHMENT0){for(let ot=0,Ut=ht.length;ot<Ut;ot++)ft[ot]=i.COLOR_ATTACHMENT0+ot;ft.length=ht.length,Rt=!0}}else ft[0]!==i.BACK&&(ft[0]=i.BACK,Rt=!0);Rt&&i.drawBuffers(ft)}function Xt(z){return g!==z?(i.useProgram(z),g=z,!0):!1}const kt={[Ji]:i.FUNC_ADD,[gd]:i.FUNC_SUBTRACT,[vd]:i.FUNC_REVERSE_SUBTRACT};kt[xd]=i.MIN,kt[_d]=i.MAX;const I={[yd]:i.ZERO,[Md]:i.ONE,[Sd]:i.SRC_COLOR,[dc]:i.SRC_ALPHA,[Rd]:i.SRC_ALPHA_SATURATE,[Td]:i.DST_COLOR,[Ed]:i.DST_ALPHA,[bd]:i.ONE_MINUS_SRC_COLOR,[pc]:i.ONE_MINUS_SRC_ALPHA,[Ad]:i.ONE_MINUS_DST_COLOR,[wd]:i.ONE_MINUS_DST_ALPHA,[Cd]:i.CONSTANT_COLOR,[Pd]:i.ONE_MINUS_CONSTANT_COLOR,[Ld]:i.CONSTANT_ALPHA,[Dd]:i.ONE_MINUS_CONSTANT_ALPHA};function Y(z,mt,ft,Rt,ht,ot,Ut,Zt,pe,oe){if(z===Di){x===!0&&($(i.BLEND),x=!1);return}if(x===!1&&(it(i.BLEND),x=!0),z!==md){if(z!==m||oe!==y){if((d!==Ji||v!==Ji)&&(i.blendEquation(i.FUNC_ADD),d=Ji,v=Ji),oe)switch(z){case Vs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ir:i.blendFunc(i.ONE,i.ONE);break;case Wl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Xl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Vs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ir:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Wl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}M=null,_=null,b=null,T=null,C.set(0,0,0),w=0,m=z,y=oe}return}ht=ht||mt,ot=ot||ft,Ut=Ut||Rt,(mt!==d||ht!==v)&&(i.blendEquationSeparate(kt[mt],kt[ht]),d=mt,v=ht),(ft!==M||Rt!==_||ot!==b||Ut!==T)&&(i.blendFuncSeparate(I[ft],I[Rt],I[ot],I[Ut]),M=ft,_=Rt,b=ot,T=Ut),(Zt.equals(C)===!1||pe!==w)&&(i.blendColor(Zt.r,Zt.g,Zt.b,pe),C.copy(Zt),w=pe),m=z,y=!1}function G(z,mt){z.side===Fe?$(i.CULL_FACE):it(i.CULL_FACE);let ft=z.side===Je;mt&&(ft=!ft),K(ft),z.blending===Vs&&z.transparent===!1?Y(Di):Y(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);const Rt=z.stencilWrite;a.setTest(Rt),Rt&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),et(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?it(i.SAMPLE_ALPHA_TO_COVERAGE):$(i.SAMPLE_ALPHA_TO_COVERAGE)}function K(z){S!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),S=z)}function j(z){z!==dd?(it(i.CULL_FACE),z!==A&&(z===Gl?i.cullFace(i.BACK):z===pd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):$(i.CULL_FACE),A=z}function at(z){z!==L&&(O&&i.lineWidth(z),L=z)}function et(z,mt,ft){z?(it(i.POLYGON_OFFSET_FILL),(F!==mt||U!==ft)&&(i.polygonOffset(mt,ft),F=mt,U=ft)):$(i.POLYGON_OFFSET_FILL)}function V(z){z?it(i.SCISSOR_TEST):$(i.SCISSOR_TEST)}function xt(z){z===void 0&&(z=i.TEXTURE0+N-1),rt!==z&&(i.activeTexture(z),rt=z)}function Et(z,mt,ft){ft===void 0&&(rt===null?ft=i.TEXTURE0+N-1:ft=rt);let Rt=ct[ft];Rt===void 0&&(Rt={type:void 0,texture:void 0},ct[ft]=Rt),(Rt.type!==z||Rt.texture!==mt)&&(rt!==ft&&(i.activeTexture(ft),rt=ft),i.bindTexture(z,mt||tt[z]),Rt.type=z,Rt.texture=mt)}function P(){const z=ct[rt];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function E(){try{i.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function B(){try{i.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function q(){try{i.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function nt(){try{i.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Q(){try{i.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Tt(){try{i.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ut(){try{i.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Pt(){try{i.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function St(){try{i.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function lt(){try{i.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function yt(z){Bt.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),Bt.copy(z))}function zt(z){Wt.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),Wt.copy(z))}function Dt(z,mt){let ft=l.get(mt);ft===void 0&&(ft=new WeakMap,l.set(mt,ft));let Rt=ft.get(z);Rt===void 0&&(Rt=i.getUniformBlockIndex(mt,z.name),ft.set(z,Rt))}function Mt(z,mt){const Rt=l.get(mt).get(z);c.get(mt)!==Rt&&(i.uniformBlockBinding(mt,Rt,z.__bindingPointIndex),c.set(mt,Rt))}function Yt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},rt=null,ct={},f={},p=new WeakMap,h=[],g=null,x=!1,m=null,d=null,M=null,_=null,v=null,b=null,T=null,C=new Ft(0,0,0),w=0,y=!1,S=null,A=null,L=null,F=null,U=null,Bt.set(0,0,i.canvas.width,i.canvas.height),Wt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:it,disable:$,bindFramebuffer:st,drawBuffers:pt,useProgram:Xt,setBlending:Y,setMaterial:G,setFlipSided:K,setCullFace:j,setLineWidth:at,setPolygonOffset:et,setScissorTest:V,activeTexture:xt,bindTexture:Et,unbindTexture:P,compressedTexImage2D:E,compressedTexImage3D:B,texImage2D:St,texImage3D:lt,updateUBOMapping:Dt,uniformBlockBinding:Mt,texStorage2D:ut,texStorage3D:Pt,texSubImage2D:q,texSubImage3D:nt,compressedTexSubImage2D:Q,compressedTexSubImage3D:Tt,scissor:yt,viewport:zt,reset:Yt}}function ax(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new dt,u=new WeakMap;let f;const p=new WeakMap;let h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,E){return h?new OffscreenCanvas(P,E):na("canvas")}function x(P,E,B){let q=1;const nt=Et(P);if((nt.width>B||nt.height>B)&&(q=B/Math.max(nt.width,nt.height)),q<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const Q=Math.floor(q*nt.width),Tt=Math.floor(q*nt.height);f===void 0&&(f=g(Q,Tt));const ut=E?g(Q,Tt):f;return ut.width=Q,ut.height=Tt,ut.getContext("2d").drawImage(P,0,0,Q,Tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+Q+"x"+Tt+")."),ut}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),P;return P}function m(P){return P.generateMipmaps}function d(P){i.generateMipmap(P)}function M(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(P,E,B,q,nt=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Q=E;if(E===i.RED&&(B===i.FLOAT&&(Q=i.R32F),B===i.HALF_FLOAT&&(Q=i.R16F),B===i.UNSIGNED_BYTE&&(Q=i.R8)),E===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(Q=i.R8UI),B===i.UNSIGNED_SHORT&&(Q=i.R16UI),B===i.UNSIGNED_INT&&(Q=i.R32UI),B===i.BYTE&&(Q=i.R8I),B===i.SHORT&&(Q=i.R16I),B===i.INT&&(Q=i.R32I)),E===i.RG&&(B===i.FLOAT&&(Q=i.RG32F),B===i.HALF_FLOAT&&(Q=i.RG16F),B===i.UNSIGNED_BYTE&&(Q=i.RG8)),E===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(Q=i.RG8UI),B===i.UNSIGNED_SHORT&&(Q=i.RG16UI),B===i.UNSIGNED_INT&&(Q=i.RG32UI),B===i.BYTE&&(Q=i.RG8I),B===i.SHORT&&(Q=i.RG16I),B===i.INT&&(Q=i.RG32I)),E===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),B===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),B===i.UNSIGNED_INT&&(Q=i.RGB32UI),B===i.BYTE&&(Q=i.RGB8I),B===i.SHORT&&(Q=i.RGB16I),B===i.INT&&(Q=i.RGB32I)),E===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),B===i.UNSIGNED_INT&&(Q=i.RGBA32UI),B===i.BYTE&&(Q=i.RGBA8I),B===i.SHORT&&(Q=i.RGBA16I),B===i.INT&&(Q=i.RGBA32I)),E===i.RGB&&(B===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),E===i.RGBA){const Tt=nt?ta:re.getTransfer(q);B===i.FLOAT&&(Q=i.RGBA32F),B===i.HALF_FLOAT&&(Q=i.RGBA16F),B===i.UNSIGNED_BYTE&&(Q=Tt===le?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function v(P,E){let B;return P?E===null||E===rs||E===Nr?B=i.DEPTH24_STENCIL8:E===jn?B=i.DEPTH32F_STENCIL8:E===Ur&&(B=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===rs||E===Nr?B=i.DEPTH_COMPONENT24:E===jn?B=i.DEPTH_COMPONENT32F:E===Ur&&(B=i.DEPTH_COMPONENT16),B}function b(P,E){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==bn&&P.minFilter!==on?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function T(P){const E=P.target;E.removeEventListener("dispose",T),w(E),E.isVideoTexture&&u.delete(E)}function C(P){const E=P.target;E.removeEventListener("dispose",C),S(E)}function w(P){const E=n.get(P);if(E.__webglInit===void 0)return;const B=P.source,q=p.get(B);if(q){const nt=q[E.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&y(P),Object.keys(q).length===0&&p.delete(B)}n.remove(P)}function y(P){const E=n.get(P);i.deleteTexture(E.__webglTexture);const B=P.source,q=p.get(B);delete q[E.__cacheKey],o.memory.textures--}function S(P){const E=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(E.__webglFramebuffer[q]))for(let nt=0;nt<E.__webglFramebuffer[q].length;nt++)i.deleteFramebuffer(E.__webglFramebuffer[q][nt]);else i.deleteFramebuffer(E.__webglFramebuffer[q]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[q])}else{if(Array.isArray(E.__webglFramebuffer))for(let q=0;q<E.__webglFramebuffer.length;q++)i.deleteFramebuffer(E.__webglFramebuffer[q]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let q=0;q<E.__webglColorRenderbuffer.length;q++)E.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[q]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const B=P.textures;for(let q=0,nt=B.length;q<nt;q++){const Q=n.get(B[q]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),o.memory.textures--),n.remove(B[q])}n.remove(P)}let A=0;function L(){A=0}function F(){const P=A;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),A+=1,P}function U(P){const E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function N(P,E){const B=n.get(P);if(P.isVideoTexture&&V(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&B.__version!==P.version){const q=P.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{tt(B,P,E);return}}else P.isExternalTexture&&(B.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+E)}function O(P,E){const B=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&B.__version!==P.version){tt(B,P,E);return}e.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+E)}function X(P,E){const B=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&B.__version!==P.version){tt(B,P,E);return}e.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+E)}function k(P,E){const B=n.get(P);if(P.version>0&&B.__version!==P.version){it(B,P,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+E)}const rt={[js]:i.REPEAT,[ns]:i.CLAMP_TO_EDGE,[Ec]:i.MIRRORED_REPEAT},ct={[bn]:i.NEAREST,[Hd]:i.NEAREST_MIPMAP_NEAREST,[uo]:i.NEAREST_MIPMAP_LINEAR,[on]:i.LINEAR,[Ea]:i.LINEAR_MIPMAP_NEAREST,[pi]:i.LINEAR_MIPMAP_LINEAR},gt={[qd]:i.NEVER,[Kd]:i.ALWAYS,[Yd]:i.LESS,[Tf]:i.LEQUAL,[jd]:i.EQUAL,[Jd]:i.GEQUAL,[Zd]:i.GREATER,[$d]:i.NOTEQUAL};function _t(P,E){if(E.type===jn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===on||E.magFilter===Ea||E.magFilter===uo||E.magFilter===pi||E.minFilter===on||E.minFilter===Ea||E.minFilter===uo||E.minFilter===pi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,rt[E.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,rt[E.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,rt[E.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,ct[E.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,ct[E.minFilter]),E.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,gt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===bn||E.minFilter!==uo&&E.minFilter!==pi||E.type===jn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const B=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Bt(P,E){let B=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",T));const q=E.source;let nt=p.get(q);nt===void 0&&(nt={},p.set(q,nt));const Q=U(E);if(Q!==P.__cacheKey){nt[Q]===void 0&&(nt[Q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,B=!0),nt[Q].usedTimes++;const Tt=nt[P.__cacheKey];Tt!==void 0&&(nt[P.__cacheKey].usedTimes--,Tt.usedTimes===0&&y(E)),P.__cacheKey=Q,P.__webglTexture=nt[Q].texture}return B}function Wt(P,E,B){return Math.floor(Math.floor(P/B)/E)}function jt(P,E,B,q){const Q=P.updateRanges;if(Q.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,B,q,E.data);else{Q.sort((lt,yt)=>lt.start-yt.start);let Tt=0;for(let lt=1;lt<Q.length;lt++){const yt=Q[Tt],zt=Q[lt],Dt=yt.start+yt.count,Mt=Wt(zt.start,E.width,4),Yt=Wt(yt.start,E.width,4);zt.start<=Dt+1&&Mt===Yt&&Wt(zt.start+zt.count-1,E.width,4)===Mt?yt.count=Math.max(yt.count,zt.start+zt.count-yt.start):(++Tt,Q[Tt]=zt)}Q.length=Tt+1;const ut=i.getParameter(i.UNPACK_ROW_LENGTH),Pt=i.getParameter(i.UNPACK_SKIP_PIXELS),St=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let lt=0,yt=Q.length;lt<yt;lt++){const zt=Q[lt],Dt=Math.floor(zt.start/4),Mt=Math.ceil(zt.count/4),Yt=Dt%E.width,z=Math.floor(Dt/E.width),mt=Mt,ft=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Yt),i.pixelStorei(i.UNPACK_SKIP_ROWS,z),e.texSubImage2D(i.TEXTURE_2D,0,Yt,z,mt,ft,B,q,E.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ut),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Pt),i.pixelStorei(i.UNPACK_SKIP_ROWS,St)}}function tt(P,E,B){let q=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(q=i.TEXTURE_3D);const nt=Bt(P,E),Q=E.source;e.bindTexture(q,P.__webglTexture,i.TEXTURE0+B);const Tt=n.get(Q);if(Q.version!==Tt.__version||nt===!0){e.activeTexture(i.TEXTURE0+B);const ut=re.getPrimaries(re.workingColorSpace),Pt=E.colorSpace===Ri?null:re.getPrimaries(E.colorSpace),St=E.colorSpace===Ri||ut===Pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);let lt=x(E.image,!1,s.maxTextureSize);lt=xt(E,lt);const yt=r.convert(E.format,E.colorSpace),zt=r.convert(E.type);let Dt=_(E.internalFormat,yt,zt,E.colorSpace,E.isVideoTexture);_t(q,E);let Mt;const Yt=E.mipmaps,z=E.isVideoTexture!==!0,mt=Tt.__version===void 0||nt===!0,ft=Q.dataReady,Rt=b(E,lt);if(E.isDepthTexture)Dt=v(E.format===Or,E.type),mt&&(z?e.texStorage2D(i.TEXTURE_2D,1,Dt,lt.width,lt.height):e.texImage2D(i.TEXTURE_2D,0,Dt,lt.width,lt.height,0,yt,zt,null));else if(E.isDataTexture)if(Yt.length>0){z&&mt&&e.texStorage2D(i.TEXTURE_2D,Rt,Dt,Yt[0].width,Yt[0].height);for(let ht=0,ot=Yt.length;ht<ot;ht++)Mt=Yt[ht],z?ft&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,Mt.width,Mt.height,yt,zt,Mt.data):e.texImage2D(i.TEXTURE_2D,ht,Dt,Mt.width,Mt.height,0,yt,zt,Mt.data);E.generateMipmaps=!1}else z?(mt&&e.texStorage2D(i.TEXTURE_2D,Rt,Dt,lt.width,lt.height),ft&&jt(E,lt,yt,zt)):e.texImage2D(i.TEXTURE_2D,0,Dt,lt.width,lt.height,0,yt,zt,lt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){z&&mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Rt,Dt,Yt[0].width,Yt[0].height,lt.depth);for(let ht=0,ot=Yt.length;ht<ot;ht++)if(Mt=Yt[ht],E.format!==zn)if(yt!==null)if(z){if(ft)if(E.layerUpdates.size>0){const Ut=Cu(Mt.width,Mt.height,E.format,E.type);for(const Zt of E.layerUpdates){const pe=Mt.data.subarray(Zt*Ut/Mt.data.BYTES_PER_ELEMENT,(Zt+1)*Ut/Mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,Zt,Mt.width,Mt.height,1,yt,pe)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,Mt.width,Mt.height,lt.depth,yt,Mt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ht,Dt,Mt.width,Mt.height,lt.depth,0,Mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?ft&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,Mt.width,Mt.height,lt.depth,yt,zt,Mt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ht,Dt,Mt.width,Mt.height,lt.depth,0,yt,zt,Mt.data)}else{z&&mt&&e.texStorage2D(i.TEXTURE_2D,Rt,Dt,Yt[0].width,Yt[0].height);for(let ht=0,ot=Yt.length;ht<ot;ht++)Mt=Yt[ht],E.format!==zn?yt!==null?z?ft&&e.compressedTexSubImage2D(i.TEXTURE_2D,ht,0,0,Mt.width,Mt.height,yt,Mt.data):e.compressedTexImage2D(i.TEXTURE_2D,ht,Dt,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?ft&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,Mt.width,Mt.height,yt,zt,Mt.data):e.texImage2D(i.TEXTURE_2D,ht,Dt,Mt.width,Mt.height,0,yt,zt,Mt.data)}else if(E.isDataArrayTexture)if(z){if(mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Rt,Dt,lt.width,lt.height,lt.depth),ft)if(E.layerUpdates.size>0){const ht=Cu(lt.width,lt.height,E.format,E.type);for(const ot of E.layerUpdates){const Ut=lt.data.subarray(ot*ht/lt.data.BYTES_PER_ELEMENT,(ot+1)*ht/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ot,lt.width,lt.height,1,yt,zt,Ut)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,yt,zt,lt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Dt,lt.width,lt.height,lt.depth,0,yt,zt,lt.data);else if(E.isData3DTexture)z?(mt&&e.texStorage3D(i.TEXTURE_3D,Rt,Dt,lt.width,lt.height,lt.depth),ft&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,yt,zt,lt.data)):e.texImage3D(i.TEXTURE_3D,0,Dt,lt.width,lt.height,lt.depth,0,yt,zt,lt.data);else if(E.isFramebufferTexture){if(mt)if(z)e.texStorage2D(i.TEXTURE_2D,Rt,Dt,lt.width,lt.height);else{let ht=lt.width,ot=lt.height;for(let Ut=0;Ut<Rt;Ut++)e.texImage2D(i.TEXTURE_2D,Ut,Dt,ht,ot,0,yt,zt,null),ht>>=1,ot>>=1}}else if(Yt.length>0){if(z&&mt){const ht=Et(Yt[0]);e.texStorage2D(i.TEXTURE_2D,Rt,Dt,ht.width,ht.height)}for(let ht=0,ot=Yt.length;ht<ot;ht++)Mt=Yt[ht],z?ft&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,yt,zt,Mt):e.texImage2D(i.TEXTURE_2D,ht,Dt,yt,zt,Mt);E.generateMipmaps=!1}else if(z){if(mt){const ht=Et(lt);e.texStorage2D(i.TEXTURE_2D,Rt,Dt,ht.width,ht.height)}ft&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,yt,zt,lt)}else e.texImage2D(i.TEXTURE_2D,0,Dt,yt,zt,lt);m(E)&&d(q),Tt.__version=Q.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function it(P,E,B){if(E.image.length!==6)return;const q=Bt(P,E),nt=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+B);const Q=n.get(nt);if(nt.version!==Q.__version||q===!0){e.activeTexture(i.TEXTURE0+B);const Tt=re.getPrimaries(re.workingColorSpace),ut=E.colorSpace===Ri?null:re.getPrimaries(E.colorSpace),Pt=E.colorSpace===Ri||Tt===ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);const St=E.isCompressedTexture||E.image[0].isCompressedTexture,lt=E.image[0]&&E.image[0].isDataTexture,yt=[];for(let ot=0;ot<6;ot++)!St&&!lt?yt[ot]=x(E.image[ot],!0,s.maxCubemapSize):yt[ot]=lt?E.image[ot].image:E.image[ot],yt[ot]=xt(E,yt[ot]);const zt=yt[0],Dt=r.convert(E.format,E.colorSpace),Mt=r.convert(E.type),Yt=_(E.internalFormat,Dt,Mt,E.colorSpace),z=E.isVideoTexture!==!0,mt=Q.__version===void 0||q===!0,ft=nt.dataReady;let Rt=b(E,zt);_t(i.TEXTURE_CUBE_MAP,E);let ht;if(St){z&&mt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Rt,Yt,zt.width,zt.height);for(let ot=0;ot<6;ot++){ht=yt[ot].mipmaps;for(let Ut=0;Ut<ht.length;Ut++){const Zt=ht[Ut];E.format!==zn?Dt!==null?z?ft&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ut,0,0,Zt.width,Zt.height,Dt,Zt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ut,Yt,Zt.width,Zt.height,0,Zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ut,0,0,Zt.width,Zt.height,Dt,Mt,Zt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ut,Yt,Zt.width,Zt.height,0,Dt,Mt,Zt.data)}}}else{if(ht=E.mipmaps,z&&mt){ht.length>0&&Rt++;const ot=Et(yt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Rt,Yt,ot.width,ot.height)}for(let ot=0;ot<6;ot++)if(lt){z?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,yt[ot].width,yt[ot].height,Dt,Mt,yt[ot].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,Yt,yt[ot].width,yt[ot].height,0,Dt,Mt,yt[ot].data);for(let Ut=0;Ut<ht.length;Ut++){const pe=ht[Ut].image[ot].image;z?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ut+1,0,0,pe.width,pe.height,Dt,Mt,pe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ut+1,Yt,pe.width,pe.height,0,Dt,Mt,pe.data)}}else{z?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Dt,Mt,yt[ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,Yt,Dt,Mt,yt[ot]);for(let Ut=0;Ut<ht.length;Ut++){const Zt=ht[Ut];z?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ut+1,0,0,Dt,Mt,Zt.image[ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ut+1,Yt,Dt,Mt,Zt.image[ot])}}}m(E)&&d(i.TEXTURE_CUBE_MAP),Q.__version=nt.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function $(P,E,B,q,nt,Q){const Tt=r.convert(B.format,B.colorSpace),ut=r.convert(B.type),Pt=_(B.internalFormat,Tt,ut,B.colorSpace),St=n.get(E),lt=n.get(B);if(lt.__renderTarget=E,!St.__hasExternalTextures){const yt=Math.max(1,E.width>>Q),zt=Math.max(1,E.height>>Q);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,Q,Pt,yt,zt,E.depth,0,Tt,ut,null):e.texImage2D(nt,Q,Pt,yt,zt,0,Tt,ut,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),et(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,nt,lt.__webglTexture,0,at(E)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,nt,lt.__webglTexture,Q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function st(P,E,B){if(i.bindRenderbuffer(i.RENDERBUFFER,P),E.depthBuffer){const q=E.depthTexture,nt=q&&q.isDepthTexture?q.type:null,Q=v(E.stencilBuffer,nt),Tt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=at(E);et(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut,Q,E.width,E.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut,Q,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Q,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Tt,i.RENDERBUFFER,P)}else{const q=E.textures;for(let nt=0;nt<q.length;nt++){const Q=q[nt],Tt=r.convert(Q.format,Q.colorSpace),ut=r.convert(Q.type),Pt=_(Q.internalFormat,Tt,ut,Q.colorSpace),St=at(E);B&&et(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,St,Pt,E.width,E.height):et(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,St,Pt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Pt,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function pt(P,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const q=n.get(E.depthTexture);q.__renderTarget=E,(!q.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),N(E.depthTexture,0);const nt=q.__webglTexture,Q=at(E);if(E.depthTexture.format===Fr)et(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0);else if(E.depthTexture.format===Or)et(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function Xt(P){const E=n.get(P),B=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){const q=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),q){const nt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,q.removeEventListener("dispose",nt)};q.addEventListener("dispose",nt),E.__depthDisposeCallback=nt}E.__boundDepthTexture=q}if(P.depthTexture&&!E.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");const q=P.texture.mipmaps;q&&q.length>0?pt(E.__webglFramebuffer[0],P):pt(E.__webglFramebuffer,P)}else if(B){E.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[q]),E.__webglDepthbuffer[q]===void 0)E.__webglDepthbuffer[q]=i.createRenderbuffer(),st(E.__webglDepthbuffer[q],P,!1);else{const nt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=E.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,Q)}}else{const q=P.texture.mipmaps;if(q&&q.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),st(E.__webglDepthbuffer,P,!1);else{const nt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,Q)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function kt(P,E,B){const q=n.get(P);E!==void 0&&$(q.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&Xt(P)}function I(P){const E=P.texture,B=n.get(P),q=n.get(E);P.addEventListener("dispose",C);const nt=P.textures,Q=P.isWebGLCubeRenderTarget===!0,Tt=nt.length>1;if(Tt||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=E.version,o.memory.textures++),Q){B.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(E.mipmaps&&E.mipmaps.length>0){B.__webglFramebuffer[ut]=[];for(let Pt=0;Pt<E.mipmaps.length;Pt++)B.__webglFramebuffer[ut][Pt]=i.createFramebuffer()}else B.__webglFramebuffer[ut]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){B.__webglFramebuffer=[];for(let ut=0;ut<E.mipmaps.length;ut++)B.__webglFramebuffer[ut]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(Tt)for(let ut=0,Pt=nt.length;ut<Pt;ut++){const St=n.get(nt[ut]);St.__webglTexture===void 0&&(St.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&et(P)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let ut=0;ut<nt.length;ut++){const Pt=nt[ut];B.__webglColorRenderbuffer[ut]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[ut]);const St=r.convert(Pt.format,Pt.colorSpace),lt=r.convert(Pt.type),yt=_(Pt.internalFormat,St,lt,Pt.colorSpace,P.isXRRenderTarget===!0),zt=at(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,zt,yt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,B.__webglColorRenderbuffer[ut])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),st(B.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),_t(i.TEXTURE_CUBE_MAP,E);for(let ut=0;ut<6;ut++)if(E.mipmaps&&E.mipmaps.length>0)for(let Pt=0;Pt<E.mipmaps.length;Pt++)$(B.__webglFramebuffer[ut][Pt],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Pt);else $(B.__webglFramebuffer[ut],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);m(E)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Tt){for(let ut=0,Pt=nt.length;ut<Pt;ut++){const St=nt[ut],lt=n.get(St);let yt=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(yt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(yt,lt.__webglTexture),_t(yt,St),$(B.__webglFramebuffer,P,St,i.COLOR_ATTACHMENT0+ut,yt,0),m(St)&&d(yt)}e.unbindTexture()}else{let ut=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ut=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ut,q.__webglTexture),_t(ut,E),E.mipmaps&&E.mipmaps.length>0)for(let Pt=0;Pt<E.mipmaps.length;Pt++)$(B.__webglFramebuffer[Pt],P,E,i.COLOR_ATTACHMENT0,ut,Pt);else $(B.__webglFramebuffer,P,E,i.COLOR_ATTACHMENT0,ut,0);m(E)&&d(ut),e.unbindTexture()}P.depthBuffer&&Xt(P)}function Y(P){const E=P.textures;for(let B=0,q=E.length;B<q;B++){const nt=E[B];if(m(nt)){const Q=M(P),Tt=n.get(nt).__webglTexture;e.bindTexture(Q,Tt),d(Q),e.unbindTexture()}}}const G=[],K=[];function j(P){if(P.samples>0){if(et(P)===!1){const E=P.textures,B=P.width,q=P.height;let nt=i.COLOR_BUFFER_BIT;const Q=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=n.get(P),ut=E.length>1;if(ut)for(let St=0;St<E.length;St++)e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer);const Pt=P.texture.mipmaps;Pt&&Pt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let St=0;St<E.length;St++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),ut){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[St]);const lt=n.get(E[St]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,lt,0)}i.blitFramebuffer(0,0,B,q,0,0,B,q,nt,i.NEAREST),c===!0&&(G.length=0,K.length=0,G.push(i.COLOR_ATTACHMENT0+St),P.depthBuffer&&P.resolveDepthBuffer===!1&&(G.push(Q),K.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,K)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,G))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ut)for(let St=0;St<E.length;St++){e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[St]);const lt=n.get(E[St]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,lt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){const E=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function at(P){return Math.min(s.maxSamples,P.samples)}function et(P){const E=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function V(P){const E=o.render.frame;u.get(P)!==E&&(u.set(P,E),P.update())}function xt(P,E){const B=P.colorSpace,q=P.format,nt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||B!==Zs&&B!==Ri&&(re.getTransfer(B)===le?(q!==zn||nt!==ti)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),E}function Et(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=L,this.setTexture2D=N,this.setTexture2DArray=O,this.setTexture3D=X,this.setTextureCube=k,this.rebindTextures=kt,this.setupRenderTarget=I,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=j,this.setupDepthRenderbuffer=Xt,this.setupFrameBufferTexture=$,this.useMultisampledRTT=et}function cx(i,t){function e(n,s=Ri){let r;const o=re.getTransfer(s);if(n===ti)return i.UNSIGNED_BYTE;if(n===pl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ml)return i.UNSIGNED_SHORT_5_5_5_1;if(n===yf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Mf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===xf)return i.BYTE;if(n===_f)return i.SHORT;if(n===Ur)return i.UNSIGNED_SHORT;if(n===dl)return i.INT;if(n===rs)return i.UNSIGNED_INT;if(n===jn)return i.FLOAT;if(n===$r)return i.HALF_FLOAT;if(n===Sf)return i.ALPHA;if(n===bf)return i.RGB;if(n===zn)return i.RGBA;if(n===Fr)return i.DEPTH_COMPONENT;if(n===Or)return i.DEPTH_STENCIL;if(n===Jr)return i.RED;if(n===gl)return i.RED_INTEGER;if(n===Ef)return i.RG;if(n===vl)return i.RG_INTEGER;if(n===xl)return i.RGBA_INTEGER;if(n===Xo||n===qo||n===Yo||n===jo)if(o===le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Xo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Xo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Yo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===jo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wc||n===Tc||n===Ac||n===Rc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===wc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Tc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ac)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Rc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Cc||n===Pc||n===Lc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Cc||n===Pc)return o===le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Lc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Dc||n===Ic||n===Uc||n===Nc||n===Fc||n===Oc||n===zc||n===Bc||n===kc||n===Vc||n===Hc||n===Gc||n===Wc||n===Xc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Dc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ic)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Uc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Nc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Fc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Oc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===zc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Bc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===kc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Vc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Hc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Gc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Xc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===qc||n===Yc||n===jc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===qc)return o===le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Yc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===jc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Zc||n===$c||n===Jc||n===Kc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Zc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===$c)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Jc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Kc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Nr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const lx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ux=`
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

}`;class fx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new kf(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ne({vertexShader:lx,fragmentShader:ux,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new de(new Bi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class hx extends ir{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,f=null,p=null,h=null,g=null;const x=typeof XRWebGLBinding<"u",m=new fx,d={},M=e.getContextAttributes();let _=null,v=null;const b=[],T=[],C=new dt;let w=null;const y=new sn;y.viewport=new he;const S=new sn;S.viewport=new he;const A=[y,S],L=new Im;let F=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let it=b[tt];return it===void 0&&(it=new Xa,b[tt]=it),it.getTargetRaySpace()},this.getControllerGrip=function(tt){let it=b[tt];return it===void 0&&(it=new Xa,b[tt]=it),it.getGripSpace()},this.getHand=function(tt){let it=b[tt];return it===void 0&&(it=new Xa,b[tt]=it),it.getHandSpace()};function N(tt){const it=T.indexOf(tt.inputSource);if(it===-1)return;const $=b[it];$!==void 0&&($.update(tt.inputSource,tt.frame,l||o),$.dispatchEvent({type:tt.type,data:tt.inputSource}))}function O(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",X);for(let tt=0;tt<b.length;tt++){const it=T[tt];it!==null&&(T[tt]=null,b[tt].disconnect(it))}F=null,U=null,m.reset();for(const tt in d)delete d[tt];t.setRenderTarget(_),h=null,p=null,f=null,s=null,v=null,jt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){a=tt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(tt){l=tt},this.getBaseLayer=function(){return p!==null?p:h},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",O),s.addEventListener("inputsourceschange",X),M.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(C),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let $=null,st=null,pt=null;M.depth&&(pt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,$=M.stencil?Or:Fr,st=M.stencil?Nr:rs);const Xt={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};f=this.getBinding(),p=f.createProjectionLayer(Xt),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),v=new _i(p.textureWidth,p.textureHeight,{format:zn,type:ti,depthTexture:new Bf(p.textureWidth,p.textureHeight,st,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{const $={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,e,$),s.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),v=new _i(h.framebufferWidth,h.framebufferHeight,{format:zn,type:ti,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),jt.setContext(s),jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function X(tt){for(let it=0;it<tt.removed.length;it++){const $=tt.removed[it],st=T.indexOf($);st>=0&&(T[st]=null,b[st].disconnect($))}for(let it=0;it<tt.added.length;it++){const $=tt.added[it];let st=T.indexOf($);if(st===-1){for(let Xt=0;Xt<b.length;Xt++)if(Xt>=T.length){T.push($),st=Xt;break}else if(T[Xt]===null){T[Xt]=$,st=Xt;break}if(st===-1)break}const pt=b[st];pt&&pt.connect($)}}const k=new D,rt=new D;function ct(tt,it,$){k.setFromMatrixPosition(it.matrixWorld),rt.setFromMatrixPosition($.matrixWorld);const st=k.distanceTo(rt),pt=it.projectionMatrix.elements,Xt=$.projectionMatrix.elements,kt=pt[14]/(pt[10]-1),I=pt[14]/(pt[10]+1),Y=(pt[9]+1)/pt[5],G=(pt[9]-1)/pt[5],K=(pt[8]-1)/pt[0],j=(Xt[8]+1)/Xt[0],at=kt*K,et=kt*j,V=st/(-K+j),xt=V*-K;if(it.matrixWorld.decompose(tt.position,tt.quaternion,tt.scale),tt.translateX(xt),tt.translateZ(V),tt.matrixWorld.compose(tt.position,tt.quaternion,tt.scale),tt.matrixWorldInverse.copy(tt.matrixWorld).invert(),pt[10]===-1)tt.projectionMatrix.copy(it.projectionMatrix),tt.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{const Et=kt+V,P=I+V,E=at-xt,B=et+(st-xt),q=Y*I/P*Et,nt=G*I/P*Et;tt.projectionMatrix.makePerspective(E,B,q,nt,Et,P),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert()}}function gt(tt,it){it===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(it.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;let it=tt.near,$=tt.far;m.texture!==null&&(m.depthNear>0&&(it=m.depthNear),m.depthFar>0&&($=m.depthFar)),L.near=S.near=y.near=it,L.far=S.far=y.far=$,(F!==L.near||U!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),F=L.near,U=L.far),L.layers.mask=tt.layers.mask|6,y.layers.mask=L.layers.mask&3,S.layers.mask=L.layers.mask&5;const st=tt.parent,pt=L.cameras;gt(L,st);for(let Xt=0;Xt<pt.length;Xt++)gt(pt[Xt],st);pt.length===2?ct(L,y,S):L.projectionMatrix.copy(y.projectionMatrix),_t(tt,L,st)};function _t(tt,it,$){$===null?tt.matrix.copy(it.matrixWorld):(tt.matrix.copy($.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(it.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(it.projectionMatrix),tt.projectionMatrixInverse.copy(it.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=zr*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(p===null&&h===null))return c},this.setFoveation=function(tt){c=tt,p!==null&&(p.fixedFoveation=tt),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=tt)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(tt){return d[tt]};let Bt=null;function Wt(tt,it){if(u=it.getViewerPose(l||o),g=it,u!==null){const $=u.views;h!==null&&(t.setRenderTargetFramebuffer(v,h.framebuffer),t.setRenderTarget(v));let st=!1;$.length!==L.cameras.length&&(L.cameras.length=0,st=!0);for(let I=0;I<$.length;I++){const Y=$[I];let G=null;if(h!==null)G=h.getViewport(Y);else{const j=f.getViewSubImage(p,Y);G=j.viewport,I===0&&(t.setRenderTargetTextures(v,j.colorTexture,j.depthStencilTexture),t.setRenderTarget(v))}let K=A[I];K===void 0&&(K=new sn,K.layers.enable(I),K.viewport=new he,A[I]=K),K.matrix.fromArray(Y.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(Y.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(G.x,G.y,G.width,G.height),I===0&&(L.matrix.copy(K.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),st===!0&&L.cameras.push(K)}const pt=s.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=n.getBinding();const I=f.getDepthInformation($[0]);I&&I.isValid&&I.texture&&m.init(I,s.renderState)}if(pt&&pt.includes("camera-access")&&x){t.state.unbindTexture(),f=n.getBinding();for(let I=0;I<$.length;I++){const Y=$[I].camera;if(Y){let G=d[Y];G||(G=new kf,d[Y]=G);const K=f.getCameraImage(Y);G.sourceTexture=K}}}}for(let $=0;$<b.length;$++){const st=T[$],pt=b[$];st!==null&&pt!==void 0&&pt.update(st,it,l||o)}Bt&&Bt(tt,it),it.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:it}),g=null}const jt=new ih;jt.setAnimationLoop(Wt),this.setAnimationLoop=function(tt){Bt=tt},this.dispose=function(){}}}const Yi=new cn,dx=new ee;function px(i,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Uf(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,M,_,v){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),f(m,d)):d.isMeshPhongMaterial?(r(m,d),u(m,d)):d.isMeshStandardMaterial?(r(m,d),p(m,d),d.isMeshPhysicalMaterial&&h(m,d,v)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),x(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?c(m,d,M,_):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Je&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Je&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const M=t.get(d),_=M.envMap,v=M.envMapRotation;_&&(m.envMap.value=_,Yi.copy(v),Yi.x*=-1,Yi.y*=-1,Yi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Yi.y*=-1,Yi.z*=-1),m.envMapRotation.value.setFromMatrix4(dx.makeRotationFromEuler(Yi)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,M,_){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*M,m.scale.value=_*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function p(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function h(m,d,M){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Je&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){const M=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function mx(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,_){const v=_.program;n.uniformBlockBinding(M,v)}function l(M,_){let v=s[M.id];v===void 0&&(g(M),v=u(M),s[M.id]=v,M.addEventListener("dispose",m));const b=_.program;n.updateUBOMapping(M,b);const T=t.render.frame;r[M.id]!==T&&(p(M),r[M.id]=T)}function u(M){const _=f();M.__bindingPointIndex=_;const v=i.createBuffer(),b=M.__size,T=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,b,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,v),v}function f(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(M){const _=s[M.id],v=M.uniforms,b=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let T=0,C=v.length;T<C;T++){const w=Array.isArray(v[T])?v[T]:[v[T]];for(let y=0,S=w.length;y<S;y++){const A=w[y];if(h(A,T,y,b)===!0){const L=A.__offset,F=Array.isArray(A.value)?A.value:[A.value];let U=0;for(let N=0;N<F.length;N++){const O=F[N],X=x(O);typeof O=="number"||typeof O=="boolean"?(A.__data[0]=O,i.bufferSubData(i.UNIFORM_BUFFER,L+U,A.__data)):O.isMatrix3?(A.__data[0]=O.elements[0],A.__data[1]=O.elements[1],A.__data[2]=O.elements[2],A.__data[3]=0,A.__data[4]=O.elements[3],A.__data[5]=O.elements[4],A.__data[6]=O.elements[5],A.__data[7]=0,A.__data[8]=O.elements[6],A.__data[9]=O.elements[7],A.__data[10]=O.elements[8],A.__data[11]=0):(O.toArray(A.__data,U),U+=X.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,_,v,b){const T=M.value,C=_+"_"+v;if(b[C]===void 0)return typeof T=="number"||typeof T=="boolean"?b[C]=T:b[C]=T.clone(),!0;{const w=b[C];if(typeof T=="number"||typeof T=="boolean"){if(w!==T)return b[C]=T,!0}else if(w.equals(T)===!1)return w.copy(T),!0}return!1}function g(M){const _=M.uniforms;let v=0;const b=16;for(let C=0,w=_.length;C<w;C++){const y=Array.isArray(_[C])?_[C]:[_[C]];for(let S=0,A=y.length;S<A;S++){const L=y[S],F=Array.isArray(L.value)?L.value:[L.value];for(let U=0,N=F.length;U<N;U++){const O=F[U],X=x(O),k=v%b,rt=k%X.boundary,ct=k+rt;v+=rt,ct!==0&&b-ct<X.storage&&(v+=b-ct),L.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=v,v+=X.storage}}}const T=v%b;return T>0&&(v+=b-T),M.__size=v,M.__cache={},this}function x(M){const _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=48,_.storage=48):M.isMatrix4?(_.boundary=64,_.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),_}function m(M){const _=M.target;_.removeEventListener("dispose",m);const v=o.indexOf(_.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function d(){for(const M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:l,dispose:d}}class gx{constructor(t={}){const{canvas:e=mp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=o;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,d=null;const M=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let b=!1;this._outputColorSpace=Mn;let T=0,C=0,w=null,y=-1,S=null;const A=new he,L=new he;let F=null;const U=new Ft(0);let N=0,O=e.width,X=e.height,k=1,rt=null,ct=null;const gt=new he(0,0,O,X),_t=new he(0,0,O,X);let Bt=!1;const Wt=new Sl;let jt=!1,tt=!1;const it=new ee,$=new D,st=new he,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Xt=!1;function kt(){return w===null?k:1}let I=n;function Y(R,H){return e.getContext(R,H)}try{const R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${hl}`),e.addEventListener("webglcontextlost",ft,!1),e.addEventListener("webglcontextrestored",Rt,!1),e.addEventListener("webglcontextcreationerror",ht,!1),I===null){const H="webgl2";if(I=Y(H,R),I===null)throw Y(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let G,K,j,at,et,V,xt,Et,P,E,B,q,nt,Q,Tt,ut,Pt,St,lt,yt,zt,Dt,Mt,Yt;function z(){G=new Tg(I),G.init(),Dt=new cx(I,G),K=new _g(I,G,t,Dt),j=new ox(I,G),K.reversedDepthBuffer&&p&&j.buffers.depth.setReversed(!0),at=new Cg(I),et=new Yv,V=new ax(I,G,j,et,K,Dt,at),xt=new Mg(v),Et=new wg(v),P=new Nm(I),Mt=new vg(I,P),E=new Ag(I,P,at,Mt),B=new Lg(I,E,P,at),lt=new Pg(I,K,V),ut=new yg(et),q=new qv(v,xt,Et,G,K,Mt,ut),nt=new px(v,et),Q=new Zv,Tt=new ex(G),St=new gg(v,xt,Et,j,B,h,c),Pt=new sx(v,B,K),Yt=new mx(I,at,K,j),yt=new xg(I,G,at),zt=new Rg(I,G,at),at.programs=q.programs,v.capabilities=K,v.extensions=G,v.properties=et,v.renderLists=Q,v.shadowMap=Pt,v.state=j,v.info=at}z();const mt=new hx(v,I);this.xr=mt,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const R=G.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=G.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(R){R!==void 0&&(k=R,this.setSize(O,X,!1))},this.getSize=function(R){return R.set(O,X)},this.setSize=function(R,H,Z=!0){if(mt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=R,X=H,e.width=Math.floor(R*k),e.height=Math.floor(H*k),Z===!0&&(e.style.width=R+"px",e.style.height=H+"px"),this.setViewport(0,0,R,H)},this.getDrawingBufferSize=function(R){return R.set(O*k,X*k).floor()},this.setDrawingBufferSize=function(R,H,Z){O=R,X=H,k=Z,e.width=Math.floor(R*Z),e.height=Math.floor(H*Z),this.setViewport(0,0,R,H)},this.getCurrentViewport=function(R){return R.copy(A)},this.getViewport=function(R){return R.copy(gt)},this.setViewport=function(R,H,Z,J){R.isVector4?gt.set(R.x,R.y,R.z,R.w):gt.set(R,H,Z,J),j.viewport(A.copy(gt).multiplyScalar(k).round())},this.getScissor=function(R){return R.copy(_t)},this.setScissor=function(R,H,Z,J){R.isVector4?_t.set(R.x,R.y,R.z,R.w):_t.set(R,H,Z,J),j.scissor(L.copy(_t).multiplyScalar(k).round())},this.getScissorTest=function(){return Bt},this.setScissorTest=function(R){j.setScissorTest(Bt=R)},this.setOpaqueSort=function(R){rt=R},this.setTransparentSort=function(R){ct=R},this.getClearColor=function(R){return R.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor(...arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha(...arguments)},this.clear=function(R=!0,H=!0,Z=!0){let J=0;if(R){let W=!1;if(w!==null){const vt=w.texture.format;W=vt===xl||vt===vl||vt===gl}if(W){const vt=w.texture.type,wt=vt===ti||vt===rs||vt===Ur||vt===Nr||vt===pl||vt===ml,It=St.getClearColor(),Lt=St.getClearAlpha(),Gt=It.r,qt=It.g,Vt=It.b;wt?(g[0]=Gt,g[1]=qt,g[2]=Vt,g[3]=Lt,I.clearBufferuiv(I.COLOR,0,g)):(x[0]=Gt,x[1]=qt,x[2]=Vt,x[3]=Lt,I.clearBufferiv(I.COLOR,0,x))}else J|=I.COLOR_BUFFER_BIT}H&&(J|=I.DEPTH_BUFFER_BIT),Z&&(J|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ft,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",ht,!1),St.dispose(),Q.dispose(),Tt.dispose(),et.dispose(),xt.dispose(),Et.dispose(),B.dispose(),Mt.dispose(),Yt.dispose(),q.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",Wn),mt.removeEventListener("sessionend",Fl),ki.stop()};function ft(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Rt(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const R=at.autoReset,H=Pt.enabled,Z=Pt.autoUpdate,J=Pt.needsUpdate,W=Pt.type;z(),at.autoReset=R,Pt.enabled=H,Pt.autoUpdate=Z,Pt.needsUpdate=J,Pt.type=W}function ht(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ot(R){const H=R.target;H.removeEventListener("dispose",ot),Ut(H)}function Ut(R){Zt(R),et.remove(R)}function Zt(R){const H=et.get(R).programs;H!==void 0&&(H.forEach(function(Z){q.releaseProgram(Z)}),R.isShaderMaterial&&q.releaseShaderCache(R))}this.renderBufferDirect=function(R,H,Z,J,W,vt){H===null&&(H=pt);const wt=W.isMesh&&W.matrixWorld.determinant()<0,It=Ph(R,H,Z,J,W);j.setMaterial(J,wt);let Lt=Z.index,Gt=1;if(J.wireframe===!0){if(Lt=E.getWireframeAttribute(Z),Lt===void 0)return;Gt=2}const qt=Z.drawRange,Vt=Z.attributes.position;let te=qt.start*Gt,ce=(qt.start+qt.count)*Gt;vt!==null&&(te=Math.max(te,vt.start*Gt),ce=Math.min(ce,(vt.start+vt.count)*Gt)),Lt!==null?(te=Math.max(te,0),ce=Math.min(ce,Lt.count)):Vt!=null&&(te=Math.max(te,0),ce=Math.min(ce,Vt.count));const Ae=ce-te;if(Ae<0||Ae===1/0)return;Mt.setup(W,J,It,Z,Lt);let xe,fe=yt;if(Lt!==null&&(xe=P.get(Lt),fe=zt,fe.setIndex(xe)),W.isMesh)J.wireframe===!0?(j.setLineWidth(J.wireframeLinewidth*kt()),fe.setMode(I.LINES)):fe.setMode(I.TRIANGLES);else if(W.isLine){let Ht=J.linewidth;Ht===void 0&&(Ht=1),j.setLineWidth(Ht*kt()),W.isLineSegments?fe.setMode(I.LINES):W.isLineLoop?fe.setMode(I.LINE_LOOP):fe.setMode(I.LINE_STRIP)}else W.isPoints?fe.setMode(I.POINTS):W.isSprite&&fe.setMode(I.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)Br("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),fe.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(G.get("WEBGL_multi_draw"))fe.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const Ht=W._multiDrawStarts,Ee=W._multiDrawCounts,se=W._multiDrawCount,mn=Lt?P.get(Lt).bytesPerElement:1,ds=et.get(J).currentProgram.getUniforms();for(let gn=0;gn<se;gn++)ds.setValue(I,"_gl_DrawID",gn),fe.render(Ht[gn]/mn,Ee[gn])}else if(W.isInstancedMesh)fe.renderInstances(te,Ae,W.count);else if(Z.isInstancedBufferGeometry){const Ht=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ee=Math.min(Z.instanceCount,Ht);fe.renderInstances(te,Ae,Ee)}else fe.render(te,Ae)};function pe(R,H,Z){R.transparent===!0&&R.side===Fe&&R.forceSinglePass===!1?(R.side=Je,R.needsUpdate=!0,lo(R,H,Z),R.side=Ni,R.needsUpdate=!0,lo(R,H,Z),R.side=Fe):lo(R,H,Z)}this.compile=function(R,H,Z=null){Z===null&&(Z=R),d=Tt.get(Z),d.init(H),_.push(d),Z.traverseVisible(function(W){W.isLight&&W.layers.test(H.layers)&&(d.pushLight(W),W.castShadow&&d.pushShadow(W))}),R!==Z&&R.traverseVisible(function(W){W.isLight&&W.layers.test(H.layers)&&(d.pushLight(W),W.castShadow&&d.pushShadow(W))}),d.setupLights();const J=new Set;return R.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const vt=W.material;if(vt)if(Array.isArray(vt))for(let wt=0;wt<vt.length;wt++){const It=vt[wt];pe(It,Z,W),J.add(It)}else pe(vt,Z,W),J.add(vt)}),d=_.pop(),J},this.compileAsync=function(R,H,Z=null){const J=this.compile(R,H,Z);return new Promise(W=>{function vt(){if(J.forEach(function(wt){et.get(wt).currentProgram.isReady()&&J.delete(wt)}),J.size===0){W(R);return}setTimeout(vt,10)}G.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let oe=null;function ii(R){oe&&oe(R)}function Wn(){ki.stop()}function Fl(){ki.start()}const ki=new ih;ki.setAnimationLoop(ii),typeof self<"u"&&ki.setContext(self),this.setAnimationLoop=function(R){oe=R,mt.setAnimationLoop(R),R===null?ki.stop():ki.start()},mt.addEventListener("sessionstart",Wn),mt.addEventListener("sessionend",Fl),this.render=function(R,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(H),H=mt.getCamera()),R.isScene===!0&&R.onBeforeRender(v,R,H,w),d=Tt.get(R,_.length),d.init(H),_.push(d),it.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),Wt.setFromProjectionMatrix(it,Zn,H.reversedDepth),tt=this.localClippingEnabled,jt=ut.init(this.clippingPlanes,tt),m=Q.get(R,M.length),m.init(),M.push(m),mt.enabled===!0&&mt.isPresenting===!0){const vt=v.xr.getDepthSensingMesh();vt!==null&&Sa(vt,H,-1/0,v.sortObjects)}Sa(R,H,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(rt,ct),Xt=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,Xt&&St.addToRenderList(m,R),this.info.render.frame++,jt===!0&&ut.beginShadows();const Z=d.state.shadowsArray;Pt.render(Z,R,H),jt===!0&&ut.endShadows(),this.info.autoReset===!0&&this.info.reset();const J=m.opaque,W=m.transmissive;if(d.setupLights(),H.isArrayCamera){const vt=H.cameras;if(W.length>0)for(let wt=0,It=vt.length;wt<It;wt++){const Lt=vt[wt];zl(J,W,R,Lt)}Xt&&St.render(R);for(let wt=0,It=vt.length;wt<It;wt++){const Lt=vt[wt];Ol(m,R,Lt,Lt.viewport)}}else W.length>0&&zl(J,W,R,H),Xt&&St.render(R),Ol(m,R,H);w!==null&&C===0&&(V.updateMultisampleRenderTarget(w),V.updateRenderTargetMipmap(w)),R.isScene===!0&&R.onAfterRender(v,R,H),Mt.resetDefaultState(),y=-1,S=null,_.pop(),_.length>0?(d=_[_.length-1],jt===!0&&ut.setGlobalState(v.clippingPlanes,d.state.camera)):d=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function Sa(R,H,Z,J){if(R.visible===!1)return;if(R.layers.test(H.layers)){if(R.isGroup)Z=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(H);else if(R.isLight)d.pushLight(R),R.castShadow&&d.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Wt.intersectsSprite(R)){J&&st.setFromMatrixPosition(R.matrixWorld).applyMatrix4(it);const wt=B.update(R),It=R.material;It.visible&&m.push(R,wt,It,Z,st.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Wt.intersectsObject(R))){const wt=B.update(R),It=R.material;if(J&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),st.copy(R.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),st.copy(wt.boundingSphere.center)),st.applyMatrix4(R.matrixWorld).applyMatrix4(it)),Array.isArray(It)){const Lt=wt.groups;for(let Gt=0,qt=Lt.length;Gt<qt;Gt++){const Vt=Lt[Gt],te=It[Vt.materialIndex];te&&te.visible&&m.push(R,wt,te,Z,st.z,Vt)}}else It.visible&&m.push(R,wt,It,Z,st.z,null)}}const vt=R.children;for(let wt=0,It=vt.length;wt<It;wt++)Sa(vt[wt],H,Z,J)}function Ol(R,H,Z,J){const W=R.opaque,vt=R.transmissive,wt=R.transparent;d.setupLightsView(Z),jt===!0&&ut.setGlobalState(v.clippingPlanes,Z),J&&j.viewport(A.copy(J)),W.length>0&&co(W,H,Z),vt.length>0&&co(vt,H,Z),wt.length>0&&co(wt,H,Z),j.buffers.depth.setTest(!0),j.buffers.depth.setMask(!0),j.buffers.color.setMask(!0),j.setPolygonOffset(!1)}function zl(R,H,Z,J){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[J.id]===void 0&&(d.state.transmissionRenderTarget[J.id]=new _i(1,1,{generateMipmaps:!0,type:G.has("EXT_color_buffer_half_float")||G.has("EXT_color_buffer_float")?$r:ti,minFilter:pi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:re.workingColorSpace}));const vt=d.state.transmissionRenderTarget[J.id],wt=J.viewport||A;vt.setSize(wt.z*v.transmissionResolutionScale,wt.w*v.transmissionResolutionScale);const It=v.getRenderTarget(),Lt=v.getActiveCubeFace(),Gt=v.getActiveMipmapLevel();v.setRenderTarget(vt),v.getClearColor(U),N=v.getClearAlpha(),N<1&&v.setClearColor(16777215,.5),v.clear(),Xt&&St.render(Z);const qt=v.toneMapping;v.toneMapping=Ii;const Vt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),d.setupLightsView(J),jt===!0&&ut.setGlobalState(v.clippingPlanes,J),co(R,Z,J),V.updateMultisampleRenderTarget(vt),V.updateRenderTargetMipmap(vt),G.has("WEBGL_multisampled_render_to_texture")===!1){let te=!1;for(let ce=0,Ae=H.length;ce<Ae;ce++){const xe=H[ce],fe=xe.object,Ht=xe.geometry,Ee=xe.material,se=xe.group;if(Ee.side===Fe&&fe.layers.test(J.layers)){const mn=Ee.side;Ee.side=Je,Ee.needsUpdate=!0,Bl(fe,Z,J,Ht,Ee,se),Ee.side=mn,Ee.needsUpdate=!0,te=!0}}te===!0&&(V.updateMultisampleRenderTarget(vt),V.updateRenderTargetMipmap(vt))}v.setRenderTarget(It,Lt,Gt),v.setClearColor(U,N),Vt!==void 0&&(J.viewport=Vt),v.toneMapping=qt}function co(R,H,Z){const J=H.isScene===!0?H.overrideMaterial:null;for(let W=0,vt=R.length;W<vt;W++){const wt=R[W],It=wt.object,Lt=wt.geometry,Gt=wt.group;let qt=wt.material;qt.allowOverride===!0&&J!==null&&(qt=J),It.layers.test(Z.layers)&&Bl(It,H,Z,Lt,qt,Gt)}}function Bl(R,H,Z,J,W,vt){R.onBeforeRender(v,H,Z,J,W,vt),R.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),W.onBeforeRender(v,H,Z,J,R,vt),W.transparent===!0&&W.side===Fe&&W.forceSinglePass===!1?(W.side=Je,W.needsUpdate=!0,v.renderBufferDirect(Z,H,J,W,R,vt),W.side=Ni,W.needsUpdate=!0,v.renderBufferDirect(Z,H,J,W,R,vt),W.side=Fe):v.renderBufferDirect(Z,H,J,W,R,vt),R.onAfterRender(v,H,Z,J,W,vt)}function lo(R,H,Z){H.isScene!==!0&&(H=pt);const J=et.get(R),W=d.state.lights,vt=d.state.shadowsArray,wt=W.state.version,It=q.getParameters(R,W.state,vt,H,Z),Lt=q.getProgramCacheKey(It);let Gt=J.programs;J.environment=R.isMeshStandardMaterial?H.environment:null,J.fog=H.fog,J.envMap=(R.isMeshStandardMaterial?Et:xt).get(R.envMap||J.environment),J.envMapRotation=J.environment!==null&&R.envMap===null?H.environmentRotation:R.envMapRotation,Gt===void 0&&(R.addEventListener("dispose",ot),Gt=new Map,J.programs=Gt);let qt=Gt.get(Lt);if(qt!==void 0){if(J.currentProgram===qt&&J.lightsStateVersion===wt)return Vl(R,It),qt}else It.uniforms=q.getUniforms(R),R.onBeforeCompile(It,v),qt=q.acquireProgram(It,Lt),Gt.set(Lt,qt),J.uniforms=It.uniforms;const Vt=J.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Vt.clippingPlanes=ut.uniform),Vl(R,It),J.needsLights=Dh(R),J.lightsStateVersion=wt,J.needsLights&&(Vt.ambientLightColor.value=W.state.ambient,Vt.lightProbe.value=W.state.probe,Vt.directionalLights.value=W.state.directional,Vt.directionalLightShadows.value=W.state.directionalShadow,Vt.spotLights.value=W.state.spot,Vt.spotLightShadows.value=W.state.spotShadow,Vt.rectAreaLights.value=W.state.rectArea,Vt.ltc_1.value=W.state.rectAreaLTC1,Vt.ltc_2.value=W.state.rectAreaLTC2,Vt.pointLights.value=W.state.point,Vt.pointLightShadows.value=W.state.pointShadow,Vt.hemisphereLights.value=W.state.hemi,Vt.directionalShadowMap.value=W.state.directionalShadowMap,Vt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Vt.spotShadowMap.value=W.state.spotShadowMap,Vt.spotLightMatrix.value=W.state.spotLightMatrix,Vt.spotLightMap.value=W.state.spotLightMap,Vt.pointShadowMap.value=W.state.pointShadowMap,Vt.pointShadowMatrix.value=W.state.pointShadowMatrix),J.currentProgram=qt,J.uniformsList=null,qt}function kl(R){if(R.uniformsList===null){const H=R.currentProgram.getUniforms();R.uniformsList=Zo.seqWithValue(H.seq,R.uniforms)}return R.uniformsList}function Vl(R,H){const Z=et.get(R);Z.outputColorSpace=H.outputColorSpace,Z.batching=H.batching,Z.batchingColor=H.batchingColor,Z.instancing=H.instancing,Z.instancingColor=H.instancingColor,Z.instancingMorph=H.instancingMorph,Z.skinning=H.skinning,Z.morphTargets=H.morphTargets,Z.morphNormals=H.morphNormals,Z.morphColors=H.morphColors,Z.morphTargetsCount=H.morphTargetsCount,Z.numClippingPlanes=H.numClippingPlanes,Z.numIntersection=H.numClipIntersection,Z.vertexAlphas=H.vertexAlphas,Z.vertexTangents=H.vertexTangents,Z.toneMapping=H.toneMapping}function Ph(R,H,Z,J,W){H.isScene!==!0&&(H=pt),V.resetTextureUnits();const vt=H.fog,wt=J.isMeshStandardMaterial?H.environment:null,It=w===null?v.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Zs,Lt=(J.isMeshStandardMaterial?Et:xt).get(J.envMap||wt),Gt=J.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,qt=!!Z.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Vt=!!Z.morphAttributes.position,te=!!Z.morphAttributes.normal,ce=!!Z.morphAttributes.color;let Ae=Ii;J.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Ae=v.toneMapping);const xe=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,fe=xe!==void 0?xe.length:0,Ht=et.get(J),Ee=d.state.lights;if(jt===!0&&(tt===!0||R!==S)){const Qe=R===S&&J.id===y;ut.setState(J,R,Qe)}let se=!1;J.version===Ht.__version?(Ht.needsLights&&Ht.lightsStateVersion!==Ee.state.version||Ht.outputColorSpace!==It||W.isBatchedMesh&&Ht.batching===!1||!W.isBatchedMesh&&Ht.batching===!0||W.isBatchedMesh&&Ht.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Ht.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Ht.instancing===!1||!W.isInstancedMesh&&Ht.instancing===!0||W.isSkinnedMesh&&Ht.skinning===!1||!W.isSkinnedMesh&&Ht.skinning===!0||W.isInstancedMesh&&Ht.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ht.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ht.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ht.instancingMorph===!1&&W.morphTexture!==null||Ht.envMap!==Lt||J.fog===!0&&Ht.fog!==vt||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==ut.numPlanes||Ht.numIntersection!==ut.numIntersection)||Ht.vertexAlphas!==Gt||Ht.vertexTangents!==qt||Ht.morphTargets!==Vt||Ht.morphNormals!==te||Ht.morphColors!==ce||Ht.toneMapping!==Ae||Ht.morphTargetsCount!==fe)&&(se=!0):(se=!0,Ht.__version=J.version);let mn=Ht.currentProgram;se===!0&&(mn=lo(J,H,W));let ds=!1,gn=!1,ar=!1;const we=mn.getUniforms(),Tn=Ht.uniforms;if(j.useProgram(mn.program)&&(ds=!0,gn=!0,ar=!0),J.id!==y&&(y=J.id,gn=!0),ds||S!==R){j.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),we.setValue(I,"projectionMatrix",R.projectionMatrix),we.setValue(I,"viewMatrix",R.matrixWorldInverse);const ln=we.map.cameraPosition;ln!==void 0&&ln.setValue(I,$.setFromMatrixPosition(R.matrixWorld)),K.logarithmicDepthBuffer&&we.setValue(I,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&we.setValue(I,"isOrthographic",R.isOrthographicCamera===!0),S!==R&&(S=R,gn=!0,ar=!0)}if(W.isSkinnedMesh){we.setOptional(I,W,"bindMatrix"),we.setOptional(I,W,"bindMatrixInverse");const Qe=W.skeleton;Qe&&(Qe.boneTexture===null&&Qe.computeBoneTexture(),we.setValue(I,"boneTexture",Qe.boneTexture,V))}W.isBatchedMesh&&(we.setOptional(I,W,"batchingTexture"),we.setValue(I,"batchingTexture",W._matricesTexture,V),we.setOptional(I,W,"batchingIdTexture"),we.setValue(I,"batchingIdTexture",W._indirectTexture,V),we.setOptional(I,W,"batchingColorTexture"),W._colorsTexture!==null&&we.setValue(I,"batchingColorTexture",W._colorsTexture,V));const An=Z.morphAttributes;if((An.position!==void 0||An.normal!==void 0||An.color!==void 0)&&lt.update(W,Z,mn),(gn||Ht.receiveShadow!==W.receiveShadow)&&(Ht.receiveShadow=W.receiveShadow,we.setValue(I,"receiveShadow",W.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(Tn.envMap.value=Lt,Tn.flipEnvMap.value=Lt.isCubeTexture&&Lt.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&H.environment!==null&&(Tn.envMapIntensity.value=H.environmentIntensity),gn&&(we.setValue(I,"toneMappingExposure",v.toneMappingExposure),Ht.needsLights&&Lh(Tn,ar),vt&&J.fog===!0&&nt.refreshFogUniforms(Tn,vt),nt.refreshMaterialUniforms(Tn,J,k,X,d.state.transmissionRenderTarget[R.id]),Zo.upload(I,kl(Ht),Tn,V)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Zo.upload(I,kl(Ht),Tn,V),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&we.setValue(I,"center",W.center),we.setValue(I,"modelViewMatrix",W.modelViewMatrix),we.setValue(I,"normalMatrix",W.normalMatrix),we.setValue(I,"modelMatrix",W.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){const Qe=J.uniformsGroups;for(let ln=0,ba=Qe.length;ln<ba;ln++){const Vi=Qe[ln];Yt.update(Vi,mn),Yt.bind(Vi,mn)}}return mn}function Lh(R,H){R.ambientLightColor.needsUpdate=H,R.lightProbe.needsUpdate=H,R.directionalLights.needsUpdate=H,R.directionalLightShadows.needsUpdate=H,R.pointLights.needsUpdate=H,R.pointLightShadows.needsUpdate=H,R.spotLights.needsUpdate=H,R.spotLightShadows.needsUpdate=H,R.rectAreaLights.needsUpdate=H,R.hemisphereLights.needsUpdate=H}function Dh(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(R,H,Z){const J=et.get(R);J.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),et.get(R.texture).__webglTexture=H,et.get(R.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:Z,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,H){const Z=et.get(R);Z.__webglFramebuffer=H,Z.__useDefaultFramebuffer=H===void 0};const Ih=I.createFramebuffer();this.setRenderTarget=function(R,H=0,Z=0){w=R,T=H,C=Z;let J=!0,W=null,vt=!1,wt=!1;if(R){const Lt=et.get(R);if(Lt.__useDefaultFramebuffer!==void 0)j.bindFramebuffer(I.FRAMEBUFFER,null),J=!1;else if(Lt.__webglFramebuffer===void 0)V.setupRenderTarget(R);else if(Lt.__hasExternalTextures)V.rebindTextures(R,et.get(R.texture).__webglTexture,et.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Vt=R.depthTexture;if(Lt.__boundDepthTexture!==Vt){if(Vt!==null&&et.has(Vt)&&(R.width!==Vt.image.width||R.height!==Vt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");V.setupDepthRenderbuffer(R)}}const Gt=R.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(wt=!0);const qt=et.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(qt[H])?W=qt[H][Z]:W=qt[H],vt=!0):R.samples>0&&V.useMultisampledRTT(R)===!1?W=et.get(R).__webglMultisampledFramebuffer:Array.isArray(qt)?W=qt[Z]:W=qt,A.copy(R.viewport),L.copy(R.scissor),F=R.scissorTest}else A.copy(gt).multiplyScalar(k).floor(),L.copy(_t).multiplyScalar(k).floor(),F=Bt;if(Z!==0&&(W=Ih),j.bindFramebuffer(I.FRAMEBUFFER,W)&&J&&j.drawBuffers(R,W),j.viewport(A),j.scissor(L),j.setScissorTest(F),vt){const Lt=et.get(R.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+H,Lt.__webglTexture,Z)}else if(wt){const Lt=H;for(let Gt=0;Gt<R.textures.length;Gt++){const qt=et.get(R.textures[Gt]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Gt,qt.__webglTexture,Z,Lt)}}else if(R!==null&&Z!==0){const Lt=et.get(R.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Lt.__webglTexture,Z)}y=-1},this.readRenderTargetPixels=function(R,H,Z,J,W,vt,wt,It=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=et.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&wt!==void 0&&(Lt=Lt[wt]),Lt){j.bindFramebuffer(I.FRAMEBUFFER,Lt);try{const Gt=R.textures[It],qt=Gt.format,Vt=Gt.type;if(!K.textureFormatReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!K.textureTypeReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=R.width-J&&Z>=0&&Z<=R.height-W&&(R.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+It),I.readPixels(H,Z,J,W,Dt.convert(qt),Dt.convert(Vt),vt))}finally{const Gt=w!==null?et.get(w).__webglFramebuffer:null;j.bindFramebuffer(I.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(R,H,Z,J,W,vt,wt,It=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=et.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&wt!==void 0&&(Lt=Lt[wt]),Lt)if(H>=0&&H<=R.width-J&&Z>=0&&Z<=R.height-W){j.bindFramebuffer(I.FRAMEBUFFER,Lt);const Gt=R.textures[It],qt=Gt.format,Vt=Gt.type;if(!K.textureFormatReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!K.textureTypeReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const te=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,te),I.bufferData(I.PIXEL_PACK_BUFFER,vt.byteLength,I.STREAM_READ),R.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+It),I.readPixels(H,Z,J,W,Dt.convert(qt),Dt.convert(Vt),0);const ce=w!==null?et.get(w).__webglFramebuffer:null;j.bindFramebuffer(I.FRAMEBUFFER,ce);const Ae=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await gp(I,Ae,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,te),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,vt),I.deleteBuffer(te),I.deleteSync(Ae),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,H=null,Z=0){const J=Math.pow(2,-Z),W=Math.floor(R.image.width*J),vt=Math.floor(R.image.height*J),wt=H!==null?H.x:0,It=H!==null?H.y:0;V.setTexture2D(R,0),I.copyTexSubImage2D(I.TEXTURE_2D,Z,0,0,wt,It,W,vt),j.unbindTexture()};const Uh=I.createFramebuffer(),Nh=I.createFramebuffer();this.copyTextureToTexture=function(R,H,Z=null,J=null,W=0,vt=null){vt===null&&(W!==0?(Br("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),vt=W,W=0):vt=0);let wt,It,Lt,Gt,qt,Vt,te,ce,Ae;const xe=R.isCompressedTexture?R.mipmaps[vt]:R.image;if(Z!==null)wt=Z.max.x-Z.min.x,It=Z.max.y-Z.min.y,Lt=Z.isBox3?Z.max.z-Z.min.z:1,Gt=Z.min.x,qt=Z.min.y,Vt=Z.isBox3?Z.min.z:0;else{const An=Math.pow(2,-W);wt=Math.floor(xe.width*An),It=Math.floor(xe.height*An),R.isDataArrayTexture?Lt=xe.depth:R.isData3DTexture?Lt=Math.floor(xe.depth*An):Lt=1,Gt=0,qt=0,Vt=0}J!==null?(te=J.x,ce=J.y,Ae=J.z):(te=0,ce=0,Ae=0);const fe=Dt.convert(H.format),Ht=Dt.convert(H.type);let Ee;H.isData3DTexture?(V.setTexture3D(H,0),Ee=I.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(V.setTexture2DArray(H,0),Ee=I.TEXTURE_2D_ARRAY):(V.setTexture2D(H,0),Ee=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,H.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,H.unpackAlignment);const se=I.getParameter(I.UNPACK_ROW_LENGTH),mn=I.getParameter(I.UNPACK_IMAGE_HEIGHT),ds=I.getParameter(I.UNPACK_SKIP_PIXELS),gn=I.getParameter(I.UNPACK_SKIP_ROWS),ar=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,xe.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,xe.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Gt),I.pixelStorei(I.UNPACK_SKIP_ROWS,qt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Vt);const we=R.isDataArrayTexture||R.isData3DTexture,Tn=H.isDataArrayTexture||H.isData3DTexture;if(R.isDepthTexture){const An=et.get(R),Qe=et.get(H),ln=et.get(An.__renderTarget),ba=et.get(Qe.__renderTarget);j.bindFramebuffer(I.READ_FRAMEBUFFER,ln.__webglFramebuffer),j.bindFramebuffer(I.DRAW_FRAMEBUFFER,ba.__webglFramebuffer);for(let Vi=0;Vi<Lt;Vi++)we&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,et.get(R).__webglTexture,W,Vt+Vi),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,et.get(H).__webglTexture,vt,Ae+Vi)),I.blitFramebuffer(Gt,qt,wt,It,te,ce,wt,It,I.DEPTH_BUFFER_BIT,I.NEAREST);j.bindFramebuffer(I.READ_FRAMEBUFFER,null),j.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(W!==0||R.isRenderTargetTexture||et.has(R)){const An=et.get(R),Qe=et.get(H);j.bindFramebuffer(I.READ_FRAMEBUFFER,Uh),j.bindFramebuffer(I.DRAW_FRAMEBUFFER,Nh);for(let ln=0;ln<Lt;ln++)we?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,An.__webglTexture,W,Vt+ln):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,An.__webglTexture,W),Tn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Qe.__webglTexture,vt,Ae+ln):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Qe.__webglTexture,vt),W!==0?I.blitFramebuffer(Gt,qt,wt,It,te,ce,wt,It,I.COLOR_BUFFER_BIT,I.NEAREST):Tn?I.copyTexSubImage3D(Ee,vt,te,ce,Ae+ln,Gt,qt,wt,It):I.copyTexSubImage2D(Ee,vt,te,ce,Gt,qt,wt,It);j.bindFramebuffer(I.READ_FRAMEBUFFER,null),j.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Tn?R.isDataTexture||R.isData3DTexture?I.texSubImage3D(Ee,vt,te,ce,Ae,wt,It,Lt,fe,Ht,xe.data):H.isCompressedArrayTexture?I.compressedTexSubImage3D(Ee,vt,te,ce,Ae,wt,It,Lt,fe,xe.data):I.texSubImage3D(Ee,vt,te,ce,Ae,wt,It,Lt,fe,Ht,xe):R.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,vt,te,ce,wt,It,fe,Ht,xe.data):R.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,vt,te,ce,xe.width,xe.height,fe,xe.data):I.texSubImage2D(I.TEXTURE_2D,vt,te,ce,wt,It,fe,Ht,xe);I.pixelStorei(I.UNPACK_ROW_LENGTH,se),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,mn),I.pixelStorei(I.UNPACK_SKIP_PIXELS,ds),I.pixelStorei(I.UNPACK_SKIP_ROWS,gn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,ar),vt===0&&H.generateMipmaps&&I.generateMipmap(Ee),j.unbindTexture()},this.initRenderTarget=function(R){et.get(R).__webglFramebuffer===void 0&&V.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?V.setTextureCube(R,0):R.isData3DTexture?V.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?V.setTexture2DArray(R,0):V.setTexture2D(R,0),j.unbindTexture()},this.resetState=function(){T=0,C=0,w=null,j.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=re._getDrawingBufferColorSpace(t),e.unpackColorSpace=re._getUnpackColorSpace()}}function ch(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new ie;let l=0;for(let u=0;u<i.length;++u){const f=i[u];let p=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const h in f.attributes){if(!n.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;r[h]===void 0&&(r[h]=[]),r[h].push(f.attributes[h]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const h in f.morphAttributes){if(!s.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[h]===void 0&&(o[h]=[]),o[h].push(f.morphAttributes[h])}if(t){let h;if(e)h=f.index.count;else if(f.attributes.position!==void 0)h=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,h,u),l+=h}}if(e){let u=0;const f=[];for(let p=0;p<i.length;++p){const h=i[p].index;for(let g=0;g<h.count;++g)f.push(h.getX(g)+u);u+=i[p].attributes.position.count}c.setIndex(f)}for(const u in r){const f=tf(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,f)}for(const u in o){const f=o[u][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let p=0;p<f;++p){const h=[];for(let x=0;x<o[u].length;++x)h.push(o[u][x][p]);const g=tf(h);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function tf(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){const u=i[l];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}const o=new t(r),a=new be(o,e,n);let c=0;for(let l=0;l<i.length;++l){const u=i[l];if(u.isInterleavedBufferAttribute){const f=c/e;for(let p=0,h=u.count;p<h;p++)for(let g=0;g<e;g++){const x=u.getComponent(p,g);a.setComponent(p+f,g,x)}}else o.set(u.array,c);c+=u.count*e}return s!==void 0&&(a.gpuType=s),a}const sl=Math.PI,Ar=15068658,Rr=2437956,Nn=13271858;function lh(){const i=[];function t(n,s,r=0,o=0,a=0,c=0){const l=new Ft(s),u=n.attributes.position.count,f=new Float32Array(u*3);for(let p=0;p<u;p++)l.toArray(f,p*3);n.setAttribute("color",new be(f,3)),i.push(n.translate(r,o,a).rotateZ(c))}function e(){const n=new de(ch(i),new no({vertexColors:!0,specular:8882056,shininess:31}));return n.castShadow=n.receiveShadow=!0,n}return{add:t,mesh:e}}function vx(){const{add:i,mesh:t}=lh();for(const n of[-1,1]){let r=function(o,a,c,l,u){i(new Vn(a,c,l,12),u,s,o,0)};var e=r;const s=49*n;r(-24,5,.2,54,Rr),r(1,5,6,12,Ar),r(8,3,5,3,Nn),r(11,2,3,5,Rr),r(25,.14,1.5,26,Nn);for(const o of[-6,4,13])r(o,7.5,6,1.2,Nn),r(o+1,6,7.5,1,Ar),i(new Bn(9,.22,5,40).rotateX(sl/2),Nn,s,o,0);for(let o=0;o<8;o++){const a=o*sl/4;i(new Vn(.5,.28,32,5),o%2?Nn:Ar,s+4.6*Math.cos(a),-10,4.6*Math.sin(a))}for(let o=0;o<4;o++){const a=o*2-3;i(new wn(24,.36,1.1),o%2?Rr:Nn,n*34,a,0)}for(let o=0;o<3;o++){const a=10+4*o;i(new Bn(a,.21,5,56).rotateX(1.24).rotateY(.27*o*n),Nn,s,16+o,0)}}return t()}function xx(i){const{add:t,mesh:e}=lh();t(new Bn(21.5,1.06,10,100),Rr);for(const l of[-.74,.74])t(new Bn(21.5,.43,8,100),Nn,0,0,l);for(let l=0;l<24;l++){const u=sl*l/12;t(new Bn(22.3,.66,8,6,.229),l%3?Ar:Nn,0,0,.33,u),t(new wn(.26,2.8,2.2),Nn,0,21.9,0,u),l%6===0&&(t(new Vn(.07,1.43,6.3,4),Ar,0,25,0,u),t(new wn(2.7,3.5,2.9),Rr,0,22,0,u),t(new wn(1.54,2.9,3.2),Nn,0,22,0,u))}const n=e(),s=new de(new Bn(20.45,.32,6,96),new da({color:4848383})),r={clock:i},o=`
   varying vec2 xy;
   void main(){
    xy=position.xy;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,a=new de(new Ks(7.17,9.05,96),new Ne({uniforms:r,transparent:!0,side:Fe,depthWrite:!1,forceSinglePass:!0,vertexShader:o,fragmentShader:`
    uniform float clock;
    varying vec2 xy;
    void main(){
     float angle=atan(xy.y,xy.x);
     float r=length(xy);
     float tick=abs(fract(angle*1.909859+.32*clock)-.5);
     float width=.122+.117*smoothstep(.29,.36,tick);
     float a=abs(r-8.352);
     float aa=min(.31,.45*fwidth(r));
     float line=1.-smoothstep(width-aa,width+aa,a);
     float ring=(1.-smoothstep(.06,.83,a))*.71;
     float slash=step(.378,tick)*smoothstep(7.18,7.93,r)*(1.-smoothstep(7.93,8.11,r));
     vec3 color=mix(vec3(1.,.412,.068),vec3(1.,.947,.563),line+.33*slash);
     gl_FragColor=vec4(color,max(slash,max(line,ring)));
    }`})),c=new de(new Ks(13.3,23.5,112),new Ne({uniforms:r,transparent:!0,depthWrite:!1,blending:Ir,side:Fe,forceSinglePass:!0,vertexShader:o,fragmentShader:`
    uniform float clock;
    varying vec2 xy;
    void main(){
     float r=length(xy),angle=atan(xy.y,xy.x);
     float d=abs(r-20.411);
     float flow=fract(1.909859*angle-clock*.39);
     float pulse=pow(flow,4.)*exp(-6.*abs(d-1.25));
     float arc=fract(3.819719*angle+clock*.18);
     float tooth=smoothstep(.06,.13,arc)*(1.-smoothstep(.56,.65,arc))*exp(-7.*abs(d-2.144));
     float glow=exp(-.769*d);
     float focus=pow(max(0.,cos(4.*angle)),57.)*exp(-.25*d);
     gl_FragColor=vec4(.128,.876,1.,glow+.73*pulse+.55*tooth+.37*focus);
    }`}));return n.add(s,a,c,vx()),n}const _x=[[12707316,.00122,16772551,3.35,15269887,7510730,1.74,16448255,[.49,.51,-.76]],[3634072,.00135,10409471,3.35,9549055,5626879,1.43,8891643,[-.43,.35,-.82]],[16166274,.00143,16759402,4.03,16764106,7370422,1.45,16760498,[.29,.18,-.94]],[1513795,96e-5,16771011,3.7,12171519,8878046,1.15,12298495,[-.88,.41,.23]],[13492207,.00134,16772036,2.69,16775935,10074879,1.89,16777215,[.579,.435,-.689]]];function yx(i,t){const e=new th;for(const c of[t,e])c.layers.enable(1);i.add(e);const n={value:0},s={value:new D},r=new Ft,o={value:new Ft};function a(c){n.value=c;const[l,u,f,p,h,g,x,m,d]=_x[c];i.fog.color.setHex(l),i.fog.density=u,o.value.copy(i.fog.color).convertLinearToSRGB(),t.color.setHex(f),t.intensity=p,e.color.setHex(h),e.groundColor.setHex(g),e.intensity=x,r.setHex(m),s.value.fromArray(d).normalize()}return a(0),{uniforms:{sector:n,lightDir:s,horizon:o},airLight:r,setSector:a}}const Mx=`
 float hash21(vec2 p){
  vec3 a=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));
  a+=dot(a,a.yzx+33.33);
  return fract((a.x+a.y)*a.z);
 }
 float stars(vec2 uv){
  vec2 cell=floor(uv);
  float brightness=hash21(cell);
  vec2 d=fract(uv)-.18-.64*vec2(hash21(cell+2.8),hash21(cell-7.5));
  float spot=1.-smoothstep(.0,.065+.091*brightness,length(d));
  return smoothstep(.913,1.,brightness)*spot;
 }
 vec3 deepSpace(vec3 v,bool polar){
  vec2 uv=vec2(atan(v.x,-v.z),asin(v.y));
  float nebula=swells(uv*vec2(4.,12.)+3.8);
  float cloud=smoothstep(.32,.94,nebula+.24*plume(uv*67.));
  vec3 col=vec3(.016,.025,.097)+vec3(.087,.031,.24)*cloud;
  float band=exp(-4.*abs(.35*v.x+.825*v.y-.35*v.z-.34+.175*nebula));
  col+=band*(vec3(.127,.258,.48)*cloud+vec3(.39,.11,.32)*pow(cloud,3.));
  col+=(stars(uv*92.)+stars(uv*171.)*.46)*vec3(.92,.94,1.);
  if(polar){
   vec3 p=normalize(vec3(-.415,.248,-1.));
   float d=length(v-p);
   col+=vec3(.27,.64,.91)*(.67*exp(-7.*d)+.48*exp(-19.*d));
   col=mix(col,vec3(.81,.94,1.)*(.78+.3*swells((v-p).xy*60.)),1.-smoothstep(.079,.081,d));
   for(int i=0;i<3;i++){
    float j=float(i);
    float a=uv.x*3.8+j*1.76+.065*time;
    float edge=.225+.11*sin(a)+.05*cos(2.77*a)+.064*j+.013*sin(7.*a);
    float h=uv.y-edge;
    float ray=.31+.43*plume(vec2(a*13.,time*.12))+.36*plume(vec2(a*51.,5.));
    col+=mix(vec3(.004,.96,.664),vec3(.66,.13,.88),smoothstep(.023,.24,h))*
     ray*smoothstep(-.05,.026,h)*exp(-7.7*abs(h))*(.6+.4*sin(a));
   }
   return mix(horizon,col,smoothstep(-.095,.246,v.y));
  }
  vec3 center=normalize(vec3(.41,.217,-1.))*4.45;
  vec3 axis=normalize(vec3(-.256,1.,.281));
  float along=dot(v,center);
  vec3 r=v*along-center;
  float d=along>0.?length(r):7.;
  float depth=along-sqrt(max(0.,1.-d*d));
  col+=vec3(.31,.63,1.)*(.31*exp(-5.*abs(d-1.))+.71*exp(-46.*abs(d-1.)));
  if(d<1.){
   vec3 n=normalize(v*depth-center);
   float y=dot(axis,n);
   float w=y*54.+plume(n.xy*5.)*1.4;
   float lines=.5*plume(vec2(7.,w))+.3*plume(vec2(3.,w*3.1))+.2*plume(vec2(5.,w*7.));
   vec3 crust=mix(vec3(.17,.145,.39),vec3(.985,.579,.446),smoothstep(.13,.79,lines+.08*sin(w*.63)));
   crust=mix(crust,vec3(.94,.86,.71),.54*smoothstep(.51,.66,lines));
   float key=dot(n,lightDir);
   vec3 planet=crust*(.176+.89*smoothstep(-.23,1.,key));
   planet+=vec3(.27,.52,1.)*pow(d,7.)*(.45+.66*key);
   col=mix(col,planet,1.-smoothstep(.993,1.,d));
  }
  float t=dot(center,axis)/dot(v,axis);
  vec3 q=v*t-center;
  float a=length(q);
  if(t>0.&&a>1.21&&a<2.55&&(d>=1.||t<depth)){
   float grain=plume(vec2(a*157.,1.));
   float bands=smoothstep(.0,.36,abs(a-1.893)*7.)*(.35+.65*grain);
   float fade=smoothstep(1.21,1.51,a)*(1.-smoothstep(2.11,2.55,a));
   float shadow=dot(q,lightDir)<0.?smoothstep(.91,1.04,length(cross(q,lightDir))):1.;
   col=mix(col,mix(vec3(.43,.38,.65),vec3(1.,.86,.69),grain)*(.26+.74*shadow),fade*bands*.86);
  }
  return col;
 }`,{cos:Sx,sin:bx,PI:Os}=Math,Ex=new wn,wx=new eo(1,0),Jn="#162753",uh="#f0fcff",Tx="#ed3646";function Ke(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296)}const sc=new Map;function Ge(i,t){const e=i+":"+t;if(!sc.has(e)){const n=new Vn(i,1,1,t).toNonIndexed();n.computeVertexNormals(),sc.set(e,n)}return sc.get(e)}function ue(i){const t=[],e=[],n=[],s=[],r=[],o=new D,a=o.clone();function c(x,m,d,M,_,v,b,T,C=0,w=0,y=0,S=!1){const A=new Ft(m),L=new ee().makeRotationFromEuler(new cn(C,w,y,"YXZ")).scale(new D(v,b,T)).setPosition(d,M,_),F=new $t().getNormalMatrix(L),{position:U,normal:N}=x.attributes;for(let O=0;O<(x.index?.count??U.count);O++){let X=x.index?x.index.getX(O):O;o.fromBufferAttribute(U,X).applyMatrix4(L),a.fromBufferAttribute(N,X).applyMatrix3(F).normalize(),t.push(o.x,o.y,o.z),n.push(a.x,a.y,a.z),e.push(A.r,A.g,A.b),s.push(S?1:0)}}function l(x,m,d,M,_,v,b,T=0,C=!1){c(Ex,x,m,d,M,_,v,b,0,0,T,C)}function u(x,m,d,M,_,v,b=1,T=9){c(Ge(b,T),x,m,d,M,_,v,_)}function f(x,m,d,M,_,v=!1){c(wx,x,m,d,M,_,_,_,0,0,0,v)}function p(x,m,d,M,_){r.push({x:m,y:d,z:M,r:_,c:new Ft(x)})}function h(x,m,d,M){const _=new sr;for(let b=0;b<10;b++){const T=Os/2+b*Os/5,C=M*(b%2?.54:1);_[b?"lineTo":"moveTo"](Sx(T)*C,bx(T)*C)}_.closePath();const v=new to(_,{depth:M*.19,bevelEnabled:!0,bevelThickness:M*.1,bevelSize:M*.075,bevelSegments:2});c(v,"#ff9e13",x,m,d-M*.1,1,1,1),c(new Wr(_),"#ffdd38",x,m,d+M*.199,1,1,1,0,0,0,!0),c(new Wr(_),"#fff5a1",x,m,d+M*.21,.72,.72,1,0,0,0,!0),p("#ffbc29",x,m,d+M*.32,M*4.6)}i({block:l,pole:u,part:c,ball:f,glow:p,star:h});let g=new ie;return g.setAttribute("position",new Ot(t,3)),g.setAttribute("color",new Ot(e,3)),g.setAttribute("normal",new Ot(n,3)),g.setAttribute("lit",new Dp(s,1)),{geo:g,lights:r}}function ef(i){return ue(({block:t,glow:e})=>{const n=i?.37:2.19,s=i?.72:1.52,r=i?"#ff7720":"#7430e1";for(let o of[-1,1])t(Jn,o*4.99,1.37,0,.28,2.75,.34),t(r,o*4.99,2.87,0,.34,.37,.44,0,!0),e(r,o*4.99,2.98,.24,1.6);t(Jn,0,n,0,10,s,.48),t(r,0,n,.25,10,s-.16,.08,0,!0);for(let o=-4;o<=4;o+=1.6)for(let a of[-1,1])t("#fffde3",o+a*.2,n,.31,.57,.16,.05,a*(i?-.62:.62),!0);for(let o of[-1,1])t("#fff2a1",0,n+(s/2-.04)*o,.27,9.7,.052,.04,0,!0);e(r,0,n,.45,3.4)})}const Ax={boost:"#ff6828",magnet:"#fc377f",prism:"#ad57ff",shield:"#00cbff"};function ko(i){return ue(({block:t,part:e,glow:n})=>{const s=Ax[i],r=l=>new Wr(new sr(l.map(([u,f])=>new dt(u,f)))),o=(l,u,f,p)=>e(l,u,0,0,f,p,p,1,0,0,0,!0);e(Ge(1,8),Jn,0,0,0,.81,.23,.81,Os/2,0,Os/8),o(new kr(.77,8,Os/8),s,.13,1),o(new kr(.66,8,Os/8),Jn,.14,1);const a={shield:[[0,.48],[.41,.31],[.34,-.18],[0,-.51],[-.34,-.18],[-.41,.31]],boost:[[.12,.54],[-.41,-.06],[-.08,-.06],[-.2,-.55],[.41,.14],[.08,.14]],prism:[[0,.51],[.43,0],[0,-.51],[-.43,0]],magnet:[[-.39,.39],[-.17,.39],[-.17,-.14],[0,-.25],[.17,-.14],[.17,.39],[.39,.39],[.39,-.23],[.2,-.42],[-.2,-.42],[-.39,-.23]]}[i],c=r(a);if(o(c,"#fffdf8",.16,1.08),o(c,i==="boost"?"#ffe648":s,.18,.82),(i==="prism"||i==="shield")&&o(r([[0,.29],[.21,0],[0,-.29]]),"#fffaff",.19,1),i==="magnet")for(const l of[-1,1])t("#ffffff",l*.287,.34,.21,.245,.16,.04,0,!0);n(s,0,0,-.3,4.1)})}function nf(i){return ue(({block:t,glow:e,star:n})=>{for(let s of[-1,1]){for(let r=0;r<2;r++){const o=(5.28+r*.47)*s;t(Jn,o,2.4,0,.45,5.5,.48),t(r?"#23fded":"#ffcc3f",o,2.45,.25,.19,4.92,.08,0,!0)}t(Jn,s*4.68,5.36,0,2.38,.78,.61,-.72*s),t("#88fbff",s*4.68,5.36,.33,2.45,.21,.06,-.72*s,!0),e("#00fff5",s*5,4.8,.35,3)}if(t(Jn,0,6,0,8.38,.78,.62),t("#29fff1",0,6,.32,8.38,.2,.06,0,!0),n(0,6.05,.49,.77),i)for(let s=-12;s<=12;s++)for(let r=0;r<2;r++)t((s+r)%2?Jn:uh,s*.39,5.08-r*.39,0,.39,.39,.09)})}function Rx(){return{reward:ue(({star:i})=>i(0,0,0,.56)),beam:ef(!1),hurdle:ef(!0),portal:nf(!1),finish:nf(!0),shield:ko("shield"),boost:ko("boost"),prism:ko("prism"),magnet:ko("magnet"),marker:ue(({block:i})=>{i(Jn,0,.31,0,.25,.68,.28),i("#fcfeff",0,.57,0,.28,.13,.31,0,!0),i("#00edff",0,.42,0,.265,.17,.295,0,!0)}),obstacle:ue(({block:i,glow:t,ball:e})=>{for(let n of[-1,1])i(Jn,.87*n,.61,0,.2,1.32,.22),i(Tx,.87*n,.13,0,.38,.26,.85),e("#ff301a",.87*n,1.35,0,.123,!0),t("#ff3423",.87*n,1.35,.09,.9);i("#c9272c",0,.84,0,2.43,.69,.23,0,!0);for(let n=-.95;n<1.2;n+=.47)i("#fffcf5",n,.84,.12,.2,.72,.018,-.41,!0);i(uh,0,1.197,0,2.52,.09,.31)})}}function Cx(){const i=Ke(6732),t=64,e=new Uint8Array(t**3);for(let s=4;s<=t;s*=2){const r=Float32Array.from({length:s**3},()=>i()),o=128*(4/s),a=s-1,c=Array.from({length:t},(l,u)=>{const f=u*s/t%1;return f*f*(3-2*f)});for(let l=0,u=0;l<t;l++){const f=Math.floor(l*s/t),p=s*s*f,h=s*s*(f+1&a);for(let g=0;g<t;g++){const x=Math.floor(g*s/t),m=s*x,d=s*(x+1&a),M=_=>((1-c[g])*r[p+m+_]+c[g]*r[p+d+_])*(1-c[l])+((1-c[g])*r[h+m+_]+c[g]*r[h+d+_])*c[l];for(let _=0;_<t;_++,u++){const v=Math.floor(_*s/t);e[u]+=Math.round(o*((1-c[_])*M(v)+c[_]*M(v+1&a)))}}}}const n=new Pf(e,t,t,t);return n.format=Jr,n.wrapS=n.wrapT=n.wrapR=js,n.minFilter=n.magFilter=on,n.needsUpdate=!0,n}const Is=Ke(572),Px=Uint8Array.from({length:256*256},()=>Math.floor(256*Is())),Hn=new Qr(Px,256,256,Jr);Hn.wrapS=Hn.wrapT=js;Hn.generateMipmaps=!0;Hn.minFilter=pi;Hn.magFilter=on;Hn.needsUpdate=!0;const io=`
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
 }`;function Lx(i,t,e){const n={...e,mistMap:{value:Hn},time:{value:0},volume:{value:Cx()}},s=new de(new Fi(2200,40,20),new Ne({side:Je,depthWrite:!1,uniforms:n,vertexShader:`varying vec3 ray;
     void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
     varying vec3 ray;
     ${io}
     uniform float time;
     uniform highp sampler3D volume;
     const int samples=${t?14:32};
     uniform vec3 lightDir,horizon;
     uniform int sector;
     ${Mx}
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
       bool dusk=sector==2;
       vec3 zenith=dusk?vec3(.068,.056,.247):vec3(.028,.243,.568);
       vec3 blue=mix(horizon,zenith,1.-exp(-(dusk?3.22:5.24)*v.y));
       if(dusk)blue+=vec3(.49,.045,.069)*exp(-11.*abs(v.y-.139));
       if(sector==1)blue=mix(horizon,deepSpace(v,true),smoothstep(0.,.12,v.y));
       blue+=smoothstep(.0,.12,v.y)*vec3(1.,.66,.24)*(.35*sunGlow+.32*pow(sun,100.));
       vec3 glare=vec3(1.,.76,.395)*(.59*pow(sun,400.)+2.2*pow(sun,5600.));
       if(v.y<.014)return blue;
       if(dusk)glare+=vec3(1.,.77,.51)*(1.-smoothstep(.042,.044,length(lightDir-v)));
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
           if(dusk)lit=mix(vec3(.153,.109,.267),vec3(1.24,.628,.348),visibility)+vec3(.61,.287,.135)*scatter;
           if(sector==1)lit*=vec3(.105,.195,.38);
           float opacity=1.-exp(-(sector==1?.012:.068)*f*stepLen);
           cover+=vec4(lit,1.)*opacity*(1.-cover.a);
           if(cover.a>.99)break;
         }
         p+=v*stepLen;
       }
       vec3 c=blue*(1.-cover.a)+cover.rgb;
       if(sector==1)glare=vec3(0.);
       c+=glare*(1.-.86*cover.a);
       return mix(blue,c,smoothstep(.015,.126,v.y)*exp(-entry*.00004));
     }
     void main(){
       vec3 v=normalize(ray);
       vec3 col;
       if(sector==3)col=deepSpace(v,false);
       else if(v.y>0.)col=atmosphere(v);
       else if(sector<2)col=horizon;
       else{
         col=undercast(v);
         if(sector==2)col=mix(horizon,col*vec3(.97,.497,.548),smoothstep(0.,.22,-v.y));
       }
       gl_FragColor=vec4(col,1.);
     }`}));s.renderOrder=90,i.add(s);const r=new ee,o=new Qc(new Bi,new Ne({transparent:!0,depthWrite:!1,uniforms:n,vertexShader:`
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
     uniform vec3 horizon;
     varying vec2 v;
     varying vec3 samplePos;
     varying float fade;
     void main(){
       float n=.73*texture(volume,samplePos).r+.27*texture(volume,samplePos*3.54).r;
       float a=smoothstep(.235,.61,n-2.7*dot(v,v));
       vec3 c=mix(vec3(.65,.749,.875),vec3(1.,.995,.975),n+v.y*.95);
       gl_FragColor=vec4(c*horizon*1.08,a*fade*.64);
     }`}),t?39:100);for(let a=0;a<o.count;a++)r.makeScale(170+Is()*255,32+Is()*128,1).setPosition(Is()*1060,Is()**2*150-9,Is()*1060),o.setMatrixAt(a,r);return o.frustumCulled=!1,o.renderOrder=-1,i.add(o),(a,c)=>{o.visible=n.sector.value!==3,s.position.copy(a.position),n.time.value=c}}const{PI:rl,sin:_n,cos:In}=Math,rc=2*rl,li=11253454,Vo=15131612,mr=1910072,Cs=2506337,Un=4608364,gr=16554041,Ps=8452863,Ho=16737588;function sf(i,t,e){const n=Ke(7511+91*t+i*913),s=[],r=[],o=[],a=[],c=new wn;function l(m,d,M,_,v,b,T,C,w=0,y=0){const S=new Ft(d),A=m.attributes.position,L=s.length/3,F=_n(y),U=In(y);for(let N=0;N<A.count;N++){const O=A.getX(N)*b,X=A.getZ(N)*C;s.push(M+U*O+F*X,_+A.getY(N)*T,v+U*X-F*O),r.push(S.r,S.g,S.b),o.push(w)}for(let N=0;N<(m.index?m.index.count:A.count);N++)a.push(L+(m.index?m.index.getX(N):N))}const u=(...m)=>l(c,...m);function f(m,d,M,_,v,b,T=8,C=0,w=1){l(new Vn(w,1,1,T),m,d,M,_,v,b,v,C)}function p(m,d,M,_,v){l(new Bn(M,_,5,e?48:22).rotateX(rl/2),m,0,d,0,1,.54,1,v)}if(i===1){let m=function(d,M,_,v,b,T){const C=new Vn(.64,1,1,T,4),w=C.attributes.position;for(let y=0;y<w.count;y++){const S=w.getX(y),A=w.getZ(y),L=w.getY(y)+.5,F=1-.19*(.78+S*.65+A*.63);w.setXYZ(y,S+L*b+.111*_n(8*A+L*5),L*F-.05+.039*In(9*S+L*11),A+.068*_n(S*9+L*5))}l(C,9951997,d,0,M,_,v,_)};var g=m;m(0,0,.64,1,.22,8);for(let d=0;d<(e?13:7);d++){const M=d*2.397,_=.15+.19*n(),v=.51+.217*n();m(In(M)*v,_n(M)*v,_,.17+.66*n(),n()*.62-.4,5)}}else if(i===2){let m=function(d,M,_,v,b,T){const C=.96*_;if(u(b,d,(v-.53)*.5,M,_,v+.53,C,1,T),u(mr,d,v-.011,M,_*1.064,.044,C*1.064,0,T),u(li,d,v+.019,M,_*1.08,.018,C*1.08,0,T),u(Un,d,v+.038,M,_*.61,.035,_*.55,0,T),!e)return;const w=_n(T),y=In(T);for(const S of[-1,1])for(const A of[-1,1]){const L=d+.49*(S*y*_+A*w*C),F=M+.49*(A*y*C-S*w*_);u(Un,L,v*.5,F,.046*_,v,.046*_,0,T),u(t%3?gr:Ps,L,v*.824,F,.053*_,v*.175,.053*_,2,T)}u(gr,d,v-.038,M,_*1.02,.008,C*1.02,2,T)};var x=m;if(t===0||t===3){f(Cs,0,.28,0,.357,1.15,t===3?6:16,1,.57);for(let d=0;d<5;d++){const M=.565+.068*d;f(Un,0,M,0,.285-.019*d,.021,12),f(d===4?Ho:li,0,M+.015,0,.281-.019*d,.007,12,2)}f(li,0,.861,0,.139,.133,8,0,.35)}else if(t===2){for(const d of[-1,1])m(.196*d,0,.274,.765+.111*d,Cs,0),u(gr,.196*d,.61,.14,.036,.162,.014,2);u(Vo,0,.541,0,.527,.056,.161),f(mr,0,.737,0,.025,.373,6)}else m(0,0,.537,.835,t%2?Cs:Un,0);if(f(Un,0,.922,0,.025,.155,6),f(Ho,0,1,0,.018,.014,6,2),t%2===1&&(f(Un,0,.689,0,.587,.041,12,0,.84),f(mr,0,.669,0,.51,.069,12,1),p(Ps,.709,.551,.011,2),e)){p(li,.657,.492,.035,0);for(let d=0;d<12;d++){const M=rc*d/12;u(d%3?li:Ho,.49*_n(M),.723,.49*In(M),.097,.023,.049,d%3?0:2,M)}}for(let d=0;d<8;d++){const M=d*rc/8,_=.605+.149*n(),v=.149+.179*n(),b=.15+.412*n();(t+d)%4===0?f(Cs,In(M)*_,b*.5,_n(M)*_,v*.6,b,8,1,.68):m(In(M)*_,_n(M)*_,v,b,[Cs,Un,li][(t+d)%3],-M)}if(e)for(let d=0;d<9;d++){const M=d*rc/9+.24;u(mr,In(M)*.89,.007,_n(M)*.89,.143,.236,.189,1,-M)}}else if(t%3!==1)for(let m=0;m<(e?9:4);m++){const d=m===0?.56:.092+.18*n(),M=m*2.393,_=new eo(1,m===0?e?3:1:0),v=_.attributes.position;for(let C=0;C<v.count;C++){const w=v.getX(C),y=v.getY(C),S=v.getZ(C),A=.824+.15*_n(w*6+y*8+t)+.133*In(S*9+y*4-t)+.037*_n(S*22+w*17);v.setXYZ(C,w*A,y*A,S*A)}const b=m===0?0:.65*In(M),T=m===0?0:.65*_n(M);l(_,t%2?9471365:7833003,b,m===0?.492:.17+.68*n(),T,d,d*.63,d,6)}else{f(Un,0,.492,0,.126,.717,12,1),f(Vo,0,.492,0,.182,.29,12);for(const d of[-1,1])f(mr,0,.492+d*.181,0,.192,.062,12,1),f(Ps,0,.492+d*.22,0,.154,.013,12,2),f(li,0,.492+d*.339,0,.165,.112,12,0,d>0?.59:1.37),f(gr,0,.492+d*.435,0,.029,.118,6),f(Ps,0,.492+d*.492,0,.026,.019,6,2);p(Vo,.492,.747,.064,3),p(Ps,.492+.017,.785,.012,4),p(Un,.492-.061,.745,.028,3);for(let d=0;d<8;d++){const M=d*rl/4,_=_n(M),v=In(M);u(Un,.44*_,.492,.44*v,.068,.024,.588,3,M),u(d%2?Vo:gr,.752*_,.492,.752*v,.198,.093,.144,3,M),u(Ps,.829*_,.492,.829*v,.146,.023,.013,4,M),e&&(u(Cs,.742*_,.492+.056,.742*v,.164,.023,.095,5,M),u(li,.472*_,.492+.026,.472*v,.021,.029,.475,3,M),u(Ho,.775*_,.492+.08,.775*v,.023,.018,.025,4,M))}for(const d of[-1,1]){u(li,.513*d,.492+.272,0,1.012,.013,.028);for(const M of[-1,1])u(Un,.672*d,.492+.272,.168*M,.648,.014,.306),u(2507684,.672*d,.492+.282,.168*M,.626,.008,.28,5)}}const h=new ie;return h.setAttribute("position",new Ot(s,3)),h.setAttribute("color",new Ot(r,3)),h.setAttribute("facility",new Ot(o,1)),h.setIndex(a),h.computeVertexNormals(),h}function Dx(i,t,e){const n=new Jf({vertexColors:!0,flatShading:!0}),s=[],r=[];for(let o=0;o<6;o++)s.push(sf(i,o,!1)),r.push(sf(i,o,!0));return n.customProgramCacheKey=()=>String(i),n.onBeforeCompile=o=>{Object.assign(o.uniforms,e,{clock:t,mistMap:{value:Hn}}),o.vertexShader=`attribute float facility;varying float type;varying vec3 site,local;uniform float clock;
`+o.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    type=facility;local=position;
    if(facility==3.||facility==4.||(facility==5.&&position.y<.63)){
     float a=clock*.23;
     transformed.xz=mat2(cos(a),sin(a),-sin(a),cos(a))*transformed.xz;
    }
   `).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
site=(modelMatrix*vec4(transformed,1.)).xyz;`),o.fragmentShader=`
   ${io}
   varying float type;
   varying vec3 site,local;
   uniform float clock;
   uniform vec3 lightDir,horizon;
  `+o.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 eye=normalize(vViewPosition);
   vec3 n=inverseTransformDirection(normal,viewMatrix);
   float rim=pow(1.-max(0.,dot(eye,normal)),3.);
   ${i===1?`
    if(site.y<7.)discard;
    float vein=swells(site.xy*.075+site.z*.044);
    float cut=plume(vec2(1.2*site.x+site.z,site.y*.04));
    float fissure=1.-smoothstep(.005,.054,abs(vein-.47));
    float shelf=smoothstep(.08,.86,n.y+.28*vein);
    float deep=1.-smoothstep(9.,126.,site.y);
    outgoingLight*=.41+vein*.37+.28*cut;
    outgoingLight+=vec3(.022,.415,.695)*(.19+rim+.44*fissure+.71*deep)*(.34+.66*cut);
    outgoingLight=mix(outgoingLight,vec3(.57,.789,1.)*(.45+.58*vein),shelf);
    outgoingLight+=vec3(.085,.35,.68)*pow(max(0.,dot(reflect(-normalize(cameraPosition-site),n),lightDir)),18.);
   `:`
    float feature=floor(type+.5);
    if(feature==6.){
     float dust=swells((site.xy+site.z*.481)*.43);
     float ore=swells(site.xz*.13+.03*site.y);
     outgoingLight*=.25+.93*dust+.41*ore;
     outgoingLight+=vec3(.031,.32,.66)*smoothstep(.68,.85,ore)*smoothstep(.44,.75,dust);
    }
    if(feature==1.){
     vec2 f=vec2((local.x+local.z)*18.,site.y*.208);
     float lights=textureLod(mistMap,floor(f)*.0148,0.).r;
     vec2 border=abs(fract(f)-.5);
     vec2 aa=clamp(fwidth(f),.006,.4)*.62;
     vec2 pane=1.-smoothstep(vec2(.386,.219)-aa,vec2(.386,.219)+aa,border);
     float lit=step(.536,lights)*pane.x*pane.y*step(abs(n.y),.5);
     float fade=1.-smoothstep(.32,.85,max(fwidth(f).x,fwidth(f).y));
     vec3 reflected=reflect(-normalize(cameraPosition-site),n);
     outgoingLight+=horizon*(.035+.162*smoothstep(-.25,.86,reflected.y));
     outgoingLight+=vec3(1.,.48,.135)*pow(max(0.,dot(reflected,lightDir)),18.);
     outgoingLight+=mix(vec3(.35,.84,1.),vec3(1.,.688,.318),step(.61,lights))*lit*fade*.82;
    }
    if(feature==2.||feature==4.)outgoingLight=diffuseColor.rgb*1.64;
    if(feature==5.){
     vec2 grid=fract(local.xz*vec2(16.,22.));
     outgoingLight+=vec3(.22,.382,.761)*(1.-step(.076,min(grid.x,grid.y)));
    }
    outgoingLight+=vec3(.044,.05,.082)*rim;
   `}
   #include <opaque_fragment>`).replace("#include <fog_fragment>",`
   #include <fog_fragment>
   ${i===2?"if(site.y<54.)gl_FragColor.rgb=mix(undercast(normalize(site-cameraPosition))*vec3(.97,.497,.548),gl_FragColor.rgb,smoothstep(-4.,54.,site.y));":""}
  `)},{fine:r,coarse:s,material:n}}function Ix(i,t,e){const n=t?10:16,s=t?36:76,r=(n+1+6)*2*s,o=new ie,a=new be(new Float32Array(r*3),3),c=new be(new Float32Array(r*3),3);o.setAttribute("position",a),o.setAttribute("stream",c),o.setIndex(new Ml(r*3,1));const l=new Ne({uniforms:{clock:e,mistMap:{value:Hn}},transparent:!0,depthWrite:!1,side:Fe,vertexShader:`
   attribute vec3 stream;
   varying vec3 st;
   varying float fade;
   void main(){
    st=stream;
    vec4 p=modelViewMatrix*vec4(position,1.);
    fade=1.-smoothstep(${t?410:640}.,${t?560:820}.,-p.z);
    gl_Position=projectionMatrix*p;
   }`,fragmentShader:`
   ${io}
   uniform float clock;
   varying vec3 st;
   varying float fade;
   void main(){
    vec2 v=st.xy;
    float t=clock*.94;
    float x=v.x+.052*sin(v.y*11.+t*3.)*v.y;
    float fall=swells(vec2(9.*x,v.y*8.7-t*2.4));
    float silk=plume(vec2(36.*x,21.*v.y-t*5.3));
    float spray=plume(vec2(21.*v.x,64.*v.y-10.*t));
    vec3 c;
    float a;
    if(st.z<.5){
     float rim=1.-smoothstep(.59,1.16,abs(x)+.45*(fall-.53));
     float foam=smoothstep(.19,.89,.66*fall+.33*silk+.15*spray+.13*cos(x*13.)+.093*v.y);
     c=mix(vec3(.04,.43,.54),vec3(.94,1.02,1.08),foam);
     a=rim*smoothstep(.01,.68,foam+.43*(1.-v.y)+.23*spray)*.91*smoothstep(.016,.19,v.y);
    }else{
     float d=length(vec2(v.x,2.*v.y-1.));
     if(st.z<1.5){
      float ripple=cos(36.*d-5.*clock+fall*4.);
      c=vec3(.56,.94,1.);
      a=(1.-smoothstep(.24,1.,d))*(.74+.31*ripple);
     }else{
      float mist=swells(3.6*v-vec2(t*.17,t));
      c=vec3(.82,.973,1.);
      a=(1.-smoothstep(.19,1.13,d+.41*v.y+.74*(mist-.5)))*.85;
     }
    }
    gl_FragColor=vec4(c,a*fade);
   }`});l.forceSinglePass=!0;const u=new de(o,l);u.frustumCulled=!1,u.renderOrder=-2,u.layers.enable(1),i.add(u);const f=new D;let p=0,h=0;function g(){p=h=0}function x(M,_,v,b,T,C,w){for(const y of[-1,1])a.setXYZ(p,M+b*y,_,v+T*y),c.setXYZ(p++,y,C,w);if(C>0){const y=p-4;o.index.array.set([y,y+1,y+2,y+1,y+3,y+2],h),h+=6}}function m(M,_,v,b){if(b>(t?690:940)||p>=r||M.scale.y<76||M.scale.x<39)return;const{x:T,z:C}=M.position,w=T===164&&C===-295,y=T===-196&&C===-292;if(!w&&!y&&_%4!==0&&!(T===-126&&C===-116))return;const S=w?2.84:y?.85:T===-126?.59:_*1.47+M.rotation.y*.71,A=t?32:64,L=Math.round((S+M.rotation.y)*A/(Math.PI*2))%A;f.fromBufferAttribute(v.attributes.position,13*A+L).applyMatrix4(M.matrix);const F=Math.cos(S),U=Math.sin(S),N=M.scale.x,O=Math.max(6,N*(w?.239:.18)),X=f.y+2.3;let k,rt;for(let gt=0;gt<=n;gt++){const _t=gt/n,Bt=N*(-.135+.58*(1-Math.exp(-_t*4.8))+.077*_t);k=f.x+F*Bt,rt=f.z+U*Bt;const Wt=O*(1-.25*Math.sin(_t*2.91)+.32*_t*_t);x(k,X-(X-6.7)*_t*_t,rt,U*Wt,-F*Wt,_t,0)}const ct=O*2.15;x(k,7.14,rt-ct,ct,0,0,1),x(k,7.14,rt+ct,ct,0,1,1);for(const gt of[0,Math.PI*.5]){const _t=ct*Math.cos(gt),Bt=ct*Math.sin(gt);x(k,5.2,rt,_t,Bt,0,2),x(k,7+ct*1.25,rt,_t*1.5,Bt*1.5,1,2)}}function d(){u.visible=p>0,o.setDrawRange(0,h);for(const M of[a,c,o.index])M.needsUpdate=!0}return{begin:g,add:m,end:d}}const Kn=175,ol=12,Sn=64,{sin:Ve,cos:$e,PI:fn,floor:dn,hypot:fh,max:Qn,min:$o}=Math,hh=(i,t)=>2*fn*(t%i)/i,oa=Array.from({length:ol},(i,t)=>{const e=Ke(2271+t*157),n=Array.from({length:12},()=>e()*fn*2),s=[];for(let r=0;r<Sn;r++){const o=hh(Sn,r);let a=.99+(.14+.09*(t%4))*$e(2*o+n[1])+.12*Ve(3*o+n[2]);for(let c=4;c<12;c++)a+=.31*$e(o*c+n[c])/c;s.push(Qn(.46,a-.17*e()**3))}return s});function dh(i,t,e,n){if(n>0&&n<4){const u=Ke(Math.imul(i,73856093)^Math.imul(t,19349663)^n*781187),f=i>=-1&&i<=0&&t>=-4&&t<=0,p=n===3?.48:n===2?.035:.19;if(!f&&u()<p)return;const h=f?(i===0?1:-1)*(113+u()*37):(i+.26+u()*.48)*Kn,g=(t+.21+u()*.58)*Kn;let x=68+u()*183;f&&(x=t===-2?i===0?213:169:t===-1?105:93+u()*91);const m=(f?41:32)+u()*(f?21:54);return e(h,g,x,m,dn(u()*6),u()*2*fn)}const s=Ke(Math.imul(i,73856093)^Math.imul(t,19349663)^56991),r=(i+.21+s()*.58)*Kn,o=(t+.2+s()*.6)*Kn,a=$e(i*.77+t*.44)+.51*Ve(t*.61-i*.57),c=Qn(52,75+112*s()+58*a),l=29+s()*36+(i>=-1&&i<=0&&t>=-4&&t<=0?45:80)*Qn(0,.3+a*.46);if(i===-1&&t===-1)return e(-126,-116,133,50,3,.2),e(-162,-142,98,70,0,.6);if(i===0&&t===-1)return e(116,-99,85,61,1,2.1);if(i===-1&&t===-2)return e(-168,-283,87,85,6,.72),e(-196,-292,144,53,10,.21);if(i===0&&t===-2)return e(164,-295,195,67,5,1.37),e(125,-251,115,37,6,.9),e(217,-244,147,62,7,.81);if(t===-3&&i===0)return e(143,-429,92,82,0,.36),e(175,-385,141,62,5,1.19);if(t===-3&&i===-1)return e(-158,-460,154,74,2,1.06),e(-115,-445,92,58,8,.23);if(!(s()<.18)&&(e(r,o,c,l,dn(s()*ol),s()*2*fn),s()<.63)){const u=2*fn*s();e(r+l*.95*$e(u),o+l*.95*Ve(u),Qn(41,c*(.43+s()*.77)),l*(.28+s()*.52),dn(s()*ol),u)}}function Ux(i,t,e=0){let n=0;const s=dn(i/Kn),r=dn(t/Kn);function o(a,c,l,u,f,p){const h=i-a,g=t-c;if(e>0&&e<4){h*h+g*g<(u*(e===1?1.21:1.08)+4)**2&&(n=Qn(n,l+3));return}if(h*h+g*g>(u*2.07+5)**2)return;const x=(Math.atan2(g,h)+p+2*fn)*Sn/(2*fn),m=oa[f],d=dn(x)%Sn,M=Qn(m[d],m[(d+1)%Sn],m[(d+Sn-1)%Sn]);fh(h,g)<(M*1.15+.1)*u+4&&(n=Qn(n,l*1.12+12))}for(let a=s-2;a<=s+2;a++)for(let c=r-2;c<=r+2;c++)dh(a,c,o,e);return n}function rf(i,t){const e=t===2,n=t===0,s=Ke(971+i*2371),r=oa[i],o=[],a=[],c=[],l=Sn>>2-t,u=n?[[-1,1.22],[.2,1.04],[.62,.95],[.89,.91],[.94,.9],[.98,.81],[1,.6],[1,.24],[1,.001]]:[[-1,1.22],[0,1.13],[.2,1.04],[.33,1.08],[.36,1],[.47,1.02],[.62,.95],[.67,1],[.7,.96],[.77,.95],[.89,.91],[.92,.94],[.94,.9],[.966,.88],[.98,.81],[.997,.71],[1,.6],[1,.48],[1,.36],[1,.24],[1,.12],[1,.001]],f=2*fn*s(),p=s()*.16-.08;function h(A,L){return .056*Ve(A*3.2+f)*$e(4*L-1.5)+.021*Ve(9*A+L*5+f)+.009*Ve(13*L-A*6)-(.043+.045*(i%5))*(1-$e(2.3*A+f+.56*L))*.5}const g=(A,L)=>En.smoothstep(Ve(A*9+f)+$e(L*7),-1.2,.28),x=(A,L)=>A*l+L%l;for(let A=0;A<u.length;A++){const[L,F]=u[A];for(let U=0;U<l;U++){const N=hh(l,U),O=U*Sn/l,X=r[O]-.5*(r[(O+Sn-2)%Sn]+r[(O+2)%Sn]),k=.063*Ve(N*14+L*9.3)+.045*$e(N*5+L*12.7),rt=(.98-L)*(.12*$e(f)+.07*Ve(3*N+f)),ct=F*(r[O]+(L<.98?k+rt:0)),gt=$e(N)*ct,_t=Ve(N)*ct,Bt=.021*Ve(2*N+f)+.012*$e(7*N+f),Wt=L+h(gt,_t)*En.smoothstep(L,0,.96)+(L<.95?Bt:0);o.push(gt+$o(0,L-.98)*p,Wt,_t);const jt=.31+X*2.49+.21*Ve(f+N*13)+.19*s()+k;if(a.push(L<.95?Qn(.07,jt):.88-.64*g(gt,_t),En.smoothstep(L,.94,1),0),A>0){const tt=x(A-1,U),it=x(A-1,U+1),$=x(A,U),st=x(A,U+1);c.push(tt,$,it,it,$,st)}}}const m=new ha(new D,new D(0,-1,0)),d=new D,M=new D,_=new D,v=new D;function b(A,L,F){m.origin.set(A,2,L);const U=dn(F*l/(2*fn));for(let N=u.length-2;N>=0&&u[N][0]>.9;N--){const O=6*(N*l+U);for(let X=O;X<O+6;X+=3)if(M.fromArray(o,c[X]*3),_.fromArray(o,c[X+1]*3),v.fromArray(o,c[X+2]*3),m.intersectTriangle(M,_,v,!1,d))return d.y-.004}}const T=Array(o.length/3*2).fill(0),C=Array(o.length/3).fill(0),w=Ke(673+i*47),y=425+dn(w()*230);for(let A=0;A<y;A++){const L=w()*2*fn,F=Math.sqrt(w())*.757*r[dn(L*Sn/(2*fn))],U=$e(L)*F,N=Ve(L)*F,O=.053+.058*w(),X=.1+.76*w(),k=Ve(U*8)+$e(N*12)+i*.1>1.6*w()-.4,rt=(k?.52:.8)*O;if(g(U,N)<.13||A%(n?8:e?1:2))continue;const ct=b(U,N,L);if(ct===void 0)continue;const gt=k?.25:.75;for(let _t=0;_t<(n?1:2);_t++){const Bt=o.length/3,Wt=L+_t*fn*.5,jt=rt*$e(Wt),tt=rt*Ve(Wt);for(let it of[-1,1])o.push(U+jt*it,ct,N+tt*it,U+jt*it,ct+O,N+tt*it),a.push(X,.03,k?1:.7,X,1,k?1:.7),T.push(gt+it*.23,.02,gt+it*.23,.993),C.push(0,O);c.push(Bt,Bt+1,Bt+2,Bt+2,Bt+1,Bt+3)}}const S=new ie;return S.setAttribute("uv",new Ot(T,2)),S.setAttribute("tip",new Ot(C,1)),S.setAttribute("position",new Ot(o,3)),S.setAttribute("color",new Ot(a,3)),S.setIndex(c),S.computeVertexNormals(),S}function Nx(){const t=new Uint8Array(524288),e=Ke(3788);function n(r,o,a,c){for(let l=Qn(0,dn(o-a));l<$o(256,o+a);l++)for(let u=Qn(0,dn(r-a));u<$o(256*2,r+a);u++){const f=(u-r)**2+(l-o)**2;if(f>a*a)continue;const p=$o(255,c*(.73+.27*e()-.26*f/(a*a))),h=(l*256*2+u)*4;t[h]=t[h+1]=t[h+2]=p,t[h+3]=255}}n(0,0,9,680);for(const r of[128,384])for(let o=0;o<233;o++)n(r,o,1+(242-o)*.013,82);for(let r=0;r<161;r++){const o=51+r*1.17,a=(229-o)*(.11+.44*e())+4,c=r%2?1:-1,l=144+145*e(),u=.67*e()-.6;for(let f=0;f<a;f+=1.5){const p=o+(u+.26*f/a)*f,h=(.32+.68*(1-f/a))*(4+6*e());n(128+c*f,p,h,l*.77);for(let g=0;g<9;g++)n(128+c*(f+h*e()),p+1.9*h*e(),1.6*e()+.6,l)}}for(let r=0;r<72;r++){const o=e()*fn*2,a=Math.sqrt(e()),c=384+82*a*$e(o),l=149+77*a*Ve(o),u=8+21*e(),f=122+167*e();n(c,l,u*.85,f*.59);for(let p=0;p<80;p++){const h=e()*fn*2,g=u*Math.sqrt(e());n(c+g*$e(h),l+g*Ve(h),1+4*e(),f*(1+.49*Ve(h)))}}const s=new Qr(t,256*2,256);return s.generateMipmaps=!0,s.magFilter=on,s.minFilter=pi,s.needsUpdate=!0,s}function ph(i){i.vertexShader=`attribute float tip;
`+i.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   float stature=clamp(2.16*length(modelMatrix[0].xyz),74.,145.);
   transformed.y+=tip*(stature/length(modelMatrix[1].xyz)-1.);
 `)}function Fx(i,t){const n=Ke(703),s=Float32Array.from({length:256*256},()=>n()),r=new Uint8Array(256*256*4);function o(l,u,f){const p=l/f,h=dn(p),g=p-h,x=u/f,m=dn(x),d=x-m,M=m*256,_=(m+1)%(256/f)*256,v=(h+1)%(256/f);return(s[M+h]*(1-g)+s[M+v]*g)*(1-d)+(s[_+h]*(1-g)+s[_+v]*g)*d}for(let l=0;l<256*256;l++){const u=l%256,f=dn(l/256),p=o(u,f,32)*.43+o(u,f,16)*.31+o(u,f,8)*.26,h=o(u,f,4)*.48+o(u,f,2)*.32+s[l]*.2;r[4*l]=255*p,r[4*l+1]=255*h,r[4*l+2]=255*Math.abs(2*p+.68*h-1.34)*.72,r[4*l+3]=255*s[l]}const a=new Qr(r,256,256);a.wrapS=a.wrapT=js,a.generateMipmaps=!0,a.magFilter=on,a.minFilter=Gd,a.needsUpdate=!0;const c=new Jf({vertexColors:!0,map:Nx(),alphaTest:.34,alphaToCoverage:!0,side:Fe});return c.onBeforeCompile=l=>{ph(l),Object.assign(l.uniforms,i,{clock:t}),l.uniforms.mistMap={value:Hn},l.uniforms.stoneNoise={value:a},l.vertexShader=`varying vec3 ridgePoint;
`+l.vertexShader.replace("#include <worldpos_vertex>",`
     #include <worldpos_vertex>
     ridgePoint=(modelMatrix*vec4(transformed,1.)).xyz;
   `),l.fragmentShader=`
     ${io}
     varying vec3 ridgePoint;
     uniform sampler2D stoneNoise;
     uniform int sector;
     uniform float clock;
     vec4 field(vec2 p){return texture2D(stoneNoise,p);}
   `+l.fragmentShader.replace("#include <color_fragment>",`
     vec3 p=ridgePoint;
     vec3 weights=pow(abs(normalize(cross(dFdx(p),dFdy(p)))),vec3(3.));
     weights/=dot(weights,vec3(1.));
     vec4 wide=field(p.xz*.009+.00044*p.y);
     float snow=smoothstep(168.,193.,p.y+wide.r*27.+10.*sin(p.x*.021)+11.*wide.g);
     if(sector==0)snow*=.042;
     vec3 tint;
     float relief=.0;
     if(vColor.b>.5){
       tint=mix(vec3(.005,.046,.031),vec3(.086,.31,.056),vColor.r);
       if(vColor.b<.8)tint*=vec3(1.71,1.04,.76);
       tint=mix(tint,vec3(.59,.73,.88),snow*smoothstep(.58,1.,vColor.g));
       if(sector==0)tint*=vec3(.61,1.24,1.45);
       tint*=.13+1.82*vColor.g;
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
       if(sector==0){
        pasture*=vec3(.55,1.15,1.47);
        rock*=vec3(.62,.98,1.39);
        moss=smoothstep(.37,.75,wide.r+.42*rockNoise.b)*smoothstep(10.,145.,p.y+wide.r*45.);
       }
       tint=mix(mix(rock,pasture*.37,moss),pasture,grass);
       if(sector==0)tint+=vec3(.021,.19,.165)*(1.-smoothstep(7.,56.,p.y));
       float drift=smoothstep(.38,.77,vColor.g+.29*weights.y+.22*facet+.26*wide.r);
       tint=mix(tint,vec3(.81,.92,1.)*(.82+.23*facet),snow*max(drift,.09*mineral));
       tint*=mix(vec3(.22,.36,.64),vec3(1.),smoothstep(9.,136.,p.y+19.*rockNoise.r));
     }
     float shade=plume((p.xz+.41*p.y)*.006+vec2(clock*.036,.0));
     diffuseColor.rgb*=tint*mix(.58,1.16,smoothstep(.145,.81,shade));
   `).replace("#include <normal_fragment_maps>",`
     vec3 gx=cross(dFdy(-vViewPosition),normal),gy=cross(normal,dFdx(-vViewPosition));
     vec3 grad=gx*dFdx(relief)+gy*dFdy(relief);
     normal=normalize(normal-grad/max(length(grad),abs(dot(gx,dFdx(-vViewPosition)))+.00001));
     if(vColor.b>.5)normal=mat3(viewMatrix)*vec3(0.,1.,0.);
   `).replace("#include <fog_fragment>",`
     #include <fog_fragment>
     if(sector==0){
       if(p.y<7.)discard;
       float foam=1.-smoothstep(7.,10.5,p.y+2.2*plume(p.xz*.26+clock*.27));
       gl_FragColor.rgb+=vec3(.41,.77,.82)*foam;
     }else if(p.y<82.)gl_FragColor.rgb=mix(undercast(normalize(p-cameraPosition)),gl_FragColor.rgb,smoothstep(-4.,65.,p.y+25.*(wide.r-.5)));
   `)},c}function Ox(i,t,e={sector:{value:0}}){const n={value:0},s=Fx(e,n),r=new Kf({depthPacking:wf,map:s.map,alphaTest:s.alphaTest,side:Fe});r.onBeforeCompile=ph;const o=oa.map((g,x)=>rf(x,0)),a=oa.map((g,x)=>rf(x,t?1:2)),c=Ix(i,t,n),l=[],u=new Map;let f,p,h;return(g,x,m)=>{n.value=m;const d=e.sector.value,M=Math.round(g/Kn),_=Math.round(x/Kn);if(M===f&&_===p&&d===h)return;f=M,p=_,h=d;const v=d>0&&d<4;v&&!u.has(d)&&u.set(d,Dx(d,n,e));const b=v?u.get(d):{fine:a,coarse:o,material:s};c.begin();let T=0;function C(w,y,S,A,L,F){const U=fh(w-M*Kn,y-_*Kn);if(U>1470)return;const N=(U<(t?425:510)?b.fine:b.coarse)[L];if(T===l.length){const X=new de(N,s);X.matrixAutoUpdate=!1,l.push(X),i.add(X)}const O=l[T++];O.visible=!0,U<745?O.layers.enable(1):O.layers.disable(1),O.material=b.material,O.customDepthMaterial=v?void 0:r,O.geometry=N,O.position.set(w,0,y),O.rotation.y=F,O.scale.set(A,S,A),O.castShadow=O.receiveShadow=d!==3&&U<370,O.updateMatrix(),d===0&&c.add(O,L,a[L],U)}for(let w=M-9;w<=M+8;w++)for(let y=_-9;y<=_+8;y++)dh(w,y,C,d);for(c.end();T<l.length;T++)l[T].visible=!1}}function zx(i,t){const e=new Rm({vertexColors:!0,roughness:.36,metalness:.65});return e.onBeforeCompile=n=>{n.uniforms.pose={value:i},n.uniforms.airLight={value:t},n.vertexShader=`
   attribute float finish,bone;
   uniform mat4 pose[21];
   varying float surface;
   varying vec3 localPoint;
  `+n.vertexShader.replace("#include <beginnormal_vertex>",`
   #include <beginnormal_vertex>
   mat4 joint=pose[int(bone)];
   objectNormal=mat3(joint)*objectNormal;
  `).replace("#include <begin_vertex>",`
   #include <begin_vertex>
   transformed=(joint*vec4(position,1.)).xyz;
   surface=finish;localPoint=transformed;
  `),n.fragmentShader=`varying float surface; varying vec3 localPoint; uniform vec3 airLight;
`+n.fragmentShader.replace("#include <roughnessmap_fragment>","float roughnessFactor=.41-.18*surface;").replace("#include <metalnessmap_fragment>","float metalnessFactor=max(0.,surface);").replace("#include <opaque_fragment>",`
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
   outgoingLight+=airLight*(env*(reflection+rim*.26)+tint*.115);
   outgoingLight+=vec3(.024,.046,.072)*rim;
   vec3 p=vec3(abs(localPoint.x),localPoint.yz)-vec3(.535,.34,1.01);
   outgoingLight+=vec3(.015,.33,.68)*exp(-4.2*length(p))*smoothstep(.53,.98,localPoint.z);
   outgoingLight=mix(outgoingLight,tint,step(surface,-.5));
   #include <opaque_fragment>`)},e}const ge=15987952,ae=6715270,me=856865,ne=2504525,_e=14848304,He=16001571,zs=13172735,Cn=581375,ss=16744489,Le=12306387,Fn=2304050,Bx=new D(0,1,0);function mh(i){const t=[],e=[],n=[],s=[],r=[];let o=0;function a(p){o=p}function c(p,h,g=0,x=0,m=0){const d=p.attributes.position,M=p.attributes.normal,_=new Ft(h),v=h===zs||h===Cn||h===ss?-1:h===He?.12:h===ge?.2:h===ne?.46:.84,b=p.boundingBox;for(let T=0;T<(p.index?p.index.count:d.count);T++){const C=p.index?p.index.getX(T):T;t.push(g+d.getX(C),x+d.getY(C),m+d.getZ(C));let w=M.getX(C),y=M.getY(C),S=M.getZ(C),A=1;if(b&&v>0){const L=(d.getX(C)-b.min.x)/(b.max.x-b.min.x)-.5,F=(d.getY(C)-b.min.y)/(b.max.y-b.min.y)-.5;w+=.34*L*Math.abs(S),y+=(.52*F+.054)*Math.abs(S),A=.92+.52*F}e.push(w,y,S),n.push(_.r*A,_.g*A,_.b*A),s.push(v),r.push(o)}}function l(p,h,g,x=.04,m=.012){const d=new sr(h.map(([_,v])=>new dt(_,v))),M=new to(d,{depth:x,bevelEnabled:m>0,bevelThickness:m,bevelSize:m,bevelSegments:1});M.computeBoundingBox(),c(M,p,0,0,g)}function u(p,h,g,x,m=x,d=8){const M=new D(...h),_=new D(...g),v=_.clone().sub(M),b=new Vn(m,x,v.length(),d);b.applyQuaternion(new us().setFromUnitVectors(Bx,v.normalize()));const T=M.lerp(_,.5);c(b,p,T.x,T.y,T.z)}function f(){const p=new ie;for(const[h,g,x]of[["position",t,3],["normal",e,3],["color",n,3],["finish",s,1]])p.setAttribute(h,new Ot(g,x));return p.setAttribute("bone",new Lp(r,1)),new de(p,i)}return{part:c,panel:l,strut:u,mesh:f,bind:a}}function kx(i){const{panel:t,strut:e,mesh:n,bind:s}=mh(i);s(18),t(Fn,[[.81,.45],[1.17,.91],[2.58,1.61],[2.111,1.062],[1.271,.593]],-.388,.156,.015),t(ae,[[.95,.558],[1.27,.903],[2.542,1.58],[2.002,1.147],[1.372,.747]],-.222,.081,.008),t(ge,[[1.13,.764],[1.405,1.035],[2.53,1.59],[1.817,1.061],[1.496,.918]],-.128,.086,.014),t(He,[[2.07,1.373],[2.597,1.635],[2.303,1.386],[2.122,1.289]],-.027,.022,.003),t(ne,[[1.121,.669],[1.437,.867],[2.126,1.223],[1.906,1.019],[1.438,.767]],-.04,.068,.004),t(Cn,[[1.413,.792],[1.957,1.102],[1.911,1.042],[1.487,.799]],.034,.008,.001),e(_e,[.942,.529,.072],[1.359,.898,.045],.055,.042),e(Le,[1.301,.848,.045],[1.732,1.19,.023],.026,.014);for(let r=0;r<4;r++){const o=1.39+.068*r,a=1.009+.032*r;e(r===0?ss:Fn,[o,a,-.031],[o+.055,a-.071,-.031],.012)}s(16),t(me,[[.05,.18],[.77,.16],[1.6,-.08],[2.14,-.54],[1.13,-.37],[.27,-.24]],-.19,.18,.023),t(ae,[[.26,.016],[1.42,-.13],[1.68,-.34],[.66,-.235]],.01,.035,.006),t(ne,[[.59,-.05],[1.34,-.2],[2.25,-.555],[1.39,-.441],[.87,-.35]],.061,.08),t(Le,[[.99,-.2],[1.4,-.26],[2.13,-.521],[1.51,-.427]],.15,.018,.005),t(_e,[[1.11,-.34],[1.81,-.49],[1.49,-.468],[1.29,-.436]],.163,.01,.004);for(let r=0;r<5;r++){const o=.59+.079*r;e(r===0?ss:me,[o,-.095-r*.02,.15],[o+.082,-.267-r*.024,.15],.019)}e(ae,[.29,-.26,-.07],[.86,-.159,.11],.07,.045),e(_e,[.74,-.195,.075],[1.15,-.116,.18],.026),s(17),t(me,[[.23,-.1],[.74,.218],[1.44,.23],[2.86,.081],[2.5,-.019],[1.63,-.168],[.77,-.204]],.112,.103,.015),t(ae,[[.56,-.096],[1.16,.162],[2.76,.07],[1.42,-.112]],.212,.048,.009),t(ge,[[.8,.045],[1.24,.168],[1.98,.126],[1.59,.006],[1.18,-.012]],.269,.053,.007),t(ge,[[1.64,.003],[2.079,.128],[2.743,.073],[2.39,-.01],[1.97,-.037]],.277,.047,.006),t(He,[[2.52,.1],[2.86,.083],[2.429,-.011]],.333,.023,.002),t(ne,[[1.208,-.063],[1.668,-.018],[2.33,-.029],[1.61,-.121]],.29,.03,.003),t(Cn,[[1.39,-.067],[1.73,-.04],[1.99,-.041],[1.655,-.081]],.323,.01,.001),t(Fn,[[.1,.2],[.69,.39],[1.074,-.08],[.788,-.206],[.089,-.216]],.194,.132,.022);for(let r=0;r<4;r++){const o=.559+.087*r;e(r===3?_e:Le,[o,.036-.027*r,.345],[o+.048,-.122-.019*r,.348],.015)}s(0),t(me,[[0,.08],[.58,.477],[1.58,.794],[3.245,1.254],[2.32,.484],[1.58,.294],[.51,.063]],-.242,.31,.024),e(ae,[.64,.108,-.106],[2.29,.467,-.106],.053,.034),e(Le,[2.266,.48,-.101],[3.172,1.195,-.101],.048,.021),e(_e,[2.335,.534,-.101],[2.615,.752,-.101],.052,.044),e(Cn,[2.67,.794,-.111],[3.14,1.166,-.111],.028,.008),t(ae,[[.3,.271],[1.43,.777],[3.2,1.216],[2.51,.724],[1.12,.248]],.063,.099,.016),t(Le,[[.49,.364],[1.53,.824],[2.89,1.164],[2.46,.87],[1.26,.52]],.173,.064,.014),t(_e,[[.62,.505],[1.49,.83],[2.842,1.179],[1.538,.736]],.25,.024,.005),t(ge,[[.596,.41],[1.371,.736],[1.719,.792],[1.457,.57],[.81,.285]],.253,.107,.018),t(ge,[[1.563,.59],[1.817,.819],[2.943,1.168],[2.58,.92],[2.303,.799]],.247,.105,.013),t(He,[[2.599,1.062],[3.25,1.271],[2.79,.939],[2.55,.883]],.371,.022,.005),t(ne,[[1.008,.341],[1.557,.566],[2.868,1.031],[2.34,.644],[1.19,.262]],.365,.072,.011),t(ae,[[1.1,.285],[2.266,.643],[1.962,.47],[1.358,.25]],.454,.017,.003),t(Cn,[[1.204,.379],[1.642,.547],[2.787,.95],[2.352,.736],[1.478,.404]],.452,.009,.002),t(zs,[[1.489,.458],[2.79,.95],[2.552,.838],[1.584,.462]],.467,.008,.001),t(Le,[[.69,.449],[1.15,.611],[1.261,.494],[1.036,.374],[.92,.285]],.389,.081,.009);for(let r=0;r<4;r++){const o=1.115+.088*r;e(r===2?ss:Fn,[o,.612+.037*r,.39],[o+.059,.72+.029*r,.39],.013)}t(ne,[[1.902,.828],[2.042,.87],[2.202,.791],[2.063,.741]],.364,.017,.002),t(He,[[2.081,.885],[2.15,.905],[2.295,.822],[2.236,.799]],.364,.017,.002);for(const[r,o]of[[1.628,.598],[1.794,.786],[2.418,.909],[2.521,.992]])e(Fn,[r,o,.356],[r,o,.384],.019,.017,6),e(Le,[r,o,.384],[r,o,.389],.009,.009,6);t(ne,[[.178,.228],[.339,.59],[1.024,1.08],[.72,.55],[.398,.232]],.297,.108,.013),t(ge,[[.331,.464],[.413,.611],[.929,.992],[.589,.589]],.421,.043,.007),t(He,[[.584,.773],[1.042,1.105],[.819,.867]],.478,.024,.004),e(me,[.15,.214,.35],[.797,.603,.541],.091,.064),e(Le,[.308,.293,.408],[.911,.679,.572],.041),e(_e,[.673,.521,.514],[.754,.575,.542],.064),t(me,[[.07,.338],[.274,.445],[.834,.518],[1.048,.28],[.69,.009],[.205,.073]],.438,.091,.014),t(ge,[[.16,.36],[.359,.463],[.703,.457],[.85,.354],[.546,.181],[.228,.095]],.548,.083,.019),t(ae,[[.592,.149],[.861,.334],[1.063,.285],[.81,.108],[.61,.071]],.54,.046,.006);for(let r=0;r<3;r++)e(me,[.381+.082*r,.303+.024*r,.663],[.431+.082*r,.406+.009*r,.662],.018);return e(Fn,[0,0,-.14],[0,0,.51],.31,.249,12),e(_e,[0,0,.48],[0,0,.54],.217,.193,12),e(ne,[0,0,.54],[0,0,.57],.161,.145,12),n()}function Vx(i){const{part:t,panel:e,strut:n,mesh:s,bind:r}=mh(i);r(1),n(ne,[0,.74,-.33],[0,1.3,-.61],.205,.235),t(new Fi(1,16,10).scale(.319,.36,.403),ge,0,1.3,-.58),e(ae,[[-.286,1.42],[0,1.5],[.286,1.42],[.259,1.156],[0,1.056],[-.259,1.156]],-.284,.133,.02),e(ge,[[-.19,1.59],[0,1.695],[.19,1.59],[.168,1.23],[0,1.149],[-.168,1.23]],-.238,.106),e(He,[[-.041,1.689],[.041,1.689],[.014,1.297],[-.014,1.297]],-.128,.028,.005),e(ne,[[-.18,1.326],[0,1.27],[.18,1.326],[.13,1.13],[0,1.025],[-.13,1.13]],-.13,.058,.007),e(ae,[[-.14,1.268],[0,1.217],[.14,1.268],[.115,1.204],[0,1.134],[-.115,1.204]],-.06,.02,.005),e(Cn,[[-.113,1.18],[0,1.134],[.113,1.18],[0,1.081]],-.043,.019,.002),r(0),n(_e,[0,.899,-.416],[0,1.042,-.484],.297,.246,12),n(me,[0,-.49,.369],[0,.67,-.137],.315,.54),n(ae,[0,-.44,.365],[0,.06,.178],.296,.38),n(me,[0,-.58,.416],[0,-.288,.31],.325,.37),e(me,[[-.4,.855],[0,1.024],[.4,.855],[.31,.12],[0,-.322],[-.31,.12]],.07,.43,.027),e(ae,[[-.327,.835],[0,.963],[.327,.835],[.18,.39],[0,.183],[-.18,.39]],.48,.09,.022),e(ge,[[-.227,.832],[0,.921],[.227,.832],[.14,.503],[0,.461],[-.14,.503]],.594,.076,.017),e(Fn,[[-.159,.82],[0,.878],[.159,.82],[.143,.664],[0,.508],[-.143,.664]],.688,.039,.011),n(_e,[0,.708,.723],[0,.708,.771],.15,.143,8),n(ne,[0,.708,.771],[0,.708,.832],.123,.108,8),n(Cn,[0,.708,.832],[0,.708,.836],.076,.065,8),n(zs,[0,.708,.836],[0,.708,.841],.042,.042,8),e(ne,[[-.165,.574],[0,.465],[.165,.574],[.155,.244],[0,.079],[-.155,.244]],.569,.106,.012);for(let o=0;o<3;o++){const a=.414-o*.076;e(o===0?ss:ae,[[-.107,a],[0,a-.044],[.107,a],[.105,a-.028],[0,a-.075],[-.105,a-.028]],.679,.03,.004)}for(let o=0;o<4;o++){const a=.228-o*.157;e(o===3?He:ae,[[-.176,a],[0,a-.052],[.176,a],[.152,a-.062],[0,a-.122],[-.152,a-.062]],.56+o*.079,.103,.01)}for(const o of[-1,1]){const a=o>0?2:9;r(1);const c=(u,f,p)=>[u*o,f,p],l=(u,f,...p)=>e(u,f.map(([h,g])=>[h*o,g]),...p);l(_e,[[.207,1.21],[.281,1.42],[.502,1.721],[.398,1.379],[.28,1.193]],-.326,.12),l(ne,[[.215,1.113],[.208,1.395],[.346,1.34],[.319,1.099]],-.234,.12),n(zs,c(.242,1.165,-.094),c(.259,1.31,-.094),.021),l(me,[[.028,1.027],[.221,1.016],[.317,.86],[.235,.851],[.033,.95]],-.026,.233,.013),l(He,[[.197,1.061],[.309,1.087],[.253,.819],[.212,.909]],.212,.033,.005),n(ne,c(.24,1.13,-.003),c(.33,1.42,-.06),.069,.048,8),n(Le,c(.329,1.392,-.06),c(.468,1.819,-.069),.031,.008,6),n(ss,c(.452,1.759,-.069),c(.477,1.829,-.069),.018,.016,6),l(ge,[[.26,1.34],[.332,1.515],[.442,1.621],[.365,1.25],[.278,1.17]],-.192,.101,.008),l(He,[[.287,1.295],[.398,1.493],[.338,1.277]],-.077,.013,.004),r(0),l(ne,[[.052,.965],[.31,1.029],[.415,.916],[.357,.711],[.273,.737]],.43,.171,.016),l(ge,[[.178,.931],[.282,1.04],[.454,.984],[.474,.813],[.324,.739]],.622,.152,.011),l(He,[[.291,1.005],[.387,.954],[.406,.834],[.31,.867]],.774,.023,.003),l(me,[[.233,.179],[.42,.227],[.561,-.238],[.359,-.59],[.201,-.401]],.406,.167,.017),n(Le,c(.28,.126,.653),c(.266,-.334,.859),.047,.038),n(_e,c(.279,.061,.706),c(.268,-.216,.828),.05,.054),n(ae,c(.403,.16,.529),c(.382,-.284,.614),.05,.062);for(let u=0;u<3;u++){const f=.046-u*.098;l(ae,[[.311,f],[.463,f+.069],[.463,f-.002],[.307,f-.098]],.665,.049,.005)}l(me,[[.355,.91],[.434,1.217],[.712,1.436],[.701,.911],[.545,.721]],.082,.284,.021),l(ge,[[.39,.991],[.478,1.221],[.719,1.46],[.629,1.105],[.513,.917]],.377,.113,.015),l(He,[[.557,1.306],[.718,1.474],[.645,1.282],[.547,1.207]],.5,.017,.003),l(ae,[[.533,.951],[.712,1.291],[.716,1.013],[.59,.861]],.371,.089,.012);for(let u=0;u<4;u++)n(u===0?Cn:ne,c(.446+.026*u,1.012+.049*u,.507),c(.537+.026*u,1.055+.049*u,.507),.012);n(ae,c(.144,.553,.702),c(.303,.727,.794),.034,.017),n(ne,c(.202,-.079,.774),c(.221,-.371,.917),.042);for(let u=0;u<4;u++)n(u===3?ss:Le,c(.146,-.041-.073*u,.839+.032*u),c(.221,-.013-.073*u,.844+.032*u),.014);n(ne,c(.38,.684,-.33),c(.82,.603,-.285),.3,.267),r(a),n(me,c(.77,.6,-.32),c(1.047,-.023,-.296),.224,.154),n(ge,c(.832,.429,-.314),c(.951,.135,-.322),.208,.162),n(_e,c(.961,.124,-.309),c(.997,.053,-.301),.153,.16),n(ne,c(1.04,.016,-.46),c(1.04,.016,-.098),.204,.162),n(ae,c(1.04,.016,-.106),c(1.04,.016,-.06),.117,.11),r(a+1),n(ne,c(1.03,.013,-.274),c(1.442,-.536,.266),.16,.138),n(ge,c(1.109,-.112,-.148),c(1.367,-.471,.213),.22,.166),l(ge,[[.932,.019],[1.206,-.109],[1.459,-.473],[1.238,-.503],[1.061,-.24]],.014,.138,.019),l(He,[[.964,-.019],[1.135,-.097],[1.328,-.357],[1.167,-.232]],.182,.023,.008),n(me,c(1.38,-.499,.246),c(1.443,-.618,.349),.148,.134),n(_e,c(1.373,-.492,.237),c(1.406,-.535,.286),.155,.154),r(a+2),n(ne,c(1.45,-.618,.336),c(1.517,-.747,.429),.14,.111,6);for(let u=0;u<3;u++)n(ae,c(1.43+u*.057,-.695,.443),c(1.437+u*.057,-.769,.451),.025);r(a),l(ae,[[.852,.371],[1.027,.286],[1.176,.011],[1.088,-.159],[.873,.012]],-.172,.233,.021),n(ne,c(1.084,-.005,.038),c(1.084,-.005,.127),.142,.114,10),n(_e,c(1.084,-.005,.127),c(1.084,-.005,.166),.088,.082,10),n(me,c(1.084,-.005,.166),c(1.084,-.005,.189),.049,.044,8),r(a+1),l(ne,[[1.085,-.083],[1.34,-.115],[1.736,-.654],[1.31,-.611],[1.169,-.425]],.173,.09,.025),l(ae,[[1.249,-.243],[1.521,-.302],[1.943,-.617],[1.527,-.554],[1.31,-.495]],.279,.049,.009),l(He,[[1.509,-.361],[1.908,-.594],[1.479,-.505]],.333,.026,.003),l(ge,[[1.055,-.075],[1.327,-.166],[1.553,-.507],[1.333,-.424],[1.164,-.216]],.294,.092,.02),l(Fn,[[1.124,-.141],[1.302,-.218],[1.425,-.404],[1.272,-.321]],.407,.022,.005),l(_e,[[1.221,-.206],[1.282,-.241],[1.363,-.343]],.436,.018,.004),n(Le,c(1.14,-.269,.285),c(1.309,-.466,.34),.033),n(_e,c(1.25,-.397,.32),c(1.337,-.501,.35),.045),n(Cn,c(1.332,-.241,.428),c(1.467,-.415,.414),.015,.009),r(a+2),n(Le,c(1.401,-.517,.318),c(1.482,-.703,.489),.144,.131,8),n(ne,c(1.414,-.554,.358),c(1.479,-.68,.441),.159,.16,8);for(let u=0;u<4;u++)n(Fn,c(1.399+u*.055,-.612,.516),c(1.411+u*.056,-.764,.538),.035,.028,6),n(ae,c(1.411+u*.056,-.764,.538),c(1.389+u*.056,-.783,.494),.031,.024,6);l(me,[[1.345,-.608],[1.472,-.514],[1.641,-.62],[1.583,-.684],[1.382,-.679]],.528,.055,.011),l(ge,[[1.38,-.6],[1.484,-.561],[1.6,-.63],[1.576,-.661],[1.39,-.651]],.596,.022,.004),r(a+3),n(ne,c(.204,-.486,.354),c(.467,-1.028,.514),.246,.176),n(ge,c(.249,-.523,.364),c(.425,-.913,.499),.246,.191),l(ne,[[.12,-.43],[.184,-.325],[.381,-.42],[.466,-.714],[.349,-.855],[.224,-.704]],.538,.105,.022),l(_e,[[.239,-.445],[.371,-.499],[.431,-.714],[.315,-.657]],.669,.045,.005),n(_e,c(.35,-.56,.484),c(.525,-.904,.591),.034),n(me,c(.467,-1.039,.409),c(.467,-1.039,.75),.201,.182),r(a+4),n(ae,c(.391,-1.029,.545),c(.684,-1.029,.545),.157,.15,10),n(_e,c(.679,-1.029,.545),c(.708,-1.029,.545),.112,.095,10),n(ne,c(.705,-1.029,.545),c(.724,-1.029,.545),.074,.071,8),n(ne,c(.467,-1.038,.586),c(.622,-1.259,1.328),.19,.14),n(ge,c(.478,-1.048,.711),c(.61,-1.213,1.21),.218,.171),n(He,c(.601,-1.208,1.197),c(.611,-1.221,1.254),.168,.155),r(a+5),n(me,c(.622,-1.259,1.302),c(.65,-1.34,1.621),.185,.143),l(ge,[[.367,-1.067],[.542,-.841],[.706,-.876],[.809,-1.259],[.604,-1.441],[.48,-1.345]],1.234,.155,.018),l(ne,[[.478,-1.039],[.595,-.915],[.657,-.946],[.725,-1.223],[.617,-1.268]],1.422,.041,.009),n(Cn,c(.574,-1.013,1.488),c(.653,-1.194,1.488),.018),r(0),l(me,[[.147,-.27],[.493,-.289],[.854,-.853],[.481,-.761],[.347,-.683]],.645,.206,.018),l(Le,[[.182,-.333],[.418,-.323],[.709,-.671],[.445,-.612],[.303,-.559]],.867,.125,.018),l(ge,[[.202,-.329],[.365,-.352],[.622,-.546],[.432,-.533],[.285,-.455]],1.013,.049,.01),l(ne,[[.352,-.53],[.594,-.603],[.894,-.894],[.698,-.868],[.459,-.71]],.87,.102,.013),l(He,[[.483,-.627],[.607,-.666],[.856,-.855],[.714,-.807]],.987,.036,.006),n(me,c(.31,-.503,.911),c(.31,-.503,1.054),.077,.072,10),n(_e,c(.31,-.503,1.054),c(.31,-.503,1.082),.054,.048,8),r(a+4),n(me,c(.527,-.873,.873),c(.627,-1.198,1.15),.172,.191),n(Le,c(.669,-.815,.855),c(.73,-1.179,1.34),.053,.071),l(me,[[.63,-.937],[.814,-.861],[1.071,-1.598],[.762,-1.427]],.937,.277,.016),l(ae,[[.694,-.921],[.829,-.958],[1.061,-1.532],[.797,-1.292]],1.225,.103,.012),l(ge,[[.682,-.926],[.847,-.999],[.962,-1.35],[.761,-1.153]],1.349,.052,.011),l(He,[[.754,-1.056],[.814,-1.102],[.877,-1.235]],1.414,.014,.004),l(Le,[[.342,-1.092],[.483,-.98],[.504,-1.336],[.305,-1.533]],1.121,.309,.014),l(ne,[[.398,-1.105],[.536,-.939],[.487,-1.191],[.358,-1.366]],1.456,.043,.011),n(Le,c(.58,-.869,1.405),c(.58,-.869,1.463),.045,.039,8),r(a+5),l(Fn,[[.477,-1.378],[.506,-1.298],[.722,-1.294],[.827,-1.55],[.773,-1.703],[.531,-1.642]],1.361,.22,.018),l(ge,[[.521,-1.484],[.771,-1.488],[.782,-1.674],[.571,-1.619]],1.595,.085,.013),l(He,[[.596,-1.557],[.767,-1.599],[.805,-1.744],[.611,-1.675]],1.687,.049,.006);for(let u=0;u<3;u++)n(me,c(.593+u*.046,-1.489,1.695),c(.613+u*.046,-1.539,1.695),.012);r(a+6),n(ne,c(.532,.648,.095),c(.539,.374,.866),.273,.237,12),l(ge,[[.328,.754],[.524,.896],[.781,.687],[.804,.483],[.634,.224],[.388,.241],[.283,.517]],.561,.251,.031),l(ne,[[.385,.748],[.536,.826],[.723,.69],[.716,.592],[.381,.59]],.849,.022);for(let u=0;u<3;u++)n(ae,c(.415+u*.021,.629+u*.055,.889),c(.683-u*.042,.629+u*.055,.889),.013);l(ne,[[.609,.849],[.865,.74],[.922,.506],[.818,.185],[.63,.307]],.562,.223,.019),l(Le,[[.704,.813],[.846,.767],[.906,.548],[.771,.446]],.805,.087,.01),n(_e,c(.747,.824,.744),c(.826,.769,.853),.054,.035);for(const[u,f,p,h]of[[.537,.344,.928,.253],[.651,-1.341,1.625,.155]]){r(f<0?a+5:a+6);const g=(x,m,d,M,_)=>n(x,c(u,f,p+m*h),c(u,f,p+d*h),h*M,h*_,16);if(g(me,-.61,.02,1.24,1.2),g(ae,.02,.135,1.2,1.11),g(_e,.135,.18,1.09,1.028),g(Fn,.18,.26,1,.94),g(Le,.26,.289,.842,.813),g(Cn,.289,.34,.779,.723),g(zs,.34,.385,.519,.478),f>0){r(o>0?19:20);for(let x=0;x<14;x++){const m=x*Math.PI/7,d=(M,_)=>[u+h*M*Math.cos(m+_),f+h*M*Math.sin(m+_)];l(x%2?_e:ae,[d(.763,.12),d(1.003,-.124),d(1.036,.171),d(.81,.44)],p+.289*h,.043,.002),l(x%2?zs:Cn,[d(.907,.05),d(.981,-.02),d(.976,.134),d(.92,.16)],p+.486*h,.007,.001)}r(a+6)}for(let x=0;x<12;x++){const m=x*Math.PI/6,d=Math.cos(m),M=Math.sin(m);n(x%3?ae:Le,c(u+d*1.22*h,f+M*1.22*h,p-.28*h),c(u+d*1.097*h,f+M*1.097*h,p+.32*h),h*.161,h*.137,5),n(x%3?me:_e,c(u+d*1.08*h,f+M*1.08*h,p+.309*h),c(u+d*.91*h,f+M*.91*h,p+.354*h),h*.129,h*.095,5)}}}return s()}function Hx(i){const t=[],e=[],n=[],s=[];for(const[u,f,p,h]of[[.537,.344,1.031,.19],[.651,-1.341,1.691,.116],[3.773,1.661,.419,.036],[.735,-.787,1.032,.084]])for(const g of[-1,1]){if(h>.1){const m=t.length/3;for(const d of[-1,1])for(const M of[-1,1])t.push(g*u,f,p+.006),e.push(d,M),n.push(1+h);s.push(m,m+1,m+2,m+1,m+3,m+2)}const x=t.length/3;for(let m=0;m<=20;m++){for(const M of[-1,1])t.push(g*u,f,p),e.push(M,m/20),n.push(g*h);const d=x+m*2;m<20&&s.push(d,d+1,d+2,d+1,d+3,d+2)}}const r=new ie;r.setAttribute("position",new Ot(t,3)),r.setAttribute("uv",new Ot(e,2)),r.setAttribute("mode",new Ot(n,1)),r.setIndex(s);const o=new D,a={value:0},c=[new D,new D],l=new de(r,new Ne({transparent:!0,depthWrite:!1,side:Fe,uniforms:{afterburn:a,drive:{value:o},tips:{value:c},pose:{value:i}},vertexShader:`
   varying vec2 v; varying float r; attribute float mode;
   uniform float afterburn;
   uniform vec3 drive,tips[2]; uniform mat4 pose[21];
   void main(){
    v=uv; r=abs(mode);
    mat4 motor=pose[(position.x>0.?2:9)+(position.y<0.?5:6)];
    if(r>1.){
     gl_Position=projectionMatrix*modelViewMatrix*motor*vec4(position+vec3(v*(r-1.)*3.15,0.),1.);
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
    float d=a*(1.92+2.65*boost+tip*1.39+.52*afterburn)*(.98+.035*sin(25.*drive.x+31.*mode));
    vec3 base=r<.06?(s>0.?tips[0]:tips[1]):position;
    vec3 p=base+vec3(s*.204*(1.-tip),-.463-.144*boost+.245*tip,1.)*d;
    p.x+=.026*drive.y*d*d;
    p.xy+=vec2(1.-.78*tip,s*(.46+.51*tip))*v.x*r*(2.27-.88*a+.51*boost+.69*afterburn);
    if(r>.1)p=(motor*vec4(p,1.)).xyz;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
   }`,fragmentShader:`
   varying vec2 v; varying float r; uniform vec3 drive;
   uniform float afterburn;
   void main(){
    if(r>1.){
     float d=length(v);
     vec3 plasma=mix(vec3(.027,.67,1.),vec3(1.,.416,.053),afterburn);
     float flare=.38*exp(-abs(v.y)*25.)*(1.-smoothstep(.1,.96,abs(v.x)));
     vec3 hot=mix(plasma,vec3(1.),1.-smoothstep(.1,.285,d));
     gl_FragColor=vec4(hot,1.-smoothstep(.0,.456,d)+flare+.13*exp(-4.*d));
     return;
    }
    if(r>.06&&r<.1){
     float a=v.y,u=abs(v.x),wave=sin(17.*a-7.2*drive.x);
     vec3 cloth=mix(vec3(.48,.015,.036),vec3(1.,.19,.14),.5+.42*wave+.08*v.x);
     cloth=mix(cloth,vec3(1.,.65,.16),.79*smoothstep(.65,.87,u));
     gl_FragColor=vec4(cloth,1.-smoothstep(.925,.95,a-.08*u));
     return;
    }
    float f=v.y;
    float pulse=sin(38.*f-35.*drive.x);
    float u=abs(v.x+(.013+.026*f)*pulse);
    float diamond=1.-abs(fract(f*5.37-.97*drive.x)*2.-1.);
    float core=1.-smoothstep(.036,.291+.082*diamond-.103*f,u);
    float detail=.66+.34*sin(36.*v.x+8.*pulse*f-13.*drive.x);
    float jet=core*(.55+.63*diamond)*(1.-f);
    float sheath=pow(max(0.,1.-u),2.)*(.86+.25*detail);
    vec3 fuel=mix(vec3(.036,.288,1.),vec3(1.,.121,.016),afterburn);
    vec3 glow=mix(vec3(.046,.94,1.),vec3(1.,.778,.13),afterburn);
    vec3 color=mix(fuel,glow,smoothstep(.27,.92,sheath));
    color=mix(color,vec3(1.),smoothstep(.094,.726,jet));
    float fade=pow(max(0.,1.-f),.752)*smoothstep(.0,.029,f);
    gl_FragColor=vec4(color,(sheath*1.07+core*.6)*fade*(r<.06?.43:1.));
   }`}));return l.frustumCulled=!1,l.material.forceSinglePass=!0,{jet:l,drive:o,tips:c,afterburn:a}}function Gx(i=new Ft(16777215)){const t=Array.from({length:21},()=>new ee),e=new cn,n=new D,s=new D;function r(M,_,v,b,T,C,w,y){const S=t[M].makeRotationFromEuler(e.set(C,w,y,"YXZ"));n.set(v,b,T),s.copy(n).applyMatrix4(S).negate().add(n),S.setPosition(s).premultiply(t[_])}const o=new $n,a=zx(t,i),c=Vx(a),l=kx(a),u=l.clone();u.scale.x=-1;const{jet:f,drive:p,tips:h,afterburn:g}=Hx(t),x=new $n;o.add(x),o.userData.wake={frame:x,tips:h},x.add(c,l,u,f);const m=[l,u];function d(M,_,v,b=0,T=0,C=0,w=0,y=0,S=0){g.value=En.smoothstep(S,0,.37),p.set(M,_,v);const A=1-v,L=A*Math.sin(M*2.3);x.position.y=L*.081,x.rotation.set(-.195-.21*v-.029*b+.019*L,-.074*_,.033*L),r(1,0,0,.96,-.42,.137*v+.216*T-.111*b,-.36*_,-.16*_),r(16,0,.19,0,0,.17*A,-.128*v,.195*v+.045*b-.086*A),r(17,0,.22,0,.2,0,-.066*v,.102*v+.052*b),r(18,0,.91,.558,-.29,.15*A,-.44*v-.27*b,.129*A-.281*v-.102*b+.042*L);for(let F=0;F<2;F++){const U=F?-1:1,N=F?9:2,O=m[F],X=(_-.56*C)*U,k=A*Math.sin(2.02*M+1.45*U),rt=Math.cos(1.54*M+.5*U);r(N,0,.77*U,.6,-.32,-.273*v-.206*X+.111*k-.37*w,-.097*_,U*(.14*A-.174*v-.095*b+.154*X+.059*k)+.32*C+.11*y),r(N+1,N,1.04*U,.016,-.29,.18*A-.123*v-.152*b+.12*T,U*(-.17*v-.18*b+.093*X),U*(.206*X+.074*L-.068*b)),r(N+2,N+1,1.416*U,-.539,.326,.21*A-.12*b,.15*_,U*(.162*b-.126*A)),r(N+3,0,.204*U,-.486,.354,.164*k-.205*X+.356*b+.29*T+.14*w,.073*_,U*(.085*A-.162*v-.113*b-.103*X)),r(N+4,N+3,.467*U,-1.038,.552,.17*A-.189*v-.391*b+.089*X-.103*k+.5*w+.19*U*y,-U*.078*v,-.086*_),r(N+5,N+4,.621*U,-1.259,1.301,-.138*A+.16*v+.08*X-.23*T-.065*k,U*.11*v,.091*_-.17*y),r(N+6,0,.532*U,.648,.095,.109*A-.128*T+.037*X,.109*_+U*.082*b,-.13*_),r(19+F,N+6,.537*U,.344,.928,0,0,U*(M*2.94+.81*v)),O.position.set(.56*U,.59,.018),O.rotation.set(.04-.103*v-.075*X,-U*(.088+.324*v+.398*b+.086*X),U*(.015+.052*rt*A-.234*v-.103*b+.189*X+.31*w),"YXZ"),O.updateMatrix(),h[F].set(3.243,1.27,.377).applyMatrix4(O.matrix)}}return d(0,0,0),{group:o,update:d}}const of=7;function Wx(i,t,e){const n=t?null:new _i(512,288),s=new ee,r=new sn,o=new D(0,1,0),a=new Ft,c=new D,l=new he;r.layers.set(1);const u={...e,mistMap:{value:Hn},clock:{value:0},vessel:{value:l},mirror:{value:s},reflection:{value:t?null:n.texture}},f=new de(new Bi(4200,4200).rotateX(-Math.PI*.5),new Ne({uniforms:u,vertexShader:`
   varying vec3 world;
   void main(){
    world=(modelMatrix*vec4(position,1.)).xyz;
    gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
   }`,fragmentShader:`
   ${io}
   varying vec3 world;
   uniform int sector;
   uniform float clock;
   uniform vec3 horizon,lightDir;
   uniform vec4 vessel;
   uniform mat4 mirror;
   uniform sampler2D reflection;
   void main(){
    vec3 view=normalize(cameraPosition-world);
    float d=length(cameraPosition-world);
    vec2 p=world.xz;
    float t=clock*.67;
    float bands=swells(p*vec2(.014,.022));
    float a=plume(p*vec2(.153,.408)+vec2(t,-t));
    float b=plume(p.yx*vec2(.211,.129)+vec2(-t,.32*t));
    float ripples=plume(p*vec2(.37,1.26)-t*.51);
    vec2 slope=vec2(a+b-1.,ripples-b)*.144+vec2(bands-.5,a-.5)*.091;
    vec3 n=normalize(vec3(slope.x,1.,slope.y));
    float fresnel=pow(1.-max(dot(n,view),0.),3.);
    vec3 r=reflect(-view,n);
    float key=max(0.,dot(lightDir,r));
    float glitter=pow(key,115.)*.24+pow(key,1160.)*2.3;
    vec3 base=mix(vec3(.017,.217,.366),vec3(.015,.744,.736),smoothstep(.226,.79,bands));
    vec3 sky=mix(horizon,vec3(.081,.445,.773),smoothstep(.0,.85,r.y));
    float foam=smoothstep(.747,.946,(a+b)*.31+.38*ripples);
    if(sector==1){
     float split=abs(swells(p*.092)-.49);
     float cracks=1.-smoothstep(.003,.033,split);
     base=mix(vec3(.014,.075,.17),vec3(.166,.57,.8),smoothstep(.375,.92,bands+split*.15));
     base+=vec3(.036,.125,.174)*cracks+vec3(.28,.38,.47)*smoothstep(.61,.72,bands);
     sky=vec3(.019,.09,.181)+vec3(.09,.47,.496)*smoothstep(.31,.72,bands);
    }
    ${t?"":`
     vec4 proj=mirror*vec4(world,1.);
     vec2 uv=proj.xy/proj.w*.5+.5+slope*(sector==1?.061:.195);
     vec4 land=texture2D(reflection,clamp(uv,0.,1.));
     float cut=1.-smoothstep(.441,.497,max(abs(uv.x-.5),abs(uv.y-.5)));
     sky=mix(sky,land.rgb,land.a*cut*.81*(1.-smoothstep(310.,590.,d)));
    `}
    vec3 c=mix(base,sky,.29+.62*fresnel)+vec3(.89,1.,1.)*foam*.38;
    c+=glitter*vec3(1.,.94,.75);
    vec2 local=p-vessel.xy;
    float aft=dot(local,vec2(-sin(vessel.z),cos(vessel.z)));
    float side=abs(dot(local,vec2(cos(vessel.z),sin(vessel.z))));
    float wash=abs(side-1.8-.34*aft);
    c+=vec3(.49,.78,.96)*vessel.w*smoothstep(-2.,4.,aft)*(1.-smoothstep(4.,38.,aft))*
     (1.-smoothstep(.15,1.85+.12*aft,wash))*smoothstep(.26,.77,ripples+.3*a);
    gl_FragColor=vec4(mix(c,horizon,smoothstep(410.,1490.,d)),1.);
   }`}));return f.renderOrder=3,i.add(f),(p,h,g,x,m)=>{if(f.visible=e.sector.value<2,!f.visible||(f.position.set(h.position.x,of,h.position.z),u.clock.value=g,l.set(x.x,x.z,m.heading,(1-En.smoothstep(x.y,17,44))*(.64+.36*m.power)),t))return;r.position.copy(h.position),r.position.y=2*of-h.position.y,c.set(0,0,-1).applyQuaternion(h.quaternion).reflect(o),r.up.set(0,1,0).applyQuaternion(h.quaternion).reflect(o),r.lookAt(c.add(r.position)),r.projectionMatrix.copy(h.projectionMatrix),r.updateMatrixWorld(),s.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse);const d=p.getClearAlpha();p.getClearColor(a),p.setClearColor(0,0),p.setRenderTarget(n),p.render(i,r),p.setRenderTarget(null),p.setClearColor(a,d)}}function Xx(i){const t=new ie,e=4*i,n=new be(new Float32Array(3*e),3).setUsage(Af),s=n.clone(),r=new be(new Float32Array(2*e),2),o=[];for(let u=0;u<e;u+=2){const f=u/2%i/(i-1);f<1&&o.push(u,u+1,u+2,u+1,u+3,u+2),r.setXY(u,-1,f),r.setXY(u+1,1,f)}t.setIndex(o),t.setAttribute("position",n),t.setAttribute("travel",s),t.setAttribute("uv",r);const a=new D,c=new Ne({transparent:!0,side:Fe,depthWrite:!1,forceSinglePass:!0,uniforms:{power:{value:a}},vertexShader:`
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
     c=mix(c,mix(vec3(1.,.147,.012),vec3(1.,.795,.194),edge),power.z);
     c=mix(c,vec3(.91,1.,1.),spine);
     gl_FragColor=vec4(c,fog*max(.32,max(power.x,power.y)));
    }`}),l=new de(t,c);return l.frustumCulled=!1,{mesh:l,pos:n,dir:s,power:a}}function qx(i){const t=new ie,e=Ke(240),n=[],s=[],r=[];for(let u=0;u<(i?54:92);u++){const f=u*2.39996+e()*.19,p=e(),h=n.length/2;for(const g of[0,1])for(const x of[-1,1])n.push(x,g),s.push(Math.cos(f),Math.sin(f),p);r.push(h,h+1,h+2,h+1,h+3,h+2)}const o=s.length/3;for(let u=0;u<=96;u++){const f=2*Math.PI*u/96,p=o+2*u;for(const h of[-1,1])s.push(Math.cos(f),Math.sin(f),-1),n.push(h,0);u<96&&r.push(p,p+1,p+2,p+1,p+3,p+2)}t.setIndex(r),t.setAttribute("position",new Ot(s,3)),t.setAttribute("uv",new Ot(n,2));const a=new D,c=new Ne({transparent:!0,depthWrite:!1,side:Fe,forceSinglePass:!0,uniforms:{spark:{value:a}},vertexShader:`
    varying vec2 v;
    varying float alpha;
    uniform vec3 spark;
    void main(){
     v=uv;
     float h=position.z;
     if(h<0.){
       float t=spark.x;
       float radius=1.61+8.4*t+t*t*5.4+v.x*(.58+.41*t);
       v.y=-1.;
       alpha=.82*smoothstep(.0,.102,t)*(1.-smoothstep(.28,1.,t));
       gl_Position=projectionMatrix*modelViewMatrix*vec4(position.xy*radius,-spark.z-1.32,1.);
       return;
     }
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
     float flux=v.y<0.?.56*pow(k,3.)+.51*pow(k,21.):k*2.7;
     gl_FragColor=vec4(mix(c,vec3(1.),k*k),alpha*flux);
    }`}),l=new de(t,c);return l.frustumCulled=!1,{mesh:l,spark:a}}function Yx(i,t){const e=new $n,n=t?29:47,s=Xx(n),r=qx(t);e.add(s.mesh,r.mesh),i.add(e);const o=Array.from({length:56},()=>({t:0,at:new D,tips:[new D,new D]})),a=new D,c=new D,l=new D,u=new D(0,0,1);let f,p,h,g,x,m;function d(){x=f=p=m=0,g=h=-1/0,s.mesh.visible=r.mesh.visible=!1}d();function M(_,v,b){if(_===g)return;v.updateMatrixWorld(!0);const{frame:T,tips:C}=v.userData.wake;_-g>.18&&(x=0),(x<2||g-o[1].t>=1/120)&&(o.unshift(o.pop()),x=Math.min(o.length,x+1));const w=o[0];w.at.copy(v.position),w.t=_;for(let A=0;A<2;A++)w.tips[A].copy(C[A]).applyMatrix4(T.matrixWorld);m=Math.max(Math.abs(b.roll),m*Math.exp(-7*(_-g))),g=_;const y=Math.min(1,b.overdrive*4);if(s.power.set(b.power,m,y),s.mesh.visible=!b.view&&x>1,s.mesh.visible){const A=Math.min(_-o[x-1].t,.117+.106*b.power+.21*m+.06*y);let L=1;for(let F=0;F<n;F++){const U=_-F*A/(n-1);for(;L<x-1&&o[L].t>U;)L++;const N=o[L],O=o[L-1],X=(U-N.t)/(O.t-N.t);c.lerpVectors(N.at,O.at,X).sub(w.at).multiplyScalar(-.67-.13*b.power);for(let k=0;k<2;k++){a.lerpVectors(N.tips[k],O.tips[k],X).add(c);const rt=2*(k*n+F);for(let ct=rt;ct<=rt+1;ct++)s.pos.setXYZ(ct,a.x,a.y,a.z)}}for(let F=0;F<2;F++)for(let U=0;U<n;U++){const N=2*(F*n+U);a.fromBufferAttribute(s.pos,N+(U===n-1?0:2)),a.sub(c.fromBufferAttribute(s.pos,N-(U?2:0)));for(let O=N;O<=N+1;O++)s.dir.setXYZ(O,a.x,a.y,a.z)}s.pos.needsUpdate=s.dir.needsUpdate=!0}b.points>f&&(h=_,f=b.points,r.spark.y=+(b.perfect>p),p=b.perfect,r.mesh.position.copy(v.position),x>1?(l.subVectors(o[1].at,v.position).normalize(),r.mesh.quaternion.setFromUnitVectors(u,l)):r.mesh.quaternion.copy(v.quaternion));const S=_-h;r.mesh.visible=S<.38,r.mesh.visible&&(r.spark.x=S/.38,r.spark.z=(b.view?5.7:0)+S*b.speed*.79)}return{group:e,reset:d,update:M}}const is=12899300,oc=8953530,hi=1782861,hn=3821673,vi=1054504,di=12088361,al=11082549,Bs=647935;function Go(i,t){const e=[],n=[],s=[];function r(l,u,f,p,h){const g=new Ft(u),x=l.attributes.position,m=l.attributes.normal;for(let d=0;d<(l.index?l.index.count:x.count);d++){const M=l.index?l.index.getX(d):d;e.push(x.getX(M)+f,x.getY(M)+p,x.getZ(M)+h),n.push(m.getX(M),m.getY(M),m.getZ(M)),s.push(g.r,g.g,g.b)}}function o(l,u,f,p=.032,h=.009){const g=new sr(f.map(([x,m])=>new dt(x,-m)));r(new to(g,{depth:p,bevelSegments:1,bevelSize:h,bevelThickness:h}).rotateX(-Math.PI/2),l,0,u,0)}function a(l,u,f,p,h,g,x="z",m=h){const d=new Vn(h,m,g,12);x==="z"&&d.rotateX(Math.PI/2),x==="x"&&d.rotateZ(-Math.PI/2),r(d,l,u,f,p)}t(a,o);const c=new ie;for(const[l,u]of[["position",e],["normal",n],["color",s]])c.setAttribute(l,new Ot(u,3));return new de(c,i)}function jx(i,t){for(const[e,n,s,r]of[[0,.334,.32,vi],[.091,.347,.069,di],[.18,.401,.09,hn],[.245,.414,.024,Bs],[.303,.442,.09,vi],[.408,.501,.114,is],[.55,.516,.18,hi],[.66,.524,.065,al]])i(r,0,0,e,n,s);i(hi,0,0,3.5,.71,5.87,"z",.5);for(let e=0;e<5;e++)i(e===1?di:hn,0,0,2.07+.19*e,.665,.103);i(is,0,0,3.61,.738,1.42);for(const e of[1,-1]){const n=(s,r,o,a,c)=>t(s,r,o.map(([l,u])=>[l*e,u]),a,c);n(oc,-.2,[[.32,.54],[.57,.62],[.81,1.4],[.87,2.43],[.43,2.3]],.49,.035),n(is,.17,[[.31,.46],[.523,.569],[.739,1.4],[.78,2.34],[.37,2.34]],.245,.036),n(hn,.426,[[.465,.73],[.558,.84],[.643,1.3],[.515,1.258]],.014);for(let s=0;s<3;s++){const r=.51+.028*s,o=.865+.125*s;n(s===0?di:vi,.45,[[r-.04,o],[r+.03,o+.034],[r+.045,o+.09],[r-.03,o+.065]],.009,.004)}n(hi,.704,[[.131,1.096],[.351,1.001],[.396,1.41],[.168,1.504]],.009,.003);for(let s=0;s<5;s++){const r=.146+.008*s,o=1.105+.076*s;n(s===0?Bs:oc,.718,[[r,o],[r+.186,o-.078],[r+.19,o-.049],[r+.003,o+.028]],.018,.003)}i(hn,e*.472,.01,.4,.134,.108,"x"),i(di,e*.539,.01,.4,.08,.034,"x"),i(oc,e*.333,.428,1.04,.061,1.03),i(di,e*.333,.428,1.42,.083,.78)}t(hi,.365,[[-.33,.395],[.33,.395],[.46,2],[-.46,2]],.237,.035);for(const e of[1,-1])t(is,.559,[[.075*e,.514],[.245*e,.451],[.365*e,.965],[.463*e,1.81],[.09*e,1.695]],.124,.023),t(al,.705,[[.162*e,.86],[.308*e,.748],[.318*e,.82],[.16*e,.932]],.01,.002);t(hn,.58,[[-.38,1.76],[.38,1.76],[.41,2.24],[-.41,2.24]],.064);for(let e=-1;e<2;e++)t(e?hi:Bs,.66,[[.165*e-.051,1.835],[.165*e+.051,1.835],[.165*e+.051,2.04],[.165*e-.051,2.04]]);t(Bs,.61,[[-.03,.57],[.03,.57],[.048,1.69],[-.048,1.69]])}function Zx(i,t){t(vi,-.183,[[-.26,0],[.26,0],[.424,-.684],[.342,-.841],[-.406,-.841]],.32,.043),t(hn,.12,[[-.29,.004],[.251,.004],[.391,-.638],[-.421,-.665]],.08,.025),t(is,.186,[[-.244,-.048],[.229,-.048],[.32,-.287],[.266,-.677],[-.311,-.693],[-.362,-.371]],.077,.031),t(hi,.29,[[-.24,-.222],[-.02,-.13],[.191,-.212],[.057,-.525],[-.087,-.536]]),i(hn,-.017,.337,-.293,.157,.041,"y"),i(di,-.017,.365,-.293,.129,.019,"y"),i(vi,-.017,.379,-.293,.103,.022,"y"),i(Bs,-.017,.391,-.293,.066,.014,"y");for(const e of[-1,1]){i(hn,.211*e,.277,-.174,.028,.027,"y"),i(di,.211*e,.299,-.174,.016,.017,"y");for(let n=0;n<3;n++){const s=(.159+.023*n)*e;t(n===0?Bs:hn,.275,[[s,-.39],[s+.045*e,-.478],[s+.061*e,-.478],[s+.021*e,-.39]],.013,.002)}}for(let e=0;e<4;e++){const n=-.321+.211*e;i(hn,n,.043,-.775,.125,.18,"x"),i(hi,n,.142,-.749,.082,.174,"x"),t(e===0?al:is,.203,[[n-.071,-.83],[n+.071,-.83],[n+.071,-.653],[n,-.582],[n-.071,-.653]],.041)}}function $x(i,t){for(let e=0;e<4;e++){const n=-.321+e*.211,s=[.315,.369,.318,.233][e],r=.101-e*.004;i(vi,n,0,-s/2,r,s),t(hn,.056,[[n-.075,-.04],[n+.075,-.04],[n+.075,-s+.063],[n-.075,-s+.063]],.049),i(hi,n,0,-s,r,.179,"x"),i(vi,n,-.146,-s,r*.86,.284,"y"),i(hn,n,-.232,-s,.081,.158,"x"),i(vi,n,-.255,-s+.085,.07,.198),i(di,n,-.134,-s,.091,.033,"y")}}function Jx(i,t){i(hn,0,0,0,.145,.26,"x"),i(hi,0,0,-.176,.134,.343),t(is,.07,[[-.097,-.308],[.072,-.255],[.105,-.013],[-.098,-.051]],.079),i(di,0,0,-.323,.137,.046),i(vi,0,0,-.452,.116,.223),i(hn,.067,0,-.529,.108,.149,"x")}function Kx(i,t){const e={value:0},n=new $n,s=new no({vertexColors:!0,specular:6979997,shininess:55});s.onBeforeCompile=f=>{f.uniforms.afterburn=e,f.uniforms.airLight={value:t},f.fragmentShader=`uniform float afterburn; uniform vec3 airLight;
`+f.fragmentShader.replace("#include <opaque_fragment>",`
     vec3 eye=normalize(vViewPosition);
     float rim=pow(1.-max(dot(eye,normal),0.),3.);
     vec3 reflection=reflect(-eye,normal);
     float streak=smoothstep(.72,.97,reflection.y);
     outgoingLight=outgoingLight*.68+diffuseColor.rgb*.23+(.084*rim+.17*streak)*vec3(.45,.78,1.);
     vec3 trim=mix(vec3(.017,.82,1.25),vec3(1.49,.37,.02),afterburn);
     outgoingLight+=airLight*(.15+.21*rim)*smoothstep(-.24,.18,reflection.y)*(.26+diffuseColor.rgb);
     if(vColor.g>.7&&vColor.r<.01)outgoingLight=trim;
     #include <opaque_fragment>
   `)};const r=Go(s,jx),o=Go(s,Zx),a=Go(s,$x),c=Go(s,Jx);a.position.set(0,.043,-.775),c.position.set(-.387,-.031,-.246),o.add(a,c),r.add(o);const l=[r,r.clone()];n.add(...l),i.add(n),n.visible=!1;function u(f,p,h,g,x,m){e.value=En.smoothstep(m,0,.37);const d=i.aspect,M=Math.tan(i.fov*Math.PI/360),_=M*Math.min(.264,.266*d);for(let v=0;v<2;v++){const b=l[v],T=v?-1:1,C=b.children[0],w=p*T,y=x*T,S=Math.sin(f*2.17+T)*.013;b.scale.set(T*_,_,_),b.position.set(T*M*d*(.535+.035*w+.062*y+.044*g),M*(-.58-.05*g+.082*w+.146*y+.057*h+S),-1),b.rotation.set((d<1?.47:.27)-.087*h+.057*w,T*.27,T*(.18+.23*y+.064*w),"YXZ"),C.rotation.set(.21+.18*h-.085*g,-.07,-.06+.14*w-.147*y),C.children[0].rotation.x=-.26-.5*g-.22*Math.abs(y),C.children[1].rotation.set(-.15-.35*g,-.22+.45*g,.14)}}return{group:n,update:u}}const Qx=60,kn=1800,Cl=["晴空海岛","深海秘境","日落沙海","霓虹星城"],De=(i,t,e)=>Math.max(t,Math.min(i,e)),yn=i=>9*Math.sin(i*.024)-5*Math.sin(i*.042)+2*Math.cos(i*.063),nn=i=>-.04*i+1.45*Math.sin(i*.026)+.55*Math.cos(i*.067),yr=3.15;function t_(i=!1){const t=[],e=[0,1,0,-1,-1,0,1,1,0,-1,0,1,0,-1,0,1,1,0,-1,0,-1,0,1,0,1,0,-1,-1,0,1,0,-1,0,1,0,-1,0,1,1,0,-1,0,-1,0,1,0,1,0,-1,0],n=[2,9,16,21,25,30,35,39,43,48],s=[5,13,19,23,27,33,37,41,46],r={0:["magnet"],3:["prism","shield"],7:["boost"],11:["shield","magnet"],14:["magnet","boost"],17:["prism"],20:["shield","prism"],24:["magnet"],26:["boost","shield"],29:["prism","magnet"],32:["shield"],34:["magnet","boost"],36:["prism"],38:["shield","magnet"],42:["boost","prism"],45:["magnet","shield"],47:["prism"]};if(e.forEach((o,a)=>{const c=12+a*35.8;for(let u=0;u<3;u++)t.push({d:c+u*6.7,x:o*yr,kind:"star"});if(n.includes(a)||s.includes(a)){t.push({d:c+22,x:0,kind:n.includes(a)?"hurdle":"beam"});return}if(r[a]){const u=o!==0?0:e[a+1];r[a].forEach((f,p)=>t.push({d:c+22,x:(p?u:o)*yr,kind:f}))}if(a<2||a%5===0)return;let l=o===0?a%3===0?-1:1:0;a%4===1&&(l=o===0?-l:-o),t.push({d:c+7,x:l*yr,kind:"block"}),a>=18&&a%3===0&&t.push({d:c+7,x:(-o-l)*yr,kind:"block"})}),i)for(const o of t)o.x=-o.x,o.kind==="hurdle"?o.kind="beam":o.kind==="beam"&&(o.kind="hurdle");return t.sort((o,a)=>o.d-a.d)}function e_(i){return i.count>=i.goal&&i.dodges>=i.required}function Pl(i=!1){return{d:0,x:0,dx:0,speed:0,count:0,streak:0,bestRun:0,hits:0,magnet:0,cool:0,bump:0,elapsed:0,items:t_(i),lastZone:0,challenge:i,goal:i?120:Qx,required:i?12:0,air:0,flight:0,duck:0,shield:!1,boost:0,dodges:0,pickups:0}}function n_(i){return i.cool>0?!1:(i.magnet=Math.max(i.magnet,2.6),i.cool=8,!0)}function i_(i){return i.flight>0?!1:(i.flight=1,!0)}function s_(i){const t=i.d+2*Math.max(12,i.speed);for(const e of i.items){if(e.d>t)break;if(!e.done&&(e.kind==="hurdle"||e.kind==="beam"))return e}return null}function r_(i,t){i.pickups++,t.kind==="shield"&&(i.shield=!0),t.kind==="boost"&&(i.boost=3,i.bump=0),t.kind==="magnet"&&(i.magnet=4),t.kind==="prism"&&(t.bonus=Math.min(3,150-i.count),i.count+=t.bonus)}function af(i,t,e){t.kind==="hurdle"&&i.air>=.72||t.kind==="beam"&&i.duck>=.7&&i.air===0?(i.dodges++,e("dodge",t)):i.boost>0||i.shield?(i.boost||(i.shield=!1),e("guard",t)):i.bump<.18&&(i.hits++,i.bump=1,i.streak=0,i.count=Math.max(0,i.count-2),e("hit",t))}function o_(i,t,e,n,s=!1,r=!1){i.elapsed+=t;for(const l of["magnet","cool","bump","boost","flight"])i[l]=Math.max(0,i[l]-t);i.air=6.3*i.flight*(1-i.flight),i.duck+=((s&&!i.flight?1:0)-i.duck)*(1-Math.exp(-t*13));const o=(13.5+5.6*i.d/kn)*(1-.64*i.bump)*(i.boost>0?1.38:1)*(i.challenge?1.2:1);i.speed+=(o-i.speed)*(1-Math.exp(-t*3)),i.d=Math.min(kn,i.d+i.speed*t);const a=(yr*De(e,-1,1)-i.x)*(1-Math.exp(-t*(r?14:7.8)));i.dx+=(a/t-i.dx)*(1-Math.exp(-t*12)),i.x+=a;for(const l of i.items){if(l.done)continue;const u=l.d-i.d;if(u>9)break;const f=Math.abs(i.x-l.x);if(l.kind==="star")i.magnet>0&&u<8&&(l.pulled=!0),u<=1.85&&(f<1.23||l.pulled)?(l.done=!0,i.count=Math.min(150,i.count+1),i.streak++,i.bestRun=Math.max(i.bestRun,i.streak),n("star",l)):u<.32&&(l.done=!0,i.streak=0);else if(l.kind==="beam"||l.kind==="hurdle"){if(u>.55)continue;l.done=!0,af(i,l,n)}else u<1.25&&(l.done=!0,l.kind==="block"?f<1.42&&af(i,l,n):f<1.26&&(r_(i,l),n("pickup",l)))}const c=Math.min(Cl.length-1,Math.floor(i.d/450));c!==i.lastZone&&(i.lastZone=c,n("zone")),i.d===kn&&n("finish")}const{sin:Ze,cos:un,PI:Mr}=Math,a_=new D(0,1,0),Qs=8,Ll=60,cl=1.9,Ls=.84;function c_(i){return i<.16?i*i/(2*.16*(1-.16)):i>1-.16?1-(1-i)**2/(2*.16*(1-.16)):(i-.16/2)/(1-.16)}function l_(i){const t=Ke(726),e=[];for(let a=0;a<112;a++){const c=t()*Mr*2,l=3+t()*7;e.push(l*un(c),l*Ze(c),t()*38,l*un(c),l*Ze(c),t()*1.4)}const n=new ie,s=new Ot(e,3);n.setAttribute("position",s);const r=new zf({color:13499135,transparent:!0,depthWrite:!1,blending:Ir}),o=new Yp(n,r);return o.frustumCulled=!1,i.add(o),(a,c,l,u)=>{r.opacity=.045+.24*c+.25*l,r.color.setHex(l>0?u?16768627:7534335:13499135);for(let f=0;f<s.count;f+=2){const p=-37+(e[f*3+2]+a)%38;s.setZ(f,p),s.setZ(f+1,p+(.32+c+l*2.6)*e[f*3+5])}s.needsUpdate=!0}}function u_(i,t,e){const n=new Of,s=new sn(62,1,.13,2600);n.fog=new pa(13492207,.00134);const r=new nh,{uniforms:o,airLight:a,setSector:c}=yx(n,r),l=Lx(n,t,o),u=Ox(n,t,o),f=Gx(a),p=Wx(n,t,o),h=(Y,G)=>Ux(Y,G,o.sector.value),g=e?null:l_(s),x=e?null:Yx(n,t),m=Kx(s,a);r.castShadow=!t,r.shadow.mapSize.set(2048,2048),Object.assign(r.shadow.camera,{left:-152,right:152,bottom:-152,top:152,near:8,far:720}),r.shadow.camera.updateProjectionMatrix(),r.shadow.normalBias=.19,r.shadow.bias=-32e-5,r.shadow.intensity=.83,n.add(r,r.target,s,f.group);const d={value:0},M=xx(d),_=M.clone(),v=[M,M.clone(),M.clone(),M.clone()];n.add(...v,_);const b=new D,T=new D,C=new D,w=new D,y={speed:0,alt:0,heading:0,points:0,distance:0,power:0,next:0,bearing:0,level:0,view:!1};let S,A,L,F,U,N,O,X,k,rt=0,ct=0,gt=0;function _t(){v.forEach((Y,G)=>{const[,K,j,at]=Y.children;K.visible=j.visible=G===0,at.visible=(F+G)%4===1})}function Bt(Y){return X<Ls||y.ended?!1:(O=Y,X=0,!0)}function Wt(Y,G,K){let j=1/0;const at=K+.35*Ze(++F*1.91);for(const et of[0,.27,-.27,.54,-.54]){const V=at+et;let xt=28;for(let E=15;E<=360;E+=15){const B=h(G.x+Ze(V)*E,G.z-un(V)*E);xt=Math.max(xt,B-Math.max(0,E-210)*.28)}const Et=Math.max(xt+25,De(G.y+37*Ze(F*2.3),70,238)),P=Math.abs(et)*74+Math.abs(Et-G.y);P<j&&(j=P,Y.position.set(G.x+Ze(V)*210,Et,G.z-un(V)*210),Y.rotation.set(0,-V,0))}}function jt(Y=!1){x?.reset(),x&&(x.group.visible=!0),_.visible=!1,b.set(0,142,0),T.set(0,0,-1),S=A=L=F=U=N=O=ct=gt=0,X=Ls,Object.assign(y,{speed:41,alt:b.y,heading:0,points:0,distance:0,power:0,next:100,bearing:0,level:0,view:!1,roll:0,rotation:0,trial:Y,remaining:Ll,elapsed:0,combo:0,perfect:0,stunts:0,acro:!1,bestCombo:0,overdrive:0,last:"",ended:!1}),v[0].position.set(0,142,-100),v[1].position.set(0,142,-280);for(const G of v)G.rotation.set(0,0,0);for(let G=2;G<4;G++)Wt(v[G],v[G-1].position,-v[G-1].rotation.y);_t()}function tt(Y,G,K,j,at=!1){if(y.ended)return!1;N+=Y,y.elapsed=N,y.last="",y.overdrive=Math.max(0,y.overdrive-Y),y.trial&&(y.remaining=Math.max(0,y.remaining-Y)),X+=Y;const et=Math.min(X/Ls,1);y.roll=et<1?O*Ze(Mr*et):0,y.rotation=X<Ls+.24?O*c_(et)*Mr*2:0;const V=(ft,Rt,ht)=>En.lerp(ft,Rt,1-Math.exp(-ht*Y));U=Math.max(0,U-Y),y.power=V(y.power,j||U>0||y.overdrive>0||X<Ls-.08?1:0,at?6.5:3.8),y.speed=41+42*y.power+(y.overdrive>0?18:0),S=V(S,G,at?G===0?22:15:5.9),ct=V(ct,S,6.4),gt=V(gt,y.power,5),y.heading=(y.heading+S*Y*(1.26-.31*y.power))%(2*Mr);const xt=y.heading,Et=xt+.145*y.roll;T.set(Ze(Et),0,-un(Et));const P=b.y;let E=0;for(let ft=8;ft<=160;ft+=8){const Rt=h(b.x+T.x*ft,b.z+T.z*ft);Rt>0&&(E=Math.max(E,(Rt+10-P)/Math.max(5,ft-12)))}const B=Y*y.speed;let q=B/Math.hypot(1,E);L=V(L,K*.8,at?K===0?21:14:5.4);const nt=h(b.x+T.x*q,b.z+T.z*q)+8,Q=De(Math.max(L*B,E>0?E*q:-B,nt-P),-B,B);b.y=De(P+Q,16,490),b.y<nt&&(q=0),b.addScaledVector(T,q),y.distance+=Math.hypot(q,b.y-P),y.alt=b.y,A=V(A,De(Math.atan2(b.y-P,B),-.56,.56),4.6);const Tt=v[0],ut=Tt.position,Pt=ut.x-b.x,St=ut.z-b.z,lt=Pt*T.x+St*T.z;y.next=Math.round(ut.distanceTo(b));const yt=Pt*Ze(Tt.rotation.y)+St*un(Tt.rotation.y),zt=q*un(Tt.rotation.y+Et),Dt=zt>0?yt/zt:-1,Mt=Dt>=0&&Dt<1?Math.hypot(Pt+T.x*Dt*q,St+T.z*Dt*q,ut.y-b.y+(b.y-P)*Dt):1/0,Yt=Mt<20.45;if(Yt&&(y.points++,y.combo++,U=1.6,y.bestCombo=Math.max(y.bestCombo,y.combo),y.last=Mt<=8.48?"perfect":"gate",y.last==="perfect"&&(y.perfect++,y.trial&&(y.remaining+=2)),k=y.last==="perfect",y.acro=X<Ls,y.acro&&y.stunts++,(y.combo%3===0||y.acro)&&(y.overdrive=2.25),_.children[3].visible=Tt.children[3].visible,_.children[1].visible=!1,_.position.copy(ut),_.rotation.copy(Tt.rotation),_.visible=!0),_.visible&&_.position.distanceToSquared(b)>1296&&(_.visible=!1),yt>=0||lt<-38||y.next>365){if(Yt||(y.combo=0,y.last="miss"),v.push(v.shift()),Yt||v[0].position.distanceTo(b)<320)Wt(v[3],v[2].position,-v[2].rotation.y);else{Wt(v[0],b,xt);for(let ft=1;ft<4;ft++)Wt(v[ft],v[ft-1].position,-v[ft-1].rotation.y)}_t(),y.next=Math.round(v[0].position.distanceTo(b))}const z=v[0].position,mt=Math.atan2(z.x-b.x,b.z-z.z)-xt;return y.bearing=Math.atan2(Ze(mt),un(mt)),y.level=z.y-b.y,y.ended=y.trial&&(y.remaining<=0||y.points>=Qs),Yt}const it=new D,$=new us,st=new cn;function pt(Y,G){const K=i.domElement,j=K.clientWidth,at=K.clientHeight,et=j/at,V=et>=1.3,xt=Ze(Y*.48);s.fov+=(54-s.fov)*G,s.setViewOffset(j,at,V?-j*.24*G:0,G*at*(V?-.046:-.038),j,at),it.set(0,157+.42*xt,0),$.setFromEuler(st.set(-.065,.04*un(Y*.23),.02*xt,"YXZ")),s.position.lerp(it,G),s.quaternion.slerp($,G);const Et=V?Math.max(8.9,14.25/et):Math.max(16.9,8.7/et);C.set(0,.15*Ze(Y*1.67),-Et).applyQuaternion($).add(it),f.group.position.lerp(C,G),$.setFromEuler(st.set(.07+.03*xt,.66+.125*xt,-.29+.068*un(Y*.9),"YXZ")),f.group.quaternion.slerp($,G)}function Xt(Y){x&&(x.group.visible=!1),rt=Y,pt(Y,1),f.group.visible=!0,f.update(Y,-.42,.35+.1*un(Y));for(const G of v)G.visible=!1;_.visible=!1;for(const G of s.children)G.visible=!1;I(Y,s.position)}function kt(Y=0){if(s.view?.enabled){s.clearViewOffset();for(const St of v)St.visible=!0,St.scale.setScalar(1);for(const St of s.children)St.visible=!0}const{heading:G,power:K,view:j}=y,at=e?0:S,et=i.domElement;s.aspect=et.clientWidth/et.clientHeight,s.fov=(s.aspect<1?76:62)+(e?0:K*10),s.updateProjectionMatrix(),m.group.visible=j,j&&m.update(e?0:N,S,A,K,y.roll,y.overdrive),f.group.visible=!j,f.group.position.copy(b);const V=Math.abs(y.roll),xt=y.rotation,Et=e?0:S-ct,P=e?0:K-gt;f.group.rotation.set(A*.76-.095-P*.24,-G-.24*Et,-S*.86-xt,"YXZ");const E=j?0:Math.min(20,Math.max(11.4,7.35/s.aspect))+(e?0:K*.96);C.set(j||e?0:-y.roll*.68,0,E+(j||e?0:V*.82)).applyAxisAngle(a_,-G),s.position.copy(b).add(C),s.position.y+=j?1:2.35-E*Ze(A)*.57;const B=j&&!e?xt:0;s.rotation.set(A*.61-(j?.055:.135),-G-at*.064,-at*.16-B,"YXZ");const q=e?0:rt+cl-Y+N;if(Y>0){const St=En.smootherstep(Y/cl,0,1);pt(q,St);const lt=Ze(St*Mr);f.update(q,-.42*St,(.35+.1*un(q))*St+.53*lt,.55*lt,0);const yt=En.smoothstep(1-St,.18,.68);for(const zt of v)zt.visible=yt>0,zt.scale.setScalar(yt)}else f.update(q,S,K,V,A,Et,P,y.roll,y.overdrive),x?.update(N,f.group,y);g?.(y.distance,K,De((U-1.23)/.37,0,1),k),I(q,b);const nt=v[0],Q=nt.rotation.y,Tt=-T.x*Ze(Q)-T.z*un(Q),ut=((b.x-nt.position.x)*Ze(Q)+(b.z-nt.position.z)*un(Q))/Math.max(.05,Tt),Pt=De(ut,24,360);w.copy(b).addScaledVector(T,Pt),w.y+=L*Pt,y.aligned=Tt>0&&ut>0&&w.distanceToSquared(nt.position)<=8.48**2,w.project(s),y.aimX=De(w.x,-.86,.86)*.5*et.clientWidth,y.aimY=De(-w.y,-.48,.48)*.5*et.clientHeight}function I(Y,G){d.value=e?0:Y,r.target.position.copy(G),r.position.copy(G).addScaledVector(o.lightDir.value,351),u(G.x,G.z,e?0:Y),l(s,e?0:Y),i.shadowMap.needsUpdate=!0,p(i,s,e?0:Y,G,y),i.render(n,s)}return{reset:jt,tick:tt,render:kt,state:y,dodge:Bt,showcase:Xt,setSector:c}}function cf(i,t){const e=De((Math.abs(i)-3)/(t-3),0,1);return Math.sign(i)*e*(.72+.28*e)}function f_(i,t,e){const n=document.getElementById("touchpad"),s=document.getElementById("stick"),r=document.getElementById("world"),o=document.getElementById("left"),a=document.getElementById("right"),c=matchMedia("(orientation: landscape)"),l=document.querySelectorAll("#sensitivity button"),u="starway-touch-travel",f={turn:null,lift:0,clear:d};let p=44,h=null,g=0,x=-1/0;function m(b){p=b;for(const T of l)T.setAttribute("aria-pressed",String(Number(T.value)===b))}if(document.body.classList.contains("touch")){try{const b=localStorage.getItem(u);[...l].some(T=>T.value===b)&&m(Number(b))}catch(b){if(b.name!=="SecurityError")throw b}for(const b of l)b.onclick=()=>{m(Number(b.value));try{localStorage.setItem(u,b.value)}catch(T){if(!["SecurityError","QuotaExceededError"].includes(T.name))throw T}}}function d(){h=null,g=0,f.turn=null,f.lift=0,n.classList.remove("engaged"),o.classList.remove("pressed"),a.classList.remove("pressed"),s.style.transform=""}function M(b){if(!h||h.id!==b.pointerId)return;const{x:T,y:C,mouse:w,radius:y,digital:S}=h;if(w){f.turn=De((b.clientX/innerWidth-.5)*3,-1,1),f.lift=t()?De((.5-b.clientY/innerHeight)*3,-1,1):0;return}const A=b.clientX-T,L=C-b.clientY;if(f.turn=S||cf(A,p),f.lift=!S&&t()?cf(L,p):0,o.classList.toggle("pressed",f.turn<-.06),a.classList.toggle("pressed",f.turn>.06),y){const F=y/Math.max(1,Math.hypot(f.turn,f.lift));s.style.transform="translate("+f.turn*F+"px,"+-f.lift*F+"px)"}}function _(b){if(!i()||h||b.button!==0)return;const T=b.currentTarget===n,C=T&&c.matches&&document.body.classList.contains("touch"),w=o.contains(b.target)?-1:a.contains(b.target)?1:0,y=C?n.getBoundingClientRect():null;let S=b.clientX,A=b.clientY,L=0;C&&(L=(y.width-s.offsetWidth)*.5-6,S=y.x+y.width*.5,A=y.y+y.height*.5,Math.hypot(b.clientX-S,b.clientY-A)<s.offsetWidth*.5&&(S=b.clientX,A=b.clientY)),h={id:b.pointerId,x:S,y:A,radius:L,digital:C?0:w,mouse:!T&&b.pointerType==="mouse",tap:w,startX:b.clientX,startY:b.clientY,time:b.timeStamp},b.currentTarget.setPointerCapture(b.pointerId),C&&n.classList.add("engaged"),w&&w===g&&b.timeStamp-x<290&&(e(w),h.tap=0),g=0,M(b)}function v(b){if(!h||h.id!==b.pointerId)return;const T=b.type==="pointerup"&&b.timeStamp-h.time<220&&Math.hypot(b.clientX-h.startX,b.clientY-h.startY)<13?h.tap:0;d(),g=T,x=b.timeStamp}for(const b of[r,n])b.onpointerdown=_,b.onpointermove=M,b.onpointerup=b.onpointercancel=b.onlostpointercapture=v;return f}function h_(i,t,e){const n=new th(16777215,11255807,1.94),s=new nh(16777215,3.05);i.add(s,s.target,n);for(const h of[s,n])h.layers.enable(1);t.shadowMap.enabled=s.castShadow=!0,t.shadowMap.type=gf,t.shadowMap.autoUpdate=!1;const r=e?768:2048;s.shadow.mapSize.set(r,r),Object.assign(s.shadow.camera,{left:-35,right:35,top:35,bottom:-35,near:2,far:138}),s.shadow.camera.updateProjectionMatrix(),s.shadow.bias=-29e-5,s.shadow.normalBias=e?.074:.037,s.shadow.intensity=.87;const o=h=>h.map(g=>new Ft(g)),a=o([16773071,8650744,16757872,6872575]),c=o([12705535,8900607,16769247,11573247]),l=o([9416703,5664991,11959193,15622842]),u=[new D(.96,.91,-.64),new D(-.24,1,-.33),new D(-.68,.49,-.93),new D(.59,.9,-.52)],f=new he(3.05,2.54,3.82,2.13),p=new D;return(h,g)=>{const x=[g.x,g.y,g.z,g.w];p.set(0,0,0),s.color.setRGB(0,0,0),n.color.setRGB(0,0,0),n.groundColor.setRGB(0,0,0);for(let m=0;m<4;m++)if(x[m]){p.addScaledVector(u[m],x[m]);for(const[d,M]of[[s.color,a[m]],[n.color,c[m]],[n.groundColor,l[m]]])d.r+=M.r*x[m],d.g+=M.g*x[m],d.b+=M.b*x[m]}s.intensity=g.dot(f),s.target.position.set(yn(h+18),nn(h+18),-h-18),s.position.copy(s.target.position).addScaledVector(p.normalize(),68),t.shadowMap.needsUpdate=!0}}function d_(){const i=new no({vertexColors:!0,side:Fe,specular:3486788,shininess:27});return i.onBeforeCompile=t=>{t.vertexShader=`attribute float lit; varying float glow;
`+t.vertexShader.replace("#include <color_vertex>",`#include <color_vertex>
 glow=lit;`),t.fragmentShader=`varying float glow;
`+t.fragmentShader.replace("#include <opaque_fragment>",`
     float rim=pow(1.-max(0.,dot(normal,normalize(vViewPosition))),3.);
     outgoingLight+=rim*(.13*diffuseColor.rgb+vec3(.013,.024,.052));
     outgoingLight=mix(outgoingLight,diffuseColor.rgb,glow);
     #include <opaque_fragment>`)},i}function p_(i,t,e,n){const s=new sn;s.layers.set(1);const r=new D,o=new D,a=new _i(640,360);return n.reflection.value=a.texture,c=>{const l=nn(c),u=e.position;r.set(0,1,(nn(c+10)-l)/10).normalize(),s.position.copy(u).addScaledVector(r,-2*(u.y-l)*r.y),o.set(0,0,-1).applyQuaternion(e.quaternion).reflect(r),s.up.set(0,1,0).applyQuaternion(e.quaternion).reflect(r),s.lookAt(o.add(s.position)),s.projectionMatrix.copy(e.projectionMatrix),s.updateMatrixWorld(),n.mirror.value.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i.setRenderTarget(a),i.render(t,s),i.setRenderTarget(null)}}function m_(i){const t=new no({vertexColors:!0,side:Fe,specular:2565432,shininess:41});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,i),e.vertexShader=`varying vec2 st; varying vec4 reflected; uniform mat4 mirror;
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
       #include <opaque_fragment>`)},t}function g_(i){const t=["#a2e6ff","#135395","#ffae77","#512c93"].map(o=>new Ft(o)),e=new he(.014,.0175,.0148,.014),n=new de(new Fi(324,36,18),new Ne({side:Je,depthWrite:!1,uniforms:{time:{value:0},weights:{value:new he}},vertexShader:`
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
  `}));n.layers.enable(1),n.renderOrder=-100,i.add(n);const{weights:s,time:r}=n.material.uniforms;return(o,a,c)=>{const l=En.smoothstep,u=l(c,397,470),f=l(c,847,920),p=l(c,1297,1370);return s.value.set(1-u,u-f,f-p,p),n.position.copy(o.position),r.value=a,i.fog.color.copy(t[0]).lerp(t[1],u).lerp(t[2],f).lerp(t[3],p),i.fog.density=s.value.dot(e),s.value}}function lf(i,t,e){const n=new ie,s=new be(new Float32Array(t),1),r=new be(new Float32Array(t*3),3),o=new be(new Float32Array(t*3),3);n.setAttribute("position",o),n.setAttribute("shade",r),n.setAttribute("size",s);const a=new Ne({uniforms:{resolution:{value:800}},vertexShader:`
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
    }`,blending:Ir,transparent:!0,depthWrite:!1}),c=new Zp(n,a);c.frustumCulled=!1,c.renderOrder=5,i.add(c);let l=0;return{add(u,f,p,h,g,x=1){l>=t||(o.setXYZ(l,u,f,p),s.setX(l,h),r.setXYZ(l,g.r*x,g.g*x,g.b*x),l++)},flush(u){n.setDrawRange(0,l),o.needsUpdate=r.needsUpdate=s.needsUpdate=!0,a.uniforms.resolution.value=u*.81,l=0}}}const{cos:rn,sin:ye,PI:ve}=Math,Xr=2*ve,Re=new bl(1,0),tr=new eo(1,0),ll=new Fi(1,12,8),er="#fff9e6",Pi="#0b70ec",Li="#152849",Gs="#65ffec",va="#ffd846",Qi="#f33c4d",v_="#ffb06f",ul=["#945643","#884136","#ad6247"],x_=new wn;function __(){const i=[],t=[0,.61,.75,.49,-.12],e=[.04,.57,.72,.54,.018];for(let s=1;s<t.length;s++)for(let r of[-1,1]){const o=[0,t[s-1],s-1],a=[0,t[s],s],c=[r*e[s-1],o[1]-.22,o[2]],l=[r*e[s],a[1]-.22,a[2]];r>0?i.push(...o,...a,...c,...a,...l,...c):i.push(...o,...c,...a,...a,...c,...l)}const n=new ie;return n.setAttribute("position",new Ot(i,3)),n.computeVertexNormals(),n}const xa=__();function as({part:i,ball:t},e,n,s,r,o=9){for(let a=0;a<o;a++){const c=a*Xr/o,l=r*(.65+.22*(a%3));i(xa,["#1bc889","#38d355","#adf238"][a%3],e,n,s,l,l,l,.26-.2*(a%3),c)}for(let a=0;a<3;a++)t("#ffba24",e+.42*rn(a*2)*r,n-.25*r,s+.42*ye(a*2)*r,.37*r)}function _a({part:i,pole:t},e){i(Re,"#7d705e",0,-1.15,0,e*.94,1.32,e),t("#ffdf92",0,-.53,0,e,.75,.98,11),t("#84dc51",0,-.075,0,e,.23,.94,11);for(let n=0;n<6;n++){const s=n*Xr/6;i(tr,"#c9ffff",rn(s)*e*1.09,-.77,ye(s)*e*1.09,e*.39,.083,.19,0,-s+ve/2,0,!0)}}function y_(){return ue(i=>{const{part:t}=i;_a(i,1.76);for(let e=0;e<6;e++)t(Ge(.71,7),e%2?"#c1783d":"#ed9b57",.18*e,.41+.79*e,0,.41-e*.032,.98,.41-e*.032,0,0,-.21);as(i,1.01,4.92,0,.99),as(i,-.75,.1,.34,.34,7),t(Re,"#6aab29",.18,.28,1.14,.61,.56,.43)})}function M_(){return ue(i=>{const{pole:t,block:e,glow:n,part:s}=i;_a(i,3.72);for(let r=0;r<5;r++){const o=1.86-.17*r;if(t(r%2?Qi:er,0,r*1.24+.61,0,o,1.25,1-.17/o,12),!(r%2))for(let a=0;a<4;a++)s(Ge(1,8),Li,ye(a*ve/2)*(o-.065),r*1.24+.6,rn(a*ve/2)*(o-.065),.25,.15,.3,ve/2,a*ve/2)}t(Li,0,6.28,0,1.53,.27,1.12,12),t("#ffdb5f",0,7.14,0,1.02,1.45,1,10);for(let r=0;r<8;r++){let o=ye(r*ve/4),a=rn(r*ve/4);e(Li,o,7.14,a,.095,1.55,.095),e(Qi,o*1.51,6.67,a*1.51,.085,.55,.085),s(x_,Qi,1.4*ye(r*ve/4+ve/8),6.94,1.4*rn(r*ve/4+ve/8),1.19,.075,.075,0,r*ve/4+ve/8)}t(Qi,0,8.19,0,1.46,.9,.12,12),t(Li,0,8.79,0,.058,.81),e(Qi,.47,9.09,0,.92,.45,.07),n(va,0,7.25,1.03,4),as(i,-2,.26,1.2,.38),s(Re,"#5bb952",1.86,.43,.65,1.1,.65,1.08)})}function S_(){return ue(i=>{const{part:t,pole:e,block:n}=i;_a(i,4.72);for(const[s,r,o,a]of[[0,-1,4.8,Pi],[1.93,1.26,2.58,"#ff7a40"],[-2.13,1,2.99,Pi]]){n(er,s,o/2,r,2.46,o,2.5),n(a,s,o,r,2.68,.18,2.72),s===0&&t(ll,Pi,s,o,r,1.26,1.56,1.26),n(a,s,.83,r+1.27,.8,1.68,.18);for(let c of[-1,1])n("#10548b",s+c*.78,1.42,r+1.29,.43,.64,.1),n(a,s+c*.78,1.03,r+1.35,.55,.12,.31),n("#10548b",s+c*1.25,o-.93,r,.12,.76,.66);if(o>4){for(let c=-1;c<=1;c++)n(Pi,c*.73,3.71,r+1.24,.44,.88,.16);e("#ffdc52",0,o+1.76,r,.08,.64)}}for(let s of[-3.41,3.35])t(Re,"#36b783",s,.72,0,1.05,1.33,1),as(i,s*.86,.15,1.96,.44)})}function b_(){return ue(({part:i})=>{for(const[t,e,n]of[[-2,.06,1.7],[1,.65,2.48],[3,-.28,1.26],[-.06,-.57,2.18]])i(Re,"#efffff",t,e,0,n*1.28,n*.8,n)})}function E_(){return ue(({part:i,block:t})=>{i(Ge(1.44,8),"#f83e4e",0,.21,0,1.95,.8,.9),i(Ge(1,8),er,0,.64,0,2.81,.22,1.36),t(Li,0,3.46,0,.09,5.6,.11),t(Qi,.51,6,0,1.04,.43,.07);for(const e of[-1,1]){const n=new ie;n.setAttribute("position",new Ot([.15*e,1,0,2.4*e,1,0,.15*e,e===1?5.62:4.66,0],3)),n.computeVertexNormals(),i(n,e===1?er:va,0,0,0,1,1,1,0,0,0,!0)}})}function w_(){return ue(i=>{const{pole:t,block:e}=i;_a(i,3.85),t(er,0,3,0,2.02,6,.64,12),t(Pi,0,.5,0,2.05,.74,.98,12),t(Pi,0,6.75,0,1.82,1.64,.03,12),e(Pi,0,1,1.88,.9,2,.36);for(let n of[-1,1])e(Pi,n*.73,3.18,1.48,.41,.7,.17);as(i,-1.88,.16,1.8,.45),as(i,2.22,.16,1.53,.48)})}function T_(){return ue(({block:i,ball:t})=>{for(let e=0;e<6;e++){let n=e*ve/3;i("#af6322",2*rn(n),2*ye(n),0,4.2,.12,.12,n),i(er,2.66*rn(n)-.37*ye(n),2.66*ye(n)+.37*rn(n),-.045,2.51,.65,.063,n),i(va,3.55*rn(n)-.37*ye(n),3.55*ye(n)+.37*rn(n),.016,.24,.66,.07,n)}t(Qi,0,0,.05,.47)})}function A_(){return ue(i=>{const{part:t,pole:e}=i;e("#ac6244",0,-1.36,0,.78,2.47,4.51,8),e("#91db34",0,.12,0,3.68,.68,.98,8),t(Re,"#4ebb52",.74,1.1,-1,1.6,1.3,1.5),t(Re,"#6fce34",-1.04,1,-1.26,.84,.83,.78),t(Re,"#8d6659",-.74,-2.61,.38,.56,.94,.56),t(Re,"#8d6659",.52,-3.83,.38,.24,.44,.24);for(let n=0;n<5;n++)i.ball("#ffc038",n*.51-1,.53,1.87,.24);as(i,1.61,.69,.69,.35);for(let n=0;n<4;n++){const s=3.4+.61*(n%3),r=n%2?"#5df8ec":"#3ccaea";i.block(r,n*.32-.6,.5-s*.5,3.36,.35,s,.33,0,!0),i.ball(r,n*.32-.6,.07-s,3.36,.087,!0)}})}function uf(i,t){return ue(({part:e,pole:n,glow:s,ball:r})=>{e(Re,"#2455a1",0,.17,0,2.1,.93,1.82);for(let o=0;o<3;o++){const a=(o-1)*1.1,c=[2.4,3.7,2.81][o],l=(o-1)*.46;n(i,a,c/2,l,.3,c,.69,7);for(let u of[-1,1]){const f=.57*u,p=c*(u>0?.73:.55);e(Ge(1,6),i,a+f*.5,p,l,.16,.92,.16,0,0,-u*.83),n(i,a+f,p+.49,l,.17,.46,.87,6),r(t,a+f,p+.8,l,.21,!0)}r(t,a,c,l,.27,!0),s(i,a,c,l,2.3),e(xa,"#13bfac",a,.49,l,.51,.53,.55,-1.16,o*1.27)}})}function R_(){return ue(({part:i,pole:t,glow:e,ball:n})=>{i(Re,"#473584",.1,0,0,2.7,1.01,2.86);for(let s=0;s<7;s++){const r=1.4*rn(s),o=1.4*ye(s),a=1.1+.56*ye(s*2),c=s%2?"#f97746":"#d92a96";t(c,r,.6+a/2,o,.23,a,1.75,8),t("#ffcc75",r,.64+a,o,.43,.16,1,8),t("#651f78",r,.74+a,o,.32,.05,1,8),s%2&&e(v_,r,.9+a,o,1.64)}for(let s=0;s<6;s++)i(xa,s%2?"#00d995":"#47edda",0,.65,0,.72,.56,1.08,-1.45+.34*s%1,s),n("#b2fff2",.3,.7+s*.58,.4,.125,!0)})}function ff(i){return ue(({part:t,pole:e,ball:n,glow:s})=>{e(i,0,.4,0,1.2,.9,.74,12),t(Re,i,0,.72,0,1.11,.77,1.11),e(Gs,0,0,0,1.17,.15,1.05,12);for(let r=0;r<8;r++){const o=Xr*r/8,a=rn(o)*.92,c=ye(o)*.92,l=r%2?1.42:1.92;n(i,a*1.2,.12,c*1.2,.28),t(Ge(.94,5),i,a,-.51,c,.09,1.17,.09,0,0,.27),t(Ge(.7,5),i,a+.04,-1.06-l/2,c,.078,l,.078,0,0,-.18),n(Gs,a-.07,-1.03-l,c,.135,!0),n(Gs,a,.81,c,.09,!0)}s(i,0,.42,0,5.8);for(let r of[-1,1])n(Li,.32*r,.61,1.02,.13)})}function C_(){return ue(({part:i,ball:t})=>{const e=[[-1.9,.6,-.31],[.5,1.5,-.2],[1.8,.44,.66],[-.4,-.75,.21],[-3.6,-.6,-.12]];for(const[n,s,r]of e){const o=s>.5?"#ff692c":"#ffcc1c";i(Re,o,n,s,r,.96,.52,.35),i(Re,o,n-1,s,r,.4,.5,.11),i(tr,"#fff5ce",n+.14,s,r,.13,.56,.43),i(tr,"#fff5ce",n-.42,s,r,.11,.48,.36);for(let a of[-1,1])t(Li,n+.52,s+.07,r+a*.25,.115)}})}function P_(){return ue(({part:i,ball:t})=>{const e="#268fd9";i(ll,e,0,0,0,3.12,1.42,1.46),i(ll,"#d5fbff",.46,-.58,0,2.59,.94,1.26),i(tr,e,-3.2,.44,0,2.24,.81,.88,0,0,-.36);for(let n of[-1,1]){i(Re,e,-5.28,1.1,n*.92,1.23,.21,1.31,0,-.6*n),i(Re,e,.01,-.81,1.61*n,1.58,.32,.55,0,.63*n,.27),t(Li,1.74,.05,1.21*n,.18),t("#ffffff",1.81,.105,1.36*n,.056,!0);for(let s=0;s<5;s++)t("#88daf6",-1.5+s*.51,.79+.11*rn(s),n*1.07,.09)}i(tr,e,-1.2,1.36,0,.52,.54,.17,0,0,.52)})}function L_(){return ue(({part:i,pole:t})=>{for(const[e,n,s]of[[-1,0,9],[2,1,6],[3,-2,4]]){i(Ge(.54,6),"#174883",e,s*.38,n,2.4,s,2.1),i(Re,"#2e79c3",e,s*.84,n,1.66,1.2,1.67);for(let r=0;r<5;r++)t(r%2?"#18859e":"#0fa9a2",e+ye(r)*1.4,s*.84+r*.09,n+rn(r),.11,1.88+ye(r),.72,5)}})}function D_(){return ue(({part:i})=>{for(const[t,e,n]of[[0,0,1],[-3.35,1,.64],[2.54,-1.1,.8]]){let s=-1.87;for(const[r,o,a,c]of[[4,4.14,"#db693c",.63],[.42,2.66,"#ffb35e",.98],[3.52,2.53,"#ce5038",.78],[.59,1.94,"#ff8851",.95],[1.14,1.83,"#ed6c3e",.97],[.68,2.22,"#9e3d35",1.12],[.5,2.64,"#ffac63",.9]])i(Ge(c,7),a,t,s+r*n*.5,e,o*n,r*n+.014,o*n,0,t),s+=r*n}})}function I_(){return ue(({part:i})=>{i(Ge(.08,4),"#f5a540",0,4,0,9.8,9.6,9.8,0,ve/4),i(Ge(.01,4),"#ffe482",0,9.02,0,1.22,1.24,1.22,0,ve/4);for(let t=0;t<9;t++){const e=9.4-t*.98;i(Ge(.97,4),t===6?"#ab503a":"#ffbf61",0,t,0,e,.19,e,0,ve/4)}})}function U_(){return ue(({pole:i,block:t,part:e,glow:n})=>{i(ul[1],0,.49,0,1.81,1.62,.84,4),e(Ge(.7,4),ul[2],0,3.47,0,1.34,5.1,1.34,0,ve/4),e(Ge(.024,4),va,0,6.99,0,1.21,2,1.21,0,ve/4);for(let s of[1.21,1.58,5.81])t("#ffb343",0,s,0,2.03,.22,2.03);for(let s=0;s<3;s++)t("#fff38b",0,2.64+s,1.01-s*.085,.32,.32,.12,.79,!0),n("#ff983f",0,2.6+s,1.13,1.5)})}function N_(){return ue(({part:i,pole:t,ball:e})=>{const n="#109d72";i(Re,ul[0],0,.08,0,1,.77,1.11);const s=(r,o,a,c,l)=>{t(n,r,o+l*.5,a,c,l,1,7),e(n,r,o+l,a,c),e("#fc376a",r-.08,o+l+c*.91,a,.176)};s(0,0,0,.39,3.28);for(let r of[-1,1]){const o=1.45+r*.23;i(Ge(1,7),n,r*.52,o,0,.24,.85,.24,0,0,ve/2),s(r*.88,o-.17,0,.23,1.03),i(xa,"#b2cc3a",r*.63,.1,.18,.4,.49,.35,-1.12,r)}})}function hf(i,t){return ue(({part:e,block:n,pole:s,glow:r})=>{const o=[[.43,.37],[.68,1.25],[1.74,2.75],[2.02,3.73],[1.87,4.55],[1.23,5.25],[.37,5.68],[.01,5.71]];for(let a=0;a<16;a++){const c=new Tl(o.map(([l,u])=>new dt(l,u)),2,a*Xr/16,Xr/16+.004);e(c,a%2?t:i,0,0,0,1,1,1)}s("#6b4052",0,-.33,0,.42,.55,1.15,7);for(let a of[-1,1])for(let c of[-1,1])n("#743550",a*.3,.26,c*.29,.04,.78,.04);s("#ffca3e",0,.46,0,.46,.13,1),r("#ff9d32",0,.17,.2,1.52)})}function ac(i){return ue(({block:t,part:e,glow:n,pole:s})=>{const r=["#171a4f","#25205b","#181339"][i],o=["#25f4ff","#ff5bca","#b78cff"][i],a=Ke(320+i),c=[16,22,13][i];t(r,0,c/2-5,0,4.55,c+10,4.56),t("#392c7e",0,c+.26,0,4.86,.57,4.86);for(let u of[-1,1])t(o,u*2.26,c/2-5,2.27,.079,c+10,.16,0,!0),t(o,u*2.26,c/2-5,-2.27,.079,c+10,.16,0,!0),t(o,u*2.38,c-.29,0,.12,.17,4.81,0,!0),t(o,0,c-.29,u*2.34,4.81,.17,.12,0,!0);const l=Math.floor(c/1.26);for(let u=-2;u<l;u++){const f=u*1.26,p=a()>.29?o:"#ffe3bf",h=a()>.58?3.32:1.88;t(p,0,f,2.3,h,.16,.05,0,!0);for(let g of[-1,1])t(p,g*2.29,f,0,.05,.19,h,0,!0);u%3===1&&t("#453f82",0,f-.41,0,4.69,.12,4.72)}i===1?(e(Ge(.45,4),r,0,c+2.1,0,3.14,3.14,3.14,0,ve/4),s(o,0,c+5.27,0,.13,4.61,.09,6),n(o,0,c+7.54,0,2.9)):(t(r,0,c+.96,0,2.96,.97,2.96),t(o,0,c+1.56,0,2.88,.168,2.88,0,!0))})}function F_(){return ue(({part:i,block:t,glow:e})=>{i(Re,"#cbddfa",0,0,0,1.97,.45,.98),i(Re,"#4a268a",-.23,.37,0,1.06,.47,.69),t("#b3f8ff",0,.21,.68,1.88,.11,.06,0,!0);for(let n of[-1,1])i(Re,"#d94076",-.7,0,n*.87,1.44,.29,.28),i(tr,Gs,-2.15,0,n*.87,.84,.12,.12,0,0,0,!0),e(Gs,-1.86,0,n*.87,2.67)})}function O_(){return ue(({part:i,block:t,glow:e})=>{for(let n of[1,1.14]){const s=new Bn(1,.035,5,24);i(s,n===1?Gs:"#ff3baf",0,0,0,n,n,n,0,0,0,!0)}for(let n of[-1,1])t("#8d96ff",n*.21,0,0,.24,.072,.15,-n*.68,!0),e("#98a6ff",n*.28,-.12,0,1.33)})}const cc=(i,t)=>({y:t.y+.61*ye(i*1.31+t.d),tilt:.061*ye(.86*i+t.d)}),lc=(i,t)=>({x:t.x+1.63*ye(i*.67+t.d),y:t.y+.64*ye(i*1.8+t.d),tilt:.115*ye(1.8*i+t.d)}),uc=(i,t)=>({y:t.y+.58*ye(.96*i+t.d)}),z_=(i,t)=>({x:t.x+4.3*ye(i*.14+t.d)}),B_=(i,t)=>({tilt:i*.97+t.d}),df=(i,t)=>({x:t.x+4.31*ye(.56*i+t.d),tilt:.088*ye(i*2+t.d)});function k_(){const i={palm:y_(),lightTower:M_(),village:S_(),mill:w_(),wings:T_(),floating:A_(),cloud:b_(),yacht:E_(),crimson:uf("#f44278","#ffb9a4"),lemon:uf("#ff922d","#fff892"),sponge:R_(),reef:L_(),jelly:ff("#fd7ada"),blueJelly:ff("#43bfff"),shoal:C_(),whale:P_(),mesa:D_(),cactus:N_(),obelisk:U_(),pyramid:I_(),balloon:hf("#f64554","#fff7ca"),azure:hf("#156eac","#ffcf52"),cyanTower:ac(0),pinkTower:ac(1),indigoTower:ac(2),rim:O_(),flight:F_()},t=[],e=Ke(737);function n(s,r,o,a=1,c=0,l=0,u){const f={name:s,d:r,x:yn(r)+o,y:nn(r)+l,z:-r,s:a,angle:c,motion:u};t.push(f),s==="mill"&&t.push({...f,name:"wings",x:f.x+ye(c)*1.95*a,y:f.y+5.73*a,z:f.z+rn(c)*1.95*a,motion:B_})}n("palm",9.5,-9.28,.86,-.14),n("palm",11.8,10.93,.99,.62),n("lightTower",18,-10.64,1.08,.32),n("mill",22,11.48,1.34,-.39),n("village",31,-11.77,1.15,.36),n("palm",34,7.86,.77),n("floating",38,8.91,1.37,-.44,16.63,uc),n("floating",44,-21.31,1.54,.25,18.8,uc);for(let s of[-1,1]){for(let r=40+e()*8;r<445;r+=9+e()*5){const o=e();o<.58?n("palm",r,s*(9.23+e()*1.6),.72+.49*e(),s*e()*1.4):n(o<.74?"mill":o<.83?"lightTower":"village",r,s*(12+e()*1.9),.87+e()*.41,-s*(.28+e()*.61))}for(let r=55;r<440;r+=18+24*e())n("floating",r,s*(16+e()*18),1.24+e(),-s*e(),13+e()*8,uc),n(r%2<1?"village":"yacht",r+9,s*(22+e()*9),1.24+e(),e(),r%2<1?0:-.84);for(let r=49;r<435;r+=13+e()*22)n("cloud",r,s*(8+e()*28),1.4+e()*1.9,e()*.45,10+17*e(),z_);for(let r=452+4*e();r<896;r+=3.49+e()*3.1){let o=e();n(o<.34?"sponge":o<.7?"crimson":"lemon",r,s*(9.21+e()*2),.64+.78*e(),e()*2,-.67)}for(let r=455+e()*7;r<893;r+=8+e()*8)n("reef",r,s*(18+e()*12),1.1+e(),e()*.41,-1),e()>.73?n("shoal",r,s*(12+e()*3),.69+e()*.56,s>0?ve:0,3.9+e()*5,lc):n(e()>.5?"blueJelly":"jelly",r,s*(9.55+e()*4),.76+e()*.93,0,4.33+e()*5.4,cc);for(let r=468+e()*14;r<889;r+=24+e()*17)n("shoal",r,s*(4.84+e()*2),.66+e()*.46,s>0?ve:0,9.12+e()*3,lc);for(let r=904+e()*3;r<1346;r+=6+e()*5)e()>.67?n("obelisk",r,s*(8.81+e()),.73+.53*e(),e()*.56):n("cactus",r,s*(7.94+e()*3),.72+e()*.89,e()*1.32);for(let r=918+e()*8;r<1345;r+=14+e()*17)n("mesa",r,s*(16+e()*8),.68+.69*e(),e()*1.23),n("mesa",r+4,s*(29+e()*9),1.31+e()*.75,e()*1.42);for(let r=920+e()*22;r<1346;r+=38+e()*31)n(e()<.42?"azure":"balloon",r,s*(6+e()*7),.87+.64*e(),0,7+e()*8,cc);for(let r=1350+e()*6;r<kn+109;r+=7+e()*5){const o=e(),a=.56+e()*.79;n(o<.29?"cyanTower":o<.55?"pinkTower":"indigoTower",r,s*(11+e()*4),a,s*e()*.38,-5),n(e()>.5?"pinkTower":"cyanTower",r+5,s*(22+e()*11),1.19+e()*.91,e()*.78,-4),o<.45&&n("flight",r,s*(11+e()*5),.68+e()*.52,-s*.24,4+e()*10,df),o>.72&&n("rim",r,s*7.53,1.15,-s*.52,3.15,cc)}}for(let s=480;s<886;s+=97.1){const r=e()>.5?1:-1;n("whale",s,r*3,1.5+e()*.6,r>0?ve+.09:-.12,10.9+e()*2,lc)}for(let s=0;s<5;s++)n("pyramid",948+s*88,(s%2?1:-1)*26,1.61,.36);for(let s=1350;s<kn;s+=57)n("flight",s,e()*10-5,1.12,e()>.5?ve:.18,8.7+e()*2,df);return t.sort((s,r)=>s.d-r.d),{assets:i,props:t}}function V_(){const t=new Uint8Array(65536),e=["#4a6992","#eaffff","#6180b8","#1b2b54","#98bfe8","#f8ffff","#819fd8"].map(o=>new Ft(o)),n=new Ft,s=new Ft(1,1,.86);for(let o=0;o<128;o++)for(let a=0;a<128;a++){const c=a/128,l=o/128,u=En.clamp((l-.06*Math.cos(8*c))*6,0,5.99);n.copy(e[Math.floor(u)]).lerp(e[Math.floor(u)+1],u%1);const f=Math.exp(-120*(c-.71)**2-75*(l-.74)**2);n.lerp(s,f),n.multiplyScalar(1-.45*Math.min(1,4*((c-.5)**2+(l-.5)**2))**3),n.convertLinearToSRGB(),t.set([255*n.r,255*n.g,255*n.b,255],(o*128+a)*4)}const r=new Qr(t,128,128);return r.colorSpace=Mn,r.magFilter=r.minFilter=on,r.needsUpdate=!0,new Pm({matcap:r,vertexColors:!0,fog:!1})}function H_(i){const t=new $n;i.add(t),t.rotation.x=-.43;const e=V_(),n=new da({vertexColors:!0,fog:!1}),s=new no({vertexColors:!0,specular:4540776,shininess:40,fog:!1});s.onBeforeCompile=w=>{w.fragmentShader=w.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 eye=normalize(vViewPosition);
      float edge=pow(1.-clamp(dot(eye,normal),0.,1.),3.);
      float sheen=pow(max(0.,dot(reflect(-eye,normal),vec3(-.36,.8,.48))),16.);
      outgoingLight+=vec3(.30,.63,1.)*(.24*edge+.18*sheen);
      #include <opaque_fragment>
    `)};const r=15661823,o=16757073,a=1451346,c=1598171,l=15727615,u=2551551,f=16737825,p=16737577,h=new Map([[e,[]],[s,[]],[n,[]]]);function g(w,y,S=0,A=0,L=0,F=0){w.rotateZ(F),w.translate(S,A,L),w.deleteAttribute("uv");const U=new Ft(y),N=new Float32Array(w.attributes.position.count*3);for(let O=0;O<N.length;O+=3)U.toArray(N,O);w.setAttribute("color",new be(N,3)),h.get(y===o||y===r?e:y===u||y===p?n:s).push(w)}function x(){const w=new $n;for(const[y,S]of h){if(!S.length)continue;const A=new de(ch(S),y);w.add(A);for(const L of S)L.dispose();S.length=0}return t.add(w),w}function m(w,y,S,A,L,F=L,U=L,N=0,O=12){g(new Fi(1,O,Math.round(O*.67)).scale(L,F,U),w,y,S,A,N)}function d(w,y,S,A,L,F,U,N,O,X=0){const k=new Fi(1,O,Math.ceil(O*.25),0,Math.PI*2,0,N);g(k.rotateX(Math.PI/2-X).scale(L,F,U),w,y,S,A)}function M(w,y,S,A=12,L=8){const F=new Vf(S.map(U=>new D(...U)));g(new Al(F,A,y,L),w)}function _(w,y,S,A,L,F,U=0){g(new Bn(y,S,8,y>7?56:18).rotateY(U),w,A,L,F)}M(a,3.1,[[-68,6,0],[-38,3,0],[-20,-2,0],[0,1,0],[20,-2,0],[38,3,0],[68,6,0]],32);for(const w of[-1,1]){const y=[[w*73,-21,3],[w*79,1,-4],[w*69,8,-14],[w*52,10,-17],[w*32,5,-10],[w*21,-3,-7]];M(a,4.9,y,32),M(l,3.55,y.map(([S,A,L])=>[S,A+2,L]),32),M(c,1.71,y.map(([S,A,L])=>[S,A+1.8,L+3.1]),32),M(u,.56,y.map(([S,A,L])=>[S,A+2.7,L+4.63]),32),_(r,3.02,.83,66*w,5.87,0,Math.PI/2),M(c,3.78,[[w*35,2,0],[w*18,-2,0],[w*8,-5,5]]),M(u,.56,[[w*31,2.2,2.48],[w*18,-1.3,3.68],[w*8,-4,7.62]]),M(a,3.5,[[w*20,-2,0],[w*21,-12,2],[w*22,-20,13]]);for(const S of[35,60])_(r,3.44,1.08,S*w,.11*S,0,Math.PI/2);m(a,31*w,4,1,4.38,5.2,4.8,0,20),m(r,31*w,8,1.5,3.56,1.64,3.5,0,16),m(f,31*w,9.26,1.7,2.97,1.54,2.93,0,16),_(r,1.53,.46,31*w,4.7,5.6),m(a,31*w,4.7,5.53,1.4),m(u,31*w,4.7,6.55,.82);for(let S=0;S<3;S++)m(l,(24-S*2.6)*w,2.89-S*.55,2.63,.58,1.33,.48,-.5*w)}const v=x(),b=[-1,1].map(w=>{m(a,2*w,-16,5,9.5,13,7,.24*w),m(a,0,2,2,10.2,10.5,8,0,20);for(let S=0;S<4;S++){const A=(S-1.5)*w*4.89,L=7-.31*(S-1)**2;m(a,A,L,2,2.68,5.74,6.7,0,12),d(f,A,L+.66,2,4.5,4.92,7.47,.46,16,.42)}m(a,-w*8.48,-.5,6.3,4.46,7.2,4.12,-.58*w,16),m(c,-w*8.75,.52,8.41,3.69,5.47,3.35,-.58*w,18),m(c,0,1.46,7,9.46,7.65,4.38,0,18),d(l,0,1.46,7,9.83,7.98,4.84,1.08,32);for(let S=0;S<2;S++){const A=[];for(let L=-4;L<=4;L++){const F=5.52-3.38*S-.66*Math.abs(L);A.push([L,F,7+4.84*Math.sqrt(1-(L/9.83)**2-((F-1.46)/7.98)**2)])}M(S?a:c,.91,A,12)}m(a,.25*w,-6.18,6.32,10.36,3.07,6.88,.11*w,18),m(f,.25*w,-8.93,5.7,10.56,2.86,7.71,.11*w,18),m(l,.25*w,-11.06,5.7,10.27,2.26,7.64,.11*w,18);const y=x();return y.rotation.z=w*.11,y});m(a,0,0,3,13.4,12.75,5.6,0,28),_(r,10.58,1.33,0,0,7.45),_(c,9.39,.57,0,0,8.12),g(new kr(9.26,60),1190484,0,0,8.72),_(u,8.94,.17,0,0,8.77);for(let w=-10;w<=10;w++){const y=w*.205,S=w%2===0,A=S?7:7.46;g(new wn(S?.47:.2,S?1.64:.77,.16),w>5?p:u,Math.sin(y)*A,Math.cos(y)*A,8.94,-y)}g(new Ks(5.08,5.4,48,1,-.48,4.1),3569339,0,0,8.83),g(new Ks(5.08,5.4,12,1,-.48,1.04),p,0,0,8.84);const T=x();g(new Vn(.07,.67,7.3,8),p,0,3.78,9.45),m(a,0,0,9.59,2.15,2.15,.93,0,18),_(r,1.62,.38,0,0,10.09),m(o,0,0,10.35,1.36,1.36,.66,0,18);const C=x();return(w,y,S,A,L,F,U,N,O)=>{const X=En.clamp(i.aspect/1.7777777777777777,.25,1.35),k=Math.min(1,.42+.66*X),rt=Math.max(.31,X),ct=Math.sin(w*4.3)*.6+L*(Math.sin(w*13)+.48*Math.sin(w*22)),gt=Math.tan(En.degToRad(i.fov*.5))/Math.tan(65*Math.PI/360);t.position.set(0,-.54*gt,-1),t.scale.setScalar(.01*gt),t.rotation.z=-.042*y/Math.max(.8,rt),t.position.y+=.01*gt*(ct*.59-1.6*S-2.6*A-1.5*F+2.4*U),t.rotation.x=-.43+.095*F-.08*U,v.scale.set(rt,k,k);for(let _t=0;_t<2;_t++)b[_t].position.x=(_t?1:-1)*48*rt,b[_t].rotation.y=(_t?-.16:.16)*rt-.09*y,b[_t].scale.setScalar(k);T.scale.setScalar(k),C.scale.setScalar(k),C.rotation.z=1.95-L*2.93,s.emissive.setHex(N?410195:O?3542578:0)}}const{PI:Jo,cos:Us,sin:Pe}=Math,vr=i=>-Math.atan((yn(i+2)-yn(i-2))/4),ks=i=>{let t=De(i,0,1);return t*t*(3-2*t)},qn=i=>new Ft(i);function G_(i,t){const e=[0,1.49,1.54,1.66,1.71,4.26,4.34,4.43,4.51,4.75,4.88,4.97,5,5.18,5.4,5.5,5.55,6,9,14,22,34,50,78,126],n=177,s=e.length*2-1,r=new Bi(1,1,s-1,n-1);r.index.array.reverse();const{position:o,uv:a}=r.attributes,c=new be(new Float32Array(n*s*3),3);r.setAttribute("color",c);const l=new de(r,m_(t));l.receiveShadow=!0,l.frustumCulled=!1,i.add(l);let u=-100;const f=[["#355879","#43d6d9","#188eb6","#ff5a43"],["#103963","#1c5881","#193267","#25b0e8"],["#925141","#ffbc60","#b8533a","#85314e"],["#242048","#190f3f","#22164a","#21eeff"]].map(m=>m.map(qn)),p=f[0].map(m=>m.clone()),h=new Ft,g=qn("#153562"),x=qn("#fbffff");return m=>{const d=Math.floor(m/12)*12-15;if(u!==d){u=d;for(let M=0;M<n;M++){const _=u+M,v=yn(_),b=nn(_),T=De(Math.floor((_+14)/450),0,3),C=ks((_-450*T+14)/28);for(let L=0;L<4;L++)p[L].copy(f[Math.max(0,T-1)][L]).lerp(f[T][L],C);const[w,y,S,A]=p;for(let L=0;L<s;L++){const F=L-e.length+1,U=e[Math.abs(F)],N=Math.sign(F)*U,O=Pe(_*.29+N*.65)+.44*Pe(_*.67-U)+.25*Pe(_*.81+N*.3);let X=.005*U*U;if(h.copy(w).multiplyScalar(.94+.026*O+.022*Us(_*Jo/5)),(U===4.75||U===4.88)&&h.copy(g),U>=4.97&&U<=5.5&&(X=U<5?.14:U===5?.38:U===5.5?.23:.45,h.copy(Math.floor(_/4)%2?A:x),U===5&&h.multiplyScalar(.69)),U>5.5){const k=ks((_-876)/54)*ks((1360-_)/33),rt=ks((_-1320)/70);X=-.92-.03*O-4.15*rt+k*(1.04+Math.max(0,U-8)*(.064+.045*O)),h.copy(y).lerp(S,De(.28+.15*O+.16*Pe(U*.38-_*.09),0,.98)),U===5.55&&h.copy(g)}o.setXYZ(M*s+L,v+N,b+X,-_),a.setXY(M*s+L,N,_),c.setXYZ(M*s+L,h.r,h.g,h.b)}}o.needsUpdate=a.needsUpdate=c.needsUpdate=!0,r.computeVertexNormals()}}}function W_(i,t){const e=new gx({canvas:i,antialias:!0,powerPreference:"high-performance",alpha:!1}),n=new Of,s=new sn(65,1,.035,400);n.background=qn("#3b5894"),n.fog=new pa(7441352,.016),n.add(s);const r=matchMedia("(pointer: coarse)").matches,o=h_(n,e,r),a={reflection:{value:null},mirror:{value:new ee},wet:{value:r?0:1},seconds:{value:0},zone:{value:new he}},c=r?null:p_(e,n,s,a),l=g_(n),u=G_(n,a),f=H_(s),{assets:p,props:h}=k_();Object.assign(p,Rx());for(let $=5;$<kn;$+=9)for(const st of[-1,1])h.push({name:"marker",d:$,x:yn($)+st*5.22,y:nn($)+.37,z:-$,s:1,angle:vr($)});for(let $=450;$<=kn;$+=450)h.push({name:$===kn?"finish":"portal",d:$,x:yn($),y:nn($),z:-$,s:1,angle:vr($)});h.sort(($,st)=>$.d-st.d);const g=lf(n,2100,!0),x=lf(n,1150,!1),m=new Bi(1,1).rotateX(-Jo/2),d=new Qc(m,new Ne({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;void main(){float r=distance(v,vec2(.5));gl_FragColor=vec4(.12,.21,.46,.47*(1.-smoothstep(.02,.5,r)));}"}),150);d.frustumCulled=!1,n.add(d);const M=new ee;function _($,st,pt,Xt,kt){if(d.count>=150)return;const I=Math.atan(nn(-pt+.5)-nn(-pt-.5));M.makeRotationX(I).scale(C.set(Xt,1,kt)).setPosition($,st+.034,pt),d.setMatrixAt(d.count++,M)}const v=d_(),b=new ee,T=new ee,C=new D;for(const[$,st]of Object.entries(p)){const pt=new Qc(st.geo,v,$==="marker"?42:48);pt.frustumCulled=!1,pt.count=0,pt.castShadow=$!=="cloud",pt.receiveShadow=!0,pt.layers.enable(1),pt.instanceMatrix.setUsage(Af),st.mesh=pt,n.add(pt)}function w($,st,pt,Xt,kt,I,Y,G=0){const{mesh:K,lights:j}=p[$];if(!(K.count>=K.instanceMatrix.count)&&(b.makeRotationY(I),G&&b.multiply(T.makeRotationZ(G)),b.scale(C.setScalar(kt)).setPosition(st,pt,Xt),K.setMatrixAt(K.count++,b),!(s.position.z-Xt>69)))for(let at=0;at<j.length;at++){const et=j[at];C.set(et.x,et.y,et.z).applyMatrix4(b),g.add(C.x,C.y,C.z,et.r*kt,et.c,.85+.14*Pe(Y*4+2*at+st))}}const y=Ke(929),S=qn("#f1ffff"),A=qn("#ffe53d"),L=qn("#34fff4"),F={shield:L,magnet:qn("#ff5398"),boost:qn("#ff8930"),prism:qn("#e676ff")},U=Array.from({length:410},()=>[y()*54-27,y()*18,y()*60,.035+y()*.065]);let N=[];function O($,st,pt,Xt,kt=20){for(let I=0;I<kt;I++){const Y=y()*Jo*2,G=y()*3+1;N.push({x:$,y:st,z:pt,dx:Us(Y)*G,dy:Pe(Y)*G+2,dz:y()*4+8,age:0,col:Xt})}}function X($,st){if($==="star"&&O(st.x+yn(st.d),nn(st.d)+1.3,-st.d,A,19),$==="pickup"&&O(s.position.x,s.position.y-.4,s.position.z-2,F[st.kind],38),($==="guard"||$==="dodge")&&O(s.position.x,s.position.y-.64,s.position.z-2,L,26),$==="hit"&&O(s.position.x,s.position.y-.6,s.position.z-2,S,48),$==="finish")for(let pt=0;pt<5;pt++)O(s.position.x-5+pt*2.5,s.position.y+1+3*y(),s.position.z-9,pt%2?A:L,55)}let k=Math.min(1.5,window.devicePixelRatio),rt=65,ct=0;function gt(){const $=i.clientWidth,st=i.clientHeight;s.aspect=$/st,rt=s.fov=s.aspect<.98?Math.min(90,65+(.98-s.aspect)*48):65,s.updateProjectionMatrix(),e.setPixelRatio(Math.min(k,Math.sqrt(265e4/($*st)))),e.setSize($,st,!1)}window.addEventListener("resize",gt),gt();const _t=Ke(511),Bt=Array.from({length:220},()=>[_t()*9.7-4.85,_t()*38,.016+_t()*.042]);let Wt=0,jt=0;function tt($,st,pt,Xt){const kt=$.d;ct+=(($.boost>0&&!t?1:0)-ct)*(1-Math.exp(-pt*6)),Math.abs(s.fov-rt-ct*7)>.01&&(s.fov=rt+ct*7,s.updateProjectionMatrix());const I=De($.dx*.064,-1,1),Y=$.speed/20,G=t?0:1,K=Xt?G:0,j=-Math.atan((yn(kt+13)-yn(kt))/13),at=Math.atan((nn(kt+11)-nn(kt))/11),et=Pe(st*5)*.013*Y+Pe(st*2)*.027*K;s.position.set(yn(kt)+$.x,nn(kt)+2.04+$.air-1.11*$.duck+et+.1*G*$.bump*Pe(st*31),-kt),s.rotation.set(at-(Xt?.013:.106)-$.air*.048-$.duck*.072+G*$.bump*.032*Us(34*st),j-.027*I+K*.016*Pe(.29*st),G*(-I*.041+.011*$.bump*Pe(32*st)),"YXZ"),a.zone.value=l(s,st*G,kt),a.seconds.value=st*G,o(kt,a.zone.value),u(kt),d.count=0;for(const V of Object.values(p))V.mesh.count=0;for(const V of h){if(V.d<kt-8)continue;if(V.d>kt+136)break;const xt=V.motion?{...V,...V.motion(st*G,V)}:V;w(xt.name,xt.x,xt.y,xt.z,xt.s,xt.angle,st,xt.tilt)}for(const V of $.items){let xt=V.d-kt;if(V.done||xt<-1)continue;if(xt>109)break;let Et=yn(V.d)+V.x,P=nn(V.d);const E=V.kind==="hurdle"||V.kind==="beam";if(_(Et,P+V.x*V.x*.005,-V.d,E?11:V.kind==="block"?3.5:1.44,1.18),V.kind==="block")w("obstacle",Et,P+.03,-V.d,1,vr(V.d),st);else if(E)w(V.kind,Et,P,-V.d,1,0,st);else if(V.kind!=="star"){const B=P+1.26+.11*Pe(st*3+V.d);w(V.kind,Et,B,-V.d,1,vr(V.d)+.2*Pe(st*2.8),st);for(let q=0;q<5;q++){const nt=st*2+q*Jo*.4;x.add(Et+.92*Us(nt),B+.92*Pe(nt),-V.d+.1,.097,F[V.kind])}}else{const B=V.pulled?ks(1-xt/8):0;Et+=(s.position.x-Et)*B;const q=P+1.25+.12*Pe(st*2.9+V.d)+.54*B;w("reward",Et,q,-V.d,1-.45*B,vr(V.d)+.74*Pe(st*2.15+V.d*.18),st),g.add(Et,q,-V.d+.27,2.5,V.pulled?L:A,.72);for(let nt=0;nt<3;nt++){let Q=st*1.9+nt*2.09+V.d;x.add(Et+.7*Us(Q),q+.66*Pe(Q),-V.d+.17,.103,S)}}}d.instanceMatrix.needsUpdate=!0;for(const V of Object.values(p))V.mesh.instanceMatrix.needsUpdate=!0;if($.lastZone!==0)for(const[V,xt,Et,P]of U){const E=(xt+st*(P*11+.5)%18)%18-6,B=(Et-kt%60+60)%60;x.add(V+s.position.x+Pe(st*.86+V),s.position.y+E,s.position.z-B,P,$.lastZone===1?L:$.lastZone===2?A:S,(.54+.2*Pe(V+st))*ks((B-1)/2))}for(const[V,xt,Et]of Bt){const P=Math.floor((kt-xt)/38+1)*38+xt;x.add(yn(P)+V,nn(P)+.012+V*V*.005,-P,Et,S,.32)}N=N.filter(V=>V.age<.65);for(const V of N)V.age+=pt,V.x+=V.dx*pt,V.y+=V.dy*pt,V.dy-=12*pt,V.z-=(V.dz+6)*pt,x.add(V.x,V.y,V.z,.062,V.col,1-V.age/.66);if($.magnet>0)for(let V=0;V<55;V++){const xt=st*2.7+V*.33,Et=1+(V*.41+30-st*4%10)%10;x.add(s.position.x+Us(xt)*2.64,s.position.y+Pe(xt)*1.8,-kt-Et,.13,L,.85)}g.flush(i.height),x.flush(i.height),f(st*G,I,ct,$.bump*G,Y*G,$.air,$.duck,$.shield,$.magnet>0),a.wet.value&&c(kt),e.render(n,s)}function it($,st){$>0&&$<.5&&(jt++,Wt+=$),Wt>3&&(!st&&jt/Wt<40&&a.wet.value?a.wet.value=0:jt/Wt<32&&k>.8&&(k=Math.max(.8,k*.8),gt()),Wt=0,jt=0)}return{render:tt,event:X,renderer:e,compact:r,adjust:it}}function X_(i,t,e){const n=(a,c)=>Math.hypot((i[a].x-i[c].x)*t,i[a].y-i[c].y),s=Math.max(n(0,9),n(5,17)),r=1-(i[0].x+i[5].x+i[9].x+i[13].x+i[17].x)/5,o=(i[0].y+i[5].y+i[9].y+i[13].y+i[17].y)/5;return{x:Math.max(0,Math.min(1,r)),y:Math.max(0,Math.min(1,o)),pinch:n(4,8)<s*(e?.5:.32),landmarks:i}}function q_(i,t,e){let n=null;function s(){if(!n)return;const a=n;n=null,cancelAnimationFrame(a.frame),a.worker?.terminate(),a.url&&URL.revokeObjectURL(a.url),a.stream?.getTracks().forEach(c=>c.stop()),i.srcObject=null,e(null)}function r(){s(),t("off","手势已关闭")}async function o(a){s();const c={};n=c,t("loading","正在连接摄像头");function l(u){if(n!==c)return;const f=!c.stream&&u.name==="NotAllowedError",p={NotAllowedError:f?"需要摄像头权限才能使用手势":"无法播放摄像头预览",NotFoundError:"未检测到摄像头",NotReadableError:"无法读取摄像头，请检查是否被其他程序占用"}[u.name];console.warn("手势控制",u),s(),t("error",p??"手势识别不可用，请使用本地启动器和新版浏览器",f)}try{let u=function(M){n===c&&(c.frame=requestAnimationFrame(u),!(m||M-g<48||i.readyState<2||x===i.currentTime)&&(m=!0,g=M,x=i.currentTime,createImageBitmap(i).then(_=>{n===c?h.postMessage({image:_,time:M},[_]):_.close()}).catch(l)))};const f=a?new MediaStream([a]):await navigator.mediaDevices.getUserMedia({audio:!1,video:gh});if(n!==c){f.getTracks().forEach(M=>M.stop());return}if(c.stream=f,f.getVideoTracks()[0].onended=()=>l(new DOMException("Camera disconnected","NotReadableError")),i.muted=!0,i.playsInline=!0,i.srcObject=f,await i.play(),n!==c)return;t("loading","正在加载本地手势模型");const p=!1,h=c.worker=new Worker(p?c.url:new URL("./vendor/hand/track.js",document.baseURI));let g=-1/0,x=-1,m=!1,d=!1;h.onerror=l,h.onmessage=({data:M})=>{if(n!==c)return;if(M.error)return l(new Error(M.error));if(M.ready){t("ready","请把手掌放入画面"),c.frame=requestAnimationFrame(u);return}if(m=!1,!M.landmarks){d=!1,e(null);return}const _=X_(M.landmarks,i.videoWidth/i.videoHeight,d);d=_.pinch,e(_)}}catch(u){l(u)}}return{start:o,stop:r}}const gh={facingMode:"user",width:{ideal:640},height:{ideal:480},frameRate:{ideal:24}};function Y_({retry:i,fallback:t}){const e=c=>document.getElementById(c),n=e("cameraPermission"),s=e("requestCamera"),r=e("permissionHelp"),o=e("gameLink"),a="请打开地址栏旁的网站设置，把「摄像头」改为「允许」，再回到这里重试。";return e("dismissPermission").onclick=()=>n.close(),n.onclose=()=>{!n.open&&document.body.dataset.mode==="setup"&&!e("go").disabled&&e("go").focus()},s.onclick=()=>{n.close(),i()},e("permissionFallback").onclick=()=>{n.close(),t()},e("copyGame").onclick=async()=>{o.value=location.origin+location.pathname;try{await navigator.clipboard.writeText(o.value),e("copyText").textContent="已复制游戏链接"}catch{e("copyText").textContent="请手动复制下方链接",o.hidden=!1,o.select()}},async function(){const l=e("nativeCamera"),u=l.cloneNode(),f=typeof HTMLCameraElement=="function"&&"setConstraints"in u,p=()=>n.open&&u.isConnected&&!u.hidden;if(l.replaceWith(u),e("permissionTitle").textContent="开启摄像头",e("copyText").textContent="复制游戏链接",o.hidden=!0,s.hidden=f,u.hidden=!f,s.textContent="重新申请权限",r.textContent="点「重新申请权限」，在浏览器提示中选择「允许」。若没有提示，请在网站设置中允许使用摄像头。",f&&(r.textContent="点击下方摄像头按钮，在浏览器提示中选择「允许」即可继续试驾。",u.setConstraints(gh),u.ontrack=()=>{const g=u.track;if(!p()||document.hidden||document.body.dataset.mode!=="setup"){g.stop();return}n.close(),i(g)},u.oncancel=()=>{p()&&(r.textContent="已取消授权。可以再试一次，也可以直接使用普通模式。")},u.onerror=()=>{p()&&(u.hidden=!0,s.hidden=!1,r.textContent=u.error?.name==="NotAllowedError"?a:"浏览器未能开启摄像头。请检查设备与权限，或改用普通模式。",s.focus())}),n.showModal(),f){u.focus();return}const h=await navigator.permissions?.query({name:"camera"}).catch(()=>null);!n.open||!u.isConnected||h?.state!=="denied"||(e("permissionTitle").textContent="摄像头访问受限",r.textContent=a,s.textContent="允许后重试")}}const Cr=new Audio("./starway.mp3");Cr.volume=.32;Cr.loop=!0;let We,Pr=!1;function ya(){We??=new AudioContext,We.state==="suspended"&&We.resume()}function Oi(i,t=!1){if(t&&(Cr.currentTime=0),!i||Pr){Cr.pause();return}Cr.play().catch(e=>{e.name!=="AbortError"&&console.warn(e)})}function j_(i){return Pr=!Pr,Oi(i),Pr}let Wo;function Z_(i){const t=We.currentTime;if(!Wo){Wo=We.createBuffer(1,We.sampleRate,We.sampleRate);const o=Wo.getChannelData(0);for(let a=0;a<o.length;a++)o[a]=Math.random()*2-1}const e=We.createBufferSource(),n=We.createStereoPanner(),s=We.createBiquadFilter(),r=We.createGain();e.buffer=Wo,s.type="bandpass",s.Q.value=.83,s.frequency.setValueAtTime(230,t),s.frequency.exponentialRampToValueAtTime(1700,t+.36),s.frequency.exponentialRampToValueAtTime(130,t+.85),n.pan.setValueAtTime(-.45*i,t),n.pan.linearRampToValueAtTime(.75*i,t+.4),n.pan.linearRampToValueAtTime(0,t+.86),r.gain.setValueAtTime(0,t),r.gain.linearRampToValueAtTime(.18,t+.24),r.gain.linearRampToValueAtTime(.12,t+.52),r.gain.linearRampToValueAtTime(0,t+.87),e.connect(s).connect(r).connect(n).connect(We.destination),e.start(t),e.stop(t+.88)}function yi(i){if(!We||Pr)return;if(i==="rollLeft"||i==="rollRight")return Z_(i==="rollLeft"?-1:1);const t=i==="hit",[e,n,s,r]={jump:[230,690,.24,.07],dodge:[805,1550,.23,.064],guard:[160,790,.32,.086],pickup:[475,1680,.33,.087],star:[1250,2080,.17,.057],hit:[138,42,.32,.142],pulse:[320,1730,.39,.075],start:[550,1100,.35,.085],count:[720,640,.12,.07],finish:[510,1940,.72,.073],click:[480,360,.09,.06]}[i],o=We.currentTime,a=We.createOscillator(),c=We.createGain();a.type=t?"triangle":"sine",a.frequency.setValueAtTime(e,o),a.frequency.exponentialRampToValueAtTime(n,o+s*.72),c.gain.setValueAtTime(1e-4,o),c.gain.exponentialRampToValueAtTime(r,o+.009),c.gain.exponentialRampToValueAtTime(1e-4,o+s),a.connect(c).connect(We.destination),a.start(o),a.stop(o+s+.01)}const At=i=>document.getElementById(i),Nt=(i,t)=>{At(i).textContent!==String(t)&&(At(i).textContent=t)},Me=(i,t)=>At(i).classList.toggle("on",t),qe=(i,t)=>At(i).addEventListener("click",t),xi=matchMedia("(prefers-reduced-motion: reduce)").matches,zi=matchMedia("(pointer: coarse)").matches;document.body.classList.toggle("touch",zi);let nr;try{nr=W_(At("world"),xi)}catch(i){throw Nt("loading","无法启动 3D 画面。请使用开启硬件加速的 Chrome 或 Edge。"),i}hd({icons:{Trophy:od,CircleHelp:Xh,Volume2:cd,VolumeX:ld,Maximize:$h,Minimize:Jh,Pause:Qh,Play:ed,Hand:jh,Star:rd,Magnet:Zh,ChevronLeft:Vh,ChevronRight:Hh,X:ud,MoveHorizontal:Kh,ChevronsUp:Wh,ChevronsDown:Gh,Shield:sd,Zap:fd,Gem:Yh,RotateCcw:nd,Video:ad,Copy:qh,Plane:td,ScanEye:id}});let Qt="boot",Ct=Pl(),Ws=0,fc=0,qr=0,Ui=0,Ma=0,Yr=0,hc=0,Xe=!1,ts=0;const pn=u_(nr.renderer,nr.compact,xi),Ko=["天瀑群岛","极光冰海","落日天港","深空星环","云岭之巅"];let Sr=0;function vh(i){Sr=(Sr+i+Ko.length)%Ko.length,pn.setSector(Sr),Nt("sector",Ko[Sr]),xi||(At("sector").animate([{transform:"translateX("+i*8+"px)",opacity:0},{transform:"none",opacity:1}],{duration:170}),At("world").animate([{opacity:.35},{opacity:1}],{duration:310}))}qe("prevSky",()=>vh(-1));qe("nextSky",()=>vh(1));let Ie=!1,Lr=0;const so=new Set,ro=new Set,aa=()=>Xe?"starway-challenge":"starway-stars",Dr=new Map;function xh(){let i=Dr.get(aa());if(i===void 0)try{i=localStorage.getItem(aa())}catch(t){if(t.name!=="SecurityError")throw t}ts=i==null?0:Number(i),Nt("best",ts)}xh();qe("challenge",()=>{Xe=!Xe,At("challenge").setAttribute("aria-checked",String(Xe)),Nt("difficulty",Xe?Ll+" 秒 "+Qs+" 环 · 120 星":"限时穿环 · 极速竞速"),Nt("airTitle",Xe?"限时穿环":"云海巡航"),Nt("raceTitle",Xe?"极速竞速":"赛道竞速"),Nt("goAir",Xe?"限时穿环":"云海巡航"),xh()});const Ci=new Set,ca=f_(()=>Qt==="play",()=>Ie,Th);let Qo=!1,jr=!1,es=0,Ue="off",or=0,la=!1;const Xn=At("bones").getContext("2d"),$_=[[0,1,2,3,4],[0,5,6,7,8],[5,9,10,11,12],[9,13,14,15,16],[13,17,18,19,20],[17,0]],J_=At("cameraPermission"),K_=Y_({retry:Zr,fallback:cs});let $i=!1,Ns=!1;const oo=new Set;function Q_(i,t,e){Ue=i,document.body.classList.toggle("tracking",i==="ready"),Nt("tracking",t),At("go").disabled=i==="loading",At("goAir").disabled=i!=="ready",Nt("go",e?"重新申请权限":i==="error"?"重新连接":i==="ready"?"开始飞驰":"准备中"),e&&Qt==="setup"&&K_(),i!=="ready"&&(jr=!1,es=0,Nt("live","")),i==="error"&&(Qt==="play"||Qt==="count")&&ao()}function t2(i){if(Xn.clearRect(0,0,320,240),!i){jr=!1,Qo=!1,Ns=!1,$i=!1,Nt("live","请抬起手掌"),Qt==="setup"&&Ue==="ready"&&(Nt("tracking","让整只手出现在画面里"),At("cursor").style.transform="translateX(0)");return}const{x:t,y:e,pinch:n,landmarks:s}=i,r=$i?e<.47:e<.37;r&&!$i&&Ul(),$i=r,Ns=Ns?e>.61:e>.7,or=performance.now(),jr=!0;const o=(t-.5)*2;let a=Math.sign(o)*De((Math.abs(o)-.096)/.39,0,1);es+=(a-es)*.46;const c=es<-.38?"向左":es>.38?"向右":"直行",l=Ie?$i?"上升":Ns?"下降":n?"加速":"":$i?"跳跃":Ns?"俯身":n?"聚星":"",u=l?c+" · "+l:c;Nt("live",u),Qt==="setup"&&(Nt("tracking",l?l+"手势已识别":"试着抬高手掌，或向下压"),At("cursor").style.transform="translateX("+es*(At("cursor").parentElement.clientWidth-20)/2+"px)");const f=n?"#ffe445":"#62ffe1";Xn.beginPath();for(let p of $_)p.forEach((h,g)=>Xn[g?"lineTo":"moveTo"](s[h].x*320,s[h].y*240));Xn.lineWidth=2.5,Xn.strokeStyle=f,Xn.stroke();for(let p of s)Xn.beginPath(),Xn.arc(p.x*320,p.y*240,3.8,0,Math.PI*2),Xn.fillStyle="white",Xn.fill();n&&!Qo&&Nl(),Qo=n}const Mi=q_(At("webcam"),Q_,t2);function _h(){if(ca.turn!==null)return ca.turn;if(Ci.size){const i=Ci.has("KeyA")||Ci.has("ArrowLeft"),t=Ci.has("KeyD")||Ci.has("ArrowRight");return Number(t)-Number(i)}return Ue==="ready"&&performance.now()-or<350?es:0}function yh(){ca.clear(),so.clear(),ro.clear(),Ci.clear(),oo.clear()}matchMedia("(orientation: landscape)").addEventListener("change",yh);function Gn(i){Qt=i,document.body.dataset.mode=i,yh(),i!=="play"&&(Me("warning",!1),Me("tips",!1),Me("status",!1),Me("chain",!1),Me("lost",!1));const t=i==="setup"?At("space"):document.body;At("preview").parentElement!==t&&(t.append(At("preview")),Ue==="ready"&&At("webcam").play())}function e2(){At("loading").hidden=!0,At("normal").textContent=zi?"改用触屏":"改用键盘或鼠标",Gn("home")}function Dl(i){Ie=i,document.body.classList.toggle("airborne",i),Nt("upLabel",i?"上升":"跳跃"),Nt("downLabel",i?"下降":"俯身"),At("jump").setAttribute("aria-label",i?"按住上升":"跳跃"),At("duck").setAttribute("aria-label",i?"按住下降":"按住俯身"),At("world").setAttribute("aria-label",i?"在云海上驾驶飞翼机甲":"从悬浮赛车驾驶座望向星轨")}function Il(){Ie&&Dl(!1),Mi?.stop(),Oi(!1),Ct=Pl(),At("flash").className="",Gn("home")}function cs(){if(At("warning").className="",ya(),Ue!=="ready"&&Mi?.stop(),la=Ue==="ready",Ie){pn.reset(Xe),Nt("airMode",Xe?"限时穿环":"云海巡航"),Nt("airDetail",Xe?"60 S":Ko[Sr]),Gn("count"),Oi(!1,!0),Ws=cl,Yr=0,qr=0,Ui=4,Lr=xi?0:Ws,At("flash").className="",At("power").disabled=!1,At("power").classList.remove("cool"),Nt("charge","加速"),Nt("tips",Xe?Ll+" 秒穿 "+Qs+" 环 · 命中内圈加 2 秒":"穿环加速 · 连穿 3 环超频"),Me("tips",!0),wh();return}Ct=Pl(Xe),Gn("count"),Oi(!1,!0),Ws=3,Yr=0,qr=0,Ma=0,Ui=5,At("flash").className="",Nt("tips",Xe?"极速挑战 · 120 星 · 主动闪避 12 次":"集满 60 星 · 避开红白路障"),Me("tips",!0),bh()}function ao(){Qt!=="play"&&Qt!=="count"||(Oi(!1),Nt("pauseText",la&&Ue==="error"?"摄像头连接已中断，可用键盘或触屏继续。":Ie?(Xe?"穿过 8 环，命中内圈可加 2 秒。":"连穿 3 环触发超频。")+Eh():Ue==="ready"?"左右转向，抬手跳跃，下压俯身，捏合聚星。":Xe?"极速挑战需要 120 颗星和 12 次主动闪避。":"跳过橙栏，俯身穿过紫梁。带着 60 星抵达终点。"),At("disconnect").style.display=Ue==="ready"?"inline-flex":"none",Gn("break"))}function Mh(){ya(),Gn("count"),Ws=Ie?Math.max(Lr,1.5):1.5,Yr=0,Ui=2,Nt("tips","继续飞驰"),Me("tips",!0)}function fi(i,t=1.6){Ui=0,Me("tips",!1),Nt("status",i),Me("status",!0),qr=t}function Ul(){!Ie&&Qt==="play"&&i_(Ct)&&yi("jump")}function Sh(){return oo.size>0||Ns&&Ue==="ready"&&performance.now()-or<350}function Nl(){Ie||Qt!=="play"||!n_(Ct)||(yi("pulse"),fi("聚星已开启",1))}function n2(i,t){if(nr.event(i,t),i==="zone"){fi(Cl[Ct.lastZone]+" · 还剩 "+(kn-450*Ct.lastZone)+" 米",2.3);return}if(yi(i),i==="dodge"&&fi(t.kind==="beam"?"俯身穿越":"完美跨栏",.75),i==="guard"&&fi(Ct.boost>0?"冲刺破障":"护盾抵消碰撞",1),i==="pickup"&&fi({shield:"获得护盾 · 抵挡一次碰撞",prism:"彩晶 +"+t.bonus+" 星",boost:"冲刺破障 · 3 秒",magnet:"自动聚星 · 4 秒"}[t.kind],1.3),i==="hit"&&(Ma=.29,fi("碰撞减速  −2 星",1.1)),i==="star"&&(xi||At("score").animate([{transform:"scale(1.1)"},{transform:"scale(1)"}],{duration:150}),Ct.count===Ct.goal&&Ct.streak>0&&fi("已集齐 "+Ct.goal+" 星，保持到终点",1.45)),i==="finish"){Oi(!1);const e=e_(Ct),n=Ct.count>ts;if(n){ts=Ct.count,Dr.set(aa(),ts);try{localStorage.setItem(aa(),String(ts))}catch(r){if(!["SecurityError","QuotaExceededError"].includes(r.name))throw r}Nt("best",ts)}Gn("results"),Mi?.stop(),Nt("message",e?Ct.hits===0&&Ct.dodges===19?"完美穿越":Xe?"极速挑战成功":"穿越四境":"抵达终点"),Nt("pickups",Ct.pickups),Nt("dodges",Ct.dodges);const s=[];Ct.count<Ct.goal&&s.push(Ct.goal-Ct.count+" 颗星"),Ct.dodges<Ct.required&&s.push(Ct.required-Ct.dodges+" 次主动闪避"),Nt("summary",e?n?"刷新了最高纪录！":"带着星光抵达了霓虹星城。":"还差 "+s.join("、")+"。"),Nt("earned",Ct.count),Nt("hits",Ct.hits),Nt("streak",Ct.bestRun),Nt("elapsed",Math.floor(Ct.elapsed/60)+":"+String(Math.floor(Ct.elapsed%60)).padStart(2,"0")),At("flash").className=""}}function i2(){const i=s_(Ct);if(Me("warning",!!i),!i)return;const t=(i.d-Ct.d-.55)/Math.max(Ct.speed,1),e=i.kind==="hurdle",n=t<(e?.82:1.12),s=e?Ct.flight>0:Ct.duck>.55,r=Ue==="ready",o=e?r?"抬手":zi?"点按":"W":r?"下压":zi?"按住":"S";At("warning").classList.toggle("down",!e),At("warning").classList.toggle("now",n),Nt("instruction",s?e?"腾空中":"保持俯身":e?n?"现在跳跃":"准备跳跃":n?r?"下压俯身":"按住俯身":"准备俯身"),Nt("command",s?"":o),At("timing").style.transform="scaleX("+De(t/2,0,1)+")"}function bh(){i2(),Me("shield",Ct.shield),Me("boost",Ct.boost>0),Ct.boost>0&&Nt("turbo","冲刺 "+Ct.boost.toFixed(1)),At("duck").classList.toggle("pressed",Ct.duck>.35),At("jump").classList.toggle("pressed",Ct.flight>0),Nt("stars",Ct.count),Nt("starTarget",Ct.count>=Ct.goal?"达标":"/ "+Ct.goal),At("score").classList.toggle("met",Ct.count>=Ct.goal),Me("actionGoal",Ct.challenge),Ct.challenge&&Nt("actionGoal","闪避 "+Ct.dodges+" / "+Ct.required),Nt("region",Cl[Ct.lastZone]),Nt("remain",Math.ceil(kn-Ct.d)+" m"),At("travel").style.transform="scaleX("+Ct.d/kn+")",Nt("charge",Ct.magnet>0?"聚星中":Ct.cool>0?Math.ceil(Ct.cool)+" 秒":"聚星"),At("power").classList.toggle("cool",Ct.cool>0),At("power").classList.toggle("active",Ct.magnet>0),At("power").disabled=Ct.cool>0,At("flash").className=Ma>0?"red":Ct.boost>0?"speed":Ct.magnet>0?"blue":Ct.shield?"guard":"",Nt("chain",Ct.streak+" 连击"),Me("chain",Ct.streak>=5),Me("lost",Ue==="ready"&&!jr&&performance.now()-or>900)}function Zr(i){ya(),Gn("setup"),At("cursor").style.transform="translateX(0)",Mi.start(i)}function Eh(){return Ue==="ready"?"抬手上升 · 下压下降 · 捏指加速":zi?innerWidth>innerHeight?"摇杆转向升降 · 双击左右翻滚":"左手转向 · 双击翻滚 · 右手升降":"A / D 转向 · W / S 升降 · Q / E 翻滚 · 空格加速 · C 视角"}function wh(){const i=pn.state,t=(Math.round(i.heading*180/Math.PI)%360+360)%360;Nt("heading",["北","东北","东","东南","南","西南","西","西北"][Math.round(t/45)%8]+"  "+String(t).padStart(3,"0")+"°"),Nt("beacon",(i.trial?i.points+" / "+Qs+" 环":"穿环 "+i.points)+"  ·  下一环 "+i.next+" m"),i.trial&&Nt("airDetail",Math.ceil(i.remaining)+" S"),At("airDetail").classList.toggle("urgent",i.trial&&i.remaining<=10),Me("combo",i.combo>1),Nt("combo",(i.overdrive>0?"超频  ":"连穿  ")+i.combo+" 环"),At("flash").className=i.overdrive>0&&!xi?"blue":"";const e=Math.sin(i.bearing),n=De(i.level/Math.max(i.next,1),-1,1);At("guide").style.transform="rotate("+Math.atan2(-n,e)+"rad)",Me("guide",Math.abs(e)>.16||Math.abs(n)>.13),Nt("speed",Math.round(i.speed*3.6)),Nt("altitude",Math.round(i.alt));const s=i.rotation!==0;Me("rollMeter",s),At("odometer").classList.toggle("rolling",s),s?(At("bankMark").style.transform="rotate("+i.rotation+"rad)",Nt("rollAngle",(i.rotation<0?"左滚 ":"右滚 ")+Math.round(Math.abs(i.rotation)*180/Math.PI)+"°")):Nt("odometer",(i.distance/1e3).toFixed(2)+" KM"),At("thrust").style.transform="scaleX("+Math.min(i.speed/83,1)+")",At("power").classList.toggle("active",i.power>.33),At("view").ariaPressed!==String(i.view)&&At("view").setAttribute("aria-pressed",String(i.view)),Me("sight",i.view||i.trial),Me("lost",Ue==="ready"&&!jr&&performance.now()-or>900)}function s2(i){const t=Ue==="ready"&&performance.now()-or<350,e=so.size>0||t&&$i,n=Sh(),s=ro.size>0||t&&Qo;if(At("jump").classList.toggle("pressed",e),At("duck").classList.toggle("pressed",n),pn.tick(i,_h(),e||n?Number(e)-Number(n):ca.lift,s,zi&&!t)){const o=pn.state;yi(o.combo%3===0||o.acro?"pulse":"dodge");const a=o.last==="perfect"?o.trial?"正中内圈  +2 秒":"精准穿环":"穿环加速";fi(o.acro?"翻滚穿环 · 超频"+(o.trial&&o.last==="perfect"?" +2 秒":""):o.combo%3===0?a+" · 超频":a,.95)}wh(),pn.state.ended&&r2()}function r2(){const i=pn.state,t=i.points>=Qs;Oi(!1),Gn("debrief"),Mi?.stop(),At("flash").className="",yi(t?"finish":"count");const e="starway-air-time";let n=Dr.get(e);try{n===void 0&&(n=localStorage.getItem(e)),t&&(n==null||i.elapsed<Number(n))&&(n=i.elapsed,Dr.set(e,n),localStorage.setItem(e,String(n)))}catch(s){if(!["SecurityError","QuotaExceededError"].includes(s.name))throw s;t&&(n==null||i.elapsed<Number(n))&&(n=i.elapsed,Dr.set(e,n))}Nt("trialTitle",t?"穿云成功":"时间到"),Nt("trialScore",t?i.elapsed.toFixed(2)+" 秒":i.points+" / "+Qs+" 环"),Nt("trialStats","精准 "+i.perfect+" 次 · 翻滚穿环 "+i.stunts+" 次 · 最长连穿 "+i.bestCombo+" 环"),Nt("trialBest",n==null?"命中金色内圈能多飞 2 秒":"最快纪录 "+Number(n).toFixed(2)+" 秒")}function Th(i){!Ie||Qt!=="play"||!pn.dodge(i)||(Ui=0,Me("tips",!1),yi(i<0?"rollLeft":"rollRight"))}function Ah(){Dl(!0),cs()}function Rh(){!Ie||Qt!=="play"||(pn.state.view=!pn.state.view,fi(pn.state.view?"第一人称":"跟随视角",.8))}qe("fly",Ah);qe("view",Rh);qe("play",cs);qe("camera",()=>Zr()),qe("goAir",Ah),qe("go",()=>Ue==="error"?Zr():cs()),qe("normal",()=>{Mi.stop(),cs()});function Ch(i,t){At(i).addEventListener("pointerdown",e=>{e.pointerType!=="mouse"&&e.button===0&&t()}),qe(i,e=>{(e.detail===0||!e.pointerType||e.pointerType==="mouse")&&t()})}Ch("jump",Ul);for(const[i,t]of[["jump",so],["duck",oo],["power",ro]]){const e=At(i);e.addEventListener("pointerdown",s=>{Qt!=="play"||!Ie&&i!=="duck"||(e.setPointerCapture(s.pointerId),t.add(s.pointerId))});const n=s=>t.delete(s.pointerId);e.onpointerup=e.onpointercancel=e.onlostpointercapture=n}qe("pause",ao);qe("resume",Mh);qe("disconnect",()=>{Mi?.stop(),At("disconnect").style.display="none",Nt("pauseText","摄像头已关闭，使用键盘或触屏继续。")});qe("help",()=>Gn("how"));Ch("power",Nl);qe("sound",()=>{ya();let i=j_(Qt==="play");At("sound").classList.toggle("mute",i),At("sound").setAttribute("aria-pressed",String(i)),yi("click")});(!document.fullscreenEnabled||!document.documentElement.requestFullscreen)&&(At("full").hidden=!0);qe("full",()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen());document.addEventListener("fullscreenchange",()=>At("full").classList.toggle("active",!!document.fullscreenElement));for(const i of document.querySelectorAll(".restart"))i.onclick=()=>{Qt==="debrief"&&la?(Dl(!1),Zr()):Qt==="results"&&la?Zr():cs()};for(const i of document.querySelectorAll(".close,.closeHow,.menu"))i.onclick=Il;document.addEventListener("keydown",i=>{i.repeat||J_?.open||(i.code==="Escape"&&(Qt==="break"?Mh():Qt==="play"||Qt==="count"?ao():Qt!=="home"&&Il()),Qt==="home"&&i.code==="Enter"&&document.activeElement===document.body&&cs(),Qt==="play"&&(Ie&&i.code==="KeyC"&&Rh(),(i.code==="KeyQ"||i.code==="KeyE")&&Th(i.code==="KeyQ"?-1:1),i.code==="Space"&&(i.preventDefault(),Ie?ro.add(i.code):Nl()),["KeyW","ArrowUp"].includes(i.code)&&(i.preventDefault(),Ie?so.add(i.code):Ul()),["KeyS","ArrowDown"].includes(i.code)&&(i.preventDefault(),oo.add(i.code)),["KeyA","KeyD","ArrowLeft","ArrowRight"].includes(i.code)&&(i.preventDefault(),Ci.add(i.code))))});document.addEventListener("keyup",i=>{Ci.delete(i.code),oo.delete(i.code),so.delete(i.code),ro.delete(i.code)});window.addEventListener("pagehide",()=>Mi.stop());window.addEventListener("blur",ao);document.addEventListener("visibilitychange",()=>{document.hidden&&(ao(),(Ue==="ready"||Ue==="loading")&&(Mi?.stop(),Qt==="setup"&&Il(),Qt==="break"&&(At("disconnect").style.display="none",Nt("pauseText","切换页面后摄像头已关闭，可继续飞驰或返回主界面重连。"))))});function fl(i){if(Qt!=="play"&&Qt!=="count"&&i-hc<32){requestAnimationFrame(fl);return}const t=De((i-hc)*.001,.001,.09);if(hc=i,Qt==="count"){Ws-=t,Ie&&(Lr=Math.max(0,Lr-t));const n=Math.ceil(Ws);n!==Yr&&(n>0?(Nt("count",n),yi("count"),xi||At("count").animate([{transform:"translate(-50%,-50%) scale(1.35)"},{transform:"translate(-50%,-50%) scale(1)"}],{duration:265})):(yi("start"),Gn("play"),Oi(!0),Ui=4,Me("tips",!0),Nt("tips",Ie?Eh():Ue==="ready"?"抬手跳跃 · 下压俯身 · 捏合聚星":zi?"左右转向 · 上跳下蹲 · 磁铁聚星":"A / D 转向 · W 跳跃 · 按住 S 俯身")),Yr=n)}else Qt==="play"&&(Ui-=t,qr-=t,Ma-=t,Ui<=0&&Me("tips",!1),qr<=0&&Me("status",!1),Ie?s2(t):(o_(Ct,t,_h(),n2,Sh(),zi&&Ue!=="ready"),Qt==="play"&&bh()));const e=Qt==="play"||Qt==="count"||Qt==="results"||!xi&&Qt!=="break";if(e&&(fc+=t),Qt==="play"&&nr.adjust(t,Ie),Ie){pn.render(Lr);const n=pn.state;At("sight").style.transform="translate(-50%,-50%) translate("+n.aimX.toFixed(1)+"px,"+n.aimY.toFixed(1)+"px)",At("sight").classList.toggle("locked",n.aligned)}else Qt==="home"||Qt==="setup"||Qt==="how"?pn.showcase(xi?0:fc):nr.render(Ct,fc,e?t:0,!1);requestAnimationFrame(fl)}e2();requestAnimationFrame(fl);
