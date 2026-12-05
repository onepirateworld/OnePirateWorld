import{b as Un,C as c,L as De,S as Ro,c as cu,e as mn,h as jh,d as Gn,F as Xt,r as Mr,R as du,f as uu,g as Kr,i as Yn,O as hu,D as Pc,a as qh,A as Sr,P as Wh,p as fu,j as pu}from"./frutas-khSVFEFH.js";import{B as ql,c as Xh,L as mu,a as gu,d as vu,A as bu,g as Yh,Z as It,b as Wl,R as Xl,M as Yl,f as rt,e as vn,t as jt,i as Et,r as uo,h as Ut,j as an,C as no,k as Zl,l as Zh,m as vt,p as bn,n as Hn,o as _u,V as Kh,s as Gi,q as si,u as Fn,v as Jh,P as ni,w as Kl,x as Bt,y as qe,z as rr,D as Qh,E as Fr,F as _n,G as Je,H as ji,I as An,J as Po,K as hi,N as ef,O as tf,Q as io,S as Lo,T as Dn,U as zt,W as nf,X as af,Y as Lc,_ as of,$ as Dc,a0 as Gs,a1 as xu,a2 as ta,a3 as Jr,a4 as sr,a5 as Jl,a6 as rf,a7 as sf,a8 as lf,a9 as cf,aa as js,ab as df,ac as Ic,ad as uf,ae as hf,af as Uc,ag as go,ah as Do,ai as ka,aj as Nc,ak as Fc,al as ho,am as ff,an as Qr,ao as Oc,ap as pf,aq as Mu,ar as Ql,as as mf,at as gf,au as vf,av as bf,aw as _f,ax as xf,ay as Mf,az as Sf,aA as yf,aB as Ef,aC as Tf,aD as Af,aE as Ga,aF as wf,aG as Cf,aH as Su,aI as yu,aJ as Rf,aK as Eu,aL as Pf,aM as zc,aN as Lf,aO as Tu,aP as Df,aQ as ec,aR as yr,aS as Er,aT as If,aU as qs,aV as Uf,aW as Nf,aX as Au,aY as wu,aZ as Ff,a_ as Of}from"./palabras-DcC-eXiI.js";import{T as Cu,a as Bc,b as zf,e as Bf,c as $f,D as ja,p as Hf}from"./tecnicas-DUnHfO_H.js";import"./_commonjsHelpers-C4iS2aBk.js";import"./browser-Be3LZzHR.js";/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const tc="170",Ma={ROTATE:0,DOLLY:1,PAN:2},ba={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Vf=0,$c=1,kf=2,Ru=1,Gf=2,ti=3,Ci=0,Zt=1,ii=2,Ei=0,Sa=1,Ws=2,Hc=3,Vc=4,jf=5,zi=100,qf=101,Wf=102,Xf=103,Yf=104,Zf=200,Kf=201,Jf=202,Qf=203,Xs=204,Ys=205,ep=206,tp=207,np=208,ip=209,ap=210,op=211,rp=212,sp=213,lp=214,Zs=0,Ks=1,Js=2,Ca=3,Qs=4,el=5,tl=6,nl=7,nc=0,cp=1,dp=2,Ti=0,up=1,hp=2,fp=3,pp=4,mp=5,gp=6,vp=7,Pu=300,Ra=301,Pa=302,il=303,al=304,Or=306,ol=1e3,$i=1001,rl=1002,Kt=1003,bp=1004,Io=1005,Vn=1006,es=1007,Hi=1008,li=1009,Lu=1010,Du=1011,vo=1012,ic=1013,Wi=1014,ai=1015,xo=1016,ac=1017,oc=1018,La=1020,Iu=35902,Uu=1021,Nu=1022,xn=1023,Fu=1024,Ou=1025,ya=1026,Da=1027,zu=1028,rc=1029,Bu=1030,sc=1031,lc=1033,lr=33776,cr=33777,dr=33778,ur=33779,sl=35840,ll=35841,cl=35842,dl=35843,ul=36196,hl=37492,fl=37496,pl=37808,ml=37809,gl=37810,vl=37811,bl=37812,_l=37813,xl=37814,Ml=37815,Sl=37816,yl=37817,El=37818,Tl=37819,Al=37820,wl=37821,hr=36492,Cl=36494,Rl=36495,$u=36283,Pl=36284,Ll=36285,Dl=36286,_p=3200,xp=3201,Hu=0,Mp=1,Si="",on="srgb",Na="srgb-linear",zr="linear",gt="srgb",na=7680,kc=519,Sp=512,yp=513,Ep=514,Vu=515,Tp=516,Ap=517,wp=518,Cp=519,Gc=35044,jc="300 es",oi=2e3,Tr=2001;class Ji{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){if(this._listeners===void 0)return;const a=this._listeners[e];if(a!==void 0){const o=a.indexOf(n);o!==-1&&a.splice(o,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const a=i.slice(0);for(let o=0,r=a.length;o<r;o++)a[o].call(this,e);e.target=null}}}const kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],fr=Math.PI/180,Il=180/Math.PI;function Mo(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(kt[t&255]+kt[t>>8&255]+kt[t>>16&255]+kt[t>>24&255]+"-"+kt[e&255]+kt[e>>8&255]+"-"+kt[e>>16&15|64]+kt[e>>24&255]+"-"+kt[n&63|128]+kt[n>>8&255]+"-"+kt[n>>16&255]+kt[n>>24&255]+kt[i&255]+kt[i>>8&255]+kt[i>>16&255]+kt[i>>24&255]).toLowerCase()}function Yt(t,e,n){return Math.max(e,Math.min(n,t))}function Rp(t,e){return(t%e+e)%e}function ts(t,e,n){return(1-n)*t+n*e}function qa(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function en(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}const Pp={DEG2RAD:fr};class Ze{constructor(e=0,n=0){Ze.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,a=e.elements;return this.x=a[0]*n+a[3]*i+a[6],this.y=a[1]*n+a[4]*i+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(Yt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),a=Math.sin(n),o=this.x-e.x,r=this.y-e.y;return this.x=o*i-r*a+e.x,this.y=o*a+r*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ye{constructor(e,n,i,a,o,r,s,l,d){Ye.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,a,o,r,s,l,d)}set(e,n,i,a,o,r,s,l,d){const h=this.elements;return h[0]=e,h[1]=a,h[2]=s,h[3]=n,h[4]=o,h[5]=l,h[6]=i,h[7]=r,h[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,a=n.elements,o=this.elements,r=i[0],s=i[3],l=i[6],d=i[1],h=i[4],u=i[7],p=i[2],m=i[5],b=i[8],x=a[0],g=a[3],f=a[6],L=a[1],R=a[4],M=a[7],F=a[2],D=a[5],P=a[8];return o[0]=r*x+s*L+l*F,o[3]=r*g+s*R+l*D,o[6]=r*f+s*M+l*P,o[1]=d*x+h*L+u*F,o[4]=d*g+h*R+u*D,o[7]=d*f+h*M+u*P,o[2]=p*x+m*L+b*F,o[5]=p*g+m*R+b*D,o[8]=p*f+m*M+b*P,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],a=e[2],o=e[3],r=e[4],s=e[5],l=e[6],d=e[7],h=e[8];return n*r*h-n*s*d-i*o*h+i*s*l+a*o*d-a*r*l}invert(){const e=this.elements,n=e[0],i=e[1],a=e[2],o=e[3],r=e[4],s=e[5],l=e[6],d=e[7],h=e[8],u=h*r-s*d,p=s*l-h*o,m=d*o-r*l,b=n*u+i*p+a*m;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/b;return e[0]=u*x,e[1]=(a*d-h*i)*x,e[2]=(s*i-a*r)*x,e[3]=p*x,e[4]=(h*n-a*l)*x,e[5]=(a*o-s*n)*x,e[6]=m*x,e[7]=(i*l-d*n)*x,e[8]=(r*n-i*o)*x,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,a,o,r,s){const l=Math.cos(o),d=Math.sin(o);return this.set(i*l,i*d,-i*(l*r+d*s)+r+e,-a*d,a*l,-a*(-d*r+l*s)+s+n,0,0,1),this}scale(e,n){return this.premultiply(ns.makeScale(e,n)),this}rotate(e){return this.premultiply(ns.makeRotation(-e)),this}translate(e,n){return this.premultiply(ns.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let a=0;a<9;a++)if(n[a]!==i[a])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ns=new Ye;function ku(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function Ar(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function Lp(){const t=Ar("canvas");return t.style.display="block",t}const qc={};function ao(t){t in qc||(qc[t]=!0,console.warn(t))}function Dp(t,e,n){return new Promise(function(i,a){function o(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:a();break;case t.TIMEOUT_EXPIRED:setTimeout(o,n);break;default:i()}}setTimeout(o,n)})}function Ip(t){const e=t.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Up(t){const e=t.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const st={enabled:!0,workingColorSpace:Na,spaces:{},convert:function(t,e,n){return this.enabled===!1||e===n||!e||!n||(this.spaces[e].transfer===gt&&(t.r=ri(t.r),t.g=ri(t.g),t.b=ri(t.b)),this.spaces[e].primaries!==this.spaces[n].primaries&&(t.applyMatrix3(this.spaces[e].toXYZ),t.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===gt&&(t.r=Ea(t.r),t.g=Ea(t.g),t.b=Ea(t.b))),t},fromWorkingColorSpace:function(t,e){return this.convert(t,this.workingColorSpace,e)},toWorkingColorSpace:function(t,e){return this.convert(t,e,this.workingColorSpace)},getPrimaries:function(t){return this.spaces[t].primaries},getTransfer:function(t){return t===Si?zr:this.spaces[t].transfer},getLuminanceCoefficients:function(t,e=this.workingColorSpace){return t.fromArray(this.spaces[e].luminanceCoefficients)},define:function(t){Object.assign(this.spaces,t)},_getMatrix:function(t,e,n){return t.copy(this.spaces[e].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(t){return this.spaces[t].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(t=this.workingColorSpace){return this.spaces[t].workingColorSpaceConfig.unpackColorSpace}};function ri(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function Ea(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}const Wc=[.64,.33,.3,.6,.15,.06],Xc=[.2126,.7152,.0722],Yc=[.3127,.329],Zc=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kc=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);st.define({[Na]:{primaries:Wc,whitePoint:Yc,transfer:zr,toXYZ:Zc,fromXYZ:Kc,luminanceCoefficients:Xc,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:Wc,whitePoint:Yc,transfer:gt,toXYZ:Zc,fromXYZ:Kc,luminanceCoefficients:Xc,outputColorSpaceConfig:{drawingBufferColorSpace:on}}});let ia;class Np{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ia===void 0&&(ia=Ar("canvas")),ia.width=e.width,ia.height=e.height;const i=ia.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=ia}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=Ar("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const a=i.getImageData(0,0,e.width,e.height),o=a.data;for(let r=0;r<o.length;r++)o[r]=ri(o[r]/255)*255;return i.putImageData(a,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(ri(n[i]/255)*255):n[i]=ri(n[i]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Fp=0;class Gu{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=Mo(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},a=this.data;if(a!==null){let o;if(Array.isArray(a)){o=[];for(let r=0,s=a.length;r<s;r++)a[r].isDataTexture?o.push(is(a[r].image)):o.push(is(a[r]))}else o=is(a);i.url=o}return n||(e.images[this.uuid]=i),i}}function is(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?Np.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Op=0;class Jt extends Ji{constructor(e=Jt.DEFAULT_IMAGE,n=Jt.DEFAULT_MAPPING,i=$i,a=$i,o=Vn,r=Hi,s=xn,l=li,d=Jt.DEFAULT_ANISOTROPY,h=Si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=Mo(),this.name="",this.source=new Gu(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=o,this.minFilter=r,this.anisotropy=d,this.format=s,this.internalFormat=null,this.type=l,this.offset=new Ze(0,0),this.repeat=new Ze(1,1),this.center=new Ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Pu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ol:e.x=e.x-Math.floor(e.x);break;case $i:e.x=e.x<0?0:1;break;case rl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ol:e.y=e.y-Math.floor(e.y);break;case $i:e.y=e.y<0?0:1;break;case rl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Jt.DEFAULT_IMAGE=null;Jt.DEFAULT_MAPPING=Pu;Jt.DEFAULT_ANISOTROPY=1;class wt{constructor(e=0,n=0,i=0,a=1){wt.prototype.isVector4=!0,this.x=e,this.y=n,this.z=i,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,a){return this.x=e,this.y=n,this.z=i,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,a=this.z,o=this.w,r=e.elements;return this.x=r[0]*n+r[4]*i+r[8]*a+r[12]*o,this.y=r[1]*n+r[5]*i+r[9]*a+r[13]*o,this.z=r[2]*n+r[6]*i+r[10]*a+r[14]*o,this.w=r[3]*n+r[7]*i+r[11]*a+r[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,a,o;const l=e.elements,d=l[0],h=l[4],u=l[8],p=l[1],m=l[5],b=l[9],x=l[2],g=l[6],f=l[10];if(Math.abs(h-p)<.01&&Math.abs(u-x)<.01&&Math.abs(b-g)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+x)<.1&&Math.abs(b+g)<.1&&Math.abs(d+m+f-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const R=(d+1)/2,M=(m+1)/2,F=(f+1)/2,D=(h+p)/4,P=(u+x)/4,O=(b+g)/4;return R>M&&R>F?R<.01?(i=0,a=.707106781,o=.707106781):(i=Math.sqrt(R),a=D/i,o=P/i):M>F?M<.01?(i=.707106781,a=0,o=.707106781):(a=Math.sqrt(M),i=D/a,o=O/a):F<.01?(i=.707106781,a=.707106781,o=0):(o=Math.sqrt(F),i=P/o,a=O/o),this.set(i,a,o,n),this}let L=Math.sqrt((g-b)*(g-b)+(u-x)*(u-x)+(p-h)*(p-h));return Math.abs(L)<.001&&(L=1),this.x=(g-b)/L,this.y=(u-x)/L,this.z=(p-h)/L,this.w=Math.acos((d+m+f-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this.w=Math.max(e.w,Math.min(n.w,this.w)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this.w=Math.max(e,Math.min(n,this.w)),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class zp extends Ji{constructor(e=1,n=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=1,this.scissor=new wt(0,0,e,n),this.scissorTest=!1,this.viewport=new wt(0,0,e,n);const a={width:e,height:n,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const o=new Jt(a,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);o.flipY=!1,o.generateMipmaps=i.generateMipmaps,o.internalFormat=i.internalFormat,this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=o.clone(),this.textures[s].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let a=0,o=this.textures.length;a<o;a++)this.textures[a].image.width=e,this.textures[a].image.height=n,this.textures[a].image.depth=i;this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,a=e.textures.length;i<a;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const n=Object.assign({},e.texture.image);return this.texture.source=new Gu(n),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Xi extends zp{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class ju extends Jt{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Bp extends Jt{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Yi{constructor(e=0,n=0,i=0,a=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=a}static slerpFlat(e,n,i,a,o,r,s){let l=i[a+0],d=i[a+1],h=i[a+2],u=i[a+3];const p=o[r+0],m=o[r+1],b=o[r+2],x=o[r+3];if(s===0){e[n+0]=l,e[n+1]=d,e[n+2]=h,e[n+3]=u;return}if(s===1){e[n+0]=p,e[n+1]=m,e[n+2]=b,e[n+3]=x;return}if(u!==x||l!==p||d!==m||h!==b){let g=1-s;const f=l*p+d*m+h*b+u*x,L=f>=0?1:-1,R=1-f*f;if(R>Number.EPSILON){const F=Math.sqrt(R),D=Math.atan2(F,f*L);g=Math.sin(g*D)/F,s=Math.sin(s*D)/F}const M=s*L;if(l=l*g+p*M,d=d*g+m*M,h=h*g+b*M,u=u*g+x*M,g===1-s){const F=1/Math.sqrt(l*l+d*d+h*h+u*u);l*=F,d*=F,h*=F,u*=F}}e[n]=l,e[n+1]=d,e[n+2]=h,e[n+3]=u}static multiplyQuaternionsFlat(e,n,i,a,o,r){const s=i[a],l=i[a+1],d=i[a+2],h=i[a+3],u=o[r],p=o[r+1],m=o[r+2],b=o[r+3];return e[n]=s*b+h*u+l*m-d*p,e[n+1]=l*b+h*p+d*u-s*m,e[n+2]=d*b+h*m+s*p-l*u,e[n+3]=h*b-s*u-l*p-d*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,a){return this._x=e,this._y=n,this._z=i,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,a=e._y,o=e._z,r=e._order,s=Math.cos,l=Math.sin,d=s(i/2),h=s(a/2),u=s(o/2),p=l(i/2),m=l(a/2),b=l(o/2);switch(r){case"XYZ":this._x=p*h*u+d*m*b,this._y=d*m*u-p*h*b,this._z=d*h*b+p*m*u,this._w=d*h*u-p*m*b;break;case"YXZ":this._x=p*h*u+d*m*b,this._y=d*m*u-p*h*b,this._z=d*h*b-p*m*u,this._w=d*h*u+p*m*b;break;case"ZXY":this._x=p*h*u-d*m*b,this._y=d*m*u+p*h*b,this._z=d*h*b+p*m*u,this._w=d*h*u-p*m*b;break;case"ZYX":this._x=p*h*u-d*m*b,this._y=d*m*u+p*h*b,this._z=d*h*b-p*m*u,this._w=d*h*u+p*m*b;break;case"YZX":this._x=p*h*u+d*m*b,this._y=d*m*u+p*h*b,this._z=d*h*b-p*m*u,this._w=d*h*u-p*m*b;break;case"XZY":this._x=p*h*u-d*m*b,this._y=d*m*u-p*h*b,this._z=d*h*b+p*m*u,this._w=d*h*u+p*m*b;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,a=Math.sin(i);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],a=n[4],o=n[8],r=n[1],s=n[5],l=n[9],d=n[2],h=n[6],u=n[10],p=i+s+u;if(p>0){const m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(h-l)*m,this._y=(o-d)*m,this._z=(r-a)*m}else if(i>s&&i>u){const m=2*Math.sqrt(1+i-s-u);this._w=(h-l)/m,this._x=.25*m,this._y=(a+r)/m,this._z=(o+d)/m}else if(s>u){const m=2*Math.sqrt(1+s-i-u);this._w=(o-d)/m,this._x=(a+r)/m,this._y=.25*m,this._z=(l+h)/m}else{const m=2*Math.sqrt(1+u-i-s);this._w=(r-a)/m,this._x=(o+d)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Yt(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const a=Math.min(1,n/i);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,a=e._y,o=e._z,r=e._w,s=n._x,l=n._y,d=n._z,h=n._w;return this._x=i*h+r*s+a*d-o*l,this._y=a*h+r*l+o*s-i*d,this._z=o*h+r*d+i*l-a*s,this._w=r*h-i*s-a*l-o*d,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);const i=this._x,a=this._y,o=this._z,r=this._w;let s=r*e._w+i*e._x+a*e._y+o*e._z;if(s<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,s=-s):this.copy(e),s>=1)return this._w=r,this._x=i,this._y=a,this._z=o,this;const l=1-s*s;if(l<=Number.EPSILON){const m=1-n;return this._w=m*r+n*this._w,this._x=m*i+n*this._x,this._y=m*a+n*this._y,this._z=m*o+n*this._z,this.normalize(),this}const d=Math.sqrt(l),h=Math.atan2(d,s),u=Math.sin((1-n)*h)/d,p=Math.sin(n*h)/d;return this._w=r*u+this._w*p,this._x=i*u+this._x*p,this._y=a*u+this._y*p,this._z=o*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),a=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(a*Math.sin(e),a*Math.cos(e),o*Math.sin(n),o*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class J{constructor(e=0,n=0,i=0){J.prototype.isVector3=!0,this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(Jc.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(Jc.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,a=this.z,o=e.elements;return this.x=o[0]*n+o[3]*i+o[6]*a,this.y=o[1]*n+o[4]*i+o[7]*a,this.z=o[2]*n+o[5]*i+o[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,a=this.z,o=e.elements,r=1/(o[3]*n+o[7]*i+o[11]*a+o[15]);return this.x=(o[0]*n+o[4]*i+o[8]*a+o[12])*r,this.y=(o[1]*n+o[5]*i+o[9]*a+o[13])*r,this.z=(o[2]*n+o[6]*i+o[10]*a+o[14])*r,this}applyQuaternion(e){const n=this.x,i=this.y,a=this.z,o=e.x,r=e.y,s=e.z,l=e.w,d=2*(r*a-s*i),h=2*(s*n-o*a),u=2*(o*i-r*n);return this.x=n+l*d+r*u-s*h,this.y=i+l*h+s*d-o*u,this.z=a+l*u+o*h-r*d,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,a=this.z,o=e.elements;return this.x=o[0]*n+o[4]*i+o[8]*a,this.y=o[1]*n+o[5]*i+o[9]*a,this.z=o[2]*n+o[6]*i+o[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,a=e.y,o=e.z,r=n.x,s=n.y,l=n.z;return this.x=a*l-o*s,this.y=o*r-i*l,this.z=i*s-a*r,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return as.copy(this).projectOnVector(e),this.sub(as)}reflect(e){return this.sub(as.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(Yt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,a=this.z-e.z;return n*n+i*i+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const a=Math.sin(n)*e;return this.x=a*Math.sin(i),this.y=Math.cos(n)*e,this.z=a*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=a,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const as=new J,Jc=new Yi;class So{constructor(e=new J(1/0,1/0,1/0),n=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(wn.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(wn.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=wn.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const o=i.getAttribute("position");if(n===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let r=0,s=o.count;r<s;r++)e.isMesh===!0?e.getVertexPosition(r,wn):wn.fromBufferAttribute(o,r),wn.applyMatrix4(e.matrixWorld),this.expandByPoint(wn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Uo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Uo.copy(i.boundingBox)),Uo.applyMatrix4(e.matrixWorld),this.union(Uo)}const a=e.children;for(let o=0,r=a.length;o<r;o++)this.expandByObject(a[o],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,wn),wn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Wa),No.subVectors(this.max,Wa),aa.subVectors(e.a,Wa),oa.subVectors(e.b,Wa),ra.subVectors(e.c,Wa),fi.subVectors(oa,aa),pi.subVectors(ra,oa),Pi.subVectors(aa,ra);let n=[0,-fi.z,fi.y,0,-pi.z,pi.y,0,-Pi.z,Pi.y,fi.z,0,-fi.x,pi.z,0,-pi.x,Pi.z,0,-Pi.x,-fi.y,fi.x,0,-pi.y,pi.x,0,-Pi.y,Pi.x,0];return!os(n,aa,oa,ra,No)||(n=[1,0,0,0,1,0,0,0,1],!os(n,aa,oa,ra,No))?!1:(Fo.crossVectors(fi,pi),n=[Fo.x,Fo.y,Fo.z],os(n,aa,oa,ra,No))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Zn=[new J,new J,new J,new J,new J,new J,new J,new J],wn=new J,Uo=new So,aa=new J,oa=new J,ra=new J,fi=new J,pi=new J,Pi=new J,Wa=new J,No=new J,Fo=new J,Li=new J;function os(t,e,n,i,a){for(let o=0,r=t.length-3;o<=r;o+=3){Li.fromArray(t,o);const s=a.x*Math.abs(Li.x)+a.y*Math.abs(Li.y)+a.z*Math.abs(Li.z),l=e.dot(Li),d=n.dot(Li),h=i.dot(Li);if(Math.max(-Math.max(l,d,h),Math.min(l,d,h))>s)return!1}return!0}const $p=new So,Xa=new J,rs=new J;class Br{constructor(e=new J,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):$p.setFromPoints(e).getCenter(i);let a=0;for(let o=0,r=e.length;o<r;o++)a=Math.max(a,i.distanceToSquared(e[o]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Xa.subVectors(e,this.center);const n=Xa.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),a=(i-this.radius)*.5;this.center.addScaledVector(Xa,a/i),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(rs.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Xa.copy(e.center).add(rs)),this.expandByPoint(Xa.copy(e.center).sub(rs))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Kn=new J,ss=new J,Oo=new J,mi=new J,ls=new J,zo=new J,cs=new J;class cc{constructor(e=new J,n=new J(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Kn)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Kn.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Kn.copy(this.origin).addScaledVector(this.direction,n),Kn.distanceToSquared(e))}distanceSqToSegment(e,n,i,a){ss.copy(e).add(n).multiplyScalar(.5),Oo.copy(n).sub(e).normalize(),mi.copy(this.origin).sub(ss);const o=e.distanceTo(n)*.5,r=-this.direction.dot(Oo),s=mi.dot(this.direction),l=-mi.dot(Oo),d=mi.lengthSq(),h=Math.abs(1-r*r);let u,p,m,b;if(h>0)if(u=r*l-s,p=r*s-l,b=o*h,u>=0)if(p>=-b)if(p<=b){const x=1/h;u*=x,p*=x,m=u*(u+r*p+2*s)+p*(r*u+p+2*l)+d}else p=o,u=Math.max(0,-(r*p+s)),m=-u*u+p*(p+2*l)+d;else p=-o,u=Math.max(0,-(r*p+s)),m=-u*u+p*(p+2*l)+d;else p<=-b?(u=Math.max(0,-(-r*o+s)),p=u>0?-o:Math.min(Math.max(-o,-l),o),m=-u*u+p*(p+2*l)+d):p<=b?(u=0,p=Math.min(Math.max(-o,-l),o),m=p*(p+2*l)+d):(u=Math.max(0,-(r*o+s)),p=u>0?o:Math.min(Math.max(-o,-l),o),m=-u*u+p*(p+2*l)+d);else p=r>0?-o:o,u=Math.max(0,-(r*p+s)),m=-u*u+p*(p+2*l)+d;return i&&i.copy(this.origin).addScaledVector(this.direction,u),a&&a.copy(ss).addScaledVector(Oo,p),m}intersectSphere(e,n){Kn.subVectors(e.center,this.origin);const i=Kn.dot(this.direction),a=Kn.dot(Kn)-i*i,o=e.radius*e.radius;if(a>o)return null;const r=Math.sqrt(o-a),s=i-r,l=i+r;return l<0?null:s<0?this.at(l,n):this.at(s,n)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,a,o,r,s,l;const d=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return d>=0?(i=(e.min.x-p.x)*d,a=(e.max.x-p.x)*d):(i=(e.max.x-p.x)*d,a=(e.min.x-p.x)*d),h>=0?(o=(e.min.y-p.y)*h,r=(e.max.y-p.y)*h):(o=(e.max.y-p.y)*h,r=(e.min.y-p.y)*h),i>r||o>a||((o>i||isNaN(i))&&(i=o),(r<a||isNaN(a))&&(a=r),u>=0?(s=(e.min.z-p.z)*u,l=(e.max.z-p.z)*u):(s=(e.max.z-p.z)*u,l=(e.min.z-p.z)*u),i>l||s>a)||((s>i||i!==i)&&(i=s),(l<a||a!==a)&&(a=l),a<0)?null:this.at(i>=0?i:a,n)}intersectsBox(e){return this.intersectBox(e,Kn)!==null}intersectTriangle(e,n,i,a,o){ls.subVectors(n,e),zo.subVectors(i,e),cs.crossVectors(ls,zo);let r=this.direction.dot(cs),s;if(r>0){if(a)return null;s=1}else if(r<0)s=-1,r=-r;else return null;mi.subVectors(this.origin,e);const l=s*this.direction.dot(zo.crossVectors(mi,zo));if(l<0)return null;const d=s*this.direction.dot(ls.cross(mi));if(d<0||l+d>r)return null;const h=-s*mi.dot(cs);return h<0?null:this.at(h/r,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class At{constructor(e,n,i,a,o,r,s,l,d,h,u,p,m,b,x,g){At.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,a,o,r,s,l,d,h,u,p,m,b,x,g)}set(e,n,i,a,o,r,s,l,d,h,u,p,m,b,x,g){const f=this.elements;return f[0]=e,f[4]=n,f[8]=i,f[12]=a,f[1]=o,f[5]=r,f[9]=s,f[13]=l,f[2]=d,f[6]=h,f[10]=u,f[14]=p,f[3]=m,f[7]=b,f[11]=x,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new At().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){const n=this.elements,i=e.elements,a=1/sa.setFromMatrixColumn(e,0).length(),o=1/sa.setFromMatrixColumn(e,1).length(),r=1/sa.setFromMatrixColumn(e,2).length();return n[0]=i[0]*a,n[1]=i[1]*a,n[2]=i[2]*a,n[3]=0,n[4]=i[4]*o,n[5]=i[5]*o,n[6]=i[6]*o,n[7]=0,n[8]=i[8]*r,n[9]=i[9]*r,n[10]=i[10]*r,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,a=e.y,o=e.z,r=Math.cos(i),s=Math.sin(i),l=Math.cos(a),d=Math.sin(a),h=Math.cos(o),u=Math.sin(o);if(e.order==="XYZ"){const p=r*h,m=r*u,b=s*h,x=s*u;n[0]=l*h,n[4]=-l*u,n[8]=d,n[1]=m+b*d,n[5]=p-x*d,n[9]=-s*l,n[2]=x-p*d,n[6]=b+m*d,n[10]=r*l}else if(e.order==="YXZ"){const p=l*h,m=l*u,b=d*h,x=d*u;n[0]=p+x*s,n[4]=b*s-m,n[8]=r*d,n[1]=r*u,n[5]=r*h,n[9]=-s,n[2]=m*s-b,n[6]=x+p*s,n[10]=r*l}else if(e.order==="ZXY"){const p=l*h,m=l*u,b=d*h,x=d*u;n[0]=p-x*s,n[4]=-r*u,n[8]=b+m*s,n[1]=m+b*s,n[5]=r*h,n[9]=x-p*s,n[2]=-r*d,n[6]=s,n[10]=r*l}else if(e.order==="ZYX"){const p=r*h,m=r*u,b=s*h,x=s*u;n[0]=l*h,n[4]=b*d-m,n[8]=p*d+x,n[1]=l*u,n[5]=x*d+p,n[9]=m*d-b,n[2]=-d,n[6]=s*l,n[10]=r*l}else if(e.order==="YZX"){const p=r*l,m=r*d,b=s*l,x=s*d;n[0]=l*h,n[4]=x-p*u,n[8]=b*u+m,n[1]=u,n[5]=r*h,n[9]=-s*h,n[2]=-d*h,n[6]=m*u+b,n[10]=p-x*u}else if(e.order==="XZY"){const p=r*l,m=r*d,b=s*l,x=s*d;n[0]=l*h,n[4]=-u,n[8]=d*h,n[1]=p*u+x,n[5]=r*h,n[9]=m*u-b,n[2]=b*u-m,n[6]=s*h,n[10]=x*u+p}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Hp,e,Vp)}lookAt(e,n,i){const a=this.elements;return cn.subVectors(e,n),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),gi.crossVectors(i,cn),gi.lengthSq()===0&&(Math.abs(i.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),gi.crossVectors(i,cn)),gi.normalize(),Bo.crossVectors(cn,gi),a[0]=gi.x,a[4]=Bo.x,a[8]=cn.x,a[1]=gi.y,a[5]=Bo.y,a[9]=cn.y,a[2]=gi.z,a[6]=Bo.z,a[10]=cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,a=n.elements,o=this.elements,r=i[0],s=i[4],l=i[8],d=i[12],h=i[1],u=i[5],p=i[9],m=i[13],b=i[2],x=i[6],g=i[10],f=i[14],L=i[3],R=i[7],M=i[11],F=i[15],D=a[0],P=a[4],O=a[8],w=a[12],S=a[1],I=a[5],Z=a[9],q=a[13],U=a[2],H=a[6],G=a[10],Y=a[14],K=a[3],be=a[7],Me=a[11],Pe=a[15];return o[0]=r*D+s*S+l*U+d*K,o[4]=r*P+s*I+l*H+d*be,o[8]=r*O+s*Z+l*G+d*Me,o[12]=r*w+s*q+l*Y+d*Pe,o[1]=h*D+u*S+p*U+m*K,o[5]=h*P+u*I+p*H+m*be,o[9]=h*O+u*Z+p*G+m*Me,o[13]=h*w+u*q+p*Y+m*Pe,o[2]=b*D+x*S+g*U+f*K,o[6]=b*P+x*I+g*H+f*be,o[10]=b*O+x*Z+g*G+f*Me,o[14]=b*w+x*q+g*Y+f*Pe,o[3]=L*D+R*S+M*U+F*K,o[7]=L*P+R*I+M*H+F*be,o[11]=L*O+R*Z+M*G+F*Me,o[15]=L*w+R*q+M*Y+F*Pe,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],a=e[8],o=e[12],r=e[1],s=e[5],l=e[9],d=e[13],h=e[2],u=e[6],p=e[10],m=e[14],b=e[3],x=e[7],g=e[11],f=e[15];return b*(+o*l*u-a*d*u-o*s*p+i*d*p+a*s*m-i*l*m)+x*(+n*l*m-n*d*p+o*r*p-a*r*m+a*d*h-o*l*h)+g*(+n*d*u-n*s*m-o*r*u+i*r*m+o*s*h-i*d*h)+f*(-a*s*h-n*l*u+n*s*p+a*r*u-i*r*p+i*l*h)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=n,a[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],a=e[2],o=e[3],r=e[4],s=e[5],l=e[6],d=e[7],h=e[8],u=e[9],p=e[10],m=e[11],b=e[12],x=e[13],g=e[14],f=e[15],L=u*g*d-x*p*d+x*l*m-s*g*m-u*l*f+s*p*f,R=b*p*d-h*g*d-b*l*m+r*g*m+h*l*f-r*p*f,M=h*x*d-b*u*d+b*s*m-r*x*m-h*s*f+r*u*f,F=b*u*l-h*x*l-b*s*p+r*x*p+h*s*g-r*u*g,D=n*L+i*R+a*M+o*F;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/D;return e[0]=L*P,e[1]=(x*p*o-u*g*o-x*a*m+i*g*m+u*a*f-i*p*f)*P,e[2]=(s*g*o-x*l*o+x*a*d-i*g*d-s*a*f+i*l*f)*P,e[3]=(u*l*o-s*p*o-u*a*d+i*p*d+s*a*m-i*l*m)*P,e[4]=R*P,e[5]=(h*g*o-b*p*o+b*a*m-n*g*m-h*a*f+n*p*f)*P,e[6]=(b*l*o-r*g*o-b*a*d+n*g*d+r*a*f-n*l*f)*P,e[7]=(r*p*o-h*l*o+h*a*d-n*p*d-r*a*m+n*l*m)*P,e[8]=M*P,e[9]=(b*u*o-h*x*o-b*i*m+n*x*m+h*i*f-n*u*f)*P,e[10]=(r*x*o-b*s*o+b*i*d-n*x*d-r*i*f+n*s*f)*P,e[11]=(h*s*o-r*u*o-h*i*d+n*u*d+r*i*m-n*s*m)*P,e[12]=F*P,e[13]=(h*x*a-b*u*a+b*i*p-n*x*p-h*i*g+n*u*g)*P,e[14]=(b*s*a-r*x*a-b*i*l+n*x*l+r*i*g-n*s*g)*P,e[15]=(r*u*a-h*s*a+h*i*l-n*u*l-r*i*p+n*s*p)*P,this}scale(e){const n=this.elements,i=e.x,a=e.y,o=e.z;return n[0]*=i,n[4]*=a,n[8]*=o,n[1]*=i,n[5]*=a,n[9]*=o,n[2]*=i,n[6]*=a,n[10]*=o,n[3]*=i,n[7]*=a,n[11]*=o,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,a))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),a=Math.sin(n),o=1-i,r=e.x,s=e.y,l=e.z,d=o*r,h=o*s;return this.set(d*r+i,d*s-a*l,d*l+a*s,0,d*s+a*l,h*s+i,h*l-a*r,0,d*l-a*s,h*l+a*r,o*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,a,o,r){return this.set(1,i,o,0,e,1,r,0,n,a,1,0,0,0,0,1),this}compose(e,n,i){const a=this.elements,o=n._x,r=n._y,s=n._z,l=n._w,d=o+o,h=r+r,u=s+s,p=o*d,m=o*h,b=o*u,x=r*h,g=r*u,f=s*u,L=l*d,R=l*h,M=l*u,F=i.x,D=i.y,P=i.z;return a[0]=(1-(x+f))*F,a[1]=(m+M)*F,a[2]=(b-R)*F,a[3]=0,a[4]=(m-M)*D,a[5]=(1-(p+f))*D,a[6]=(g+L)*D,a[7]=0,a[8]=(b+R)*P,a[9]=(g-L)*P,a[10]=(1-(p+x))*P,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,n,i){const a=this.elements;let o=sa.set(a[0],a[1],a[2]).length();const r=sa.set(a[4],a[5],a[6]).length(),s=sa.set(a[8],a[9],a[10]).length();this.determinant()<0&&(o=-o),e.x=a[12],e.y=a[13],e.z=a[14],Cn.copy(this);const d=1/o,h=1/r,u=1/s;return Cn.elements[0]*=d,Cn.elements[1]*=d,Cn.elements[2]*=d,Cn.elements[4]*=h,Cn.elements[5]*=h,Cn.elements[6]*=h,Cn.elements[8]*=u,Cn.elements[9]*=u,Cn.elements[10]*=u,n.setFromRotationMatrix(Cn),i.x=o,i.y=r,i.z=s,this}makePerspective(e,n,i,a,o,r,s=oi){const l=this.elements,d=2*o/(n-e),h=2*o/(i-a),u=(n+e)/(n-e),p=(i+a)/(i-a);let m,b;if(s===oi)m=-(r+o)/(r-o),b=-2*r*o/(r-o);else if(s===Tr)m=-r/(r-o),b=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+s);return l[0]=d,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,n,i,a,o,r,s=oi){const l=this.elements,d=1/(n-e),h=1/(i-a),u=1/(r-o),p=(n+e)*d,m=(i+a)*h;let b,x;if(s===oi)b=(r+o)*u,x=-2*u;else if(s===Tr)b=o*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+s);return l[0]=2*d,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=x,l[14]=-b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let a=0;a<16;a++)if(n[a]!==i[a])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}}const sa=new J,Cn=new At,Hp=new J(0,0,0),Vp=new J(1,1,1),gi=new J,Bo=new J,cn=new J,Qc=new At,ed=new Yi;class jn{constructor(e=0,n=0,i=0,a=jn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,a=this._order){return this._x=e,this._y=n,this._z=i,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const a=e.elements,o=a[0],r=a[4],s=a[8],l=a[1],d=a[5],h=a[9],u=a[2],p=a[6],m=a[10];switch(n){case"XYZ":this._y=Math.asin(Yt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(p,d),this._z=0);break;case"YXZ":this._x=Math.asin(-Yt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(s,m),this._z=Math.atan2(l,d)):(this._y=Math.atan2(-u,o),this._z=0);break;case"ZXY":this._x=Math.asin(Yt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-r,d)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-Yt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,d));break;case"YZX":this._z=Math.asin(Yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,d),this._y=Math.atan2(-u,o)):(this._x=0,this._y=Math.atan2(s,m));break;case"XZY":this._z=Math.asin(-Yt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(p,d),this._y=Math.atan2(s,o)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return Qc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Qc,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return ed.setFromEuler(this),this.setFromQuaternion(ed,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}jn.DEFAULT_ORDER="XYZ";class qu{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let kp=0;const td=new J,la=new Yi,Jn=new At,$o=new J,Ya=new J,Gp=new J,jp=new Yi,nd=new J(1,0,0),id=new J(0,1,0),ad=new J(0,0,1),od={type:"added"},qp={type:"removed"},ca={type:"childadded",child:null},ds={type:"childremoved",child:null};class Ht extends Ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=Mo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ht.DEFAULT_UP.clone();const e=new J,n=new jn,i=new Yi,a=new J(1,1,1);function o(){i.setFromEuler(n,!1)}function r(){n.setFromQuaternion(i,void 0,!1)}n._onChange(o),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new At},normalMatrix:{value:new Ye}}),this.matrix=new At,this.matrixWorld=new At,this.matrixAutoUpdate=Ht.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return la.setFromAxisAngle(e,n),this.quaternion.multiply(la),this}rotateOnWorldAxis(e,n){return la.setFromAxisAngle(e,n),this.quaternion.premultiply(la),this}rotateX(e){return this.rotateOnAxis(nd,e)}rotateY(e){return this.rotateOnAxis(id,e)}rotateZ(e){return this.rotateOnAxis(ad,e)}translateOnAxis(e,n){return td.copy(e).applyQuaternion(this.quaternion),this.position.add(td.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(nd,e)}translateY(e){return this.translateOnAxis(id,e)}translateZ(e){return this.translateOnAxis(ad,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Jn.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?$o.copy(e):$o.set(e,n,i);const a=this.parent;this.updateWorldMatrix(!0,!1),Ya.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Jn.lookAt(Ya,$o,this.up):Jn.lookAt($o,Ya,this.up),this.quaternion.setFromRotationMatrix(Jn),a&&(Jn.extractRotation(a.matrixWorld),la.setFromRotationMatrix(Jn),this.quaternion.premultiply(la.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(od),ca.child=e,this.dispatchEvent(ca),ca.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(qp),ds.child=e,this.dispatchEvent(ds),ds.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Jn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Jn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Jn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(od),ca.child=e,this.dispatchEvent(ca),ca.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,a=this.children.length;i<a;i++){const r=this.children[i].getObjectByProperty(e,n);if(r!==void 0)return r}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const a=this.children;for(let o=0,r=a.length;o<r;o++)a[o].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ya,e,Gp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ya,jp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);const n=this.children;for(let i=0,a=n.length;i<a;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,a=n.length;i<a;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,a=n.length;i<a;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const a=this.children;for(let o=0,r=a.length;o<r;o++)a[o].updateWorldMatrix(!1,!0)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.visibility=this._visibility,a.active=this._active,a.bounds=this._bounds.map(s=>({boxInitialized:s.boxInitialized,boxMin:s.box.min.toArray(),boxMax:s.box.max.toArray(),sphereInitialized:s.sphereInitialized,sphereRadius:s.sphere.radius,sphereCenter:s.sphere.center.toArray()})),a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.geometryCount=this._geometryCount,a.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere={center:a.boundingSphere.center.toArray(),radius:a.boundingSphere.radius}),this.boundingBox!==null&&(a.boundingBox={min:a.boundingBox.min.toArray(),max:a.boundingBox.max.toArray()}));function o(s,l){return s[l.uuid]===void 0&&(s[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=o(e.geometries,this.geometry);const s=this.geometry.parameters;if(s!==void 0&&s.shapes!==void 0){const l=s.shapes;if(Array.isArray(l))for(let d=0,h=l.length;d<h;d++){const u=l[d];o(e.shapes,u)}else o(e.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const s=[];for(let l=0,d=this.material.length;l<d;l++)s.push(o(e.materials,this.material[l]));a.material=s}else a.material=o(e.materials,this.material);if(this.children.length>0){a.children=[];for(let s=0;s<this.children.length;s++)a.children.push(this.children[s].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let s=0;s<this.animations.length;s++){const l=this.animations[s];a.animations.push(o(e.animations,l))}}if(n){const s=r(e.geometries),l=r(e.materials),d=r(e.textures),h=r(e.images),u=r(e.shapes),p=r(e.skeletons),m=r(e.animations),b=r(e.nodes);s.length>0&&(i.geometries=s),l.length>0&&(i.materials=l),d.length>0&&(i.textures=d),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),p.length>0&&(i.skeletons=p),m.length>0&&(i.animations=m),b.length>0&&(i.nodes=b)}return i.object=a,i;function r(s){const l=[];for(const d in s){const h=s[d];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const a=e.children[i];this.add(a.clone())}return this}}Ht.DEFAULT_UP=new J(0,1,0);Ht.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Rn=new J,Qn=new J,us=new J,ei=new J,da=new J,ua=new J,rd=new J,hs=new J,fs=new J,ps=new J,ms=new wt,gs=new wt,vs=new wt;class In{constructor(e=new J,n=new J,i=new J){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,a){a.subVectors(i,n),Rn.subVectors(e,n),a.cross(Rn);const o=a.lengthSq();return o>0?a.multiplyScalar(1/Math.sqrt(o)):a.set(0,0,0)}static getBarycoord(e,n,i,a,o){Rn.subVectors(a,n),Qn.subVectors(i,n),us.subVectors(e,n);const r=Rn.dot(Rn),s=Rn.dot(Qn),l=Rn.dot(us),d=Qn.dot(Qn),h=Qn.dot(us),u=r*d-s*s;if(u===0)return o.set(0,0,0),null;const p=1/u,m=(d*l-s*h)*p,b=(r*h-s*l)*p;return o.set(1-m-b,b,m)}static containsPoint(e,n,i,a){return this.getBarycoord(e,n,i,a,ei)===null?!1:ei.x>=0&&ei.y>=0&&ei.x+ei.y<=1}static getInterpolation(e,n,i,a,o,r,s,l){return this.getBarycoord(e,n,i,a,ei)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,ei.x),l.addScaledVector(r,ei.y),l.addScaledVector(s,ei.z),l)}static getInterpolatedAttribute(e,n,i,a,o,r){return ms.setScalar(0),gs.setScalar(0),vs.setScalar(0),ms.fromBufferAttribute(e,n),gs.fromBufferAttribute(e,i),vs.fromBufferAttribute(e,a),r.setScalar(0),r.addScaledVector(ms,o.x),r.addScaledVector(gs,o.y),r.addScaledVector(vs,o.z),r}static isFrontFacing(e,n,i,a){return Rn.subVectors(i,n),Qn.subVectors(e,n),Rn.cross(Qn).dot(a)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,a){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,n,i,a){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Rn.subVectors(this.c,this.b),Qn.subVectors(this.a,this.b),Rn.cross(Qn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return In.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return In.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,a,o){return In.getInterpolation(e,this.a,this.b,this.c,n,i,a,o)}containsPoint(e){return In.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return In.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,a=this.b,o=this.c;let r,s;da.subVectors(a,i),ua.subVectors(o,i),hs.subVectors(e,i);const l=da.dot(hs),d=ua.dot(hs);if(l<=0&&d<=0)return n.copy(i);fs.subVectors(e,a);const h=da.dot(fs),u=ua.dot(fs);if(h>=0&&u<=h)return n.copy(a);const p=l*u-h*d;if(p<=0&&l>=0&&h<=0)return r=l/(l-h),n.copy(i).addScaledVector(da,r);ps.subVectors(e,o);const m=da.dot(ps),b=ua.dot(ps);if(b>=0&&m<=b)return n.copy(o);const x=m*d-l*b;if(x<=0&&d>=0&&b<=0)return s=d/(d-b),n.copy(i).addScaledVector(ua,s);const g=h*b-m*u;if(g<=0&&u-h>=0&&m-b>=0)return rd.subVectors(o,a),s=(u-h)/(u-h+(m-b)),n.copy(a).addScaledVector(rd,s);const f=1/(g+x+p);return r=x*f,s=p*f,n.copy(i).addScaledVector(da,r).addScaledVector(ua,s)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Wu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vi={h:0,s:0,l:0},Ho={h:0,s:0,l:0};function bs(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class ot{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=on){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.toWorkingColorSpace(this,n),this}setRGB(e,n,i,a=st.workingColorSpace){return this.r=e,this.g=n,this.b=i,st.toWorkingColorSpace(this,a),this}setHSL(e,n,i,a=st.workingColorSpace){if(e=Rp(e,1),n=Yt(n,0,1),i=Yt(i,0,1),n===0)this.r=this.g=this.b=i;else{const o=i<=.5?i*(1+n):i+n-i*n,r=2*i-o;this.r=bs(r,o,e+1/3),this.g=bs(r,o,e),this.b=bs(r,o,e-1/3)}return st.toWorkingColorSpace(this,a),this}setStyle(e,n=on){function i(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let o;const r=a[1],s=a[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,n);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,n);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){const o=a[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,n);if(r===6)return this.setHex(parseInt(o,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=on){const i=Wu[e.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ri(e.r),this.g=ri(e.g),this.b=ri(e.b),this}copyLinearToSRGB(e){return this.r=Ea(e.r),this.g=Ea(e.g),this.b=Ea(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=on){return st.fromWorkingColorSpace(Gt.copy(this),e),Math.round(Yt(Gt.r*255,0,255))*65536+Math.round(Yt(Gt.g*255,0,255))*256+Math.round(Yt(Gt.b*255,0,255))}getHexString(e=on){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=st.workingColorSpace){st.fromWorkingColorSpace(Gt.copy(this),n);const i=Gt.r,a=Gt.g,o=Gt.b,r=Math.max(i,a,o),s=Math.min(i,a,o);let l,d;const h=(s+r)/2;if(s===r)l=0,d=0;else{const u=r-s;switch(d=h<=.5?u/(r+s):u/(2-r-s),r){case i:l=(a-o)/u+(a<o?6:0);break;case a:l=(o-i)/u+2;break;case o:l=(i-a)/u+4;break}l/=6}return e.h=l,e.s=d,e.l=h,e}getRGB(e,n=st.workingColorSpace){return st.fromWorkingColorSpace(Gt.copy(this),n),e.r=Gt.r,e.g=Gt.g,e.b=Gt.b,e}getStyle(e=on){st.fromWorkingColorSpace(Gt.copy(this),e);const n=Gt.r,i=Gt.g,a=Gt.b;return e!==on?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(a*255)})`}offsetHSL(e,n,i){return this.getHSL(vi),this.setHSL(vi.h+e,vi.s+n,vi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(vi),e.getHSL(Ho);const i=ts(vi.h,Ho.h,n),a=ts(vi.s,Ho.s,n),o=ts(vi.l,Ho.l,n);return this.setHSL(i,a,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,a=this.b,o=e.elements;return this.r=o[0]*n+o[3]*i+o[6]*a,this.g=o[1]*n+o[4]*i+o[7]*a,this.b=o[2]*n+o[5]*i+o[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Gt=new ot;ot.NAMES=Wu;let Wp=0;class Fa extends Ji{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=Mo(),this.name="",this.blending=Sa,this.side=Ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xs,this.blendDst=Ys,this.blendEquation=zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ot(0,0,0),this.blendAlpha=0,this.depthFunc=Ca,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=na,this.stencilZFail=na,this.stencilZPass=na,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}const a=this[n];if(a===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(i):a&&a.isVector3&&i&&i.isVector3?a.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Sa&&(i.blending=this.blending),this.side!==Ci&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Xs&&(i.blendSrc=this.blendSrc),this.blendDst!==Ys&&(i.blendDst=this.blendDst),this.blendEquation!==zi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ca&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==kc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==na&&(i.stencilFail=this.stencilFail),this.stencilZFail!==na&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==na&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function a(o){const r=[];for(const s in o){const l=o[s];delete l.metadata,r.push(l)}return r}if(n){const o=a(e.textures),r=a(e.images);o.length>0&&(i.textures=o),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const a=n.length;i=new Array(a);for(let o=0;o!==a;++o)i[o]=n[o].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Xu extends Fa{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=nc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Pt=new J,Vo=new Ze;class Sn{constructor(e,n,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=Gc,this.updateRanges=[],this.gpuType=ai,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let a=0,o=this.itemSize;a<o;a++)this.array[e+a]=n.array[i+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Vo.fromBufferAttribute(this,n),Vo.applyMatrix3(e),this.setXY(n,Vo.x,Vo.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Pt.fromBufferAttribute(this,n),Pt.applyMatrix3(e),this.setXYZ(n,Pt.x,Pt.y,Pt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Pt.fromBufferAttribute(this,n),Pt.applyMatrix4(e),this.setXYZ(n,Pt.x,Pt.y,Pt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Pt.fromBufferAttribute(this,n),Pt.applyNormalMatrix(e),this.setXYZ(n,Pt.x,Pt.y,Pt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Pt.fromBufferAttribute(this,n),Pt.transformDirection(e),this.setXYZ(n,Pt.x,Pt.y,Pt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=qa(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=en(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=qa(n,this.array)),n}setX(e,n){return this.normalized&&(n=en(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=qa(n,this.array)),n}setY(e,n){return this.normalized&&(n=en(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=qa(n,this.array)),n}setZ(e,n){return this.normalized&&(n=en(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=qa(n,this.array)),n}setW(e,n){return this.normalized&&(n=en(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=en(n,this.array),i=en(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,a){return e*=this.itemSize,this.normalized&&(n=en(n,this.array),i=en(i,this.array),a=en(a,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=a,this}setXYZW(e,n,i,a,o){return e*=this.itemSize,this.normalized&&(n=en(n,this.array),i=en(i,this.array),a=en(a,this.array),o=en(o,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=a,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Gc&&(e.usage=this.usage),e}}class Yu extends Sn{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class Zu extends Sn{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class kn extends Sn{constructor(e,n,i){super(new Float32Array(e),n,i)}}let Xp=0;const fn=new At,_s=new Ht,ha=new J,dn=new So,Za=new So,Ot=new J;class qn extends Ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=Mo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ku(e)?Zu:Yu)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const o=new Ye().getNormalMatrix(e);i.applyNormalMatrix(o),i.needsUpdate=!0}const a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return fn.makeRotationFromQuaternion(e),this.applyMatrix4(fn),this}rotateX(e){return fn.makeRotationX(e),this.applyMatrix4(fn),this}rotateY(e){return fn.makeRotationY(e),this.applyMatrix4(fn),this}rotateZ(e){return fn.makeRotationZ(e),this.applyMatrix4(fn),this}translate(e,n,i){return fn.makeTranslation(e,n,i),this.applyMatrix4(fn),this}scale(e,n,i){return fn.makeScale(e,n,i),this.applyMatrix4(fn),this}lookAt(e){return _s.lookAt(e),_s.updateMatrix(),this.applyMatrix4(_s.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ha).negate(),this.translate(ha.x,ha.y,ha.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let a=0,o=e.length;a<o;a++){const r=e[a];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new kn(i,3))}else{for(let i=0,a=n.count;i<a;i++){const o=e[i];n.setXYZ(i,o.x,o.y,o.z||0)}e.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new So);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,a=n.length;i<a;i++){const o=n[i];dn.setFromBufferAttribute(o),this.morphTargetsRelative?(Ot.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(Ot),Ot.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(Ot)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Br);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(e){const i=this.boundingSphere.center;if(dn.setFromBufferAttribute(e),n)for(let o=0,r=n.length;o<r;o++){const s=n[o];Za.setFromBufferAttribute(s),this.morphTargetsRelative?(Ot.addVectors(dn.min,Za.min),dn.expandByPoint(Ot),Ot.addVectors(dn.max,Za.max),dn.expandByPoint(Ot)):(dn.expandByPoint(Za.min),dn.expandByPoint(Za.max))}dn.getCenter(i);let a=0;for(let o=0,r=e.count;o<r;o++)Ot.fromBufferAttribute(e,o),a=Math.max(a,i.distanceToSquared(Ot));if(n)for(let o=0,r=n.length;o<r;o++){const s=n[o],l=this.morphTargetsRelative;for(let d=0,h=s.count;d<h;d++)Ot.fromBufferAttribute(s,d),l&&(ha.fromBufferAttribute(e,d),Ot.add(ha)),a=Math.max(a,i.distanceToSquared(Ot))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,a=n.normal,o=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Sn(new Float32Array(4*i.count),4));const r=this.getAttribute("tangent"),s=[],l=[];for(let O=0;O<i.count;O++)s[O]=new J,l[O]=new J;const d=new J,h=new J,u=new J,p=new Ze,m=new Ze,b=new Ze,x=new J,g=new J;function f(O,w,S){d.fromBufferAttribute(i,O),h.fromBufferAttribute(i,w),u.fromBufferAttribute(i,S),p.fromBufferAttribute(o,O),m.fromBufferAttribute(o,w),b.fromBufferAttribute(o,S),h.sub(d),u.sub(d),m.sub(p),b.sub(p);const I=1/(m.x*b.y-b.x*m.y);isFinite(I)&&(x.copy(h).multiplyScalar(b.y).addScaledVector(u,-m.y).multiplyScalar(I),g.copy(u).multiplyScalar(m.x).addScaledVector(h,-b.x).multiplyScalar(I),s[O].add(x),s[w].add(x),s[S].add(x),l[O].add(g),l[w].add(g),l[S].add(g))}let L=this.groups;L.length===0&&(L=[{start:0,count:e.count}]);for(let O=0,w=L.length;O<w;++O){const S=L[O],I=S.start,Z=S.count;for(let q=I,U=I+Z;q<U;q+=3)f(e.getX(q+0),e.getX(q+1),e.getX(q+2))}const R=new J,M=new J,F=new J,D=new J;function P(O){F.fromBufferAttribute(a,O),D.copy(F);const w=s[O];R.copy(w),R.sub(F.multiplyScalar(F.dot(w))).normalize(),M.crossVectors(D,w);const I=M.dot(l[O])<0?-1:1;r.setXYZW(O,R.x,R.y,R.z,I)}for(let O=0,w=L.length;O<w;++O){const S=L[O],I=S.start,Z=S.count;for(let q=I,U=I+Z;q<U;q+=3)P(e.getX(q+0)),P(e.getX(q+1)),P(e.getX(q+2))}}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Sn(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let p=0,m=i.count;p<m;p++)i.setXYZ(p,0,0,0);const a=new J,o=new J,r=new J,s=new J,l=new J,d=new J,h=new J,u=new J;if(e)for(let p=0,m=e.count;p<m;p+=3){const b=e.getX(p+0),x=e.getX(p+1),g=e.getX(p+2);a.fromBufferAttribute(n,b),o.fromBufferAttribute(n,x),r.fromBufferAttribute(n,g),h.subVectors(r,o),u.subVectors(a,o),h.cross(u),s.fromBufferAttribute(i,b),l.fromBufferAttribute(i,x),d.fromBufferAttribute(i,g),s.add(h),l.add(h),d.add(h),i.setXYZ(b,s.x,s.y,s.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,d.x,d.y,d.z)}else for(let p=0,m=n.count;p<m;p+=3)a.fromBufferAttribute(n,p+0),o.fromBufferAttribute(n,p+1),r.fromBufferAttribute(n,p+2),h.subVectors(r,o),u.subVectors(a,o),h.cross(u),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)Ot.fromBufferAttribute(e,n),Ot.normalize(),e.setXYZ(n,Ot.x,Ot.y,Ot.z)}toNonIndexed(){function e(s,l){const d=s.array,h=s.itemSize,u=s.normalized,p=new d.constructor(l.length*h);let m=0,b=0;for(let x=0,g=l.length;x<g;x++){s.isInterleavedBufferAttribute?m=l[x]*s.data.stride+s.offset:m=l[x]*h;for(let f=0;f<h;f++)p[b++]=d[m++]}return new Sn(p,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new qn,i=this.index.array,a=this.attributes;for(const s in a){const l=a[s],d=e(l,i);n.setAttribute(s,d)}const o=this.morphAttributes;for(const s in o){const l=[],d=o[s];for(let h=0,u=d.length;h<u;h++){const p=d[h],m=e(p,i);l.push(m)}n.morphAttributes[s]=l}n.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let s=0,l=r.length;s<l;s++){const d=r[s];n.addGroup(d.start,d.count,d.materialIndex)}return n}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const d in l)l[d]!==void 0&&(e[d]=l[d]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const d=i[l];e.data.attributes[l]=d.toJSON(e.data)}const a={};let o=!1;for(const l in this.morphAttributes){const d=this.morphAttributes[l],h=[];for(let u=0,p=d.length;u<p;u++){const m=d[u];h.push(m.toJSON(e.data))}h.length>0&&(a[l]=h,o=!0)}o&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const s=this.boundingSphere;return s!==null&&(e.data.boundingSphere={center:s.center.toArray(),radius:s.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(n));const a=e.attributes;for(const d in a){const h=a[d];this.setAttribute(d,h.clone(n))}const o=e.morphAttributes;for(const d in o){const h=[],u=o[d];for(let p=0,m=u.length;p<m;p++)h.push(u[p].clone(n));this.morphAttributes[d]=h}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let d=0,h=r.length;d<h;d++){const u=r[d];this.addGroup(u.start,u.count,u.materialIndex)}const s=e.boundingBox;s!==null&&(this.boundingBox=s.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const sd=new At,Di=new cc,ko=new Br,ld=new J,Go=new J,jo=new J,qo=new J,xs=new J,Wo=new J,cd=new J,Xo=new J;class Mn extends Ht{constructor(e=new qn,n=new Xu){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const a=n[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=a.length;o<r;o++){const s=a[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=o}}}}getVertexPosition(e,n){const i=this.geometry,a=i.attributes.position,o=i.morphAttributes.position,r=i.morphTargetsRelative;n.fromBufferAttribute(a,e);const s=this.morphTargetInfluences;if(o&&s){Wo.set(0,0,0);for(let l=0,d=o.length;l<d;l++){const h=s[l],u=o[l];h!==0&&(xs.fromBufferAttribute(u,e),r?Wo.addScaledVector(xs,h):Wo.addScaledVector(xs.sub(n),h))}n.add(Wo)}return n}raycast(e,n){const i=this.geometry,a=this.material,o=this.matrixWorld;a!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ko.copy(i.boundingSphere),ko.applyMatrix4(o),Di.copy(e.ray).recast(e.near),!(ko.containsPoint(Di.origin)===!1&&(Di.intersectSphere(ko,ld)===null||Di.origin.distanceToSquared(ld)>(e.far-e.near)**2))&&(sd.copy(o).invert(),Di.copy(e.ray).applyMatrix4(sd),!(i.boundingBox!==null&&Di.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,Di)))}_computeIntersections(e,n,i){let a;const o=this.geometry,r=this.material,s=o.index,l=o.attributes.position,d=o.attributes.uv,h=o.attributes.uv1,u=o.attributes.normal,p=o.groups,m=o.drawRange;if(s!==null)if(Array.isArray(r))for(let b=0,x=p.length;b<x;b++){const g=p[b],f=r[g.materialIndex],L=Math.max(g.start,m.start),R=Math.min(s.count,Math.min(g.start+g.count,m.start+m.count));for(let M=L,F=R;M<F;M+=3){const D=s.getX(M),P=s.getX(M+1),O=s.getX(M+2);a=Yo(this,f,e,i,d,h,u,D,P,O),a&&(a.faceIndex=Math.floor(M/3),a.face.materialIndex=g.materialIndex,n.push(a))}}else{const b=Math.max(0,m.start),x=Math.min(s.count,m.start+m.count);for(let g=b,f=x;g<f;g+=3){const L=s.getX(g),R=s.getX(g+1),M=s.getX(g+2);a=Yo(this,r,e,i,d,h,u,L,R,M),a&&(a.faceIndex=Math.floor(g/3),n.push(a))}}else if(l!==void 0)if(Array.isArray(r))for(let b=0,x=p.length;b<x;b++){const g=p[b],f=r[g.materialIndex],L=Math.max(g.start,m.start),R=Math.min(l.count,Math.min(g.start+g.count,m.start+m.count));for(let M=L,F=R;M<F;M+=3){const D=M,P=M+1,O=M+2;a=Yo(this,f,e,i,d,h,u,D,P,O),a&&(a.faceIndex=Math.floor(M/3),a.face.materialIndex=g.materialIndex,n.push(a))}}else{const b=Math.max(0,m.start),x=Math.min(l.count,m.start+m.count);for(let g=b,f=x;g<f;g+=3){const L=g,R=g+1,M=g+2;a=Yo(this,r,e,i,d,h,u,L,R,M),a&&(a.faceIndex=Math.floor(g/3),n.push(a))}}}}function Yp(t,e,n,i,a,o,r,s){let l;if(e.side===Zt?l=i.intersectTriangle(r,o,a,!0,s):l=i.intersectTriangle(a,o,r,e.side===Ci,s),l===null)return null;Xo.copy(s),Xo.applyMatrix4(t.matrixWorld);const d=n.ray.origin.distanceTo(Xo);return d<n.near||d>n.far?null:{distance:d,point:Xo.clone(),object:t}}function Yo(t,e,n,i,a,o,r,s,l,d){t.getVertexPosition(s,Go),t.getVertexPosition(l,jo),t.getVertexPosition(d,qo);const h=Yp(t,e,n,i,Go,jo,qo,cd);if(h){const u=new J;In.getBarycoord(cd,Go,jo,qo,u),a&&(h.uv=In.getInterpolatedAttribute(a,s,l,d,u,new Ze)),o&&(h.uv1=In.getInterpolatedAttribute(o,s,l,d,u,new Ze)),r&&(h.normal=In.getInterpolatedAttribute(r,s,l,d,u,new J),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const p={a:s,b:l,c:d,normal:new J,materialIndex:0};In.getNormal(Go,jo,qo,p.normal),h.face=p,h.barycoord=u}return h}class yo extends qn{constructor(e=1,n=1,i=1,a=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:a,heightSegments:o,depthSegments:r};const s=this;a=Math.floor(a),o=Math.floor(o),r=Math.floor(r);const l=[],d=[],h=[],u=[];let p=0,m=0;b("z","y","x",-1,-1,i,n,e,r,o,0),b("z","y","x",1,-1,i,n,-e,r,o,1),b("x","z","y",1,1,e,i,n,a,r,2),b("x","z","y",1,-1,e,i,-n,a,r,3),b("x","y","z",1,-1,e,n,i,a,o,4),b("x","y","z",-1,-1,e,n,-i,a,o,5),this.setIndex(l),this.setAttribute("position",new kn(d,3)),this.setAttribute("normal",new kn(h,3)),this.setAttribute("uv",new kn(u,2));function b(x,g,f,L,R,M,F,D,P,O,w){const S=M/P,I=F/O,Z=M/2,q=F/2,U=D/2,H=P+1,G=O+1;let Y=0,K=0;const be=new J;for(let Me=0;Me<G;Me++){const Pe=Me*I-q;for(let We=0;We<H;We++){const et=We*S-Z;be[x]=et*L,be[g]=Pe*R,be[f]=U,d.push(be.x,be.y,be.z),be[x]=0,be[g]=0,be[f]=D>0?1:-1,h.push(be.x,be.y,be.z),u.push(We/P),u.push(1-Me/O),Y+=1}}for(let Me=0;Me<O;Me++)for(let Pe=0;Pe<P;Pe++){const We=p+Pe+H*Me,et=p+Pe+H*(Me+1),ce=p+(Pe+1)+H*(Me+1),ve=p+(Pe+1)+H*Me;l.push(We,et,ve),l.push(et,ce,ve),K+=6}s.addGroup(m,K,w),m+=K,p+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yo(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ia(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const a=t[n][i];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=a.clone():Array.isArray(a)?e[n][i]=a.slice():e[n][i]=a}}return e}function Wt(t){const e={};for(let n=0;n<t.length;n++){const i=Ia(t[n]);for(const a in i)e[a]=i[a]}return e}function Zp(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function Ku(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}const Kp={clone:Ia,merge:Wt};var Jp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ci extends Fa{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jp,this.fragmentShader=Qp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ia(e.uniforms),this.uniformsGroups=Zp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const a in this.uniforms){const r=this.uniforms[a].value;r&&r.isTexture?n.uniforms[a]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?n.uniforms[a]={type:"c",value:r.getHex()}:r&&r.isVector2?n.uniforms[a]={type:"v2",value:r.toArray()}:r&&r.isVector3?n.uniforms[a]={type:"v3",value:r.toArray()}:r&&r.isVector4?n.uniforms[a]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?n.uniforms[a]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?n.uniforms[a]={type:"m4",value:r.toArray()}:n.uniforms[a]={value:r}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const a in this.extensions)this.extensions[a]===!0&&(i[a]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}}class Ju extends Ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new At,this.projectionMatrix=new At,this.projectionMatrixInverse=new At,this.coordinateSystem=oi}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const bi=new J,dd=new Ze,ud=new Ze;class gn extends Ju{constructor(e=50,n=1,i=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=a,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=Il*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(fr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Il*2*Math.atan(Math.tan(fr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bi.x,bi.y).multiplyScalar(-e/bi.z),bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(bi.x,bi.y).multiplyScalar(-e/bi.z)}getViewSize(e,n){return this.getViewBounds(e,dd,ud),n.subVectors(ud,dd)}setViewOffset(e,n,i,a,o,r){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=a,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(fr*.5*this.fov)/this.zoom,i=2*n,a=this.aspect*i,o=-.5*a;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,d=r.fullHeight;o+=r.offsetX*a/l,n-=r.offsetY*i/d,a*=r.width/l,i*=r.height/d}const s=this.filmOffset;s!==0&&(o+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+a,n,n-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const fa=-90,pa=1;class em extends Ht{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const a=new gn(fa,pa,e,n);a.layers=this.layers,this.add(a);const o=new gn(fa,pa,e,n);o.layers=this.layers,this.add(o);const r=new gn(fa,pa,e,n);r.layers=this.layers,this.add(r);const s=new gn(fa,pa,e,n);s.layers=this.layers,this.add(s);const l=new gn(fa,pa,e,n);l.layers=this.layers,this.add(l);const d=new gn(fa,pa,e,n);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,a,o,r,s,l]=n;for(const d of n)this.remove(d);if(e===oi)i.up.set(0,1,0),i.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Tr)i.up.set(0,-1,0),i.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const d of n)this.add(d),d.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[o,r,s,l,d,h]=this.children,u=e.getRenderTarget(),p=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),b=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,a),e.render(n,o),e.setRenderTarget(i,1,a),e.render(n,r),e.setRenderTarget(i,2,a),e.render(n,s),e.setRenderTarget(i,3,a),e.render(n,l),e.setRenderTarget(i,4,a),e.render(n,d),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,a),e.render(n,h),e.setRenderTarget(u,p,m),e.xr.enabled=b,i.texture.needsPMREMUpdate=!0}}class Qu extends Jt{constructor(e,n,i,a,o,r,s,l,d,h){e=e!==void 0?e:[],n=n!==void 0?n:Ra,super(e,n,i,a,o,r,s,l,d,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class tm extends Xi{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},a=[i,i,i,i,i,i];this.texture=new Qu(a,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:Vn}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new yo(5,5,5),o=new ci({name:"CubemapFromEquirect",uniforms:Ia(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Zt,blending:Ei});o.uniforms.tEquirect.value=n;const r=new Mn(a,o),s=n.minFilter;return n.minFilter===Hi&&(n.minFilter=Vn),new em(1,10,this).update(e,r),n.minFilter=s,r.geometry.dispose(),r.material.dispose(),this}clear(e,n,i,a){const o=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(n,i,a);e.setRenderTarget(o)}}const Ms=new J,nm=new J,im=new Ye;class Mi{constructor(e=new J(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,a){return this.normal.set(e,n,i),this.constant=a,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const a=Ms.subVectors(i,n).cross(nm.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){const i=e.delta(Ms),a=this.normal.dot(i);if(a===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/a;return o<0||o>1?null:n.copy(e.start).addScaledVector(i,o)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||im.getNormalMatrix(e),a=this.coplanarPoint(Ms).applyMatrix4(e),o=this.normal.applyMatrix3(i).normalize();return this.constant=-a.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ii=new Br,Zo=new J;class dc{constructor(e=new Mi,n=new Mi,i=new Mi,a=new Mi,o=new Mi,r=new Mi){this.planes=[e,n,i,a,o,r]}set(e,n,i,a,o,r){const s=this.planes;return s[0].copy(e),s[1].copy(n),s[2].copy(i),s[3].copy(a),s[4].copy(o),s[5].copy(r),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=oi){const i=this.planes,a=e.elements,o=a[0],r=a[1],s=a[2],l=a[3],d=a[4],h=a[5],u=a[6],p=a[7],m=a[8],b=a[9],x=a[10],g=a[11],f=a[12],L=a[13],R=a[14],M=a[15];if(i[0].setComponents(l-o,p-d,g-m,M-f).normalize(),i[1].setComponents(l+o,p+d,g+m,M+f).normalize(),i[2].setComponents(l+r,p+h,g+b,M+L).normalize(),i[3].setComponents(l-r,p-h,g-b,M-L).normalize(),i[4].setComponents(l-s,p-u,g-x,M-R).normalize(),n===oi)i[5].setComponents(l+s,p+u,g+x,M+R).normalize();else if(n===Tr)i[5].setComponents(s,u,x,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ii.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Ii.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ii)}intersectsSprite(e){return Ii.center.set(0,0,0),Ii.radius=.7071067811865476,Ii.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ii)}intersectsSphere(e){const n=this.planes,i=e.center,a=-e.radius;for(let o=0;o<6;o++)if(n[o].distanceToPoint(i)<a)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const a=n[i];if(Zo.x=a.normal.x>0?e.max.x:e.min.x,Zo.y=a.normal.y>0?e.max.y:e.min.y,Zo.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(Zo)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function eh(){let t=null,e=!1,n=null,i=null;function a(o,r){n(o,r),i=t.requestAnimationFrame(a)}return{start:function(){e!==!0&&n!==null&&(i=t.requestAnimationFrame(a),e=!0)},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(o){n=o},setContext:function(o){t=o}}}function am(t){const e=new WeakMap;function n(s,l){const d=s.array,h=s.usage,u=d.byteLength,p=t.createBuffer();t.bindBuffer(l,p),t.bufferData(l,d,h),s.onUploadCallback();let m;if(d instanceof Float32Array)m=t.FLOAT;else if(d instanceof Uint16Array)s.isFloat16BufferAttribute?m=t.HALF_FLOAT:m=t.UNSIGNED_SHORT;else if(d instanceof Int16Array)m=t.SHORT;else if(d instanceof Uint32Array)m=t.UNSIGNED_INT;else if(d instanceof Int32Array)m=t.INT;else if(d instanceof Int8Array)m=t.BYTE;else if(d instanceof Uint8Array)m=t.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)m=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:p,type:m,bytesPerElement:d.BYTES_PER_ELEMENT,version:s.version,size:u}}function i(s,l,d){const h=l.array,u=l.updateRanges;if(t.bindBuffer(d,s),u.length===0)t.bufferSubData(d,0,h);else{u.sort((m,b)=>m.start-b.start);let p=0;for(let m=1;m<u.length;m++){const b=u[p],x=u[m];x.start<=b.start+b.count+1?b.count=Math.max(b.count,x.start+x.count-b.start):(++p,u[p]=x)}u.length=p+1;for(let m=0,b=u.length;m<b;m++){const x=u[m];t.bufferSubData(d,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(s){return s.isInterleavedBufferAttribute&&(s=s.data),e.get(s)}function o(s){s.isInterleavedBufferAttribute&&(s=s.data);const l=e.get(s);l&&(t.deleteBuffer(l.buffer),e.delete(s))}function r(s,l){if(s.isInterleavedBufferAttribute&&(s=s.data),s.isGLBufferAttribute){const h=e.get(s);(!h||h.version<s.version)&&e.set(s,{buffer:s.buffer,type:s.type,bytesPerElement:s.elementSize,version:s.version});return}const d=e.get(s);if(d===void 0)e.set(s,n(s,l));else if(d.version<s.version){if(d.size!==s.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(d.buffer,s,l),d.version=s.version}}return{get:a,remove:o,update:r}}class $r extends qn{constructor(e=1,n=1,i=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:a};const o=e/2,r=n/2,s=Math.floor(i),l=Math.floor(a),d=s+1,h=l+1,u=e/s,p=n/l,m=[],b=[],x=[],g=[];for(let f=0;f<h;f++){const L=f*p-r;for(let R=0;R<d;R++){const M=R*u-o;b.push(M,-L,0),x.push(0,0,1),g.push(R/s),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let L=0;L<s;L++){const R=L+d*f,M=L+d*(f+1),F=L+1+d*(f+1),D=L+1+d*f;m.push(R,M,D),m.push(M,F,D)}this.setIndex(m),this.setAttribute("position",new kn(b,3)),this.setAttribute("normal",new kn(x,3)),this.setAttribute("uv",new kn(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $r(e.width,e.height,e.widthSegments,e.heightSegments)}}var om=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rm=`#ifdef USE_ALPHAHASH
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
#endif`,sm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,um=`#ifdef USE_AOMAP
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
#endif`,hm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fm=`#ifdef USE_BATCHING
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
#endif`,pm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bm=`#ifdef USE_IRIDESCENCE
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
#endif`,_m=`#ifdef USE_BUMPMAP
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
#endif`,xm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ym=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Em=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Tm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Am=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,wm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Cm=`#define PI 3.141592653589793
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
} // validated`,Rm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Pm=`vec3 transformedNormal = objectNormal;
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
#endif`,Lm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Im=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Um=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Nm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Om=`#ifdef USE_ENVMAP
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
#endif`,zm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Bm=`#ifdef USE_ENVMAP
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
#endif`,$m=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hm=`#ifdef USE_ENVMAP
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
#endif`,Vm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,km=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qm=`#ifdef USE_GRADIENTMAP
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
}`,Wm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zm=`uniform bool receiveShadow;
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
#endif`,Km=`#ifdef USE_ENVMAP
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
#endif`,Jm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,eg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ng=`PhysicalMaterial material;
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
#endif`,ig=`struct PhysicalMaterial {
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
}`,ag=`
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
#endif`,og=`#if defined( RE_IndirectDiffuse )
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
#endif`,rg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,lg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ug=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,pg=`#if defined( USE_POINTS_UV )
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
#endif`,mg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_g=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xg=`#ifdef USE_MORPHTARGETS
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
#endif`,Mg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,yg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Eg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ag=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,wg=`#ifdef USE_NORMALMAP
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
#endif`,Cg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Pg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Lg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ig=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ug=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ng=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Og=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$g=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,Hg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,kg=`float getShadowMask() {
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
}`,Gg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jg=`#ifdef USE_SKINNING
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
#endif`,qg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wg=`#ifdef USE_SKINNING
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
#endif`,Xg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Kg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jg=`#ifdef USE_TRANSMISSION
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
#endif`,Qg=`#ifdef USE_TRANSMISSION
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
#endif`,ev=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const av=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ov=`uniform sampler2D t2D;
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
}`,rv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,lv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dv=`#include <common>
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
}`,uv=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,hv=`#define DISTANCE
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
}`,fv=`#define DISTANCE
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
}`,pv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gv=`uniform float scale;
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
}`,vv=`uniform vec3 diffuse;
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
}`,bv=`#include <common>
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
}`,_v=`uniform vec3 diffuse;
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
}`,xv=`#define LAMBERT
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
}`,Mv=`#define LAMBERT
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
}`,Sv=`#define MATCAP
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
}`,yv=`#define MATCAP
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
}`,Ev=`#define NORMAL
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
}`,Tv=`#define NORMAL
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
}`,Av=`#define PHONG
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
}`,wv=`#define PHONG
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
}`,Cv=`#define STANDARD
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
}`,Rv=`#define STANDARD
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
}`,Pv=`#define TOON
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
}`,Lv=`#define TOON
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
}`,Dv=`uniform float size;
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
}`,Iv=`uniform vec3 diffuse;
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
}`,Uv=`#include <common>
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
}`,Nv=`uniform vec3 color;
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
}`,Fv=`uniform float rotation;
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
}`,Ov=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:om,alphahash_pars_fragment:rm,alphamap_fragment:sm,alphamap_pars_fragment:lm,alphatest_fragment:cm,alphatest_pars_fragment:dm,aomap_fragment:um,aomap_pars_fragment:hm,batching_pars_vertex:fm,batching_vertex:pm,begin_vertex:mm,beginnormal_vertex:gm,bsdfs:vm,iridescence_fragment:bm,bumpmap_pars_fragment:_m,clipping_planes_fragment:xm,clipping_planes_pars_fragment:Mm,clipping_planes_pars_vertex:Sm,clipping_planes_vertex:ym,color_fragment:Em,color_pars_fragment:Tm,color_pars_vertex:Am,color_vertex:wm,common:Cm,cube_uv_reflection_fragment:Rm,defaultnormal_vertex:Pm,displacementmap_pars_vertex:Lm,displacementmap_vertex:Dm,emissivemap_fragment:Im,emissivemap_pars_fragment:Um,colorspace_fragment:Nm,colorspace_pars_fragment:Fm,envmap_fragment:Om,envmap_common_pars_fragment:zm,envmap_pars_fragment:Bm,envmap_pars_vertex:$m,envmap_physical_pars_fragment:Km,envmap_vertex:Hm,fog_vertex:Vm,fog_pars_vertex:km,fog_fragment:Gm,fog_pars_fragment:jm,gradientmap_pars_fragment:qm,lightmap_pars_fragment:Wm,lights_lambert_fragment:Xm,lights_lambert_pars_fragment:Ym,lights_pars_begin:Zm,lights_toon_fragment:Jm,lights_toon_pars_fragment:Qm,lights_phong_fragment:eg,lights_phong_pars_fragment:tg,lights_physical_fragment:ng,lights_physical_pars_fragment:ig,lights_fragment_begin:ag,lights_fragment_maps:og,lights_fragment_end:rg,logdepthbuf_fragment:sg,logdepthbuf_pars_fragment:lg,logdepthbuf_pars_vertex:cg,logdepthbuf_vertex:dg,map_fragment:ug,map_pars_fragment:hg,map_particle_fragment:fg,map_particle_pars_fragment:pg,metalnessmap_fragment:mg,metalnessmap_pars_fragment:gg,morphinstance_vertex:vg,morphcolor_vertex:bg,morphnormal_vertex:_g,morphtarget_pars_vertex:xg,morphtarget_vertex:Mg,normal_fragment_begin:Sg,normal_fragment_maps:yg,normal_pars_fragment:Eg,normal_pars_vertex:Tg,normal_vertex:Ag,normalmap_pars_fragment:wg,clearcoat_normal_fragment_begin:Cg,clearcoat_normal_fragment_maps:Rg,clearcoat_pars_fragment:Pg,iridescence_pars_fragment:Lg,opaque_fragment:Dg,packing:Ig,premultiplied_alpha_fragment:Ug,project_vertex:Ng,dithering_fragment:Fg,dithering_pars_fragment:Og,roughnessmap_fragment:zg,roughnessmap_pars_fragment:Bg,shadowmap_pars_fragment:$g,shadowmap_pars_vertex:Hg,shadowmap_vertex:Vg,shadowmask_pars_fragment:kg,skinbase_vertex:Gg,skinning_pars_vertex:jg,skinning_vertex:qg,skinnormal_vertex:Wg,specularmap_fragment:Xg,specularmap_pars_fragment:Yg,tonemapping_fragment:Zg,tonemapping_pars_fragment:Kg,transmission_fragment:Jg,transmission_pars_fragment:Qg,uv_pars_fragment:ev,uv_pars_vertex:tv,uv_vertex:nv,worldpos_vertex:iv,background_vert:av,background_frag:ov,backgroundCube_vert:rv,backgroundCube_frag:sv,cube_vert:lv,cube_frag:cv,depth_vert:dv,depth_frag:uv,distanceRGBA_vert:hv,distanceRGBA_frag:fv,equirect_vert:pv,equirect_frag:mv,linedashed_vert:gv,linedashed_frag:vv,meshbasic_vert:bv,meshbasic_frag:_v,meshlambert_vert:xv,meshlambert_frag:Mv,meshmatcap_vert:Sv,meshmatcap_frag:yv,meshnormal_vert:Ev,meshnormal_frag:Tv,meshphong_vert:Av,meshphong_frag:wv,meshphysical_vert:Cv,meshphysical_frag:Rv,meshtoon_vert:Pv,meshtoon_frag:Lv,points_vert:Dv,points_frag:Iv,shadow_vert:Uv,shadow_frag:Nv,sprite_vert:Fv,sprite_frag:Ov},Ee={common:{diffuse:{value:new ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new Ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new ot(16777215)},opacity:{value:1},center:{value:new Ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},Bn={basic:{uniforms:Wt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:Wt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new ot(0)}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:Wt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new ot(0)},specular:{value:new ot(1118481)},shininess:{value:30}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:Wt([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:Wt([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new ot(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:Wt([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:Wt([Ee.points,Ee.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:Wt([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:Wt([Ee.common,Ee.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:Wt([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:Wt([Ee.sprite,Ee.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distanceRGBA:{uniforms:Wt([Ee.common,Ee.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distanceRGBA_vert,fragmentShader:Ke.distanceRGBA_frag},shadow:{uniforms:Wt([Ee.lights,Ee.fog,{color:{value:new ot(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};Bn.physical={uniforms:Wt([Bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new Ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new Ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new ot(0)},specularColor:{value:new ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new Ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};const Ko={r:0,b:0,g:0},Ui=new jn,zv=new At;function Bv(t,e,n,i,a,o,r){const s=new ot(0);let l=o===!0?0:1,d,h,u=null,p=0,m=null;function b(L){let R=L.isScene===!0?L.background:null;return R&&R.isTexture&&(R=(L.backgroundBlurriness>0?n:e).get(R)),R}function x(L){let R=!1;const M=b(L);M===null?f(s,l):M&&M.isColor&&(f(M,1),R=!0);const F=t.xr.getEnvironmentBlendMode();F==="additive"?i.buffers.color.setClear(0,0,0,1,r):F==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(t.autoClear||R)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function g(L,R){const M=b(R);M&&(M.isCubeTexture||M.mapping===Or)?(h===void 0&&(h=new Mn(new yo(1,1,1),new ci({name:"BackgroundCubeMaterial",uniforms:Ia(Bn.backgroundCube.uniforms),vertexShader:Bn.backgroundCube.vertexShader,fragmentShader:Bn.backgroundCube.fragmentShader,side:Zt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(F,D,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(h)),Ui.copy(R.backgroundRotation),Ui.x*=-1,Ui.y*=-1,Ui.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ui.y*=-1,Ui.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(zv.makeRotationFromEuler(Ui)),h.material.toneMapped=st.getTransfer(M.colorSpace)!==gt,(u!==M||p!==M.version||m!==t.toneMapping)&&(h.material.needsUpdate=!0,u=M,p=M.version,m=t.toneMapping),h.layers.enableAll(),L.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(d===void 0&&(d=new Mn(new $r(2,2),new ci({name:"BackgroundMaterial",uniforms:Ia(Bn.background.uniforms),vertexShader:Bn.background.vertexShader,fragmentShader:Bn.background.fragmentShader,side:Ci,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(d)),d.material.uniforms.t2D.value=M,d.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,d.material.toneMapped=st.getTransfer(M.colorSpace)!==gt,M.matrixAutoUpdate===!0&&M.updateMatrix(),d.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||p!==M.version||m!==t.toneMapping)&&(d.material.needsUpdate=!0,u=M,p=M.version,m=t.toneMapping),d.layers.enableAll(),L.unshift(d,d.geometry,d.material,0,0,null))}function f(L,R){L.getRGB(Ko,Ku(t)),i.buffers.color.setClear(Ko.r,Ko.g,Ko.b,R,r)}return{getClearColor:function(){return s},setClearColor:function(L,R=1){s.set(L),l=R,f(s,l)},getClearAlpha:function(){return l},setClearAlpha:function(L){l=L,f(s,l)},render:x,addToRenderList:g}}function $v(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},a=p(null);let o=a,r=!1;function s(S,I,Z,q,U){let H=!1;const G=u(q,Z,I);o!==G&&(o=G,d(o.object)),H=m(S,q,Z,U),H&&b(S,q,Z,U),U!==null&&e.update(U,t.ELEMENT_ARRAY_BUFFER),(H||r)&&(r=!1,M(S,I,Z,q),U!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return t.createVertexArray()}function d(S){return t.bindVertexArray(S)}function h(S){return t.deleteVertexArray(S)}function u(S,I,Z){const q=Z.wireframe===!0;let U=i[S.id];U===void 0&&(U={},i[S.id]=U);let H=U[I.id];H===void 0&&(H={},U[I.id]=H);let G=H[q];return G===void 0&&(G=p(l()),H[q]=G),G}function p(S){const I=[],Z=[],q=[];for(let U=0;U<n;U++)I[U]=0,Z[U]=0,q[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:Z,attributeDivisors:q,object:S,attributes:{},index:null}}function m(S,I,Z,q){const U=o.attributes,H=I.attributes;let G=0;const Y=Z.getAttributes();for(const K in Y)if(Y[K].location>=0){const Me=U[K];let Pe=H[K];if(Pe===void 0&&(K==="instanceMatrix"&&S.instanceMatrix&&(Pe=S.instanceMatrix),K==="instanceColor"&&S.instanceColor&&(Pe=S.instanceColor)),Me===void 0||Me.attribute!==Pe||Pe&&Me.data!==Pe.data)return!0;G++}return o.attributesNum!==G||o.index!==q}function b(S,I,Z,q){const U={},H=I.attributes;let G=0;const Y=Z.getAttributes();for(const K in Y)if(Y[K].location>=0){let Me=H[K];Me===void 0&&(K==="instanceMatrix"&&S.instanceMatrix&&(Me=S.instanceMatrix),K==="instanceColor"&&S.instanceColor&&(Me=S.instanceColor));const Pe={};Pe.attribute=Me,Me&&Me.data&&(Pe.data=Me.data),U[K]=Pe,G++}o.attributes=U,o.attributesNum=G,o.index=q}function x(){const S=o.newAttributes;for(let I=0,Z=S.length;I<Z;I++)S[I]=0}function g(S){f(S,0)}function f(S,I){const Z=o.newAttributes,q=o.enabledAttributes,U=o.attributeDivisors;Z[S]=1,q[S]===0&&(t.enableVertexAttribArray(S),q[S]=1),U[S]!==I&&(t.vertexAttribDivisor(S,I),U[S]=I)}function L(){const S=o.newAttributes,I=o.enabledAttributes;for(let Z=0,q=I.length;Z<q;Z++)I[Z]!==S[Z]&&(t.disableVertexAttribArray(Z),I[Z]=0)}function R(S,I,Z,q,U,H,G){G===!0?t.vertexAttribIPointer(S,I,Z,U,H):t.vertexAttribPointer(S,I,Z,q,U,H)}function M(S,I,Z,q){x();const U=q.attributes,H=Z.getAttributes(),G=I.defaultAttributeValues;for(const Y in H){const K=H[Y];if(K.location>=0){let be=U[Y];if(be===void 0&&(Y==="instanceMatrix"&&S.instanceMatrix&&(be=S.instanceMatrix),Y==="instanceColor"&&S.instanceColor&&(be=S.instanceColor)),be!==void 0){const Me=be.normalized,Pe=be.itemSize,We=e.get(be);if(We===void 0)continue;const et=We.buffer,ce=We.type,ve=We.bytesPerElement,E=ce===t.INT||ce===t.UNSIGNED_INT||be.gpuType===ic;if(be.isInterleavedBufferAttribute){const B=be.data,re=B.stride,$=be.offset;if(B.isInstancedInterleavedBuffer){for(let fe=0;fe<K.locationSize;fe++)f(K.location+fe,B.meshPerAttribute);S.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let fe=0;fe<K.locationSize;fe++)g(K.location+fe);t.bindBuffer(t.ARRAY_BUFFER,et);for(let fe=0;fe<K.locationSize;fe++)R(K.location+fe,Pe/K.locationSize,ce,Me,re*ve,($+Pe/K.locationSize*fe)*ve,E)}else{if(be.isInstancedBufferAttribute){for(let B=0;B<K.locationSize;B++)f(K.location+B,be.meshPerAttribute);S.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=be.meshPerAttribute*be.count)}else for(let B=0;B<K.locationSize;B++)g(K.location+B);t.bindBuffer(t.ARRAY_BUFFER,et);for(let B=0;B<K.locationSize;B++)R(K.location+B,Pe/K.locationSize,ce,Me,Pe*ve,Pe/K.locationSize*B*ve,E)}}else if(G!==void 0){const Me=G[Y];if(Me!==void 0)switch(Me.length){case 2:t.vertexAttrib2fv(K.location,Me);break;case 3:t.vertexAttrib3fv(K.location,Me);break;case 4:t.vertexAttrib4fv(K.location,Me);break;default:t.vertexAttrib1fv(K.location,Me)}}}}L()}function F(){O();for(const S in i){const I=i[S];for(const Z in I){const q=I[Z];for(const U in q)h(q[U].object),delete q[U];delete I[Z]}delete i[S]}}function D(S){if(i[S.id]===void 0)return;const I=i[S.id];for(const Z in I){const q=I[Z];for(const U in q)h(q[U].object),delete q[U];delete I[Z]}delete i[S.id]}function P(S){for(const I in i){const Z=i[I];if(Z[S.id]===void 0)continue;const q=Z[S.id];for(const U in q)h(q[U].object),delete q[U];delete Z[S.id]}}function O(){w(),r=!0,o!==a&&(o=a,d(o.object))}function w(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:s,reset:O,resetDefaultState:w,dispose:F,releaseStatesOfGeometry:D,releaseStatesOfProgram:P,initAttributes:x,enableAttribute:g,disableUnusedAttributes:L}}function Hv(t,e,n){let i;function a(d){i=d}function o(d,h){t.drawArrays(i,d,h),n.update(h,i,1)}function r(d,h,u){u!==0&&(t.drawArraysInstanced(i,d,h,u),n.update(h,i,u))}function s(d,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,d,0,h,0,u);let m=0;for(let b=0;b<u;b++)m+=h[b];n.update(m,i,1)}function l(d,h,u,p){if(u===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let b=0;b<d.length;b++)r(d[b],h[b],p[b]);else{m.multiDrawArraysInstancedWEBGL(i,d,0,h,0,p,0,u);let b=0;for(let x=0;x<u;x++)b+=h[x]*p[x];n.update(b,i,1)}}this.setMode=a,this.render=o,this.renderInstances=r,this.renderMultiDraw=s,this.renderMultiDrawInstances=l}function Vv(t,e,n,i){let a;function o(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){const P=e.get("EXT_texture_filter_anisotropic");a=t.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function r(P){return!(P!==xn&&i.convert(P)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(P){const O=P===xo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==li&&i.convert(P)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==ai&&!O)}function l(P){if(P==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=n.precision!==void 0?n.precision:"highp";const h=l(d);h!==d&&(console.warn("THREE.WebGLRenderer:",d,"not supported, using",h,"instead."),d=h);const u=n.logarithmicDepthBuffer===!0,p=n.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),b=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=t.getParameter(t.MAX_TEXTURE_SIZE),g=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),f=t.getParameter(t.MAX_VERTEX_ATTRIBS),L=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),R=t.getParameter(t.MAX_VARYING_VECTORS),M=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),F=b>0,D=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:s,precision:d,logarithmicDepthBuffer:u,reverseDepthBuffer:p,maxTextures:m,maxVertexTextures:b,maxTextureSize:x,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:L,maxVaryings:R,maxFragmentUniforms:M,vertexTextures:F,maxSamples:D}}function kv(t){const e=this;let n=null,i=0,a=!1,o=!1;const r=new Mi,s=new Ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){const m=u.length!==0||p||i!==0||a;return a=p,i=u.length,m},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(u,p){n=h(u,p,0)},this.setState=function(u,p,m){const b=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,f=t.get(u);if(!a||b===null||b.length===0||o&&!g)o?h(null):d();else{const L=o?0:i,R=L*4;let M=f.clippingState||null;l.value=M,M=h(b,p,R,m);for(let F=0;F!==R;++F)M[F]=n[F];f.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=L}};function d(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,p,m,b){const x=u!==null?u.length:0;let g=null;if(x!==0){if(g=l.value,b!==!0||g===null){const f=m+x*4,L=p.matrixWorldInverse;s.getNormalMatrix(L),(g===null||g.length<f)&&(g=new Float32Array(f));for(let R=0,M=m;R!==x;++R,M+=4)r.copy(u[R]).applyMatrix4(L,s),r.normal.toArray(g,M),g[M+3]=r.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function Gv(t){let e=new WeakMap;function n(r,s){return s===il?r.mapping=Ra:s===al&&(r.mapping=Pa),r}function i(r){if(r&&r.isTexture){const s=r.mapping;if(s===il||s===al)if(e.has(r)){const l=e.get(r).texture;return n(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const d=new tm(l.height);return d.fromEquirectangularTexture(t,r),e.set(r,d),r.addEventListener("dispose",a),n(d.texture,r.mapping)}else return null}}return r}function a(r){const s=r.target;s.removeEventListener("dispose",a);const l=e.get(s);l!==void 0&&(e.delete(s),l.dispose())}function o(){e=new WeakMap}return{get:i,dispose:o}}class th extends Ju{constructor(e=-1,n=1,i=1,a=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=a,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,a,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=a,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,a=(this.top+this.bottom)/2;let o=i-e,r=i+e,s=a+n,l=a-n;if(this.view!==null&&this.view.enabled){const d=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=d*this.view.offsetX,r=o+d*this.view.width,s-=h*this.view.offsetY,l=s-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,s,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}const _a=4,hd=[.125,.215,.35,.446,.526,.582],Bi=20,Ss=new th,fd=new ot;let ys=null,Es=0,Ts=0,As=!1;const Fi=(1+Math.sqrt(5))/2,ma=1/Fi,pd=[new J(-Fi,ma,0),new J(Fi,ma,0),new J(-ma,0,Fi),new J(ma,0,Fi),new J(0,Fi,-ma),new J(0,Fi,ma),new J(-1,1,-1),new J(1,1,-1),new J(-1,1,1),new J(1,1,1)];class md{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,i=.1,a=100){ys=this._renderer.getRenderTarget(),Es=this._renderer.getActiveCubeFace(),Ts=this._renderer.getActiveMipmapLevel(),As=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(e,i,a,o),n>0&&this._blur(o,0,0,n),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ys,Es,Ts),this._renderer.xr.enabled=As,e.scissorTest=!1,Jo(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===Ra||e.mapping===Pa?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ys=this._renderer.getRenderTarget(),Es=this._renderer.getActiveCubeFace(),Ts=this._renderer.getActiveMipmapLevel(),As=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=n||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:Vn,minFilter:Vn,generateMipmaps:!1,type:xo,format:xn,colorSpace:Na,depthBuffer:!1},a=gd(e,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=gd(e,n,i);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=jv(o)),this._blurMaterial=qv(o,e,n)}return a}_compileMaterial(e){const n=new Mn(this._lodPlanes[0],e);this._renderer.compile(n,Ss)}_sceneToCubeUV(e,n,i,a){const s=new gn(90,1,n,i),l=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,p=h.toneMapping;h.getClearColor(fd),h.toneMapping=Ti,h.autoClear=!1;const m=new Xu({name:"PMREM.Background",side:Zt,depthWrite:!1,depthTest:!1}),b=new Mn(new yo,m);let x=!1;const g=e.background;g?g.isColor&&(m.color.copy(g),e.background=null,x=!0):(m.color.copy(fd),x=!0);for(let f=0;f<6;f++){const L=f%3;L===0?(s.up.set(0,l[f],0),s.lookAt(d[f],0,0)):L===1?(s.up.set(0,0,l[f]),s.lookAt(0,d[f],0)):(s.up.set(0,l[f],0),s.lookAt(0,0,d[f]));const R=this._cubeSize;Jo(a,L*R,f>2?R:0,R,R),h.setRenderTarget(a),x&&h.render(b,s),h.render(e,s)}b.geometry.dispose(),b.material.dispose(),h.toneMapping=p,h.autoClear=u,e.background=g}_textureToCubeUV(e,n){const i=this._renderer,a=e.mapping===Ra||e.mapping===Pa;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=bd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vd());const o=a?this._cubemapMaterial:this._equirectMaterial,r=new Mn(this._lodPlanes[0],o),s=o.uniforms;s.envMap.value=e;const l=this._cubeSize;Jo(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(r,Ss)}_applyPMREM(e){const n=this._renderer,i=n.autoClear;n.autoClear=!1;const a=this._lodPlanes.length;for(let o=1;o<a;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),s=pd[(a-o-1)%pd.length];this._blur(e,o-1,o,r,s)}n.autoClear=i}_blur(e,n,i,a,o){const r=this._pingPongRenderTarget;this._halfBlur(e,r,n,i,a,"latitudinal",o),this._halfBlur(r,e,i,i,a,"longitudinal",o)}_halfBlur(e,n,i,a,o,r,s){const l=this._renderer,d=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Mn(this._lodPlanes[a],d),p=d.uniforms,m=this._sizeLods[i]-1,b=isFinite(o)?Math.PI/(2*m):2*Math.PI/(2*Bi-1),x=o/b,g=isFinite(o)?1+Math.floor(h*x):Bi;g>Bi&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Bi}`);const f=[];let L=0;for(let P=0;P<Bi;++P){const O=P/x,w=Math.exp(-O*O/2);f.push(w),P===0?L+=w:P<g&&(L+=2*w)}for(let P=0;P<f.length;P++)f[P]=f[P]/L;p.envMap.value=e.texture,p.samples.value=g,p.weights.value=f,p.latitudinal.value=r==="latitudinal",s&&(p.poleAxis.value=s);const{_lodMax:R}=this;p.dTheta.value=b,p.mipInt.value=R-i;const M=this._sizeLods[a],F=3*M*(a>R-_a?a-R+_a:0),D=4*(this._cubeSize-M);Jo(n,F,D,3*M,2*M),l.setRenderTarget(n),l.render(u,Ss)}}function jv(t){const e=[],n=[],i=[];let a=t;const o=t-_a+1+hd.length;for(let r=0;r<o;r++){const s=Math.pow(2,a);n.push(s);let l=1/s;r>t-_a?l=hd[r-t+_a-1]:r===0&&(l=0),i.push(l);const d=1/(s-2),h=-d,u=1+d,p=[h,h,u,h,u,u,h,h,u,u,h,u],m=6,b=6,x=3,g=2,f=1,L=new Float32Array(x*b*m),R=new Float32Array(g*b*m),M=new Float32Array(f*b*m);for(let D=0;D<m;D++){const P=D%3*2/3-1,O=D>2?0:-1,w=[P,O,0,P+2/3,O,0,P+2/3,O+1,0,P,O,0,P+2/3,O+1,0,P,O+1,0];L.set(w,x*b*D),R.set(p,g*b*D);const S=[D,D,D,D,D,D];M.set(S,f*b*D)}const F=new qn;F.setAttribute("position",new Sn(L,x)),F.setAttribute("uv",new Sn(R,g)),F.setAttribute("faceIndex",new Sn(M,f)),e.push(F),a>_a&&a--}return{lodPlanes:e,sizeLods:n,sigmas:i}}function gd(t,e,n){const i=new Xi(t,e,n);return i.texture.mapping=Or,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Jo(t,e,n,i,a){t.viewport.set(e,n,i,a),t.scissor.set(e,n,i,a)}function qv(t,e,n){const i=new Float32Array(Bi),a=new J(0,1,0);return new ci({name:"SphericalGaussianBlur",defines:{n:Bi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:uc(),fragmentShader:`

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
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function vd(){return new ci({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:uc(),fragmentShader:`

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
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function bd(){return new ci({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:uc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function uc(){return`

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
	`}function Wv(t){let e=new WeakMap,n=null;function i(s){if(s&&s.isTexture){const l=s.mapping,d=l===il||l===al,h=l===Ra||l===Pa;if(d||h){let u=e.get(s);const p=u!==void 0?u.texture.pmremVersion:0;if(s.isRenderTargetTexture&&s.pmremVersion!==p)return n===null&&(n=new md(t)),u=d?n.fromEquirectangular(s,u):n.fromCubemap(s,u),u.texture.pmremVersion=s.pmremVersion,e.set(s,u),u.texture;if(u!==void 0)return u.texture;{const m=s.image;return d&&m&&m.height>0||h&&m&&a(m)?(n===null&&(n=new md(t)),u=d?n.fromEquirectangular(s):n.fromCubemap(s),u.texture.pmremVersion=s.pmremVersion,e.set(s,u),s.addEventListener("dispose",o),u.texture):null}}}return s}function a(s){let l=0;const d=6;for(let h=0;h<d;h++)s[h]!==void 0&&l++;return l===d}function o(s){const l=s.target;l.removeEventListener("dispose",o);const d=e.get(l);d!==void 0&&(e.delete(l),d.dispose())}function r(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:r}}function Xv(t){const e={};function n(i){if(e[i]!==void 0)return e[i];let a;switch(i){case"WEBGL_depth_texture":a=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=t.getExtension(i)}return e[i]=a,a}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const a=n(i);return a===null&&ao("THREE.WebGLRenderer: "+i+" extension not supported."),a}}}function Yv(t,e,n,i){const a={},o=new WeakMap;function r(u){const p=u.target;p.index!==null&&e.remove(p.index);for(const b in p.attributes)e.remove(p.attributes[b]);for(const b in p.morphAttributes){const x=p.morphAttributes[b];for(let g=0,f=x.length;g<f;g++)e.remove(x[g])}p.removeEventListener("dispose",r),delete a[p.id];const m=o.get(p);m&&(e.remove(m),o.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,n.memory.geometries--}function s(u,p){return a[p.id]===!0||(p.addEventListener("dispose",r),a[p.id]=!0,n.memory.geometries++),p}function l(u){const p=u.attributes;for(const b in p)e.update(p[b],t.ARRAY_BUFFER);const m=u.morphAttributes;for(const b in m){const x=m[b];for(let g=0,f=x.length;g<f;g++)e.update(x[g],t.ARRAY_BUFFER)}}function d(u){const p=[],m=u.index,b=u.attributes.position;let x=0;if(m!==null){const L=m.array;x=m.version;for(let R=0,M=L.length;R<M;R+=3){const F=L[R+0],D=L[R+1],P=L[R+2];p.push(F,D,D,P,P,F)}}else if(b!==void 0){const L=b.array;x=b.version;for(let R=0,M=L.length/3-1;R<M;R+=3){const F=R+0,D=R+1,P=R+2;p.push(F,D,D,P,P,F)}}else return;const g=new(ku(p)?Zu:Yu)(p,1);g.version=x;const f=o.get(u);f&&e.remove(f),o.set(u,g)}function h(u){const p=o.get(u);if(p){const m=u.index;m!==null&&p.version<m.version&&d(u)}else d(u);return o.get(u)}return{get:s,update:l,getWireframeAttribute:h}}function Zv(t,e,n){let i;function a(p){i=p}let o,r;function s(p){o=p.type,r=p.bytesPerElement}function l(p,m){t.drawElements(i,m,o,p*r),n.update(m,i,1)}function d(p,m,b){b!==0&&(t.drawElementsInstanced(i,m,o,p*r,b),n.update(m,i,b))}function h(p,m,b){if(b===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,o,p,0,b);let g=0;for(let f=0;f<b;f++)g+=m[f];n.update(g,i,1)}function u(p,m,b,x){if(b===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let f=0;f<p.length;f++)d(p[f]/r,m[f],x[f]);else{g.multiDrawElementsInstancedWEBGL(i,m,0,o,p,0,x,0,b);let f=0;for(let L=0;L<b;L++)f+=m[L]*x[L];n.update(f,i,1)}}this.setMode=a,this.setIndex=s,this.render=l,this.renderInstances=d,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Kv(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,r,s){switch(n.calls++,r){case t.TRIANGLES:n.triangles+=s*(o/3);break;case t.LINES:n.lines+=s*(o/2);break;case t.LINE_STRIP:n.lines+=s*(o-1);break;case t.LINE_LOOP:n.lines+=s*o;break;case t.POINTS:n.points+=s*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function a(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:a,update:i}}function Jv(t,e,n){const i=new WeakMap,a=new wt;function o(r,s,l){const d=r.morphTargetInfluences,h=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,u=h!==void 0?h.length:0;let p=i.get(s);if(p===void 0||p.count!==u){let w=function(){P.dispose(),i.delete(s),s.removeEventListener("dispose",w)};p!==void 0&&p.texture.dispose();const m=s.morphAttributes.position!==void 0,b=s.morphAttributes.normal!==void 0,x=s.morphAttributes.color!==void 0,g=s.morphAttributes.position||[],f=s.morphAttributes.normal||[],L=s.morphAttributes.color||[];let R=0;m===!0&&(R=1),b===!0&&(R=2),x===!0&&(R=3);let M=s.attributes.position.count*R,F=1;M>e.maxTextureSize&&(F=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const D=new Float32Array(M*F*4*u),P=new ju(D,M,F,u);P.type=ai,P.needsUpdate=!0;const O=R*4;for(let S=0;S<u;S++){const I=g[S],Z=f[S],q=L[S],U=M*F*4*S;for(let H=0;H<I.count;H++){const G=H*O;m===!0&&(a.fromBufferAttribute(I,H),D[U+G+0]=a.x,D[U+G+1]=a.y,D[U+G+2]=a.z,D[U+G+3]=0),b===!0&&(a.fromBufferAttribute(Z,H),D[U+G+4]=a.x,D[U+G+5]=a.y,D[U+G+6]=a.z,D[U+G+7]=0),x===!0&&(a.fromBufferAttribute(q,H),D[U+G+8]=a.x,D[U+G+9]=a.y,D[U+G+10]=a.z,D[U+G+11]=q.itemSize===4?a.w:1)}}p={count:u,texture:P,size:new Ze(M,F)},i.set(s,p),s.addEventListener("dispose",w)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",r.morphTexture,n);else{let m=0;for(let x=0;x<d.length;x++)m+=d[x];const b=s.morphTargetsRelative?1:1-m;l.getUniforms().setValue(t,"morphTargetBaseInfluence",b),l.getUniforms().setValue(t,"morphTargetInfluences",d)}l.getUniforms().setValue(t,"morphTargetsTexture",p.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",p.size)}return{update:o}}function Qv(t,e,n,i){let a=new WeakMap;function o(l){const d=i.render.frame,h=l.geometry,u=e.get(l,h);if(a.get(u)!==d&&(e.update(u),a.set(u,d)),l.isInstancedMesh&&(l.hasEventListener("dispose",s)===!1&&l.addEventListener("dispose",s),a.get(l)!==d&&(n.update(l.instanceMatrix,t.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,t.ARRAY_BUFFER),a.set(l,d))),l.isSkinnedMesh){const p=l.skeleton;a.get(p)!==d&&(p.update(),a.set(p,d))}return u}function r(){a=new WeakMap}function s(l){const d=l.target;d.removeEventListener("dispose",s),n.remove(d.instanceMatrix),d.instanceColor!==null&&n.remove(d.instanceColor)}return{update:o,dispose:r}}class nh extends Jt{constructor(e,n,i,a,o,r,s,l,d,h=ya){if(h!==ya&&h!==Da)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===ya&&(i=Wi),i===void 0&&h===Da&&(i=La),super(null,a,o,r,s,l,h,i,d),this.isDepthTexture=!0,this.image={width:e,height:n},this.magFilter=s!==void 0?s:Kt,this.minFilter=l!==void 0?l:Kt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}const ih=new Jt,_d=new nh(1,1),ah=new ju,oh=new Bp,rh=new Qu,xd=[],Md=[],Sd=new Float32Array(16),yd=new Float32Array(9),Ed=new Float32Array(4);function Oa(t,e,n){const i=t[0];if(i<=0||i>0)return t;const a=e*n;let o=xd[a];if(o===void 0&&(o=new Float32Array(a),xd[a]=o),e!==0){i.toArray(o,0);for(let r=1,s=0;r!==e;++r)s+=n,t[r].toArray(o,s)}return o}function Nt(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Ft(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Hr(t,e){let n=Md[e];n===void 0&&(n=new Int32Array(e),Md[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function e0(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function t0(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Nt(n,e))return;t.uniform2fv(this.addr,e),Ft(n,e)}}function n0(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Nt(n,e))return;t.uniform3fv(this.addr,e),Ft(n,e)}}function i0(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Nt(n,e))return;t.uniform4fv(this.addr,e),Ft(n,e)}}function a0(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Nt(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Ft(n,e)}else{if(Nt(n,i))return;Ed.set(i),t.uniformMatrix2fv(this.addr,!1,Ed),Ft(n,i)}}function o0(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Nt(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Ft(n,e)}else{if(Nt(n,i))return;yd.set(i),t.uniformMatrix3fv(this.addr,!1,yd),Ft(n,i)}}function r0(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Nt(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Ft(n,e)}else{if(Nt(n,i))return;Sd.set(i),t.uniformMatrix4fv(this.addr,!1,Sd),Ft(n,i)}}function s0(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function l0(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Nt(n,e))return;t.uniform2iv(this.addr,e),Ft(n,e)}}function c0(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Nt(n,e))return;t.uniform3iv(this.addr,e),Ft(n,e)}}function d0(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Nt(n,e))return;t.uniform4iv(this.addr,e),Ft(n,e)}}function u0(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function h0(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Nt(n,e))return;t.uniform2uiv(this.addr,e),Ft(n,e)}}function f0(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Nt(n,e))return;t.uniform3uiv(this.addr,e),Ft(n,e)}}function p0(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Nt(n,e))return;t.uniform4uiv(this.addr,e),Ft(n,e)}}function m0(t,e,n){const i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(t.uniform1i(this.addr,a),i[0]=a);let o;this.type===t.SAMPLER_2D_SHADOW?(_d.compareFunction=Vu,o=_d):o=ih,n.setTexture2D(e||o,a)}function g0(t,e,n){const i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(t.uniform1i(this.addr,a),i[0]=a),n.setTexture3D(e||oh,a)}function v0(t,e,n){const i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(t.uniform1i(this.addr,a),i[0]=a),n.setTextureCube(e||rh,a)}function b0(t,e,n){const i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(t.uniform1i(this.addr,a),i[0]=a),n.setTexture2DArray(e||ah,a)}function _0(t){switch(t){case 5126:return e0;case 35664:return t0;case 35665:return n0;case 35666:return i0;case 35674:return a0;case 35675:return o0;case 35676:return r0;case 5124:case 35670:return s0;case 35667:case 35671:return l0;case 35668:case 35672:return c0;case 35669:case 35673:return d0;case 5125:return u0;case 36294:return h0;case 36295:return f0;case 36296:return p0;case 35678:case 36198:case 36298:case 36306:case 35682:return m0;case 35679:case 36299:case 36307:return g0;case 35680:case 36300:case 36308:case 36293:return v0;case 36289:case 36303:case 36311:case 36292:return b0}}function x0(t,e){t.uniform1fv(this.addr,e)}function M0(t,e){const n=Oa(e,this.size,2);t.uniform2fv(this.addr,n)}function S0(t,e){const n=Oa(e,this.size,3);t.uniform3fv(this.addr,n)}function y0(t,e){const n=Oa(e,this.size,4);t.uniform4fv(this.addr,n)}function E0(t,e){const n=Oa(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function T0(t,e){const n=Oa(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function A0(t,e){const n=Oa(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function w0(t,e){t.uniform1iv(this.addr,e)}function C0(t,e){t.uniform2iv(this.addr,e)}function R0(t,e){t.uniform3iv(this.addr,e)}function P0(t,e){t.uniform4iv(this.addr,e)}function L0(t,e){t.uniform1uiv(this.addr,e)}function D0(t,e){t.uniform2uiv(this.addr,e)}function I0(t,e){t.uniform3uiv(this.addr,e)}function U0(t,e){t.uniform4uiv(this.addr,e)}function N0(t,e,n){const i=this.cache,a=e.length,o=Hr(n,a);Nt(i,o)||(t.uniform1iv(this.addr,o),Ft(i,o));for(let r=0;r!==a;++r)n.setTexture2D(e[r]||ih,o[r])}function F0(t,e,n){const i=this.cache,a=e.length,o=Hr(n,a);Nt(i,o)||(t.uniform1iv(this.addr,o),Ft(i,o));for(let r=0;r!==a;++r)n.setTexture3D(e[r]||oh,o[r])}function O0(t,e,n){const i=this.cache,a=e.length,o=Hr(n,a);Nt(i,o)||(t.uniform1iv(this.addr,o),Ft(i,o));for(let r=0;r!==a;++r)n.setTextureCube(e[r]||rh,o[r])}function z0(t,e,n){const i=this.cache,a=e.length,o=Hr(n,a);Nt(i,o)||(t.uniform1iv(this.addr,o),Ft(i,o));for(let r=0;r!==a;++r)n.setTexture2DArray(e[r]||ah,o[r])}function B0(t){switch(t){case 5126:return x0;case 35664:return M0;case 35665:return S0;case 35666:return y0;case 35674:return E0;case 35675:return T0;case 35676:return A0;case 5124:case 35670:return w0;case 35667:case 35671:return C0;case 35668:case 35672:return R0;case 35669:case 35673:return P0;case 5125:return L0;case 36294:return D0;case 36295:return I0;case 36296:return U0;case 35678:case 36198:case 36298:case 36306:case 35682:return N0;case 35679:case 36299:case 36307:return F0;case 35680:case 36300:case 36308:case 36293:return O0;case 36289:case 36303:case 36311:case 36292:return z0}}class $0{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=_0(n.type)}}class H0{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=B0(n.type)}}class V0{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const a=this.seq;for(let o=0,r=a.length;o!==r;++o){const s=a[o];s.setValue(e,n[s.id],i)}}}const ws=/(\w+)(\])?(\[|\.)?/g;function Td(t,e){t.seq.push(e),t.map[e.id]=e}function k0(t,e,n){const i=t.name,a=i.length;for(ws.lastIndex=0;;){const o=ws.exec(i),r=ws.lastIndex;let s=o[1];const l=o[2]==="]",d=o[3];if(l&&(s=s|0),d===void 0||d==="["&&r+2===a){Td(n,d===void 0?new $0(s,t,e):new H0(s,t,e));break}else{let u=n.map[s];u===void 0&&(u=new V0(s),Td(n,u)),n=u}}}class pr{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(n,a),r=e.getUniformLocation(n,o.name);k0(o,r,this)}}setValue(e,n,i,a){const o=this.map[n];o!==void 0&&o.setValue(e,i,a)}setOptional(e,n,i){const a=n[i];a!==void 0&&this.setValue(e,i,a)}static upload(e,n,i,a){for(let o=0,r=n.length;o!==r;++o){const s=n[o],l=i[s.id];l.needsUpdate!==!1&&s.setValue(e,l.value,a)}}static seqWithValue(e,n){const i=[];for(let a=0,o=e.length;a!==o;++a){const r=e[a];r.id in n&&i.push(r)}return i}}function Ad(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const G0=37297;let j0=0;function q0(t,e){const n=t.split(`
`),i=[],a=Math.max(e-6,0),o=Math.min(e+6,n.length);for(let r=a;r<o;r++){const s=r+1;i.push(`${s===e?">":" "} ${s}: ${n[r]}`)}return i.join(`
`)}const wd=new Ye;function W0(t){st._getMatrix(wd,st.workingColorSpace,t);const e=`mat3( ${wd.elements.map(n=>n.toFixed(4))} )`;switch(st.getTransfer(t)){case zr:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function Cd(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),a=t.getShaderInfoLog(e).trim();if(i&&a==="")return"";const o=/ERROR: 0:(\d+)/.exec(a);if(o){const r=parseInt(o[1]);return n.toUpperCase()+`

`+a+`

`+q0(t.getShaderSource(e),r)}else return a}function X0(t,e){const n=W0(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function Y0(t,e){let n;switch(e){case up:n="Linear";break;case hp:n="Reinhard";break;case fp:n="Cineon";break;case pp:n="ACESFilmic";break;case gp:n="AgX";break;case vp:n="Neutral";break;case mp:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Qo=new J;function Z0(){st.getLuminanceCoefficients(Qo);const t=Qo.x.toFixed(4),e=Qo.y.toFixed(4),n=Qo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function K0(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oo).join(`
`)}function J0(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function Q0(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){const o=t.getActiveAttrib(e,a),r=o.name;let s=1;o.type===t.FLOAT_MAT2&&(s=2),o.type===t.FLOAT_MAT3&&(s=3),o.type===t.FLOAT_MAT4&&(s=4),n[r]={type:o.type,location:t.getAttribLocation(e,r),locationSize:s}}return n}function oo(t){return t!==""}function Rd(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Pd(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const eb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ul(t){return t.replace(eb,nb)}const tb=new Map;function nb(t,e){let n=Ke[e];if(n===void 0){const i=tb.get(e);if(i!==void 0)n=Ke[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Ul(n)}const ib=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ld(t){return t.replace(ib,ab)}function ab(t,e,n,i){let a="";for(let o=parseInt(e);o<parseInt(n);o++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return a}function Dd(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function ob(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===Ru?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===Gf?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===ti&&(e="SHADOWMAP_TYPE_VSM"),e}function rb(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case Ra:case Pa:e="ENVMAP_TYPE_CUBE";break;case Or:e="ENVMAP_TYPE_CUBE_UV";break}return e}function sb(t){let e="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case Pa:e="ENVMAP_MODE_REFRACTION";break}return e}function lb(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case nc:e="ENVMAP_BLENDING_MULTIPLY";break;case cp:e="ENVMAP_BLENDING_MIX";break;case dp:e="ENVMAP_BLENDING_ADD";break}return e}function cb(t){const e=t.envMapCubeUVHeight;if(e===null)return null;const n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),7*16)),texelHeight:i,maxMip:n}}function db(t,e,n,i){const a=t.getContext(),o=n.defines;let r=n.vertexShader,s=n.fragmentShader;const l=ob(n),d=rb(n),h=sb(n),u=lb(n),p=cb(n),m=K0(n),b=J0(o),x=a.createProgram();let g,f,L=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,b].filter(oo).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,b].filter(oo).join(`
`),f.length>0&&(f+=`
`)):(g=[Dd(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,b,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oo).join(`
`),f=[Dd(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,b,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+d:"",n.envMap?"#define "+h:"",n.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Ti?"#define TONE_MAPPING":"",n.toneMapping!==Ti?Ke.tonemapping_pars_fragment:"",n.toneMapping!==Ti?Y0("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,X0("linearToOutputTexel",n.outputColorSpace),Z0(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(oo).join(`
`)),r=Ul(r),r=Rd(r,n),r=Pd(r,n),s=Ul(s),s=Rd(s,n),s=Pd(s,n),r=Ld(r),s=Ld(s),n.isRawShaderMaterial!==!0&&(L=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",n.glslVersion===jc?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===jc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const R=L+g+r,M=L+f+s,F=Ad(a,a.VERTEX_SHADER,R),D=Ad(a,a.FRAGMENT_SHADER,M);a.attachShader(x,F),a.attachShader(x,D),n.index0AttributeName!==void 0?a.bindAttribLocation(x,0,n.index0AttributeName):n.morphTargets===!0&&a.bindAttribLocation(x,0,"position"),a.linkProgram(x);function P(I){if(t.debug.checkShaderErrors){const Z=a.getProgramInfoLog(x).trim(),q=a.getShaderInfoLog(F).trim(),U=a.getShaderInfoLog(D).trim();let H=!0,G=!0;if(a.getProgramParameter(x,a.LINK_STATUS)===!1)if(H=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(a,x,F,D);else{const Y=Cd(a,F,"vertex"),K=Cd(a,D,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(x,a.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+Z+`
`+Y+`
`+K)}else Z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Z):(q===""||U==="")&&(G=!1);G&&(I.diagnostics={runnable:H,programLog:Z,vertexShader:{log:q,prefix:g},fragmentShader:{log:U,prefix:f}})}a.deleteShader(F),a.deleteShader(D),O=new pr(a,x),w=Q0(a,x)}let O;this.getUniforms=function(){return O===void 0&&P(this),O};let w;this.getAttributes=function(){return w===void 0&&P(this),w};let S=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=a.getProgramParameter(x,G0)),S},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(x),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=j0++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=F,this.fragmentShader=D,this}let ub=0;class hb{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const n=e.vertexShader,i=e.fragmentShader,a=this._getShaderStage(n),o=this._getShaderStage(i),r=this._getShaderCacheForMaterial(e);return r.has(a)===!1&&(r.add(a),a.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new fb(e),n.set(e,i)),i}}class fb{constructor(e){this.id=ub++,this.code=e,this.usedTimes=0}}function pb(t,e,n,i,a,o,r){const s=new qu,l=new hb,d=new Set,h=[],u=a.logarithmicDepthBuffer,p=a.vertexTextures;let m=a.precision;const b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return d.add(w),w===0?"uv":`uv${w}`}function g(w,S,I,Z,q){const U=Z.fog,H=q.geometry,G=w.isMeshStandardMaterial?Z.environment:null,Y=(w.isMeshStandardMaterial?n:e).get(w.envMap||G),K=Y&&Y.mapping===Or?Y.image.height:null,be=b[w.type];w.precision!==null&&(m=a.getMaxPrecision(w.precision),m!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",m,"instead."));const Me=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Pe=Me!==void 0?Me.length:0;let We=0;H.morphAttributes.position!==void 0&&(We=1),H.morphAttributes.normal!==void 0&&(We=2),H.morphAttributes.color!==void 0&&(We=3);let et,ce,ve,E;if(be){const ft=Bn[be];et=ft.vertexShader,ce=ft.fragmentShader}else et=w.vertexShader,ce=w.fragmentShader,l.update(w),ve=l.getVertexShaderID(w),E=l.getFragmentShaderID(w);const B=t.getRenderTarget(),re=t.state.buffers.depth.getReversed(),$=q.isInstancedMesh===!0,fe=q.isBatchedMesh===!0,me=!!w.map,de=!!w.matcap,Le=!!Y,y=!!w.aoMap,ne=!!w.lightMap,Q=!!w.bumpMap,X=!!w.normalMap,j=!!w.displacementMap,ee=!!w.emissiveMap,te=!!w.metalnessMap,_=!!w.roughnessMap,v=w.anisotropy>0,T=w.clearcoat>0,C=w.dispersion>0,N=w.iridescence>0,W=w.sheen>0,le=w.transmission>0,oe=v&&!!w.anisotropyMap,pe=T&&!!w.clearcoatMap,Se=T&&!!w.clearcoatNormalMap,he=T&&!!w.clearcoatRoughnessMap,ge=N&&!!w.iridescenceMap,Ce=N&&!!w.iridescenceThicknessMap,Ue=W&&!!w.sheenColorMap,Te=W&&!!w.sheenRoughnessMap,tt=!!w.specularMap,je=!!w.specularColorMap,pt=!!w.specularIntensityMap,z=le&&!!w.transmissionMap,ye=le&&!!w.thicknessMap,se=!!w.gradientMap,ue=!!w.alphaMap,we=w.alphaTest>0,Ae=!!w.alphaHash,ke=!!w.extensions;let _t=Ti;w.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(_t=t.toneMapping);const Vt={shaderID:be,shaderType:w.type,shaderName:w.name,vertexShader:et,fragmentShader:ce,defines:w.defines,customVertexShaderID:ve,customFragmentShaderID:E,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:m,batching:fe,batchingColor:fe&&q._colorsTexture!==null,instancing:$,instancingColor:$&&q.instanceColor!==null,instancingMorph:$&&q.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:B===null?t.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:Na,alphaToCoverage:!!w.alphaToCoverage,map:me,matcap:de,envMap:Le,envMapMode:Le&&Y.mapping,envMapCubeUVHeight:K,aoMap:y,lightMap:ne,bumpMap:Q,normalMap:X,displacementMap:p&&j,emissiveMap:ee,normalMapObjectSpace:X&&w.normalMapType===Mp,normalMapTangentSpace:X&&w.normalMapType===Hu,metalnessMap:te,roughnessMap:_,anisotropy:v,anisotropyMap:oe,clearcoat:T,clearcoatMap:pe,clearcoatNormalMap:Se,clearcoatRoughnessMap:he,dispersion:C,iridescence:N,iridescenceMap:ge,iridescenceThicknessMap:Ce,sheen:W,sheenColorMap:Ue,sheenRoughnessMap:Te,specularMap:tt,specularColorMap:je,specularIntensityMap:pt,transmission:le,transmissionMap:z,thicknessMap:ye,gradientMap:se,opaque:w.transparent===!1&&w.blending===Sa&&w.alphaToCoverage===!1,alphaMap:ue,alphaTest:we,alphaHash:Ae,combine:w.combine,mapUv:me&&x(w.map.channel),aoMapUv:y&&x(w.aoMap.channel),lightMapUv:ne&&x(w.lightMap.channel),bumpMapUv:Q&&x(w.bumpMap.channel),normalMapUv:X&&x(w.normalMap.channel),displacementMapUv:j&&x(w.displacementMap.channel),emissiveMapUv:ee&&x(w.emissiveMap.channel),metalnessMapUv:te&&x(w.metalnessMap.channel),roughnessMapUv:_&&x(w.roughnessMap.channel),anisotropyMapUv:oe&&x(w.anisotropyMap.channel),clearcoatMapUv:pe&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:Se&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:he&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:ge&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ue&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:Te&&x(w.sheenRoughnessMap.channel),specularMapUv:tt&&x(w.specularMap.channel),specularColorMapUv:je&&x(w.specularColorMap.channel),specularIntensityMapUv:pt&&x(w.specularIntensityMap.channel),transmissionMapUv:z&&x(w.transmissionMap.channel),thicknessMapUv:ye&&x(w.thicknessMap.channel),alphaMapUv:ue&&x(w.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(X||v),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!H.attributes.uv&&(me||ue),fog:!!U,useFog:w.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:re,skinning:q.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:Pe,morphTextureStride:We,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:w.dithering,shadowMapEnabled:t.shadowMap.enabled&&I.length>0,shadowMapType:t.shadowMap.type,toneMapping:_t,decodeVideoTexture:me&&w.map.isVideoTexture===!0&&st.getTransfer(w.map.colorSpace)===gt,decodeVideoTextureEmissive:ee&&w.emissiveMap.isVideoTexture===!0&&st.getTransfer(w.emissiveMap.colorSpace)===gt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===ii,flipSided:w.side===Zt,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:ke&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&w.extensions.multiDraw===!0||fe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Vt.vertexUv1s=d.has(1),Vt.vertexUv2s=d.has(2),Vt.vertexUv3s=d.has(3),d.clear(),Vt}function f(w){const S=[];if(w.shaderID?S.push(w.shaderID):(S.push(w.customVertexShaderID),S.push(w.customFragmentShaderID)),w.defines!==void 0)for(const I in w.defines)S.push(I),S.push(w.defines[I]);return w.isRawShaderMaterial===!1&&(L(S,w),R(S,w),S.push(t.outputColorSpace)),S.push(w.customProgramCacheKey),S.join()}function L(w,S){w.push(S.precision),w.push(S.outputColorSpace),w.push(S.envMapMode),w.push(S.envMapCubeUVHeight),w.push(S.mapUv),w.push(S.alphaMapUv),w.push(S.lightMapUv),w.push(S.aoMapUv),w.push(S.bumpMapUv),w.push(S.normalMapUv),w.push(S.displacementMapUv),w.push(S.emissiveMapUv),w.push(S.metalnessMapUv),w.push(S.roughnessMapUv),w.push(S.anisotropyMapUv),w.push(S.clearcoatMapUv),w.push(S.clearcoatNormalMapUv),w.push(S.clearcoatRoughnessMapUv),w.push(S.iridescenceMapUv),w.push(S.iridescenceThicknessMapUv),w.push(S.sheenColorMapUv),w.push(S.sheenRoughnessMapUv),w.push(S.specularMapUv),w.push(S.specularColorMapUv),w.push(S.specularIntensityMapUv),w.push(S.transmissionMapUv),w.push(S.thicknessMapUv),w.push(S.combine),w.push(S.fogExp2),w.push(S.sizeAttenuation),w.push(S.morphTargetsCount),w.push(S.morphAttributeCount),w.push(S.numDirLights),w.push(S.numPointLights),w.push(S.numSpotLights),w.push(S.numSpotLightMaps),w.push(S.numHemiLights),w.push(S.numRectAreaLights),w.push(S.numDirLightShadows),w.push(S.numPointLightShadows),w.push(S.numSpotLightShadows),w.push(S.numSpotLightShadowsWithMaps),w.push(S.numLightProbes),w.push(S.shadowMapType),w.push(S.toneMapping),w.push(S.numClippingPlanes),w.push(S.numClipIntersection),w.push(S.depthPacking)}function R(w,S){s.disableAll(),S.supportsVertexTextures&&s.enable(0),S.instancing&&s.enable(1),S.instancingColor&&s.enable(2),S.instancingMorph&&s.enable(3),S.matcap&&s.enable(4),S.envMap&&s.enable(5),S.normalMapObjectSpace&&s.enable(6),S.normalMapTangentSpace&&s.enable(7),S.clearcoat&&s.enable(8),S.iridescence&&s.enable(9),S.alphaTest&&s.enable(10),S.vertexColors&&s.enable(11),S.vertexAlphas&&s.enable(12),S.vertexUv1s&&s.enable(13),S.vertexUv2s&&s.enable(14),S.vertexUv3s&&s.enable(15),S.vertexTangents&&s.enable(16),S.anisotropy&&s.enable(17),S.alphaHash&&s.enable(18),S.batching&&s.enable(19),S.dispersion&&s.enable(20),S.batchingColor&&s.enable(21),w.push(s.mask),s.disableAll(),S.fog&&s.enable(0),S.useFog&&s.enable(1),S.flatShading&&s.enable(2),S.logarithmicDepthBuffer&&s.enable(3),S.reverseDepthBuffer&&s.enable(4),S.skinning&&s.enable(5),S.morphTargets&&s.enable(6),S.morphNormals&&s.enable(7),S.morphColors&&s.enable(8),S.premultipliedAlpha&&s.enable(9),S.shadowMapEnabled&&s.enable(10),S.doubleSided&&s.enable(11),S.flipSided&&s.enable(12),S.useDepthPacking&&s.enable(13),S.dithering&&s.enable(14),S.transmission&&s.enable(15),S.sheen&&s.enable(16),S.opaque&&s.enable(17),S.pointsUvs&&s.enable(18),S.decodeVideoTexture&&s.enable(19),S.decodeVideoTextureEmissive&&s.enable(20),S.alphaToCoverage&&s.enable(21),w.push(s.mask)}function M(w){const S=b[w.type];let I;if(S){const Z=Bn[S];I=Kp.clone(Z.uniforms)}else I=w.uniforms;return I}function F(w,S){let I;for(let Z=0,q=h.length;Z<q;Z++){const U=h[Z];if(U.cacheKey===S){I=U,++I.usedTimes;break}}return I===void 0&&(I=new db(t,S,w,o),h.push(I)),I}function D(w){if(--w.usedTimes===0){const S=h.indexOf(w);h[S]=h[h.length-1],h.pop(),w.destroy()}}function P(w){l.remove(w)}function O(){l.dispose()}return{getParameters:g,getProgramCacheKey:f,getUniforms:M,acquireProgram:F,releaseProgram:D,releaseShaderCache:P,programs:h,dispose:O}}function mb(){let t=new WeakMap;function e(r){return t.has(r)}function n(r){let s=t.get(r);return s===void 0&&(s={},t.set(r,s)),s}function i(r){t.delete(r)}function a(r,s,l){t.get(r)[s]=l}function o(){t=new WeakMap}return{has:e,get:n,remove:i,update:a,dispose:o}}function gb(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function Id(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Ud(){const t=[];let e=0;const n=[],i=[],a=[];function o(){e=0,n.length=0,i.length=0,a.length=0}function r(u,p,m,b,x,g){let f=t[e];return f===void 0?(f={id:u.id,object:u,geometry:p,material:m,groupOrder:b,renderOrder:u.renderOrder,z:x,group:g},t[e]=f):(f.id=u.id,f.object=u,f.geometry=p,f.material=m,f.groupOrder=b,f.renderOrder=u.renderOrder,f.z=x,f.group=g),e++,f}function s(u,p,m,b,x,g){const f=r(u,p,m,b,x,g);m.transmission>0?i.push(f):m.transparent===!0?a.push(f):n.push(f)}function l(u,p,m,b,x,g){const f=r(u,p,m,b,x,g);m.transmission>0?i.unshift(f):m.transparent===!0?a.unshift(f):n.unshift(f)}function d(u,p){n.length>1&&n.sort(u||gb),i.length>1&&i.sort(p||Id),a.length>1&&a.sort(p||Id)}function h(){for(let u=e,p=t.length;u<p;u++){const m=t[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:n,transmissive:i,transparent:a,init:o,push:s,unshift:l,finish:h,sort:d}}function vb(){let t=new WeakMap;function e(i,a){const o=t.get(i);let r;return o===void 0?(r=new Ud,t.set(i,[r])):a>=o.length?(r=new Ud,o.push(r)):r=o[a],r}function n(){t=new WeakMap}return{get:e,dispose:n}}function bb(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new J,color:new ot};break;case"SpotLight":n={position:new J,direction:new J,color:new ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new J,color:new ot,distance:0,decay:0};break;case"HemisphereLight":n={direction:new J,skyColor:new ot,groundColor:new ot};break;case"RectAreaLight":n={color:new ot,position:new J,halfWidth:new J,halfHeight:new J};break}return t[e.id]=n,n}}}function _b(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let xb=0;function Mb(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function Sb(t){const e=new bb,n=_b(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)i.probe.push(new J);const a=new J,o=new At,r=new At;function s(d){let h=0,u=0,p=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let m=0,b=0,x=0,g=0,f=0,L=0,R=0,M=0,F=0,D=0,P=0;d.sort(Mb);for(let w=0,S=d.length;w<S;w++){const I=d[w],Z=I.color,q=I.intensity,U=I.distance,H=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=Z.r*q,u+=Z.g*q,p+=Z.b*q;else if(I.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(I.sh.coefficients[G],q);P++}else if(I.isDirectionalLight){const G=e.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const Y=I.shadow,K=n.get(I);K.shadowIntensity=Y.intensity,K.shadowBias=Y.bias,K.shadowNormalBias=Y.normalBias,K.shadowRadius=Y.radius,K.shadowMapSize=Y.mapSize,i.directionalShadow[m]=K,i.directionalShadowMap[m]=H,i.directionalShadowMatrix[m]=I.shadow.matrix,L++}i.directional[m]=G,m++}else if(I.isSpotLight){const G=e.get(I);G.position.setFromMatrixPosition(I.matrixWorld),G.color.copy(Z).multiplyScalar(q),G.distance=U,G.coneCos=Math.cos(I.angle),G.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),G.decay=I.decay,i.spot[x]=G;const Y=I.shadow;if(I.map&&(i.spotLightMap[F]=I.map,F++,Y.updateMatrices(I),I.castShadow&&D++),i.spotLightMatrix[x]=Y.matrix,I.castShadow){const K=n.get(I);K.shadowIntensity=Y.intensity,K.shadowBias=Y.bias,K.shadowNormalBias=Y.normalBias,K.shadowRadius=Y.radius,K.shadowMapSize=Y.mapSize,i.spotShadow[x]=K,i.spotShadowMap[x]=H,M++}x++}else if(I.isRectAreaLight){const G=e.get(I);G.color.copy(Z).multiplyScalar(q),G.halfWidth.set(I.width*.5,0,0),G.halfHeight.set(0,I.height*.5,0),i.rectArea[g]=G,g++}else if(I.isPointLight){const G=e.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),G.distance=I.distance,G.decay=I.decay,I.castShadow){const Y=I.shadow,K=n.get(I);K.shadowIntensity=Y.intensity,K.shadowBias=Y.bias,K.shadowNormalBias=Y.normalBias,K.shadowRadius=Y.radius,K.shadowMapSize=Y.mapSize,K.shadowCameraNear=Y.camera.near,K.shadowCameraFar=Y.camera.far,i.pointShadow[b]=K,i.pointShadowMap[b]=H,i.pointShadowMatrix[b]=I.shadow.matrix,R++}i.point[b]=G,b++}else if(I.isHemisphereLight){const G=e.get(I);G.skyColor.copy(I.color).multiplyScalar(q),G.groundColor.copy(I.groundColor).multiplyScalar(q),i.hemi[f]=G,f++}}g>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ee.LTC_FLOAT_1,i.rectAreaLTC2=Ee.LTC_FLOAT_2):(i.rectAreaLTC1=Ee.LTC_HALF_1,i.rectAreaLTC2=Ee.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=p;const O=i.hash;(O.directionalLength!==m||O.pointLength!==b||O.spotLength!==x||O.rectAreaLength!==g||O.hemiLength!==f||O.numDirectionalShadows!==L||O.numPointShadows!==R||O.numSpotShadows!==M||O.numSpotMaps!==F||O.numLightProbes!==P)&&(i.directional.length=m,i.spot.length=x,i.rectArea.length=g,i.point.length=b,i.hemi.length=f,i.directionalShadow.length=L,i.directionalShadowMap.length=L,i.pointShadow.length=R,i.pointShadowMap.length=R,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=L,i.pointShadowMatrix.length=R,i.spotLightMatrix.length=M+F-D,i.spotLightMap.length=F,i.numSpotLightShadowsWithMaps=D,i.numLightProbes=P,O.directionalLength=m,O.pointLength=b,O.spotLength=x,O.rectAreaLength=g,O.hemiLength=f,O.numDirectionalShadows=L,O.numPointShadows=R,O.numSpotShadows=M,O.numSpotMaps=F,O.numLightProbes=P,i.version=xb++)}function l(d,h){let u=0,p=0,m=0,b=0,x=0;const g=h.matrixWorldInverse;for(let f=0,L=d.length;f<L;f++){const R=d[f];if(R.isDirectionalLight){const M=i.directional[u];M.direction.setFromMatrixPosition(R.matrixWorld),a.setFromMatrixPosition(R.target.matrixWorld),M.direction.sub(a),M.direction.transformDirection(g),u++}else if(R.isSpotLight){const M=i.spot[m];M.position.setFromMatrixPosition(R.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(R.matrixWorld),a.setFromMatrixPosition(R.target.matrixWorld),M.direction.sub(a),M.direction.transformDirection(g),m++}else if(R.isRectAreaLight){const M=i.rectArea[b];M.position.setFromMatrixPosition(R.matrixWorld),M.position.applyMatrix4(g),r.identity(),o.copy(R.matrixWorld),o.premultiply(g),r.extractRotation(o),M.halfWidth.set(R.width*.5,0,0),M.halfHeight.set(0,R.height*.5,0),M.halfWidth.applyMatrix4(r),M.halfHeight.applyMatrix4(r),b++}else if(R.isPointLight){const M=i.point[p];M.position.setFromMatrixPosition(R.matrixWorld),M.position.applyMatrix4(g),p++}else if(R.isHemisphereLight){const M=i.hemi[x];M.direction.setFromMatrixPosition(R.matrixWorld),M.direction.transformDirection(g),x++}}}return{setup:s,setupView:l,state:i}}function Nd(t){const e=new Sb(t),n=[],i=[];function a(h){d.camera=h,n.length=0,i.length=0}function o(h){n.push(h)}function r(h){i.push(h)}function s(){e.setup(n)}function l(h){e.setupView(n,h)}const d={lightsArray:n,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:a,state:d,setupLights:s,setupLightsView:l,pushLight:o,pushShadow:r}}function yb(t){let e=new WeakMap;function n(a,o=0){const r=e.get(a);let s;return r===void 0?(s=new Nd(t),e.set(a,[s])):o>=r.length?(s=new Nd(t),r.push(s)):s=r[o],s}function i(){e=new WeakMap}return{get:n,dispose:i}}class Eb extends Fa{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=_p,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Tb extends Fa{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Ab=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wb=`uniform sampler2D shadow_pass;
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
}`;function Cb(t,e,n){let i=new dc;const a=new Ze,o=new Ze,r=new wt,s=new Eb({depthPacking:xp}),l=new Tb,d={},h=n.maxTextureSize,u={[Ci]:Zt,[Zt]:Ci,[ii]:ii},p=new ci({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ze},radius:{value:4}},vertexShader:Ab,fragmentShader:wb}),m=p.clone();m.defines.HORIZONTAL_PASS=1;const b=new qn;b.setAttribute("position",new Sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Mn(b,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ru;let f=this.type;this.render=function(D,P,O){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||D.length===0)return;const w=t.getRenderTarget(),S=t.getActiveCubeFace(),I=t.getActiveMipmapLevel(),Z=t.state;Z.setBlending(Ei),Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);const q=f!==ti&&this.type===ti,U=f===ti&&this.type!==ti;for(let H=0,G=D.length;H<G;H++){const Y=D[H],K=Y.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;a.copy(K.mapSize);const be=K.getFrameExtents();if(a.multiply(be),o.copy(K.mapSize),(a.x>h||a.y>h)&&(a.x>h&&(o.x=Math.floor(h/be.x),a.x=o.x*be.x,K.mapSize.x=o.x),a.y>h&&(o.y=Math.floor(h/be.y),a.y=o.y*be.y,K.mapSize.y=o.y)),K.map===null||q===!0||U===!0){const Pe=this.type!==ti?{minFilter:Kt,magFilter:Kt}:{};K.map!==null&&K.map.dispose(),K.map=new Xi(a.x,a.y,Pe),K.map.texture.name=Y.name+".shadowMap",K.camera.updateProjectionMatrix()}t.setRenderTarget(K.map),t.clear();const Me=K.getViewportCount();for(let Pe=0;Pe<Me;Pe++){const We=K.getViewport(Pe);r.set(o.x*We.x,o.y*We.y,o.x*We.z,o.y*We.w),Z.viewport(r),K.updateMatrices(Y,Pe),i=K.getFrustum(),M(P,O,K.camera,Y,this.type)}K.isPointLightShadow!==!0&&this.type===ti&&L(K,O),K.needsUpdate=!1}f=this.type,g.needsUpdate=!1,t.setRenderTarget(w,S,I)};function L(D,P){const O=e.update(x);p.defines.VSM_SAMPLES!==D.blurSamples&&(p.defines.VSM_SAMPLES=D.blurSamples,m.defines.VSM_SAMPLES=D.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),D.mapPass===null&&(D.mapPass=new Xi(a.x,a.y)),p.uniforms.shadow_pass.value=D.map.texture,p.uniforms.resolution.value=D.mapSize,p.uniforms.radius.value=D.radius,t.setRenderTarget(D.mapPass),t.clear(),t.renderBufferDirect(P,null,O,p,x,null),m.uniforms.shadow_pass.value=D.mapPass.texture,m.uniforms.resolution.value=D.mapSize,m.uniforms.radius.value=D.radius,t.setRenderTarget(D.map),t.clear(),t.renderBufferDirect(P,null,O,m,x,null)}function R(D,P,O,w){let S=null;const I=O.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(I!==void 0)S=I;else if(S=O.isPointLight===!0?l:s,t.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){const Z=S.uuid,q=P.uuid;let U=d[Z];U===void 0&&(U={},d[Z]=U);let H=U[q];H===void 0&&(H=S.clone(),U[q]=H,P.addEventListener("dispose",F)),S=H}if(S.visible=P.visible,S.wireframe=P.wireframe,w===ti?S.side=P.shadowSide!==null?P.shadowSide:P.side:S.side=P.shadowSide!==null?P.shadowSide:u[P.side],S.alphaMap=P.alphaMap,S.alphaTest=P.alphaTest,S.map=P.map,S.clipShadows=P.clipShadows,S.clippingPlanes=P.clippingPlanes,S.clipIntersection=P.clipIntersection,S.displacementMap=P.displacementMap,S.displacementScale=P.displacementScale,S.displacementBias=P.displacementBias,S.wireframeLinewidth=P.wireframeLinewidth,S.linewidth=P.linewidth,O.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const Z=t.properties.get(S);Z.light=O}return S}function M(D,P,O,w,S){if(D.visible===!1)return;if(D.layers.test(P.layers)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&S===ti)&&(!D.frustumCulled||i.intersectsObject(D))){D.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,D.matrixWorld);const q=e.update(D),U=D.material;if(Array.isArray(U)){const H=q.groups;for(let G=0,Y=H.length;G<Y;G++){const K=H[G],be=U[K.materialIndex];if(be&&be.visible){const Me=R(D,be,w,S);D.onBeforeShadow(t,D,P,O,q,Me,K),t.renderBufferDirect(O,null,q,Me,D,K),D.onAfterShadow(t,D,P,O,q,Me,K)}}}else if(U.visible){const H=R(D,U,w,S);D.onBeforeShadow(t,D,P,O,q,H,null),t.renderBufferDirect(O,null,q,H,D,null),D.onAfterShadow(t,D,P,O,q,H,null)}}const Z=D.children;for(let q=0,U=Z.length;q<U;q++)M(Z[q],P,O,w,S)}function F(D){D.target.removeEventListener("dispose",F);for(const O in d){const w=d[O],S=D.target.uuid;S in w&&(w[S].dispose(),delete w[S])}}}const Rb={[Zs]:Ks,[Js]:tl,[Qs]:nl,[Ca]:el,[Ks]:Zs,[tl]:Js,[nl]:Qs,[el]:Ca};function Pb(t,e){function n(){let z=!1;const ye=new wt;let se=null;const ue=new wt(0,0,0,0);return{setMask:function(we){se!==we&&!z&&(t.colorMask(we,we,we,we),se=we)},setLocked:function(we){z=we},setClear:function(we,Ae,ke,_t,Vt){Vt===!0&&(we*=_t,Ae*=_t,ke*=_t),ye.set(we,Ae,ke,_t),ue.equals(ye)===!1&&(t.clearColor(we,Ae,ke,_t),ue.copy(ye))},reset:function(){z=!1,se=null,ue.set(-1,0,0,0)}}}function i(){let z=!1,ye=!1,se=null,ue=null,we=null;return{setReversed:function(Ae){if(ye!==Ae){const ke=e.get("EXT_clip_control");ye?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT);const _t=we;we=null,this.setClear(_t)}ye=Ae},getReversed:function(){return ye},setTest:function(Ae){Ae?B(t.DEPTH_TEST):re(t.DEPTH_TEST)},setMask:function(Ae){se!==Ae&&!z&&(t.depthMask(Ae),se=Ae)},setFunc:function(Ae){if(ye&&(Ae=Rb[Ae]),ue!==Ae){switch(Ae){case Zs:t.depthFunc(t.NEVER);break;case Ks:t.depthFunc(t.ALWAYS);break;case Js:t.depthFunc(t.LESS);break;case Ca:t.depthFunc(t.LEQUAL);break;case Qs:t.depthFunc(t.EQUAL);break;case el:t.depthFunc(t.GEQUAL);break;case tl:t.depthFunc(t.GREATER);break;case nl:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}ue=Ae}},setLocked:function(Ae){z=Ae},setClear:function(Ae){we!==Ae&&(ye&&(Ae=1-Ae),t.clearDepth(Ae),we=Ae)},reset:function(){z=!1,se=null,ue=null,we=null,ye=!1}}}function a(){let z=!1,ye=null,se=null,ue=null,we=null,Ae=null,ke=null,_t=null,Vt=null;return{setTest:function(ft){z||(ft?B(t.STENCIL_TEST):re(t.STENCIL_TEST))},setMask:function(ft){ye!==ft&&!z&&(t.stencilMask(ft),ye=ft)},setFunc:function(ft,En,Wn){(se!==ft||ue!==En||we!==Wn)&&(t.stencilFunc(ft,En,Wn),se=ft,ue=En,we=Wn)},setOp:function(ft,En,Wn){(Ae!==ft||ke!==En||_t!==Wn)&&(t.stencilOp(ft,En,Wn),Ae=ft,ke=En,_t=Wn)},setLocked:function(ft){z=ft},setClear:function(ft){Vt!==ft&&(t.clearStencil(ft),Vt=ft)},reset:function(){z=!1,ye=null,se=null,ue=null,we=null,Ae=null,ke=null,_t=null,Vt=null}}}const o=new n,r=new i,s=new a,l=new WeakMap,d=new WeakMap;let h={},u={},p=new WeakMap,m=[],b=null,x=!1,g=null,f=null,L=null,R=null,M=null,F=null,D=null,P=new ot(0,0,0),O=0,w=!1,S=null,I=null,Z=null,q=null,U=null;const H=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,Y=0;const K=t.getParameter(t.VERSION);K.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(K)[1]),G=Y>=1):K.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),G=Y>=2);let be=null,Me={};const Pe=t.getParameter(t.SCISSOR_BOX),We=t.getParameter(t.VIEWPORT),et=new wt().fromArray(Pe),ce=new wt().fromArray(We);function ve(z,ye,se,ue){const we=new Uint8Array(4),Ae=t.createTexture();t.bindTexture(z,Ae),t.texParameteri(z,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(z,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let ke=0;ke<se;ke++)z===t.TEXTURE_3D||z===t.TEXTURE_2D_ARRAY?t.texImage3D(ye,0,t.RGBA,1,1,ue,0,t.RGBA,t.UNSIGNED_BYTE,we):t.texImage2D(ye+ke,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,we);return Ae}const E={};E[t.TEXTURE_2D]=ve(t.TEXTURE_2D,t.TEXTURE_2D,1),E[t.TEXTURE_CUBE_MAP]=ve(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),E[t.TEXTURE_2D_ARRAY]=ve(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),E[t.TEXTURE_3D]=ve(t.TEXTURE_3D,t.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),s.setClear(0),B(t.DEPTH_TEST),r.setFunc(Ca),Q(!1),X($c),B(t.CULL_FACE),y(Ei);function B(z){h[z]!==!0&&(t.enable(z),h[z]=!0)}function re(z){h[z]!==!1&&(t.disable(z),h[z]=!1)}function $(z,ye){return u[z]!==ye?(t.bindFramebuffer(z,ye),u[z]=ye,z===t.DRAW_FRAMEBUFFER&&(u[t.FRAMEBUFFER]=ye),z===t.FRAMEBUFFER&&(u[t.DRAW_FRAMEBUFFER]=ye),!0):!1}function fe(z,ye){let se=m,ue=!1;if(z){se=p.get(ye),se===void 0&&(se=[],p.set(ye,se));const we=z.textures;if(se.length!==we.length||se[0]!==t.COLOR_ATTACHMENT0){for(let Ae=0,ke=we.length;Ae<ke;Ae++)se[Ae]=t.COLOR_ATTACHMENT0+Ae;se.length=we.length,ue=!0}}else se[0]!==t.BACK&&(se[0]=t.BACK,ue=!0);ue&&t.drawBuffers(se)}function me(z){return b!==z?(t.useProgram(z),b=z,!0):!1}const de={[zi]:t.FUNC_ADD,[qf]:t.FUNC_SUBTRACT,[Wf]:t.FUNC_REVERSE_SUBTRACT};de[Xf]=t.MIN,de[Yf]=t.MAX;const Le={[Zf]:t.ZERO,[Kf]:t.ONE,[Jf]:t.SRC_COLOR,[Xs]:t.SRC_ALPHA,[ap]:t.SRC_ALPHA_SATURATE,[np]:t.DST_COLOR,[ep]:t.DST_ALPHA,[Qf]:t.ONE_MINUS_SRC_COLOR,[Ys]:t.ONE_MINUS_SRC_ALPHA,[ip]:t.ONE_MINUS_DST_COLOR,[tp]:t.ONE_MINUS_DST_ALPHA,[op]:t.CONSTANT_COLOR,[rp]:t.ONE_MINUS_CONSTANT_COLOR,[sp]:t.CONSTANT_ALPHA,[lp]:t.ONE_MINUS_CONSTANT_ALPHA};function y(z,ye,se,ue,we,Ae,ke,_t,Vt,ft){if(z===Ei){x===!0&&(re(t.BLEND),x=!1);return}if(x===!1&&(B(t.BLEND),x=!0),z!==jf){if(z!==g||ft!==w){if((f!==zi||M!==zi)&&(t.blendEquation(t.FUNC_ADD),f=zi,M=zi),ft)switch(z){case Sa:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Ws:t.blendFunc(t.ONE,t.ONE);break;case Hc:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Vc:t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Sa:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Ws:t.blendFunc(t.SRC_ALPHA,t.ONE);break;case Hc:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Vc:t.blendFunc(t.ZERO,t.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}L=null,R=null,F=null,D=null,P.set(0,0,0),O=0,g=z,w=ft}return}we=we||ye,Ae=Ae||se,ke=ke||ue,(ye!==f||we!==M)&&(t.blendEquationSeparate(de[ye],de[we]),f=ye,M=we),(se!==L||ue!==R||Ae!==F||ke!==D)&&(t.blendFuncSeparate(Le[se],Le[ue],Le[Ae],Le[ke]),L=se,R=ue,F=Ae,D=ke),(_t.equals(P)===!1||Vt!==O)&&(t.blendColor(_t.r,_t.g,_t.b,Vt),P.copy(_t),O=Vt),g=z,w=!1}function ne(z,ye){z.side===ii?re(t.CULL_FACE):B(t.CULL_FACE);let se=z.side===Zt;ye&&(se=!se),Q(se),z.blending===Sa&&z.transparent===!1?y(Ei):y(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),r.setFunc(z.depthFunc),r.setTest(z.depthTest),r.setMask(z.depthWrite),o.setMask(z.colorWrite);const ue=z.stencilWrite;s.setTest(ue),ue&&(s.setMask(z.stencilWriteMask),s.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),s.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),ee(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?B(t.SAMPLE_ALPHA_TO_COVERAGE):re(t.SAMPLE_ALPHA_TO_COVERAGE)}function Q(z){S!==z&&(z?t.frontFace(t.CW):t.frontFace(t.CCW),S=z)}function X(z){z!==Vf?(B(t.CULL_FACE),z!==I&&(z===$c?t.cullFace(t.BACK):z===kf?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):re(t.CULL_FACE),I=z}function j(z){z!==Z&&(G&&t.lineWidth(z),Z=z)}function ee(z,ye,se){z?(B(t.POLYGON_OFFSET_FILL),(q!==ye||U!==se)&&(t.polygonOffset(ye,se),q=ye,U=se)):re(t.POLYGON_OFFSET_FILL)}function te(z){z?B(t.SCISSOR_TEST):re(t.SCISSOR_TEST)}function _(z){z===void 0&&(z=t.TEXTURE0+H-1),be!==z&&(t.activeTexture(z),be=z)}function v(z,ye,se){se===void 0&&(be===null?se=t.TEXTURE0+H-1:se=be);let ue=Me[se];ue===void 0&&(ue={type:void 0,texture:void 0},Me[se]=ue),(ue.type!==z||ue.texture!==ye)&&(be!==se&&(t.activeTexture(se),be=se),t.bindTexture(z,ye||E[z]),ue.type=z,ue.texture=ye)}function T(){const z=Me[be];z!==void 0&&z.type!==void 0&&(t.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function C(){try{t.compressedTexImage2D.apply(t,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function N(){try{t.compressedTexImage3D.apply(t,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function W(){try{t.texSubImage2D.apply(t,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function le(){try{t.texSubImage3D.apply(t,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function oe(){try{t.compressedTexSubImage2D.apply(t,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function pe(){try{t.compressedTexSubImage3D.apply(t,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Se(){try{t.texStorage2D.apply(t,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function he(){try{t.texStorage3D.apply(t,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ge(){try{t.texImage2D.apply(t,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ce(){try{t.texImage3D.apply(t,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ue(z){et.equals(z)===!1&&(t.scissor(z.x,z.y,z.z,z.w),et.copy(z))}function Te(z){ce.equals(z)===!1&&(t.viewport(z.x,z.y,z.z,z.w),ce.copy(z))}function tt(z,ye){let se=d.get(ye);se===void 0&&(se=new WeakMap,d.set(ye,se));let ue=se.get(z);ue===void 0&&(ue=t.getUniformBlockIndex(ye,z.name),se.set(z,ue))}function je(z,ye){const ue=d.get(ye).get(z);l.get(ye)!==ue&&(t.uniformBlockBinding(ye,ue,z.__bindingPointIndex),l.set(ye,ue))}function pt(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),r.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),h={},be=null,Me={},u={},p=new WeakMap,m=[],b=null,x=!1,g=null,f=null,L=null,R=null,M=null,F=null,D=null,P=new ot(0,0,0),O=0,w=!1,S=null,I=null,Z=null,q=null,U=null,et.set(0,0,t.canvas.width,t.canvas.height),ce.set(0,0,t.canvas.width,t.canvas.height),o.reset(),r.reset(),s.reset()}return{buffers:{color:o,depth:r,stencil:s},enable:B,disable:re,bindFramebuffer:$,drawBuffers:fe,useProgram:me,setBlending:y,setMaterial:ne,setFlipSided:Q,setCullFace:X,setLineWidth:j,setPolygonOffset:ee,setScissorTest:te,activeTexture:_,bindTexture:v,unbindTexture:T,compressedTexImage2D:C,compressedTexImage3D:N,texImage2D:ge,texImage3D:Ce,updateUBOMapping:tt,uniformBlockBinding:je,texStorage2D:Se,texStorage3D:he,texSubImage2D:W,texSubImage3D:le,compressedTexSubImage2D:oe,compressedTexSubImage3D:pe,scissor:Ue,viewport:Te,reset:pt}}function Fd(t,e,n,i){const a=Lb(i);switch(n){case Uu:return t*e;case Fu:return t*e;case Ou:return t*e*2;case zu:return t*e/a.components*a.byteLength;case rc:return t*e/a.components*a.byteLength;case Bu:return t*e*2/a.components*a.byteLength;case sc:return t*e*2/a.components*a.byteLength;case Nu:return t*e*3/a.components*a.byteLength;case xn:return t*e*4/a.components*a.byteLength;case lc:return t*e*4/a.components*a.byteLength;case lr:case cr:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case dr:case ur:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case ll:case dl:return Math.max(t,16)*Math.max(e,8)/4;case sl:case cl:return Math.max(t,8)*Math.max(e,8)/2;case ul:case hl:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case fl:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case pl:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case ml:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case gl:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case vl:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case bl:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case _l:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case xl:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case Ml:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Sl:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case yl:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case El:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Tl:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Al:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case wl:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case hr:case Cl:case Rl:return Math.ceil(t/4)*Math.ceil(e/4)*16;case $u:case Pl:return Math.ceil(t/4)*Math.ceil(e/4)*8;case Ll:case Dl:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function Lb(t){switch(t){case li:case Lu:return{byteLength:1,components:1};case vo:case Du:case xo:return{byteLength:2,components:1};case ac:case oc:return{byteLength:2,components:4};case Wi:case ic:case ai:return{byteLength:4,components:1};case Iu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${t}.`)}function Db(t,e,n,i,a,o,r){const s=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new Ze,h=new WeakMap;let u;const p=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(_,v){return m?new OffscreenCanvas(_,v):Ar("canvas")}function x(_,v,T){let C=1;const N=te(_);if((N.width>T||N.height>T)&&(C=T/Math.max(N.width,N.height)),C<1)if(typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&_ instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&_ instanceof ImageBitmap||typeof VideoFrame<"u"&&_ instanceof VideoFrame){const W=Math.floor(C*N.width),le=Math.floor(C*N.height);u===void 0&&(u=b(W,le));const oe=v?b(W,le):u;return oe.width=W,oe.height=le,oe.getContext("2d").drawImage(_,0,0,W,le),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+N.width+"x"+N.height+") to ("+W+"x"+le+")."),oe}else return"data"in _&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+N.width+"x"+N.height+")."),_;return _}function g(_){return _.generateMipmaps}function f(_){t.generateMipmap(_)}function L(_){return _.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:_.isWebGL3DRenderTarget?t.TEXTURE_3D:_.isWebGLArrayRenderTarget||_.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function R(_,v,T,C,N=!1){if(_!==null){if(t[_]!==void 0)return t[_];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+_+"'")}let W=v;if(v===t.RED&&(T===t.FLOAT&&(W=t.R32F),T===t.HALF_FLOAT&&(W=t.R16F),T===t.UNSIGNED_BYTE&&(W=t.R8)),v===t.RED_INTEGER&&(T===t.UNSIGNED_BYTE&&(W=t.R8UI),T===t.UNSIGNED_SHORT&&(W=t.R16UI),T===t.UNSIGNED_INT&&(W=t.R32UI),T===t.BYTE&&(W=t.R8I),T===t.SHORT&&(W=t.R16I),T===t.INT&&(W=t.R32I)),v===t.RG&&(T===t.FLOAT&&(W=t.RG32F),T===t.HALF_FLOAT&&(W=t.RG16F),T===t.UNSIGNED_BYTE&&(W=t.RG8)),v===t.RG_INTEGER&&(T===t.UNSIGNED_BYTE&&(W=t.RG8UI),T===t.UNSIGNED_SHORT&&(W=t.RG16UI),T===t.UNSIGNED_INT&&(W=t.RG32UI),T===t.BYTE&&(W=t.RG8I),T===t.SHORT&&(W=t.RG16I),T===t.INT&&(W=t.RG32I)),v===t.RGB_INTEGER&&(T===t.UNSIGNED_BYTE&&(W=t.RGB8UI),T===t.UNSIGNED_SHORT&&(W=t.RGB16UI),T===t.UNSIGNED_INT&&(W=t.RGB32UI),T===t.BYTE&&(W=t.RGB8I),T===t.SHORT&&(W=t.RGB16I),T===t.INT&&(W=t.RGB32I)),v===t.RGBA_INTEGER&&(T===t.UNSIGNED_BYTE&&(W=t.RGBA8UI),T===t.UNSIGNED_SHORT&&(W=t.RGBA16UI),T===t.UNSIGNED_INT&&(W=t.RGBA32UI),T===t.BYTE&&(W=t.RGBA8I),T===t.SHORT&&(W=t.RGBA16I),T===t.INT&&(W=t.RGBA32I)),v===t.RGB&&T===t.UNSIGNED_INT_5_9_9_9_REV&&(W=t.RGB9_E5),v===t.RGBA){const le=N?zr:st.getTransfer(C);T===t.FLOAT&&(W=t.RGBA32F),T===t.HALF_FLOAT&&(W=t.RGBA16F),T===t.UNSIGNED_BYTE&&(W=le===gt?t.SRGB8_ALPHA8:t.RGBA8),T===t.UNSIGNED_SHORT_4_4_4_4&&(W=t.RGBA4),T===t.UNSIGNED_SHORT_5_5_5_1&&(W=t.RGB5_A1)}return(W===t.R16F||W===t.R32F||W===t.RG16F||W===t.RG32F||W===t.RGBA16F||W===t.RGBA32F)&&e.get("EXT_color_buffer_float"),W}function M(_,v){let T;return _?v===null||v===Wi||v===La?T=t.DEPTH24_STENCIL8:v===ai?T=t.DEPTH32F_STENCIL8:v===vo&&(T=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Wi||v===La?T=t.DEPTH_COMPONENT24:v===ai?T=t.DEPTH_COMPONENT32F:v===vo&&(T=t.DEPTH_COMPONENT16),T}function F(_,v){return g(_)===!0||_.isFramebufferTexture&&_.minFilter!==Kt&&_.minFilter!==Vn?Math.log2(Math.max(v.width,v.height))+1:_.mipmaps!==void 0&&_.mipmaps.length>0?_.mipmaps.length:_.isCompressedTexture&&Array.isArray(_.image)?v.mipmaps.length:1}function D(_){const v=_.target;v.removeEventListener("dispose",D),O(v),v.isVideoTexture&&h.delete(v)}function P(_){const v=_.target;v.removeEventListener("dispose",P),S(v)}function O(_){const v=i.get(_);if(v.__webglInit===void 0)return;const T=_.source,C=p.get(T);if(C){const N=C[v.__cacheKey];N.usedTimes--,N.usedTimes===0&&w(_),Object.keys(C).length===0&&p.delete(T)}i.remove(_)}function w(_){const v=i.get(_);t.deleteTexture(v.__webglTexture);const T=_.source,C=p.get(T);delete C[v.__cacheKey],r.memory.textures--}function S(_){const v=i.get(_);if(_.depthTexture&&(_.depthTexture.dispose(),i.remove(_.depthTexture)),_.isWebGLCubeRenderTarget)for(let C=0;C<6;C++){if(Array.isArray(v.__webglFramebuffer[C]))for(let N=0;N<v.__webglFramebuffer[C].length;N++)t.deleteFramebuffer(v.__webglFramebuffer[C][N]);else t.deleteFramebuffer(v.__webglFramebuffer[C]);v.__webglDepthbuffer&&t.deleteRenderbuffer(v.__webglDepthbuffer[C])}else{if(Array.isArray(v.__webglFramebuffer))for(let C=0;C<v.__webglFramebuffer.length;C++)t.deleteFramebuffer(v.__webglFramebuffer[C]);else t.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&t.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&t.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let C=0;C<v.__webglColorRenderbuffer.length;C++)v.__webglColorRenderbuffer[C]&&t.deleteRenderbuffer(v.__webglColorRenderbuffer[C]);v.__webglDepthRenderbuffer&&t.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const T=_.textures;for(let C=0,N=T.length;C<N;C++){const W=i.get(T[C]);W.__webglTexture&&(t.deleteTexture(W.__webglTexture),r.memory.textures--),i.remove(T[C])}i.remove(_)}let I=0;function Z(){I=0}function q(){const _=I;return _>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+_+" texture units while this GPU supports only "+a.maxTextures),I+=1,_}function U(_){const v=[];return v.push(_.wrapS),v.push(_.wrapT),v.push(_.wrapR||0),v.push(_.magFilter),v.push(_.minFilter),v.push(_.anisotropy),v.push(_.internalFormat),v.push(_.format),v.push(_.type),v.push(_.generateMipmaps),v.push(_.premultiplyAlpha),v.push(_.flipY),v.push(_.unpackAlignment),v.push(_.colorSpace),v.join()}function H(_,v){const T=i.get(_);if(_.isVideoTexture&&j(_),_.isRenderTargetTexture===!1&&_.version>0&&T.__version!==_.version){const C=_.image;if(C===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(C.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ce(T,_,v);return}}n.bindTexture(t.TEXTURE_2D,T.__webglTexture,t.TEXTURE0+v)}function G(_,v){const T=i.get(_);if(_.version>0&&T.__version!==_.version){ce(T,_,v);return}n.bindTexture(t.TEXTURE_2D_ARRAY,T.__webglTexture,t.TEXTURE0+v)}function Y(_,v){const T=i.get(_);if(_.version>0&&T.__version!==_.version){ce(T,_,v);return}n.bindTexture(t.TEXTURE_3D,T.__webglTexture,t.TEXTURE0+v)}function K(_,v){const T=i.get(_);if(_.version>0&&T.__version!==_.version){ve(T,_,v);return}n.bindTexture(t.TEXTURE_CUBE_MAP,T.__webglTexture,t.TEXTURE0+v)}const be={[ol]:t.REPEAT,[$i]:t.CLAMP_TO_EDGE,[rl]:t.MIRRORED_REPEAT},Me={[Kt]:t.NEAREST,[bp]:t.NEAREST_MIPMAP_NEAREST,[Io]:t.NEAREST_MIPMAP_LINEAR,[Vn]:t.LINEAR,[es]:t.LINEAR_MIPMAP_NEAREST,[Hi]:t.LINEAR_MIPMAP_LINEAR},Pe={[Sp]:t.NEVER,[Cp]:t.ALWAYS,[yp]:t.LESS,[Vu]:t.LEQUAL,[Ep]:t.EQUAL,[wp]:t.GEQUAL,[Tp]:t.GREATER,[Ap]:t.NOTEQUAL};function We(_,v){if(v.type===ai&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===Vn||v.magFilter===es||v.magFilter===Io||v.magFilter===Hi||v.minFilter===Vn||v.minFilter===es||v.minFilter===Io||v.minFilter===Hi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(_,t.TEXTURE_WRAP_S,be[v.wrapS]),t.texParameteri(_,t.TEXTURE_WRAP_T,be[v.wrapT]),(_===t.TEXTURE_3D||_===t.TEXTURE_2D_ARRAY)&&t.texParameteri(_,t.TEXTURE_WRAP_R,be[v.wrapR]),t.texParameteri(_,t.TEXTURE_MAG_FILTER,Me[v.magFilter]),t.texParameteri(_,t.TEXTURE_MIN_FILTER,Me[v.minFilter]),v.compareFunction&&(t.texParameteri(_,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(_,t.TEXTURE_COMPARE_FUNC,Pe[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Kt||v.minFilter!==Io&&v.minFilter!==Hi||v.type===ai&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){const T=e.get("EXT_texture_filter_anisotropic");t.texParameterf(_,T.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,a.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function et(_,v){let T=!1;_.__webglInit===void 0&&(_.__webglInit=!0,v.addEventListener("dispose",D));const C=v.source;let N=p.get(C);N===void 0&&(N={},p.set(C,N));const W=U(v);if(W!==_.__cacheKey){N[W]===void 0&&(N[W]={texture:t.createTexture(),usedTimes:0},r.memory.textures++,T=!0),N[W].usedTimes++;const le=N[_.__cacheKey];le!==void 0&&(N[_.__cacheKey].usedTimes--,le.usedTimes===0&&w(v)),_.__cacheKey=W,_.__webglTexture=N[W].texture}return T}function ce(_,v,T){let C=t.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(C=t.TEXTURE_2D_ARRAY),v.isData3DTexture&&(C=t.TEXTURE_3D);const N=et(_,v),W=v.source;n.bindTexture(C,_.__webglTexture,t.TEXTURE0+T);const le=i.get(W);if(W.version!==le.__version||N===!0){n.activeTexture(t.TEXTURE0+T);const oe=st.getPrimaries(st.workingColorSpace),pe=v.colorSpace===Si?null:st.getPrimaries(v.colorSpace),Se=v.colorSpace===Si||oe===pe?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let he=x(v.image,!1,a.maxTextureSize);he=ee(v,he);const ge=o.convert(v.format,v.colorSpace),Ce=o.convert(v.type);let Ue=R(v.internalFormat,ge,Ce,v.colorSpace,v.isVideoTexture);We(C,v);let Te;const tt=v.mipmaps,je=v.isVideoTexture!==!0,pt=le.__version===void 0||N===!0,z=W.dataReady,ye=F(v,he);if(v.isDepthTexture)Ue=M(v.format===Da,v.type),pt&&(je?n.texStorage2D(t.TEXTURE_2D,1,Ue,he.width,he.height):n.texImage2D(t.TEXTURE_2D,0,Ue,he.width,he.height,0,ge,Ce,null));else if(v.isDataTexture)if(tt.length>0){je&&pt&&n.texStorage2D(t.TEXTURE_2D,ye,Ue,tt[0].width,tt[0].height);for(let se=0,ue=tt.length;se<ue;se++)Te=tt[se],je?z&&n.texSubImage2D(t.TEXTURE_2D,se,0,0,Te.width,Te.height,ge,Ce,Te.data):n.texImage2D(t.TEXTURE_2D,se,Ue,Te.width,Te.height,0,ge,Ce,Te.data);v.generateMipmaps=!1}else je?(pt&&n.texStorage2D(t.TEXTURE_2D,ye,Ue,he.width,he.height),z&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,he.width,he.height,ge,Ce,he.data)):n.texImage2D(t.TEXTURE_2D,0,Ue,he.width,he.height,0,ge,Ce,he.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){je&&pt&&n.texStorage3D(t.TEXTURE_2D_ARRAY,ye,Ue,tt[0].width,tt[0].height,he.depth);for(let se=0,ue=tt.length;se<ue;se++)if(Te=tt[se],v.format!==xn)if(ge!==null)if(je){if(z)if(v.layerUpdates.size>0){const we=Fd(Te.width,Te.height,v.format,v.type);for(const Ae of v.layerUpdates){const ke=Te.data.subarray(Ae*we/Te.data.BYTES_PER_ELEMENT,(Ae+1)*we/Te.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,se,0,0,Ae,Te.width,Te.height,1,ge,ke)}v.clearLayerUpdates()}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,se,0,0,0,Te.width,Te.height,he.depth,ge,Te.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,se,Ue,Te.width,Te.height,he.depth,0,Te.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else je?z&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,se,0,0,0,Te.width,Te.height,he.depth,ge,Ce,Te.data):n.texImage3D(t.TEXTURE_2D_ARRAY,se,Ue,Te.width,Te.height,he.depth,0,ge,Ce,Te.data)}else{je&&pt&&n.texStorage2D(t.TEXTURE_2D,ye,Ue,tt[0].width,tt[0].height);for(let se=0,ue=tt.length;se<ue;se++)Te=tt[se],v.format!==xn?ge!==null?je?z&&n.compressedTexSubImage2D(t.TEXTURE_2D,se,0,0,Te.width,Te.height,ge,Te.data):n.compressedTexImage2D(t.TEXTURE_2D,se,Ue,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):je?z&&n.texSubImage2D(t.TEXTURE_2D,se,0,0,Te.width,Te.height,ge,Ce,Te.data):n.texImage2D(t.TEXTURE_2D,se,Ue,Te.width,Te.height,0,ge,Ce,Te.data)}else if(v.isDataArrayTexture)if(je){if(pt&&n.texStorage3D(t.TEXTURE_2D_ARRAY,ye,Ue,he.width,he.height,he.depth),z)if(v.layerUpdates.size>0){const se=Fd(he.width,he.height,v.format,v.type);for(const ue of v.layerUpdates){const we=he.data.subarray(ue*se/he.data.BYTES_PER_ELEMENT,(ue+1)*se/he.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,ue,he.width,he.height,1,ge,Ce,we)}v.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,ge,Ce,he.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,Ue,he.width,he.height,he.depth,0,ge,Ce,he.data);else if(v.isData3DTexture)je?(pt&&n.texStorage3D(t.TEXTURE_3D,ye,Ue,he.width,he.height,he.depth),z&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,ge,Ce,he.data)):n.texImage3D(t.TEXTURE_3D,0,Ue,he.width,he.height,he.depth,0,ge,Ce,he.data);else if(v.isFramebufferTexture){if(pt)if(je)n.texStorage2D(t.TEXTURE_2D,ye,Ue,he.width,he.height);else{let se=he.width,ue=he.height;for(let we=0;we<ye;we++)n.texImage2D(t.TEXTURE_2D,we,Ue,se,ue,0,ge,Ce,null),se>>=1,ue>>=1}}else if(tt.length>0){if(je&&pt){const se=te(tt[0]);n.texStorage2D(t.TEXTURE_2D,ye,Ue,se.width,se.height)}for(let se=0,ue=tt.length;se<ue;se++)Te=tt[se],je?z&&n.texSubImage2D(t.TEXTURE_2D,se,0,0,ge,Ce,Te):n.texImage2D(t.TEXTURE_2D,se,Ue,ge,Ce,Te);v.generateMipmaps=!1}else if(je){if(pt){const se=te(he);n.texStorage2D(t.TEXTURE_2D,ye,Ue,se.width,se.height)}z&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,ge,Ce,he)}else n.texImage2D(t.TEXTURE_2D,0,Ue,ge,Ce,he);g(v)&&f(C),le.__version=W.version,v.onUpdate&&v.onUpdate(v)}_.__version=v.version}function ve(_,v,T){if(v.image.length!==6)return;const C=et(_,v),N=v.source;n.bindTexture(t.TEXTURE_CUBE_MAP,_.__webglTexture,t.TEXTURE0+T);const W=i.get(N);if(N.version!==W.__version||C===!0){n.activeTexture(t.TEXTURE0+T);const le=st.getPrimaries(st.workingColorSpace),oe=v.colorSpace===Si?null:st.getPrimaries(v.colorSpace),pe=v.colorSpace===Si||le===oe?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);const Se=v.isCompressedTexture||v.image[0].isCompressedTexture,he=v.image[0]&&v.image[0].isDataTexture,ge=[];for(let ue=0;ue<6;ue++)!Se&&!he?ge[ue]=x(v.image[ue],!0,a.maxCubemapSize):ge[ue]=he?v.image[ue].image:v.image[ue],ge[ue]=ee(v,ge[ue]);const Ce=ge[0],Ue=o.convert(v.format,v.colorSpace),Te=o.convert(v.type),tt=R(v.internalFormat,Ue,Te,v.colorSpace),je=v.isVideoTexture!==!0,pt=W.__version===void 0||C===!0,z=N.dataReady;let ye=F(v,Ce);We(t.TEXTURE_CUBE_MAP,v);let se;if(Se){je&&pt&&n.texStorage2D(t.TEXTURE_CUBE_MAP,ye,tt,Ce.width,Ce.height);for(let ue=0;ue<6;ue++){se=ge[ue].mipmaps;for(let we=0;we<se.length;we++){const Ae=se[we];v.format!==xn?Ue!==null?je?z&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ue,we,0,0,Ae.width,Ae.height,Ue,Ae.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ue,we,tt,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):je?z&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ue,we,0,0,Ae.width,Ae.height,Ue,Te,Ae.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ue,we,tt,Ae.width,Ae.height,0,Ue,Te,Ae.data)}}}else{if(se=v.mipmaps,je&&pt){se.length>0&&ye++;const ue=te(ge[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,ye,tt,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(he){je?z&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,ge[ue].width,ge[ue].height,Ue,Te,ge[ue].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,tt,ge[ue].width,ge[ue].height,0,Ue,Te,ge[ue].data);for(let we=0;we<se.length;we++){const ke=se[we].image[ue].image;je?z&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ue,we+1,0,0,ke.width,ke.height,Ue,Te,ke.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ue,we+1,tt,ke.width,ke.height,0,Ue,Te,ke.data)}}else{je?z&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,Ue,Te,ge[ue]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,tt,Ue,Te,ge[ue]);for(let we=0;we<se.length;we++){const Ae=se[we];je?z&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ue,we+1,0,0,Ue,Te,Ae.image[ue]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ue,we+1,tt,Ue,Te,Ae.image[ue])}}}g(v)&&f(t.TEXTURE_CUBE_MAP),W.__version=N.version,v.onUpdate&&v.onUpdate(v)}_.__version=v.version}function E(_,v,T,C,N,W){const le=o.convert(T.format,T.colorSpace),oe=o.convert(T.type),pe=R(T.internalFormat,le,oe,T.colorSpace),Se=i.get(v),he=i.get(T);if(he.__renderTarget=v,!Se.__hasExternalTextures){const ge=Math.max(1,v.width>>W),Ce=Math.max(1,v.height>>W);N===t.TEXTURE_3D||N===t.TEXTURE_2D_ARRAY?n.texImage3D(N,W,pe,ge,Ce,v.depth,0,le,oe,null):n.texImage2D(N,W,pe,ge,Ce,0,le,oe,null)}n.bindFramebuffer(t.FRAMEBUFFER,_),X(v)?s.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,C,N,he.__webglTexture,0,Q(v)):(N===t.TEXTURE_2D||N>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&N<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,C,N,he.__webglTexture,W),n.bindFramebuffer(t.FRAMEBUFFER,null)}function B(_,v,T){if(t.bindRenderbuffer(t.RENDERBUFFER,_),v.depthBuffer){const C=v.depthTexture,N=C&&C.isDepthTexture?C.type:null,W=M(v.stencilBuffer,N),le=v.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,oe=Q(v);X(v)?s.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,oe,W,v.width,v.height):T?t.renderbufferStorageMultisample(t.RENDERBUFFER,oe,W,v.width,v.height):t.renderbufferStorage(t.RENDERBUFFER,W,v.width,v.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,le,t.RENDERBUFFER,_)}else{const C=v.textures;for(let N=0;N<C.length;N++){const W=C[N],le=o.convert(W.format,W.colorSpace),oe=o.convert(W.type),pe=R(W.internalFormat,le,oe,W.colorSpace),Se=Q(v);T&&X(v)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,Se,pe,v.width,v.height):X(v)?s.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Se,pe,v.width,v.height):t.renderbufferStorage(t.RENDERBUFFER,pe,v.width,v.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function re(_,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,_),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const C=i.get(v.depthTexture);C.__renderTarget=v,(!C.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),H(v.depthTexture,0);const N=C.__webglTexture,W=Q(v);if(v.depthTexture.format===ya)X(v)?s.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,N,0,W):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,N,0);else if(v.depthTexture.format===Da)X(v)?s.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,N,0,W):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,N,0);else throw new Error("Unknown depthTexture format")}function $(_){const v=i.get(_),T=_.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==_.depthTexture){const C=_.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),C){const N=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,C.removeEventListener("dispose",N)};C.addEventListener("dispose",N),v.__depthDisposeCallback=N}v.__boundDepthTexture=C}if(_.depthTexture&&!v.__autoAllocateDepthBuffer){if(T)throw new Error("target.depthTexture not supported in Cube render targets");re(v.__webglFramebuffer,_)}else if(T){v.__webglDepthbuffer=[];for(let C=0;C<6;C++)if(n.bindFramebuffer(t.FRAMEBUFFER,v.__webglFramebuffer[C]),v.__webglDepthbuffer[C]===void 0)v.__webglDepthbuffer[C]=t.createRenderbuffer(),B(v.__webglDepthbuffer[C],_,!1);else{const N=_.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,W=v.__webglDepthbuffer[C];t.bindRenderbuffer(t.RENDERBUFFER,W),t.framebufferRenderbuffer(t.FRAMEBUFFER,N,t.RENDERBUFFER,W)}}else if(n.bindFramebuffer(t.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=t.createRenderbuffer(),B(v.__webglDepthbuffer,_,!1);else{const C=_.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,N=v.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,N),t.framebufferRenderbuffer(t.FRAMEBUFFER,C,t.RENDERBUFFER,N)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function fe(_,v,T){const C=i.get(_);v!==void 0&&E(C.__webglFramebuffer,_,_.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),T!==void 0&&$(_)}function me(_){const v=_.texture,T=i.get(_),C=i.get(v);_.addEventListener("dispose",P);const N=_.textures,W=_.isWebGLCubeRenderTarget===!0,le=N.length>1;if(le||(C.__webglTexture===void 0&&(C.__webglTexture=t.createTexture()),C.__version=v.version,r.memory.textures++),W){T.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(v.mipmaps&&v.mipmaps.length>0){T.__webglFramebuffer[oe]=[];for(let pe=0;pe<v.mipmaps.length;pe++)T.__webglFramebuffer[oe][pe]=t.createFramebuffer()}else T.__webglFramebuffer[oe]=t.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){T.__webglFramebuffer=[];for(let oe=0;oe<v.mipmaps.length;oe++)T.__webglFramebuffer[oe]=t.createFramebuffer()}else T.__webglFramebuffer=t.createFramebuffer();if(le)for(let oe=0,pe=N.length;oe<pe;oe++){const Se=i.get(N[oe]);Se.__webglTexture===void 0&&(Se.__webglTexture=t.createTexture(),r.memory.textures++)}if(_.samples>0&&X(_)===!1){T.__webglMultisampledFramebuffer=t.createFramebuffer(),T.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,T.__webglMultisampledFramebuffer);for(let oe=0;oe<N.length;oe++){const pe=N[oe];T.__webglColorRenderbuffer[oe]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,T.__webglColorRenderbuffer[oe]);const Se=o.convert(pe.format,pe.colorSpace),he=o.convert(pe.type),ge=R(pe.internalFormat,Se,he,pe.colorSpace,_.isXRRenderTarget===!0),Ce=Q(_);t.renderbufferStorageMultisample(t.RENDERBUFFER,Ce,ge,_.width,_.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+oe,t.RENDERBUFFER,T.__webglColorRenderbuffer[oe])}t.bindRenderbuffer(t.RENDERBUFFER,null),_.depthBuffer&&(T.__webglDepthRenderbuffer=t.createRenderbuffer(),B(T.__webglDepthRenderbuffer,_,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(W){n.bindTexture(t.TEXTURE_CUBE_MAP,C.__webglTexture),We(t.TEXTURE_CUBE_MAP,v);for(let oe=0;oe<6;oe++)if(v.mipmaps&&v.mipmaps.length>0)for(let pe=0;pe<v.mipmaps.length;pe++)E(T.__webglFramebuffer[oe][pe],_,v,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,pe);else E(T.__webglFramebuffer[oe],_,v,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);g(v)&&f(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(le){for(let oe=0,pe=N.length;oe<pe;oe++){const Se=N[oe],he=i.get(Se);n.bindTexture(t.TEXTURE_2D,he.__webglTexture),We(t.TEXTURE_2D,Se),E(T.__webglFramebuffer,_,Se,t.COLOR_ATTACHMENT0+oe,t.TEXTURE_2D,0),g(Se)&&f(t.TEXTURE_2D)}n.unbindTexture()}else{let oe=t.TEXTURE_2D;if((_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)&&(oe=_.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(oe,C.__webglTexture),We(oe,v),v.mipmaps&&v.mipmaps.length>0)for(let pe=0;pe<v.mipmaps.length;pe++)E(T.__webglFramebuffer[pe],_,v,t.COLOR_ATTACHMENT0,oe,pe);else E(T.__webglFramebuffer,_,v,t.COLOR_ATTACHMENT0,oe,0);g(v)&&f(oe),n.unbindTexture()}_.depthBuffer&&$(_)}function de(_){const v=_.textures;for(let T=0,C=v.length;T<C;T++){const N=v[T];if(g(N)){const W=L(_),le=i.get(N).__webglTexture;n.bindTexture(W,le),f(W),n.unbindTexture()}}}const Le=[],y=[];function ne(_){if(_.samples>0){if(X(_)===!1){const v=_.textures,T=_.width,C=_.height;let N=t.COLOR_BUFFER_BIT;const W=_.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,le=i.get(_),oe=v.length>1;if(oe)for(let pe=0;pe<v.length;pe++)n.bindFramebuffer(t.FRAMEBUFFER,le.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+pe,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,le.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+pe,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,le.__webglMultisampledFramebuffer),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let pe=0;pe<v.length;pe++){if(_.resolveDepthBuffer&&(_.depthBuffer&&(N|=t.DEPTH_BUFFER_BIT),_.stencilBuffer&&_.resolveStencilBuffer&&(N|=t.STENCIL_BUFFER_BIT)),oe){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,le.__webglColorRenderbuffer[pe]);const Se=i.get(v[pe]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Se,0)}t.blitFramebuffer(0,0,T,C,0,0,T,C,N,t.NEAREST),l===!0&&(Le.length=0,y.length=0,Le.push(t.COLOR_ATTACHMENT0+pe),_.depthBuffer&&_.resolveDepthBuffer===!1&&(Le.push(W),y.push(W),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,y)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,Le))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),oe)for(let pe=0;pe<v.length;pe++){n.bindFramebuffer(t.FRAMEBUFFER,le.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+pe,t.RENDERBUFFER,le.__webglColorRenderbuffer[pe]);const Se=i.get(v[pe]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,le.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+pe,t.TEXTURE_2D,Se,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,le.__webglMultisampledFramebuffer)}else if(_.depthBuffer&&_.resolveDepthBuffer===!1&&l){const v=_.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[v])}}}function Q(_){return Math.min(a.maxSamples,_.samples)}function X(_){const v=i.get(_);return _.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function j(_){const v=r.render.frame;h.get(_)!==v&&(h.set(_,v),_.update())}function ee(_,v){const T=_.colorSpace,C=_.format,N=_.type;return _.isCompressedTexture===!0||_.isVideoTexture===!0||T!==Na&&T!==Si&&(st.getTransfer(T)===gt?(C!==xn||N!==li)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",T)),v}function te(_){return typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement?(d.width=_.naturalWidth||_.width,d.height=_.naturalHeight||_.height):typeof VideoFrame<"u"&&_ instanceof VideoFrame?(d.width=_.displayWidth,d.height=_.displayHeight):(d.width=_.width,d.height=_.height),d}this.allocateTextureUnit=q,this.resetTextureUnits=Z,this.setTexture2D=H,this.setTexture2DArray=G,this.setTexture3D=Y,this.setTextureCube=K,this.rebindTextures=fe,this.setupRenderTarget=me,this.updateRenderTargetMipmap=de,this.updateMultisampleRenderTarget=ne,this.setupDepthRenderbuffer=$,this.setupFrameBufferTexture=E,this.useMultisampledRTT=X}function Ib(t,e){function n(i,a=Si){let o;const r=st.getTransfer(a);if(i===li)return t.UNSIGNED_BYTE;if(i===ac)return t.UNSIGNED_SHORT_4_4_4_4;if(i===oc)return t.UNSIGNED_SHORT_5_5_5_1;if(i===Iu)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===Lu)return t.BYTE;if(i===Du)return t.SHORT;if(i===vo)return t.UNSIGNED_SHORT;if(i===ic)return t.INT;if(i===Wi)return t.UNSIGNED_INT;if(i===ai)return t.FLOAT;if(i===xo)return t.HALF_FLOAT;if(i===Uu)return t.ALPHA;if(i===Nu)return t.RGB;if(i===xn)return t.RGBA;if(i===Fu)return t.LUMINANCE;if(i===Ou)return t.LUMINANCE_ALPHA;if(i===ya)return t.DEPTH_COMPONENT;if(i===Da)return t.DEPTH_STENCIL;if(i===zu)return t.RED;if(i===rc)return t.RED_INTEGER;if(i===Bu)return t.RG;if(i===sc)return t.RG_INTEGER;if(i===lc)return t.RGBA_INTEGER;if(i===lr||i===cr||i===dr||i===ur)if(r===gt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===lr)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===cr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===dr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ur)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===lr)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===cr)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===dr)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ur)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===sl||i===ll||i===cl||i===dl)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===sl)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ll)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===cl)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===dl)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ul||i===hl||i===fl)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(i===ul||i===hl)return r===gt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===fl)return r===gt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===pl||i===ml||i===gl||i===vl||i===bl||i===_l||i===xl||i===Ml||i===Sl||i===yl||i===El||i===Tl||i===Al||i===wl)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(i===pl)return r===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ml)return r===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===gl)return r===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===vl)return r===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===bl)return r===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===_l)return r===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===xl)return r===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ml)return r===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Sl)return r===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===yl)return r===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===El)return r===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Tl)return r===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Al)return r===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===wl)return r===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===hr||i===Cl||i===Rl)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(i===hr)return r===gt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Cl)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Rl)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===$u||i===Pl||i===Ll||i===Dl)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(i===hr)return o.COMPRESSED_RED_RGTC1_EXT;if(i===Pl)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ll)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Dl)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===La?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}class Ub extends gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class er extends Ht{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Nb={type:"move"};class Cs{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new er,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new er,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new er,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let a=null,o=null,r=null;const s=this._targetRay,l=this._grip,d=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(d&&e.hand){r=!0;for(const x of e.hand.values()){const g=n.getJointPose(x,i),f=this._getHandJoint(d,x);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}const h=d.joints["index-finger-tip"],u=d.joints["thumb-tip"],p=h.position.distanceTo(u.position),m=.02,b=.005;d.inputState.pinching&&p>m+b?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!d.inputState.pinching&&p<=m-b&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(o=n.getPose(e.gripSpace,i),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));s!==null&&(a=n.getPose(e.targetRaySpace,i),a===null&&o!==null&&(a=o),a!==null&&(s.matrix.fromArray(a.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,a.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(a.linearVelocity)):s.hasLinearVelocity=!1,a.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(a.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(Nb)))}return s!==null&&(s.visible=a!==null),l!==null&&(l.visible=o!==null),d!==null&&(d.visible=r!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new er;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const Fb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ob=`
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

}`;class zb{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n,i){if(this.texture===null){const a=new Jt,o=e.properties.get(a);o.__webglTexture=n.texture,(n.depthNear!=i.depthNear||n.depthFar!=i.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=a}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new ci({vertexShader:Fb,fragmentShader:Ob,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Mn(new $r(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Bb extends Ji{constructor(e,n){super();const i=this;let a=null,o=1,r=null,s="local-floor",l=1,d=null,h=null,u=null,p=null,m=null,b=null;const x=new zb,g=n.getContextAttributes();let f=null,L=null;const R=[],M=[],F=new Ze;let D=null;const P=new gn;P.viewport=new wt;const O=new gn;O.viewport=new wt;const w=[P,O],S=new Ub;let I=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ce){let ve=R[ce];return ve===void 0&&(ve=new Cs,R[ce]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function(ce){let ve=R[ce];return ve===void 0&&(ve=new Cs,R[ce]=ve),ve.getGripSpace()},this.getHand=function(ce){let ve=R[ce];return ve===void 0&&(ve=new Cs,R[ce]=ve),ve.getHandSpace()};function q(ce){const ve=M.indexOf(ce.inputSource);if(ve===-1)return;const E=R[ve];E!==void 0&&(E.update(ce.inputSource,ce.frame,d||r),E.dispatchEvent({type:ce.type,data:ce.inputSource}))}function U(){a.removeEventListener("select",q),a.removeEventListener("selectstart",q),a.removeEventListener("selectend",q),a.removeEventListener("squeeze",q),a.removeEventListener("squeezestart",q),a.removeEventListener("squeezeend",q),a.removeEventListener("end",U),a.removeEventListener("inputsourceschange",H);for(let ce=0;ce<R.length;ce++){const ve=M[ce];ve!==null&&(M[ce]=null,R[ce].disconnect(ve))}I=null,Z=null,x.reset(),e.setRenderTarget(f),m=null,p=null,u=null,a=null,L=null,et.stop(),i.isPresenting=!1,e.setPixelRatio(D),e.setSize(F.width,F.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ce){o=ce,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ce){s=ce,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||r},this.setReferenceSpace=function(ce){d=ce},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return u},this.getFrame=function(){return b},this.getSession=function(){return a},this.setSession=async function(ce){if(a=ce,a!==null){if(f=e.getRenderTarget(),a.addEventListener("select",q),a.addEventListener("selectstart",q),a.addEventListener("selectend",q),a.addEventListener("squeeze",q),a.addEventListener("squeezestart",q),a.addEventListener("squeezeend",q),a.addEventListener("end",U),a.addEventListener("inputsourceschange",H),g.xrCompatible!==!0&&await n.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(F),a.renderState.layers===void 0){const ve={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:o};m=new XRWebGLLayer(a,n,ve),a.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),L=new Xi(m.framebufferWidth,m.framebufferHeight,{format:xn,type:li,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let ve=null,E=null,B=null;g.depth&&(B=g.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,ve=g.stencil?Da:ya,E=g.stencil?La:Wi);const re={colorFormat:n.RGBA8,depthFormat:B,scaleFactor:o};u=new XRWebGLBinding(a,n),p=u.createProjectionLayer(re),a.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),L=new Xi(p.textureWidth,p.textureHeight,{format:xn,type:li,depthTexture:new nh(p.textureWidth,p.textureHeight,E,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}L.isXRRenderTarget=!0,this.setFoveation(l),d=null,r=await a.requestReferenceSpace(s),et.setContext(a),et.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function H(ce){for(let ve=0;ve<ce.removed.length;ve++){const E=ce.removed[ve],B=M.indexOf(E);B>=0&&(M[B]=null,R[B].disconnect(E))}for(let ve=0;ve<ce.added.length;ve++){const E=ce.added[ve];let B=M.indexOf(E);if(B===-1){for(let $=0;$<R.length;$++)if($>=M.length){M.push(E),B=$;break}else if(M[$]===null){M[$]=E,B=$;break}if(B===-1)break}const re=R[B];re&&re.connect(E)}}const G=new J,Y=new J;function K(ce,ve,E){G.setFromMatrixPosition(ve.matrixWorld),Y.setFromMatrixPosition(E.matrixWorld);const B=G.distanceTo(Y),re=ve.projectionMatrix.elements,$=E.projectionMatrix.elements,fe=re[14]/(re[10]-1),me=re[14]/(re[10]+1),de=(re[9]+1)/re[5],Le=(re[9]-1)/re[5],y=(re[8]-1)/re[0],ne=($[8]+1)/$[0],Q=fe*y,X=fe*ne,j=B/(-y+ne),ee=j*-y;if(ve.matrixWorld.decompose(ce.position,ce.quaternion,ce.scale),ce.translateX(ee),ce.translateZ(j),ce.matrixWorld.compose(ce.position,ce.quaternion,ce.scale),ce.matrixWorldInverse.copy(ce.matrixWorld).invert(),re[10]===-1)ce.projectionMatrix.copy(ve.projectionMatrix),ce.projectionMatrixInverse.copy(ve.projectionMatrixInverse);else{const te=fe+j,_=me+j,v=Q-ee,T=X+(B-ee),C=de*me/_*te,N=Le*me/_*te;ce.projectionMatrix.makePerspective(v,T,C,N,te,_),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert()}}function be(ce,ve){ve===null?ce.matrixWorld.copy(ce.matrix):ce.matrixWorld.multiplyMatrices(ve.matrixWorld,ce.matrix),ce.matrixWorldInverse.copy(ce.matrixWorld).invert()}this.updateCamera=function(ce){if(a===null)return;let ve=ce.near,E=ce.far;x.texture!==null&&(x.depthNear>0&&(ve=x.depthNear),x.depthFar>0&&(E=x.depthFar)),S.near=O.near=P.near=ve,S.far=O.far=P.far=E,(I!==S.near||Z!==S.far)&&(a.updateRenderState({depthNear:S.near,depthFar:S.far}),I=S.near,Z=S.far),P.layers.mask=ce.layers.mask|2,O.layers.mask=ce.layers.mask|4,S.layers.mask=P.layers.mask|O.layers.mask;const B=ce.parent,re=S.cameras;be(S,B);for(let $=0;$<re.length;$++)be(re[$],B);re.length===2?K(S,P,O):S.projectionMatrix.copy(P.projectionMatrix),Me(ce,S,B)};function Me(ce,ve,E){E===null?ce.matrix.copy(ve.matrixWorld):(ce.matrix.copy(E.matrixWorld),ce.matrix.invert(),ce.matrix.multiply(ve.matrixWorld)),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.updateMatrixWorld(!0),ce.projectionMatrix.copy(ve.projectionMatrix),ce.projectionMatrixInverse.copy(ve.projectionMatrixInverse),ce.isPerspectiveCamera&&(ce.fov=Il*2*Math.atan(1/ce.projectionMatrix.elements[5]),ce.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(p===null&&m===null))return l},this.setFoveation=function(ce){l=ce,p!==null&&(p.fixedFoveation=ce),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=ce)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(S)};let Pe=null;function We(ce,ve){if(h=ve.getViewerPose(d||r),b=ve,h!==null){const E=h.views;m!==null&&(e.setRenderTargetFramebuffer(L,m.framebuffer),e.setRenderTarget(L));let B=!1;E.length!==S.cameras.length&&(S.cameras.length=0,B=!0);for(let $=0;$<E.length;$++){const fe=E[$];let me=null;if(m!==null)me=m.getViewport(fe);else{const Le=u.getViewSubImage(p,fe);me=Le.viewport,$===0&&(e.setRenderTargetTextures(L,Le.colorTexture,p.ignoreDepthValues?void 0:Le.depthStencilTexture),e.setRenderTarget(L))}let de=w[$];de===void 0&&(de=new gn,de.layers.enable($),de.viewport=new wt,w[$]=de),de.matrix.fromArray(fe.transform.matrix),de.matrix.decompose(de.position,de.quaternion,de.scale),de.projectionMatrix.fromArray(fe.projectionMatrix),de.projectionMatrixInverse.copy(de.projectionMatrix).invert(),de.viewport.set(me.x,me.y,me.width,me.height),$===0&&(S.matrix.copy(de.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),B===!0&&S.cameras.push(de)}const re=a.enabledFeatures;if(re&&re.includes("depth-sensing")){const $=u.getDepthInformation(E[0]);$&&$.isValid&&$.texture&&x.init(e,$,a.renderState)}}for(let E=0;E<R.length;E++){const B=M[E],re=R[E];B!==null&&re!==void 0&&re.update(B,ve,d||r)}Pe&&Pe(ce,ve),ve.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ve}),b=null}const et=new eh;et.setAnimationLoop(We),this.setAnimationLoop=function(ce){Pe=ce},this.dispose=function(){}}}const Ni=new jn,$b=new At;function Hb(t,e){function n(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function i(g,f){f.color.getRGB(g.fogColor.value,Ku(t)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function a(g,f,L,R,M){f.isMeshBasicMaterial||f.isMeshLambertMaterial?o(g,f):f.isMeshToonMaterial?(o(g,f),u(g,f)):f.isMeshPhongMaterial?(o(g,f),h(g,f)):f.isMeshStandardMaterial?(o(g,f),p(g,f),f.isMeshPhysicalMaterial&&m(g,f,M)):f.isMeshMatcapMaterial?(o(g,f),b(g,f)):f.isMeshDepthMaterial?o(g,f):f.isMeshDistanceMaterial?(o(g,f),x(g,f)):f.isMeshNormalMaterial?o(g,f):f.isLineBasicMaterial?(r(g,f),f.isLineDashedMaterial&&s(g,f)):f.isPointsMaterial?l(g,f,L,R):f.isSpriteMaterial?d(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function o(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,n(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,n(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,n(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===Zt&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,n(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===Zt&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,n(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,n(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,n(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);const L=e.get(f),R=L.envMap,M=L.envMapRotation;R&&(g.envMap.value=R,Ni.copy(M),Ni.x*=-1,Ni.y*=-1,Ni.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Ni.y*=-1,Ni.z*=-1),g.envMapRotation.value.setFromMatrix4($b.makeRotationFromEuler(Ni)),g.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,n(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,n(f.aoMap,g.aoMapTransform))}function r(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,n(f.map,g.mapTransform))}function s(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,L,R){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*L,g.scale.value=R*.5,f.map&&(g.map.value=f.map,n(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,n(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function d(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,n(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,n(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function h(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function u(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function p(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,n(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,n(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function m(g,f,L){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,n(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,n(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,n(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,n(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,n(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Zt&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,n(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,n(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=L.texture,g.transmissionSamplerSize.value.set(L.width,L.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,n(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,n(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,n(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,n(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,n(f.specularIntensityMap,g.specularIntensityMapTransform))}function b(g,f){f.matcap&&(g.matcap.value=f.matcap)}function x(g,f){const L=e.get(f).light;g.referencePosition.value.setFromMatrixPosition(L.matrixWorld),g.nearDistance.value=L.shadow.camera.near,g.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function Vb(t,e,n,i){let a={},o={},r=[];const s=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function l(L,R){const M=R.program;i.uniformBlockBinding(L,M)}function d(L,R){let M=a[L.id];M===void 0&&(b(L),M=h(L),a[L.id]=M,L.addEventListener("dispose",g));const F=R.program;i.updateUBOMapping(L,F);const D=e.render.frame;o[L.id]!==D&&(p(L),o[L.id]=D)}function h(L){const R=u();L.__bindingPointIndex=R;const M=t.createBuffer(),F=L.__size,D=L.usage;return t.bindBuffer(t.UNIFORM_BUFFER,M),t.bufferData(t.UNIFORM_BUFFER,F,D),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,R,M),M}function u(){for(let L=0;L<s;L++)if(r.indexOf(L)===-1)return r.push(L),L;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(L){const R=a[L.id],M=L.uniforms,F=L.__cache;t.bindBuffer(t.UNIFORM_BUFFER,R);for(let D=0,P=M.length;D<P;D++){const O=Array.isArray(M[D])?M[D]:[M[D]];for(let w=0,S=O.length;w<S;w++){const I=O[w];if(m(I,D,w,F)===!0){const Z=I.__offset,q=Array.isArray(I.value)?I.value:[I.value];let U=0;for(let H=0;H<q.length;H++){const G=q[H],Y=x(G);typeof G=="number"||typeof G=="boolean"?(I.__data[0]=G,t.bufferSubData(t.UNIFORM_BUFFER,Z+U,I.__data)):G.isMatrix3?(I.__data[0]=G.elements[0],I.__data[1]=G.elements[1],I.__data[2]=G.elements[2],I.__data[3]=0,I.__data[4]=G.elements[3],I.__data[5]=G.elements[4],I.__data[6]=G.elements[5],I.__data[7]=0,I.__data[8]=G.elements[6],I.__data[9]=G.elements[7],I.__data[10]=G.elements[8],I.__data[11]=0):(G.toArray(I.__data,U),U+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,Z,I.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function m(L,R,M,F){const D=L.value,P=R+"_"+M;if(F[P]===void 0)return typeof D=="number"||typeof D=="boolean"?F[P]=D:F[P]=D.clone(),!0;{const O=F[P];if(typeof D=="number"||typeof D=="boolean"){if(O!==D)return F[P]=D,!0}else if(O.equals(D)===!1)return O.copy(D),!0}return!1}function b(L){const R=L.uniforms;let M=0;const F=16;for(let P=0,O=R.length;P<O;P++){const w=Array.isArray(R[P])?R[P]:[R[P]];for(let S=0,I=w.length;S<I;S++){const Z=w[S],q=Array.isArray(Z.value)?Z.value:[Z.value];for(let U=0,H=q.length;U<H;U++){const G=q[U],Y=x(G),K=M%F,be=K%Y.boundary,Me=K+be;M+=be,Me!==0&&F-Me<Y.storage&&(M+=F-Me),Z.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),Z.__offset=M,M+=Y.storage}}}const D=M%F;return D>0&&(M+=F-D),L.__size=M,L.__cache={},this}function x(L){const R={boundary:0,storage:0};return typeof L=="number"||typeof L=="boolean"?(R.boundary=4,R.storage=4):L.isVector2?(R.boundary=8,R.storage=8):L.isVector3||L.isColor?(R.boundary=16,R.storage=12):L.isVector4?(R.boundary=16,R.storage=16):L.isMatrix3?(R.boundary=48,R.storage=48):L.isMatrix4?(R.boundary=64,R.storage=64):L.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",L),R}function g(L){const R=L.target;R.removeEventListener("dispose",g);const M=r.indexOf(R.__bindingPointIndex);r.splice(M,1),t.deleteBuffer(a[R.id]),delete a[R.id],delete o[R.id]}function f(){for(const L in a)t.deleteBuffer(a[L]);r=[],a={},o={}}return{bind:l,update:d,dispose:f}}class kb{constructor(e={}){const{canvas:n=Lp(),context:i=null,depth:a=!0,stencil:o=!1,alpha:r=!1,antialias:s=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:d=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=r;const b=new Uint32Array(4),x=new Int32Array(4);let g=null,f=null;const L=[],R=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=on,this.toneMapping=Ti,this.toneMappingExposure=1;const M=this;let F=!1,D=0,P=0,O=null,w=-1,S=null;const I=new wt,Z=new wt;let q=null;const U=new ot(0);let H=0,G=n.width,Y=n.height,K=1,be=null,Me=null;const Pe=new wt(0,0,G,Y),We=new wt(0,0,G,Y);let et=!1;const ce=new dc;let ve=!1,E=!1;const B=new At,re=new At,$=new J,fe=new wt,me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let de=!1;function Le(){return O===null?K:1}let y=i;function ne(A,V){return n.getContext(A,V)}try{const A={alpha:!0,depth:a,stencil:o,antialias:s,premultipliedAlpha:l,preserveDrawingBuffer:d,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${tc}`),n.addEventListener("webglcontextlost",ue,!1),n.addEventListener("webglcontextrestored",we,!1),n.addEventListener("webglcontextcreationerror",Ae,!1),y===null){const V="webgl2";if(y=ne(V,A),y===null)throw ne(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Q,X,j,ee,te,_,v,T,C,N,W,le,oe,pe,Se,he,ge,Ce,Ue,Te,tt,je,pt,z;function ye(){Q=new Xv(y),Q.init(),je=new Ib(y,Q),X=new Vv(y,Q,e,je),j=new Pb(y,Q),X.reverseDepthBuffer&&p&&j.buffers.depth.setReversed(!0),ee=new Kv(y),te=new mb,_=new Db(y,Q,j,te,X,je,ee),v=new Gv(M),T=new Wv(M),C=new am(y),pt=new $v(y,C),N=new Yv(y,C,ee,pt),W=new Qv(y,N,C,ee),Ue=new Jv(y,X,_),he=new kv(te),le=new pb(M,v,T,Q,X,pt,he),oe=new Hb(M,te),pe=new vb,Se=new yb(Q),Ce=new Bv(M,v,T,j,W,m,l),ge=new Cb(M,W,X),z=new Vb(y,ee,X,j),Te=new Hv(y,Q,ee),tt=new Zv(y,Q,ee),ee.programs=le.programs,M.capabilities=X,M.extensions=Q,M.properties=te,M.renderLists=pe,M.shadowMap=ge,M.state=j,M.info=ee}ye();const se=new Bb(M,y);this.xr=se,this.getContext=function(){return y},this.getContextAttributes=function(){return y.getContextAttributes()},this.forceContextLoss=function(){const A=Q.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Q.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(A){A!==void 0&&(K=A,this.setSize(G,Y,!1))},this.getSize=function(A){return A.set(G,Y)},this.setSize=function(A,V,ie=!0){if(se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=A,Y=V,n.width=Math.floor(A*K),n.height=Math.floor(V*K),ie===!0&&(n.style.width=A+"px",n.style.height=V+"px"),this.setViewport(0,0,A,V)},this.getDrawingBufferSize=function(A){return A.set(G*K,Y*K).floor()},this.setDrawingBufferSize=function(A,V,ie){G=A,Y=V,K=ie,n.width=Math.floor(A*ie),n.height=Math.floor(V*ie),this.setViewport(0,0,A,V)},this.getCurrentViewport=function(A){return A.copy(I)},this.getViewport=function(A){return A.copy(Pe)},this.setViewport=function(A,V,ie,ae){A.isVector4?Pe.set(A.x,A.y,A.z,A.w):Pe.set(A,V,ie,ae),j.viewport(I.copy(Pe).multiplyScalar(K).round())},this.getScissor=function(A){return A.copy(We)},this.setScissor=function(A,V,ie,ae){A.isVector4?We.set(A.x,A.y,A.z,A.w):We.set(A,V,ie,ae),j.scissor(Z.copy(We).multiplyScalar(K).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(A){j.setScissorTest(et=A)},this.setOpaqueSort=function(A){be=A},this.setTransparentSort=function(A){Me=A},this.getClearColor=function(A){return A.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor.apply(Ce,arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha.apply(Ce,arguments)},this.clear=function(A=!0,V=!0,ie=!0){let ae=0;if(A){let k=!1;if(O!==null){const xe=O.texture.format;k=xe===lc||xe===sc||xe===rc}if(k){const xe=O.texture.type,Re=xe===li||xe===Wi||xe===vo||xe===La||xe===ac||xe===oc,Ne=Ce.getClearColor(),Fe=Ce.getClearAlpha(),Ge=Ne.r,Xe=Ne.g,Oe=Ne.b;Re?(b[0]=Ge,b[1]=Xe,b[2]=Oe,b[3]=Fe,y.clearBufferuiv(y.COLOR,0,b)):(x[0]=Ge,x[1]=Xe,x[2]=Oe,x[3]=Fe,y.clearBufferiv(y.COLOR,0,x))}else ae|=y.COLOR_BUFFER_BIT}V&&(ae|=y.DEPTH_BUFFER_BIT),ie&&(ae|=y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),y.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",ue,!1),n.removeEventListener("webglcontextrestored",we,!1),n.removeEventListener("webglcontextcreationerror",Ae,!1),pe.dispose(),Se.dispose(),te.dispose(),v.dispose(),T.dispose(),W.dispose(),pt.dispose(),z.dispose(),le.dispose(),se.dispose(),se.removeEventListener("sessionstart",Sc),se.removeEventListener("sessionend",yc),Ri.stop()};function ue(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),F=!0}function we(){console.log("THREE.WebGLRenderer: Context Restored."),F=!1;const A=ee.autoReset,V=ge.enabled,ie=ge.autoUpdate,ae=ge.needsUpdate,k=ge.type;ye(),ee.autoReset=A,ge.enabled=V,ge.autoUpdate=ie,ge.needsUpdate=ae,ge.type=k}function Ae(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ke(A){const V=A.target;V.removeEventListener("dispose",ke),_t(V)}function _t(A){Vt(A),te.remove(A)}function Vt(A){const V=te.get(A).programs;V!==void 0&&(V.forEach(function(ie){le.releaseProgram(ie)}),A.isShaderMaterial&&le.releaseShaderCache(A))}this.renderBufferDirect=function(A,V,ie,ae,k,xe){V===null&&(V=me);const Re=k.isMesh&&k.matrixWorld.determinant()<0,Ne=Vh(A,V,ie,ae,k);j.setMaterial(ae,Re);let Fe=ie.index,Ge=1;if(ae.wireframe===!0){if(Fe=N.getWireframeAttribute(ie),Fe===void 0)return;Ge=2}const Xe=ie.drawRange,Oe=ie.attributes.position;let lt=Xe.start*Ge,xt=(Xe.start+Xe.count)*Ge;xe!==null&&(lt=Math.max(lt,xe.start*Ge),xt=Math.min(xt,(xe.start+xe.count)*Ge)),Fe!==null?(lt=Math.max(lt,0),xt=Math.min(xt,Fe.count)):Oe!=null&&(lt=Math.max(lt,0),xt=Math.min(xt,Oe.count));const Mt=xt-lt;if(Mt<0||Mt===1/0)return;pt.setup(k,ae,Ne,ie,Fe);let Qt,ct=Te;if(Fe!==null&&(Qt=C.get(Fe),ct=tt,ct.setIndex(Qt)),k.isMesh)ae.wireframe===!0?(j.setLineWidth(ae.wireframeLinewidth*Le()),ct.setMode(y.LINES)):ct.setMode(y.TRIANGLES);else if(k.isLine){let Be=ae.linewidth;Be===void 0&&(Be=1),j.setLineWidth(Be*Le()),k.isLineSegments?ct.setMode(y.LINES):k.isLineLoop?ct.setMode(y.LINE_LOOP):ct.setMode(y.LINE_STRIP)}else k.isPoints?ct.setMode(y.POINTS):k.isSprite&&ct.setMode(y.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)ct.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))ct.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Be=k._multiDrawStarts,Xn=k._multiDrawCounts,dt=k._multiDrawCount,Tn=Fe?C.get(Fe).bytesPerElement:1,ea=te.get(ae).currentProgram.getUniforms();for(let ln=0;ln<dt;ln++)ea.setValue(y,"_gl_DrawID",ln),ct.render(Be[ln]/Tn,Xn[ln])}else if(k.isInstancedMesh)ct.renderInstances(lt,Mt,k.count);else if(ie.isInstancedBufferGeometry){const Be=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,Xn=Math.min(ie.instanceCount,Be);ct.renderInstances(lt,Mt,Xn)}else ct.render(lt,Mt)};function ft(A,V,ie){A.transparent===!0&&A.side===ii&&A.forceSinglePass===!1?(A.side=Zt,A.needsUpdate=!0,Co(A,V,ie),A.side=Ci,A.needsUpdate=!0,Co(A,V,ie),A.side=ii):Co(A,V,ie)}this.compile=function(A,V,ie=null){ie===null&&(ie=A),f=Se.get(ie),f.init(V),R.push(f),ie.traverseVisible(function(k){k.isLight&&k.layers.test(V.layers)&&(f.pushLight(k),k.castShadow&&f.pushShadow(k))}),A!==ie&&A.traverseVisible(function(k){k.isLight&&k.layers.test(V.layers)&&(f.pushLight(k),k.castShadow&&f.pushShadow(k))}),f.setupLights();const ae=new Set;return A.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const xe=k.material;if(xe)if(Array.isArray(xe))for(let Re=0;Re<xe.length;Re++){const Ne=xe[Re];ft(Ne,ie,k),ae.add(Ne)}else ft(xe,ie,k),ae.add(xe)}),R.pop(),f=null,ae},this.compileAsync=function(A,V,ie=null){const ae=this.compile(A,V,ie);return new Promise(k=>{function xe(){if(ae.forEach(function(Re){te.get(Re).currentProgram.isReady()&&ae.delete(Re)}),ae.size===0){k(A);return}setTimeout(xe,10)}Q.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let En=null;function Wn(A){En&&En(A)}function Sc(){Ri.stop()}function yc(){Ri.start()}const Ri=new eh;Ri.setAnimationLoop(Wn),typeof self<"u"&&Ri.setContext(self),this.setAnimationLoop=function(A){En=A,se.setAnimationLoop(A),A===null?Ri.stop():Ri.start()},se.addEventListener("sessionstart",Sc),se.addEventListener("sessionend",yc),this.render=function(A,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(se.cameraAutoUpdate===!0&&se.updateCamera(V),V=se.getCamera()),A.isScene===!0&&A.onBeforeRender(M,A,V,O),f=Se.get(A,R.length),f.init(V),R.push(f),re.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),ce.setFromProjectionMatrix(re),E=this.localClippingEnabled,ve=he.init(this.clippingPlanes,E),g=pe.get(A,L.length),g.init(),L.push(g),se.enabled===!0&&se.isPresenting===!0){const xe=M.xr.getDepthSensingMesh();xe!==null&&Zr(xe,V,-1/0,M.sortObjects)}Zr(A,V,0,M.sortObjects),g.finish(),M.sortObjects===!0&&g.sort(be,Me),de=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,de&&Ce.addToRenderList(g,A),this.info.render.frame++,ve===!0&&he.beginShadows();const ie=f.state.shadowsArray;ge.render(ie,A,V),ve===!0&&he.endShadows(),this.info.autoReset===!0&&this.info.reset();const ae=g.opaque,k=g.transmissive;if(f.setupLights(),V.isArrayCamera){const xe=V.cameras;if(k.length>0)for(let Re=0,Ne=xe.length;Re<Ne;Re++){const Fe=xe[Re];Tc(ae,k,A,Fe)}de&&Ce.render(A);for(let Re=0,Ne=xe.length;Re<Ne;Re++){const Fe=xe[Re];Ec(g,A,Fe,Fe.viewport)}}else k.length>0&&Tc(ae,k,A,V),de&&Ce.render(A),Ec(g,A,V);O!==null&&(_.updateMultisampleRenderTarget(O),_.updateRenderTargetMipmap(O)),A.isScene===!0&&A.onAfterRender(M,A,V),pt.resetDefaultState(),w=-1,S=null,R.pop(),R.length>0?(f=R[R.length-1],ve===!0&&he.setGlobalState(M.clippingPlanes,f.state.camera)):f=null,L.pop(),L.length>0?g=L[L.length-1]:g=null};function Zr(A,V,ie,ae){if(A.visible===!1)return;if(A.layers.test(V.layers)){if(A.isGroup)ie=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(V);else if(A.isLight)f.pushLight(A),A.castShadow&&f.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||ce.intersectsSprite(A)){ae&&fe.setFromMatrixPosition(A.matrixWorld).applyMatrix4(re);const Re=W.update(A),Ne=A.material;Ne.visible&&g.push(A,Re,Ne,ie,fe.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||ce.intersectsObject(A))){const Re=W.update(A),Ne=A.material;if(ae&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),fe.copy(A.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),fe.copy(Re.boundingSphere.center)),fe.applyMatrix4(A.matrixWorld).applyMatrix4(re)),Array.isArray(Ne)){const Fe=Re.groups;for(let Ge=0,Xe=Fe.length;Ge<Xe;Ge++){const Oe=Fe[Ge],lt=Ne[Oe.materialIndex];lt&&lt.visible&&g.push(A,Re,lt,ie,fe.z,Oe)}}else Ne.visible&&g.push(A,Re,Ne,ie,fe.z,null)}}const xe=A.children;for(let Re=0,Ne=xe.length;Re<Ne;Re++)Zr(xe[Re],V,ie,ae)}function Ec(A,V,ie,ae){const k=A.opaque,xe=A.transmissive,Re=A.transparent;f.setupLightsView(ie),ve===!0&&he.setGlobalState(M.clippingPlanes,ie),ae&&j.viewport(I.copy(ae)),k.length>0&&wo(k,V,ie),xe.length>0&&wo(xe,V,ie),Re.length>0&&wo(Re,V,ie),j.buffers.depth.setTest(!0),j.buffers.depth.setMask(!0),j.buffers.color.setMask(!0),j.setPolygonOffset(!1)}function Tc(A,V,ie,ae){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[ae.id]===void 0&&(f.state.transmissionRenderTarget[ae.id]=new Xi(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float")?xo:li,minFilter:Hi,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace}));const xe=f.state.transmissionRenderTarget[ae.id],Re=ae.viewport||I;xe.setSize(Re.z,Re.w);const Ne=M.getRenderTarget();M.setRenderTarget(xe),M.getClearColor(U),H=M.getClearAlpha(),H<1&&M.setClearColor(16777215,.5),M.clear(),de&&Ce.render(ie);const Fe=M.toneMapping;M.toneMapping=Ti;const Ge=ae.viewport;if(ae.viewport!==void 0&&(ae.viewport=void 0),f.setupLightsView(ae),ve===!0&&he.setGlobalState(M.clippingPlanes,ae),wo(A,ie,ae),_.updateMultisampleRenderTarget(xe),_.updateRenderTargetMipmap(xe),Q.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let Oe=0,lt=V.length;Oe<lt;Oe++){const xt=V[Oe],Mt=xt.object,Qt=xt.geometry,ct=xt.material,Be=xt.group;if(ct.side===ii&&Mt.layers.test(ae.layers)){const Xn=ct.side;ct.side=Zt,ct.needsUpdate=!0,Ac(Mt,ie,ae,Qt,ct,Be),ct.side=Xn,ct.needsUpdate=!0,Xe=!0}}Xe===!0&&(_.updateMultisampleRenderTarget(xe),_.updateRenderTargetMipmap(xe))}M.setRenderTarget(Ne),M.setClearColor(U,H),Ge!==void 0&&(ae.viewport=Ge),M.toneMapping=Fe}function wo(A,V,ie){const ae=V.isScene===!0?V.overrideMaterial:null;for(let k=0,xe=A.length;k<xe;k++){const Re=A[k],Ne=Re.object,Fe=Re.geometry,Ge=ae===null?Re.material:ae,Xe=Re.group;Ne.layers.test(ie.layers)&&Ac(Ne,V,ie,Fe,Ge,Xe)}}function Ac(A,V,ie,ae,k,xe){A.onBeforeRender(M,V,ie,ae,k,xe),A.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),k.onBeforeRender(M,V,ie,ae,A,xe),k.transparent===!0&&k.side===ii&&k.forceSinglePass===!1?(k.side=Zt,k.needsUpdate=!0,M.renderBufferDirect(ie,V,ae,k,A,xe),k.side=Ci,k.needsUpdate=!0,M.renderBufferDirect(ie,V,ae,k,A,xe),k.side=ii):M.renderBufferDirect(ie,V,ae,k,A,xe),A.onAfterRender(M,V,ie,ae,k,xe)}function Co(A,V,ie){V.isScene!==!0&&(V=me);const ae=te.get(A),k=f.state.lights,xe=f.state.shadowsArray,Re=k.state.version,Ne=le.getParameters(A,k.state,xe,V,ie),Fe=le.getProgramCacheKey(Ne);let Ge=ae.programs;ae.environment=A.isMeshStandardMaterial?V.environment:null,ae.fog=V.fog,ae.envMap=(A.isMeshStandardMaterial?T:v).get(A.envMap||ae.environment),ae.envMapRotation=ae.environment!==null&&A.envMap===null?V.environmentRotation:A.envMapRotation,Ge===void 0&&(A.addEventListener("dispose",ke),Ge=new Map,ae.programs=Ge);let Xe=Ge.get(Fe);if(Xe!==void 0){if(ae.currentProgram===Xe&&ae.lightsStateVersion===Re)return Cc(A,Ne),Xe}else Ne.uniforms=le.getUniforms(A),A.onBeforeCompile(Ne,M),Xe=le.acquireProgram(Ne,Fe),Ge.set(Fe,Xe),ae.uniforms=Ne.uniforms;const Oe=ae.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Oe.clippingPlanes=he.uniform),Cc(A,Ne),ae.needsLights=Gh(A),ae.lightsStateVersion=Re,ae.needsLights&&(Oe.ambientLightColor.value=k.state.ambient,Oe.lightProbe.value=k.state.probe,Oe.directionalLights.value=k.state.directional,Oe.directionalLightShadows.value=k.state.directionalShadow,Oe.spotLights.value=k.state.spot,Oe.spotLightShadows.value=k.state.spotShadow,Oe.rectAreaLights.value=k.state.rectArea,Oe.ltc_1.value=k.state.rectAreaLTC1,Oe.ltc_2.value=k.state.rectAreaLTC2,Oe.pointLights.value=k.state.point,Oe.pointLightShadows.value=k.state.pointShadow,Oe.hemisphereLights.value=k.state.hemi,Oe.directionalShadowMap.value=k.state.directionalShadowMap,Oe.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Oe.spotShadowMap.value=k.state.spotShadowMap,Oe.spotLightMatrix.value=k.state.spotLightMatrix,Oe.spotLightMap.value=k.state.spotLightMap,Oe.pointShadowMap.value=k.state.pointShadowMap,Oe.pointShadowMatrix.value=k.state.pointShadowMatrix),ae.currentProgram=Xe,ae.uniformsList=null,Xe}function wc(A){if(A.uniformsList===null){const V=A.currentProgram.getUniforms();A.uniformsList=pr.seqWithValue(V.seq,A.uniforms)}return A.uniformsList}function Cc(A,V){const ie=te.get(A);ie.outputColorSpace=V.outputColorSpace,ie.batching=V.batching,ie.batchingColor=V.batchingColor,ie.instancing=V.instancing,ie.instancingColor=V.instancingColor,ie.instancingMorph=V.instancingMorph,ie.skinning=V.skinning,ie.morphTargets=V.morphTargets,ie.morphNormals=V.morphNormals,ie.morphColors=V.morphColors,ie.morphTargetsCount=V.morphTargetsCount,ie.numClippingPlanes=V.numClippingPlanes,ie.numIntersection=V.numClipIntersection,ie.vertexAlphas=V.vertexAlphas,ie.vertexTangents=V.vertexTangents,ie.toneMapping=V.toneMapping}function Vh(A,V,ie,ae,k){V.isScene!==!0&&(V=me),_.resetTextureUnits();const xe=V.fog,Re=ae.isMeshStandardMaterial?V.environment:null,Ne=O===null?M.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:Na,Fe=(ae.isMeshStandardMaterial?T:v).get(ae.envMap||Re),Ge=ae.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,Xe=!!ie.attributes.tangent&&(!!ae.normalMap||ae.anisotropy>0),Oe=!!ie.morphAttributes.position,lt=!!ie.morphAttributes.normal,xt=!!ie.morphAttributes.color;let Mt=Ti;ae.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(Mt=M.toneMapping);const Qt=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,ct=Qt!==void 0?Qt.length:0,Be=te.get(ae),Xn=f.state.lights;if(ve===!0&&(E===!0||A!==S)){const hn=A===S&&ae.id===w;he.setState(ae,A,hn)}let dt=!1;ae.version===Be.__version?(Be.needsLights&&Be.lightsStateVersion!==Xn.state.version||Be.outputColorSpace!==Ne||k.isBatchedMesh&&Be.batching===!1||!k.isBatchedMesh&&Be.batching===!0||k.isBatchedMesh&&Be.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Be.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Be.instancing===!1||!k.isInstancedMesh&&Be.instancing===!0||k.isSkinnedMesh&&Be.skinning===!1||!k.isSkinnedMesh&&Be.skinning===!0||k.isInstancedMesh&&Be.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Be.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Be.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Be.instancingMorph===!1&&k.morphTexture!==null||Be.envMap!==Fe||ae.fog===!0&&Be.fog!==xe||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==he.numPlanes||Be.numIntersection!==he.numIntersection)||Be.vertexAlphas!==Ge||Be.vertexTangents!==Xe||Be.morphTargets!==Oe||Be.morphNormals!==lt||Be.morphColors!==xt||Be.toneMapping!==Mt||Be.morphTargetsCount!==ct)&&(dt=!0):(dt=!0,Be.__version=ae.version);let Tn=Be.currentProgram;dt===!0&&(Tn=Co(ae,V,k));let ea=!1,ln=!1,Ha=!1;const St=Tn.getUniforms(),On=Be.uniforms;if(j.useProgram(Tn.program)&&(ea=!0,ln=!0,Ha=!0),ae.id!==w&&(w=ae.id,ln=!0),ea||S!==A){j.buffers.depth.getReversed()?(B.copy(A.projectionMatrix),Ip(B),Up(B),St.setValue(y,"projectionMatrix",B)):St.setValue(y,"projectionMatrix",A.projectionMatrix),St.setValue(y,"viewMatrix",A.matrixWorldInverse);const di=St.map.cameraPosition;di!==void 0&&di.setValue(y,$.setFromMatrixPosition(A.matrixWorld)),X.logarithmicDepthBuffer&&St.setValue(y,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(ae.isMeshPhongMaterial||ae.isMeshToonMaterial||ae.isMeshLambertMaterial||ae.isMeshBasicMaterial||ae.isMeshStandardMaterial||ae.isShaderMaterial)&&St.setValue(y,"isOrthographic",A.isOrthographicCamera===!0),S!==A&&(S=A,ln=!0,Ha=!0)}if(k.isSkinnedMesh){St.setOptional(y,k,"bindMatrix"),St.setOptional(y,k,"bindMatrixInverse");const hn=k.skeleton;hn&&(hn.boneTexture===null&&hn.computeBoneTexture(),St.setValue(y,"boneTexture",hn.boneTexture,_))}k.isBatchedMesh&&(St.setOptional(y,k,"batchingTexture"),St.setValue(y,"batchingTexture",k._matricesTexture,_),St.setOptional(y,k,"batchingIdTexture"),St.setValue(y,"batchingIdTexture",k._indirectTexture,_),St.setOptional(y,k,"batchingColorTexture"),k._colorsTexture!==null&&St.setValue(y,"batchingColorTexture",k._colorsTexture,_));const Va=ie.morphAttributes;if((Va.position!==void 0||Va.normal!==void 0||Va.color!==void 0)&&Ue.update(k,ie,Tn),(ln||Be.receiveShadow!==k.receiveShadow)&&(Be.receiveShadow=k.receiveShadow,St.setValue(y,"receiveShadow",k.receiveShadow)),ae.isMeshGouraudMaterial&&ae.envMap!==null&&(On.envMap.value=Fe,On.flipEnvMap.value=Fe.isCubeTexture&&Fe.isRenderTargetTexture===!1?-1:1),ae.isMeshStandardMaterial&&ae.envMap===null&&V.environment!==null&&(On.envMapIntensity.value=V.environmentIntensity),ln&&(St.setValue(y,"toneMappingExposure",M.toneMappingExposure),Be.needsLights&&kh(On,Ha),xe&&ae.fog===!0&&oe.refreshFogUniforms(On,xe),oe.refreshMaterialUniforms(On,ae,K,Y,f.state.transmissionRenderTarget[A.id]),pr.upload(y,wc(Be),On,_)),ae.isShaderMaterial&&ae.uniformsNeedUpdate===!0&&(pr.upload(y,wc(Be),On,_),ae.uniformsNeedUpdate=!1),ae.isSpriteMaterial&&St.setValue(y,"center",k.center),St.setValue(y,"modelViewMatrix",k.modelViewMatrix),St.setValue(y,"normalMatrix",k.normalMatrix),St.setValue(y,"modelMatrix",k.matrixWorld),ae.isShaderMaterial||ae.isRawShaderMaterial){const hn=ae.uniformsGroups;for(let di=0,ui=hn.length;di<ui;di++){const Rc=hn[di];z.update(Rc,Tn),z.bind(Rc,Tn)}}return Tn}function kh(A,V){A.ambientLightColor.needsUpdate=V,A.lightProbe.needsUpdate=V,A.directionalLights.needsUpdate=V,A.directionalLightShadows.needsUpdate=V,A.pointLights.needsUpdate=V,A.pointLightShadows.needsUpdate=V,A.spotLights.needsUpdate=V,A.spotLightShadows.needsUpdate=V,A.rectAreaLights.needsUpdate=V,A.hemisphereLights.needsUpdate=V}function Gh(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(A,V,ie){te.get(A.texture).__webglTexture=V,te.get(A.depthTexture).__webglTexture=ie;const ae=te.get(A);ae.__hasExternalTextures=!0,ae.__autoAllocateDepthBuffer=ie===void 0,ae.__autoAllocateDepthBuffer||Q.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ae.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,V){const ie=te.get(A);ie.__webglFramebuffer=V,ie.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(A,V=0,ie=0){O=A,D=V,P=ie;let ae=!0,k=null,xe=!1,Re=!1;if(A){const Fe=te.get(A);if(Fe.__useDefaultFramebuffer!==void 0)j.bindFramebuffer(y.FRAMEBUFFER,null),ae=!1;else if(Fe.__webglFramebuffer===void 0)_.setupRenderTarget(A);else if(Fe.__hasExternalTextures)_.rebindTextures(A,te.get(A.texture).__webglTexture,te.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Oe=A.depthTexture;if(Fe.__boundDepthTexture!==Oe){if(Oe!==null&&te.has(Oe)&&(A.width!==Oe.image.width||A.height!==Oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");_.setupDepthRenderbuffer(A)}}const Ge=A.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(Re=!0);const Xe=te.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Xe[V])?k=Xe[V][ie]:k=Xe[V],xe=!0):A.samples>0&&_.useMultisampledRTT(A)===!1?k=te.get(A).__webglMultisampledFramebuffer:Array.isArray(Xe)?k=Xe[ie]:k=Xe,I.copy(A.viewport),Z.copy(A.scissor),q=A.scissorTest}else I.copy(Pe).multiplyScalar(K).floor(),Z.copy(We).multiplyScalar(K).floor(),q=et;if(j.bindFramebuffer(y.FRAMEBUFFER,k)&&ae&&j.drawBuffers(A,k),j.viewport(I),j.scissor(Z),j.setScissorTest(q),xe){const Fe=te.get(A.texture);y.framebufferTexture2D(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_CUBE_MAP_POSITIVE_X+V,Fe.__webglTexture,ie)}else if(Re){const Fe=te.get(A.texture),Ge=V||0;y.framebufferTextureLayer(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,Fe.__webglTexture,ie||0,Ge)}w=-1},this.readRenderTargetPixels=function(A,V,ie,ae,k,xe,Re){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=te.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Re!==void 0&&(Ne=Ne[Re]),Ne){j.bindFramebuffer(y.FRAMEBUFFER,Ne);try{const Fe=A.texture,Ge=Fe.format,Xe=Fe.type;if(!X.textureFormatReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!X.textureTypeReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=A.width-ae&&ie>=0&&ie<=A.height-k&&y.readPixels(V,ie,ae,k,je.convert(Ge),je.convert(Xe),xe)}finally{const Fe=O!==null?te.get(O).__webglFramebuffer:null;j.bindFramebuffer(y.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(A,V,ie,ae,k,xe,Re){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=te.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Re!==void 0&&(Ne=Ne[Re]),Ne){const Fe=A.texture,Ge=Fe.format,Xe=Fe.type;if(!X.textureFormatReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!X.textureTypeReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=A.width-ae&&ie>=0&&ie<=A.height-k){j.bindFramebuffer(y.FRAMEBUFFER,Ne);const Oe=y.createBuffer();y.bindBuffer(y.PIXEL_PACK_BUFFER,Oe),y.bufferData(y.PIXEL_PACK_BUFFER,xe.byteLength,y.STREAM_READ),y.readPixels(V,ie,ae,k,je.convert(Ge),je.convert(Xe),0);const lt=O!==null?te.get(O).__webglFramebuffer:null;j.bindFramebuffer(y.FRAMEBUFFER,lt);const xt=y.fenceSync(y.SYNC_GPU_COMMANDS_COMPLETE,0);return y.flush(),await Dp(y,xt,4),y.bindBuffer(y.PIXEL_PACK_BUFFER,Oe),y.getBufferSubData(y.PIXEL_PACK_BUFFER,0,xe),y.deleteBuffer(Oe),y.deleteSync(xt),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,V=null,ie=0){A.isTexture!==!0&&(ao("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,A=arguments[1]);const ae=Math.pow(2,-ie),k=Math.floor(A.image.width*ae),xe=Math.floor(A.image.height*ae),Re=V!==null?V.x:0,Ne=V!==null?V.y:0;_.setTexture2D(A,0),y.copyTexSubImage2D(y.TEXTURE_2D,ie,0,0,Re,Ne,k,xe),j.unbindTexture()},this.copyTextureToTexture=function(A,V,ie=null,ae=null,k=0){A.isTexture!==!0&&(ao("WebGLRenderer: copyTextureToTexture function signature has changed."),ae=arguments[0]||null,A=arguments[1],V=arguments[2],k=arguments[3]||0,ie=null);let xe,Re,Ne,Fe,Ge,Xe,Oe,lt,xt;const Mt=A.isCompressedTexture?A.mipmaps[k]:A.image;ie!==null?(xe=ie.max.x-ie.min.x,Re=ie.max.y-ie.min.y,Ne=ie.isBox3?ie.max.z-ie.min.z:1,Fe=ie.min.x,Ge=ie.min.y,Xe=ie.isBox3?ie.min.z:0):(xe=Mt.width,Re=Mt.height,Ne=Mt.depth||1,Fe=0,Ge=0,Xe=0),ae!==null?(Oe=ae.x,lt=ae.y,xt=ae.z):(Oe=0,lt=0,xt=0);const Qt=je.convert(V.format),ct=je.convert(V.type);let Be;V.isData3DTexture?(_.setTexture3D(V,0),Be=y.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(_.setTexture2DArray(V,0),Be=y.TEXTURE_2D_ARRAY):(_.setTexture2D(V,0),Be=y.TEXTURE_2D),y.pixelStorei(y.UNPACK_FLIP_Y_WEBGL,V.flipY),y.pixelStorei(y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),y.pixelStorei(y.UNPACK_ALIGNMENT,V.unpackAlignment);const Xn=y.getParameter(y.UNPACK_ROW_LENGTH),dt=y.getParameter(y.UNPACK_IMAGE_HEIGHT),Tn=y.getParameter(y.UNPACK_SKIP_PIXELS),ea=y.getParameter(y.UNPACK_SKIP_ROWS),ln=y.getParameter(y.UNPACK_SKIP_IMAGES);y.pixelStorei(y.UNPACK_ROW_LENGTH,Mt.width),y.pixelStorei(y.UNPACK_IMAGE_HEIGHT,Mt.height),y.pixelStorei(y.UNPACK_SKIP_PIXELS,Fe),y.pixelStorei(y.UNPACK_SKIP_ROWS,Ge),y.pixelStorei(y.UNPACK_SKIP_IMAGES,Xe);const Ha=A.isDataArrayTexture||A.isData3DTexture,St=V.isDataArrayTexture||V.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){const On=te.get(A),Va=te.get(V),hn=te.get(On.__renderTarget),di=te.get(Va.__renderTarget);j.bindFramebuffer(y.READ_FRAMEBUFFER,hn.__webglFramebuffer),j.bindFramebuffer(y.DRAW_FRAMEBUFFER,di.__webglFramebuffer);for(let ui=0;ui<Ne;ui++)Ha&&y.framebufferTextureLayer(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,te.get(A).__webglTexture,k,Xe+ui),A.isDepthTexture?(St&&y.framebufferTextureLayer(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,te.get(V).__webglTexture,k,xt+ui),y.blitFramebuffer(Fe,Ge,xe,Re,Oe,lt,xe,Re,y.DEPTH_BUFFER_BIT,y.NEAREST)):St?y.copyTexSubImage3D(Be,k,Oe,lt,xt+ui,Fe,Ge,xe,Re):y.copyTexSubImage2D(Be,k,Oe,lt,xt+ui,Fe,Ge,xe,Re);j.bindFramebuffer(y.READ_FRAMEBUFFER,null),j.bindFramebuffer(y.DRAW_FRAMEBUFFER,null)}else St?A.isDataTexture||A.isData3DTexture?y.texSubImage3D(Be,k,Oe,lt,xt,xe,Re,Ne,Qt,ct,Mt.data):V.isCompressedArrayTexture?y.compressedTexSubImage3D(Be,k,Oe,lt,xt,xe,Re,Ne,Qt,Mt.data):y.texSubImage3D(Be,k,Oe,lt,xt,xe,Re,Ne,Qt,ct,Mt):A.isDataTexture?y.texSubImage2D(y.TEXTURE_2D,k,Oe,lt,xe,Re,Qt,ct,Mt.data):A.isCompressedTexture?y.compressedTexSubImage2D(y.TEXTURE_2D,k,Oe,lt,Mt.width,Mt.height,Qt,Mt.data):y.texSubImage2D(y.TEXTURE_2D,k,Oe,lt,xe,Re,Qt,ct,Mt);y.pixelStorei(y.UNPACK_ROW_LENGTH,Xn),y.pixelStorei(y.UNPACK_IMAGE_HEIGHT,dt),y.pixelStorei(y.UNPACK_SKIP_PIXELS,Tn),y.pixelStorei(y.UNPACK_SKIP_ROWS,ea),y.pixelStorei(y.UNPACK_SKIP_IMAGES,ln),k===0&&V.generateMipmaps&&y.generateMipmap(Be),j.unbindTexture()},this.copyTextureToTexture3D=function(A,V,ie=null,ae=null,k=0){return A.isTexture!==!0&&(ao("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ie=arguments[0]||null,ae=arguments[1]||null,A=arguments[2],V=arguments[3],k=arguments[4]||0),ao('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,V,ie,ae,k)},this.initRenderTarget=function(A){te.get(A).__webglFramebuffer===void 0&&_.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?_.setTextureCube(A,0):A.isData3DTexture?_.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?_.setTexture2DArray(A,0):_.setTexture2D(A,0),j.unbindTexture()},this.resetState=function(){D=0,P=0,O=null,j.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorspace=st._getDrawingBufferColorSpace(e),n.unpackColorSpace=st._getUnpackColorSpace()}}class Gb extends Ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jn,this.environmentIntensity=1,this.environmentRotation=new jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}class jb extends Jt{constructor(e=null,n=1,i=1,a,o,r,s,l,d=Kt,h=Kt,u,p){super(null,r,s,l,d,h,a,o,u,p),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class sh extends Fa{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Od=new At,Nl=new cc,tr=new Br,nr=new J;class qb extends Ht{constructor(e=new qn,n=new sh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,n){const i=this.geometry,a=this.matrixWorld,o=e.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),tr.copy(i.boundingSphere),tr.applyMatrix4(a),tr.radius+=o,e.ray.intersectsSphere(tr)===!1)return;Od.copy(a).invert(),Nl.copy(e.ray).applyMatrix4(Od);const s=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=s*s,d=i.index,u=i.attributes.position;if(d!==null){const p=Math.max(0,r.start),m=Math.min(d.count,r.start+r.count);for(let b=p,x=m;b<x;b++){const g=d.getX(b);nr.fromBufferAttribute(u,g),zd(nr,g,l,a,e,n,this)}}else{const p=Math.max(0,r.start),m=Math.min(u.count,r.start+r.count);for(let b=p,x=m;b<x;b++)nr.fromBufferAttribute(u,b),zd(nr,b,l,a,e,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const a=n[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=a.length;o<r;o++){const s=a[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=o}}}}}function zd(t,e,n,i,a,o,r){const s=Nl.distanceSqToPoint(t);if(s<n){const l=new J;Nl.closestPointToPoint(t,l),l.applyMatrix4(i);const d=a.ray.origin.distanceTo(l);if(d<a.near||d>a.far)return;o.push({distance:d,distanceToRay:Math.sqrt(s),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}class fo extends qn{constructor(e=1,n=32,i=16,a=0,o=Math.PI*2,r=0,s=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:a,phiLength:o,thetaStart:r,thetaLength:s},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const l=Math.min(r+s,Math.PI);let d=0;const h=[],u=new J,p=new J,m=[],b=[],x=[],g=[];for(let f=0;f<=i;f++){const L=[],R=f/i;let M=0;f===0&&r===0?M=.5/n:f===i&&l===Math.PI&&(M=-.5/n);for(let F=0;F<=n;F++){const D=F/n;u.x=-e*Math.cos(a+D*o)*Math.sin(r+R*s),u.y=e*Math.cos(r+R*s),u.z=e*Math.sin(a+D*o)*Math.sin(r+R*s),b.push(u.x,u.y,u.z),p.copy(u).normalize(),x.push(p.x,p.y,p.z),g.push(D+M,1-R),L.push(d++)}h.push(L)}for(let f=0;f<i;f++)for(let L=0;L<n;L++){const R=h[f][L+1],M=h[f][L],F=h[f+1][L],D=h[f+1][L+1];(f!==0||r>0)&&m.push(R,M,D),(f!==i-1||l<Math.PI)&&m.push(M,F,D)}this.setIndex(m),this.setAttribute("position",new kn(b,3)),this.setAttribute("normal",new kn(x,3)),this.setAttribute("uv",new kn(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fo(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Bd extends Fa{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hu,this.normalScale=new Ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=nc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class lh extends Ht{constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new ot(e),this.intensity=n}dispose(){}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(n.object.target=this.target.uuid),n}}const Rs=new At,$d=new J,Hd=new J;class Wb{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ze(512,512),this.map=null,this.mapPass=null,this.matrix=new At,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new dc,this._frameExtents=new Ze(1,1),this._viewportCount=1,this._viewports=[new wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera,i=this.matrix;$d.setFromMatrixPosition(e.matrixWorld),n.position.copy($d),Hd.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(Hd),n.updateMatrixWorld(),Rs.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Rs),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Rs)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Xb extends Wb{constructor(){super(new th(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Yb extends lh{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.target=new Ht,this.shadow=new Xb}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Zb extends lh{constructor(e,n){super(e,n),this.isAmbientLight=!0,this.type="AmbientLight"}}class Kb{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Vd(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const n=Vd();e=(n-this.oldTime)/1e3,this.oldTime=n,this.elapsedTime+=e}return e}}function Vd(){return performance.now()}class kd{constructor(e=1,n=0,i=0){return this.radius=e,this.phi=n,this.theta=i,this}set(e,n,i){return this.radius=e,this.phi=n,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,n,i){return this.radius=Math.sqrt(e*e+n*n+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Yt(n/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Jb extends Ji{constructor(e,n=null){super(),this.object=e,this.domElement=n,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:tc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=tc);const Gd={type:"change"},hc={type:"start"},ch={type:"end"},ir=new cc,jd=new Mi,Qb=Math.cos(70*Pp.DEG2RAD),Lt=new J,tn=2*Math.PI,bt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ps=1e-6;class e_ extends Jb{constructor(e,n=null){super(e,n),this.state=bt.NONE,this.enabled=!0,this.target=new J,this.cursor=new J,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ma.ROTATE,MIDDLE:Ma.DOLLY,RIGHT:Ma.PAN},this.touches={ONE:ba.ROTATE,TWO:ba.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new J,this._lastQuaternion=new Yi,this._lastTargetPosition=new J,this._quat=new Yi().setFromUnitVectors(e.up,new J(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new kd,this._sphericalDelta=new kd,this._scale=1,this._panOffset=new J,this._rotateStart=new Ze,this._rotateEnd=new Ze,this._rotateDelta=new Ze,this._panStart=new Ze,this._panEnd=new Ze,this._panDelta=new Ze,this._dollyStart=new Ze,this._dollyEnd=new Ze,this._dollyDelta=new Ze,this._dollyDirection=new J,this._mouse=new Ze,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=n_.bind(this),this._onPointerDown=t_.bind(this),this._onPointerUp=i_.bind(this),this._onContextMenu=d_.bind(this),this._onMouseWheel=r_.bind(this),this._onKeyDown=s_.bind(this),this._onTouchStart=l_.bind(this),this._onTouchMove=c_.bind(this),this._onMouseDown=a_.bind(this),this._onMouseMove=o_.bind(this),this._interceptControlDown=u_.bind(this),this._interceptControlUp=h_.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Gd),this.update(),this.state=bt.NONE}update(e=null){const n=this.object.position;Lt.copy(n).sub(this.target),Lt.applyQuaternion(this._quat),this._spherical.setFromVector3(Lt),this.autoRotate&&this.state===bt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,a=this.maxAzimuthAngle;isFinite(i)&&isFinite(a)&&(i<-Math.PI?i+=tn:i>Math.PI&&(i-=tn),a<-Math.PI?a+=tn:a>Math.PI&&(a-=tn),i<=a?this._spherical.theta=Math.max(i,Math.min(a,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+a)/2?Math.max(i,this._spherical.theta):Math.min(a,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=r!=this._spherical.radius}if(Lt.setFromSpherical(this._spherical),Lt.applyQuaternion(this._quatInverse),n.copy(this.target).add(Lt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){const s=Lt.length();r=this._clampDistance(s*this._scale);const l=s-r;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),o=!!l}else if(this.object.isOrthographicCamera){const s=new J(this._mouse.x,this._mouse.y,0);s.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=l!==this.object.zoom;const d=new J(this._mouse.x,this._mouse.y,0);d.unproject(this.object),this.object.position.sub(d).add(s),this.object.updateMatrixWorld(),r=Lt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(ir.origin.copy(this.object.position),ir.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ir.direction))<Qb?this.object.lookAt(this.target):(jd.setFromNormalAndCoplanarPoint(this.object.up,this.target),ir.intersectPlane(jd,this.target))))}else if(this.object.isOrthographicCamera){const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>Ps||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ps||this._lastTargetPosition.distanceToSquared(this.target)>Ps?(this.dispatchEvent(Gd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?tn/60*this.autoRotateSpeed*e:tn/60/60*this.autoRotateSpeed}_getZoomScale(e){const n=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*n)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,n){Lt.setFromMatrixColumn(n,0),Lt.multiplyScalar(-e),this._panOffset.add(Lt)}_panUp(e,n){this.screenSpacePanning===!0?Lt.setFromMatrixColumn(n,1):(Lt.setFromMatrixColumn(n,0),Lt.crossVectors(this.object.up,Lt)),Lt.multiplyScalar(e),this._panOffset.add(Lt)}_pan(e,n){const i=this.domElement;if(this.object.isPerspectiveCamera){const a=this.object.position;Lt.copy(a).sub(this.target);let o=Lt.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*o/i.clientHeight,this.object.matrix),this._panUp(2*n*o/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(n*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,n){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),a=e-i.left,o=n-i.top,r=i.width,s=i.height;this._mouse.x=a/r*2-1,this._mouse.y=-(o/s)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const n=this.domElement;this._rotateLeft(tn*this._rotateDelta.x/n.clientHeight),this._rotateUp(tn*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let n=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(tn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),n=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-tn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),n=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(tn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),n=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-tn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),n=!0;break}n&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),a=.5*(e.pageY+n.y);this._rotateStart.set(i,a)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),a=.5*(e.pageY+n.y);this._panStart.set(i,a)}}_handleTouchStartDolly(e){const n=this._getSecondPointerPosition(e),i=e.pageX-n.x,a=e.pageY-n.y,o=Math.sqrt(i*i+a*a);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),a=.5*(e.pageX+i.x),o=.5*(e.pageY+i.y);this._rotateEnd.set(a,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const n=this.domElement;this._rotateLeft(tn*this._rotateDelta.x/n.clientHeight),this._rotateUp(tn*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),a=.5*(e.pageY+n.y);this._panEnd.set(i,a)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const n=this._getSecondPointerPosition(e),i=e.pageX-n.x,a=e.pageY-n.y,o=Math.sqrt(i*i+a*a);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const r=(e.pageX+n.x)*.5,s=(e.pageY+n.y)*.5;this._updateZoomParameters(r,s)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==e.pointerId){this._pointers.splice(n,1);return}}_isTrackingPointer(e){for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==e.pointerId)return!0;return!1}_trackPointer(e){let n=this._pointerPositions[e.pointerId];n===void 0&&(n=new Ze,this._pointerPositions[e.pointerId]=n),n.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const n=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[n]}_customWheelEvent(e){const n=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(n){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function t_(t){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(t.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(t)&&(this._addPointer(t),t.pointerType==="touch"?this._onTouchStart(t):this._onMouseDown(t)))}function n_(t){this.enabled!==!1&&(t.pointerType==="touch"?this._onTouchMove(t):this._onMouseMove(t))}function i_(t){switch(this._removePointer(t),this._pointers.length){case 0:this.domElement.releasePointerCapture(t.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(ch),this.state=bt.NONE;break;case 1:const e=this._pointers[0],n=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:n.x,pageY:n.y});break}}function a_(t){let e;switch(t.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Ma.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(t),this.state=bt.DOLLY;break;case Ma.ROTATE:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=bt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=bt.ROTATE}break;case Ma.PAN:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=bt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=bt.PAN}break;default:this.state=bt.NONE}this.state!==bt.NONE&&this.dispatchEvent(hc)}function o_(t){switch(this.state){case bt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(t);break;case bt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(t);break;case bt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(t);break}}function r_(t){this.enabled===!1||this.enableZoom===!1||this.state!==bt.NONE||(t.preventDefault(),this.dispatchEvent(hc),this._handleMouseWheel(this._customWheelEvent(t)),this.dispatchEvent(ch))}function s_(t){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(t)}function l_(t){switch(this._trackPointer(t),this._pointers.length){case 1:switch(this.touches.ONE){case ba.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(t),this.state=bt.TOUCH_ROTATE;break;case ba.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(t),this.state=bt.TOUCH_PAN;break;default:this.state=bt.NONE}break;case 2:switch(this.touches.TWO){case ba.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(t),this.state=bt.TOUCH_DOLLY_PAN;break;case ba.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(t),this.state=bt.TOUCH_DOLLY_ROTATE;break;default:this.state=bt.NONE}break;default:this.state=bt.NONE}this.state!==bt.NONE&&this.dispatchEvent(hc)}function c_(t){switch(this._trackPointer(t),this.state){case bt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(t),this.update();break;case bt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(t),this.update();break;case bt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(t),this.update();break;case bt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(t),this.update();break;default:this.state=bt.NONE}}function d_(t){this.enabled!==!1&&t.preventDefault()}function u_(t){t.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function h_(t){t.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const ro=t=>Math.round(240+t*220);function un(t,e=[]){return t.contorno(c.tinta),t}function Fl(t,e,n=64){const i=n,a=60,o=new De(i+2,a+2),r=1;o.rect(r+5,28,i-10,28,e),o.rect(r+5,52,i-10,4,Ro[e]),o.rect(r+i-9,28,4,28,Ro[e]),o.poligono([[r+10,2],[r+i-10,2],[r+i,30],[r,30]],t);for(let l=7;l<30;l+=5)o.linea(r+2+(30-l)*.33,l,r+i-2-(30-l)*.33,l,Ro[t]);o.linea(r+11,3,r+i-11,3,cu[t]),o.rect(r,29,i,2,Ro[t]),o.rect(r+i-22,0,7,9,c.piedra),o.rect(r+i-22,0,7,2,c.niebla);const s=r+Math.round(i/2)-5;o.rect(s,38,10,18,c.corteza),o.rect(s+1,39,8,17,c.madera),o.px(s+7,47,c.oro);for(const l of[r+11,r+i-22])o.rect(l,36,11,10,c.madera),o.rect(l+1,37,9,8,c.limon),o.rect(l+5,37,1,8,c.madera),o.rect(l+1,40,9,1,c.madera);return un(o)}function f_(){const t=Fl(c.granate,c.maderaClara,72),e=new De(t.w+14,t.h);return e.pegar(t,0,0),e.rect(t.w-2,30,14,2,c.corteza),e.rect(t.w+2,32,10,10,c.madera),e.rect(t.w+4,34,5,6,c.oro),e.rect(t.w+9,35,1,3,c.oro),e.rect(t.w+4,34,5,1,c.hueso),e.contorno(c.tinta),e}function p_(){const t=new De(100,86);t.rect(8,40,84,42,c.hueso),t.rect(8,76,84,6,c.niebla),t.poligono([[14,18],[86,18],[96,42],[4,42]],c.azulMarina);for(let e=23;e<42;e+=5)t.linea(6,e,94,e,c.noche);t.rect(4,41,92,2,c.noche);for(const e of[16,34,58,76])t.rect(e,50,9,10,c.noche),t.rect(e+1,51,7,8,c.mar);return t.rect(44,56,12,26,c.azulMarina),t.rect(45,57,10,25,c.noche),t.rect(49,0,2,20,c.piedra),t.rect(51,1,16,10,c.azulMarina),t.rect(57,4,4,4,c.hueso),un(t)}function m_(){const t=new De(90,70);t.rect(2,58,86,10,c.piedra),t.rect(6,54,78,5,c.niebla),t.poligono([[8,20],[45,2],[82,20]],c.niebla),t.rect(6,20,78,6,c.hueso);for(const e of[10,28,56,74])t.rect(e,26,7,28,c.hueso),t.rect(e+5,26,2,28,c.niebla);return t.rect(38,30,14,24,c.tinta),t.px(44,12,c.oro),t.px(45,12,c.oro),un(t)}function g_(t){const e=new De(46,54);e.rect(20,38,6,15,c.corteza),e.rect(20,38,2,15,c.madera);const n=[[23,12,9],[13,20,9],[33,20,9],[18,29,9],[29,29,9]];t()<.5&&n.push([23,22,10]);for(const[i,a,o]of n.sort((r,s)=>r[1]-s[1])){const r=(t()-.5)*2;e.elipse(i+r,a,o,o*.9,c.selva),e.elipse(i+r-1,a-1.5,o-2,o*.9-2.5,c.hoja)}return un(e)}function Ls(t){const e=new De(44,58),n=t()<.5?1:-1;for(let o=56;o>18;o--){const r=22+Math.round(Math.sin((56-o)/16)*5*n);e.rect(r-2,o,4,1,o%4===0?c.madera:c.maderaClara)}const i=22+Math.round(Math.sin(38/16)*5*n),a=18;for(const[o,r]of[[-20,6],[20,6],[-14,-8],[14,-8],[0,-12],[-8,12],[8,12]])e.poligono([[i,a-1],[i+o,a+r],[i+o*.6,a+r+4]],c.hoja),e.linea(i,a,i+o*.9,a+r*.9,c.brote);return e.rect(i-2,a+1,4,3,c.corteza),un(e)}function v_(){const t=new De(34,52);t.rect(15,42,4,10,c.corteza);for(const[e,n,i]of[[30,16,14],[18,12,14],[6,8,13]])t.poligono([[17-n,e+i],[17,e],[17+n,e+i]],c.selva),t.poligono([[17,e],[17+n,e+i],[19,e+i]],c.hoja),t.poligono([[17-n*.45,e+i*.45],[17,e],[17+n*.45,e+i*.45]],c.hueso);return un(t)}function b_(){const t=new De(20,30);return t.rect(8,2,5,27,c.hoja),t.rect(9,2,1,27,c.brote),t.rect(2,10,4,10,c.hoja),t.rect(2,18,7,3,c.hoja),t.rect(15,6,4,9,c.hoja),t.rect(12,13,7,3,c.hoja),t.px(10,1,c.coral),un(t)}function Ds(t){const e=new De(t?30:18,t?20:12);return e.elipse(e.w/2,e.h/2+1,e.w/2-1,e.h/2-1,c.piedra),e.elipse(e.w/2-2,e.h/2-1,e.w/3,e.h/4,c.niebla),un(e)}function __(t){const e=new De(14,36),n=t?16:30;return e.rect(2,34-n,10,n,c.hueso),e.rect(9,34-n,3,n,c.niebla),e.rect(0,33,14,3,c.piedra),t||e.rect(0,2,14,3,c.niebla),un(e)}function x_(){const t=new De(12,14);return t.rect(1,1,10,12,c.madera),t.rect(1,3,10,1,c.corteza),t.rect(1,10,10,1,c.corteza),t.rect(3,1,2,12,c.maderaClara),un(t)}function M_(){const t=new De(10,38);return t.rect(4,8,2,29,c.tinta),t.rect(2,2,6,7,c.noche),t.rect(3,3,4,5,c.limon),un(t)}function S_(t){const e=new De(46,34);e.poligono([[2,32],[23,2],[44,32]],c.arena);for(let n=0;n<4;n++)e.poligono([[2+n*11,32],[23,2],[7+n*11,32]],t);return e.poligono([[18,32],[23,18],[28,32]],c.corteza),un(e)}function y_(){const t=new De(200,130);t.poligono([[0,128],[70,20],[130,20],[200,128]],c.piedra),t.poligono([[100,20],[130,20],[200,128],[110,128]],c.sombraVioleta),t.elipse(100,22,32,8,c.granate),t.elipse(100,22,24,5,c.naranja),t.elipse(97,21,10,2,c.limon);for(const[e,n]of[[88,-1],[112,1],[100,.3]]){let i=e;for(let a=26;a<120;a++)i+=n*.45+Math.sin(a/7)*.6,t.rect(Math.round(i),a,3,1,a<70?c.naranja:c.rojo)}for(const[e,n,i]of[[96,10,8],[108,4,6],[90,2,5]])t.elipse(e,n,i,i*.8,c.niebla);return un(t)}let E_=null;const T_=()=>E_??=ql[0].dibujar(),Ka=new Map;function wr(t){const e=Ka.get(t.id);if(e)return e;const n=ro(t.radio),i=n/2,a=Vr(t.id),o=Un(t.id*15485863+11),r=(M,F)=>Math.hypot(M,F)/(i*a(Math.atan2(F,M))),s=[],l=(M,F,D,P)=>r(M,F)<P&&s.every(O=>Math.hypot(O.x-M,(O.y-F)*1.4)>O.huella+D),d=(M,F,D=.8,P=0,O,w=F*.8)=>{for(let S=0;S<80;S++){let I,Z;if(O){const q=o()*Math.PI*2,U=o()*O[2];I=O[0]+Math.cos(q)*U,Z=O[1]+Math.sin(q)*U*.7}else{const q=o()*Math.PI*2,U=(P+Math.sqrt(o())*(D-P))*i*a(q);I=Math.cos(q)*U,Z=Math.sin(q)*U}if(l(I,Z,F,D)){const q={x:Math.round(I),y:Math.round(Z),sprite:M,sombra:w,huella:F};return s.push(q),q}}return null},h=t.bioma,u=Math.PI*i*i,p=[],m={D:n,objetos:s,sitios:[],caminos:p};if(h!=="flotante"){const M=.5+o()*1.4;let F=0;for(;r(Math.cos(M)*F,Math.sin(M)*F)<.93;)F+=2;const D=Math.cos(M)*F,P=Math.sin(M)*F,O=60+Math.round(o()*30);m.muelle={x:D,y:P,ang:M,largo:O};const w=D+Math.cos(M)*O*.7+22,S=P+Math.sin(M)*O*.7+14;s.push({x:Math.round(w),y:Math.round(S),sprite:T_(),sombra:0,huella:0})}const b={tropical:2+Math.floor(t.radio*1.3),ciudad:4+Math.floor(t.radio*2.6),nevada:1+Math.floor(t.radio*.8),desierto:1+Math.floor(t.radio*.6),volcanica:t.radio>1.4?1:0,ruinas:0,flotante:0}[h],x=m.muelle?[m.muelle.x*.45,m.muelle.y*.45]:[0,0],g=50+b*14,f=[],L=[c.rojo,c.naranja,c.granate,c.madera,c.azulMarina];if(t.especial==="base"){const M=d(p_(),52,.6,0,[x[0],x[1]-30,60]);M&&f.push([M.x,M.y])}if(t.especial==="taberna"){const M=d(f_(),42,.65,0,[...x,g]);M&&f.push([M.x,M.y])}for(let M=0;M<b;M++){const F=h==="desierto"?S_(o()<.5?c.rojo:c.azulMarina):h==="nevada"?Fl(c.hueso,c.maderaClara):Fl(L[Math.floor(o()*L.length)],h==="ciudad"?c.hueso:c.pergamino),D=d(F,h==="desierto"?28:42,.72,0,[...x,g]);D&&(f.push([D.x,D.y]),o()<.6&&d(x_(),6,.8,0,[D.x+30,D.y+4,10],0))}if(h==="ciudad"||b>=3)for(let M=0;M<2;M++)d(M_(),5,.75,0,[...x,g*.6],0);for(const[M,F]of f)p.push([[M,F+2],[M,F+14],[x[0],x[1]]]);if(m.muelle&&f.length&&p.push([[x[0],x[1]],[m.muelle.x,m.muelle.y]]),h==="volcanica"){const M=Math.round(-x[0]*.5),F=Math.round(-x[1]*.5+50);s.push({x:M,y:F,sprite:y_(),sombra:0,huella:90});for(const D of[40,80])s.push({x:M,y:F-D,sprite:new De(1,1),sombra:0,huella:90-D*.5});for(let D=0;D<u/18e3;D++)d(Ds(o()<.4),10,.88)}if((h==="ruinas"||h==="flotante")&&(d(m_(),46,.45),h==="ruinas"))for(let M=0;M<3+t.radio*1.5;M++)d(__(o()<.6),7,.85);if(h==="desierto"){const M=-x[0]*.6,F=-x[1]*.6;m.agua={x:M,y:F,rx:34+t.radio*8,ry:20+t.radio*5},s.push({x:Math.round(M),y:Math.round(F),sprite:new De(1,1),sombra:0,huella:m.agua.rx});for(let D=0;D<3;D++)d(Ls(o),9,.9,0,[M,F,m.agua.rx+20]);for(let D=0;D<u/14e3;D++)d(b_(),7,.88);for(let D=0;D<u/2e4;D++)d(Ds(!1),8,.88)}const R={tropical:u/13e3,ciudad:u/3e4,nevada:u/14e3,desierto:0,volcanica:u/6e4,ruinas:u/15e3,flotante:u/14e3}[h];for(let M=0;M<R;M++){const F=h==="nevada"?v_():h==="tropical"&&o()<.25?Ls(o):g_(o);d(F,19,h==="tropical"?.88:.86,0)}if(h==="tropical"||h==="ruinas")for(let M=0;M<u/3e4;M++)d(Ls(o),9,.95,.82);for(let M=0;M<u/6e4;M++)d(Ds(!1),8,.92,.75);for(let M=0;M<500&&m.sitios.length<40;M++){const F=M<250,D=o()*Math.PI*2,P=F?Math.sqrt(o())*g:Math.sqrt(o())*i*.8,O=(F?x[0]:0)+Math.cos(D)*P,w=(F?x[1]:0)+Math.sin(D)*P*.8;r(O,w)<.82&&s.every(S=>Math.hypot(S.x-O,(S.y-w)*1.6)>S.huella*.9+8)&&m.sitios.every(([S,I])=>Math.hypot(S-O,I-w)>18)&&m.sitios.push([Math.round(O),Math.round(w)])}return m.sitios.length||m.sitios.push([0,0]),Ka.set(t.id,m),Ka.size>300&&Ka.delete(Ka.keys().next().value),m}function A_(t){const e=wr(t),n=e.D/2,i=Math.round(e.D/Vi)&-2,a=i/2,o=Vr(t.id),r=new De(i,i);Un(t.id*31+5);const s=t.bioma,l={tropical:[c.arena,c.hoja,c.selva],nevada:[c.niebla,c.hueso,c.espuma],volcanica:[c.sombraVioleta,c.piedra,c.sombraVioleta],desierto:[c.pergamino,c.arena,c.maderaClara],flotante:[c.hueso,c.hoja,c.selva],ciudad:[c.arena,c.hoja,c.selva],ruinas:[c.arena,c.hoja,c.selva]}[s],d=16/n;for(let u=0;u<i;u++)for(let p=0;p<i;p++){const m=p+.5-a,b=u+.5-a,x=Math.hypot(m,b)/(n*o(Math.atan2(b,m)));x<1-d?r.px(p,u,l[1]):x<1?r.px(p,u,l[0]):s==="flotante"&&x<1.1&&r.px(p,u,c.hueso)}const h=s==="desierto"?c.maderaClara:s==="nevada"?c.niebla:s==="volcanica"?c.sombraVioleta:c.arena;for(const u of e.caminos)for(let p=0;p+1<u.length;p++){const[m,b]=u[p],[x,g]=u[p+1],f=Math.ceil(Math.hypot(x-m,g-b));for(let L=0;L<=f;L++){const R=a+m+(x-m)*(L/f),M=a+b+(g-b)*(L/f);r.elipse(R,M,4.5,3.5,h)}}if(e.agua){const u=e.agua;r.elipse(a+u.x,a+u.y,u.rx+3,u.ry+3,c.arena),r.elipse(a+u.x,a+u.y,u.rx,u.ry,c.mar),r.elipse(a+u.x-u.rx*.2,a+u.y-u.ry*.25,u.rx*.45,u.ry*.35,c.bajio)}if(e.muelle){const u=e.muelle;for(let p=-6;p<u.largo;p++){const m=a+u.x+Math.cos(u.ang)*p,b=a+u.y+Math.sin(u.ang)*p;r.elipse(m,b,5,5,p%6===0?c.corteza:c.madera)}}return r}const Vi=.74;function Vr(t){const e=Un(t*104729+3),n=[2,3,4,6].map(i=>({k:i,a:e()*.16/(i/2),f:e()*Math.PI*2}));return i=>1+n.reduce((a,o)=>a+o.a*Math.sin(o.k*i+o.f),0)}const w_={tropical:[c.arena,c.hoja,c.selva],nevada:[c.niebla,c.hueso,c.espuma],volcanica:[c.sombraVioleta,c.piedra,c.sombraVioleta],desierto:[c.pergamino,c.arena,c.maderaClara],flotante:[c.hueso,c.hoja,c.selva],ciudad:[c.arena,c.hoja,c.selva],ruinas:[c.arena,c.hoja,c.selva]};function C_(t,e){const n=new De(e,e),i=Vr(t.id),a=e/2,o=e/2*Vi,[r,s]=w_[t.bioma],l=Math.max(.06,1.6/o);for(let d=0;d<e;d++)for(let h=0;h<e;h++){const u=h+.5-a,p=d+.5-a,m=Math.hypot(u,p)/(o*i(Math.atan2(p,u)));m<1-l?n.px(h,d,s):m<1?n.px(h,d,r):t.bioma==="flotante"&&m<1.12&&n.px(h,d,c.hueso)}return n}const qd=new WeakMap,Wd=new WeakMap;function R_(t){let e=Wd.get(t);return e||(e=fc(t.grueso(c.tinta)),Wd.set(t,e)),e}function fc(t){let e=qd.get(t);return e||(e=document.createElement("canvas"),e.width=t.w,e.height=t.h,e.getContext("2d").putImageData(new ImageData(t.aRGBA(),t.w,t.h),0,0),qd.set(t,e)),e}const Ja=new Map;function P_(t,e){const n=Math.min(256,Math.max(16,2**Math.ceil(Math.log2(Math.max(16,e))))),i=`${t.id}:${n}`;let a=Ja.get(i);if(a)return a;const o=C_(t,n);a=document.createElement("canvas"),a.width=n,a.height=n;const r=a.getContext("2d");if(r.putImageData(new ImageData(o.aRGBA(),n,n),0,0),n>=128){const s=wr(t),l=n*Vi/s.D;if(r.imageSmoothingEnabled=!1,s.muelle){const d=s.muelle;r.strokeStyle="#7a4a2e",r.lineWidth=Math.max(1,8*l),r.beginPath(),r.moveTo(n/2+d.x*l,n/2+d.y*l),r.lineTo(n/2+(d.x+Math.cos(d.ang)*d.largo)*l,n/2+(d.y+Math.sin(d.ang)*d.largo)*l),r.stroke()}s.agua&&(r.fillStyle="#2f8ac0",r.beginPath(),r.ellipse(n/2+s.agua.x*l,n/2+s.agua.y*l,s.agua.rx*l,s.agua.ry*l,0,0,Math.PI*2),r.fill());for(const d of[...s.objetos].sort((h,u)=>h.y-u.y)){if(d.sprite.w<2)continue;const h=Math.max(1,Math.round(d.sprite.w*l)),u=Math.max(1,Math.round(d.sprite.h*l));r.drawImage(fc(d.sprite),Math.round(n/2+d.x*l-h/2),Math.round(n/2+d.y*l-u),h,u)}}return Ja.set(i,a),Ja.size>400&&Ja.delete(Ja.keys().next().value),a}function L_(t,e=1024){const n=e/2,i=new Uint8ClampedArray(e*n*4),a=[43,124,192],o=[39,113,180],r=[74,150,208],s=[226,236,242],l=[112,106,136],d=[92,86,116],h=[236,240,244],u=[86,160,82],p=[132,200,232],m=(M,F,D)=>{const P=(F*e+M)*4;i[P]=D[0],i[P+1]=D[1],i[P+2]=D[2],i[P+3]=255};for(let M=0;M<n;M++){const F=90-(M+.5)/n*180,D=Math.abs(F);for(let P=0;P<e;P++){const O=(P+.5)/e*360-180,w=.5+.5*Math.sin(F*.11+1.3)*Math.sin(O*.08);let S=[a[0]+(o[0]-a[0])*w,a[1]+(o[1]-a[1])*w,a[2]+(o[2]-a[2])*w];D>=mu&&D<gu&&(S=r),D>79&&(S=s);const I=vu(O,F),Z=bu+Math.sin(F*.7)*.6;if(I<Z){const q=I/Z;S=q<.25?h:q<.7?l:q<.93?u:d,D>76&&(S=h)}else I<Z+.35&&(S=p);m(P,M,S)}}const b=M=>{const F=mn[M-1].hex;return[parseInt(F.slice(1,3),16),parseInt(F.slice(3,5),16),parseInt(F.slice(5,7),16)]},x={tropical:[c.arena,c.hoja],nevada:[c.niebla,c.hueso],volcanica:[c.sombraVioleta,c.piedra],desierto:[c.pergamino,c.arena],flotante:[c.hueso,c.hoja],ciudad:[c.arena,c.hoja],ruinas:[c.arena,c.hoja]},g=e/360,f=n/180,L=1.55,R=[150,222,244];for(const M of t){const F=(M.lon+180)*g,D=(90-M.lat)*f,P=1/Math.max(.25,Math.cos(M.lat*Math.PI/180)),O=M.radio*g*P,w=M.radio*f,S=Vr(M.id),[I,Z]=x[M.bioma].map(b),q=Math.max(.12,1.2/Math.max(1,w));for(let U=Math.floor(D-w*L-1);U<=D+w*L+1;U++)if(!(U<0||U>=n))for(let H=Math.floor(F-O*L-1);H<=F+O*L+1;H++){const G=(H+.5-F)/O,Y=(U+.5-D)/w,K=Math.hypot(G,Y)/S(Math.atan2(Y,G));if(K>=L)continue;const be=(H%e+e)%e,Me=(U*e+be)*4;if(K<1)m(be,U,K>1-q?I:Z);else if(M.bioma!=="flotante"){const Pe=Math.min(.9,(L-K)/(L-1)*.9);i[Me]=i[Me]+(R[0]-i[Me])*Pe,i[Me+1]=i[Me+1]+(R[1]-i[Me+1])*Pe,i[Me+2]=i[Me+2]+(R[2]-i[Me+2])*Pe}}}return{w:e,h:n,aRGBA:()=>i}}function D_(t=512){const e=t/2,n=new De(t,e),i=Xh(99,22);for(let a=0;a<e;a++){const o=90-(a+.5)/e*180;for(let r=0;r<t;r++){const s=(r+.5)/t*360-180;i(s*3,o*2.5)+.35*i(s,o)+.15*Math.cos(o*Math.PI/30)>.6&&n.px(r,a,c.hueso)}}return n}function ar(t,e,n=1){const a=(e+180)/360*Math.PI*2,o=(90-t)*Math.PI/180;return new J(-Math.cos(a)*Math.sin(o),Math.cos(o),Math.sin(a)*Math.sin(o)).multiplyScalar(n)}function Xd(t){const e=t.aRGBA(),n=new Uint8Array(e.length),i=t.w*4;for(let o=0;o<t.h;o++)n.set(e.subarray(o*i,(o+1)*i),(t.h-1-o)*i);const a=new jb(n,t.w,t.h,xn);return a.magFilter=Kt,a.minFilter=Kt,a.generateMipmaps=!1,a.colorSpace=on,a.needsUpdate=!0,a}function I_(t,e,n={}){let i=window.innerWidth<700?2:3;const a=new kb({antialias:!1,alpha:!0,powerPreference:"low-power"});a.setPixelRatio(1),a.outputColorSpace=on;const o=a.domElement;o.className="planeta-lienzo",t.prepend(o);const r=new Gb,s=new gn(32,1,.1,200),l=Yh(),d=new Mn(new fo(1,128,96),new Bd({map:Xd(L_(l))}));r.add(d);const h=new Mn(new fo(1.025,96,64),new Bd({map:Xd(D_()),transparent:!0,opacity:.8,alphaTest:.5,depthWrite:!1}));r.add(h);const u=new Mn(new fo(1.13,64,48),new ci({side:Zt,transparent:!0,blending:Ws,depthWrite:!1,uniforms:{color:{value:new ot(mn[25].hex)}},vertexShader:`varying vec3 vN; varying vec3 vP;
        void main(){ vN = normalize(normalMatrix * normal); vec4 p = modelViewMatrix * vec4(position,1.0); vP = p.xyz; gl_Position = projectionMatrix * p; }`,fragmentShader:`uniform vec3 color; varying vec3 vN; varying vec3 vP;
        void main(){ float f = pow(1.0 - abs(dot(normalize(-vP), vN)), 3.0); float b = floor(f * 4.0) / 4.0; gl_FragColor = vec4(color, b * 0.9); }`}));r.add(u);{const I=new Float32Array(2100),Z=new Float32Array(700*3),q=[mn[5],mn[26],mn[18],mn[4]].map(H=>new ot(H.hex));for(let H=0;H<700;H++){const G=new J().randomDirection().multiplyScalar(60+Math.random()*30);I.set([G.x,G.y,G.z],H*3);const Y=q[Math.floor(Math.random()*q.length)];Z.set([Y.r,Y.g,Y.b],H*3)}const U=new qn;U.setAttribute("position",new Sn(I,3)),U.setAttribute("color",new Sn(Z,3)),r.add(new qb(U,new sh({size:1,sizeAttenuation:!1,vertexColors:!0})))}const p=new Yb(16777215,2.6);r.add(p),r.add(new Zb(new ot(mn[1].hex),1.3));const m=new e_(s,t);m.enablePan=!1,m.enableDamping=!0,m.dampingFactor=.08,m.rotateSpeed=.5,m.minDistance=1.7,m.maxDistance=8,m.autoRotate=!0,m.autoRotateSpeed=.35;let b;m.addEventListener("start",()=>{m.autoRotate=!1,clearTimeout(b)}),m.addEventListener("end",()=>{b=window.setTimeout(()=>m.autoRotate=!0,6e3)});const x=[],g=[...["alba","ocaso","coral","bruma"].map(S=>({texto:It[S].nombre,...It[S].etiqueta,tipo:"mar"})),{texto:It.mareas.nombre,...It.mareas.etiqueta,tipo:"ruta"},{texto:It.profunda.nombre,...It.profunda.etiqueta,tipo:"ruta"},{texto:It.dormidas.nombre,lat:11,lon:140,tipo:"calma"},{texto:It.dormidas.nombre,lat:-11,lon:-40,tipo:"calma"},{texto:It.espinazo.nombre,lat:30,lon:0,tipo:"continente"},{texto:It.espinazo.nombre,lat:-30,lon:180,tipo:"continente"}];for(const S of g){const I=document.createElement("div");I.className=`etiqueta etiqueta-${S.tipo}`,I.textContent=S.texto,e.append(I),x.push({...S,el:I,p:ar(S.lat,S.lon,1.03)})}function f(){const S=t.clientWidth,I=t.clientHeight,Z=Math.tan(s.fov/2*Math.PI/180),q=1.15,U=q/(Z*.62),H=q/(Z*(S/I)*.86);return Math.max(U,H)}function L(){const S=t.clientWidth,I=t.clientHeight;a.setSize(Math.ceil(S/i),Math.ceil(I/i),!1),s.aspect=S/I,s.setViewOffset(S,I,0,Math.round(I*(S<I?.07:.03)),S,I),s.updateProjectionMatrix();const Z=f();m.maxDistance=Z*1.5}window.addEventListener("resize",L),L(),s.position.copy(ar(16,28,1)).normalize().multiplyScalar(f());const R=new Kb,M=new J;let F=!1;const D=new Map;let P=null,O=!0;function w(){if(!O)return;requestAnimationFrame(w);const S=R.getElapsedTime();h.rotation.y=S*.012,p.position.set(Math.cos(S*.03)*5,1.5,Math.sin(S*.03)*5),m.update(),a.render(r,s);const I=t.clientWidth,Z=t.clientHeight,q=M.copy(s.position).normalize();for(const Y of x){const K=Y.p.clone().normalize().dot(q);if(K<.25){Y.el.style.opacity="0";continue}const be=Y.p.clone().project(s);Y.el.style.opacity=String(Math.min(1,(K-.25)*4)),Y.el.style.transform=`translate(${(be.x+1)/2*I}px, ${(1-be.y)/2*Z}px) translate(-50%, -50%)`}const U=n.marcadores?.()??[],H=new Set;for(const Y of U){H.add(Y.id);let K=D.get(Y.id);K||(K=document.createElement("div"),K.className=Y.esMio?"marca marca-yo":"marca marca-bot",Y.esMio?(K.innerHTML='<span class="marca-texto">Tú</span>',Y.cabeza&&K.prepend(Y.cabeza)):K.style.background=Y.color,e.append(K),D.set(Y.id,K));const be=ar(Y.lat,Y.lon,1.01),Me=be.clone().normalize().dot(q);if(Me<.15){K.style.opacity="0";continue}const Pe=be.project(s);K.style.opacity=String(Math.min(1,(Me-.15)*5)),K.style.transform=`translate(${(Pe.x+1)/2*I}px, ${(1-Pe.y)/2*Z}px) translate(-50%, ${Y.esMio?"-100%":"-50%"})`}for(const[Y,K]of D)H.has(Y)||(K.remove(),D.delete(Y));if(P){const Y=Math.min(1,(performance.now()-P.t0)/P.dur),K=Y*Y*(3-2*Y);if(s.position.copy(P.de).lerp(P.a,K).normalize().multiplyScalar(P.dDe+(P.dA-P.dDe)*K),Y>=1){const be=P.fin;P=null,be?.()}}const G=s.position.length()<2.1;G!==F&&(F=G,n.alAcercar?.(G))}return w(),{islas:l,centroVista(){const S=s.position.clone().normalize(),I=Math.asin(S.y)*180/Math.PI;let Z=Math.atan2(S.z,-S.x);return Z<0&&(Z+=Math.PI*2),{lat:I,lon:Z/(Math.PI*2)*360-180}},irA(S,I,Z,q){m.autoRotate=!1,clearTimeout(b);const U=s.position.length();P={de:s.position.clone().normalize(),a:ar(S,I).normalize(),dDe:U,dA:Z??U,t0:performance.now(),dur:900,fin:q},b=window.setTimeout(()=>m.autoRotate=!0,9e3)},pausar(){O=!1},reanudar(){O||(O=!0,F=s.position.length()<2.1,w())},setPixel(S){i=S,L()},destruir(){O=!1,a.dispose(),o.remove(),e.innerHTML=""}}}function U_(){const t=new De(32,32),e=c.espuma,n=c.bajio,i=c.mar,a=c.marHondo,o=c.bajio;for(let r=23;r<=30;r++){const s=Math.max(1,9-(r-23)),l=Math.round(Math.sin(r*.9)*1.5);for(let d=16-s+l;d<=15+s+l;d++)(r<27||(d+r)%2===0)&&t.px(d,r,r<26?a:o)}t.rect(9,14,14,10,i),t.rect(9,14,3,10,a),t.rect(20,14,3,10,a);for(const r of[9,12,15,18,21])t.px(r,23,0);t.rect(14,14,4,7,c.niebla);for(let r=15;r<=19;r+=2)t.px(13,r,c.limon);t.rect(9,20,14,1,c.abismo),t.px(16,20,c.limon),t.rect(6,15,3,6,a),t.rect(5,21,3,2,e),t.px(4,22,e),t.rect(23,15,3,5,a),t.rect(24,20,3,2,e),t.linea(26,19,30,6,c.hueso),t.linea(27,19,31,7,c.espuma),t.rect(24,19,4,1,c.limon),t.rect(11,6,10,8,e),t.rect(19,6,2,8,n),t.rect(12,9,3,2,c.abismo),t.rect(17,9,3,2,c.abismo),t.px(13,9,c.limon),t.px(18,9,c.limon),t.px(15,11,n),t.px(16,11,n);for(let r=12;r<=19;r++)t.px(r,12+r%2,c.niebla);t.rect(13,13,6,2,c.niebla),t.px(14,15,c.niebla),t.px(17,15,c.niebla),t.rect(8,4,16,2,c.abismo),t.rect(10,2,12,2,c.abismo),t.rect(12,1,8,1,c.abismo),t.px(8,3,c.abismo),t.px(23,3,c.abismo);for(const r of[9,14,20])t.px(r,5,0);t.px(15,2,c.hueso),t.px(16,2,c.hueso),t.px(15,3,c.hueso),t.px(16,3,c.hueso),t.linea(21,1,25,0,c.niebla),t.contorno(c.abismo);for(const[r,s]of[[3,12],[28,24],[5,27],[26,29],[2,18]])t.px(r,s,o);return t}function N_(){return Wl("galeon",{colorCasco:c.piedra,colorVela:c.niebla,colorBandera:c.abismo,colorInsignia:c.espuma})}const F_=.42,Qa=new Map;function O_(t){let e=Qa.get(t.id);return e||(e=fc(A_(t).grueso(null)),Qa.set(t.id,e),Qa.size>10&&Qa.delete(Qa.keys().next().value)),e}const _i=t=>((t+180)%360+360)%360-180;mn.map(t=>jh(t.hex));const z_={pirata:"#e88ba0",marine:"#5cc3d8",revolucionario:"#8cc85a"};function ga(t){const e=document.createElement("canvas");return e.width=t.w,e.height=t.h,e.getContext("2d").putImageData(new ImageData(t.aRGBA(),t.w,t.h),0,0),e}const B_=(t,e)=>{let n=t*374761393+e*668265263|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296},Yd=new Set;function eo(t,e){const n=e instanceof Error?e.message:String(e),i=t.replace(/ .*/,"")+n;Yd.has(i)||(Yd.add(i),console.error("[mapa]",t,e),window.dispatchEvent(new CustomEvent("opw-fallo",{detail:{donde:t,mensaje:n,pila:e instanceof Error?e.stack??"":""}})))}function $_(t,e,n){const i=document.createElement("canvas");i.className="mapa-lienzo";const a=document.createElement("div");a.className="mapa-etiquetas",t.append(i,a);const o=i.getContext("2d"),r=window.innerWidth<700?2:3;let s=0,l=0,d=0,h=0,u=10,p=6;const m=420;let b=null,x="",g=!1;const f=Object.fromEntries(ql.map(y=>{const ne=y.dibujar();return[y.id,{der:ga(ne),izq:ga(ne.voltear())}]})),L=new Map,R=(y,ne)=>{const Q=y+JSON.stringify(ne);let X=L.get(Q);if(!X){const j=Wl(y,ne);X={der:ga(j),izq:ga(j.voltear())},L.set(Q,X)}return X},M=ga(N_().voltear()),F=new Map,D=(y,ne=!1)=>{const Q=`${y.id}:${ne?"i":"d"}:${JSON.stringify(y.aspecto).length}`;let X=F.get(Q);if(!X){const j=Gn(y.aspecto);X=ga(ne?j.voltear():j),F.set(Q,X)}return X};function P(){s=Math.ceil(t.clientWidth/r),l=Math.ceil(t.clientHeight/r),i.width=s,i.height=l,p=Math.max(3,s/55),x=""}window.addEventListener("resize",P);const O=()=>Math.cos(d*Math.PI/180),w=(y,ne)=>[s/2+_i(ne-h)*O()*u,l/2-(y-d)*u],S=(y,ne)=>[d-(ne-l/2)/u,_i(h+(y-s/2)/(u*O()))];function I(){const y=o.createImageData(s,l),ne=y.data,Q=O(),X=[43,124,192],j=[39,113,180],ee=[86,158,216],te=[74,150,208],_=[120,184,228],v=[226,236,242],T=[112,106,136],C=[92,86,116],N=[236,240,244],W=[86,160,82],le=[132,200,232];for(let oe=0;oe<l;oe++){const pe=d-(oe-l/2)/u,Se=Math.abs(pe);for(let he=0;he<s;he++){const ge=h+(he-s/2)/(u*Q),Ce=ge*Q*u,Ue=pe*u,Te=Math.floor(Ce/26),tt=Math.floor(Ue/14),je=Ce-Te*26,pt=Math.floor(Ue-tt*14),z=B_(Te,tt),ye=z<.16&&pt===7&&je>3+z*30&&je<12+z*60,se=.5+.5*Math.sin(pe*.11+1.3)*Math.sin(ge*.08);let ue=[X[0]+(j[0]-X[0])*se,X[1]+(j[1]-X[1])*se,X[2]+(j[2]-X[2])*se];ye&&(ue=ee),Se>=mu&&Se<gu&&(ue=ye?_:te),Se>79&&(ue=v);const we=vu(ge,pe),Ae=bu+Math.sin(pe*.7)*.6;if(we<Ae){const _t=we/Ae;ue=_t<.25?N:_t<.7?T:_t<.93?W:C}else we<Ae+.35&&(ue=le);const ke=(oe*s+he)*4;ne[ke]=ue[0],ne[ke+1]=ue[1],ne[ke+2]=ue[2],ne[ke+3]=255}}b=y}const Z=new Map;let q=new Set;function U(y,ne,Q,X,j){let ee=Z.get(y);ee||(ee=document.createElement("div"),Z.set(y,ee),a.append(ee)),ee.dataset.html!==ne&&(ee.innerHTML=ne,ee.dataset.html=ne),ee.className=`mapa-etq ${j}`,ee.style.transform=`translate(${Math.round(Q*r)}px, ${Math.round(X*r)}px) translate(-50%, -50%)`,q.add(y)}let H=[],G=[];const Y=new WeakMap;function K(y){let ne=Y.get(y);return ne||(ne=y.map(([Q,X],j)=>y.map((ee,te)=>[te,Math.hypot(ee[0]-Q,ee[1]-X)]).filter(([ee])=>ee!==j).sort((ee,te)=>ee[1]-te[1]).slice(0,4).map(([ee])=>ee)),Y.set(y,ne)),ne}const be=(y,ne)=>{let Q=y*374761393+ne*668265263|0;return Q=Math.imul(Q^Q>>>13,1274126177),(Q^Q>>>16)>>>0};function Me(y,ne,Q=Date.now()){const X=wr(ne).sitios;let j=0;for(const ge of y.id)j=j*31+ge.charCodeAt(0)>>>0;const ee=X.length;if(ee<2)return[X[0][0],X[0][1],!1,!1];if(y.quieto){const ge=X[y.esMio?0:1+j%(ee-1)];return[ge[0],ge[1],!1,!1]}const te=K(X),_=9e3,v=(Q+j%_)/_,T=Math.floor(v),C=v-T,N=Math.floor(T/40);let W=(j+N*7919)%ee;for(let ge=N*40;ge<T;ge++)W=te[W][be(j,ge)%te[W].length];const le=te[W][be(j,T)%te[W].length],[oe,pe]=X[W],[Se,he]=X[le];if(C<.6){const ge=C/.6,Ce=ge*ge*(3-2*ge);return[oe+(Se-oe)*Ce,pe+(he-pe)*Ce,Se<oe,!0]}return[Se,he,Se<oe,!1]}const Pe=y=>2*y.radio*u/ro(y.radio);function We(y){const ne=`${s}x${l}:${d.toFixed(4)}:${h.toFixed(4)}:${u.toFixed(3)}`;ne!==x&&(I(),x=ne),o.putImageData(b,0,0),o.imageSmoothingEnabled=!1,q=new Set,G=[],H=[];const Q=[],X=[],j=new Map;for(const v of e){if(v.bioma==="flotante")continue;const[T,C]=w(v.lat,v.lon),N=v.radio/Vi*u*1.15;if(N<2.5||T+N<0||T-N>s||C+N<0||C-N>l)continue;const W=o.createRadialGradient(T,C,N*.45,T,C,N);W.addColorStop(0,"rgba(150,222,244,0.95)"),W.addColorStop(.55,"rgba(110,196,236,0.6)"),W.addColorStop(1,"rgba(70,150,212,0)"),o.fillStyle=W,o.beginPath(),o.arc(T,C,N,0,Math.PI*2),o.fill()}for(const v of e){const[T,C]=w(v.lat,v.lon),N=2*v.radio/Vi*u;if(T+N<0||T-N>s||C+N<0||C-N>l)continue;if(N<3){o.fillStyle=mn[c.arena-1].hex,o.fillRect(Math.round(T),Math.round(C),1,1);continue}const W=Pe(v),le=Math.round(N);if(W>=F_){const oe=O_(v),pe=Math.round(oe.width*2*W);o.drawImage(oe,Math.round(T-pe/2),Math.round(C-pe/2),pe,pe),j.set(v.id,{x:T,y:C,s:W});for(const Se of wr(v).objetos){if(Se.sprite.w<2)continue;const he=R_(Se.sprite),ge=T+Se.x*W,Ce=C+Se.y*W,Ue=Math.round(he.width*2*W),Te=Math.round(he.height*2*W);ge+Ue<0||ge-Ue>s||Ce-Te>l||Ce+10<0||(Se.sombra&&X.push([ge,Ce,Se.sombra*W]),Q.push({y:Ce,pintar:()=>o.drawImage(he,Math.round(ge-Ue/2),Math.round(Ce-Te+4*W),Ue,Te)}))}}else o.drawImage(P_(v,N),Math.round(T-le/2),Math.round(C-le/2),le,le);if(G.push({isla:v,x:T,y:C,r:le/2*Vi}),le*r>90){const oe=v.especial==="base"?"<small>Base de la marina</small>":v.especial==="taberna"?"<small>Taberna</small>":v.especial==="maestro"?"<small>Maestro</small>":"",pe=Math.max(14,C-le/2*Vi-6);U(`i${v.id}`,`${v.nombre}${le*r>260?oe:""}`,T,pe,"etq-isla")}}if(u<p*3)for(const v of Object.values(It)){if(!v.etiqueta)continue;const[T,C]=w(v.etiqueta.lat,v.etiqueta.lon);T>-50&&T<s+50&&C>-20&&C<l+20&&U(`z${v.id}`,v.nombre,T,C,`etq-zona etq-${v.id}`)}try{const v=n.barcoFantasma?.();if(v){const[T,C]=w(v.lat,v.lon),N=Math.min(2,Math.max(.34,u/230)),W=Math.max(8,Math.round(M.width*N)),le=Math.max(6,Math.round(M.height*N));if(T>-W&&T<s+W&&C>-le&&C<l+le){const oe=Math.round(Math.sin(y/700)*2*N),pe=.55+.2*Math.sin(y/350);Q.push({y:C,pintar:()=>{o.globalAlpha=pe,o.drawImage(M,Math.round(T-W/2),Math.round(C-le+oe),W,le),o.globalAlpha=1}})}}}catch(v){eo("barco fantasma",v)}const ee=Math.min(2,Math.max(.34,u/230));let te=[];try{te=n.marcadores()}catch(v){eo("marcadores",v)}let _=null;for(const v of te)try{const T=v.posicion;let[C,N]=w(T.lat,T.lon);const W=T.islaId!==void 0&&!T.navegando?e[T.islaId]:null,le=W?j.get(W.id):void 0;let oe=!1,pe=!1;if(W){const[Se,he,ge,Ce]=Me(v,W);oe=ge,pe=Ce;const Ue=le?le.s:2*W.radio*u/ro(W.radio);C+=Se*Ue,N+=he*Ue}if(C<-60||C>s+60||N<-60||N>l+80)continue;if(T.navegando){const Se=v.navio?R(v.barco,v.navio):f[v.barco],he=T.rumbo>0?Se.der:Se.izq,ge=Math.max(6,Math.round(he.width*ee)),Ce=Math.max(4,Math.round(he.height*ee)),Ue=Math.round(Math.sin(y/400+C)*ee);Q.push({y:N,pintar:()=>{o.drawImage(he,Math.round(C-ge/2),Math.round(N-Ce+2+Ue),ge,Ce),o.fillStyle=mn[c.espuma-1].hex;for(let Te=1;Te<=3;Te++)o.fillRect(Math.round(C-T.rumbo*(ge/2+Te*3*ee)),Math.round(N+1),Math.max(1,Math.round(2*ee)),1)}}),H.push({m:v,x:C,y:N-Ce/2,r:Math.max(6,ge/2)}),v.esMio&&(_={x:C,y:N,alto:Ce})}else if(le){const Se=le.s,he=D(v,oe),ge=Math.round(32*Se),Ce=pe?-Math.round(Math.abs(Math.sin(y/110))*1.5*Se):v.actividad==="Entrenando"?-Math.round(Math.abs(Math.sin(y/90))*2*Se):Math.round(Math.sin(y/600+C*.1)*.6*Se);X.push([C,N,7*Se]),Q.push({y:N,pintar:()=>o.drawImage(he,Math.round(C-ge/2),Math.round(N-ge+2*Se+Ce),ge,ge)}),H.push({m:v,x:C,y:N-ge/2,r:Math.max(8,ge/2.5)}),v.esMio&&(_={x:C,y:N,alto:ge})}else Q.push({y:N,pintar:()=>{o.fillStyle="#1a1423",o.fillRect(Math.round(C)-2,Math.round(N)-2,4,4),o.fillStyle=v.esMio?"#f2b63d":z_[v.bando],o.fillRect(Math.round(C)-1,Math.round(N)-1,2,2)}}),H.push({m:v,x:C,y:N,r:5}),v.esMio&&(_={x:C,y:N,alto:4});v.id===et&&(ce={x:C,y:N-16}),v.esMio&&_&&U("yo",`<span class="pin-yo">Tú · ${v.nombre}${v.actividad?` · ${v.actividad}`:""}</span>`,_.x,_.y-_.alto-6,"etq-yo")}catch(T){eo(`personaje ${v.id}`,T)}o.fillStyle="rgba(18, 20, 40, 0.28)";for(const[v,T,C]of X)o.beginPath(),o.ellipse(v,T,C,C*.35,0,0,Math.PI*2),o.fill();Q.sort((v,T)=>v.y-T.y);for(const v of Q)try{v.pintar()}catch(T){eo("capa",T)}for(const[v,T]of Z)q.has(v)||(T.remove(),Z.delete(v));if(et&&ce){const v=ce.x-s/2,T=ce.y-l/2;Math.abs(v)+Math.abs(T)>.5&&(h=_i(h+v*.12/(u*O())),d-=T*.12/u)}}let et=null,ce=null;function ve(){if(g){requestAnimationFrame(ve);try{We(performance.now())}catch(y){eo("mapa",y)}}}const E=new Map;let B=0,re=0;const $=()=>{d=Math.max(-82,Math.min(82,d)),h=_i(h)};function fe(y,ne,Q){const[X,j]=S(ne,Q);u=Math.min(m,u*y);const[te,_]=S(ne,Q);d+=X-te,h+=_i(j-_),$(),u<p*.8&&(g=!1,n.alAlejar(d,h))}i.addEventListener("pointerdown",y=>{if(i.setPointerCapture(y.pointerId),E.set(y.pointerId,{x:y.clientX,y:y.clientY}),re=0,E.size===2){const[ne,Q]=[...E.values()];B=Math.hypot(ne.x-Q.x,ne.y-Q.y)}}),i.addEventListener("pointermove",y=>{const ne=E.get(y.pointerId);if(!ne)return;const Q={x:y.clientX,y:y.clientY};if(E.set(y.pointerId,Q),E.size===1){const X=(Q.x-ne.x)/r,j=(Q.y-ne.y)/r;re+=Math.abs(X)+Math.abs(j),d+=j/u,h-=X/(u*O()),re>4&&(et=null),$()}else if(E.size===2){const[X,j]=[...E.values()],ee=Math.hypot(X.x-j.x,X.y-j.y);if(B>0){const te=i.getBoundingClientRect();fe(ee/B,((X.x+j.x)/2-te.left)/r,((X.y+j.y)/2-te.top)/r)}B=ee,re+=10}});const me=y=>{const ne=E.has(y.pointerId);if(E.delete(y.pointerId),E.size<2&&(B=0),ne&&E.size===0&&re<6){const Q=i.getBoundingClientRect(),X=(y.clientX-Q.left)/r,j=(y.clientY-Q.top)/r,ee=H.filter(_=>Math.hypot(_.x-X,_.y-j)<_.r+4).sort((_,v)=>Number(v.m.esMio)-Number(_.m.esMio))[0],te=G.find(_=>Math.hypot(_.x-X,_.y-j)<_.r);n.alTocar(ee?.m??null,ee?null:te?.isla??null)}};i.addEventListener("pointerup",me),i.addEventListener("pointercancel",me);let de=0;i.addEventListener("wheel",y=>{if(y.preventDefault(),performance.now()-de<500)return;const ne=i.getBoundingClientRect(),Q=Math.min(1.25,Math.max(.8,Math.exp(-y.deltaY*.0015)));fe(Q,(y.clientX-ne.left)/r,(y.clientY-ne.top)/r)},{passive:!1});const Le={visible:!1,mostrar(y,ne,Q){P(),d=y,h=ne,u=Q??p*1.4,$(),t.classList.add("activo"),Le.visible=!0,de=performance.now(),g||(g=!0,ve())},ocultar(){g=!1,Le.visible=!1,t.classList.remove("activo")},centrarEn(y,ne,Q){const X={lat:d,lon:h,k:u},j={lat:y,lon:ne,k:Q??u},ee=_i(j.lon-X.lon),te=performance.now(),_=700,v=T=>{const C=Math.min(1,(T-te)/_),N=C*C*(3-2*C);d=X.lat+(j.lat-X.lat)*N,h=_i(X.lon+ee*N),u=Math.exp(Math.log(X.k)+(Math.log(j.k)-Math.log(X.k))*N),C<1&&g&&requestAnimationFrame(v)};requestAnimationFrame(v)},zoomIsla(y){return P(),Math.min(m,ro(y.radio)/(2*y.radio))},seguir(y){et=y,ce=null},posicionDe(y){const ne=y.posicion;if(ne.navegando||ne.islaId===void 0)return{lat:ne.lat,lon:ne.lon};const Q=e[ne.islaId],[X,j]=Me(y,Q),ee=2*Q.radio/ro(Q.radio);return{lat:Q.lat-j*ee,lon:_i(Q.lon+X*ee/Math.cos(Q.lat*Math.PI/180))}}};return Le}function dh(t){for(let e=0;e<t.h;e++)for(let n=10;n<=13;n++)if(t.get(n,e))return e;return 6}function uh(t,e){const n=(a,o)=>{const r=t.get(a,o);r&&r!==c.tinta&&r!==c.corteza&&t.px(a,o,cu[r])},i=e+11;for(let a=e+2;a<i;a++)n(12+Math.round(Math.sin(a*.6)*.6),a);for(let a=0;a<4;a++)n(11-a,e+4+a),n(13+a,e+6+a)}function hh(t,e,n=12){const i=Math.max(3,e),a=n-12;for(let o=i-1;o>=i-3;o--)t.px(12+a,o,c.corteza);t.px(13+a,i-4,c.corteza),t.px(14+a,i-4,c.corteza),t.px(14+a,i-3,c.corteza),t.rect(8+a,i-3,4,1,c.hoja),t.rect(9+a,i-4,3,1,c.hoja),t.px(9+a,i-4,c.brote),t.px(10+a,i-4,c.brote),t.px(13+a,i-2,c.hoja),t.px(14+a,i-2,c.hoja),t.px(15+a,i-2,c.brote)}function H_(t,e){for(let n=0;n<t.h;n++)for(let i=e-1;i<=e+1;i++)if(t.get(i,n))return n;return 6}function fh(t){for(const[e,n]of[[3,5],[20,18]])if(!t.get(e,n)){t.px(e,n,c.limon);for(const[i,a]of[[1,0],[-1,0],[0,1],[0,-1]])t.get(e+i,n+a)||t.px(e+i,n+a,c.hueso)}}function at(t,e=[],n=!0){const i=dh(t);if(t.volumen({excluir:[c.tinta,c.corteza,...e]}),uh(t,i),n!==!1){const a=typeof n=="number"?n:12;hh(t,typeof n=="number"?H_(t,a):i,a)}t.contorno(c.tinta),fh(t)}const V_={muelle(){const t=new De(24,24),e=[[12,7,5],[11,10,6],[13,13,7],[11,16,7],[12,19,5]];return e.forEach(([n,i,a],o)=>{t.elipse(n,i,a,2.2,o%2?c.hoja:c.brote)}),e.forEach(([n,i,a])=>{t.linea(n-a+1,i+1,n+a-2,i+1,c.selva)}),t.px(9,6,c.limon),t.px(8,9,c.limon),at(t,[c.selva,c.limon]),t},espejo(){const t=new De(24,24);return t.poligono([[12,4],[19,9],[19,16],[12,21],[5,16],[5,9]],c.lila),t.poligono([[12,4],[19,9],[12,12]],c.hueso),t.poligono([[5,9],[12,4],[12,12]],c.espuma),t.poligono([[12,12],[19,16],[12,21]],c.violeta),t.poligono([[5,16],[12,12],[12,21]],c.lila),t.linea(5,9,19,16,c.violeta),t.linea(19,9,5,16,c.lila),t.px(8,8,c.hueso),t.px(9,7,c.hueso),t.px(7,9,c.hueso),at(t,[c.hueso,c.espuma,c.violeta,c.lila]),t},eco(){const t=new De(24,24);t.poligono([[8,6],[16,6],[18,12],[21,19],[3,19],[6,12]],c.oro),t.elipse(12,6,4,2,c.oro);for(const e of[10,14,17])t.linea(5+(e-10)*.3,e,19-(e-10)*.3,e,c.naranja);return t.rect(4,19,16,2,c.naranja),t.rect(11,21,2,1,c.granate),t.px(8,8,c.limon),t.px(7,11,c.limon),at(t,[c.limon]),t},raiz(){const t=new De(24,24);t.elipse(12,12,5,7,c.maderaClara);for(const[e,n]of[[10,9],[14,12],[10,15],[13,7]])t.px(e,n,c.madera);return t.linea(10,18,7,22,c.madera),t.linea(12,19,12,23,c.madera),t.linea(14,18,17,21,c.madera),t.px(18,22,c.madera),t.linea(8,16,4,18,c.madera),t.rect(11,3,2,3,c.hoja),t.px(10,2,c.brote),t.px(9,2,c.brote),t.px(13,2,c.brote),t.px(14,1,c.brote),at(t,[c.madera],!1),t},jaguar(){const t=new De(24,24);t.elipse(12,13,8,7.5,c.naranja),t.poligono([[6,8],[7,3],[10,7]],c.hoja),t.poligono([[14,7],[17,3],[18,8]],c.hoja);for(const[e,n]of[[8,11],[14,10],[11,15],[16,15],[7,16],[12,19]])t.px(e,n,c.corteza),t.px(e+1,n,c.corteza),t.px(e,n+1,c.corteza),t.px(e+2,n+1,c.corteza),t.px(e+1,n+2,c.corteza),t.px(e+1,n+1,c.oro);return t.px(9,8,c.limon),t.px(8,9,c.limon),at(t,[c.limon,c.oro]),t},pulpo(){const t=new De(24,24);t.elipse(12,9,7,6,c.violeta);for(const e of[6,10,14,18])for(let n=0;n<9;n++){const i=e+Math.round(Math.sin(n*.9+e)*1.2)-(e>12?1:0);t.rect(i-1+(n>5?1:0),13+n,n>5?1:2,1,c.violeta),n%3===1&&t.px(i,13+n,c.coral)}return t.px(9,7,c.lila),t.px(10,6,c.lila),t.px(15,8,c.coral),t.px(9,11,c.coral),at(t,[c.coral,c.lila]),t},halcon(){const t=new De(24,24);t.elipse(12,15,6,6,c.niebla),t.poligono([[8,12],[12,4],[16,12]],c.niebla);for(const e of[9,12,15,18])for(let n=7;n<18;n++)(n+e)%4===0&&t.pxSobre(n,e,c.piedra);return t.poligono([[5,6],[11,5],[8,8]],c.hoja),t.poligono([[13,5],[20,4],[16,8]],c.hoja),t.px(10,10,c.hueso),t.px(9,12,c.hueso),t.px(11,21,c.oro),t.px(12,21,c.oro),at(t,[c.piedra,c.hueso]),t},ceniza(){const t=new De(24,24);t.elipse(12,14,7.5,7,c.piedra);const e=[[12,8,10,13],[10,13,13,17],[13,17,11,20],[10,13,6,14],[13,17,17,16],[17,16,18,12]];for(const[n,i,a,o]of e)t.linea(n,i,a,o,c.naranja);return t.px(10,13,c.limon),t.px(13,17,c.limon),t.px(12,15,c.oro),t.px(8,10,c.niebla),t.px(9,9,c.niebla),at(t,[c.naranja,c.limon,c.oro]),t.px(18,6,c.niebla),t.px(19,5,c.niebla),t.px(19,4,c.niebla),t.px(18,3,c.niebla),t},niebla(){const t=new De(24,24);t.elipse(12,13,6,6,c.espuma),t.elipse(11,12,4,4,c.hueso),t.px(10,10,c.hueso);const e=dh(t);t.volumen({luz:!1,excluir:[c.hueso]}),uh(t,e),hh(t,e),t.contorno(c.bajio);for(let n=4;n<23;n++)for(let i=3;i<22;i++){const a=Math.hypot(i-12,n-13);a>7&&a<10&&(i*3+n*5)%7===0&&t.px(i,n,c.bajio)}return t.linea(3,9,7,8,c.espuma),t.linea(17,18,21,17,c.espuma),t.linea(16,5,19,6,c.espuma),fh(t),t},ambar(){const t=new De(24,24);return t.elipse(12,15,6.5,6.5,c.oro),t.poligono([[7,12],[12,3],[17,12]],c.oro),t.elipse(13,16,4,4,c.naranja),t.rect(12,15,2,3,c.tinta),t.px(11,14,c.tinta),t.px(14,14,c.tinta),t.px(11,17,c.corteza),t.px(14,17,c.corteza),t.px(12,14,c.granate),t.px(9,10,c.hueso),t.px(9,11,c.limon),t.px(8,13,c.limon),at(t,[c.hueso,c.naranja]),t},brujula(){const t=new De(24,24);t.elipse(12,13,8,8,c.oro),t.elipse(12,13,6,6,c.pergamino),t.poligono([[12,6],[14,13],[10,13]],c.rojo),t.poligono([[12,20],[14,13],[10,13]],c.azulMarina);for(const[e,n]of[[6,13],[18,13],[12,7],[12,19]])t.pxSobre(e,n,c.madera);return t.px(12,13,c.hueso),t.px(8,9,c.hueso),at(t,[c.rojo,c.azulMarina,c.hueso,c.pergamino]),t},vela(){const t=new De(24,24);t.poligono([[7,6],[17,6],[20,13],[17,20],[7,20],[9,13]],c.pergamino);for(const e of[9,13,17])t.linea(8+(e===13?1:0),e,18+(e===13?1:0),e,c.arena);return t.linea(7,6,7,20,c.madera),t.px(16,8,c.hueso),t.px(17,9,c.hueso),at(t,[c.madera,c.hueso]),t},coral(){const t=new De(24,24);t.elipse(12,15,6.5,6,c.coral);for(const[e,n,i,a]of[[8,11,5,6],[12,9,12,5],[16,11,19,6],[6,8,4,8],[18,8,20,9]])t.linea(e,n,i,a,c.coral);for(const[e,n]of[[9,14],[14,13],[11,18],[16,17],[8,17]])t.px(e,n,c.magenta);return t.px(9,12,c.hueso),at(t,[c.magenta,c.hueso]),t},nudo(){const t=new De(24,24);t.elipse(9,12,5,5,c.maderaClara),t.elipse(15,14,5,5,c.maderaClara),t.elipse(9,12,2.5,2.5,c.T),t.elipse(15,14,2.5,2.5,c.T);for(let e=0;e<24;e+=2)for(let n=0;n<24;n++)t.get(e,n)===c.maderaClara&&(e+n)%4===0&&t.px(e,n,c.madera);return t.linea(12,18,10,22,c.maderaClara),t.linea(13,18,15,22,c.maderaClara),at(t,[c.madera]),t},lija(){const t=new De(24,24);t.rect(6,7,12,13,c.arena),t.rect(7,6,10,15,c.arena);for(let e=7;e<20;e++)for(let n=7;n<18;n++)(n*7+e*13)%5===0&&t.px(n,e,c.madera);return t.px(8,8,c.pergamino),t.px(9,8,c.pergamino),at(t,[c.madera,c.pergamino]),t},esponja(){const t=new De(24,24);t.elipse(12,14,7.5,6.5,c.limon),t.rect(6,10,12,9,c.limon);for(const[e,n,i]of[[9,12,1],[14,11,1.4],[11,16,1.2],[16,16,1],[7,16,.8],[13,19,.8]])t.elipse(e,n,i,i,c.oro);return t.px(8,10,c.hueso),at(t,[c.oro,c.hueso]),t},pendulo(){const t=new De(24,24);t.elipse(12,15,6,6,c.oro),t.poligono([[8,12],[12,6],[16,12]],c.oro),t.linea(6,14,18,14,c.naranja),t.linea(7,17,17,17,c.naranja),t.px(12,21,c.naranja),t.px(9,11,c.limon),t.px(9,12,c.limon),at(t,[c.naranja,c.limon]);for(const[e,n]of[[3,15],[4,18],[20,15],[19,18]])t.px(e,n,c.arena);return t},escama(){const t=new De(24,24);t.elipse(12,13,7,7.5,c.bajio);for(let e=0;e<5;e++){const n=8+e*3;for(let i=6+e%2*2;i<19;i+=4)t.get(i,n)===c.bajio&&(t.pxSobre(i-1,n,c.marHondo),t.pxSobre(i,n+1,c.marHondo),t.pxSobre(i+1,n+1,c.marHondo),t.pxSobre(i+2,n,c.marHondo),t.pxSobre(i,n,c.espuma))}return at(t,[c.marHondo,c.espuma]),t},anzuelo(){const t=new De(24,24);t.elipse(15,6,2.6,2.6,c.niebla),t.px(15,6,c.T),t.rect(14,8,3,9,c.niebla);for(let e=0;e<=22;e++){const n=e/22*Math.PI*1.15,i=10.5+Math.cos(n)*5,a=16.5+Math.sin(n)*4.5;t.rect(Math.round(i)-1,Math.round(a)-1,3,3,c.niebla)}return t.poligono([[5,10],[8,15],[5,15]],c.niebla),t.px(15,10,c.hueso),t.px(15,11,c.hueso),t.px(12,20,c.hueso),at(t,[c.hueso],15),t},tiburon(){const t=new De(24,24);t.rect(3,9,18,4,c.piedra),t.elipse(12,15,5,6,c.piedra),t.poligono([[11,9],[14,4],[15,9]],c.piedra),t.rect(9,16,6,3,c.niebla),t.px(4,10,c.tinta),t.px(19,10,c.tinta);for(const e of[9,11,13])t.px(e,19,c.hueso);return at(t,[c.niebla,c.hueso]),t},manta(){const t=new De(24,24);t.poligono([[2,13],[12,7],[22,13],[12,17]],c.marHondo),t.elipse(12,12,3,3,c.marHondo);for(const[e,n]of[[8,12],[16,12],[12,14]])t.px(e,n,c.mar);return t.linea(12,17,13,23,c.marHondo),t.px(10,10,c.bajio),t.px(14,10,c.bajio),at(t,[c.mar,c.bajio]),t},tortuga(){const t=new De(24,24);t.elipse(12,14,8,6.5,c.selva),t.rect(4,14,16,4,c.selva);for(const[e,n]of[[12,11],[8,14],[16,14],[12,16]])t.poligono([[e-2,n],[e-1,n-2],[e+1,n-2],[e+2,n],[e+1,n+2],[e-1,n+2]],c.hoja);return t.rect(5,18,14,2,c.arena),t.px(9,10,c.brote),at(t,[c.hoja,c.arena,c.brote]),t},rinoceronte(){const t=new De(24,24);t.elipse(12,15,7.5,6,c.piedra),t.poligono([[15,12],[21,6],[18,13]],c.hueso),t.poligono([[13,11],[16,8],[16,12]],c.niebla);for(const e of[14,17])t.linea(6,e,17,e+1,c.sombraVioleta);return t.px(16,14,c.tinta),at(t,[c.hueso,c.niebla,c.sombraVioleta]),t},escorpion(){const t=new De(24,24);t.elipse(12,16,5.5,4.5,c.oro);for(const n of[14,17])t.linea(7,n,17,n,c.naranja);const e=[[16,13],[18,11],[19,8],[18,5],[16,4]];for(const[n,i]of e)t.elipse(n,i,1.4,1.4,c.oro);return t.poligono([[15,3],[13,5],[16,5]],c.magenta),t.poligono([[3,14],[7,13],[6,16]],c.oro),t.poligono([[3,18],[7,17],[6,19]],c.oro),at(t,[c.naranja,c.magenta],10),t},cangrejo(){const t=new De(24,24);t.elipse(12,15,7,5,c.rojo),t.elipse(4,10,2.5,2.5,c.rojo),t.elipse(20,10,2.5,2.5,c.rojo),t.px(4,9,c.T),t.px(20,9,c.T),t.linea(6,13,5,12,c.rojo),t.linea(18,13,19,12,c.rojo);for(const e of[7,10,14,17])t.linea(e,19,e-(e<12?1:-1),21,c.granate);return t.px(10,11,c.hueso),t.px(14,11,c.hueso),t.px(10,12,c.tinta),t.px(14,12,c.tinta),at(t,[c.granate,c.hueso]),t},camaleon(){const t=new De(24,24);t.elipse(12,13,7,6.5,c.hoja);for(let e=7;e<20;e++)for(let n=5;n<20;n++)t.get(n,e)===c.hoja&&(n+e)%6<2&&t.px(n,e,(n+e)%12<6?c.brote:c.selva);return t.elipse(15,20,2.5,2.5,c.hoja),t.elipse(15,20,1,1,c.T),t.elipse(8,11,1.6,1.6,c.limon),t.px(8,11,c.tinta),at(t,[c.brote,c.selva,c.limon]),t},puercoespin(){const t=new De(24,24);t.elipse(12,14,6,5.5,c.corteza);for(let e=0;e<14;e++){const n=e/14*Math.PI*2;t.linea(Math.round(12+Math.cos(n)*5),Math.round(14+Math.sin(n)*4.5),Math.round(12+Math.cos(n)*9),Math.round(14+Math.sin(n)*8),e%2?c.pergamino:c.madera)}return t.px(10,12,c.madera),at(t,[c.pergamino,c.madera]),t},gorila(){const t=new De(24,24);t.elipse(12,14,7.5,7,c.noche),t.elipse(12,15,4,4,c.piedra),t.rect(10,13,1,2,c.tinta),t.rect(14,13,1,2,c.tinta);for(const[e,n]of[[6,9],[17,9],[5,14],[19,14],[8,20],[16,20]])t.px(e,n,c.sombraVioleta);return t.px(9,9,c.niebla),at(t,[c.piedra,c.sombraVioleta,c.niebla]),t},marea(){const t=new De(24,24);t.elipse(12,13,7.5,7.5,c.mar);for(let e=5;e<20;e++){const n=12+Math.round(Math.sin(e*.8)*1.2);t.pxSobre(e,n,c.espuma),t.pxSobre(e,n+1,c.bajio);const i=16+Math.round(Math.sin(e*.8+2)*1.2);t.pxSobre(e,i,c.bajio)}return t.elipse(12,18,5,2,c.marHondo),t.px(8,8,c.hueso),t.px(9,7,c.hueso),at(t,[c.espuma,c.bajio,c.marHondo,c.hueso]),t},viento(){const t=new De(24,24);t.elipse(12,13,7,7,c.espuma);const e=(n,i,a)=>{for(let o=0;o<26;o++){const r=o*.5,s=.6+o/26*a;t.pxSobre(Math.round(n+Math.cos(r)*s),Math.round(i+Math.sin(r)*s),c.mar)}};return e(10,12,4.5),e(15,16,3.2),t.px(8,8,c.hueso),at(t,[c.mar,c.hueso]),t.linea(1,10,4,9,c.espuma),t.linea(20,17,23,16,c.espuma),t.linea(19,7,22,6,c.espuma),t},mercurio(){const t=new De(24,24);return t.elipse(12,15,6.5,6.5,c.niebla),t.poligono([[7,12],[12,4],[17,12]],c.niebla),t.elipse(10,12,2.5,3,c.hueso),t.elipse(15,18,2,1.5,c.piedra),t.elipse(19,21,1.3,1.3,c.niebla),at(t,[c.hueso,c.piedra]),t},oxido(){const t=new De(24,24);t.elipse(12,13,7,7.5,c.piedra);for(const[e,n,i]of[[9,10,2.2],[15,14,2.6],[10,17,1.8],[16,9,1.3]])t.elipse(e,n,i,i,c.naranja),t.px(e,n,c.granate);t.px(8,8,c.niebla),at(t,[c.naranja,c.granate,c.niebla]);for(const[e,n]of[[19,19],[20,21],[4,18],[3,20]])t.px(e,n,c.naranja);return t},arcilla(){const t=new De(24,24);t.elipse(12,15,7.5,6,c.madera),t.rect(9,7,6,4,c.madera),t.rect(8,7,8,1,c.madera);for(const e of[13,16,19])t.linea(6+(e===19?2:0),e,18-(e===19?2:0),e,c.corteza);for(const[e,n]of[[9,14],[14,17],[15,12]])t.px(e,n,c.maderaClara),t.px(e+1,n,c.maderaClara);return t.px(8,11,c.pergamino),at(t,[c.corteza,c.pergamino]),t},musgo(){const t=new De(24,24);t.elipse(12,14,7,7,c.selva);for(let e=8;e<21;e++)for(let n=5;n<20;n++)t.get(n,e)===c.selva&&(n*5+e*3)%7<3&&t.px(n,e,c.hoja);for(const[e,n]of[[8,10],[14,9],[16,15],[9,17]])t.px(e,n,c.brote);return at(t,[c.hoja,c.brote]),t.px(4,19,c.espuma),t.px(20,11,c.espuma),t},polen(){const t=new De(24,24);for(let e=0;e<6;e++){const n=e/6*Math.PI*2;t.elipse(12+Math.cos(n)*4.5,14+Math.sin(n)*4.5,3,3,c.limon)}t.elipse(12,14,3.5,3.5,c.oro);for(const[e,n]of[[11,13],[13,15],[12,12]])t.px(e,n,c.naranja);at(t,[c.oro,c.naranja]);for(const[e,n]of[[3,8],[5,5],[20,6],[21,9],[19,21],[4,21]])t.px(e,n,c.limon);return t},sal(){const t=new De(24,24);t.rect(7,9,10,11,c.hueso),t.rect(5,12,4,5,c.hueso),t.rect(16,11,4,5,c.hueso),t.rect(9,6,5,4,c.hueso);for(const[e,n,i,a]of[[7,9,10,11],[5,12,4,5],[16,11,4,5],[9,6,5,4]])t.linea(e,n+a-1,e+i-1,n+a-1,c.niebla),t.linea(e+i-1,n,e+i-1,n+a-1,c.niebla);return t.px(8,10,c.espuma),t.px(10,7,c.espuma),at(t,[c.niebla,c.espuma]),t}};function Cr(t){const e=V_[t];if(!e)throw new Error(`Fruta sin dibujo: ${t}`);return e()}function k_(t){const e=Cr(t);for(let n=0;n<e.d.length;n++)e.d[n]&&(e.d[n]=e.d[n]===1?1:3);return e}const pn=t=>t.replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]);function Zd(t){if(t.creador)return"Creador";if(t.bando==="marine")return uo(t);const e=t.bando==="pirata"?["Grumete","Bucanero","Corsario","Capitán","Señor de los mares"]:["Simpatizante","Rebelde","Agitador","Comandante","Líder de la revolución"];return e[Math.min(e.length-1,Math.floor(t.nivel/16))]}function G_(t,e){const n=document.createElement("canvas");return n.width=t.w,n.height=t.h,n.getContext("2d").putImageData(new ImageData(t.aRGBA(),t.w,t.h),0,0),n.style.width=`${t.w*e}px`,n.style.height=`${t.h*e}px`,n}const j_=t=>{let e=0;for(const n of t)e=e*31+n.charCodeAt(0)>>>0;return 1e3+e%9e3};function ph(t){document.querySelector("#dlg-cartel")?.remove();const e=document.createElement("dialog");e.id="dlg-cartel",e.className="cartel-dlg";const n=t.rasgos.map(u=>Xl.find(p=>p.id===u)?.nombre.toLowerCase()).filter(Boolean),i=t.fruta?Xt.find(u=>u.id===t.fruta):null,a=Math.max(1,Math.ceil((Date.now()-t.creado)/864e5)),o=Yl.find(u=>u.id===t.mar)?.nombre??"",r=t.bando==="marine"?0:t.recompensa??0,s=t.capturas??{pirata:0,revolucionario:0},l=r.toLocaleString("es-ES"),d=t.bando==="marine"?`<div class="cartel-caja marina"><div class="cartel-caja-fila"><span>AL SERVICIO</span><span class="azul">DE LA MARINA</span></div>
         <b class="cartel-cifra rango">${pn(Zd(t))}</b>
         <div class="capturas"><div><b>${s.pirata}</b><small>piratas capturados</small></div><div><b>${s.revolucionario}</b><small>revolucionarios capturados</small></div></div></div>`:`<div class="cartel-caja"><div class="cartel-caja-fila"><span>SE BUSCA</span><span class="rojo">VIVO O MUERTO</span></div>
         ${r?`<b class="cartel-cifra ${l.length>11?"larga":""}">${l}</b><small>doblones${r>=1e6?` · ${rt(r)}`:""}</small>`:'<b class="cartel-cifra sin">Sin recompensa</b><small>Aún nadie paga por su cabeza.</small>'}</div>`;e.innerHTML=`
    <div class="pergamino">
      <button class="cartel-cerrar" aria-label="Cerrar">✕</button>
      <header><span class="cartel-titulo">Hoja de vida</span><span class="cartel-num">Nº ${j_(t.id)}</span></header>
      <div class="cartel-retrato"></div>
      <h2 class="cartel-nombre">${pn(t.nombre)}</h2>
      ${t.apodo?`<p class="cartel-apodo">«${pn(t.apodo)}»</p>`:""}
      <p class="cartel-bando bando-${t.bando}">${pn(vn[t.bando].nombre)} · ${pn(Zd(t))}</p>
      ${jt(t)?`<p class="cartel-trip">Tripulación «${pn(jt(t).nombre)}»</p>`:""}
      ${d}
      <div class="cartel-sueno"><span class="estrella">☆</span><div><small>SU SUEÑO</small><p>${pn(t.sueno||"Todavía no tiene un sueño.")}</p></div></div>
      ${i?`<div class="cartel-sueno fruta"><span class="estrella">✦</span><div><small>FRUTA DEL PODER</small><p>${pn(i.nombre)}</p></div></div>`:""}
      <div class="cartel-cifras">
        <div><b>${t.nivel}</b><small>NIVEL</small></div>
        <div><b>${t.creador?"∞":rt(t.doblones)}</b><small>DOBLONES</small></div>
        <div><b>${a}</b><small>${a===1?"DÍA":"DÍAS"} EN EL MAR</small></div>
      </div>
      ${n.length?`<p class="cartel-rasgos">~ ${n.map(u=>pn(u)).join(" ~ ")} ~</p>`:""}
      ${t.navio?.nombre?`<p class="cartel-lugar">A bordo de «${pn(t.navio.nombre)}»</p>`:""}
      <p class="cartel-lugar">Visto por última vez en ${pn(Et(t).nombre)} · ${pn(o)}</p>
    </div>`,e.querySelector(".cartel-retrato").append(G_(Gn(t.aspecto),4)),document.body.append(e);const h=()=>{e.close(),e.remove()};e.querySelector(".cartel-cerrar").addEventListener("click",h),e.addEventListener("click",u=>{u.target===e&&h()}),e.addEventListener("cancel",()=>e.remove()),e.showModal()}const Kd={vida:"Vida",fuerza:"Fuerza",tecnica:"Técnica",velocidad:"Velocidad",resistencia:"Resistencia",fama:"Fama"};function mh(t,e=1){const n={vida:40,fuerza:8,tecnica:8,velocidad:8,resistencia:8,fama:0},i={inteligente:{tecnica:5,fuerza:-2},rudo:{fuerza:5,resistencia:1},astuto:{velocidad:4,tecnica:1},valiente:{fuerza:2,resistencia:2},prudente:{resistencia:4,vida:5},leal:{resistencia:2,vida:5},avaricioso:{velocidad:2},honrado:{resistencia:2,fama:2},curioso:{velocidad:3,tecnica:1},carismatico:{fama:5},gloton:{vida:10,velocidad:-1},orgulloso:{fuerza:2,fama:3}};for(const o of t)for(const[r,s]of Object.entries(i[o]??{}))n[r]+=s;const a=(e-1)*2;return n.fuerza+=a,n.tecnica+=a,n.velocidad+=a,n.resistencia+=a,n.vida+=a*3,n}const po=[{id:"primer-viaje",nombre:"Primera travesía",como:"Viaja a otra isla.",icono:"⛵"},{id:"primera-victoria",nombre:"Primera victoria",como:"Gana un combate.",icono:"⚔"},{id:"duelista",nombre:"Duelista",como:"Gana un duelo contra otro jugador.",icono:"🤺"},{id:"a-bordo",nombre:"A bordo",como:"Únete a una tripulación.",icono:"🏴‍☠️"},{id:"capitan",nombre:"Capitán",como:"Funda tu propia tripulación.",icono:"🧭"},{id:"cartel",nombre:"Se busca",como:"Ten una recompensa por tu cabeza.",icono:"📜"},{id:"muy-buscado",nombre:"Muy buscado",como:"Llega a 100 M de recompensa.",icono:"💀"},{id:"capturas",nombre:"Mano dura",como:"Captura a 10 piratas o revolucionarios (marines).",icono:"⚓"},{id:"almirante",nombre:"Almirante",como:"Llega al rango de Almirante (marines).",icono:"🎖"},{id:"pista",nombre:"Tras la pista",como:"Reúne las 3 pistas de una fruta.",icono:"🔎"},{id:"fruta",nombre:"Sabor prohibido",como:"Cómete una fruta del poder.",icono:"🍈"},{id:"nivel10",nombre:"Curtido",como:"Llega al nivel 10.",icono:"⭐"},{id:"nivel25",nombre:"Veterano",como:"Llega al nivel 25.",icono:"🌟"},{id:"nivel50",nombre:"Leyenda",como:"Llega al nivel 50.",icono:"👑"},{id:"rico",nombre:"Bolsillos llenos",como:"Junta 100.000 doblones.",icono:"💰"},{id:"galeon",nombre:"Señor de los mares",como:"Compra un galeón.",icono:"🚢"}],q_={mapa:["............",".##..##..##.",".#o##o.##o#.",".#o.#o..#o#.",".#o.#o..#o#.",".#o.#o..#o#.",".#o.#o..#o#.",".#o.#o..#o#.",".#o.#o..#o#.",".#o##o##.o#.",".##..##..##.","............"],brujula:["....####....","..##....##..",".#.......o#.",".#......oo#.","#......ooo.#","#....#oo...#","#...##o....#","#..###.....#",".#.##.....#.",".#.#......#.","..##....##..","....####...."],perfil:["............","....####....","...######...","...######...","...######...","....####....","............","..########..",".##########.",".##########.",".##########.","............"],envivo:["............","............",".#........#.","#..#....#..#","#.#..oo..#.#","#.#.oooo.#.#","#.#.oooo.#.#","#.#..oo..#.#","#..#....#..#",".#........#.","............","............"],globo:["....####....","..##.##.##..",".#..#..#..#.",".#..#..#..#.","############","#...#..#...#","#...#..#...#","############",".#..#..#..#.",".#..#..#..#.","..##.##.##..","....####...."],guia:[".##########.",".#........#.",".#..oooo..#.",".#.oo..oo.#.",".#.....oo.#.",".#....oo..#.",".#...oo...#.",".#........#.",".#...oo...#.",".#........#.",".##########.","............"],noticias:["............","##########..","#........##.","#.oooo...#.#","#.oooo...#.#","#........#.#","#.######.#.#","#........#.#","#.######.#.#","#........#.#","###########.","............"],taberna:["............","..#######...",".#ooooooo#..",".#########..",".#.......###",".#.......#.#",".#.......#.#",".#.......###",".#.......#..",".#.......#..","..#######...","............"],tablones:["............","....####....","....#oo#....","....#oo#....",".####oo#....",".#..#oo#####",".#..#oo#...#",".#..#oo#...#",".#..#oo#...#","############","............","............"],diana:[".....##.....","...#.##.#...","..#......#..",".#...oo...#.","....o..o....","###o.##.o###","###o.##.o###","....o..o....",".#...oo...#.","..#......#..","...#.##.#...",".....##....."],mas:["............","............","............","............","............",".##..##..##.",".##..##..##.","............","............","............","............","............"],bandera:["............",".#..........",".#oooooooo..",".#oooo#ooo..",".#ooo###oo..",".#oooo#ooo..",".#oooooooo..",".#..........",".#..........",".#..........",".#..........","............"],moneda:["............","...######...","..#oooooo#..",".#oo#oo#oo#.",".#oooo#ooo#.",".#ooo##ooo#.",".#ooo#oooo#.",".#oo#oo#oo#.","..#oooooo#..","...######...","............","............"]};function rn(t,e="currentColor"){const n=q_[t];let i="";return n.forEach((a,o)=>[...a].forEach((r,s)=>{r==="#"?i+=`<rect x="${s}" y="${o}" width="1" height="1"/>`:r==="o"&&(i+=`<rect x="${s}" y="${o}" width="1" height="1" fill="${e}"/>`)})),`<svg class="icono" viewBox="0 0 12 12" fill="currentColor" shape-rendering="crispEdges" aria-hidden="true">${i}</svg>`}const W_=[5,12,20,30],$e=t=>t,mt=(t,e,n)=>({nivel:W_[t],opciones:[e,n]}),Rr={espada:{requiere:"espada",escalones:[mt(0,{rama:"Velocidad",t:$e({id:"ar-corte-viento",nombre:"Corte de viento",poder:70,precision:1,energia:15,dano:"corte",anim:{forma:"arco",color:c.espuma},efectos:{prioridad:!0},descripcion:"Corta antes de que el rival se mueva."})},{rama:"Fuerza",t:$e({id:"ar-tajo-roble",nombre:"Tajo del roble",poder:95,precision:.8,energia:20,dano:"corte",anim:{forma:"corte",lineas:1,color:c.madera},descripcion:"Un corte que derriba árboles."})}),mt(1,{rama:"Velocidad",t:$e({id:"ar-mil-cortes",nombre:"Mil cortes",poder:22,precision:.9,energia:25,golpes:5,dano:"corte",anim:{forma:"corte",lineas:3,color:c.hueso},descripcion:"Cinco cortes en un parpadeo."})},{rama:"Defensa",t:$e({id:"ar-guardia-acero",nombre:"Guardia de acero",poder:0,precision:1,energia:15,dano:"corte",mov:"quieto",anim:{forma:"escudo",tipo:"espada",color:c.niebla},efectos:{bloqueo:.7,devuelve:.4,prioridad:!0},descripcion:"Para el golpe y devuelve parte."})}),mt(2,{rama:"Precisión",t:$e({id:"ar-punto-ciego",nombre:"Punto ciego",poder:100,precision:1,energia:30,dano:"corte",anim:{forma:"estocada",veces:1,color:c.oro},efectos:{ignoraDefensa:.7},descripcion:"Busca el hueco de la armadura."})},{rama:"Furia",t:$e({id:"ar-danza-filos",nombre:"Danza de filos",poder:45,precision:.85,energia:30,golpes:3,dano:"corte",anim:{forma:"giro",color:c.coral},descripcion:"Gira cortando sin parar."})}),mt(3,{rama:"Maestría",t:$e({id:"ar-corte-horizonte",nombre:"Corte del horizonte",poder:160,precision:.9,energia:45,dano:"corte",anim:{forma:"arco",color:c.oro},descripcion:"Un corte tan largo como el mar."})},{rama:"Leyenda",t:$e({id:"ar-hoja-fantasma",nombre:"Hoja fantasma",poder:130,precision:1,energia:40,dano:"corte",anim:{forma:"estocada",veces:3,color:c.lila},efectos:{ignoraDefensa:.5,prioridad:!0},descripcion:"No se ve venir."})})]},punos:{requiere:"punos",escalones:[mt(0,{rama:"Velocidad",t:$e({id:"ar-rafaga",nombre:"Ráfaga de puños",poder:18,precision:.9,energia:15,golpes:4,dano:"golpe",anim:{forma:"impacto",color:c.naranja},descripcion:"Cuatro golpes seguidos."})},{rama:"Fuerza",t:$e({id:"ar-gancho",nombre:"Gancho de muelle",poder:95,precision:.8,energia:20,dano:"golpe",anim:{forma:"impacto",tam:2},descripcion:"Un gancho que levanta del suelo."})}),mt(1,{rama:"Aguante",t:$e({id:"ar-piel-roca",nombre:"Piel de roca",poder:0,precision:1,energia:15,dano:"golpe",mov:"quieto",anim:{forma:"aura",color:c.piedra},efectos:{mejora:{stat:"resistencia",cantidad:.35}},descripcion:"Endurece el cuerpo."})},{rama:"Furia",t:$e({id:"ar-sangre-caliente",nombre:"Sangre caliente",poder:0,precision:1,energia:15,dano:"golpe",mov:"quieto",anim:{forma:"aura",color:c.rojo},efectos:{mejora:{stat:"fuerza",cantidad:.4}},descripcion:"Mucha más fuerza."})}),mt(2,{rama:"Tierra",t:$e({id:"ar-terremoto",nombre:"Puño terremoto",poder:120,precision:.8,energia:35,dano:"golpe",mov:"salto",anim:{forma:"onda",color:c.arena,haciaRival:!0},descripcion:"Golpea el suelo y todo tiembla."})},{rama:"Viento",t:$e({id:"ar-puno-viento",nombre:"Puño de viento",poder:85,precision:1,energia:25,dano:"golpe",mov:"quieto",anim:{forma:"proyectil",n:1,color:c.espuma,tam:3},efectos:{prioridad:!0},descripcion:"Un puñetazo que llega desde lejos."})}),mt(3,{rama:"Maestría",t:$e({id:"ar-cien-golpes",nombre:"Cien golpes",poder:30,precision:.9,energia:45,golpes:6,dano:"golpe",mov:"embestida",anim:{forma:"impacto",tam:2,color:c.oro},descripcion:"Una lluvia de puñetazos."})},{rama:"Leyenda",t:$e({id:"ar-golpe-final",nombre:"Golpe del faro",poder:170,precision:.85,energia:50,dano:"golpe",mov:"embestida",anim:{forma:"rayo",color:c.limon},efectos:{sinGuardia:!0},descripcion:"Brilla como un faro y lo arrasa todo."})})]},tirador:{requiere:"pistola",escalones:[mt(0,{rama:"Rapidez",t:$e({id:"ar-tiro-rapido",nombre:"Tiro rápido",poder:55,precision:1,energia:10,dano:"disparo",mov:"quieto",anim:{forma:"proyectil",n:1,color:c.limon,tam:2},efectos:{prioridad:!0},descripcion:"Dispara primero."})},{rama:"Astucia",t:$e({id:"ar-polvora-ojos",nombre:"Pólvora a los ojos",poder:20,precision:1,energia:12,dano:"disparo",anim:{forma:"nube",color:c.piedra},efectos:{cegar:.3},descripcion:"El humo ciega al rival."})}),mt(1,{rama:"Rapidez",t:$e({id:"ar-abanico",nombre:"Abanico de balas",poder:25,precision:.85,energia:25,golpes:4,dano:"disparo",mov:"quieto",anim:{forma:"proyectil",n:4,color:c.oro,tam:1,abanico:!0},descripcion:"Cuatro tiros en abanico."})},{rama:"Puntería",t:$e({id:"ar-ojo-halcon",nombre:"Ojo de halcón",poder:0,precision:1,energia:10,dano:"disparo",mov:"quieto",anim:{forma:"aura",color:c.oro},efectos:{mejora:{stat:"velocidad",cantidad:.35}},descripcion:"Apunta con calma: más velocidad."})}),mt(2,{rama:"Puntería",t:$e({id:"ar-bala-hueca",nombre:"Bala perforante",poder:105,precision:.95,energia:30,dano:"disparo",mov:"quieto",anim:{forma:"rayo",color:c.niebla},efectos:{ignoraDefensa:.6},descripcion:"Atraviesa escudos."})},{rama:"Explosivos",t:$e({id:"ar-granada",nombre:"Granada de barril",poder:125,precision:.75,energia:35,dano:"disparo",anim:{forma:"impacto",tam:3,color:c.naranja},efectos:{retroceso:.1},descripcion:"Boom. También salpica un poco."})}),mt(3,{rama:"Maestría",t:$e({id:"ar-lluvia-plomo",nombre:"Lluvia de plomo",poder:40,precision:.85,energia:45,golpes:5,dano:"disparo",mov:"quieto",anim:{forma:"lluvia",color:c.niebla},descripcion:"Las balas caen del cielo."})},{rama:"Leyenda",t:$e({id:"ar-ultima-bala",nombre:"La última bala",poder:200,precision:1,energia:50,dano:"disparo",mov:"quieto",anim:{forma:"rayo",color:c.oro},efectos:{unaVez:!0},descripcion:"Solo una vez por combate. No falla."})})]},navegante:{escalones:[mt(0,{rama:"Viento",t:$e({id:"ar-rafaga-viento",nombre:"Ráfaga de viento",poder:60,precision:.95,energia:12,dano:"golpe",mov:"quieto",anim:{forma:"onda",color:c.espuma,haciaRival:!0},descripcion:"Lanza el viento como un golpe."})},{rama:"Cuerdas",t:$e({id:"ar-lazo",nombre:"Lazo de cabo",poder:30,precision:1,energia:12,dano:"golpe",anim:{forma:"enredo",color:c.maderaClara},efectos:{cegar:.2},descripcion:"Lo enreda con un cabo."})}),mt(1,{rama:"Viento",t:$e({id:"ar-viento-cola",nombre:"Viento de cola",poder:0,precision:1,energia:10,dano:"golpe",mov:"quieto",anim:{forma:"aura",color:c.espuma},efectos:{mejora:{stat:"velocidad",cantidad:.4},esquiva:.3},descripcion:"Más velocidad y esquiva."})},{rama:"Mar",t:$e({id:"ar-golpe-ola",nombre:"Golpe de ola",poder:90,precision:.85,energia:25,dano:"golpe",anim:{forma:"onda",color:c.mar,haciaRival:!0},descripcion:"Una ola cae sobre el rival."})}),mt(2,{rama:"Tormenta",t:$e({id:"ar-relampago",nombre:"Relámpago",poder:110,precision:.85,energia:35,dano:"golpe",mov:"quieto",anim:{forma:"rayo",color:c.limon},descripcion:"Llama al rayo de la tormenta."})},{rama:"Niebla",t:$e({id:"ar-niebla",nombre:"Banco de niebla",poder:0,precision:1,energia:20,dano:"golpe",mov:"quieto",anim:{forma:"nube",color:c.niebla,sobreMi:!0},efectos:{esquiva:.6,cegar:.25,prioridad:!0},descripcion:"Desaparece en la niebla."})}),mt(3,{rama:"Maestría",t:$e({id:"ar-remolino-mar",nombre:"Remolino",poder:150,precision:.85,energia:45,dano:"golpe",anim:{forma:"giro",color:c.bajio},descripcion:"El mar se traga al rival."})},{rama:"Leyenda",t:$e({id:"ar-ojo-huracan",nombre:"Ojo del huracán",poder:60,precision:.9,energia:45,golpes:3,dano:"golpe",mov:"quieto",anim:{forma:"lluvia",color:c.espuma},descripcion:"Viento, lluvia y rayos a la vez."})})]},medico:{escalones:[mt(0,{rama:"Curación",t:$e({id:"ar-sutura",nombre:"Sutura rápida",poder:0,precision:1,energia:15,dano:"golpe",mov:"quieto",anim:{forma:"cura",color:c.hueso},efectos:{cura:.18},descripcion:"Cierra las heridas."})},{rama:"Venenos",t:$e({id:"ar-bisturi",nombre:"Bisturí",poder:60,precision:1,energia:12,dano:"corte",anim:{forma:"estocada",veces:1,color:c.niebla},efectos:{ignoraDefensa:.4},descripcion:"Sabe exactamente dónde cortar."})}),mt(1,{rama:"Curación",t:$e({id:"ar-tonico",nombre:"Tónico",poder:0,precision:1,energia:0,dano:"golpe",mov:"quieto",anim:{forma:"cura",color:c.brote},efectos:{cura:.1,energia:35},descripcion:"Recupera mucha energía."})},{rama:"Venenos",t:$e({id:"ar-dardo",nombre:"Dardo somnífero",poder:25,precision:1,energia:15,dano:"disparo",mov:"quieto",anim:{forma:"proyectil",n:1,color:c.violeta,tam:1},efectos:{cegar:.35},descripcion:"Le entra sueño."})}),mt(2,{rama:"Curación",t:$e({id:"ar-cirugia",nombre:"Cirugía de campaña",poder:0,precision:1,energia:30,dano:"golpe",mov:"quieto",anim:{forma:"cura",color:c.oro},efectos:{cura:.4,unaVez:!0},descripcion:"Una vez por combate: cura mucho."})},{rama:"Venenos",t:$e({id:"ar-nube-toxica",nombre:"Nube tóxica",poder:80,precision:.9,energia:30,dano:"golpe",anim:{forma:"nube",color:c.hoja},efectos:{cegar:.2},descripcion:"Un frasco que no deberías oler."})}),mt(3,{rama:"Maestría",t:$e({id:"ar-segundo-aliento",nombre:"Segundo aliento",poder:0,precision:1,energia:20,dano:"golpe",mov:"quieto",anim:{forma:"cura",color:c.espuma},efectos:{cura:.25,mejora:{stat:"fuerza",cantidad:.3}},descripcion:"Cura y da fuerzas."})},{rama:"Leyenda",t:$e({id:"ar-punto-vital",nombre:"Punto vital",poder:150,precision:.95,energia:45,dano:"golpe",anim:{forma:"impacto",tam:2,color:c.magenta},efectos:{ignoraDefensa:.8},descripcion:"Conoce el cuerpo mejor que nadie."})})]},cocinero:{escalones:[mt(0,{rama:"Patadas",t:$e({id:"ar-patada-sarten",nombre:"Patada de sartén",poder:70,precision:.95,energia:12,dano:"golpe",anim:{forma:"giro",color:c.piedra},descripcion:"Patada con estilo de cocina."})},{rama:"Guisos",t:$e({id:"ar-caldo",nombre:"Caldo caliente",poder:0,precision:1,energia:10,dano:"golpe",mov:"quieto",anim:{forma:"cura",color:c.naranja},efectos:{cura:.15},descripcion:"Un tazón que levanta a un muerto."})}),mt(1,{rama:"Patadas",t:$e({id:"ar-picadillo",nombre:"Picadillo",poder:20,precision:.9,energia:20,golpes:4,dano:"corte",anim:{forma:"corte",lineas:2,color:c.hueso},descripcion:"Lo pica como a una cebolla."})},{rama:"Guisos",t:$e({id:"ar-picante",nombre:"Salsa picante",poder:0,precision:1,energia:15,dano:"golpe",mov:"quieto",anim:{forma:"aura",color:c.rojo},efectos:{mejora:{stat:"fuerza",cantidad:.35}},descripcion:"Pica tanto que da fuerza."})}),mt(2,{rama:"Fuego",t:$e({id:"ar-flambeado",nombre:"Flambeado",poder:110,precision:.85,energia:30,dano:"golpe",anim:{forma:"onda",color:c.naranja,haciaRival:!0},descripcion:"Una llamarada de cocina."})},{rama:"Guisos",t:$e({id:"ar-festin",nombre:"Festín",poder:0,precision:1,energia:25,dano:"golpe",mov:"quieto",anim:{forma:"cura",color:c.oro},efectos:{cura:.3,energia:20,unaVez:!0},descripcion:"Una vez por combate: comilona."})}),mt(3,{rama:"Maestría",t:$e({id:"ar-patada-volcan",nombre:"Patada volcán",poder:160,precision:.85,energia:45,dano:"golpe",mov:"salto",anim:{forma:"salto",color:c.rojo},descripcion:"La pierna arde como un horno."})},{rama:"Leyenda",t:$e({id:"ar-menu-completo",nombre:"Menú del día",poder:35,precision:.95,energia:45,golpes:4,dano:"golpe",mov:"embestida",anim:{forma:"garras",color:c.oro},descripcion:"Primero, segundo, postre... y café."})})]},cientifico:{escalones:[mt(0,{rama:"Química",t:$e({id:"ar-frasco",nombre:"Frasco explosivo",poder:75,precision:.85,energia:15,dano:"disparo",anim:{forma:"impacto",color:c.hoja},descripcion:"No agitar."})},{rama:"Ingenio",t:$e({id:"ar-analizar",nombre:"Analizar",poder:0,precision:1,energia:10,dano:"golpe",mov:"quieto",anim:{forma:"aura",color:c.bajio},efectos:{mejora:{stat:"velocidad",cantidad:.3}},descripcion:"Estudia al rival."})}),mt(1,{rama:"Química",t:$e({id:"ar-humo",nombre:"Bomba de humo",poder:0,precision:1,energia:15,dano:"golpe",mov:"quieto",anim:{forma:"nube",color:c.piedra,sobreMi:!0},efectos:{esquiva:.5,cegar:.25},descripcion:"Humo por todas partes."})},{rama:"Ingenio",t:$e({id:"ar-trampa-muelle",nombre:"Trampa de muelle",poder:85,precision:.95,energia:20,dano:"golpe",anim:{forma:"enredo",color:c.niebla},descripcion:"Un artefacto que salta del suelo."})}),mt(2,{rama:"Electricidad",t:$e({id:"ar-descarga",nombre:"Descarga",poder:115,precision:.85,energia:30,dano:"disparo",mov:"quieto",anim:{forma:"rayo",color:c.lila},descripcion:"Una chispa enorme."})},{rama:"Ingenio",t:$e({id:"ar-armadura",nombre:"Armadura de latón",poder:0,precision:1,energia:20,dano:"golpe",mov:"quieto",anim:{forma:"escudo",tipo:"burbuja",color:c.oro},efectos:{bloqueo:.75,prioridad:!0},descripcion:"Un invento que para casi todo."})}),mt(3,{rama:"Maestría",t:$e({id:"ar-canon-vapor",nombre:"Cañón de vapor",poder:165,precision:.85,energia:45,dano:"disparo",mov:"quieto",anim:{forma:"proyectil",n:1,color:c.niebla,tam:4},descripcion:"El gran invento de su vida."})},{rama:"Leyenda",t:$e({id:"ar-formula-x",nombre:"Fórmula X",poder:0,precision:1,energia:30,dano:"golpe",mov:"quieto",anim:{forma:"aura",color:c.magenta},efectos:{mejora:{stat:"fuerza",cantidad:.6},cura:.15,unaVez:!0},descripcion:"Una vez por combate: se convierte en otro."})})]}};function X_(t,e,n){const i=t?Rr[t]:void 0;return!i||!e?.length?[]:i.requiere&&n&&!(i.requiere===n||i.requiere==="punos"&&n==="escudo")?[]:i.escalones.flatMap(a=>a.opciones.filter(o=>e.includes(o.t.id)).map(o=>o.t))}function Ol(t,e,n){const i=t?Rr[t]:void 0;return i?i.escalones.filter(a=>e>=a.nivel&&!a.opciones.some(o=>n?.includes(o.t.id))):[]}const mr=36e5,pc=4*mr,Ai={tormenta:{nombre:"Gran tormenta",icono:"⛈",texto:"Una tormenta enorme cubre el mar. Las olas son altas como casas.",efecto:"Los viajes tardan un 30% más, pero entrenar bajo la lluvia da +50% de experiencia."},viento:{nombre:"Viento a favor",icono:"🌬",texto:"Sopla un viento fuerte y constante. Las velas van llenas.",efecto:"Los viajes son un 30% más rápidos."},flota:{nombre:"La Flota de la Marina",icono:"⚓",texto:"Una gran flota de la Marina patrulla el mar buscando criminales.",efecto:"Vencer a marines da un 50% más de recompensa. Los marines ganan un 50% más de méritos."},tesoro:{nombre:"Tesoro a la vista",icono:"💰",texto:"Una tormenta ha desenterrado un viejo tesoro en una isla.",efecto:"Explora esa isla para llevarte tu parte del tesoro (una vez por evento).",conIsla:!0},fantasma:{nombre:"El Barco Fantasma",icono:"👻",texto:"Un barco fantasma ha anclado junto a una isla. Su capitán desafía a todo el que se acerque.",efecto:"Pelea en esa isla contra el Capitán Fantasma. Si lo vences: mucha experiencia y doblones (una vez por evento).",conIsla:!0},fiesta:{nombre:"Fiesta en los puertos",icono:"🎉",texto:"Todas las tabernas del mar están de fiesta. Música, grog y cuentos.",efecto:"Descansar da experiencia (+50% más en islas con taberna)."}};function gh(t,e){const n=Un(t*7919+e*104729>>>0);if(n()<.2)return null;const i=Object.keys(Ai),a=i[Math.floor(n()*i.length)],o=e*pc+Math.floor(n()*mr),r=o+2*mr+Math.floor(n()*mr);let s;if(Ai[a].conIsla){const l=Ut().filter(d=>d.bioma!=="flotante"&&It[d.zona].nivelMinimo<=10);s=l[Math.floor(n()*l.length)]}return{id:`${t}-${e}`,tipo:a,mar:t,desde:o,hasta:r,isla:s}}function Eo(t,e=Date.now()){const n=Math.floor(e/pc);for(const i of[n,n-1]){const a=gh(t,i);if(a&&e>=a.desde&&e<a.hasta)return a}return null}function Y_(t,e=Date.now()){const n=Math.floor(e/pc);for(let i=n;i<n+6;i++){const a=gh(t,i);if(a&&a.desde>e)return a}return null}const kr=(t,e=Date.now())=>Eo(t.mar??1,e),zl=(t,e,n=Date.now())=>kr(t,n)?.tipo===e,mc=(t,e)=>(t.eventos??[]).includes(e.id),vh=(t,e)=>({...t,eventos:[...t.eventos??[],e.id].slice(-20)});function Z_(t,e=Date.now()){const n=kr(t,e);return n?.tipo==="tormenta"?1.3:n?.tipo==="viento"?.7:1}const K_=t=>Math.min(1200,300+30*t),J_=t=>({xp:30*t*t,oro:Math.min(1e3,400+25*t)}),Q_=36e5,ex=12,tx=3,Jd=t=>new Date(t).toISOString().slice(0,10),He=(t,e)=>t.rasgos.includes(e),Ve=(t,e,n)=>({...t,registro:[...t.registro??[],[e,n]].slice(-40)}),Ct=(t,e)=>t.creador?t:{...t,doblones:Math.max(0,t.doblones+e)},Dt=(t,e)=>{let n=t.nivel,i=(t.xp??0)+e;for(;i>=50*n*n&&n<80;)i-=50*n*n,n++;return{...t,nivel:n,xp:i}},bh=[{id:"naufrago",titulo:"Un náufrago",texto:"Flotando agarrado a un tablón, un náufrago pide ayuda a gritos. Subirlo a bordo cuesta comida y tiempo.",puede:()=>!0,opciones:[{id:"salvar",texto:"🛟 Salvarlo (−50 doblones)",efecto:(t,e)=>{const n=Dt(Ct(t,-50),20+t.nivel*4);return{p:Ve(n,e,"Salvó a un náufrago. Le contó historias de islas lejanas."),texto:"Lo salvas. Agradecido, te cuenta secretos del mar (+experiencia)."}}},{id:"ignorar",texto:"⛵ Seguir de largo",efecto:(t,e)=>({p:Ve(t,e,"Dejó atrás a un náufrago. Los gritos se perdieron en el viento."),texto:"Sigues tu rumbo. Los gritos se pierden en el viento."})}],porCaracter:t=>He(t,"honrado")||He(t,"leal")||He(t,"valiente")?"salvar":"ignorar"},{id:"cofre",titulo:"Un cofre sospechoso",texto:"Entre las rocas aparece un cofre cerrado. Tiene marcas extrañas en la cerradura... podría tener trampa.",puede:()=>!0,opciones:[{id:"abrir",texto:"🗝 Abrirlo",efecto:(t,e)=>(e/1e3|0)%3!==0?{p:Ve(Ct(t,400),e,"Abrió un cofre misterioso: ¡400 doblones dentro!"),texto:"¡Clic! Dentro hay 400 doblones."}:{p:Ve(Ct(t,-150),e,"Abrió un cofre con trampa y tuvo que pagar 150 doblones en curas."),texto:"¡Era una trampa! Las curas te cuestan 150 doblones."}},{id:"dejar",texto:"🚶 Dejarlo donde está",efecto:(t,e)=>({p:Ve(t,e,"Dejó un cofre sospechoso sin tocar. Nunca sabrá qué había dentro."),texto:"Más vale prevenir. Nunca sabrás qué había dentro."})}],porCaracter:t=>He(t,"prudente")?"dejar":"abrir"},{id:"soborno",titulo:"Un soborno",texto:"Un pirata acorralado te ofrece 500 doblones a cambio de dejarlo escapar.",puede:t=>t.bando==="marine",opciones:[{id:"aceptar",texto:"💰 Aceptar los 500 doblones",efecto:(t,e)=>({p:Ve({...Ct(t,500),meritos:Math.max(0,(t.meritos??0)-20)},e,"Aceptó un soborno. La Marina sospecha algo (−20 méritos)."),texto:"Cobras 500 doblones... pero la Marina sospecha (−20 méritos)."})},{id:"capturar",texto:"⚓ Rechazarlo y capturarlo",efecto:(t,e)=>{const n=t.capturas??{pirata:0,revolucionario:0};return{p:Ve({...t,meritos:(t.meritos??0)+15,capturas:{...n,pirata:n.pirata+1}},e,"Rechazó un soborno y capturó al pirata (+15 méritos)."),texto:"La justicia no se vende: lo capturas (+15 méritos)."}}}],porCaracter:t=>He(t,"avaricioso")&&!He(t,"honrado")?"aceptar":"capturar"},{id:"traicion",titulo:"Una propuesta de traición",texto:"Un tripulante te susurra un plan: robar parte del botín al capitán esta noche y desaparecer.",puede:t=>!!jt(t)&&jt(t).capitan!==t.id,opciones:[{id:"traicionar",texto:"🗡 Robar el botín y marcharse",efecto:(t,e)=>({p:Ve({...Ct(t,600),tripulacion:void 0,separado:void 0},e,"Traicionó a su tripulación: robó parte del botín y se marchó."),texto:"Robas 600 doblones y te largas. Ya no tienes tripulación."})},{id:"leal",texto:"🤝 Avisar al capitán",efecto:(t,e)=>({p:Ve(Dt(t,30+t.nivel*5),e,"Descubrió una traición y avisó al capitán. La tripulación confía más en él."),texto:"Avisas al capitán. La tripulación confía más en ti (+experiencia)."})}],porCaracter:t=>He(t,"leal")||He(t,"honrado")?"leal":He(t,"avaricioso")?"traicionar":"leal"},{id:"reto",titulo:"Un reto de honor",texto:"Un viejo espadachín te desafía: «Demuestra lo que vales». Si ganas, aprenderás de él; si pierdes, te dolerá el orgullo.",puede:()=>!0,opciones:[{id:"aceptar",texto:"⚔ Aceptar el reto",efecto:(t,e)=>He(t,"valiente")||He(t,"rudo")||(e/1e3|0)%2===0?{p:Ve(Dt(t,40+t.nivel*6),e,"Ganó un reto de honor contra un viejo espadachín."),texto:"¡Ganas! El viejo sonríe y te enseña un par de trucos (+experiencia)."}:{p:Ve(Dt(t,10),e,"Perdió un reto de honor, pero aprendió la lección."),texto:"Pierdes, pero aprendes la lección (+un poco de experiencia)."}},{id:"rechazar",texto:"🙇 Rechazarlo con respeto",efecto:(t,e)=>({p:Ve(t,e,"Rechazó con respeto un reto de honor."),texto:"Rechazas el reto con una reverencia."})}],porCaracter:t=>He(t,"valiente")||He(t,"orgulloso")||He(t,"rudo")?"aceptar":"rechazar"},{id:"mapa",titulo:"Un mapa a la venta",texto:"En el puerto, un tipo con un solo ojo vende «el mapa de un tesoro» por 200 doblones.",puede:t=>t.doblones>=200,opciones:[{id:"comprar",texto:"🗺 Comprarlo (−200 doblones)",efecto:(t,e)=>(e/1e3|0)%2===0?{p:Ve(Ct(t,300),e,"Compró un mapa del tesoro... ¡y era de verdad! Sacó 500 doblones (300 de ganancia)."),texto:"¡Era verdadero! Encuentras 500 doblones (+300 de ganancia)."}:{p:Ve(Ct(t,-200),e,"Le vendieron un mapa falso por 200 doblones."),texto:"El mapa era falso. Adiós a 200 doblones."}},{id:"pasar",texto:"🙅 No fiarse",efecto:(t,e)=>({p:Ve(t,e,"No se fió de un vendedor de mapas tuerto."),texto:"No te fías. El tuerto se va refunfuñando."})}],porCaracter:t=>He(t,"curioso")||He(t,"avaricioso")?"comprar":"pasar"},{id:"denuncia",titulo:"La Marina ofrece perdón",texto:"Un oficial de la Marina te ofrece 400 doblones y olvidar tus delitos si delatas a otros rebeldes.",puede:t=>t.bando==="revolucionario",opciones:[{id:"delatar",texto:"📜 Delatar (+400 doblones)",efecto:(t,e)=>({p:Ve({...Ct(t,400),recompensa:Math.floor((t.recompensa??0)*.9)},e,"Delató a otros rebeldes a cambio de dinero. Su recompensa baja un 10%."),texto:"Cobras 400 doblones y tu recompensa baja un 10%... pero los tuyos no lo olvidarán."})},{id:"negarse",texto:"✊ Negarse",efecto:(t,e)=>({p:Ve(Dt(t,25+t.nivel*5),e,"Se negó a delatar a sus compañeros. La revolución sigue en pie."),texto:"Te niegas. La causa es más fuerte que el oro (+experiencia)."})}],porCaracter:t=>He(t,"avaricioso")&&!He(t,"leal")?"delatar":"negarse"},{id:"motin",titulo:"Motín a bordo",texto:"La tripulación protesta: dicen que la comida es mala y la paga peor. Algunos hablan de cambiar de capitán.",puede:t=>jt(t)?.capitan===t.id,opciones:[{id:"pagar",texto:"💰 Subir la paga (−300 doblones)",efecto:(t,e)=>({p:Ve(Dt(Ct(t,-300),30+t.nivel*5),e,"Calmó un motín subiendo la paga. La tripulación brindó por su capitán."),texto:"Pagas y la tripulación brinda por ti (+experiencia)."})},{id:"mano-dura",texto:"✊ Mano dura",efecto:(t,e)=>He(t,"rudo")||He(t,"carismatico")||He(t,"valiente")?{p:Ve(Dt(t,40+t.nivel*6),e,"Aplastó un motín con un solo grito. Nadie volvió a protestar."),texto:"Un grito tuyo y todos vuelven a su puesto (+experiencia)."}:{p:Ve(Ct(t,-200),e,"Intentó aplastar un motín y los amotinados le robaron 200 doblones antes de calmarse."),texto:"No te hacen caso: te roban 200 doblones antes de calmarse."}}],porCaracter:t=>He(t,"rudo")||He(t,"orgulloso")?"mano-dura":"pagar"},{id:"cueva",titulo:"Gritos en una cueva",texto:"La marea está subiendo y desde una cueva se oyen gritos: unos pescadores se han quedado atrapados.",puede:()=>!0,opciones:[{id:"rescatar",texto:"🛟 Entrar a rescatarlos",efecto:(t,e)=>({p:Ve(Dt(t,35+t.nivel*6),e,"Rescató a unos pescadores atrapados en una cueva. En el pueblo cuentan su historia."),texto:"¡Los sacas a todos! El pueblo entero te aplaude (+experiencia)."})},{id:"avisar",texto:"🔔 Avisar al pueblo y seguir",efecto:(t,e)=>({p:Ve(Dt(t,10),e,"Avisó al pueblo de unos pescadores atrapados y siguió su camino."),texto:"Avisas al pueblo y sigues tu camino."})}],porCaracter:t=>He(t,"valiente")||He(t,"honrado")||He(t,"leal")?"rescatar":"avisar"},{id:"hombre-agua",titulo:"¡Hombre al agua!",texto:"Una ola enorme barre la cubierta y un marinero cae al mar embravecido.",puede:()=>!0,opciones:[{id:"saltar",texto:"🏊 Saltar a por él",efecto:(t,e)=>({p:Ve(Dt(t,40+t.nivel*5),e,"Saltó al mar embravecido para salvar a un marinero. Lo consiguió."),texto:"Saltas sin pensarlo y lo sacas del agua (+experiencia)."})},{id:"cabo",texto:"🪢 Lanzarle un cabo",efecto:(t,e)=>({p:Ve(Dt(t,15+t.nivel*2),e,"Lanzó un cabo a un marinero caído al mar y lo subió a bordo."),texto:"Le lanzas un cabo y lo subes a bordo (+un poco de experiencia)."})}],porCaracter:t=>He(t,"valiente")?"saltar":"cabo"},{id:"dados",titulo:"Partida de dados",texto:"En la taberna, un viejo lobo de mar te invita a una partida de dados: 200 doblones a doble o nada.",puede:t=>t.doblones>=200,opciones:[{id:"jugar",texto:"🎲 Jugar (200 doblones)",efecto:(t,e)=>(e/1e3|0)%2===0||He(t,"astuto")&&(e/1e3|0)%3!==0?{p:Ve(Ct(t,200),e,"Ganó 200 doblones a los dados en la taberna."),texto:"¡Seis y seis! Ganas 200 doblones."}:{p:Ve(Ct(t,-200),e,"Perdió 200 doblones a los dados en la taberna."),texto:"Uno y dos... pierdes 200 doblones."}},{id:"no",texto:"🍺 Solo tomar algo",efecto:(t,e)=>({p:Ve(t,e,"Rechazó una partida de dados y se tomó un grog tranquilo."),texto:"Te tomas un grog tranquilo y escuchas historias."})}],porCaracter:t=>He(t,"avaricioso")||He(t,"astuto")?"jugar":"no"},{id:"grumete",titulo:"Un niño quiere embarcar",texto:"En el puerto, un niño te ruega que lo lleves contigo: «¡Quiero ser como tú!».",puede:()=>!0,opciones:[{id:"llevar",texto:"🧒 Llevarlo de grumete (−50 doblones)",efecto:(t,e)=>({p:Ve(Dt(Ct(t,-50),25+t.nivel*4),e,"Aceptó a un niño como grumete. Enseñarle le hizo aprender a él también."),texto:"Lo aceptas. Enseñarle te hace aprender a ti (+experiencia)."})},{id:"casa",texto:"🏠 Mandarlo a casa",efecto:(t,e)=>({p:Ve(t,e,"Mandó a casa a un niño que quería embarcar. «Vuelve cuando seas mayor»."),texto:"«Vuelve cuando seas mayor», le dices."})}],porCaracter:t=>He(t,"carismatico")||He(t,"leal")?"llevar":"casa"},{id:"prisionero",titulo:"Un prisionero inocente",texto:"Un prisionero jura que es inocente y que lo encerraron por error. Sus ojos parecen sinceros.",puede:t=>t.bando==="marine",opciones:[{id:"liberar",texto:"🔓 Investigar y liberarlo",efecto:(t,e)=>({p:Ve(Dt({...t,meritos:Math.max(0,(t.meritos??0)-5)},30+t.nivel*5),e,"Liberó a un prisionero inocente. A sus jefes no les gustó (−5 méritos), pero durmió tranquilo."),texto:"Era inocente. Lo liberas; tus jefes protestan (−5 méritos, +experiencia)."})},{id:"mantener",texto:"⚖ Las órdenes son las órdenes",efecto:(t,e)=>({p:Ve({...t,meritos:(t.meritos??0)+10},e,"Mantuvo encerrado a un prisionero que decía ser inocente (+10 méritos)."),texto:"Cumples las órdenes (+10 méritos)."})}],porCaracter:t=>He(t,"honrado")?"liberar":"mantener"},{id:"espia",titulo:"Un espía entre los tuyos",texto:"Descubres que un nuevo compañero de la célula manda cartas a la Marina.",puede:t=>t.bando==="revolucionario",opciones:[{id:"desenmascarar",texto:"🕵 Desenmascararlo",efecto:(t,e)=>({p:Ve(Dt(t,30+t.nivel*5),e,"Desenmascaró a un espía de la Marina dentro de la revolución."),texto:"Lo desenmascaras delante de todos (+experiencia)."})},{id:"enganar",texto:"📜 Usarlo para engañar a la Marina",efecto:(t,e)=>He(t,"astuto")||He(t,"inteligente")||(e/1e3|0)%2===0?{p:Ve(Ct(t,350),e,"Usó a un espía para mandar pistas falsas a la Marina y robó 350 doblones de un convoy."),texto:"¡La Marina cae en la trampa! Robas 350 doblones de un convoy."}:{p:Ve(t,e,"Intentó engañar a la Marina con un espía, pero el espía huyó."),texto:"El espía se da cuenta y huye. Nada que hacer."}}],porCaracter:t=>He(t,"astuto")||He(t,"inteligente")?"enganar":"desenmascarar"},{id:"reparto",titulo:"El reparto del botín",texto:"Tras un buen golpe, toca repartir el botín. Todos te miran.",puede:t=>t.bando==="pirata",opciones:[{id:"iguales",texto:"🤝 A partes iguales",efecto:(t,e)=>({p:Ve(Dt(Ct(t,100),25+t.nivel*4),e,"Repartió el botín a partes iguales. Su gente le sería fiel hasta el fin del mundo."),texto:"Partes iguales: +100 doblones y la lealtad de todos (+experiencia)."})},{id:"mayor",texto:"💰 Quedarse la mayor parte",efecto:(t,e)=>({p:Ve({...Ct(t,400),recompensa:(t.recompensa??0)+5e3*t.nivel},e,"Se quedó la mayor parte del botín. Su fama de codicioso hizo subir su recompensa."),texto:"Te quedas 400 doblones. Tu fama de codicioso sube tu recompensa."})}],porCaracter:t=>He(t,"avaricioso")&&!He(t,"leal")?"mayor":"iguales"},{id:"pulpo",titulo:"Un pulpo gigante",texto:"Unos tentáculos enormes salen del agua y rodean el barco. ¡Un pulpo gigante bloquea el paso!",puede:t=>t.nivel>=5,opciones:[{id:"luchar",texto:"⚔ Luchar contra él",efecto:(t,e)=>He(t,"valiente")||He(t,"rudo")||t.nivel>=15||(e/1e3|0)%2===0?{p:Ve(Dt(t,50+t.nivel*8),e,"Venció a un pulpo gigante que bloqueaba el paso. Los marineros lo cuentan en todas las tabernas."),texto:"¡El pulpo huye al fondo del mar! (+mucha experiencia)"}:{p:Ve(Ct(t,-150),e,"Un pulpo gigante destrozó parte del barco. Las reparaciones costaron 150 doblones."),texto:"El pulpo destroza la borda. Las reparaciones cuestan 150 doblones."}},{id:"rodear",texto:"🧭 Dar un largo rodeo",efecto:(t,e)=>({p:Ve(t,e,"Dio un largo rodeo para evitar a un pulpo gigante."),texto:"Das un largo rodeo. Mejor así."})}],porCaracter:t=>He(t,"valiente")||He(t,"orgulloso")?"luchar":"rodear"},{id:"cancion",titulo:"Una canción en la niebla",texto:"Entre la niebla se oye una canción preciosa que parece llamarte hacia unas rocas.",puede:()=>!0,opciones:[{id:"seguir",texto:"🎶 Seguir la canción",efecto:(t,e)=>He(t,"curioso")||(e/1e3|0)%2===0?{p:Ve(Ct(t,350),e,"Siguió una canción en la niebla y encontró un barco hundido con 350 doblones."),texto:"Detrás de las rocas hay un barco hundido: ¡350 doblones!"}:{p:Ve(Ct(t,-100),e,"Siguió una canción en la niebla y encalló en unas rocas (−100 doblones)."),texto:"¡Encallas en las rocas! Reparar cuesta 100 doblones."}},{id:"tapar",texto:"🙉 Taparse los oídos",efecto:(t,e)=>({p:Ve(t,e,"Se tapó los oídos ante una canción en la niebla. Nunca supo de dónde venía."),texto:"Te tapas los oídos hasta que la niebla pasa."})}],porCaracter:t=>He(t,"curioso")?"seguir":"tapar"},{id:"mercader",titulo:"Un mercader de grog",texto:"Un barco mercante se acerca: venden grog del bueno, 3 jarras por 90 doblones.",puede:t=>t.doblones>=90,opciones:[{id:"comprar",texto:"🍺 Comprar 3 grogs (−90 doblones)",efecto:(t,e)=>{const n=t.bolsa??{grog:0,botiquin:0};return{p:Ve({...Ct(t,-90),bolsa:{...n,grog:n.grog+3}},e,"Compró 3 jarras de grog a un mercader."),texto:"Compras 3 grogs para la bolsa. Te curarán en combate."}}},{id:"no",texto:"🙅 No, gracias",efecto:(t,e)=>({p:Ve(t,e,"Rechazó el grog de un mercader."),texto:"El mercader se aleja buscando otro cliente."})}],porCaracter:t=>He(t,"gloton")?"comprar":"no"},{id:"rival",titulo:"Un rival del pasado",texto:"En el muelle reconoces a alguien: el que se burló de ti cuando eras un don nadie. Te mira con desprecio.",puede:t=>t.nivel>=3,opciones:[{id:"enfrentar",texto:"⚔ Darle una lección",efecto:(t,e)=>{const n=t.bando==="marine"?{meritos:(t.meritos??0)+5}:{recompensa:(t.recompensa??0)+3e3*t.nivel};return{p:Ve(Dt({...t,...n},30+t.nivel*5),e,"Le dio una lección a un viejo rival en el muelle. Ya nadie se ríe de él."),texto:`Le das una lección que no olvidará (+experiencia${t.bando==="marine"?", +5 méritos":", tu recompensa sube"}).`}}},{id:"ignorar",texto:"😌 Ignorarlo",efecto:(t,e)=>({p:Ve(Dt(t,10),e,"Ignoró a un viejo rival. «No vale la pena»."),texto:"«No vale la pena». Sigues tu camino con la cabeza alta."})}],porCaracter:t=>He(t,"orgulloso")||He(t,"rudo")?"enfrentar":"ignorar"},{id:"carta",titulo:"Una carta de casa",texto:"Llega una carta de tu familia: necesitan dinero para arreglar el tejado antes del invierno.",puede:t=>t.doblones>=250,opciones:[{id:"enviar",texto:"✉ Enviarles 250 doblones",efecto:(t,e)=>({p:Ve(Dt(Ct(t,-250),30+t.nivel*5),e,"Envió 250 doblones a su familia. La carta de respuesta le dio fuerzas."),texto:"Les envías el dinero. Su carta de respuesta te da fuerzas (+experiencia)."})},{id:"luego",texto:"⏳ Ya les mandaré más adelante",efecto:(t,e)=>({p:Ve(t,e,"Guardó una carta de su familia sin contestar."),texto:"Guardas la carta en el bolsillo... ya les escribirás."})}],porCaracter:t=>He(t,"leal")||He(t,"honrado")||t.sueno==="familia"?"enviar":"luego"}],_h=t=>bh.find(e=>e.id===t)??null;function nx(t,e,n){const[i,a]=(t.momentoDia??"").split("#"),o=i===Jd(n)?Number(a||1):0;if(t.momento||o>=tx||e()>.12)return null;const r=bh.filter(l=>l.puede(t));if(!r.length)return null;const s=r[Math.floor(e()*r.length)];return{p:{...t,momento:{id:s.id,desde:n,caduca:n+ex*Q_},momentoDia:`${Jd(n)}#${o+1}`},texto:`tiene un momento clave: ${s.titulo.toLowerCase()}`}}function xh(t,e,n){const i=t.momento&&_h(t.momento.id);if(!i)return null;const a=e===null,o=i.opciones.find(s=>s.id===(e??i.porCaracter(t)))??i.opciones[0],r=o.efecto({...t,momento:void 0},n);return{p:r.p,texto:a?`decidió solo («${o.texto.replace(/^\S+\s/,"")}»): ${r.texto}`:r.texto}}const Qd=["la Vieja Remedios","el Tuerto Anselmo","Doña Quiteria","el Hermano Celso","Maese Gorka","la Capitana Iria","el Abuelo Tiburcio","Madre Coral","el Silencioso Bento","Doña Salitre","el Gran Faustino","Ama Lucía"],so=t=>t.especial==="maestro",Pr=t=>Qd[t.id%Qd.length];function ix(t,e){const n=Et(t);if(!so(n))return{p:t,multiplicador:1};if((t.maestros??[]).includes(n.id))return{p:t,multiplicador:2};const i=structuredClone(an(t)),a=no.filter(r=>!(r.id in i.habilidades)&&r.nivelMin<=Math.max(t.nivel,3)&&Zl(r,i));let o=`entrenó con ${Pr(n)}, que vive en ${n.nombre}`;if(a.length){const r=a[(n.id+t.nivel)%a.length];i.habilidades[r.id]=1,o+=` y aprendió gratis la habilidad «${r.nombre}»`}return{p:Ve({...t,arsenal:i,maestros:[...t.maestros??[],n.id]},e,`${o[0].toUpperCase()}${o.slice(1)}.`),multiplicador:2,texto:o}}function Gr(t){const e=jt(t);return!e||e.capitan===t.id?null:[...bn(),...Hn()].find(n=>n.id===e.capitan)??null}const ax=t=>!t.separado&&!!Gr(t);function Mh(t,e,n=Date.now()){const i=Gr(t);if(!i)return{p:t,volvio:!1};if(t.separado&&!e)return{p:t,volvio:!1};const a=Aa(i,n);if(a.navegando||a.islaId===void 0)return{p:t.separado&&e?{...t,separado:!1}:t,volvio:!!t.separado&&e};if(!t.separado&&t.islaId===a.islaId)return{p:t,volvio:!1};const o=jt(t),r=Ut()[a.islaId],s=[n,`Volvió al barco de «${o.nombre}», en ${r.nombre}.`];return{p:{...t,separado:!1,islaId:a.islaId,accion:t.accion?.tipo==="viajar"?void 0:t.accion,registro:t.separado?[...t.registro??[],s].slice(-40):t.registro},volvio:!!t.separado}}const bo={pasear:"Paseando",entrenar:"Entrenando",explorar:"Explorando",descansar:"Descansando",viajar:"Navegando"},ox={pasear:45,entrenar:60,explorar:75,descansar:40},rx=t=>((t+180)%360+360)%360-180,Bl=(t,e)=>Math.hypot(rx(t.lon-e.lon)*Math.cos((t.lat+e.lat)/2*Math.PI/180),t.lat-e.lat),Ta=(t,e)=>Math.round(Math.min(240,30+Bl(t,e)*12));function gr(t,e=6){return Ut().filter(n=>n.id!==t.id).sort((n,i)=>Bl(t,n)-Bl(t,i)).slice(0,e)}function vr(t,e,n,i,a=!1){if(e==="viajar"&&i){const o=Et(t),r=(_u(t)==="navegante"?.9:1)*(t.estilo==="navegante"?.9:1);return{tipo:e,desde:n,hasta:n+Math.round(Ta(o,i)*Kh[t.barco??"barca"]*r*Z_(t,n)*1e3),origen:o.id,destino:i.id,mandada:a}}return{tipo:e,desde:n,hasta:n+ox[e]*1e3,mandada:a}}function Is(t,e,n){const i=s=>t.rasgos.includes(s),a=[["pasear",3],["entrenar",2+(t.objetivo==="fuerte"?2:0)+(i("orgulloso")?1:0)+(i("valiente")?1:0)],["explorar",2+(i("curioso")?2:0)+(t.objetivo==="fruta"||t.objetivo==="fortuna"?2:0)+(i("avaricioso")?1:0)],["descansar",1+(i("gloton")?1:0)+(i("prudente")?1:0)],["viajar",ax(t)?0:1+(i("curioso")?1:0)+(t.objetivo==="zona"||t.objetivo==="tripulacion"?2:0)]];let o=e()*a.reduce((s,[,l])=>s+l,0),r="pasear";for(const[s,l]of a)if((o-=l)<=0){r=s;break}if(r==="viajar"){const s=gr(Et(t),4).filter(l=>It[l.zona].nivelMinimo<=t.nivel+3);return s.length?vr(t,"viajar",n,s[Math.floor(e()*s.length)]):vr(t,"pasear",n)}return vr(t,r,n)}const gc={oro:t=>300+t*40,xp:t=>Math.round(75*t*t),victorias:10},sx=t=>new Date(t).toISOString().slice(0,10);function vc(t,e){const n=sx(e);return t.ganado?.dia===n?{...t.ganado}:{dia:n,oro:0,xp:0,victorias:0}}function Sh(t,e,n=Date.now()){if(t.creador)return{p:t,oro:0};const i=vc(t,n),a=Math.max(0,Math.min(e,gc.oro(t.nivel)-i.oro));return i.oro+=a,{p:{...t,doblones:t.doblones+a,ganado:i},oro:a}}function yh(t,e=Date.now()){const n=vc(t,e);return n.victorias++,{p:{...t,ganado:n},premio:n.victorias<=gc.victorias}}function xa(t,e,n=Date.now()){const i=vc(t,n);e=Math.max(0,Math.min(e,gc.xp(t.nivel)-i.xp)),i.xp+=e,t={...t,ganado:i};let a=t.nivel,o=(t.xp??0)+e,r=0;for(;o>=50*a*a;)o-=50*a*a,a++,r++;return{p:{...t,nivel:Math.min(80,a),xp:o},subidas:r,xp:e}}function lx(t,e,n){const i=[...t.registro??[]],a=Et(t);let o;switch(e.tipo){case"entrenar":{t=Gi(t,"entrenos");const r=ix(t,e.hasta);t=r.p;const s=Math.round((30+t.nivel*5)*(t.rasgos.includes("inteligente")?1.25:1)*(Fn(t,"madrugador")?1.1:1)*r.multiplicador*(zl(t,"tormenta",e.hasta)?1.5:1)),l=xa(t,s,e.hasta);t=l.p,o=r.texto??(l.subidas?`entrenó duro y subió a nivel ${t.nivel}`:l.xp?`entrenó${r.multiplicador>1?" con el maestro":""} (+${l.xp} de experiencia)`:void 0),i.push([e.hasta,`Entrenó en ${a.nombre} hasta que le dolieron los brazos.${l.subidas?` ¡Subió a nivel ${t.nivel}!`:""}`]);break}case"explorar":{t=Gi(t,"exploraciones");const r=kr(t,e.hasta);if(r?.tipo==="tesoro"&&r.isla?.id===a.id&&!mc(t,r)&&!t.creador){const l=K_(t.nivel);t={...vh(t,r),doblones:t.doblones+l},o=`¡encontró el tesoro de ${a.nombre}: ${l} doblones!`,i.push([e.hasta,`Encontró su parte del tesoro desenterrado en ${a.nombre}: ${l} doblones.`]),t=xa(t,10,e.hasta).p;break}const s=n()*(t.rasgos.includes("curioso")?1.3:1);if(s>.5){const l=Sh(t,Math.round((5+Math.floor(n()*25))*(Fn(t,"buscatesoros")?1.2:1)),e.hasta);t=l.p,l.oro?(o=`encontró ${l.oro} doblones explorando`,i.push([e.hasta,`Exploró ${a.nombre} y encontró una bolsa con ${l.oro} doblones.`])):i.push([e.hasta,`Exploró ${a.nombre}, pero hoy ya no queda nada que encontrar.`])}else if(s>(t.objetivo==="fruta"?.3:.4)){const l=Jh(t,n,e.hasta);l?(t=l.p,o=l.p.busqueda.pistas>=ni?`¡descubrió dónde está la ${Kl(l.p.busqueda.fruta).toLowerCase()}!`:"oyó algo sobre una fruta del poder",i.push([e.hasta,`En ${a.nombre}: ${l.texto}`])):i.push([e.hasta,`En ${a.nombre} oyó a un viejo hablar de un tesoro escondido... pero no dijo dónde.`])}else i.push([e.hasta,`Exploró ${a.nombre} sin encontrar nada.`]);t=xa(t,10,e.hasta).p;break}case"viajar":{const r=Ut()[e.destino];t=Gi({...t,islaId:r.id},"viajes"),o=`llegó a ${r.nombre}`,i.push([e.hasta,`Desembarcó en ${r.nombre} (${si(r.zona)}).`]);break}case"descansar":{if(zl(t,"fiesta",e.hasta)){const r=xa(t,Math.round((15+3*t.nivel)*(a.especial==="taberna"?1.5:1)),e.hasta);t=r.p,r.xp&&(o=`se fue de fiesta en ${a.nombre} (+${r.xp} de experiencia)`,i.push([e.hasta,`Bailó y cantó en la fiesta del puerto de ${a.nombre}.`]))}break}}return{p:{...t,registro:i.slice(-40)},resumen:o}}function cx(t,e=Date.now()){let n=0;for(const d of t.id)n=n*31+d.charCodeAt(0)>>>0;const i=[];let a=t.accion,o=0;const r=a;a||(a=Is(t,Un(n+Math.floor(e/1e3)),e));const s=8*36e5;for(a.hasta<e-s&&(a=Is(t,Un(n+Math.floor(e/1e3)),e-s));a.hasta<=e&&o++<200;){const d=Un(n+Math.floor(a.hasta/1e3)),h=lx(t,a,d);if(t=h.p,h.resumen&&i.push(h.resumen),t.momento&&a.hasta>t.momento.caduca){const u=xh(t,null,a.hasta);u&&(t=u.p,i.push(u.texto))}if(a.tipo!=="viajar"){const u=nx(t,d,a.hasta);u&&(t=u.p,i.push(u.texto))}a=Is(t,d,a.hasta)}t={...t,accion:a};const l=hx(t,e);return l&&(t=l.p,i.push(l.texto)),(a!==r||l)&&vt(t),{p:t,resumen:i}}const Us=864e5,dx=3,ux=.02;function hx(t,e){if(t.bando==="marine"||t.creador||!(t.recompensa??0))return null;const n=Math.max((t.ultimaFechoria??t.creado)+dx*Us,t.bajadaHasta??0),i=Math.floor((e-n)/Us);if(i<1)return null;const a=t.recompensa,o=Math.max(0,Math.round(a*Math.pow(1-ux,i)/1e3)*1e3),r=`pasó ${i===1?"un día":`${i} días`} sin dar guerra y su recompensa bajó a ${o.toLocaleString("es-ES")} doblones`;return{p:{...t,recompensa:o,bajadaHasta:n+i*Us},texto:r}}function bc(t,e,n){const i={...t,accion:vr(t,e,Date.now(),n,!0),...e==="viajar"&&Gr(t)?{separado:!0}:{}};return vt(i),i}function Aa(t,e=Date.now()){if(!t.separado){const a=Gr(t);if(a)return Aa(a,e)}const n=t.accion;if(n?.tipo==="viajar"&&n.origen!==void 0&&n.destino!==void 0&&e<n.hasta){const a=Ut(),o=a[n.origen],r=a[n.destino],s=Math.min(1,Math.max(0,(e-n.desde)/(n.hasta-n.desde)));return Zh(o,r,s)}const i=n?.tipo==="viajar"&&n.destino!==void 0&&e>=n.hasta?Ut()[n.destino]:Et(t);return{lat:i.lat,lon:i.lon,navegando:!1,islaId:i.id,rumbo:1}}const Eh=(t,e)=>{try{const n=localStorage.getItem(t);return n===null?e:n==="1"}catch{return e}},eu=(t,e)=>{try{localStorage.setItem(t,e?"1":"0")}catch{}};let Ie=null,$n=null,sn=null,Nn=null,$t=null,wa=!1,Tt=Eh("opw.sonido",!0),Zi=Eh("opw.musica",!0);function $l(){if(Ie){Ie.state==="suspended"&&Ie.resume();return}const t=window.AudioContext??window.webkitAudioContext;t&&(Ie=new t,$n=Ie.createGain(),$n.gain.value=.55,$n.connect(Ie.destination),sn=Ie.createGain(),sn.gain.value=Zi&&!wa?.22:0,sn.connect($n),Nn=Ie.createGain(),Nn.gain.value=Zi&&!wa?.18:0,Nn.connect($n),$t=Ie.createGain(),$t.gain.value=0,$t.connect($n),wa&&(sn.gain.value=0,Th()),fx(),px())}for(const t of["pointerdown","keydown"])window.addEventListener(t,$l,{once:!1,passive:!0});document.addEventListener("visibilitychange",()=>{Ie&&(document.hidden?Ie.suspend():Ie.resume())});function nt(t,e,n={}){if(!Ie||!$n)return;const i=Ie.currentTime+(n.en??0),a=Ie.createOscillator(),o=Ie.createGain();a.type=n.onda??"square",a.frequency.setValueAtTime(t,i),n.hasta&&a.frequency.exponentialRampToValueAtTime(n.hasta,i+e),o.gain.setValueAtTime(1e-4,i),o.gain.exponentialRampToValueAtTime(n.vol??.2,i+.01),o.gain.exponentialRampToValueAtTime(1e-4,i+e),a.connect(o).connect(n.destino??$n),a.start(i),a.stop(i+e+.02)}let yi=null;function zn(t,e={}){if(!Ie||!$n)return;if(!yi){yi=Ie.createBuffer(1,Ie.sampleRate,Ie.sampleRate);const r=yi.getChannelData(0);for(let s=0;s<r.length;s++)r[s]=Math.random()*2-1}const n=Ie.currentTime+(e.en??0),i=Ie.createBufferSource();i.buffer=yi;const a=Ie.createBiquadFilter();a.type=e.tipoFiltro??"lowpass",a.frequency.value=e.filtro??1200;const o=Ie.createGain();o.gain.setValueAtTime(e.vol??.3,n),o.gain.exponentialRampToValueAtTime(1e-4,n+t),i.connect(a).connect(o).connect($n),i.start(n),i.stop(n+t+.02)}const ut=t=>440*2**((t-69)/12),yt={clic(){Tt&&nt(880,.04,{onda:"square",vol:.05})},golpe(t=!1){Tt&&(zn(t?.25:.14,{vol:t?.5:.35,filtro:t?900:1600}),nt(t?110:160,.12,{onda:"square",vol:.15,hasta:60}))},critico(){Tt&&(this.golpe(!0),nt(ut(84),.12,{onda:"square",vol:.12,en:.05}))},fallo(){Tt&&zn(.18,{vol:.15,filtro:3e3,tipoFiltro:"highpass"})},cura(){Tt&&[72,76,79,84].forEach((t,e)=>nt(ut(t),.12,{onda:"triangle",vol:.18,en:e*.06}))},moneda(){Tt&&(nt(ut(83),.07,{onda:"square",vol:.12}),nt(ut(88),.18,{onda:"square",vol:.12,en:.07}))},nivel(){Tt&&[60,64,67,72,76,79].forEach((t,e)=>nt(ut(t),.16,{onda:"square",vol:.12,en:e*.08}))},victoria(){Tt&&([[67,0],[67,.12],[67,.24],[72,.4]].forEach(([t,e])=>nt(ut(t),e===.4?.6:.1,{onda:"square",vol:.14,en:e})),nt(ut(48),.8,{onda:"triangle",vol:.2,en:.4}))},derrota(){Tt&&[[67,0],[66,.25],[65,.5],[64,.75]].forEach(([t,e])=>nt(ut(t),.3,{onda:"triangle",vol:.16,en:e}))},evento(){Tt&&[69,74,78].forEach((t,e)=>nt(ut(t),.25,{onda:"triangle",vol:.15,en:e*.12}))},ataque(t){Tt&&(["corte","estocada","arco","garras"].includes(t)?(zn(.16,{vol:.3,filtro:2500,tipoFiltro:"highpass"}),nt(1400,.12,{onda:"sawtooth",vol:.05,hasta:500})):t==="proyectil"||t==="rayo"?(zn(.22,{vol:.45,filtro:1800}),nt(220,.15,{onda:"square",vol:.12,hasta:70})):t==="impacto"||t==="salto"?nt(300,.12,{onda:"square",vol:.1,hasta:900,en:0}):t==="escudo"?(nt(ut(88),.25,{onda:"square",vol:.08}),nt(ut(93),.25,{onda:"square",vol:.06,en:.02})):t==="cura"||([0,1,2,3,4].forEach(e=>nt(ut(72+e*3),.08,{onda:"triangle",vol:.1,en:e*.04})),zn(.3,{vol:.08,filtro:4e3,tipoFiltro:"highpass",en:.05})))},mejora(){Tt&&[60,64,67,72].forEach((t,e)=>nt(ut(t),.09,{onda:"square",vol:.09,en:e*.05}))},bajada(){Tt&&[72,67,64,60].forEach((t,e)=>nt(ut(t),.09,{onda:"square",vol:.08,en:e*.05}))},bloqueo(){Tt&&(nt(ut(91),.3,{onda:"square",vol:.09}),nt(ut(86),.3,{onda:"triangle",vol:.09,en:.03}),zn(.08,{vol:.2,filtro:3e3,tipoFiltro:"highpass"}))},esquiva(){Tt&&(zn(.2,{vol:.18,filtro:1200,tipoFiltro:"bandpass"}),nt(600,.15,{onda:"sine",vol:.06,hasta:1500}))},cambioArma(){Tt&&(nt(ut(76),.05,{onda:"square",vol:.08}),zn(.06,{vol:.25,filtro:4e3,tipoFiltro:"highpass",en:.06}),nt(ut(83),.08,{onda:"square",vol:.08,en:.1}))},huir(){if(Tt)for(let t=0;t<5;t++)zn(.05,{vol:.2,filtro:700,en:t*.1})},menu(){Tt&&nt(ut(84),.035,{onda:"square",vol:.06})},letra(){Tt&&nt(ut(79+Math.floor(Math.random()*3)),.02,{onda:"square",vol:.025})},vidaBaja(){Tt&&(nt(ut(88),.09,{onda:"square",vol:.06}),nt(ut(88),.09,{onda:"square",vol:.06,en:.16}))},aviso(){Tt&&(nt(ut(79),.08,{onda:"triangle",vol:.1}),nt(ut(84),.14,{onda:"triangle",vol:.1,en:.08}))}};function fx(){if(!Ie||!Nn)return;const t=Ie.sampleRate*4,e=Ie.createBuffer(1,t,Ie.sampleRate),n=e.getChannelData(0);let i=0;for(let d=0;d<t;d++)i=i*.97+(Math.random()*2-1)*.03,n[d]=i*6;const a=Ie.createBufferSource();a.buffer=e,a.loop=!0;const o=Ie.createBiquadFilter();o.type="lowpass",o.frequency.value=500;const r=Ie.createGain();r.gain.value=.5;const s=Ie.createOscillator();s.frequency.value=.12;const l=Ie.createGain();l.gain.value=.45,s.connect(l).connect(r.gain),a.connect(o).connect(r).connect(Nn),a.start(),s.start()}const tu=[[62,1],[65,.5],[69,1],[67,.5],[65,1],[64,.5],[62,1.5],[60,1],[64,.5],[67,1],[65,.5],[64,1],[62,.5],[60,1.5],[62,1],[65,.5],[69,1],[72,.5],[70,1],[69,.5],[67,1.5],[65,1],[64,.5],[62,1],[61,.5],[62,3]],Ns=[38,38,36,36,38,38,33,38];function px(){if(!Ie||!sn)return;const t=.42,e=tu.reduce((i,[,a])=>i+a,0)*t,n=i=>{if(!Ie||!sn)return;let a=0;for(const[o,r]of tu)nt(ut(o),r*t*.9,{onda:"triangle",vol:.5,en:i+a,destino:sn}),a+=r*t;Ns.forEach((o,r)=>nt(ut(o),e/Ns.length*.95,{onda:"sine",vol:.6,en:i+r*(e/Ns.length),destino:sn}))};n(.2),window.setInterval(()=>{Ie&&Ie.state==="running"&&n(.3)},(e+6)*1e3)}const mx=[[57,60,64,69,67,64,60,64],[65,69,72,69,65,69,67,65],[67,71,74,71,67,62,67,71],[68,71,76,74,71,68,64,68],[69,-1,64,69,72,71,69,67],[65,69,72,74,72,69,65,69],[74,72,69,65,62,65,69,72],[71,68,64,59,64,68,71,74]],gx=[33,29,31,28,33,29,26,28];let mo,br=0,_r=0;const or=60/150/2;function vx(){if(!(!Ie||!$t))for(;br<Ie.currentTime+.25;){const t=Math.floor(_r/8)%8,e=_r%8,n=br-Ie.currentTime,i=mx[t][e];i>0&&nt(ut(i+12),or*.85,{onda:"square",vol:.32,en:n,destino:$t}),e%2===0&&i>0&&nt(ut(i),or*.6,{onda:"square",vol:.12,en:n+.01,destino:$t});const a=gx[t]+(e%2?12:0);nt(ut(a+12),or*.9,{onda:"triangle",vol:.55,en:n,destino:$t}),(e===0||e===4)&&nt(150,.12,{onda:"sine",vol:.7,hasta:45,en:n,destino:$t}),(e===2||e===6)&&nu(.1,.35,1800,"bandpass",n),nu(.03,.12,7e3,"highpass",n),br+=or,_r++}}function nu(t,e,n,i,a){if(!Ie||!$t)return;if(!yi){yi=Ie.createBuffer(1,Ie.sampleRate,Ie.sampleRate);const d=yi.getChannelData(0);for(let h=0;h<d.length;h++)d[h]=Math.random()*2-1}const o=Ie.currentTime+a,r=Ie.createBufferSource();r.buffer=yi;const s=Ie.createBiquadFilter();s.type=i,s.frequency.value=n;const l=Ie.createGain();l.gain.setValueAtTime(e,o),l.gain.exponentialRampToValueAtTime(1e-4,o+t),r.connect(s).connect(l).connect($t),r.start(o,Math.random()*.5),r.stop(o+t+.02)}function Th(){!Ie||!$t||mo!==void 0||(Tt&&([57,60,64,69,72,76,81].forEach((t,e)=>nt(ut(t),.06,{onda:"square",vol:.1,en:e*.035})),zn(.4,{vol:.2,filtro:3e3,tipoFiltro:"highpass"})),br=Ie.currentTime+.45,_r=0,$t.gain.cancelScheduledValues(Ie.currentTime),$t.gain.setValueAtTime(Zi?.2:0,Ie.currentTime),mo=window.setInterval(vx,60))}function bx(){mo!==void 0&&(clearInterval(mo),mo=void 0),Ie&&$t&&$t.gain.setTargetAtTime(0,Ie.currentTime,.08)}function _x(){if(wa=!0,!Ie||!sn||!Nn)return;const t=Ie.currentTime;sn.gain.setTargetAtTime(0,t,.15),Nn.gain.setTargetAtTime(0,t,.15),Th()}function xx(){if(wa=!1,bx(),!Ie||!sn||!Nn)return;const t=Ie.currentTime;sn.gain.setTargetAtTime(Zi?.22:0,t+.3,.6),Nn.gain.setTargetAtTime(Zi?.18:0,t+.3,.6)}const xi={get efectos(){return Tt},get musica(){return Zi},ponerEfectos(t){Tt=t,eu("opw.sonido",t),t&&($l(),yt.clic())},ponerMusica(t){if(Zi=t,eu("opw.musica",t),$l(),Ie&&sn&&Nn&&$t){const e=Ie.currentTime;wa?$t.gain.setTargetAtTime(t?.2:0,e,.1):(sn.gain.setTargetAtTime(t?.22:0,e,.3),Nn.gain.setTargetAtTime(t?.18:0,e,.3))}}},_e=t=>t.replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),Oi=t=>t.apodo?`${t.nombre} «${t.apodo}»`:t.nombre;function Pn(t,e){const n=document.createElement("canvas");return n.width=t.w,n.height=t.h,n.style.width=`${t.w*e}px`,n.style.height=`${t.h*e}px`,n.getContext("2d").putImageData(new ImageData(t.aRGBA(),t.w,t.h),0,0),n}function Fs(t,e){const n=Gn(t),i=new De(20,16);for(let a=0;a<16;a++)for(let o=0;o<20;o++)i.px(o,a,n.get(o+6,a));return Pn(i,e)}function va(t,e){t.querySelectorAll("[data-sprite]").forEach(n=>{const i=e.get(n.dataset.sprite);i&&n.replaceWith(i.cloneNode(!0)instanceof HTMLCanvasElement?Mx(i):i)})}function Mx(t){const e=document.createElement("canvas");return e.width=t.width,e.height=t.height,e.style.cssText=t.style.cssText,e.getContext("2d").drawImage(t,0,0),e}function Sx(t){const e=document.querySelector("#hoja"),n=e.querySelector(".hoja-titulo");let i=e.querySelector(".hoja-cuerpo");const a=e.querySelector(".hoja-volver");let o=null;const r=[];e.querySelector(".hoja-cerrar").addEventListener("click",s),a.addEventListener("click",()=>{const E=r.pop();E&&l(E,!1)});function s(){Lr?.(),Lr=null,e.hidden=!0,o=null,r.length=0,document.body.classList.remove("con-hoja"),document.querySelectorAll(".barra-inf button").forEach(E=>E.classList.remove("activo"))}function l(E,B=!0){B&&o&&o!==E&&["mas","tablones","mi-pirata"].includes(o)&&r.push(o),B&&(!o||!["mas","tablones","mi-pirata"].includes(o))&&(r.length=0),o=E,e.hidden=!1,document.body.classList.add("con-hoja"),document.querySelectorAll(".barra-inf button").forEach(fe=>fe.classList.toggle("activo",fe.dataset.panel===E)),a.hidden=r.length===0;const re=i.cloneNode(!1);i.replaceWith(re),i=re,i.scrollTop=0;const $=d[E]();n.textContent=$.titulo,i.innerHTML=$.html,$.despues?.(i)}const d={"mi-pirata":h,arsenal:We,noticias:p,taberna:b,tablones:P,mas:O,"en-vivo":m,"se-busca":w,cofre:G,compendio:Y,guia:K,normas:be,privacidad:Me,tienda:H,creador:Z};function h(){const E=Bt()?qe():null;if(!E)return{titulo:"Mi pirata",html:'<p class="vacio">Aún no tienes personaje.</p><button class="boton-oro ancho" data-accion="perfil">Crear personaje</button>',despues:ce};const B=Et(E),re=mh(E.rasgos,E.nivel);for(const[y,ne]of Object.entries(an(E).mejoras))re[y]+=rr[y].cantidad*ne;re.fama=Math.min(100,E.bando==="marine"?Math.floor((E.meritos??0)/100):Math.floor(Math.log10(1+(E.recompensa??0))*10));const $=E.rasgos.map(y=>Xl.find(ne=>ne.id===y)).filter(Boolean),fe=Qh(E.bando),me=Fr(E),de=_n(Je()).filter(y=>{const ne=ji(y);return!ne.navegando&&ne.islaId===B.id}).slice(0,6);return{titulo:"Mi pirata",html:`
      <div class="perfil-cabecera">
        <i data-sprite="yo"></i>
        <div>
          <b class="perfil-nombre">${_e(E.nombre)}${E.apodo?` <span>«${_e(E.apodo)}»</span>`:""}</b>
          <span class="bando-${E.bando}">${vn[E.bando].nombre}${E.creador?' · <b class="creador">Creador</b>':E.bando==="marine"?` · ${uo(E)} (${E.meritos??0} méritos)`:""} · Nv. ${E.nivel}</span>
          <span class="oro">${rn("moneda","#f2b63d")} ${E.creador?"∞":rt(E.doblones)} doblones</span>
          ${E.bando==="marine"?`<span class="recompensa-txt">Capturas: ${E.capturas?.pirata??0} piratas · ${E.capturas?.revolucionario??0} revolucionarios</span>`:E.recompensa?`<span class="recompensa-txt">Recompensa: ${rt(E.recompensa)} doblones</span>`:""}
          ${E.fruta?`<span class="fruta-txt">Fruta: ${_e(Xt.find(y=>y.id===E.fruta).nombre)}</span>`:""}
          <button class="enlace-oro" data-accion="localizar">${rn("diana","#f2b63d")} En ${_e(B.nombre)} · ${_e(si(B.zona))}</button>
        </div>
      </div>

      <div class="botones-fila"><button class="boton-oro" data-accion="hoja">📜 Hoja de vida</button><button class="boton-oro" data-ir="tienda">🛒 Tienda</button><button class="boton-oro" data-ir="arsenal">🗡 Arsenal</button><button class="boton-oro" data-accion="entrenar">⚔ Entrenar</button></div>

      <h3>Estadísticas</h3>
      <div class="barras">${Object.keys(Kd).map(y=>`
        <div class="barra"><span>${Kd[y]}</span><i><b style="width:${Math.min(100,re[y])}%"></b></i><em>${re[y]}</em></div>`).join("")}
      </div>
      <p class="nota-hoja">Suben con el nivel y con los puntos de mejora del Arsenal. La fama crece con tu ${E.bando==="marine"?"número de méritos":"recompensa"}.</p>

      <h3>Objetivo</h3>
      ${me?`<div class="objetivo">
          <b>${_e(me.o.texto)}</b>
          <div class="progreso"><i style="width:${Math.max(4,Math.round(me.hechos.filter(Boolean).length/me.hechos.length*100))}%"></i></div>
          <small>${me.hechos.filter(Boolean).length} de ${me.hechos.length} pasos${me.completo?" · ¡cumplido! Toca el ✦ de tu ficha para cobrar":""}</small>
          <ol class="pasos-objetivo">${me.o.pasos.map((y,ne)=>`<li class="${me.hechos[ne]?"hecho":""}">${me.hechos[ne]?"✓":"○"} ${_e(y.texto)}</li>`).join("")}</ol>
          ${me.completo?'<button class="boton-oro ancho" data-accion="cobrar-objetivo">✦ Cobrar la recompensa</button>':""}
        </div>`:'<p class="nota-hoja">Elige qué quieres que persiga. Trabajará en ello aunque no estés, y al cumplirlo te llevas experiencia y doblones.</p>'}
      ${(E.objetivosHechos??[]).length?`<p class="nota-hoja">Objetivos cumplidos: ${(E.objetivosHechos??[]).length}.</p>`:""}
      <div class="chips">${fe.map(y=>`<button class="chip-hoja ${y.id===E.objetivo?"sel":""}" data-objetivo="${y.id}">${_e(y.texto)}${(E.objetivosHechos??[]).includes(y.id)?" ✓":""}</button>`).join("")}</div>

      <h3>Estilo de combate</h3>
      ${E.estilo?`<p class="nota-hoja">${An[E.estilo].icono} <b>${An[E.estilo].nombre}</b>: ${_e(An[E.estilo].ventaja)}</p>`:`<p class="nota-hoja">Aún no tiene estilo. Elige uno (solo se puede elegir una vez):</p>
          <div class="chips">${Object.keys(An).map(y=>`<button class="chip-hoja" data-estilo="${y}" title="${_e(An[y].ventaja)}">${An[y].icono} ${An[y].nombre}</button>`).join("")}</div>`}

      <h3>Código</h3>
      ${(E.codigo??[]).length>=Po?`<ul class="codigo-lista">${(E.codigo??[]).map(y=>`<li><b>${hi[y].nombre}</b><small>▲ ${_e(hi[y].ventaja)}</small><small>▼ ${_e(hi[y].regla)}</small></li>`).join("")}</ul>`:`<p class="nota-hoja">Las ${Po} reglas que tu personaje cumple siempre. Elige ${Po-(E.codigo??[]).length} (no se pueden cambiar):</p>
          <div class="chips">${Object.keys(hi).filter(y=>!(E.codigo??[]).includes(y)).map(y=>`<button class="chip-hoja" data-codigo="${y}" title="${_e(hi[y].ventaja+" · "+hi[y].regla)}">${hi[y].nombre}</button>`).join("")}</div>`}

      ${E.bando==="pirata"?`<h3>Tripulación</h3>${L(E)}`:""}

      <h3>Fruta del poder</h3>
      ${Ex(E)}

      <h3>${E.bando==="marine"?"Méritos":"Recompensa"}</h3>
      <p class="nota-hoja">${E.bando==="marine"?`Llevas <b>${E.meritos??0}</b> méritos (${uo(E)}). Capturar piratas y revolucionarios te da méritos: como mucho ${ef(E.nivel)} al día. Solo los 4 marines con más méritos de cada mar llegan a Almirante.`:`Tu recompensa es <b>${rt(E.recompensa??0)}</b> doblones. Sube al ganar combates (mucho más contra marines): como mucho ${rt(tf(E.nivel))} al día. Si pasas 3 días sin ganar ninguno, baja un 2% cada día.`}</p>

      <h3>Carácter</h3>
      <div class="rasgos-hoja">${$.map(y=>`<div><b>${y.nombre}</b><small class="mas">▲ ${_e(y.ventaja)}</small><small class="menos">▼ ${_e(y.desventaja)}</small></div>`).join("")||'<p class="vacio">Sin rasgos.</p>'}</div>

      <h3>Sueño</h3>
      <p class="sueno-hoja">${_e(E.sueno||"Todavía no tiene un sueño.")}</p>

      <h3>Diario</h3>
      <ul class="diario">${u(E).map(([y,ne])=>`<li><small>${io(y)}</small>${_e(ne)}</li>`).join("")}</ul>

      <h3>Equipo</h3>
      <div class="ranuras">
        <div class="ranura"><b>Barco</b><small>${_e(Lo.find(y=>y.id===(E.barco??"barca")).nombre)}${E.navio?.nombre?` «${_e(E.navio.nombre)}»`:""}</small></div>
        <div class="ranura"><b>Bolsa</b><small>${Dn(E).grog} grog · ${Dn(E).botiquin} botiquines</small></div>
        <div class="ranura"><b>Arma</b><small>${_e(zt(an(E).principal).nombre)}${an(E).escudo?` + ${_e(zt(an(E).escudo).nombre)}`:""}</small></div>
        <div class="ranura"><b>Fruta del poder</b><small>${E.fruta?_e(Xt.find(y=>y.id===E.fruta)?.nombre??""):"Ninguna (aún)"}</small></div>
        ${E.tripulacion&&jt(E)?`<div class="ranura"><b>Tripulación</b><small>${_e(jt(E).nombre)}</small></div>`:""}
      </div>

      <h3>Relaciones</h3>
      ${de.length?`<p class="nota-hoja">Personajes que están ahora en ${_e(B.nombre)}. Aún no os conocéis.</p>
        <ul class="lista-gente">${de.map(y=>`<li><i data-sprite="b-${y.id}"></i><span><b>${_e(Oi(y))}</b><small class="bando-${y.bando}">${vn[y.bando].nombre} · Nv. ${y.nivel}</small></span><em>Desconocido</em></li>`).join("")}</ul>`:'<p class="vacio">Nadie más en la isla ahora mismo.</p>'}`,despues:y=>{const ne=new Map([["yo",Pn(Gn(E.aspecto),3)]]);for(const Q of de)ne.set(`b-${Q.id}`,Fs(Q.aspecto,2));va(y,ne),ce(y),R(y,"mi-pirata"),y.querySelectorAll("[data-ir]").forEach(Q=>Q.addEventListener("click",()=>l(Q.dataset.ir))),y.querySelectorAll("[data-estilo]").forEach(Q=>Q.addEventListener("click",()=>{const X=qe();if(X.estilo)return;const j=Q.dataset.estilo;confirm(`¿Elegir el estilo ${An[j].nombre}? No se podrá cambiar.`)&&(vt({...X,estilo:j,arsenal:nf(an(X),j)}),t.aviso(`${An[j].icono} Ahora es ${An[j].nombre}.`),l("mi-pirata",!1))})),y.querySelectorAll("[data-codigo]").forEach(Q=>Q.addEventListener("click",()=>{const X=qe(),j=Q.dataset.codigo;(X.codigo??[]).length>=Po||confirm(`¿Añadir «${hi[j].nombre}» a su código? No se podrá quitar.`)&&(vt({...X,codigo:[...X.codigo??[],j]}),l("mi-pirata",!1))})),y.querySelectorAll("[data-objetivo]").forEach(Q=>Q.addEventListener("click",()=>{Q.dataset.objetivo!==E.objetivo&&(vt({...E,objetivo:Q.dataset.objetivo,objetivoBase:af(E)}),t.aviso("Nuevo objetivo fijado."),l("mi-pirata",!1))}))}}}function u(E){const B=Et(E),re=[[E.creado,`${E.nombre} pisó por primera vez ${B.nombre}. Olía a sal y a aventura.`],[E.creado+6e4,`Juró que cumpliría su sueño: ${E.sueno.charAt(0).toLowerCase()}${E.sueno.slice(1)}`]];E.objetivo&&re.push([Date.now(),"Se propuso un nuevo objetivo y empezó a pensar cómo conseguirlo."]);for(const $ of E.registro??[])re.push($);return re.sort(($,fe)=>fe[0]-$[0])}function p(){const E=Je(),B=Bt()?qe():null,re=Lc(E,Date.now()-24*36e5).filter(me=>me.importante).slice(0,40),$=B?u(B).map(([me,de])=>({t:me,texto:de,tipo:"llega",ids:[B.id],importante:!0})):[],fe=me=>me.length?`<ul class="noticias">${me.map(de=>`<li class="n-${de.tipo}"><small>${io(de.t)}</small>${_e(de.texto)}</li>`).join("")}</ul>`:'<p class="vacio">Todavía no hay noticias tuyas. Cuando tu personaje haga algo sonado, saldrá aquí.</p>';return{titulo:"Noticias",html:`<div class="pestanas-hoja"><button class="sel" data-filtro="todo">Todo el mar</button><button data-filtro="duelos">⚔ Duelos</button><button data-filtro="mio">Lo mío</button></div>
        <div data-vista="todo">${fe(re)}</div>
        <div data-vista="duelos" hidden><p class="vacio">Cargando duelos…</p></div>
        <div data-vista="mio" hidden>${fe($)}</div>`,despues:me=>{et(me),of(E,30).then(de=>{const Le=me.querySelector('[data-vista="duelos"]');if(!Le)return;const y=new Set(bn().map(ne=>ne.id));Le.innerHTML=de.length?`<ul class="noticias">${de.map(ne=>{const Q=ne.ganador==="atacante"?ne.atacante_nombre:ne.ganador==="defensor"?ne.defensor_nombre:null,X=ne.ganador==="atacante"?ne.defensor_nombre:ne.atacante_nombre,j=Q?`⚔ ${Q} venció a ${X} en duelo${ne.premio&&ne.ganador==="atacante"?` (+${rt(ne.premio)})`:""}.`:`⚔ ${ne.atacante_nombre} desafió a ${ne.defensor_nombre}, pero huyó.`;return`<li class="n-duelo ${y.has(ne.atacante)||y.has(ne.defensor)?"n-mio":""}"><small>${io(Date.parse(ne.creado))}</small>${_e(j)}</li>`}).join("")}</ul>`:'<p class="vacio">Aún no ha habido duelos en este mar. Desafía a otro jugador desde el mapa o los Tablones.</p>'})}}}function m(){const E=Je(),B=_n(E),re=B.filter(fe=>ji(fe).navegando).length,$=Lc(E,Date.now()-36e5);return{titulo:"En vivo",html:`<div class="cifras"><div><b>${B.length+(qe()?1:0)}</b><small>personajes en este mar</small></div><div><b>${re}</b><small>navegando ahora</small></div><div><b>${$.length}</b><small>sucesos en la última hora</small></div></div>
        <ul class="noticias">${$.map(fe=>`<li class="n-${fe.tipo}"><small>${io(fe.t)}</small>${_e(fe.texto)}</li>`).join("")}</ul>`}}function b(){const E=Je(),B=Bt(),re=B?qe():null,$=re?jt(re):null;$||(g="mar");const fe=g==="trip"&&$;return{titulo:"La Taberna",html:`
        <details class="normas-chat"><summary>Normas de la taberna</summary>
          <ul><li>Respeto: nada de insultos, acoso ni odio.</li><li>Nada de datos personales (tuyos ni de nadie).</li><li>Sin spam: como mucho 5 mensajes por minuto.</li><li>Los mensajes se borran a los 90 días.</li><li>Puedes reportar y silenciar a quien quieras.</li></ul>
        </details>
        ${$?`<div class="pestanas-hoja"><button class="${fe?"":"sel"}" data-canal="mar">🍺 Todo el mar</button><button class="${fe?"sel":""}" data-canal="trip">🏴‍☠️ ${_e($.nombre)}</button></div>`:""}
        <p class="nota-hoja">${fe?"Chat privado de tu tripulación: solo lo leen sus miembros.":"Chat en tiempo real con todos los jugadores de este mar. Con 3 reportes, un mensaje se oculta hasta que lo revise la moderación."}</p>
        <ul class="chat" id="chat"></ul>
        <div class="silenciados" id="silenciados"></div>
        ${B?`<form class="chat-form" id="chat-form"><input id="chat-texto" maxlength="200" autocomplete="off" placeholder="${fe?"Habla con tu tripulación...":"Di algo en la taberna..."}" /><button class="boton-oro">Enviar</button></form>`:'<p class="vacio">Firma el pacto para hablar en la taberna.</p>'}`,despues:me=>{me.querySelectorAll("[data-canal]").forEach(de=>de.addEventListener("click",()=>{g=de.dataset.canal,l("taberna",!1)})),yx(me,E,fe?$.id:null)}}}let x="rec",g="mar";function f(E,B=30){const re=Je(),$=Gs(re),fe=sr(re).map(de=>({t:de,...Dc(de,$.get(de.id)??[])})).sort((de,Le)=>Le.total-de.total).slice(0,B);if(!fe.length)return`<p class="vacio">Aún no hay tripulaciones en este mar. Un pirata de nivel ${Jr} puede fundar la primera desde «Mi pirata».</p>`;const me=E&&E.bando==="pirata"&&!jt(E);return`<ol class="ranking tripulaciones">${fe.map((de,Le)=>`<li class="${E?.tripulacion===de.t.id?"fila-mia":""}"><span class="pos">${Le+1}</span>
      <span><b><i class="bandera" data-bandera="${de.t.id}"></i> ${_e(de.t.nombre)}</b><small>Capitán: ${_e(de.capitan?.nombre??"¿?")} · ${de.miembros} miembros (${de.jugadores.length} jugadores)</small><small>Recompensa total: ${rt(de.total)}</small></span>
      ${me?`<button class="mini-boton" data-unirse="${de.t.id}">Unirse</button>`:E?.tripulacion===de.t.id?"<em>Tu tripulación</em>":""}</li>`).join("")}</ol>
      ${E&&E.bando!=="pirata"?'<p class="nota-hoja">Solo los piratas pueden unirse a una tripulación.</p>':""}`}function L(E){const B=jt(E);if(B){const $=Dc(B,Gs(E.mar).get(B.id)??[]),fe=B.capitan===E.id,me=B.cargos??{},de=X=>Object.entries(me).find(([,j])=>j===X)?.[0],Le=X=>{const j=de(X);return j?` <span class="chip-jugador cargo">${ta[j].nombre}</span>`:""},y=de(E.id),ne=[...$.jugadores.filter(X=>X.id!==B.capitan).map(X=>({id:X.id,nombre:X.nombre})),...$.bots.map(X=>({id:X.id,nombre:Oi(X)}))],Q=Math.round(xu(E)*100);return`<div class="objetivo tripulacion"><b><i class="bandera" data-bandera="${B.id}"></i> ${_e(B.nombre)}</b><small>${fe?"Eres el capitán":`Capitán: ${_e($.capitan?.nombre??"¿?")}`} · ${$.miembros} miembros · recompensa total ${rt($.total)}</small>
        <p class="ventaja-trip">💪 Bonus de tripulación: <b>+${Q}%</b> de fuerza y resistencia en combate (+1% por miembro, máximo +10%).${y?`<br>🎖 Tu cargo: <b>${ta[y].nombre}</b> (${ta[y].ventaja}).`:""}</p>
        <ul class="miembros">${$.jugadores.map(X=>`<li><b>${_e(X.nombre)}</b>${X.id===B.capitan?' <span class="chip-jugador creador">Capitán</span>':' <span class="chip-jugador">Jugador</span>'}${Le(X.id)}</li>`).join("")}
        ${$.bots.map(X=>`<li>${_e(Oi(X))} <small>Nv. ${X.nivel}</small>${Le(X.id)}</li>`).join("")}</ul>
        ${fe?`<details class="cargos"><summary>🎖 Nombrar cargos</summary>
          ${Object.keys(ta).map(X=>`<label>${ta[X].nombre} <small>${ta[X].ventaja}</small>
            <select data-cargo="${X}"><option value="">— Nadie —</option>${ne.map(j=>`<option value="${j.id}" ${me[X]===j.id?"selected":""}>${_e(j.nombre)}</option>`).join("")}</select></label>`).join("")}
          <button class="mini-boton" data-guardar-cargos="${B.id}">Guardar cargos</button></details>
          <p class="nota-hoja">🏴 La bandera de la tripulación usa los colores de bandera de tu barco (Tienda → Barcos).</p>`:""}
        ${fe?'<p class="nota-hoja">⚓ Tu tripulación te sigue a donde vayas.</p>':E.separado?'<p class="nota-hoja">⛵ Ahora va por su cuenta. Volverá al barco la próxima vez que entres al juego.</p><button class="mini-boton" data-volver-barco>Volver ya al barco</button>':'<p class="nota-hoja">⚓ Va con su tripulación y sigue al capitán. Si lo mandas a navegar a otro sitio, irá solo hasta que vuelvas a entrar.</p>'}
        <p class="nota-hoja">Cada 2 horas se une un pirata nuevo, hasta 12 bots. Cualquier jugador pirata puede unirse desde Tablones → Tripulaciones.</p>
        <button class="mini-boton peligro" data-${fe?"disolver":"dejar"}="${B.id}">${fe?"Disolver la tripulación":"Dejar la tripulación"}</button></div>`}return`${E.nivel>=Jr||E.creador?'<div class="fundar"><input id="nombre-tripulacion" maxlength="24" placeholder="Nombre de tu tripulación" /><button class="boton-oro" data-fundar>Fundar</button></div>':`<p class="vacio">Desde el nivel ${Jr} podrás fundar tu propia tripulación. Mientras tanto, puedes unirte a una:</p>`}<h4>Unirse a una tripulación</h4>${f(E,6)}`}function R(E,B){E.querySelectorAll("[data-bandera]").forEach(re=>{const $=sr(Je()).find(de=>de.id===re.dataset.bandera);if(!$)return;const{colorBandera:fe,colorInsignia:me}=Jl($);re.replaceWith(Pn(rf(fe,me),2))}),E.addEventListener("click",async re=>{const $=re.target.closest("[data-unirse],[data-fundar],[data-dejar],[data-disolver],[data-volver-barco],[data-guardar-cargos]");if(!$||$.disabled)return;const fe=qe();if(!fe)return;const me=de=>[...fe.registro??[],[Date.now(),de]].slice(-30);if($.disabled=!0,$.dataset.guardarCargos){const de={};E.querySelectorAll("[data-cargo]").forEach(ne=>{ne.value&&(de[ne.dataset.cargo]=ne.value)});const Le=Object.values(de);if(new Set(Le).size!==Le.length){t.aviso("Cada miembro solo puede tener un cargo."),$.disabled=!1;return}const y=await sf($.dataset.guardarCargos,de);t.aviso(y??"¡Cargos nombrados!")}else if("volverBarco"in $.dataset){const de=Mh({...fe,accion:fe.accion?.tipo==="viajar"?void 0:fe.accion},!0);vt({...de.p,separado:!1}),t.aviso("¡De vuelta al barco con tu tripulación!")}else if($.dataset.unirse){const de=M($.dataset.unirse);if(!de)return;vt({...fe,tripulacion:de.id,registro:me(`Se unió a la tripulación «${de.nombre}».`)}),t.aviso(`¡Bienvenido a bordo de «${de.nombre}»!`)}else if("fundar"in $.dataset){const de=E.querySelector("#nombre-tripulacion")?.value.trim()??"";if(de.length<3){t.aviso("El nombre necesita al menos 3 letras."),$.disabled=!1;return}$.textContent="Fundando…";const Le=await lf(Je(),de,fe.id);if(Le.error){t.aviso(Le.error),$.disabled=!1,$.textContent="Fundar";return}vt({...fe,tripulacion:Le.fila.id,registro:me(`Fundó la tripulación «${de}» y se nombró capitán.`)}),t.aviso(`¡Nace la tripulación «${de}»! Pronto se unirán los primeros piratas.`)}else if($.dataset.dejar){const de=M($.dataset.dejar);vt({...fe,tripulacion:void 0,registro:me(`Dejó la tripulación «${de?.nombre??""}».`)}),t.aviso("Has dejado la tripulación.")}else if($.dataset.disolver){if(!confirm("¿Disolver la tripulación? Todos sus miembros se quedarán sin ella.")){$.disabled=!1;return}const de=M($.dataset.disolver);await cf($.dataset.disolver),vt({...fe,tripulacion:void 0,registro:me(`Disolvió la tripulación «${de?.nombre??""}».`)}),t.aviso("La tripulación se ha disuelto.")}l(B,!1)})}const M=E=>sr(Je()).find(B=>B.id===E)??null;function F(E){const B=bn().filter($=>$.mar===E),re=($,fe)=>({id:`j-${$.id}`,nombre:$.apodo?`${$.nombre} «${$.apodo}»`:$.nombre,bando:$.bando,nivel:$.nivel,aspecto:$.aspecto,recompensa:$.bando==="marine"?0:$.recompensa??0,jugador:!0,mio:fe,creador:!!$.creador});return[..._n(E).map($=>({id:`b-${$.id}`,nombre:Oi($),bando:$.bando,nivel:$.nivel,aspecto:$.aspecto,recompensa:Sf($),jugador:!1,mio:!1,creador:!1})),...B.map($=>re($,!0)),...Hn().filter($=>$.mar===E&&!B.some(fe=>fe.id===$.id)).map($=>re($,!1))]}const D=E=>E.creador?' <span class="chip-jugador creador">Creador</span>':E.mio?' <span class="chip-jugador mio">Tú</span>':E.jugador?' <span class="chip-jugador">Jugador</span>':"";function P(){const E=Je(),B=F(E),re=Bt()?qe():null,$=(T,C,N)=>`<li class="${C.mio?"fila-mia":""}"><span class="pos">${T+1}</span><i data-sprite="${C.id}"></i><span><b>${_e(C.nombre)}${D(C)}</b><small class="bando-${C.bando}">${vn[C.bando].nombre} · Nv. ${C.nivel}</small></span><em>${N}</em>${C.jugador&&!C.mio&&re?`<button class="mini-boton duelo" data-desafiar="${C.id.slice(2)}" title="Desafiar a un duelo">⚔</button>`:""}</li>`,fe=T=>{const C=T.slice(0,15).map((W,le)=>[le,W]),N=T.findIndex(W=>W.mio);return N>=15&&C.push([N,T[N]]),C},me=B.filter(T=>T.bando!=="marine"&&(T.recompensa>0||T.jugador)).sort((T,C)=>C.recompensa-T.recompensa),de=B.filter(T=>T.bando==="marine").sort((T,C)=>C.nivel-T.nivel),Le=[...B].sort((T,C)=>C.nivel-T.nivel),y=fe(me),ne=fe(de),Q=fe(Le),X=[...bn(),...Hn()].filter(T=>T.mar===E&&T.fruta),j=js(E,X.map(T=>T.fruta)),ee=[...j.entries()].map(([T,C])=>({e:B.find(N=>N.id===`b-${C}`),fid:T})),te=new Map;for(const[,T]of[...y,...ne,...Q])te.set(T.id,T);for(const T of X){const C=B.find(N=>N.id===`j-${T.id}`);C&&te.set(C.id,C)}for(const{e:T}of ee)te.set(T.id,T);const _=re&&re.bando!=="marine"&&!(re.recompensa??0);return{titulo:"Tablones",html:`
      <div class="pestanas-hoja"><button class="sel" data-filtro="rec">Recompensas</button><button data-filtro="rangos">Marina</button><button data-filtro="fuertes">Más fuertes</button><button data-filtro="trip">Tripulaciones</button><button data-filtro="frutas">Frutas</button></div>
      <div data-vista="rec"><ol class="ranking">${y.map(([T,C])=>$(T,C,C.recompensa?rt(C.recompensa):"Sin recompensa")).join("")}</ol>
        ${_?`<p class="nota-hoja">${_e(re.nombre)} aún no tiene recompensa.</p>`:""}</div>
      <div data-vista="rangos" hidden><ol class="ranking">${ne.map(([T,C])=>$(T,C,C.creador?"Creador":C.jugador?uo([...bn(),...Hn()].find(N=>`j-${N.id}`===C.id)):df(C.nivel))).join("")}</ol></div>
      <div data-vista="fuertes" hidden><ol class="ranking">${Q.map(([T,C])=>$(T,C,`Nv. ${C.nivel}`)).join("")}</ol></div>
      <div data-vista="trip" hidden>${f(re)}</div>
      <div data-vista="frutas" hidden><ol class="ranking">${X.map((T,C)=>{const N=te.get(`j-${T.id}`),W=Xt.find(le=>le.id===T.fruta);return $(C,N,_e(W?.nombre??"???"))}).join("")}${ee.map(({e:T,fid:C},N)=>$(X.length+N,T,_e(Xt.find(W=>W.id===C).nombre))).join("")}</ol><p class="nota-hoja">${X.length+j.size} de ${Xt.length} frutas encontradas en este mar. Solo un bot por mar tiene una; las demás son para los jugadores, y no es fácil conseguirlas.</p></div>`,despues:T=>{va(T,new Map([...te.values()].map(C=>[C.id,Fs(C.aspecto,1.6)]))),et(T),R(T,"tablones"),T.querySelectorAll("[data-desafiar]").forEach(C=>C.addEventListener("click",()=>{s(),t.desafiar(C.dataset.desafiar)})),T.querySelectorAll("[data-filtro]").forEach(C=>C.addEventListener("click",()=>x=C.dataset.filtro)),x!=="rec"&&T.querySelector(`[data-filtro="${x}"]`)?.click()}}}function O(){const E=[["tienda","Tienda","Provisiones, barcos y sastre"],["arsenal","Arsenal","Armas, habilidades y mejoras"],["se-busca","Se busca","Los carteles del día"],["cofre","Cofre","Objetos, tesoros y logros"],["compendio","Compendio","Las frutas del poder"],["guia","Guía","Cómo funciona el juego"],["normas","Normas","Para convivir en los mares"],["privacidad","Privacidad","Qué datos guardamos"]];return{titulo:"Más",html:`<img class="logo-mas" src="${Mr("assets/logo/logo-banner.jpg")}" alt="OnePirateWorld" /><div class="rejilla-mas">${E.map(([B,re,$])=>`<button data-ir="${B}"><b>${re}</b><small>${$}</small></button>`).join("")}
        <button data-accion="mares"><b>Cambiar de mar</b><small>Mar ${Je()}</small></button>
        <a href="${t.rutaGaleria}"><b>Galería de arte</b><small>Todos los dibujos</small></a>
        ${ho.perfil?.rol==="creador"?'<button data-ir="creador" class="boton-creador"><b>👑 Panel del Creador</b><small>Regalos, nombres, roles</small></button>':""}
        <button data-sonido="efectos"><b>${xi.efectos?"🔊":"🔇"} Sonidos</b><small>${xi.efectos?"Activados":"Apagados"}</small></button>
        <button data-sonido="musica"><b>${xi.musica?"🎵":"🔇"} Música y olas</b><small>${xi.musica?"Activadas":"Apagadas"}</small></button>
        ${Bt()?'<button data-accion="salir"><b>Cerrar sesión</b><small>Salir de tu cuenta</small></button>':""}</div>`,despues:B=>{B.querySelectorAll("[data-ir]").forEach(re=>re.addEventListener("click",()=>l(re.dataset.ir))),B.querySelectorAll("[data-sonido]").forEach(re=>re.addEventListener("click",()=>{re.dataset.sonido==="efectos"?xi.ponerEfectos(!xi.efectos):xi.ponerMusica(!xi.musica),l("mas",!1)})),ce(B)}}}function w(){const E=F(Je()).filter($=>$.bando!=="marine"&&$.recompensa>0).sort(($,fe)=>fe.recompensa-$.recompensa).slice(0,8),B=Bt()?qe():null,re=B&&B.bando!=="marine"&&!(B.recompensa??0);return{titulo:"Se busca",html:`<p class="nota-hoja">Carteles publicados al amanecer. La recompensa baja poco a poco si el buscado pasa días tranquilo.</p>
        <div class="carteles">${E.map($=>`<div class="cartel ${$.mio?"cartel-mio":""}"><span class="cartel-titulo">SE BUSCA</span><i data-sprite="${$.id}"></i><b>${_e($.nombre)}</b>${$.jugador?`<small>${$.creador?"Creador":$.mio?"Tú":"Jugador"}</small>`:""}<span class="cartel-cifra">${rt($.recompensa)}</span><small class="cartel-pie">doblones</small></div>`).join("")}</div>
        ${re?`<p class="vacio">Todavía nadie busca a ${_e(B.nombre)}. Con unas cuantas fechorías, su cara acabará aquí.</p>`:""}`,despues:$=>va($,new Map(E.map(fe=>[fe.id,Fs(fe.aspecto,3)])))}}let S="";const I=()=>{try{return localStorage.getItem("opw.teleMapa")!=="0"}catch{return!0}};function Z(){return ho.perfil?.rol!=="creador"?{titulo:"Panel del Creador",html:'<p class="vacio">Solo para el Creador.</p>'}:{titulo:"👑 Panel del Creador",html:`<p class="nota-hoja">Todos los personajes de todos los mares. Toca uno para editarlo. Los cambios llegan al momento.</p>
        <input id="buscar-creador" class="buscador" placeholder="Buscar por nombre…" value="${_e(S)}" />
        <h3>🌀 Teletransporte</h3>
        <label class="fila-check"><input type="checkbox" id="tele-mapa" ${I()?"checked":""} /> Viajar al instante al tocar una isla del mapa</label>
        <div id="tabla-tele" class="tabla-tele"><p class="vacio">Cargando…</p></div>
        <h3>👥 Jugadores</h3>
        <div id="lista-creador"><p class="vacio">Cargando…</p></div>`,despues:E=>{q(E)}}}async function q(E){const[B,re]=await Promise.all([yf(),Ef()]),$=E.querySelector("#lista-creador");if(!$)return;const fe=`<option value="">— Sin fruta —</option>${Xt.map(ne=>`<option value="${ne.id}">${_e(ne.nombre)} (${Yn[ne.rareza].nombre})</option>`).join("")}`,me=E.querySelector("#tabla-tele");E.querySelector("#tele-mapa")?.addEventListener("change",ne=>{try{localStorage.setItem("opw.teleMapa",ne.target.checked?"1":"0")}catch{}t.aviso(ne.target.checked?"Toca cualquier isla del mapa y aparecerás allí al instante.":"Tocar una isla vuelve a mostrar su tarjeta.")});const de=(ne,Q)=>Ut().reduce((X,j)=>(j.lat-ne)**2+(j.lon-Q)**2<(X.lat-ne)**2+(X.lon-Q)**2?j:X),Le=()=>{const ne=S.toLowerCase(),Q=ho.mios.map(j=>j.id),X=[...B.filter(j=>!Q.includes(j.id)).map(j=>{const ee=wf(j),te=Aa(ee);return{id:j.id,nombre:j.nombre,tipo:"Jugador",bando:j.bando,mar:j.mar,isla:te.navegando?de(te.lat,te.lon):Ut()[te.islaId],navegando:te.navegando}}),..._n(Je()).map(j=>{const ee=ji(j);return{id:j.id,nombre:Oi(j),tipo:"Bot",bando:j.bando,mar:Je(),isla:ee.navegando?de(ee.lat,ee.lon):Ut()[ee.islaId],navegando:ee.navegando}})].filter(j=>!ne||j.nombre.toLowerCase().includes(ne));me.innerHTML=X.length?`<table><thead><tr><th>Nombre</th><th>Dónde</th><th></th></tr></thead><tbody>${X.map(j=>`<tr>
          <td><b>${_e(j.nombre)}</b><small class="bando-${j.bando}">${j.tipo} · ${vn[j.bando].nombre}</small></td>
          <td><small>${j.mar!==Je()?`Mar ${j.mar} · `:""}${j.navegando?"cerca de ":""}${_e(j.isla.nombre)}</small></td>
          <td><button class="mini-boton oro" data-tele="${j.isla.id}" data-mar="${j.mar}" data-nombre="${_e(j.nombre)}">🌀 Ir ya</button></td></tr>`).join("")}</tbody></table>`:'<p class="vacio">Nadie con ese nombre.</p>'};me.addEventListener("click",ne=>{const Q=ne.target.closest("[data-tele]");Q&&t.teletransportar(Number(Q.dataset.tele),Number(Q.dataset.mar),Q.dataset.nombre)});const y=()=>{Le();const ne=S.toLowerCase(),Q=B.filter(X=>!ne||X.nombre.toLowerCase().includes(ne));$.innerHTML=Q.map(X=>{const j=X.datos,ee=re.get(X.id)??"jugador";return`<details class="admin-fila" data-id="${X.id}"><summary><b>${_e(X.nombre)}</b> <small class="bando-${X.bando}">${vn[X.bando].nombre}</small>
            <small>Mar ${X.mar} · Nv. ${X.nivel} · ${rt(Number(X.doblones))} 🪙${X.bando!=="marine"?` · 💀 ${rt(Number(X.recompensa))}`:""}${j.fruta?` · 🍈 ${_e(Xt.find(te=>te.id===j.fruta)?.nombre??j.fruta)}`:""}${ee!=="jugador"?` · <b class="creador">${ee}</b>`:""}</small></summary>
          <div class="admin-form">
            <label>Dar doblones <span><input type="number" data-campo="doblones" value="100000" /><button class="mini-boton" data-op="doblones">Dar</button></span></label>
            ${X.bando!=="marine"?`<label>Recompensa <span><input type="number" data-campo="recompensa" value="${Number(X.recompensa)}" /><button class="mini-boton" data-op="recompensa">Poner</button></span></label>`:""}
            <label>Nivel <span><input type="number" min="1" max="80" data-campo="nivel" value="${X.nivel}" /><button class="mini-boton" data-op="nivel">Poner</button></span></label>
            <label>Fruta <span><select data-campo="fruta">${fe.replace(`value="${j.fruta??""}"`,`value="${j.fruta??""}" selected`)}</select><button class="mini-boton" data-op="fruta">Dar</button></span></label>
            <label>Nombre <span><input data-campo="nombre" maxlength="24" value="${_e(X.nombre)}" /><button class="mini-boton" data-op="nombre">Cambiar</button></span></label>
            ${ee==="creador"?"":`<div class="fila-mini"><button class="mini-boton" data-op="rol" data-rol="${ee==="moderador"?"jugador":"moderador"}">${ee==="moderador"?"Quitar moderador":"Hacer moderador"}</button>
              ${X.creador?"":'<button class="mini-boton peligro" data-op="borrar">Borrar personaje</button>'}</div>`}
          </div></details>`}).join("")||'<p class="vacio">No hay nadie con ese nombre.</p>'};y(),E.querySelector("#buscar-creador")?.addEventListener("input",ne=>{S=ne.target.value,y()}),$.addEventListener("click",async ne=>{const Q=ne.target.closest("[data-op]");if(!Q)return;ne.preventDefault();const X=Q.closest(".admin-fila"),j=X.dataset.id,ee=B.find(T=>T.id===j),te=T=>X.querySelector(`[data-campo="${T}"]`).value;let _=null,v="";switch(Q.disabled=!0,Q.dataset.op){case"doblones":{const T=Math.round(Number(te("doblones")));_=await Ga(j,{doblones_suma:T,nota:`El Creador le regaló ${rt(T)} doblones.`}),v=`${ee.nombre} recibe ${rt(T)} doblones.`;break}case"recompensa":{const T=Math.max(0,Math.round(Number(te("recompensa"))));_=await Ga(j,{recompensa:T,nota:`La Marina publicó un cartel nuevo: SE BUSCA por ${rt(T)} doblones.`}),v=`Recompensa de ${ee.nombre}: ${rt(T)}.`;break}case"nivel":{const T=Math.round(Number(te("nivel")));_=await Ga(j,{nivel:T}),v=`${ee.nombre} pasa a nivel ${T}.`;break}case"fruta":{const T=te("fruta")||null,C=T?Xt.find(N=>N.id===T).nombre:"";_=await Ga(j,{fruta:T,...T?{nota:`Un mensajero del Creador le entregó la ${C}. Se la comió de un bocado.`}:{}}),v=T?`${ee.nombre} tiene ahora la ${C}.`:`${ee.nombre} se queda sin fruta.`;break}case"nombre":{const T=te("nombre").trim();if(T.length<1){Q.disabled=!1;return}_=await Ga(j,{nombre:T}),v=`Ahora se llama ${T}.`;break}case"rol":{const T=Q.dataset.rol;_=await Af(j,T),v=T==="moderador"?`El dueño de ${ee.nombre} ya es moderador.`:`El dueño de ${ee.nombre} ya no es moderador.`;break}case"borrar":{if(!confirm(`¿Borrar a ${ee.nombre} para siempre?`)){Q.disabled=!1;return}_=await Tf(j),v=`${ee.nombre} ha sido borrado.`;break}}t.aviso(_??v),_?Q.disabled=!1:l("creador",!1)})}let U="provisiones";function H(){const E=Bt()?qe():null;if(!E)return{titulo:"Tienda",html:'<p class="vacio">Crea un personaje para comprar.</p><button class="boton-oro ancho" data-accion="perfil">Crear personaje</button>',despues:ce};const B=ee=>E.creador||E.doblones>=ee,re=Dn(E),$=E.barco??"barca",fe=["barca","carabela","galeon"],me=`<div class="items">${Ic.map(ee=>{const te=re[ee.id],_=te>=ee.max;return`<div class="item tienda-item"><i data-sprite="pr-${ee.id}"></i><b>${ee.nombre}</b><small>${_e(ee.texto)}</small><em>Llevas ${te} de ${ee.max}</em>
        <span class="fila-mini"><button class="mini-boton" data-provision="${ee.id}" data-n="1" ${!_&&B(ee.precio)?"":"disabled"}>${_?"Bolsa llena":`Comprar · ${rt(ee.precio)}`}</button>
        ${!_&&ee.max-te>=3?`<button class="mini-boton" data-provision="${ee.id}" data-n="3" ${B(ee.precio*3)?"":"disabled"}>×3 · ${rt(ee.precio*3)}</button>`:""}</span></div>`}).join("")}</div>`,de=`<div class="items">${Lo.map(ee=>{const te=ee.id===$,_=fe.indexOf(ee.id)<fe.indexOf($),v=E.nivel>=ee.nivel||E.creador,T=te?"<em>⚓ Tu barco</em>":_?"<em>Ya tienes uno mejor</em>":v?`<button class="mini-boton" data-barco="${ee.id}" ${B(ee.precio)?"":"disabled"}>Comprar · ${rt(ee.precio)}</button>`:`<em>🔒 Nivel ${ee.nivel}</em>`;return`<div class="item tienda-item ${te?"puesta":""}"><i data-sprite="bc-${ee.id}"></i><b>${ee.nombre}</b><small>${_e(ee.texto)}</small>${T}</div>`}).join("")}</div>`,Le={...uf[$],...E.navio},y=(ee,te)=>`<h4>${te}</h4><div class="colores-barco">${ff[ee].map(_=>`<button class="color-barco ${Le[ee]===_?"sel":""}" style="background:${mn[_-1].hex}" data-navio="${ee}" data-c="${_}" aria-label="${mn[_-1].nombre}"></button>`).join("")}</div>`,ne=`<div class="mi-barco"><h3>Tu barco</h3>
        <div class="vista-barco" id="vista-barco"></div>
        <label class="nombre-barco">Nombre del barco <input id="nombre-barco" maxlength="20" placeholder="Por ejemplo: La Gaviota Roja" value="${_e(E.navio?.nombre??"")}" /></label>
        ${y("colorCasco","Casco")}${y("colorVela","Velas")}${y("colorBandera","Bandera")}${y("colorInsignia","Insignia de la bandera")}
        <button class="boton-oro ancho" data-guardar-navio>⚓ Guardar mi barco (gratis)</button></div>`,Q=`<div class="sastre"><i data-sprite="yo"></i><div>
        <p>Cambia el peinado, la ropa, el sombrero, la complexión o lo que quieras de tu personaje.</p>
        <a class="boton-oro ${B(Qr)?"":"apagado"}" href="${B(Qr)?Mr(`nuevo/index.html?sastre=${encodeURIComponent(E.id)}&mar=${Je()}`):"#"}">✂ Ir al sastre · ${E.creador?"gratis":rt(Qr)}</a>
        <small>Solo pagas si guardas los cambios.</small></div></div>`,j=[["provisiones","Provisiones",me],["barcos","Barcos",ne+de],["sastre","Sastre",Q],["armeria","Armería",`<p class="nota-hoja">Espadas, pistolas, puños y escudos. También puedes forjarlas y aprender habilidades.</p>
      <button class="boton-oro ancho" data-ir="arsenal">🗡 Ir a la armería</button>`]];return{titulo:"Tienda",html:`<p class="saldo">${rn("moneda","#f2b63d")} <b>${E.creador?"∞":rt(E.doblones)}</b> doblones</p>
        <div class="pestanas-hoja">${j.map(([ee,te])=>`<button class="${ee===U?"sel":""}" data-filtro="${ee}">${te}</button>`).join("")}</div>
        ${j.map(([ee,,te])=>`<div data-vista="${ee}" ${ee===U?"":"hidden"}>${te}</div>`).join("")}`,despues:ee=>{et(ee),ee.querySelectorAll("[data-filtro]").forEach(T=>T.addEventListener("click",()=>U=T.dataset.filtro));const te=new Map([["yo",Pn(Gn(E.aspecto),3)]]);for(const T of ql)te.set(`bc-${T.id}`,Pn(T.dibujar(),2));te.set("pr-grog",Pn(au("grog"),3)),te.set("pr-botiquin",Pn(au("botiquin"),3)),va(ee,te);const _=ee.querySelector("#vista-barco"),v=()=>{_.innerHTML="",_.append(Pn(Wl($,Le),4))};v(),ee.querySelectorAll("[data-ir]").forEach(T=>T.addEventListener("click",()=>l(T.dataset.ir))),ee.addEventListener("click",T=>{const C=T.target.closest("button");if(!C||C.disabled||C.dataset.filtro||C.dataset.ir)return;if(C.dataset.navio){Le[C.dataset.navio]=Number(C.dataset.c),C.parentElement.querySelectorAll(".color-barco").forEach(le=>le.classList.toggle("sel",le===C)),v();return}const N=qe();if("guardarNavio"in C.dataset){const le=ee.querySelector("#nombre-barco").value.trim();if(le&&!hf(le)){t.aviso("Ese nombre de barco no está permitido.");return}const{colorCasco:oe,colorVela:pe,colorBandera:Se,colorInsignia:he}=Le;vt({...N,navio:{nombre:le||void 0,colorCasco:oe,colorVela:pe,colorBandera:Se,colorInsignia:he}}),t.aviso(le?`¡«${le}» luce como nuevo!`:"¡Tu barco luce como nuevo!"),U="barcos",l("tienda",!1);return}const W=le=>N.creador?N.doblones:N.doblones-le;if(C.dataset.provision){const le=Ic.find(Se=>Se.id===C.dataset.provision),oe={...Dn(N)},pe=Math.min(Number(C.dataset.n),le.max-oe[le.id]);if(pe<=0||!N.creador&&N.doblones<le.precio*pe)return;oe[le.id]+=pe,yt.moneda(),vt({...N,bolsa:oe,doblones:W(le.precio*pe)}),t.aviso(`Compras ${pe>1?pe+" de ":""}${le.nombre.toLowerCase()}. Ya va en la bolsa.`)}else if(C.dataset.barco){const le=Lo.find(oe=>oe.id===C.dataset.barco);if(!N.creador&&N.doblones<le.precio)return;yt.moneda(),vt({...N,barco:le.id,doblones:W(le.precio),registro:[...N.registro??[],[Date.now(),`Compró una ${le.nombre.toLowerCase()} y la bautizó con ron.`]].slice(-30)}),t.aviso(`¡${le.nombre} comprada! Tus viajes serán más rápidos.`)}else return;l("tienda",!1)})}}}function G(){const E=Bt()?qe():null;if(!E)return{titulo:"Cofre",html:'<p class="vacio">Crea un personaje para tener cofre.</p><button class="boton-oro ancho" data-accion="perfil">Crear personaje</button>',despues:ce};const B=an(E),re=Dn(E),$=E.capturas??{pirata:0,revolucionario:0},fe={bando:E.bando,nivel:E.nivel,recompensa:E.recompensa??0,capturas:$.pirata+$.revolucionario,creador:E.creador},me=(te,_)=>`<div class="ranura"><b>${te}</b><small>${_}</small></div>`,de=`<div class="ranuras">
        ${me("🍶 Grog",`${re.grog} en la bolsa`)}${me("🩹 Botiquines",`${re.botiquin} en la bolsa`)}
        ${me("⛵ Barco",_e(Lo.find(te=>te.id===(E.barco??"barca")).nombre))}
        ${me("🗡 Armas",`${Object.keys(B.armas).length} de ${Uc.length}`)}
        ${me("📖 Habilidades",`${Object.keys(B.habilidades).length} de ${no.length}`)}
        ${me("💰 Doblones",E.creador?"∞":rt(E.doblones))}</div>`,Le=Object.keys(du).map(te=>{const[_,v]=te.split(":");return{campo:_,valor:v,estado:uu(_,v,fe)}}).filter(te=>te.estado!=="oculta"),y=(te,_)=>hu[te]?.[_]??_,ne=`<p class="nota-hoja">Prendas especiales de tu bando. Póntelas en el sastre (Tienda → Sastre).</p>
      <div class="logros">${Le.map(te=>`<div class="logro ${te.estado==="libre"?"hecho":""}"><span class="candado">${te.estado==="libre"?"✅":"🔒"}</span><b>${_e(y(te.campo,te.valor))}</b><small>${te.estado==="libre"?"Desbloqueada":_e(te.estado)}</small></div>`).join("")}</div>`,Q=E.fruta?Xt.find(te=>te.id===E.fruta):null,X=Q?`<div class="fruta-cofre"><i data-sprite="mi-fruta"></i><div><b>${_e(Q.nombre)}</b><small>${Kr[Q.categoria].nombre} · ${Yn[Q.rareza].nombre}</small><p>${_e(Q.poder)}</p><small>Técnicas: ${_e(Q.tecnicas.join(", "))}</small><small>Debilidad: ${_e(Q.debilidad)}</small></div></div>`:`<p class="vacio">${E.busqueda?`Sigues la pista de una fruta (${Math.min(E.busqueda.pistas,3)} de 3 pistas). Mira «Mi pirata».`:"No tienes ninguna fruta. Desde el nivel 5, al explorar, oirás rumores. Mira el Compendio para ver cuáles hay."}</p>`,j=new Set(E.creador?po.map(te=>te.id):E.logros??[]),ee=`<p class="nota-hoja">${j.size} de ${po.length} logros.</p><div class="logros">${po.map(te=>`<div class="logro ${j.has(te.id)?"hecho":""}"><span class="candado">${j.has(te.id)?te.icono:"🔒"}</span><b>${_e(te.nombre)}</b><small>${_e(te.como)}</small></div>`).join("")}</div>`;return{titulo:"Cofre",html:`<div class="pestanas-hoja"><button class="sel" data-filtro="obj">Objetos</button><button data-filtro="pre">Prendas</button><button data-filtro="fru">Fruta</button><button data-filtro="log">Logros</button></div>
        <div data-vista="obj">${de}</div>
        <div data-vista="pre" hidden>${ne}</div>
        <div data-vista="fru" hidden>${X}</div>
        <div data-vista="log" hidden>${ee}</div>`,despues:te=>{et(te),Q&&va(te,new Map([["mi-fruta",Pn(Cr(Q.id),4)]]))}}}function Y(){const E=Je(),B=_n(E),re=[...bn(),...Hn()].filter(me=>me.mar===E&&me.fruta),$=new Map(re.map(me=>[me.fruta,me.nombre]));for(const[me,de]of js(E,re.map(Le=>Le.fruta)))$.set(me,Oi(B.find(Le=>Le.id===de)));const fe=$;return{titulo:"Compendio de frutas",html:`<p class="nota-hoja">Solo existe una de cada fruta en cada mar. ${fe.size} de ${Xt.length} ya tienen dueño.</p>
        <div class="compendio">${Xt.map(me=>{const de=fe.get(me.id);return de?`<div class="fruta conocida" style="--rareza:${Yn[me.rareza].color}"><i data-sprite="f-${me.id}"></i><b>${_e(me.nombre)}</b><small>${Kr[me.categoria].nombre} · ${Yn[me.rareza].nombre}</small><small>${_e(me.poder)}</small><em>La tiene ${_e(de)}</em></div>`:`<div class="fruta" style="--rareza:${Yn[me.rareza].color}"><i data-sprite="s-${me.id}"></i><b>???</b><small>${Kr[me.categoria].nombre} · ${Yn[me.rareza].nombre}</small><em>Nadie la ha encontrado</em></div>`}).join("")}</div>
        <h3>Debilidad común: ${_e(Pc.nombre)}</h3><p class="nota-hoja">${_e(Pc.descripcion)}</p>`,despues:me=>va(me,new Map(Xt.flatMap(de=>[[`f-${de.id}`,Pn(Cr(de.id),3)],[`s-${de.id}`,Pn(k_(de.id),3)]])))}}function K(){const E=(B,re,$)=>`<details class="guia-sec" ${B==="empezar"?"open":""}><summary>${re}</summary><div>${$}</div></details>`;return{titulo:"Guía",html:`<div class="texto guia">
        <p class="nota-hoja">Toca cada apartado para abrirlo.</p>
        ${E("empezar","🚀 Primeros pasos",`<ol>
          <li><b>Mira el mundo</b> sin cuenta: gira el planeta, acércate (pellizca o usa la rueda) y verás islas, barcos y personajes.</li>
          <li><b>Firma el pacto</b> (botón «Firmar el pacto»): un nombre de usuario secreto y tu correo. Con los dos vuelves a entrar desde cualquier sitio. Nadie más los ve.</li>
          <li><b>Crea tu personaje</b> en 5 pasos: <b>bando</b> (pirata, marine o revolucionario), <b>aspecto</b>, <b>estilo de combate</b>, <b>carácter</b> (3 rasgos y 2 reglas de código) y <b>sueño</b> con nombre y apodo.</li>
          <li><b>Ponle un objetivo</b> en «Mi pirata» y déjalo vivir. ¡Ya está en el mar!</li></ol>`)}
        ${E("vive","🌊 Tu personaje vive solo",`<p>No lo manejas como un muñeco: pasea, entrena, explora, descansa y navega por su cuenta, según su carácter y su objetivo. <b>Sigue viviendo con el juego cerrado</b>: el servidor lo mueve cada pocos minutos. Al volver verás «Mientras no estabas…» con todo lo que hizo.</p>
          <p>La línea de tu ficha dice qué está haciendo ahora. Todo queda en su <b>diario</b> (Mi pirata).</p>`)}
        ${E("ordenes","🎯 Las órdenes",`<p>Cuando quieras, le das una orden con los botones de la ficha:</p><ul>
          <li><b>⛵ Navegar</b>: elige una isla cercana o tócala en el mapa. Los barcos mejores (Tienda) viajan más rápido.</li>
          <li><b>⚔ Pelear</b>: busca un rival en la isla donde está.</li>
          <li><b>💪 Entrenar</b>, <b>🔍 Explorar</b> (oro y rumores de frutas) y <b>💤 Descansar</b>.</li></ul>
          <p>El botón <b>◎</b> te lleva hasta tu personaje en el mapa.</p>`)}
        ${E("sonido","🔊 Sonido y música",`<p>El juego tiene efectos (golpes, cortes, disparos, magia, bloqueos, esquivas, curas, monedas, subir de nivel, victoria…), una tonada marinera y el ruido de las olas. En los combates (también en los entrenamientos) el mar se calla y suena una <b>música de batalla</b> propia; si tu vida baja mucho, oirás un pitido de aviso. Todo está hecho para el juego.</p>
          <p>Suena después de tocar la pantalla por primera vez (los navegadores no dejan sonar nada antes). Puedes apagar los sonidos o la música por separado en <b>Más</b>.</p>`)}
        ${E("arbol","🌳 Árbol de técnicas",`<p>Cada estilo de combate (espadachín, luchador, tirador, navegante, médico, cocinero, científico) tiene su <b>árbol de técnicas</b> con 4 escalones: niveles <b>5, 12, 20 y 30</b>.</p>
          <p>En cada escalón eliges <b>una de dos ramas</b> (por ejemplo, Velocidad o Fuerza) y la otra se cierra para siempre: así no hay dos personajes iguales. Las eliges en <b>Arsenal → 🌳 Árbol</b>, y en combate salen con el botón verde <b>«Estilo»</b>. Las de espadachín, luchador y tirador necesitan esa arma en la mano.</p>`)}
        ${E("eventos","🌍 Eventos del mundo",`<p>Cada pocas horas pasa algo en todo el mar a la vez, y lo ves arriba en una pastilla morada. Tócala para ver qué es y cuánto queda:</p>
          <ul><li>⛈ <b>Gran tormenta</b>: viajes más lentos, pero entrenar da +50% de experiencia.</li>
          <li>🌬 <b>Viento a favor</b>: viajes un 30% más rápidos.</li>
          <li>⚓ <b>La Flota de la Marina</b>: vencer marines da +50% de recompensa; los marines ganan +50% de méritos.</li>
          <li>💰 <b>Tesoro a la vista</b>: explora la isla del tesoro y llévate tu parte.</li>
          <li>👻 <b>El Barco Fantasma</b>: pelea en su isla contra el Capitán Fantasma para un gran botín.</li>
          <li>🎉 <b>Fiesta en los puertos</b>: descansar da experiencia (más en islas con taberna).</li></ul>
          <p>Los premios de cada evento se cobran una vez, y tu personaje también los aprovecha solo mientras no juegas.</p>`)}
        ${E("objetivos","✦ Objetivos y momentos clave",`<p>En «Mi pirata» eliges un <b>objetivo</b> (hacerse fuerte, encontrar una fruta, formar tripulación, hacer fortuna…). Tiene pasos que se marcan solos con ✓ cuando los cumples, y tu personaje se esfuerza en ellos.</p>
          <p>Cuando pasa algo importante se enciende el <b>✦ de tu ficha</b>: un <b>momento clave</b>. Por ejemplo, cobrar la recompensa de un objetivo cumplido (experiencia y doblones) o decidir si te comes una fruta.</p>
          <p>A veces a tu personaje <b>le pasan cosas y te pregunta qué hacer</b>: un náufrago, un cofre con trampa, un pulpo gigante, un motín a bordo, una partida de dados, gente atrapada en una cueva, una canción en la niebla, un rival del pasado, el reparto del botín, un espía, un prisionero que dice ser inocente… (hay 20 distintos, algunos solo para piratas, marines o revolucionarios). Pueden salir hasta 3 al día Cada decisión tiene consecuencias (doblones, experiencia, méritos, ¡o quedarte sin tripulación!). Si no contestas en <b>12 horas</b>, decide él solo según su carácter, aunque tengas el juego cerrado.</p>
          <p><b>🥋 Maestros:</b> algunas islas tienen un maestro. Entrenar allí da el <b>doble de experiencia</b>, y la primera vez que entrenas con cada maestro te enseña <b>una habilidad gratis</b>. En «Navegar» tienes el botón «Ir al maestro más cercano».</p>`)}
        ${E("combate","⚔ Combate",`<p>Por turnos: <b>Atacar</b> (técnicas de tu arma), <b>Habilidad</b>, <b>Fruta</b> (si tienes), <b>Defender</b>, cambiar de <b>Arma</b>, <b>Bolsa</b> (grog cura un 25 %, botiquín un 50 %) y <b>Huir</b>.</p>
          <ul><li><b>Puntos de mejora</b>: cada nivel te da 3. ¡Gástalos! Si ves «💪 N puntos» en tu ficha, tócalo, o usa «Repartir automáticamente» en Arsenal → Mejoras. Sin ellos peleas muy por debajo de tu nivel.</li>
          <li><b>Arsenal</b>: compra armas, fórjalas (+10 % de daño por nivel) y aprende habilidades.</li>
          <li><b>Perder</b> contra un bot cuesta el 5 % de tus doblones (como mucho 2.000). Un entrenamiento no cuesta nada.</li></ul>`)}
        ${E("estilo","🗡 Estilo de combate y código",`<p>El <b>estilo</b> (espadachín, luchador, tirador, navegante, médico, cocinero o científico) da una ventaja para siempre. El <b>código</b> son 2 reglas que tu personaje cumple siempre: cada una da una ventaja, pero también un compromiso (por ejemplo, «Nunca huye» da +5 % de fuerza, pero no te deja huir).</p>
          <p>Si tu personaje es de antes, puedes elegirlos una vez en «Mi pirata».</p>`)}
        ${E("duelos","🤺 Duelos contra jugadores",`<p>Toca a otro jugador en el mapa o el botón ⚔ en los Tablones. Tú controlas a tu personaje y el rival pelea solo con todo lo suyo. Pueden pelear los marines contra los demás, y los piratas de distintas tripulaciones.</p>
          <p>Como mucho 5 duelos al día y uno por rival. Ganar da mucha recompensa (o méritos); el rival se entera al volver. Los últimos duelos salen en Noticias → Duelos.</p>`)}
        ${E("bandos","🏴‍☠️ Recompensas, méritos y bandos",`<ul>
          <li><b>Piratas y revolucionarios</b> ganan <b>recompensa</b> al vencer (mucho más contra marines y en duelos), con un tope diario. Si pasan 3 días sin ganar, baja un 2 % al día.</li>
          <li><b>Marines</b>: sin recompensa; ganan <b>méritos</b> al capturar. Su rango sube con los méritos, y solo los 4 con más méritos de cada mar llegan a <b>Almirante</b>. A nivel 10 la Marina les regala 10.000 doblones.</li>
          <li><b>Revolucionarios</b>: desde nivel 10, <b>furia</b> (+50 % de daño contra piratas y marines).</li></ul>`)}
        ${E("frutas","🍈 Frutas del poder",`<p>Hay 36 y solo una de cada en cada mar. Son difíciles de conseguir:</p><ol>
          <li>Desde el nivel 5, al <b>explorar</b> puedes oír un rumor (con el objetivo «Encontrar una fruta» los oyes más).</li>
          <li>Reúne <b>3 pistas</b> (como mucho una al día): el mar, cómo es la isla y su nombre.</li>
          <li>Navega a esa isla y vence a su <b>guardián</b> (nivel 39 o más, y con mucha vida).</li>
          <li>En el momento clave decides si te la comes. ¡Si otro jugador se la come antes, llegas tarde!</li></ol>
          <p>Todas comparten una debilidad: la Noche Hueca. Las ves en el Compendio.</p>`)}
        ${E("tripulacion","⚓ Tripulaciones",`<p>Un pirata de nivel 10 funda una tripulación solo con el nombre; cualquier pirata se puede unir (Tablones → Tripulaciones) y los bots se suman solos con el tiempo. La tripulación va <b>siempre junta</b> siguiendo al capitán; si mandas a tu pirata a otro sitio, vuelve al barco cuando entras otra vez.</p>
          <ul><li><b>Bonus</b>: +1 % de fuerza y resistencia por miembro (máximo +10 %).</li>
          <li><b>Bandera</b>: los colores del barco del capitán.</li>
          <li><b>Cargos</b> que nombra el capitán: Segundo, Contramaestre, Navegante, Cocinero y Médico, cada uno con su ventaja.</li>
          <li><b>Chat privado</b> en la Taberna.</li></ul>`)}
        ${E("tienda","🛒 Tienda, barco y sastre",`<ul><li><b>Provisiones</b>: grog y botiquines para la bolsa.</li>
          <li><b>Barcos</b>: carabela (30 % más rápida) y galeón (50 %). Personaliza el tuyo: nombre y colores del casco, las velas y la bandera.</li>
          <li><b>Sastre</b>: cambia el aspecto de tu personaje. Algunas prendas se <b>desbloquean</b> con el nivel, la recompensa o las capturas (míralas en el Cofre → Prendas).</li></ul>`)}
        ${E("progreso","🏆 Progreso, logros y cofre","<p>Ganas experiencia y oro con un <b>tope diario</b>, para que nadie se dispare el primer día: el juego premia volver cada día. El <b>Cofre</b> guarda tus objetos, prendas, tu fruta y tus <b>16 logros</b>. Los <b>Tablones</b> muestran a los más buscados, los marines con más rango, los más fuertes, las tripulaciones y quién tiene cada fruta.</p>")}
        ${E("mundo","🌍 El mundo","<p>Cuatro mares (Alba, Ocaso, Coral y Bruma) separados por <b>El Espinazo</b>, un continente que da la vuelta al planeta, y por las <b>Aguas Dormidas</b>, sin viento. En el centro está la <b>Senda de las Mareas</b>, solo para los más fuertes: algunas zonas tienen nivel mínimo. Hay 3 mundos (Mar Esmeralda, Plateado y Escarlata), cada uno con sus personajes, noticias y chat; cámbialo con el botón «Cambiar».</p>")}
        ${E("consejos","💡 Consejos",`<ul><li>Gasta siempre tus puntos de mejora.</li><li>Lleva grog en la bolsa antes de pelear.</li><li>Elige un objetivo: tu personaje trabaja mejor con un rumbo y te llevas premio al cumplirlo.</li>
          <li>Únete a una tripulación: el bonus y los cargos ayudan mucho.</li><li>No le digas a nadie tu nombre de usuario.</li></ul>`)}
      </div>`}}function be(){return{titulo:"Normas",html:`<div class="texto"><ul>
      <li>Trata a todos con respeto. Nada de insultos, acoso, amenazas ni odio.</li>
      <li>No compartas datos personales: ni tuyos ni de otros (nombre real, dirección, teléfono…).</li>
      <li>Nada de contenido sexual, violento de verdad ni ilegal.</li>
      <li>No hagas spam ni publicidad.</li>
      <li>Un nombre de personaje ofensivo puede ser cambiado por la moderación.</li>
      <li>Si algo te molesta, repórtalo o silencia a esa persona. Los moderadores revisan los reportes.</li></ul></div>`}}function Me(){return{titulo:"Privacidad",html:`<div class="texto">
      <h3>Qué guardamos</h3>
      <p>Para tu cuenta: tu <b>correo</b> y tu <b>nombre de usuario</b> (con los dos se entra; no hay contraseña aparte). Para el juego: tus personajes, sus duelos y tus mensajes de la Taberna.</p>
      <h3>Dónde</h3>
      <p>En los servidores de Supabase, el servicio que usa el juego, y una copia en tu navegador para que cargue más rápido.</p>
      <h3>Qué ven los demás</h3>
      <p>Los demás jugadores ven a tus personajes (nombre, aspecto, nivel, recompensa…) y tus mensajes de la Taberna, firmados con el nombre de tu pirata. <b>Nadie ve tu correo ni tu nombre de usuario.</b> No le digas a nadie tu nombre de usuario: con él y tu correo se entra en tu cuenta.</p>
      <h3>Cuánto tiempo</h3>
      <p>Los mensajes de la Taberna se borran a los 90 días. Tus personajes se guardan mientras exista tu cuenta.</p>
      <h3>Borrar tu cuenta</h3>
      <p>Puedes pedir que borremos tu cuenta y todo lo tuyo en cualquier momento. No vendemos datos a nadie.</p></div>`}}let Pe="equipo";function We(){const E=Bt()?qe():null;if(!E)return{titulo:"Arsenal",html:'<p class="vacio">Crea un personaje para tener arsenal.</p>'};const B=an(E),re=go(E.nivel,B),$=_=>E.creador?!0:E.doblones>=_,fe=_=>`<span class="rareza-chip" style="--r:${Yn[_].color}">${Yn[_].nombre}</span>`,me=(_,v)=>{const T=zt(_);return`<div class="item" style="--r:${Yn[T.rareza].color}"><b>${_e(T.nombre)}</b>${fe(T.rareza)}<small>${_e(T.descripcion)}</small><small>${T.tipo==="escudo"?`+${T.dano} de defensa`:`Daño ×${T.dano}`}${T.dosManos?" · Dos manos":""}</small>${v}</div>`},de=[B.principal,B.secundaria].filter(Boolean),Le=`
      <p class="nota-hoja">Llevas dos armas para cambiar en combate, un escudo si tu arma lo permite y hasta ${Do} habilidades.</p>
      <h3>Armas en la mano</h3>
      <div class="items">${de.map((_,v)=>me(_,`<em>${v===0?"Principal":"Secundaria"} · Nivel ${B.armas[_]??1}</em>`)).join("")}
        ${B.escudo?me(B.escudo,`<em>Escudo · Nivel ${B.armas[B.escudo]??1}</em><button class="mini-boton" data-quitar-escudo>Quitar</button>`):'<div class="item vacio-item"><b>Sin escudo</b><small>Compra uno en la tienda.</small></div>'}</div>
      <h3>Cambiar armas</h3>
      <div class="items">${Object.keys(B.armas).filter(_=>!de.includes(_)&&_!==B.escudo).map(_=>{if(zt(_).tipo==="escudo"){const T=de.some(C=>zt(C).dosManos);return me(_,T?"<em>No con armas de dos manos</em>":`<button class="mini-boton" data-escudo="${_}">Equipar escudo</button>`)}return me(_,`<span class="fila-mini"><button class="mini-boton" data-principal="${_}">Principal</button><button class="mini-boton" data-secundaria="${_}">Secundaria</button></span>`)}).join("")||'<p class="vacio">No tienes más armas. Compra en la tienda.</p>'}</div>
      <h3>Habilidades equipadas (${B.equipadas.length}/${Do})</h3>
      <div class="items">${Object.keys(B.habilidades).map(_=>{const v=no.find(N=>N.id===_),T=B.equipadas.includes(_),C=Zl(v,B);return`<div class="item ${T?"puesta":""}"><b>${_e(v.nombre)}</b><span class="tipo-hab">${v.tipo}</span><small>${_e(v.descripcion)}</small><em>Nivel ${B.habilidades[_]}${C?"":" · necesita "+v.requiere}</em>
          <button class="mini-boton" data-equipar="${_}">${T?"Quitar":"Equipar"}</button></div>`}).join("")}</div>
      ${E.fruta?`<h3>Fruta del poder</h3><div class="items">${(Cu[E.fruta]??[]).map(_=>`<div class="item"><b>${_e(_.nombre)}</b><small>${_e(_.descripcion)}</small></div>`).join("")}</div>`:""}`,y=`
      <p class="nota-hoja">Tienes ${E.creador?"∞":rt(E.doblones)} doblones.</p>
      <div class="items">${Uc.filter(_=>!(_.id in B.armas)).map(_=>{const v=E.nivel>=_.nivelMin||E.creador;return me(_.id,`<em>${rt(_.precio)} doblones · Nivel ${_.nivelMin}</em>
          <button class="mini-boton" data-comprar="${_.id}" ${v&&$(_.precio)?"":"disabled"}>${v?"Comprar":"🔒 Nivel "+_.nivelMin}</button>`)}).join("")}</div>`,ne=`
      <p class="nota-hoja">Cada nivel de forja sube un 10% el daño del arma (máximo nivel ${ka}).</p>
      <div class="items">${Object.entries(B.armas).filter(([_])=>zt(_).precio>0||_==="sable-grumete").map(([_,v])=>{const T=zt(_),C=Nc(T,v);return me(_,`<em>Nivel ${v} de ${ka}</em>${v>=ka?"<em>¡Al máximo!</em>":`<button class="mini-boton" data-forjar="${_}" ${$(C)?"":"disabled"}>Mejorar · ${rt(C)}</button>`}`)}).join("")}</div>`,Q=`
      <div class="items">${no.map(_=>{const v=B.habilidades[_.id]??0,T=v?Fc(_,v):_.precio,C=E.nivel>=_.nivelMin||E.creador,N=v>=ka?"<em>¡Al máximo!</em>":C?`<button class="mini-boton" data-aprender="${_.id}" ${$(T)?"":"disabled"}>${v?"Mejorar":"Aprender"} · ${T?rt(T):"Gratis"}</button>`:`<em>🔒 Nivel ${_.nivelMin}</em>`;return`<div class="item ${v?"":"sin-aprender"}"><b>${_e(_.nombre)}</b><span class="tipo-hab">${_.tipo}</span><small>${_e(_.descripcion)}</small><small>Por nivel: ${_e(_.porNivel)}${_.requiere?` · Necesita ${_.requiere}`:""}</small><em>${v?`Nivel ${v} de ${ka}`:"Sin aprender"}</em>${N}</div>`}).join("")}</div>`,X=`
      <p class="nota-hoja">Ganas 3 puntos por cada nivel. Te quedan <b>${E.creador?"∞":re}</b>. ¡Úsalos! Sin ellos tu personaje pelea muy por debajo de su nivel.</p>
      ${re>0&&!E.creador?`<button class="boton-oro ancho" data-repartir>✨ Repartir ${re} puntos automáticamente</button>`:""}
      <div class="mejoras">${Object.keys(rr).map(_=>`
        <div class="mejora"><b>${_[0].toUpperCase()+_.slice(1)}</b><small>${rr[_].texto} por punto</small><em>${B.mejoras[_]} puntos</em>
          <button class="mini-boton" data-punto="${_}" ${re>0||E.creador?"":"disabled"}>+1</button></div>`).join("")}</div>`,j=(()=>{if(!E.estilo)return'<p class="vacio">Primero elige tu estilo de combate en «Mi pirata».</p>';const _=An[E.estilo],v=Rr[E.estilo],T=E.arbol??[];return`<p class="nota-hoja">${_.icono} <b>${_.nombre}</b>. En cada escalón eliges <b>una de las dos ramas para siempre</b>. Las técnicas salen en el combate con el botón <b>«Estilo»</b>${v.requiere?` (con ${v.requiere==="pistola"?"una pistola":v.requiere==="espada"?"una espada":"los puños"} en la mano)`:""}.</p>
        <ol class="arbol">${v.escalones.map(C=>{const N=C.opciones.find(le=>T.includes(le.t.id)),W=E.nivel>=C.nivel||E.creador;return`<li class="escalon ${W?"":"cerrado"}"><span class="escalon-nivel">Nv. ${C.nivel}</span><div class="ramas">${C.opciones.map(le=>{const oe=N?N===le?"elegida":"descartada":W?"libre":"bloqueada";return`<div class="rama ${oe}"><span class="tipo-hab">${_e(le.rama)}</span><b>${_e(le.t.nombre)}</b><small>${_e(le.t.descripcion)}</small>
              <small>${le.t.poder?`Poder ${le.t.poder}${le.t.golpes?` ×${le.t.golpes}`:""}`:"Apoyo"} · ${le.t.energia?`${le.t.energia} energía`:"gratis"}</small>
              ${oe==="libre"?`<button class="mini-boton" data-rama="${le.t.id}">Elegir</button>`:oe==="elegida"?"<em>✓ Aprendida</em>":oe==="bloqueada"?`<em>🔒 Nivel ${C.nivel}</em>`:""}</div>`}).join("")}</div></li>`}).join("")}</ol>`})(),ee=Ol(E.estilo,E.creador?99:E.nivel,E.arbol).length,te=[["equipo","Equipo",Le],["arbol",`🌳 Árbol${ee?` (${ee})`:""}`,j],["tienda","Tienda",y],["forja","Forja",ne],["habilidades","Habilidades",Q],["mejoras","Mejoras",X]];return{titulo:"Arsenal",html:`<div class="pestanas-hoja">${te.map(([_,v])=>`<button class="${_===Pe?"sel":""}" data-filtro="${_}">${v}</button>`).join("")}</div>
        ${te.map(([_,,v])=>`<div data-vista="${_}" ${_===Pe?"":"hidden"}>${v}</div>`).join("")}`,despues:_=>{et(_),_.querySelectorAll("[data-filtro]").forEach(v=>v.addEventListener("click",()=>Pe=v.dataset.filtro)),_.addEventListener("click",v=>{const T=v.target.closest("button");if(!T||T.disabled||T.dataset.filtro)return;const C=T.dataset;if(C.rama){const oe=Rr[E.estilo]?.escalones.flatMap(Se=>Se.opciones).find(Se=>Se.t.id===C.rama);if(!oe||!confirm(`¿Aprender «${oe.t.nombre}»? La otra rama de este escalón se cierra para siempre.`))return;const pe=[...E.arbol??[],oe.t.id];vt({...E,arbol:pe}),Ol(E.estilo,E.creador?99:E.nivel,pe).length||document.querySelector("#btn-arbol")?.remove(),t.aviso(`🌳 ¡${E.nombre} aprende ${oe.t.nombre}! Úsala en combate con el botón «Estilo».`),l("arsenal",!1);return}const N=structuredClone(B);let W=0,le="";if(C.comprar){const oe=zt(C.comprar);N.armas[oe.id]=1,W=oe.precio,le=`Has comprado: ${oe.nombre}.`}else if(C.forjar){const oe=zt(C.forjar);W=Nc(oe,N.armas[oe.id]),N.armas[oe.id]++,le=`${oe.nombre} sube a nivel ${N.armas[oe.id]}.`}else if(C.aprender){const oe=no.find(Se=>Se.id===C.aprender),pe=N.habilidades[oe.id]??0;W=pe?Fc(oe,pe):oe.precio,N.habilidades[oe.id]=pe+1,le=pe?`${oe.nombre} sube a nivel ${pe+1}.`:`Has aprendido ${oe.nombre}.`}else if(C.equipar){const oe=N.equipadas.indexOf(C.equipar);if(oe>=0)N.equipadas.splice(oe,1);else if(N.equipadas.length>=Do){t.aviso(`Solo puedes llevar ${Do}. Quita una primero.`);return}else N.equipadas.push(C.equipar)}else if(C.principal||C.secundaria){const oe=C.principal||C.secundaria;C.principal?N.principal=oe:N.secundaria=oe,zt(oe).dosManos&&(N.escudo=void 0)}else if(C.escudo)N.escudo=C.escudo;else if("quitarEscudo"in C)N.escudo=void 0;else if(C.punto)N.mejoras[C.punto]++;else if("repartir"in C){const oe=go(E.nivel,N),pe=[["vida",.3],["fuerza",.25],["resistencia",.2],["tecnica",.15],["velocidad",.1]];let Se=0;for(const[he,ge]of pe){const Ce=Math.floor(oe*ge);N.mejoras[he]+=Ce,Se+=Ce}for(let he=0;Se<oe;he++,Se++)N.mejoras[pe[he%pe.length][0]]++;le=`Repartidos ${oe} puntos de mejora.`}else return;W&&!E.creador&&E.doblones<W||(vt({...E,arsenal:N,doblones:E.creador?E.doblones:E.doblones-W}),W&&yt.moneda(),le&&t.aviso(le),l("arsenal",!1))})}}}function et(E){E.querySelectorAll("[data-filtro]").forEach(B=>B.addEventListener("click",()=>{E.querySelectorAll("[data-filtro]").forEach(re=>re.classList.toggle("sel",re===B)),E.querySelectorAll("[data-vista]").forEach(re=>re.hidden=re.dataset.vista!==B.dataset.filtro)}))}function ce(E){E.querySelectorAll("[data-accion]").forEach(B=>B.addEventListener("click",()=>{const re=B.dataset.accion;if(re==="localizar")s(),t.localizar();else if(re==="perfil")s(),t.abrirPerfil();else if(re==="mares")t.abrirMares();else if(re==="salir")s(),t.cerrarSesion();else if(re==="entrenar")s(),t.entrenar();else if(re==="guardian")t.guardian();else if(re==="cobrar-objetivo")s(),t.cobrarObjetivo();else if(re==="comer-fruta")t.comerFruta();else if(re==="navegar-busqueda"){const $=qe();$?.busqueda&&t.navegarA($.busqueda.isla)}else if(re==="hoja"){const $=qe();$&&ph($)}}))}function ve(E){Pe=E,l("arsenal")}return{abrir:l,cerrar:s,abrirArsenal:ve,get actual(){return o}}}const iu=["¿Alguien ha visto un barco con velas negras por el Mar del Alba?","Busco tripulación. Sé cocinar y pelear un poco.","Dicen que en Cayo Ballena hay un maestro de espada.","¡Una ronda para todos, invito yo!","Cuidado con la marina, hoy hay muchos barcos en la zona.","He oído que alguien encontró una fruta rara cerca de las ruinas.","Mañana zarpo hacia la Senda de las Mareas. Deseadme suerte.","¿Qué tal las tormentas por el Ocaso?","Alguien me debe 300 doblones y sabe quién es.","Las Aguas Dormidas dan miedo de verdad. No hay ni una brisa.","Vendo mapa casi completo, le falta un trozo.","Hoy he ganado mi primer duelo :)"];function to(t,e){try{const n=localStorage.getItem(t);return n?JSON.parse(n):e}catch{return e}}function Os(t,e){try{localStorage.setItem(t,JSON.stringify(e))}catch{}}let Lr=null;function yx(t,e,n=null){Lr?.();const i=t.querySelector("#chat"),a=t.querySelector("#silenciados"),o=_n(e),r=Date.now(),s=[];for(let m=0;m<(n?0:8);m++){const b=Math.floor(r/24e4)-m,x=o[b*7919%o.length];s.push({id:`b${b}`,autor:Oi(x),texto:iu[b*31%iu.length],t:b*24e4,bot:!0})}let l=[];const d=ho.usuario?.id,h=gf(),u=()=>{const m=to("taberna.silenciados",[]),b=to("taberna.reportados",[]),x=[...s,...l.map(g=>({id:String(g.id),autor:g.autor_nombre,texto:g.texto,t:Date.parse(g.creado),mio:g.autor===d,oculto:g.oculto}))].sort((g,f)=>g.t-f.t).filter(g=>!m.includes(g.autor));i.innerHTML=x.map(g=>b.includes(g.id)||g.oculto&&!h?'<li class="reportado">Mensaje oculto: lo revisará la moderación.</li>':`<li class="${g.mio?"mio":""} ${g.oculto?"oculto":""}"><b>${_e(g.autor)}</b>${g.bot?'<small class="bot-tag">bot</small>':""}<small>${io(g.t)}</small><p>${_e(g.texto)}</p>
        ${g.mio||g.bot?"":`<span class="acciones-msg"><button data-reportar="${g.id}">Reportar</button><button data-silenciar="${_e(g.autor)}">Silenciar</button>${h?`<button data-ocultar="${g.id}">Ocultar (moderador)</button>`:""}</span>`}</li>`).join(""),a.innerHTML=m.length?`Silenciados: ${m.map(g=>`<button data-quitar="${_e(g)}">${_e(g)} ✕</button>`).join(" ")}`:"",t.scrollTop=t.scrollHeight};t.addEventListener("click",async m=>{const b=m.target.closest("button");b&&(b.dataset.reportar?(Os("taberna.reportados",[...to("taberna.reportados",[]),b.dataset.reportar]),/^\d+$/.test(b.dataset.reportar)&&await vf(Number(b.dataset.reportar)),u()):b.dataset.silenciar?(Os("taberna.silenciados",[...new Set([...to("taberna.silenciados",[]),b.dataset.silenciar])]),u()):b.dataset.quitar?(Os("taberna.silenciados",to("taberna.silenciados",[]).filter(x=>x!==b.dataset.quitar)),u()):b.dataset.ocultar&&(await bf(Number(b.dataset.ocultar)),l=l.map(x=>String(x.id)===b.dataset.ocultar?{...x,oculto:!0}:x),u()))}),t.querySelector("#chat-form")?.addEventListener("submit",async m=>{m.preventDefault();const b=t.querySelector("#chat-texto"),x=b.value.trim();if(!x)return;const f=qe()?.nombre??"Marinero sin nombre";b.disabled=!0;const L=await _f(e,f,x,n);if(b.disabled=!1,L){b.setCustomValidity(L),b.reportValidity(),setTimeout(()=>b.setCustomValidity(""),2500);return}b.value="",b.focus()}),u(),xf(e,n).then(m=>{l=m,u()}),Lr=Mf(e,m=>{(m.tripulacion??null)===n&&(l.some(b=>b.id===m.id)||(l.push(m),u()))})}function Ex(t){if(t.fruta)return`<p class="nota-hoja">Ya te comiste la <b>${_e(Xt.find(o=>o.id===t.fruta)?.nombre??"")}</b>. Nadie puede comer dos.</p>`;const e=t.busqueda;if(!e)return t.nivel<Oc?`<p class="vacio">A partir del nivel ${Oc}, al explorar islas tu personaje empezará a oír rumores sobre frutas.</p>`:'<p class="vacio">Aún no has oído ningún rumor. Explora islas: con el objetivo «Encontrar una fruta del poder» los oirás más a menudo.</p>';const n=pf(e),i=`<div class="progreso"><i style="width:${Math.round(Math.min(e.pistas,ni)/ni*100)}%"></i></div>`;let a="";return e.vencido?a='<button class="boton-oro ancho" data-accion="comer-fruta">✦ Decidir: ¿comérsela?</button>':e.pistas>=ni&&(a=Mu(t)?`<button class="boton-oro ancho" data-accion="guardian">⚔ Enfrentar al guardián (Nv. ${Ql(t.nivel)})</button>`:`<button class="boton-oro ancho" data-accion="navegar-busqueda">⛵ Navegar a ${_e(n.nombre)}</button>`),`<div class="objetivo busqueda"><b>${e.vencido?"La fruta te espera":e.pistas>=ni?"Ya sabes dónde está":"Siguiendo un rumor"}</b>
    ${i}<small>${Math.min(e.pistas,ni)} de ${ni} pistas · como mucho una al día, explorando</small>
    <p>${_e(mf(e))}</p>${a}</div>`}function au(t){const e=new De(16,16);return t==="grog"?(e.rect(6,1,4,2,c.corteza),e.rect(7,3,2,3,c.selva),e.rect(5,6,6,8,c.selva),e.rect(6,7,1,5,c.hoja),e.rect(5,9,6,3,c.pergamino),e.rect(6,10,4,1,c.granate),e.rect(5,14,6,1,c.noche)):(e.rect(3,4,10,9,c.hueso),e.rect(3,12,10,1,c.niebla),e.rect(6,2,4,2,c.corteza),e.rect(7,5,2,7,c.rojo),e.rect(5,7,6,2,c.rojo)),e}function Dr(t){const e=mh(t.rasgos,t.nivel);for(const[l,d]of Object.entries(t.arsenal.mejoras))e[l]+=rr[l].cantidad*d;const n=l=>t.arsenal.equipadas.includes(l)?t.arsenal.habilidades[l]??0:0;let i=Math.round((60+e.vida*1.3)*(1+.06*n("corazon-leon"))),a=e.resistencia*(1+.08*n("piel-hierro"))+(t.arsenal.escudo?zt(t.arsenal.escudo).dano:0),o=e.fuerza,r=e.tecnica,s=e.velocidad;return t.creador&&(i*=3,a*=3,o*=3,r*=3,s*=3),{nombre:t.nombre,bando:t.bando,aspecto:t.aspecto,nivel:t.nivel,rasgos:t.rasgos,arsenal:t.arsenal,fruta:t.fruta,arma:t.arsenal.principal,vida:i,vidaMax:i,energia:100,fuerza:o,resistencia:a,velocidad:s,tecnica:r,critico:.06+.03*n("ojo-critico"),esquivaBase:(t.rasgos.includes("astuto")?.05:0)+.05*n("pies-ligeros"),mejoras:{fuerza:0,resistencia:0,velocidad:0},pociones:t.creador?9:t.bolsa?.grog??1,botiquines:t.creador?9:t.bolsa?.botiquin??0,bloqueo:0,devuelve:0,esquiva:0,sinGuardia:0,cegado:{cantidad:0,turnos:0},usadas:new Set}}function lo(t){const e=zt(t.arma),n=e.tipo==="escudo"?Bc.punos:Bc[e.tipo];return e.tecnica?[...n,zf[e.tecnica]]:n}function Ah(t){return t.arsenal.equipadas.map(e=>Cf(e)).filter(e=>e&&e.tipo!=="pasiva"&&Zl(e,{...t.arsenal,principal:t.arma})).map(e=>Bf($f[e.id],t.arsenal.habilidades[e.id]??1)).filter(e=>!(e.efectos?.unaVez&&t.usadas.has(e.id)))}const Hl=t=>X_(t.estiloId,t.arbol,zt(t.arma).tipo).filter(e=>!(e.efectos?.unaVez&&t.usadas.has(e.id))),Vl=t=>t.fruta?Cu[t.fruta]??[]:[],Tx=t=>[t.arsenal.principal,t.arsenal.secundaria].filter(e=>!!e);class Ax{l;terminado=!1;r;constructor(e,n,i=Date.now()){this.l=[e,n],this.r=Un(i)}eleccionIA(e){const n=this.l[e],i=this.l[1-e],a=n.rasgos.includes("valiente"),o=n.rasgos.includes("prudente"),r=[...Ah(n),...Hl(n).filter(b=>!b.poder)].filter(b=>b.energia<=n.energia),s=r.filter(b=>b.efectos?.cura);if(n.vida<n.vidaMax*(a?.15:.3)){if(s.length)return{tipo:"tecnica",tecnica:s[0],deArma:!1};if(n.botiquines>0)return{tipo:"objeto",item:"botiquin"};if(n.pociones>0)return{tipo:"objeto",item:"grog"}}const l=r.filter(b=>b.efectos?.bloqueo||b.efectos?.esquiva);if(l.length&&this.r()<(o?.3:.15))return{tipo:"tecnica",tecnica:l[Math.floor(this.r()*l.length)],deArma:!1};if(n.energia<15&&this.r()<.5)return{tipo:"defender"};const d=Vl(n).filter(b=>b.energia<=n.energia);if(d.length&&this.r()<.45)return{tipo:"tecnica",tecnica:d[Math.floor(this.r()*d.length)],deArma:!1};const h=[...lo(n),...r].filter(b=>b.energia<=n.energia&&b.poder===0&&(b.efectos?.mejora||b.efectos?.cegar));if(h.length&&this.r()<.15)return{tipo:"tecnica",tecnica:h[Math.floor(this.r()*h.length)],deArma:!!lo(n).find(b=>b.id===h[0].id)};const u=Hl(n).filter(b=>b.poder>0&&b.energia<=n.energia);if(u.length&&this.r()<.35)return{tipo:"tecnica",tecnica:u[Math.floor(this.r()*u.length)],deArma:!1};const p=lo(n).filter(b=>b.poder>0&&b.energia<=n.energia);return{tipo:"tecnica",tecnica:(i.vida<i.vidaMax*.35||a?[...p].sort((b,x)=>x.poder-b.poder)[0]:p[Math.floor(this.r()*p.length)])??lo(n)[0],deArma:!0}}turno(e){const n=[],i=[e,this.eleccionIA(1)];for(const s of this.l)s.bloqueo=0,s.devuelve=0,s.esquiva=0;const a=s=>s.tipo!=="tecnica"?2:s.tecnica.efectos?.prioridad?1:0,o=s=>this.l[s].velocidad*(1+this.l[s].mejoras.velocidad)+this.r()*3,r=a(i[0])!==a(i[1])?a(i[0])>a(i[1])?[0,1]:[1,0]:o(0)>=o(1)?[0,1]:[1,0];for(const s of r){if(this.terminado)break;this.ejecutar(s,i[s],n)}for(const s of this.l)s.energia=Math.min(100,s.energia+5),s.cegado.turnos>0&&--s.cegado.turnos===0&&(s.cegado.cantidad=0),s.sinGuardia>0&&s.sinGuardia--;return n}ejecutar(e,n,i){const a=this.l[e],o=this.l[1-e],r=1-e;switch(n.tipo){case"defender":a.bloqueo=.5,a.energia=Math.min(100,a.energia+15),i.push({tipo:"texto",texto:`${a.nombre} se pone en guardia.`});return;case"arma":a.arma=n.arma,i.push({tipo:"arma",quien:e},{tipo:"texto",texto:`${a.nombre} saca su ${zt(n.arma).nombre.toLowerCase()}.`});return;case"objeto":{let s=n.item??(a.pociones>0?"grog":"botiquin");if(s==="grog"&&a.pociones<=0&&(s="botiquin"),s==="botiquin"&&a.botiquines<=0&&(s="grog"),s==="grog"?a.pociones<=0:a.botiquines<=0){i.push({tipo:"texto",texto:`${a.nombre} busca en la bolsa... ¡no queda nada!`});return}s==="grog"?a.pociones--:a.botiquines--;const l=Math.min(a.vidaMax-a.vida,Math.round(a.vidaMax*(s==="grog"?.25:.5)));a.vida+=l,i.push({tipo:"texto",texto:s==="grog"?`${a.nombre} bebe un trago de grog.`:`${a.nombre} se venda las heridas con un botiquín.`},{tipo:"anim",quien:e,anim:{forma:"cura",color:18},mov:"quieto"},{tipo:"cura",quien:e,cantidad:l});return}case"huir":{const s=this.r()<.35+(a.velocidad-o.velocidad)*.04;i.push({tipo:"texto",texto:s?`${a.nombre} escapa a toda prisa.`:`¡${a.nombre} no consigue escapar!`}),s&&(this.terminado=!0,i.push({tipo:"fin",ganador:null}));return}case"tecnica":{const s=n.tecnica,l=s.efectos??{};if(a.energia=Math.max(0,a.energia-s.energia),l.unaVez&&a.usadas.add(s.id),i.push({tipo:"texto",texto:`${a.nombre} usa ${s.nombre}.`}),i.push({tipo:"anim",quien:e,anim:s.anim,mov:s.mov??(s.poder?"embestida":"quieto")}),l.bloqueo&&(a.bloqueo=l.bloqueo,a.devuelve=l.devuelve??0,i.push({tipo:"texto",texto:"Se prepara para parar el golpe."})),l.esquiva&&(a.esquiva=l.esquiva,i.push({tipo:"texto",texto:"Está listo para esquivar."})),l.mejora&&(a.mejoras[l.mejora.stat]+=l.mejora.cantidad,i.push({tipo:"texto",texto:`Su ${{fuerza:"fuerza",resistencia:"defensa",velocidad:"rapidez"}[l.mejora.stat]} sube.`})),l.cura||l.energia){const b=Math.min(a.vidaMax-a.vida,Math.round(a.vidaMax*(l.cura??0)));a.vida+=b,a.energia=Math.min(100,a.energia+(l.energia??0)),b&&i.push({tipo:"cura",quien:e,cantidad:b})}if(l.sinGuardia&&(a.sinGuardia=2),!s.poder){l.cegar&&(o.cegado={cantidad:l.cegar,turnos:3},i.push({tipo:"texto",texto:`${o.nombre} casi no ve.`}));return}const d=n.deArma?zt(a.arma).dano*(1+.1*((a.arsenal.armas[a.arma]??1)-1)):s.dano==="fruta"?1.15:1,h=s.golpes??1;let u=0,p=0;for(let b=0;b<h;b++){const x=a.cegado.cantidad+o.esquivaBase;if(this.r()>s.precision-x)continue;if(o.esquiva&&this.r()<o.esquiva){i.push({tipo:"texto",texto:`¡${o.nombre} lo esquiva!`}),o.esquiva=0;continue}p++;const g=this.r()<a.critico+a.tecnica*.002,f=(s.dano==="disparo"?a.tecnica+a.fuerza*.3:s.dano==="fruta"?(a.fuerza+a.tecnica)*.65:a.fuerza+a.tecnica*.3)*(1+a.mejoras.fuerza),L=o.resistencia*(1+o.mejoras.resistencia)*(1-(l.ignoraDefensa??0));let R=s.poder*(f/(f+L))*(.5+a.nivel*.06)*d*(.85+this.r()*.15);g&&(R*=1.5),o.sinGuardia&&(R*=1.2),a.rasgos.includes("rudo")&&s.dano==="golpe"&&(R*=1.2);const M=R*o.bloqueo;if(R=Math.max(1,Math.round(R-M)),o.vida=Math.max(0,o.vida-R),u+=R,i.push({tipo:"dano",quien:r,cantidad:R,critico:g}),g&&i.push({tipo:"texto",texto:"¡Golpe crítico!"}),o.bloqueo&&i.push({tipo:"texto",texto:`${o.nombre} para buena parte del golpe.`}),o.devuelve&&M){const F=Math.max(1,Math.round((M+R)*o.devuelve));a.vida=Math.max(0,a.vida-F),i.push({tipo:"anim",quien:r,anim:{forma:"impacto",tam:1},mov:"quieto"},{tipo:"dano",quien:e,cantidad:F,critico:!1},{tipo:"texto",texto:"¡Y devuelve el golpe!"})}if(o.vida<=0||a.vida<=0)break}if(!p&&!i.some(b=>b.tipo==="texto"&&b.texto.includes("esquiva"))?i.push({tipo:"texto",texto:"¡Falla!"}):h>1&&p&&i.push({tipo:"texto",texto:`¡${p} impactos!`}),l.cegar&&p&&(o.cegado={cantidad:l.cegar,turnos:3},i.push({tipo:"texto",texto:`${o.nombre} casi no ve.`})),l.retroceso&&u){const b=Math.max(1,Math.round(u*l.retroceso));a.vida=Math.max(1,a.vida-b),i.push({tipo:"dano",quien:e,cantidad:b,critico:!1},{tipo:"texto",texto:`${a.nombre} también se hace daño.`})}const m=o.vida<=0?r:a.vida<=0?e:null;m!==null&&(this.terminado=!0,i.push({tipo:"texto",texto:`¡${this.l[m].nombre} cae derrotado!`},{tipo:"fin",ganador:1-m}))}}}}const Ln=240,xr=160,zs=t=>t.replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),nn=t=>new Promise(e=>setTimeout(e,t));function kl(t){const e=document.createElement("canvas");return e.width=t.w,e.height=t.h,e.getContext("2d").putImageData(new ImageData(t.aRGBA(),t.w,t.h),0,0),e}function wx(t){const e=new De(Ln,xr),n={tropical:[c.hoja,c.selva],ciudad:[c.arena,c.maderaClara],nevada:[c.hueso,c.niebla],volcanica:[c.piedra,c.sombraVioleta],desierto:[c.arena,c.maderaClara],ruinas:[c.hoja,c.selva],flotante:[c.hoja,c.selva]}[t];e.rect(0,0,Ln,54,c.bajio),e.rect(0,0,Ln,18,c.mar);for(let i=0;i<Ln;i+=2)e.px(i,18,c.bajio),e.px(i+1,36,c.espuma);e.rect(0,37,Ln,17,c.espuma);for(const[i,a,o]of[[20,10,30],[150,24,40],[90,6,22]])e.elipse(i+o/2,a,o/2,4,c.hueso),e.elipse(i+o/2+6,a-3,o/4,3,c.hueso);e.rect(0,54,Ln,20,c.mar),e.elipse(200,56,26,6,c.hoja),e.elipse(200,57,26,3,c.arena);for(let i=0;i<30;i++)e.rect(i*37%Ln,58+i*7%14,4,1,c.bajio);e.rect(0,74,Ln,xr-74,n[0]),e.rect(0,74,Ln,2,c.arena);for(let i=0;i<160;i++)e.px(i*53%Ln,78+i*29%(xr-80),n[1]);return e.elipse(172,76,46,10,n[1]),e.elipse(172,74,42,8,n[0]===c.hueso?c.espuma:c.arena),e.elipse(72,146,60,13,n[1]),e.elipse(72,144,56,11,n[0]===c.hueso?c.espuma:c.arena),kl(e)}async function wh(t,e,n){const i=new Ax(t,e);_x();const a=document.createElement("div");a.className="combate",a.innerHTML=`
    <div class="combate-arriba">
      <canvas class="combate-escena" width="${Ln}" height="${xr}"></canvas>
      <div class="combate-info rival"></div>
      <div class="combate-info yo"></div>
      <div class="combate-cortina"></div>
    </div>
    <div class="combate-panel">
      <p class="combate-texto" aria-live="polite"></p>
      <div class="combate-menu"></div>
    </div>`,document.body.append(a);const r=a.querySelector(".combate-escena").getContext("2d"),s=a.querySelector(".combate-texto"),l=a.querySelector(".combate-menu"),d=a.querySelector(".combate-info.rival"),h=a.querySelector(".combate-info.yo"),u=wx(n.bioma),p=kl(n.fantasma?U_():Gn(e.aspecto)),m=kl(qh(t.aspecto)),b=[{dx:-200,dy:0,visible:!0,alfa:1},{dx:200,dy:0,visible:!0,alfa:1}];let x=[];const g=[t.vida,e.vida];let f=!0;function L(U){if(!f)return;r.imageSmoothingEnabled=!1,r.drawImage(u,0,0);const H=Y=>Math.round(Math.sin(U/500+Y)*1);if(b[1].visible){const Y=n.fantasma?Math.round(Math.sin(U/380)*3)-4:0;r.globalAlpha=b[1].alfa*(n.fantasma?.72+.18*Math.sin(U/230):1),r.drawImage(p,140+b[1].dx,12+b[1].dy+H(1)+Y,64,64)}b[0].visible&&(r.globalAlpha=b[0].alfa,r.drawImage(m,24+b[0].dx,56+b[0].dy+H(0),96,96)),r.globalAlpha=1;const G=Y=>Y===1?{x:172+b[1].dx,y:44+b[1].dy}:{x:72+b[0].dx,y:100+b[0].dy};x=x.filter(Y=>U-Y.t0<ja);for(const Y of x)Hf(r,Y.anim,(U-Y.t0)/ja,G(Y.de),G(1-Y.de));requestAnimationFrame(L)}requestAnimationFrame(L);function R(){const U=(H,G)=>{const Y=Math.max(0,H/G);return`<span class="cv-barra"><i style="width:${Y*100}%" class="${Y<.2?"roja":Y<.5?"amarilla":""}"></i></span>`};d.innerHTML=`<b>${zs(e.nombre)}</b><small>Nv. ${e.nivel}</small>${U(g[1],e.vidaMax)}`,h.innerHTML=`<b>${zs(t.nombre)}</b><small>Nv. ${t.nivel}</small>${U(g[0],t.vidaMax)}
      <span class="cv-num">${Math.round(g[0])} / ${t.vidaMax}</span>
      <span class="cv-energia" title="Energía"><i style="width:${t.energia}%"></i></span>`}let M=!1;a.addEventListener("pointerdown",U=>{U.target.closest(".combate-menu")||(M=!0)});async function F(U,H=750){s.textContent="",M=!1;for(let Y=0;Y<U.length;Y++){if(M){s.textContent=U;break}s.textContent=U.slice(0,Y+1),Y%3===0&&U[Y]!==" "&&yt.letra(),await nn(18)}M=!1;const G=performance.now();for(;performance.now()-G<H&&!M;)await nn(30)}async function D(U,H){const G=g[U];for(let Y=1;Y<=12;Y++)g[U]=G+(H-G)*(Y/12),R(),await nn(30)}async function P(U){switch(U.tipo){case"texto":{const H=U.texto;H.includes("parar el golpe")||H.includes("para buena parte")||H.includes("en guardia")?yt.bloqueo():H.includes("esquiva")?yt.esquiva():H.includes(" sube.")?yt.mejora():H.includes("casi no ve")?yt.bajada():H==="¡Falla!"?yt.fallo():H.includes("impactos!")&&yt.golpe(!0),await F(H);break}case"anim":{const H=b[U.quien],G=U.quien===0?[1,-1]:[-1,1];if(x.push({anim:U.anim,t0:performance.now(),de:U.quien}),yt.ataque(U.anim.forma),U.mov==="salto"){for(let Y=0;Y<=10;Y++){const K=Y/10;H.dx=G[0]*Math.sin(K*Math.PI)*40*K,H.dy=-Math.sin(K*Math.PI)*30,await nn(ja/12)}H.dx=0,H.dy=0}else if(U.mov==="embestida"){for(let Y=0;Y<4;Y++)H.dx=G[0]*Y*5,H.dy=G[1]*Y*2,await nn(30);for(let Y=3;Y>=0;Y--)H.dx=G[0]*Y*5,H.dy=G[1]*Y*2,await nn(30);await nn(ja-240)}else await nn(ja);break}case"dano":{const H=b[U.quien];U.cantidad<=0?yt.fallo():U.critico?yt.critico():yt.golpe(U.cantidad>i.l[U.quien].vidaMax*.2);for(let G=0;G<6;G++)H.visible=G%2===1,H.dx=G%2?2:-2,await nn(60);H.visible=!0,H.dx=0,await D(U.quien,i.l[U.quien].vida),U.quien===0&&i.l[0].vida>0&&i.l[0].vida<i.l[0].vidaMax*.25&&yt.vidaBaja();break}case"cura":yt.cura(),await D(U.quien,i.l[U.quien].vida);break;case"arma":{yt.cambioArma();const H=b[U.quien];for(let G=0;G<3;G++)H.alfa=.4,await nn(70),H.alfa=1,await nn(70);break}case"fin":U.ganador===0?yt.victoria():U.ganador===1?yt.derrota():yt.huir();break}R()}let O=[];const w=(U,H)=>`<button data-t="${H}" ${U.energia>t.energia?"disabled":""}><b>${U.nombre}</b><small>${U.poder?`Poder ${U.poder}${U.golpes?` ×${U.golpes}`:""}`:zs(U.descripcion)} · ${U.energia?`${U.energia} energía`:"Gratis"}</small></button>`;let S=!0;function I(U){if(U==="principal"){s.textContent=`¿Qué hará ${t.nombre}?`,l.className="combate-menu principal";const H=Vl(t).length>0;l.innerHTML=`
        <button data-m="atacar">Atacar</button><button data-m="habilidad">Habilidad</button>
        ${t.arbol?.length?'<button data-m="estilo" class="estilo">Estilo</button>':""}
        ${H?'<button data-m="fruta" class="fruta">Fruta</button>':""}
        <button data-m="defender">Defender</button><button data-m="arma">Arma</button>
        <button data-m="bolsa">Bolsa <small>${t.pociones+t.botiquines}</small></button>
        ${n.sinHuir?'<button class="huir" disabled title="Su código: nunca huye">No huye</button>':'<button data-m="huir" class="huir">Huir</button>'}`;return}if(l.className="combate-menu tecnicas",U==="bolsa"){l.innerHTML=`<button data-o="grog" ${t.pociones?"":"disabled"}><b>Grog ×${t.pociones}</b><small>Cura un 25% de la vida</small></button>
        <button data-o="botiquin" ${t.botiquines?"":"disabled"}><b>Botiquín ×${t.botiquines}</b><small>Cura un 50% de la vida</small></button>
        <button data-m="volver" class="volver">← Volver</button>`;return}if(U==="arma"){l.innerHTML=Tx(t).map(H=>`<button data-a="${H}" ${H===t.arma?"disabled":""}><b>${zt(H).nombre}</b><small>${H===t.arma?"En la mano":"Gasta el turno"}</small></button>`).join("")+'<button data-m="volver" class="volver">← Volver</button>';return}O=U==="atacar"?lo(t):U==="habilidad"?Ah(t):U==="estilo"?Hl(t):Vl(t),S=U==="atacar",l.innerHTML=(O.length?O.map(w).join(""):`<p class="vacio-combate">${U==="estilo"?"Las técnicas de tu estilo necesitan otra arma en la mano.":"No tienes ninguna equipada."}</p>`)+'<button data-m="volver" class="volver">← Volver</button>'}let Z=()=>{};l.addEventListener("click",U=>{const H=U.target.closest("button");if(!H||H.disabled)return;yt.menu();const G=H.dataset;G.m==="atacar"||G.m==="habilidad"||G.m==="estilo"||G.m==="fruta"||G.m==="arma"||G.m==="bolsa"?I(G.m):G.o?Z({tipo:"objeto",item:G.o}):G.m==="volver"?I("principal"):G.m==="defender"?Z({tipo:"defender"}):G.m==="objeto"?Z({tipo:"objeto"}):G.m==="huir"?Z({tipo:"huir"}):G.t!==void 0?Z({tipo:"tecnica",tecnica:O[Number(G.t)],deArma:S}):G.a&&Z({tipo:"arma",arma:G.a})}),R(),a.classList.add("entrando");for(let U=0;U<=20;U++)b[0].dx=-200+U*10,b[1].dx=200-U*10,await nn(16);a.classList.remove("entrando"),await F(n.motivo,900);let q=null;for(;!i.terminado;){I("principal");const U=await new Promise(H=>Z=H);l.innerHTML="";for(const H of i.turno(U))await P(H),H.tipo==="fin"&&(q=H.ganador)}if(q!==null){const U=b[1-q];for(let H=0;H<12;H++)U.dy+=3,U.alfa=1-H/12,await nn(30);U.visible=!1}for(const U of n.alTerminar(q,i))await F(U,1100);l.className="combate-menu principal",l.innerHTML='<button class="salir" data-salir>Volver al mapa</button>',await new Promise(U=>l.querySelector("[data-salir]").addEventListener("click",()=>U())),f=!1,a.classList.add("saliendo"),await nn(250),a.remove(),xx()}const Bs=(t,e)=>(t.registro??[]).some(([,n])=>e.test(n))||(t.mientras??[]).some(([,n])=>e.test(n)),Cx={"primer-viaje":t=>Bs(t,/Desembarcó en|ha vuelto al barco|Volvió al barco/),"primera-victoria":t=>Bs(t,/Venció a|Capturó a|Ganó un duelo|Venció al guardián/),duelista:t=>Bs(t,/Ganó un duelo|Duelo contra .*: ganó/),"a-bordo":t=>!!jt(t),capitan:t=>jt(t)?.capitan===t.id,cartel:t=>t.bando!=="marine"&&(t.recompensa??0)>0,"muy-buscado":t=>t.bando!=="marine"&&(t.recompensa??0)>=1e8,capturas:t=>t.bando==="marine"&&(t.capturas?.pirata??0)+(t.capturas?.revolucionario??0)>=10,almirante:t=>t.bando==="marine"&&uo(t)==="Almirante",pista:t=>!!t.fruta||(t.busqueda?.pistas??0)>=ni,fruta:t=>!!t.fruta,nivel10:t=>t.nivel>=10,nivel25:t=>t.nivel>=25,nivel50:t=>t.nivel>=50,rico:t=>t.doblones>=1e5,galeon:t=>t.barco==="galeon"};function Rx(t){if(t.creador)return[];const e=new Set(t.logros??[]);return po.filter(n=>!e.has(n.id)&&Cx[n.id]?.(t)).map(n=>n.id)}const Ch=10,Ir=.5,ze=t=>document.querySelector(t);let ht=null;const Qe=t=>t.replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]);function To(t,e){const n=document.createElement("canvas");return n.width=t.w,n.height=t.h,n.style.width=`${t.w*e}px`,n.style.height=`${t.h*e}px`,n.getContext("2d").putImageData(new ImageData(t.aRGBA(),t.w,t.h),0,0),n}function _c(t,e){const n=Gn(t),i=new De(20,20);for(let a=0;a<20;a++)for(let o=0;o<20;o++)i.px(o,a,n.get(o+6,a));return To(i,e)}const Px={pirata:Wh[1].aspecto,marine:{...Sr,piel:"clara",pelo:"rapado",colorPelo:c.oro,ropa:"casaca",colorRopa:c.azulMarina,colorFaja:c.hueso,pantalon:"largo",colorPantalon:c.hueso,calzado:"botas",colorCalzado:c.tinta,sombrero:"gorro",colorSombrero:c.hueso},revolucionario:{...Sr,cuerpo:"mujer",piel:"oscura",pelo:"trenza",colorPelo:c.tinta,ropa:"chaleco",colorRopa:c.selva,colorFaja:c.granate,pantalon:"largo",colorPantalon:c.piedra,calzado:"botasAltas",colorCalzado:c.corteza,sombrero:"panuelo",colorSombrero:c.selva,accesorios:["panueloCuello"]}};let ou;function it(t){const e=ze("#aviso");yt.aviso(),e.textContent=t,e.hidden=!1,clearTimeout(ou),ou=window.setTimeout(()=>e.hidden=!0,3500)}function qt(){const t=Bt(),e=qe(),n=Yl.find(d=>d.id===Je());ze("#nombre-mar").textContent=n.nombre;const i=bn().length;ze("#meta-barra").style.width=`${Math.max(4,Math.min(100,i/zc*100))}%`,ze(".meta").title=`Meta de la comunidad: ${i} de ${zc} personajes creados`;const a=ze("#btn-perfil");a.innerHTML=t?`<span class="inicial">${Qe((qe()?.nombre??"⚓")[0].toUpperCase())}</span>`:rn("perfil"),a.classList.toggle("sin-cuenta",!t);const o=ze("#avatar-nav");o.innerHTML="",o.append(_c(e?e.aspecto:Sr,2.4)),ze("#texto-mi-pirata").textContent=e?e.bando==="pirata"?"Mi pirata":e.bando==="marine"?"Mi marine":"Mi rebelde":"Mi pirata";const r=ze("#ficha");r.innerHTML="";const s=document.createElement("div");s.className="ficha-avatar",s.append(To(Gn(e?e.aspecto:Sr),2)),r.append(s);const l=document.createElement("div");if(l.className="ficha-cuerpo",!t)l.innerHTML=`
      <b class="ficha-nombre">Sin personaje</b>
      <span class="ficha-texto">Mira el mundo libremente. Firma el pacto para crear el tuyo.</span>`,r.append(l,$s("Firmar el pacto",xc));else if(!e)l.innerHTML=`
      <b class="ficha-nombre">¡Hola, marinero!</b>
      <span class="ficha-texto">Crea tu primer pirata, marine o revolucionario.</span>`,r.append(l,$s("Crear personaje",za));else{l.innerHTML=`
      <div class="ficha-nombre-fila"><b class="ficha-nombre">${Qe(e.nombre)}</b><button class="btn-hoja" id="btn-hoja" title="Ver hoja de vida">📜 Ver</button></div>
      <span class="insignias">
        <span class="insignia bando-${e.bando}">${rn("bandera","#f2b63d")} ${vn[e.bando].nombre}</span>
        ${e.creador?'<span class="insignia creador-ins">Creador</span>':""}
        <span class="insignia oro">${rn("moneda","#f2b63d")} ${e.creador?"∞":e.doblones}</span>
        <span class="insignia">Nv. ${e.nivel}</span>
        ${Ol(e.estilo,e.creador?0:e.nivel,e.arbol).length?'<button class="insignia puntos-libres" id="btn-arbol">🌳 Nueva técnica</button>':""}
        ${!e.creador&&go(e.nivel,an(e))>0?`<button class="insignia puntos-libres" id="btn-puntos">💪 ${go(e.nivel,an(e))} puntos</button>`:""}
      </span>
      <button class="ficha-lugar" id="ficha-lugar">${rn("diana","#f2b63d")} <span id="ficha-lugar-texto">En ${Qe(Et(e).nombre)} · ${Qe(si(Et(e).zona))}</span></button>`;const d=!!Fr(e)?.completo,h=(e.busqueda&&(e.busqueda.vencido||e.busqueda.pistas>=ni)?1:0)+(d?1:0)+(e.momento?1:0),u=$s("",()=>e.momento?zx():d?Nh():e.busqueda?.vencido?Wr():yn.abrir("mi-pirata"));u.classList.add("momentos"),u.classList.toggle("pendiente",h>0),u.title="Momentos clave pendientes",u.innerHTML=`<span class="chispa">✦</span><span class="cuenta">${h}</span>`;const p=document.createElement("button");p.className="ficha-accion",p.id="ficha-accion";const m=document.createElement("div");m.className="ordenes",m.id="ordenes",m.innerHTML=`
      <button data-orden="navegar"><span>⛵</span>Navegar</button>
      <button data-orden="pelear"><span>⚔</span>Pelear</button>
      <button data-orden="entrenar"><span>💪</span>Entrenar</button>
      <button data-orden="explorar"><span>🔍</span>Explorar</button>
      <button data-orden="descansar"><span>💤</span>Descansar</button>`,r.append(l,u,p,m),$a()}}function $s(t,e){const n=document.createElement("button");return n.className="boton-oro",n.textContent=t,n.addEventListener("click",e),n}function Ki(t){ze(t).showModal()}document.querySelectorAll("[data-cerrar]").forEach(t=>t.addEventListener("click",()=>t.closest("dialog").close()));document.querySelectorAll("dialog").forEach(t=>t.addEventListener("click",e=>{e.target===t&&t.close()}));function xc(){Ki("#dlg-pacto"),ze("#pacto-nombre").focus()}async function Lx(){const t=ze("#pacto-nombre").value.trim(),e=ze("#pacto-correo");if(!t){ze("#pacto-nombre").reportValidity();return}if(!e.value.trim()||!e.checkValidity()){e.reportValidity();return}const n=ze("#pacto-estado"),i=ze("#pacto-correo-btn");i.disabled=!0,n.textContent="Entrando…";const a=await Pf(t,e.value.trim());if(i.disabled=!1,a){n.innerHTML=`<span class="peligro">${Qe(a)}</span>`;return}n.textContent="",await yu(Je());const o=Tu();ze("#dlg-pacto").close(),ht=null,Xr(!0),qt(),it(`¡Pacto firmado! Bienvenido a los mares.${o?` Hemos subido ${o} personaje${o>1?"s":""} que tenías en este navegador.`:""}`),bn().length||za()}ze("#form-pacto").addEventListener("submit",t=>{t.preventDefault(),Lx()});function za(){if(!Bt()){xc();return}ze("#perfil-titulo").textContent=Au()?"Tu cuenta · Creador":"Tu cuenta";const e=ze("#perfil-lista"),n=bn(),i=qe();e.innerHTML=n.length?"<h3>Tus personajes</h3>":"<p>Todavía no tienes personajes.</p>";for(const o of n){const r=document.createElement("button");r.className=`fila-personaje ${i?.id===o.id?"activo":""}`,r.append(_c(o.aspecto,2)),r.insertAdjacentHTML("beforeend",`<span><b>${Qe(o.nombre)}</b><small>${vn[o.bando].nombre} · Nv. ${o.nivel}</small></span>${i?.id===o.id?"<em>En juego</em>":""}`),r.addEventListener("click",()=>{Lf(o.id),qt(),za()}),e.append(r)}const a=ze("#perfil-bandos");a.innerHTML="";for(const o of Object.keys(vn)){const r=document.createElement("a");r.className=`bando bando-${o}`,r.href=Mr(`nuevo/index.html?bando=${o}&mar=${Je()}`),r.append(To(Gn(Px[o]),2)),r.insertAdjacentHTML("beforeend",`<b>${vn[o].nombre}</b><small>${vn[o].descripcion}</small>`),a.append(r)}ze("#dlg-perfil").open||Ki("#dlg-perfil")}ze("#cerrar-sesion").addEventListener("click",async()=>{await Su(),ze("#dlg-perfil").close(),ht=null,qt(),it("Sesión cerrada.")});function Rh(){const t=Je();ze("#lista-mares").innerHTML=Yl.map(e=>`
    <a class="mar ${e.id===t?"actual":""}" href="${fu(`?mar=${e.id}`)}">
      <b>${e.nombre}</b><small>${e.id===t?"Estás aquí":`Mar ${e.id}`}</small>
    </a>`).join(""),Ki("#dlg-mares")}ze("#btn-mapa").innerHTML=rn("mapa","#5cc3d8");ze("#ico-brujula").innerHTML=rn("brujula","#f2b63d");ze("#btn-envivo").innerHTML=rn("envivo","#e77b33");ze("#btn-globo").innerHTML=rn("globo");ze("#btn-guia").innerHTML=rn("guia","#f2b63d");document.querySelectorAll("[data-ico]").forEach(t=>t.innerHTML=rn(t.dataset.ico,"#f2b63d"));ze("#btn-perfil").addEventListener("click",za);ze("#btn-mar").addEventListener("click",Rh);ze("#btn-mapa").addEventListener("click",()=>{Rt?.visible||qr()});ze("#btn-localizar").innerHTML=rn("diana","#f2b63d");ze("#btn-localizar").addEventListener("click",Ba);document.addEventListener("click",t=>{t.target.closest("#ficha-lugar")&&Ba()});document.addEventListener("click",t=>{t.target.closest("#btn-puntos")&&yn.abrirArsenal("mejoras")});document.addEventListener("click",t=>{t.target.closest("#btn-arbol")&&yn.abrirArsenal("arbol")});document.addEventListener("click",t=>{if(t.target.closest("#btn-hoja")){const e=qe();e&&ph(e)}});const yn=Sx({aviso:it,localizar:()=>Ba(),abrirPerfil:()=>za(),abrirMares:()=>Rh(),cerrarSesion:async()=>{await Su(),ht=null,qt(),it("Sesión cerrada.")},rutaGaleria:Mr("galeria/index.html"),guardian:()=>{yn.cerrar(),Fh()},navegarA:t=>{yn.cerrar();const e=Ut()[t];e&&Ua(e)},comerFruta:()=>Wr(),cobrarObjetivo:()=>Nh(),teletransportar:(t,e,n)=>{yn.cerrar(),Mc(Ut()[t],e,n)},desafiar:t=>{const e=Hn().find(n=>n.id===t);e?Uh(e):it("Ese jugador no está en este mar ahora.")},entrenar:()=>{const t=qe();if(!t)return;const e=_n(Je()).filter(i=>Ao(t.bando,i.bando)),n=e[Math.floor(Math.random()*e.length)];Qi(n,`${n.nombre} acepta un combate de entrenamiento. ¡En guardia!`,!1,!0)}});ze("#btn-envivo").addEventListener("click",()=>yn.abrir("en-vivo"));ze("#btn-guia").addEventListener("click",()=>yn.abrir("guia"));document.querySelectorAll(".barra-inf [data-panel]").forEach(t=>t.addEventListener("click",()=>{const e=t.dataset.panel;yn.actual===e?yn.cerrar():yn.abrir(e)}));ze("#btn-globo").addEventListener("click",()=>Rt?.visible?Lh():it("Arrastra para girar el planeta. Pellizca o usa la rueda para acercarte."));const Ph=location.hash.includes("access_token");await yu(Je());Ph&&history.replaceState(null,"",location.pathname+location.search);const Hs=Tu();qt();Bh();{const t=document.querySelector("#portada-carga");t&&setTimeout(()=>{t.classList.add("fuera"),setTimeout(()=>t.remove(),700)},Math.max(0,1100-performance.now()))}new URLSearchParams(location.search).has("sastre")&&it("¡Como nuevo! El sastre ha hecho un buen trabajo.");Ph&&Bt()&&it(`¡Pacto firmado! Bienvenido a los mares.${Au()?" Tu cuenta tiene el rol de Creador.":""}`);Hs&&it(`Hemos subido a tu cuenta ${Hs} personaje${Hs>1?"s":""} que tenías en este navegador.`);const jr=new URLSearchParams(location.search);jr.has("pacto")&&xc();jr.has("perfil")&&za();jr.has("creado")&&it("¡Tu personaje ya navega por el mundo!");let wi=null,Rt=null,Vs=null;function ru(t){const e=jt(t);return e&&e.capitan!==t.id?{...t.navio,...Jl(e)}:t.navio}function Ur(){const t=Date.now(),e=_n(Je()).map(o=>({id:o.id,nombre:o.apodo?`${o.nombre} «${o.apodo}»`:o.nombre,bando:o.bando,aspecto:o.aspecto,posicion:ji(o,t),barco:o.barco,esMio:!1})),n=qe(),i=[...bn(),...Hn()];for(const[o,r]of Gs(Je(),t)){const s=sr(Je()).find(u=>u.id===o),l=s&&(ht?.id===s.capitan?ht:i.find(u=>u.id===s.capitan));if(!l)continue;const d=Aa(l,t),h=Jl(s);for(const u of r){const p=e.find(m=>m.id===u.id);p&&(p.posicion=d,p.navio={...p.navio,...h})}}for(const o of Hn()){const r=o.accion&&t<o.accion.hasta?o.accion.tipo:"pasear";e.push({id:`j-${o.id}`,nombre:o.apodo?`${o.nombre} «${o.apodo}»`:o.nombre,bando:o.bando,aspecto:o.aspecto,barco:o.barco??"barca",navio:ru(o),esMio:!1,posicion:Aa(o,t),quieto:r==="entrenar"||r==="descansar",actividad:bo[r]})}const a=ht&&Bt()&&n?.id===ht.id?ht:null;if(a){const o=a.accion?.tipo??"pasear";e.push({id:a.id,nombre:a.nombre,bando:a.bando,aspecto:a.aspecto,barco:a.barco??"barca",navio:ru(a),esMio:!0,posicion:Aa(a,t),quieto:o==="entrenar"||o==="descansar",actividad:bo[o]})}return e}function qr(t,e,n){if(!wi||!Rt)return;const i=t===void 0?wi.centroVista():{lat:t,lon:e};wi.pausar(),document.body.classList.add("en-mapa"),ze("#btn-globo").classList.remove("activo"),ze("#btn-mapa").classList.add("activo"),Rt.mostrar(i.lat,i.lon,n)}function Lh(t,e){!wi||!Rt||(Rt.ocultar(),co(),document.body.classList.remove("en-mapa"),ze("#btn-globo").classList.add("activo"),ze("#btn-mapa").classList.remove("activo"),wi.reanudar(),t!==void 0&&wi.irA(t,e,2.7))}function Ba(){const t=ht??qe();if(!t||!Bt()){it("Aún no tienes personaje. Firma el pacto y crea uno.");return}const e=Et(t);Rt?.seguir(t.id);const n=Ur().find(r=>r.esMio),i=Rt.posicionDe(n),a=Rt.zoomIsla(e);Rt?.visible?Rt.centrarEn(i.lat,i.lon,a):wi?.irA(e.lat,e.lon,2.3,()=>qr(i.lat,i.lon,a));const o=t.accion?.tipo==="viajar"&&Date.now()<t.accion.hasta;o||setTimeout(()=>Dx(t),2200),it(o?`${t.nombre} navega hacia ${Ut()[t.accion.destino].nombre}.`:`${t.nombre} está en ${e.nombre} (${si(e.zona)}).`)}const Ao=(t,e)=>t==="marine"!=(e==="marine");let qi=!1;function Dx(t){if(qi||Fn(t,"respeta-mar"))return;let e=0;try{e=Number(localStorage.getItem("ultimoEncuentro")??0)}catch{}if(Date.now()-e<10*6e4)return;const n=Et(t),i=_n(Je()).find(o=>{const r=ji(o);return!r.navegando&&r.islaId===n.id&&Ao(t.bando,o.bando)});if(!i)return;try{localStorage.setItem("ultimoEncuentro",String(Date.now()))}catch{}const a=i.bando==="marine"?"Un marine":i.bando==="pirata"?"Un pirata buscado":"Un revolucionario";Qi(i,`¡${a} te ha visto! ${i.nombre} te corta el paso.`)}async function Qi(t,e,n=!1,i=!1,a){const o=qe();if(!o||qi)return;qi=!0;let r=0;for(const b of t.id)r=r*31+b.charCodeAt(0)>>>0;const s=n?Ql(o.nivel):a?o.nivel+2:Math.max(1,o.nivel+r%3-1),l=Dr({nombre:o.nombre,bando:o.bando,aspecto:o.aspecto,nivel:o.nivel,rasgos:o.rasgos,arsenal:an(o),fruta:o.fruta,creador:o.creador,bolsa:Dn(o)});Gl(l,o);const d=[...js(Je(),[...bn(),...Hn()].filter(b=>b.mar===Je()&&b.fruta).map(b=>b.fruta)).entries()].find(([,b])=>b===t.id)?.[0],h=Dr({nombre:t.nombre,bando:t.bando,aspecto:t.aspecto,nivel:s,rasgos:t.rasgos,arsenal:Rf(s+(n?4:0),Un(r)),fruta:n?void 0:d});n&&(h.vidaMax=Math.round(h.vidaMax*1.6),h.vida=h.vidaMax),a&&(h.vidaMax=Math.round(h.vidaMax*1.8),h.vida=h.vidaMax),o.bando==="revolucionario"&&o.nivel>=Ch&&t.bando!=="revolucionario"&&(l.fuerza*=1+Ir,l.tecnica*=1+Ir,e+=" ¡Furia revolucionaria: +50% de daño!");let p=!1;const m=Et(o);await wh(l,h,{bioma:m.bioma,motivo:e,sinHuir:Fn(o,"nunca-huye"),fantasma:!!a,alTerminar:b=>{const x=qe(),g=[...x.registro??[]],f=[];let{nivel:L,doblones:R}=x,M=x.xp??0,F=x.capturas??{pirata:0,revolucionario:0},D=x.ganado,P={...x};if(b===0){const O=yh(P);P=O.p,P=Gi(P,"victorias"),t.bando==="marine"&&(P=Gi(P,"victoriasMarine"));const w=xa(P,O.premio?20+5*s:5);P=w.p;const S=Sh(P,O.premio?15+3*s:0);if(P=S.p,{nivel:L,xp:M,doblones:R}={nivel:P.nivel,xp:P.xp??0,doblones:P.doblones},D=P.ganado,f.push(`¡${x.nombre} gana el combate!`,S.oro||w.xp?`+${w.xp} de experiencia y +${S.oro} doblones.`:"Hoy ya no ganas más premios: vuelve mañana."),O.premio===!1&&(S.oro||w.xp)&&f.push("Has llegado al límite de victorias con premio por hoy."),w.subidas&&f.push(`¡${x.nombre} sube a nivel ${L}! Tienes ${3*w.subidas} puntos de mejora nuevos: úsalos en el Arsenal.`),a){const I=J_(x.nivel);P=vh(P,a);let Z=P.nivel,q=(P.xp??0)+I.xp;for(;q>=50*Z*Z&&Z<80;)q-=50*Z*Z,Z++;P={...P,nivel:Z,xp:q,doblones:P.creador?P.doblones:P.doblones+I.oro},{nivel:L,xp:M,doblones:R}={nivel:P.nivel,xp:P.xp??0,doblones:P.doblones},f.push(`👻 ¡El Capitán Fantasma se deshace en niebla! Botín: +${I.xp.toLocaleString("es-ES")} de experiencia y +${I.oro} doblones.`),g.push([Date.now(),`Venció al Capitán Fantasma junto a ${m.nombre}.`])}if(n){p=!0,P={...P,busqueda:P.busqueda?{...P.busqueda,vencido:!0}:void 0},f.push("¡El guardián cae derrotado! Detrás de él, en un cofre, brilla la fruta..."),g.push([Date.now(),`Venció al guardián de ${m.nombre} y encontró la ${Kl(P.busqueda?.fruta??"")}.`]);const I=yr(P,Er(s,!0)*2);P=I.p,I.sube&&f.push(`La noticia corre: tu recompensa sube ${rt(I.sube)}.`)}else if(O.premio&&x.bando!=="marine"){const I=yr(P,Math.round(Er(s,t.bando==="marine")*Nr(x,t.bando==="marine")));P=I.p,I.sube?f.push(`Tu recompensa sube ${rt(I.sube)}: ahora ${rt(P.recompensa??0)} doblones.`):f.push("Hoy la Marina ya no sube más tu recompensa.")}else if(O.premio&&x.bando==="marine"&&t.bando!=="marine"){const I=ec(P,Math.round(wu(s,t.bando==="revolucionario")*Nr(x)));P=I.p,I.sube&&f.push(`+${I.sube} méritos para la Marina (llevas ${P.meritos}).`)}n||(x.bando==="marine"&&t.bando!=="marine"?(F={...F,[t.bando]:F[t.bando]+1},f.push(`${t.nombre} queda capturado y bajo custodia de la Marina.`),g.push([Date.now(),`Capturó a ${t.nombre} (${t.bando==="pirata"?"pirata":"revolucionario"}) en ${m.nombre}.`])):g.push([Date.now(),`Venció a ${t.nombre} en ${m.nombre}.`]))}else if(b===1){const O=i?0:Math.min(2e3,Math.floor(R*.05));R-=O,M+=5,f.push(`${x.nombre} ha perdido...`,O?`Pierde ${O} doblones y vuelve a curarse.`:"Era solo un entrenamiento: se cura y aprende de sus errores."),g.push([Date.now(),`Perdió un combate contra ${t.nombre} en ${m.nombre}. Se curó las heridas y juró revancha.`])}else g.push([Date.now(),`Escapó por los pelos de ${t.nombre}.`]);return vt({...P,nivel:L,xp:M,doblones:R,ganado:D,registro:g.slice(-30),bolsa:x.creador?Dn(x):Dh(x,l),...x.bando==="marine"?{capturas:F}:{}}),f}}),qi=!1,qt(),p&&Wr()}function Ix(t){if(t.creador)return;const e=t.capturas??{pirata:0,revolucionario:0},n={bando:t.bando,nivel:t.nivel,recompensa:t.recompensa??0,capturas:e.pirata+e.revolucionario},i=new Set(t.prendasAvisadas??[]),a=Object.entries(du).filter(([s,l])=>(l.nivel||l.recompensa||l.capturas)&&!i.has(s)).filter(([s])=>{const[l,d]=s.split(":");return uu(l,d,n)==="libre"}).map(([s])=>s),o=Rx(t),r=[];if(o.length){t={...t,logros:[...t.logros??[],...o]};const s=o.map(l=>po.find(d=>d.id===l));r.push(s.length===1?`${s[0].icono} ¡Logro: ${s[0].nombre}!`:`🏆 ¡${s.length} logros: ${s.map(l=>l.nombre).join(", ")}!`)}if(a.length){const s=a.map(l=>{const[d,h]=l.split(":");return hu[d]?.[h]??h});t={...t,prendasAvisadas:[...i,...a]},r.push(`🔓 Desbloqueado: ${s.join(", ")} (pásate por el sastre).`)}r.length&&(vt(t),it(r.join(" ")))}const Nr=(t,e=t.bando==="marine")=>(Fn(t,"no-debiles")?1.1:1)*(e&&zl(t,"flota")?1.5:1);function Gl(t,e){const n=xu(e);t.estiloId=e.estilo,t.arbol=e.arbol;const i=_u(e);t.fuerza*=(1+n)*(i==="segundo"?1.05:1),t.resistencia*=(1+n)*(i==="contramaestre"?1.05:1);const a=zt(t.arma).tipo;(e.estilo==="espada"&&a==="espada"||e.estilo==="punos"&&a==="punos")&&(t.fuerza*=1.08),(e.estilo==="tirador"&&a==="pistola"||e.estilo==="cientifico")&&(t.tecnica*=1.1),Fn(e,"nunca-huye")&&(t.fuerza*=1.05),Fn(e,"protege-amigos")&&jt(e)&&(t.resistencia*=1.05);const o={grog:(i==="cocinero"?1:0)+(e.estilo==="cocinero"?1:0),botiquin:(i==="medico"?1:0)+(e.estilo==="medico"?1:0)};return t.pociones+=o.grog,t.botiquines+=o.botiquin,o}function Dh(t,e,n){const i=Dn(t);return{grog:Math.min(i.grog,e.pociones),botiquin:Math.min(i.botiquin,e.botiquines)}}const su=5,Ux=10;function Nx(t,e){return t.bando==="marine"!=(e.bando==="marine")?!0:t.bando==="pirata"&&e.bando==="pirata"?!t.tripulacion||t.tripulacion!==e.tripulacion:t.bando==="revolucionario"&&e.bando==="pirata"||t.bando==="pirata"&&e.bando==="revolucionario"}function Ih(t,e){return Nx(t,e)?e.nivel<t.nivel-Ux&&!t.creador?"Es de nivel muy bajo":Fn(t,"no-debiles")&&e.nivel<=t.nivel-5?"Tu código: no ataca a los débiles":ht&&Yr(ht)?"Estás navegando":null:t.bando===e.bando&&t.bando==="pirata"?"Misma tripulación":"Sois aliados"}async function Uh(t){const e=qe();if(!e||qi)return;const n=Ih(e,t);if(n){it(n);return}const i=await Ff();if(i.length>=su&&!e.creador){it(`Como mucho ${su} duelos al día. Vuelve mañana.`);return}if(i.some(h=>h.defensor===t.id)){it(`Ya te enfrentaste a ${t.nombre} hoy.`);return}qi=!0;const a=Dr({nombre:e.nombre,bando:e.bando,aspecto:e.aspecto,nivel:e.nivel,rasgos:e.rasgos,arsenal:an(e),fruta:e.fruta,creador:e.creador,bolsa:Dn(e)});Gl(a,e);const o=Dr({nombre:t.nombre,bando:t.bando,aspecto:t.aspecto,nivel:t.nivel,rasgos:t.rasgos,arsenal:an(t),fruta:t.fruta,creador:t.creador,bolsa:Dn(t)});Gl(o,t),e.bando==="revolucionario"&&e.nivel>=Ch&&t.bando!=="revolucionario"&&(a.fuerza*=1+Ir,a.tecnica*=1+Ir);const r=Et(e);let s="huida",l=0;await wh(a,o,{bioma:r.bioma,motivo:`¡Duelo! ${e.nombre} desafía a ${t.nombre}${t.creador?", el Creador":""}.`,sinHuir:Fn(e,"nunca-huye"),alTerminar:h=>{const u=qe();let p={...u};const m=[],b=x=>{p={...p,registro:[...p.registro??[],[Date.now(),x]].slice(-30)}};if(h===0){s="atacante",p=yh(p).p,p=Gi(p,"victorias"),t.bando==="marine"&&(p=Gi(p,"victoriasMarine"));const g=xa(p,30+6*t.nivel);if(p=g.p,m.push(`¡${u.nombre} gana el duelo contra ${t.nombre}!`,`+${g.xp} de experiencia.`),g.subidas&&m.push(`¡${u.nombre} sube a nivel ${p.nivel}!`),u.bando!=="marine"){const f=yr(p,Math.round(Math.max(Er(t.nivel,t.bando==="marine")*2,Math.floor((t.recompensa??0)*.1))*Nr(u)));p=f.p,l=f.sube,m.push(f.sube?`Tu recompensa sube ${rt(f.sube)}: ahora ${rt(p.recompensa??0)}.`:"Hoy tu recompensa ya no sube más.")}else{const f=ec(p,Math.round((wu(t.nivel,t.bando==="revolucionario")*3+Math.floor((t.recompensa??0)/1e6))*Nr(u)));p=f.p,l=f.sube;const L=p.capturas??{pirata:0,revolucionario:0};t.bando!=="marine"&&(p={...p,capturas:{...L,[t.bando]:L[t.bando]+1}}),m.push(`${t.nombre} queda capturado.`,f.sube?`+${f.sube} méritos (llevas ${p.meritos}).`:"Hoy ya no ganas más méritos.")}b(`Ganó un duelo contra ${t.nombre} en ${r.nombre}.`)}else if(h===1){s="defensor";const x=Math.min(2e3,Math.floor(p.doblones*.05));p={...p,doblones:p.doblones-x},m.push(`${t.nombre} gana el duelo...`,`${u.nombre} pierde ${x} doblones.`),b(`Perdió un duelo contra ${t.nombre}. Juró revancha.`)}else b(`Huyó de un duelo contra ${t.nombre}.`);return vt({...p,bolsa:u.creador?Dn(u):Dh(u,a)}),m}}),qi=!1;const d=await Of({mar:Je(),atacante:e.id,atacante_nombre:e.nombre,defensor:t.id,defensor_dueno:t.dueno??"",defensor_nombre:t.nombre,ganador:s,premio:l});d&&console.warn("No se pudo registrar el duelo",d),qt()}async function Fx(){const t=await Df(),e=[];for(const n of t){const i=bn().find(o=>o.id===n.defensor);if(!i)continue;let a={...i};if(n.ganador==="atacante"){const o=Math.min(2e3,Math.floor(a.doblones*.05));a={...a,doblones:a.doblones-o},e.push(`${n.atacante_nombre} desafió a ${i.nombre} y ganó: perdiste ${o} doblones.`)}else if(n.ganador==="defensor"){const o=i.bando==="marine"?ec(a,5+i.nivel):yr(a,Er(i.nivel,!1));a=o.p,e.push(`${n.atacante_nombre} desafió a ${i.nombre} y perdió.${o.sube?i.bando==="marine"?` +${o.sube} méritos.`:` Tu recompensa sube ${rt(o.sube)}.`:""}`)}else e.push(`${n.atacante_nombre} desafió a ${i.nombre}, pero salió huyendo.`);a={...a,registro:[...a.registro??[],[Date.parse(n.creado),`Duelo contra ${n.atacante_nombre}: ${n.ganador==="defensor"?"ganó":n.ganador==="atacante"?"perdió":"el rival huyó"}.`]].slice(-30)},vt(a)}return await If(t.map(n=>n.id)),e}const lu=new Set;function Ox(t){const e=Fr(t);!e?.completo||lu.has(t.id+e.o.id)||(lu.add(t.id+e.o.id),it(`✦ ¡Objetivo cumplido: ${e.o.texto}! Toca el ✦ de tu ficha para cobrar la recompensa.`),qt())}function zx(){const t=qe(),e=t?.momento&&_h(t.momento.id);if(!t||!e)return;const n=Math.max(0,Math.ceil((t.momento.caduca-Date.now())/36e5));document.querySelector("#dlg-momento")?.remove();const i=document.createElement("dialog");i.id="dlg-momento",i.className="dialogo dlg-fruta",i.innerHTML=`<div><span class="momento-chip">✦ Momento clave</span><h2>${Qe(e.titulo)}</h2><p>${Qe(e.texto)}</p>
    <div class="opciones-momento">${e.opciones.map(a=>`<button class="boton-grande" data-opcion="${a.id}">${Qe(a.texto)}</button>`).join("")}</div>
    <p class="nota-prueba">Si no decides en ${n} hora${n===1?"":"s"}, ${Qe(t.nombre)} decidirá solo según su carácter.</p>
    <button class="boton-grande" data-luego>Decidir más tarde</button></div>`,document.body.append(i),i.querySelector("[data-luego]").addEventListener("click",()=>{i.close(),i.remove()}),i.querySelectorAll("[data-opcion]").forEach(a=>a.addEventListener("click",()=>{const o=qe(),r=o&&xh(o,a.dataset.opcion,Date.now());i.close(),i.remove(),r&&(ht=r.p,vt(r.p),it(r.texto),qt())})),i.showModal()}function Nh(){const t=qe(),e=t?Fr(t):null;if(!t||!e?.completo)return;const n=Nf(t);document.querySelector("#dlg-objetivo")?.remove();const i=document.createElement("dialog");i.id="dlg-objetivo",i.className="dialogo dlg-fruta",i.innerHTML=`<div><span class="momento-chip">✦ Momento clave</span><h2>¡Objetivo cumplido!</h2><p><b>${Qe(e.o.texto)}</b></p>
    <ul class="pasos-hechos">${e.o.pasos.map(a=>`<li>✓ ${Qe(a.texto)}</li>`).join("")}</ul>
    <p>Recompensa: <b>+${n.xp.toLocaleString("es-ES")} de experiencia</b> y <b>+${n.oro.toLocaleString("es-ES")} doblones</b>.</p>
    <button class="boton-grande oro" data-cobrar>¡Cobrar y elegir el siguiente!</button></div>`,document.body.append(i),i.querySelector("[data-cobrar]").addEventListener("click",()=>{const a=qe();let o=a.nivel,r=(a.xp??0)+n.xp,s=0;for(;r>=50*o*o&&o<80&&s<2;)r-=50*o*o,o++,s++;vt({...a,nivel:o,xp:r,doblones:a.creador?a.doblones:a.doblones+n.oro,objetivo:void 0,objetivoBase:void 0,objetivosHechos:[...a.objetivosHechos??[],e.o.id],registro:[...a.registro??[],[Date.now(),`Cumplió su objetivo: ${e.o.texto.toLowerCase()}.`]].slice(-30)}),i.close(),i.remove(),it(s?`¡Recompensa cobrada! ${a.nombre} sube a nivel ${o}.`:"¡Recompensa cobrada! Elige un nuevo objetivo."),qt(),yn.abrir("mi-pirata")}),i.showModal()}function Fh(){const t=qe();if(!t?.busqueda)return;if(!Uf(t)){vt({...t,busqueda:void 0,registro:[...t.registro??[],[Date.now(),`Llegó tarde: alguien se comió la ${Kl(t.busqueda.fruta)} antes que él.`]].slice(-30)}),it("Llegas tarde: otro ya se comió esa fruta. El rumor se apaga..."),qt();return}if(t.busqueda.vencido){Wr();return}const e=Un(t.busqueda.empezada%1e5),n={...pu(e,"hombre"),complexion:"fuerte",sombrero:"ninguno",accesorios:["parche"]},i={id:`guardian-${t.busqueda.fruta}`,nombre:"El Guardián",bando:t.bando==="marine"?"pirata":"marine",aspecto:n,rasgos:["valiente","rudo","orgulloso"],nivel:Ql(t.nivel)};Qi(i,`En ${Et(t).nombre}, una sombra enorme se interpone: «Nadie toca la fruta mientras yo respire».`,!0)}function Wr(){const t=qe(),e=t?.busqueda;if(!t||!e?.vencido)return;const n=Xt.find(o=>o.id===e.fruta);document.querySelector("#dlg-fruta")?.remove();const i=document.createElement("dialog");i.id="dlg-fruta",i.className="dialogo dlg-fruta",i.innerHTML=`<div><span class="momento-chip">✦ Momento clave</span><h2>${Qe(n.nombre)}</h2><div class="fruta-grande"></div>
    <p><b>${Qe(n.poder)}</b></p><p>Técnicas: ${Qe(n.tecnicas.join(", "))}.</p><p>Debilidad: ${Qe(n.debilidad)}</p>
    <p class="nota-fruta">Si te la comes, será tuya para siempre y no podrás comer otra. Si otro jugador se la come antes, la perderás.</p>
    <div class="fila-botones"><button class="boton-grande oro" data-comer>Comérmela</button><button class="boton-grande" data-cerrar>Ahora no</button></div></div>`;const a=Cr(n.id);i.querySelector(".fruta-grande").append(To(a,6)),document.body.append(i),i.querySelector("[data-cerrar]").addEventListener("click",()=>{i.close(),i.remove()}),i.querySelector("[data-comer]").addEventListener("click",async o=>{const r=o.currentTarget;r.disabled=!0,r.textContent="Mordiendo…";const s=qe(),l=[Date.now(),`Se comió la ${n.nombre}. Sabía horrible... pero algo cambió dentro de él para siempre.`];vt({...s,fruta:n.id,busqueda:void 0,registro:[...s.registro??[],l].slice(-30)});const d=await qs();if(i.close(),i.remove(),d&&/fruta_unica|duplicate/i.test(d)){const h=qe();vt({...h,fruta:void 0,busqueda:void 0,registro:[...h.registro??[],[Date.now(),`Llegó tarde: otro se comió la ${n.nombre} un instante antes.`]].slice(-30)}),await qs(),it("¡Demasiado tarde! Otro jugador se la comió un instante antes.")}else it(d?`No se pudo guardar: ${d}. Inténtalo otra vez.`:`¡Te has comido la ${n.nombre}! Mira sus técnicas en el Arsenal.`);qt()}),i.showModal()}function co(){ze("#tarjeta").hidden=!0}function Bx(t,e){const n=ze("#tarjeta");if(!t&&!e){n.hidden=!0;return}if(n.innerHTML="",t){const a=_n(Je()).find(h=>h.id===t.id),o=t.id.startsWith("j-")?Hn().find(h=>`j-${h.id}`===t.id):null,r=t.esMio?qe():o??null,s=(a?.rasgos??r?.rasgos??[]).map(h=>Xl.find(u=>u.id===h)?.nombre).filter(Boolean).join(", "),l=t.posicion.navegando?"Navegando":`En ${Ut()[t.posicion.islaId].nombre}`;n.append(To(Gn(t.aspecto),2)),n.insertAdjacentHTML("beforeend",`<div>
      <b>${Qe(t.nombre)}${t.esMio?" <em>(tú)</em>":""}</b>
      <span class="${"bando-"+t.bando}">${o?'<b class="jugador-tag">Jugador</b> · ':""}${r?.creador?'<b class="creador">Creador</b> · ':""}${vn[t.bando].nombre} · Nv. ${a?.nivel??r?.nivel??1}</span>
      <small>${Qe(l)}${s?` · ${Qe(s)}`:""}</small>
      ${r?.sueno?`<small class="sueno-txt">Sueño: ${Qe(r.sueno)}</small>`:""}
    </div>`);const d=Bt()?qe():null;if(a&&d&&!t.posicion.navegando){const h=document.createElement("button");h.className="boton-oro boton-pelear",h.textContent=Ao(d.bando,a.bando)?"¡Pelear!":"Retar",h.addEventListener("click",()=>{co(),Qi(a,`¡${d.nombre} se planta delante de ${a.nombre}!`)}),n.append(h)}if(o&&d){const h=Ih(d,o),u=document.createElement("button");u.className="boton-oro boton-pelear",u.textContent="⚔ Desafiar",h&&(u.disabled=!0,u.title=h,u.textContent=`⚔ ${h}`),u.addEventListener("click",()=>{co(),Uh(o)}),n.append(u)}}else if(e){const a={tropical:"Tropical",nevada:"Nevada",volcanica:"Volcánica",desierto:"Desierto",flotante:"Flotante",ciudad:"Ciudad",ruinas:"Ruinas"},o={base:"Hay una base de la marina.",taberna:"Tiene taberna.",maestro:`Aquí vive ${Pr(e)} 🥋: entrenar aquí da el doble de experiencia${ht&&!(ht.maestros??[]).includes(e.id)?" y la primera vez te enseña una habilidad":""}.`,tesoro:"Se habla de un tesoro escondido."},r=Ur().filter(l=>!l.posicion.navegando&&l.posicion.islaId===e.id).length;n.insertAdjacentHTML("beforeend",`<div>
      <b>${Qe(e.nombre)}</b>
      <span>${a[e.bioma]} · ${Qe(si(e.zona))}</span>
      ${(()=>{const l=Eo(Je());return l?.isla?.id===e.id?`<small class="evento-isla">${Ai[l.tipo].icono} ¡${Ai[l.tipo].nombre} aquí ahora!</small>`:""})()}
      <small>${e.especial?o[e.especial]+" ":""}${r?`${r} personaje${r>1?"s":""} aquí ahora.`:"Nadie a la vista."}</small>
    </div>`);const s=ht;if(s&&Bt()&&!Yr(s)&&Et(s).id!==e.id){const l=document.createElement("button");l.className="boton-oro boton-pelear",l.textContent=`⛵ Navegar aquí (${ki(Ta(Et(s),e)*1e3)})`,l.addEventListener("click",()=>{co(),Ua(e)}),n.append(l)}}const i=document.createElement("button");i.className="tarjeta-cerrar",i.textContent="✕",i.setAttribute("aria-label","Cerrar"),i.addEventListener("click",co),n.append(i),n.hidden=!1}const ki=t=>{const e=Math.max(0,Math.round(t/1e3));return`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`};function Xr(t=!1){const e=Bt()?qe():null;if(!e){ht=null;return}const n=ht?.nivel,i=Mh(e,t);i.p!==e&&vt(i.p),i.volvio&&it(`${e.nombre} ha vuelto al barco de su tripulación.`);const{p:a,resumen:o}=cx(i.p);let r=a;const s=t?(r.mientras??[]).map(([,u])=>u):[];t&&r.mientras?.length&&(r={...r,mientras:void 0},vt(r)),ht=r;const l=[...s,...o.map(u=>`${r.nombre} ${u}`)];t&&l.length?(ze("#resumen-lista").innerHTML=l.slice(-12).map(u=>`<li>${Qe(u)}.</li>`).join("")+(l.length>12?`<li>…y ${l.length-12} cosas más (míralo en su diario).</li>`:""),Ki("#dlg-resumen")):o.length&&it(`${r.nombre} ${o[o.length-1]}.`),n!==void 0&&n!==r.nivel&&(qt(),r.nivel>n&&yt.nivel()),Ix(r),Ox(r);const d=document.querySelector("#btn-puntos"),h=r.creador?0:go(r.nivel,an(r));d&&!h?d.remove():d?d.textContent=`💪 ${h} puntos`:h&&qt(),$a()}function $a(){const t=document.querySelector("#ficha-accion"),e=ht;if(!t||!e?.accion)return;const n=e.accion,i=ki(n.hasta-Date.now()),a=n.tipo==="viajar"?`hacia ${Ut()[n.destino].nombre}`:`en ${Et(e).nombre}`;t.innerHTML=`<span>${bo[n.tipo]} ${Qe(a)} <small>(${i})${n.mandada?"":" · decide solo"}</small></span><b>¿Qué hace? ›</b>`;const o=document.querySelector("#ficha-lugar-texto"),r=Et(e);o&&(o.textContent=n.tipo==="viajar"?`Navegando hacia ${Ut()[n.destino].nombre}`:`En ${r.nombre} · ${si(r.zona)}`)}const Yr=t=>t.accion?.tipo==="viajar"&&Date.now()<t.accion.hasta;let _o=!1;function Ua(t){const e=ht;if(!e)return;if(Yr(e)){it(`${e.nombre} ya está navegando. Espera a que llegue.`);return}if(t.id===Et(e).id){it(`${e.nombre} ya está en ${t.nombre}. Toca otra isla.`);return}ht=bc(e,"viajar",t),_o=!1,document.body.classList.remove("eligiendo-destino"),$a();const n=It[t.zona].nivelMinimo>e.nivel;it(`${e.nombre} zarpa hacia ${t.nombre}.${n?" ¡Cuidado, es una zona de nivel alto!":""}`),Rt?.visible?Rt.seguir(e.id):Ba()}function Oh(){try{return localStorage.getItem("opw.teleMapa")!=="0"}catch{return!0}}async function Mc(t,e=Je(),n){const i=ht??qe();if(!i?.creador||!t)return;const a=Date.now(),o={...i,islaId:t.id,mar:e,...i.tripulacion?{separado:!0}:{},accion:{tipo:"descansar",desde:a,hasta:a+6e4,mandada:!0}};if(ht=o,vt(o),e!==Je()){it(`🌀 Viajando al Mar ${e}…`),await qs(),location.href=fu(`?mar=${e}`);return}_o=!1,document.body.classList.remove("eligiendo-destino"),$a(),qt(),it(`🌀 ¡${i.nombre} aparece en ${t.nombre}${n?` junto a ${n}`:""}!`),Rt?.visible?Rt.seguir(i.id):Ba()}function zh(t){const e=kr(t);return e?.tipo==="fantasma"&&e.isla?.id===Et(t).id&&!mc(t,e)?e:null}function $x(){const t=qe(),e=t&&zh(t);if(!t||!e)return;const n=Un(e.desde%1e5),i={...pu(n,"hombre"),complexion:"fuerte",piel:"muyClara",ropa:"abrigo",colorRopa:c.niebla,sombrero:"tricornio",colorSombrero:c.piedra,accesorios:["parche"]},a={id:`fantasma-${e.id}`,nombre:"Capitán Fantasma",bando:t.bando==="marine"?"pirata":"marine",aspecto:i,rasgos:["valiente","orgulloso"],nivel:t.nivel+2};Qi(a,"La niebla se abre y aparece el Capitán Fantasma: «Cien años esperando a alguien digno...»",!1,!1,e)}function jl(t){const e=Math.max(0,Math.round(t/6e4));return e>=60?`${Math.floor(e/60)} h ${e%60} min`:`${e} min`}var ks;function Bh(){const t=ze("#chip-evento"),e=Eo(Je());if(t.hidden=!e||!!document.querySelector(".combate:not([hidden])"),e&&e.id!==ks&&(ks&&yt.evento(),ks=e.id),document.body.classList.toggle("con-evento",!t.hidden),!e)return;const n=Ai[e.tipo];t.innerHTML=`<span>${n.icono}</span><b>${n.nombre}</b><small>${jl(e.hasta-Date.now())}</small>`}function Hx(){const t=qe(),e=Eo(Je()),n=Y_(Je());document.querySelector("#dlg-evento")?.remove();const i=document.createElement("dialog");i.id="dlg-evento",i.className="dialogo dlg-fruta";const a=e?Ai[e.tipo]:null,o=!!(e&&t&&mc(t,e)),r=!!(e?.isla&&t&&Et(t).id===e.isla.id);i.innerHTML=`<div><span class="momento-chip">🌍 Evento del mundo</span>
    ${e&&a?`<h2>${a.icono} ${a.nombre}</h2><p>${Qe(a.texto)}</p><p><b>${Qe(a.efecto)}</b></p>
      ${e.isla?`<p>📍 Isla: <b>${Qe(e.isla.nombre)}</b> (${Qe(si(e.isla.zona))})${o?" · <b>✓ Ya te llevaste tu parte</b>":""}</p>`:""}
      <p class="nota-prueba">Termina en ${jl(e.hasta-Date.now())}.</p>
      ${e.isla&&t&&!o?r?`<button class="boton-grande oro" data-ev="${e.tipo==="fantasma"?"pelear":"explorar"}">${e.tipo==="fantasma"?"⚔ Desafiar al Capitán Fantasma":"🔍 Explorar y buscar el tesoro"}</button>`:`<button class="boton-grande oro" data-ev="ir">${t.creador?"🌀 Ir ya":`⛵ Navegar a ${Qe(e.isla.nombre)} (${ki(Ta(Et(t),e.isla)*1e3)})`}</button>`:""}`:"<h2>🌊 Mar en calma</h2><p>Ahora mismo no pasa nada especial en este mar.</p>"}
    ${n?`<p class="nota-prueba">Próximo evento: ${Ai[n.tipo].icono} ${Ai[n.tipo].nombre}, dentro de ${jl(n.desde-Date.now())}.</p>`:""}
    <button class="boton-grande" data-cerrar-ev>Cerrar</button></div>`,document.body.append(i),i.querySelector("[data-cerrar-ev]").addEventListener("click",()=>{i.close(),i.remove()}),i.querySelector("[data-ev]")?.addEventListener("click",s=>{const l=s.currentTarget.dataset.ev;i.close(),i.remove(),e?.isla&&(l==="ir"?qe()?.creador?Mc(e.isla):Ua(e.isla):$h(l))}),i.showModal()}ze("#chip-evento").addEventListener("click",Hx);window.addEventListener("opw-fallo",t=>{const e=t.detail;if(ho.perfil?.rol!=="creador")return;const n=e.pila.split(`
`).find(i=>i.includes(".js"))??"";it(`⚠ Fallo en el mapa (${e.donde}): ${e.mensaje} ${n.trim().slice(-80)} — mándale una captura a Claude.`)});setInterval(Bh,15e3);function $h(t){const e=ht;if(!e)return;if(Yr(e)){it(`${e.nombre} está navegando: no puede hacer otra cosa hasta llegar.`);return}const n=Et(e);if(t==="navegar"){Hh("navegar");return}if((t==="pelear"||t==="explorar")&&Mu(e)){Fh();return}if(t==="pelear"&&zh(e)){$x();return}if(t==="pelear"){const i=_n(Je()).find(a=>{const o=ji(a);return!o.navegando&&o.islaId===n.id&&Ao(e.bando,a.bando)&&!(Fn(e,"no-debiles")&&a.nivel<=e.nivel-5)});if(!i){it(`No hay rivales${Fn(e,"no-debiles")?" dignos":""} en ${n.nombre}. Prueba a navegar a otra isla.`);return}Qi(i,`${e.nombre} busca pelea y encuentra a ${i.nombre}.`);return}ht=bc(e,t),$a(),it(`${e.nombre}: ¡a ${t==="entrenar"?"entrenar":t==="explorar"?"explorar":"descansar"}!`)}document.addEventListener("click",t=>{const e=t.target.closest("[data-orden]");e&&$h(e.dataset.orden)});function Hh(t="todo"){const e=ht;if(!e)return;const n=Et(e),i=e.accion,a=i.tipo==="viajar"&&Date.now()<i.hasta,o=_n(Je()).filter(s=>{const l=ji(s);return!l.navegando&&l.islaId===n.id&&Ao(e.bando,s.bando)}),r=ze("#decidir-cuerpo");if(t==="navegar"){ze("#dlg-decidir h2").textContent="¿A dónde navega?";const s=gr(n,400).find(l=>so(l)&&It[l.zona].nivelMinimo<=e.nivel);r.innerHTML=`<p>Elige una isla cercana o <b>toca cualquier isla del mapa</b>.</p>
      ${s&&!so(n)?`<button class="boton-grande oro" data-zarpar="${s.id}" style="margin-bottom:10px">🥋 Ir al maestro más cercano: ${Qe(Pr(s))} en ${Qe(s.nombre)} (${ki(Ta(n,s)*1e3)})</button>`:""}
      ${so(n)?`<p class="nota-prueba">🥋 Estás en la isla de ${Qe(Pr(n))}: entrena aquí para ganar el doble.</p>`:""}
      <div class="destinos">${gr(n,8).map(l=>{const d=It[l.zona].nivelMinimo>e.nivel;return`<button data-zarpar="${l.id}"><b>${so(l)?"🥋 ":""}${Qe(l.nombre)}</b><small>${Qe(si(l.zona))} · ${ki(Ta(n,l)*1e3)} de viaje${d?` · <span class="peligro">⚠ nivel ${It[l.zona].nivelMinimo}</span>`:""}</small></button>`}).join("")}</div>
      <button class="boton-grande" id="elegir-en-mapa" style="margin-top:10px">🗺 Elegir en el mapa</button>`,r.querySelector("#elegir-en-mapa").addEventListener("click",()=>{ze("#dlg-decidir").close(),_o=!0,document.body.classList.add("eligiendo-destino");const l=(Rt?.zoomIsla(n)??200)/16;Rt?.seguir(null),Rt?.visible?Rt.centrarEn(n.lat,n.lon,l):qr(n.lat,n.lon,l),it(e.creador&&Oh()?"🌀 Toca una isla y aparecerás allí al instante.":"Toca la isla a la que quieres navegar.")}),r.querySelectorAll("[data-zarpar]").forEach(l=>l.addEventListener("click",()=>{ze("#dlg-decidir").close(),Ua(Ut()[Number(l.dataset.zarpar)])})),Ki("#dlg-decidir");return}ze("#dlg-decidir h2").textContent="¿Qué hace?",r.innerHTML=`
    <p>Ahora: <b>${bo[i.tipo]}</b> ${i.tipo==="viajar"?`hacia ${Qe(Ut()[i.destino].nombre)}`:`en ${Qe(n.nombre)}`} (${ki(i.hasta-Date.now())}).
      ${i.mandada?"Se lo has mandado tú.":"Lo ha decidido él solo."}</p>
    ${a?'<p class="nota-prueba">Está navegando: no puede hacer otra cosa hasta llegar.</p>':`
    <div class="opciones-decidir">
      <button data-hacer="entrenar"><b>Entrenar</b><small>Gana experiencia</small></button>
      <button data-hacer="explorar"><b>Explorar</b><small>Puede encontrar doblones o rumores</small></button>
      <button data-hacer="descansar"><b>Descansar</b><small>Recupera fuerzas</small></button>
      <button data-hacer="pelear" ${o.length?"":"disabled"}><b>Buscar pelea</b><small>${o.length?`${o.length} rival${o.length>1?"es":""} en la isla`:"No hay rivales aquí"}</small></button>
      <button data-hacer="solo"><b>Que decida solo</b><small>Según su carácter</small></button>
    </div>
    <h3>Zarpar hacia...</h3>
    <div class="destinos">${gr(n).map(s=>{const l=It[s.zona].nivelMinimo>e.nivel;return`<button data-zarpar="${s.id}"><b>${Qe(s.nombre)}</b><small>${Qe(si(s.zona))} · ${ki(Ta(n,s)*1e3)} de viaje${l?` · <span class="peligro">⚠ nivel ${It[s.zona].nivelMinimo}</span>`:""}</small></button>`}).join("")}</div>`}`,r.querySelectorAll("[data-hacer]").forEach(s=>s.addEventListener("click",()=>{const l=s.dataset.hacer;if(ze("#dlg-decidir").close(),l==="pelear"){Qi(o[0],`${e.nombre} busca pelea y encuentra a ${o[0].nombre}.`);return}if(l==="solo"){ht={...e,accion:{...i,hasta:Date.now(),mandada:!1}},vt(ht),Xr(),it(`${e.nombre} decidirá por su cuenta.`);return}ht=bc(e,l),$a(),it(`${e.nombre}: ${bo[l].toLowerCase()}.`)})),r.querySelectorAll("[data-zarpar]").forEach(s=>s.addEventListener("click",()=>{ze("#dlg-decidir").close(),Ua(Ut()[Number(s.dataset.zarpar)])})),Ki("#dlg-decidir")}document.addEventListener("click",t=>{t.target.closest("#ficha-accion")&&Hh()});Xr(!0);Eu();setInterval(()=>{document.visibilityState==="visible"&&Eu()},4*6e4);Fx().then(t=>{if(!t.length)return;const e=ze("#dlg-resumen"),n=ze("#resumen-lista");e.open||(n.innerHTML=""),n.insertAdjacentHTML("beforeend",t.map(i=>`<li>⚔ ${Qe(i)}</li>`).join("")),e.open||Ki("#dlg-resumen"),qt()});setInterval(()=>Xr(),2e3);requestAnimationFrame(()=>{wi=I_(ze("#mundo"),ze("#etiquetas"),{alAcercar:t=>{t&&!Rt?.visible&&qr()},marcadores:()=>Ur().map(t=>(t.esMio&&Vs?.id!==t.id&&(Vs={id:t.id,cv:_c(t.aspecto,1.4)}),{id:t.id,lat:t.posicion.lat,lon:t.posicion.lon,esMio:t.esMio,color:t.bando==="pirata"?"#e88ba0":t.bando==="marine"?"#5cc3d8":"#8cc85a",cabeza:t.esMio?Vs.cv:void 0}))}),Rt=$_(ze("#mapa"),Ut(),{marcadores:Ur,alAlejar:(t,e)=>Lh(t,e),barcoFantasma:()=>{const t=Eo(Je());return t?.tipo==="fantasma"&&t.isla?{lat:t.isla.lat-t.isla.radio*1.25,lon:t.isla.lon+t.isla.radio*.9}:null},alTocar:(t,e)=>{if(e&&!t&&ht?.creador&&Oh()){if(Mc(e),_o)return}else if(_o&&e){Ua(e);return}Bx(t,e)}}),jr.has("creado")&&setTimeout(Ba,1200)});
