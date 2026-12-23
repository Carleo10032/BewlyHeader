/*! Generated from src/. Vue license:
The MIT License (MIT)

Copyright (c) 2018-present, Yuxi (Evan) You

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/
(()=>{/**
* @vue/shared v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function Gt(e){let t=Object.create(null);for(let n of e.split(","))t[n]=1;return n=>n in t}var X={},Ft=[],We=()=>{},Ii=()=>!1,Zt=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&(e.charCodeAt(2)>122||e.charCodeAt(2)<97),hn=e=>e.startsWith("onUpdate:"),xe=Object.assign,Jn=(e,t)=>{let n=e.indexOf(t);n>-1&&e.splice(n,1)},ua=Object.prototype.hasOwnProperty,Z=(e,t)=>ua.call(e,t),U=Array.isArray,Ht=e=>Qn(e)==="[object Map]",Xn=e=>Qn(e)==="[object Set]";var J=e=>typeof e=="function",ue=e=>typeof e=="string",Ye=e=>typeof e=="symbol",se=e=>e!==null&&typeof e=="object",Fi=e=>(se(e)||J(e))&&J(e.then)&&J(e.catch),zr=Object.prototype.toString,Qn=e=>zr.call(e),Hi=e=>Qn(e).slice(8,-1),ei=e=>Qn(e)==="[object Object]",ti=e=>ue(e)&&e!=="NaN"&&e[0]!=="-"&&""+parseInt(e,10)===e,Jt=Gt(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted");var ni=e=>{let t=Object.create(null);return(n=>t[n]||(t[n]=e(n)))},da=/-\w/g,Fe=ni(e=>e.replace(da,t=>t.slice(1).toUpperCase())),fa=/\B([A-Z])/g,bt=ni(e=>e.replace(fa,"-$1").toLowerCase()),pn=ni(e=>e.charAt(0).toUpperCase()+e.slice(1)),mn=ni(e=>e?`on${pn(e)}`:""),it=(e,t)=>!Object.is(e,t),Xt=(e,...t)=>{for(let n=0;n<e.length;n++)e[n](...t)},ii=(e,t,n,i=!1)=>{Object.defineProperty(e,t,{configurable:!0,enumerable:!1,writable:i,value:n})},bn=e=>{let t=parseFloat(e);return isNaN(t)?e:t},$i=e=>{let t=ue(e)?Number(e):NaN;return isNaN(t)?e:t},Br,gn=()=>Br||(Br=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function He(e){if(U(e)){let t={};for(let n=0;n<e.length;n++){let i=e[n],r=ue(i)?ba(i):He(i);if(r)for(let o in r)t[o]=r[o]}return t}else if(ue(e)||se(e))return e}var ha=/;(?![^(]*\))/g,pa=/:([^]+)/,ma=/\/\*[^]*?\*\//g;function ba(e){let t={};return e.replace(ma,"").split(ha).forEach(n=>{if(n){let i=n.split(pa);i.length>1&&(t[i[0].trim()]=i[1].trim())}}),t}function ce(e){let t="";if(ue(e))t=e;else if(U(e))for(let n=0;n<e.length;n++){let i=ce(e[n]);i&&(t+=i+" ")}else if(se(e))for(let n in e)e[n]&&(t+=n+" ");return t.trim()}var Ur="itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly",jr=Gt(Ur),ga=Gt(Ur+",async,autofocus,autoplay,controls,default,defer,disabled,hidden,inert,loop,open,required,reversed,scoped,seamless,checked,muted,multiple,selected");function ri(e){return!!e||e===""}var qr=e=>!!(e&&e.__v_isRef===!0),I=e=>ue(e)?e:e==null?"":U(e)||se(e)&&(e.toString===zr||!J(e.toString))?qr(e)?I(e.value):JSON.stringify(e,Kr,2):String(e),Kr=(e,t)=>qr(t)?Kr(e,t.value):Ht(t)?{[`Map(${t.size})`]:[...t.entries()].reduce((n,[i,r],o)=>(n[Li(i,o)+" =>"]=r,n),{})}:Xn(t)?{[`Set(${t.size})`]:[...t.values()].map(n=>Li(n))}:Ye(t)?Li(t):se(t)&&!U(t)&&!ei(t)?String(t):t,Li=(e,t="")=>{var n;return Ye(e)?`Symbol(${(n=e.description)!=null?n:t})`:e};/**
* @vue/reactivity v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function va(e,...t){console.warn(`[Vue warn] ${e}`,...t)}var De,wn=class{constructor(t=!1){this.detached=t,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this.parent=De,!t&&De&&(this.index=(De.scopes||(De.scopes=[])).push(this)-1)}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let t,n;if(this.scopes)for(t=0,n=this.scopes.length;t<n;t++)this.scopes[t].pause();for(t=0,n=this.effects.length;t<n;t++)this.effects[t].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let t,n;if(this.scopes)for(t=0,n=this.scopes.length;t<n;t++)this.scopes[t].resume();for(t=0,n=this.effects.length;t<n;t++)this.effects[t].resume()}}run(t){if(this._active){let n=De;try{return De=this,t()}finally{De=n}}}on(){++this._on===1&&(this.prevScope=De,De=this)}off(){this._on>0&&--this._on===0&&(De=this.prevScope,this.prevScope=void 0)}stop(t){if(this._active){this._active=!1;let n,i;for(n=0,i=this.effects.length;n<i;n++)this.effects[n].stop();for(this.effects.length=0,n=0,i=this.cleanups.length;n<i;n++)this.cleanups[n]();if(this.cleanups.length=0,this.scopes){for(n=0,i=this.scopes.length;n<i;n++)this.scopes[n].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!t){let r=this.parent.scopes.pop();r&&r!==this&&(this.parent.scopes[this.index]=r,r.index=this.index)}this.parent=void 0}}};function Gr(){return De}var oe;var Bi=new WeakSet,en=class{constructor(t){this.fn=t,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,De&&De.active&&De.effects.push(this)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,Bi.has(this)&&(Bi.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||Jr(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,Wr(this),Xr(this);let t=oe,n=Ge;oe=this,Ge=!0;try{return this.fn()}finally{Qr(this),oe=t,Ge=n,this.flags&=-3}}stop(){if(this.flags&1){for(let t=this.deps;t;t=t.nextDep)er(t);this.deps=this.depsTail=void 0,Wr(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?Bi.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){ji(this)&&this.run()}get dirty(){return ji(this)}},Zr=0,yn,_n;function Jr(e,t=!1){if(e.flags|=8,t){e.next=_n,_n=e;return}e.next=yn,yn=e}function Xi(){Zr++}function Qi(){if(--Zr>0)return;if(_n){let t=_n;for(_n=void 0;t;){let n=t.next;t.next=void 0,t.flags&=-9,t=n}}let e;for(;yn;){let t=yn;for(yn=void 0;t;){let n=t.next;if(t.next=void 0,t.flags&=-9,t.flags&1)try{t.trigger()}catch(i){e||(e=i)}t=n}}if(e)throw e}function Xr(e){for(let t=e.deps;t;t=t.nextDep)t.version=-1,t.prevActiveLink=t.dep.activeLink,t.dep.activeLink=t}function Qr(e){let t,n=e.depsTail,i=n;for(;i;){let r=i.prevDep;i.version===-1?(i===n&&(n=r),er(i),ya(i)):t=i,i.dep.activeLink=i.prevActiveLink,i.prevActiveLink=void 0,i=r}e.deps=t,e.depsTail=n}function ji(e){for(let t=e.deps;t;t=t.nextDep)if(t.dep.version!==t.version||t.dep.computed&&(eo(t.dep.computed)||t.dep.version!==t.version))return!0;return!!e._dirty}function eo(e){if(e.flags&4&&!(e.flags&16)||(e.flags&=-17,e.globalVersion===xn)||(e.globalVersion=xn,!e.isSSR&&e.flags&128&&(!e.deps&&!e._dirty||!ji(e))))return;e.flags|=2;let t=e.dep,n=oe,i=Ge;oe=e,Ge=!0;try{Xr(e);let r=e.fn(e._value);(t.version===0||it(r,e._value))&&(e.flags|=128,e._value=r,t.version++)}catch(r){throw t.version++,r}finally{oe=n,Ge=i,Qr(e),e.flags&=-3}}function er(e,t=!1){let{dep:n,prevSub:i,nextSub:r}=e;if(i&&(i.nextSub=r,e.prevSub=void 0),r&&(r.prevSub=i,e.nextSub=void 0),n.subs===e&&(n.subs=i,!i&&n.computed)){n.computed.flags&=-5;for(let o=n.computed.deps;o;o=o.nextDep)er(o,!0)}!t&&!--n.sc&&n.map&&n.map.delete(n.key)}function ya(e){let{prevDep:t,nextDep:n}=e;t&&(t.nextDep=n,e.prevDep=void 0),n&&(n.prevDep=t,e.nextDep=void 0)}var Ge=!0,to=[];function vt(){to.push(Ge),Ge=!1}function yt(){let e=to.pop();Ge=e===void 0?!0:e}function Wr(e){let{cleanup:t}=e;if(e.cleanup=void 0,t){let n=oe;oe=void 0;try{t()}finally{oe=n}}}var xn=0,qi=class{constructor(t,n){this.sub=t,this.dep=n,this.version=n.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}},En=class{constructor(t){this.computed=t,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(t){if(!oe||!Ge||oe===this.computed)return;let n=this.activeLink;if(n===void 0||n.sub!==oe)n=this.activeLink=new qi(oe,this),oe.deps?(n.prevDep=oe.depsTail,oe.depsTail.nextDep=n,oe.depsTail=n):oe.deps=oe.depsTail=n,no(n);else if(n.version===-1&&(n.version=this.version,n.nextDep)){let i=n.nextDep;i.prevDep=n.prevDep,n.prevDep&&(n.prevDep.nextDep=i),n.prevDep=oe.depsTail,n.nextDep=void 0,oe.depsTail.nextDep=n,oe.depsTail=n,oe.deps===n&&(oe.deps=i)}return n}trigger(t){this.version++,xn++,this.notify(t)}notify(t){Xi();try{for(let n=this.subs;n;n=n.prevSub)n.sub.notify()&&n.sub.dep.notify()}finally{Qi()}}};function no(e){if(e.dep.sc++,e.sub.flags&4){let t=e.dep.computed;if(t&&!e.dep.subs){t.flags|=20;for(let i=t.deps;i;i=i.nextDep)no(i)}let n=e.dep.subs;n!==e&&(e.prevSub=n,n&&(n.nextSub=e)),e.dep.subs=e}}var Ki=new WeakMap,Bt=Symbol(""),Wi=Symbol(""),Nn=Symbol("");function ye(e,t,n){if(Ge&&oe){let i=Ki.get(e);i||Ki.set(e,i=new Map);let r=i.get(n);r||(i.set(n,r=new En),r.map=i,r.key=n),r.track()}}function rt(e,t,n,i,r,o){let s=Ki.get(e);if(!s){xn++;return}let a=l=>{l&&l.trigger()};if(Xi(),t==="clear")s.forEach(a);else{let l=U(e),g=l&&ti(n);if(l&&n==="length"){let h=Number(i);s.forEach((v,b)=>{(b==="length"||b===Nn||!Ye(b)&&b>=h)&&a(v)})}else switch((n!==void 0||s.has(void 0))&&a(s.get(n)),g&&a(s.get(Nn)),t){case"add":l?g&&a(s.get("length")):(a(s.get(Bt)),Ht(e)&&a(s.get(Wi)));break;case"delete":l||(a(s.get(Bt)),Ht(e)&&a(s.get(Wi)));break;case"set":Ht(e)&&a(s.get(Bt));break}}Qi()}function Qt(e){let t=G(e);return t===e?t:(ye(t,"iterate",Nn),Ve(e)?t:t.map(be))}function Cn(e){return ye(e=G(e),"iterate",Nn),e}var _a={__proto__:null,[Symbol.iterator](){return zi(this,Symbol.iterator,be)},concat(...e){return Qt(this).concat(...e.map(t=>U(t)?Qt(t):t))},entries(){return zi(this,"entries",e=>(e[1]=be(e[1]),e))},every(e,t){return gt(this,"every",e,t,void 0,arguments)},filter(e,t){return gt(this,"filter",e,t,n=>n.map(be),arguments)},find(e,t){return gt(this,"find",e,t,be,arguments)},findIndex(e,t){return gt(this,"findIndex",e,t,void 0,arguments)},findLast(e,t){return gt(this,"findLast",e,t,be,arguments)},findLastIndex(e,t){return gt(this,"findLastIndex",e,t,void 0,arguments)},forEach(e,t){return gt(this,"forEach",e,t,void 0,arguments)},includes(...e){return Ui(this,"includes",e)},indexOf(...e){return Ui(this,"indexOf",e)},join(e){return Qt(this).join(e)},lastIndexOf(...e){return Ui(this,"lastIndexOf",e)},map(e,t){return gt(this,"map",e,t,void 0,arguments)},pop(){return vn(this,"pop")},push(...e){return vn(this,"push",e)},reduce(e,...t){return Yr(this,"reduce",e,t)},reduceRight(e,...t){return Yr(this,"reduceRight",e,t)},shift(){return vn(this,"shift")},some(e,t){return gt(this,"some",e,t,void 0,arguments)},splice(...e){return vn(this,"splice",e)},toReversed(){return Qt(this).toReversed()},toSorted(e){return Qt(this).toSorted(e)},toSpliced(...e){return Qt(this).toSpliced(...e)},unshift(...e){return vn(this,"unshift",e)},values(){return zi(this,"values",be)}};function zi(e,t,n){let i=Cn(e),r=i[t]();return i!==e&&!Ve(e)&&(r._next=r.next,r.next=()=>{let o=r._next();return o.done||(o.value=n(o.value)),o}),r}var wa=Array.prototype;function gt(e,t,n,i,r,o){let s=Cn(e),a=s!==e&&!Ve(e),l=s[t];if(l!==wa[t]){let v=l.apply(e,o);return a?be(v):v}let g=n;s!==e&&(a?g=function(v,b){return n.call(this,be(v),b,e)}:n.length>2&&(g=function(v,b){return n.call(this,v,b,e)}));let h=l.call(s,g,i);return a&&r?r(h):h}function Yr(e,t,n,i){let r=Cn(e),o=n;return r!==e&&(Ve(e)?n.length>3&&(o=function(s,a,l){return n.call(this,s,a,l,e)}):o=function(s,a,l){return n.call(this,s,be(a),l,e)}),r[t](o,...i)}function Ui(e,t,n){let i=G(e);ye(i,"iterate",Nn);let r=i[t](...n);return(r===-1||r===!1)&&On(n[0])?(n[0]=G(n[0]),i[t](...n)):r}function vn(e,t,n=[]){vt(),Xi();let i=G(e)[t].apply(e,n);return Qi(),yt(),i}var xa=Gt("__proto__,__v_isRef,__isVue"),io=new Set(Object.getOwnPropertyNames(Symbol).filter(e=>e!=="arguments"&&e!=="caller").map(e=>Symbol[e]).filter(Ye));function Ea(e){Ye(e)||(e=String(e));let t=G(this);return ye(t,"has",e),t.hasOwnProperty(e)}var li=class{constructor(t=!1,n=!1){this._isReadonly=t,this._isShallow=n}get(t,n,i){if(n==="__v_skip")return t.__v_skip;let r=this._isReadonly,o=this._isShallow;if(n==="__v_isReactive")return!r;if(n==="__v_isReadonly")return r;if(n==="__v_isShallow")return o;if(n==="__v_raw")return i===(r?o?Aa:so:o?oo:ro).get(t)||Object.getPrototypeOf(t)===Object.getPrototypeOf(i)?t:void 0;let s=U(t);if(!r){let l;if(s&&(l=_a[n]))return l;if(n==="hasOwnProperty")return Ea}let a=Reflect.get(t,n,_e(t)?t:i);if((Ye(n)?io.has(n):xa(n))||(r||ye(t,"get",n),o))return a;if(_e(a)){let l=s&&ti(n)?a:a.value;return r&&se(l)?ui(l):l}return se(a)?r?ui(a):Ze(a):a}},ci=class extends li{constructor(t=!1){super(!1,t)}set(t,n,i,r){let o=t[n];if(!this._isShallow){let l=st(o);if(!Ve(i)&&!st(i)&&(o=G(o),i=G(i)),!U(t)&&_e(o)&&!_e(i))return l||(o.value=i),!0}let s=U(t)&&ti(n)?Number(n)<t.length:Z(t,n),a=Reflect.set(t,n,i,_e(t)?t:r);return t===G(r)&&(s?it(i,o)&&rt(t,"set",n,i,o):rt(t,"add",n,i)),a}deleteProperty(t,n){let i=Z(t,n),r=t[n],o=Reflect.deleteProperty(t,n);return o&&i&&rt(t,"delete",n,void 0,r),o}has(t,n){let i=Reflect.has(t,n);return(!Ye(n)||!io.has(n))&&ye(t,"has",n),i}ownKeys(t){return ye(t,"iterate",U(t)?"length":Bt),Reflect.ownKeys(t)}},Yi=class extends li{constructor(t=!1){super(!0,t)}set(t,n){return!0}deleteProperty(t,n){return!0}},Na=new ci,ka=new Yi,Ca=new ci(!0);var Gi=e=>e,oi=e=>Reflect.getPrototypeOf(e);function Oa(e,t,n){return function(...i){let r=this.__v_raw,o=G(r),s=Ht(o),a=e==="entries"||e===Symbol.iterator&&s,l=e==="keys"&&s,g=r[e](...i),h=n?Gi:t?kn:be;return!t&&ye(o,"iterate",l?Wi:Bt),{next(){let{value:v,done:b}=g.next();return b?{value:v,done:b}:{value:a?[h(v[0]),h(v[1])]:h(v),done:b}},[Symbol.iterator](){return this}}}}function si(e){return function(...t){return e==="delete"?!1:e==="clear"?void 0:this}}function Sa(e,t){let n={get(r){let o=this.__v_raw,s=G(o),a=G(r);e||(it(r,a)&&ye(s,"get",r),ye(s,"get",a));let{has:l}=oi(s),g=t?Gi:e?kn:be;if(l.call(s,r))return g(o.get(r));if(l.call(s,a))return g(o.get(a));o!==s&&o.get(r)},get size(){let r=this.__v_raw;return!e&&ye(G(r),"iterate",Bt),r.size},has(r){let o=this.__v_raw,s=G(o),a=G(r);return e||(it(r,a)&&ye(s,"has",r),ye(s,"has",a)),r===a?o.has(r):o.has(r)||o.has(a)},forEach(r,o){let s=this,a=s.__v_raw,l=G(a),g=t?Gi:e?kn:be;return!e&&ye(l,"iterate",Bt),a.forEach((h,v)=>r.call(o,g(h),g(v),s))}};return xe(n,e?{add:si("add"),set:si("set"),delete:si("delete"),clear:si("clear")}:{add(r){!t&&!Ve(r)&&!st(r)&&(r=G(r));let o=G(this);return oi(o).has.call(o,r)||(o.add(r),rt(o,"add",r,r)),this},set(r,o){!t&&!Ve(o)&&!st(o)&&(o=G(o));let s=G(this),{has:a,get:l}=oi(s),g=a.call(s,r);g||(r=G(r),g=a.call(s,r));let h=l.call(s,r);return s.set(r,o),g?it(o,h)&&rt(s,"set",r,o,h):rt(s,"add",r,o),this},delete(r){let o=G(this),{has:s,get:a}=oi(o),l=s.call(o,r);l||(r=G(r),l=s.call(o,r));let g=a?a.call(o,r):void 0,h=o.delete(r);return l&&rt(o,"delete",r,void 0,g),h},clear(){let r=G(this),o=r.size!==0,s=void 0,a=r.clear();return o&&rt(r,"clear",void 0,void 0,s),a}}),["keys","values","entries",Symbol.iterator].forEach(r=>{n[r]=Oa(r,e,t)}),n}function tr(e,t){let n=Sa(e,t);return(i,r,o)=>r==="__v_isReactive"?!e:r==="__v_isReadonly"?e:r==="__v_raw"?i:Reflect.get(Z(n,r)&&r in i?n:i,r,o)}var Ta={get:tr(!1,!1)},Da={get:tr(!1,!0)},Va={get:tr(!0,!1)};var ro=new WeakMap,oo=new WeakMap,so=new WeakMap,Aa=new WeakMap;function Ma(e){switch(e){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function Ra(e){return e.__v_skip||!Object.isExtensible(e)?0:Ma(Hi(e))}function Ze(e){return st(e)?e:ir(e,!1,Na,Ta,ro)}function nr(e){return ir(e,!1,Ca,Da,oo)}function ui(e){return ir(e,!0,ka,Va,so)}function ir(e,t,n,i,r){if(!se(e)||e.__v_raw&&!(t&&e.__v_isReactive))return e;let o=Ra(e);if(o===0)return e;let s=r.get(e);if(s)return s;let a=new Proxy(e,o===2?i:n);return r.set(e,a),a}function St(e){return st(e)?St(e.__v_raw):!!(e&&e.__v_isReactive)}function st(e){return!!(e&&e.__v_isReadonly)}function Ve(e){return!!(e&&e.__v_isShallow)}function On(e){return e?!!e.__v_raw:!1}function G(e){let t=e&&e.__v_raw;return t?G(t):e}function rr(e){return!Z(e,"__v_skip")&&Object.isExtensible(e)&&ii(e,"__v_skip",!0),e}var be=e=>se(e)?Ze(e):e,kn=e=>se(e)?ui(e):e;function _e(e){return e?e.__v_isRef===!0:!1}function q(e){return Pa(e,!1)}function Pa(e,t){return _e(e)?e:new Zi(e,t)}var Zi=class{constructor(t,n){this.dep=new En,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=n?t:G(t),this._value=n?t:be(t),this.__v_isShallow=n}get value(){return this.dep.track(),this._value}set value(t){let n=this._rawValue,i=this.__v_isShallow||Ve(t)||st(t);t=i?t:G(t),it(t,n)&&(this._rawValue=t,this._value=i?t:be(t),this.dep.trigger())}};function te(e){return _e(e)?e.value:e}var La={get:(e,t,n)=>t==="__v_raw"?e:te(Reflect.get(e,t,n)),set:(e,t,n,i)=>{let r=e[t];return _e(r)&&!_e(n)?(r.value=n,!0):Reflect.set(e,t,n,i)}};function fi(e){return St(e)?e:new Proxy(e,La)}var Ji=class{constructor(t,n,i){this.fn=t,this.setter=n,this._value=void 0,this.dep=new En(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=xn-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!n,this.isSSR=i}notify(){if(this.flags|=16,!(this.flags&8)&&oe!==this)return Jr(this,!0),!0}get value(){let t=this.dep.track();return eo(this),t&&(t.version=this.dep.version),this._value}set value(t){this.setter&&this.setter(t)}};function ao(e,t,n=!1){let i,r;return J(e)?i=e:(i=e.get,r=e.set),new Ji(i,r,n)}var ai={},di=new WeakMap,$t;function lo(e,t=!1,n=$t){if(n){let i=di.get(n);i||di.set(n,i=[]),i.push(e)}}function co(e,t,n=X){let{immediate:i,deep:r,once:o,scheduler:s,augmentJob:a,call:l}=n,g=A=>{(n.onWarn||va)("Invalid watch source: ",A,"A watch source can only be a getter/effect function, a ref, a reactive object, or an array of these types.")},h=A=>r?A:Ve(A)||r===!1||r===0?ot(A,1):ot(A),v,b,N,p,C=!1,R=!1;if(_e(e)?(b=()=>e.value,C=Ve(e)):St(e)?(b=()=>h(e),C=!0):U(e)?(R=!0,C=e.some(A=>St(A)||Ve(A)),b=()=>e.map(A=>{if(_e(A))return A.value;if(St(A))return h(A);if(J(A))return l?l(A,2):A()})):J(e)?t?b=l?()=>l(e,2):e:b=()=>{if(N){vt();try{N()}finally{yt()}}let A=$t;$t=v;try{return l?l(e,3,[p]):e(p)}finally{$t=A}}:b=We,t&&r){let A=b,j=r===!0?1/0:r;b=()=>ot(A(),j)}let B=Gr(),V=()=>{v.stop(),B&&B.active&&Jn(B.effects,v)};if(o&&t){let A=t;t=(...j)=>{A(...j),V()}}let F=R?new Array(e.length).fill(ai):ai,M=A=>{if(!(!(v.flags&1)||!v.dirty&&!A))if(t){let j=v.run();if(r||C||(R?j.some((me,ae)=>it(me,F[ae])):it(j,F))){N&&N();let me=$t;$t=v;try{let ae=[j,F===ai?void 0:R&&F[0]===ai?[]:F,p];F=j,l?l(t,3,ae):t(...ae)}finally{$t=me}}}else v.run()};return a&&a(M),v=new en(b),v.scheduler=s?()=>s(M,!1):M,p=A=>lo(A,!1,v),N=v.onStop=()=>{let A=di.get(v);if(A){if(l)l(A,4);else for(let j of A)j();di.delete(v)}},t?i?M(!0):F=v.run():s?s(M.bind(null,!0),!0):v.run(),V.pause=v.pause.bind(v),V.resume=v.resume.bind(v),V.stop=V,V}function ot(e,t=1/0,n){if(t<=0||!se(e)||e.__v_skip||(n=n||new Map,(n.get(e)||0)>=t))return e;if(n.set(e,t),t--,_e(e))ot(e.value,t,n);else if(U(e))for(let i=0;i<e.length;i++)ot(e[i],t,n);else if(Xn(e)||Ht(e))e.forEach(i=>{ot(i,t,n)});else if(ei(e)){for(let i in e)ot(e[i],t,n);for(let i of Object.getOwnPropertySymbols(e))Object.prototype.propertyIsEnumerable.call(e,i)&&ot(e[i],t,n)}return e}/**
* @vue/runtime-core v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function Ln(e,t,n,i){try{return i?e(...i):e()}catch(r){xi(r,t,n)}}function Je(e,t,n,i){if(J(e)){let r=Ln(e,t,n,i);return r&&Fi(r)&&r.catch(o=>{xi(o,t,n)}),r}if(U(e)){let r=[];for(let o=0;o<e.length;o++)r.push(Je(e[o],t,n,i));return r}}function xi(e,t,n,i=!0){let r=t?t.vnode:null,{errorHandler:o,throwUnhandledErrorInProduction:s}=t&&t.appContext.config||X;if(t){let a=t.parent,l=t.proxy,g=`https://vuejs.org/error-reference/#runtime-${n}`;for(;a;){let h=a.ec;if(h){for(let v=0;v<h.length;v++)if(h[v](e,l,g)===!1)return}a=a.parent}if(o){vt(),Ln(o,null,10,[e,l,g]),yt();return}}$a(e,n,r,i,s)}function $a(e,t,n,i=!0,r=!1){if(r)throw e;console.error(e)}var Ne=[],lt=-1,nn=[],Tt=null,tn=0,wo=Promise.resolve(),mi=null;function sn(e){let t=mi||wo;return e?t.then(this?e.bind(this):e):t}function Ba(e){let t=lt+1,n=Ne.length;for(;t<n;){let i=t+n>>>1,r=Ne[i],o=Mn(r);o<e||o===e&&r.flags&2?t=i+1:n=i}return t}function fr(e){if(!(e.flags&1)){let t=Mn(e),n=Ne[Ne.length-1];!n||!(e.flags&2)&&t>=Mn(n)?Ne.push(e):Ne.splice(Ba(t),0,e),e.flags|=1,xo()}}function xo(){mi||(mi=wo.then(ko))}function Eo(e){U(e)?nn.push(...e):Tt&&e.id===-1?Tt.splice(tn+1,0,e):e.flags&1||(nn.push(e),e.flags|=1),xo()}function uo(e,t,n=lt+1){for(;n<Ne.length;n++){let i=Ne[n];if(i&&i.flags&2){if(e&&i.id!==e.uid)continue;Ne.splice(n,1),n--,i.flags&4&&(i.flags&=-2),i(),i.flags&4||(i.flags&=-2)}}}function No(e){if(nn.length){let t=[...new Set(nn)].sort((n,i)=>Mn(n)-Mn(i));if(nn.length=0,Tt){Tt.push(...t);return}for(Tt=t,tn=0;tn<Tt.length;tn++){let n=Tt[tn];n.flags&4&&(n.flags&=-2),n.flags&8||n(),n.flags&=-2}Tt=null,tn=0}}var Mn=e=>e.id==null?e.flags&2?-1:1/0:e.id;function ko(e){let t=We;try{for(lt=0;lt<Ne.length;lt++){let n=Ne[lt];n&&!(n.flags&8)&&(n.flags&4&&(n.flags&=-2),Ln(n,n.i,n.i?15:14),n.flags&4||(n.flags&=-2))}}finally{for(;lt<Ne.length;lt++){let n=Ne[lt];n&&(n.flags&=-2)}lt=-1,Ne.length=0,No(e),mi=null,(Ne.length||nn.length)&&ko(e)}}var Be=null,Co=null;function bi(e){let t=Be;return Be=e,Co=e&&e.type.__scopeId||null,t}function Mt(e,t=Be,n){if(!t||e._n)return e;let i=(...r)=>{i._d&&yi(-1);let o=bi(t),s;try{s=e(...r)}finally{bi(o),i._d&&yi(1)}return s};return i._n=!0,i._c=!0,i._d=!0,i}function Ei(e,t){if(Be===null)return e;let n=Ci(Be),i=e.dirs||(e.dirs=[]);for(let r=0;r<t.length;r++){let[o,s,a,l=X]=t[r];o&&(J(o)&&(o={mounted:o,updated:o}),o.deep&&ot(s),i.push({dir:o,instance:n,value:s,oldValue:void 0,arg:a,modifiers:l}))}return e}function zt(e,t,n,i){let r=e.dirs,o=t&&t.dirs;for(let s=0;s<r.length;s++){let a=r[s];o&&(a.oldValue=o[s].value);let l=a.dir[i];l&&(vt(),Je(l,n,8,[e.el,a,e,t]),yt())}}var za=Symbol("_vte"),Oo=e=>e.__isTeleport;var _t=Symbol("_leaveCb"),hi=Symbol("_enterCb");function So(){let e={isMounted:!1,isLeaving:!1,isUnmounting:!1,leavingVNodes:new Map};return an(()=>{e.isMounted=!0}),In(()=>{e.isUnmounting=!0}),e}var $e=[Function,Array],hr={mode:String,appear:Boolean,persisted:Boolean,onBeforeEnter:$e,onEnter:$e,onAfterEnter:$e,onEnterCancelled:$e,onBeforeLeave:$e,onLeave:$e,onAfterLeave:$e,onLeaveCancelled:$e,onBeforeAppear:$e,onAppear:$e,onAfterAppear:$e,onAppearCancelled:$e},To=e=>{let t=e.subTree;return t.component?To(t.component):t},Ua={name:"BaseTransition",props:hr,setup(e,{slots:t}){let n=_r(),i=So();return()=>{let r=t.default&&pr(t.default(),!0);if(!r||!r.length)return;let o=Do(r),s=G(e),{mode:a}=s;if(i.isLeaving)return or(o);let l=fo(o);if(!l)return or(o);let g=gi(l,s,i,n,v=>g=v);l.type!==ke&&on(l,g);let h=n.subTree&&fo(n.subTree);if(h&&h.type!==ke&&!jt(h,l)&&To(n).type!==ke){let v=gi(h,s,i,n);if(on(h,v),a==="out-in"&&l.type!==ke)return i.isLeaving=!0,v.afterLeave=()=>{i.isLeaving=!1,n.job.flags&8||n.update(),delete v.afterLeave,h=void 0},or(o);a==="in-out"&&l.type!==ke?v.delayLeave=(b,N,p)=>{let C=Ao(i,h);C[String(h.key)]=h,b[_t]=()=>{N(),b[_t]=void 0,delete g.delayedLeave,h=void 0},g.delayedLeave=()=>{p(),delete g.delayedLeave,h=void 0}}:h=void 0}else h&&(h=void 0);return o}}};function Do(e){let t=e[0];if(e.length>1){let n=!1;for(let i of e)if(i.type!==ke){t=i,n=!0;break}}return t}var Vo=Ua;function Ao(e,t){let{leavingVNodes:n}=e,i=n.get(t.type);return i||(i=Object.create(null),n.set(t.type,i)),i}function gi(e,t,n,i,r){let{appear:o,mode:s,persisted:a=!1,onBeforeEnter:l,onEnter:g,onAfterEnter:h,onEnterCancelled:v,onBeforeLeave:b,onLeave:N,onAfterLeave:p,onLeaveCancelled:C,onBeforeAppear:R,onAppear:B,onAfterAppear:V,onAppearCancelled:F}=t,M=String(e.key),A=Ao(n,e),j=(H,ie)=>{H&&Je(H,i,9,ie)},me=(H,ie)=>{let Q=ie[1];j(H,ie),U(H)?H.every(D=>D.length<=1)&&Q():H.length<=1&&Q()},ae={mode:s,persisted:a,beforeEnter(H){let ie=l;if(!n.isMounted)if(o)ie=R||l;else return;H[_t]&&H[_t](!0);let Q=A[M];Q&&jt(e,Q)&&Q.el[_t]&&Q.el[_t](),j(ie,[H])},enter(H){let ie=g,Q=h,D=v;if(!n.isMounted)if(o)ie=B||g,Q=V||h,D=F||v;else return;let ne=!1,pe=H[hi]=Ee=>{ne||(ne=!0,Ee?j(D,[H]):j(Q,[H]),ae.delayedLeave&&ae.delayedLeave(),H[hi]=void 0)};ie?me(ie,[H,pe]):pe()},leave(H,ie){let Q=String(e.key);if(H[hi]&&H[hi](!0),n.isUnmounting)return ie();j(b,[H]);let D=!1,ne=H[_t]=pe=>{D||(D=!0,ie(),pe?j(C,[H]):j(p,[H]),H[_t]=void 0,A[Q]===e&&delete A[Q])};A[Q]=e,N?me(N,[H,ne]):ne()},clone(H){let ie=gi(H,t,n,i,r);return r&&r(ie),ie}};return ae}function or(e){if(mr(e))return e=Vt(e),e.children=null,e}function fo(e){if(!mr(e))return Oo(e.type)&&e.children?Do(e.children):e;if(e.component)return e.component.subTree;let{shapeFlag:t,children:n}=e;if(n){if(t&16)return n[0];if(t&32&&J(n.default))return n.default()}}function on(e,t){e.shapeFlag&6&&e.component?(e.transition=t,on(e.component.subTree,t)):e.shapeFlag&128?(e.ssContent.transition=t.clone(e.ssContent),e.ssFallback.transition=t.clone(e.ssFallback)):e.transition=t}function pr(e,t=!1,n){let i=[],r=0;for(let o=0;o<e.length;o++){let s=e[o],a=n==null?s.key:String(n)+String(s.key!=null?s.key:o);s.type===K?(s.patchFlag&128&&r++,i=i.concat(pr(s.children,t,a))):(t||s.type!==ke)&&i.push(a!=null?Vt(s,{key:a}):s)}if(r>1)for(let o=0;o<i.length;o++)i[o].patchFlag=-2;return i}function ja(e){e.ids=[e.ids[0]+e.ids[2]+++"-",0,0]}var vi=new WeakMap;function Sn(e,t,n,i,r=!1){if(U(e)){e.forEach((C,R)=>Sn(C,t&&(U(t)?t[R]:t),n,i,r));return}if(Tn(i)&&!r){i.shapeFlag&512&&i.type.__asyncResolved&&i.component.subTree.component&&Sn(e,t,n,i.component.subTree);return}let o=i.shapeFlag&4?Ci(i.component):i.el,s=r?null:o,{i:a,r:l}=e,g=t&&t.r,h=a.refs===X?a.refs={}:a.refs,v=a.setupState,b=G(v),N=v===X?Ii:C=>Z(b,C),p=C=>!0;if(g!=null&&g!==l){if(ho(t),ue(g))h[g]=null,N(g)&&(v[g]=null);else if(_e(g)){p(g)&&(g.value=null);let C=t;C.k&&(h[C.k]=null)}}if(J(l))Ln(l,a,12,[s,h]);else{let C=ue(l),R=_e(l);if(C||R){let B=()=>{if(e.f){let V=C?N(l)?v[l]:h[l]:p(l)||!e.k?l.value:h[e.k];if(r)U(V)&&Jn(V,o);else if(U(V))V.includes(o)||V.push(o);else if(C)h[l]=[o],N(l)&&(v[l]=h[l]);else{let F=[o];p(l)&&(l.value=F),e.k&&(h[e.k]=F)}}else C?(h[l]=s,N(l)&&(v[l]=s)):R&&(p(l)&&(l.value=s),e.k&&(h[e.k]=s))};if(s){let V=()=>{B(),vi.delete(e)};V.id=-1,vi.set(e,V),Pe(V,n)}else ho(e),B()}}}function ho(e){let t=vi.get(e);t&&(t.flags|=8,vi.delete(e))}var sh=gn().requestIdleCallback||(e=>setTimeout(e,1)),ah=gn().cancelIdleCallback||(e=>clearTimeout(e));var Tn=e=>!!e.type.__asyncLoader;var mr=e=>e.type.__isKeepAlive;function qa(e,t,n=At,i=!1){if(n){let r=n[e]||(n[e]=[]),o=t.__weh||(t.__weh=(...s)=>{vt();let a=wr(n),l=Je(t,n,e,s);return a(),yt(),l});return i?r.unshift(o):r.push(o),o}}var wt=e=>(t,n=At)=>{(!Pn||e==="sp")&&qa(e,(...i)=>t(...i),n)},lh=wt("bm"),an=wt("m"),Ka=wt("bu"),Wa=wt("u"),In=wt("bum"),Ya=wt("um"),ch=wt("sp"),uh=wt("rtg"),dh=wt("rtc");var Ga=Symbol.for("v-ndc");function de(e,t,n,i){let r,o=n&&n[i],s=U(e);if(s||ue(e)){let a=s&&St(e),l=!1,g=!1;a&&(l=!Ve(e),g=st(e),e=Cn(e)),r=new Array(e.length);for(let h=0,v=e.length;h<v;h++)r[h]=t(l?g?kn(be(e[h])):be(e[h]):e[h],h,void 0,o&&o[h])}else if(typeof e=="number"){r=new Array(e);for(let a=0;a<e;a++)r[a]=t(a+1,a,void 0,o&&o[a])}else if(se(e))if(e[Symbol.iterator])r=Array.from(e,(a,l)=>t(a,l,void 0,o&&o[l]));else{let a=Object.keys(e);r=new Array(a.length);for(let l=0,g=a.length;l<g;l++){let h=a[l];r[l]=t(e[h],h,l,o&&o[l])}}else r=[];return n&&(n[i]=r),r}var cr=e=>e?Wo(e)?Ci(e):cr(e.parent):null,Dn=xe(Object.create(null),{$:e=>e,$el:e=>e.vnode.el,$data:e=>e.data,$props:e=>e.props,$attrs:e=>e.attrs,$slots:e=>e.slots,$refs:e=>e.refs,$parent:e=>cr(e.parent),$root:e=>cr(e.root),$host:e=>e.ce,$emit:e=>e.emit,$options:e=>e.type,$forceUpdate:e=>e.f||(e.f=()=>{fr(e.update)}),$nextTick:e=>e.n||(e.n=sn.bind(e.proxy)),$watch:e=>We});var sr=(e,t)=>e!==X&&!e.__isScriptSetup&&Z(e,t),Za={get({_:e},t){if(t==="__v_skip")return!0;let{ctx:n,setupState:i,data:r,props:o,accessCache:s,type:a,appContext:l}=e,g;if(t[0]!=="$"){let N=s[t];if(N!==void 0)switch(N){case 1:return i[t];case 2:return r[t];case 4:return n[t];case 3:return o[t]}else{if(sr(i,t))return s[t]=1,i[t];if(r!==X&&Z(r,t))return s[t]=2,r[t];if((g=e.propsOptions[0])&&Z(g,t))return s[t]=3,o[t];if(n!==X&&Z(n,t))return s[t]=4,n[t];s[t]=0}}let h=Dn[t],v,b;if(h)return t==="$attrs"&&ye(e.attrs,"get",""),h(e);if((v=a.__cssModules)&&(v=v[t]))return v;if(n!==X&&Z(n,t))return s[t]=4,n[t];if(b=l.config.globalProperties,Z(b,t))return b[t]},set({_:e},t,n){let{data:i,setupState:r,ctx:o}=e;return sr(r,t)?(r[t]=n,!0):i!==X&&Z(i,t)?(i[t]=n,!0):Z(e.props,t)||t[0]==="$"&&t.slice(1)in e?!1:(o[t]=n,!0)},has({_:{data:e,setupState:t,accessCache:n,ctx:i,appContext:r,propsOptions:o,type:s}},a){let l,g;return!!(n[a]||e!==X&&a[0]!=="$"&&Z(e,a)||sr(t,a)||(l=o[0])&&Z(l,a)||Z(i,a)||Z(Dn,a)||Z(r.config.globalProperties,a)||(g=s.__cssModules)&&g[a])},defineProperty(e,t,n){return n.get!=null?e._.accessCache[t]=0:Z(n,"value")&&this.set(e,t,n.value,null),Reflect.defineProperty(e,t,n)}};function Mo(){return{app:null,config:{isNativeTag:Ii,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}var Ja=0;function Xa(e,t){return function(i,r=null){J(i)||(i=xe({},i)),r!=null&&!se(r)&&(r=null);let o=Mo(),s=new WeakSet,a=[],l=!1,g=o.app={_uid:Ja++,_component:i,_props:r,_container:null,_context:o,_instance:null,version:Ml,get config(){return o.config},set config(h){},use(h,...v){return s.has(h)||(h&&J(h.install)?(s.add(h),h.install(g,...v)):J(h)&&(s.add(h),h(g,...v))),g},mixin(h){return g},component(h,v){return v?(o.components[h]=v,g):o.components[h]},directive(h,v){return v?(o.directives[h]=v,g):o.directives[h]},mount(h,v,b){if(!l){let N=g._ceVNode||z(i,r);return N.appContext=o,b===!0?b="svg":b===!1&&(b=void 0),v&&t?t(N,h):e(N,h,b),l=!0,g._container=h,h.__vue_app__=g,Ci(N.component)}},onUnmount(h){a.push(h)},unmount(){l&&(Je(a,g._instance,16),e(null,g._container),delete g._container.__vue_app__)},provide(h,v){return o.provides[h]=v,g},runWithContext(h){let v=rn;rn=g;try{return h()}finally{rn=v}}};return g}}var rn=null;function Qa(e,t,n=!1){let i=_r();if(i||rn){let r=rn?rn._context.provides:i?i.parent==null||i.ce?i.vnode.appContext&&i.vnode.appContext.provides:i.parent.provides:void 0;if(r&&e in r)return r[e];if(arguments.length>1)return n&&J(t)?t.call(i&&i.proxy):t}}var Ro={},Po=()=>Object.create(Ro),Lo=e=>Object.getPrototypeOf(e)===Ro;function el(e,t,n,i=!1){let r={},o=Po();e.propsDefaults=Object.create(null),Io(e,t,r,o);for(let s in e.propsOptions[0])s in r||(r[s]=void 0);n?e.props=i?r:nr(r):e.type.props?e.props=r:e.props=o,e.attrs=o}function tl(e,t,n,i){let{props:r,attrs:o,vnode:{patchFlag:s}}=e,a=G(r),[l]=e.propsOptions,g=!1;if((i||s>0)&&!(s&16)){if(s&8){let h=e.vnode.dynamicProps;for(let v=0;v<h.length;v++){let b=h[v];if(Ni(e.emitsOptions,b))continue;let N=t[b];if(l)if(Z(o,b))N!==o[b]&&(o[b]=N,g=!0);else{let p=Fe(b);r[p]=ur(l,a,p,N,e,!1)}else N!==o[b]&&(o[b]=N,g=!0)}}}else{Io(e,t,r,o)&&(g=!0);let h;for(let v in a)(!t||!Z(t,v)&&((h=bt(v))===v||!Z(t,h)))&&(l?n&&(n[v]!==void 0||n[h]!==void 0)&&(r[v]=ur(l,a,v,void 0,e,!0)):delete r[v]);if(o!==a)for(let v in o)(!t||!Z(t,v))&&(delete o[v],g=!0)}g&&rt(e.attrs,"set","")}function Io(e,t,n,i){let[r,o]=e.propsOptions,s=!1,a;if(t)for(let l in t){if(Jt(l))continue;let g=t[l],h;r&&Z(r,h=Fe(l))?!o||!o.includes(h)?n[h]=g:(a||(a={}))[h]=g:Ni(e.emitsOptions,l)||(!(l in i)||g!==i[l])&&(i[l]=g,s=!0)}if(o){let l=G(n),g=a||X;for(let h=0;h<o.length;h++){let v=o[h];n[v]=ur(r,l,v,g[v],e,!Z(g,v))}}return s}function ur(e,t,n,i,r,o){let s=e[n];if(s!=null){let a=Z(s,"default");if(a&&i===void 0){let l=s.default;if(s.type!==Function&&!s.skipFactory&&J(l)){let{propsDefaults:g}=r;if(n in g)i=g[n];else{let h=wr(r);i=g[n]=l.call(null,t),h()}}else i=l;r.ce&&r.ce._setProp(n,i)}s[0]&&(o&&!a?i=!1:s[1]&&(i===""||i===bt(n))&&(i=!0))}return i}function nl(e,t,n=!1){let i=t.propsCache,r=i.get(e);if(r)return r;let o=e.props,s={},a=[];if(!o&&!!1)return se(e)&&i.set(e,Ft),Ft;if(U(o))for(let h=0;h<o.length;h++){let v=Fe(o[h]);po(v)&&(s[v]=X)}else if(o)for(let h in o){let v=Fe(h);if(po(v)){let b=o[h],N=s[v]=U(b)||J(b)?{type:b}:xe({},b),p=N.type,C=!1,R=!0;if(U(p))for(let B=0;B<p.length;++B){let V=p[B],F=J(V)&&V.name;if(F==="Boolean"){C=!0;break}else F==="String"&&(R=!1)}else C=J(p)&&p.name==="Boolean";N[0]=C,N[1]=R,(C||Z(N,"default"))&&a.push(v)}}let g=[s,a];return se(e)&&i.set(e,g),g}function po(e){return e[0]!=="$"&&!Jt(e)}var br=e=>e==="_"||e==="_ctx"||e==="$stable",gr=e=>U(e)?e.map(ct):[ct(e)],il=(e,t,n)=>{if(t._n)return t;let i=Mt((...r)=>gr(t(...r)),n);return i._c=!1,i},Fo=(e,t,n)=>{let i=e._ctx;for(let r in e){if(br(r))continue;let o=e[r];if(J(o))t[r]=il(r,o,i);else if(o!=null){let s=gr(o);t[r]=()=>s}}},Ho=(e,t)=>{let n=gr(t);e.slots.default=()=>n},$o=(e,t,n)=>{for(let i in t)(n||!br(i))&&(e[i]=t[i])},rl=(e,t,n)=>{let i=e.slots=Po();if(e.vnode.shapeFlag&32){let r=t._;r?($o(i,t,n),n&&ii(i,"_",r,!0)):Fo(t,i)}else t&&Ho(e,t)},ol=(e,t,n)=>{let{vnode:i,slots:r}=e,o=!0,s=X;if(i.shapeFlag&32){let a=t._;a?n&&a===1?o=!1:$o(r,t,n):(o=!t.$stable,Fo(t,r)),s=t}else t&&(Ho(e,t),s={default:1});if(o)for(let a in r)!br(a)&&s[a]==null&&delete r[a]};function sl(){let e=[]}var Pe=_l;function Bo(e){return al(e)}function al(e,t){sl();let n=gn();n.__VUE__=!0;let{insert:i,remove:r,patchProp:o,createElement:s,createText:a,createComment:l,setText:g,setElementText:h,parentNode:v,nextSibling:b,setScopeId:N=We,insertStaticContent:p}=e,C=(u,d,f,y=null,c=null,x=null,_=void 0,k=null,S=!!d.dynamicChildren)=>{if(u===d)return;u&&!jt(u,d)&&(y=mt(u),ve(u,c,x,!0),u=null),d.patchFlag===-2&&(S=!1,d.dynamicChildren=null);let{type:O,ref:L,shapeFlag:T}=d;switch(O){case ki:R(u,d,f,y);break;case ke:B(u,d,f,y);break;case Vn:u==null&&V(d,f,y,_);break;case K:ne(u,d,f,y,c,x,_,k,S);break;default:T&1?j(u,d,f,y,c,x,_,k,S):T&6?pe(u,d,f,y,c,x,_,k,S):(T&64||T&128)&&O.process(u,d,f,y,c,x,_,k,S,je)}L!=null&&c?Sn(L,u&&u.ref,x,d||u,!d):L==null&&u&&u.ref!=null&&Sn(u.ref,null,x,u,!0)},R=(u,d,f,y)=>{if(u==null)i(d.el=a(d.children),f,y);else{let c=d.el=u.el;d.children!==u.children&&g(c,d.children)}},B=(u,d,f,y)=>{u==null?i(d.el=l(d.children||""),f,y):d.el=u.el},V=(u,d,f,y)=>{[u.el,u.anchor]=p(u.children,d,f,y,u.el,u.anchor)},F=(u,d,f,y)=>{if(d.children!==u.children){let c=b(u.anchor);A(u),[d.el,d.anchor]=p(d.children,f,c,y)}else d.el=u.el,d.anchor=u.anchor},M=({el:u,anchor:d},f,y)=>{let c;for(;u&&u!==d;)c=b(u),i(u,f,y),u=c;i(d,f,y)},A=({el:u,anchor:d})=>{let f;for(;u&&u!==d;)f=b(u),r(u),u=f;r(d)},j=(u,d,f,y,c,x,_,k,S)=>{d.type==="svg"?_="svg":d.type==="math"&&(_="mathml"),u==null?me(d,f,y,c,x,_,k,S):ie(u,d,c,x,_,k,S)},me=(u,d,f,y,c,x,_,k)=>{let S,O,{props:L,shapeFlag:T,transition:P,dirs:$}=u;if(S=u.el=s(u.type,x,L&&L.is,L),T&8?h(S,u.children):T&16&&H(u.children,S,null,y,c,ar(u,x),_,k),$&&zt(u,null,y,"created"),ae(S,u,u.scopeId,_,y),L){for(let re in L)re!=="value"&&!Jt(re)&&o(S,re,null,L[re],x,y);"value"in L&&o(S,"value",null,L.value,x),(O=L.onVnodeBeforeMount)&&at(O,y,u)}$&&zt(u,null,y,"beforeMount");let Y=ll(c,P);Y&&P.beforeEnter(S),i(S,d,f),((O=L&&L.onVnodeMounted)||Y||$)&&Pe(()=>{O&&at(O,y,u),Y&&P.enter(S),$&&zt(u,null,y,"mounted")},c)},ae=(u,d,f,y,c)=>{if(f&&N(u,f),y)for(let x=0;x<y.length;x++)N(u,y[x]);if(c){let x=c.subTree;if(d===x||jo(x.type)&&(x.ssContent===d||x.ssFallback===d)){let _=c.vnode;ae(u,_,_.scopeId,_.slotScopeIds,c.parent)}}},H=(u,d,f,y,c,x,_,k,S=0)=>{for(let O=S;O<u.length;O++){let L=u[O]=k?Dt(u[O]):ct(u[O]);C(null,L,d,f,y,c,x,_,k)}},ie=(u,d,f,y,c,x,_)=>{let k=d.el=u.el,{patchFlag:S,dynamicChildren:O,dirs:L}=d;S|=u.patchFlag&16;let T=u.props||X,P=d.props||X,$;if(f&&Ut(f,!1),($=P.onVnodeBeforeUpdate)&&at($,f,d,u),L&&zt(d,u,f,"beforeUpdate"),f&&Ut(f,!0),(T.innerHTML&&P.innerHTML==null||T.textContent&&P.textContent==null)&&h(k,""),O?Q(u.dynamicChildren,O,k,f,y,ar(d,c),x):_||Se(u,d,k,null,f,y,ar(d,c),x,!1),S>0){if(S&16)D(k,T,P,f,c);else if(S&2&&T.class!==P.class&&o(k,"class",null,P.class,c),S&4&&o(k,"style",T.style,P.style,c),S&8){let Y=d.dynamicProps;for(let re=0;re<Y.length;re++){let ee=Y[re],Te=T[ee],we=P[ee];(we!==Te||ee==="value")&&o(k,ee,Te,we,c,f)}}S&1&&u.children!==d.children&&h(k,d.children)}else!_&&O==null&&D(k,T,P,f,c);(($=P.onVnodeUpdated)||L)&&Pe(()=>{$&&at($,f,d,u),L&&zt(d,u,f,"updated")},y)},Q=(u,d,f,y,c,x,_)=>{for(let k=0;k<d.length;k++){let S=u[k],O=d[k],L=S.el&&(S.type===K||!jt(S,O)||S.shapeFlag&198)?v(S.el):f;C(S,O,L,null,y,c,x,_,!0)}},D=(u,d,f,y,c)=>{if(d!==f){if(d!==X)for(let x in d)!Jt(x)&&!(x in f)&&o(u,x,d[x],null,c,y);for(let x in f){if(Jt(x))continue;let _=f[x],k=d[x];_!==k&&x!=="value"&&o(u,x,k,_,c,y)}"value"in f&&o(u,"value",d.value,f.value,c)}},ne=(u,d,f,y,c,x,_,k,S)=>{let O=d.el=u?u.el:a(""),L=d.anchor=u?u.anchor:a(""),{patchFlag:T,dynamicChildren:P,slotScopeIds:$}=d;$&&(k=k?k.concat($):$),u==null?(i(O,f,y),i(L,f,y),H(d.children||[],f,L,c,x,_,k,S)):T>0&&T&64&&P&&u.dynamicChildren?(Q(u.dynamicChildren,P,f,c,x,_,k),(d.key!=null||c&&d===c.subTree)&&zo(u,d,!0)):Se(u,d,f,L,c,x,_,k,S)},pe=(u,d,f,y,c,x,_,k,S)=>{d.slotScopeIds=k,u==null?d.shapeFlag&512?c.ctx.activate(d,f,y,_,S):Ee(d,f,y,c,x,_,S):ze(u,d,S)},Ee=(u,d,f,y,c,x,_)=>{let k=u.component=Ol(u,y,c);if(mr(u)&&(k.ctx.renderer=je),Sl(k,!1,_),k.asyncDep){if(c&&c.registerDep(k,Oe,_),!u.el){let S=k.subTree=z(ke);B(null,S,d,f),u.placeholder=S.el}}else Oe(k,u,d,f,c,x,_)},ze=(u,d,f)=>{let y=d.component=u.component;if(vl(u,d,f))if(y.asyncDep&&!y.asyncResolved){ft(y,d,f);return}else y.next=d,y.update();else d.el=u.el,y.vnode=d},Oe=(u,d,f,y,c,x,_)=>{let k=()=>{if(u.isMounted){let{next:T,bu:P,u:$,parent:Y,vnode:re}=u;{let Me=Uo(u);if(Me){T&&(T.el=re.el,ft(u,T,_)),Me.asyncDep.then(()=>{u.isUnmounted||k()});return}}let ee=T,Te;Ut(u,!1),T?(T.el=re.el,ft(u,T,_)):T=re,P&&Xt(P),(Te=T.props&&T.props.onVnodeBeforeUpdate)&&at(Te,Y,T,re),Ut(u,!0);let we=lr(u),Ke=u.subTree;u.subTree=we,C(Ke,we,v(Ke.el),mt(Ke),u,c,x),T.el=we.el,ee===null&&yl(u,we.el),$&&Pe($,c),(Te=T.props&&T.props.onVnodeUpdated)&&Pe(()=>at(Te,Y,T,re),c)}else{let T,{el:P,props:$}=d,{bm:Y,m:re,parent:ee,root:Te,type:we}=u,Ke=Tn(d);if(Ut(u,!1),Y&&Xt(Y),!Ke&&(T=$&&$.onVnodeBeforeMount)&&at(T,ee,d),Ut(u,!0),P&&tt){let Me=()=>{u.subTree=lr(u),tt(P,u.subTree,u,c,null)};Ke&&we.__asyncHydrate?we.__asyncHydrate(P,u,Me):Me()}else{Te.ce&&Te.ce._def.shadowRoot!==!1&&Te.ce._injectChildStyle(we);let Me=u.subTree=lr(u);C(null,Me,f,y,u,c,x),d.el=Me.el}if(re&&Pe(re,c),!Ke&&(T=$&&$.onVnodeMounted)){let Me=d;Pe(()=>at(T,ee,Me),c)}(d.shapeFlag&256||ee&&Tn(ee.vnode)&&ee.vnode.shapeFlag&256)&&u.a&&Pe(u.a,c),u.isMounted=!0,d=f=y=null}};u.scope.on();let S=u.effect=new en(k);u.scope.off();let O=u.update=S.run.bind(S),L=u.job=S.runIfDirty.bind(S);L.i=u,L.id=u.uid,S.scheduler=()=>fr(L),Ut(u,!0),O()},ft=(u,d,f)=>{d.component=u;let y=u.vnode.props;u.vnode=d,u.next=null,tl(u,d.props,y,f),ol(u,d.children,f),vt(),uo(u),yt()},Se=(u,d,f,y,c,x,_,k,S=!1)=>{let O=u&&u.children,L=u?u.shapeFlag:0,T=d.children,{patchFlag:P,shapeFlag:$}=d;if(P>0){if(P&128){Ue(O,T,f,y,c,x,_,k,S);return}else if(P&256){Ot(O,T,f,y,c,x,_,k,S);return}}$&8?(L&16&&pt(O,c,x),T!==O&&h(f,T)):L&16?$&16?Ue(O,T,f,y,c,x,_,k,S):pt(O,c,x,!0):(L&8&&h(f,""),$&16&&H(T,f,y,c,x,_,k,S))},Ot=(u,d,f,y,c,x,_,k,S)=>{u=u||Ft,d=d||Ft;let O=u.length,L=d.length,T=Math.min(O,L),P;for(P=0;P<T;P++){let $=d[P]=S?Dt(d[P]):ct(d[P]);C(u[P],$,f,null,c,x,_,k,S)}O>L?pt(u,c,x,!0,!1,T):H(d,f,y,c,x,_,k,S,T)},Ue=(u,d,f,y,c,x,_,k,S)=>{let O=0,L=d.length,T=u.length-1,P=L-1;for(;O<=T&&O<=P;){let $=u[O],Y=d[O]=S?Dt(d[O]):ct(d[O]);if(jt($,Y))C($,Y,f,null,c,x,_,k,S);else break;O++}for(;O<=T&&O<=P;){let $=u[T],Y=d[P]=S?Dt(d[P]):ct(d[P]);if(jt($,Y))C($,Y,f,null,c,x,_,k,S);else break;T--,P--}if(O>T){if(O<=P){let $=P+1,Y=$<L?d[$].el:y;for(;O<=P;)C(null,d[O]=S?Dt(d[O]):ct(d[O]),f,Y,c,x,_,k,S),O++}}else if(O>P)for(;O<=T;)ve(u[O],c,x,!0),O++;else{let $=O,Y=O,re=new Map;for(O=Y;O<=P;O++){let Re=d[O]=S?Dt(d[O]):ct(d[O]);Re.key!=null&&re.set(Re.key,O)}let ee,Te=0,we=P-Y+1,Ke=!1,Me=0,fn=new Array(we);for(O=0;O<we;O++)fn[O]=0;for(O=$;O<=T;O++){let Re=u[O];if(Te>=we){ve(Re,c,x,!0);continue}let nt;if(Re.key!=null)nt=re.get(Re.key);else for(ee=Y;ee<=P;ee++)if(fn[ee-Y]===0&&jt(Re,d[ee])){nt=ee;break}nt===void 0?ve(Re,c,x,!0):(fn[nt-Y]=O+1,nt>=Me?Me=nt:Ke=!0,C(Re,d[nt],f,null,c,x,_,k,S),Te++)}let Fr=Ke?cl(fn):Ft;for(ee=Fr.length-1,O=we-1;O>=0;O--){let Re=Y+O,nt=d[Re],Hr=d[Re+1],$r=Re+1<L?Hr.el||Hr.placeholder:y;fn[O]===0?C(null,nt,f,$r,c,x,_,k,S):Ke&&(ee<0||O!==Fr[ee]?Ie(nt,f,$r,2):ee--)}}},Ie=(u,d,f,y,c=null)=>{let{el:x,type:_,transition:k,children:S,shapeFlag:O}=u;if(O&6){Ie(u.component.subTree,d,f,y);return}if(O&128){u.suspense.move(d,f,y);return}if(O&64){_.move(u,d,f,je);return}if(_===K){i(x,d,f);for(let T=0;T<S.length;T++)Ie(S[T],d,f,y);i(u.anchor,d,f);return}if(_===Vn){M(u,d,f);return}if(y!==2&&O&1&&k)if(y===0)k.beforeEnter(x),i(x,d,f),Pe(()=>k.enter(x),c);else{let{leave:T,delayLeave:P,afterLeave:$}=k,Y=()=>{u.ctx.isUnmounted?r(x):i(x,d,f)},re=()=>{x._isLeaving&&x[_t](!0),T(x,()=>{Y(),$&&$()})};P?P(x,Y,re):re()}else i(x,d,f)},ve=(u,d,f,y=!1,c=!1)=>{let{type:x,props:_,ref:k,children:S,dynamicChildren:O,shapeFlag:L,patchFlag:T,dirs:P,cacheIndex:$}=u;if(T===-2&&(c=!1),k!=null&&(vt(),Sn(k,null,f,u,!0),yt()),$!=null&&(d.renderCache[$]=void 0),L&256){d.ctx.deactivate(u);return}let Y=L&1&&P,re=!Tn(u),ee;if(re&&(ee=_&&_.onVnodeBeforeUnmount)&&at(ee,d,u),L&6)Ae(u.component,f,y);else{if(L&128){u.suspense.unmount(f,y);return}Y&&zt(u,null,d,"beforeUnmount"),L&64?u.type.remove(u,d,f,je,y):O&&!O.hasOnce&&(x!==K||T>0&&T&64)?pt(O,d,f,!1,!0):(x===K&&T&384||!c&&L&16)&&pt(S,d,f),y&&ht(u)}(re&&(ee=_&&_.onVnodeUnmounted)||Y)&&Pe(()=>{ee&&at(ee,d,u),Y&&zt(u,null,d,"unmounted")},f)},ht=u=>{let{type:d,el:f,anchor:y,transition:c}=u;if(d===K){Lt(f,y);return}if(d===Vn){A(u);return}let x=()=>{r(f),c&&!c.persisted&&c.afterLeave&&c.afterLeave()};if(u.shapeFlag&1&&c&&!c.persisted){let{leave:_,delayLeave:k}=c,S=()=>_(f,x);k?k(u.el,x,S):S()}else x()},Lt=(u,d)=>{let f;for(;u!==d;)f=b(u),r(u),u=f;r(d)},Ae=(u,d,f)=>{let{bum:y,scope:c,job:x,subTree:_,um:k,m:S,a:O}=u;mo(S),mo(O),y&&Xt(y),c.stop(),x&&(x.flags|=8,ve(_,u,d,f)),k&&Pe(k,d),Pe(()=>{u.isUnmounted=!0},d)},pt=(u,d,f,y=!1,c=!1,x=0)=>{for(let _=x;_<u.length;_++)ve(u[_],d,f,y,c)},mt=u=>{if(u.shapeFlag&6)return mt(u.component.subTree);if(u.shapeFlag&128)return u.suspense.next();let d=b(u.anchor||u.el),f=d&&d[za];return f?b(f):d},It=!1,Yt=(u,d,f)=>{u==null?d._vnode&&ve(d._vnode,null,null,!0):C(d._vnode||null,u,d,null,null,null,f),d._vnode=u,It||(It=!0,uo(),No(),It=!1)},je={p:C,um:ve,m:Ie,r:ht,mt:Ee,mc:H,pc:Se,pbc:Q,n:mt,o:e},qe,tt;return t&&([qe,tt]=t(je)),{render:Yt,hydrate:qe,createApp:Xa(Yt,qe)}}function ar({type:e,props:t},n){return n==="svg"&&e==="foreignObject"||n==="mathml"&&e==="annotation-xml"&&t&&t.encoding&&t.encoding.includes("html")?void 0:n}function Ut({effect:e,job:t},n){n?(e.flags|=32,t.flags|=4):(e.flags&=-33,t.flags&=-5)}function ll(e,t){return(!e||e&&!e.pendingBranch)&&t&&!t.persisted}function zo(e,t,n=!1){let i=e.children,r=t.children;if(U(i)&&U(r))for(let o=0;o<i.length;o++){let s=i[o],a=r[o];a.shapeFlag&1&&!a.dynamicChildren&&((a.patchFlag<=0||a.patchFlag===32)&&(a=r[o]=Dt(r[o]),a.el=s.el),!n&&a.patchFlag!==-2&&zo(s,a)),a.type===ki&&a.patchFlag!==-1&&(a.el=s.el),a.type===ke&&!a.el&&(a.el=s.el)}}function cl(e){let t=e.slice(),n=[0],i,r,o,s,a,l=e.length;for(i=0;i<l;i++){let g=e[i];if(g!==0){if(r=n[n.length-1],e[r]<g){t[i]=r,n.push(i);continue}for(o=0,s=n.length-1;o<s;)a=o+s>>1,e[n[a]]<g?o=a+1:s=a;g<e[n[o]]&&(o>0&&(t[i]=n[o-1]),n[o]=i)}}for(o=n.length,s=n[o-1];o-- >0;)n[o]=s,s=t[s];return n}function Uo(e){let t=e.subTree.component;if(t)return t.asyncDep&&!t.asyncResolved?t:Uo(t)}function mo(e){if(e)for(let t=0;t<e.length;t++)e[t].flags|=8}var ul=Symbol.for("v-scx"),dl=()=>{{let e=Qa(ul);return e}};function vr(e,t,n){return fl(e,t,n)}function fl(e,t,n=X){let{immediate:i,deep:r,flush:o,once:s}=n,a=xe({},n),l=t&&i||!t&&o!=="post",g;if(Pn){if(o==="sync"){let N=dl();g=N.__watcherHandles||(N.__watcherHandles=[])}else if(!l){let N=()=>{};return N.stop=We,N.resume=We,N.pause=We,N}}let h=At;a.call=(N,p,C)=>Je(N,h,p,C);let v=!1;o==="post"?a.scheduler=N=>{Pe(N,h&&h.suspense)}:o!=="sync"&&(v=!0,a.scheduler=(N,p)=>{p?N():fr(N)}),a.augmentJob=N=>{t&&(N.flags|=4),v&&(N.flags|=2,h&&(N.id=h.uid,N.i=h))};let b=co(e,t,a);return Pn&&(g?g.push(b):l&&b()),b}var hl=(e,t)=>t==="modelValue"||t==="model-value"?e.modelModifiers:e[`${t}Modifiers`]||e[`${Fe(t)}Modifiers`]||e[`${bt(t)}Modifiers`];function pl(e,t,...n){if(e.isUnmounted)return;let i=e.vnode.props||X,r=n,o=t.startsWith("update:"),s=o&&hl(i,t.slice(7));s&&(s.trim&&(r=n.map(h=>ue(h)?h.trim():h)),s.number&&(r=n.map(bn)));let a,l=i[a=mn(t)]||i[a=mn(Fe(t))];!l&&o&&(l=i[a=mn(bt(t))]),l&&Je(l,e,6,r);let g=i[a+"Once"];if(g){if(!e.emitted)e.emitted={};else if(e.emitted[a])return;e.emitted[a]=!0,Je(g,e,6,r)}}function ml(e,t,n=!1){let i=t.emitsCache,r=i.get(e);if(r!==void 0)return r;let o=e.emits,s={};return!o&&!!1?(se(e)&&i.set(e,null),null):(U(o)?o.forEach(l=>s[l]=null):xe(s,o),se(e)&&i.set(e,s),s)}function Ni(e,t){return!e||!Zt(t)?!1:(t=t.slice(2).replace(/Once$/,""),Z(e,t[0].toLowerCase()+t.slice(1))||Z(e,bt(t))||Z(e,t))}function lr(e){let{type:t,vnode:n,proxy:i,withProxy:r,propsOptions:[o],slots:s,attrs:a,emit:l,render:g,renderCache:h,props:v,data:b,setupState:N,ctx:p,inheritAttrs:C}=e,R=bi(e),B,V;try{if(n.shapeFlag&4){let A=r||i,j=A;B=ct(g.call(j,A,h,v,N,b,p)),V=a}else{let A=t;B=ct(A.length>1?A(v,{attrs:a,slots:s,emit:l}):A(v,null)),V=t.props?a:bl(a)}}catch(A){An.length=0,xi(A,e,1),B=z(ke)}let F=B,M;if(V&&C!==!1){let A=Object.keys(V),{shapeFlag:j}=F;A.length&&j&7&&(o&&A.some(hn)&&(V=gl(V,o)),F=Vt(F,V,!1,!0))}return n.dirs&&(F=Vt(F,null,!1,!0),F.dirs=F.dirs?F.dirs.concat(n.dirs):n.dirs),n.transition&&on(F,n.transition),B=F,bi(R),B}var bl=e=>{let t;for(let n in e)(n==="class"||n==="style"||Zt(n))&&((t||(t={}))[n]=e[n]);return t},gl=(e,t)=>{let n={};for(let i in e)(!hn(i)||!(i.slice(9)in t))&&(n[i]=e[i]);return n};function vl(e,t,n){let{props:i,children:r,component:o}=e,{props:s,children:a,patchFlag:l}=t,g=o.emitsOptions;if(t.dirs||t.transition)return!0;if(n&&l>=0){if(l&1024)return!0;if(l&16)return i?bo(i,s,g):!!s;if(l&8){let h=t.dynamicProps;for(let v=0;v<h.length;v++){let b=h[v];if(s[b]!==i[b]&&!Ni(g,b))return!0}}}else return(r||a)&&(!a||!a.$stable)?!0:i===s?!1:i?s?bo(i,s,g):!0:!!s;return!1}function bo(e,t,n){let i=Object.keys(t);if(i.length!==Object.keys(e).length)return!0;for(let r=0;r<i.length;r++){let o=i[r];if(t[o]!==e[o]&&!Ni(n,o))return!0}return!1}function yl({vnode:e,parent:t},n){for(;t;){let i=t.subTree;if(i.suspense&&i.suspense.activeBranch===e&&(i.el=e.el),i===e)(e=t.vnode).el=n,t=t.parent;else break}}var jo=e=>e.__isSuspense;function _l(e,t){t&&t.pendingBranch?U(e)?t.effects.push(...e):t.effects.push(e):Eo(e)}var K=Symbol.for("v-fgt"),ki=Symbol.for("v-txt"),ke=Symbol.for("v-cmt"),Vn=Symbol.for("v-stc"),An=[],Le=null;function w(e=!1){An.push(Le=e?null:[])}function wl(){An.pop(),Le=An[An.length-1]||null}var Rn=1;function yi(e,t=!1){Rn+=e,e<0&&Le&&t&&(Le.hasOnce=!0)}function qo(e){return e.dynamicChildren=Rn>0?Le||Ft:null,wl(),Rn>0&&Le&&Le.push(e),e}function E(e,t,n,i,r,o){return qo(m(e,t,n,i,r,o,!0))}function Rt(e,t,n,i,r){return qo(z(e,t,n,i,r,!0))}function _i(e){return e?e.__v_isVNode===!0:!1}function jt(e,t){return e.type===t.type&&e.key===t.key}var Ko=({key:e})=>e??null,pi=({ref:e,ref_key:t,ref_for:n})=>(typeof e=="number"&&(e=""+e),e!=null?ue(e)||_e(e)||J(e)?{i:Be,r:e,k:t,f:!!n}:e:null);function m(e,t=null,n=null,i=0,r=null,o=e===K?0:1,s=!1,a=!1){let l={__v_isVNode:!0,__v_skip:!0,type:e,props:t,key:t&&Ko(t),ref:t&&pi(t),scopeId:Co,slotScopeIds:null,children:n,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:o,patchFlag:i,dynamicProps:r,dynamicChildren:null,appContext:null,ctx:Be};return a?(yr(l,n),o&128&&e.normalize(l)):n&&(l.shapeFlag|=ue(n)?8:16),Rn>0&&!s&&Le&&(l.patchFlag>0||o&6)&&l.patchFlag!==32&&Le.push(l),l}var z=xl;function xl(e,t=null,n=null,i=0,r=null,o=!1){if((!e||e===Ga)&&(e=ke),_i(e)){let a=Vt(e,t,!0);return n&&yr(a,n),Rn>0&&!o&&Le&&(a.shapeFlag&6?Le[Le.indexOf(e)]=a:Le.push(a)),a.patchFlag=-2,a}if(Al(e)&&(e=e.__vccOpts),t){t=El(t);let{class:a,style:l}=t;a&&!ue(a)&&(t.class=ce(a)),se(l)&&(On(l)&&!U(l)&&(l=xe({},l)),t.style=He(l))}let s=ue(e)?1:jo(e)?128:Oo(e)?64:se(e)?4:J(e)?2:0;return m(e,t,n,i,r,s,o,!0)}function El(e){return e?On(e)||Lo(e)?xe({},e):e:null}function Vt(e,t,n=!1,i=!1){let{props:r,ref:o,patchFlag:s,children:a,transition:l}=e,g=t?Nl(r||{},t):r,h={__v_isVNode:!0,__v_skip:!0,type:e.type,props:g,key:g&&Ko(g),ref:t&&t.ref?n&&o?U(o)?o.concat(pi(t)):[o,pi(t)]:pi(t):o,scopeId:e.scopeId,slotScopeIds:e.slotScopeIds,children:a,target:e.target,targetStart:e.targetStart,targetAnchor:e.targetAnchor,staticCount:e.staticCount,shapeFlag:e.shapeFlag,patchFlag:t&&e.type!==K?s===-1?16:s|16:s,dynamicProps:e.dynamicProps,dynamicChildren:e.dynamicChildren,appContext:e.appContext,dirs:e.dirs,transition:l,component:e.component,suspense:e.suspense,ssContent:e.ssContent&&Vt(e.ssContent),ssFallback:e.ssFallback&&Vt(e.ssFallback),placeholder:e.placeholder,el:e.el,anchor:e.anchor,ctx:e.ctx,ce:e.ce};return l&&i&&on(h,l.clone(h)),h}function ut(e=" ",t=0){return z(ki,null,e,t)}function Fn(e,t){let n=z(Vn,null,e);return n.staticCount=t,n}function W(e="",t=!1){return t?(w(),Rt(ke,null,e)):z(ke,null,e)}function ct(e){return e==null||typeof e=="boolean"?z(ke):U(e)?z(K,null,e.slice()):_i(e)?Dt(e):z(ki,null,String(e))}function Dt(e){return e.el===null&&e.patchFlag!==-1||e.memo?e:Vt(e)}function yr(e,t){let n=0,{shapeFlag:i}=e;if(t==null)t=null;else if(U(t))n=16;else if(typeof t=="object")if(i&65){let r=t.default;r&&(r._c&&(r._d=!1),yr(e,r()),r._c&&(r._d=!0));return}else{n=32;let r=t._;!r&&!Lo(t)?t._ctx=Be:r===3&&Be&&(Be.slots._===1?t._=1:(t._=2,e.patchFlag|=1024))}else J(t)?(t={default:t,_ctx:Be},n=32):(t=String(t),i&64?(n=16,t=[ut(t)]):n=8);e.children=t,e.shapeFlag|=n}function Nl(...e){let t={};for(let n=0;n<e.length;n++){let i=e[n];for(let r in i)if(r==="class")t.class!==i.class&&(t.class=ce([t.class,i.class]));else if(r==="style")t.style=He([t.style,i.style]);else if(Zt(r)){let o=t[r],s=i[r];s&&o!==s&&!(U(o)&&o.includes(s))&&(t[r]=o?[].concat(o,s):s)}else r!==""&&(t[r]=i[r])}return t}function at(e,t,n,i=null){Je(e,t,7,[n,i])}var kl=Mo(),Cl=0;function Ol(e,t,n){let i=e.type,r=(t?t.appContext:e.appContext)||kl,o={uid:Cl++,vnode:e,type:i,parent:t,appContext:r,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new wn(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:t?t.provides:Object.create(r.provides),ids:t?t.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:nl(i,r),emitsOptions:ml(i,r),emit:null,emitted:null,propsDefaults:X,inheritAttrs:i.inheritAttrs,ctx:X,data:X,props:X,attrs:X,slots:X,refs:X,setupState:X,setupContext:null,suspense:n,suspenseId:n?n.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return o.ctx={_:o},o.root=t?t.root:o,o.emit=pl.bind(null,o),e.ce&&e.ce(o),o}var At=null,_r=()=>At||Be,wi,dr;{let e=gn(),t=(n,i)=>{let r;return(r=e[n])||(r=e[n]=[]),r.push(i),o=>{r.length>1?r.forEach(s=>s(o)):r[0](o)}};wi=t("__VUE_INSTANCE_SETTERS__",n=>At=n),dr=t("__VUE_SSR_SETTERS__",n=>Pn=n)}var wr=e=>{let t=At;return wi(e),e.scope.on(),()=>{e.scope.off(),wi(t)}},go=()=>{At&&At.scope.off(),wi(null)};function Wo(e){return e.vnode.shapeFlag&4}var Pn=!1;function Sl(e,t=!1,n=!1){t&&dr(t);let{props:i,children:r}=e.vnode,o=Wo(e);el(e,i,o,t),rl(e,r,n||t);let s=o?Tl(e,t):void 0;return t&&dr(!1),s}function Tl(e,t){var n;let i=e.type;e.accessCache=Object.create(null),e.proxy=new Proxy(e.ctx,Za);let{setup:r}=i;if(r){vt();let o=e.setupContext=r.length>1?Vl(e):null,s=wr(e),a=Ln(r,e,0,[e.props,o]),l=Fi(a);if(yt(),s(),(l||e.sp)&&!Tn(e)&&ja(e),l){if(a.then(go,go),t)return a.then(g=>{vo(e,g,t)}).catch(g=>{xi(g,e,0)});e.asyncDep=a}else vo(e,a,t)}else Yo(e,t)}function vo(e,t,n){J(t)?e.type.__ssrInlineRender?e.ssrRender=t:e.render=t:se(t)&&(e.setupState=fi(t)),Yo(e,n)}var yo,_o;function Yo(e,t,n){let i=e.type;if(!e.render){if(!t&&yo&&!i.render){let r=i.template||!1;if(r){let{isCustomElement:o,compilerOptions:s}=e.appContext.config,{delimiters:a,compilerOptions:l}=i,g=xe(xe({isCustomElement:o,delimiters:a},s),l);i.render=yo(r,g)}}e.render=i.render||We,_o&&_o(e)}}var Dl={get(e,t){return ye(e,"get",""),e[t]}};function Vl(e){let t=n=>{e.exposed=n||{}};return{attrs:new Proxy(e.attrs,Dl),slots:e.slots,emit:e.emit,expose:t}}function Ci(e){return e.exposed?e.exposeProxy||(e.exposeProxy=new Proxy(fi(rr(e.exposed)),{get(t,n){if(n in t)return t[n];if(n in Dn)return Dn[n](e)},has(t,n){return n in t||n in Dn}})):e.proxy}function Al(e){return J(e)&&"__vccOpts"in e}var fe=(e,t)=>ao(e,t,Pn);function Go(e,t,n){try{yi(-1);let i=arguments.length;return i===2?se(t)&&!U(t)?_i(t)?z(e,null,[t]):z(e,t):z(e,null,t):(i>3?n=Array.prototype.slice.call(arguments,2):i===3&&_i(n)&&(n=[n]),z(e,t,n))}finally{yi(1)}}var Ml="3.5.22";/**
* @vue/runtime-dom v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/var Cr,Zo=typeof window<"u"&&window.trustedTypes;if(Zo)try{Cr=Zo.createPolicy("vue",{createHTML:e=>e})}catch{}var bs=Cr?e=>Cr.createHTML(e):e=>e,Rl="http://www.w3.org/2000/svg",Pl="http://www.w3.org/1998/Math/MathML",Et=typeof document<"u"?document:null,Jo=Et&&Et.createElement("template"),Ll={insert:(e,t,n)=>{t.insertBefore(e,n||null)},remove:e=>{let t=e.parentNode;t&&t.removeChild(e)},createElement:(e,t,n,i)=>{let r=t==="svg"?Et.createElementNS(Rl,e):t==="mathml"?Et.createElementNS(Pl,e):n?Et.createElement(e,{is:n}):Et.createElement(e);return e==="select"&&i&&i.multiple!=null&&r.setAttribute("multiple",i.multiple),r},createText:e=>Et.createTextNode(e),createComment:e=>Et.createComment(e),setText:(e,t)=>{e.nodeValue=t},setElementText:(e,t)=>{e.textContent=t},parentNode:e=>e.parentNode,nextSibling:e=>e.nextSibling,querySelector:e=>Et.querySelector(e),setScopeId(e,t){e.setAttribute(t,"")},insertStaticContent(e,t,n,i,r,o){let s=n?n.previousSibling:t.lastChild;if(r&&(r===o||r.nextSibling))for(;t.insertBefore(r.cloneNode(!0),n),!(r===o||!(r=r.nextSibling)););else{Jo.innerHTML=bs(i==="svg"?`<svg>${e}</svg>`:i==="mathml"?`<math>${e}</math>`:e);let a=Jo.content;if(i==="svg"||i==="mathml"){let l=a.firstChild;for(;l.firstChild;)a.appendChild(l.firstChild);a.removeChild(l)}t.insertBefore(a,n)}return[s?s.nextSibling:t.firstChild,n?n.previousSibling:t.lastChild]}},Pt="transition",Hn="animation",$n=Symbol("_vtc"),gs={name:String,type:String,css:{type:Boolean,default:!0},duration:[String,Number,Object],enterFromClass:String,enterActiveClass:String,enterToClass:String,appearFromClass:String,appearActiveClass:String,appearToClass:String,leaveFromClass:String,leaveActiveClass:String,leaveToClass:String},Il=xe({},hr,gs),Fl=e=>(e.displayName="Transition",e.props=Il,e),Wt=Fl((e,{slots:t})=>Go(Vo,Hl(e),t)),qt=(e,t=[])=>{U(e)?e.forEach(n=>n(...t)):e&&e(...t)},Xo=e=>e?U(e)?e.some(t=>t.length>1):e.length>1:!1;function Hl(e){let t={};for(let D in e)D in gs||(t[D]=e[D]);if(e.css===!1)return t;let{name:n="v",type:i,duration:r,enterFromClass:o=`${n}-enter-from`,enterActiveClass:s=`${n}-enter-active`,enterToClass:a=`${n}-enter-to`,appearFromClass:l=o,appearActiveClass:g=s,appearToClass:h=a,leaveFromClass:v=`${n}-leave-from`,leaveActiveClass:b=`${n}-leave-active`,leaveToClass:N=`${n}-leave-to`}=e,p=$l(r),C=p&&p[0],R=p&&p[1],{onBeforeEnter:B,onEnter:V,onEnterCancelled:F,onLeave:M,onLeaveCancelled:A,onBeforeAppear:j=B,onAppear:me=V,onAppearCancelled:ae=F}=t,H=(D,ne,pe,Ee)=>{D._enterCancelled=Ee,Kt(D,ne?h:a),Kt(D,ne?g:s),pe&&pe()},ie=(D,ne)=>{D._isLeaving=!1,Kt(D,v),Kt(D,N),Kt(D,b),ne&&ne()},Q=D=>(ne,pe)=>{let Ee=D?me:V,ze=()=>H(ne,D,pe);qt(Ee,[ne,ze]),Qo(()=>{Kt(ne,D?l:o),xt(ne,D?h:a),Xo(Ee)||es(ne,i,C,ze)})};return xe(t,{onBeforeEnter(D){qt(B,[D]),xt(D,o),xt(D,s)},onBeforeAppear(D){qt(j,[D]),xt(D,l),xt(D,g)},onEnter:Q(!1),onAppear:Q(!0),onLeave(D,ne){D._isLeaving=!0;let pe=()=>ie(D,ne);xt(D,v),D._enterCancelled?(xt(D,b),is(D)):(is(D),xt(D,b)),Qo(()=>{D._isLeaving&&(Kt(D,v),xt(D,N),Xo(M)||es(D,i,R,pe))}),qt(M,[D,pe])},onEnterCancelled(D){H(D,!1,void 0,!0),qt(F,[D])},onAppearCancelled(D){H(D,!0,void 0,!0),qt(ae,[D])},onLeaveCancelled(D){ie(D),qt(A,[D])}})}function $l(e){if(e==null)return null;if(se(e))return[xr(e.enter),xr(e.leave)];{let t=xr(e);return[t,t]}}function xr(e){return $i(e)}function xt(e,t){t.split(/\s+/).forEach(n=>n&&e.classList.add(n)),(e[$n]||(e[$n]=new Set)).add(t)}function Kt(e,t){t.split(/\s+/).forEach(i=>i&&e.classList.remove(i));let n=e[$n];n&&(n.delete(t),n.size||(e[$n]=void 0))}function Qo(e){requestAnimationFrame(()=>{requestAnimationFrame(e)})}var Bl=0;function es(e,t,n,i){let r=e._endId=++Bl,o=()=>{r===e._endId&&i()};if(n!=null)return setTimeout(o,n);let{type:s,timeout:a,propCount:l}=zl(e,t);if(!s)return i();let g=s+"end",h=0,v=()=>{e.removeEventListener(g,b),o()},b=N=>{N.target===e&&++h>=l&&v()};setTimeout(()=>{h<l&&v()},a+1),e.addEventListener(g,b)}function zl(e,t){let n=window.getComputedStyle(e),i=p=>(n[p]||"").split(", "),r=i(`${Pt}Delay`),o=i(`${Pt}Duration`),s=ts(r,o),a=i(`${Hn}Delay`),l=i(`${Hn}Duration`),g=ts(a,l),h=null,v=0,b=0;t===Pt?s>0&&(h=Pt,v=s,b=o.length):t===Hn?g>0&&(h=Hn,v=g,b=l.length):(v=Math.max(s,g),h=v>0?s>g?Pt:Hn:null,b=h?h===Pt?o.length:l.length:0);let N=h===Pt&&/\b(?:transform|all)(?:,|$)/.test(i(`${Pt}Property`).toString());return{type:h,timeout:v,propCount:b,hasTransform:N}}function ts(e,t){for(;e.length<t.length;)e=e.concat(e);return Math.max(...t.map((n,i)=>ns(n)+ns(e[i])))}function ns(e){return e==="auto"?0:Number(e.slice(0,-1).replace(",","."))*1e3}function is(e){return(e?e.ownerDocument:document).body.offsetHeight}function Ul(e,t,n){let i=e[$n];i&&(t=(t?[t,...i]:[...i]).join(" ")),t==null?e.removeAttribute("class"):n?e.setAttribute("class",t):e.className=t}var rs=Symbol("_vod"),jl=Symbol("_vsh");var ql=Symbol("");var Kl=/(?:^|;)\s*display\s*:/;function Wl(e,t,n){let i=e.style,r=ue(n),o=!1;if(n&&!r){if(t)if(ue(t))for(let s of t.split(";")){let a=s.slice(0,s.indexOf(":")).trim();n[a]==null&&Oi(i,a,"")}else for(let s in t)n[s]==null&&Oi(i,s,"");for(let s in n)s==="display"&&(o=!0),Oi(i,s,n[s])}else if(r){if(t!==n){let s=i[ql];s&&(n+=";"+s),i.cssText=n,o=Kl.test(n)}}else t&&e.removeAttribute("style");rs in e&&(e[rs]=o?i.display:"",e[jl]&&(i.display="none"))}var os=/\s*!important$/;function Oi(e,t,n){if(U(n))n.forEach(i=>Oi(e,t,i));else if(n==null&&(n=""),t.startsWith("--"))e.setProperty(t,n);else{let i=Yl(e,t);os.test(n)?e.setProperty(bt(i),n.replace(os,""),"important"):e[i]=n}}var ss=["Webkit","Moz","ms"],Er={};function Yl(e,t){let n=Er[t];if(n)return n;let i=Fe(t);if(i!=="filter"&&i in e)return Er[t]=i;i=pn(i);for(let r=0;r<ss.length;r++){let o=ss[r]+i;if(o in e)return Er[t]=o}return t}var as="http://www.w3.org/1999/xlink";function ls(e,t,n,i,r,o=jr(t)){i&&t.startsWith("xlink:")?n==null?e.removeAttributeNS(as,t.slice(6,t.length)):e.setAttributeNS(as,t,n):n==null||o&&!ri(n)?e.removeAttribute(t):e.setAttribute(t,o?"":Ye(n)?String(n):n)}function cs(e,t,n,i,r){if(t==="innerHTML"||t==="textContent"){n!=null&&(e[t]=t==="innerHTML"?bs(n):n);return}let o=e.tagName;if(t==="value"&&o!=="PROGRESS"&&!o.includes("-")){let a=o==="OPTION"?e.getAttribute("value")||"":e.value,l=n==null?e.type==="checkbox"?"on":"":String(n);(a!==l||!("_value"in e))&&(e.value=l),n==null&&e.removeAttribute(t),e._value=n;return}let s=!1;if(n===""||n==null){let a=typeof e[t];a==="boolean"?n=ri(n):n==null&&a==="string"?(n="",s=!0):a==="number"&&(n=0,s=!0)}try{e[t]=n}catch{}s&&e.removeAttribute(r||t)}function ln(e,t,n,i){e.addEventListener(t,n,i)}function Gl(e,t,n,i){e.removeEventListener(t,n,i)}var us=Symbol("_vei");function Zl(e,t,n,i,r=null){let o=e[us]||(e[us]={}),s=o[t];if(i&&s)s.value=i;else{let[a,l]=Jl(t);if(i){let g=o[t]=ec(i,r);ln(e,a,g,l)}else s&&(Gl(e,a,s,l),o[t]=void 0)}}var ds=/(?:Once|Passive|Capture)$/;function Jl(e){let t;if(ds.test(e)){t={};let i;for(;i=e.match(ds);)e=e.slice(0,e.length-i[0].length),t[i[0].toLowerCase()]=!0}return[e[2]===":"?e.slice(3):bt(e.slice(2)),t]}var Nr=0,Xl=Promise.resolve(),Ql=()=>Nr||(Xl.then(()=>Nr=0),Nr=Date.now());function ec(e,t){let n=i=>{if(!i._vts)i._vts=Date.now();else if(i._vts<=n.attached)return;Je(tc(i,n.value),t,5,[i])};return n.value=e,n.attached=Ql(),n}function tc(e,t){if(U(t)){let n=e.stopImmediatePropagation;return e.stopImmediatePropagation=()=>{n.call(e),e._stopped=!0},t.map(i=>r=>!r._stopped&&i&&i(r))}else return t}var fs=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&e.charCodeAt(2)>96&&e.charCodeAt(2)<123,nc=(e,t,n,i,r,o)=>{let s=r==="svg";t==="class"?Ul(e,i,s):t==="style"?Wl(e,n,i):Zt(t)?hn(t)||Zl(e,t,n,i,o):(t[0]==="."?(t=t.slice(1),!0):t[0]==="^"?(t=t.slice(1),!1):ic(e,t,i,s))?(cs(e,t,i),!e.tagName.includes("-")&&(t==="value"||t==="checked"||t==="selected")&&ls(e,t,i,s,o,t!=="value")):e._isVueCE&&(/[A-Z]/.test(t)||!ue(i))?cs(e,Fe(t),i,o,t):(t==="true-value"?e._trueValue=i:t==="false-value"&&(e._falseValue=i),ls(e,t,i,s))};function ic(e,t,n,i){if(i)return!!(t==="innerHTML"||t==="textContent"||t in e&&fs(t)&&J(n));if(t==="spellcheck"||t==="draggable"||t==="translate"||t==="autocorrect"||t==="form"||t==="list"&&e.tagName==="INPUT"||t==="type"&&e.tagName==="TEXTAREA")return!1;if(t==="width"||t==="height"){let r=e.tagName;if(r==="IMG"||r==="VIDEO"||r==="CANVAS"||r==="SOURCE")return!1}return fs(t)&&ue(n)?!1:t in e}var Sh=Symbol("_moveCb"),Th=Symbol("_enterCb");var hs=e=>{let t=e.props["onUpdate:modelValue"]||!1;return U(t)?n=>Xt(t,n):t};function rc(e){e.target.composing=!0}function ps(e){let t=e.target;t.composing&&(t.composing=!1,t.dispatchEvent(new Event("input")))}var kr=Symbol("_assign"),Si={created(e,{modifiers:{lazy:t,trim:n,number:i}},r){e[kr]=hs(r);let o=i||r.props&&r.props.type==="number";ln(e,t?"change":"input",s=>{if(s.target.composing)return;let a=e.value;n&&(a=a.trim()),o&&(a=bn(a)),e[kr](a)}),n&&ln(e,"change",()=>{e.value=e.value.trim()}),t||(ln(e,"compositionstart",rc),ln(e,"compositionend",ps),ln(e,"change",ps))},mounted(e,{value:t}){e.value=t??""},beforeUpdate(e,{value:t,oldValue:n,modifiers:{lazy:i,trim:r,number:o}},s){if(e[kr]=hs(s),e.composing)return;let a=(o||e.type==="number")&&!/^0\d/.test(e.value)?bn(e.value):e.value,l=t??"";a!==l&&(document.activeElement===e&&e.type!=="range"&&(i&&t===n||r&&e.value.trim()===l)||(e.value=l))}};var oc=["ctrl","shift","alt","meta"],sc={stop:e=>e.stopPropagation(),prevent:e=>e.preventDefault(),self:e=>e.target!==e.currentTarget,ctrl:e=>!e.ctrlKey,shift:e=>!e.shiftKey,alt:e=>!e.altKey,meta:e=>!e.metaKey,left:e=>"button"in e&&e.button!==0,middle:e=>"button"in e&&e.button!==1,right:e=>"button"in e&&e.button!==2,exact:(e,t)=>oc.some(n=>e[`${n}Key`]&&!t.includes(n))},dt=(e,t)=>{let n=e._withMods||(e._withMods={}),i=t.join(".");return n[i]||(n[i]=((r,...o)=>{for(let s=0;s<t.length;s++){let a=sc[t[s]];if(a&&a(r,t))return}return e(r,...o)}))};var ac=xe({patchProp:nc},Ll),ms;function lc(){return ms||(ms=Bo(ac))}var vs=((...e)=>{let t=lc().createApp(...e),{mount:n}=t;return t.mount=i=>{let r=uc(i);if(!r)return;let o=t._component;!J(o)&&!o.render&&!o.template&&(o.template=r.innerHTML),r.nodeType===1&&(r.textContent="");let s=n(r,!1,cc(r));return r instanceof Element&&(r.removeAttribute("v-cloak"),r.setAttribute("data-v-app","")),s},t});function cc(e){if(e instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&e instanceof MathMLElement)return"mathml"}function uc(e){return ue(e)?document.querySelector(e):e}/**
* vue v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/var dc=".rec-list :is(.video-page-card-small, .video-page-operator-card-small) a[href]",Bn=e=>e.match(/^\/video\/(BV[\da-z]+|av\d+)(?:\/|$)/i)?.[1],fc=new Set(["ArrowUp","ArrowDown","PageUp","PageDown","Home","End"," "]);function hc(e){if(e===0||e===1)return e;let t=0,n=1;for(let r=0;r<20;r++){let o=(t+n)/2;.6*o*(1-o)**2+o**3<e?t=o:n=o}let i=(t+n)/2;return i*i*(3-2*i)}function ys(){let e;function t(r){if(e?.(),r.button!==0||r.metaKey||r.ctrlKey||r.altKey||r.shiftKey)return;let o=r.target.closest?.(dc);if(!o||o.origin!==location.origin||o.target&&o.target!=="_self")return;let s=Bn(location.pathname),a=Bn(o.pathname);!s||!a||s===a||window.scrollY<=0||i(s,a)}function n(r){if(r.navigationType!=="traverse")return;e?.();let o=window.navigation.currentEntry;if(!o||!r.from.url||r.from.index<=o.index)return;let s=Bn(new URL(r.from.url).pathname),a=Bn(location.pathname);s&&a&&s!==a&&window.scrollY>0&&i(s,a)}function i(r,o){let s=new AbortController,a={signal:s.signal,passive:!0,capture:!0},l=performance.now(),g,h,v;function b(){e=null,s.abort(),cancelAnimationFrame(g)}e=b;for(let p of["wheel","pointerdown","touchstart","pagehide"])window.addEventListener(p,b,a);window.addEventListener("keydown",p=>{fc.has(p.key)&&b()},a);function N(p){let C=Bn(location.pathname);if(h===void 0){if(p-l>180)return b();if(C===r){g=requestAnimationFrame(N);return}if(C!==o||window.scrollY<=0)return b();if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return window.scrollTo({top:0,behavior:"instant"}),b();v=window.scrollY,h=p}if(C!==o)return b();let R=Math.min(1,(p-h)/260),B=v*(1-hc(R));window.scrollTo({top:B,behavior:"instant"}),R===1?b():g=requestAnimationFrame(N)}g=requestAnimationFrame(N)}return window.navigation?.addEventListener("currententrychange",n),document.addEventListener("click",t,!0),()=>{e?.(),window.navigation?.removeEventListener("currententrychange",n),document.removeEventListener("click",t,!0)}}function zn(e,t){if(!e.animate||window.matchMedia("(prefers-reduced-motion: reduce)").matches){t();return}e.inert=!0,e.style.pointerEvents="none";let n=window.getComputedStyle?.(e),i={opacity:n?.opacity||"1",transform:n?.transform&&n.transform!=="none"?n.transform:"translateY(0)"};e.style.animation="none";let r={opacity:0,transform:"translateY(-5px)"};e.animate([i,r],{duration:220,easing:"cubic-bezier(0.22, 0.61, 0.36, 1)",fill:"forwards"}).finished.then(t,t)}function _s(e,t){if(!e.animate||window.matchMedia("(prefers-reduced-motion: reduce)").matches){t();return}e.animate([{opacity:0},{opacity:1}],{duration:140,easing:"ease-out"}).finished.then(t,t)}function ws(e,t){if(!e.animate||window.matchMedia("(prefers-reduced-motion: reduce)").matches){queueMicrotask(t);return}e.animate([{opacity:1},{opacity:0}],{duration:110,easing:"ease-in",fill:"forwards"}).finished.then(t,t)}var pc=["width","height"],mc=["width","height"],bc=["width","height"],gc=["width","height"],vc=["width","height"],yc=["width","height"],_c=["width","height"],wc=["width","height"],xc=["width","height"],Ec=["width","height"],Nc=["width","height"],kc=["width","height"],Cc=["width","height"],Oc=["width","height"],Sc=["width","height"],Tc=["width","height"],Dc={key:0,d:"M17 7.5a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM3 21a9 9 0 0 1 18 0"},Vc={key:2,d:"M11 2a10 10 0 1 0 11 11A10 10 0 0 1 11 2Z"},Ac={key:3,d:"M17 5a9 9 0 1 0 0 14M10 12h12m-4-4 4 4-4 4"},Mc=["width","height"],Rc=["width","height"],le={__name:"IconSvg",props:{name:{type:String,required:!0},size:{type:Number,default:20}},setup(e){return(t,n)=>e.name==="logo"?(w(),E("svg",{key:0,width:e.size,height:e.size,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true"},[...n[0]||(n[0]=[m("path",{d:"M7.5 3.5L10 6H14L16.5 3.5M5 6H19C20.6569 6 22 7.34315 22 9V17C22 18.6569 20.6569 20 19 20H5C3.34315 20 2 18.6569 2 17V9C2 7.34315 3.34315 6 5 6Z",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round"},null,-1),m("path",{d:"M8.5 11.5V14M15.5 11.5V14",stroke:"currentColor","stroke-width":"2.2","stroke-linecap":"round"},null,-1)])],8,pc)):e.name==="vip"?(w(),E("svg",{key:1,width:e.size,height:e.size,viewBox:"0 0 20 20",fill:"none","aria-hidden":"true"},[...n[1]||(n[1]=[m("path",{"fill-rule":"evenodd","clip-rule":"evenodd",d:"M10 1C5.02955 1 1 5.02955 1 10C1 14.9705 5.02955 19 10 19C14.9705 19 19 14.9705 19 10C19 5.02955 14.9705 1 10 1ZM10.0006 2.63614C14.0612 2.63614 17.3642 5.93996 17.3642 9.99977C17.3642 14.0604 14.0612 17.3634 10.0006 17.3634C5.93996 17.3634 2.63696 14.0604 2.63696 9.99977C2.63696 5.93996 5.93996 2.63614 10.0006 2.63614Z",fill:"currentColor"},null,-1),m("path",{d:"M13.1381 8.05573V8.05331H10.7706C10.7859 7.8643 10.7948 7.67286 10.7948 7.47981C10.7948 7.26414 10.7843 7.05008 10.7649 6.83926C10.7658 6.82552 10.7674 6.81179 10.7674 6.79725V6.79483C10.7674 6.35541 10.4111 6 9.97254 6C9.53312 6 9.17771 6.35622 9.17771 6.79483V6.79725C9.17771 6.85137 9.18336 6.90468 9.19386 6.95557L9.18255 6.95719C9.19871 7.12924 9.20759 7.30291 9.20759 7.479C9.20759 7.67286 9.19709 7.8643 9.17771 8.0525H6.74313V8.05573C6.32876 8.08239 6 8.42649 6 8.84814V8.85057C6 9.28998 6.33683 9.64216 6.77544 9.64216C6.80937 9.64216 6.8441 9.64378 6.89903 9.64297L8.7601 9.63893C8.28837 10.7294 7.47011 11.6341 6.44507 12.2149C6.44023 12.2173 6.43619 12.2197 6.43134 12.2229C6.42003 12.2294 6.40953 12.2359 6.39822 12.2423L6.39903 12.2431C6.17528 12.3837 6.02585 12.6325 6.02585 12.916V12.9184C6.02585 13.3578 6.38207 13.7132 6.82068 13.7132C6.99111 13.7132 7.14782 13.6591 7.27706 13.5687C8.7706 12.706 9.9168 11.3094 10.4556 9.64055H13.0105C13.0517 9.64136 13.1131 9.63893 13.1131 9.63893C13.5905 9.62924 13.9039 9.2916 13.9039 8.85299V8.85057C13.9047 8.42003 13.5638 8.07108 13.1381 8.05573Z",fill:"currentColor"},null,-1),m("path",{d:"M13.7731 12.5388C13.7715 12.5356 13.7691 12.5331 13.7674 12.5307C13.74 12.4814 13.7077 12.4362 13.6713 12.3942C13.1584 11.6672 12.513 11.0412 11.7674 10.5541L11.7666 10.555C11.6366 10.4613 11.4766 10.4055 11.3046 10.4055C10.8652 10.4055 10.5098 10.7617 10.5098 11.2003V11.2028C10.5098 11.5033 10.677 11.765 10.9233 11.8999C11.5615 12.3215 12.0825 12.8045 12.4944 13.4499L12.5372 13.5041C12.6786 13.6333 12.866 13.7133 13.0728 13.7133C13.5122 13.7133 13.8676 13.3571 13.8676 12.9184V12.916C13.8668 12.7795 13.8329 12.6511 13.7731 12.5388Z",fill:"currentColor"},null,-1)])],8,mc)):e.name==="messages"?(w(),E("svg",{key:2,width:e.size,height:e.size,viewBox:"0 0 20 20",fill:"none","aria-hidden":"true"},[...n[2]||(n[2]=[m("path",{d:"M15.435 17.7717H4.567C2.60143 17.7717 1 16.1723 1 14.2047V5.76702C1 3.80144 2.59942 2.20001 4.567 2.20001H15.433C17.3986 2.20001 19 3.79943 19 5.76702V14.2047C19.002 16.1703 17.4006 17.7717 15.435 17.7717ZM4.567 4.00062C3.59327 4.00062 2.8006 4.79328 2.8006 5.76702V14.2047C2.8006 15.1784 3.59327 15.9711 4.567 15.9711H15.433C16.4067 15.9711 17.1994 15.1784 17.1994 14.2047V5.76702C17.1994 4.79328 16.4067 4.00062 15.433 4.00062H4.567Z",fill:"currentColor"},null,-1),m("path",{d:"M9.99943 11.2C9.51188 11.2 9.02238 11.0667 8.59748 10.8019L8.5407 10.7635L4.3329 7.65675C3.95304 7.37731 3.88842 6.86226 4.18996 6.50976C4.48954 6.15544 5.0417 6.09699 5.4196 6.37643L9.59412 9.45943C9.84279 9.60189 10.1561 9.60189 10.4067 9.45943L14.5812 6.37643C14.9591 6.09699 15.5113 6.15544 15.8109 6.50976C16.1104 6.86409 16.0478 7.37731 15.6679 7.65675L11.4014 10.8019C10.9765 11.0667 10.487 11.2 9.99943 11.2Z",fill:"currentColor"},null,-1)])],8,bc)):e.name==="dynamics"?(w(),E("svg",{key:3,width:e.size,height:e.size,viewBox:"0 0 20 21",fill:"none","aria-hidden":"true"},[...n[3]||(n[3]=[m("path",{d:"M10 10.743C7.69883 10.743 5.83333 8.87747 5.83333 6.5763C5.83333 4.27512 7.69883 2.40964 10 2.40964V10.743Z",stroke:"currentColor","stroke-width":"1.6","stroke-linejoin":"round"},null,-1),m("path",{d:"M10 10.743C10 13.0441 8.1345 14.9096 5.83333 14.9096C3.53217 14.9096 1.66667 13.0441 1.66667 10.743H10Z",stroke:"currentColor","stroke-width":"1.6","stroke-linejoin":"round"},null,-1),m("path",{d:"M10 10.743C10 8.44182 11.8655 6.57632 14.1667 6.57632C16.4679 6.57632 18.3333 8.44182 18.3333 10.743H10Z",stroke:"currentColor","stroke-width":"1.6","stroke-linejoin":"round"},null,-1),m("path",{d:"M9.99999 10.743C12.3012 10.743 14.1667 12.6085 14.1667 14.9096C14.1667 17.2108 12.3012 19.0763 9.99999 19.0763V10.743Z",stroke:"currentColor","stroke-width":"1.6","stroke-linejoin":"round"},null,-1)])],8,gc)):e.name==="favorites"?(w(),E("svg",{key:4,width:e.size,height:e.size,viewBox:"0 0 20 21",fill:"none","aria-hidden":"true"},[...n[4]||(n[4]=[m("path",{"fill-rule":"evenodd","clip-rule":"evenodd",d:"M11.0505 3.16759L12.7915 6.69573C12.954 7.02647 13.2702 7.25612 13.6349 7.30949L17.5294 7.87474C18.448 8.00817 18.8159 9.13785 18.1504 9.78639L15.3331 12.5334C15.0686 12.7905 14.9481 13.1609 15.0104 13.5256L15.6759 17.4031C15.8328 18.3184 14.8721 19.0171 14.0497 18.5845L10.5661 16.7537C10.2402 16.5823 9.85042 16.5823 9.52373 16.7537L6.04087 18.5845C5.21848 19.0171 4.2578 18.3184 4.41468 17.4031L5.07939 13.5256C5.14166 13.1609 5.02198 12.7905 4.75755 12.5334L1.9394 9.78639C1.27469 9.13785 1.64182 8.00817 2.56126 7.87474L6.4549 7.30949C6.82041 7.25612 7.13578 7.02647 7.29832 6.69573L9.04015 3.16759C9.45095 2.33468 10.6389 2.33468 11.0505 3.16759Z",stroke:"currentColor","stroke-width":"1.6","stroke-linecap":"round","stroke-linejoin":"round"},null,-1),m("path",{d:"M11.603 11.8739C11.413 12.5556 10.7871 13.0554 10.0447 13.0554C9.29592 13.0554 8.66679 12.5467 8.48242 11.8569",stroke:"currentColor","stroke-width":"1.6","stroke-linecap":"round","stroke-linejoin":"round"},null,-1)])],8,vc)):e.name==="history"?(w(),E("svg",{key:5,width:e.size,height:e.size,viewBox:"0 0 20 21",fill:"none","aria-hidden":"true"},[...n[5]||(n[5]=[m("path",{"fill-rule":"evenodd","clip-rule":"evenodd",d:"M10 1.74286C5.02955 1.74286 1 5.7724 1 10.7429C1 15.7133 5.02955 19.7429 10 19.7429C14.9705 19.7429 19 15.7133 19 10.7429C19 5.7724 14.9705 1.74286 10 1.74286ZM10.0006 3.379C14.0612 3.379 17.3642 6.68282 17.3642 10.7426C17.3642 14.8033 14.0612 18.1063 10.0006 18.1063C5.93996 18.1063 2.63696 14.8033 2.63696 10.7426C2.63696 6.68282 5.93996 3.379 10.0006 3.379Z",fill:"currentColor"},null,-1),m("path",{d:"M9.99985 6.6521V10.743",stroke:"currentColor","stroke-width":"1.7","stroke-linecap":"round"},null,-1),m("path",{d:"M12.4545 10.7427H10",stroke:"currentColor","stroke-width":"1.7","stroke-linecap":"round"},null,-1)])],8,yc)):e.name==="watchlater"?(w(),E("svg",{key:6,width:e.size,height:e.size,viewBox:"0 0 20 20",fill:"none","aria-hidden":"true"},[...n[6]||(n[6]=[m("rect",{x:"2",y:"3.5",width:"16",height:"13",rx:"2.8",stroke:"currentColor","stroke-width":"1.7"},null,-1),m("path",{d:"M8.5 7.4L13 10L8.5 12.6V7.4Z",fill:"currentColor"},null,-1)])],8,_c)):e.name==="upload"?(w(),E("svg",{key:7,width:e.size,height:e.size,viewBox:"0 0 18 18",fill:"none","aria-hidden":"true"},[...n[7]||(n[7]=[m("path",{d:"M12.0824 10H14.1412C15.0508 10 15.7882 10.7374 15.7882 11.6471V12.8824C15.7882 13.792 15.0508 14.5294 14.1412 14.5294H3.84707C2.93743 14.5294 2.20001 13.792 2.20001 12.8824V11.6471C2.20001 10.7374 2.93743 10 3.84707 10H5.90589",stroke:"currentColor","stroke-width":"1.7","stroke-linecap":"round","stroke-linejoin":"round"},null,-1),m("path",{d:"M8.99413 11.2353L8.99413 3.82353",stroke:"currentColor","stroke-width":"1.7","stroke-linecap":"round","stroke-linejoin":"round"},null,-1),m("path",{d:"M12.0823 6.29413L8.9941 3.20589L5.90587 6.29413",stroke:"currentColor","stroke-width":"1.7","stroke-linecap":"round","stroke-linejoin":"round"},null,-1)])],8,wc)):e.name==="upload-article"?(w(),E("svg",{key:8,width:e.size,height:e.size,viewBox:"0 0 26 26",fill:"none","aria-hidden":"true"},[...n[8]||(n[8]=[Fn('<path fill-rule="evenodd" clip-rule="evenodd" d="M5.5 3.5H15.5C17.9853 3.5 20 5.51472 20 8V12.5C20 13.0523 20.4477 13.5 21 13.5C21.5523 13.5 22 13.0523 22 12.5V8C22 4.41015 19.0899 1.5 15.5 1.5H5.5C4.11929 1.5 3 2.61929 3 4V21C3 22.3807 4.11929 23.5 5.5 23.5H15.2615C15.8138 23.5 16.2615 23.0523 16.2615 22.5C16.2615 21.9477 15.8138 21.5 15.2615 21.5H5.5C5.22386 21.5 5 21.2761 5 21V4C5 3.72386 5.22386 3.5 5.5 3.5Z" fill="currentColor"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M7 10C7 9.44772 7.44772 9 8 9H14C14.5523 9 15 9.44772 15 10C15 10.5523 14.5523 11 14 11H8C7.44772 11 7 10.5523 7 10Z" fill="currentColor"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M7 14C7 13.4477 7.44772 13 8 13H11C11.5523 13 12 13.4477 12 14C12 14.5523 11.5523 15 11 15H8C7.44772 15 7 14.5523 7 14Z" fill="currentColor"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M22.0502 15.348C21.4644 14.7622 20.5146 14.7622 19.9288 15.348L17.454 17.8228C17.0634 18.2134 17.0634 18.8465 17.454 19.237C17.8445 19.6276 18.4777 19.6276 18.8682 19.237L20.9895 17.1157L23.1108 19.237C23.5013 19.6276 24.1345 19.6276 24.525 19.237C24.9156 18.8465 24.9156 18.2134 24.525 17.8228L22.0502 15.348Z" fill="currentColor"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M20.9895 14.9758C21.5418 14.9758 21.9895 15.4235 21.9895 15.9758V22.5C21.9895 23.0523 21.5418 23.5 20.9895 23.5C20.4372 23.5 19.9895 23.0523 19.9895 22.5V15.9758C19.9895 15.4235 20.4372 14.9758 20.9895 14.9758Z" fill="currentColor"></path>',5)])],8,xc)):e.name==="upload-video"?(w(),E("svg",{key:9,width:e.size,height:e.size,viewBox:"0 0 26 26",fill:"none","aria-hidden":"true"},[...n[9]||(n[9]=[Fn('<path fill-rule="evenodd" clip-rule="evenodd" d="M21.556 10.1866C21.0037 10.1866 20.556 10.6343 20.556 11.1866V12.5712C20.556 13.1234 21.0037 13.5712 21.556 13.5712C22.1083 13.5712 22.556 13.1234 22.556 12.5712V11.1866C22.556 10.6343 22.1083 10.1866 21.556 10.1866ZM14.556 20.5C14.0037 20.5 13.556 20.9477 13.556 21.5C13.556 22.0523 14.0037 22.5 14.556 22.5H15.556C16.1083 22.5 16.556 22.0523 16.556 21.5C16.556 20.9477 16.1083 20.5 15.556 20.5H14.556Z" fill="currentColor"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M22.6093 15.348C22.0235 14.7622 21.0738 14.7622 20.488 15.348L18.0131 17.8229C17.6226 18.2134 17.6226 18.8465 18.0131 19.2371C18.4037 19.6276 19.0368 19.6276 19.4274 19.2371L21.5487 17.1158L23.67 19.2371C24.0605 19.6276 24.6937 19.6276 25.0842 19.2371C25.4747 18.8465 25.4747 18.2134 25.0842 17.8229L22.6093 15.348Z" fill="currentColor"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M21.5487 14.9759C22.101 14.9759 22.5487 15.4236 22.5487 15.9759V22.5C22.5487 23.0523 22.101 23.5 21.5487 23.5C20.9964 23.5 20.5487 23.0523 20.5487 22.5V15.9759C20.5487 15.4236 20.9964 14.9759 21.5487 14.9759Z" fill="currentColor"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M3.20868 5.5H19.556C20.1083 5.5 20.556 5.94771 20.556 6.5V11.8911H22.556V6.5C22.556 4.84315 21.2129 3.5 19.556 3.5H3.20868C1.55183 3.5 0.208679 4.84315 0.208679 6.5V19.5C0.208679 21.1569 1.55182 22.5 3.20868 22.5H15.453V20.5H3.20868C2.65639 20.5 2.20868 20.0523 2.20868 19.5V6.5C2.20868 5.94772 2.6564 5.5 3.20868 5.5Z" fill="currentColor"></path><path d="M13.3617 12.134C14.0284 12.5189 14.0284 13.4811 13.3617 13.866L10.3617 15.5981C9.69503 15.983 8.86169 15.5019 8.86169 14.7321V11.2679C8.86169 10.4981 9.69503 10.017 10.3617 10.4019L13.3617 12.134Z" fill="currentColor"></path>',5)])],8,Ec)):e.name==="upload-manage"?(w(),E("svg",{key:10,width:e.size,height:e.size,viewBox:"0 0 26 26",fill:"none","aria-hidden":"true"},[...n[10]||(n[10]=[m("path",{"fill-rule":"evenodd","clip-rule":"evenodd",d:"M16 3.5H6C5.72386 3.5 5.5 3.72386 5.5 4V21C5.5 21.2761 5.72386 21.5 6 21.5H11.5C12.0523 21.5 12.5 21.9477 12.5 22.5C12.5 23.0523 12.0523 23.5 11.5 23.5H6C4.61929 23.5 3.5 22.3807 3.5 21V4C3.5 2.61929 4.61929 1.5 6 1.5H16C19.5899 1.5 22.5 4.41015 22.5 8V12.2806C22.5 12.8329 22.0523 13.2806 21.5 13.2806C20.9477 13.2806 20.5 12.8329 20.5 12.2806V8C20.5 5.51472 18.4853 3.5 16 3.5ZM15 10.634C15.6667 11.0189 15.6667 11.9811 15 12.366L12 14.0981C11.3333 14.483 10.5 14.0019 10.5 13.2321V9.76795C10.5 8.99815 11.3333 8.51702 12 8.90192L15 10.634ZM23.9227 20.238C24.2799 19.6192 24.2799 18.8568 23.9227 18.238L22.3274 15.4748C21.9701 14.856 21.3098 14.4748 20.5953 14.4748H17.4047C16.6902 14.4748 16.0299 14.856 15.6727 15.4748L14.0774 18.238C13.7201 18.8568 13.7201 19.6192 14.0774 20.238L15.6727 23.0011C16.0299 23.6199 16.6902 24.0011 17.4047 24.0011H20.5953C21.3098 24.0011 21.9701 23.6199 22.3274 23.0011L23.9227 20.238ZM17.2604 16.7248C17.3497 16.5701 17.5148 16.4748 17.6934 16.4748H20.3066C20.4853 16.4748 20.6503 16.5701 20.7397 16.7248L22.0463 18.988C22.1356 19.1427 22.1356 19.3333 22.0463 19.488L20.7397 21.7511C20.6503 21.9058 20.4853 22.0011 20.3066 22.0011H17.6934C17.5148 22.0011 17.3497 21.9058 17.2604 21.7511L15.9538 19.488C15.8644 19.3333 15.8644 19.1427 15.9538 18.988L17.2604 16.7248ZM19 17.9879C18.3096 17.9879 17.75 18.5476 17.75 19.2379C17.75 19.9283 18.3096 20.4879 19 20.4879C19.6904 20.4879 20.25 19.9283 20.25 19.2379C20.25 18.5476 19.6904 17.9879 19 17.9879Z",fill:"currentColor"},null,-1)])],8,Nc)):e.name==="upload-audio"?(w(),E("svg",{key:11,width:e.size,height:e.size,viewBox:"0 0 26 26",fill:"none","aria-hidden":"true"},[...n[11]||(n[11]=[m("path",{d:"M10.5 18.5V6.5L20.5 4.5V16.5",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round"},null,-1),m("circle",{cx:"7.5",cy:"18.5",r:"3",stroke:"currentColor","stroke-width":"2"},null,-1),m("circle",{cx:"17.5",cy:"16.5",r:"3",stroke:"currentColor","stroke-width":"2"},null,-1)])],8,kc)):e.name==="upload-creator"?(w(),E("svg",{key:12,width:e.size,height:e.size,viewBox:"0 0 26 26",fill:"none","aria-hidden":"true"},[...n[12]||(n[12]=[m("path",{d:"M4.5 11.5L13 4.5L21.5 11.5V20.5C21.5 21.3284 20.8284 22 20 22H6C5.17157 22 4.5 21.3284 4.5 20.5V11.5Z",stroke:"currentColor","stroke-width":"2","stroke-linejoin":"round"},null,-1),m("path",{d:"M10 22V14.5H16V22",stroke:"currentColor","stroke-width":"2","stroke-linejoin":"round"},null,-1)])],8,Cc)):e.name==="search"?(w(),E("svg",{key:13,width:e.size,height:e.size,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true"},[...n[13]||(n[13]=[m("circle",{cx:"11",cy:"11",r:"7",stroke:"currentColor","stroke-width":"2"},null,-1),m("path",{d:"M20 20L16.2 16.2",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round"},null,-1)])],8,Oc)):e.name==="close"?(w(),E("svg",{key:14,width:e.size,height:e.size,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true"},[...n[14]||(n[14]=[m("path",{d:"M7 7L17 17M17 7L7 17",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round"},null,-1)])],8,Sc)):["profile","services","moon","logout"].includes(e.name)?(w(),E("svg",{key:15,width:e.size,height:e.size,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},[e.name==="profile"?(w(),E("path",Dc)):e.name==="services"?(w(),E(K,{key:1},[n[15]||(n[15]=m("path",{d:"M10.4 2.9Q12 1 13.6 2.9L16 6l4.2 1.2q2.2.7 1 3L19 14l.3 4.6q0 2.6-2.5 2L12 19.3l-4.8 1.3q-2.5.6-2.5-2L5 14l-2.2-3.8q-1.2-2.3 1-3L8 6Z"},null,-1)),n[16]||(n[16]=m("path",{fill:"currentColor",stroke:"none",d:"m12 8 1.2 2.5 2.8.4-2 2 .5 2.8-2.5-1.3-2.5 1.3.5-2.8-2-2 2.8-.4Z"},null,-1))],64)):e.name==="moon"?(w(),E("path",Vc)):(w(),E("path",Ac))],8,Tc)):e.name==="chevron"?(w(),E("svg",{key:16,width:e.size,height:e.size,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true"},[...n[17]||(n[17]=[m("path",{d:"M6 9L12 15L18 9",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round"},null,-1)])],8,Mc)):(w(),E("svg",{key:17,width:e.size,height:e.size,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true"},[...n[18]||(n[18]=[m("circle",{cx:"12",cy:"12",r:"8",stroke:"currentColor","stroke-width":"1.8"},null,-1)])],8,Rc))}};function Ti(e,t=12){if(!e||typeof e.getBoundingClientRect!="function")return;e.style.setProperty("--bh-shift-x","0px");let n=e.getBoundingClientRect(),i=window.innerWidth||document.documentElement?.clientWidth||0,r=Math.max(n.width,e.offsetWidth||0);if(!i||!r)return;let o=Math.max(n.right,n.left+r),s=0;return o>i-t&&(s=i-t-o),n.left+s<t&&(s=t-n.left),s=Math.round(s),s!==0&&e.style.setProperty("--bh-shift-x",`${s}px`),s}function Di(){let e=new Set;function t(o){o.code&&e.add(o.code),o.stopPropagation()}function n(o){o.stopPropagation()}function i(o){(!o.code||e.has(o.code))&&(o.code&&e.delete(o.code),o.stopPropagation())}function r(){e.clear()}return{onKeydown:t,onKeypress:n,onKeyup:i,onBlur:r}}var Xe={nav:6e4,stat:6e4,unread:45e3,searchDefault:12e4,hotSearch:12e4,dynamics:3e4,favorites:6e4,watchlater:3e4,history:3e4,live:3e4},cn=new Map,Un=new Map,kt="bewly_search_history",Wn="bewly_dynamics_tab",Sr="bewly_user_cache",Pc="bewly_dyn_baseline_",Lc=20,Ic="itemOpusStyle,listOnlyfans,opusBigCover,onlyfansVote,forwardListHidden,decorationCard,commentsNewVersion,onlyfansAssetsV2,ugcDelete,onlyfansQaCard";function Qe(e,t){let n=cn.get(e);return n?Date.now()-n.at>t?(cn.delete(e),null):n.value:null}function et(e,t){return cn.set(e,{value:t,at:Date.now()}),t}function Ai(e=""){if(!e){cn.clear();return}for(let t of cn.keys())t.startsWith(e)&&cn.delete(t)}function ge(e,t=""){if(!e||typeof e!="string")return"";let n=e.trim();return n.startsWith("//")?n="https:"+n:n.startsWith("http://")&&(n="https://"+n.slice(7)),t&&n.includes("hdslb.com")&&!n.includes("@")&&(n+=t),n}function Es(){let e=(document.cookie||"").match(/(?:^|;\s*)bili_jct=([^;]+)/);return e?decodeURIComponent(e[1]):""}function Ct(){let e=(document.cookie||"").match(/(?:^|;\s*)DedeUserID=(\d+)/);return e?Number(e[1]):0}function Tr(e,t){return typeof chrome<"u"&&chrome.storage?.local?new Promise(n=>{chrome.storage.local.get({[e]:t},i=>{n(i?i[e]:t)})}):Promise.resolve(t)}function Vi(e,t){return typeof chrome<"u"&&chrome.storage?.local?new Promise(n=>{chrome.storage.local.set({[e]:t},n)}):Promise.resolve()}async function Ns(){let e=Ct();if(!e)return null;let t=await Tr(Sr,null);return!t||!t.isLogin||Number(t.mid)!==e?null:t}async function ks(e){if(!e||!e.isLogin||!e.mid){await Vi(Sr,null);return}await Vi(Sr,{isLogin:!0,mid:Number(e.mid),uname:String(e.uname||""),face:String(e.face||""),money:Number(e.money??0),bcoin:Number(e.bcoin??0),isSenior:!!e.isSenior,level:Number(e.level??0),currentExp:Number(e.currentExp??0),nextExp:Number(e.nextExp??0),isVip:!!e.isVip,vipLabel:String(e.vipLabel||"")})}function Mi(e){return`${Pc}${e}`}async function Cs(e){if(!e)return"";let t=await Tr(Mi(e),"");return typeof t=="string"?t:""}function Fc(e,t){let n=String(e||"").trim(),i=String(t||"").trim();if(!n&&!i)return 0;if(!n)return-1;if(!i)return 1;if(/^\d+$/.test(n)&&/^\d+$/.test(i)){let r=BigInt(n),o=BigInt(i);return r===o?0:r>o?1:-1}return n.localeCompare(i)}function Yn(e){return e==="all"?"all":"video"}async function Os(){let e=await Tr(Wn,"video");return Yn(e)}async function Ss(e){let t=Yn(e);return await Vi(Wn,t),t}function Dr(e="video"){let t=new Date().getTimezoneOffset();return`https://api.bilibili.com/x/polymer/web-dynamic/v1/feed/all?type=${encodeURIComponent(e)}&timezone_offset=${t}&features=${Ic}`}function Nt(e,t=""){if(!e||typeof e!="string")return t;let n=e.trim();return n?n.startsWith("//")?"https:"+n:n.startsWith("http://")?"https://"+n.slice(7):n:t}async function jn(e,t){if(!e||!t)return;let n=String(t).trim();if(!n)return;let i=await Cs(e);i&&Fc(n,i)<=0||await Vi(Mi(e),n)}var Hc=new Set(["s.search.bilibili.com","passport.bilibili.com"]);function $c(e){try{return Hc.has(new URL(e).hostname)}catch{return!1}}async function Or(e,{method:t="GET",body:n,contentType:i,credentials:r="include",cache:o}={}){let s={type:"bewly-api",url:e,method:t,body:n,contentType:i,credentials:r};o&&(s.cache=o);let a=await new Promise((l,g)=>{chrome.runtime.sendMessage(s,h=>{chrome.runtime.lastError?g(new Error(chrome.runtime.lastError.message)):l(h)})});if(a?.ok)return a.data;throw new Error(a?.status?`HTTP ${a.status}`:"Proxy request failed")}async function xs(e,{method:t="GET",body:n,contentType:i,credentials:r="include",cache:o}={}){let s={Accept:"application/json, text/plain, */*"};i&&(s["Content-Type"]=i);let a={method:t,credentials:r,headers:s};o&&(a.cache=o),n!==void 0&&t!=="GET"&&t!=="HEAD"&&(a.body=n);let l=await fetch(e,a);if(!l.ok)throw new Error(`HTTP ${l.status}`);return l.json()}async function Ce(e,t={}){let n=(t.method||"GET").toUpperCase(),i=(t.credentials||"include")+":"+e,r=n==="GET";if(r&&Un.has(i))return Un.get(i);let s=(async()=>{let a=typeof chrome<"u"&&typeof chrome.runtime?.sendMessage=="function",l=typeof fetch=="function";if($c(e)&&a)try{return await Or(e,t)}catch{if(l)return xs(e,t);throw new Error("Request failed")}if(l)try{return await xs(e,t)}catch{if(a)return Or(e,t);throw new Error("Request failed")}if(a)return Or(e,t);throw new Error("No fetch implementation available")})();if(!r)return s;Un.set(i,s);try{return await s}finally{Un.get(i)===s&&Un.delete(i)}}async function Ts(e=!1){if(!e){let o=Qe("nav",Xe.nav);if(o)return o}let i=(await Ce("https://api.bilibili.com/x/web-interface/nav"))?.data||{},r={isLogin:!!i.isLogin,mid:i.mid||0,uname:i.uname||"",face:ge(i.face,"@160w_160h_1c.webp"),money:Number(i.money??0),bcoin:Number(i.wallet?.bcoin_balance??0),isSenior:Number(i.is_senior_member)===1,level:Number(i.level_info?.current_level??0),currentExp:Number(i.level_info?.current_exp??0),nextExp:i.level_info?.next_exp==="--"?0:Number(i.level_info?.next_exp??0),isVip:Number(i.vipStatus)===1,vipLabel:i.vip?.label?.text||(Number(i.vipStatus)===1?"\u5927\u4F1A\u5458":"")};return ks(r).catch(()=>{}),et("nav",r)}async function Ds(e=!1){let t="stat";if(!e){let r=Qe(t,Xe.stat);if(r)return r}let i=(await Ce("https://api.bilibili.com/x/web-interface/nav/stat"))?.data||{};return et(t,{following:Number(i.following??0),follower:Number(i.follower??0),dynamicCount:Number(i.dynamic_count??0)})}async function Vr(e=!1,t=0){let n="unread";if(!e){let F=Qe(n,Xe.unread);if(F)return F}let i=t||Ct(),r=await Cs(i),o=r?`https://api.bilibili.com/x/polymer/web-dynamic/v1/feed/all/update?type=all&update_baseline=${encodeURIComponent(r)}`:Dr("all"),[s,a,l]=await Promise.allSettled([Ce("https://api.bilibili.com/x/msgfeed/unread"),Ce("https://api.vc.bilibili.com/session_svr/v1/session_svr/single_unread?build=0&mobi_app=web"),Ce(o,{cache:"no-store"})]),g=s.status==="fulfilled"?s.value?.data||{}:{},h=a.status==="fulfilled"?a.value?.data||{}:{},v=l.status==="fulfilled"?l.value?.data||{}:{},b=0;if(r)b=Number(v.update_num??0);else if(i){let F=v.update_baseline||v.items?.[0]?.id_str||"";F&&jn(i,F).catch(()=>{})}let N=Number(g.reply??0),p=Number(g.at??0),C=Number(g.like??0),R=Number(g.sys_msg??0),B=Number(h.follow_unread??0)+Number(h.unfollow_unread??0),V=N+p+C+R+B;return et(n,{reply:N,at:p,like:C,sys:R,dm:B,messagesTotal:V,dynamicsTotal:b})}async function Ar(e,t=""){let n=e||Ct();if(n){if(Ai("unread"),t){await jn(n,t);return}try{let i=await Ce(Dr("all"),{cache:"no-store"}),r=i?.data?.update_baseline||i?.data?.items?.[0]?.id_str||"";r&&await jn(n,r)}catch{}}}function qn(e,t){return Ce(e,{credentials:t?"include":"omit"})}async function Vs(e=!0){let t="searchDefault:"+e,n=Qe(t,Xe.searchDefault);if(n)return n;try{let r=(await qn("https://api.bilibili.com/x/web-interface/wbi/search/default?web_location=333.337",e))?.data||{};return et(t,{showName:r.show_name||"\u641C\u7D22\u89C6\u9891\u3001\u756A\u5267\u6216 UP \u4E3B",keyword:r.name||"",url:r.url||""})}catch{return{showName:"\u641C\u7D22\u89C6\u9891\u3001\u756A\u5267\u6216 UP \u4E3B",keyword:"",url:""}}}async function As(e=!0){let t="hotSearch:"+e,n=Qe(t,Xe.hotSearch);if(n)return n;let i=[];try{i=(await qn("https://api.bilibili.com/x/web-interface/wbi/search/square?limit=10&platform=web&web_location=333.337",e))?.data?.trending?.list||[]}catch{i=(await qn("https://s.search.bilibili.com/main/hotword",e))?.list||[]}let r=i.slice(0,10).map((o,s)=>({rank:s+1,keyword:o.keyword||o.show_name||"",showName:o.show_name||o.keyword||""}));return et(t,r)}async function Ms(e,t=!0){let n=(e||"").trim();if(!n)return[];let i=encodeURIComponent(n),r;try{let o=await qn(`https://api.bilibili.com/x/web-interface/suggest?term=${i}&highlight=0&spmid=333.337&web_location=333.337`,t);if(o?.code!==0||o.data?.code!==0)throw new Error("Suggestion request failed");r=o.data.result?.tag}catch{r=(await qn(`https://s.search.bilibili.com/main/suggest?term=${i}&main_ver=v1&highlight=`,t))?.result?.tag}return Array.isArray(r)?r.slice(0,10).map(o=>({value:String(o.value||"").trim()})).filter(o=>o.value):[]}async function Kn(){if(typeof chrome<"u"&&chrome.storage?.local){let e=await new Promise(t=>{chrome.storage.local.get({[kt]:[]},t)});return Array.isArray(e?.[kt])?e[kt]:[]}return[]}async function Mr(e){let t=(e||"").trim();if(!t)return Kn();let n=await Kn(),i=[t,...n.filter(r=>r!==t)].slice(0,Lc);return typeof chrome<"u"&&chrome.storage?.local&&await new Promise(r=>chrome.storage.local.set({[kt]:i},r)),i}async function Rs(e){let n=(await Kn()).filter(i=>i!==e);return typeof chrome<"u"&&chrome.storage?.local&&await new Promise(i=>chrome.storage.local.set({[kt]:n},i)),n}async function Ps(){return typeof chrome<"u"&&chrome.storage?.local&&await new Promise(e=>chrome.storage.local.set({[kt]:[]},e)),[]}function Bc(e){if(!e||typeof e!="object")return{title:"",cover:""};let t=e.modules?.module_dynamic||{},n=t.major||{},i=(t.desc?.text||"").trim();if(n.archive)return{title:n.archive.title||i,cover:n.archive.cover||""};if(n.ugc_season)return{title:n.ugc_season.title||i,cover:n.ugc_season.cover||""};if(n.pgc)return{title:n.pgc.title||i,cover:n.pgc.cover||""};if(n.opus)return{title:n.opus.title||i||(n.opus.summary?.text||"").trim(),cover:n.opus.pics?.[0]?.url||""};if(n.article)return{title:n.article.title||i,cover:n.article.covers?.[0]||""};if(n.draw)return{title:i,cover:n.draw.items?.[0]?.src||""};if(n.live_rcmd?.content)try{let o=JSON.parse(n.live_rcmd.content)?.live_play_info;if(o)return{title:o.title||i,cover:o.cover||""}}catch{}if(n.live)return{title:n.live.title||i,cover:n.live.cover||""};let r=n.courses||n.medialist||n.music||n.common;if(r)return{title:r.title||i,cover:r.cover||""};if(n.blocked){let o=n.blocked.bg_img,s=typeof o=="string"?o:o?.img_day||o?.img_dark||"";return{title:i||n.blocked.title||n.blocked.hint_message||"",cover:s}}return{title:i,cover:""}}function zc(e){if(!e||typeof e!="object"||e.visible===!1)return null;let t=e.modules?.module_author||{},n=e.modules?.module_dynamic||{},i=n.major||{},r=(n.desc?.text||"").trim(),o=e.id_str?`https://t.bilibili.com/${e.id_str}`:"https://t.bilibili.com/",s={id:e.id_str||i.archive?.bvid||String(Math.random()),bvid:"",aid:"",authorName:t.name||"",authorFace:ge(t.face,"@64w_64h_1c.webp"),pubTime:t.pub_time||(t.pub_ts?qs(t.pub_ts):"")};if(i.archive){let b=i.archive;return{...s,id:e.id_str||b.bvid||s.id,kind:"video",bvid:b.bvid||"",aid:b.aid||"",title:b.title||r||"\u65E0\u6807\u9898\u89C6\u9891",cover:ge(b.cover,"@320w_200h_1c.webp"),duration:b.duration_text||b.badge?.text||"",url:Nt(b.jump_url,b.bvid?`https://www.bilibili.com/video/${b.bvid}`:o)}}if(i.ugc_season){let b=i.ugc_season;return{...s,kind:"video",aid:b.aid||"",title:b.title||r||"\u5408\u96C6\u66F4\u65B0",cover:ge(b.cover,"@320w_200h_1c.webp"),duration:b.duration_text||b.badge?.text||"\u5408\u96C6",url:Nt(b.jump_url,b.aid?`https://www.bilibili.com/video/av${b.aid}`:o)}}if(i.pgc){let b=i.pgc;return{...s,kind:"video",title:b.title||r||"\u756A\u5267\u66F4\u65B0",cover:ge(b.cover,"@320w_200h_1c.webp"),duration:b.badge?.text||"\u756A\u5267",url:Nt(b.jump_url,b.epid?`https://www.bilibili.com/bangumi/play/ep${b.epid}`:o)}}if(i.blocked){let b=i.blocked,N=b.bg_img,p=typeof N=="string"?N:N?.img_day||N?.img_dark||"";return{...s,kind:"post",title:r||b.title||b.hint_message||"\u5145\u7535\u4E13\u5C5E\u52A8\u6001",cover:ge(p,"@320w_200h_1c.webp"),duration:b.blocked_type===3?"\u5145\u7535\u4E13\u5C5E":"\u52A8\u6001",url:Nt(b.jump_url,o)}}if(i.opus){let b=i.opus,N=(b.summary?.text||"").trim();return{...s,kind:"post",title:b.title||r||N.slice(0,60)||"\u52A8\u6001\u66F4\u65B0",cover:ge(b.pics?.[0]?.url||"","@320w_200h_1c.webp"),duration:e.type==="DYNAMIC_TYPE_ARTICLE"?"\u4E13\u680F":"\u52A8\u6001",url:Nt(b.jump_url,o)}}if(i.article){let b=i.article;return{...s,kind:"post",title:b.title||r||"\u4E13\u680F\u66F4\u65B0",cover:ge(b.covers?.[0]||"","@320w_200h_1c.webp"),duration:"\u4E13\u680F",url:Nt(b.jump_url,o)}}if(i.draw)return{...s,kind:"post",title:r.slice(0,60)||"\u56FE\u7247\u52A8\u6001",cover:ge(i.draw.items?.[0]?.src||"","@320w_200h_1c.webp"),duration:"\u52A8\u6001",url:o};if(i.live_rcmd?.content){let b=null;try{b=JSON.parse(i.live_rcmd.content)?.live_play_info||null}catch{}if(b)return{...s,kind:"post",title:b.title||r||"\u6B63\u5728\u76F4\u64AD",cover:ge(b.cover||"","@320w_200h_1c.webp"),duration:"\u76F4\u64AD",url:Nt(b.link,o)}}if(i.live){let b=i.live;return{...s,kind:"post",title:b.title||r||"\u76F4\u64AD\u52A8\u6001",cover:ge(b.cover||"","@320w_200h_1c.webp"),duration:b.badge?.text||"\u76F4\u64AD",url:Nt(b.jump_url,o)}}let a=i.courses||i.medialist||i.music||i.common;if(a){let b=a.badge?.text||(i.courses?"\u8BFE\u5802":i.music?"\u97F3\u9891":i.medialist?"\u64AD\u5355":"\u52A8\u6001");return{...s,kind:"post",title:a.title||r||"\u52A8\u6001\u66F4\u65B0",cover:ge(a.cover||"","@320w_200h_1c.webp"),duration:b,url:Nt(a.jump_url,o)}}if(e.orig){let b=Bc(e.orig),N=r&&r!=="\u8F6C\u53D1\u52A8\u6001"?r.slice(0,60):b.title?`\u8F6C\u53D1\uFF1A${b.title.slice(0,56)}`:"\u8F6C\u53D1\u52A8\u6001";return{...s,kind:"post",title:N,cover:ge(b.cover,"@320w_200h_1c.webp"),duration:"\u8F6C\u53D1",url:o}}let l=n.additional||{},g=l.reserve?.title||l.vote?.desc||l.ugc?.title||l.common?.title||l.goods?.items?.[0]?.name||"",h=l.ugc?.cover||l.common?.cover||"",v=(r||g||t.pub_action||"").trim();return v||e.id_str?{...s,kind:"post",title:(v||"\u52A8\u6001\u66F4\u65B0").slice(0,60),cover:ge(h,"@320w_200h_1c.webp"),duration:l.reserve?"\u9884\u7EA6":l.vote?"\u6295\u7968":"\u52A8\u6001",url:o}:null}async function Ls(e="video",t=!1){let n=e||"video",i=`dynamics:${n}`;if(!t){let l=Qe(i,Xe.dynamics);if(l)return l}let r=await Ce(Dr(n),{cache:"no-store"});if(typeof r?.code=="number"&&r.code!==0)throw new Error(r.message||`Dynamics API error ${r.code}`);let o=r?.data?.items||[],s=r?.data?.update_baseline||o[0]?.id_str||"",a=o.map(zc).filter(Boolean).slice(0,20);return et(i,{items:a,baseline:s})}async function Is(e,t=!1){if(!e)return[];let n=`favorites:folders:${e}`;if(!t){let o=Qe(n,Xe.favorites);if(o)return o}let r=((await Ce(`https://api.bilibili.com/x/v3/fav/folder/created/list-all?up_mid=${encodeURIComponent(e)}`))?.data?.list||[]).map(o=>({id:o.id,title:o.title||"\u9ED8\u8BA4\u6536\u85CF\u5939",count:Number(o.media_count??0)}));return et(n,r)}async function Fs(e,t=!1){if(!e)return[];let n=`favorites:items:${e}`;if(!t){let o=Qe(n,Xe.favorites);if(o)return o}let r=((await Ce(`https://api.bilibili.com/x/v3/fav/resource/list?media_id=${encodeURIComponent(e)}&pn=1&ps=20&platform=web`))?.data?.medias||[]).map(o=>({id:o.id,bvid:o.bvid||"",title:o.title||"",cover:ge(o.cover,"@320w_200h_1c.webp"),duration:un(o.duration),authorName:o.upper?.name||"",url:o.bvid?`https://www.bilibili.com/video/${o.bvid}`:`https://www.bilibili.com/video/av${o.id}`}));return et(n,r)}async function Hs(e=!1){let t="watchlater";if(!e){let r=Qe(t,Xe.watchlater);if(r)return r}let i=((await Ce("https://api.bilibili.com/x/v2/history/toview/web"))?.data?.list||[]).slice(0,24).map(r=>({aid:r.aid,bvid:r.bvid||"",title:r.title||"",cover:ge(r.pic,"@320w_200h_1c.webp"),duration:un(r.duration),progressPercent:js(r.progress,r.duration),authorName:r.owner?.name||"",url:r.bvid?`https://www.bilibili.com/list/watchlater?bvid=${r.bvid}`:`https://www.bilibili.com/list/watchlater?oid=${r.aid}`}));return et(t,i)}async function $s(e){let t=Es();if(!t||!e)return!1;let n=new URLSearchParams({aid:String(e),csrf:t}).toString();return(await Ce("https://api.bilibili.com/x/v2/history/toview/del",{method:"POST",body:n,contentType:"application/x-www-form-urlencoded"}))?.code===0?(Ai("watchlater"),!0):!1}async function Bs(e=!1){let t="history";if(!e){let r=Qe(t,Xe.history);if(r)return r}let i=((await Ce("https://api.bilibili.com/x/web-interface/history/cursor?ps=30&type=all"))?.data?.list||[]).map(r=>{let o=r.history||{},s=r.uri||"";s||(o.bvid?s=`https://www.bilibili.com/video/${o.bvid}`:o.business==="pgc"&&o.epid?s=`https://www.bilibili.com/bangumi/play/ep${o.epid}`:o.business==="live"&&o.oid?s=`https://live.bilibili.com/${o.oid}`:o.business==="article"&&o.oid?s=`https://www.bilibili.com/read/cv${o.oid}`:s="https://www.bilibili.com/account/history");let a=r.cover||r.covers?.[0]||"";return{id:`${o.business||"v"}-${o.oid||o.bvid||r.view_at}`,bvid:o.bvid||"",title:r.title||"",cover:ge(a,"@320w_200h_1c.webp"),authorName:r.author_name||"",badge:r.badge||"",duration:un(r.duration),progressText:Uc(r.progress,r.duration),progressPercent:js(r.progress,r.duration),viewTime:qs(r.view_at),url:s}});return et(t,i)}async function zs(e=!1){let t="live";if(!e){let r=Qe(t,Xe.live);if(r)return r}let i=((await Ce("https://api.live.bilibili.com/xlive/web-ucenter/user/following?page=1&page_size=24&ignoreRecord=1&hit_ab=true"))?.data?.list||[]).filter(r=>Number(r.live_status)===1).slice(0,12).map(r=>({roomid:r.roomid,uname:r.uname||"",title:r.title||"",face:ge(r.face,"@96w_96h_1c.webp"),area:r.area_name_v2||"",url:`https://live.bilibili.com/${r.roomid}`}));return et(t,i)}async function Us(){let e=Es();if(!e)return!1;let t=new URLSearchParams({biliCSRF:e}).toString();return(await Ce("https://passport.bilibili.com/login/exit/v2",{method:"POST",body:t,contentType:"application/x-www-form-urlencoded"}))?.code===0?(ks(null).catch(()=>{}),!0):!1}function un(e){let t=Number(e);if(!Number.isFinite(t)||t<=0)return"";let n=Math.floor(t/3600),i=Math.floor(t%3600/60),r=Math.floor(t%60),o=s=>String(s).padStart(2,"0");return n>0?`${n}:${o(i)}:${o(r)}`:`${o(i)}:${o(r)}`}function js(e,t){let n=Number(e),i=Number(t);return n===-1?100:!Number.isFinite(n)||!Number.isFinite(i)||i<=0||n<=0?0:Math.min(100,Math.max(4,Math.round(n/i*100)))}function Uc(e,t){let n=Number(e);return n===-1?"\u5DF2\u770B\u5B8C":!Number.isFinite(n)||n<=0?"":Number(t)>0?`${un(n)} / ${un(t)}`:un(n)}function qs(e){let t=Number(e);if(!Number.isFinite(t)||t<=0)return"";let n=new Date(t*1e3),i=new Date,r=a=>String(a).padStart(2,"0"),o=`${r(n.getHours())}:${r(n.getMinutes())}`;if(n.toDateString()===i.toDateString())return`\u4ECA\u5929 ${o}`;let s=new Date(i);return s.setDate(i.getDate()-1),n.toDateString()===s.toDateString()?`\u6628\u5929 ${o}`:`${n.getMonth()+1}-${n.getDate()} ${o}`}var jc=["placeholder"],qc={type:"submit",class:"bh-search-btn","aria-label":"\u641C\u7D22"},Kc=["aria-busy"],Wc=["inert"],Yc=["onClick"],Gc=["inert"],Zc={class:"bh-section-head"},Jc={class:"bh-history-tags"},Xc=["onClick"],Qc={class:"bh-history-label"},eu=["aria-label","onClick"],tu=["inert"],nu={key:0,class:"bh-state-box"},iu={key:1,class:"bh-trending-grid"},ru=["onClick"],ou={class:"bh-trending-text"},su={key:2,class:"bh-state-box"},Ks={__name:"SearchBar",props:{personalized:{type:Boolean,default:!0},openInNewTab:{type:Boolean,default:!1},isVideoPage:{type:Boolean,default:!1}},setup(e){let t=e,n=q(null),i=q(null),r=q(null),o=q(""),s=q(""),a=q(!1),l=q(!1),g=q("\u641C\u7D22\u89C6\u9891\u3001\u756A\u5267\u6216 UP \u4E3B"),h=q(""),v=q(""),b=q([]),N=q([]),p=q([]),C=q(""),R=q(-1),B=q(!1),V=Di(),F=null,M=0,A=!1;function j(f){if(!f||typeof f!="string")return"";let y=f.trim();y.startsWith("//")&&(y="https:"+y);try{let c=new URL(y);if((c.protocol==="https:"||c.protocol==="http:")&&(c.hostname==="bilibili.com"||c.hostname.endsWith(".bilibili.com")))return c.href}catch{return""}return""}function me(){if(location.hostname==="search.bilibili.com"){let y=new URLSearchParams(location.search).get("keyword");y&&(o.value=y,s.value=y)}}let ae=!1;function H(f,y){if(y!=="local"||!f[kt])return;ae=!0;let c=f[kt].newValue;b.value=Array.isArray(c)?c:[]}function ie(){A||(A=!0,chrome.storage.onChanged.addListener(H),Kn().then(f=>{ae||(b.value=f)}).catch(()=>{}),Q(),D())}async function Q(){let f=t.personalized,y=await Vs(f);f===t.personalized&&(g.value=y.showName,h.value=y.keyword,v.value=j(y.url))}async function D(){let f=t.personalized;B.value=!0;let y=await As(f).catch(()=>[]);f===t.personalized&&(N.value=y,B.value=!1)}vr(()=>t.personalized,()=>{g.value="\u641C\u7D22\u89C6\u9891\u3001\u756A\u5267\u6216 UP \u4E3B",h.value=v.value="",N.value=[],Q(),A&&D(),a.value&&Se(0)});function ne(){sn(()=>{r.value&&Ti(r.value)})}function pe(){a.value=!0,document.addEventListener("pointerdown",tt,!0),ne(),ie()}function Ee(){a.value||(pe(),Se(0))}function ze(f=!1){clearTimeout(F),M+=1,f||(C.value="",p.value=[]),R.value=-1}function Oe(){a.value&&(a.value=!1,document.removeEventListener("pointerdown",tt,!0)),ze()}function ft(f){f.isComposing||(a.value||pe(),Se(180,!0))}function Se(f,y=!1){s.value=o.value;let c=s.value.trim();if(ze(y&&!!c),!c){ne();return}let x=M;F=setTimeout(async()=>{let _=await Ms(c,t.personalized).catch(()=>[]);M===x&&(C.value=c,p.value=_,_.length&&ne())},f)}function Ot(f,y){let c=(y||"").trim();if(!c)return[{text:f,match:!1}];let x=f.toLowerCase(),_=c.toLowerCase(),k=x.indexOf(_);return k<0?[{text:f,match:!1}]:[...k>0?[{text:f.slice(0,k),match:!1}]:[],{text:f.slice(k,k+c.length),match:!0},...k+c.length<f.length?[{text:f.slice(k+c.length),match:!1}]:[]]}function Ue(f){t.isVideoPage||t.openInNewTab?window.open(f,"_blank","noopener"):location.href=f}function Ie(){let f=n.value?.getRootNode?.()?.activeElement;return f&&n.value?.contains(f)?f:null}function ve(){let f=Ie();f?f.blur?.():i.value?.blur?.()}function ht(){!a.value&&!Ie()||(Oe(),ve())}function Lt(){document.hidden&&ht()}async function Ae(f){let y=(f??o.value).trim();if(!y){if(v.value){Oe(),ve(),Ue(v.value);return}let c=h.value.trim();if(!c)return;o.value=c,s.value=c,await Mr(c),Oe(),ve(),Ue(`https://search.bilibili.com/all?keyword=${encodeURIComponent(c)}`);return}o.value=y,s.value=y,await Mr(y),Oe(),ve(),Ue(`https://search.bilibili.com/all?keyword=${encodeURIComponent(y)}`)}function pt(){o.value="",s.value="",ze(),i.value?.focus(),Ee(),ne()}async function mt(f){await Rs(f)}async function It(){await Ps()}function Yt(f){return l.value||f.isComposing||f.keyCode===229}function je(f){if(V.onKeydown(f),!Yt(f)){if(f.key==="Escape"){f.preventDefault(),Oe(),ve();return}if(f.key==="Enter"){if(f.preventDefault(),f.repeat)return;R.value>=0&&p.value[R.value]?Ae(p.value[R.value].value):Ae();return}if(!(u.value||!p.value.length)){if(f.key==="ArrowDown"){f.preventDefault();let y=R.value<0?0:Math.min(p.value.length-1,R.value+1);R.value=y,o.value=p.value[y].value}else if(f.key==="ArrowUp")if(f.preventDefault(),R.value<=0)R.value=-1,o.value=s.value;else{let y=R.value-1;R.value=y,o.value=p.value[y].value}}}}function qe(f){V.onBlur();let y=f.relatedTarget;(!y||!n.value?.contains(y))&&Oe()}function tt(f){if(!a.value)return;let y=f.composedPath?.()||[];n.value&&!y.includes(n.value)&&Oe()}let u=fe(()=>C.value!==s.value.trim()),d=fe(()=>a.value&&(!C.value||p.value.length>0));return an(()=>{me(),window.addEventListener("blur",ht),document.addEventListener("visibilitychange",Lt),typeof requestIdleCallback=="function"?requestIdleCallback(Q):setTimeout(Q,300)}),In(()=>{A&&chrome.runtime?.id&&chrome.storage.onChanged.removeListener(H),ze(),V.onBlur(),window.removeEventListener("blur",ht),document.removeEventListener("visibilitychange",Lt),document.removeEventListener("pointerdown",tt,!0)}),(f,y)=>(w(),E("div",{ref_key:"rootRef",ref:n,class:"bh-search-wrap",onFocusout:qe},[m("form",{class:ce(["bh-search-box",{"is-focused":a.value}]),role:"search",onSubmit:y[6]||(y[6]=dt(c=>Ae(),["prevent"]))},[Ei(m("input",{ref_key:"inputRef",ref:i,"onUpdate:modelValue":y[0]||(y[0]=c=>o.value=c),class:"bh-search-input",type:"text",inputmode:"search",enterkeyhint:"search",accesskey:"s",maxlength:"100",autocomplete:"off",placeholder:g.value,"aria-label":"\u641C\u7D22 B \u7AD9\u5185\u5BB9",onFocus:Ee,onClick:Ee,onInput:ft,onCompositionstart:y[1]||(y[1]=c=>l.value=!0),onCompositionend:y[2]||(y[2]=c=>l.value=!1),onKeydown:je,onKeypress:y[3]||(y[3]=(...c)=>te(V).onKeypress&&te(V).onKeypress(...c)),onKeyup:y[4]||(y[4]=(...c)=>te(V).onKeyup&&te(V).onKeyup(...c))},null,40,jc),[[Si,o.value]]),o.value?(w(),E("button",{key:0,type:"button",class:"bh-search-clear","aria-label":"\u6E05\u7A7A\u641C\u7D22\u8BCD",onMousedown:y[5]||(y[5]=dt(()=>{},["prevent"])),onClick:pt},[z(le,{name:"close",size:14})],32)):W("v-if",!0),m("button",qc,[z(le,{name:"search",size:16})])],34),z(Wt,{css:!1,onLeave:te(zn)},{default:Mt(()=>[d.value?(w(),E("div",{key:0,ref_key:"panelRef",ref:r,class:"bh-search-panel","aria-busy":u.value},[p.value.length?(w(),E("div",{key:0,class:"bh-suggest-list",inert:u.value},[(w(!0),E(K,null,de(p.value,(c,x)=>(w(),E("button",{key:c.value,type:"button",class:ce(["bh-suggest-item",{"is-active":x===R.value}]),onMousedown:y[7]||(y[7]=dt(()=>{},["prevent"])),onClick:_=>Ae(c.value)},[z(le,{name:"search",size:14}),m("span",null,[(w(!0),E(K,null,de(Ot(c.value,C.value),(_,k)=>(w(),E("span",{key:k,class:ce({"bh-suggest-hl":_.match})},I(_.text),3))),128))])],42,Yc))),128))],8,Wc)):(w(),E(K,{key:1},[b.value.length?(w(),E("div",{key:0,class:"bh-search-section",inert:u.value},[m("div",Zc,[y[12]||(y[12]=m("span",{class:"bh-section-title"},"\u641C\u7D22\u5386\u53F2",-1)),m("button",{type:"button",class:"bh-text-btn",onMousedown:y[8]||(y[8]=dt(()=>{},["prevent"])),onClick:It},"\u6E05\u7A7A",32)]),m("div",Jc,[(w(!0),E(K,null,de(b.value,c=>(w(),E("span",{key:c,class:"bh-history-tag"},[m("button",{type:"button",class:"bh-history-btn",onMousedown:y[9]||(y[9]=dt(()=>{},["prevent"])),onClick:x=>Ae(c)},[m("span",Qc,I(c),1)],40,Xc),m("button",{type:"button",class:"bh-history-del","aria-label":`\u5220\u9664\u641C\u7D22\u5386\u53F2 ${c}`,onMousedown:y[10]||(y[10]=dt(()=>{},["prevent"])),onClick:x=>mt(c)}," \xD7 ",40,eu)]))),128))])],8,Gc)):W("v-if",!0),m("div",{class:"bh-search-section",inert:u.value},[y[13]||(y[13]=m("div",{class:"bh-section-head"},[m("span",{class:"bh-section-title"},"bilibili \u70ED\u641C")],-1)),B.value&&!N.value.length?(w(),E("div",nu,"\u6B63\u5728\u52A0\u8F7D\u70ED\u641C...")):N.value.length?(w(),E("div",iu,[(w(!0),E(K,null,de(N.value,c=>(w(),E("button",{key:c.keyword+c.rank,type:"button",class:"bh-trending-item",onMousedown:y[11]||(y[11]=dt(()=>{},["prevent"])),onClick:x=>Ae(c.keyword)},[m("span",{class:ce(["bh-rank",{"is-top":c.rank<=3}])},I(c.rank),3),m("span",ou,I(c.showName),1)],40,ru))),128))])):(w(),E("div",su,"\u6682\u65E0\u70ED\u641C\u6570\u636E"))],8,tu)],64))],8,Kc)):W("v-if",!0)]),_:1},8,["onLeave"])],544))}};var Gn={logo:{label:"\u9996\u9875",href:"https://www.bilibili.com/",hasPanel:!1},categories:{label:"\u5206\u533A",href:"https://www.bilibili.com/",hasPanel:!0},bangumi:{label:"\u756A\u5267",href:"https://www.bilibili.com/anime/",hasPanel:!1},live:{label:"\u76F4\u64AD",href:"https://live.bilibili.com/",hasPanel:!0},ranking:{label:"\u6392\u884C\u699C",href:"https://www.bilibili.com/v/popular/rank/all",hasPanel:!1},game:{label:"\u6E38\u620F\u4E2D\u5FC3",href:"https://game.bilibili.com/platform",hasPanel:!1},mall:{label:"\u4F1A\u5458\u8D2D",href:"https://show.bilibili.com/platform/home.html",hasPanel:!1},manga:{label:"\u6F2B\u753B",href:"https://manga.bilibili.com/",hasPanel:!1},download:{label:"\u4E0B\u8F7D\u5BA2\u6237\u7AEF",href:"https://app.bilibili.com/",hasPanel:!1}},dn={userInfo:{label:"\u767B\u5F55",href:"https://space.bilibili.com/",hasPanel:!0},vip:{label:"\u5927\u4F1A\u5458",href:"https://account.bilibili.com/big",hasPanel:!1},messages:{label:"\u6D88\u606F",href:"https://message.bilibili.com/",hasPanel:!0},dynamics:{label:"\u52A8\u6001",href:"https://t.bilibili.com/",hasPanel:!0},favorites:{label:"\u6536\u85CF",href:"https://space.bilibili.com/",hasPanel:!0},watchlater:{label:"\u7A0D\u540E\u518D\u770B",href:"https://www.bilibili.com/list/watchlater",hasPanel:!0},history:{label:"\u5386\u53F2",href:"https://www.bilibili.com/account/history",hasPanel:!0},upload:{label:"\u6295\u7A3F",href:"https://member.bilibili.com/platform/upload/video/frame",hasPanel:!0}},Ws=[{name:"\u756A\u5267",href:"https://www.bilibili.com/anime/",icon:"header-icon-anime"},{name:"\u56FD\u521B",href:"https://www.bilibili.com/guochuang/",icon:"header-icon-guochuang"},{name:"\u7535\u5F71",href:"https://www.bilibili.com/movie/",icon:"header-icon-movie"},{name:"\u7535\u89C6\u5267",href:"https://www.bilibili.com/tv/",icon:"header-icon-tv"},{name:"\u7EFC\u827A",href:"https://www.bilibili.com/variety/",icon:"header-icon-zongyi"},{name:"\u7EAA\u5F55\u7247",href:"https://www.bilibili.com/documentary/",icon:"header-icon-documentary"},{name:"\u52A8\u753B",href:"https://www.bilibili.com/v/douga/",icon:"header-icon-douga"},{name:"\u6E38\u620F",href:"https://www.bilibili.com/v/game/",icon:"header-icon-game"},{name:"\u9B3C\u755C",href:"https://www.bilibili.com/v/kichiku/",icon:"header-icon-kichiku"},{name:"\u97F3\u4E50",href:"https://www.bilibili.com/v/music/",icon:"header-icon-music"},{name:"\u821E\u8E48",href:"https://www.bilibili.com/v/dance/",icon:"header-icon-dance"},{name:"\u5F71\u89C6",href:"https://www.bilibili.com/v/cinephile/",icon:"header-icon-cinephile"},{name:"\u5A31\u4E50",href:"https://www.bilibili.com/v/ent/",icon:"header-icon-ent"},{name:"\u77E5\u8BC6",href:"https://www.bilibili.com/v/knowledge/",icon:"header-icon-knowledge"},{name:"\u79D1\u6280",href:"https://www.bilibili.com/v/tech/",icon:"header-icon-tech"},{name:"\u8D44\u8BAF",href:"https://www.bilibili.com/v/information/",icon:"header-icon-information"},{name:"\u7F8E\u98DF",href:"https://www.bilibili.com/v/food/",icon:"header-icon-food"},{name:"\u751F\u6D3B",href:"https://www.bilibili.com/v/life/",icon:"header-icon-life"},{name:"\u6C7D\u8F66",href:"https://www.bilibili.com/v/car/",icon:"header-icon-car"},{name:"\u65F6\u5C1A",href:"https://www.bilibili.com/v/fashion/",icon:"header-icon-fashion"},{name:"\u8FD0\u52A8",href:"https://www.bilibili.com/v/sports/",icon:"header-icon-sports"},{name:"\u52A8\u7269\u5708",href:"https://www.bilibili.com/v/animal/",icon:"header-icon-animal"}],Ys=[{name:"\u4E13\u680F",href:"https://www.bilibili.com/read/home",icon:"header-icon-read"},{name:"\u76F4\u64AD",href:"https://live.bilibili.com/",icon:"header-icon-live"},{name:"\u6D3B\u52A8",href:"https://www.bilibili.com/blackboard/x/act_list",icon:"header-icon-activit"},{name:"\u8BFE\u5802",href:"https://www.bilibili.com/cheese/",icon:"header-icon-mooc"},{name:"\u65B0\u6B4C\u70ED\u699C",href:"https://music.bilibili.com/pc/music-center/",icon:"header-icon-musicplus"},{name:"\u641E\u7B11",href:"https://www.bilibili.com/v/life/funny/",icon:"header-icon-gaoxiao"}],Gs=[{key:"reply",label:"\u56DE\u590D\u6211\u7684",href:"https://message.bilibili.com/#/reply"},{key:"at",label:"@ \u6211\u7684",href:"https://message.bilibili.com/#/at"},{key:"like",label:"\u6536\u5230\u7684\u8D5E",href:"https://message.bilibili.com/#/love"},{key:"sys",label:"\u7CFB\u7EDF\u6D88\u606F",href:"https://message.bilibili.com/#/system"},{key:"dm",label:"\u6211\u7684\u6D88\u606F",href:"https://message.bilibili.com/#/whisper"}],Zs=[{id:"article",label:"\u4E13\u680F\u6295\u7A3F",icon:"upload-article",href:"https://member.bilibili.com/platform/upload/text/apply"},{id:"audio",label:"\u97F3\u9891\u6295\u7A3F",icon:"upload-audio",href:"https://member.bilibili.com/platform/upload/audio/frame"},{id:"video",label:"\u89C6\u9891\u6295\u7A3F",icon:"upload-video",href:"https://member.bilibili.com/platform/upload/video/frame"},{id:"manage",label:"\u6295\u7A3F\u7BA1\u7406",icon:"upload-manage",href:"https://member.bilibili.com/platform/upload-manager/article"},{id:"creator",label:"\u521B\u4F5C\u9996\u9875",icon:"upload-creator",href:"https://member.bilibili.com/platform/home"}];var au={class:"bh-panel bh-user-panel"},lu={class:"bh-user-head"},cu=["href","target","aria-label"],uu=["src","alt"],du=["href","target"],fu={class:"bh-user-badges"},hu={key:0,class:"bh-vip-pill"},pu={key:1,class:"bh-senior"},mu=["aria-label","width","viewBox"],bu=["width","fill"],gu={fill:"white",transform:"translate(2 2)"},vu=["d"],yu={key:0,d:"M28 0L24 5H27L26 9L31 3.5H28Z"},_u={key:1,class:"bh-exp-box"},wu={class:"bh-exp-row"},xu={class:"bh-exp-bar"},Eu={class:"bh-coins-row"},Nu={class:"bh-coins-val"},ku={class:"bh-coins-val"},Cu={class:"bh-stats-grid"},Ou=["href","target"],Su={class:"bh-stat-num"},Tu=["href","target"],Du={class:"bh-stat-num"},Vu=["href","target"],Au={class:"bh-stat-num"},Mu=["href","target"],Ru={class:"bh-user-links"},Pu=["target"],Lu=["target"],Iu=["aria-expanded"],Fu=["inert"],Hu={class:"bh-user-options"},$u=["href","target"],Bu=["aria-expanded"],zu=["inert"],Uu={class:"bh-user-options"},ju=["aria-pressed","onClick"],qu=["disabled"],Ku={key:1,class:"bh-state-box"},Js={__name:"UserCard",props:{user:{type:Object,required:!0},stat:{type:Object,default:null},target:{type:String,default:"_self"},theme:{type:String,default:"auto"},dark:Boolean},setup(e){let t=e,n=q(!1),i=q(""),r=["game","mall","manga","download"].map(p=>Gn[p]),o={auto:"\u81EA\u52A8",light:"\u6D45\u8272",dark:"\u6DF1\u8272"};function s(p){chrome.storage.sync.set({theme:p}),i.value=""}let a=["M0 0H7V9H0ZM2 2V7H5V2Z","M1 0H5V7H7V9H0V7H3V2H1Z","M0 0H7V5H2V7H7V9H0V3H5V2H0Z","M0 0H7V9H0V7H5V5H2V3H5V2H0Z","M0 0H2V4H5V0H7V9H5V6H0Z","M0 0H7V2H2V3H7V9H0V7H5V5H0Z","M0 0H7V2H2V3H7V9H0ZM2 5V7H5V5Z"],l=["#c0c4cc","#c0c4cc","#95ddb2","#92d1e5","#ffb37c","#ff6c00","#ff0000"],g=fe(()=>t.user.isSenior&&t.user.level===6),h=fe(()=>Math.min(100,Math.max(0,Math.round(t.user.currentExp/t.user.nextExp*100)))),v=fe(()=>t.user?.mid?`https://space.bilibili.com/${t.user.mid}`:"https://space.bilibili.com/");function b(p){let C=Number(p??0);return Number.isFinite(C)?C>=1e4?(C/1e4).toFixed(1).replace(/\.0$/,"")+"\u4E07":String(C):"-"}async function N(){if(!n.value){n.value=!0;try{await Us()&&location.reload()}finally{n.value=!1}}}return(p,C)=>(w(),E("div",au,[e.user.isLogin?(w(),E(K,{key:0},[m("div",lu,[e.user.face?(w(),E("a",{key:0,class:"bh-user-avatar-link",href:v.value,target:e.target,"aria-label":e.user.uname},[m("img",{class:"bh-user-avatar",src:e.user.face,alt:e.user.uname,referrerpolicy:"no-referrer"},null,8,uu)],8,cu)):W("v-if",!0),m("a",{class:"bh-user-name",href:v.value,target:e.target},I(e.user.uname),9,du),m("div",fu,[e.user.isVip?(w(),E("span",hu,I(e.user.vipLabel||"\u5927\u4F1A\u5458"),1)):W("v-if",!0),e.user.isSenior?(w(),E("span",pu,"\u786C\u6838\u4F1A\u5458")):W("v-if",!0),(w(),E("svg",{class:"bh-level",role:"img","aria-label":"LV"+e.user.level,width:g.value?34:26,height:"13",viewBox:g.value?"0 0 34 13":"0 0 26 13"},[m("rect",{width:g.value?34:26,height:"13",rx:"1",fill:l[e.user.level]},null,8,bu),m("g",gu,[C[2]||(C[2]=m("path",{d:"M0 0H2V7H6V9H0ZM7 0H9V5L10.5 6.5 12 5V0H14V6L11 9H10L7 6Z"},null,-1)),m("path",{transform:"translate(15 0)","fill-rule":"evenodd",d:a[e.user.level]},null,8,vu),g.value?(w(),E("path",yu)):W("v-if",!0)])],8,mu))]),e.user.level<6&&e.user.nextExp>0?(w(),E("div",_u,[m("div",wu,[m("span",null,"\u5F53\u524D\u6210\u957F "+I(e.user.currentExp),1),m("span",null,"\u4E0B\u4E00\u7EA7 "+I(e.user.nextExp),1)]),m("div",xu,[m("div",{class:"bh-exp-fill",style:He({width:h.value+"%"})},null,4)])])):W("v-if",!0)]),m("div",Eu,[m("span",null,[C[3]||(C[3]=ut("\u786C\u5E01: ",-1)),m("strong",Nu,I(e.user.money),1)]),m("span",null,[C[4]||(C[4]=ut("B\u5E01: ",-1)),m("strong",ku,I(e.user.bcoin),1)])]),m("div",Cu,[m("a",{class:"bh-stat-item",href:`${v.value}/fans/follow`,target:e.target},[m("span",Su,I(e.stat?b(e.stat.following):"-"),1),C[5]||(C[5]=m("span",{class:"bh-stat-label"},"\u5173\u6CE8",-1))],8,Ou),m("a",{class:"bh-stat-item",href:`${v.value}/fans/fans`,target:e.target},[m("span",Du,I(e.stat?b(e.stat.follower):"-"),1),C[6]||(C[6]=m("span",{class:"bh-stat-label"},"\u7C89\u4E1D",-1))],8,Tu),m("a",{class:"bh-stat-item",href:`${v.value}/dynamic`,target:e.target},[m("span",Au,I(e.stat?b(e.stat.dynamicCount):"-"),1),C[7]||(C[7]=m("span",{class:"bh-stat-label"},"\u52A8\u6001",-1))],8,Vu)]),m("a",{class:"bh-user-vip",href:te(dn).vip.href,target:e.target},[z(le,{name:"vip",size:20}),C[8]||(C[8]=ut("\u5927\u4F1A\u5458\u4E2D\u5FC3",-1)),z(le,{name:"chevron",size:15})],8,Mu),m("div",Ru,[m("a",{class:"bh-menu-row",href:"https://account.bilibili.com/account/home",target:e.target},[z(le,{name:"profile",size:18}),C[9]||(C[9]=ut("\u4E2A\u4EBA\u4E2D\u5FC3",-1)),z(le,{name:"chevron",size:16})],8,Pu),m("a",{class:"bh-menu-row",href:"https://member.bilibili.com/platform/upload-manager/article",target:e.target},[z(le,{name:"upload-manage",size:18}),C[10]||(C[10]=ut("\u6295\u7A3F\u7BA1\u7406",-1)),z(le,{name:"chevron",size:16})],8,Lu),m("button",{type:"button",class:"bh-menu-row","aria-expanded":i.value==="services",onClick:C[0]||(C[0]=R=>i.value=i.value==="services"?"":"services")},[z(le,{name:"services",size:18}),C[11]||(C[11]=ut("\u63A8\u8350\u670D\u52A1",-1)),z(le,{name:"chevron",size:16})],8,Iu),m("div",{class:"bh-user-drawer",inert:i.value==="services"?null:!0},[m("div",Hu,[(w(!0),E(K,null,de(te(r),R=>(w(),E("a",{key:R.href,href:R.href,target:e.target},I(R.label),9,$u))),128))])],8,Fu),C[12]||(C[12]=m("div",{class:"bh-user-divider"},null,-1)),m("button",{type:"button",class:"bh-menu-row","aria-expanded":i.value==="theme",title:"\u8BBE\u7F6E BewlyHeader \u9876\u680F\u4E3B\u9898",onClick:C[1]||(C[1]=R=>i.value=i.value==="theme"?"":"theme")},[z(le,{name:"moon",size:18}),ut("\u4E3B\u9898: "+I(e.dark?"\u6DF1\u8272":"\u6D45\u8272"),1),z(le,{name:"chevron",size:16})],8,Bu),m("div",{class:"bh-user-drawer",inert:i.value==="theme"?null:!0},[m("div",Uu,[(w(),E(K,null,de(o,(R,B)=>m("button",{key:B,type:"button","aria-pressed":e.theme===B,onClick:V=>s(B)},I(R),9,ju)),64))])],8,zu),C[13]||(C[13]=m("div",{class:"bh-user-divider"},null,-1)),m("button",{type:"button",class:"bh-menu-row is-danger",disabled:n.value,onClick:N},[z(le,{name:"logout",size:18}),ut(I(n.value?"\u6B63\u5728\u9000\u51FA...":"\u9000\u51FA\u767B\u5F55"),1)],8,qu)])],64)):(w(),E("div",Ku,[...C[14]||(C[14]=[m("div",{style:{"font-weight":"600",color:"var(--bh-text-1)","font-size":"14px"}},"\u767B\u5F55\u540E\u89E3\u9501\u5B8C\u6574\u4F53\u9A8C",-1),m("div",null,"\u540C\u6B65\u5173\u6CE8\u52A8\u6001\u3001\u6536\u85CF\u5939\u3001\u7A0D\u540E\u518D\u770B\u4E0E\u5386\u53F2\u8FDB\u5EA6",-1),m("a",{class:"bh-login-cta",href:"https://passport.bilibili.com/login"},"\u7ACB\u5373\u767B\u5F55",-1)])]))]))}};var Wu={"aria-hidden":"true",style:{position:"absolute",width:"0",height:"0",overflow:"hidden"}},Xs=Object.assign({name:"CategoryIconsSprite"},{__name:"CategoryIconsSprite",setup(e){return(t,n)=>(w(),E("svg",Wu,[...n[0]||(n[0]=[Fn('<symbol id="header-icon-live" viewBox="0 0 1024 1024"><path d="M392.448 275.911a92.416 92.416 0 1 1-184.832 0 92.416 92.416 0 0 1 184.832 0" fill="#23ADE5"></path><path d="m826.624 464.583-63.744 36.864v-48.64a72.206 72.206 0 0 0-71.68-71.936H190.72a72.192 72.192 0 0 0-71.936 71.936v295.424a71.936 71.936 0 0 0 71.936 71.936H691.2a71.936 71.936 0 0 0 71.936-71.936v-23.808l63.488 37.888a51.2 51.2 0 0 0 76.8-44.544V508.871a51.2 51.2 0 0 0-76.8-44.288m-253.696-95.232c79.46.142 143.986-64.156 144.128-143.616.142-79.46-64.156-143.986-143.616-144.128-79.26-.142-143.701 63.858-144.128 143.104-.427 79.46 63.644 144.213 143.104 144.64h.512" fill="#48CFE5"></path><path d="m425.216 512.967 124.16 71.936a25.6 25.6 0 0 1 0 42.496l-124.16 71.68a25.6 25.6 0 0 1-37.12-21.248v-143.36a25.6 25.6 0 0 1 37.12-21.504" fill="#FDDE80"></path></symbol><symbol id="header-icon-anime" viewBox="0 0 1024 1024"><path d="m588.8 359.68-12.032-7.424L727.04 145.664a30.976 30.976 0 0 0-51.2-36.352l-153.6 210.176L281.6 170.24a30.976 30.976 0 1 0-33.024 52.736L486.4 369.92l-22.784 31.488a30.976 30.976 0 1 0 51.2 36.352l25.6-35.072 16.128 9.728A30.976 30.976 0 1 0 588.8 359.68zM710.4 850.688a53.248 53.248 0 1 0 106.496 0 53.248 53.248 0 1 0-106.496 0ZM261.12 797.44a53.248 53.248 0 1 0 53.504 53.248 53.248 53.248 0 0 0-53.504-53.248z" fill="#FB813A"></path><path d="M234.24 314.368h556.288q92.928 0 92.928 92.928V768q0 92.928-92.928 92.928H234.24q-92.928 0-92.928-92.928V407.296q0-92.928 92.928-92.928Z" fill="#FDDE80"></path><path d="M392.192 575.232a128.256 128.256 0 1 0 256.512 0 128.256 128.256 0 1 0-256.512 0Z" fill="#FFF"></path><path d="M476.928 546.56c0-26.88 19.2-37.632 42.24-25.6l49.664 28.672a25.6 25.6 0 0 1 0 48.64l-49.664 28.672c-23.04 13.568-42.24 2.56-42.24-24.32z" fill="#FB813A"></path></symbol><symbol id="header-icon-movie" viewBox="0 0 1024 1024"><path d="M954.624 452.864H919.04v-168.96a37.376 37.376 0 0 0-25.6-36.608 36.608 36.608 0 0 0-46.592 34.304v170.24H199.936V282.88a37.632 37.632 0 0 0-25.6-36.608A36.352 36.352 0 0 0 128 281.6v170.24H92.16a15.616 15.616 0 0 0-15.36 15.872V550.4a15.36 15.36 0 0 0 15.36 15.616h26.88v85.248a135.68 135.68 0 0 0 134.4 136.192h114.432a135.68 135.68 0 0 0 134.4-136.192v-20.992a7.936 7.936 0 0 1 7.68-7.936h25.6a7.68 7.68 0 0 1 7.68 7.936v20.992a135.936 135.936 0 0 0 134.4 136.192H793.6A135.68 135.68 0 0 0 928 651.264v-85.248h25.6a15.36 15.36 0 0 0 15.36-15.616v-81.664a15.616 15.616 0 0 0-15.36-15.872" fill="#E5E6E6"></path><path d="M361.216 727.552h-102.4A87.296 87.296 0 0 1 172.8 640v-79.872a61.184 61.184 0 0 1 60.416-61.44h153.6a61.184 61.184 0 0 1 60.416 61.44V640a87.296 87.296 0 0 1-86.528 87.552" fill="#FF5C7A"></path><path d="M685.568 727.552h102.4A87.296 87.296 0 0 0 873.984 640v-79.872a61.184 61.184 0 0 0-60.416-61.44h-153.6a61.184 61.184 0 0 0-60.416 61.44V640a87.296 87.296 0 0 0 86.528 87.552" fill="#2CBAE5"></path></symbol><symbol id="header-icon-guochuang" viewBox="0 0 1024 1024"><path d="M873.472 321.792c-46.08-46.592-102.4-73.472-161.536-40.192a177.152 177.152 0 0 0-51.2-161.536s-83.456 107.52-15.104 219.648c-12.288 13.568-24.32 27.136-36.352 39.424-26.88 27.136 14.592 69.12 41.216 41.984l68.608-69.632c40.704-40.96 76.8-23.808 112.896 12.288 26.624 26.88 68.096-15.104 41.472-41.984z" fill="#58D598"></path><path d="M705.024 344.576a189.696 189.696 0 0 0-270.848 0 195.072 195.072 0 0 0-41.216 62.464 249.088 249.088 0 0 0-177.664 74.496 256 256 0 0 0 0 359.68 248.576 248.576 0 0 0 354.816 0 256 256 0 0 0 73.472-179.2 190.976 190.976 0 0 0 61.44-41.728 195.84 195.84 0 0 0 0-275.712z" fill="#FF5C7A"></path><path d="M514.304 808.704a187.136 187.136 0 0 1-267.264-5.12 193.536 193.536 0 0 1 5.12-271.104s-45.056 120.832 43.776 214.272a210.176 210.176 0 0 0 218.368 61.952" fill="#F14767"></path></symbol><symbol id="header-icon-tv" viewBox="0 0 1024 1024"><path d="M271.616 247.808a212.224 212.224 0 0 0-49.664 172.8l25.6 126.72c56.832 21.76 60.16 87.552 67.328 149.248a1167.872 1167.872 0 0 1 190.208-14.08 1247.488 1247.488 0 0 1 196.096 14.08c7.68-61.696 4.352-126.72 59.904-148.736l25.6-128a211.712 211.712 0 0 0-49.92-172.288 218.624 218.624 0 0 0-165.12-74.752H436.736a218.624 218.624 0 0 0-165.12 74.752" fill="#FFB161"></path><path d="m505.088 412.672-34.816-34.56a19.456 19.456 0 0 0-27.392 27.392l25.6 25.6-25.6 25.6a19.456 19.456 0 0 0 27.392 27.392l34.816-34.56 35.072 34.56a18.688 18.688 0 0 0 13.568 5.632 19.456 19.456 0 0 0 13.824-33.024l-25.6-25.6 25.6-25.6a19.456 19.456 0 0 0-13.824-33.024 18.688 18.688 0 0 0-13.568 5.632z" fill="#FFE494"></path><path d="M822.016 482.56a130.816 130.816 0 0 0-133.888 128v68.864L320 680.96v-69.376a130.304 130.304 0 0 0-120.32-128h-13.568A81.92 81.92 0 0 0 102.4 563.2a76.8 76.8 0 0 0 0 13.312 79.104 79.104 0 0 0 38.912 54.784l8.96 4.352h2.304a25.6 25.6 0 0 1 15.36 22.016v63.744a112.384 112.384 0 0 0 80.896 105.472 51.2 51.2 0 0 0 98.816 5.888h313.088a51.2 51.2 0 0 0 98.816-5.888 112.384 112.384 0 0 0 79.104-105.472v-70.656a25.6 25.6 0 0 1 8.192-11.52h1.536l4.608-2.816a80.384 80.384 0 0 0 51.2-61.44v-12.032a81.92 81.92 0 0 0-83.712-79.616" fill="#FB952C"></path></symbol><symbol id="header-icon-zongyi" viewBox="0 0 1024 1024"><path d="M25.115 625.015c127-67.634 201.653-43.033 188.69 73.103l-.724 5.894c-13.961 104.648 52.674 162.367 81.945 128.3l1.698-2.123a24.976 24.976 0 1 1 40.211 29.646c-28.747 39.012-82.12 39.936-122.33 6.444-39.312-32.768-59.442-90.661-51.95-161.018l1.449-12.088.8-7.992c3.695-46.13-12.14-59.967-61.416-41.76l-8.517 3.347-9.166 3.922-9.79 4.495-10.49 5.145-11.114 5.695-5.844 3.072a24.976 24.976 0 1 1-23.477-44.082z" fill="#EC0000"></path><path d="m419.355 437.872 237.268 148.256-217.887 254.8a79.922 79.922 0 0 1-103.1 15.835l-18.806-11.738a79.922 79.922 0 0 1-30.97-99.628l133.52-307.525z" fill="#FF5C00"></path><path d="M385.488 416.718 690.49 607.282l-92.335 72.38c-29.621 20.454-77.899 9.74-144.859-32.094-66.984-41.86-97.78-80.572-92.384-116.137l24.576-114.713z" fill="#EC0000"></path><path d="M432.167 681.484a26.524 26.524 0 0 1 6.569 39.187l-19.107 23.577a22.828 22.828 0 0 1-38.412-23.976l12.862-27.499a26.524 26.524 0 0 1 38.088-11.289z" fill="#FFD3A5"></path><path d="M391.831 255.75c-76.025 121.631-39.036 281.9 82.62 357.9 121.656 76.026 281.924 39.038 357.925-82.619 76.026-121.63 39.037-281.9-82.62-357.9-121.655-76.026-281.899-39.037-357.925 82.62z" fill="#FF962A"></path><path d="m749.757 173.106 5.145 3.322a258.997 258.997 0 0 1 112.165 167.336 77.55 77.55 0 0 1-11.413 36.89c-35.066 56.17-139.364 54.271-232.973-4.222-93.584-58.443-140.987-151.377-105.897-207.547 6.894-11.04 16.484-19.856 28.148-26.4a259.047 259.047 0 0 1 204.8 30.621z" fill="#FFB468"></path><path d="M842.317 513.698a264.242 264.242 0 0 1-9.94 17.333c-76.026 121.657-236.27 158.645-357.901 82.645-121.681-76.026-158.67-236.27-82.67-357.926a278.773 278.773 0 0 1 11.24-16.559c-62.44 119.159-23.353 268.139 92.584 340.593 114.713 71.68 263.718 42.883 344.09-62.614l2.597-3.497z" fill="#FF6B18"></path><path d="M380.168 236.694c-49.702 79.522 16.234 210.394 147.231 292.24 131.022 81.87 277.53 83.743 327.23 4.22 16.434-26.299 20.23-58.193 13.188-92.11 13.986 45.955 11.189 90.787-12.138 128.125-58.468 93.559-219.686 98.33-360.049 10.615-140.363-87.715-206.748-234.696-148.28-328.28 23.477-37.588 62.889-59.816 110.717-67.309-33.967 8.492-61.315 25.975-77.9 52.499z" fill="#FFB468"></path><path d="m458.017 184.22 2.298-1.798c-26.824 21.054-43.833 37.338-51.05 48.877-43.858 70.182 17.657 187.742 139.313 263.743 121.657 76.025 253.952 79.572 297.81 9.39 7.742-12.388 14.86-33.642 21.354-63.787 7.143 34.041 3.396 66.085-13.112 92.51-49.702 79.522-196.209 77.673-327.23-4.222-131.023-81.845-196.934-212.717-147.232-292.24 16.584-26.523 43.932-44.006 77.849-52.473z" fill="#FFD3A5"></path></symbol><symbol id="header-icon-documentary" viewBox="0 0 1024 1024"><path d="M404.9 386.765c-70.897-2.565-143.347 12.06-196.65 38.182-48.848 23.963-117.63 89.46-121.928 135.563h735.323c-3.217 0-12.015-9.428-14.738-11.52-5.017-3.825-9.742-7.808-14.76-11.543-11.902-8.91-24.66-16.897-37.147-24.975a1040.175 1040.175 0 0 0-77.063-45.585c-52.47-27.945-107.865-50.805-165.69-65.002a533.88 533.88 0 0 0-107.347-15.12" fill="#47CFE5"></path><path d="M744.605 489.163c-12.713 32.31-136.71 36.765-181.395 36.765H137.802c-15.232 0-29.767 5.197-39.757 14.265-9.9 8.977-14.107 20.767-11.7 32.355 0 .112 0 .27.09.337 9.293 43.672 35.73 83.34 76.365 114.683 1.62 1.26 3.263 2.52 4.928 3.735 106.74 78.457 292.522 81.157 423.45 43.875 41.445-11.79 80.865-28.17 115.177-49.635 38.992-24.39 78.795-57.308 102.308-91.733 3.465-5.062 41.22-61.177 41.962-60.885l-106.02-43.762z" fill="#47CFE5"></path><path d="m918.058 505.317-29.88-17.077a75.082 75.082 0 0 0-70.11-2.138 75.375 75.375 0 0 0-37.418-59.354l-29.925-17.078a11.453 11.453 0 0 0-15.66 4.275l-7.83 13.703a59.063 59.063 0 0 0 21.96 80.572l15.795 9.045a.045.045 0 0 1-.045.045l51.48 29.43.045-.045 17.46 9.99a59.085 59.085 0 0 0 80.573-21.938l7.83-13.725a11.543 11.543 0 0 0-4.275-15.705" fill="#2BBAE4"></path><path d="M654.515 712.497C351.327 720.867 266.3 564.425 266.3 564.425H85.782a31.995 31.995 0 0 0 .63 8.46c9.293 43.672 35.73 83.34 76.365 114.683 1.62 1.282 3.263 2.52 4.928 3.735 106.717 78.457 292.5 81.18 423.428 43.875a509.692 509.692 0 0 0 63.382-22.68" fill="#E5E6E6"></path><path d="M654.515 712.497c-65.16 1.8-120.15-4.41-166.567-14.242-49.005-10.373-26.168 59.31-3.218 56.79 37.485-4.072 73.665-10.598 106.403-19.913a502.358 502.358 0 0 0 63.382-22.635" fill="#E4E5E4"></path><path d="M407.127 674.923c21.578 69.84 69.705 117.652 116.775 113.647 3.735-.338 6.233-4.072 5.513-7.74L504.98 655.212a5.715 5.715 0 0 0-6.682-4.5l-86.715 16.898a5.782 5.782 0 0 0-4.455 7.313" fill="#47CFE5"></path><path d="M441.238 614.712a29.295 29.295 0 1 1-58.613.023 29.295 29.295 0 0 1 58.612-.022" fill="#0099BC"></path><path d="M252.597 310.467a64.282 64.282 0 0 1 64.305-64.102c18.81 0 35.73 8.122 47.52 21.127a64.17 64.17 0 0 1 111.713 42.975 16.56 16.56 0 0 1-16.582 16.583 16.56 16.56 0 0 1-16.605-16.583 31.05 31.05 0 0 0-61.988-2.16h-.18l.113 77.468a16.582 16.582 0 1 1-33.188 0v-75.397c0-17.033-13.928-30.938-30.96-30.938a31.05 31.05 0 0 0-31.027 31.027 16.56 16.56 0 1 1-33.12 0" fill="#47CFE5"></path><path d="M364.332 408.027a22.253 22.253 0 0 1-22.207-22.23V310.4a25.358 25.358 0 1 0-50.715.09 22.23 22.23 0 0 1-44.415 0c0-38.453 31.365-69.75 69.907-69.75a69.75 69.75 0 0 1 47.52 18.765 70.2 70.2 0 0 1 47.61-18.765c38.453 0 69.75 31.297 69.75 69.75a22.23 22.23 0 0 1-44.437 0 25.425 25.425 0 0 0-50.738-1.778l-.157 2.385.09 74.7a22.253 22.253 0 0 1-22.208 22.23zm-47.542-134.19c20.16 0 36.562 16.403 36.562 36.563v75.42a10.98 10.98 0 1 0 21.915 0l-.09-83.093h.923a36.742 36.742 0 0 1 35.82-28.867c20.205 0 36.653 16.447 36.653 36.652a10.98 10.98 0 0 0 21.937 0c0-32.265-26.235-58.5-58.5-58.5-16.448 0-32.288 7.02-43.447 19.305l-4.163 4.545-4.162-4.612a58.635 58.635 0 0 0-43.336-19.283 58.635 58.635 0 0 0-58.657 58.5 10.957 10.957 0 0 0 21.915 0 36.675 36.675 0 0 1 36.63-36.63z" fill="#47CFE5"></path><path d="M389.87 621.283h-66.33a47.79 47.79 0 0 1-35.032-15.593l-23.715-25.695a28.575 28.575 0 0 0-20.88-9.293H91.048a6.525 6.525 0 1 1 0-13.095h152.887c11.453 0 22.567 4.928 30.488 13.523l23.715 25.718c6.66 7.2 15.93 11.34 25.425 11.34h66.33a6.525 6.525 0 1 1-.023 13.095" fill="#0099BC"></path></symbol><symbol id="header-icon-douga" viewBox="0 0 1024 1024"><path d="M273.408 166.912h477.696c58.368 0 105.984 47.616 105.984 105.984v477.696c0 58.368-47.616 105.984-105.984 105.984H273.408c-58.368 0-105.984-47.616-105.984-105.984V273.408c-.512-58.368 47.616-106.496 105.984-106.496z" fill="#7B78EB"></path><path d="M512 525.312v98.816c33.28-14.848 72.704.512 87.552 33.792 14.848 33.28-.512 72.704-33.792 87.552-16.896 7.68-35.84 7.68-53.248 0v111.616H273.408c-58.368 0-105.984-47.616-105.984-105.984V512H304.64c-21.504 19.456-24.064 53.248-4.608 74.752 19.456 21.504 53.248 24.064 74.752 4.608 21.504-18.944 24.064-53.248 4.608-74.752L374.784 512H512v-40.96c-4.096.512-9.216.512-13.312 0-51.2 0-86.016-47.616-86.016-105.984s20.992-108.032 86.016-108.032H512v-90.112h238.592c58.368 0 105.984 47.616 105.984 105.984V524.8H735.744c20.992-23.552 19.456-59.392-3.584-80.896-23.552-20.992-59.392-19.456-80.896 3.584-19.968 21.504-19.968 55.296 0 76.8H512z" fill="#9796ED"></path><path d="M512 525.312v98.816l13.312-4.096c35.84-7.68 72.704 15.872 79.872 52.224 7.68 35.84-18.432 72.192-54.272 78.848-4.096 1.024-8.704 1.024-13.312 1.024-9.216 0-16.384-3.072-25.088-6.144V857.6h-14.336V724.992l18.432 8.192c27.136 11.776 58.368-.512 70.144-27.648 11.776-27.136-.512-58.368-27.648-70.144-13.312-5.632-28.672-5.632-42.496 0l-18.432 8.192v-117.76h-98.304c14.848 33.28-.512 72.704-33.792 87.552-33.28 14.848-72.704-.512-87.552-33.792-7.68-16.896-7.68-35.84 0-53.248H166.912V512h137.216c-21.504 19.456-24.064 53.248-4.608 74.752 19.456 21.504 53.248 24.064 74.752 4.608 21.504-19.456 24.064-53.248 4.608-74.752L374.272 512H512v-39.936h-13.312c-51.2 0-86.016-47.104-86.016-105.984s20.992-109.568 86.016-109.568H512v-89.6h13.312v105.984h-26.624c-49.664 0-73.216 33.28-73.216 94.208 0 53.248 30.72 92.672 73.216 92.672 3.584.512 7.68.512 11.264 0l15.36-2.048V512h102.912c-13.824-35.84 4.096-76.8 40.448-90.624 35.84-13.824 76.8 4.096 90.624 40.448 6.144 15.872 6.144 33.792 0 50.176h97.792v13.312H736.256c20.992-23.552 19.456-59.392-3.584-80.896-23.552-20.992-59.392-19.456-80.896 3.584-19.968 21.504-19.968 55.296 0 76.8H512z" fill="#6A68C6"></path><path d="M444.928 693.248c-23.04 13.312-52.224 5.12-65.024-17.408-4.096-7.68-6.144-15.36-6.144-24.064V392.192c0-26.624 20.992-47.616 47.616-47.616 8.704 0 16.896 2.048 24.576 6.656L667.648 483.84c23.04 13.312 30.208 42.496 16.896 65.024-4.096 6.656-10.24 12.8-16.896 16.896" fill="#FDDE80"></path></symbol><symbol id="header-icon-game" viewBox="0 0 1024 1024"><path d="M256.512 166.144h510.976q90.112 0 90.112 90.112v510.976q0 90.112-90.112 90.112H256.512q-90.112 0-90.112-90.112V256.256q0-90.112 90.112-90.112Z" fill="#58D598"></path><path d="M307.2 325.632h136.448V462.08H307.2zm272.896 0h136.448V462.08H580.096zM443.648 462.336v75.776h-64.256v204.544h59.392V674.56h146.432v68.096h59.136V538.112h-64.256v-75.776H443.648z" fill="#17AD8A"></path></symbol><symbol id="header-icon-kichiku" viewBox="0 0 1024 1024"><path d="M918.784 510.208a187.904 187.904 0 0 0-88.832-159.488 156.416 156.416 0 0 0 1.792-22.016A150.784 150.784 0 0 0 620.8 190.208a151.04 151.04 0 0 0-216.32 0 150.784 150.784 0 0 0-210.944 138.496 156.416 156.416 0 0 0 1.792 22.016 187.648 187.648 0 0 0-13.824 309.504v1.536a215.296 215.296 0 0 0 332.8 179.2 215.04 215.04 0 0 0 332.8-179.2v-2.56a187.904 187.904 0 0 0 71.68-148.992z" fill="#FC6B8A"></path><path d="M680.704 479.744A150.528 150.528 0 0 1 572.672 435.2a150.016 150.016 0 0 1-120.064 0 150.528 150.528 0 0 1-108.032 45.824h-11.264v167.168A166.4 166.4 0 0 0 499.2 814.08h33.536a166.4 166.4 0 0 0 165.888-165.888V478.464a137.216 137.216 0 0 1-17.92 1.28z" fill="#FFF"></path><path d="M476.928 651.264a33.536 33.536 0 1 0 67.072 0 33.536 33.536 0 1 0-67.072 0Z" fill="#E2006C"></path><path d="M635.904 554.496H614.4v-21.504a12.032 12.032 0 0 0-11.776-11.776h-4.864a12.032 12.032 0 0 0-11.776 11.776v21.504h-21.248a11.776 11.776 0 0 0-11.776 11.52v5.12a11.776 11.776 0 0 0 11.776 11.52h21.248v21.504a12.032 12.032 0 0 0 11.776 11.776h4.864A12.032 12.032 0 0 0 614.4 604.16v-21.504h21.248a11.776 11.776 0 0 0 11.776-11.52v-5.12a11.776 11.776 0 0 0-11.52-11.52zm-179.968 0H435.2v-21.504a12.032 12.032 0 0 0-11.776-11.776h-4.864a12.032 12.032 0 0 0-11.776 11.776v21.504H384a11.776 11.776 0 0 0-11.776 11.52v5.12A11.776 11.776 0 0 0 384 582.656h21.248v21.504a12.032 12.032 0 0 0 11.776 11.776h4.864A12.032 12.032 0 0 0 435.2 604.16v-21.504h21.248a11.52 11.52 0 0 0 11.776-11.52v-5.12a11.52 11.52 0 0 0-12.288-11.52z" fill="#FF5C7A"></path><path d="M600.32 651.008a12.288 12.288 0 0 0-12.288 12.544c0 34.048-34.816 61.696-76.8 61.696s-76.8-27.648-76.8-61.696a12.544 12.544 0 1 0-25.6 0c0 47.616 45.824 86.528 102.4 86.528s102.4-38.912 102.4-86.528a12.544 12.544 0 0 0-13.312-12.544z" fill="#EB53A8"></path></symbol><symbol id="header-icon-music" viewBox="0 0 1024 1024"><path d="M881.92 460.8a335.36 335.36 0 0 0-334.336-335.104h-73.216A335.616 335.616 0 0 0 139.776 460.8v313.6a18.688 18.688 0 0 0 18.432 18.688h41.984c13.568 46.336 37.888 80.384 88.576 80.384h98.304a37.376 37.376 0 0 0 37.376-36.864l1.28-284.672a36.864 36.864 0 0 0-37.12-37.12h-99.84a111.616 111.616 0 0 0-51.2 12.8V454.4a242.432 242.432 0 0 1 241.664-241.664h67.328A242.176 242.176 0 0 1 787.968 454.4v74.496a110.592 110.592 0 0 0-54.272-14.08h-99.84a36.864 36.864 0 0 0-37.12 37.12v284.672a37.376 37.376 0 0 0 37.376 36.864h98.304c51.2 0 75.008-34.048 88.576-80.384h41.984a18.688 18.688 0 0 0 18.432-18.688z" fill="#45C7DD"></path><path d="m646.1859999999999 792.7090000000001.274-196.096q.046-32.512 32.558-32.466l1.024.001q32.512.045 32.466 32.557l-.274 196.096q-.045 32.512-32.557 32.467l-1.024-.002q-32.512-.045-32.467-32.557ZM307.26800000000003 792.7349999999999l.274-196.096q.045-32.512 32.557-32.467l1.024.002q32.512.045 32.467 32.557l-.274 196.096q-.045 32.512-32.557 32.466l-1.024-.001q-32.512-.045-32.467-32.557Z" fill="#FF5C7A"></path></symbol><symbol id="header-icon-dance" viewBox="0 0 1024 1024"><path d="M956.672 513.792a476.416 476.416 0 0 0-890.368 0L512 727.296l-95.232 45.568a117.76 117.76 0 0 0 192.256 0L512 727.04z" fill="#FC6B8A"></path><path d="m512 727.296 208.64-99.84a222.976 222.976 0 0 0-416.768 0z" fill="#FFF"></path><path d="m405.453 751.54 541.184-258.586 14.029 29.312-541.184 258.61z" fill="#FF5C7A"></path><path d="m666.624 545.792-18.688-15.36-112.64 135.424L575.488 492.8l-23.552-5.632-40.192 172.544-40.448-172.544-23.808 5.632 40.704 173.056-112.896-135.424-18.688 15.36 111.616 134.144-391.68-186.88L62.72 522.24 603.904 780.8l14.08-29.44-87.552-41.728 136.192-163.84z" fill="#F14767"></path></symbol><symbol id="header-icon-cinephile" viewBox="0 0 1024 1024"><path d="M226.816 201.728h571.136q79.616 0 79.616 79.616v458.24q0 79.616-79.616 79.616H226.816q-79.616 0-79.616-79.616v-458.24q0-79.616 79.616-79.616Z" fill="#9796ED"></path><path d="M222.976 269.312h77.056v57.856h-77.056zm167.168 0H467.2v57.856h-77.056zm167.168 0h77.056v57.856h-77.056zm167.168 0h77.056v57.856H724.48zM222.976 693.76h77.056v57.856h-77.056zm167.168 0H467.2v57.856h-77.056zm167.168 0h77.056v57.856h-77.056zM147.2 375.296h730.368v270.08H147.2z" fill="#7B78EA"></path><path d="m544.721 506.356 2.535-2.535q23.351-23.351 46.703 0l199.664 199.665q23.351 23.351 0 46.703l-2.534 2.534q-23.352 23.351-46.703 0L544.72 553.059q-23.351-23.352 0-46.703Z" fill="#FFD043"></path><path d="M708.352 418.816h-25.6v-24.32a13.568 13.568 0 0 0-13.568-13.568H665.6a13.312 13.312 0 0 0-13.312 13.568v24.32h-25.6a13.568 13.568 0 0 0-13.568 13.568v5.632a13.568 13.568 0 0 0 13.568 13.568h25.6v24.32a13.312 13.312 0 0 0 13.312 13.568h5.632a13.568 13.568 0 0 0 13.568-13.568v-24.32h25.6a13.312 13.312 0 0 0 13.312-13.568v-5.632a13.312 13.312 0 0 0-15.36-13.568zm-190.464 0h-25.6v-24.32a13.312 13.312 0 0 0-13.312-13.568h-5.632a13.568 13.568 0 0 0-13.568 13.568v24.32H435.2a13.312 13.312 0 0 0-13.312 13.568v5.632a13.312 13.312 0 0 0 13.312 13.568h25.6v24.32a13.568 13.568 0 0 0 13.568 13.568H480a13.312 13.312 0 0 0 13.312-13.568v-24.32h25.6a13.312 13.312 0 0 0 13.312-13.568v-5.632a13.312 13.312 0 0 0-14.336-13.568zm-24.32 153.344h-18.432v-18.432a10.24 10.24 0 0 0-10.24-10.24H460.8a10.24 10.24 0 0 0-10.24 10.24v18.432h-18.432a10.24 10.24 0 0 0-10.24 10.24v4.352a10.24 10.24 0 0 0 10.24 10.24h18.432V614.4a10.24 10.24 0 0 0 10.24 10.24h4.352a10.24 10.24 0 0 0 10.24-10.24v-18.432h18.432a10.24 10.24 0 0 0 10.24-10.24v-4.352a10.24 10.24 0 0 0-10.496-9.216z" fill="#FFD778"></path></symbol><symbol id="header-icon-ent" viewBox="0 0 1024 1024"><path d="m570.647 415.186 30.592 30.592q36.204 36.204 0 72.408l-360.59 360.59q-36.204 36.204-72.408 0l-30.593-30.592q-36.203-36.204 0-72.407l360.59-360.591q36.205-36.204 72.409 0Z" fill="#FF8693"></path><path d="m369.92 543.744 137.472-137.472a38.912 38.912 0 0 1 54.528 0l48.384 48.64a38.4 38.4 0 0 1 0 54.528L472.32 647.424z" fill="#FC6376"></path><path d="m298.989 643.872 72.601 72.576q12.855 12.85.004 25.705l-1.628 1.63q-12.85 12.854-25.705.004l-72.602-72.576q-12.854-12.85-.004-25.705l1.629-1.63q12.85-12.854 25.705-.004Z" fill="#FFA9B1"></path><path d="M737.024 547.584a99.328 99.328 0 0 1 62.72-62.72l51.2-13.568A27.136 27.136 0 0 0 864 421.632L826.624 384a98.816 98.816 0 0 1-22.784-85.76l16.896-63.232c7.168-27.136-8.96-43.52-36.096-36.096l-63.232 16.896a98.816 98.816 0 0 1-85.76-23.04l-37.376-36.864a27.136 27.136 0 0 0-49.408 13.312l-13.824 51.2a97.792 97.792 0 0 1-62.464 62.72l-51.2 13.824a27.136 27.136 0 0 0-13.312 49.408L445.44 384a97.536 97.536 0 0 1 23.04 85.504l-16.896 63.232c-7.424 27.392 8.96 43.52 36.096 36.352l63.232-16.896a97.792 97.792 0 0 1 85.76 22.784l37.376 37.376a26.88 26.88 0 0 0 49.408-13.312z" fill="#FDDE80"></path><path d="m886.272 417.536-74.752-75.008 30.464-114.432a41.216 41.216 0 0 0-8.704-41.472 41.728 41.728 0 0 0-41.472-7.424l-114.432 30.72-74.752-76.032a41.728 41.728 0 0 0-39.424-13.312 41.216 41.216 0 0 0-28.416 31.488l-27.392 102.4L404.48 281.6a42.24 42.24 0 0 0-31.744 28.16 42.24 42.24 0 0 0 13.312 40.448l74.752 75.008-30.72 114.432a41.728 41.728 0 0 0 8.96 41.472 37.888 37.888 0 0 0 27.392 10.752 56.832 56.832 0 0 0 14.08-2.048l114.432-30.72 74.752 75.008a45.824 45.824 0 0 0 31.232 14.336 34.304 34.304 0 0 0 8.96 0 41.216 41.216 0 0 0 28.416-31.488l27.392-102.4 102.4-27.392a41.984 41.984 0 0 0 31.488-28.416 40.96 40.96 0 0 0-13.312-41.216zm-84.736-203.52h5.12a16.896 16.896 0 0 1 0 5.12l-25.6 93.696-72.96-73.728zm-32 139.776-34.56 128-128 34.56-102.4-102.4 34.56-128 128-34.56zm-199.424-192c0-2.56 1.792-4.096 1.792-4.608a9.984 9.984 0 0 1 4.096 3.072l59.648 59.648-87.296 23.296zM412.416 323.84 409.6 320a12.8 12.8 0 0 1 4.864-2.048l81.152-21.76L472.064 384zm58.368 230.4a18.944 18.944 0 0 1-5.12 0 17.92 17.92 0 0 1 0-5.12l25.6-93.696L563.2 528.64zm230.4 51.2c0 2.816-1.536 4.096-1.536 4.864a20.992 20.992 0 0 1-4.352-3.328l-59.392-59.392 87.296-23.552zm156.16-156.16-81.152 21.76L799.488 384l59.392 59.392a40.96 40.96 0 0 1 3.328 3.84 12.8 12.8 0 0 1-4.096 2.56z" fill="#FCC029"></path></symbol><symbol id="header-icon-knowledge" viewBox="0 0 1024 1024"><path d="M492.27 147.73A255.343 255.343 0 0 1 627.2 620.261v51.2a37.547 37.547 0 0 1-25.6 34.134H379.733a44.655 44.655 0 0 1-25.6-34.134v-51.2A256.649 256.649 0 0 1 492.271 147.73z" fill="#FFA200"></path><path d="M550.4 534.93v-76.8h51.2c46.61 0 51.2-26.787 51.2-42.668v-128c0-23.116-17.203-42.666-51.2-42.666H388.267c-42.104 0-59.734 21.111-59.734 42.666v76.8h102.4v-68.266H550.4v119.466h-51.2c-60.501-.563-76.8 24.406-76.8 42.667v76.8h128zm-62.669 24.532a59.733 59.733 0 1 1-59.733 59.734 59.733 59.733 0 0 1 59.733-59.734z" fill="#FFF0D3"></path><path d="M354.133 739.738H627.2v8.533a128 128 0 0 1-128 128h-17.067a128 128 0 0 1-128-128v-8.533z" fill="#5FB5EC"></path><path d="M746.667 210.662h119.466a17.067 17.067 0 0 1 0 34.134H746.667a17.067 17.067 0 0 1 0-34.134zM806.4 150.93a17.067 17.067 0 0 1 17.067 17.067v119.466a17.067 17.067 0 0 1-34.134 0V167.996a17.067 17.067 0 0 1 17.067-17.067zM157.867 662.93h119.466a17.067 17.067 0 0 1 0 34.132H157.867a17.067 17.067 0 0 1 0-34.133zm59.733-59.734a17.067 17.067 0 0 1 17.067 17.066V739.73a17.067 17.067 0 0 1-34.134 0V620.262a17.067 17.067 0 0 1 17.067-17.066z" fill="#FFE074"></path><path d="M200.533 662.938h34.134v34.133h-34.134zM789.333 210.67h34.134v34.134h-34.134z" fill="#FFE074"></path></symbol><symbol id="header-icon-tech" viewBox="0 0 1024 1024"><path d="M510.208 683.264H396.032l-50.688 209.408h329.472l-50.688-209.408h-113.92z" fill="#FFD778"></path><path d="M535.552 150.528v-28.16a25.6 25.6 0 1 0-51.2 0v28.16A271.872 271.872 0 0 0 239.36 420.096v97.28a25.6 25.6 0 0 0 26.88 26.88h487.936a25.6 25.6 0 0 0 25.6-26.88v-97.28a271.616 271.616 0 0 0-244.224-269.568z" fill="#48CFE5"></path><path d="M228.864 464.64h562.432q103.168 0 103.168 103.168v15.36q0 103.168-103.168 103.168H228.864q-103.168 0-103.168-103.168v-15.36q0-103.168 103.168-103.168Z" fill="#2CBAE5"></path><path d="M742.4 537.6a37.632 37.632 0 1 0 37.632 37.632A37.376 37.376 0 0 0 742.4 537.6zm-465.664 0a37.632 37.632 0 1 0 37.632 37.632 37.632 37.632 0 0 0-37.632-37.632z" fill="#FFD778"></path></symbol><symbol id="header-icon-information" viewBox="0 0 1024 1024"><path d="M760.686 768a21.943 21.943 0 0 0 19.836 21.84l2.107.103a21.943 21.943 0 0 0 21.84-19.836l.102-2.107V321.829h29.258a58.514 58.514 0 0 1 58.514 58.514V819.2a58.514 58.514 0 0 1-58.514 58.514H190.17a58.514 58.514 0 0 1-58.514-58.514V204.8a58.514 58.514 0 0 1 58.514-58.514h512a58.514 58.514 0 0 1 58.515 58.514V768z" fill="#7DD3E0"></path><path d="M248.686 234.057h394.971q29.257 0 29.257 29.257V526.63q0 29.257-29.257 29.257H248.686q-29.257 0-29.257-29.257V263.314q0-29.257 29.257-29.257Z" fill="#3DA9D3"></path><path d="m404.773 300.515 129.462 80.925a15.945 15.945 0 0 1 0 27.063l-129.462 80.925a15.945 15.945 0 0 1-24.43-13.531v-161.85a15.945 15.945 0 0 1 24.43-13.532z" fill="#FFD469"></path><path d="M248.686 614.4h394.971q29.257 0 29.257 29.257t-29.257 29.257H248.686q-29.257 0-29.257-29.257t29.257-29.257ZM248.686 731.429h219.428q29.257 0 29.257 29.257t-29.257 29.257H248.686q-29.257 0-29.257-29.257t29.257-29.257Z" fill="#3DA9D3"></path></symbol><symbol id="header-icon-food" viewBox="0 0 1024 1024"><path d="M116.78099999999999 503.883a75.294 75.294 0 1 0 150.588 0 75.294 75.294 0 1 0-150.588 0ZM267.36899999999997 411.211a75.294 75.294 0 1 0 150.589 0 75.294 75.294 0 1 0-150.589 0Z" fill="#FA942D"></path><path d="M209.453 480.723a75.294 75.294 0 1 0 150.588 0 75.294 75.294 0 1 0-150.588 0Z" fill="#FE5D79"></path><path d="M638.042 532.841a127.428 127.428 0 1 0 254.856 0 127.428 127.428 0 1 0-254.856 0Z" fill="#FA942D"></path><path d="M499.05 457.547a133.21 133.21 0 1 0 266.42 0 133.21 133.21 0 1 0-266.42 0Z" fill="#FA942D"></path><path d="M522.21 556.017a150.588 150.588 0 1 0 301.176 0 150.588 150.588 0 1 0-301.176 0Z" fill="#FE5D79"></path><path d="M932.292 474.925a28.762 28.762 0 0 1 28.747 28.763l-.045 1.355-.09 1.355c-14.306 150.92-130.606 272.866-280.742 299.189l20.179 80.745a23.16 23.16 0 0 1-22.468 28.778H343.37a23.16 23.16 0 0 1-22.467-28.778l20.178-80.745C192.813 779.595 77.552 660.329 60.928 512.015l-.557-5.376a28.958 28.958 0 0 1 28.822-31.714h843.084z" fill="#FDDC7A"></path><path d="M442.549 196.924h136.147c21.263 0 39.8 14.457 44.95 35.087l60.732 242.914H336.866l60.732-242.899a46.336 46.336 0 0 1 44.95-35.102z" fill="#F6C338"></path><path d="M688.038 192.904c9.442-30.178 28.386-29.41 34.68-47.586 7.063-20.45 9.367-45.719 6.927-75.822 16.851 17.936 25.977 37.015 30.946 62.284 4.894 24.937-9.126 44.182-29.063 74.48-19.923 30.314-8.81 67.615 0 94.916-16.851-17.92-59.904-55.777-43.475-108.272zm-404.676-38.656c11.324-37.708 34.063-36.774 41.607-59.483C333.463 69.21 336.233 37.632 333.282 0c20.239 22.408 31.202 46.26 37.165 77.854 5.873 31.172-10.948 55.22-34.876 93.109-23.944 37.873-10.602 84.48 0 118.633-20.24-22.422-71.936-69.722-52.21-135.348z" fill="#C6D2E1"></path><path d="M510.63 706.605a92.672 92.672 0 0 1 92.672 92.672V915.11H417.958V799.277a92.672 92.672 0 0 1 92.672-92.672z" fill="#F5BC20"></path></symbol><symbol id="header-icon-life" viewBox="0 0 1024 1024"><path d="M881.408 664.064V504.32a168.192 168.192 0 0 0-128-162.56l-7.936-1.792v144.896a12.288 12.288 0 0 1-14.592 11.776 170.752 170.752 0 0 0-30.464-2.816H561.664v-27.648a37.632 37.632 0 0 1 11.776-27.648 175.872 175.872 0 0 0 57.856-135.68A179.2 179.2 0 0 0 460.8 132.352 175.872 175.872 0 0 0 279.808 308.48V409.6h32.256a225.536 225.536 0 0 0 15.872 19.2 36.608 36.608 0 0 1 9.472 25.6v42.496A193.792 193.792 0 0 0 179.2 712.96a197.12 197.12 0 0 0 197.12 166.656h325.12a148.48 148.48 0 0 0 45.568-6.144 217.088 217.088 0 0 0 64.256-31.744 176.896 176.896 0 0 0 18.176-15.616l4.608-4.352a156.16 156.16 0 0 0 47.36-111.872v-35.84c.512-3.072.256-6.656 0-9.984z" fill="#FFD778"></path><path d="M468.736 238.592a40.192 40.192 0 1 0 40.192 40.192 40.192 40.192 0 0 0-40.192-40.192zm-145.152 124.16H217.6a34.816 34.816 0 1 0 0 69.376h106.24a34.816 34.816 0 1 0 0-69.376z" fill="#FB813A"></path></symbol><symbol id="header-icon-car" viewBox="0 0 1024 1024"><path d="M210.688 588.8h25.6a51.2 51.2 0 0 1 51.2 45.568l14.08 128A51.2 51.2 0 0 1 256 819.2h-30.976a51.2 51.2 0 0 1-51.2-45.568l-14.08-128A51.2 51.2 0 0 1 204.8 588.8zm577.536 0h25.6a51.2 51.2 0 0 1 51.2 51.2 41.984 41.984 0 0 1 0 5.632l-14.08 128a51.2 51.2 0 0 1-51.2 45.568h-25.6a51.2 51.2 0 0 1-51.2-51.2 41.984 41.984 0 0 1 0-5.632l14.08-128a51.2 51.2 0 0 1 51.2-45.568zm118.272-195.84a38.656 38.656 0 0 1-25.6 48.128l-25.6 7.424a38.4 38.4 0 0 1-22.528-73.472l25.6-7.424a38.144 38.144 0 0 1 48.128 25.344zm-691.2 29.952a38.4 38.4 0 0 1-47.872 25.6l-25.6-7.424a38.656 38.656 0 0 1-25.6-48.128 38.144 38.144 0 0 1 47.872-25.6l25.6 7.424a38.4 38.4 0 0 1 25.6 48.128z" fill="#23ADE5"></path><path d="M292.608 201.216A1109.76 1109.76 0 0 1 512 179.2a1165.568 1165.568 0 0 1 224 22.016 51.2 51.2 0 0 1 38.144 32L870.4 486.4v230.4a25.6 25.6 0 0 1-25.6 25.6H179.2a25.6 25.6 0 0 1-25.6-25.6V486.4L256 232.704a51.2 51.2 0 0 1 36.608-31.488z" fill="#48CFE5"></path><path d="M230.4 512h102.4q25.6 0 25.6 25.6v25.6q0 25.6-25.6 25.6H230.4q-25.6 0-25.6-25.6v-25.6q0-25.6 25.6-25.6ZM691.2 512h102.4q25.6 0 25.6 25.6v25.6q0 25.6-25.6 25.6H691.2q-25.6 0-25.6-25.6v-25.6q0-25.6 25.6-25.6Z" fill="#FFF"></path><path d="M327.68 270.848A1000.96 1000.96 0 0 1 499.712 256a1429.248 1429.248 0 0 1 196.864 15.36 25.6 25.6 0 0 1 20.992 18.176l39.68 134.656a25.6 25.6 0 0 1-17.408 31.744 24.064 24.064 0 0 1-9.472 0q-125.184-12.032-230.4-12.032a1894.4 1894.4 0 0 0-204.8 11.264 25.6 25.6 0 0 1-28.16-22.784 25.6 25.6 0 0 1 0-9.984L307.2 288.768a25.6 25.6 0 0 1 20.48-17.92z" fill="#FDDE80"></path><path d="M614.4 358.4a102.4 102.4 0 0 0-100.864 86.784h51.2a51.2 51.2 0 0 1 99.072 5.12l51.2 4.352A102.4 102.4 0 0 0 614.4 358.4z" fill="#23ADE5"></path></symbol><symbol id="header-icon-fashion" viewBox="0 0 1024 1024"><path d="M691.2 204.8a44.032 44.032 0 0 1 29.952 34.048 117.76 117.76 0 0 1-13.056 76.8s-19.2 29.952-24.32 39.936a235.008 235.008 0 0 0-25.6 107.008v40.704H365.312v-39.424a235.008 235.008 0 0 0-25.6-107.008c-5.12-9.984-24.32-39.936-24.32-39.936a117.76 117.76 0 0 1-13.056-76.8 44.544 44.544 0 0 1 34.56-35.328v-57.088a29.952 29.952 0 0 1 27.136-31.744 29.952 29.952 0 0 1 27.648 31.744v73.728A237.056 237.056 0 0 0 512 253.952a241.408 241.408 0 0 0 125.184-35.072v-71.168a27.136 27.136 0 1 1 53.76 0z" fill="#FF6A9B"></path><path d="M658.432 487.936h-293.12L204.8 780.288a36.352 36.352 0 0 0 10.24 46.592 492.288 492.288 0 0 0 595.456 0 36.608 36.608 0 0 0 8.704-47.36z" fill="#FF9DC6"></path><path d="M409.6 537.6a9.984 9.984 0 0 0-13.568 4.608l-124.16 250.624a10.496 10.496 0 0 0 4.608 13.568 14.848 14.848 0 0 0 4.608 0 9.984 9.984 0 0 0 8.96-5.632l124.16-250.88A10.24 10.24 0 0 0 409.6 537.6zm46.336 105.472a9.984 9.984 0 0 0-12.032 7.424l-40.448 170.752a10.24 10.24 0 0 0 7.424 12.288h2.304a9.728 9.728 0 0 0 9.728-7.936l40.448-170.752a9.984 9.984 0 0 0-7.424-11.776zm294.912 148.736-124.16-250.624A9.984 9.984 0 0 0 614.4 537.6a10.24 10.24 0 0 0-4.608 13.312l124.16 250.88a9.984 9.984 0 0 0 8.96 5.632 14.848 14.848 0 0 0 4.608 0 10.496 10.496 0 0 0 3.328-15.616zM579.84 650.496a9.984 9.984 0 0 0-19.456 4.608l40.448 170.752a9.728 9.728 0 0 0 9.728 7.936h2.304a10.24 10.24 0 0 0 7.424-12.288z" fill="#FF6A9B"></path></symbol><symbol id="header-icon-sports" viewBox="0 0 1024 1024"><path d="m497.894 517.862 23.885 29.261a58.573 58.573 0 0 1-5.606 80.051L241.946 880.742a47.718 47.718 0 0 1-65.613-.768 49.818 49.818 0 0 1-4.301-66.816l108.57-136.37 126.105-158.362a58.573 58.573 0 0 1 91.187-.564z" fill="#1BAD8B"></path><path d="M698.931 153.6a117.146 117.146 0 0 1 11.418 233.728l60.416 45.9c4.352 3.329 10.163 3.918 15.104 1.588l73.625-34.637a46.285 46.285 0 0 1 59.11 17.587 44.34 44.34 0 0 1-11.929 59.316l-125.952 90.265a58.573 58.573 0 0 1-65.945 1.562l-66.048-42.752-44.135 47.77 70.605 83.327a58.012 58.012 0 0 1 4.608 6.196l1.946 3.302a58.573 58.573 0 0 1-22.861 79.616L466.79 852.71a49.382 49.382 0 0 1-65.74-16.998 52.096 52.096 0 0 1 11.904-68.582l105.548-83.175-106.29-68.3-1.537-1.025a59.75 59.75 0 0 1-.896-.614l-13.824-7.168a58.573 58.573 0 0 1-23.296-82.278l71.68-118.887-30.72-13.824a14.643 14.643 0 0 0-14.336 1.331l-80.486 55.604a48.87 48.87 0 0 1-62.669-5.965 39.347 39.347 0 0 1 1.792-56.858l128.282-115.149a58.573 58.573 0 0 1 57.446-12.032l143.54 47.258A117.146 117.146 0 0 1 698.93 153.6z" fill="#57D59A"></path></symbol><symbol id="header-icon-animal" viewBox="0 0 1024 1024"><path d="M517.376 465.152a144.924 144.924 0 0 1 137.529 99.214c1.28 3.926 2.275 7.85 2.901 11.805a132.267 132.267 0 0 1-14.279 263.765H380.473a132.267 132.267 0 0 1-14.25-263.794 74.044 74.044 0 0 1 2.872-11.776 144.924 144.924 0 0 1 137.529-99.214h10.752zm-96.683-47.047c50.262-3.783 85.618-59.165 79.047-123.733-6.599-64.57-52.65-113.892-102.912-110.109-50.232 3.755-85.617 59.165-79.018 123.733 6.599 64.57 52.65 113.864 102.912 110.08zm182.614 0c50.233 3.755 96.284-45.511 102.883-110.109 6.6-64.568-28.786-119.978-79.018-123.733-50.262-3.783-96.313 45.511-102.912 110.08-6.6 64.569 28.785 119.979 79.018 123.733zM717.426 551.14c39.082 21.816 96.91-4.267 129.138-58.226 32.256-53.96 26.709-115.37-12.374-137.188-39.11-21.817-96.938 4.267-129.166 58.226-32.256 53.96-26.71 115.37 12.402 137.188zm-410.852 0c39.111-21.817 44.658-83.229 12.402-137.188-32.228-53.96-90.055-80.043-129.138-58.226-39.11 21.817-44.658 83.229-12.43 137.188 32.256 53.959 90.084 80.042 129.166 58.226z" fill="#FB7299"></path><path d="M621.511 113.778c76.231-.939 138.468 74.012 149.504 173.34 37.746-13.312 75.861-12.914 107.293 4.324 70.712 38.77 80.753 147.968 22.442 243.91a272.327 272.327 0 0 1-71.11 78.337c9.158 22.87 14.221 47.843 14.221 73.984v23.438a199.111 199.111 0 0 1-199.11 199.111H379.25a199.111 199.111 0 0 1-199.111-199.11v-23.44c0-26.168 5.063-51.114 14.222-74.012a272.1 272.1 0 0 1-71.111-78.307c-58.311-95.943-48.27-205.141 22.442-243.911 31.432-17.238 69.547-17.636 107.321-4.352 11.008-99.3 73.245-174.25 149.476-173.312 42.41.54 81.152 24.462 109.511 62.777 28.36-38.287 67.1-62.237 109.511-62.777z" fill="#FFD7E7"></path><path d="M512 465.152a141.198 141.198 0 0 1 134.741 98.958l.086.256c1.905 6.087 3.015 12.231 3.356 18.29a132.267 132.267 0 0 1-9.728 264.164h-256.91a132.267 132.267 0 0 1-9.671-264.192l-.2 4.58a76.853 76.853 0 0 1 3.5-22.842l.085-.284A141.198 141.198 0 0 1 512 465.18zm-91.307-47.047c50.262-3.783 85.618-59.165 79.047-123.733-6.599-64.57-52.65-113.892-102.912-110.109-50.232 3.755-85.617 59.165-79.018 123.733 6.599 64.57 52.65 113.864 102.912 110.08zm182.614 0c50.233 3.755 96.284-45.511 102.883-110.109 6.6-64.568-28.786-119.978-79.018-123.733-50.262-3.783-96.313 45.511-102.912 110.08-6.6 64.569 28.785 119.979 79.018 123.733zM717.426 551.14c39.082 21.816 96.91-4.267 129.138-58.226 32.256-53.96 26.709-115.37-12.374-137.188-39.11-21.817-96.938 4.267-129.166 58.226-32.256 53.96-26.71 115.37 12.402 137.188zm-410.852 0c39.111-21.817 44.658-83.229 12.402-137.188-32.228-53.96-90.055-80.043-129.138-58.226-39.11 21.817-44.658 83.229-12.43 137.188 32.256 53.959 90.084 80.042 129.166 58.226z" fill="#FB7299"></path></symbol><symbol id="header-icon-read" viewBox="0 0 1024 1024"><path d="M778.496 142.08h-537.6a56.832 56.832 0 0 0-60.16 54.016v630.528a56.832 56.832 0 0 0 59.136 54.016h537.6a56.832 56.832 0 0 0 59.136-54.016V196.096a56.832 56.832 0 0 0-59.136-54.016z" fill="#54E2E2"></path><path d="M298.496 679.168h421.376a25.6 25.6 0 0 0 0-52.736H298.496a25.6 25.6 0 1 0 0 52.736zm421.376 53.76H298.496a25.6 25.6 0 1 0 0 52.736h421.376a25.6 25.6 0 0 0 0-52.736zM352.256 237.056h314.112q80.128 0 80.128 80.128v154.368q0 80.128-80.128 80.128H352.256q-80.128 0-80.128-80.128V317.184q0-80.128 80.128-80.128Z" fill="#23ADE5"></path><path d="M355.584 361.472a49.408 49.408 0 1 0 98.816 0 49.408 49.408 0 1 0-98.816 0ZM375.552 551.936l120.832-144.384a44.544 44.544 0 0 1 68.352 0l120.832 144.384z" fill="#2EC3E5"></path></symbol><symbol id="header-icon-activit" viewBox="0 0 1024 1024"><path d="M518.656 475.904a223.488 223.488 0 0 1-23.296-75.52 366.08 366.08 0 0 1 81.408 14.592 623.104 623.104 0 0 1-58.112 60.928m-69.888-119.04c-11.52-58.112-8.704-55.296-25.6-156.928a265.984 265.984 0 0 0-78.336 46.592c51.2 104.448 60.928 165.376 92.928 290.304 51.2-5.632 211.968-40.704 226.56-130.56 8.704-64-142.336-64-215.04-49.408m37.12 267.264a263.424 263.424 0 0 0-107.52 69.632l43.52 153.6a47.872 47.872 0 0 1-92.928 23.296L216.576 473.088l-72.704-204.8c2.816-5.632 5.888-8.704 8.704-14.336l-14.592-51.2a46.08 46.08 0 0 1 32-57.856 47.616 47.616 0 0 1 58.112 34.304v2.816a334.848 334.848 0 0 1 98.816-43.52c177.152-46.592 203.264 55.04 429.824 23.296L890.368 588.8c-171.52 90.112-232.448-11.52-403.712 35.072" fill="#F39800"></path></symbol><symbol id="header-icon-musicplus" viewBox="0 0 1024 1024"><path d="M153.6 256h716.8q25.6 0 25.6 25.6v512q0 25.6-25.6 25.6H153.6q-25.6 0-25.6-25.6v-512q0-25.6 25.6-25.6Z" fill="#3DA9D3"></path><path d="M153.6 256h153.6v563.2H153.6a25.6 25.6 0 0 1-25.6-25.6v-512a25.6 25.6 0 0 1 25.6-25.6zm716.8 0H716.8v563.2h153.6a25.6 25.6 0 0 0 25.6-25.6v-512a25.6 25.6 0 0 0-25.6-25.6z" fill="#7DD3E0"></path><path d="M783.36 320h46.08q15.36 0 15.36 15.36v20.48q0 15.36-15.36 15.36h-46.08q-15.36 0-15.36-15.36v-20.48Q768 320 783.36 320ZM783.36 448h46.08q15.36 0 15.36 15.36v20.48q0 15.36-15.36 15.36h-46.08q-15.36 0-15.36-15.36v-20.48Q768 448 783.36 448ZM783.36 576h46.08q15.36 0 15.36 15.36v20.48q0 15.36-15.36 15.36h-46.08q-15.36 0-15.36-15.36v-20.48Q768 576 783.36 576ZM783.36 704h46.08q15.36 0 15.36 15.36v20.48q0 15.36-15.36 15.36h-46.08q-15.36 0-15.36-15.36v-20.48Q768 704 783.36 704Z" fill="#3DA9D3"></path><path d="M576 180.736c8.78-2.611 15.898-1.92 21.35 2.074 5.479 3.993 11.008 9.83 16.64 17.459 5.607 7.654 12.544 16.256 20.762 25.856 8.243 9.574 19.456 18.509 33.69 26.777 12.236 7.68 22.963 12.954 32.204 15.77l25.959 7.86a146.846 146.846 0 0 1 23.654 9.266s17.741 9.984 25.523 20.48c8.116 10.906 14.874 19.661 16.615 30.976 1.715 11.341 1.613 21.914-.461 31.693a72.73 72.73 0 0 1-9.574 24.576c-4.276 6.58-7.86 9.933-10.752 9.933-2.868.026-5.402-1.613-7.604-5.043-2.227-3.38-3.84-9.984-4.864-19.763-1.69-15.872-6.656-27.034-14.976-33.46-8.32-6.425-21.35-9.984-39.142-10.726a96.051 96.051 0 0 1-48.922-15.616 283.047 283.047 0 0 1-34.97-26.803c-8.882-7.373-15.794-9.549-20.889-6.298-4.992 3.226-7.577 8.115-7.731 14.746l-.563 26.752-6.707 273.792-.794 35.405c.154 9.856-1.664 21.196-5.427 33.996-3.789 12.8-10.675 25.293-20.66 37.453-9.932 12.16-23.09 23.22-39.475 33.229s-36.582 17.357-60.595 22.067c-24.448 4.762-46.413 3.584-65.894-3.507-19.456-7.091-34.381-17.434-44.775-31.027-10.24-12.928-15.436-29.594-14.77-47.514.69-18.048 8.857-36.045 24.473-53.965s32.435-31.283 50.432-40.115a198.81 198.81 0 0 1 51.814-17.715 178.842 178.842 0 0 1 44.314-3.02c13.005 1.049 22.579 2.38 28.749 3.942 0 0 6.45-280.167 8.294-341.607.23-12.109 3.584-22.323 9.933-30.976 6.4-8.55 14.771-14.208 25.139-16.947zm160.922 288.18a12.8 12.8 0 0 1 .358 2.969v40.96l41.728-6.912a12.8 12.8 0 0 1 14.9 12.595v15.002a12.8 12.8 0 0 1-10.702 12.646l-45.952 7.629.026 45.363a12.8 12.8 0 0 1-9.83 12.442l-15.36 3.66a12.8 12.8 0 0 1-15.77-12.441V560.64l-41.114 6.86a12.8 12.8 0 0 1-14.899-12.62v-15.002a12.8 12.8 0 0 1 10.701-12.646l45.312-7.552v-44.134a12.8 12.8 0 0 1 9.83-12.468l15.36-3.635a12.8 12.8 0 0 1 15.412 9.472z" fill="#FFD469"></path><path d="M194.56 320h46.08Q256 320 256 335.36v20.48q0 15.36-15.36 15.36h-46.08q-15.36 0-15.36-15.36v-20.48q0-15.36 15.36-15.36ZM194.56 448h46.08Q256 448 256 463.36v20.48q0 15.36-15.36 15.36h-46.08q-15.36 0-15.36-15.36v-20.48q0-15.36 15.36-15.36ZM194.56 576h46.08Q256 576 256 591.36v20.48q0 15.36-15.36 15.36h-46.08q-15.36 0-15.36-15.36v-20.48q0-15.36 15.36-15.36ZM194.56 704h46.08Q256 704 256 719.36v20.48q0 15.36-15.36 15.36h-46.08q-15.36 0-15.36-15.36v-20.48q0-15.36 15.36-15.36Z" fill="#3DA9D3"></path></symbol><symbol id="header-icon-gaoxiao" viewBox="0 0 1024 1024"><path d="M512 131.282c-210.288 0-380.718 170.43-380.718 380.718S301.712 892.718 512 892.718 892.718 722.288 892.718 512c0-209.841-170.43-380.718-380.718-380.718zm0 675.998c-132.359 0-239.511-102.715-239.511-229.744 0-110.697 107.126-42.64 239.511-42.64 132.359 0 239.511-65.825 239.511 42.614C751.065 704.118 643.912 807.253 512 807.253z" fill="#FFD46A"></path><path d="M512 807.28c-132.359 0-239.511-102.715-239.511-229.744 0-110.697 107.126-42.64 239.511-42.64 132.359 0 239.511-65.825 239.511 42.614C751.065 704.118 643.912 807.253 512 807.253z" fill="#FFF"></path><path d="M511.79 667.097c-61.571 0-112.955 30.877-126.687 72.651a220.554 220.554 0 0 0 253.794 0C624.3 698 572.915 667.097 511.79 667.097zM280.839 304.102a26.256 26.256 0 0 1 32.111-13.654l2.862 1.13 127.344 60.205a26.256 26.256 0 0 1 3.36 45.608l-2.966 1.706-122.224 60.206a26.256 26.256 0 0 1-25.863-45.607l2.652-1.497 73.44-36.207-78.192-36.943a26.256 26.256 0 0 1-13.653-32.112l1.129-2.835zm463.662 0a26.256 26.256 0 0 0-32.112-13.654l-2.836 1.13-127.37 60.205a26.256 26.256 0 0 0-3.334 45.608l2.94 1.706 122.224 60.206a26.256 26.256 0 0 0 25.889-45.607l-2.678-1.497-73.413-36.207 78.191-36.943a26.256 26.256 0 0 0 13.654-32.112l-1.155-2.835z" fill="#FD621D"></path></symbol><symbol viewBox="0 0 40 40" id="header-icon-mooc"><rect width="14" height="3" rx="1.5" transform="matrix(-.17365 .9848 -.98266 -.18541 17.38 20)" fill="#FFD778"></rect><rect width="14" height="3" rx="1.5" transform="matrix(-.17365 -.9848 .98681 -.16186 26.425 33.752)" fill="#FFD778"></rect><rect x="7" y="6" width="26.654" height="20.042" rx="2" fill="#7B78EA"></rect><rect x="4" y="23.815" width="32" height="3" rx="1.5" fill="#FFD778"></rect><path fill-rule="evenodd" clip-rule="evenodd" d="m24.638 15.197-5.43 3.671a.753.753 0 0 1-.59.113.756.756 0 0 1-.279-.13.8.8 0 0 1-.21-.235.82.82 0 0 1-.129-.442v-7.35a.854.854 0 0 1 .233-.583.767.767 0 0 1 .555-.24.715.715 0 0 1 .42.129l5.43 3.67a.832.832 0 0 1 .344.521.87.87 0 0 1-.105.624.79.79 0 0 1-.239.252Z" fill="#FFD778"></path></symbol>',28)])]))}});var Yu={key:0,class:"bh-panel bh-categories-panel"},Gu={class:"bh-cat-grid"},Zu=["href","target"],Ju={class:"bh-cat-svg","aria-hidden":"true"},Xu=["href"],Qu={class:"bh-cat-extra"},ed=["href","target"],td={class:"bh-cat-chip-svg","aria-hidden":"true"},nd=["href"],id={key:1,class:"bh-panel bh-live-panel"},rd={class:"bh-panel-body"},od={key:0,class:"bh-state-box"},sd={key:1,class:"bh-state-box"},ad={key:2,class:"bh-state-box"},ld={key:3,class:"bh-media-list"},cd=["href","target"],ud={class:"bh-live-avatar-wrap"},dd=["src","alt"],fd={class:"bh-live-info"},hd={class:"bh-live-name"},pd={class:"bh-live-title"},md={class:"bh-panel-footer"},bd=["target"],gd={key:2,class:"bh-panel bh-messages-panel"},vd=["href","target"],yd={key:0,class:"bh-row-badge"},_d={key:3,class:"bh-panel bh-feed-panel"},wd={class:"bh-panel-head"},xd={class:"bh-panel-tabs"},Ed={key:0,class:"bh-state-box"},Nd={key:0,class:"bh-state-box"},kd={key:1,class:"bh-state-box"},Cd={key:2,class:"bh-media-list"},Od=["href","target"],Sd={key:0,class:"bh-thumb-wrap"},Td=["src","alt"],Dd={key:0,class:"bh-thumb-badge"},Vd={class:"bh-media-info"},Ad={class:"bh-media-title"},Md={class:"bh-media-meta"},Rd={class:"bh-media-author"},Pd=["src"],Ld={class:"bh-panel-footer"},Id=["target"],Fd={key:4,class:"bh-panel bh-fav-panel"},Hd={key:0,class:"bh-state-box"},$d={key:1,class:"bh-fav-layout"},Bd={class:"bh-fav-folders"},zd=["onClick"],Ud={class:"bh-fav-folder-name"},jd={class:"bh-fav-folder-count"},qd={class:"bh-fav-items"},Kd={key:0,class:"bh-state-box"},Wd={key:1,class:"bh-state-box"},Yd={key:2,class:"bh-media-list"},Gd=["href","target"],Zd={class:"bh-thumb-wrap"},Jd=["src","alt"],Xd={key:1,class:"bh-thumb-badge"},Qd={class:"bh-media-info"},e1={class:"bh-media-title"},t1={class:"bh-media-meta"},n1={class:"bh-media-author"},i1={key:2,class:"bh-panel-footer"},r1=["href","target"],o1=["href","target"],s1={key:5,class:"bh-panel bh-feed-panel"},a1={class:"bh-panel-head"},l1={class:"bh-panel-title"},c1={class:"bh-panel-body"},u1={key:0,class:"bh-state-box"},d1={key:1,class:"bh-state-box"},f1={key:2,class:"bh-state-box"},h1={key:3,class:"bh-media-list"},p1=["href","target"],m1={class:"bh-thumb-wrap"},b1=["src","alt"],g1={key:1,class:"bh-thumb-badge"},v1={key:2,class:"bh-thumb-progress"},y1={class:"bh-media-info"},_1={class:"bh-media-title"},w1={class:"bh-media-meta"},x1={class:"bh-media-author"},E1=["onClick"],N1={key:0,class:"bh-panel-footer"},k1=["target"],C1=["target"],O1={key:6,class:"bh-panel bh-feed-panel"},S1={class:"bh-panel-head"},T1={class:"bh-panel-body"},D1={key:0,class:"bh-state-box"},V1={key:1,class:"bh-state-box"},A1={key:2,class:"bh-state-box"},M1={key:3,class:"bh-media-list"},R1=["href","target"],P1={class:"bh-thumb-wrap"},L1=["src","alt"],I1={key:1,class:"bh-thumb-badge"},F1={key:2,class:"bh-thumb-progress"},H1={class:"bh-media-info"},$1={class:"bh-media-title"},B1={class:"bh-media-meta"},z1={class:"bh-media-author"},U1={class:"bh-panel-footer"},j1=["target"],q1={key:7,class:"bh-panel bh-upload-panel"},K1={class:"bh-upload-row"},W1=["href","target"],Y1={class:"bh-upload-icon"},G1={class:"bh-upload-label"},Rr={__name:"FeedPopovers",props:{panel:{type:String,required:!0},user:{type:Object,required:!0},unread:{type:Object,required:!0},target:{type:String,default:"_self"},loading:{type:Boolean,default:!1},dynamicsTab:{type:String,default:"video"},dynamics:{type:Array,default:()=>[]},favFolders:{type:Array,default:()=>[]},activeFavId:{type:[Number,String,null],default:null},favItems:{type:Array,default:()=>[]},watchlater:{type:Array,default:()=>[]},history:{type:Array,default:()=>[]},liveList:{type:Array,default:()=>[]}},emits:["change-dynamics-tab","select-fav-folder","remove-watchlater"],setup(e,{emit:t}){let n=e,i=t,r=q(""),o=q(null),s=Di(),a=fe(()=>n.loading&&!n.dynamics.length?`${n.dynamicsTab}:loading`:n.dynamics.length?`${n.dynamicsTab}:list`:`${n.dynamicsTab}:empty`);function l(b,N){o.value&&(o.value.scrollTop=0),_s(b,N)}let g=fe(()=>{let b=r.value.trim().toLowerCase();return b?n.history.filter(N=>(N.title||"").toLowerCase().includes(b)||(N.authorName||"").toLowerCase().includes(b)):n.history}),h=fe(()=>n.user?.mid?`https://space.bilibili.com/${n.user.mid}/favlist`:"https://space.bilibili.com/"),v=fe(()=>n.activeFavId?`https://www.bilibili.com/list/ml${n.activeFavId}`:h.value);return(b,N)=>e.panel==="categories"?(w(),E("div",Yu,[z(Xs),m("div",Gu,[(w(!0),E(K,null,de(te(Ws),p=>(w(),E("a",{key:p.name,class:"bh-cat-item",href:p.href,target:e.target},[(w(),E("svg",Ju,[m("use",{href:"#"+p.icon},null,8,Xu)])),m("span",null,I(p.name),1)],8,Zu))),128))]),m("div",Qu,[(w(!0),E(K,null,de(te(Ys),p=>(w(),E("a",{key:p.name,class:"bh-cat-chip",href:p.href,target:e.target},[(w(),E("svg",td,[m("use",{href:"#"+p.icon},null,8,nd)])),m("span",null,I(p.name),1)],8,ed))),128))])])):e.panel==="live"?(w(),E("div",id,[N[9]||(N[9]=m("div",{class:"bh-panel-head"},[m("span",{class:"bh-panel-title"},"\u6B63\u5728\u76F4\u64AD")],-1)),m("div",rd,[e.user.isLogin?e.loading&&!e.liveList.length?(w(),E("div",sd,"\u6B63\u5728\u52A0\u8F7D\u5F00\u64AD\u5217\u8868...")):e.liveList.length?(w(),E("div",ld,[(w(!0),E(K,null,de(e.liveList,p=>(w(),E("a",{key:p.roomid,class:"bh-live-item",href:p.url,target:e.target},[m("div",ud,[p.face?(w(),E("img",{key:0,class:"bh-live-avatar",src:p.face,alt:p.uname,referrerpolicy:"no-referrer"},null,8,dd)):W("v-if",!0),N[8]||(N[8]=m("span",{class:"bh-live-tag"},"LIVE",-1))]),m("div",fd,[m("div",hd,I(p.uname),1),m("div",pd,I(p.title||p.area),1)])],8,cd))),128))])):(w(),E("div",ad,"\u5173\u6CE8\u7684 UP \u4E3B\u6682\u65F6\u90FD\u6CA1\u6709\u5F00\u64AD")):(w(),E("div",od,[...N[7]||(N[7]=[m("div",null,"\u767B\u5F55\u540E\u67E5\u770B\u5173\u6CE8\u7684\u5F00\u64AD\u4E3B\u64AD",-1),m("a",{class:"bh-login-cta",href:"https://passport.bilibili.com/login"},"\u7ACB\u5373\u767B\u5F55",-1)])]))]),m("div",md,[m("a",{class:"bh-footer-link",href:"https://live.bilibili.com/",target:e.target},"\u524D\u5F80\u76F4\u64AD\u9996\u9875",8,bd)])])):e.panel==="messages"?(w(),E("div",gd,[(w(!0),E(K,null,de(te(Gs),p=>(w(),E("a",{key:p.key,class:"bh-menu-row",href:p.href,target:e.target},[m("span",null,I(p.label),1),e.unread[p.key]>0?(w(),E("span",yd,I(e.unread[p.key]>99?"99+":e.unread[p.key]),1)):W("v-if",!0)],8,vd))),128))])):e.panel==="dynamics"?(w(),E("div",_d,[m("div",wd,[m("div",xd,[m("button",{type:"button",class:ce(["bh-panel-tab",{"is-active":e.dynamicsTab==="video"}]),onClick:N[0]||(N[0]=p=>i("change-dynamics-tab","video"))}," \u89C6\u9891\u52A8\u6001 ",2),m("button",{type:"button",class:ce(["bh-panel-tab",{"is-active":e.dynamicsTab==="all"}]),onClick:N[1]||(N[1]=p=>i("change-dynamics-tab","all"))}," \u7EFC\u5408 ",2)])]),m("div",{ref_key:"dynamicsBodyRef",ref:o,class:"bh-panel-body"},[e.user.isLogin?(w(),Rt(Wt,{key:1,css:!1,mode:"out-in",onEnter:l,onLeave:te(ws)},{default:Mt(()=>[(w(),E("div",{key:a.value},[e.loading&&!e.dynamics.length?(w(),E("div",Nd,"\u6B63\u5728\u52A0\u8F7D\u52A8\u6001...")):e.dynamics.length?(w(),E("div",Cd,[(w(!0),E(K,null,de(e.dynamics,p=>(w(),E("a",{key:p.id,class:ce(["bh-media-card",{"is-text-only":!p.cover}]),href:p.url,target:e.target},[p.cover?(w(),E("div",Sd,[m("img",{class:"bh-thumb-img",src:p.cover,alt:p.title,loading:"lazy",referrerpolicy:"no-referrer"},null,8,Td),p.duration?(w(),E("span",Dd,I(p.duration),1)):W("v-if",!0)])):W("v-if",!0),m("div",Vd,[m("div",Ad,I(p.title),1),m("div",Md,[m("span",Rd,[p.authorFace?(w(),E("img",{key:0,class:"bh-mini-avatar",src:p.authorFace,alt:"",referrerpolicy:"no-referrer"},null,8,Pd)):W("v-if",!0),m("span",null,I(p.authorName),1)]),m("span",null,I(p.pubTime),1)])])],10,Od))),128))])):(w(),E("div",kd,"\u6682\u65E0\u6700\u65B0\u52A8\u6001"))]))]),_:1},8,["onLeave"])):(w(),E("div",Ed,[...N[10]||(N[10]=[m("div",null,"\u767B\u5F55\u540E\u67E5\u770B\u5173\u6CE8 UP \u4E3B\u7684\u6700\u65B0\u52A8\u6001",-1),m("a",{class:"bh-login-cta",href:"https://passport.bilibili.com/login"},"\u7ACB\u5373\u767B\u5F55",-1)])]))],512),m("div",Ld,[m("a",{class:"bh-footer-link",href:"https://t.bilibili.com/",target:e.target},"\u67E5\u770B\u5168\u90E8\u52A8\u6001",8,Id)])])):e.panel==="favorites"?(w(),E("div",Fd,[N[12]||(N[12]=m("div",{class:"bh-panel-head"},[m("span",{class:"bh-panel-title"},"\u6211\u7684\u6536\u85CF")],-1)),e.user.isLogin?(w(),E("div",$d,[m("div",Bd,[(w(!0),E(K,null,de(e.favFolders,p=>(w(),E("button",{key:p.id,type:"button",class:ce(["bh-fav-folder",{"is-active":p.id===e.activeFavId}]),onClick:C=>i("select-fav-folder",p.id)},[m("span",Ud,I(p.title),1),m("span",jd,I(p.count),1)],10,zd))),128))]),m("div",qd,[e.loading&&!e.favItems.length?(w(),E("div",Kd,"\u6B63\u5728\u52A0\u8F7D\u6536\u85CF\u5185\u5BB9...")):e.favItems.length?(w(),E("div",Yd,[(w(!0),E(K,null,de(e.favItems,p=>(w(),E("a",{key:p.id,class:"bh-media-card",href:p.url,target:e.target},[m("div",Zd,[p.cover?(w(),E("img",{key:0,class:"bh-thumb-img",src:p.cover,alt:p.title,loading:"lazy",referrerpolicy:"no-referrer"},null,8,Jd)):W("v-if",!0),p.duration?(w(),E("span",Xd,I(p.duration),1)):W("v-if",!0)]),m("div",Qd,[m("div",e1,I(p.title),1),m("div",t1,[m("span",n1,I(p.authorName),1)])])],8,Gd))),128))])):(w(),E("div",Wd,"\u8BE5\u6536\u85CF\u5939\u6682\u65E0\u89C6\u9891"))])])):(w(),E("div",Hd,[...N[11]||(N[11]=[m("div",null,"\u767B\u5F55\u540E\u7BA1\u7406\u4E0E\u6D4F\u89C8\u6536\u85CF\u5939",-1),m("a",{class:"bh-login-cta",href:"https://passport.bilibili.com/login"},"\u7ACB\u5373\u767B\u5F55",-1)])])),e.user.isLogin?(w(),E("div",i1,[m("a",{class:"bh-footer-link",href:h.value,target:e.target},"\u67E5\u770B\u5168\u90E8",8,r1),m("a",{class:"bh-footer-link is-primary",href:v.value,target:e.target},"\u64AD\u653E\u5168\u90E8",8,o1)])):W("v-if",!0)])):e.panel==="watchlater"?(w(),E("div",s1,[m("div",a1,[m("span",l1,"\u7A0D\u540E\u518D\u770B\uFF08"+I(e.watchlater.length)+"\uFF09",1)]),m("div",c1,[e.user.isLogin?e.loading&&!e.watchlater.length?(w(),E("div",d1,"\u6B63\u5728\u52A0\u8F7D\u7A0D\u540E\u518D\u770B...")):e.watchlater.length?(w(),E("div",h1,[(w(!0),E(K,null,de(e.watchlater,p=>(w(),E("a",{key:p.aid,class:"bh-media-card",href:p.url,target:e.target},[m("div",m1,[p.cover?(w(),E("img",{key:0,class:"bh-thumb-img",src:p.cover,alt:p.title,loading:"lazy",referrerpolicy:"no-referrer"},null,8,b1)):W("v-if",!0),p.duration?(w(),E("span",g1,I(p.duration),1)):W("v-if",!0),p.progressPercent>0?(w(),E("div",v1,[m("div",{class:"bh-thumb-progress-fill",style:He({width:p.progressPercent+"%"})},null,4)])):W("v-if",!0)]),m("div",y1,[m("div",_1,I(p.title),1),m("div",w1,[m("span",x1,I(p.authorName),1)])]),m("button",{type:"button",class:"bh-card-action",title:"\u4ECE\u7A0D\u540E\u518D\u770B\u79FB\u9664","aria-label":"\u4ECE\u7A0D\u540E\u518D\u770B\u79FB\u9664",onClick:dt(C=>i("remove-watchlater",p.aid),["prevent","stop"])},[z(le,{name:"close",size:13})],8,E1)],8,p1))),128))])):(w(),E("div",f1,"\u7A0D\u540E\u518D\u770B\u5217\u8868\u4E3A\u7A7A")):(w(),E("div",u1,[...N[13]||(N[13]=[m("div",null,"\u767B\u5F55\u540E\u540C\u6B65\u7A0D\u540E\u518D\u770B\u5217\u8868",-1),m("a",{class:"bh-login-cta",href:"https://passport.bilibili.com/login"},"\u7ACB\u5373\u767B\u5F55",-1)])]))]),e.user.isLogin?(w(),E("div",N1,[m("a",{class:"bh-footer-link",href:"https://www.bilibili.com/watchlater/#/list",target:e.target},"\u7BA1\u7406\u5217\u8868",8,k1),m("a",{class:"bh-footer-link is-primary",href:"https://www.bilibili.com/list/watchlater",target:e.target},"\u64AD\u653E\u5168\u90E8",8,C1)])):W("v-if",!0)])):e.panel==="history"?(w(),E("div",O1,[m("div",S1,[Ei(m("input",{"onUpdate:modelValue":N[2]||(N[2]=p=>r.value=p),class:"bh-filter-input",type:"text",inputmode:"search",placeholder:"\u7B5B\u9009\u6700\u8FD1\u89C2\u770B\u7684\u89C6\u9891\u6216 UP \u4E3B...","aria-label":"\u7B5B\u9009\u5386\u53F2\u8BB0\u5F55",onKeydown:N[3]||(N[3]=(...p)=>te(s).onKeydown&&te(s).onKeydown(...p)),onKeypress:N[4]||(N[4]=(...p)=>te(s).onKeypress&&te(s).onKeypress(...p)),onKeyup:N[5]||(N[5]=(...p)=>te(s).onKeyup&&te(s).onKeyup(...p)),onBlur:N[6]||(N[6]=(...p)=>te(s).onBlur&&te(s).onBlur(...p))},null,544),[[Si,r.value]])]),m("div",T1,[e.user.isLogin?e.loading&&!e.history.length?(w(),E("div",V1,"\u6B63\u5728\u52A0\u8F7D\u5386\u53F2\u8BB0\u5F55...")):g.value.length?(w(),E("div",M1,[(w(!0),E(K,null,de(g.value,p=>(w(),E("a",{key:p.id,class:"bh-media-card",href:p.url,target:e.target},[m("div",P1,[p.cover?(w(),E("img",{key:0,class:"bh-thumb-img",src:p.cover,alt:p.title,loading:"lazy",referrerpolicy:"no-referrer"},null,8,L1)):W("v-if",!0),p.badge||p.duration?(w(),E("span",I1,I(p.badge||p.duration),1)):W("v-if",!0),p.progressPercent>0?(w(),E("div",F1,[m("div",{class:"bh-thumb-progress-fill",style:He({width:p.progressPercent+"%"})},null,4)])):W("v-if",!0)]),m("div",H1,[m("div",$1,I(p.title),1),m("div",B1,[m("span",z1,I(p.authorName),1),m("span",null,I(p.progressText||p.viewTime),1)])])],8,R1))),128))])):(w(),E("div",A1,I(r.value?"\u6CA1\u6709\u5339\u914D\u7684\u5386\u53F2\u8BB0\u5F55":"\u6682\u65E0\u89C2\u770B\u5386\u53F2"),1)):(w(),E("div",D1,[...N[14]||(N[14]=[m("div",null,"\u767B\u5F55\u540E\u540C\u6B65\u4E91\u7AEF\u89C2\u770B\u5386\u53F2",-1),m("a",{class:"bh-login-cta",href:"https://passport.bilibili.com/login"},"\u7ACB\u5373\u767B\u5F55",-1)])]))]),m("div",U1,[m("a",{class:"bh-footer-link",href:"https://www.bilibili.com/account/history",target:e.target},"\u67E5\u770B\u5168\u90E8\u5386\u53F2",8,j1)])])):e.panel==="upload"?(w(),E("div",q1,[m("div",K1,[(w(!0),E(K,null,de(te(Zs),p=>(w(),E("a",{key:p.id,class:"bh-upload-tile",href:p.href,target:e.target},[m("span",Y1,[z(le,{name:p.icon,size:24},null,8,["name"])]),m("span",G1,I(p.label),1)],8,W1))),128))])])):W("v-if",!0)}};var Z1={class:"bh-bar"},J1={class:"bh-items"},X1=["data-blank"],Q1={key:1,class:"bh-search-slot"},ef=["onMouseenter","data-bh-trigger","onMouseleave"],tf=["href","target","onKeydown"],nf={key:0,class:"bh-logo-icon"},rf=["onMouseenter","data-bh-trigger","onMouseleave"],of=["href","target","aria-label"],sf=["src","alt"],af={key:1,class:"bh-avatar-skeleton","aria-hidden":"true"},lf={key:2,class:"bh-avatar-login"},cf=["href","target"],uf={key:0},df=["href","target","aria-label","onClick","onKeydown"],ff={class:"bh-right-icon"},hf={key:0,class:"bh-right-label"},pf={key:1,class:"bh-badge"},mf=200,bf=200,gf=130,Qs={__name:"NavbarApp",props:{state:{type:Object,required:!0}},setup(e){let t=e,n=new Set(["blank1","blank2","blank3","blank4"]),i=q(null),r=q(null),o=Ze({dynamics:!1,favorites:!1,watchlater:!1,history:!1,live:!1}),s={dynamics:0,favorites:0,favItems:0,watchlater:0,history:0,live:0},a=q(!!Ct()),l=q("video"),g=Ze({video:[],all:[]}),h=fe(()=>g[l.value]||[]),v=!1,b=null,N=q([]),p=q(null),C=q([]),R=q([]),B=q([]),V=q([]),F=new Set,M=Ze({isLogin:!1,mid:0,uname:"",face:"",money:0,bcoin:0,level:0,isSenior:!1,currentExp:0,nextExp:0,isVip:!1,vipLabel:""}),A=q(null),j=Ze({reply:0,at:0,like:0,sys:0,dm:0,messagesTotal:0,dynamicsTotal:0}),me=null,ae=null,H=null,ie=fe(()=>new Set(t.state.settings.hiddenItems||[])),Q=fe(()=>(t.state.settings.itemOrder||[]).filter(c=>!ie.value.has(c)).map(c=>n.has(c)?{id:c,kind:"blank"}:c==="search"?{id:c,kind:"search"}:Gn[c]?{id:c,kind:"nav",...Gn[c]}:dn[c]?{id:c,kind:"action",...dn[c]}:null).filter(Boolean)),D=fe(()=>t.state.settings.openInNewTab?"_blank":"_self"),ne=fe(()=>t.state.hasBanner&&t.state.settings.transparentOnBanner),pe=fe(()=>t.state.site.allowGlobalFixed&&t.state.settings.globalFixed),Ee=fe(()=>({"is-dark":t.state.isDark,"is-transparent":ne.value,"is-fixed":pe.value,"is-static":!pe.value,"is-shadow":t.state.settings.shadow,"is-hidden":t.state.isHiddenFullscreen})),ze=fe(()=>({"--bh-height":`${t.state.settings.height||54}px`,"--bh-bounds-padding":`${t.state.settings.paddingPercent??4}%`,"--bh-search-width":`${t.state.settings.searchBarWidth??22}vw`}));function Oe(c){return c==="userInfo"?M.isLogin?`https://space.bilibili.com/${M.mid}`:"https://passport.bilibili.com/login":c==="favorites"&&M.mid?`https://space.bilibili.com/${M.mid}/favlist`:dn[c]?.href||"https://www.bilibili.com/"}function ft(c){return M.isLogin?c==="messages"?j.messagesTotal:c==="dynamics"?j.dynamicsTotal:0:0}function Se(){clearTimeout(me),me=null}function Ot(){clearTimeout(ae),ae=null}function Ue(){sn(()=>{let c=i.value?.querySelector?.(".bh-item.is-open .bh-panel");if(!c)return;let x=Ti(c),_=c.parentElement;_.style.setProperty("--bh-panel-width",c.offsetWidth+"px"),_.style.setProperty("--bh-panel-shift",(x||0)+"px")})}function Ie(c){r.value!==c&&(c&&!r.value?(document.addEventListener("keydown",y),window.addEventListener("resize",Ue)):!c&&r.value&&(document.removeEventListener("keydown",y),window.removeEventListener("resize",Ue)),r.value=c,c&&Ue())}function ve(c){if(Se(),!r.value||ae!==null)return;let x=c.relatedTarget?.closest?.("[data-bh-trigger]");ae=setTimeout(()=>{ae=null,Ie(null)},x?gf:bf)}function ht(c){Se(),Ot(),r.value!==c&&(Ie(c),qe(c,c==="dynamics"))}function Lt(c){if(r.value===c){Ot(),Se();return}Se(),me=setTimeout(()=>{me=null,ht(c)},mf)}function Ae(c,x){(x.key==="ArrowDown"||x.key===" ")&&(x.preventDefault(),r.value===c?(Se(),Ot(),Ie(null)):ht(c))}function pt(){j.dynamicsTotal=0,(M.isLogin||Ct())&&Ar(M.mid||Ct())}function mt(c,x){if(x!=="local")return;let _=M.mid||Ct();if(_&&c[Mi(_)]&&(j.dynamicsTotal=0),c[Wn]){v=!0;let k=Yn(c[Wn].newValue);l.value!==k&&(l.value=k,r.value==="dynamics"&&qe("dynamics",!0))}}function It(){return b=Os().then(c=>{v||(l.value=c)}).catch(()=>{}),b}async function Yt(){try{let c=await Ns();if(c){let x=M.isLogin;Object.assign(M,c),a.value=!1,!x&&M.isLogin&&r.value&&qe(r.value,r.value==="dynamics")}}catch{}}async function je(){try{let c=await Ts(),x=M.isLogin;if(Object.assign(M,c),a.value=!1,c.isLogin){!x&&r.value&&qe(r.value,r.value==="dynamics"),t.state.site.isDynamic&&(j.dynamicsTotal=0,await Ar(c.mid));let _=await Vr(!1,c.mid);Object.assign(j,_),t.state.site.isDynamic&&(j.dynamicsTotal=0)}}catch{a.value=!1}}async function qe(c,x=!1){if(!(!c||c==="categories"||c==="upload")){if(c==="messages"){if(!M.isLogin)return;try{let _=await Vr(x,M.mid);Object.assign(j,_)}catch{}return}if(c==="userInfo"){if(!M.isLogin)return;try{A.value=await Ds(x)}catch{}return}if(M.isLogin){if(c==="dynamics"){let _=++s.dynamics;if(j.dynamicsTotal=0,o.dynamics=!0,b&&(await b,s.dynamics!==_))return;let k=l.value;try{let S=await Ls(k,x);if(s.dynamics===_&&l.value===k){g[k]=S.items||[];let O=M.mid||Ct();O&&S.baseline&&(Ai("unread"),jn(O,S.baseline).catch(()=>{}))}}catch{}finally{s.dynamics===_&&(o.dynamics=!1)}return}if(c==="favorites"){let _=++s.favorites,k=s.favItems;o.favorites=!0;let S=!1;try{let O=await Is(M.mid,x);if(s.favorites!==_)return;if(N.value=O,O.length){let L=p.value&&O.some(T=>T.id===p.value)?p.value:O[0].id;p.value=L,S=!0,await tt(L,x)}else C.value=[]}catch{}finally{!S&&s.favorites===_&&s.favItems===k&&(o.favorites=!1)}return}if(c==="watchlater"){let _=++s.watchlater;o.watchlater=!0;try{let k=await Hs(x);s.watchlater===_&&(R.value=k)}catch{}finally{s.watchlater===_&&(o.watchlater=!1)}return}if(c==="history"){let _=++s.history;o.history=!0;try{let k=await Bs(x);s.history===_&&(B.value=k)}catch{}finally{s.history===_&&(o.history=!1)}return}if(c==="live"){let _=++s.live;o.live=!0;try{let k=await zs(x);s.live===_&&(V.value=k)}catch{}finally{s.live===_&&(o.live=!1)}}}}}async function tt(c,x=!1){let _=++s.favItems;o.favorites=!0;try{let k=await Fs(c,x);s.favItems===_&&p.value===c&&(C.value=k)}catch{s.favItems===_&&p.value===c&&(C.value=[])}finally{s.favItems===_&&(o.favorites=!1)}}async function u(c){let x=Yn(c);l.value!==x&&(v=!0,l.value=x,Ss(x).catch(()=>{}),await qe("dynamics",!0))}async function d(c){p.value!==c&&(p.value=c,C.value=[],await tt(c,!1))}async function f(c){if(!(!c||F.has(c))){F.add(c);try{await $s(c)&&(s.watchlater+=1,R.value=R.value.filter(_=>_.aid!==c))}catch{}finally{F.delete(c)}}}function y(c){c.key==="Escape"&&r.value&&Ie(null)}return an(()=>{It(),Yt(),chrome.storage?.onChanged?.addListener?.(mt),typeof requestIdleCallback=="function"?H=requestIdleCallback(()=>je()):H=setTimeout(()=>je(),80)}),In(()=>{Se(),Ot(),window.removeEventListener("resize",Ue),document.removeEventListener("keydown",y),chrome.runtime?.id&&chrome.storage?.onChanged?.removeListener?.(mt),typeof cancelIdleCallback=="function"&&H?cancelIdleCallback(H):clearTimeout(H)}),(c,x)=>(w(),E("header",{ref_key:"headerRef",ref:i,class:ce(["bh-root",Ee.value]),style:He(ze.value),"aria-label":"BewlyHeader \u81EA\u5B9A\u4E49\u5BFC\u822A\u680F"},[m("nav",Z1,[x[2]||(x[2]=m("div",{class:"bh-pad bh-left-pad","aria-hidden":"true"},null,-1)),m("div",J1,[(w(!0),E(K,null,de(Q.value,_=>(w(),E(K,{key:_.id},[_.kind==="blank"?(w(),E("div",{key:0,class:"bh-blank","data-blank":_.id,"aria-hidden":"true"},null,8,X1)):_.kind==="search"?(w(),E("div",Q1,[z(Ks,{personalized:e.state.settings.personalizedSearch,"open-in-new-tab":e.state.settings.openInNewTab,"is-video-page":e.state.site.isVideo},null,8,["personalized","open-in-new-tab","is-video-page"])])):_.kind==="nav"?(w(),E("div",{key:2,class:ce(["bh-item",{"is-open":r.value===_.id}]),onMouseenter:k=>_.hasPanel&&Lt(_.id),"data-bh-trigger":_.hasPanel?_.id:null,onMouseleave:k=>_.hasPanel&&ve(k)},[m("a",{class:ce(["bh-nav-trigger",{"bh-logo-trigger":_.id==="logo"}]),href:_.href,target:D.value,onKeydown:k=>_.hasPanel&&Ae(_.id,k)},[_.id==="logo"?(w(),E("span",nf,[z(le,{name:"logo",size:22})])):W("v-if",!0),m("span",null,I(_.label),1),_.hasPanel?(w(),Rt(le,{key:1,name:"chevron",size:13,class:"bh-caret"})):W("v-if",!0)],42,tf),z(Wt,{css:!1,onLeave:te(zn)},{default:Mt(()=>[_.hasPanel&&r.value===_.id?(w(),Rt(Rr,{key:0,panel:_.id,user:M,unread:j,target:D.value,loading:!!o[_.id],"live-list":V.value},null,8,["panel","user","unread","target","loading","live-list"])):W("v-if",!0)]),_:2},1032,["onLeave"])],42,ef)):(w(),E("div",{key:3,class:ce(["bh-item",{"is-open":r.value===_.id}]),onMouseenter:k=>_.hasPanel&&Lt(_.id),"data-bh-trigger":_.hasPanel?_.id:null,onMouseleave:k=>_.hasPanel&&ve(k)},[_.id==="userInfo"?(w(),E("a",{key:0,class:"bh-avatar-btn",href:Oe("userInfo"),target:M.isLogin?D.value:"_self","aria-label":M.isLogin?M.uname:a.value?null:"\u767B\u5F55 B \u7AD9",onKeydown:x[0]||(x[0]=k=>Ae("userInfo",k))},[M.isLogin&&M.face?(w(),E("img",{key:0,class:"bh-avatar-img",src:M.face,alt:M.uname,referrerpolicy:"no-referrer"},null,8,sf)):a.value?(w(),E("span",af)):(w(),E("span",lf,"\u767B\u5F55"))],40,of)):_.id==="upload"?(w(),E("a",{key:1,class:ce(["bh-upload-btn",{"is-icon-only":e.state.settings.hideRightText}]),href:Oe("upload"),target:D.value,"aria-label":"\u6295\u7A3F",onKeydown:x[1]||(x[1]=k=>Ae("upload",k))},[z(le,{name:"upload",size:16}),e.state.settings.hideRightText?W("v-if",!0):(w(),E("span",uf,"\u6295\u7A3F"))],42,cf)):(w(),E("a",{key:2,class:ce(["bh-right-trigger",{"is-icon-only":e.state.settings.hideRightText}]),href:Oe(_.id),target:D.value,"aria-label":_.label,onClick:k=>_.id==="dynamics"&&pt(),onKeydown:k=>_.hasPanel&&Ae(_.id,k)},[m("span",ff,[z(le,{name:_.id,size:20},null,8,["name"])]),e.state.settings.hideRightText?W("v-if",!0):(w(),E("span",hf,I(_.label),1)),ft(_.id)>0?(w(),E("span",pf,I(ft(_.id)>99?"99+":ft(_.id)),1)):W("v-if",!0)],42,df)),z(Wt,{css:!1,onLeave:te(zn)},{default:Mt(()=>[_.id==="userInfo"&&r.value==="userInfo"?(w(),Rt(Js,{key:0,user:M,stat:A.value,theme:e.state.settings.theme,dark:e.state.isDark,target:D.value},null,8,["user","stat","theme","dark","target"])):_.hasPanel&&r.value===_.id?(w(),Rt(Rr,{key:1,panel:_.id,user:M,unread:j,target:D.value,loading:!!o[_.id],"dynamics-tab":l.value,dynamics:h.value,"fav-folders":N.value,"active-fav-id":p.value,"fav-items":C.value,watchlater:R.value,history:B.value,onChangeDynamicsTab:u,onSelectFavFolder:d,onRemoveWatchlater:f},null,8,["panel","user","unread","target","loading","dynamics-tab","dynamics","fav-folders","active-fav-id","fav-items","watchlater","history"])):W("v-if",!0)]),_:2},1032,["onLeave"])],42,rf))],64))),128))]),x[3]||(x[3]=m("div",{class:"bh-pad bh-right-pad","aria-hidden":"true"},null,-1))])],6))}};var Ri=`:host {
  all: initial;
  display: block;
  font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "HarmonyOS Sans SC",
    "Helvetica Neue", "Microsoft YaHei", sans-serif;
  -webkit-font-smoothing: antialiased;
  color-scheme: light dark;
}

.bh-root {
  --bh-pink: #fb7299;
  --bh-pink-hover: #fc8bab;
  --bh-pink-soft: rgba(251, 114, 153, 0.12);
  --bh-blue: #00aeec;
  --bh-blue-soft: rgba(0, 174, 236, 0.12);
  --bh-bg: #ffffff;
  --bh-surface: #ffffff;
  --bh-surface-2: #f6f7f8;
  --bh-surface-hover: #f1f2f3;
  --bh-border: rgba(24, 25, 28, 0.08);
  --bh-border-strong: rgba(24, 25, 28, 0.14);
  --bh-text-1: #18191c;
  --bh-text-2: #61666d;
  --bh-text-3: #9499a0;
  --bh-search-bg: rgba(241, 242, 243, 0.9);
  --bh-search-bg-focus: #ffffff;
  --bh-shadow-bar: 0 1px 10px 1px rgba(0, 0, 0, 0.12);
  --bh-shadow-panel: 0 12px 36px rgba(0, 0, 0, 0.12), 0 2px 8px rgba(0, 0, 0, 0.06);
  --bh-height: 54px;
  --bh-panel-gap: 8px;
  --bh-bounds-padding: 4%;
  --bh-search-width: 22vw;
  --bh-radius-panel: 14px;

  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  z-index: 10001;
  height: var(--bh-height);
  color: var(--bh-text-1);
  pointer-events: auto;
}

.bh-root.is-fixed {
  position: fixed;
}

.bh-root.is-hidden {
  display: none !important;
}

.bh-root.is-dark {
  --bh-bg: #222222;
  --bh-surface: #1e2024;
  --bh-surface-2: #27292e;
  --bh-surface-hover: #2f3238;
  --bh-border: rgba(255, 255, 255, 0.09);
  --bh-border-strong: rgba(255, 255, 255, 0.16);
  --bh-text-1: #eeeeee;
  --bh-text-2: #a2a7ae;
  --bh-text-3: #757a82;
  --bh-search-bg: rgba(255, 255, 255, 0.09);
  --bh-search-bg-focus: #27292e;
  --bh-shadow-bar: 0 2px 10px 1px rgba(0, 0, 0, 0.35);
  --bh-shadow-panel: 0 14px 40px rgba(0, 0, 0, 0.45), 0 2px 10px rgba(0, 0, 0, 0.3);
}

.bh-bar {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  width: 100%;
  padding: 0 12px;
  box-sizing: border-box;
  background-color: var(--bh-bg);
  color: var(--bh-text-1);
  border-bottom: none;
  box-shadow: none;
  isolation: isolate;
}

.bh-root.is-shadow:not(.is-transparent) .bh-bar {
  box-shadow: var(--bh-shadow-bar);
}

.bh-root.is-transparent .bh-bar {
  background-color: transparent;
  border-bottom: none;
  box-shadow: none;
  color: #ffffff;
  text-shadow: 0 1px 3px rgba(0, 0, 0, 0.42);
}

/* \u9759\u6001\u5B9E\u5E95\u4E0E\u6295\u5F71\u5C42\uFF1A\u6EDA\u52A8\u65F6\u4EC5\u5728 GPU \u5408\u6210\u5C42\u5BF9 opacity \u505A 0->1 \u8FC7\u6E21\uFF0C\u907F\u514D\u4E3B\u7EBF\u7A0B\u91CD\u7ED8 box-shadow */
.bh-root.is-transparent.is-fixed .bh-bar::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  background-color: var(--bh-bg);
  opacity: 0;
}

.bh-root.is-transparent.is-fixed.is-shadow .bh-bar::before {
  box-shadow: var(--bh-shadow-bar);
}

.bh-root.is-transparent .bh-nav-trigger,
.bh-root.is-transparent .bh-right-trigger {
  color: inherit;
}

.bh-root.is-transparent .bh-nav-trigger:hover,
.bh-root.is-transparent .bh-right-trigger:hover {
  background: transparent;
  transform: translateY(-1.5px);
}

.bh-root.is-transparent .bh-nav-trigger:active,
.bh-root.is-transparent .bh-right-trigger:active {
  transform: scale(0.97);
}

.bh-root.is-transparent .bh-search-box {
  background: rgba(255, 255, 255, 0.88);
  border-color: transparent;
  color: #18191c;
  text-shadow: none;
}

.bh-root.is-transparent .bh-search-box.is-focused {
  background: #ffffff;
}

.bh-root.is-transparent .bh-search-input {
  color: #18191c;
}

.bh-root.is-transparent .bh-search-input::placeholder {
  color: #61666d;
}

.bh-root.is-transparent .bh-search-btn {
  color: #18191c;
}

.bh-root.is-transparent .bh-panel,
.bh-root.is-transparent .bh-search-panel {
  text-shadow: none;
}

/* \u7EAF\u5408\u6210\u5C42 opacity \u6EDA\u52A8\u8FC7\u6E21 + \u6839\u8282\u70B9\u5355\u5904\u989C\u8272\u7EE7\u627F\uFF0C\u96F6\u5B50\u5143\u7D20\u52A8\u753B\u3001\u96F6 JS \u76D1\u542C */
@keyframes bh-surface-reveal {
  to {
    opacity: 1;
  }
}

@keyframes bh-ink-to-light {
  to {
    color: #18191c;
    text-shadow: none;
  }
}

@keyframes bh-ink-to-dark {
  to {
    color: #eeeeee;
    text-shadow: none;
  }
}

@keyframes bh-logo-to-pink {
  to {
    color: #fb7299;
  }
}

@supports (animation-timeline: scroll(root)) {
  .bh-root.is-transparent.is-fixed {
    --bh-scroll-range: clamp(116px, 7vw, 180px) clamp(155px, 9.375vw, 240px);
  }

  .bh-root.is-transparent.is-fixed .bh-bar::before {
    animation: bh-surface-reveal linear both;
    animation-timeline: scroll(root);
    animation-range: var(--bh-scroll-range);
  }

  .bh-root.is-transparent.is-fixed .bh-bar {
    animation: bh-ink-to-light linear both;
    animation-timeline: scroll(root);
    animation-range: var(--bh-scroll-range);
  }

  .bh-root.is-transparent.is-fixed.is-dark .bh-bar {
    animation-name: bh-ink-to-dark;
  }

  .bh-root.is-transparent.is-fixed .bh-logo-icon {
    animation: bh-logo-to-pink linear both;
    animation-timeline: scroll(root);
    animation-range: var(--bh-scroll-range);
  }
}

/* Focus visibility */
.bh-root :where(a, button, input):focus-visible {
  outline: 2px solid var(--bh-pink);
  outline-offset: 2px;
}

.bh-pad {
  max-width: var(--bh-bounds-padding);
  flex: 1 1 0;
  min-width: 0;
  pointer-events: none;
}

.bh-items {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2px;
  height: 100%;
  flex: 1 0 auto;
  min-width: 0;
  color: inherit;
}

.bh-blank {
  flex: 1 0 auto;
  min-width: 0;
  height: 1px;
  pointer-events: none;
}

.bh-search-slot {
  flex: 0 0 auto;
  width: clamp(180px, var(--bh-search-width), 480px);
  margin: 0 8px;
  position: relative;
}

.bh-item {
  position: relative;
  display: flex;
  align-items: center;
  height: var(--bh-height);
  flex: 0 0 auto;
}

/* Left nav items */
.bh-nav-trigger {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 36px;
  padding: 0 10px;
  border-radius: 8px;
  color: inherit;
  text-decoration: none;
  font-size: 14px;
  font-weight: 500;
  white-space: nowrap;
  cursor: pointer;
  border: none;
  background: transparent;
  font-family: inherit;
  transition: background-color 140ms ease, color 140ms ease, transform 120ms ease;
}

.bh-nav-trigger:hover {
  background: var(--bh-surface-hover);
}

.bh-nav-trigger:active {
  transform: scale(0.97);
}

.bh-logo-trigger {
  padding: 0 10px 0 4px;
  gap: 7px;
  font-weight: 600;
}

.bh-logo-icon {
  color: var(--bh-pink);
  display: inline-flex;
  align-items: center;
}

.bh-root.is-transparent .bh-logo-icon {
  color: inherit;
}

.bh-caret {
  opacity: 0.7;
  transition: transform 160ms ease;
}

.bh-item.is-open .bh-caret {
  transform: rotate(180deg);
}

/* Center search */
.bh-search-wrap {
  position: relative;
  width: 100%;
}

.bh-search-box {
  display: flex;
  align-items: center;
  height: 38px;
  padding: 0 6px 0 14px;
  border-radius: 10px;
  background: var(--bh-search-bg);
  border: 1px solid var(--bh-border);
  transition: background-color 150ms ease, border-color 150ms ease, box-shadow 150ms ease;
}

.bh-search-box:hover {
  border-color: var(--bh-border-strong);
}

.bh-search-box.is-focused {
  background: var(--bh-search-bg-focus);
  border-color: var(--bh-pink);
  box-shadow: 0 0 0 3px var(--bh-pink-soft);
}

.bh-search-input {
  flex: 1;
  min-width: 0;
  height: 100%;
  border: none;
  background: transparent;
  color: var(--bh-text-1);
  font-size: 13.5px;
  font-family: inherit;
  outline: none;
}

.bh-search-input:focus-visible {
  outline: none;
}

.bh-search-input::placeholder {
  color: var(--bh-text-3);
}

.bh-search-input::-webkit-search-cancel-button,
.bh-filter-input::-webkit-search-cancel-button {
  -webkit-appearance: none;
  appearance: none;
  display: none;
}

.bh-search-clear,
.bh-search-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border: none;
  border-radius: 7px;
  background: transparent;
  color: var(--bh-text-2);
  cursor: pointer;
  flex-shrink: 0;
  transition: background-color 130ms ease, color 130ms ease;
}

.bh-search-clear:hover,
.bh-search-btn:hover {
  background: var(--bh-surface-hover);
  color: var(--bh-text-1);
}

.bh-search-panel {
  position: absolute;
  z-index: 10030;
  top: calc(100% + 8px);
  left: 0;
  right: 0;
  min-width: min(360px, calc(100vw - 24px));
  max-width: calc(100vw - 24px);
  max-height: min(72vh, 520px);
  overflow-y: auto;
  padding: 14px 16px 16px;
  border-radius: var(--bh-radius-panel);
  background: var(--bh-surface);
  border: 1px solid var(--bh-border);
  box-shadow: var(--bh-shadow-panel);
  color: var(--bh-text-1);
  box-sizing: border-box;
  translate: var(--bh-shift-x, 0px) 0;
  transform-origin: top center;
  will-change: transform, opacity;
  animation: bh-pop-in 240ms cubic-bezier(0.22, 0.61, 0.36, 1) both;
}

.bh-search-section + .bh-search-section {
  margin-top: 14px;
  padding-top: 12px;
  border-top: 1px solid var(--bh-border);
}

.bh-section-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 10px;
}

.bh-section-title {
  font-size: 13px;
  font-weight: 600;
  color: var(--bh-text-1);
}

.bh-text-btn {
  border: none;
  background: transparent;
  color: var(--bh-text-3);
  font-size: 12px;
  font-family: inherit;
  cursor: pointer;
  padding: 2px 6px;
  border-radius: 5px;
  transition: color 130ms ease, background-color 130ms ease;
}

.bh-text-btn:hover {
  color: var(--bh-pink);
  background: var(--bh-pink-soft);
}

.bh-history-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.bh-history-tag {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  max-width: 188px;
  padding: 2px 6px 2px 2px;
  border-radius: 8px;
  background: var(--bh-surface-2);
  color: var(--bh-text-1);
  transition: background-color 130ms ease;
}

.bh-history-tag:hover {
  background: var(--bh-surface-hover);
}

.bh-history-btn {
  display: inline-flex;
  align-items: center;
  min-width: 0;
  padding: 3px 6px 3px 8px;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: inherit;
  font-family: inherit;
  font-size: 12.5px;
  cursor: pointer;
}

.bh-history-btn:hover {
  color: var(--bh-pink);
}

.bh-history-label {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.bh-history-del {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
  border: none;
  border-radius: 50%;
  background: transparent;
  color: var(--bh-text-3);
  cursor: pointer;
  font-size: 12px;
  line-height: 1;
  padding: 0;
  flex-shrink: 0;
}

.bh-history-del:hover {
  background: var(--bh-border-strong);
  color: var(--bh-text-1);
}

.bh-trending-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 4px 10px;
}

.bh-trending-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 7px 8px;
  border-radius: 8px;
  border: none;
  background: transparent;
  color: var(--bh-text-1);
  font-family: inherit;
  font-size: 13px;
  text-align: left;
  cursor: pointer;
  min-width: 0;
  transition: background-color 130ms ease;
}

.bh-trending-item:hover {
  background: var(--bh-surface-hover);
}

.bh-rank {
  width: 18px;
  font-size: 12.5px;
  font-weight: 700;
  color: var(--bh-text-3);
  text-align: center;
  flex-shrink: 0;
}

.bh-rank.is-top {
  color: var(--bh-pink);
}

.bh-trending-text {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  flex: 1;
}

.bh-suggest-list {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.bh-suggest-item {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 8px 10px;
  border: none;
  border-radius: 8px;
  background: transparent;
  color: var(--bh-text-1);
  font-family: inherit;
  font-size: 13.5px;
  text-align: left;
  cursor: pointer;
  transition: background-color 120ms ease;
}

.bh-suggest-item:hover,
.bh-suggest-item.is-active {
  background: var(--bh-surface-hover);
}

.bh-suggest-hl {
  color: var(--bh-pink);
  font-weight: 600;
}

/* Right nav triggers */
.bh-right-trigger {
  position: relative;
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  min-width: 46px;
  height: 44px;
  padding: 0 7px;
  border-radius: 9px;
  color: inherit;
  text-decoration: none;
  border: none;
  background: transparent;
  font-family: inherit;
  cursor: pointer;
  transition: background-color 140ms ease, transform 120ms ease;
}

.bh-right-trigger.is-icon-only {
  min-width: 38px;
  height: 38px;
  padding: 0;
}

.bh-right-trigger:hover {
  background: var(--bh-surface-hover);
}

.bh-right-trigger:active {
  transform: scale(0.96);
}

.bh-right-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: transform 160ms ease;
}

.bh-right-trigger:hover .bh-right-icon {
  transform: translateY(-1px);
}

.bh-right-label {
  font-size: 11px;
  line-height: 1.1;
  font-weight: 500;
  white-space: nowrap;
}

.bh-badge {
  position: absolute;
  top: 2px;
  right: 4px;
  min-width: 16px;
  height: 16px;
  padding: 0 4px;
  border-radius: 999px;
  background: #fa5a57;
  color: #ffffff;
  font-size: 10px;
  font-weight: 700;
  line-height: 16px;
  text-align: center;
  box-sizing: border-box;
  box-shadow: 0 1px 4px rgba(250, 90, 87, 0.45);
}

.bh-item[data-bh-trigger="userInfo"] {
  margin-right: 8px;
}

.bh-avatar-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  margin-right: 4px;
  border-radius: 50%;
  border: 2px solid transparent;
  padding: 0;
  background: var(--bh-pink-soft);
  color: var(--bh-pink);
  text-decoration: none;
  overflow: hidden;
  cursor: pointer;
  transition: border-color 180ms ease, box-shadow 180ms ease;
}

.bh-avatar-btn:hover,
.bh-item.is-open .bh-avatar-btn {
  border-color: var(--bh-pink);
  box-shadow: 0 2px 10px rgba(251, 114, 153, 0.28);
}

.bh-avatar-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.bh-avatar-login {
  font-size: 12px;
  font-weight: 700;
}

.bh-avatar-skeleton {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background: var(--bh-surface-2);
}

.bh-upload-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  height: 34px;
  padding: 0 14px;
  margin-left: 6px;
  border-radius: 9px;
  background: var(--bh-pink);
  color: #ffffff;
  text-decoration: none;
  font-size: 13px;
  font-weight: 600;
  white-space: nowrap;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(251, 114, 153, 0.32);
  transition: background-color 140ms ease, transform 120ms ease, box-shadow 140ms ease;
}

.bh-upload-btn.is-icon-only {
  width: 36px;
  padding: 0;
}

.bh-upload-btn:hover {
  background: var(--bh-pink-hover);
  box-shadow: 0 4px 14px rgba(251, 114, 153, 0.42);
}

.bh-upload-btn:active {
  transform: scale(0.97);
}

/* Shared Popover Panel */
.bh-panel {
  position: absolute;
  top: calc(100% + var(--bh-panel-gap));
  max-width: calc(100vw - 24px);
  border-radius: var(--bh-radius-panel);
  background: var(--bh-surface);
  border: 1px solid var(--bh-border);
  box-shadow: var(--bh-shadow-panel);
  color: var(--bh-text-1);
  box-sizing: border-box;
  overflow: hidden;
  z-index: 10030;
  left: 50%;
  translate: calc(-50% + var(--bh-shift-x, 0px)) 0;
  will-change: transform, opacity;
  animation: bh-pop-in 240ms cubic-bezier(0.22, 0.61, 0.36, 1) both;
}

/* Invisible hover bridge so moving from trigger to panel never drops hover */
.bh-item.is-open::after {
  content: "";
  position: absolute;
  top: 100%;
  left: 50%;
  width: var(--bh-panel-width, 100%);
  translate: calc(-50% + var(--bh-panel-shift, 0px)) 0;
  height: var(--bh-panel-gap);
  z-index: 10030;
}

.bh-panel[inert], .bh-search-panel[inert] {
  z-index: 10029;
}

@keyframes bh-pop-in {
  from {
    opacity: 0;
    transform: translateY(-5px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .bh-bar,
  .bh-nav-trigger,
  .bh-right-trigger,
  .bh-avatar-btn,
  .bh-user-drawer,
  .bh-user-links button[aria-expanded] svg:last-child,
  .bh-upload-btn,
  .bh-panel,
  .bh-search-panel {
    transition: none !important;
    animation: none !important;
  }
}

/* Panel header & footer */
.bh-panel-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 12px 14px;
  border-bottom: 1px solid var(--bh-border);
}

.bh-panel-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--bh-text-1);
}

.bh-panel-tabs {
  display: inline-flex;
  gap: 4px;
  padding: 3px;
  border-radius: 9px;
  background: var(--bh-surface-2);
}

.bh-panel-tab {
  border: none;
  background: transparent;
  color: var(--bh-text-2);
  font-family: inherit;
  font-size: 12.5px;
  font-weight: 500;
  padding: 4px 10px;
  border-radius: 7px;
  cursor: pointer;
  transition: background-color 130ms ease, color 130ms ease;
}

.bh-panel-tab.is-active {
  background: var(--bh-surface);
  color: var(--bh-pink);
  font-weight: 600;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
}

.bh-panel-body {
  max-height: min(68vh, 460px);
  overflow-y: auto;
  padding: 8px;
}

.bh-panel-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 10px 14px;
  border-top: 1px solid var(--bh-border);
  background: var(--bh-surface-2);
}

.bh-footer-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: 1;
  height: 32px;
  border-radius: 8px;
  background: var(--bh-surface);
  border: 1px solid var(--bh-border);
  color: var(--bh-text-1);
  text-decoration: none;
  font-size: 12.5px;
  font-weight: 500;
  transition: border-color 130ms ease, color 130ms ease, background-color 130ms ease;
}

.bh-footer-link:hover {
  border-color: var(--bh-pink);
  color: var(--bh-pink);
}

.bh-footer-link.is-primary {
  background: var(--bh-pink);
  border-color: var(--bh-pink);
  color: #ffffff;
}

.bh-footer-link.is-primary:hover {
  background: var(--bh-pink-hover);
  color: #ffffff;
}

/* Native-grade 16:9 media list cards */
.bh-media-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.bh-media-card {
  position: relative;
  display: flex;
  gap: 11px;
  padding: 8px;
  border-radius: 10px;
  color: var(--bh-text-1);
  text-decoration: none;
  transition: background-color 130ms ease;
}

.bh-media-card:hover {
  background: var(--bh-surface-hover);
}

.bh-thumb-wrap {
  position: relative;
  width: 116px;
  height: 66px;
  border-radius: 7px;
  overflow: hidden;
  background: var(--bh-surface-2);
  flex-shrink: 0;
}

.bh-thumb-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.bh-thumb-badge {
  position: absolute;
  right: 4px;
  bottom: 5px;
  padding: 1px 5px;
  border-radius: 4px;
  background: rgba(0, 0, 0, 0.72);
  color: #ffffff;
  font-size: 10.5px;
  line-height: 1.3;
  font-variant-numeric: tabular-nums;
}

.bh-thumb-progress {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 3px;
  background: rgba(255, 255, 255, 0.25);
}

.bh-thumb-progress-fill {
  height: 100%;
  background: var(--bh-pink);
}

.bh-media-info {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 4px;
}

.bh-media-card.is-text-only .bh-media-info {
  gap: 14px;
}

.bh-media-title {
  font-size: 13px;
  font-weight: 500;
  line-height: 1.38;
  color: var(--bh-text-1);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.bh-media-card:hover .bh-media-title {
  color: var(--bh-pink);
}

.bh-media-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 11.5px;
  color: var(--bh-text-3);
}

.bh-media-author {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.bh-mini-avatar {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  object-fit: cover;
  flex-shrink: 0;
}

.bh-card-action {
  position: absolute;
  top: 8px;
  right: 8px;
  width: 24px;
  height: 24px;
  border: none;
  border-radius: 6px;
  background: rgba(24, 25, 28, 0.72);
  color: #ffffff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  opacity: 0;
  transition: opacity 130ms ease, background-color 130ms ease;
}

.bh-media-card:hover .bh-card-action,
.bh-media-card:focus-within .bh-card-action {
  opacity: 1;
}

@media (hover: none) {
  .bh-card-action {
    opacity: 1;
  }
}

.bh-card-action:hover {
  background: var(--bh-pink);
}

/* Favorites two-pane layout */
.bh-fav-panel {
  width: 460px;
}

.bh-fav-layout {
  display: flex;
  height: min(64vh, 420px);
}

.bh-fav-folders {
  width: 138px;
  flex-shrink: 0;
  border-right: 1px solid var(--bh-border);
  overflow-y: auto;
  padding: 8px 6px;
  background: var(--bh-surface-2);
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.bh-fav-folder {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  width: 100%;
  padding: 8px 9px;
  border: none;
  border-radius: 8px;
  background: transparent;
  color: var(--bh-text-2);
  font-family: inherit;
  font-size: 12.5px;
  text-align: left;
  cursor: pointer;
  transition: background-color 130ms ease, color 130ms ease;
}

.bh-fav-folder:hover {
  background: var(--bh-surface-hover);
  color: var(--bh-text-1);
}

.bh-fav-folder.is-active {
  background: var(--bh-pink);
  color: #ffffff;
  font-weight: 600;
}

.bh-fav-folder-name {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.bh-fav-folder-count {
  font-size: 11px;
  opacity: 0.78;
  flex-shrink: 0;
}

.bh-fav-items {
  flex: 1;
  min-width: 0;
  overflow-y: auto;
  padding: 8px;
}

/* User profile card */
.bh-user-panel {
  width: 300px;
  padding: 0 23px 12px;
  border-radius: 9px;
  max-height: calc(100dvh - var(--bh-height) - var(--bh-panel-gap) - 12px);
  overflow-y: auto;
  scrollbar-width: thin;
  line-height: 1.5;
}

.bh-user-head {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 7px;
  padding-top: 18px;
}

.bh-user-avatar-link {
  display: block;
  width: 64px;
  height: 64px;
  border-radius: 50%;
  overflow: hidden;
  flex-shrink: 0;
  box-shadow: 0 0 0 2px var(--bh-surface), 0 2px 10px rgba(0, 0, 0, 0.08);
}

.bh-user-avatar {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.bh-user-name {
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 18px;
  font-weight: 500;
  color: var(--bh-text-1);
  text-decoration: none;
}

.bh-user-name:hover { color: var(--bh-blue); }

.bh-user-badges {
  display: flex;
  align-items: center;
  min-height: 20px;
  gap: 6px;
}

.bh-vip-pill, .bh-senior {
  padding: 0 4px;
  border-radius: 4px;
  font-size: 12px;
  line-height: 18px;
  border: 1px solid currentColor;
}

.bh-vip-pill { color: var(--bh-pink); }
.bh-senior { color: var(--bh-blue); }

.bh-exp-box {
  width: 100%;
  margin-top: 8px;
}

.bh-exp-row {
  display: flex;
  justify-content: space-between;
  font-size: 11px;
  color: var(--bh-text-3);
  margin-bottom: 5px;
}

.bh-exp-bar {
  height: 5px;
  border-radius: 999px;
  background: var(--bh-surface-2);
  overflow: hidden;
}

.bh-exp-fill {
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, var(--bh-blue), var(--bh-pink));
}

.bh-coins-row {
  display: flex;
  justify-content: center;
  gap: 10px;
  margin-top: 5px;
  font-size: 12px;
  color: var(--bh-text-3);
}

.bh-coins-val {
  color: var(--bh-text-1);
  font-weight: 400;
  margin-left: 2px;
}

.bh-stats-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  margin: 9px -15px 12px;
}

.bh-stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  text-decoration: none;
  color: var(--bh-text-1);
}

.bh-stat-num {
  font-size: 18px;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
}

.bh-stat-label {
  font-size: 12px;
  color: var(--bh-text-3);
}

.bh-stat-item:hover, .bh-stat-item:hover .bh-stat-label { color: var(--bh-blue); }

.bh-user-vip {
  display: flex;
  align-items: center;
  gap: 10px;
  background: linear-gradient(115deg, var(--bh-blue-soft), var(--bh-pink-soft) 85%);
  color: var(--bh-pink);
  border-radius: 6px;
  padding: 12px 14px;
  text-decoration: none;
  font-size: 14px;
  font-weight: 500;
}

.bh-user-vip:hover { color: var(--bh-pink-hover); }

.bh-user-links {
  margin-top: 10px;
}

.bh-user-links .bh-menu-row {
  justify-content: flex-start;
  gap: 14px;
  padding: 0 14px;
  height: 40px;
  border-radius: 6px;
  color: var(--bh-text-2);
  font-size: 14px;
}

.bh-user-vip svg:last-child, .bh-user-links .bh-menu-row svg:last-child:not(:first-child) {
  margin-left: auto;
  transform: rotate(-90deg);
}

.bh-user-links .bh-menu-row[aria-expanded="true"] svg:last-child { transform: none; }

.bh-user-divider {
  height: 1px;
  margin: 9px 0;
  background: var(--bh-border-strong);
}

.bh-user-links button[aria-expanded] svg:last-child {
  transition: transform 250ms ease;
}

/* Keep the grid mounted so a mid-transition click smoothly reverses direction. */
.bh-user-drawer {
  display: grid;
  grid-template-rows: 1fr;
  opacity: 1;
  transition: grid-template-rows 250ms ease, opacity 250ms ease;
}

.bh-user-drawer[inert] {
  grid-template-rows: 0fr;
  opacity: 0;
}

.bh-user-options {
  display: flex;
  flex-wrap: wrap;
  min-height: 0;
  overflow: hidden;
  padding: 0 4px;
  border-radius: 6px;
  background: var(--bh-surface-2);
}

.bh-user-options > * {
  flex: 1 0 auto;
  padding: 10px 6px;
  border: none;
  font: inherit;
  font-size: 12px;
  color: var(--bh-text-2);
  cursor: pointer;
  background: none;
  text-decoration: none;
  text-align: center;
}

.bh-user-options > :hover, .bh-user-options > [aria-pressed="true"] {
  color: var(--bh-blue);
}

.bh-menu-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  width: 100%;
  padding: 9px 10px;
  border: none;
  border-radius: 9px;
  background: transparent;
  color: var(--bh-text-1);
  text-decoration: none;
  font-family: inherit;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  box-sizing: border-box;
  transition: background-color 130ms ease, color 130ms ease;
}

.bh-menu-row:hover {
  background: var(--bh-surface-hover);
  color: var(--bh-pink);
}

.bh-menu-row.is-danger:hover {
  color: #ef4444;
  background: rgba(239, 68, 68, 0.1);
}

.bh-row-badge {
  min-width: 18px;
  height: 18px;
  padding: 0 6px;
  border-radius: 999px;
  background: #fa5a57;
  color: #ffffff;
  font-size: 11px;
  font-weight: 700;
  line-height: 18px;
  text-align: center;
}

/* Categories panel */
.bh-categories-panel {
  width: 536px;
  padding: 14px 16px;
}

.bh-cat-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 4px 6px;
}

.bh-cat-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 7px 9px;
  border-radius: 8px;
  color: var(--bh-text-1);
  text-decoration: none;
  font-size: 13px;
  font-weight: 500;
  transition: background-color 130ms ease, color 130ms ease;
}

.bh-cat-item:hover {
  background: var(--bh-surface-hover);
  color: var(--bh-pink);
}

.bh-cat-svg {
  width: 20px;
  height: 20px;
  flex-shrink: 0;
  display: block;
}

.bh-cat-extra {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 12px;
  padding-top: 10px;
  border-top: 1px solid var(--bh-border);
}

.bh-cat-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 5px 10px;
  border-radius: 8px;
  background: var(--bh-surface-2);
  color: var(--bh-text-1);
  text-decoration: none;
  font-size: 12.5px;
  font-weight: 500;
  transition: background-color 130ms ease, color 130ms ease;
}

.bh-cat-chip:hover {
  background: var(--bh-surface-hover);
  color: var(--bh-pink);
}

.bh-cat-chip-svg {
  width: 16px;
  height: 16px;
  flex-shrink: 0;
  display: block;
}

/* Live panel */
.bh-live-panel {
  width: 340px;
}

.bh-live-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 10px;
  border-radius: 10px;
  color: var(--bh-text-1);
  text-decoration: none;
  transition: background-color 130ms ease;
}

.bh-live-item:hover {
  background: var(--bh-surface-hover);
}

.bh-live-avatar-wrap {
  position: relative;
  width: 40px;
  height: 40px;
  flex-shrink: 0;
}

.bh-live-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid var(--bh-pink);
}

.bh-live-tag {
  position: absolute;
  bottom: -2px;
  left: 50%;
  transform: translateX(-50%);
  padding: 0 4px;
  border-radius: 4px;
  background: var(--bh-pink);
  color: #ffffff;
  font-size: 9px;
  font-weight: 700;
  line-height: 14px;
}

.bh-live-info {
  flex: 1;
  min-width: 0;
}

.bh-live-name {
  font-size: 13px;
  font-weight: 600;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.bh-live-title {
  font-size: 11.5px;
  color: var(--bh-text-3);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  margin-top: 2px;
}

/* Messages & Upload panels */
.bh-messages-panel {
  width: 220px;
  padding: 8px;
}

.bh-upload-panel {
  width: max-content;
  padding: 10px 12px;
}

.bh-upload-row {
  display: flex;
  align-items: center;
  gap: 4px;
}

.bh-upload-tile {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  width: 68px;
  height: 66px;
  border-radius: 10px;
  color: var(--bh-text-2);
  text-decoration: none;
  transition: background-color 130ms ease, color 130ms ease;
}

.bh-upload-tile:hover {
  background: var(--bh-surface-hover);
  color: var(--bh-pink);
}

.bh-upload-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.bh-upload-label {
  font-size: 12px;
  font-weight: 500;
  color: var(--bh-text-1);
  white-space: nowrap;
}

.bh-upload-tile:hover .bh-upload-label {
  color: var(--bh-pink);
}

/* Standard feed panel width & history filter */
.bh-feed-panel {
  width: 380px;
}

.bh-filter-input {
  width: 100%;
  height: 32px;
  padding: 0 10px;
  border-radius: 8px;
  border: 1px solid var(--bh-border);
  background: var(--bh-surface-2);
  color: var(--bh-text-1);
  font-family: inherit;
  font-size: 12.5px;
  box-sizing: border-box;
}

.bh-filter-input:focus {
  outline: none;
  border-color: var(--bh-pink);
  background: var(--bh-surface);
}

/* Empty & Loading states */
.bh-state-box {
  padding: 28px 16px;
  text-align: center;
  color: var(--bh-text-3);
  font-size: 13px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}

.bh-login-cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 8px 20px;
  border-radius: 9px;
  background: var(--bh-pink);
  color: #ffffff;
  text-decoration: none;
  font-size: 13px;
  font-weight: 600;
}

.bh-login-cta:hover {
  background: var(--bh-pink-hover);
}

/* Thin custom scrollbar inside shadow DOM */
.bh-panel-body::-webkit-scrollbar,
.bh-search-panel::-webkit-scrollbar,
.bh-fav-folders::-webkit-scrollbar,
.bh-fav-items::-webkit-scrollbar {
  width: 6px;
}

.bh-panel-body::-webkit-scrollbar-thumb,
.bh-search-panel::-webkit-scrollbar-thumb,
.bh-fav-folders::-webkit-scrollbar-thumb,
.bh-fav-items::-webkit-scrollbar-thumb {
  background: var(--bh-border-strong);
  border-radius: 999px;
}

@media (max-width: 1120px) {
  .bh-bar {
    gap: 10px;
  }
  .bh-nav-trigger {
    padding: 0 7px;
    font-size: 13px;
  }
  .bh-right-label {
    display: none;
  }
  .bh-right-trigger {
    min-width: 36px;
    height: 36px;
    padding: 0;
  }
}
`;var yf={"www.bilibili.com":"www","bilibili.com":"www","t.bilibili.com":"t","search.bilibili.com":"search","space.bilibili.com":"space","message.bilibili.com":"message"},_f=["/blackboard/","/festival/","/activity/","/correspond/","/h5/","/player/"],wf=["/read","/opus","/account/history","/history","/v/topic/detail","/watchlater/list"],xf=/^\/(?:(?:zh-CN|zh-TW|zh-HK|zh-SG|en|ja|ko)\/)?(?:index\.html)?$/i;function ea(e=window.location,t=window.self===window.top){if(!t)return{supported:!1,reason:"iframe"};let n=(e.hostname||"").toLowerCase(),i=e.pathname||"/",r=yf[n];if(!r)return{supported:!1,reason:"host-excluded",hostname:n};if(r==="www"&&_f.some(V=>i.startsWith(V)))return{supported:!1,reason:"path-excluded",siteId:r,hostname:n,pathname:i};let o=r==="www"&&xf.test(i),s=r==="www"&&i.startsWith("/v/topic/detail"),a=r==="www"&&i.startsWith("/v/")&&!i.startsWith("/v/popular")&&!s,l=r==="space",g=r==="search",h=r==="message",v=r==="t",b=r==="www"&&(i.startsWith("/account/history")||i==="/history"||i.startsWith("/history/")),N=r==="www"&&(i.startsWith("/video/")||i.startsWith("/bangumi/play/")),p=!l&&!(r==="www"&&wf.some(V=>i.startsWith(V))),C=o||l,R=a;return{supported:!0,siteId:r,hostname:n,pathname:i,isHome:o,isChannel:a,isSpace:l,isSearch:g,isMessage:h,isDynamic:v,isHistoryPage:b,isVideo:N,allowGlobalFixed:p,hasBannerImmediate:C,hasBannerCandidate:R,hasBanner:C||R}}function ta(e,t){return!e?.supported||!t?.enabled?!1:Array.isArray(t.enabledSites)&&t.enabledSites.includes(e.siteId)}function na(e=document){let t=e.querySelectorAll?.(".animated-banner video, .banner-img img, #banner_link, .international-header .bili-banner, .bili-header__banner");if(!t||!t.length)return!1;for(let n of t)if(n.style?.backgroundImage||n.getAttribute?.("src")||n.src||n.querySelector?.(".animated-banner, .banner-img img, video"))return!0;return!1}var Ef=[{id:"blank1",label:"\u5F39\u6027\u7A7A\u767D 1",desc:"\u6700\u5DE6\u4FA7\u5F39\u6027\u5360\u4F4D\uFF08\u9ED8\u8BA4\u9690\u85CF\uFF09",kind:"blank"},{id:"logo",label:"\u9996\u9875",desc:"B \u7AD9\u4E3B\u7AD9\u5165\u53E3",kind:"nav"},{id:"categories",label:"\u5206\u533A",desc:"\u5168\u7AD9\u5206\u533A\u5BFC\u822A\u7F51\u683C",kind:"nav"},{id:"bangumi",label:"\u756A\u5267",desc:"\u756A\u5267\u9891\u9053\u5165\u53E3",kind:"nav"},{id:"ranking",label:"\u6392\u884C\u699C",desc:"\u70ED\u95E8\u4E0E\u5168\u7AD9\u6392\u884C\u699C",kind:"nav"},{id:"live",label:"\u76F4\u64AD",desc:"\u76F4\u64AD\u5165\u53E3\u4E0E\u5173\u6CE8\u5F00\u64AD\u5217\u8868",kind:"nav"},{id:"game",label:"\u6E38\u620F\u4E2D\u5FC3",desc:"\u54D4\u54E9\u54D4\u54E9\u6E38\u620F\u4E2D\u5FC3",kind:"nav"},{id:"mall",label:"\u4F1A\u5458\u8D2D",desc:"\u5468\u8FB9\u4E0E\u6F2B\u5C55\u7968\u52A1",kind:"nav"},{id:"manga",label:"\u6F2B\u753B",desc:"\u54D4\u54E9\u54D4\u54E9\u6F2B\u753B",kind:"nav"},{id:"download",label:"\u4E0B\u8F7D\u5BA2\u6237\u7AEF",desc:"\u5BA2\u6237\u7AEF\u4E0B\u8F7D\u5165\u53E3",kind:"nav"},{id:"blank2",label:"\u5F39\u6027\u7A7A\u767D 2",desc:"\u5DE6\u4FA7\u5BFC\u822A\u4E0E\u641C\u7D22\u6846\u4E4B\u95F4\u7684\u5F39\u6027\u5360\u4F4D",kind:"blank"},{id:"search",label:"\u641C\u7D22\u6846",desc:"\u70ED\u641C\u3001\u641C\u7D22\u5386\u53F2\u4E0E\u5B9E\u65F6\u8054\u60F3",kind:"search"},{id:"blank3",label:"\u5F39\u6027\u7A7A\u767D 3",desc:"\u641C\u7D22\u6846\u4E0E\u53F3\u4FA7\u56FE\u6807\u4E4B\u95F4\u7684\u5F39\u6027\u5360\u4F4D",kind:"blank"},{id:"userInfo",label:"\u7528\u6237\u5934\u50CF",desc:"\u4E2A\u4EBA\u8D44\u4EA7\u5361\u7247\u4E0E\u8D26\u53F7\u7BA1\u7406",kind:"action"},{id:"vip",label:"\u5927\u4F1A\u5458",desc:"\u5927\u4F1A\u5458\u4E2D\u5FC3\u5165\u53E3",kind:"action"},{id:"messages",label:"\u6D88\u606F",desc:"\u672A\u8BFB\u6570\u63D0\u9192\u4E0E\u5206\u7C7B\u76F4\u8FBE",kind:"action"},{id:"dynamics",label:"\u52A8\u6001",desc:"\u5173\u6CE8 UP \u52A8\u6001\u56FE\u6587\u6D41",kind:"action"},{id:"favorites",label:"\u6536\u85CF",desc:"\u6536\u85CF\u5939\u5206\u7C7B\u4E0E\u89C6\u9891\u5217\u8868",kind:"action"},{id:"watchlater",label:"\u7A0D\u540E\u518D\u770B",desc:"\u5F85\u770B\u5217\u8868\u4E0E\u5FEB\u6377\u79FB\u9664",kind:"action"},{id:"history",label:"\u5386\u53F2",desc:"\u89C2\u770B\u5386\u53F2\u4E0E\u8FDB\u5EA6\u6761\u7B5B\u9009",kind:"action"},{id:"upload",label:"\u6295\u7A3F",desc:"\u521B\u4F5C\u4E2D\u5FC3\u4E0E\u6295\u7A3F\u5FEB\u6377\u5165\u53E3",kind:"action"},{id:"blank4",label:"\u5F39\u6027\u7A7A\u767D 4",desc:"\u6700\u53F3\u4FA7\u5F39\u6027\u5360\u4F4D\uFF08\u9ED8\u8BA4\u9690\u85CF\uFF09",kind:"blank"}],Nf=[{id:"www",label:"\u4E3B\u7AD9",desc:"\u9996\u9875\u3001\u89C6\u9891\u3001\u756A\u5267\u3001\u5206\u533A\u3001\u6392\u884C\u699C\u4E0E\u4E13\u680F"},{id:"t",label:"\u52A8\u6001\u9875",desc:"t.bilibili.com \u5173\u6CE8\u52A8\u6001\u6D41"},{id:"search",label:"\u641C\u7D22\u9875",desc:"search.bilibili.com \u641C\u7D22\u7ED3\u679C\u9875"},{id:"space",label:"\u4E2A\u4EBA\u7A7A\u95F4",desc:"space.bilibili.com UP \u4E3B\u4E0E\u4E2A\u4EBA\u4E3B\u9875"},{id:"message",label:"\u6D88\u606F\u4E2D\u5FC3",desc:"message.bilibili.com \u4E92\u52A8\u6D88\u606F\u4E0E\u79C1\u4FE1"}],Zn=Ef.map(e=>e.id),Pr=new Set(Zn),kf=new Set(Nf.map(e=>e.id)),ra=new Set(["blank1","blank2","blank3","blank4"]),he={enabled:!0,theme:"auto",transparentOnBanner:!0,globalFixed:!0,shadow:!0,height:54,paddingPercent:4,searchBarWidth:22,hideRightText:!1,hideFixedChannel:!0,openInNewTab:!1,personalizedSearch:!0,itemOrder:[...Zn],hiddenItems:["blank1","blank4","game","mall","manga","download","vip"],enabledSites:["www","t","search","space","message"]};function ia(e,t){let n=new Set,i=new Set(t),r=[];if(Array.isArray(e))for(let o of e)typeof o=="string"&&i.has(o)&&!n.has(o)&&(n.add(o),r.push(o));for(let o of t)n.has(o)||r.push(o);return r}function oa(e,t,n){if(!Array.isArray(e))return[...n];let i=new Set,r=[];for(let o of e)typeof o=="string"&&t.has(o)&&!i.has(o)&&(i.add(o),r.push(o));return r}function sa(e){return Array.isArray(e.itemOrder)&&e.itemOrder.includes("blank4")}function Cf(e){if(sa(e))return ia(e.itemOrder,Zn);if(Array.isArray(e.itemOrder)||Array.isArray(e.leftOrder)||Array.isArray(e.rightOrder)){let n=(Array.isArray(e.itemOrder)?e.itemOrder:[...e.leftOrder||[],"search",...e.rightOrder||[]]).filter(r=>typeof r=="string"&&Pr.has(r)&&!ra.has(r)),i=n.indexOf("search");if(i>=0){let r=n.slice(0,i),o=n.slice(i+1);return ia(["blank1",...r,"blank2","search","blank3",...o,"blank4"],Zn)}}return[...Zn]}function Of(e){if(sa(e))return oa(e.hiddenItems,Pr,he.hiddenItems);if(!Array.isArray(e.hiddenItems))return[...he.hiddenItems];let t=e.hiddenItems.filter(n=>typeof n=="string"&&Pr.has(n)&&!ra.has(n));return e.showSearch===!1&&!t.includes("search")&&t.push("search"),[...new Set(["blank1","blank4",...t])]}function Pi(e={}){let t=Number(e.height),n=Number(e.paddingPercent),i=Number(e.searchBarWidth),r=e.theme==="light"||e.theme==="dark"?e.theme:"auto";return{enabled:typeof e.enabled=="boolean"?e.enabled:he.enabled,theme:r,transparentOnBanner:typeof e.transparentOnBanner=="boolean"?e.transparentOnBanner:he.transparentOnBanner,globalFixed:typeof e.globalFixed=="boolean"?e.globalFixed:he.globalFixed,shadow:typeof e.shadow=="boolean"?e.shadow:he.shadow,height:t>=48&&t<=64?t:he.height,paddingPercent:Number.isFinite(n)&&n>=0&&n<=15?n:he.paddingPercent,searchBarWidth:Number.isFinite(i)&&i>=10&&i<=45?i:he.searchBarWidth,hideRightText:typeof e.hideRightText=="boolean"?e.hideRightText:he.hideRightText,hideFixedChannel:typeof e.hideFixedChannel=="boolean"?e.hideFixedChannel:he.hideFixedChannel,openInNewTab:typeof e.openInNewTab=="boolean"?e.openInNewTab:he.openInNewTab,personalizedSearch:typeof e.personalizedSearch=="boolean"?e.personalizedSearch:he.personalizedSearch,itemOrder:Cf(e),hiddenItems:Of(e),enabledSites:oa(e.enabledSites,kf,he.enabledSites)}}function aa(e,t){let n={},i=!1;function r(o,s){if(i||s!=="sync")return;let a={},l=!1;for(let g of Object.keys(he))o[g]&&(a[g]=o[g].newValue??he[g],l=!0);l&&(n?Object.assign(n,a):e(a))}return chrome.storage.onChanged.addListener(r),chrome.storage.sync.get(he,o=>{if(i)return;let s=chrome.runtime.lastError,a=Pi({...he,...o,...n});n=null,s?t?.():e(a)}),()=>{i=!0,chrome.runtime?.id&&chrome.storage.onChanged.removeListener(r)}}var Lr="bewly-header-v3-host",Sf="bewly-header-v3-sentinel",Ir=chrome.runtime.getManifest().version;function la(e){if(e==="dark")return!0;if(e==="light")return!1;let t=document.documentElement;return t?.classList?.contains("dark")||t?.classList?.contains("bili_dark")||t?.getAttribute("data-dark")==="true"||t?.getAttribute("data-theme")==="dark"||document.body?.classList?.contains("dark")?!0:!!window.matchMedia?.("(prefers-color-scheme: dark)").matches}function Tf(){if(document.fullscreenElement)return!0;let e=document.documentElement,t=document.body;return!!(e?.classList?.contains("player-full-win")||t?.classList?.contains("player-full-win")||t?.classList?.contains("webscreen-fix")||t?.classList?.contains("bpx-state-web-fullscreen"))}function Df(){let e=ea();if(!e.supported)return{version:Ir,dispose(){}};let t=Ze({site:e,settings:Pi(he),hasBanner:e.hasBannerImmediate,isDark:la("auto"),isHiddenFullscreen:!1}),n=!1,i=!1,r=null,o=null,s=null,a=null,l=null,g=null;function h(){clearTimeout(l),l=null}function v(){if(h(),e.hasBannerImmediate){t.hasBanner=!0;return}if(!e.hasBannerCandidate){t.hasBanner=!1;return}let V=0,F=6,M=()=>{if(!(n||!i)){if(na(document)){t.hasBanner=!0,l=null;return}V+=1,V<F?l=setTimeout(M,250):(t.hasBanner=!1,l=null)}};M()}function b(){t.isDark=la(t.settings.theme)}function N(){t.isHiddenFullscreen=Tf()}function p(){if(n||i)return;if(!document.body){document.addEventListener("DOMContentLoaded",p,{once:!0});return}document.getElementById(Lr)?.remove(),o=document.createElement("div"),o.id=Lr;let V=o.attachShadow({mode:"open"});if(typeof CSSStyleSheet=="function"&&Array.isArray(V.adoptedStyleSheets))try{let M=new CSSStyleSheet;M.replaceSync(Ri),V.adoptedStyleSheets=[M]}catch{let M=document.createElement("style");M.textContent=Ri,V.append(M)}else{let M=document.createElement("style");M.textContent=Ri,V.append(M)}let F=document.createElement("div");V.append(F),document.body.insertAdjacentElement("beforeend",o),r=vs(Qs,{state:t}),r.mount(F),i=!0,e.isVideo&&(g=ys()),b(),N(),v(),s=window.matchMedia?.("(prefers-color-scheme: dark)"),s?.addEventListener?.("change",b),document.addEventListener("fullscreenchange",N),typeof MutationObserver=="function"&&document.documentElement&&(a=new MutationObserver(()=>{b(),N()}),a.observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-dark","data-theme"]}),e.isVideo&&document.body&&a.observe(document.body,{attributes:!0,attributeFilter:["class"]}))}function C(){g?.(),g=null,h(),document.removeEventListener("DOMContentLoaded",p),document.removeEventListener("fullscreenchange",N),s?.removeEventListener?.("change",b),s=null,a?.disconnect(),a=null,r&&(r.unmount(),r=null),o?.remove(),o=null,i=!1}function R(V){if(n)return;let F=Pi({...t.settings,...V});Object.assign(t.settings,F),ta(e,t.settings)?(b(),p()):C()}let B=aa(R,()=>{console.warn("BewlyHeader \u65E0\u6CD5\u8BFB\u53D6\u8BBE\u7F6E\uFF0C\u4F7F\u7528\u9ED8\u8BA4\u503C\u3002"),R(he)});return{version:Ir,dispose(){n=!0,B(),C()}}}var ca=window.__BILI_HF_CONTENT__;if(ca?.version!==Ir){ca?.dispose?.(),document.getElementById?.(Lr)?.remove(),document.getElementById?.(Sf)?.remove();for(let e of["hide-promo","hide-download","hide-right-text","hide-fixed-channel","motion"])document.documentElement?.removeAttribute("data-bili-hf-"+e);window.__BILI_HF_CONTENT__=Df()}})();
